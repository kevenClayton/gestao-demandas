<template>
  <AppLayout>
    <template #header>
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
          Demandas
        </h2>
        <div class="mt-4 lg:mt-0">
          <Button @click="$inertia.visit(route('demands.create'))">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Nova Demanda
          </Button>
        </div>
      </div>
    </template>

    <div class="py-12">
      <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <!-- Filtros -->
        <div class="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Input
                v-model="searchForm.search"
                placeholder="Buscar demandas..."
                @input="handleSearch"
              />
            </div>
            <div>
              <select
                v-model="searchForm.stage"
                @change="handleSearch"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Todas as fases</option>
                <option value="descricao">Descrição</option>
                <option value="em_progresso">Em Progresso</option>
                <option value="a_fazer">A Fazer</option>
                <option value="testando">Testando</option>
                <option value="publicado">Publicado</option>
              </select>
            </div>
            <div>
              <select
                v-model="searchForm.priority"
                @change="handleSearch"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Todas as prioridades</option>
                <option value="alta">Alta</option>
                <option value="media">Média</option>
                <option value="baixa">Baixa</option>
              </select>
            </div>
            <div>
              <select
                v-model="searchForm.team"
                @change="handleSearch"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Todas as equipes</option>
                <option v-for="team in teams" :key="team.id" :value="team.id">
                  {{ team.name }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <!-- Lista de Demandas -->
        <div class="bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead class="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Título
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Fase
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Prioridade
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Equipe
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Criado em
                  </th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                <tr v-for="demand in demands.data" :key="demand.id" class="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900 dark:text-white">
                      {{ truncate(demand.title, 60) }}
                    </div>
                    <div v-if="demand.description" class="text-sm text-gray-500 dark:text-gray-400">
                      {{ truncate(demand.description, 80) }}
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <Badge :variant="getStageVariant(demand.stage)">
                      {{ getStageLabel(demand.stage) }}
                    </Badge>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <Badge :variant="getPriorityVariant(demand.priority)">
                      {{ getPriorityLabel(demand.priority) }}
                    </Badge>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {{ demand.team?.name || 'Sem equipe' }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {{ formatDate(demand.created_at) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div class="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        @click="$inertia.visit(route('demands.show', demand.id))"
                      >
                        Ver
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        @click="$inertia.visit(route('demands.edit', demand.id))"
                      >
                        Editar
                      </Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Paginação -->
          <div v-if="demands.links.length > 3" class="bg-white dark:bg-gray-800 px-4 py-3 border-t border-gray-200 dark:border-gray-700 sm:px-6">
            <div class="flex items-center justify-between">
              <div class="flex-1 flex justify-between sm:hidden">
                <Link
                  v-if="demands.prev_page_url"
                  :href="demands.prev_page_url"
                  class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Anterior
                </Link>
                <Link
                  v-if="demands.next_page_url"
                  :href="demands.next_page_url"
                  class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Próximo
                </Link>
              </div>
              <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    Mostrando
                    <span class="font-medium">{{ demands.from }}</span>
                    a
                    <span class="font-medium">{{ demands.to }}</span>
                    de
                    <span class="font-medium">{{ demands.total }}</span>
                    resultados
                  </p>
                </div>
                <div>
                  <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <template v-for="(link, index) in demands.links" :key="index">
                      <Link
                        v-if="link.url"
                        :href="link.url"
                        :class="[
                          'relative inline-flex items-center px-4 py-2 border text-sm font-medium',
                          link.active
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50',
                          index === 0 ? 'rounded-l-md' : '',
                          index === demands.links.length - 1 ? 'rounded-r-md' : ''
                        ]"
                        v-html="link.label"
                      />
                      <span
                        v-else
                        :class="[
                          'relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500',
                          index === 0 ? 'rounded-l-md' : '',
                          index === demands.links.length - 1 ? 'rounded-r-md' : ''
                        ]"
                        v-html="link.label"
                      />
                    </template>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { router, Link } from '@inertiajs/vue3'
import { route } from 'ziggy-js'
import AppLayout from '@/layouts/AppLayout.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Input from '@/components/ui/Input.vue'

interface Props {
  demands: {
    data: Array<any>
    links: Array<any>
    from: number
    to: number
    total: number
    prev_page_url?: string
    next_page_url?: string
  }
  teams: Array<any>
  filters: {
    search?: string
    stage?: string
    priority?: string
    team?: string
  }
}

const props = defineProps<Props>()

const searchForm = reactive({
  search: props.filters.search || '',
  stage: props.filters.stage || '',
  priority: props.filters.priority || '',
  team: props.filters.team || '',
})

const handleSearch = () => {
  router.get(route('demands.index'), searchForm, {
    preserveState: true,
    replace: true,
  })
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

const truncate = (text: string, length: number) => {
  return text && text.length > length ? text.substring(0, length) + '...' : text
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
