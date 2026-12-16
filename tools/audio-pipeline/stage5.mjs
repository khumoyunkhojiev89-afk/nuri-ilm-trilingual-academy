import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { UA, sleep, norm } from './common.mjs';
import { enPath, enGrammar, enDialogues } from './englishData.mjs';
import { enDecks, enWords } from './englishVocab.mjs';
import { ruPath, ruGrammar, ruDialogues, ruAlphabet, ruSoundDrills } from './russianData.mjs';
import { ruDecks, ruWords } from './russianVocab.mjs';
const P = 'C:/Users/humoyun/nuri-ilm-trilingual-academy';
const A = P + '/public/audio';
const FF = 'C:/Users/humoyun/Downloads/ffmpeg-7.1.1-full_build/ffmpeg-7.1.1-full_build/bin/ffmpeg.exe';
for (const d of ['en', 'ru', 'ar', 'tatoeba']) fs.mkdirSync(`${A}/${d}`, { recursive: true });
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const wordsAudio = J('words-audio.json'), extras = J('extras-audio.json');
const outEng = J('out-eng.json'), outRus = J('out-rus.json');
const vex = { ...J('out-vex-eng.json'), ...J('out-vex-rus.json') };
const poolAudio = new Map();
for (const l of ['eng', 'rus']) for (const p of J(`pool-${l}.json`)) poolAudio.set(p.id, p);
const quranMap = J('audio-quran.json');
const credits = { commons: [], tatoeba: new Map() };
const audioMap = { ...quranMap };

// ---- downloads ----
const DEADLINE = Date.now() + 20 * 1000; // Commons is throttled: give up on words not fetched in time
async function fetchBuf(url, tries = 12) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.status === 429) { const ra = Number(r.headers.get('retry-after') || 60); console.log('429, waiting', ra, 's'); if (Date.now() + ra * 1000 > DEADLINE) return null; await sleep(Math.min(ra, 660) * 1000); continue; }
      if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (b.length > 800) return b; }
      await sleep(1500 * (i + 1));
    } catch { await sleep(1500 * (i + 1)); }
  }
  return null;
}
async function pool(items, n, fn) { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { for (let x; (x = q.shift()); ) await fn(x); })); }
const done = new Set();
async function commons(rel, info) {
  const dest = `${P}/public/${rel}`;
  if (!fs.existsSync(dest)) {
    const b = await fetchBuf(info.url);
    if (!b) return false;
    const tmp = dest + '.src';
    fs.writeFileSync(tmp, b);
    try { execFileSync(FF, ['-y', '-loglevel', 'error', '-i', tmp, '-ac', '1', '-ar', '22050', '-b:a', '48k', dest]); } catch { fs.unlinkSync(tmp); return false; }
    fs.unlinkSync(tmp);
    await sleep(3000);
  }
  credits.commons.push({ rel, title: info.title, artist: info.artist, license: info.license });
  return true;
}
async function tatoeba(sid) {
  const rel = `audio/tatoeba/${sid}.mp3`;
  if (done.has(sid)) return true;
  const p = poolAudio.get(String(sid));
  if (!p) return false;
  const dest = `${P}/public/${rel}`;
  if (!fs.existsSync(dest)) return false; // files come from prefetch.mjs
  credits.tatoeba.set(String(sid), { author: p.author, license: p.license });
  done.add(sid);
  return true;
}

// ---- words ----
const keptEn = [], keptRu = [];
const SUB = new Set(J('subset.json')); // throttled hosts: verified subset (6 per deck), top up later with the same script
const wordJobs = [...enWords.map((w) => ['en', w]), ...ruWords.map((w) => ['ru', w])].filter(([, w]) => wordsAudio[w.id] && SUB.has(w.id));
await pool(wordJobs, 1, async ([lang, w]) => {
  if (Date.now() > DEADLINE) return;
  const rel = `audio/${lang}/${w.id}.mp3`;
  if (await commons(rel, wordsAudio[w.id])) { audioMap[w.id] = rel; (lang === 'en' ? keptEn : keptRu).push(w.id); }
});
console.log('words with audio: en', keptEn.length, 'ru', keptRu.length);
const exampleOf = async (w) => {
  const v = vex[w.id];
  if (!v || v.skip) return { example: '', exampleUz: '' };
  if (!(await tatoeba(v.sid))) return { example: '', exampleUz: '' };
  audioMap[`${w.id}:ex`] = `audio/tatoeba/${v.sid}.mp3`;
  return { example: v.text, exampleUz: v.uz };
};
const finalWords = async (list, kept) => { const out = []; for (const w of list) if (kept.includes(w.id)) out.push({ ...w, ...(await exampleOf(w)) }); return out; };
const enWordsF = await finalWords(enWords, keptEn);
const ruWordsF = await finalWords(ruWords, keptRu);
const decksF = (decks, words) => decks.filter((d) => words.some((w) => w.deck === d.id));

