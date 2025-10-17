<?php

namespace App\Filament\Resources\ClientInteractionResource\Pages;

use App\Filament\Resources\ClientInteractionResource;
use Filament\Resources\Pages\CreateRecord;

class CreateClientInteraction extends CreateRecord
{
    protected static string $resource = ClientInteractionResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $data['user_id'] = auth()->id();
        $data['created_at'] = now();

        return $data;
    }
}