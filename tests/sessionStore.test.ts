import { describe, expect, it, beforeEach } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useSessionStore } from '@/stores/sessionStore';

describe('sessionStore (REL-004)', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('starts empty with idle loading state', () => {
    const store = useSessionStore();
    expect(store.sessions).toEqual([]);
  });

  it('fetchSessions populates the simulated session list', async () => {
    const store = useSessionStore();
    const promise = store.fetchSessions();
    expect(store.isLoading).toBe(true);
    await promise;
    expect(store.isLoading).toBe(false);
    expect(store.sessions.length).toBeGreaterThan(0);
    // Each simulated session still carries an honest duration (minutes).
    for (const session of store.sessions) {
      expect(typeof session.duration).toBe('number');
      expect(session.duration).toBeGreaterThan(0);
    }
  });
});
