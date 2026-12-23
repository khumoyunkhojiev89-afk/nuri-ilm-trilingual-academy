import { enDecks, enWords } from '../data/englishVocab';
import { ruDecks, ruWords } from '../data/russianVocab';
import { quranWords } from '../data/quranVocab';
import { play, playAyah, playWord, vk } from './audio';
import { MAIN, type PathWord } from '../data/path/parse';
import { packs, units } from './path';
import { ayah, lemmaId, lemmas } from './quran';
import { same, total } from '../data/quran/words';
import { getState } from './store';

import type { Deck, WordCard } from '../types';

export type Track = 'en' | 'ru' | 'ar';
export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

export interface Card {
  id: string;
  track: Track;
  front: string;
  back: string;   // Uzbek meaning
  phon: string;
  example: string;
  exampleUz: string;
  key: string;     // audio key of the word (empty for Qur'an words: they play their ayah)
  ayah?: [number, number];
  level?: string;
  exKey?: string;  // audio key of the example sentence
  word?: [number, number, number]; // a Qur'an word that is recited alone
  note?: string;   // root and form of a Qur'an word
  unit?: string;   // comes with this episode of the story, not from the daily list
}

const from = (track: Track, words: WordCard[], decks: Deck[]): Card[] => {
  const at = new Map(decks.map((d, i) => [d.id, i]));
  return [...words].sort((a, b) => at.get(a.deck)! - at.get(b.deck)!).map((w) => ({ id: w.id, track, front: w.term, back: w.uz, phon: w.phon, example: w.example, exampleUz: w.exampleUz, key: w.id, level: decks[at.get(w.deck)!].level, exKey: w.example ? `${w.id}:ex` : undefined }));
};
const en = from('en', enWords, enDecks);
const ru = from('ru', ruWords, ruDecks);
// Words of the stories. One that the older lists already teach stays the older card, unless it means something else there.
const plain = (s: string) => s.replace(/\u0301/g, '').toLowerCase().replace(/^(a|an|to) /, '');
const OTHER = ['order', 'ring', 'leave', 'лист', 'решение'];
/** The cards an episode brings. */
export const unitCards: Record<string, Card[]> = {};
for (const track of ['en', 'ru'] as const) {
  const list = track === 'en' ? en : ru, old = new Map(list.map((c) => [plain(c.front), c]));
  const make = (w: PathWord, level: string, unit?: string): Card => ({ id: w.id, track, front: w.term, back: w.uz, phon: '', example: w.example, exampleUz: w.exampleUz, key: vk(MAIN[track], w.term), exKey: w.example ? vk(w.exVoice, w.example) : undefined, level, unit });
  for (const u of units[track]) unitCards[u.id] = u.words.map((w) => { const o = OTHER.includes(plain(w.term)) ? undefined : old.get(plain(w.term)); if (o) return o; const c = make(w, u.level, u.id); list.push(c); return c; });
  for (const p of packs[track]) list.push(...p.words.map((w) => make(w, p.level)));
}
const ar: Card[] = quranWords.map((w) => ({ id: w.id, track: 'ar', front: w.ar, back: w.uz, phon: w.translit, example: w.verse.ar, exampleUz: w.verse.uz, key: '', ayah: [w.verse.surah, w.verse.ayah] }));
{ // Then the most frequent words of the whole Qur'an; levels by how much of the text they open.
  const had = new Set(Object.values(same)); let sum = 0;
  lemmas.forEach(([front, back, root, n, s, a, w, form], i) => {
    sum += n; const share = sum / total, y = ayah(s, a); // the rarest words have no example here, only their sound
    if (front && !had.has(i)) ar.push({ id: lemmaId(i), track: 'ar', front, back, phon: '', note: [root, form.replace("fe'l: ", '')].filter(Boolean).join(' · '), example: y?.ar ?? '', exampleUz: y?.uz ?? '', key: '', ayah: [s, a], word: [s, a, w], level: share < .55 ? 'A1' : share < .7 ? 'A2' : share < .8 ? 'B1' : share < .88 ? 'B2' : 'C1' });
  });
}

/** New words for `track`: from her level up in teaching order, then the easier ones she skipped. */
export function nextNew(track: Track, have: Record<string, unknown>, n: number, level = 'A0'): Card[] {
  const left = cards[track].filter((c) => !have[c.id] && !c.unit), up = (c: Card) => LEVELS.indexOf(c.level ?? 'A0') >= LEVELS.indexOf(level);
  return [...left.filter(up), ...left.filter((c) => !up(c))].slice(0, n);
}
export const cards: Record<Track, Card[]> = { en, ru, ar };
export const allCards: Card[] = [...en, ...ru, ...ar];
const cardById = new Map(allCards.map((c) => [c.id, c]));
/** Any card she may have, her own words included. */
export const cardOf = (id: string): Card | undefined => {
  const o = id.startsWith('my:') ? getState().own.find((w) => w.id === id) : undefined;
  return o ? { id, track: o.track, front: o.term, back: o.uz, phon: '', example: '', exampleUz: '', key: '' } : cardById.get(id);
};
export const hasSound = (c: Card) => !!(c.key || c.ayah);
export const playCard = (c: Card, slow = false) => (c.word ? playWord(...c.word, slow ? 0.75 : 1) : c.ayah ? playAyah(...c.ayah, slow ? 0.75 : 1) : play(c.key, slow ? 0.75 : 1));
export const stripStress = (s: string) => s.replace(/́/g, '');
export const trackName: Record<Track, string> = { en: 'Ingliz tili', ru: 'Rus tili', ar: "Qur'on arab tili" };
