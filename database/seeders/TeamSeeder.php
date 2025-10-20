<?php

namespace Database\Seeders;

use App\Models\Team;
use Illuminate\Database\Seeder;

class TeamSeeder extends Seeder
{
    public function run(): void
    {
        $teams = [
            ['name' => 'Desenvolvimento', 'color' => '#3B82F6'],
            ['name' => 'Design/UX', 'color' => '#8B5CF6'],
            ['name' => 'DevOps', 'color' => '#10B981'],
            ['name' => 'QA/Testes', 'color' => '#F59E0B'],
            ['name' => 'Produto', 'color' => '#EF4444'],
            ['name' => 'Suporte', 'color' => '#6B7280'],
        ];

        foreach ($teams as $team) {
            Team::create($team);
        }
    }
}
