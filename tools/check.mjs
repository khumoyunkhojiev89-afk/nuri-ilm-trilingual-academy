// Fails when a lesson has no voice, or a Qur'an reference does not exist. Run: npm test
import assert from 'node:assert';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const load = (f) => import(new URL(`../src/data/${f}.ts`, import.meta.url));
execFileSync(process.execPath, ['--experimental-strip-types', 'tools/voices/collect.mjs'], { stdio: 'ignore' });
const clips = JSON.parse(fs.readFileSync('tools/voices/clips.json')), map = JSON.parse(fs.readFileSync('src/data/voiceMap.json'));
const silent = clips.filter((c) => !map[c.key] || !(fs.statSync(`public/audio/v/${map[c.key]}.mp3`, { throwIfNoEntry: false })?.size > 1000));
if (!process.env.NO_VOICE) assert.equal(silent.length, 0, `no voice: ${silent.slice(0, 5).map((c) => c.key)}`);
const { surahs } = await load('quranSurahs'), { nahv } = await load('nahv'), { kidTasks, kidThemes, kidWords, stories } = await load('kids'), { texts, placement } = await load('reading');
for (const n of nahv) for (const [s, a, w] of n.refs) assert.ok(surahs.find((x) => x.id === s)?.ayahs.find((x) => x.n === a)?.words[w - 1], `${n.id} ${s}:${a}:${w}`);
const ids = new Set(kidWords.map((w) => w.id)); assert.equal(ids.size, kidWords.length);
for (const t of kidTasks) for (const x of [t.answer, ...t.others]) assert.ok(ids.has(x), x);
for (const s of stories) for (const c of s.scenes) assert.ok(c.pic.includes(c.tap), `${s.id}: ${c.text}`);
for (const s of stories) assert.ok(s.bedtime || (s.ask && !s.ask.o.includes(s.ask.a)), `${s.id}: no question`);
for (const t of kidThemes) assert.ok(kidWords.filter((w) => w.theme === t.id).length >= 4, `${t.id}: too few words`);
assert.equal(new Set(kidWords.map((w) => w.pic)).size, kidWords.length, 'two words share a picture');
const { PLACES, SIZE } = await load('garden'); for (const p of PLACES) { assert.equal(new Set(p.ids).size, SIZE, p.title); for (const x of p.ids) assert.ok(ids.has(x), x); }
const { arSteps, ruSteps } = await load('letterSteps'), { letters } = await load('arabicData');
assert.equal(arSteps.flatMap((s) => [...(s.letters ?? '')]).sort().join(''), letters.map((l) => l.char).sort().join(''), 'every Arabic letter is taught once');
assert.equal(new Set(ruSteps.flatMap((s) => [...s.letters])).size, 33, 'every Russian letter is taught');
for (const s of arSteps) for (const [c, a, w] of s.words ?? []) assert.ok(surahs.find((x) => x.id === c)?.ayahs.find((x) => x.n === a)?.words[w - 1], `${s.id} ${c}:${a}:${w}`);
// Words come back after 1, 3, 7 days; a miss brings the word back tomorrow; one step a day at most.
const { step } = await import('../src/lib/kidPlan.ts');
let d = step(undefined, true, '2026-02-27'); assert.deepEqual(d, { b: 1, d: '2026-02-28' });
assert.deepEqual(step(d, true, '2026-02-27'), d); d = step(d, true, '2026-02-28'); assert.deepEqual(d, { b: 2, d: '2026-03-03' });
assert.deepEqual(step(d, true, '2026-03-03'), { b: 3, d: '2026-03-10' }); assert.deepEqual(step({ b: 5, d: '2026-03-03' }, false, '2026-03-05'), { b: 0, d: '2026-03-06' });
for (const q of [...texts.flatMap((t) => t.qs), ...Object.values(placement).flat()]) assert.ok(q.options[q.answer], q.q);
// Small rules that broke before.
const { review } = await import('../src/lib/sm2.ts'), { toCyr } = await import('../src/lib/cyrillic.ts'), { merge } = await import('../src/lib/merge.ts');
const evening = new Date(2026, 0, 5, 21).getTime(), card = { id: 'x', track: 'en', ease: 2.5, interval: 0, reps: 0, due: 0 };
assert.equal(review(card, 2, evening).due, new Date(2026, 0, 6).getTime(), 'a word learned in the evening is due the next morning');
assert.equal(toCyr("She works: -s qo'shiladi", new Set(['she', 'works', '-s'])), 'She works: -s қўшилади');
assert.deepEqual(merge({ a: 1, b: [], c: {} }, { a: 'x', b: {}, c: null, d: 1 }), { a: 1, b: [], c: {} });
const { enDecks, enWords } = await load('englishVocab'), { ruDecks, ruWords } = await load('russianVocab');
for (const [words, decks] of [[enWords, enDecks], [ruWords, ruDecks]]) { const t = new Set(decks.map((x) => x.id)); for (const w of words) assert.ok(t.has(w.deck), w.id); assert.equal(new Set(words.map((w) => w.id)).size, words.length); assert.ok(decks.every((x) => x.level)); }
for (const w of [...enWords, ...ruWords]) assert.ok(w.example && w.exampleUz && w.uz, w.id);
for (const w of ruWords) for (const x of `${w.term} ${w.example}`.split(/[^а-яё\u0301]+/i)) assert.ok((x.match(/\u0301/g) ?? []).length < 2, `${w.id}: two stress marks in ${x}`);
console.log(`OK: ${clips.length} voiced items, ${kidWords.length} child words, ${nahv.length} nahv lessons`);
