<?php

namespace Tests\Feature\Api\V1;

use App\Models\Role;
use App\Models\Tour;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\RequiresPhpExtension;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

#[RequiresPhpExtension('pdo_sqlite')]
class CatalogTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_can_list_tours(): void
    {
        Tour::query()->create([
            'slug' => 't1',
            'status' => 'active',
            'title' => 'Tour 1',
            'summary' => null,
            'description' => null,
            'base_currency' => 'VND',
        ]);

        $res = $this->getJson('/api/v1/tours');
        $res->assertOk();
        $res->assertJsonPath('data.data.0.slug', 't1');
    }

    public function test_non_admin_cannot_create_tour(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $res = $this->postJson('/api/v1/tours', [
            'slug' => 't2',
            'title' => 'Tour 2',
            'base_currency' => 'VND',
        ]);

        $res->assertStatus(403);
    }

    public function test_admin_can_create_tour(): void
    {
        $adminRole = Role::query()->create(['code' => 'admin', 'name' => 'Admin']);
        $admin = User::factory()->create();
        $admin->roles()->attach($adminRole->id);

        Sanctum::actingAs($admin);

        $res = $this->postJson('/api/v1/tours', [
            'slug' => 't3',
            'status' => 'active',
            'title' => 'Tour 3',
            'base_currency' => 'VND',
        ]);

        $res->assertStatus(201);
        $this->assertDatabaseHas('tours', ['slug' => 't3']);
    }
}
