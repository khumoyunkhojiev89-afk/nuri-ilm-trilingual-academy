# Nuri Ilm

> **The published website is locked.** GitHub Pages serves only `site/`, where every file is encrypted (AES-256-GCM) and opens with the family's login. The readable source in this repository is the last open version (23 December 2026) and is no longer published. The current source is inside `site/`, encrypted.
>
> To change the app: `node tools/lock/lock.mjs open KEY.json site OUT` gives the built app in `OUT/dist` and its source in `OUT/source.tar.gz` (copy `OUT/dist/audio` to `public/audio` of that source). Change it there, test it, `npm run build`, then `node tools/lock/lock.mjs lock KEY.json THIS_REPOSITORY/site` and commit `site/` only. The key file and the current source never go into this repository in readable form.

A family app in Uzbek for Qur'anic Arabic, English and Russian: a child's world (4-5 years, no reading needed: words, stories, maths, a garden that grows), a mother's academy from the first letter, and shared sections.

- `npm install && npm run dev`: develop
- `npm run build`: installable web app in `dist/`, published only after locking, see above
- `npm run single`: one file, `Nuri-Ilm.html`, that opens with a double click
- `npm test`: fails if any lesson item has no voice
- `npm run test:app`: clicks through the built app (run `npm run build` first; needs `npx playwright install chromium` once). Run both before locking a new version.

## The path to C1
`src/data/path/en.ts` and `ru.ts` hold one serial story each: 40 episodes from A0 to C1, in plain text (the format is in `parse.ts`). `enPhrases.ts` and `ruPhrases.ts` hold ready phrases for B1 to C1. The Qur'an words and the reader in `src/data/quran` are built by `tools/quran/build.py` from open data; the Uzbek word meanings are in `tools/quran/gloss.txt`. The 75 lessons of the Qur'an path are in `src/data/quran/units.ts`; surahs outside the path are fetched from `public/quran`.

## Conversations and the speaking check
`src/data/talks/en.ts` and `ru.ts` hold 20 conversations each, where every answer leads somewhere else (the format is in `parse.ts`). The speaking check (`src/lib/speech.ts`) uses the phone's own speech recognition, which may send the sound to Google or Apple: it is off until switched on in the parents' room, and never used for the child or the Qur'an. `src/lib/heard.ts` compares what was heard with the sentence.

## One progress on all devices
Off until a parent creates a family code (Birga → Ota-ona xonasi). `src/lib/sync.ts` then keeps one shared copy in `server/worker.js` (Cloudflare Worker + D1, free plan; publish with `npx wrangler deploy` in `server/`). The copy is encrypted on the device with a key made from the code, so the server can not read it. Voice recordings are never sent. `src/lib/join.ts` joins two devices: every saved field needs a rule there, or the build fails.

## Voices
English and Russian are made with [Supertonic 3](https://github.com/supertone-inc/supertonic) through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx), both free. Each clip is listened to by a speech recognizer and remade if it was not understood.

After changing any text:
1. `node --experimental-strip-types tools/voices/collect.mjs`
2. Unpack `sherpa-onnx-supertonic-3-tts-int8-2026-05-11` (release `tts-models`) and `sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8` (release `asr-models`) from sherpa-onnx into a models folder, each in its own subfolder named after it. `pip install sherpa-onnx numpy`.
3. `python tools/voices/make.py MODELS 0 1`, then `python tools/voices/make.py --map`. Only new lines are voiced.
4. If you remade an existing clip, raise the number in `AUDIO` in `public/sw.js`, or phones keep the old one.

To change a character's voice, edit `VOICES` in `make.py`, delete `public/audio/v`, and run step 3.

Qur'an recitation is never synthesized. It is streamed from a real reciter and saved on the device only when the user asks.

The names and syllables of the Arabic letters come from a real teacher: open the app with `?ustoz` to record them (Birga → Ustoz ovozi sends that link), then open the teacher's file in the same section on each device. Without a file the lessons use the reciter's words.
