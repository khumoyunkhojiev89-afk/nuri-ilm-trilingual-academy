import { globalAyah } from './quranIndex';

const pad = (n: number, w = 3) => String(n).padStart(w, '0');
let current: HTMLAudioElement | null = null;
let loopToken = 0;

export function stopAll() {
  loopToken++;
  if (current) { current.pause(); current = null; }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function playUrls(urls: string[], rate: number, loop: boolean): Promise<boolean> {
  return new Promise((resolve) => {
    const token = ++loopToken;
    if (current) current.pause();
    let i = 0;
    const tryNext = () => {
      if (token !== loopToken) return resolve(true);
      if (i >= urls.length) return resolve(false);
      const a = new Audio(urls[i++]);
      current = a;
      a.preload = 'auto';
      a.playbackRate = rate;
      a.onerror = tryNext;
      a.onended = () => { if (loop && token === loopToken) { a.currentTime = 0; void a.play(); } else resolve(true); };
      a.play().catch(tryNext);
    };
    tryNext();
  });
}

/** Full-ayah recitation (Mishary Alafasy). Falls back from Islamic Network to EveryAyah. Returns false if offline & uncached. */
export function playAyah(surah: number, ayah: number, rate = 1, loop = false) {
  const g = globalAyah(surah, ayah);
  return playUrls([
    `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${g}.mp3`,
    `https://everyayah.com/data/Alafasy_128kbps/${pad(surah)}${pad(ayah)}.mp3`,
  ], rate, loop);
}

/** Single word audio; falls back to device Arabic voice if the CDN is unreachable. */
export async function playWord(surah: number, ayah: number, word: number, text: string, rate = 1) {
  const ok = await playUrls([`https://verses.quran.com/wbw/${pad(surah)}_${pad(ayah)}_${pad(word)}.mp3`], rate, false);
  if (!ok) speak(text, 'ar-SA', rate);
}

let voices: SpeechSynthesisVoice[] = [];
const loadVoices = () => { if ('speechSynthesis' in window) voices = window.speechSynthesis.getVoices(); };
if ('speechSynthesis' in window) { loadVoices(); window.speechSynthesis.onvoiceschanged = loadVoices; }

const FEMALE = /female|zira|hazel|samantha|aria|jenny|susan|libby|sonia|svetlana|irina|milena|katya|tatyana|yelena|victoria|karen|moira|tessa|fiona|google (uk english female|us english|русский)/i;

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const base = lang.slice(0, 2);
  const pool = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base));
  const exact = pool.filter((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
  const order = [...exact, ...pool];
  return order.find((v) => FEMALE.test(v.name)) ?? order[0];
}

export function ttsAvailable(lang: string) { return 'speechSynthesis' in window && !!pickVoice(lang); }

/** Native speech via the browser. `slow` = 0.7x. Russian stress marks are stripped for the engine. */
export function speak(text: string, lang: 'en-US' | 'en-GB' | 'ru-RU' | 'ar-SA', rate = 1) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/́/g, ''));
  u.lang = lang;
  u.rate = rate;
  const v = pickVoice(lang) ?? (lang === 'en-US' ? pickVoice('en-GB') : undefined);
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}
