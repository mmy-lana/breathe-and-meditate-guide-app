<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { Play, Pause, RotateCcw } from 'lucide-vue-next'

const cycleSteps = [
  { state: 'Inhale', duration: 4, instructions: 'Breathe deep and fill your lungs' },
  { state: 'Hold', duration: 4, instructions: 'Pause and hold peacefully' },
  { state: 'Exhale', duration: 4, instructions: 'Slowly release and let go' },
  { state: 'Hold', duration: 4, instructions: 'Empty, pause, and find silence' }
] as const

const isActive = ref(false)
const currentStepIdx = ref(0)
const remainingSeconds = ref(4)
const totalElapsed = ref(0)
let timerInterval: ReturnType<typeof setInterval> | null = null

const currentStep = computed(() => cycleSteps[currentStepIdx.value])

const circleScale = computed(() => {
  if (!isActive.value) return 'scale-90'
  if (currentStep.value.state === 'Inhale') return 'scale-125'
  if (currentStep.value.state === 'Exhale') return 'scale-90'
  if (currentStep.value.state === 'Hold' && currentStepIdx.value === 1) return 'scale-125'
  return 'scale-90'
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
      currentStepIdx.value = (currentStepIdx.value + 1) % cycleSteps.length
      remainingSeconds.value = cycleSteps[currentStepIdx.value].duration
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
  remainingSeconds.value = cycleSteps[0].duration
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
  <div class="flex flex-col items-center justify-between h-full bg-slate-950/40 border border-slate-900 rounded-3xl p-8 backdrop-blur-md">
    <!-- Session Timer Tracker -->
    <div class="text-center w-full">
      <h3 class="text-xs font-semibold tracking-widest text-slate-500 uppercase">
        Active Box Breathing Session
      </h3>
      <p class="text-2xl font-bold font-mono mt-1 text-slate-300">
        {{ formatMinutes(totalElapsed) }}
      </p>
    </div>

    <!-- Breathing Concentric Rings -->
    <div class="relative flex items-center justify-center my-10 h-72 w-72">
      <!-- Glow Layer -->
      <div
        class="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 blur-3xl opacity-70 transition-transform duration-[4000ms] ease-in-out"
        :class="circleScale"
      />

      <!-- Static Outer ring -->
      <div class="absolute inset-0 rounded-full border border-slate-800/50" />

      <!-- Dynamic Resizing Core Ring -->
      <div
        class="absolute flex flex-col items-center justify-center rounded-full bg-gradient-to-br shadow-2xl transition-transform duration-[4000ms] ease-in-out"
        :class="[circleScale, stepColorClass]"
        style="width: 80%; height: 80%;"
      >
        <div class="text-center p-6">
          <span class="text-3xl font-extrabold uppercase tracking-widest leading-none">
            {{ currentStep.state }}
          </span>
          <span class="block text-4xl font-black mt-2 font-mono leading-none">
            {{ remainingSeconds }}s
          </span>
        </div>
      </div>
    </div>

    <!-- Instructive Guidance Text -->
    <div class="text-center px-4 max-w-sm h-14">
      <p class="text-sm text-slate-300 font-medium transition-all duration-300">
        {{ isActive ? currentStep.instructions : 'Ready to find your focus? Click play below.' }}
      </p>
    </div>

    <!-- Interactive Session Controllers -->
    <div class="flex items-center gap-4 mt-6">
      <BaseButton
        variant="secondary"
        size="md"
        class="!p-3.5"
        @click="resetTimer"
      >
        <RotateCcw class="h-4 w-4" />
      </BaseButton>

      <BaseButton
        variant="primary"
        size="lg"
        class="gap-2 shadow-lg shadow-emerald-500/10 min-w-[140px]"
        @click="toggleTimer"
      >
        <component :is="isActive ? Pause : Play" class="h-4 w-4 fill-current" />
        <span>{{ isActive ? 'Pause' : 'Start' }}</span>
      </BaseButton>
    </div>
  </div>
</template>