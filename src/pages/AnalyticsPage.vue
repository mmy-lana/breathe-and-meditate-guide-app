<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { Flame, Clock } from 'lucide-vue-next'
</script>

<template>
  <DefaultLayout>
    <div class="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <div>
        <h1 class="text-3xl font-black tracking-tight text-slate-50">
          Analytics & <span class="text-emerald-400">Progression</span>
        </h1>
        <p class="text-sm text-slate-200 mt-2 font-medium leading-relaxed">
          Track your consistency and progression over time.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-xl">
          <Flame class="h-6 w-6 text-amber-400 mb-2" />
          <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400">Current Streak</h2>
          <p class="text-3xl font-extrabold text-white mt-1">— days</p>
        </div>
        <div class="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-xl">
          <Clock class="h-6 w-6 text-cyan-400 mb-2" />
          <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400">Total Practice Minutes</h2>
          <p class="text-3xl font-extrabold text-white mt-1">— min</p>
        </div>
      </div>
      <p class="text-xs text-slate-400 mt-4">
        No activity recorded yet — these placeholders are not measurements.
        Stats are populated from your completed sessions.
      </p>
    </div>
  </DefaultLayout>
</template>