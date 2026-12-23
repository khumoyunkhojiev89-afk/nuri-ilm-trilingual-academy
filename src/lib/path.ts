import en from '../data/path/en';
import ru from '../data/path/ru';
import enP from '../data/path/enPhrases';
import ruP from '../data/path/ruPhrases';
import { parsePath, parsePhrases, type PathLang, type Unit } from '../data/path/parse';
import { getState } from './store';

export type { PathLang, Unit } from '../data/path/parse';
export const units: Record<PathLang, Unit[]> = { en: parsePath('en', en), ru: parsePath('ru', ru) };
export const packs = { en: parsePhrases('en', enP), ru: parsePhrases('ru', ruP) };
export const courseName: Record<PathLang, string> = { en: 'Moviy daftar', ru: 'Chinor ostida' };
export const STEPS = ['Tinglang', "So'zlar", "O'qing", 'Tushundingizmi?', 'Grammatika', 'Gap tuzing', 'Ovoz chiqaring', 'Hayotda'];
export const HALF = 4; // an episode is two sittings: listen, words, read, questions / grammar, build, speak, use

const LV = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
/** The next episode: from her tested level up. */
export const nextUnit = (l: PathLang, read = getState().read, level = getState().level[l] ?? 'A0'): Unit | undefined => units[l].find((u) => !read.includes(u.id) && LV.indexOf(u.level) >= LV.indexOf(level));

const WORD = /[a-z]+(?:'[a-z]+)*/g;
/** English words of a unit that stay in Latin letters when Uzbek is shown in Cyrillic. The last ones are Uzbek words too. */
export const keepOf = (u: Unit): Set<string> | undefined => u.lang === 'ru' ? undefined : new Set(
  [...u.lines.map((x) => x.text), ...u.words.map((w) => w.term), ...u.grammar.tasks.flatMap((x) => [x.q, ...x.o]), u.write.model, ...u.grammar.body.flatMap((b) => b.match(/[:«(][^.»)]*/g) ?? [])]
    .join(' ').toLowerCase().match(WORD)!.filter((w) => !UZ.has(w)));
const UZ = new Set([...units.en, ...units.ru].flatMap((u) => [...u.lines.map((x) => x.uz), ...u.words.map((w) => w.uz)]).join(' ').toLowerCase().match(WORD)!);

export const hours = (l: string, s = getState()) => ((s.mins[l] ?? 0) + (l === 'ar' ? 0 : 40 * s.read.filter((x) => x.startsWith(l + '-u')).length)) / 60;
/** What to paste into any AI chat, so that she can talk about the episode she knows. */
export const aiPrompt = (u: Unit, text = '') => {
  const L = u.lang === 'en' ? 'English' : 'Russian';
  return `You are my warm, patient ${L} teacher. My native language is Uzbek and my ${L} level is ${u.level}. ${text
    ? `Correct my text. First show the corrected version, then explain each mistake in one short Uzbek sentence, then ask me one question about it in ${L}.\n\nTask: ${u.write.task}\nMy text: ${text}`
    : `Talk with me in ${L} at ${u.level} level about this story. Ask one short question at a time and wait for my answer. After each answer, give the corrected sentence and, if needed, explain in one short Uzbek sentence. Make me use these words: ${u.words.slice(0, 10).map((w) => w.term.replace(/\u0301/g, '')).join(', ')}. After ten questions, tell me in Uzbek what I did well and what to repeat.\n\nStory:\n${u.lines.map((x) => x.text.replace(/\u0301/g, '')).join('\n')}`}`;
};
