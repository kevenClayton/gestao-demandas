<template>
  <AppLayout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
        Dashboard
      </h2>
    </template>

    <div class="py-12">
      <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Total de Demandas</p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.total_demands }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Em Progresso</p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.demands_by_stage.em_progresso || 0 }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">A Fazer</p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.demands_by_stage.a_fazer || 0 }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Alta Prioridade</p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.demands_by_priority.alta || 0 }}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Recent Demands -->
          <Card>
            <CardHeader>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Demandas Recentes</h3>
            </CardHeader>
            <CardContent>
              <div class="space-y-4">
                <div v-for="demand in recent_demands" :key="demand.id" class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <Badge :variant="getPriorityVariant(demand.priority)">
                      {{ getPriorityLabel(demand.priority) }}
                    </Badge>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {{ demand.title }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                      {{ demand.team?.name || 'Sem equipe' }} • {{ formatDate(demand.created_at) }}
                    </p>
                  </div>
                  <Badge :variant="getStageVariant(demand.stage)">
                    {{ getStageLabel(demand.stage) }}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- Recent Interactions -->
          <Card>
            <CardHeader>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Interações Recentes</h3>
            </CardHeader>
            <CardContent>
              <div class="space-y-4">
                <div v-for="interaction in recent_interactions" :key="interaction.id" class="flex items-start space-x-3">
                  <div class="flex-shrink-0">
                    <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <span class="text-xs font-medium text-gray-700">
                        {{ interaction.user?.name?.charAt(0) || 'S' }}
                      </span>
                    </div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 dark:text-white">
                      {{ interaction.user?.name || 'Sistema' }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {{ interaction.message }}
                    </p>
                    <p class="text-xs text-gray-400 dark:text-gray-500">
                      {{ interaction.demand.title }} • {{ formatDate(interaction.created_at) }}
                    </p>
                  </div>
                  <div class="flex-shrink-0">
                    <Badge v-if="interaction.is_internal" variant="secondary">
                      Interno
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Badge from '@/components/ui/Badge.vue'

interface Props {
  stats: {
    total_demands: number
    demands_by_stage: Record<string, number>
    demands_by_priority: Record<string, number>
    demands_by_team: Array<{
      team_name: string
      team_color: string
      count: number
    }>
  }
  recent_demands: Array<any>
  recent_interactions: Array<any>
}

defineProps<Props>()

const getPriorityVariant = (priority: string) => {
  switch (priority) {
    case 'alta': return 'destructive'
    case 'media': return 'default'
    case 'baixa': return 'secondary'
    default: return 'outline'
  }
}

const getPriorityLabel = (priority: string) => {
  switch (priority) {
    case 'alta': return 'Alta'
    case 'media': return 'Média'
    case 'baixa': return 'Baixa'
    default: return priority
  }
}

const getStageVariant = (stage: string) => {
  switch (stage) {
    case 'publicado': return 'secondary'
    case 'testando': return 'outline'
    case 'em_progresso': return 'default'
    default: return 'outline'
  }
}

const getStageLabel = (stage: string) => {
  switch (stage) {
    case 'descricao': return 'Descrição'
    case 'em_progresso': return 'Em Progresso'
    case 'a_fazer': return 'A Fazer'
    case 'testando': return 'Testando'
    case 'publicado': return 'Publicado'
    default: return stage
  }
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
