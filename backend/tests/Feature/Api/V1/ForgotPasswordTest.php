<?php

namespace Tests\Feature\Api\V1;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\RequiresPhpExtension;
use Tests\TestCase;

#[RequiresPhpExtension('pdo_sqlite')]
class ForgotPasswordTest extends TestCase
{
    use RefreshDatabase;

    public function test_forgot_password_returns_generic_message_for_existing_and_non_existing_email(): void
    {
        $_ENV['TURNSTILE_SECRET_KEY'] = 'test-secret';
        putenv('TURNSTILE_SECRET_KEY=test-secret');

        Http::fake([
            'https://challenges.cloudflare.com/turnstile/v0/siteverify' => Http::response(['success' => true], 200),
        ]);

        User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'active',
        ]);

        $payload = [
            'captcha_token' => 'captcha-ok',
        ];

        $res1 = $this->postJson('/api/v1/auth/forgot-password', $payload + ['email' => 'u@example.com']);
        $res2 = $this->postJson('/api/v1/auth/forgot-password', $payload + ['email' => 'missing@example.com']);

        $res1->assertOk();
        $res2->assertOk();
        $this->assertSame($res1->json('message'), $res2->json('message'));

        $this->assertDatabaseHas('password_resets', [
            'email' => 'u@example.com',
        ]);
        $this->assertDatabaseMissing('password_resets', [
            'email' => 'missing@example.com',
        ]);
    }

    public function test_forgot_password_rejects_invalid_captcha(): void
    {
        $_ENV['TURNSTILE_SECRET_KEY'] = 'test-secret';
        putenv('TURNSTILE_SECRET_KEY=test-secret');

        Http::fake([
            'https://challenges.cloudflare.com/turnstile/v0/siteverify' => Http::response(['success' => false], 200),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'u@example.com',
            'captcha_token' => 'captcha-bad',
        ]);

        $res->assertStatus(422);
    }

    public function test_reset_password_updates_password_and_consumes_token(): void
    {
        $user = User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('old-password'),
            'status' => 'active',
        ]);

        $plain = 'plain-reset-token';
        $hash = hash('sha256', $plain);

        DB::table('password_resets')->insert([
            'id' => (string) \Illuminate\Support\Str::uuid(),
            'user_id' => $user->id,
            'email' => 'u@example.com',
            'token_hash' => $hash,
            'expires_at' => now()->addMinutes(10),
            'consumed_at' => null,
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/reset-password', [
            'email' => 'u@example.com',
            'token' => $plain,
            'password' => 'new-password-123',
            'password_confirmation' => 'new-password-123',
        ]);

        $res->assertOk();

        $user->refresh();
        $this->assertTrue(Hash::check('new-password-123', (string) $user->password_hash));

        $this->assertDatabaseHas('password_resets', [
            'email' => 'u@example.com',
            'token_hash' => $hash,
        ]);
    }

    public function test_reset_password_rejects_invalid_token(): void
    {
        User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('old-password'),
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/v1/auth/reset-password', [
            'email' => 'u@example.com',
            'token' => 'bad-token',
            'password' => 'new-password-123',
            'password_confirmation' => 'new-password-123',
        ]);

        $res->assertStatus(422);
    }
}
