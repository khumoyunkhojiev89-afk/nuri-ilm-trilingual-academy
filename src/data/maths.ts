import type { Lang } from './kids';
/** 0-20, spoken by Lily and Misha. */
export const numbers: Record<Lang, string[]> = {
  en: 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '),
  ru: 'ноль оди́н два три четы́ре пять шесть семь во́семь де́вять де́сять оди́ннадцать двена́дцать трина́дцать четы́рнадцать пятна́дцать шестна́дцать семна́дцать восемна́дцать девятна́дцать два́дцать'.split(' '),
};
export const mathSay = {
  en: { how: 'How many?', look: 'Look carefully!', more: 'Where are there more?', fewer: 'Where are there fewer?', bigger: 'Which number is bigger?', smaller: 'Which number is smaller?', yours: 'Your turn!', mine: 'My turn!', five: 'How many more to make five?', ten: 'How many more to make ten?', now: 'How many now?', left: 'How many are left?', next: 'What comes next?', missing: 'Which number is missing?', find: 'Find this number!', end: 'We are at the end! Hooray!', count: "Let's count together!" },
  ru: { how: 'Ско́лько?', look: 'Смотри́ внима́тельно!', more: 'Где бо́льше?', fewer: 'Где ме́ньше?', bigger: 'Како́е число́ бо́льше?', smaller: 'Како́е число́ ме́ньше?', yours: 'Твоя́ о́чередь!', mine: 'Моя́ о́чередь!', five: 'Ско́лько ещё ну́жно до пяти́?', ten: 'Ско́лько ещё ну́жно до десяти́?', now: 'Ско́лько тепе́рь?', left: 'Ско́лько оста́лось?', next: 'Что да́льше?', missing: 'Како́го числа́ нет?', find: 'Найди́ э́то число́!', end: 'Мы дошли́ до конца́! Ура́!', count: 'Дава́й посчита́ем вме́сте!' },
} satisfies Record<Lang, Record<string, string>>;
export type MathPhrase = keyof typeof mathSay.en;
/** "Give me three apples!" for 1-10. */
export const giveMe = (l: Lang, n: number) => (l === 'en' ? `Give me ${numbers.en[n]} ${n === 1 ? 'apple' : 'apples'}!` : `Дай мне ${numbers.ru[n]} ${n === 1 ? 'я́блоко' : n < 5 ? 'я́блока' : 'я́блок'}!`);

export type Skill = 'count' | 'give' | 'dots' | 'board' | 'more' | 'line' | 'make' | 'add' | 'pattern' | 'shapes';
/** `top` = the hardest level. The order is the order of the first lessons; the number road comes back most often. */
export const skills: { id: Skill; title: string; pic: string; top: number }[] = [
  { id: 'board', title: "Raqamlar yo'li", pic: '🎲', top: 2 }, { id: 'count', title: 'Nechta?', pic: '🍎', top: 3 }, { id: 'give', title: 'Menga ber', pic: '🧺', top: 2 },
  { id: 'dots', title: 'Tez qara', pic: '⚡', top: 3 }, { id: 'more', title: "Qayerda ko'p?", pic: '⚖️', top: 3 }, { id: 'line', title: "Yo'qolgan raqam", pic: '🔢', top: 2 },
  { id: 'make', title: "10 ni to'ldir", pic: '🥚', top: 2 }, { id: 'add', title: "Qo'shamiz", pic: '➕', top: 3 }, { id: 'pattern', title: 'Keyin nima?', pic: '🧵', top: 2 }, { id: 'shapes', title: 'Shakllar', pic: '🔺', top: 1 },
];
export const mathOrder: Skill[] = ['count', 'board', 'give', 'dots', 'more', 'board', 'line', 'shapes', 'pattern', 'board', 'make', 'add'];
