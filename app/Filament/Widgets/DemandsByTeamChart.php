<?php

namespace App\Filament\Widgets;

use App\Models\Demand;
use Filament\Widgets\ChartWidget;

class DemandsByTeamChart extends ChartWidget
{
    protected static ?string $heading = 'Demandas por Equipe';

    protected function getData(): array
    {
        $data = Demand::with('team')
            ->selectRaw('team_id, COUNT(*) as count')
            ->groupBy('team_id')
            ->get();

        $labels = [];
        $values = [];
        $colors = [];

        foreach ($data as $item) {
            $teamName = $item->team ? $item->team->name : 'Sem Equipe';
            $teamColor = $item->team ? $item->team->color : '#6B7280';
            
            $labels[] = $teamName;
            $values[] = $item->count;
            $colors[] = $teamColor;
        }

        return [
            'datasets' => [
                [
                    'label' => 'Demandas',
                    'data' => $values,
                    'backgroundColor' => $colors,
                ],
            ],
            'labels' => $labels,
        ];
    }

    protected function getType(): string
    {
        return 'pie';
    }
}