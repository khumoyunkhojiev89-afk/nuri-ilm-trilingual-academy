import fs from 'fs';
import { imageInfo, llSearch, norm, sleep } from './common.mjs';
import { ruAlphabet, ruSoundDrills } from './russianData.mjs';
const out = { ru: {}, letters: {}, arLetters: {} };
const terms = [...new Set([...ruSoundDrills.flatMap((d) => d.words.map((w) => norm(w.ru))), ...ruAlphabet.map((l) => norm(l.example))])];
const info = await imageInfo(terms.map((t) => `File:Ru-${t}.ogg`));
for (const t of terms) { const h = info[`File:Ru-${t}.ogg`]; if (h) out.ru[t] = h; }
for (const t of terms.filter((t) => !out.ru[t])) {
  const r = await llSearch(null, 'Q7737', 'rus', t);
  if (r.length) { const i2 = await imageInfo([r[0]]); const h = Object.values(i2)[0]; if (h) out.ru[t] = h; }
  await sleep(400);
}
console.log('ru terms', Object.keys(out.ru).length, '/', terms.length);
// Russian letter names: Ru-NN-буква-X.ogg
const lt = ruAlphabet.flatMap((l, i) => [`File:Ru-${String(i + 1).padStart(2, '0')}-буква-${l.upper}.ogg`]);
const li = await imageInfo(lt);
ruAlphabet.forEach((l, i) => { const h = li[`File:Ru-${String(i + 1).padStart(2, '0')}-буква-${l.upper}.ogg`]; if (h) out.letters[l.upper] = h; });
console.log('ru letters', Object.keys(out.letters).length);
const AR = 'ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء'.split(' ');
const CH = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
for (let i = 0; i < 28; i++) {
  for (const [code, lang] of [['Q13955', 'arb'], ['Q56739', 'ara']]) {
    const alt = [AR[i], AR[i].replace('أ', 'ا')];
    for (const name of alt) {
      const r = await llSearch(null, code, lang, name);
      if (r.length) { const i2 = await imageInfo([r[0]]); const h = Object.values(i2)[0]; if (h) { out.arLetters[CH[i]] = h; break; } }
      await sleep(300);
    }
    if (out.arLetters[CH[i]]) break;
  }
}
console.log('ar letters', Object.keys(out.arLetters).length);
fs.writeFileSync('extras-audio.json', JSON.stringify(out, null, 1));
console.log('DONE');
