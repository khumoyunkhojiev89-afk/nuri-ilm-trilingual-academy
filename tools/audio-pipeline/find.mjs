// usage: node find.mjs eng|rus "word1 word2" [maxWords=10]  -> shortest matching sentences that have a verified human recording
import fs from 'fs';
const [, , lang, q, mw = '10'] = process.argv;
const OK = new Set(['CC BY-NC-ND 3.0', 'CC BY-NC 4.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0']);
const words = (s) => s.replace(/́/g, '').toLowerCase().match(/[\p{L}']+/gu) ?? [];
const pool = JSON.parse(fs.readFileSync(new URL(`./pool-${lang}.json`, import.meta.url))).filter((p) => OK.has(p.license));
const qs = words(q);
const hits = pool.map((p) => ({ p, w: words(p.text) })).filter(({ w }) => w.length <= Number(mw) && qs.every((x) => w.some((y) => y === x || (lang === 'rus' && y.startsWith(x.slice(0, Math.max(3, x.length - 2)))))));
hits.sort((a, b) => a.w.length - b.w.length || Number(a.p.id) - Number(b.p.id));
for (const { p } of hits.slice(0, 25)) console.log(`${p.id}\t${p.text}`);
