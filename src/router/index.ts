import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/pages/DashboardPage.vue')
    },
    {
      path: '/breathing',
      name: 'breathing',
      component: () => import('@/pages/BreathingPage.vue')
    },
    {
      path: '/meditation',
      name: 'meditation',
      component: () => import('@/pages/MeditationPage.vue')
    },
    {
      path: '/analytics',
      name: 'analytics',
      component: () => import('@/pages/AnalyticsPage.vue')
    }
  ]
})

// SEO-001: per-route document titles.
const ROUTE_TITLES: Record<string, string> = {
  '/': 'Breathe & Meditate — Guided Breathing and Ambient Meditation',
  '/breathing': 'Breathing Sessions — Breathe & Meditate',
  '/meditation': 'Ambient Meditation — Breathe & Meditate',
  '/analytics': 'Your Progress — Breathe & Meditate'
}

router.afterEach((to) => {
  const title = ROUTE_TITLES[to.path]
  if (title) document.title = title
})

export default router