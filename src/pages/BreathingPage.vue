<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import BreathCircle from '@/domains/breathing/components/BreathCircle.vue'
</script>

<template>
  <DefaultLayout>
    <div class="max-w-4xl mx-auto p-6 md:p-8 space-y-6 h-full flex flex-col justify-center">
      <div>
        <h1 class="text-3xl font-black tracking-tight text-slate-50">
          Breathing <span class="text-emerald-400">Lounge</span>
        </h1>
        <p class="text-sm text-slate-200 mt-1.5 font-medium">
          A simple breathing space to slow down and settle your mind.
        </p>
        <p class="mt-2 text-xs text-slate-400">
          This is a relaxation tool, not medical advice or treatment.
        </p>
      </div>
      <div class="flex-1 max-h-[550px]">
        <BreathCircle />
      </div>
    </div>
  </DefaultLayout>
</template>