<?php

namespace App\Observers;

use App\Models\Demand;
use App\Models\ChecklistTemplate;

class DemandObserver
{
    public function created(Demand $demand): void
    {
        // Aplicar templates de checklist para a fase inicial
        $this->applyChecklistTemplates($demand, $demand->stage);
    }

    public function updated(Demand $demand): void
    {
        // Verificar se a fase foi alterada
        if ($demand->wasChanged('stage')) {
            $newStage = $demand->stage;
            
            // Aplicar templates para a nova fase se ainda não existirem checklists
            $existingChecklists = $demand->checklists()->where('stage', $newStage)->count();
            
            if ($existingChecklists === 0) {
                $this->applyChecklistTemplates($demand, $newStage);
            }
        }
    }

    private function applyChecklistTemplates(Demand $demand, string $stage): void
    {
        $templates = ChecklistTemplate::where('stage', $stage)
            ->orderBy('position')
            ->get();

        foreach ($templates as $template) {
            // Verificar se já existe um checklist com o mesmo título na mesma fase
            $existingChecklist = $demand->checklists()
                ->where('stage', $stage)
                ->where('title', $template->title)
                ->exists();

            if (!$existingChecklist) {
                $demand->checklists()->create([
                    'stage' => $template->stage,
                    'title' => $template->title,
                    'position' => $template->position,
                    'is_completed' => false,
                    'created_at' => now(),
                ]);
            }
        }
    }
}
