// Lists every clip the app needs: [{ key, lang, voice, text }]. Run: node --experimental-strip-types tools/voices/collect.mjs
import fs from 'node:fs';
const load = (f) => import(new URL(`../../src/data/${f}.ts`, import.meta.url));
const [E, R, e, r, K, T, M] = await Promise.all(['englishVocab', 'russianVocab', 'englishData', 'russianData', 'kids', 'reading', 'maths'].map(load));
const main = { en: 'emma', ru: 'anna' };
const out = new Map();
// Anna (Emma for English) is not understood on these; another voice is.
const CLEARER = { 'нос': 'olga', 'э': 'olga', 'ю': 'dmitriy', 'е': 'dmitriy', 'ё': 'dmitriy', 'ы': 'olga', 'ща': 'olga', 'въезд': 'olga', 'измене́ние': 'olga', 'полива́ть': 'olga', 'свёкор': 'olga', 'peas': 'sara',
  'опира́ться': 'olga', 'дно': 'olga', 'кот': 'olga', 'shore': 'sara', 'tie': 'sara', 'row': 'sara' };
const add = (key, lang, voice, text) => out.set(key, { key, lang, voice: (!key.includes('|') && CLEARER[text]) || voice, text });
const say = (lang, voice, text) => add(`${voice}|${text}`, lang, voice, text);

const SPEAKER = { Shifokor: 'james', Kassir: 'james', "Yo'lovchi": 'james', Sotuvchi: 'james', Bola: 'lily', Dilnoza: 'sara', Nigora: 'sara',
  'Водитель': 'misha', 'Врач': 'dmitriy', 'Гость': 'dmitriy', 'Пассажир': 'dmitriy', 'Продавец': 'dmitriy', 'Кондуктор': 'olga', 'Мария': 'olga', 'Регистратор': 'olga' };
for (const [lang, words, grammar, dialogues] of [['en', E.enWords, e.enGrammar, e.enDialogues], ['ru', R.ruWords, r.ruGrammar, r.ruDialogues]]) {
  words.forEach((w, i) => { add(w.id, lang, main[lang], w.term); if (w.example) add(`${w.id}:ex`, lang, lang === 'en' && i % 2 ? 'james' : main[lang], w.example); });
  for (const g of grammar) g.examples.forEach((x, i) => add(`gr:${g.id}:${i}`, lang, main[lang], x.src));
  for (const d of dialogues) d.lines.forEach((l, i) => add(`dlg:${d.id}:${i}`, lang, SPEAKER[l.speaker.replace(/\u0301/g, '')] ?? main[lang], l.text));
}
const NAMES = 'а бэ вэ гэ дэ е ё жэ зэ и и_краткое ка эль эм эн о пэ эр эс тэ у эф ха цэ че ша ща твёрдый_знак ы мягкий_знак э ю я'.split(' ');
r.ruAlphabet.forEach((l, i) => { add('ru-letter:' + l.upper, 'ru', 'anna', NAMES[i].replace('_', ' ')); add(`ru-letter:${l.upper}:ex`, 'ru', 'anna', l.example); });
for (const d of r.ruSoundDrills) d.words.forEach((w, i) => add(`drill:${d.letter}:${i}`, 'ru', 'anna', w.ru));

for (const l of ['en', 'ru']) {
  const b = K.buddy[l];
  for (const x of [b.hello, ...b.praise, b.again, b.bye, b.say]) say(l, b.voice, x);
  for (const x of [...M.numbers[l], ...Object.values(M.mathSay[l]), ...M.numbers[l].slice(1, 11).map((_, i) => M.giveMe(l, i + 1))]) say(l, b.voice, x);
  for (const w of K.kidWords) { say(l, b.voice, w[l]); say(l, b.voice, K.kidQ(w, l)); }
}
for (const x of K.kidTasks) say(x.lang, K.buddy[x.lang].voice, x.ask);
for (const s of K.stories) { for (const c of s.scenes) say(s.lang, main[s.lang], c.text); if (s.ask) say(s.lang, K.buddy[s.lang].voice, s.ask.q); }
for (const c of K.chants) for (const x of c.lines) say(c.lang, K.buddy[c.lang].voice, x.text);
for (const m of K.missions) say(m.lang, K.buddy[m.lang].voice, m.phrase);
for (const p of K.mumPhrases) for (const [t] of p.rows) say(p.lang, main[p.lang], t);
for (const t of T.texts) for (const [x] of t.lines) say(t.lang, main[t.lang], x);
const { parsePath, parsePhrases, MAIN } = await load('path/parse');
for (const l of ['en', 'ru']) for (const k of parsePhrases(l, (await load(`path/${l}Phrases`)).default)) for (const w of k.words) add(`${MAIN[l]}|${w.term}`, l, CLEARER[w.term] ?? MAIN[l], w.term);
for (const l of ['en', 'ru']) for (const u of parsePath(l, (await load(`path/${l}`)).default)) { for (const x of u.lines) say(l, x.voice, x.text); for (const w of u.words) add(`${MAIN[l]}|${w.term}`, l, CLEARER[w.term] ?? MAIN[l], w.term); }
const { parseTalks } = await load('talks/parse');
for (const l of ['en', 'ru']) for (const x of parseTalks(l, (await load(`talks/${l}`)).default)) for (const p of Object.values(x.places)) { say(l, x.voice, p.text); for (const a of p.answers) say(l, MAIN[l], a.text); }
fs.writeFileSync(new URL('./clips.json', import.meta.url), JSON.stringify([...out.values()]));
console.log(out.size, 'keys,', new Set([...out.values()].map((c) => c.voice + c.text)).size, 'unique clips');
