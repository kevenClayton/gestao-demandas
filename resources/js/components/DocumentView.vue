<template>
  <div class="flex h-full flex-col">
    <!-- Document Header -->
    <div class="border-b border-gray-200 bg-white px-6 py-4">
      <input
        v-model="title"
        @input="handleTitleChange"
        class="w-full border-0 bg-transparent text-2xl font-bold focus:outline-none focus:ring-0"
        placeholder="Título da demanda..."
      />
    </div>

    <!-- Document Content -->
    <div class="flex-1 overflow-hidden">
      <div class="h-full p-6">
        <div class="h-full">
          <textarea
            v-model="content"
            @input="handleContentChange"
            class="w-full h-full border-0 bg-transparent resize-none focus:outline-none focus:ring-0 text-gray-700 leading-relaxed"
            placeholder="Digite a descrição da demanda..."
          ></textarea>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Demand {
  id: string
  title: string
  description: string
}

interface Props {
  demand: Demand
}

const props = defineProps<Props>()

defineEmits(['update-content', 'update-title'])

const title = ref(props.demand.title)
const content = ref(props.demand.description || '')

watch(() => props.demand.id, () => {
  title.value = props.demand.title
  content.value = props.demand.description || ''
})

watch(() => props.demand.title, (newTitle) => {
  title.value = newTitle
})

watch(() => props.demand.description, (newDescription) => {
  content.value = newDescription || ''
})

const handleTitleChange = () => {
  $emit('update-title', title.value)
}

const handleContentChange = () => {
  $emit('update-content', content.value)
}
</script>
