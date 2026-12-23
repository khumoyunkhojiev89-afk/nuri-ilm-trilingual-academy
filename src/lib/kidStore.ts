import { useSyncExternalStore } from 'react';
import { today } from './store';
import { merge } from './merge';
import { kidThemes, kidWords, type KidWord, type Lang } from '../data/kids';
import { mathOrder, skills, type Skill } from '../data/maths';
import { step, type Due } from './kidPlan';

export interface KidState {
  stars: number; seen: Record<string, number>; letters: string[]; limit: number; days: Record<string, { sec: number; stars: number }>; goal: number;
  due: Record<string, Due>;      // "en:cat" -> memory box and the day it comes back
  maths: Record<string, number>; // skill -> level
  mathsAt: number;               // place in mathOrder
  trip: { d: string; i: number }; // today's journey: steps finished
  word: { d: string; id: string; lang: string }; // word of the day
  family: string[];              // weeks whose family task is done
  pet: string;
}
const KEY = 'nuri-ilm-kid-v1';
export { KEY as KID_KEY };
export const fresh = (): KidState => ({ stars: 0, seen: {}, letters: [], limit: 20, days: {}, goal: 60, due: {}, maths: {}, mathsAt: 0, trip: { d: '', i: 0 }, word: { d: '', id: '', lang: '' }, family: [], pet: '' });
const isKid = (d: unknown): d is KidState => typeof d === 'object' && d !== null && typeof (d as KidState).stars === 'number' && typeof (d as KidState).days === 'object' && typeof (d as KidState).seen === 'object' && Array.isArray((d as KidState).letters);
const load = (): KidState => { try { const d = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return isKid(d) ? merge(fresh(), d) : fresh(); } catch { return fresh(); } };
let state = load();
const subs = new Set<() => void>();
export function setKid(p: Partial<KidState>) {
  state = { ...state, ...p };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota: keep in memory */ }
  subs.forEach((f) => f());
}
export function reloadKid() { state = load(); subs.forEach((f) => f()); }
window.addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) reloadKid(); }); // see store.ts
export const kidChanged = (f: () => void) => { subs.add(f); };
export const kid = () => state;
export const useKid = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => state);
const day = () => state.days[today()] ?? { sec: 0, stars: 0 };
export const addStars = (n: number) => setKid({ stars: state.stars + n, days: { ...state.days, [today()]: { ...day(), stars: day().stars + n } } });
export const addSeconds = (n: number) => setKid({ days: { ...state.days, [today()]: { ...day(), sec: day().sec + n } } });
export const saw = (id: string) => setKid({ seen: { ...state.seen, [id]: (state.seen[id] ?? 0) + 1 } });
export const timeUp = () => day().sec >= state.limit * 60;
export const importKid = (d: unknown) => { if (isKid(d)) setKid(merge(fresh(), d)); };
/** Last seven days, oldest first. */
export const week = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5).toLocaleDateString('sv-SE'); return { d, ...(state.days[d] ?? { sec: 0, stars: 0 }) }; });

// ---- Words come back on the right day ----
/** `ok` = found at the first try. */
export function gradeWord(l: Lang, id: string, ok: boolean) {
  const k = `${l}:${id}`;
  setKid({ seen: { ...state.seen, [k]: (state.seen[k] ?? 0) + 1 }, due: { ...state.due, [k]: step(state.due[k], ok, today()) } });
}
const known = (l: Lang, w: KidWord) => !!state.seen[`${l}:${w.id}`];
/** Known words whose day has come, the longest waiting first. */
export const dueWords = (l: Lang) => kidWords.filter((w) => known(l, w) && (state.due[`${l}:${w.id}`]?.d ?? '') <= today()).sort((a, b) => (state.due[`${l}:${a.id}`]?.d ?? '').localeCompare(state.due[`${l}:${b.id}`]?.d ?? ''));
/** Next words never met, theme by theme. */
export const newWords = (l: Lang) => kidThemes.flatMap((t) => kidWords.filter((w) => w.theme === t.id && !known(l, w)));
/** New words a day: one when many are waiting, five when he remembers almost everything, otherwise three. */
export function newPace(l: Lang): number {
  const mine = Object.entries(state.due).filter(([k]) => k.startsWith(l + ':')).map(([, x]) => x), missed = mine.filter((x) => x.b === 0).length;
  return dueWords(l).length > 16 ? 1 : mine.length >= 6 && missed <= mine.length * 0.15 ? 5 : 3;
}
/** Words for any game: due first, then other known ones, then new ones. */
export function gameWords(l: Lang, n: number): KidWord[] {
  const due = dueWords(l), rest = kidWords.filter((w) => known(l, w) && !due.includes(w)).sort(() => Math.random() - 0.5);
  return [...new Set([...due, ...rest, ...newWords(l)])].slice(0, n);
}
export const strongWords = () => Object.values(state.due).filter((x) => x.b >= 3).length;

/** Language of the day: Lily and Misha take turns. */
export const langOfDay = (): Lang => (new Date().getDay() % 2 ? 'ru' : 'en');
/** The same word for mother and child: she says it in the day, he meets it in today's journey. */
export function wordOfDay(): { w: KidWord; lang: Lang } {
  const x = state.word, old = x.d === today() && kidWords.find((w) => w.id === x.id);
  if (old) return { w: old, lang: x.lang as Lang };
  const lang = langOfDay(), w = newWords(lang)[0] ?? dueWords(lang)[0] ?? kidWords[Math.floor(Math.random() * kidWords.length)];
  state = { ...state, word: { d: today(), id: w.id, lang } }; // no notice: this runs while a screen is being drawn; saved with the next change
  return { w, lang };
}

// ---- Maths ----
export const nextSkill = (): Skill => mathOrder[state.mathsAt % mathOrder.length];
/** Five of five at the first try goes one level up (two the very first time), one or none goes one down. */
export function gradeMaths(id: Skill, good: number) {
  const first = !(id in state.maths), old = state.maths[id] ?? 0, top = skills.find((s) => s.id === id)!.top;
  const to = good >= 5 ? old + (first ? 2 : 1) : good <= 1 ? old - 1 : old;
  setKid({ maths: { ...state.maths, [id]: Math.max(0, Math.min(top, to)) } });
}
export const tripDone = () => state.trip.d === today() ? state.trip.i : 0;
