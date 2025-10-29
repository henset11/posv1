<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class UserTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminRole = Role::where('name', 'admin')->first();

        if (!$adminRole) {
            $adminRole = Role::create(['name' => 'admin']);
        }

        $allPermissions = Permission::all();

        $adminRole->syncPermissions($allPermissions);

        $user = User::firstOrCreate([
            'email' => 'admin@gmail.com',
            'name' => 'Administrator',
            'password' => bcrypt('password')
        ]);

        $user->assignRole($adminRole);
    }
}
