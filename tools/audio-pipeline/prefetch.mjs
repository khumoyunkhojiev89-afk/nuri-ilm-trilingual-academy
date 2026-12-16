import fs from 'fs';
import { UA, sleep } from './common.mjs';
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const sids = new Set();
for (const o of [J('out-eng.json'), J('out-rus.json')]) {
  Object.values(o.dialogues).forEach((d) => d.lines.forEach((l) => sids.add(String(l.sid))));
  Object.values(o.grammar).forEach((a) => a.forEach((e) => sids.add(String(e.sid))));
}
const SUB = new Set(J('subset.json'));
for (const f of ['out-vex-eng.json', 'out-vex-rus.json']) Object.entries(J(f)).forEach(([id, v]) => { if (!v.skip && SUB.has(id)) sids.add(String(v.sid)); });
const audio = new Map();
for (const l of ['eng', 'rus']) for (const p of J(`pool-${l}.json`)) if (sids.has(p.id)) audio.set(p.id, p.audio);
const D = 'C:/Users/humoyun/nuri-ilm-trilingual-academy/public/audio/tatoeba';
fs.mkdirSync(D, { recursive: true });
const q = [...audio.entries()].filter(([sid]) => !fs.existsSync(`${D}/${sid}.mp3`));
console.log('to fetch', q.length, 'of', audio.size);
let ok = 0, bad = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let it; (it = q.shift()); ) {
    const [sid, aid] = it;
    let done = false;
    for (let i = 0; i < 8 && !done; i++) {
      try {
        const r = await fetch(`https://tatoeba.org/en/audio/download/${aid}`, { headers: { 'User-Agent': UA } });
        if (r.status === 429) { await sleep(30000); continue; }
        const b = Buffer.from(await r.arrayBuffer());
        if (r.ok && b.length > 800) { fs.writeFileSync(`${D}/${sid}.mp3`, b); done = true; ok++; } else await sleep(1000);
      } catch { await sleep(1000); }
    }
    await sleep(2500);
    if (!done) bad++;
    if ((ok + bad) % 100 === 0) console.log(ok, bad);
  }
}));
console.log('DONE ok', ok, 'bad', bad);


