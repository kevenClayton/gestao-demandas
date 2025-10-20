<template>
  <AppLayout>
    <template #header>
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
          Quadro Kanban
        </h2>
      </div>
    </template>

    <div class="flex h-screen bg-gray-50 dark:bg-gray-900">
      <!-- Sidebar -->
      <div class="w-80 bg-white dark:bg-gray-800 shadow-sm border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <!-- Search -->
        <div class="p-4 border-b border-gray-200 dark:border-gray-700">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar em todas as demandas..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Team Filter -->
        <div class="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">EQUIPE/SETOR</h3>
          <select
            v-model="selectedTeam"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          >
            <option value="">Todas as Equipes</option>
            <option v-for="team in teams" :key="team.id" :value="team.id">
              {{ team.name }}
            </option>
          </select>
        </div>

        <!-- Demand Search -->
        <div class="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">BUSCAR DEMANDA</h3>
          <div class="relative">
            <input
              v-model="demandSearch"
              type="text"
              placeholder="Buscar demanda"
              class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Stages List -->
        <div class="flex-1 overflow-y-auto p-4">
          <div v-for="stage in stages" :key="stage.id" class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center">
                <div
                  :class="[
                    'w-3 h-3 rounded-full mr-2',
                    stageColors[stage.id] || 'bg-gray-400'
                  ]"
                ></div>
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {{ stage.name }}
                </span>
              </div>
              <span class="text-xs text-gray-500 dark:text-gray-400">
                {{ getDemandsByStage(stage.id).length }}
              </span>
            </div>

            <div class="space-y-2">
              <div
                v-for="demand in getDemandsByStage(stage.id)"
                :key="demand.id"
                @click="selectDemand(demand)"
                :class="[
                  'p-3 rounded-lg cursor-pointer transition-colors',
                  selectedDemand?.id === demand.id
                    ? 'bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                ]"
              >
                <h4 class="text-sm font-medium text-gray-900 dark:text-white mb-1">
                  {{ demand.title }}
                </h4>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  {{ demand.responsibles?.[0]?.name || 'Sem responsável' }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="flex-1 flex flex-col">
        <!-- Top Navigation -->
        <div class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 p-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <button
                v-for="stage in stages"
                :key="stage.id"
                @click="selectStage(stage)"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  selectedStage?.id === stage.id
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                ]"
              >
                {{ stage.name }}
              </button>
            </div>

            <div class="flex items-center space-x-4">
              <button class="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </button>

              <Button @click="showCreateModal = true" class="bg-blue-600 hover:bg-blue-700">
                <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                Nova Demanda
              </Button>
            </div>
          </div>
        </div>

        <!-- Content Area -->
        <div class="flex-1 flex">
          <!-- Demand Details -->
          <div class="flex-1 p-6">
            <div v-if="selectedDemand" class="space-y-6">
              <!-- Progress Info -->
              <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center space-x-4">
                    <div class="flex items-center">
                      <input type="checkbox" checked class="mr-2" />
                      <span class="text-sm text-gray-600 dark:text-gray-300">
                        Checklist - {{ selectedStage?.name }} ({{ getChecklistProgress(selectedDemand) }})
                      </span>
                    </div>
                  </div>
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    Evolução: {{ getProgressPercentage(selectedDemand) }}%
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span class="text-gray-500 dark:text-gray-400">Prazo:</span>
                    <span class="ml-2 text-gray-900 dark:text-white">{{ formatDate(selectedDemand.current_deadline) }}</span>
                  </div>
                  <div>
                    <span class="text-gray-500 dark:text-gray-400">Prazo Geral:</span>
                    <span class="ml-2 text-gray-900 dark:text-white">{{ formatDate(selectedDemand.general_deadline) }}</span>
                  </div>
                  <div>
                    <span class="text-gray-500 dark:text-gray-400">Responsável:</span>
                    <span class="ml-2 text-gray-900 dark:text-white">{{ selectedDemand.responsibles?.[0]?.name || 'Sem responsável' }}</span>
                  </div>
                </div>
              </div>

              <!-- Demand Content -->
              <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {{ selectedDemand.title }}
                </h1>

                <div class="prose dark:prose-invert max-w-none">
                  <p class="text-gray-700 dark:text-gray-300">
                    {{ selectedDemand.description }}
                  </p>
                </div>
              </div>
            </div>

            <div v-else class="flex items-center justify-center h-full">
              <div class="text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">Selecione uma demanda</h3>
                <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Escolha uma demanda da lista para ver os detalhes</p>
              </div>
            </div>
          </div>

          <!-- Interactions Panel -->
          <div class="w-80 bg-white dark:bg-gray-800 shadow-sm border-l border-gray-200 dark:border-gray-700 p-4">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Interações com Cliente
            </h3>

            <div class="space-y-4 mb-4 max-h-96 overflow-y-auto">
              <div
                v-for="interaction in selectedDemand?.interactions || []"
                :key="interaction.id"
                class="border-l-4 pl-4 py-2"
                :class="interaction.is_internal ? 'border-gray-300' : 'border-blue-500'"
              >
                <div class="flex items-center justify-between mb-1">
                  <span class="text-sm font-medium text-gray-900 dark:text-white">
                    {{ interaction.user?.name }}
                  </span>
                  <span class="text-xs text-gray-500 dark:text-gray-400">
                    {{ formatTimeAgo(interaction.created_at) }}
                  </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-300">
                  {{ interaction.message }}
                </p>
              </div>
            </div>

            <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
              <textarea
                v-model="newMessage"
                placeholder="Digite sua mensagem..."
                rows="3"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              ></textarea>

              <div class="flex items-center justify-between mt-2">
                <label class="flex items-center">
                  <input v-model="isInternalMessage" type="checkbox" class="mr-2" />
                  <span class="text-sm text-gray-600 dark:text-gray-300">Mensagem interna</span>
                </label>

                <Button
                  @click="sendMessage"
                  :disabled="!newMessage.trim()"
                  size="sm"
                >
                  Enviar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Demand Modal -->
    <CreateDemandModal
      :show="showCreateModal"
      :teams="teams"
      @close="showCreateModal = false"
      @created="handleDemandCreated"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { router } from '@inertiajs/vue3'
