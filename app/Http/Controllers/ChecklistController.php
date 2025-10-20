<?php

namespace App\Http\Controllers;

use App\Models\Checklist;
use App\Models\ChecklistTemplate;
use App\Models\Demand;
use Illuminate\Http\Request;

class ChecklistController extends Controller
{
    public function store(Request $request, Demand $demand)
    {
        $validated = $request->validate([
            'stage' => 'required|in:descricao,em_progresso,a_fazer,testando,publicado',
            'title' => 'required|string|max:500',
            'position' => 'integer|min:0',
        ]);

        $validated['demand_id'] = $demand->id;
        $validated['created_at'] = now();

        $checklist = Checklist::create($validated);

        return response()->json($checklist);
    }

    public function update(Request $request, Checklist $checklist)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:500',
            'is_completed' => 'sometimes|boolean',
            'position' => 'sometimes|integer|min:0',
        ]);

        if (isset($validated['is_completed'])) {
            $validated['completed_at'] = $validated['is_completed'] ? now() : null;
        }

        $checklist->update($validated);

        return response()->json($checklist);
    }

    public function destroy(Checklist $checklist)
    {
        $checklist->delete();

        return response()->json(['success' => true]);
    }

    public function applyTemplates(Request $request, Demand $demand)
    {
        $validated = $request->validate([
            'stage' => 'required|in:descricao,em_progresso,a_fazer,testando,publicado',
        ]);

        $stage = $validated['stage'];

        // Buscar templates para a fase
        $templates = ChecklistTemplate::where('stage', $stage)
            ->orderBy('position')
            ->get();

        $created = [];
        foreach ($templates as $template) {
            // Verificar se já existe um checklist com o mesmo título na mesma fase
            $existingChecklist = $demand->checklists()
                ->where('stage', $stage)
                ->where('title', $template->title)
                ->exists();

            if (!$existingChecklist) {
                $checklist = $demand->checklists()->create([
                    'stage' => $template->stage,
                    'title' => $template->title,
                    'position' => $template->position,
                    'is_completed' => false,
                    'created_at' => now(),
                ]);
                $created[] = $checklist;
            }
        }

        return response()->json(['created' => $created]);
    }

    public function toggleCompletion(Checklist $checklist)
    {
        $checklist->update([
            'is_completed' => !$checklist->is_completed,
            'completed_at' => $checklist->is_completed ? null : now(),
        ]);

        return response()->json($checklist);
    }
}
