import type { SrsCard } from '../types';
import { isDue, review, type Grade } from './sm2.ts';

/** Al-Fotiha, then Juz Amma from the shortest surahs at the end; after that the order of the mushaf. */
export const HIFZ_ORDER = [1, ...Array.from({ length: 37 }, (_, i) => 114 - i), ...Array.from({ length: 76 }, (_, i) => i + 2)];
const MONTH = 30; // an ayah known by heart is recited at least once a month, however well it goes

/** Forgotten or prompted words -> how firmly the ayah is known. */
export const recitalGrade = (missed: number, words: number): Grade => (missed === 0 ? 2 : missed / words <= 0.2 ? 1 : 0);
/** When to recite the ayah again. Reciting it early, on the way to a new ayah, does not push the date away. */
export function nextRecital(id: string, old: SrsCard | undefined, q: Grade, now = Date.now()): SrsCard {
  if (old && old.reps > 0 && q > 0 && !isDue(old, now)) return old;
  const c = review(old ?? { id, track: 'ar', ease: 2.5, interval: 0, reps: 0, due: 0 }, q, now);
  return c.interval > MONTH ? { ...c, interval: MONTH, due: new Date(now + MONTH * 864e5).setHours(0, 0, 0, 0) } : c;
}
const split = (id: string) => id.split(':').map(Number) as [number, number];
/** Ayahs waiting to be recited, neighbours together, at most five at a time. */
export function recitals(h: Record<string, SrsCard>, now = Date.now()): { s: number; a: number }[][] {
  const out: { s: number; a: number }[][] = [];
  const due = Object.keys(h).filter((id) => isDue(h[id], now)).map(split).sort(([s, a], [z, b]) => HIFZ_ORDER.indexOf(s) - HIFZ_ORDER.indexOf(z) || a - b);
  for (const [s, a] of due) { const run = out[out.length - 1], last = run?.[run.length - 1]; if (last?.s === s && last.a === a - 1 && run.length < 5) run.push({ s, a }); else out.push([{ s, a }]); }
  return out;
}
export const known = (h: Record<string, SrsCard>, s: number, a: number) => (h[`${s}:${a}`]?.reps ?? 0) > 0;
/** How many of `n` words are hidden at step `k` of `of`: each step hides more, the last one hides all. */
export const hidden = (n: number, k: number, of: number) => Math.ceil((n * k) / of);
