// usage: node check.mjs out-file.json eng|rus  -> verifies every sentence id/text exists in the verified pool
import fs from 'fs';
const [, , file, lang] = process.argv;
const OK = new Set(['CC BY-NC-ND 3.0', 'CC BY-NC 4.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0']);
const pool = new Map(JSON.parse(fs.readFileSync(new URL(`./pool-${lang}.json`, import.meta.url))).filter((p) => OK.has(p.license)).map((p) => [p.id, p]));
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
let bad = 0, n = 0;
const chk = (where, o) => { n++; const p = pool.get(String(o.sid)); if (!p) { bad++; console.log('NO SID', where, o.sid); return; } if (p.text.normalize('NFC') !== (o.text ?? '').replace(/́/g, '').normalize('NFC')) { bad++; console.log('TEXT MISMATCH', where, JSON.stringify(o.text), 'vs', JSON.stringify(p.text)); } if (!o.uz) { bad++; console.log('EMPTY uz', where); } };
for (const [id, d] of Object.entries(j.dialogues ?? {})) { if (d.lines.length < 6) { bad++; console.log('SHORT dialogue', id); } d.lines.forEach((l, i) => { chk(`dlg ${id}[${i}]`, l); if (!l.phon || !l.speaker) { bad++; console.log('EMPTY phon/speaker', id, i); } }); }
for (const [id, arr] of Object.entries(j.grammar ?? {})) { if (arr.length < 4) { bad++; console.log('FEW examples', id); } arr.forEach((o, i) => chk(`gr ${id}[${i}]`, { ...o, text: o.src })); }
for (const [id, o] of Object.entries(j.vocab ?? {})) if (!o.skip) chk(`vocab ${id}`, o);
console.log(bad ? `FAIL ${bad} problems / ${n} items` : `OK ${n} items`);
process.exit(bad ? 1 : 0);
