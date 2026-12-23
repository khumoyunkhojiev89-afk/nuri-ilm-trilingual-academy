/** Conversations with a choice of answers, kept as plain text so that they are easy to read and correct. One of them:
 * # level|title|picture|voice|who she talks to|situation
 * @a a place in the conversation; the first one starts it
 * - what the other person says = translation
 * > what she can answer = translation -> next place
 * ! how it ended (a place has either answers or an ending) */
export interface Answer { text: string; uz: string; to: string }
export interface Place { text: string; uz: string; answers: Answer[]; end?: string }
export interface Talk { id: string; lang: 'en' | 'ru'; level: string; title: string; pic: string; voice: string; who: string; about: string; places: Record<string, Place> }
export const START = 'a';

const pair = (s: string) => { const i = s.indexOf(' = '); if (i < 0) throw Error(`No translation: ${s}`); return { text: s.slice(0, i).trim(), uz: s.slice(i + 3).trim() }; };

export const parseTalks = (lang: Talk['lang'], src: string): Talk[] => src.trim().split(/\n(?=# )/).map((block, i) => {
  const [head, ...rows] = block.split('\n').map((x) => x.trim()).filter(Boolean);
  const [level, title, pic, voice, who, about] = head.slice(2).split('|');
  const talk: Talk = { id: `${lang}-t${String(i + 1).padStart(2, '0')}`, lang, level, title, pic, voice, who, about, places: {} };
  let at: Place = { text: '', uz: '', answers: [] };
  for (const r of rows) {
    const k = r[0], rest = r.slice(1).trim();
    if (k === '@') { if (talk.places[rest]) throw Error(`${talk.id}: @${rest} twice`); talk.places[rest] = at = { text: '', uz: '', answers: [] }; }
    else if (k === '-') Object.assign(at, pair(rest));
    else if (k === '>') { const j = rest.lastIndexOf(' -> '); at.answers.push({ ...pair(rest.slice(0, j)), to: rest.slice(j + 4) }); }
    else if (k === '!') at.end = rest;
    else throw Error(`${talk.id}: ${r}`);
  }
  return talk;
});
export const endings = (x: Talk) => Object.keys(x.places).filter((p) => x.places[p].end);
