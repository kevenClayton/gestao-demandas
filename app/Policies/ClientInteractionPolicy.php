<?php

namespace App\Policies;

use App\Models\ClientInteraction;
use App\Models\User;

class ClientInteractionPolicy
{
    public function viewAny(User $user): bool
    {
        return true; // Todos podem ver interações
    }

    public function view(User $user, ClientInteraction $clientInteraction): bool
    {
        return $user->isAdmin() 
            || $user->isManager()
            || $clientInteraction->user_id === $user->id
            || $clientInteraction->demand->responsibles->contains($user)
            || $clientInteraction->demand->created_by === $user->id;
    }

    public function create(User $user): bool
    {
        return true; // Todos podem criar interações
    }

    public function update(User $user, ClientInteraction $clientInteraction): bool
    {
        return $user->isAdmin() 
            || $user->isManager()
            || $clientInteraction->user_id === $user->id;
    }

    public function delete(User $user, ClientInteraction $clientInteraction): bool
    {
        return $user->isAdmin() 
            || $user->isManager()
            || $clientInteraction->user_id === $user->id;
    }

    public function restore(User $user, ClientInteraction $clientInteraction): bool
    {
        return $user->isAdmin();
    }

    public function forceDelete(User $user, ClientInteraction $clientInteraction): bool
    {
        return $user->isAdmin();
    }
}
