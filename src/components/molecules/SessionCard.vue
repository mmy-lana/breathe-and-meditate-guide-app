<script setup lang="ts">
import StatusBadge from '@/components/atoms/StatusBadge.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { Play, Sparkles } from 'lucide-vue-next'

interface Session {
  id: string
  title: string
  description: string
  duration: number
  type: 'breathing' | 'meditation'
  category: string
  isFeatured?: boolean
}

defineProps<{
  session: Session
}>()

defineEmits<{
  (e: 'select', session: Session): void
}>()
</script>

<template>
  <div
    class="group relative overflow-hidden rounded-3xl bg-slate-900/40 border border-slate-800/60 p-6 backdrop-blur-md transition-all duration-300 hover:border-slate-700/60 hover:bg-slate-900/60 hover:shadow-xl hover:shadow-cyan-950/20"
  >
    <!-- Card Highlight Border for Featured Cards -->
    <div
      v-if="session.isFeatured"
      class="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 opacity-60 pointer-events-none"
    />

    <div class="flex flex-col h-full justify-between gap-4">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <StatusBadge :type="session.type === 'breathing' ? 'emerald' : 'cyan'">
            {{ session.category }}
          </StatusBadge>
          <span class="text-xs text-slate-500 font-medium tracking-wider">
            {{ session.duration }} MIN
          </span>
        </div>

        <h3 class="text-lg font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors duration-300 flex items-center gap-1.5">
          {{ session.title }}
          <Sparkles v-if="session.isFeatured" class="h-4 w-4 text-emerald-400" />
        </h3>

        <p class="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-2">
          {{ session.description }}
        </p>
      </div>

      <div class="flex items-center justify-end">
        <BaseButton
          variant="secondary"
          size="sm"
          class="group/btn gap-1.5"
          @click="$emit('select', session)"
        >
          <span>Begin</span>
          <Play class="h-3 w-3 fill-current transition-transform duration-300 group-hover/btn:translate-x-0.5" />
        </BaseButton>
      </div>
    </div>
  </div>
</template>