import AppLayout from '@/layouts/AppLayout.vue'
import Button from '@/components/ui/Button.vue'
import CreateDemandModal from '@/components/CreateDemandModal.vue'

interface Demand {
  id: string
  title: string
  description: string
  stage: string
  priority: string
  current_deadline: string
  general_deadline: string
  responsibles: Array<{ name: string }>
  interactions: Array<{
    id: string
    message: string
    is_internal: boolean
    created_at: string
    user: { name: string }
  }>
}

interface Stage {
  id: string
  name: string
}

interface Team {
  id: string
  name: string
}

const demands = ref<Demand[]>([])
const stages = ref<Stage[]>([
  { id: 'descricao', name: 'Descrição' },
  { id: 'em_progresso', name: 'Em Progresso' },
  { id: 'a_fazer', name: 'A Fazer' },
  { id: 'testando', name: 'Testando' },
  { id: 'publicado', name: 'Publicado' }
])
const teams = ref<Team[]>([])
const selectedDemand = ref<Demand | null>(null)
const selectedStage = ref<Stage | null>(stages.value[2]) // Default to "A Fazer"
const selectedTeam = ref('')
const searchQuery = ref('')
const demandSearch = ref('')
const showCreateModal = ref(false)
const newMessage = ref('')
const isInternalMessage = ref(false)

const stageColors: Record<string, string> = {
  'descricao': 'bg-blue-500',
  'em_progresso': 'bg-orange-500',
  'a_fazer': 'bg-yellow-500',
  'testando': 'bg-purple-500',
  'publicado': 'bg-green-500'
}

const filteredDemands = computed(() => {
  let filtered = demands.value

  if (selectedTeam.value) {
    filtered = filtered.filter(demand => demand.team_id === selectedTeam.value)
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(demand =>
      demand.title.toLowerCase().includes(query) ||
      demand.description.toLowerCase().includes(query)
    )
  }

  if (demandSearch.value) {
    const query = demandSearch.value.toLowerCase()
    filtered = filtered.filter(demand =>
      demand.title.toLowerCase().includes(query)
    )
  }

  return filtered
})

const getDemandsByStage = (stageId: string) => {
  return filteredDemands.value.filter(demand => demand.stage === stageId)
}

const selectDemand = (demand: Demand) => {
  selectedDemand.value = demand
  const stage = stages.value.find(s => s.id === demand.stage)
  if (stage) {
    selectedStage.value = stage
  }
}

const selectStage = (stage: Stage) => {
  selectedStage.value = stage
  // Find first demand in this stage
  const demand = getDemandsByStage(stage.id)[0]
  if (demand) {
    selectDemand(demand)
  }
}

const getChecklistProgress = (demand: Demand) => {
  // Mock implementation
  return '5/5'
}

const getProgressPercentage = (demand: Demand) => {
  // Mock implementation
  return 80
}

const formatDate = (date: string) => {
  if (!date) return 'Não definido'
  return new Date(date).toLocaleDateString('pt-BR')
}

const formatTimeAgo = (date: string) => {
  const now = new Date()
  const past = new Date(date)
  const diffInHours = Math.floor((now.getTime() - past.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) return 'há poucos minutos'
  if (diffInHours === 1) return 'há 1 hora'
  if (diffInHours < 24) return `há ${diffInHours} horas`

  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays === 1) return 'há 1 dia'
  return `há ${diffInDays} dias`
}

const sendMessage = () => {
  if (!newMessage.value.trim() || !selectedDemand.value) return

  // TODO: Implement send message functionality
  console.log('Sending message:', newMessage.value, 'Internal:', isInternalMessage.value)

  newMessage.value = ''
  isInternalMessage.value = false
}

const handleDemandCreated = () => {
  // Reload demands after creating a new one
  fetchDemands()
}

const fetchDemands = () => {
  router.get(route('kanban'), {}, {
    onSuccess: (page) => {
      demands.value = page.props.demands || []
      teams.value = page.props.teams || []
    }
  })
}

onMounted(() => {
  fetchDemands()
})
</script>

