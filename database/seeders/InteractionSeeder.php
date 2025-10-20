<?php

namespace Database\Seeders;

use App\Models\Demand;
use App\Models\User;
use Illuminate\Database\Seeder;

class InteractionSeeder extends Seeder
{
    public function run(): void
    {
        $demands = Demand::all();
        $users = User::all();

        if ($demands->isEmpty() || $users->isEmpty()) {
            return;
        }

        $interactions = [
            [
                'message' => 'Precisamos incluir exemplos em Python e JavaScript na documentação.',
                'is_internal' => false,
                'created_at' => now()->subHours(2),
            ],
            [
                'message' => 'Entendido, vou adicionar os exemplos em ambas as linguagens.',
                'is_internal' => true,
                'created_at' => now()->subHour(),
            ],
            [
                'message' => 'O cliente reportou que o problema persiste mesmo após a correção.',
                'is_internal' => false,
                'created_at' => now()->subMinutes(30),
            ],
            [
                'message' => 'Vou investigar mais a fundo o problema de login.',
                'is_internal' => true,
                'created_at' => now()->subMinutes(15),
            ],
            [
                'message' => 'A performance melhorou significativamente após as otimizações.',
                'is_internal' => true,
                'created_at' => now()->subDays(1),
            ],
            [
                'message' => 'Teste realizado com sucesso em ambiente de produção.',
                'is_internal' => true,
                'created_at' => now()->subDays(2),
            ],
        ];

        foreach ($demands->take(3) as $index => $demand) {
            if (isset($interactions[$index])) {
                $demand->interactions()->create([
                    'user_id' => $users->random()->id,
                    'message' => $interactions[$index]['message'],
                    'is_internal' => $interactions[$index]['is_internal'],
                    'created_at' => $interactions[$index]['created_at'],
                ]);
            }
        }
    }
}
