<?php

namespace App\Filament\Widgets;

use App\Models\Demand;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class DemandsStatsWidget extends BaseWidget
{
    protected function getStats(): array
    {
        $totalDemands = Demand::count();
        $demandsByStage = Demand::selectRaw('stage, COUNT(*) as count')
            ->groupBy('stage')
            ->pluck('count', 'stage');
        
        $demandsByPriority = Demand::selectRaw('priority, COUNT(*) as count')
            ->groupBy('priority')
            ->pluck('count', 'priority');

        return [
            Stat::make('Total de Demandas', $totalDemands)
                ->description('Total geral de demandas')
                ->descriptionIcon('heroicon-m-arrow-trending-up')
                ->color('primary'),
            
            Stat::make('Em Progresso', $demandsByStage->get('em_progresso', 0))
                ->description('Demandas sendo desenvolvidas')
                ->descriptionIcon('heroicon-m-clock')
                ->color('warning'),
            
            Stat::make('A Fazer', $demandsByStage->get('a_fazer', 0))
                ->description('Demandas aguardando desenvolvimento')
                ->descriptionIcon('heroicon-m-queue-list')
                ->color('info'),
            
            Stat::make('Alta Prioridade', $demandsByPriority->get('alta', 0))
                ->description('Demandas com prioridade alta')
                ->descriptionIcon('heroicon-m-exclamation-triangle')
                ->color('danger'),
        ];
    }
}