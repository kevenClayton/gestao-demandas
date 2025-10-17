<?php

namespace App\Filament\Resources\DemandResource\RelationManagers;

use App\Models\ChecklistTemplate;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class ChecklistsRelationManager extends RelationManager
{
    protected static string $relationship = 'checklists';
    protected static ?string $title = 'Checklists por Fase';

    public function form(Form $form): Form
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
                
                Forms\Components\Toggle::make('is_completed')
                    ->label('Concluído')
                    ->default(false),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('title')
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
                    })
                    ->sortable(),
                
                Tables\Columns\TextColumn::make('title')
                    ->label('Título')
                    ->searchable()
                    ->sortable(),
                
                Tables\Columns\IconColumn::make('is_completed')
                    ->label('Concluído')
                    ->boolean()
                    ->trueIcon('heroicon-o-check-circle')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('success')
                    ->falseColor('danger'),
                
                Tables\Columns\TextColumn::make('position')
                    ->label('Posição')
                    ->sortable(),
                
                Tables\Columns\TextColumn::make('completed_at')
                    ->label('Concluído em')
                    ->dateTime('d/m/Y H:i')
                    ->placeholder('Não concluído'),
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
                
                Tables\Filters\TernaryFilter::make('is_completed')
                    ->label('Status')
                    ->placeholder('Todos')
                    ->trueLabel('Concluídos')
                    ->falseLabel('Pendentes'),
            ])
            ->headerActions([
                Tables\Actions\Action::make('apply_templates')
                    ->label('Aplicar Templates')
                    ->icon('heroicon-o-clipboard-document-list')
                    ->color('info')
                    ->form([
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
                    ])
                    ->action(function (array $data) {
                        $demand = $this->getOwnerRecord();
                        $stage = $data['stage'];
                        
                        // Buscar templates para a fase
                        $templates = ChecklistTemplate::where('stage', $stage)
                            ->orderBy('position')
                            ->get();
                        
                        foreach ($templates as $template) {
                            // Verificar se já existe um checklist com o mesmo título na mesma fase
                            $existingChecklist = $demand->checklists()
                                ->where('stage', $stage)
                                ->where('title', $template->title)
                                ->exists();
                            
                            if (!$existingChecklist) {
                                $demand->checklists()->create([
                                    'stage' => $template->stage,
                                    'title' => $template->title,
                                    'position' => $template->position,
                                    'is_completed' => false,
                                    'created_at' => now(),
                                ]);
                            }
                        }
                    }),
                
                Tables\Actions\CreateAction::make()
                    ->mutateFormDataUsing(function (array $data): array {
                        $data['created_at'] = now();
                        return $data;
                    }),
            ])
            ->actions([
                Tables\Actions\Action::make('toggle_completion')
                    ->label(fn ($record) => $record->is_completed ? 'Marcar Pendente' : 'Marcar Concluído')
                    ->icon(fn ($record) => $record->is_completed ? 'heroicon-o-x-circle' : 'heroicon-o-check-circle')
                    ->color(fn ($record) => $record->is_completed ? 'danger' : 'success')
                    ->action(function ($record) {
                        $record->update([
                            'is_completed' => !$record->is_completed,
                            'completed_at' => $record->is_completed ? null : now(),
                        ]);
                    }),
                
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\BulkAction::make('mark_completed')
                        ->label('Marcar como Concluído')
                        ->icon('heroicon-o-check-circle')
                        ->color('success')
                        ->action(fn ($records) => $records->each(fn ($record) => $record->update([
                            'is_completed' => true,
                            'completed_at' => now(),
                        ]))),
                    
                    Tables\Actions\BulkAction::make('mark_pending')
                        ->label('Marcar como Pendente')
                        ->icon('heroicon-o-x-circle')
                        ->color('warning')
                        ->action(fn ($records) => $records->each(fn ($record) => $record->update([
                            'is_completed' => false,
                            'completed_at' => null,
                        ]))),
                    
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('stage')
            ->defaultSort('position')
            ->emptyStateHeading('Nenhum checklist')
            ->emptyStateDescription('Adicione itens de checklist ou aplique templates para esta demanda.')
            ->emptyStateIcon('heroicon-o-clipboard-document-list');
    }
}