import { useSyncExternalStore } from 'react';
import type { AppState, SrsCard } from '../types';
import { review } from './sm2';

const KEY = 'nuri-ilm-state-v1';
export const today = () => new Date().toLocaleDateString('sv-SE');

const fresh = (): AppState => ({
  xp: 0, streak: 0, lastActive: '', todayXp: 0, todayDate: today(), dailyGoal: 50,
  mastered: [], srs: {}, tajweed: [], bookmarks: [], cyr: false, recitationSpeed: 1,
});

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return rollDay({ ...fresh(), ...JSON.parse(raw) });
  } catch { /* corrupted storage: start fresh */ }
  return fresh();
}

/** Reset today's XP on a new day and break the streak if a day was missed. */
function rollDay(s: AppState): AppState {
  const t = today();
  if (s.todayDate !== t) {
    const y = new Date(Date.now() - 864e5).toLocaleDateString('sv-SE');
    return { ...s, todayDate: t, todayXp: 0, streak: s.lastActive === y ? s.streak : 0 };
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

export const useApp = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => state);
export const getState = () => state;

export function addXp(n: number) {
  const s = rollDay(state);
  const t = today();
  const streak = s.lastActive === t ? s.streak : s.streak + 1;
  set({ ...s, xp: s.xp + n, todayXp: s.todayXp + n, lastActive: t, streak });
}

export function patch(p: Partial<AppState>) { set({ ...state, ...p }); }

export function toggleIn(key: 'bookmarks' | 'mastered' | 'tajweed', id: string) {
  const arr = state[key];
  set({ ...state, [key]: arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id] });
}

export function addCard(card: Pick<SrsCard, 'id' | 'track'>) {
  if (state.srs[card.id]) return;
  set({ ...state, srs: { ...state.srs, [card.id]: { ...card, ease: 2.5, interval: 0, reps: 0, due: 0 } } });
}

export function gradeCard(id: string, q: 0 | 1 | 2) {
  const c = state.srs[id];
  if (!c) return;
  const next = review(c, q);
  const mastered = next.interval >= 21 ? Array.from(new Set([...state.mastered, id])) : state.mastered.filter((x) => x !== id);
  set({ ...state, srs: { ...state.srs, [id]: next }, mastered });
  addXp(q === 0 ? 2 : q === 1 ? 4 : 6);
}

export function exportJson(): string { return JSON.stringify(state, null, 2); }

/** Returns an error message (Uzbek) or null on success. */
export function importJson(text: string): string | null {
  try {
    const d = JSON.parse(text);
    if (typeof d !== 'object' || d === null || typeof d.xp !== 'number' || typeof d.srs !== 'object') return "Fayl formati noto'g'ri.";
    set(rollDay({ ...fresh(), ...d }));
    return null;
  } catch { return "Faylni o'qib bo'lmadi."; }
}
