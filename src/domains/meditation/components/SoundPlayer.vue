<script setup lang="ts">
import { ref, computed, onUnmounted, watch } from 'vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { Play, Pause, Volume2, SkipForward, SkipBack, Music } from 'lucide-vue-next'

// Demo audio streams from the SoundHelix project (composed by Thomas Schürger,
// soundhelix.com) — hot-linked with attribution; see THIRD_PARTY_NOTICES.
const mockTracks = [
  { id: '1', title: 'SoundHelix Song 1', category: 'Demo Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: '2', title: 'SoundHelix Song 3', category: 'Demo Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: '3', title: 'SoundHelix Song 5', category: 'Demo Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: '4', title: 'SoundHelix Song 8', category: 'Demo Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' }
]

const currentTrackIdx = ref(0)
const isPlaying = ref(false)
const playbackError = ref<string | null>(null)
const volume = ref(75)
const progress = ref(0)
const currentTimeFormatted = ref('0:00')
const totalDurationFormatted = ref('--:--')

const audio = new Audio()
audio.preload = 'metadata'

const currentTrack = computed(() => mockTracks[currentTrackIdx.value])

// Synchronize volume slider with HTML5 Audio element
watch(volume, (newVol) => {
  audio.volume = newVol / 100
})

// Listen to audio updates
audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100
    currentTimeFormatted.value = formatTime(audio.currentTime)
  }
})

audio.addEventListener('loadedmetadata', () => {
  totalDurationFormatted.value = formatTime(audio.duration)
})

audio.addEventListener('ended', () => {
  handleNext()
})

const formatTime = (secs: number) => {
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

const togglePlay = () => {
  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
  } else {
    // If audio element src doesn't match active track, load it
    if (audio.src !== currentTrack.value.url) {
      audio.src = currentTrack.value.url
      audio.volume = volume.value / 100
    }
    startPlayback()
  }
}

const selectTrack = (index: number) => {
  currentTrackIdx.value = index
  audio.src = currentTrack.value.url
  audio.volume = volume.value / 100
  startPlayback()
}

// BUG-002: the UI's playing state follows the play() promise — a rejected
// playback leaves the player "stopped" and shows a visible error instead of
// pretending success.
const startPlayback = () => {
  playbackError.value = null
  audio
    .play()
    .then(() => {
      isPlaying.value = true
    })
    .catch((e: unknown) => {
      isPlaying.value = false
      playbackError.value = 'Playback failed — check your connection or try another track.'
      console.warn('Audio playback failed:', e)
    })
}

const handleNext = () => {
  const nextIdx = (currentTrackIdx.value + 1) % mockTracks.length
  selectTrack(nextIdx)
}

const handlePrev = () => {
  const prevIdx = (currentTrackIdx.value - 1 + mockTracks.length) % mockTracks.length
  selectTrack(prevIdx)
}

// Ensure audio cleans up when component is unmounted
// REL-002: third-party audio can fail to load (CDN outage, hot-link block) —
// surface it through the same visible error state as a rejected play().
audio.addEventListener('error', () => {
  isPlaying.value = false
  playbackError.value = 'Audio unavailable — the third-party audio source could not be loaded.'
})

onUnmounted(() => {
  audio.pause()
  audio.src = ''
})
</script>

<template>
  <div class="flex flex-col bg-slate-900/40 border border-slate-800/60 rounded-3xl p-6 backdrop-blur-md">
    <div class="flex items-center gap-1.5 mb-5">
      <Music class="h-4 w-4 text-cyan-400" />
      <h2 class="text-xs font-bold uppercase tracking-widest text-slate-400">
        Ambient Audio Guide
      </h2>
    </div>

    <!-- Active Track Display -->
    <div class="flex items-center gap-4 bg-slate-950/40 border border-slate-900/60 rounded-2xl p-4 mb-5">
      <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-linear-to-br from-emerald-500/20 to-cyan-500/20 border border-cyan-500/10 shrink-0">
        <Volume2 class="h-5 w-5 text-cyan-400" :class="{ 'animate-pulse': isPlaying }" />
      </div>
      <div class="overflow-hidden">
        <h3 class="text-sm font-semibold text-slate-100 truncate">
          {{ currentTrack.title }}
        </h3>
        <span class="text-xs text-slate-400">
          {{ currentTrack.category }}
        </span>
      </div>
    </div>

    <!-- Track Progression slider (Made thicker, glow enabled, high-contrast timestamps) -->
    <div class="mb-6">
      <div class="relative h-2.5 w-full bg-slate-800/80 rounded-full border border-slate-700/50 overflow-hidden">
        <div
          class="absolute left-0 top-0 h-full bg-linear-to-r from-emerald-400 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.5)] transition-all duration-300"
          :style="{ width: `${progress}%` }"
        />
      </div>
      <div class="flex items-center justify-between mt-2 text-[10px] font-bold font-mono text-slate-300">
        <span>{{ currentTimeFormatted }}</span>
        <span>{{ totalDurationFormatted }}</span>
      </div>
    </div>

    <!-- Controllers -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
      <!-- High-Contrast Volume Slider (Thicker track, bright cyan thumb, slate-600 borders) -->
      <div class="flex items-center gap-2">
        <Volume2 class="h-4.5 w-4.5 text-cyan-400 shrink-0" />
        <input
          v-model="volume"
          type="range"
          aria-label="Volume"
          min="0"
          max="100"
          class="w-20 sm:w-24 min-w-0 h-2 bg-slate-700/80 border border-slate-600/40 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-hidden focus:ring-1 focus:ring-cyan-400/50"
        />
      </div>

      <div class="flex items-center gap-3">
        <BaseButton variant="ghost" size="sm" class="p-2.5!" aria-label="Previous track" @click="handlePrev">
          <SkipBack class="h-4 w-4 fill-current text-slate-300 hover:text-white" />
        </BaseButton>

        <BaseButton
          variant="accent"
          size="md"
          class="p-4! bg-cyan-400/15 border-cyan-500/30 hover:bg-cyan-400/30"
          :aria-label="isPlaying ? 'Pause' : 'Play'"
          @click="togglePlay"
        >
          <component :is="isPlaying ? Pause : Play" class="h-5 w-5 fill-current text-cyan-400" />
        </BaseButton>

        <BaseButton variant="ghost" size="sm" class="p-2.5!" aria-label="Next track" @click="handleNext">
          <SkipForward class="h-4 w-4 fill-current text-slate-300 hover:text-white" />
        </BaseButton>
      </div>
    </div>

    <!-- Track Selection List -->
    <div class="border-t border-slate-800/60 pt-4">
      <span class="text-[10px] font-semibold tracking-wider text-slate-400 uppercase block mb-3">
        Sound library
      </span>
      <div class="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        <button
          v-for="(track, idx) in mockTracks"
          :key="track.id"
          class="w-full text-left flex items-center justify-between p-2.5 rounded-xl text-xs transition-all duration-300 hover:bg-slate-800/40 group"
          :class="[currentTrackIdx === idx ? 'bg-slate-800/50 text-cyan-400' : 'text-slate-400 hover:text-slate-200']"
          @click="selectTrack(idx)"
        >
          <span class="font-medium truncate group-hover:translate-x-0.5 transition-transform duration-300">
            {{ track.title }}
          </span>
          <span v-if="currentTrackIdx === idx" class="font-mono text-slate-400 text-[10px]">
            Active
          </span>
        </button>
      </div>
      <p v-if="playbackError" role="alert" class="mt-2 text-xs text-rose-400">
        {{ playbackError }}
      </p>
    </div>
  </div>
</template>