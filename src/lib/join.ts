/** Joins the progress of two devices. `b` = what both had at the last sync, `l` = this device now, `r` = the shared copy now. No imports, so tools/check.mjs can run it. */
import type { AppState, SrsCard } from '../types';
import type { KidState } from './kidStore';

type Rule<T> = (b: T | undefined, l: T, r: T) => T;
type Rules<T> = { [K in keyof T]-?: Rule<T[K]> };
type Dict<T> = Record<string, T>;
export const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Changed on one device only: take the change. Changed on both: `f` decides. */
const pick = <T>(f: (l: T, r: T, b?: T) => T): Rule<T> => (b, l, r) => (same(l, b) ? r : same(r, b) ? l : f(l, r, b));
const mine = <T>(b: T | undefined, l: T, r: T) => pick<T>((x) => x)(b, l, r);
const most = <T extends string | number>(b: T | undefined, l: T, r: T) => pick<T>((x, y) => (x > y ? x : y))(b, l, r);
/** What was earned on each device is added up. */
const count: Rule<number> = (b = 0, l, r) => Math.max(0, r + l - b);
/** Lists: additions of both, without what either one removed. */
const list = <T>(b: T[] | undefined, l: T[], r: T[]): T[] => {
  const keys = (x: T[]) => new Set(x.map((y) => JSON.stringify(y))), had = keys(b ?? []), now = keys(l), theirs = keys(r), k = (x: T) => JSON.stringify(x);
  return [...r.filter((x) => now.has(k(x)) || !had.has(k(x))), ...l.filter((x) => !had.has(k(x)) && !theirs.has(k(x)))];
};
/** Entry by entry; one that either device deleted stays deleted. */
const each = <T>(rule: Rule<T>) => (b: Dict<T> | undefined, l: Dict<T>, r: Dict<T>): Dict<T> => {
  const out: Dict<T> = {};
  for (const k of new Set([...Object.keys(r), ...Object.keys(l)])) {
    if (k in l && k in r) out[k] = rule(b?.[k], l[k], r[k]); else if (!b || !(k in b)) out[k] = k in l ? l[k] : r[k];
  }
  return out;
};
/** Things of one day: the later day wins, the same day is joined. */
const byDay = <T extends { d: string }>(rule: Rule<T>): Rule<T> => (b, l, r) => (l.d !== r.d ? (l.d > r.d ? l : r) : rule(b?.d === l.d ? b : undefined, l, r));
/** A word repeated on both devices comes back on the sooner day. Devices that meet for the first time keep the one that is further. */
const card = pick<SrsCard>((l, r, b) => (!l.due ? r : !r.due ? l : (b ? l.due <= r.due : l.reps >= r.reps) ? l : r));
/** Notes written on both devices: nothing she wrote is lost. */
const text = pick<string>((l, r) => (l.includes(r) ? l : r.includes(l) ? r : `${r}\n\n${l}`));

// A new field of the saved state does not compile until it gets its rule here.
const app: Rules<Omit<AppState, 'streak' | 'todayXp'>> = {
  xp: count, lastActive: most, todayDate: most, dailyGoal: mine, cyr: mine, recitationSpeed: mine, focus: mine, newDay: most,
  mastered: list, tajweed: list, bookmarks: list, read: list,
  srs: each(card), hifz: each(card), miss: (b, l, r) => Object.fromEntries(Object.entries(each(count)(b, l, r)).filter(([, n]) => n > 0)),
  level: (b, l, r) => each<string | undefined>(mine)(b as Dict<string>, l as Dict<string>, r as Dict<string>),
  exams: (b, l, r) => list(b, l, r).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 30),
  speed: (b, l, r) => list(b, l, r).sort((x, y) => x.d.localeCompare(y.d)).slice(-500),
  own: (b, l, r) => [...new Map(list(b, l, r).map((w) => [w.id, w])).values()],
  done: byDay((b, l, r) => ({ d: l.d, ids: list(b?.ids, l.ids, r.ids), n: count(b?.n, l.n ?? 0, r.n ?? 0) })),
  step: each(most), notes: each(text), mins: each(count),
  rl: pick((l, r) => ((r.n ?? 1) > (l.n ?? 1) ? r : l)),
};
const kid: Rules<KidState> = {
  stars: count, seen: each(count), letters: list, limit: mine, goal: mine, pet: mine, family: list, mathsAt: count, maths: each(most),
  days: each((b, l, r) => ({ sec: count(b?.sec, l.sec, r.sec), stars: count(b?.stars, l.stars, r.stars) })),
  due: each(pick((l, r, b) => ((b ? l.d <= r.d : l.b >= r.b) ? l : r))),
  trip: byDay((b, l, r) => ({ d: l.d, i: most(b?.i, l.i, r.i) })),
  word: byDay(pick((_, r) => r)), // both chose today's word before they met: the shared one stays
};
/** Fields this version does not know stay as they are: another device may already have a newer app. */
const join = <T extends object>(rules: Partial<Rules<T>>, b: T, l: T, r: T): T => {
  const out = { ...r };
  for (const k of Object.keys(rules) as (keyof T)[]) out[k] = rules[k]!(b[k], l[k], r[k]);
  return out;
};
export const joinKid = (b: KidState, l: KidState, r: KidState) => join<KidState>(kid, b, l, r);
export function joinApp(b: AppState, l: AppState, r: AppState): AppState {
  const days = (s: AppState) => ({ streak: s.streak, at: s.lastActive }), last = l.lastActive > r.lastActive ? l : r;
  const near = Math.abs(Date.parse(l.lastActive) - Date.parse(r.lastActive)) <= 3 * 864e5; // the same rule as rollDay
  return {
    ...join<AppState>(app, b, l, r),
    streak: pick(() => ({ streak: near ? Math.max(l.streak, r.streak) : last.streak, at: '' }))(days(b), days(l), days(r)).streak,
    todayXp: l.todayDate !== r.todayDate ? (l.todayDate > r.todayDate ? l : r).todayXp : count(b.todayDate === l.todayDate ? b.todayXp : 0, l.todayXp, r.todayXp),
  };
}
