<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { Activity, Flame, Clock } from 'lucide-vue-next'
</script>

<template>
  <DefaultLayout>
    <div class="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <div>
        <h1 class="text-2xl font-extrabold tracking-tight text-slate-100">Analytics</h1>
        <p class="text-sm text-slate-400 mt-1">Track your consistency and progression over time.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl">
          <Flame class="h-6 w-6 text-amber-500 mb-2" />
          <h3 class="text-sm text-slate-400">Current Streak</h3>
          <p class="text-2xl font-bold text-slate-100 mt-1">5 Days</p>
        </div>
        <div class="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl">
          <Clock class="h-6 w-6 text-cyan-500 mb-2" />
          <h3 class="text-sm text-slate-400">Total Practice Minutes</h3>
          <p class="text-2xl font-bold text-slate-100 mt-1">120 Min</p>
        </div>
        <div class="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl">
          <Activity class="h-6 w-6 text-emerald-500 mb-2" />
          <h3 class="text-sm text-slate-400">Avg. Heart Rate</h3>
          <p class="text-2xl font-bold text-slate-100 mt-1">64 BPM</p>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>