// ---- dialogues & grammar ----
async function lines(prefix, orig, out, kind) {
  const res = [];
  for (const d of orig) {
    if (kind === 'dlg') {
      const ls = [];
      for (const l of (out.dialogues[d.id] ?? Object.values(out.dialogues)[orig.indexOf(d)]).lines) { if (await tatoeba(l.sid)) { audioMap[`dlg:${d.id}:${ls.length}`] = `audio/tatoeba/${l.sid}.mp3`; ls.push({ speaker: l.speaker, text: l.text, uz: l.uz, phon: l.phon }); } }
      if (ls.length >= 3) res.push({ ...d, lines: ls });
    } else {
      const ex = [];
      for (const e of (out.grammar[d.id] ?? Object.values(out.grammar)[orig.indexOf(d)])) { if (await tatoeba(e.sid)) { audioMap[`gr:${d.id}:${ex.length}`] = `audio/tatoeba/${e.sid}.mp3`; ex.push({ src: e.src, uz: e.uz }); } }
      if (ex.length) res.push({ ...d, examples: ex, builders: d.builders });
    }
  }
  return res;
}
const enDlgF = await lines('en', enDialogues, outEng, 'dlg'), enGrF = await lines('en', enGrammar, outEng, 'gr');
const ruDlgF = await lines('ru', ruDialogues, outRus, 'dlg'), ruGrF = await lines('ru', ruGrammar, outRus, 'gr');

// ---- Russian alphabet & drills ----
const rwAudio = new Map(ruWordsF.map((w) => [norm(w.term), w]));
let n = 0;
async function extraFile(term) {
  const info = extras.ru[term];
  if (!info) return null;
  const rel = `audio/ru/x-${String(++n).padStart(3, '0')}.mp3`;
  return (await commons(rel, info)) ? rel : null;
}
const alphaF = [];
for (let i = 0; i < ruAlphabet.length; i++) {
  const l = ruAlphabet[i];
  const lt = extras.letters[l.upper];
  if (lt) { const rel = `audio/ru/letter-${String(i + 1).padStart(2, '0')}.mp3`; if (await commons(rel, lt)) audioMap[`ru-letter:${l.upper}`] = rel; }
  let ex = { example: l.example, exampleUz: l.exampleUz }, rel = await extraFile(norm(l.example));
  if (!rel) { // swap in a vocabulary word that has a recording
    const alt = ruWordsF.filter((w) => norm(w.term).startsWith(l.lower) && audioMap[w.id]).sort((a, b) => a.term.length - b.term.length)[0];
    if (alt) { ex = { example: alt.term, exampleUz: alt.uz }; rel = audioMap[alt.id]; }
  }
  if (rel) audioMap[`ru-letter:${l.upper}:ex`] = rel; else ex = { example: '', exampleUz: '' };
  alphaF.push({ ...l, ...ex });
}
const drillsF = [];
for (const d of ruSoundDrills) {
  const ws = [];
  for (const w of d.words) { const rel = await extraFile(norm(w.ru)); if (rel) { audioMap[`drill:${d.letter}:${ws.length}`] = rel; ws.push(w); } }
  const isLetter = d.letter.length === 1;
  const extra = ruWordsF.filter((w) => audioMap[w.id] && !ws.some((x) => norm(x.ru) === norm(w.term)) && (isLetter ? norm(w.term).includes(d.letter) : norm(w.term).length > 5 && /\u0301/.test(w.term))).sort((a, b) => a.term.length - b.term.length);
  for (const w of extra) { if (ws.length >= 5) break; audioMap[`drill:${d.letter}:${ws.length}`] = audioMap[w.id]; ws.push({ ru: w.term, uz: w.uz, phon: w.phon }); }
  drillsF.push({ ...d, words: ws });
}
// ---- Arabic alphabet recitation (one human recording of all 28 letters) ----
if (await commons('audio/ar/alphabet.mp3', extras.alphabetAr)) audioMap['ar-alphabet'] = 'audio/ar/alphabet.mp3';

