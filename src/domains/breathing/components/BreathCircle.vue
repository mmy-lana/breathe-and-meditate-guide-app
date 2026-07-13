<script setup lang="ts">
import { ref, computed, onUnmounted, watch } from 'vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { Play, Pause, RotateCcw, Wind } from 'lucide-vue-next'

interface BreathingTechnique {
  name: string
  description: string
  steps: Array<{ state: 'Inhale' | 'Hold' | 'Exhale'; duration: number; instructions: string }>
}

const techniques: BreathingTechnique[] = [
  {
    name: 'Box Breathing',
    description: 'Relieve stress, calm the nervous system, and sharpen focus.',
    steps: [
      { state: 'Inhale', duration: 4, instructions: 'Breathe deep and fill your lungs' },
      { state: 'Hold', duration: 4, instructions: 'Pause and hold peacefully' },
      { state: 'Exhale', duration: 4, instructions: 'Slowly release and let go' },
      { state: 'Hold', duration: 4, instructions: 'Empty, pause, and find silence' }
    ]
  },
  {
    name: '4-7-8 Relax',
    description: 'Drift away anxiety, settle neural activity, and prepare for sleep.',
    steps: [
      { state: 'Inhale', duration: 4, instructions: 'Breathe in quietly through your nose' },
      { state: 'Hold', duration: 7, instructions: 'Keep the air in, letting your body rest' },
      { state: 'Exhale', duration: 8, instructions: 'Exhale completely with a whoosh sound' }
    ]
  },
  {
    name: 'Coherent Calm',
    description: 'Balance your nervous system and regulate heart rate variability.',
    steps: [
      { state: 'Inhale', duration: 5, instructions: 'Gently breathe in, inflating your abdomen' },
      { state: 'Exhale', duration: 5, instructions: 'Gently breathe out, releasing all tension' }
    ]
  }
]

const activeTechniqueIdx = ref(0)
const currentStepIdx = ref(0)
const isActive = ref(false)
const remainingSeconds = ref(4)
const totalElapsed = ref(0)
let timerInterval: ReturnType<typeof setInterval> | null = null

const activeTechnique = computed(() => techniques[activeTechniqueIdx.value])
const currentStep = computed(() => activeTechnique.value.steps[currentStepIdx.value])

// Re-initialize values when swapping styles
watch(activeTechniqueIdx, () => {
  resetTimer()
})

const circleScale = computed(() => {
  if (!isActive.value) return 'scale-95'
  return currentStep.value.state === 'Inhale' ? 'scale-125' : 'scale-90'
})

const stepColorClass = computed(() => {
  const styles = {
    Inhale: 'from-emerald-400 to-cyan-400 shadow-emerald-500/20 text-slate-950',
    Exhale: 'from-cyan-500 to-blue-500 shadow-cyan-500/20 text-slate-950',
    Hold: 'from-teal-500 to-emerald-600 shadow-teal-500/20 text-slate-950'
  }
  return styles[currentStep.value.state]
})

const toggleTimer = () => {
  if (isActive.value) {
    stopTimer()
  } else {
    startTimer()
  }
}

const startTimer = () => {
  isActive.value = true
  timerInterval = setInterval(() => {
    if (remainingSeconds.value > 1) {
      remainingSeconds.value--
    } else {
      currentStepIdx.value = (currentStepIdx.value + 1) % activeTechnique.value.steps.length
      remainingSeconds.value = activeTechnique.value.steps[currentStepIdx.value].duration
    }
    totalElapsed.value++
  }, 1000)
}

