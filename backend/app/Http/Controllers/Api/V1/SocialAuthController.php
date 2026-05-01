<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AuthIdentity;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class SocialAuthController extends Controller
{
    public function googleRedirect(Request $request)
    {
        $clientId = (string) config('services.google.client_id');
        $clientSecret = (string) config('services.google.client_secret');
        $redirectUri = (string) config('services.google.redirect');

        if ($clientId === '' || $clientSecret === '' || $redirectUri === '') {
            return response()->json([
                'message' => 'Google OAuth is not configured. Please set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI.',
            ], 500);
        }

        $redirectTo = $request->query('redirect', '/dashboard');
        $request->session()->put('oauth_redirect', is_string($redirectTo) ? $redirectTo : '/dashboard');

        return Socialite::driver('google')->redirect();
    }

    public function googleCallback(Request $request)
    {
        $googleUser = Socialite::driver('google')->user();

        $providerUserId = (string) $googleUser->getId();
        $email = $googleUser->getEmail() ? mb_strtolower(trim((string) $googleUser->getEmail())) : null;

        $user = DB::transaction(function () use ($providerUserId, $email) {
            $identity = AuthIdentity::query()
                ->where('provider', 'google')
                ->where('provider_user_id', $providerUserId)
                ->first();

            if ($identity) {
                return User::query()->findOrFail($identity->user_id);
            }

            $user = null;
            if ($email) {
                $user = User::query()->where('email', $email)->first();
            }

            if (! $user) {
                $user = User::query()->create([
                    'email' => $email,
                    'phone' => null,
                    'password_hash' => Hash::make(Str::random(64)),
                    'status' => 'active',
                ]);

                $customerRoleId = Role::query()->where('code', 'customer')->value('id');
                if ($customerRoleId) {
                    $user->roles()->attach($customerRoleId);
                }
            }

            AuthIdentity::query()->create([
                'user_id' => $user->id,
                'provider' => 'google',
                'provider_user_id' => $providerUserId,
                'email' => $email,
                'phone' => null,
                'is_verified' => true,
                'verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            return $user;
        });

        if ($user->status !== 'active') {
            abort(403, 'User is not allowed to login.');
        }

        $tokenName = 'google:' . substr($providerUserId, 0, 200);
        $plainTextToken = $user->createToken($tokenName)->plainTextToken;

        $frontendOrigin = env('FRONTEND_ORIGIN', 'http://localhost:3000');
        $redirectTo = $request->session()->pull('oauth_redirect', '/dashboard');
        if (! is_string($redirectTo) || $redirectTo === '') $redirectTo = '/dashboard';

        $fragment = http_build_query([
            'token' => $plainTextToken,
            'redirect' => $redirectTo,
        ]);

        return redirect()->away(rtrim($frontendOrigin, '/') . '/login#' . $fragment);
    }
}
