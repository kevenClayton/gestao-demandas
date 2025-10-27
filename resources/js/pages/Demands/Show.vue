<template>
  <AppLayout>
    <template #header>
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
          {{ demand.title }}
        </h2>
        <div class="mt-4 lg:mt-0 flex space-x-2">
          <Button
            variant="outline"
            @click="$inertia.visit(route('demands.edit', demand.id))"
          >
            Editar
          </Button>
          <Button
            variant="outline"
            @click="$inertia.visit(route('demands.index'))"
          >
            Voltar
          </Button>
        </div>
      </div>
    </template>

    <div class="py-12">
      <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Informações Principais -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Detalhes da Demanda -->
            <Card>
              <CardHeader>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  Detalhes da Demanda
                </h3>
              </CardHeader>
              <CardContent class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                    Descrição
                  </label>
                  <div class="mt-1 text-sm text-gray-900 dark:text-white">
                    {{ demand.description || 'Nenhuma descrição fornecida' }}
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Fase
                    </label>
                    <div class="mt-1">
                      <Badge :variant="getStageVariant(demand.stage)">
                        {{ getStageLabel(demand.stage) }}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Prioridade
                    </label>
                    <div class="mt-1">
                      <Badge :variant="getPriorityVariant(demand.priority)">
                        {{ getPriorityLabel(demand.priority) }}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Equipe
                    </label>
                    <div class="mt-1 text-sm text-gray-900 dark:text-white">
                      {{ demand.team?.name || 'Nenhuma equipe atribuída' }}
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Origem
                    </label>
                    <div class="mt-1 text-sm text-gray-900 dark:text-white">
                      {{ getOriginLabel(demand.origin) }}
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Criado por
                    </label>
                    <div class="mt-1 text-sm text-gray-900 dark:text-white">
                      {{ demand.creator?.name || 'Sistema' }}
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Criado em
                    </label>
                    <div class="mt-1 text-sm text-gray-900 dark:text-white">
                      {{ formatDate(demand.created_at) }}
                    </div>
                  </div>

                  <div v-if="demand.general_deadline">
                    <label class="block text-sm font-medium text-gray-500 dark:text-gray-400">
                      Prazo Geral
                    </label>
                    <div class="mt-1 text-sm" :class="isOverdue(demand.general_deadline) ? 'text-red-600' : 'text-gray-900 dark:text-white'">
                      {{ formatDate(demand.general_deadline) }}
                      <span v-if="isOverdue(demand.general_deadline)" class="text-red-600 font-medium">
                        (Atrasado)
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Responsáveis -->
                <div v-if="demand.responsibles && demand.responsibles.length > 0">
                  <label class="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Responsáveis
                  </label>
                  <div class="flex flex-wrap gap-2">
                    <Badge v-for="responsible in demand.responsibles" :key="responsible.id" variant="outline">
                      {{ responsible.name }}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <!-- Checklists -->
            <Card v-if="demand.checklists && demand.checklists.length > 0">
              <CardHeader>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  Checklists
                </h3>
              </CardHeader>
              <CardContent>
                <div class="space-y-4">
                  <div v-for="stage in uniqueStages" :key="stage">
                    <h4 class="font-medium text-gray-900 dark:text-white mb-2">
                      {{ getStageLabel(stage) }}
                    </h4>
                    <div class="space-y-2">
                      <div
                        v-for="checklist in getChecklistsByStage(stage)"
                        :key="checklist.id"
                        class="flex items-center space-x-2"
                      >
                        <input
                          type="checkbox"
                          :checked="checklist.is_completed"
                          @change="toggleChecklist(checklist.id)"
                          class="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                        />
                        <span :class="checklist.is_completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'">
                          {{ checklist.title }}
                        </span>
                        <span v-if="checklist.completed_at" class="text-xs text-gray-400">
                          ({{ formatDate(checklist.completed_at) }})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Interações -->
            <Card>
              <CardHeader>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  Interações
                </h3>
              </CardHeader>
              <CardContent>
                <div class="space-y-4">
                  <!-- Nova Interação -->
                  <form @submit.prevent="addInteraction" class="space-y-3">
                    <textarea
                      v-model="newInteraction.message"
                      rows="3"
                      placeholder="Adicionar nova interação..."
                      class="w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                      required
                    ></textarea>
                    <div class="flex items-center justify-between">
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          v-model="newInteraction.is_internal"
                          class="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                        />
                        <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Interno</span>
                      </label>
                      <Button type="submit" size="sm" :disabled="!newInteraction.message.trim()">
                        Enviar
                      </Button>
                    </div>
                  </form>

                  <!-- Lista de Interações -->
                  <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div v-if="demand.interactions && demand.interactions.length > 0" class="space-y-3 max-h-96 overflow-y-auto">
                      <div
                        v-for="interaction in demand.interactions"
                        :key="interaction.id"
                        class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3"
                      >
                        <div class="flex items-start justify-between mb-2">
                          <div class="flex items-center space-x-2">
                            <span class="text-sm font-medium text-gray-900 dark:text-white">
                              {{ interaction.user?.name || 'Sistema' }}
                            </span>
                            <Badge v-if="interaction.is_internal" variant="secondary" class="text-xs">
                              Interno
                            </Badge>
                          </div>
                          <span class="text-xs text-gray-500 dark:text-gray-400">
                            {{ formatDate(interaction.created_at) }}
                          </span>
                        </div>
                        <p class="text-sm text-gray-700 dark:text-gray-300">
                          {{ interaction.message }}
                        </p>
                      </div>
                    </div>
                    <div v-else class="text-center py-4">
                      <p class="text-sm text-gray-500 dark:text-gray-400">
                        Nenhuma interação ainda
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { router } from '@inertiajs/vue3'
import { route } from 'ziggy-js'
import AppLayout from '@/layouts/AppLayout.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardContent from '@/components/ui/CardContent.vue'

interface Props {
  demand: any
}

const props = defineProps<Props>()

const newInteraction = reactive({
  message: '',
  is_internal: false,
})

const uniqueStages = computed(() => {
  if (!props.demand.checklists) return []
  return [...new Set(props.demand.checklists.map((c: any) => c.stage))]
})

const getChecklistsByStage = (stage: string) => {
  if (!props.demand.checklists) return []
  return props.demand.checklists
    .filter((c: any) => c.stage === stage)
    .sort((a: any, b: any) => a.position - b.position)
}

const addInteraction = () => {
  if (!newInteraction.message.trim()) return

  router.post(route('interactions.store', props.demand.id), newInteraction, {
    onSuccess: () => {
      newInteraction.message = ''
      newInteraction.is_internal = false
    },
  })
}

const toggleChecklist = (checklistId: string) => {
  router.patch(route('checklists.toggle', checklistId), {}, {
    preserveScroll: true,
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

const getOriginLabel = (origin: string) => {
  switch (origin) {
    case 'sistema': return 'Sistema'
    case 'email': return 'E-mail'
    case 'whatsapp': return 'WhatsApp'
    case 'formulario': return 'Formulário'
    case 'outros': return 'Outros'
    default: return origin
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

const isOverdue = (date: string) => {
  return new Date(date) < new Date()
}
</script>
