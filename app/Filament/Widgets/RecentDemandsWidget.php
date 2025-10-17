<?php

namespace App\Filament\Widgets;

use App\Models\Demand;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentDemandsWidget extends BaseWidget
{
    protected static ?string $heading = 'Demandas Recentes';

    public function table(Table $table): Table
    {
        return $table
            ->query(
                Demand::query()->latest()->limit(5)
            )
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->label('Título')
                    ->limit(50),
                
                Tables\Columns\TextColumn::make('stage')
                    ->label('Fase')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'descricao' => 'primary',
                        'em_progresso' => 'warning',
                        'a_fazer' => 'info',
                        'testando' => 'secondary',
                        'publicado' => 'success',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'descricao' => 'Descrição',
                        'em_progresso' => 'Em Progresso',
                        'a_fazer' => 'A Fazer',
                        'testando' => 'Testando',
                        'publicado' => 'Publicado',
                    }),
                
                Tables\Columns\TextColumn::make('priority')
                    ->label('Prioridade')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'alta' => 'danger',
                        'media' => 'warning',
                        'baixa' => 'success',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'alta' => 'Alta',
                        'media' => 'Média',
                        'baixa' => 'Baixa',
                    }),
                
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Criado em')
                    ->dateTime('d/m/Y H:i'),
            ]);
    }
}