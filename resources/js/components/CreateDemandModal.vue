<template>
  <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" @click="$emit('close')"></div>

      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <div class="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <form @submit.prevent="submitForm">
          <div class="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4" id="modal-title">
                  Nova Demanda
                </h3>

                <div class="space-y-4">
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
                      rows="3"
                      class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                      :class="{ 'border-red-500': errors.description }"
                    ></textarea>
                    <p v-if="errors.description" class="mt-1 text-sm text-red-600">{{ errors.description }}</p>
                  </div>

                  <div class="grid grid-cols-2 gap-4">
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
            </div>
          </div>

          <div class="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <Button
              type="submit"
              :disabled="processing"
              class="w-full inline-flex justify-center sm:ml-3 sm:w-auto"
            >
              <svg v-if="processing" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ processing ? 'Criando...' : 'Criar Demanda' }}
            </Button>
            <Button
              type="button"
              variant="outline"
              @click="$emit('close')"
              class="mt-3 w-full inline-flex justify-center sm:mt-0 sm:ml-3 sm:w-auto"
            >
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { router } from '@inertiajs/vue3'
import { route } from 'ziggy-js'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'

interface Props {
  show: boolean
  teams: Array<any>
}

defineProps<Props>()

const emit = defineEmits(['close', 'created'])

const processing = ref(false)
const errors = ref<Record<string, string>>({})

const form = reactive({
  title: '',
  description: '',
  team_id: '',
  priority: 'media',
  origin: 'sistema',
  general_deadline: '',
})

const submitForm = () => {
  processing.value = true
  errors.value = {}

  router.post(route('demands.store'), form, {
    onSuccess: () => {
      emit('created')
      resetForm()
      emit('close') // Fechar o modal após sucesso
    },
    onError: (formErrors) => {
      errors.value = formErrors
    },
    onFinish: () => {
      processing.value = false
    },
  })
}

const resetForm = () => {
  form.title = ''
  form.description = ''
  form.team_id = ''
  form.priority = 'media'
  form.origin = 'sistema'
  form.general_deadline = ''
  errors.value = {}
}
</script>
