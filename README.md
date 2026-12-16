# Nuri Ilm — Til va Qur'on Akademiyasi

Uzbek-first PWA for learning Quranic Arabic, English and Russian. Offline-capable, no paid APIs, **human voices only** (see `CREDITS.md`).

- `npm install && npm run dev` — develop (service worker only registers in production builds)
- `npm run build && npm run preview` — production build with offline support
- Deployed to GitHub Pages by `.github/workflows/pages.yml`; all paths are relative, so it works under a sub-path.

Audio lives in `public/audio/` and is mapped by key in `src/data/audioMap.ts`. An item without a recording has no play button, and lessons only contain items that have one.
