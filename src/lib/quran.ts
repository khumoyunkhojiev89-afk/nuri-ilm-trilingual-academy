import { surahs } from '../data/quranSurahs';
import { ayahs, lemmas, same, total } from '../data/quran/words';
import { notes, read } from '../data/quran/read';
import { wordsByUnit } from '../data/quran/units';
import type { Nahv } from '../data/nahv';
import type { SrsCard } from '../types';

export { lemmas, notes, read };
const book = new Map(read);
type Far = { ayahs: (typeof read)[number][1]; notes: string[] };
declare global { interface Window { NURI_QURAN?: Record<number, Far> } } // set only in the single-file build
/** The ayahs of a surah, if it is here already. */
export const surahOf = (s: number) => book.get(s);
/** Brings a surah that is not part of the app itself. False: no internet and not saved yet. */
export async function loadSurah(s: number): Promise<boolean> {
  if (book.has(s)) return true;
  try {
    const x: Far = window.NURI_QURAN?.[s] ?? await fetch(`./quran/${s}.json`).then((r) => { if (!r.ok) throw r; return r.json(); });
    if (!book.has(s)) { const at = notes.length; notes.push(...x.notes); book.set(s, x.ayahs.map(([uz, ws]) => [uz, ws.map(([w, n, ...ids]) => [w, n + at, ...ids])])); }
    return true;
  } catch { return false; }
}
export interface QWord { ar: string; uz: string; note: string; root: string; s: number; a: number; w: number; ids: number[] }
/** One word of a surah in the reader, with its meaning, root and grammar. */
export function qword(s: number, a: number, w: number): QWord | undefined {
  const x = book.get(s)?.[a - 1]?.[1][w - 1], own = surahs.find((y) => y.id === s)?.ayahs.find((y) => y.n === a)?.words[w - 1];
  if (!x) return own && { ar: own.ar, note: '', root: '', uz: own.uz, s, a, w, ids: [] }; // Oyatul Kursiy, before Baqara is loaded
  const [ar, n, ...ids] = x;
  return { ar, note: notes[n], root: lemmas[ids[0]]?.[2] ?? '', uz: own?.uz ?? ids.map((i) => lemmas[i][1]).join(' + '), s, a, w, ids };
}
export function ayah(s: number, a: number): { ar: string; uz: string } | undefined {
  const x = book.get(s)?.[a - 1], y = ayahs[`${s}:${a}`], z = surahs.find((q) => q.id === s)?.ayahs.find((q) => q.n === a);
  return x ? { ar: x[1].map((w) => w[0]).join(' '), uz: x[0] } : y ? { ar: y[0], uz: y[1] } : z && { ar: z.words.map((w) => w.ar).join(' '), uz: z.uz };
}

export const lemmaId = (i: number) => `ql-${i}`;
const older = new Map(Object.entries(same).map(([id, i]) => [i, id]));
/** The card of a lemma: the older one where the first 150 words already teach it. */
export const cardFor = (i: number) => older.get(i) ?? lemmaId(i);
/** The lemmas each lesson of the Qur'an path teaches. */
export const lessonWords = wordsByUnit(book);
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
  2: ["Baqara", 'ٱلْبَقَرَة'], 3: ["Oli Imron", 'آلِ عِمْرَان'], 4: ["Niso", 'ٱلنِّسَاء'], 5: ["Moida", 'ٱلْمَائِدَة'], 6: ["An'om", 'ٱلْأَنْعَام'], 7: ["A'rof", 'ٱلْأَعْرَاف'], 8: ["Anfol", 'ٱلْأَنفَال'], 9: ["Tavba", 'ٱلتَّوْبَة'], 10: ["Yunus", 'يُونُس'], 11: ["Hud", 'هُود'],
  13: ["Ra'd", 'ٱلرَّعْد'], 14: ["Ibrohim", 'إِبْرَاهِيم'], 15: ["Hijr", 'ٱلْحِجْر'], 16: ["Nahl", 'ٱلنَّحْل'], 17: ["Isro", 'ٱلْإِسْرَاء'], 19: ["Maryam", 'مَرْيَم'], 20: ["Toha", 'طه'], 21: ["Anbiyo", 'ٱلْأَنبِيَاء'], 22: ["Haj", 'ٱلْحَجّ'], 23: ["Mu'minun", 'ٱلْمُؤْمِنُون'],
  24: ["Nur", 'ٱلنُّور'], 25: ["Furqon", 'ٱلْفُرْقَان'], 26: ["Shuaro", 'ٱلشُّعَرَاء'], 27: ["Naml", 'ٱلنَّمْل'], 28: ["Qasos", 'ٱلْقَصَص'], 29: ["Ankabut", 'ٱلْعَنكَبُوت'], 30: ["Rum", 'ٱلرُّوم'], 31: ["Luqmon", 'لُقْمَان'], 32: ["Sajda", 'ٱلسَّجْدَة'], 33: ["Ahzob", 'ٱلْأَحْزَاب'],
  34: ["Saba'", 'سَبَأ'], 35: ["Fotir", 'فَاطِر'], 37: ["Soffat", 'ٱلصَّافَّات'], 38: ["Sod", 'ص'], 39: ["Zumar", 'ٱلزُّمَر'], 40: ["G'ofir", 'غَافِر'], 41: ["Fussilat", 'فُصِّلَت'], 42: ["Shuro", 'ٱلشُّورَىٰ'], 43: ["Zuxruf", 'ٱلزُّخْرُف'], 44: ["Duxon", 'ٱلدُّخَان'],
  45: ["Josiya", 'ٱلْجَاثِيَة'], 46: ["Ahqof", 'ٱلْأَحْقَاف'], 47: ["Muhammad", 'مُحَمَّد'], 48: ["Fath", 'ٱلْفَتْح'], 49: ["Hujurot", 'ٱلْحُجُرَات'], 50: ["Qof", 'ق'], 51: ["Zoriyot", 'ٱلذَّارِيَات'], 52: ["Tur", 'ٱلطُّور'], 53: ["Najm", 'ٱلنَّجْم'], 54: ["Qamar", 'ٱلْقَمَر'],
  57: ["Hadid", 'ٱلْحَدِيد'], 58: ["Mujodala", 'ٱلْمُجَادِلَة'], 59: ["Hashr", 'ٱلْحَشْر'], 60: ["Mumtahana", 'ٱلْمُمْتَحَنَة'], 61: ["Soff", 'ٱلصَّفّ'], 62: ["Juma", 'ٱلْجُمُعَة'], 63: ["Munofiqun", 'ٱلْمُنَافِقُون'], 64: ["Tag'obun", 'ٱلتَّغَابُن'], 65: ["Taloq", 'ٱلطَّلَاق'], 66: ["Tahrim", 'ٱلتَّحْرِيم'],
  68: ["Qalam", 'ٱلْقَلَم'], 69: ["Haaqqa", 'ٱلْحَاقَّة'], 70: ["Ma'orij", 'ٱلْمَعَارِج'], 71: ["Nuh", 'نُوح'], 72: ["Jin", 'ٱلْجِنّ'], 73: ["Muzzammil", 'ٱلْمُزَّمِّل'], 74: ["Muddassir", 'ٱلْمُدَّثِّر'], 75: ["Qiyomat", 'ٱلْقِيَامَة'], 76: ["Inson", 'ٱلْإِنسَان'], 77: ["Mursalot", 'ٱلْمُرْسَلَات'],
};
/** The order she reads in: the surahs of the path, then the rest of the mushaf. */
export const ORDER = [...read.map(([s]) => s), ...Object.keys(NAMES).map(Number).filter((s) => !book.has(s))];
