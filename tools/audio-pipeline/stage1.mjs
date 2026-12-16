import fs from 'fs';
import { imageInfo, llSearch, norm, sleep } from './common.mjs';
import { enWords } from './englishVocab.mjs';
import { ruWords } from './russianVocab.mjs';
const out = {};
async function run(words, prefixes, ll) {
  const terms = [...new Set(words.map((w) => norm(w.term)))];
  const titles = terms.flatMap((t) => prefixes.map((p) => `File:${p}${t}.ogg`));
  const info = await imageInfo(titles);
  const found = {};
  for (const t of terms) for (const p of prefixes) { const hit = info[`File:${p}${t}.ogg`] ?? info[`File:${p}${t}.ogg`.replace(/ /g, '_')]; if (hit && !found[t]) found[t] = hit; }
  console.log(ll.lang, 'exact hits', Object.keys(found).length, '/', terms.length);
  const miss = terms.filter((t) => !found[t]);
  const llTitles = {};
  let n = 0;
  for (const t of miss) {
    const r = await llSearch(null, ll.code, ll.lang, t);
    if (r.length) llTitles[t] = r[0];
    if (++n % 50 === 0) console.log(ll.lang, 'searched', n, '/', miss.length);
    await sleep(250);
  }
  const llInfo = await imageInfo(Object.values(llTitles));
  for (const [t, title] of Object.entries(llTitles)) { const h = llInfo[title] ?? llInfo[title.replace(/_/g, ' ')]; if (h) found[t] = h; }
  console.log(ll.lang, 'total hits', Object.keys(found).length, '/', terms.length);
  for (const w of words) { const h = found[norm(w.term)]; if (h) out[w.id] = h; }
}
await run(enWords, ['En-us-', 'En-uk-', 'En-au-'], { code: 'Q1860', lang: 'eng' });
await run(ruWords, ['Ru-'], { code: 'Q7737', lang: 'rus' });
fs.writeFileSync('words-audio.json', JSON.stringify(out, null, 1));
console.log('DONE', Object.keys(out).length);
