<?php

namespace App\Filament\Resources\ClientInteractionResource\Pages;

use App\Filament\Resources\ClientInteractionResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListClientInteractions extends ListRecords
{
    protected static string $resource = ClientInteractionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}