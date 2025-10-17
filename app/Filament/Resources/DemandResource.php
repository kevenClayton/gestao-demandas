<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DemandResource\Pages;
use App\Models\Demand;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class DemandResource extends Resource
{
    protected static ?string $model = Demand::class;
    protected static ?string $navigationIcon = 'heroicon-o-ticket';
    protected static ?string $navigationLabel = 'Demandas';
    protected static ?string $modelLabel = 'Demanda';
    protected static ?string $pluralModelLabel = 'Demandas';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Informações Básicas')
                    ->schema([
                        Forms\Components\TextInput::make('title')
                            ->label('Título')
                            ->required()
                            ->maxLength(500),
                        
                        Forms\Components\RichEditor::make('description')
                            ->label('Descrição')
                            ->columnSpanFull(),
                        
                        Forms\Components\Select::make('team_id')
                            ->label('Equipe/Setor')
                            ->relationship('team', 'name')
                            ->searchable()
                            ->preload(),
                        
                        Forms\Components\Select::make('origin')
                            ->label('Origem')
                            ->options([
                                'sistema' => 'Sistema',
                                'email' => 'E-mail',
                                'whatsapp' => 'WhatsApp',
                                'formulario' => 'Formulário',
                                'outros' => 'Outros',
                            ])
                            ->required(),
                    ])
                    ->columns(2),

                Forms\Components\Section::make('Status e Prioridade')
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
                        
                        Forms\Components\Select::make('priority')
                            ->label('Prioridade')
                            ->options([
                                'baixa' => 'Baixa',
                                'media' => 'Média',
                                'alta' => 'Alta',
                            ])
                            ->required(),
                        
                        Forms\Components\DateTimePicker::make('general_deadline')
                            ->label('Prazo Geral'),
                    ])
                    ->columns(3),

                Forms\Components\Section::make('Responsáveis')
                    ->schema([
                        Forms\Components\Select::make('responsibles')
                            ->label('Responsáveis')
                            ->relationship('responsibles', 'name')
                            ->multiple()
                            ->searchable()
                            ->preload(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->label('Título')
                    ->searchable()
                    ->sortable()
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
                
                Tables\Columns\TextColumn::make('team.name')
                    ->label('Equipe')
                    ->sortable(),
                
                Tables\Columns\TextColumn::make('origin')
                    ->label('Origem')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => ucfirst($state)),
                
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
                
                Tables\Filters\SelectFilter::make('priority')
                    ->label('Prioridade')
                    ->options([
                        'alta' => 'Alta',
                        'media' => 'Média',
                        'baixa' => 'Baixa',
                    ]),
                
                Tables\Filters\SelectFilter::make('team')
                    ->label('Equipe')
                    ->relationship('team', 'name'),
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

    public static function getRelations(): array
    {
        return [
            \App\Filament\Resources\DemandResource\RelationManagers\ChecklistsRelationManager::class,
            \App\Filament\Resources\DemandResource\RelationManagers\InteractionsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDemands::route('/'),
            'create' => Pages\CreateDemand::route('/create'),
            'edit' => Pages\EditDemand::route('/{record}/edit'),
        ];
    }
}