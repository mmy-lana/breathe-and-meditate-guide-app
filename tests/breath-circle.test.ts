import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';

vi.mock('vue-router', () => ({
  useRoute: () => ({ query: { duration: '5', title: 'Test Session' } })
}));

import BreathCircle from '@/domains/breathing/components/BreathCircle.vue';

describe('BreathCircle timer/step logic (REL-004 / BUG-003 / REL-001)', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('advances breathing steps on the wall clock', async () => {
    const wrapper = mount(BreathCircle);
    const firstState = wrapper.text();
    expect(firstState).toContain('Inhale');

    await wrapper.find('button').trigger('click'); // Start (first button is reset? find by text below)
    const start = wrapper.findAll('button').find((b) => b.text().includes('Start'));
    if (start) await start.trigger('click');

    // Step 1 lasts 4s — after 4.5s the state must have advanced.
    vi.advanceTimersByTime(4500);
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).not.toBe(firstState);
  });

  it('completes the timed session and shows a summary', async () => {
    const wrapper = mount(BreathCircle);
    const start = wrapper.findAll('button').find((b) => b.text().includes('Start'));
    await start?.trigger('click');

    // 5-second session from the mocked route.
    vi.advanceTimersByTime(5500);
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Session complete');
    expect(wrapper.text()).toContain('Test Session');
    expect(wrapper.text()).toContain('breathing cycles');
  });

  it('does not complete in freestyle mode (no duration)', async () => {
    vi.resetModules();
    vi.doMock('vue-router', () => ({ useRoute: () => ({ query: {} }) }));
    const { default: FreestyleCircle } = await import(
      '@/domains/breathing/components/BreathCircle.vue'
    );
    const wrapper = mount(FreestyleCircle);
    const start = wrapper.findAll('button').find((b) => b.text().includes('Start'));
    await start?.trigger('click');

    vi.advanceTimersByTime(30_000);
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).not.toContain('Session complete');
  });
});
