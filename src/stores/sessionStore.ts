import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Session {
  id: string
  title: string
  description: string
  duration: number
  type: 'breathing' | 'meditation'
  category: string
  isFeatured?: boolean
}

export const useSessionStore = defineStore('sessions', () => {
  const sessions = ref<Session[]>([])
  const isLoading = ref(false)

  // Simulates an API call to fetch dynamic sessions
  const fetchSessions = async () => {
    isLoading.value = true
    try {
      // Simulate network latency
      await new Promise((resolve) => setTimeout(resolve, 600))
      
      sessions.value = [
        {
          id: '1',
          title: 'Box Breathing focus',
          description: 'Box-breathing cycles for steady, focused breathing.',
          duration: 5,
          type: 'breathing',
          category: 'Relief',
          isFeatured: true
        },
        {
          id: '2',
          title: 'Mindfulness Basics',
          description: 'Anchor yourself in the absolute present moment with guided awareness.',
          duration: 10,
          type: 'meditation',
          category: 'Mindfulness'
        },
        {
          id: '3',
          title: 'Rapid Wind Down',
          description: 'A slow cycle suited to winding down before rest.',
          duration: 8,
          type: 'breathing',
          category: 'Decompress'
        }
      ]
    } finally {
      isLoading.value = false
    }
  }

  return {
    sessions,
    isLoading,
    fetchSessions
  }
})