<?php

namespace App\Filament\Resources\DemandResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class InteractionsRelationManager extends RelationManager
{
    protected static string $relationship = 'interactions';
    protected static ?string $title = 'Interações com Cliente';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Textarea::make('message')
                    ->label('Mensagem')
                    ->required()
                    ->rows(4),
                
                Forms\Components\Toggle::make('is_internal')
                    ->label('Mensagem Interna')
                    ->default(false)
                    ->helperText('Marque se esta mensagem é apenas para uso interno da equipe'),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('message')
            ->columns([
                Tables\Columns\Layout\Split::make([
                    Tables\Columns\Layout\Stack::make([
                        Tables\Columns\TextColumn::make('user.name')
                            ->label('Usuário')
                            ->default('Sistema')
                            ->weight('bold')
                            ->color('primary'),
                        
                        Tables\Columns\TextColumn::make('created_at')
                            ->label('Enviado')
                            ->since()
                            ->color('gray')
                            ->size('sm'),
                    ])->space(1),
                    
                    Tables\Columns\IconColumn::make('is_internal')
                        ->label('')
                        ->boolean()
                        ->trueIcon('heroicon-o-lock-closed')
                        ->falseIcon('heroicon-o-globe-alt')
                        ->trueColor('warning')
                        ->falseColor('success')
                        ->grow(false),
                ]),
                
                Tables\Columns\TextColumn::make('message')
                    ->label('Mensagem')
                    ->wrap()
                    ->searchable(),
            ])
            ->filters([
                Tables\Filters\TernaryFilter::make('is_internal')
                    ->label('Tipo')
                    ->placeholder('Todas')
                    ->trueLabel('Internas')
                    ->falseLabel('Públicas'),
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make()
                    ->mutateFormDataUsing(function (array $data): array {
                        $data['user_id'] = auth()->id();
                        $data['created_at'] = now();
                        return $data;
                    }),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('created_at', 'desc')
            ->emptyStateHeading('Nenhuma interação')
            ->emptyStateDescription('Adicione a primeira interação com o cliente para esta demanda.')
            ->emptyStateIcon('heroicon-o-chat-bubble-left-right');
    }
}