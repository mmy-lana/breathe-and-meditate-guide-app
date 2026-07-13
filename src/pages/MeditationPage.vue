<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import SoundPlayer from '@/domains/meditation/components/SoundPlayer.vue'
</script>

<template>
  <DefaultLayout>
    <div class="max-w-xl mx-auto p-6 md:p-8 space-y-6">
      <div>
        <h1 class="text-2xl font-extrabold tracking-tight text-slate-100">Sound Space</h1>
        <p class="text-sm text-slate-400 mt-1">Immerse yourself in handpicked calming noise frequencies.</p>
      </div>
      <SoundPlayer />
    </div>
  </DefaultLayout>
</template>