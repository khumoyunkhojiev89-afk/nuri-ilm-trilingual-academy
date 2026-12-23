import { useSyncExternalStore } from 'react';
import type { AppState, SrsCard } from '../types';
import { review, type Grade } from './sm2';
import { nextRecital } from './hifz';
import { kid, importKid } from './kidStore';
import { merge } from './merge';

const KEY = 'nuri-ilm-state-v1';
export { KEY as APP_KEY };
export const today = () => new Date().toLocaleDateString('sv-SE');

export const fresh = (): AppState => ({
  xp: 0, streak: 0, lastActive: '', todayXp: 0, todayDate: today(), dailyGoal: 50,
  mastered: [], srs: {}, tajweed: [], bookmarks: [], cyr: false, recitationSpeed: 1,
  level: {}, miss: {}, exams: [], read: [], done: { d: '', ids: [] }, newDay: '', focus: '', step: {}, notes: {}, mins: {}, own: [], speed: [], rl: {}, hifz: {},
});

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return rollDay(merge(fresh(), JSON.parse(raw)));
  } catch { /* corrupted storage: start fresh */ }
  return fresh();
}

/** Reset today's XP on a new day. Up to two missed days in a row do not break the streak. */
function rollDay(s: AppState): AppState {
  const t = today();
  if (s.todayDate !== t) {
    const oldest = new Date(Date.now() - 3 * 864e5).toLocaleDateString('sv-SE');
    return { ...s, todayDate: t, todayXp: 0, streak: s.lastActive >= oldest ? s.streak : 0 };
  }
  return s;
}

let state = load();
const subs = new Set<() => void>();

function set(next: AppState) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota: keep in memory */ }
  subs.forEach((f) => f());
}

// An installed app can stay open for days: start the new day when it is looked at again.
document.addEventListener('visibilitychange', () => { const next = rollDay(state); if (next !== state) set(next); });

// The installed app and a browser tab share one save: take over what the other one wrote.
export function reloadApp() { state = load(); subs.forEach((f) => f()); }
window.addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) reloadApp(); });
export const appChanged = (f: () => void) => { subs.add(f); };

export const useApp = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => state);
export const getState = () => state;

export function addXp(n: number) {
  const s = rollDay(state);
  const t = today();
  const streak = s.lastActive === t ? s.streak : s.streak + 1;
  set({ ...s, xp: s.xp + n, todayXp: s.todayXp + n, lastActive: t, streak });
}

export function patch(p: Partial<AppState>) { set({ ...state, ...p }); }

export function toggleIn(key: 'bookmarks' | 'mastered' | 'tajweed' | 'read', id: string) {
  const arr = state[key];
  set({ ...state, [key]: arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id] });
}

export function addCard(card: Pick<SrsCard, 'id' | 'track'>) {
  if (state.srs[card.id]) return;
  set({ ...state, srs: { ...state.srs, [card.id]: { ...card, ease: 2.5, interval: 0, reps: 0, due: 0, at: today() } } });
}

/** Ticks a part of today's plan. */
export function mark(id: string) {
  const now = doneToday();
  if (!now.ids.includes(id)) set({ ...state, done: { ...now, ids: [...now.ids, id] } });
}
export const doneToday = () => (state.done.d === today() ? state.done : { d: today(), ids: [], n: 0 });
export const isDone = (id: string) => state.done.d === today() && state.done.ids.includes(id);

export function gradeCard(id: string, q: Grade) {
  const c = state.srs[id];
  if (!c) return;
  noteAnswer(id, q > 0);
  const next = review(c, q);
  const mastered = next.interval >= 21 ? Array.from(new Set([...state.mastered, id])) : state.mastered.filter((x) => x !== id);
  const now = doneToday();
  set({ ...state, srs: { ...state.srs, [id]: next }, mastered, done: { ...now, n: (now.n ?? 0) + 1 } });
  addXp([1, 3, 5, 7][q]);
}

/** Notes how an ayah was recited from memory. */
export function gradeAyah(id: string, q: Grade) {
  const old = state.hifz[id], next = nextRecital(id, old, q);
  if (next !== old) set({ ...state, hifz: { ...state.hifz, [id]: next } });
}

/** Wrong answers add to the mistakes notebook; right answers take away. */
export function noteAnswer(id: string, ok: boolean) {
  const n = Math.max(0, (state.miss[id] ?? 0) + (ok ? -1 : 2));
  const { [id]: _, ...rest } = state.miss;
  set({ ...state, miss: n ? { ...rest, [id]: n } : rest });
}

export function exportJson(): string { return JSON.stringify({ ...state, kid: kid() }, null, 2); }

/** Returns an error message (Uzbek) or null on success. */
export function importJson(text: string): string | null {
  try {
    const d = JSON.parse(text);
    if (typeof d !== 'object' || d === null || typeof d.xp !== 'number' || typeof d.srs !== 'object' || d.srs === null) return "Fayl formati noto'g'ri.";
    const { kid: k, ...mine } = d;
    set(rollDay(merge(fresh(), mine)));
    importKid(k);
    return null;
  } catch { return "Faylni o'qib bo'lmadi."; }
}
