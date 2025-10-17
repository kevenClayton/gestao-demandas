<?php

namespace App\Filament\Widgets;

use App\Models\Demand;
use Filament\Widgets\ChartWidget;

class DemandsByStageChart extends ChartWidget
{
    protected static ?string $heading = 'Demandas por Fase';

    protected function getData(): array
    {
        $data = Demand::selectRaw('stage, COUNT(*) as count')
            ->groupBy('stage')
            ->pluck('count', 'stage');

        $stageLabels = [
            'descricao' => 'Descrição',
            'em_progresso' => 'Em Progresso',
            'a_fazer' => 'A Fazer',
            'testando' => 'Testando',
            'publicado' => 'Publicado',
        ];

        return [
            'datasets' => [
                [
                    'label' => 'Demandas',
                    'data' => [
                        $data->get('descricao', 0),
                        $data->get('em_progresso', 0),
                        $data->get('a_fazer', 0),
                        $data->get('testando', 0),
                        $data->get('publicado', 0),
                    ],
                    'backgroundColor' => [
                        '#3B82F6',
                        '#F59E0B',
                        '#06B6D4',
                        '#6B7280',
                        '#10B981',
                    ],
                ],
            ],
            'labels' => array_values($stageLabels),
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }
}