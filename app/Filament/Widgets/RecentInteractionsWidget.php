<?php

namespace App\Filament\Widgets;

use App\Models\ClientInteraction;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentInteractionsWidget extends BaseWidget
{
    protected static ?string $heading = 'Interações Recentes';
    protected int | string | array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->query(
                ClientInteraction::with(['demand', 'user'])->latest()->limit(10)
            )
            ->columns([
                Tables\Columns\TextColumn::make('demand.title')
                    ->label('Demanda')
                    ->limit(40)
                    ->searchable(),
                
                Tables\Columns\TextColumn::make('user.name')
                    ->label('Usuário')
                    ->default('Sistema')
                    ->badge()
                    ->color('primary'),
                
                Tables\Columns\TextColumn::make('message')
                    ->label('Mensagem')
                    ->limit(80)
                    ->wrap(),
                
                Tables\Columns\IconColumn::make('is_internal')
                    ->label('')
                    ->boolean()
                    ->trueIcon('heroicon-o-lock-closed')
                    ->falseIcon('heroicon-o-globe-alt')
                    ->trueColor('warning')
                    ->falseColor('success'),
                
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Horário')
                    ->since()
                    ->sortable(),
            ])
            ->actions([
                Tables\Actions\Action::make('view_demand')
                    ->label('Ver Demanda')
                    ->icon('heroicon-o-eye')
                    ->url(fn (ClientInteraction $record): string => 
                        route('filament.gestao.resources.demands.edit', $record->demand_id)
                    )
                    ->openUrlInNewTab(),
            ]);
    }
}