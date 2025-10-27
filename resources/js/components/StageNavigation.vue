<template>
  <div class="border-b border-gray-200 bg-white">
    <div class="flex items-center justify-between px-6 py-4">
      <!-- Stage Progress Bar -->
      <div class="flex flex-1 items-center gap-2">
        <button
          v-for="(stage, index) in stageOrder"
          :key="stage"
          @click="handleStageClick(stage)"
          :class="[
            'relative rounded-lg px-4 py-2 text-sm font-medium transition-colors',
            isViewing(stage) && 'bg-blue-600 text-white ring-2 ring-blue-400 ring-offset-2',
            isPast(stage) && !isViewing(stage) && 'bg-gray-100 text-gray-600 hover:bg-gray-200',
            !isPast(stage) && !isViewing(stage) && 'bg-gray-50 text-gray-700 hover:bg-gray-100'
          ]"
        >
          {{ stageLabels[stage] }}
          <span
            v-if="isCurrent(stage)"
            class="absolute -right-2 -top-2 h-5 px-1.5 text-xs bg-blue-600 text-white rounded-full"
          >
            Atual
          </span>
        </button>

        <svg
          v-if="index < stageOrder.length - 1"
          class="mx-1 h-4 w-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </div>

      <!-- Navigation Buttons -->
      <div class="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          @click="handlePrevious"
          :disabled="!canGoBack"
        >
          Retroceder
        </Button>
        <Button
          size="sm"
          @click="handleNext"
          :disabled="!canGoForward"
        >
          Avançar
        </Button>
      </div>
    </div>

    <!-- Stage Change Dialog -->
    <div
      v-if="stageDialog.open"
      class="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="closeDialog"></div>

        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900 mb-2" id="modal-title">
                  Alterar Fase
                </h3>
                <p class="text-sm text-gray-500">
                  Você deseja apenas visualizar a fase <strong>{{ stageLabels[stageDialog.targetStage] }}</strong> ou
                  {{ isAdvancing ? 'avançar' : 'retroceder' }} a demanda para esta fase?
                </p>
              </div>
            </div>
          </div>

          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <Button
              @click="handleAdvanceRetreat"
              class="w-full inline-flex justify-center sm:ml-3 sm:w-auto"
            >
              {{ isAdvancing ? 'Avançar' : 'Retroceder' }} Fase
            </Button>
            <Button
              variant="outline"
              @click="handleViewOnly"
              class="mt-3 w-full inline-flex justify-center sm:mt-0 sm:ml-3 sm:w-auto"
            >
              Apenas Visualizar
            </Button>
            <Button
              variant="outline"
              @click="closeDialog"
              class="mt-3 w-full inline-flex justify-center sm:mt-0 sm:ml-3 sm:w-auto"
            >
              Cancelar
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Button from '@/components/ui/Button.vue'

interface Demand {
  id: string
  stage: string
}

interface Props {
  demand: Demand
  viewingStage: string | null
}

const props = defineProps<Props>()

defineEmits(['stage-change', 'view-stage'])

const stageOrder = ['descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado']

const stageLabels: Record<string, string> = {
  'descricao': 'Descrição',
  'em_progresso': 'Em Progresso',
  'a_fazer': 'A Fazer',
  'testando': 'Testando',
  'publicado': 'Publicado'
}

const stageDialog = ref({
  open: false,
  targetStage: null as string | null
})

const currentStageIndex = computed(() => stageOrder.indexOf(props.demand.stage))
const activeStage = computed(() => props.viewingStage || props.demand.stage)

const canGoBack = computed(() => currentStageIndex.value > 0)
const canGoForward = computed(() => currentStageIndex.value < stageOrder.length - 1)

const isCurrent = (stage: string) => stage === props.demand.stage
const isViewing = (stage: string) => stage === activeStage.value
const isPast = (stage: string) => stageOrder.indexOf(stage) < currentStageIndex.value

const isAdvancing = computed(() => {
  if (!stageDialog.value.targetStage) return false
  const targetIndex = stageOrder.indexOf(stageDialog.value.targetStage)
  return targetIndex > currentStageIndex.value
})

const handlePrevious = () => {
  if (canGoBack.value) {
    const newStage = stageOrder[currentStageIndex.value - 1]
    $emit('stage-change', newStage)
  }
}

const handleNext = () => {
  if (canGoForward.value) {
    const newStage = stageOrder[currentStageIndex.value + 1]
    $emit('stage-change', newStage)
  }
}

const handleStageClick = (stage: string) => {
  if (stage === props.demand.stage) {
    // If clicking current stage, just view it
    $emit('view-stage', stage)
    return
  }
  stageDialog.value = { open: true, targetStage: stage }
}

const handleViewOnly = () => {
  if (stageDialog.value.targetStage) {
    $emit('view-stage', stageDialog.value.targetStage)
  }
  closeDialog()
}

const handleAdvanceRetreat = () => {
  if (stageDialog.value.targetStage) {
    $emit('stage-change', stageDialog.value.targetStage)
  }
  closeDialog()
}

const closeDialog = () => {
  stageDialog.value = { open: false, targetStage: null }
}
</script>
