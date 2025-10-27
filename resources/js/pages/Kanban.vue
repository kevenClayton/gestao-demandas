<template>
  <AppLayout>
    <div class="flex h-screen flex-col overflow-hidden">
      <!-- Top Bar -->
      <TopBar
        @search="handleSearch"
        @create-demand="showCreateModal = true"
        @settings="handleSettings"
      />

      <div class="flex flex-1 overflow-hidden">
        <!-- Left Sidebar - Kanban -->
        <DemandSidebar
          :demands="filteredDemands"
          :teams="teams"
          :selected-demand-id="selectedDemand?.id"
          @select-demand="selectDemand"
          @demand-action="handleDemandAction"
        />

        <!-- Main Content -->
        <div class="flex flex-1 flex-col overflow-hidden">
          <!-- Stage Navigation -->
          <StageNavigation
            v-if="selectedDemand"
            :demand="selectedDemand"
            :viewing-stage="viewingStage"
            @stage-change="handleStageChange"
            @view-stage="handleViewStage"
          />

          <!-- Document Header -->
          <div v-if="selectedDemand" class="border-b border-gray-200 bg-white px-6 py-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                <div class="flex items-center">
                  <input type="checkbox" checked class="mr-2" />
                  <span class="text-sm text-gray-600">
                    Checklist - {{ getCurrentStageName() }} ({{ getChecklistProgress() }})
                  </span>
                </div>
              </div>
              <div class="text-sm text-gray-500">
                Evolução: {{ getProgressPercentage() }}%
              </div>
            </div>

            <div class="mt-2 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-gray-500">Prazo:</span>
                <span class="ml-2 text-gray-900">{{ formatDate(selectedDemand.current_deadline) }}</span>
              </div>
              <div>
                <span class="text-gray-500">Prazo Geral:</span>
                <span class="ml-2 text-gray-900">{{ formatDate(selectedDemand.general_deadline) }}</span>
              </div>
              <div>
                <span class="text-gray-500">Responsável:</span>
                <span class="ml-2 text-gray-900">{{ selectedDemand.responsibles?.[0]?.name || 'Sem responsável' }}</span>
              </div>
            </div>
          </div>

          <!-- Document Content + Interactions -->
          <div class="flex flex-1 overflow-hidden">
            <div class="flex-1 overflow-hidden">
              <DocumentView
                v-if="selectedDemand"
                :demand="selectedDemand"
                @update-content="handleUpdateContent"
                @update-title="handleUpdateTitle"
              />
              <div v-else class="flex items-center justify-center h-full">
                <div class="text-center">
                  <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 class="mt-2 text-sm font-medium text-gray-900">Selecione uma demanda</h3>
                  <p class="mt-1 text-sm text-gray-500">Escolha uma demanda da lista para ver os detalhes</p>
                </div>
              </div>
            </div>

            <!-- Interactions Panel -->
            <div v-if="selectedDemand" class="w-96">
              <InteractionsPanel
                :interactions="selectedDemand.interactions || []"
                @add-interaction="handleAddInteraction"
              />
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
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { router } from '@inertiajs/vue3'
import { route } from 'ziggy-js'
import AppLayout from '@/layouts/AppLayout.vue'
import TopBar from '@/components/TopBar.vue'
import DemandSidebar from '@/components/DemandSidebar.vue'
import StageNavigation from '@/components/StageNavigation.vue'
import DocumentView from '@/components/DocumentView.vue'
import InteractionsPanel from '@/components/InteractionsPanel.vue'
import CreateDemandModal from '@/components/CreateDemandModal.vue'

interface Demand {
  id: string
  title: string
  description: string
  stage: string
  priority: string
  current_deadline: string
  general_deadline: string
  team_id: string
  responsibles: Array<{ name: string }>
  interactions: Array<{
    id: string
    message: string
    is_internal: boolean
    created_at: string
    user: { name: string }
  }>
}

interface Team {
  id: string
  name: string
  color: string
}

const demands = ref<Demand[]>([])
const teams = ref<Team[]>([])
const selectedDemand = ref<Demand | null>(null)
const viewingStage = ref<string | null>(null)
const showCreateModal = ref(false)
const globalSearchQuery = ref('')

const stageLabels: Record<string, string> = {
  'descricao': 'Descrição',
  'em_progresso': 'Em Progresso',
  'a_fazer': 'A Fazer',
  'testando': 'Testando',
  'publicado': 'Publicado'
}

const filteredDemands = computed(() => {
  if (!globalSearchQuery.value) return demands.value

  const query = globalSearchQuery.value.toLowerCase()
  return demands.value.filter(demand =>
    demand.title.toLowerCase().includes(query) ||
    demand.description.toLowerCase().includes(query)
  )
})

const selectDemand = (demand: Demand) => {
  selectedDemand.value = demand
  viewingStage.value = null
}

const handleStageChange = (stage: string) => {
  if (!selectedDemand.value) return

  // Update demand stage
  router.patch(route('demands.update', selectedDemand.value.id), {
    stage: stage
  }, {
    onSuccess: () => {
      selectedDemand.value!.stage = stage
      viewingStage.value = null
    }
  })
}

const handleViewStage = (stage: string) => {
  viewingStage.value = stage
}

const handleUpdateContent = (content: string) => {
  if (!selectedDemand.value) return

  router.patch(route('demands.update', selectedDemand.value.id), {
    description: content
  }, {
    onSuccess: () => {
      selectedDemand.value!.description = content
    }
  })
}

const handleUpdateTitle = (title: string) => {
  if (!selectedDemand.value) return

  router.patch(route('demands.update', selectedDemand.value.id), {
    title: title
  }, {
    onSuccess: () => {
      selectedDemand.value!.title = title
    }
  })
}

const handleAddInteraction = (message: string, isInternal: boolean) => {
  if (!selectedDemand.value) return

  router.post(route('interactions.store'), {
    demand_id: selectedDemand.value.id,
    message: message,
    is_internal: isInternal
  }, {
    onSuccess: () => {
      // Reload interactions
      fetchDemands()
    }
  })
}

const handleDemandAction = (action: string, demand: Demand) => {
  switch (action) {
    case 'more':
      // Show more actions menu
      break
    case 'delete':
      if (confirm('Tem certeza que deseja excluir esta demanda?')) {
        router.delete(route('demands.destroy', demand.id), {
          onSuccess: () => {
            fetchDemands()
            if (selectedDemand.value?.id === demand.id) {
              selectedDemand.value = null
            }
          }
        })
      }
      break
  }
}

const handleDemandCreated = () => {
  fetchDemands()
  showCreateModal.value = false
}

const handleSearch = (query: string) => {
  globalSearchQuery.value = query
}

const handleSettings = () => {
  // Handle settings
}

const getCurrentStageName = () => {
  if (!selectedDemand.value) return ''
  const stage = viewingStage.value || selectedDemand.value.stage
  return stageLabels[stage] || stage
}

const getChecklistProgress = () => {
  // Mock implementation
  return '5/5'
}

const getProgressPercentage = () => {
  // Mock implementation
  return 80
}

const formatDate = (date: string) => {
  if (!date) return 'Não definido'
  return new Date(date).toLocaleDateString('pt-BR')
}

const fetchDemands = () => {
  router.get(route('kanban'), {}, {
    onSuccess: (page) => {
      demands.value = page.props.demands || []
      teams.value = page.props.teams || []

      // Select first demand if none selected
      if (!selectedDemand.value && demands.value.length > 0) {
        selectedDemand.value = demands.value[0]
      }
    }
  })
}

onMounted(() => {
  fetchDemands()
})
</script>
