/** The path stories are kept as plain text so that they are easy to read and correct. One unit:
 * # level|title|picture|what she can do after it
 * N: sentence = translation        (N, L, V... is the speaker, see VOICE)
 * * word @3 = meaning         (@3: its example is the third sentence; without it the best match is found)
 * G grammar title, > explanation, x task | right | wrong | wrong
 * q question | right | wrong | wrong
 * s speaking task, w writing task => model answer */
export type PathLang = 'en' | 'ru';
export interface Line { who: string; text: string; uz: string; voice: string }
export interface Ask { q: string; o: string[] } // o[0] is right
export interface PathWord { id: string; term: string; uz: string; example: string; exampleUz: string; exVoice: string; at?: number }
export interface Unit { id: string; n: number; lang: PathLang; level: string; title: string; pic: string; can: string; lines: Line[]; words: PathWord[]; grammar: { title: string; body: string[]; tasks: Ask[] }; qs: Ask[]; speak: string; write: { task: string; model: string } }

export const MAIN = { en: 'emma', ru: 'anna' } as const;
const VOICE: Record<PathLang, Record<string, string>> = {
  en: { N: 'emma', L: 'lily', J: 'james', A: 'nora', S: 'sara', E: 'sara', Z: 'nora', R: 'nora', H: 'helen', D: 'dmitriy', U: 'helen' },
  ru: { N: 'anna', A: 'amina', V: 'olga', D: 'dmitriy', K: 'misha', T: 'james', R: 'sara' },
};
const plain = (s: string) => s.replace(/\u0301/g, '').toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}' ]/gu, ' ');
/** How well `term` is found in `text`: 1 = as written, less = other endings, 0 = not there. */
export function fits(term: string, text: string): number {
  const T = plain(text).split(/ +/), W = plain(term).split(/ +/).filter(Boolean);
  let sum = 0;
  for (const w of W) sum += Math.max(0, ...T.map((x) => { let i = 0; while (i < w.length && w[i] === x[i]) i++; return x === w ? 1 : i >= Math.min(3, w.length) && i >= w.length * 0.6 ? 0.5 * (i / w.length) : 0; }));
  return sum / W.length;
}
const wordId = (lang: PathLang, term: string) => `p:${lang}:${plain(term).trim().replace(/ +/g, '-')}`;
const cut = (s: string, by: string): [string, string] => { const i = s.indexOf(by); if (i < 0) throw Error(`No "${by}" in: ${s}`); return [s.slice(0, i).trim(), s.slice(i + by.length).trim()]; };
const ask = (s: string): Ask => { const [q, ...o] = s.split(' | ').map((x) => x.trim()); return { q, o }; };

export function parsePath(lang: PathLang, src: string): Unit[] {
  const units = src.trim().split(/\n(?=# )/).map((block, i): Unit => {
    const [head, ...rows] = block.split('\n').map((x) => x.trim()).filter(Boolean);
    const [level, title, pic, can] = head.slice(2).split('|');
    const n = i + 1, u: Unit = { id: `${lang}-u${String(n).padStart(2, '0')}`, n, lang, level, title, pic, can, lines: [], words: [], grammar: { title: '', body: [], tasks: [] }, qs: [], speak: '', write: { task: '', model: '' } };
    for (const r of rows) {
      const k = r[0], rest = r.slice(2).trim();
      if (r[1] === ':') { const [text, uz] = cut(rest, ' = '); const voice = VOICE[lang][k]; if (!voice) throw Error(`${u.id}: no voice for ${k}`); u.lines.push({ who: k, text, uz, voice }); }
      else if (k === '*') { const [left, uz] = cut(rest, ' = '), [term, at] = left.split(' @'); u.words.push({ id: wordId(lang, term), term, uz, example: '', exampleUz: '', exVoice: '', at: at ? Number(at) - 1 : undefined }); }
      else if (k === 'G') u.grammar.title = rest;
      else if (k === '>') u.grammar.body.push(rest);
      else if (k === 'x') u.grammar.tasks.push(ask(rest));
      else if (k === 'q') u.qs.push(ask(rest));
      else if (k === 's') u.speak = rest;
      else if (k === 'w') { const [task, model] = cut(rest, ' => '); u.write = { task, model }; }
      else throw Error(`${u.id}: ${r}`);
    }
    for (const w of u.words) { // the sentence of the story where she met the word is its example
      const best = w.at !== undefined ? u.lines[w.at] : [...u.lines].sort((a, b) => fits(w.term, b.text) - fits(w.term, a.text))[0];
      w.example = best.text; w.exampleUz = best.uz; w.exVoice = best.voice;
    }
    return u;
  });
  // A word taught twice stays with its first unit.
  const seen = new Set<string>();
  for (const u of units) u.words = u.words.filter((w) => !seen.has(w.id) && seen.add(w.id));
  return units;
}

export interface Pack { lang: PathLang; level: string; title: string; words: PathWord[] }
/** Phrase packs: see enPhrases.ts. A phrase is its own example. */
export const parsePhrases = (lang: PathLang, src: string): Pack[] => src.trim().split(/\n(?=# )/).map((b) => {
  const [head, ...rows] = b.split('\n').map((x) => x.trim()).filter(Boolean), [level, title] = head.slice(2).split('|');
  return { lang, level, title, words: rows.map((r) => { const [term, uz] = cut(r, ' = '); return { id: wordId(lang, term), term, uz, example: '', exampleUz: '', exVoice: '' }; }) };
});
