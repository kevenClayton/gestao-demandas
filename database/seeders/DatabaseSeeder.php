<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            TeamSeeder::class,
            ChecklistTemplateSeeder::class,
        ]);

        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Administrador',
            'email' => 'admin@demandas.com',
            'role' => 'admin',
        ]);
        
        User::factory()->create([
            'name' => 'João Silva',
            'email' => 'joao@demandas.com',
            'role' => 'manager',
        ]);
        
        User::factory()->create([
            'name' => 'Maria Santos',
            'email' => 'maria@demandas.com',
            'role' => 'user',
        ]);
    }
}
