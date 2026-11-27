<script setup lang="ts">
import { ref, computed, onUnmounted, watch } from 'vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { Play, Pause, RotateCcw, Wind } from 'lucide-vue-next'
import { useRoute } from 'vue-router'

interface BreathingTechnique {
  name: string
  description: string
  steps: Array<{ state: 'Inhale' | 'Hold' | 'Exhale'; duration: number; instructions: string }>
}

const techniques: BreathingTechnique[] = [
  {
    name: 'Box Breathing',
    description: 'A calming four-box cycle often used for stress relief and focus.',
    steps: [
      { state: 'Inhale', duration: 4, instructions: 'Breathe deep and fill your lungs' },
      { state: 'Hold', duration: 4, instructions: 'Pause and hold peacefully' },
      { state: 'Exhale', duration: 4, instructions: 'Slowly release and let go' },
      { state: 'Hold', duration: 4, instructions: 'Empty, pause, and find silence' }
    ]
  },
  {
    name: '4-7-8 Relax',
    description: 'A slow, winding-down cycle often used before sleep.',
    steps: [
      { state: 'Inhale', duration: 4, instructions: 'Breathe in quietly through your nose' },
      { state: 'Hold', duration: 7, instructions: 'Keep the air in, letting your body rest' },
      { state: 'Exhale', duration: 8, instructions: 'Exhale completely with a whoosh sound' }
    ]
  },
  {
    name: 'Coherent Calm',
    description: 'An even-paced cycle for steady, balanced breathing.',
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
const cycles = ref(0)
const isComplete = ref(false)
// BUG-003: a session card can hand this page a target duration (seconds)
// via the route; without one the circle runs in unbounded freestyle mode.
const route = useRoute()
const sessionTotalSeconds = ref<number | null>(
  Number(route.query.duration) > 0 ? Number(route.query.duration) : null
)
const sessionTitle = typeof route.query.title === 'string' ? route.query.title : ''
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
  isComplete.value = false
  // REL-001: wall-clock scheduling — elapsed time and step boundaries derive
  // from Date.now(), so background throttling cannot drift the session.
  const startedAt = Date.now() - totalElapsed.value * 1000
  let stepEndsAt = Date.now() + remainingSeconds.value * 1000
  timerInterval = setInterval(() => {
    const now = Date.now()
    while (now >= stepEndsAt) {
      const nextIdx = (currentStepIdx.value + 1) % activeTechnique.value.steps.length
      if (nextIdx === 0) cycles.value++
      currentStepIdx.value = nextIdx
      stepEndsAt += activeTechnique.value.steps[currentStepIdx.value].duration * 1000
    }
    remainingSeconds.value = Math.max(1, Math.ceil((stepEndsAt - now) / 1000))
    totalElapsed.value = Math.floor((now - startedAt) / 1000)
    // BUG-003: a timed session ends at its advertised duration instead of
    // cycling forever.
    if (sessionTotalSeconds.value !== null && totalElapsed.value >= sessionTotalSeconds.value) {
      completeSession()
    }
  }, 1000)
}

const completeSession = () => {
  stopTimer()
  isComplete.value = true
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
  cycles.value = 0
  isComplete.value = false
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
        <h2 class="text-xs font-semibold tracking-widest text-slate-400 uppercase">
          Active: {{ activeTechnique.name }}
        </h2>
        <p class="text-xl font-bold font-mono mt-1 text-slate-300">
          {{ formatMinutes(totalElapsed) }}
        </p>
      </div>

      <!-- Breathing Concentric Rings -->
      <div class="relative flex items-center justify-center my-6 h-64 w-64">
        <!-- Static glow: kept out of the scale animation so the blur layer is
             not re-rasterized every frame (PERF-001). -->
        <div
          class="absolute inset-0 rounded-full bg-linear-to-br from-emerald-500/5 to-cyan-500/5 blur-3xl opacity-70"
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

      <!-- Session completion summary (BUG-003) -->
      <div
        v-if="isComplete"
        role="status"
        class="text-center px-4 py-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 max-w-sm"
      >
        <p class="text-sm font-semibold text-emerald-300">
          Session complete{{ sessionTitle ? ` — ${sessionTitle}` : '' }}
        </p>
        <p class="text-xs text-slate-300 mt-1">
          {{ formatMinutes(totalElapsed) }} of practice · {{ cycles }} breathing cycles
        </p>
      </div>

      <!-- Interactive Session Controllers -->
      <div class="flex items-center gap-3">
        <BaseButton variant="secondary" size="sm" class="p-3!" aria-label="Reset timer" @click="resetTimer">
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
        <span class="text-[10px] font-semibold tracking-wider text-slate-400 uppercase block mb-3">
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
        <p class="text-[10px] text-slate-400 text-center leading-normal">
          Slow, measured breathing is widely practiced as a way to pause and calm down; it is not a medical treatment.
        </p>
      </div>
    </div>
  </div>
</template>