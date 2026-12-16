import fs from 'fs';
import { imageInfo, llSearch, sleep } from './common.mjs';
const ex = JSON.parse(fs.readFileSync('extras-audio.json'));
const AR = 'ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء'.split(' ');
const CH = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
for (let i = 0; i < 28; i++) {
  for (const name of [AR[i], AR[i].replace('أ', 'ا')]) {
    const r = await llSearch(null, 'Q13955', 'ara', name);
    if (r.length) { const h = Object.values(await imageInfo([r[0]]))[0]; if (h) { ex.arLetters[CH[i]] = h; break; } }
    await sleep(500);
  }
  console.log(i, CH[i], !!ex.arLetters[CH[i]]);
}
fs.writeFileSync('extras-audio.json', JSON.stringify(ex, null, 1));
console.log('ar letters', Object.keys(ex.arLetters).length);
