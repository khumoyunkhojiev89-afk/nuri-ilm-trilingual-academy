import fs from 'fs';
const T = '../tat/';
const audio = new Map(); // sentence_id -> {audio, author, license}
for (const line of fs.readFileSync(T + 'sentences_with_audio.csv', 'utf8').split('\n')) {
  const [aid, sid, user, lic] = line.split('\t');
  if (sid && !audio.has(sid)) audio.set(sid, { audio: aid, author: user, license: lic });
}
for (const l of ['eng', 'rus']) {
  const pool = [];
  for (const line of fs.readFileSync(T + l + '.tsv', 'utf8').split('\n')) {
    const [id, , text] = line.split('\t');
    const a = audio.get(id);
    if (a && text) pool.push({ id, text, ...a });
  }
  fs.writeFileSync(`pool-${l}.json`, JSON.stringify(pool));
  console.log(l, pool.length, pool.filter((p) => p.license).length, new Set(pool.map((p) => p.license)).size);
}
