// Offline assembly: original lessons + human audio wherever a verified file is already on disk.
import fs from 'fs';
import { enPath, enGrammar, enDialogues } from './englishData.mjs';
import { enDecks, enWords } from './englishVocab.mjs';
import { ruPath, ruGrammar, ruDialogues, ruAlphabet, ruSoundDrills } from './russianData.mjs';
import { ruDecks, ruWords } from './russianVocab.mjs';
const P = 'C:/Users/humoyun/nuri-ilm-trilingual-academy';
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const has = (rel) => { try { return fs.statSync(`${P}/public/${rel}`).size > 800; } catch { return false; } };
const wordsAudio = J('words-audio.json');
const vex = { ...J('out-vex-eng.json'), ...J('out-vex-rus.json') };
const outEng = J('out-eng.json'), outRus = J('out-rus.json');
const pool = new Map();
for (const l of ['eng', 'rus']) for (const p of J(`pool-${l}.json`)) pool.set(p.id, p);
const audioMap = { ...J('audio-quran.json') };
const tat = new Map(), com = [];
const tatRel = (sid) => `audio/tatoeba/${sid}.mp3`;
const useTat = (sid) => { tat.set(String(sid), pool.get(String(sid))); return tatRel(sid); };

function words(list, lang) {
  return list.map((w) => {
    const rel = `audio/${lang}/${w.id}.mp3`;
    if (has(rel) && wordsAudio[w.id]) { audioMap[w.id] = rel; com.push({ rel, ...wordsAudio[w.id] }); }
    const v = vex[w.id];
    if (v && !v.skip && has(tatRel(v.sid))) { audioMap[`${w.id}:ex`] = useTat(v.sid); return { ...w, example: v.text, exampleUz: v.uz }; }
    return w;
  });
}
const enW = words(enWords, 'en'), ruW = words(ruWords, 'ru');

function dialogues(orig, out) {
  return orig.map((d, di) => {
    const o = out.dialogues[d.id] ?? Object.values(out.dialogues)[di];
    if (o && o.lines.length >= 6 && o.lines.every((l) => has(tatRel(l.sid)))) {
      o.lines.forEach((l, i) => { audioMap[`dlg:${d.id}:${i}`] = useTat(l.sid); });
      return { ...d, lines: o.lines.map((l) => ({ speaker: l.speaker, text: l.text, uz: l.uz, phon: l.phon })) };
    }
    return d; // original text, no recording yet
  });
}
function grammar(orig, out) {
  return orig.map((g, gi) => {
    const o = out.grammar[g.id] ?? Object.values(out.grammar)[gi];
    if (o && o.length >= 4 && o.every((e) => has(tatRel(e.sid)))) {
      o.forEach((e, i) => { audioMap[`gr:${g.id}:${i}`] = useTat(e.sid); });
      return { ...g, examples: o.map((e) => ({ src: e.src, uz: e.uz })) };
    }
    return g;
  });
}
const enDlg = dialogues(enDialogues, outEng), ruDlg = dialogues(ruDialogues, outRus);
const enGr = grammar(enGrammar, outEng), ruGr = grammar(ruGrammar, outRus);

const ts = (types, exports) => `import type { ${types} } from '../types';\n\n` + exports.map(([name, type, v]) => `export const ${name}: ${type} = ${JSON.stringify(v, null, 1)};\n`).join('\n');
const W = (f, s) => fs.writeFileSync(`${P}/src/data/${f}`, s);
W('englishVocab.ts', ts('Deck, WordCard', [['enDecks', 'Deck[]', enDecks], ['enWords', 'WordCard[]', enW]]));
W('russianVocab.ts', ts('Deck, WordCard', [['ruDecks', 'Deck[]', ruDecks], ['ruWords', 'WordCard[]', ruW]]));
W('englishData.ts', ts('PathStep, GrammarLesson, Dialogue', [['enPath', 'PathStep[]', enPath], ['enGrammar', 'GrammarLesson[]', enGr], ['enDialogues', 'Dialogue[]', enDlg]]));
W('russianData.ts', ts('PathStep, GrammarLesson, Dialogue, CyrLetter, SoundDrill', [['ruPath', 'PathStep[]', ruPath], ['ruAlphabet', 'CyrLetter[]', ruAlphabet], ['ruSoundDrills', 'SoundDrill[]', ruSoundDrills], ['ruGrammar', 'GrammarLesson[]', ruGr], ['ruDialogues', 'Dialogue[]', ruDlg]]));
W('audioMap.ts', `export const audioMap: Record<string, string> = ${JSON.stringify(audioMap, null, 1)};\n`);

// drop audio files that no item references (e.g. replacement sentences not used)
const used = new Set(Object.values(audioMap));
let removed = 0;
for (const d of ['tatoeba', 'en', 'ru', 'ar']) { const dir = `${P}/public/audio/${d}`; if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (!used.has(`audio/${d}/${f}`)) { fs.unlinkSync(`${dir}/${f}`); removed++; } }

const byLic = {};
for (const v of tat.values()) (byLic[v.license] ??= new Set()).add(v.author);
let md = `# Audio credits\n\nEvery recording in this app is a human voice. Nothing is synthesized.\n\n## Qur'on\nRecitation: Mishary Rashid Alafasy (ayah files via Islamic Network CDN, re-encoded to mono 56 kbps). Word-by-word audio: Quran.com / Quran Foundation (audio.qurancdn.com), unmodified.\n\n## Tatoeba (sentences)\n${tat.size} recordings from https://tatoeba.org, files unmodified. \`audio/tatoeba/<id>.mp3\` uses the Tatoeba sentence id (see https://tatoeba.org/sentences/show/<id>). Licenses and contributors:\n\n`;
for (const [lic, a] of Object.entries(byLic)) md += `- **${lic}**: ${[...a].sort().join(', ')}\n`;
md += `\n## Wikimedia Commons / Lingua Libre (words)\nRe-encoded to mono mp3. File, author, license:\n\n`;
for (const c of com) md += `- \`${c.rel}\` — ${c.title.replace('File:', '')} — ${c.artist || 'unknown'} — ${c.license}\n`;
fs.writeFileSync(`${P}/CREDITS.md`, md);
console.log('audio keys', Object.keys(audioMap).length, '| en words w/ audio', enW.filter((w) => audioMap[w.id]).length, 'ru', ruW.filter((w) => audioMap[w.id]).length, '| examples w/ audio', Object.keys(audioMap).filter((k) => k.endsWith(':ex')).length, '| dlg', Object.keys(audioMap).filter((k) => k.startsWith('dlg:')).length, 'gr', Object.keys(audioMap).filter((k) => k.startsWith('gr:')).length, '| removed unused', removed);
