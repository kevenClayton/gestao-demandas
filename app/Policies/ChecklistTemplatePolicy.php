<?php

namespace App\Policies;

use App\Models\ChecklistTemplate;
use App\Models\User;

class ChecklistTemplatePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin() || $user->isManager();
    }

    public function view(User $user, ChecklistTemplate $checklistTemplate): bool
    {
        return $user->isAdmin() || $user->isManager();
    }

    public function create(User $user): bool
    {
        return $user->isAdmin() || $user->isManager();
    }

    public function update(User $user, ChecklistTemplate $checklistTemplate): bool
    {
        return $user->isAdmin() || $user->isManager();
    }

    public function delete(User $user, ChecklistTemplate $checklistTemplate): bool
    {
        return $user->isAdmin();
    }

    public function restore(User $user, ChecklistTemplate $checklistTemplate): bool
    {
        return $user->isAdmin();
    }

    public function forceDelete(User $user, ChecklistTemplate $checklistTemplate): bool
    {
        return $user->isAdmin();
    }
}
