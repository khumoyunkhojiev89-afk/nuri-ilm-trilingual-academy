import { letters } from '../data/arabicData';
import { surahs } from '../data/quranSurahs';
const base = (s: string) => s.normalize('NFD').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[ٱ]/g, 'ا').replace(/ى/g, 'ي');
/** For each letter: a word from the short surahs that contains it (at the start when possible), so its sound comes from a real reciter. */
// Zay is not in the short surahs taught here, and Alif is clearest in "ahad".
const FIXED: Record<string, { s: number; a: number; w: number; ar: string; uz: string }> = {
  'ا': { s: 112, a: 1, w: 4, ar: 'أَحَدٌ', uz: 'bir, yagona' }, 'ز': { s: 99, a: 1, w: 2, ar: 'زُلْزِلَتِ', uz: 'zilzilaga keltirildi' },
};
export const letterWords = letters.map((l) => {
  if (FIXED[l.char]) return FIXED[l.char];
  const all = surahs.flatMap((s) => s.ayahs.flatMap((a) => a.words.map((w, i) => ({ s: s.id, a: a.n, w: i + 1, ar: w.ar, uz: w.uz }))));
  const plain = (w: string) => base(w).replace(/^ا?ل(?=..)/, '');
  return all.find((x) => plain(x.ar).startsWith(l.char)) ?? all.find((x) => base(x.ar).includes(l.char))!;
});
/** The consonant alone, e.g. "s" from "s (qalin, og'ir)". Alif carries only the vowel. */
export const consonant = (l: { char: string; sound: string }) => (l.char === 'ا' ? '' : l.sound.split(' ')[0]);
/** One word of a letter lesson, given as [surah, ayah, word]. */
export const stepWord = ([s, a, w]: [number, number, number]) => ({ s, a, w, ...surahs.find((x) => x.id === s)!.ayahs.find((x) => x.n === a)!.words[w - 1] });
export const VOWEL: Record<string, string> = { fatha: 'a', kasra: 'i', damma: 'u' };
