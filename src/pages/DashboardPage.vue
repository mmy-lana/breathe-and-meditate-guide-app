<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSessionStore, type Session } from '@/stores/sessionStore'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import SessionCard from '@/components/molecules/SessionCard.vue'
import BreathCircle from '@/domains/breathing/components/BreathCircle.vue'
import SoundPlayer from '@/domains/meditation/components/SoundPlayer.vue'

const router = useRouter()
const sessionStore = useSessionStore()

onMounted(() => {
  sessionStore.fetchSessions()
})

const handleSessionSelection = (session: Session) => {
  // BUG-003: carry the session's identity and duration to the workspace so the
  // tool can run the advertised timed session to completion.
  const query = { duration: String(session.duration * 60), title: session.title }
  if (session.type === 'breathing') {
    router.push({ path: '/breathing', query })
  } else if (session.type === 'meditation') {
    router.push({ path: '/meditation', query })
  }
}
</script>

<template>
  <DefaultLayout>
    <div class="max-w-7xl mx-auto p-6 md:p-8 space-y-8">
      <!-- Title Heading Header Section (Solid, High-Contrast Typography) -->
      <div>
        <h1 class="text-3xl font-black tracking-tight text-slate-50">
          Welcome to <span class="text-emerald-400">Zen Space</span>
        </h1>
        <p class="mt-2 text-slate-200 text-sm max-w-lg font-medium leading-relaxed">
          Take deep breaths. Re-anchor yourself with interactive breath controls and premium soothing soundscapes.
        </p>
      </div>

      <!-- Core Workspaces Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7 h-full">
          <BreathCircle />
        </div>
        <div class="lg:col-span-5 h-full">
          <SoundPlayer />
        </div>
      </div>

      <!-- Practice Catalog Grid -->
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-100 tracking-wide">
            Recommended Sessions
          </h2>
        </div>

        <!-- Dynamic Loader State -->
        <div v-if="sessionStore.isLoading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="n in 3" :key="n" class="h-44 rounded-3xl bg-slate-900/20 border border-slate-900 animate-pulse" />
        </div>

        <!-- Render Dynamic Store Data -->
        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SessionCard
            v-for="session in sessionStore.sessions"
            :key="session.id"
            :session="session"
            @select="handleSessionSelection"
          />
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>