/** The eight reading levels of FocusCoach: which words of the Qur'an each one drills and when the next one opens. No imports, so tools/check.mjs can run it. */
export interface ReadLevel { name: string; ex: string; rule: string; /** words a minute */ target: number; /** words in one drill */ count: number }
export const LEVELS: ReadLevel[] = [
  { name: 'Harakatlar (qisqa unlilar)', ex: 'خَلَقَ', target: 30, count: 24, rule: "Fatha — qisqa a, kasra — qisqa i, damma — qisqa u. Harf va unlini bitta tovush qilib o'qing, harfma-harf emas. Ravon o'qing: xa-la-qa." },
  { name: "Sukunli qisqa so'zlar", ex: 'قُلْ', target: 20, count: 20, rule: "Sukun — unli yo'q, harf bo'g'inni yopadi: qul, min. Sukunli harf o'zidan oldingi bo'g'inga tegishli." },
  { name: 'Shadda', ex: 'رَبِّ', target: 18, count: 20, rule: "Shadda — harf ikki marta: birinchisi bo'g'inni yopadi, ikkinchisi keyingisini ochadi: rab-bi. Unga biroz uzunroq bosing." },
  { name: 'Tanvin', ex: 'أَحَدٌ', target: 18, count: 20, rule: "Tanvin — so'z oxirida unli va n: an, in, un. Masalan: a-ha-dun." },
  { name: "Madd (cho'ziq unlilar)", ex: 'قَالَ', target: 16, count: 20, rule: "Madd — cho'ziq unli, 2 zarb: aa, uu, ii. Kichik tik alif ham aa. To'lqinsimon belgi bo'lsa, 4-6 zarb cho'zing." },
  { name: "5 harfgacha so'zlar", ex: 'ٱلنَّاسِ', target: 20, count: 25, rule: "So'z boshidagi alif vasla oldingi so'zga qo'shib o'qilganda aytilmaydi. Endi barcha belgilar aralash: avval bo'g'inlarni ko'ring, so'ng butun so'zni bir nafasda ayting." },
  { name: "Amma porasining uzun so'zlari", ex: 'ٱلْمُسْتَقِيمَ', target: 25, count: 25, rule: "Uzun so'zlarni har bir sukun va shaddada bo'ling, har bo'lakni o'qing, so'ng qo'shing. Ko'zingiz ovozingizdan bir bo'g'in oldinda yursin." },
  { name: "To'liq oyatlar", ex: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ', target: 30, count: 6, rule: "Avval qorini tinglang, so'ng birga o'qing. Bir so'z oldinga qarang va faqat oyat oxirida to'xtang." },
];
export const PASS = 0.9, SITTINGS = 2;
/** The short surahs whose ayahs are read whole. */
export const SHORT_SURAHS = [1, 103, 108, 112, 113, 114, 110, 111, 107, 106, 105, 109, 102, 104, 97, 95, 94, 93];

const set = (s: string) => new Set(s), SHORT = set('\u064e\u064f\u0650'), SUKUN = set('\u0652\u06e1'), SHADDA = set('\u0651'), TANWIN = set('\u064b\u064c\u064d\u08f0\u08f1\u08f2'), MADD = set('\u0670\u0653\u06e5\u06e6');
const ALL = new Set([...SHORT, ...SUKUN, ...SHADDA, ...TANWIN, ...MADD]);
const isLetter = (c: string) => (c >= '\u0621' && c <= '\u064a' && c !== '\u0640') || c === '\u0671';
function signs(word: string) {
  const cs = [...word], any = (s: Set<string>) => cs.some((c) => s.has(c));
  let bare = 0, long = false; // letters without a sign; a, u, i made long by alif, vov, ya
  cs.forEach((c, i) => {
    if (!isLetter(c) || ALL.has(cs[i + 1] ?? '')) return;
    bare++;
    if (`${cs[i - 1]}${c}` === '\u064e\u0627' || `${cs[i - 1]}${c}` === '\u064f\u0648' || `${cs[i - 1]}${c}` === '\u0650\u064a') long = true;
  });
  return { n: cs.filter(isLetter).length, sukun: any(SUKUN), shadda: any(SHADDA), tanwin: any(TANWIN), madd: any(MADD) || long, bare,
    special: cs.some((c) => c === '\u0671' || (c >= '\u06d6' && c <= '\u06ed' && !MADD.has(c) && !SUKUN.has(c)) || (c >= '\u0610' && c <= '\u061a')) };
}
/** Does the word belong to level 1-7? (Level 8 reads whole ayahs.) */
export function fitsLevel(level: number, word: string): boolean {
  const f = signs(word), cs = [...word];
  switch (level) {
    case 1: return cs.every((c) => SHORT.has(c) || isLetter(c)) && f.bare === 0 && f.n > 1;
    case 2: return f.n >= 2 && f.n <= 4 && !(f.shadda || f.tanwin || f.madd || f.special) && f.bare === 0;
    case 3: return f.shadda && f.n <= 5 && !(f.tanwin || f.madd || f.special) && f.bare === 0;
    case 4: return f.tanwin && f.n <= 5 && !(f.madd || f.special);
    case 5: return f.madd && f.n <= 5 && !f.special;
    case 6: return f.n <= 5;
    default: return f.n >= 4;
  }
}

/** n: the level she is on, 9 when all are passed; again: words read wrong, as "level|surah:ayah:word". */
export interface ReadPlace { n: number; streak: number; again: string[] }
export const place = (p: Partial<ReadPlace>): ReadPlace => ({ n: 1, streak: 0, again: [], ...p });
/** Speed counts every word, accuracy only the ones read right. Null: tapped through without reading. */
export function drillScore(level: number, words: number, items: number, right: number, ms: number): { r: number; ok: number; passed: boolean } | null {
  const r = words / (ms / 60000), ok = right / items;
  return ms > 0 && r <= 180 ? { r: Math.round(r), ok: Math.round(ok * 100), passed: r >= LEVELS[level - 1].target && ok >= PASS } : null;
}
/** Two passed sittings in a row open the next level; practice on another level changes only the list of hard words. */
export function advance(p: ReadPlace, level: number, passed: boolean, wrong: string[], right: string[]): ReadPlace {
  const again = [...new Set([...p.again.filter((x) => !right.includes(x)), ...wrong])].slice(-60);
  if (level !== p.n) return { ...p, again };
  const streak = passed ? p.streak + 1 : 0;
  return streak >= SITTINGS ? { n: p.n + 1, streak: 0, again } : { ...p, streak, again };
}
