<x-filament-panels::page>
    <div class="space-y-6">
        <!-- Filtros superiores -->
        <div class="flex flex-col lg:flex-row gap-4 bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div class="flex-1">
                <label for="search" class="sr-only">Buscar demandas</label>
                <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <x-heroicon-o-magnifying-glass class="h-5 w-5 text-gray-400" />
                    </div>
                    <input 
                        type="text" 
                        id="search"
                        wire:model.live="searchTerm"
                        class="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Buscar em todas as demandas..."
                    >
                </div>
            </div>
            
            <div class="w-full lg:w-64">
                <select 
                    wire:model.live="teamFilter"
                    class="block w-full py-2 px-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100"
                >
                    <option value="">Todas as equipes</option>
                    @foreach($this->getTeams() as $id => $name)
                        <option value="{{ $id }}">{{ $name }}</option>
                    @endforeach
                </select>
            </div>
        </div>

        <!-- Kanban Board -->
        <div class="flex gap-6 overflow-x-auto pb-4 min-h-[600px]" wire:poll.5s>
            @foreach($this->getDemandsByStage() as $stage => $data)
                <div class="flex-shrink-0 w-80">
                    <!-- Header da coluna -->
                    <div class="bg-gradient-to-r {{ $this->getStageGradient($stage) }} p-4 rounded-t-xl">
                        <div class="flex items-center justify-between">
                            <h3 class="font-semibold text-white text-lg">
                                {{ $data['label'] }}
                            </h3>
                            <span class="bg-white/20 text-white text-sm font-medium px-2 py-1 rounded-full">
                                {{ $data['count'] }}
                            </span>
                        </div>
                    </div>
                    
                    <!-- Cards das demandas -->
                    <div class="bg-gray-50 dark:bg-gray-800 border-x border-b border-gray-200 dark:border-gray-700 rounded-b-xl p-4 space-y-3 min-h-[500px]">
                        @forelse($data['demands'] as $demand)
                            <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow cursor-pointer"
                                 onclick="window.open('{{ route('filament.gestao.resources.demands.edit', $demand->id) }}', '_blank')">
                                <!-- Título e prioridade -->
                                <div class="flex items-start justify-between mb-3">
                                    <h4 class="font-medium text-gray-900 dark:text-gray-100 text-sm leading-tight flex-1 mr-2">
                                        {{ Str::limit($demand->title, 60) }}
                                    </h4>
                                    <span class="flex-shrink-0 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium {{ $this->getPriorityClass($demand->priority) }}">
                                        {{ ucfirst($demand->priority) }}
                                    </span>
                                </div>

                                <!-- Informações da demanda -->
                                <div class="space-y-2">
                                    @if($demand->team)
                                        <div class="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                            <x-heroicon-o-user-group class="h-4 w-4 mr-1" />
                                            {{ $demand->team->name }}
                                        </div>
                                    @endif
                                    
                                    @if($demand->general_deadline)
                                        <div class="flex items-center text-xs {{ $demand->general_deadline->isPast() ? 'text-red-500' : 'text-gray-500 dark:text-gray-400' }}">
                                            <x-heroicon-o-calendar-days class="h-4 w-4 mr-1" />
                                            {{ $demand->general_deadline->format('d/m/Y H:i') }}
                                        </div>
                                    @endif
                                    
                                    <div class="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                        <x-heroicon-o-clock class="h-4 w-4 mr-1" />
                                        {{ $demand->created_at->format('d/m/Y H:i') }}
                                    </div>
                                </div>

                                <!-- Responsáveis -->
                                @if($demand->responsibles->isNotEmpty())
                                    <div class="mt-3 flex items-center">
                                        <div class="flex -space-x-2">
                                            @foreach($demand->responsibles->take(3) as $responsible)
                                                <div class="inline-flex items-center justify-center w-6 h-6 bg-primary-500 rounded-full text-xs font-medium text-white border-2 border-white dark:border-gray-900">
                                                    {{ substr($responsible->name, 0, 1) }}
                                                </div>
                                            @endforeach
                                            @if($demand->responsibles->count() > 3)
                                                <div class="inline-flex items-center justify-center w-6 h-6 bg-gray-400 rounded-full text-xs font-medium text-white border-2 border-white dark:border-gray-900">
                                                    +{{ $demand->responsibles->count() - 3 }}
                                                </div>
                                            @endif
                                        </div>
                                    </div>
                                @endif
                            </div>
                        @empty
                            <div class="flex items-center justify-center h-32 text-gray-400 dark:text-gray-500">
                                <div class="text-center">
                                    <x-heroicon-o-inbox class="h-8 w-8 mx-auto mb-2" />
                                    <p class="text-sm">Nenhuma demanda</p>
                                </div>
                            </div>
                        @endforelse
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    @script
    <script>
        $wire.on('demand-created', () => {
            // Refresh da página após criar demanda
            window.location.reload();
        });
        
        $wire.on('demand-updated', () => {
            // Refresh da página após atualizar demanda
            window.location.reload();
        });
    </script>
    @endscript
</x-filament-panels::page>