import type { SrsCard } from '../types';

/** SM-2 with 3 buttons: 0 = Qiyin, 1 = O'rtacha, 2 = Oson. */
export function review(c: SrsCard, grade: 0 | 1 | 2, now = Date.now()): SrsCard {
  const q = [1, 3, 5][grade];
  const ease = Math.max(1.3, c.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  let reps = c.reps;
  let interval: number;
  if (q < 3) { reps = 0; interval = 0; }
  else {
    reps += 1;
    interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(c.interval * ease);
    if (grade === 1) interval = Math.max(1, Math.round(interval * 0.8));
  }
  // Failed cards come back in 10 minutes.
  const due = interval === 0 ? now + 10 * 60 * 1000 : now + interval * 864e5;
  return { ...c, ease, reps, interval, due };
}

export const isDue = (c: SrsCard, now = Date.now()) => c.due <= now;
