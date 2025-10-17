<?php

namespace App\Filament\Pages;

use App\Models\Demand;
use App\Models\Team;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Pages\Page;
use Illuminate\Contracts\Support\Htmlable;

class KanbanBoard extends Page
{
    protected static ?string $navigationIcon = 'heroicon-o-view-columns';
    protected static ?string $navigationLabel = 'Kanban Board';
    protected static ?string $title = 'Quadro Kanban';
    protected static string $view = 'filament.pages.kanban-board';
    protected static ?int $navigationSort = 1;

    public $teamFilter = null;
    public $searchTerm = '';

    protected function getHeaderActions(): array
    {
        return [
            \Filament\Actions\Action::make('createDemand')
                ->label('Nova Demanda')
                ->icon('heroicon-o-plus')
                ->color('primary')
                ->form([
                    TextInput::make('title')
                        ->label('Título')
                        ->required()
                        ->maxLength(500),
                    
                    Select::make('team_id')
                        ->label('Equipe/Setor')
                        ->relationship('team', 'name')
                        ->searchable()
                        ->preload(),
                    
                    Select::make('priority')
                        ->label('Prioridade')
                        ->options([
                            'baixa' => 'Baixa',
                            'media' => 'Média',
                            'alta' => 'Alta',
                        ])
                        ->required()
                        ->default('media'),
                    
                    Select::make('origin')
                        ->label('Origem')
                        ->options([
                            'sistema' => 'Sistema',
                            'email' => 'E-mail',
                            'whatsapp' => 'WhatsApp',
                            'formulario' => 'Formulário',
                            'outros' => 'Outros',
                        ])
                        ->required()
                        ->default('sistema'),
                ])
                ->action(function (array $data): void {
                    $data['created_by'] = auth()->id();
                    $data['stage'] = 'descricao';
                    
                    Demand::create($data);
                    
                    $this->dispatch('demand-created');
                }),
        ];
    }

    public function getTitle(): string | Htmlable
    {
        return 'Gestão de Demandas - Kanban';
    }

    public function getDemandsByStage(): array
    {
        $query = Demand::with(['team', 'responsibles']);

        if ($this->teamFilter) {
            $query->where('team_id', $this->teamFilter);
        }

        if ($this->searchTerm) {
            $query->where('title', 'like', '%' . $this->searchTerm . '%');
        }

        $demands = $query->orderBy('priority_order')
            ->orderBy('created_at', 'desc')
            ->get()
            ->groupBy('stage');

        $stages = ['descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado'];
        $stageLabels = [
            'descricao' => 'Descrição',
            'em_progresso' => 'Em Progresso',
            'a_fazer' => 'A Fazer',
            'testando' => 'Testando',
            'publicado' => 'Publicado',
        ];

        $result = [];
        foreach ($stages as $stage) {
            $result[$stage] = [
                'label' => $stageLabels[$stage],
                'demands' => $demands->get($stage, collect()),
                'count' => $demands->get($stage, collect())->count(),
            ];
        }

        return $result;
    }

    public function getTeams(): array
    {
        return Team::pluck('name', 'id')->toArray();
    }

    public function updateStage($demandId, $newStage): void
    {
        $demand = Demand::findOrFail($demandId);
        $demand->update(['stage' => $newStage]);
        
        $this->dispatch('demand-updated');
    }

    public function getStageGradient($stage): string
    {
        return match($stage) {
            'descricao' => 'from-blue-500 to-blue-600',
            'em_progresso' => 'from-yellow-500 to-yellow-600',
            'a_fazer' => 'from-cyan-500 to-cyan-600',
            'testando' => 'from-gray-500 to-gray-600',
            'publicado' => 'from-green-500 to-green-600',
            default => 'from-gray-500 to-gray-600',
        };
    }

    public function getPriorityClass($priority): string
    {
        return match($priority) {
            'alta' => 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
            'media' => 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
            'baixa' => 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
            default => 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
        };
    }
}