<template>
  <div class="flex h-full w-80 flex-col bg-gradient-to-b from-slate-50 via-slate-100 to-slate-50">
    <!-- Team Selector -->
    <div class="border-b border-slate-200 p-4">
      <div class="mb-2 flex items-center gap-2">
        <svg class="h-4 w-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
        <span class="text-xs font-medium uppercase tracking-wide text-slate-600">Equipe/Setor</span>
      </div>
      <select
        v-model="selectedTeam"
        class="w-full px-3 py-2 border border-slate-300 bg-white text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Todas as Equipes</option>
        <option v-for="team in teams" :key="team.id" :value="team.id">
          {{ team.name }}
        </option>
      </select>
    </div>

    <!-- Search Bar -->
    <div class="border-b border-slate-200 p-4">
      <div class="relative">
        <svg class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar demanda"
          class="w-full pl-9 pr-4 py-2 border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>

    <!-- Stages - Accordion Style -->
    <div class="flex-1 overflow-y-auto">
      <div class="space-y-1 p-2">
        <div
          v-for="stage in stages"
          :key="stage.id"
          class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
        >
          <!-- Stage Header -->
          <button
            @click="toggleStage(stage.id)"
            class="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-50"
          >
            <div class="flex items-center gap-2">
              <div
                :class="[
                  'h-2 w-2 rounded-full',
                  stageColors[stage.id]
                ]"
              ></div>
              <h3 class="text-sm font-medium text-slate-900">{{ stage.name }}</h3>
            </div>
            <div class="flex items-center gap-2">
              <span class="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
                {{ getDemandsByStage(stage.id).length }}
              </span>
              <svg
                :class="[
                  'h-4 w-4 text-slate-500 transition-transform',
                  expandedStage === stage.id && 'rotate-180'
                ]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>

          <!-- Stage Content -->
          <div v-if="expandedStage === stage.id" class="border-t border-slate-200 p-2">
            <div v-if="getDemandsByStage(stage.id).length === 0" class="px-2 py-4 text-center text-xs text-slate-500">
              Nenhuma demanda
            </div>
            <div v-else class="space-y-1">
              <div
                v-for="demand in getDemandsByStage(stage.id)"
                :key="demand.id"
                @click="$emit('select-demand', demand)"
                :class="[
                  'group relative w-full rounded-md transition-all cursor-pointer',
                  'bg-slate-50 hover:bg-slate-100',
                  selectedDemandId === demand.id && 'bg-blue-50 ring-2 ring-blue-400 hover:bg-blue-100'
                ]"
              >
                <div class="w-full px-3 py-2.5 text-left text-sm">
                  <div class="flex items-start gap-2">
                    <svg class="mt-1 h-4 w-4 flex-shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                    <div
                      v-if="getTeamForDemand(demand)"
                      class="mt-1 h-2 w-2 flex-shrink-0 rounded-full"
                      :style="{ backgroundColor: getTeamForDemand(demand)?.color }"
                    ></div>
                    <div class="min-w-0 flex-1">
                      <div class="line-clamp-2 font-medium text-slate-900">{{ demand.title }}</div>
                      <div v-if="demand.responsibles && demand.responsibles.length > 0" class="mt-1 text-xs text-slate-600">
                        {{ demand.responsibles.map(r => r.name).join(', ') }}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Actions Menu -->
                <div class="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    @click.stop="$emit('demand-action', 'more', demand)"
                    class="rounded p-1 hover:bg-slate-200"
                  >
                    <svg class="h-4 w-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Demand {
  id: string
  title: string
  stage: string
  team_id: string
  responsibles: Array<{ name: string }>
}

interface Stage {
  id: string
  name: string
}

interface Team {
  id: string
  name: string
  color: string
}

interface Props {
  demands: Demand[]
  teams: Team[]
  selectedDemandId?: string
}

const props = defineProps<Props>()

defineEmits(['select-demand', 'demand-action'])

const searchQuery = ref('')
const selectedTeam = ref('')
const expandedStage = ref('descricao')

const stages: Stage[] = [
  { id: 'descricao', name: 'Descrição' },
  { id: 'em_progresso', name: 'Em Progresso' },
  { id: 'a_fazer', name: 'A Fazer' },
  { id: 'testando', name: 'Testando' },
  { id: 'publicado', name: 'Publicado' }
]

const stageColors: Record<string, string> = {
  'descricao': 'bg-blue-500',
  'em_progresso': 'bg-orange-500',
  'a_fazer': 'bg-yellow-500',
  'testando': 'bg-purple-500',
  'publicado': 'bg-green-500'
}

const filteredDemands = computed(() => {
  let filtered = props.demands

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(demand =>
      demand.title.toLowerCase().includes(query)
    )
  }

  if (selectedTeam.value) {
    filtered = filtered.filter(demand => demand.team_id === selectedTeam.value)
  }

  return filtered
})

const getDemandsByStage = (stageId: string) => {
  return filteredDemands.value.filter(demand => demand.stage === stageId)
}

const getTeamForDemand = (demand: Demand) => {
  return props.teams.find(team => team.id === demand.team_id)
}

const toggleStage = (stageId: string) => {
  expandedStage.value = expandedStage.value === stageId ? '' : stageId
}
</script>
