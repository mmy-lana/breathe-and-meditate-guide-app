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

export default router