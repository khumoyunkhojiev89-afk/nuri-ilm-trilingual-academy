import { audioMap } from '../data/audioMap';

// Human recordings only (Quran reciter, Wikimedia Commons / Lingua Libre speakers, Tatoeba contributors).
// Items without a verified local recording simply have no audio key and show no play button.
let current: HTMLAudioElement | null = null;
let token = 0;

export const hasAudio = (key: string) => key in audioMap;
export const ayahKey = (surah: number, ayah: number) => `ay:${surah}:${ayah}`;

export function stopAll() {
  token++;
  if (current) { current.pause(); current = null; }
}

/** Plays a recording by key. Resolves false if the key has no file or the file fails to play. */
export function play(key: string, rate = 1, loop = false): Promise<boolean> {
  const src = audioMap[key];
  if (!src) return Promise.resolve(false);
  stopAll();
  const mine = token;
  return new Promise((resolve) => {
    const a = new Audio(src); // relative path: works under a GitHub Pages sub-path
    current = a;
    a.playbackRate = rate;
    a.onerror = () => resolve(false);
    a.onended = () => {
      if (loop && mine === token) { a.currentTime = 0; void a.play(); } else resolve(true);
    };
    a.play().catch(() => resolve(false));
  });
}

export const playAyah = (surah: number, ayah: number, rate = 1, loop = false) => play(ayahKey(surah, ayah), rate, loop);
export const playWord = (surah: number, ayah: number, word: number, rate = 1) => play(`w:${surah}:${ayah}:${word}`, rate);

/** Downloads every recording into the offline cache; reports progress. */
export async function cacheAllAudio(onProgress: (done: number, total: number) => void): Promise<number> {
  const urls = Array.from(new Set(Object.values(audioMap)));
  const cache = await caches.open('nuri-ilm-audio-v1');
  let done = 0, failed = 0;
  for (let i = 0; i < urls.length; i += 6) {
    await Promise.all(urls.slice(i, i + 6).map(async (u) => {
      try { if (!(await cache.match(u))) await cache.add(u); } catch { failed++; }
      onProgress(++done, urls.length);
    }));
  }
  return failed;
}
