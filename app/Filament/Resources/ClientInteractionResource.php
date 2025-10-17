<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ClientInteractionResource\Pages;
use App\Models\ClientInteraction;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ClientInteractionResource extends Resource
{
    protected static ?string $model = ClientInteraction::class;
    protected static ?string $navigationIcon = 'heroicon-o-chat-bubble-left-right';
    protected static ?string $navigationLabel = 'Interações com Cliente';
    protected static ?string $modelLabel = 'Interação';
    protected static ?string $pluralModelLabel = 'Interações';
    protected static ?int $navigationSort = 4;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('demand_id')
                    ->label('Demanda')
                    ->relationship('demand', 'title')
                    ->searchable()
                    ->required(),
                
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

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('demand.title')
                    ->label('Demanda')
                    ->searchable()
                    ->limit(50),
                
                Tables\Columns\TextColumn::make('user.name')
                    ->label('Usuário')
                    ->searchable()
                    ->default('Sistema'),
                
                Tables\Columns\TextColumn::make('message')
                    ->label('Mensagem')
                    ->limit(100)
                    ->wrap(),
                
                Tables\Columns\IconColumn::make('is_internal')
                    ->label('Interno')
                    ->boolean()
                    ->trueIcon('heroicon-o-lock-closed')
                    ->falseIcon('heroicon-o-globe-alt'),
                
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Enviado em')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('demand')
                    ->label('Demanda')
                    ->relationship('demand', 'title'),
                
                Tables\Filters\TernaryFilter::make('is_internal')
                    ->label('Tipo de Mensagem')
                    ->placeholder('Todas')
                    ->trueLabel('Apenas Internas')
                    ->falseLabel('Apenas Públicas'),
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
            ->defaultSort('created_at', 'desc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListClientInteractions::route('/'),
            'create' => Pages\CreateClientInteraction::route('/create'),
            'edit' => Pages\EditClientInteraction::route('/{record}/edit'),
        ];
    }
}