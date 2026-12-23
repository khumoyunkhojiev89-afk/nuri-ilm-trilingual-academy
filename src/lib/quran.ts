import { surahs } from '../data/quranSurahs';
import { ayahs, lemmas, same, total } from '../data/quran/words';
import { notes, read } from '../data/quran/read';
import type { Nahv } from '../data/nahv';
import type { SrsCard } from '../types';

export { lemmas, notes, read };
const book = new Map(read);
export interface QWord { ar: string; uz: string; note: string; root: string; s: number; a: number; w: number; ids: number[] }
/** One word of a surah in the reader, with its meaning, root and grammar. */
export function qword(s: number, a: number, w: number): QWord | undefined {
  const x = book.get(s)?.[a - 1]?.[1][w - 1];
  if (!x) return undefined;
  const [ar, n, ...ids] = x, own = surahs.find((y) => y.id === s)?.ayahs.find((y) => y.n === a)?.words[w - 1];
  return { ar, note: notes[n], root: lemmas[ids[0]]?.[2] ?? '', uz: own?.uz ?? ids.map((i) => lemmas[i][1]).join(' + '), s, a, w, ids };
}
export function ayah(s: number, a: number): { ar: string; uz: string } | undefined {
  const x = book.get(s)?.[a - 1], y = ayahs[`${s}:${a}`], z = surahs.find((q) => q.id === s)?.ayahs.find((q) => q.n === a);
  return x ? { ar: x[1].map((w) => w[0]).join(' '), uz: x[0] } : y ? { ar: y[0], uz: y[1] } : z && { ar: z.words.map((w) => w.ar).join(' '), uz: z.uz };
}

export const lemmaId = (i: number) => `ql-${i}`;
const lemmaOf = (id: string) => (id.startsWith('ql-') ? Number(id.slice(3)) : same[id]);
/** Share of the Qur'an's words (pronouns and prefixes not counted) that she has answered right at least twice. */
export function coverage(srs: Record<string, SrsCard>): number {
  const known = new Set(Object.values(srs).filter((c) => c.track === 'ar' && c.reps >= 2).map((c) => lemmaOf(c.id)).filter((i) => i !== undefined));
  return [...known].reduce((n, i) => n + lemmas[i][3], 0) / total;
}

const all = () => read.flatMap(([s, ay]) => ay.flatMap(([, ws], a) => ws.map((_, w) => [s, a + 1, w + 1] as const)));
const text = (q: QWord) => `${q.note} | ${q.root} | ${q.ids.length ? lemmas[q.ids[0]][1] : ''}`;
const bare = (s: string) => s.replace(/[^\u0621-\u064a]/g, '');
/** Four words of the reader, one of which shows the rule of the lesson. */
export function drill(n: Nahv, rnd = Math.random): { right: QWord; words: QWord[] } {
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)], places = all(), known = places.slice(0, 700); // the short surahs first
  const hit = known.map((p) => qword(...p)!).filter((q) => n.find!.test(text(q)));
  const right = pick(hit.length >= 5 ? hit : places.map((p) => qword(...p)!).filter((q) => n.find!.test(text(q)))), words = [right];
  while (words.length < 4) { const q = qword(...pick(known))!; if (!n.find!.test(text(q)) && !n.skip?.test(text(q)) && !words.some((x) => bare(x.ar) === bare(q.ar))) words.push(q); }
  return { right, words: words.map((w) => [rnd(), w] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]) };
}

export const NAMES: Record<number, [string, string]> = {
  1: ['Fotiha', 'ٱلْفَاتِحَة'], 12: ['Yusuf', 'يُوسُف'], 18: ['Kahf', 'ٱلْكَهْف'], 36: ['Yosin', 'يس'], 55: ['Rohman', 'ٱلرَّحْمَٰن'], 56: ["Voqe'a", 'ٱلْوَاقِعَة'], 67: ['Mulk', 'ٱلْمُلْك'],
  78: ["Naba'", 'ٱلنَّبَأ'], 79: ["Nozi'ot", 'ٱلنَّازِعَات'], 80: ['Abasa', 'عَبَسَ'], 81: ['Takvir', 'ٱلتَّكْوِير'], 82: ['Infitor', 'ٱلِٱنفِطَار'], 83: ['Mutoffifun', 'ٱلْمُطَفِّفِين'], 84: ['Inshiqoq', 'ٱلِٱنشِقَاق'], 85: ['Buruj', 'ٱلْبُرُوج'], 86: ['Toriq', 'ٱلطَّارِق'],
  87: ["A'lo", 'ٱلْأَعْلَىٰ'], 88: ["G'oshiya", 'ٱلْغَاشِيَة'], 89: ['Fajr', 'ٱلْفَجْر'], 90: ['Balad', 'ٱلْبَلَد'], 91: ['Shams', 'ٱلشَّمْس'], 92: ['Layl', 'ٱللَّيْل'], 93: ['Zuho', 'ٱلضُّحَىٰ'], 94: ['Sharh', 'ٱلشَّرْح'], 95: ['Tiyn', 'ٱلتِّين'], 96: ['Alaq', 'ٱلْعَلَق'],
  97: ['Qadr', 'ٱلْقَدْر'], 98: ['Bayyina', 'ٱلْبَيِّنَة'], 99: ['Zalzala', 'ٱلزَّلْزَلَة'], 100: ['Odiyot', 'ٱلْعَادِيَات'], 101: ["Qori'a", 'ٱلْقَارِعَة'], 102: ['Takosur', 'ٱلتَّكَاثُر'], 103: ['Asr', 'ٱلْعَصْر'], 104: ['Humaza', 'ٱلْهُمَزَة'], 105: ['Fil', 'ٱلْفِيل'],
  106: ['Quraysh', 'قُرَيْش'], 107: ["Mo'un", 'ٱلْمَاعُون'], 108: ['Kavsar', 'ٱلْكَوْثَر'], 109: ['Kofirun', 'ٱلْكَافِرُون'], 110: ['Nasr', 'ٱلنَّصْر'], 111: ['Masad', 'ٱلْمَسَد'], 112: ['Ixlos', 'ٱلْإِخْلَاص'], 113: ['Falaq', 'ٱلْفَلَق'], 114: ['Nos', 'ٱلنَّاس'],
};
