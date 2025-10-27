<template>
  <div class="flex h-full flex-col border-l border-gray-200 bg-white">
    <!-- Header -->
    <div class="border-b border-gray-200 px-4 py-3">
      <div class="flex items-center gap-2">
        <svg class="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <h3 class="font-semibold text-gray-900">Interações com Cliente</h3>
      </div>
    </div>

    <!-- Messages -->
    <div class="flex-1 overflow-y-auto p-4">
      <div class="space-y-4">
        <div v-if="interactions.length === 0" class="py-8 text-center text-sm text-gray-500">
          Nenhuma interação ainda
        </div>
        <div
          v-for="interaction in interactions"
          :key="interaction.id"
          class="flex gap-3"
        >
          <div class="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white font-medium">
            {{ getInitials(interaction.user?.name || 'Usuário') }}
          </div>
          <div class="flex-1 space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-sm font-medium text-gray-900">
                {{ interaction.user?.name || 'Usuário Desconhecido' }}
              </span>
              <span
                v-if="interaction.is_internal"
                class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
              >
                Interno
              </span>
              <span class="text-xs text-gray-500">{{ formatTime(interaction.created_at) }}</span>
            </div>
            <p class="text-sm leading-relaxed text-gray-700">{{ interaction.message }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Input -->
    <div class="border-t border-gray-200 p-4">
      <div class="space-y-2">
        <textarea
          v-model="message"
          @keydown="handleKeyDown"
          placeholder="Digite sua mensagem..."
          rows="3"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        ></textarea>
        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2">
            <input
              v-model="isInternal"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span class="text-sm text-gray-600">Mensagem interna</span>
          </label>
          <Button
            @click="handleSend"
            :disabled="!message.trim()"
            size="sm"
            class="bg-blue-600 hover:bg-blue-700"
          >
            <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Enviar
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'

interface User {
  name: string
}

interface Interaction {
  id: string
  message: string
  is_internal: boolean
  created_at: string
  user?: User
}

interface Props {
  interactions: Interaction[]
}

defineProps<Props>()

defineEmits(['add-interaction'])

const message = ref('')
const isInternal = ref(false)

const handleSend = () => {
  if (message.value.trim()) {
    $emit('add-interaction', message.value.trim(), isInternal.value)
    message.value = ''
    isInternal.value = false
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const formatTime = (dateString: string) => {
  try {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return 'há poucos minutos'
    if (diffInHours === 1) return 'há 1 hora'
    if (diffInHours < 24) return `há ${diffInHours} horas`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return 'há 1 dia'
    return `há ${diffInDays} dias`
  } catch {
    return 'agora'
  }
}
</script>
