import type { PathStep, GrammarLesson, Dialogue, Deck, WordCard } from '../types';
import { enPath, enGrammar, enDialogues } from '../data/englishData';
import { enDecks, enWords } from '../data/englishVocab';
import { ruPath, ruGrammar, ruDialogues } from '../data/russianData';
import { ruDecks, ruWords } from '../data/russianVocab';

export interface LangConfig {
  track: 'en' | 'ru';
  title: string;
  sub: string;
  path: PathStep[];
  grammar: GrammarLesson[];
  dialogues: Dialogue[];
  decks: Deck[];
  words: WordCard[];
  keep?: Set<string>; // English words that stay in Latin letters when Uzbek is shown in Cyrillic
}
/** Every English word of the lessons, plus those that occur only in the explanations. "son" is left out: there it is the Uzbek word for "number". */
const enKeep = new Set([
  ...[...enGrammar.flatMap((g) => [...g.examples.map((x) => x.src), ...g.builders.flatMap((b) => [...b.answer, ...(b.extra ?? [])])]), ...enWords.flatMap((w) => [w.term, w.example])].join(' ').toLowerCase().match(/[a-z']+/g)!,
  ..."he's we're sov svo books woman women present simple usually watches continuous making run moment knowing cans swims cannot wait mustn't past worked ate had gave days ago she'll we'll next hotter worse worst tall biggest o'clock -s -x -ch -sh -es -ies -o -y -e -ing -ed -er -est".split(' '),
].filter((w) => w !== 'son'));

export const enConfig: LangConfig = {
  track: 'en', title: 'Ingliz tili', sub: "A0 dan B1 gacha — o'zbek tilida tushuntirish bilan.",
  path: enPath, grammar: enGrammar, dialogues: enDialogues, decks: enDecks, words: enWords, keep: enKeep,
};
export const ruConfig: LangConfig = {
  track: 'ru', title: 'Rus tili', sub: "A0 dan B1 gacha — o'zbek tilida tushuntirish bilan.",
  path: ruPath, grammar: ruGrammar, dialogues: ruDialogues, decks: ruDecks, words: ruWords,
};
