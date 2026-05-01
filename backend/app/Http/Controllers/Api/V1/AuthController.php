<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\LoginByEmailRequest;
use App\Http\Requests\Api\V1\LoginRequest;
use App\Http\Requests\Api\V1\RegisterRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        $data = $request->validated();

        $email = isset($data['email']) ? mb_strtolower(trim($data['email'])) : null;
        $phone = isset($data['phone']) ? trim($data['phone']) : null;

        $hasConflict = User::query()
            ->when($email !== null, fn ($q) => $q->orWhere('email', $email))
            ->when($phone !== null, fn ($q) => $q->orWhere('phone', $phone))
            ->exists();

        if ($hasConflict) {
            return response()->json([
                'message' => 'Email or phone already exists.',
            ], 409);
        }

        $user = DB::transaction(function () use ($data, $email, $phone) {
            $user = User::query()->create([
                'email' => $email,
                'phone' => $phone,
                'password_hash' => Hash::make($data['password']),
                'status' => 'active',
            ]);

            $customerRoleId = Role::query()->where('code', 'customer')->value('id');
            if ($customerRoleId) {
                $user->roles()->attach($customerRoleId);
            }

            return $user;
        });

        return response()->json([
            'data' => [
                'user' => $user,
            ],
        ], 201);
    }

    public function token(LoginRequest $request)
    {
        $data = $request->validated();

        $email = isset($data['email']) ? mb_strtolower(trim($data['email'])) : null;
        $phone = isset($data['phone']) ? trim($data['phone']) : null;

        $user = User::query()
            ->when($email !== null, fn ($q) => $q->orWhere('email', $email))
            ->when($phone !== null, fn ($q) => $q->orWhere('phone', $phone))
            ->first();

        if (! $user || ! Hash::check($data['password'], (string) $user->password_hash)) {
            return response()->json([
                'message' => 'Invalid credentials.',
            ], 401);
        }

        if ($user->status !== 'active') {
            return response()->json([
                'message' => 'User is not allowed to login.',
            ], 403);
        }

        $tokenName = $data['device_name'] ?? substr((string) $request->userAgent(), 0, 255);
        $plainTextToken = $user->createToken($tokenName)->plainTextToken;

        return response()->json([
            'data' => [
                'token' => $plainTextToken,
                'token_type' => 'Bearer',
                'user' => $user,
            ],
        ]);
    }

    public function login(LoginRequest $request)
    {
        $data = $request->validated();

        $email = isset($data['email']) ? mb_strtolower(trim($data['email'])) : null;
        $phone = isset($data['phone']) ? trim($data['phone']) : null;

        $user = User::query()
            ->when($email !== null, fn ($q) => $q->orWhere('email', $email))
            ->when($phone !== null, fn ($q) => $q->orWhere('phone', $phone))
            ->first();

        if (! $user || ! Hash::check($data['password'], (string) $user->password_hash)) {
            return response()->json([
                'message' => 'Invalid credentials.',
            ], 401);
        }

        if ($user->status !== 'active') {
            return response()->json([
                'message' => 'User is not allowed to login.',
            ], 403);
        }

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json([
            'data' => [
                'user' => $user,
            ],
        ]);
    }

    public function loginEmail(LoginByEmailRequest $request)
    {
        $data = $request->validated();

        $email = mb_strtolower(trim($data['email']));

        $user = User::query()->where('email', $email)->first();

        if (! $user || ! Hash::check($data['password'], (string) $user->password_hash)) {
            return response()->json([
                'message' => 'Invalid credentials.',
            ], 401);
        }

        if ($user->status !== 'active') {
            return response()->json([
                'message' => 'User is not allowed to login.',
            ], 403);
        }

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json([
            'data' => [
                'user' => $user,
            ],
        ]);
    }

    private function verifyTurnstile(string $token, ?string $ip = null): bool
    {
        $secret = config('services.turnstile.secret');
        if (! is_string($secret) || trim($secret) === '') return false;

        try {
            $res = Http::asForm()
                ->timeout(5)
                ->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
                    'secret' => $secret,
                    'response' => $token,
                    'remoteip' => $ip,
                ]);

            if (! $res->ok()) return false;
            $json = $res->json();
            return is_array($json) && ($json['success'] ?? false) === true;
        } catch (\Throwable) {
            return false;
        }
    }

    public function forgotPassword(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'string', 'email:rfc', 'max:255'],
            'captcha_token' => ['required', 'string', 'max:2048'],
        ]);

        $email = mb_strtolower(trim($data['email']));
        $captchaToken = (string) $data['captcha_token'];

        if (! $this->verifyTurnstile($captchaToken, $request->ip())) {
            return response()->json([
                'message' => 'Captcha verification failed.',
            ], 422);
        }

        $user = User::query()->where('email', $email)->first();

        if ($user) {
            $plainToken = Str::random(64);
            $tokenHash = hash('sha256', $plainToken);
            $expiresAt = now()->addMinutes(15);

            DB::transaction(function () use ($email, $user, $tokenHash, $expiresAt) {
                DB::table('password_resets')
                    ->where('email', $email)
                    ->whereNull('consumed_at')
                    ->update(['consumed_at' => now()]);

                DB::table('password_resets')->insert([
                    'id' => (string) Str::uuid(),
                    'user_id' => $user->id,
                    'email' => $email,
                    'token_hash' => $tokenHash,
                    'expires_at' => $expiresAt,
                    'consumed_at' => null,
                    'created_at' => now(),
                ]);
            });

            $frontendOrigin = rtrim((string) env('FRONTEND_ORIGIN', 'http://localhost:3000'), '/');
            $link = $frontendOrigin.'/reset-password?email='.urlencode($email).'&token='.urlencode($plainToken);

            try {
                Mail::raw("Bạn đã yêu cầu đặt lại mật khẩu.\n\nNhấp vào liên kết sau để đặt lại mật khẩu (hiệu lực 15 phút):\n{$link}\n\nNếu bạn không yêu cầu, vui lòng bỏ qua email này.", function ($message) use ($email) {
                    $message->to($email)->subject('Đặt lại mật khẩu');
                });
            } catch (\Throwable) {
                //
            }
        }

        return response()->json([
            'message' => 'Nếu email tồn tại trong hệ thống, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu.',
        ]);
    }

    public function resetPassword(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'string', 'email:rfc', 'max:255'],
            'token' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'min:8'],
            'password_confirmation' => ['required', 'string', 'same:password'],
        ]);

        $email = mb_strtolower(trim($data['email']));
        $tokenHash = hash('sha256', (string) $data['token']);

        $reset = DB::table('password_resets')
            ->where('email', $email)
            ->whereNull('consumed_at')
            ->where('expires_at', '>', now())
            ->where('token_hash', $tokenHash)
            ->first();

        if (! $reset || ! isset($reset->user_id)) {
            return response()->json([
                'message' => 'Invalid reset link.',
            ], 422);
        }

        $user = User::query()->where('id', $reset->user_id)->first();
        if (! $user) {
            return response()->json([
                'message' => 'Invalid reset link.',
            ], 422);
        }

        DB::transaction(function () use ($user, $reset, $data) {
            User::query()
                ->where('id', $user->id)
                ->update(['password_hash' => Hash::make($data['password'])]);

            DB::table('password_resets')
                ->where('id', $reset->id)
                ->update(['consumed_at' => now()]);
        });

        return response()->json([
            'message' => 'Password has been reset successfully.',
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();

        if ($request->bearerToken()) {
            $user->currentAccessToken()?->delete();

            return response()->noContent();
        }

        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent();
    }

    public function me(Request $request)
    {
        return response()->json([
            'data' => [
                'user' => $request->user(),
            ],
        ]);
    }
}
