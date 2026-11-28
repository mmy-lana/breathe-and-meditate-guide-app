# Breathe & Meditate

A calming, browser-only breathing and meditation guide: guided box-breathing
sessions that run to completion, ambient demo audio, and gentle progress
tracking. Built with Vue 3 + Pinia + Tailwind CSS v4.

**Live demo:** [https://breathe-and-meditate-guide-app.vercel.app](https://breathe-and-meditate-guide-app.vercel.app/)

> **Health disclaimer:** this is a relaxation tool, not medical advice or
> treatment. Breathing exercises are described as a practice — they are not a
> substitute for professional care.

## Features

- **Guided breathing sessions** — pick a technique (Box, 4-7-8, Calm), set a
  duration from the session cards, and the circle counts the session down to a
  completion summary (elapsed time + breathing cycles).
- **Ambient audio player** — four demo tracks (SoundHelix, see
  `THIRD_PARTY_NOTICES.md`) with play/pause/skip, volume, and a visible
  fallback when the audio host is unreachable.
- **Analytics page** — streak and total-practice-minutes cards that are
  explicitly labeled as placeholders; nothing is recorded or uploaded.

## Getting Started

### Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (Vite 8 toolchain requirement)
- npm

### Installation

```bash
git clone https://github.com/mmy-lana/breathe-and-meditate-guide-app.git
cd breathe-and-meditate-guide-app
npm install
```

### Development

```bash
npm run dev
```

### Build & preview

```bash
npm run build
npm run preview
```

### Tests

```bash
npm test
```

## Limitations & notes

- Audio streams are **hot-linked** from soundhelix.com (attribution in
  `THIRD_PARTY_NOTICES.md`); playback discloses your IP to that host, and the
  player shows a visible error if the host is blocked or offline.
- The session list on the dashboard is served from an **in-app simulated data
  layer** (`src/stores/sessionStore.ts`) — there is no backend.
- The analytics cards are placeholders and are not measurements; nothing is
  recorded beyond the current browser session.
- All processing happens in the browser; no analytics, no accounts.

## License

MIT — see [LICENSE](LICENSE). Third-party assets are listed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
