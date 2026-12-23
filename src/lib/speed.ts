/** The arithmetic of the reading speed coach. No imports, so tools/check.mjs can run it. */
export type SpeedKind = 'letter' | 'syllable' | 'word' | 'ayah' | 'level';
/** One timed reading: day, kind, text, right items per minute, share read right (%), first reading of a sitting. */
export interface SpeedLog { d: string; k: SpeedKind; id: string; r: number; ok: number; first: boolean }
export const UNIT: Record<SpeedKind, string> = { letter: 'harf/daqiqa', syllable: "bo'g'in/daqiqa", word: "so'z/daqiqa", ayah: "so'z/daqiqa", level: "so'z/daqiqa" };
/** Faster than this nobody reads aloud: the button was pressed too early. */
const TOO_FAST: Record<SpeedKind, number> = { letter: 200, syllable: 200, word: 150, ayah: 180, level: 180 };
/** About 30 minutes for a thirtieth of the Qur'an. After this the coach stops asking for more speed. */
const ENOUGH: Record<SpeedKind, number> = { letter: 80, syllable: 80, word: 60, ayah: 85, level: 85 };
export const ACCURATE = 90;
const JUZ = 77429 / 30;

/** Right items per minute, the usual measure of reading aloud. Null: it can not be a real reading. */
export function score(k: SpeedKind, n: number, wrong: number, ms: number): { r: number; ok: number } | null {
  const min = ms / 60000;
  return n && min > 0 && n / min <= TOO_FAST[k] ? { r: Math.max(1, Math.round((n - wrong) / min)), ok: Math.round(((n - wrong) / n) * 100) } : null;
}
/** Accuracy first: only a clean reading earns a faster goal. */
export const goal = (k: SpeedKind, r: number, ok: number) => (ok < ACCURATE || r >= ENOUGH[k] ? r : Math.min(ENOUGH[k], Math.max(r + 1, Math.round(r * 1.1))));
export const fast = (k: SpeedKind, r: number) => r >= ENOUGH[k];
export const juzMinutes = (r: number) => Math.round(JUZ / r);
const size = (w: string) => w.replace(/[^\u0621-\u064a\u0671]/g, '').length || 1;
/** How long the focus drill stays on each item, in ms: long words get more time. */
export function pace(items: string[], r: number): number[] {
  const all = items.reduce((n, x) => n + size(x), 0);
  return items.map((x) => (size(x) / all) * (items.length / r) * 60000);
}
/** Whole ayahs from the start, about a minute or two of reading. */
export function firstAyahs<T extends { n: number }>(list: T[], max = 60): T[] {
  let sum = 0;
  return list.filter((x, i) => { sum += x.n; return i === 0 || sum <= max; });
}
/** First readings only: a text read again the same day is always faster. */
export const firsts = (log: SpeedLog[], k: SpeedKind) => log.filter((x) => x.k === k && x.first);
