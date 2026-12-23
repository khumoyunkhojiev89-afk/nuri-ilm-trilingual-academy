import type { RuleId } from '../types';

/** A place in an ayah where a rule is heard. */
export interface Spot { rule: RuleId; /** word it starts in, from 0 */ w: number; /** last word it touches */ to: number; /** the letters that make the rule, e.g. "نْ + س" */ sign: string; why: string }
interface L { c: string; m: string; w: number; first: boolean }
const HAMZA = 'ءأإؤئ', THROAT = HAMZA + 'هعحغخ', IDGHAM = 'يرملون', IKHFA = 'تثجدذزسشصضطظفقك', QALQALA = 'قطبجد';
const SUKUN = '\u0652', SHADDA = '\u0651', MADDA = '\u0653', TANWIN = /[\u064b-\u064d]/, VOWEL = /[\u064b-\u0651\u0670]/;

/** Letters with their marks. A small hamza on a line or a bare seat counts as hamza. */
export function lettersOf(words: string[]): L[] {
  const out: L[] = [];
  words.forEach((word, w) => {
    let first = true;
    for (const c of word) {
      if (c === '\u0640') { out.push({ c: '\u0640', m: '', w, first }); first = false; continue; }
      if (/\p{M}/u.test(c) || c === '\u06e5' || c === '\u06e6') { const l = out[out.length - 1]; if (c === '\u0654') l.c = 'ء'; else l.m += c; continue; }
      out.push({ c, m: '', w, first }); first = false;
    }
  });
  return out.filter((l) => l.c !== '\u0640');
}

/** Every place of the seven rules that can be read off the letters. The ayah is taken as read in one breath, with a stop at its end. */
export function spots(words: string[]): Spot[] {
  const ls = lettersOf(words), out: Spot[] = [];
  const spelled = words.map((_, w) => ls.filter((l) => l.w === w).every((l) => !VOWEL.test(l.m) && !l.m.includes(SUKUN))); // الٓمٓ, نٓ: letters read by name
  ls.forEach((l, i) => {
    if (spelled[l.w]) return;
    const next = ls[i + 1], tan = TANWIN.test(l.m);
    // Nun without a vowel, or tanwin, before the next sounded letter.
    if (tan || (l.c === 'ن' && !VOWEL.test(l.m))) {
      const n = tan ? ls.find((x) => x.w === l.w + 1) : next, inside = !!n && n.w === l.w;
      if (n && !spelled[n.w] && n.c !== 'ٱ') {
        const c = HAMZA.includes(n.c) || (n.c === 'ا' && n.first) ? 'ء' : n.c, sign = `${tan ? 'ـ' + l.m.match(TANWIN)![0] : 'ن'} + ${c}`, who = tan ? 'Tanvindan' : 'Sukunli nundan';
        const add = (rule: RuleId, why: string) => out.push({ rule, w: l.w, to: n.w, sign, why: `${who} keyin ${why}` });
        if (c === 'ب') add('iqlab', `ب keldi: nun mimga aylanadi va g'unna bilan o'qiladi.`);
        else if (THROAT.includes(c)) add('izhar', `tomoq harfi ${c} keldi: nun aniq aytiladi.`);
        else if (IKHFA.includes(c)) add('ikhfa', `${c} keldi: nun yashirilib, burundan ikki harakat o'qiladi.`);
        else if (IDGHAM.includes(c) && !inside) add('idgham', 'لر'.includes(c) ? `${c} keldi: nun unga g'unnasiz qo'shilib ketadi.` : `${c} keldi: nun unga g'unna bilan qo'shiladi.`);
      }
    }
    if ('نم'.includes(l.c) && l.m.includes(SHADDA) && !l.first) out.push({ rule: 'ghunna', w: l.w, to: l.w, sign: l.c + SHADDA, why: `${l.c} harfi shaddali: ovoz burundan ikki harakat cho'ziladi.` });
    if (QALQALA.includes(l.c) && (l.m.includes(SUKUN) || !next)) out.push({ rule: 'qalqala', w: l.w, to: l.w, sign: l.c + SUKUN, why: next ? `${l.c} sukunli: tovush yengil tebranib chiqadi.` : `Oyat oxirida to'xtaganda ${l.c} sukunli bo'ladi va kuchliroq tebranadi.` });
    if (l.m.includes(MADDA)) out.push({ rule: 'madd', w: l.w, to: l.w, sign: 'ـ' + MADDA, why: "Cho'zuvchi harf ustida to'lqin belgisi bor: oddiy maddan uzunroq, kamida 4 harakat cho'ziladi." });
  });
  return out;
}

export type Place = Spot & { s: number; a: number };
export interface Verse { s: number; a: number; words: string[] }
// The reciter stops right on the place (found by measuring the silences in the recordings of these ayahs).
const PAUSED = ['83:26'];
/** Ayahs of 3 to 9 words: short enough to hear in one breath. */
export const short = (v: Verse) => !PAUSED.includes(`${v.s}:${v.a}`) && v.words.length >= 3 && v.words.length <= 9;
/** The places of one rule that make a fair question. */
export const places = (vs: Verse[], rule: RuleId): Place[] => vs.filter(short).flatMap((v) => spots(v.words).filter((x) => x.rule === rule).map((x) => ({ ...x, s: v.s, a: v.a })));
/** Mim without a vowel and doubled first letters follow rules of their own, so such ayahs would be unfair where a rule has to be found by ear. */
export const fairToFind = (v: Verse, rule: RuleId): boolean => {
  const all = spots(v.words), ls = lettersOf(v.words), nasal = ['idgham', 'iqlab', 'ikhfa'];
  return short(v) && all.some((x) => x.rule === rule) && !(rule === 'ghunna' && (all.some((x) => nasal.includes(x.rule)) || ls.some((l) => 'نم'.includes(l.c) && (l.first ? l.m.includes(SHADDA) : l.c === 'م' && !VOWEL.test(l.m) && !l.m.includes(SUKUN)))));
};
