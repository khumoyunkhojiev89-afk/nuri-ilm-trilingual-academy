import type { ReactNode } from 'react';
import type { PathStep, GrammarLesson, Dialogue, Deck, WordCard } from '../types';
import { enPath, enGrammar, enDialogues } from '../data/englishData';
import { enDecks, enWords } from '../data/englishVocab';
import { ruPath, ruGrammar, ruDialogues } from '../data/russianData';
import { ruDecks, ruWords } from '../data/russianVocab';
import RussianAlphabet from './RussianAlphabet';

export interface LangConfig {
  track: 'en' | 'ru';
  title: string;
  sub: string;
  lang: 'en-US' | 'ru-RU';
  path: PathStep[];
  grammar: GrammarLesson[];
  dialogues: Dialogue[];
  decks: Deck[];
  words: WordCard[];
  extra?: { label: string; node: ReactNode };
}

export const enConfig: LangConfig = {
  track: 'en', title: 'Ingliz tili', sub: "A0 dan B1 gacha — o'zbek tilida tushuntirish bilan.", lang: 'en-US',
  path: enPath, grammar: enGrammar, dialogues: enDialogues, decks: enDecks, words: enWords,
};
export const ruConfig: LangConfig = {
  track: 'ru', title: 'Rus tili', sub: "A0 dan B1 gacha — o'zbek tilida tushuntirish bilan.", lang: 'ru-RU',
  path: ruPath, grammar: ruGrammar, dialogues: ruDialogues, decks: ruDecks, words: ruWords,
  extra: { label: 'Kirill va talaffuz', node: <RussianAlphabet /> },
};