const stopTimer = () => {
  isActive.value = false
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

const resetTimer = () => {
  stopTimer()
  currentStepIdx.value = 0
  remainingSeconds.value = activeTechnique.value.steps[0].duration
  totalElapsed.value = 0
}

const formatMinutes = (seconds: number): string => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

onUnmounted(() => {
  stopTimer()
})
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-12 gap-6 h-full items-stretch">
    <!-- Breathing Session Circle Control (md:col-span-8) -->
    <div class="md:col-span-7 flex flex-col items-center justify-between bg-slate-950/40 border border-slate-900 rounded-3xl p-6 backdrop-blur-md">
      <div class="text-center w-full">
        <h3 class="text-xs font-semibold tracking-widest text-slate-500 uppercase">
          Active: {{ activeTechnique.name }}
        </h3>
        <p class="text-xl font-bold font-mono mt-1 text-slate-300">
          {{ formatMinutes(totalElapsed) }}
        </p>
      </div>

      <!-- Breathing Concentric Rings -->
      <div class="relative flex items-center justify-center my-6 h-64 w-64">
        <div
          class="absolute inset-0 rounded-full bg-linear-to-br from-emerald-500/5 to-cyan-500/5 blur-3xl opacity-70 transition-transform duration-5000 ease-in-out"
          :class="circleScale"
        />
        <div class="absolute inset-0 rounded-full border border-slate-800/50" />
        <div
          class="absolute flex flex-col items-center justify-center rounded-full bg-linear-to-br shadow-2xl transition-transform duration-5000 ease-in-out"
          :class="[circleScale, stepColorClass]"
          style="width: 80%; height: 80%;"
        >
          <div class="text-center p-4">
            <span class="text-2xl font-extrabold uppercase tracking-widest leading-none">
              {{ currentStep.state }}
            </span>
            <span class="block text-3xl font-black mt-2 font-mono leading-none">
              {{ remainingSeconds }}s
            </span>
          </div>
        </div>
      </div>

      <!-- Instructive Guidance Text -->
      <div class="text-center px-4 max-w-sm h-12">
        <p class="text-xs text-slate-300 font-medium transition-all duration-300">
          {{ isActive ? currentStep.instructions : 'Ready to start? Select a technique and click play.' }}
        </p>
      </div>

      <!-- Interactive Session Controllers -->
      <div class="flex items-center gap-3">
        <BaseButton variant="secondary" size="sm" class="p-3!" @click="resetTimer">
          <RotateCcw class="h-4 w-4" />
        </BaseButton>

        <BaseButton
          variant="primary"
          size="md"
          class="gap-2 shadow-lg shadow-emerald-500/10 min-w-35"
          @click="toggleTimer"
        >
          <component :is="isActive ? Pause : Play" class="h-4 w-4 fill-current" />
          <span>{{ isActive ? 'Pause' : 'Start' }}</span>
        </BaseButton>
      </div>
    </div>

    <!-- Breathing Styles Selector sidebar (md:col-span-4) -->
    <div class="md:col-span-5 flex flex-col bg-slate-900/30 border border-slate-800/40 rounded-3xl p-5 justify-between">
      <div>
        <span class="text-[10px] font-semibold tracking-wider text-slate-500 uppercase block mb-3">
          Breathing Techniques
        </span>
        <div class="space-y-2">
          <button
            v-for="(tech, idx) in techniques"
            :key="tech.name"
            class="w-full text-left p-3 rounded-2xl border text-xs transition-all duration-300 flex flex-col gap-1"
            :class="[
              activeTechniqueIdx === idx
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-slate-950/20 border-transparent text-slate-400 hover:border-slate-800 hover:text-slate-200'
            ]"
            @click="activeTechniqueIdx = idx"
          >
            <div class="flex items-center gap-1.5 font-semibold">
              <Wind class="h-3.5 w-3.5" />
              <span>{{ tech.name }}</span>
            </div>
            <p class="text-[11px] text-slate-400 leading-normal">{{ tech.description }}</p>
          </button>
        </div>
      </div>
      
      <div class="mt-4 pt-3 border-t border-slate-800/50">
        <p class="text-[10px] text-slate-500 text-center leading-normal">
          Adjusting breathing patterns activates your parasympathetic nervous system, inducing physiological calming.
        </p>
      </div>
    </div>
  </div>
</template>