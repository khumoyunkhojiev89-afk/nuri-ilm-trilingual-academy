import voiceMap from '../data/voiceMap.json';
import { globalAyah } from './quranIndex';

// English and Russian: clips made with Supertonic 3 (see tools/voices). Qur'an: real recitation only, streamed, never synthesized.
const map = voiceMap as Record<string, string>;
declare global { interface Window { NURI_AUDIO?: Record<string, string> } } // set only in the single-file build

// One player for everything: iPhones only let a sound start by itself on a player the user has already started with a tap.
const el = new Audio();
document.addEventListener('click', () => {
  if (el.src) return;
  el.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  el.play().catch(() => undefined);
}, { capture: true, once: true });
let settle: ((ok: boolean) => void) | null = null;
for (const [e, on] of [['playing', true], ['pause', false], ['ended', false], ['error', false]] as const) el.addEventListener(e, () => document.documentElement.toggleAttribute('data-talk', on)); // the drawn heroes move their mouths
// A phone call or another app can pause the sound for good: then it counts as "not finished", or the child's screen would wait for ever.
el.addEventListener('pause', () => { if (el.paused && !el.ended) settle?.(false); });

export const QURAN_CACHE = 'nuri-ilm-quran-v1';
const p3 = (n: number) => String(n).padStart(3, '0');
export const ayahUrl = (s: number, a: number) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalAyah(s, a)}.mp3`;
export const wordUrl = (s: number, a: number, w: number) => `https://audio.qurancdn.com/wbw/${p3(s)}_${p3(a)}_${p3(w)}.mp3`;
export const vk = (voice: string, text: string) => `${voice}|${text}`;
export const hasAudio = (key: string) => key in map;

const clipUrl = (key: string) => {
  const id = map[key];
  if (!id) return null;
  const inline = window.NURI_AUDIO?.[id];
  return inline ? `data:audio/mpeg;base64,${inline}` : `./audio/v/${id}.mp3`;
};

let hush = () => {};
/** `f` runs whenever the app stops its sounds or starts a new one. */
export const onSilence = (f: () => void) => { hush = f; };
export function stopAll() {
  hush();
  el.pause();
  settle?.(false);
  settle = null;
}

/** Resolves true when the sound finished, false when it failed or something else started. */
export function playUrl(url: string | null, rate = 1, loop = false): Promise<boolean> {
  stopAll();
  if (!url) return Promise.resolve(false);
  return new Promise((resolve) => {
    const end = (ok: boolean) => { if (settle === end) settle = null; resolve(ok); };
    settle = end;
    el.onerror = () => end(false);
    el.onended = () => end(true);
    el.src = url;
    el.defaultPlaybackRate = el.playbackRate = rate; // loading a new sound goes back to the default rate
    el.loop = loop;
    el.play().catch(() => end(false));
  });
}
export const play = (key: string, rate = 1) => playUrl(clipUrl(key), rate);
export const say = (voice: string, text: string, rate = 1) => play(vk(voice, text), rate);

const offlineMsg = () => window.dispatchEvent(new Event('quran-audio-failed'));
const recite = async (url: string, rate: number, loop = false) => {
  const ok = await playUrl(url, rate, loop);
  if (!ok && el.error) offlineMsg();
  return ok;
};
export const playAyah = (s: number, a: number, rate = 1, loop = false) => recite(ayahUrl(s, a), rate, loop);
export const playWord = (s: number, a: number, w: number, rate = 1) => recite(wordUrl(s, a, w), rate);

/** Saves files on this device after the user asks for it. Returns how many failed. */
export async function saveOffline(cacheName: string, urls: string[], onProgress: (done: number, total: number) => void): Promise<number> {
  const cache = await caches.open(cacheName);
  let done = 0, failed = 0;
  for (let i = 0; i < urls.length; i += 6) {
    await Promise.all(urls.slice(i, i + 6).map(async (u) => {
      if (!(await cache.match(u))) {
        // The ayah server sends no CORS header, so its files can only be stored unread ("opaque").
        try { await cache.add(u).catch(async (e) => { if (!u.startsWith('http')) throw e; await cache.put(u, await fetch(u, { mode: 'no-cors' })); }); } catch { failed++; }
      }
      onProgress(++done, urls.length);
    }));
  }
  return failed;
}
export const clipUrls = () => Array.from(new Set(Object.values(map))).map((id) => `./audio/v/${id}.mp3`);
