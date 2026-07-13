<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Compass, Wind, Moon, BarChart2 } from 'lucide-vue-next'

const route = useRoute()

const navigationItems = [
  { name: 'Dashboard', path: '/', icon: Compass },
  { name: 'Breathing', path: '/breathing', icon: Wind },
  { name: 'Meditation', path: '/meditation', icon: Moon },
  { name: 'Analytics', path: '/analytics', icon: BarChart2 }
]
</script>

<template>
  <div class="h-screen bg-slate-950 flex overflow-hidden text-slate-100 relative">
    
    <!-- Background Glows Layer (Strictly locked behind all content at z-0) -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div class="absolute top-0 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[150px] rounded-full" />
      <div class="absolute bottom-0 right-1/4 translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full" />
    </div>

    <!-- Sidebar Layout (Stacked safely on top at z-20) -->
    <aside class="w-64 border-r border-slate-900 bg-slate-950/90 backdrop-blur-md hidden md:flex flex-col justify-between p-6 z-20 shrink-0 h-full relative">
      <div class="space-y-8">
        <!-- Logo -->
        <div class="flex items-center gap-3 px-2">
          <div class="h-8 w-8 rounded-xl bg-linear-to-tr from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <Wind class="h-4 w-4 text-slate-950" />
          </div>
          <span class="font-bold tracking-tight text-lg text-slate-100">Breathe Zen</span>
        </div>

        <!-- Navigation Menu (Uplifted contrast to text-slate-300 for readable non-active links) -->
        <nav class="space-y-1.5">
          <router-link
            v-for="item in navigationItems"
            :key="item.name"
            :to="item.path"
            class="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 group"
            :class="[
              route.path === item.path
                ? 'bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border-l-2 border-emerald-400 text-slate-100'
                : 'text-slate-300 hover:text-slate-100 hover:bg-slate-900/60'
            ]"
          >
            <component
              :is="item.icon"
              class="h-4.5 w-4.5 transition-colors duration-300"
              :class="[route.path === item.path ? 'text-emerald-400' : 'text-slate-300 group-hover:text-slate-100']"
            />
            <span>{{ item.name }}</span>
          </router-link>
        </nav>
      </div>

      <!-- App footer inside sidebar -->
      <div class="px-4 py-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl">
        <div class="flex items-center gap-3">
          <div class="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-emerald-400">
            Z
          </div>
          <div>
            <p class="text-xs font-semibold text-slate-200">Guest User</p>
            <p class="text-[10px] text-slate-500">Day Streak: 5 days 🔥</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content Container Wrapper (Stacked safely on top at z-10, scrolls independently) -->
    <div class="flex-1 flex flex-col min-w-0 h-full overflow-y-auto relative z-10">
      <!-- Global Sticky Header -->
      <header class="h-16 border-b border-slate-900 flex items-center justify-between px-6 md:px-8 z-10 backdrop-blur-md bg-slate-950/60 shrink-0">
        <div class="flex items-center gap-4">
          <!-- Mobile logo -->
          <div class="flex items-center gap-2 md:hidden">
            <div class="h-7 w-7 rounded-lg bg-linear-to-tr from-emerald-400 to-cyan-400 flex items-center justify-center">
              <Wind class="h-3.5 w-3.5 text-slate-950" />
            </div>
            <span class="font-bold text-slate-100 tracking-tight text-sm">Breathe Zen</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <span class="hidden sm:inline-block text-xs font-semibold px-3 py-1 bg-slate-900 border border-slate-800/80 rounded-full text-emerald-400">
            Zen Space
          </span>
        </div>
      </header>

      <!-- Page view -->
      <main class="flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>