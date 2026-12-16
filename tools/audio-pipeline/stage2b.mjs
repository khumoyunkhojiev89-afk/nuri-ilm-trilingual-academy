import fs from 'fs';
import { norm, wordsOf } from './common.mjs';
import { enGrammar, enDialogues } from './englishData.mjs';
import { ruGrammar, ruDialogues } from './russianData.mjs';
import { enWords } from './englishVocab.mjs';
import { ruWords } from './russianVocab.mjs';
const OK = new Set(['CC BY-NC-ND 3.0', 'CC BY-NC 4.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0']);
const pools = { eng: JSON.parse(fs.readFileSync('pool-eng.json')).filter((p) => OK.has(p.license)), rus: JSON.parse(fs.readFileSync('pool-rus.json')).filter((p) => OK.has(p.license)) };
for (const k in pools) pools[k].forEach((p) => { p.w = wordsOf(p.text); p.set = new Set(p.w); });
const clean = (s) => norm(s).replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
const exactIdx = {};
for (const k in pools) { exactIdx[k] = new Map(); for (const p of pools[k]) { const c = clean(p.text); if (!exactIdx[k].has(c)) exactIdx[k].set(c, p); } }
const pub = (p) => ({ sid: p.id, text: p.text, audio: p.audio, author: p.author, license: p.license });
const slots = {};
function lineSlot(key, lang, text) {
  const e = exactIdx[lang].get(clean(text));
  if (e) { slots[key] = { lang, orig: text, exact: pub(e) }; return; }
  const w = new Set(wordsOf(text)); const L = w.size;
  const scored = [];
  for (const p of pools[lang]) {
    if (p.w.length < Math.max(2, L - 2) || p.w.length > L + 2) continue;
    let inter = 0; for (const x of w) if (p.set.has(x)) inter++;
    if (inter < Math.min(2, L)) continue;
    scored.push([inter / (L + p.w.length - inter), p]);
  }
  scored.sort((a, b) => b[0] - a[0]);
  slots[key] = { lang, orig: text, cands: scored.slice(0, 6).map(([, p]) => pub(p)) };
}
for (const g of enGrammar) g.examples.forEach((e, i) => lineSlot(`gr:${g.id}:${i}`, 'eng', e.src));
for (const d of enDialogues) d.lines.forEach((l, i) => lineSlot(`dlg:${d.id}:${i}`, 'eng', l.text));
for (const g of ruGrammar) g.examples.forEach((e, i) => lineSlot(`gr:${g.id}:${i}`, 'rus', e.src));
for (const d of ruDialogues) d.lines.forEach((l, i) => lineSlot(`dlg:${d.id}:${i}`, 'rus', l.text));
// vocab examples: shortest-ish natural sentence containing the word
const ex = {};
function vocabEx(w, lang) {
  const t = norm(w.term);
  if (t.includes(' ')) return;
  const stem = lang === 'rus' ? t.slice(0, Math.max(3, t.length - 2)) : t;
  const hits = pools[lang].filter((p) => p.w.length >= 3 && p.w.length <= 9 && /[.?!]$/.test(p.text) && p.w.some((x) => (lang === 'rus' ? x.startsWith(stem) : x === t)));
  hits.sort((a, b) => Math.abs(a.w.length - 6) - Math.abs(b.w.length - 6) || Number(a.id) - Number(b.id));
  if (hits.length) ex[w.id] = pub(hits[0]);
}
enWords.forEach((w) => vocabEx(w, 'eng')); ruWords.forEach((w) => vocabEx(w, 'rus'));
fs.writeFileSync('slots.json', JSON.stringify(slots, null, 1)); fs.writeFileSync('vocab-ex.json', JSON.stringify(ex, null, 1));
const S = Object.values(slots);
console.log('slots', S.length, 'exact', S.filter((s) => s.exact).length, 'cands', S.filter((s) => !s.exact && s.cands.length).length, 'none', S.filter((s) => !s.exact && !s.cands.length).length, 'vocabEx', Object.keys(ex).length, '/', enWords.length + ruWords.length);
