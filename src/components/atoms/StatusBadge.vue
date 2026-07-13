<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: 'emerald' | 'cyan' | 'indigo' | 'amber'
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'emerald',
  size: 'sm'
})

const badgeClasses = computed(() => {
  const base = 'inline-flex items-center rounded-full font-medium tracking-wide border'
  
  const types = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  }

  const sizes = {
    sm: 'px-2.5 py-0.5 text-[11px]',
    md: 'px-3 py-1 text-xs'
  }

  return `${base} ${types[props.type]} ${sizes[props.size]}`
})
</script>

<template>
  <span :class="badgeClasses">
    <slot />
  </span>
</template>