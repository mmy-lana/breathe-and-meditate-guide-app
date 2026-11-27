# Breathe & Meditate

A calming, browser-only breathing and meditation guide: guided box-breathing
sessions that run to completion, ambient demo audio, and gentle progress
tracking. Built with Vue 3 + Pinia + Tailwind CSS v4.

**Live demo:** [https://breathe-meditate-guide.vercel.app](https://breathe-meditate-guide.vercel.app)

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
- **Progress page** — session statistics populate as you complete sessions;
  placeholders are labeled and are not measurements.

## Getting Started

### Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (Vite 8 toolchain requirement)
- npm

### Installation

```bash
git clone https://github.com/mmy-lana/breathe-meditate-guide.git
cd breathe-meditate-guide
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
- Progress statistics are placeholders until you complete sessions locally;
  nothing is measured or uploaded.
- All processing happens in the browser; no analytics, no accounts.

## License

MIT — see [LICENSE](LICENSE). Third-party assets are listed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
