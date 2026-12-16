# Audio top-up pipeline

Wikimedia Commons and Tatoeba rate-limit bulk downloads (HTTP 429, `Retry-After: 600`), so only part of the English/Russian
audio was fetched in the first pass. To add more later: wait for the limits to reset, then run `prefetch.mjs` (Tatoeba
sentences) and `stage5.mjs` (Commons words, one at a time), then `stage6.mjs` to regenerate `src/data/*.ts`, `audioMap.ts`
and `CREDITS.md`. Scripts use absolute paths from the original machine: edit the constants at the top first. `pool.mjs`
rebuilds the Tatoeba sentence pools (download `sentences_with_audio.csv` and `eng/rus_sentences.tsv` from
downloads.tatoeba.org/exports into a `../tat/` folder).
