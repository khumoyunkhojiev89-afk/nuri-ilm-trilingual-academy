import type { SrsCard } from '../types';

/** 0 = Again, 1 = Hard, 2 = Good, 3 = Easy */
export type Grade = 0 | 1 | 2 | 3;
const Q = [1, 3, 4, 5]; // SM-2 quality per button

export function review(c: SrsCard, grade: Grade, now = Date.now()): SrsCard {
  const q = Q[grade];
  const ease = Math.max(1.3, c.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (grade === 0) return { ...c, ease, reps: 0, interval: 0, due: now + 10 * 60 * 1000 }; // lapse: again in 10 min
  const reps = c.reps + 1;
  let interval = reps === 1 ? 1 : reps === 2 ? 6 : Math.round(c.interval * ease);
  if (grade === 1) interval = Math.max(1, Math.round(interval * 0.8));
  if (grade === 3) interval = Math.max(interval + 1, Math.round(interval * 1.3));
  return { ...c, ease, reps, interval, due: new Date(now + interval * 864e5).setHours(0, 0, 0, 0) }; // due from the morning of that day
}

export const isDue = (c: SrsCard, now = Date.now()) => c.due <= now;
export const dueCount = (srs: Record<string, SrsCard>, now = Date.now()) => Object.values(srs).filter((c) => isDue(c, now)).length;

/** Short trilingual label of when the card comes back, e.g. "3 kun · 3 дн. · 3 d". */
export function whenLabel(c: SrsCard, grade: Grade): string {
  const n = review(c, grade, 0).due === 10 * 60 * 1000 ? 0 : review(c, grade, 0).interval;
  return n === 0 ? '10 daq · 10 мин · 10 min' : `${n} kun · ${n} дн. · ${n} d`;
}
