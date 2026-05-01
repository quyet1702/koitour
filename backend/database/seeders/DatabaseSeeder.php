<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $roles = [
            ['code' => 'customer', 'name' => 'Customer'],
            ['code' => 'cs', 'name' => 'CS'],
            ['code' => 'accountant', 'name' => 'Accountant'],
            ['code' => 'admin', 'name' => 'Admin'],
            ['code' => 'super_admin', 'name' => 'Super Admin'],
        ];

        foreach ($roles as $role) {
            Role::query()->firstOrCreate(['code' => $role['code']], ['name' => $role['name']]);
        }

        $admin = User::factory()->create([
            'email' => 'admin@example.com',
            'password_hash' => Hash::make('password'),
            'status' => 'active',
        ]);

        $adminRoleId = Role::query()->where('code', 'admin')->value('id');
        if ($adminRoleId) {
            $admin->roles()->attach($adminRoleId);
        }
    }
}
