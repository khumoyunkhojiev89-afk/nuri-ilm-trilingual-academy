import { enWords } from '../data/englishVocab';
import { ruWords } from '../data/russianVocab';
import { quranWords } from '../data/quranVocab';
import { ayahKey, play } from './audio';

export type Track = 'en' | 'ru' | 'ar';

export interface Card {
  id: string;
  track: Track;
  front: string;
  back: string;   // Uzbek meaning
  phon: string;
  example: string;
  exampleUz: string;
  key: string;     // audio key of the word (Quran words: of the ayah that contains them)
  exKey?: string;  // audio key of the example sentence
}

const en: Card[] = enWords.map((w) => ({ id: w.id, track: 'en', front: w.term, back: w.uz, phon: w.phon, example: w.example, exampleUz: w.exampleUz, key: w.id, exKey: `${w.id}:ex` }));
const ru: Card[] = ruWords.map((w) => ({ id: w.id, track: 'ru', front: w.term, back: w.uz, phon: w.phon, example: w.example, exampleUz: w.exampleUz, key: w.id, exKey: `${w.id}:ex` }));
const ar: Card[] = quranWords.map((w) => ({ id: w.id, track: 'ar', front: w.ar, back: w.uz, phon: w.translit, example: w.verse.ar, exampleUz: w.verse.uz, key: ayahKey(w.verse.surah, w.verse.ayah) }));

export const cards: Record<Track, Card[]> = { en, ru, ar };
export const allCards: Card[] = [...en, ...ru, ...ar];
export const cardById = new Map(allCards.map((c) => [c.id, c]));
export const playCard = (c: Card, slow = false) => play(c.key, slow ? 0.75 : 1);
export const stripStress = (s: string) => s.replace(/́/g, '');
export const trackName: Record<Track, string> = { en: 'Ingliz tili', ru: 'Rus tili', ar: "Qur'on arab tili" };
