<?php

namespace Database\Seeders;

use App\Models\Demand;
use App\Models\Team;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemandSeeder extends Seeder
{
    public function run(): void
    {
        $team = Team::first();
        $user = User::first();

        if (!$team || !$user) {
            return;
        }

        $demands = [
            [
                'title' => 'Otimização de Performance',
                'description' => 'Melhorar a performance do sistema de busca implementando cache Redis e otimizando queries.',
                'stage' => 'descricao',
                'priority' => 'alta',
                'team_id' => $team->id,
                'created_by' => $user->id,
                'origin' => 'sistema',
                'general_deadline' => now()->addDays(30),
            ],
            [
                'title' => 'Atendimento Cliente - Bug no Login',
                'description' => 'Corrigir problema de login reportado pelo cliente. Usuários não conseguem fazer login com credenciais válidas.',
                'stage' => 'a_fazer',
                'priority' => 'alta',
                'team_id' => $team->id,
                'created_by' => $user->id,
                'origin' => 'email',
                'general_deadline' => now()->addDays(7),
            ],
            [
                'title' => 'Implementar Sistema de Notificações',
                'description' => 'Criar sistema de notificações em tempo real usando WebSockets para alertar sobre mudanças de status.',
                'stage' => 'em_progresso',
                'priority' => 'media',
                'team_id' => $team->id,
                'created_by' => $user->id,
                'origin' => 'sistema',
                'general_deadline' => now()->addDays(21),
            ],
            [
                'title' => 'Documentação Técnica – API de Cupons',
                'description' => 'Criar documentação completa da API de cupons incluindo endpoints, estrutura de dados e exemplos de uso.',
                'stage' => 'a_fazer',
                'priority' => 'media',
                'team_id' => $team->id,
                'created_by' => $user->id,
                'origin' => 'sistema',
                'general_deadline' => now()->addDays(14),
            ],
            [
                'title' => 'Relatório de Vendas Mensal',
                'description' => 'Implementar geração automática de relatórios de vendas com gráficos e exportação para PDF.',
                'stage' => 'testando',
                'priority' => 'baixa',
                'team_id' => $team->id,
                'created_by' => $user->id,
                'origin' => 'formulario',
                'general_deadline' => now()->addDays(45),
            ],
            [
                'title' => 'Integração WhatsApp Business',
                'description' => 'Integrar API do WhatsApp Business para envio de mensagens automáticas aos clientes.',
                'stage' => 'publicado',
                'priority' => 'alta',
                'team_id' => $team->id,
                'created_by' => $user->id,
                'origin' => 'whatsapp',
                'general_deadline' => now()->addDays(10),
            ],
        ];

        foreach ($demands as $demandData) {
            Demand::create($demandData);
        }
    }
}
