<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import SoundPlayer from '@/domains/meditation/components/SoundPlayer.vue'
</script>

<template>
  <DefaultLayout>
    <div class="max-w-xl mx-auto p-6 md:p-8 space-y-6">
      <div>
        <h1 class="text-3xl font-black tracking-tight text-slate-50">
          Sound <span class="text-cyan-400">Space</span>
        </h1>
        <p class="text-sm text-slate-200 mt-1.5 font-medium">
          Immerse yourself in handpicked calming noise frequencies.
        </p>
      </div>
      <SoundPlayer />
    </div>
  </DefaultLayout>
</template>