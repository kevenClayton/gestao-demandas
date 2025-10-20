<?php

namespace App\Http\Controllers;

use App\Models\Demand;
use App\Models\Team;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DemandController extends Controller
{
    public function index(Request $request)
    {
        $query = Demand::with(['team', 'responsibles', 'creator']);

        if ($request->stage) {
            $query->where('stage', $request->stage);
        }

        if ($request->priority) {
            $query->where('priority', $request->priority);
        }

        if ($request->team) {
            $query->where('team_id', $request->team);
        }

        if ($request->search) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $demands = $query->orderBy('created_at', 'desc')->paginate(15);

        return Inertia::render('Demands/Index', [
            'demands' => $demands,
            'teams' => Team::all(),
            'filters' => $request->only(['stage', 'priority', 'team', 'search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Demands/Create', [
            'teams' => Team::all(),
            'users' => User::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:500',
            'description' => 'nullable|string',
            'team_id' => 'nullable|exists:teams,id',
            'priority' => 'required|in:baixa,media,alta',
            'origin' => 'required|in:sistema,email,whatsapp,formulario,outros',
            'general_deadline' => 'nullable|date',
            'responsibles' => 'nullable|array',
            'responsibles.*' => 'exists:users,id',
        ]);

        $validated['created_by'] = auth()->id();
        $validated['stage'] = 'descricao';

        $demand = Demand::create($validated);

        if (isset($validated['responsibles'])) {
            $demand->responsibles()->sync($validated['responsibles']);
        }

        return redirect()->route('demands.index')
            ->with('success', 'Demanda criada com sucesso!');
    }

    public function show(Demand $demand)
    {
        $demand->load(['team', 'responsibles', 'creator', 'checklists', 'interactions.user', 'phaseData']);

        return Inertia::render('Demands/Show', [
            'demand' => $demand,
        ]);
    }

    public function edit(Demand $demand)
    {
        $demand->load(['team', 'responsibles']);

        return Inertia::render('Demands/Edit', [
            'demand' => $demand,
            'teams' => Team::all(),
            'users' => User::all(),
        ]);
    }

    public function update(Request $request, Demand $demand)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:500',
            'description' => 'nullable|string',
            'team_id' => 'nullable|exists:teams,id',
            'stage' => 'required|in:descricao,em_progresso,a_fazer,testando,publicado',
            'priority' => 'required|in:baixa,media,alta',
            'origin' => 'required|in:sistema,email,whatsapp,formulario,outros',
            'general_deadline' => 'nullable|date',
            'responsibles' => 'nullable|array',
            'responsibles.*' => 'exists:users,id',
        ]);

        $demand->update($validated);

        if (isset($validated['responsibles'])) {
            $demand->responsibles()->sync($validated['responsibles']);
        }

        return redirect()->route('demands.show', $demand)
            ->with('success', 'Demanda atualizada com sucesso!');
    }

    public function destroy(Demand $demand)
    {
        $demand->delete();

        return redirect()->route('demands.index')
            ->with('success', 'Demanda removida com sucesso!');
    }
}
