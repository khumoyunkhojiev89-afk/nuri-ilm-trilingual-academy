import fs from 'fs';
import { execFileSync } from 'child_process';
import { getJson, sleep, UA } from './common.mjs';
import { surahs } from './quranSurahs.mjs';
import { quranWords } from './quranVocab.mjs';
import { tajweedRules } from './arabicData.mjs';
const OUT = 'C:/Users/humoyun/nuri-ilm-trilingual-academy/public/audio/quran';
fs.mkdirSync(OUT + '/ayah', { recursive: true }); fs.mkdirSync(OUT + '/word', { recursive: true });
const FF = 'C:/Users/humoyun/Downloads/ffmpeg-7.1.1-full_build/ffmpeg-7.1.1-full_build/bin/ffmpeg.exe';
const COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const g = (s, a) => COUNTS.slice(0, s - 1).reduce((x, y) => x + y, 0) + a;
const pad = (n) => String(n).padStart(3, '0');
const ayahs = new Set();
surahs.forEach((s) => s.ayahs.forEach((a) => ayahs.add(`${s.id}:${a.n}`)));
quranWords.forEach((w) => ayahs.add(`${w.verse.surah}:${w.verse.ayah}`));
tajweedRules.forEach((r) => r.examples.forEach((e) => ayahs.add(`${e.surah}:${e.ayah}`)));
const map = {};
async function dl(url, dest, convert) {
  if (fs.existsSync(dest)) return true;
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!r.ok) { await sleep(1000); continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 1500) continue;
      if (convert) { fs.writeFileSync(dest + '.tmp.mp3', buf); execFileSync(FF, ['-y', '-loglevel', 'error', '-i', dest + '.tmp.mp3', '-ac', '1', '-b:a', '56k', dest]); fs.unlinkSync(dest + '.tmp.mp3'); }
      else fs.writeFileSync(dest, buf);
      return true;
    } catch { await sleep(1000); }
  }
  return false;
}
let fail = [];
const queue = [...ayahs];
await Promise.all(Array.from({ length: 6 }, async () => { for (let k; (k = queue.shift()); ) {
  const [s, a] = k.split(':').map(Number);
  const rel = `audio/quran/ayah/${pad(s)}${pad(a)}.mp3`;
  if (await dl(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${g(s, a)}.mp3`, `${OUT}/ayah/${pad(s)}${pad(a)}.mp3`, true)) map[`ay:${s}:${a}`] = rel; else fail.push(k);
} }));
console.log('ayahs', ayahs.size, 'ok', Object.keys(map).length, 'fail', fail);
// word-by-word: verify positions against the official word list before trusting them
const strip = (t) => t.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[Ù±Ø£Ø¥Ø¢]/g, 'Ø§').replace(/Ù‰/g, 'ÙŠ');
const report = [];
for (const s of surahs) for (const a of s.ayahs) {
  const j = await getJson(`https://api.qurancdn.com/api/qdc/verses/by_key/${s.id}:${a.n}?words=true&word_fields=text_uthmani`);
  const ws = (j?.verse?.words ?? []).filter((w) => w.char_type_name === 'word');
  const ok = ws.length === a.words.length && ws.every((w, i) => strip(w.text_uthmani) === strip(a.words[i].ar));
  if (!ok) { report.push({ s: s.id, a: a.n, mine: a.words.length, api: ws.length, apiWords: ws.map((w) => w.text_uthmani) }); continue; }
  for (let i = 0; i < ws.length; i++) {
    const f = `${pad(s.id)}_${pad(a.n)}_${pad(i + 1)}.mp3`;
    if (await dl(`https://audio.qurancdn.com/${ws[i].audio_url}`, `${OUT}/word/${f}`, false)) map[`w:${s.id}:${a.n}:${i + 1}`] = `audio/quran/word/${f}`;
  }
  await sleep(150);
}
fs.writeFileSync('audio-quran.json', JSON.stringify(map, null, 1));
fs.writeFileSync('quran-word-mismatch.json', JSON.stringify(report, null, 1));
console.log('words mapped', Object.keys(map).filter((k) => k[0] === 'w').length, 'mismatched ayahs', report.length);

