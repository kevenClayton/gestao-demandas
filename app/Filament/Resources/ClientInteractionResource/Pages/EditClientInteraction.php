<?php

namespace App\Filament\Resources\ClientInteractionResource\Pages;

use App\Filament\Resources\ClientInteractionResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditClientInteraction extends EditRecord
{
    protected static string $resource = ClientInteractionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}