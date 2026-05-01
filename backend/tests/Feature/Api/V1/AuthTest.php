<?php

namespace Tests\Feature\Api\V1;

use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\RequiresPhpExtension;
use Tests\TestCase;

#[RequiresPhpExtension('pdo_sqlite')]
class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_success(): void
    {
        Role::query()->create([
            'code' => 'customer',
            'name' => 'Customer',
        ]);

        $res = $this->postJson('/api/v1/auth/register', [
            'email' => 'new@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $res->assertStatus(201);
        $res->assertJsonPath('data.user.email', 'new@example.com');
        $this->assertDatabaseHas('users', [
            'email' => 'new@example.com',
        ]);

        $userId = $res->json('data.user.id');
        $customerRoleId = Role::query()->where('code', 'customer')->value('id');
        $this->assertDatabaseHas('user_roles', [
            'user_id' => $userId,
            'role_id' => $customerRoleId,
        ]);
    }

    public function test_register_rejects_duplicate_email(): void
    {
        User::factory()->create([
            'email' => 'dup@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/v1/auth/register', [
            'email' => 'dup@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $res->assertStatus(409);
    }

    public function test_token_login_success(): void
    {
        $user = User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'u@example.com',
            'password' => 'password123',
            'device_name' => 'test',
        ]);

        $res->assertOk();
        $res->assertJsonPath('data.token_type', 'Bearer');
        $res->assertJsonPath('data.user.id', $user->id);
    }

    public function test_token_login_rejects_invalid_credentials(): void
    {
        User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'u@example.com',
            'password' => 'wrong-password',
        ]);

        $res->assertStatus(401);
    }

    public function test_token_login_rejects_disabled_user(): void
    {
        User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'disabled',
        ]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'u@example.com',
            'password' => 'password123',
        ]);

        $res->assertStatus(403);
    }

    public function test_spa_cookie_login_success(): void
    {
        User::factory()->create([
            'email' => 'u@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/v1/auth/login', [
            'email' => 'u@example.com',
            'password' => 'password123',
        ]);

        $res->assertOk();
        $res->assertJsonPath('data.user.email', 'u@example.com');
    }

    public function test_spa_cookie_login_by_email_success(): void
    {
        User::factory()->create([
            'email' => 'u2@example.com',
            'password_hash' => Hash::make('password123'),
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/v1/auth/login-email', [
            'email' => 'u2@example.com',
            'password' => 'password123',
        ]);

        $res->assertOk();
        $res->assertJsonPath('data.user.email', 'u2@example.com');
    }
}
