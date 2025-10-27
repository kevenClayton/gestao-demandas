<template>
  <AppLayout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
        Nova Demanda
      </h2>
    </template>

    <div class="py-12">
      <div class="max-w-4xl mx-auto sm:px-6 lg:px-8">
        <div class="bg-white dark:bg-gray-800 overflow-hidden shadow-sm rounded-lg">
          <form @submit.prevent="submitForm" class="p-6 space-y-6">
            <!-- Informações Básicas -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Informações Básicas
              </h3>
              <div class="grid grid-cols-1 gap-6">
                <div>
                  <label for="title" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Título *
                  </label>
                  <Input
                    id="title"
                    v-model="form.title"
                    type="text"
                    required
                    class="mt-1"
                    :class="{ 'border-red-500': errors.title }"
                  />
                  <p v-if="errors.title" class="mt-1 text-sm text-red-600">{{ errors.title }}</p>
                </div>

                <div>
                  <label for="description" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Descrição
                  </label>
                  <textarea
                    id="description"
                    v-model="form.description"
                    rows="4"
                    class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    :class="{ 'border-red-500': errors.description }"
                  ></textarea>
                  <p v-if="errors.description" class="mt-1 text-sm text-red-600">{{ errors.description }}</p>
                </div>
              </div>
            </div>

            <!-- Configurações -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Configurações
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label for="team_id" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Equipe
                  </label>
                  <select
                    id="team_id"
                    v-model="form.team_id"
                    class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    :class="{ 'border-red-500': errors.team_id }"
                  >
                    <option value="">Selecione uma equipe</option>
                    <option v-for="team in teams" :key="team.id" :value="team.id">
                      {{ team.name }}
                    </option>
                  </select>
                  <p v-if="errors.team_id" class="mt-1 text-sm text-red-600">{{ errors.team_id }}</p>
                </div>

                <div>
                  <label for="priority" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Prioridade *
                  </label>
                  <select
                    id="priority"
                    v-model="form.priority"
                    required
                    class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    :class="{ 'border-red-500': errors.priority }"
                  >
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                  </select>
                  <p v-if="errors.priority" class="mt-1 text-sm text-red-600">{{ errors.priority }}</p>
                </div>

                <div>
                  <label for="origin" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Origem *
                  </label>
                  <select
                    id="origin"
                    v-model="form.origin"
                    required
                    class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    :class="{ 'border-red-500': errors.origin }"
                  >
                    <option value="sistema">Sistema</option>
                    <option value="email">E-mail</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="formulario">Formulário</option>
                    <option value="outros">Outros</option>
                  </select>
                  <p v-if="errors.origin" class="mt-1 text-sm text-red-600">{{ errors.origin }}</p>
                </div>

                <div>
                  <label for="general_deadline" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Prazo Geral
                  </label>
                  <Input
                    id="general_deadline"
                    v-model="form.general_deadline"
                    type="datetime-local"
                    class="mt-1"
                    :class="{ 'border-red-500': errors.general_deadline }"
                  />
                  <p v-if="errors.general_deadline" class="mt-1 text-sm text-red-600">{{ errors.general_deadline }}</p>
                </div>
              </div>
            </div>

            <!-- Responsáveis -->
            <div>
              <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Responsáveis
              </h3>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Selecionar Responsáveis
                </label>
                <div class="space-y-2 max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-md p-3">
                  <label v-for="user in users" :key="user.id" class="flex items-center">
                    <input
                      type="checkbox"
                      :value="user.id"
                      v-model="form.responsibles"
                      class="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    />
                    <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">{{ user.name }}</span>
                  </label>
                </div>
                <p v-if="errors.responsibles" class="mt-1 text-sm text-red-600">{{ errors.responsibles }}</p>
              </div>
            </div>

            <!-- Botões -->
            <div class="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                @click="$inertia.visit(route('demands.index'))"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                :disabled="processing"
              >
                <svg v-if="processing" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ processing ? 'Criando...' : 'Criar Demanda' }}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { router } from '@inertiajs/vue3'
import { route } from 'ziggy-js'
import AppLayout from '@/layouts/AppLayout.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'

interface Props {
  teams: Array<any>
  users: Array<any>
}

defineProps<Props>()

const processing = ref(false)
const errors = ref<Record<string, string>>({})

const form = reactive({
  title: '',
  description: '',
  team_id: '',
  priority: 'media',
  origin: 'sistema',
  general_deadline: '',
  responsibles: [] as string[],
})

const submitForm = () => {
  processing.value = true
  errors.value = {}

  router.post(route('demands.store'), form, {
    onSuccess: () => {
      // Redirect será feito automaticamente pelo controller
    },
    onError: (formErrors) => {
      errors.value = formErrors
    },
    onFinish: () => {
      processing.value = false
    },
  })
}
</script>
