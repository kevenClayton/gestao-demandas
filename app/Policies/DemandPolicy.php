<?php

namespace App\Policies;

use App\Models\Demand;
use App\Models\User;

class DemandPolicy
{
    public function viewAny(User $user): bool
    {
        return true; // Todos podem ver a lista
    }

    public function view(User $user, Demand $demand): bool
    {
        return $user->isAdmin() 
            || $user->isManager()
            || $demand->responsibles->contains($user)
            || $demand->created_by === $user->id;
    }

    public function create(User $user): bool
    {
        return $user->isAdmin() || $user->isManager() || $user->isUser();
    }

    public function update(User $user, Demand $demand): bool
    {
        return $user->isAdmin() 
            || $user->isManager()
            || $demand->responsibles->contains($user);
    }

    public function delete(User $user, Demand $demand): bool
    {
        return $user->isAdmin() || $user->isManager();
    }

    public function restore(User $user, Demand $demand): bool
    {
        return $user->isAdmin();
    }

    public function forceDelete(User $user, Demand $demand): bool
    {
        return $user->isAdmin();
    }
}
