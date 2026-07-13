# 🍃 Breathe Zen — Breathe & Meditate Guide App

A high-performance, responsive web application designed to help users find focus, regulate their breathing, and relax with continuous, high-quality ambient soundscapes [1].

**Live Demo:** [breathe-and-meditate-guide-app.vercel.app](https://breathe-and-meditate-guide-app.vercel.app/)

---

## ✨ Features

*   **🧘 Interactive Breathing Lounge**
    *   Supports dynamic breathing patterns: **Box Breathing**, **4-7-8 Relax**, and **Coherent Calm** [1].
    *   Smooth visual scaling cues that expand/contract along with step-by-step instructions (Inhale, Hold, Exhale) [1].
*   **🎵 Ambient Audio Guide**
    *   Fully functional HTML5 audio player streaming continuous copyright-free meditation soundscapes.
    *   Features real-time progress tracking, play/pause controls, and volume adjustments.
*   **📊 Analytics Dashboard**
    *   Track practice consistency with dedicated cards monitoring active streaks, cumulative minutes, and average relaxed heart rates [1].
*   **👁️ Accessible Dark Theme**
    *   Zero-bleed stacking order layout separating glow layers (`z-0`) from typography (`z-10`) [1].
    *   Contrast-boosted dual-tone solid typography designed to survive dark-mode browser extensions (e.g., Dark Reader) [1].
    *   High-visibility, glowing progress and volume slider indicator tracks [1].

---

## 🛠️ Tech Stack

*   **Framework:** Vue 3 (Composition API + `<script setup>` in TypeScript) [1]
*   **Styles & Theme:** Tailwind CSS v4.x (using native CSS `@theme` variables) [1]
*   **Bundler:** Vite
*   **State Management:** Pinia
*   **Routing:** Vue Router [1]
*   **Icons:** Lucide Vue Next

---

## 📂 Architecture

The project is structured according to **Atomic Design** combined with a **Domain-Driven Directory** layout to keep logic isolated and clean [1]:

```text
src/
├── components/          # GLOBAL UI Primitives (Atomic Design)
│   ├── atoms/           # BaseButton, StatusBadge
│   └── molecules/       # SessionCard (reusable cards)
├── domains/             # Domain-Driven Feature Units
│   ├── breathing/       # BreathCircle.vue visual timers & state
│   ├── meditation/      # SoundPlayer.vue streaming audio engine
│   └── shared/          # Shared hooks, stores, and helpers
├── layouts/             # Structural layout templates (DefaultLayout)
├── pages/               # High-level route views (Dashboard, Analytics, etc.)
├── router/              # Client-side routing engine
├── stores/              # Pinia Global State Management
└── style.css            # Global Tailwind imports & theme overrides
