# Nuri Ilm — Plan

Vite + React + TS + Tailwind v3 PWA. No paid APIs. Hand-written service worker (`public/sw.js`).

## Files
- `src/types.ts` — shared contracts (data agents conform to it)
- `src/data/arabicData.ts` — letters, harakat, tajweed rules (+examples)
- `src/data/quranVocab.ts` — 150 Quranic words, 4 decks
- `src/data/quranSurahs.ts` — word-by-word surahs (1,112,113,114,108,103, 2:255)
- `src/data/englishData.ts` — path, grammar bridges, dialogues
- `src/data/englishVocab.ts` — 300+ words
- `src/data/russianData.ts` — path, alphabet, sound drills, grammar, dialogues
- `src/data/russianVocab.ts` — 300+ words
- `src/lib/` — store (localStorage, export/import), sm2, audio, cyrillic transliterator, ayah index
- `src/components/` — Dashboard, QuranHub (A–D), EnglishHub, RussianHub, Practice, Flashcards, Layout
- `public/` — manifest.json, sw.js, icons

## Verify
`npm install`, `npx tsc --noEmit`, `npm run build`, then GitHub private repo `nuri-ilm-trilingual-academy`.
