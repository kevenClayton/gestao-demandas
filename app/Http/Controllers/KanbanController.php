<?php

namespace App\Http\Controllers;

use App\Models\Demand;
use App\Models\Team;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KanbanController extends Controller
{
    public function index(Request $request)
    {
        $query = Demand::with(['team', 'responsibles', 'interactions.user']);

        if ($request->team_filter) {
            $query->where('team_id', $request->team_filter);
        }

        if ($request->search) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $demands = $query->orderBy('priority_order')
            ->orderBy('created_at', 'desc')
            ->get();

        $teams = Team::all();

        return Inertia::render('Kanban', [
            'demands' => $demands,
            'teams' => $teams,
            'filters' => [
                'team_filter' => $request->team_filter,
                'search' => $request->search,
            ],
        ]);
    }

    public function updateStage(Request $request, Demand $demand)
    {
        $request->validate([
            'stage' => 'required|in:descricao,em_progresso,a_fazer,testando,publicado',
        ]);

        $demand->update(['stage' => $request->stage]);

        return response()->json(['success' => true]);
    }
}