// ---- verify every mapped file exists ----
const missing = Object.entries(audioMap).filter(([, rel]) => { try { return fs.statSync(`${P}/public/${rel}`).size < 800; } catch { return true; } });
if (missing.length) { console.log('MISSING', missing.length, missing.slice(0, 5)); process.exit(1); }

// ---- write TS ----
const ts = (types, exports) => `import type { ${types} } from '../types';\n\n` + exports.map(([name, type, v]) => `export const ${name}: ${type} = ${JSON.stringify(v, null, 1)};\n`).join('\n');
const W = (f, s) => fs.writeFileSync(`${P}/src/data/${f}`, s);
W('englishVocab.ts', ts('Deck, WordCard', [['enDecks', 'Deck[]', decksF(enDecks, enWordsF)], ['enWords', 'WordCard[]', enWordsF]]));
W('russianVocab.ts', ts('Deck, WordCard', [['ruDecks', 'Deck[]', decksF(ruDecks, ruWordsF)], ['ruWords', 'WordCard[]', ruWordsF]]));
W('englishData.ts', ts('PathStep, GrammarLesson, Dialogue', [['enPath', 'PathStep[]', enPath], ['enGrammar', 'GrammarLesson[]', enGrF], ['enDialogues', 'Dialogue[]', enDlgF]]));
W('russianData.ts', ts('PathStep, GrammarLesson, Dialogue, CyrLetter, SoundDrill', [['ruPath', 'PathStep[]', ruPath], ['ruAlphabet', 'CyrLetter[]', alphaF], ['ruSoundDrills', 'SoundDrill[]', drillsF], ['ruGrammar', 'GrammarLesson[]', ruGrF], ['ruDialogues', 'Dialogue[]', ruDlgF]]));
W('audioMap.ts', `export const audioMap: Record<string, string> = ${JSON.stringify(audioMap, null, 1)};\n`);
// ---- credits ----
const byLic = {};
for (const v of credits.tatoeba.values()) { const key = `${v.license}`; (byLic[key] ??= new Set()).add(v.author); }
let md = `# Audio credits\n\nEvery recording in this app is a human voice. Nothing is synthesized.\n\n## Qur'on\nRecitation: Mishary Rashid Alafasy (ayah files via Islamic Network CDN, re-encoded to mono 56 kbps). Word-by-word audio: Quran.com / Quran Foundation (audio.qurancdn.com), unmodified.\n\n## Tatoeba (sentences)\nSentence audio from https://tatoeba.org, files unmodified, ${credits.tatoeba.size} recordings. Licenses and contributors (the sentence id in each file name \`audio/tatoeba/<id>.mp3\` is the Tatoeba sentence id; details at https://tatoeba.org/sentences/show/<id>):\n\n`;
for (const [lic, a] of Object.entries(byLic)) md += `- **${lic}**: ${[...a].sort().join(', ')}\n`;
md += `\n## Wikimedia Commons / Lingua Libre (words, letters)\nRe-encoded to mono mp3. File, author, license:\n\n`;
for (const c of credits.commons.sort((a, b) => a.rel.localeCompare(b.rel))) md += `- \`${c.rel}\` â€” ${c.title.replace('File:', '')} â€” ${c.artist || 'unknown'} â€” ${c.license}\n`;
fs.writeFileSync(`${P}/CREDITS.md`, md);
console.log('DONE audio keys', Object.keys(audioMap).length, 'tatoeba', credits.tatoeba.size, 'commons', credits.commons.length);
console.log('en words', enWordsF.length, 'ru words', ruWordsF.length, 'en ex', enWordsF.filter((w) => w.example).length, 'ru ex', ruWordsF.filter((w) => w.example).length);
console.log('lines', enDlgF.map((d) => d.lines.length).join(), ruDlgF.map((d) => d.lines.length).join());



