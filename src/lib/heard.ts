// Compares a sentence with what the phone's speech recognition understood.
export type SpeechLang = 'en' | 'ru';
/** ok: true = understood, false = not understood, undefined = a name, which recognizers rarely know. */
export interface Word { w: string; ok?: boolean }
export interface Heard { words: Word[]; share: number; said: string }

const N = {
  en: { ones: 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), tens: '_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split(' '), thousand: 'thousand' },
  ru: { ones: 'ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать'.split(' '), tens: '_ _ двадцать тридцать сорок пятьдесят шестьдесят семьдесят восемьдесят девяносто'.split(' '), thousand: 'тысяч' },
};
const HUNDREDS = '_ сто двести триста четыреста пятьсот шестьсот семьсот восемьсот девятьсот'.split(' ');
/** 38 -> "thirty eight": recognizers write numbers in digits. */
function inWords(n: number, l: SpeechLang): string[] {
  const { ones, tens, thousand } = N[l];
  if (n >= 1000) return [...(l === 'ru' && n < 2000 ? [] : inWords(Math.floor(n / 1000), l)), thousand, ...(n % 1000 ? inWords(n % 1000, l) : [])];
  if (n >= 100) return [...(l === 'ru' ? [HUNDREDS[Math.floor(n / 100)]] : [ones[Math.floor(n / 100)], 'hundred']), ...(n % 100 ? inWords(n % 100, l) : [])];
  if (n >= 20) return [tens[Math.floor(n / 10)], ...(n % 10 ? [ones[n % 10]] : [])];
  return [ones[n]];
}

// Different spelling, same sound: no recognizer can tell them apart.
const SAME: Record<string, string> = Object.fromEntries('to two too|for four|there their|see sea|son sun|by buy|right write|hear here|no know|your youre|its it|new knew|meet meat|our hour|week weak|ate eight|one won|ok okay|mum mom|wheres where'.split('|').flatMap((g) => { const [a, ...b] = g.split(' '); return b.map((x) => [x, a]); }));
const SHORT: [RegExp, string][] = [[/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/'ve\b/g, ' have'], [/'d\b/g, ' would'], [/\blet's\b/g, 'let us'], [/\b(he|she|it|that|what|where|who|there|here|how)'s\b/g, '$1 is']];

/** The sounds of a text as plain words; "#" marks a number the recognizer wrote in digits. */
export function plain(s: string, l: SpeechLang): string[] {
  let x = s.toLowerCase().replace(/\u0301/g, '').replace(/ё/g, 'е').replace(/[’‘`]/g, "'").replace(/(\d)[ ,.\u00a0](?=\d{3}(?!\d))/g, '$1');
  x = x.replace(/\$\s?(\d+)/g, '$1 dollars').replace(/₽/g, ' рублей');
  if (l === 'en') for (const [a, b] of SHORT) x = x.replace(a, b);
  x = x.replace(/\d+/g, (d) => (d.length > 6 ? d : ` ${inWords(Number(d), l).map((w) => '#' + w).join(' ')} `));
  return x.replace(/'/g, '').split(/[^\p{L}\p{N}#]+/u).filter(Boolean).map((w) => (l === 'ru' ? w.replace(/ться$/, 'тся') : w[0] === '#' ? '#' + (SAME[w.slice(1)] ?? w.slice(1)) : SAME[w] ?? w));
}
/** "7" is heard for "семи" as well as "семь": for numbers in digits the beginning is enough. */
const same = (a: string, b: string) => {
  if (a === b) return true;
  if (a[0] !== '#' && b[0] !== '#') return false;
  const x = a.replace('#', ''), y = b.replace('#', ''), n = /^(один|два|три|сто)$/.test(b[0] === '#' ? y : x) ? 2 : 4;
  return x === y || (/[а-я]/.test(x) && x.length > 2 && x.slice(0, n) === y.slice(0, n));
};

/** Which words of `text` are in the best of the versions the recognizer offers, in the same order. */
export function compare(text: string, versions: string[], l: SpeechLang): Heard {
  const shown = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
  const target = shown.flatMap((w, i) => plain(w, l).map((t) => ({ t, i })));
  let best: Heard & { fit: number } = { words: shown.map((w) => ({ w, ok: false })), share: 0, said: versions[0] ?? '', fit: -1 };
  for (const said of versions) {
    const h = plain(said, l), hit = new Set<number>();
    // Longest common run of words in order.
    const L = Array.from({ length: target.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
    for (let i = target.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--) L[i][j] = same(target[i].t, h[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    for (let i = 0, j = 0; i < target.length && j < h.length;) if (same(target[i].t, h[j]) && L[i][j] === L[i + 1][j + 1] + 1) { hit.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    const words = shown.map((w, i): Word => {
      if (target.every((x, k) => x.i !== i || hit.has(k))) return { w, ok: true };
      const name = i > 0 && !/[.!?:«"—]$/.test(shown[i - 1]) && /^\p{Lu}\p{Ll}/u.test(w);
      return name ? { w } : { w, ok: false };
    });
    const judged = words.filter((x) => x.ok !== undefined), good = judged.filter((x) => x.ok).length, extra = words.length - judged.length;
    const fit = judged.length ? (2 * good) / (judged.length + Math.max(good, h.length - extra)) : 0;
    if (fit > best.fit) best = { words, share: judged.length ? good / judged.length : 0, said, fit };
  }
  return best;
}
/** Which of the answers was said; -1 when it is not clear. */
export function choose(answers: string[], versions: string[], l: SpeechLang): number {
  const fit = answers.map((a) => (compare(a, versions, l) as Heard & { fit: number }).fit), top = Math.max(...fit);
  return top >= 0.6 && fit.filter((x) => x === top).length === 1 ? fit.indexOf(top) : -1;
}
