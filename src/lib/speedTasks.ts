import { arSteps } from '../data/letterSteps';
import { letters, harakat } from '../data/arabicData';
import { arUnits, type ArUnit } from '../data/quran/units';
import { shuffle } from '../components/Practice';
import { consonant, stepWord, VOWEL } from './letters';
import { playWord } from './audio';
import type { AppState } from '../types';
import { NAMES, surahOf } from './quran';
import { LEVELS, place } from './levels';
import { firstAyahs, type SpeedKind, type SpeedLog } from './speed';

export interface SpeedItem { ar: string; /** how it is read, shown after the reading */ hint?: string; play?: () => void; /** the ayah that ends here */ end?: number }
export interface SpeedTask { id: string; k: SpeedKind; title: string; make: () => SpeedItem[]; ayahs?: { s: number; a: number }[] }

/** `n` items in random order; a short list is repeated, never the same one twice in a row. */
function many<T>(pool: T[], n: number): T[] {
  const out: T[] = [];
  while (out.length < n) { const next = shuffle(pool); if (next[0] === out[out.length - 1]) next.push(next.shift()!); out.push(...next); }
  return out.slice(0, n);
}
/** What she can read after lesson `i` of the letters. */
export function stepTask(i: number): SpeedTask {
  const past = arSteps.slice(0, i + 1), words = past.flatMap((s) => s.words ?? []), marks = [...new Set(past.flatMap((s) => s.marks ?? []))];
  if (words.length) return { id: 'word', k: 'word', title: "Qur'on so'zlari", make: () => many(words, 16).map((x) => { const w = stepWord(x); return { ar: w.ar, hint: w.translit, play: () => void playWord(w.s, w.a, w.w) }; }) };
  if (marks.length) return { id: 'syllable', k: 'syllable', title: "Bo'g'inlar", make: () => many(letters.slice(1).flatMap((l) => marks.map((m) => ({ ar: l.char + harakat.find((h) => h.id === m)!.mark, hint: consonant(l) + VOWEL[m] }))), 24) };
  const known = letters.filter((l) => past.some((s) => s.letters?.includes(l.char)));
  return { id: 'letter', k: 'letter', title: 'Harflar', make: () => many(known, 24).map((l) => ({ ar: l.char, hint: l.name })) };
}
/** A passage of the Qur'an, cut to whole ayahs. The surah must be loaded. */
export function ayahTask(id: string, where: { s: number; a: number }[]): SpeedTask {
  const ayahs = firstAyahs(where.map((x) => ({ ...x, n: surahOf(x.s)![x.a - 1][1].length })));
  const p = ayahs[0], q = ayahs[ayahs.length - 1];
  return { id, k: 'ayah', ayahs, title: p.s === q.s ? `${NAMES[p.s][0]}, ${p.a === q.a ? p.a : `${p.a}-${q.a}`}-oyat` : `${NAMES[p.s][0]}, ${NAMES[q.s][0]}`,
    make: () => ayahs.flatMap(({ s, a, n }) => surahOf(s)![a - 1][1].map(([ar], i) => ({ ar, play: () => void playWord(s, a, i + 1), end: i + 1 === n ? a : undefined }))) };
}
export const unitTask = (u: ArUnit) => ayahTask(u.id, u.parts.flatMap(([s, from, to]) => Array.from({ length: to - from + 1 }, (_, i) => ({ s, a: from + i }))));

export const lastStep = (read: string[]) => arSteps.reduce((n, s, i) => (read.includes('ar0:' + s.id) ? i : n), -1);
/** The eight levels are her daily drill: from joined letters (lesson 10) or the first drill she chose herself, until all are passed. */
export const onLevels = (read: string[], rl: AppState['rl']) => place(rl).n <= LEVELS.length && (lastStep(read) >= 9 || !!rl.n || read.some((x) => x.startsWith('ar-u')));
/** The text for today: what she can already read, and of the finished lessons the one she has timed least. */
export function taskToday(read: string[], log: SpeedLog[]): SpeedTask {
  const done = arUnits.filter((u) => read.includes(u.id)), i = lastStep(read);
  if (!done.length && i < arSteps.length - 1) return stepTask(Math.max(0, i));
  const times = (u: ArUnit) => log.filter((x) => x.id === u.id && x.first).length;
  return unitTask((done.length ? done : arUnits.slice(0, 1)).reduce((best, u) => (times(u) <= times(best) ? u : best)));
}
