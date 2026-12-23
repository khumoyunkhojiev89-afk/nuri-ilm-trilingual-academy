// Uzbek Lotin -> Kirill. Handles digraphs and the o'/g' letters (both ' and ’ apostrophes).
const map: [RegExp, string][] = [
  [/o['’‘`ʻ]/g, 'ў'], [/O['’‘`ʻ]/g, 'Ў'], [/g['’‘`ʻ]/g, 'ғ'], [/G['’‘`ʻ]/g, 'Ғ'],
  [/sh/g, 'ш'], [/Sh/g, 'Ш'], [/SH/g, 'Ш'], [/ch/g, 'ч'], [/Ch/g, 'Ч'], [/CH/g, 'Ч'],
  [/yo/g, 'ё'], [/Yo/g, 'Ё'], [/yu/g, 'ю'], [/Yu/g, 'Ю'], [/ya/g, 'я'], [/Ya/g, 'Я'],
  [/ye/g, 'е'], [/Ye/g, 'Е'], [/ng/g, 'нг'],
];
const single: Record<string, string> = {
  a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о',
  p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з', "'": 'ъ', '’': 'ъ', 'ʼ': 'ъ',
};

/** Words in `keep` stay in Latin: English words quoted inside an Uzbek explanation. */
export function toCyr(s: string, keep?: Set<string>): string {
  if (keep) return s.split(/(-?[A-Za-z]+(?:['’][A-Za-z]+)*['’]?)/).map((x, i) => (i % 2 && keep.has(x.toLowerCase().replace('’', "'")) ? x : toCyr(x))).join('');
  let out = s;
  for (const [re, to] of map) out = out.replace(re, to);
  // "e" at word start is "э"
  out = out.replace(/(^|[^а-яёўқғҳА-ЯЁЎҚҒҲA-Za-z'])e/g, '$1э').replace(/(^|[^а-яёўқғҳА-ЯЁЎҚҒҲA-Za-z'])E/g, '$1Э');
  return out.replace(/[a-z'’ʼ]/gi, (ch) => {
    const lo = ch.toLowerCase();
    const r = single[lo];
    if (!r) return ch;
    return ch === lo ? r : r.toUpperCase();
  });
}
