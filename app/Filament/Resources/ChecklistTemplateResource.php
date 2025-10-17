<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ChecklistTemplateResource\Pages;
use App\Models\ChecklistTemplate;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ChecklistTemplateResource extends Resource
{
    protected static ?string $model = ChecklistTemplate::class;
    protected static ?string $navigationIcon = 'heroicon-o-clipboard-document-list';
    protected static ?string $navigationLabel = 'Templates de Checklist';
    protected static ?string $modelLabel = 'Template de Checklist';
    protected static ?string $pluralModelLabel = 'Templates de Checklist';
    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('stage')
                    ->label('Fase')
                    ->options([
                        'descricao' => 'Descrição',
                        'em_progresso' => 'Em Progresso',
                        'a_fazer' => 'A Fazer',
                        'testando' => 'Testando',
                        'publicado' => 'Publicado',
                    ])
                    ->required(),
                
                Forms\Components\TextInput::make('title')
                    ->label('Título do Checklist')
                    ->required()
                    ->maxLength(500),
                
                Forms\Components\TextInput::make('position')
                    ->label('Posição')
                    ->numeric()
                    ->default(0),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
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
                
                Tables\Columns\TextColumn::make('title')
                    ->label('Título')
                    ->searchable()
                    ->sortable(),
                
                Tables\Columns\TextColumn::make('position')
                    ->label('Posição')
                    ->sortable(),
                
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Criado em')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('stage')
                    ->label('Fase')
                    ->options([
                        'descricao' => 'Descrição',
                        'em_progresso' => 'Em Progresso',
                        'a_fazer' => 'A Fazer',
                        'testando' => 'Testando',
                        'publicado' => 'Publicado',
                    ]),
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
            ->defaultSort('stage')
            ->defaultSort('position');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListChecklistTemplates::route('/'),
            'create' => Pages\CreateChecklistTemplate::route('/create'),
            'edit' => Pages\EditChecklistTemplate::route('/{record}/edit'),
        ];
    }
}