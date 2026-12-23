import { enDecks, enWords } from '../data/englishVocab';
import { ruDecks, ruWords } from '../data/russianVocab';
import { quranWords } from '../data/quranVocab';
import { play, playAyah } from './audio';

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
}

const from = (track: Track, words: WordCard[], decks: Deck[]): Card[] => {
  const at = new Map(decks.map((d, i) => [d.id, i]));
  return [...words].sort((a, b) => at.get(a.deck)! - at.get(b.deck)!).map((w) => ({ id: w.id, track, front: w.term, back: w.uz, phon: w.phon, example: w.example, exampleUz: w.exampleUz, key: w.id, level: decks[at.get(w.deck)!].level, exKey: w.example ? `${w.id}:ex` : undefined }));
};
const en = from('en', enWords, enDecks);
const ru = from('ru', ruWords, ruDecks);
const ar: Card[] = quranWords.map((w) => ({ id: w.id, track: 'ar', front: w.ar, back: w.uz, phon: w.translit, example: w.verse.ar, exampleUz: w.verse.uz, key: '', ayah: [w.verse.surah, w.verse.ayah] }));

/** New words for `track`: from her level up in teaching order, then the easier ones she skipped. */
export function nextNew(track: Track, have: Record<string, unknown>, n: number, level = 'A0'): Card[] {
  const left = cards[track].filter((c) => !have[c.id]), up = (c: Card) => LEVELS.indexOf(c.level ?? 'A0') >= LEVELS.indexOf(level);
  return [...left.filter(up), ...left.filter((c) => !up(c))].slice(0, n);
}
export const cards: Record<Track, Card[]> = { en, ru, ar };
export const allCards: Card[] = [...en, ...ru, ...ar];
export const cardById = new Map(allCards.map((c) => [c.id, c]));
export const playCard = (c: Card, slow = false) => (c.ayah ? playAyah(...c.ayah, slow ? 0.75 : 1) : play(c.key, slow ? 0.75 : 1));
export const stripStress = (s: string) => s.replace(/́/g, '');
export const trackName: Record<Track, string> = { en: 'Ingliz tili', ru: 'Rus tili', ar: "Qur'on arab tili" };
