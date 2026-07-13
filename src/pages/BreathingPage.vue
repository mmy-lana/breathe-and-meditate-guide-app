<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import BreathCircle from '@/domains/breathing/components/BreathCircle.vue'
</script>

<template>
  <DefaultLayout>
    <div class="max-w-4xl mx-auto p-6 md:p-8 space-y-6 h-full flex flex-col justify-center">
      <div>
        <h1 class="text-2xl font-extrabold tracking-tight text-slate-100">Breathing Lounge</h1>
        <p class="text-sm text-slate-400 mt-1">Regulate your heart rate and settle your mind.</p>
      </div>
      <div class="flex-1 max-h-[550px]">
        <BreathCircle />
      </div>
    </div>
  </DefaultLayout>
</template>