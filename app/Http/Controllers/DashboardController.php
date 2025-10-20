<?php

namespace App\Http\Controllers;

use App\Models\Demand;
use App\Models\Team;
use App\Models\ClientInteraction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'total_demands' => Demand::count(),
            'demands_by_stage' => Demand::selectRaw('stage, COUNT(*) as count')
                ->groupBy('stage')
                ->pluck('count', 'stage'),
            'demands_by_priority' => Demand::selectRaw('priority, COUNT(*) as count')
                ->groupBy('priority')
                ->pluck('count', 'priority'),
            'demands_by_team' => Demand::with('team')
                ->selectRaw('team_id, COUNT(*) as count')
                ->groupBy('team_id')
                ->get()
                ->map(function ($item) {
                    return [
                        'team_name' => $item->team ? $item->team->name : 'Sem Equipe',
                        'team_color' => $item->team ? $item->team->color : '#6B7280',
                        'count' => $item->count,
                    ];
                }),
        ];

        $recent_demands = Demand::with(['team', 'responsibles'])
            ->latest()
            ->limit(5)
            ->get();

        $recent_interactions = ClientInteraction::with(['demand', 'user'])
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recent_demands' => $recent_demands,
            'recent_interactions' => $recent_interactions,
        ]);
    }
}
