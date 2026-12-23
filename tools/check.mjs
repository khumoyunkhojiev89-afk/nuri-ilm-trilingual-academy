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
// Reading speed: right words per minute, a faster goal only after a clean reading, whole ayahs.
const { score, goal, pace, firstAyahs, juzMinutes } = await import('../src/lib/speed.ts');
assert.deepEqual(score('ayah', 30, 3, 60000), { r: 27, ok: 90 }); assert.equal(score('ayah', 30, 0, 1000), null, 'pressed too early'); assert.equal(score('ayah', 30, 0, 0), null);
assert.deepEqual([goal('ayah', 27, 89), goal('ayah', 30, 100), goal('ayah', 4, 100), goal('ayah', 84, 100), goal('ayah', 120, 100)], [27, 33, 5, 85, 120]);
assert.equal(Math.round(pace(['بِسْمِ', 'ٱللَّهِ', 'و'], 30).reduce((a, b) => a + b)), 6000); assert.equal(juzMinutes(86), 30);
assert.deepEqual(firstAyahs([{ n: 129 }, { n: 5 }]), [{ n: 129 }]); assert.deepEqual(firstAyahs([{ n: 30 }, { n: 20 }, { n: 20 }, { n: 1 }]).length, 2);
const { compare, choose } = await import('../src/lib/heard.ts');
// Small rules that broke before.
const { review } = await import('../src/lib/sm2.ts'), { toCyr } = await import('../src/lib/cyrillic.ts'), { merge } = await import('../src/lib/merge.ts');
const evening = new Date(2026, 0, 5, 21).getTime(), card = { id: 'x', track: 'en', ease: 2.5, interval: 0, reps: 0, due: 0 };
assert.equal(review(card, 2, evening).due, new Date(2026, 0, 6).getTime(), 'a word learned in the evening is due the next morning');
assert.equal(toCyr('Chexov, Sherbet, Eshik, keldi'), 'Чехов, Шербет, Эшик, келди');
assert.equal(toCyr("She works: -s qo'shiladi", new Set(['she', 'works', '-s'])), 'She works: -s қўшилади');
assert.deepEqual(merge({ a: 1, b: [], c: {} }, { a: 'x', b: {}, c: null, d: 1 }), { a: 1, b: [], c: {} });
// Two devices joined: what each earned adds up, deletions stay, later days win, a missed word comes back sooner.
const { joinApp, joinKid } = await import('../src/lib/join.ts');
const app0 = { xp: 10, streak: 4, lastActive: '2026-03-01', todayXp: 5, todayDate: '2026-03-01', dailyGoal: 50, cyr: false, recitationSpeed: 1, focus: '', newDay: '', mastered: ['a'], tajweed: [], bookmarks: ['x'], read: [], srs: { a: { id: 'a', due: 100, reps: 3 }, n: { id: 'n', due: 0, reps: 0 } }, hifz: {}, miss: { a: 1 }, level: {}, exams: [], speed: [], own: [], done: { d: '2026-03-01', ids: ['w'], n: 2 }, step: { u: 1 }, notes: { u: 'x' }, mins: {}, rl: {} };
const L = { ...app0, xp: 15, todayXp: 10, bookmarks: [], srs: { ...app0.srs, a: { id: 'a', due: 900, reps: 4 }, n: { id: 'n', due: 0, reps: 0, at: 'q' } }, miss: {}, done: { d: '2026-03-01', ids: ['w', 's'], n: 3 }, step: { u: 4 }, notes: { u: 'x one' }, mastered: ['a', 'b'] };
const R = { ...app0, xp: 15, todayXp: 10, srs: { a: { id: 'a', due: 200, reps: 0 }, n: { id: 'n', due: 70, reps: 1 } }, done: { d: '2026-03-01', ids: ['w', 'g'], n: 4 }, step: { u: 2 }, notes: { u: 'x two' }, mastered: ['a', 'c'], future: 1 };
const J = joinApp(app0, L, R);
assert.deepEqual([J.xp, J.todayXp, J.bookmarks, J.srs.a.due, J.srs.n.due, J.miss, J.step.u, J.mastered, J.future], [20, 15, [], 200, 70, {}, 4, ['a', 'c', 'b'], 1]);
assert.deepEqual(J.done, { d: '2026-03-01', ids: ['w', 'g', 's'], n: 5 }); assert.equal(J.notes.u, 'x two\n\nx one'); assert.deepEqual(joinApp(app0, app0, R), R); assert.deepEqual(joinApp(J, J, J), J);
const next = joinApp(app0, { ...app0, todayDate: '2026-03-02', lastActive: '2026-03-02', todayXp: 3, streak: 5, xp: 13 }, R); assert.deepEqual([next.todayXp, next.streak, next.xp], [3, 5, 18]);
assert.equal(joinApp(app0, { ...app0, todayDate: '2026-03-09', lastActive: '2026-03-09', streak: 1 }, app0).streak, 1, 'a broken streak stays broken');
const kid0 = { stars: 1, seen: { a: 1 }, letters: [], limit: 20, goal: 60, pet: '', family: [], mathsAt: 0, maths: {}, days: {}, due: {}, trip: { d: '', i: 0 }, word: { d: '', id: '', lang: '' } }, kids = joinKid(kid0, { ...kid0, stars: 3, limit: 30, due: { a: { b: 3, d: '2026-03-08' } }, trip: { d: '2026-03-01', i: 2 }, days: { x: { sec: 5, stars: 1 } } }, { ...kid0, stars: 4, due: { a: { b: 1, d: '2026-03-02' } }, trip: { d: '2026-03-01', i: 3 }, days: { x: { sec: 7, stars: 0 } } });
assert.deepEqual([kids.stars, kids.limit, kids.due.a.b, kids.trip.i, kids.days.x], [6, 30, 3, 3, { sec: 12, stars: 1 }]);
const { enDecks, enWords } = await load('englishVocab'), { ruDecks, ruWords } = await load('russianVocab');
for (const [words, decks] of [[enWords, enDecks], [ruWords, ruDecks]]) { const t = new Set(decks.map((x) => x.id)); for (const w of words) assert.ok(t.has(w.deck), w.id); assert.equal(new Set(words.map((w) => w.id)).size, words.length); assert.ok(decks.every((x) => x.level)); }
for (const w of [...enWords, ...ruWords]) assert.ok(w.example && w.exampleUz && w.uz, w.id);
for (const w of ruWords) for (const x of `${w.term} ${w.example}`.split(/[^а-яё\u0301]+/i)) assert.ok((x.match(/\u0301/g) ?? []).length < 2, `${w.id}: two stress marks in ${x}`);
// The path to C1: 40 episodes a language, every task answerable, every word met in its own sentence.
const { parsePath, parsePhrases, fits } = await load('path/parse');
for (const l of ['en', 'ru']) {
  const us = parsePath(l, (await load(`path/${l}`)).default), ps = parsePhrases(l, (await load(`path/${l}Phrases`)).default);
  assert.deepEqual(us.map((u) => u.level), [...us].sort((a, b) => a.level.localeCompare(b.level)).map((u) => u.level)); assert.equal(us.length, 40);
  for (const u of us) {
    assert.ok(u.can && u.pic && u.speak && u.write.model && u.grammar.title && u.grammar.body.length > 1 && u.words.length >= 6, u.id);
    assert.equal(u.grammar.tasks.length, 4, u.id); assert.equal(u.qs.length, 2, u.id);
    for (const a of [...u.grammar.tasks, ...u.qs]) assert.equal(new Set(a.o).size, 3, `${u.id}: ${a.q}`);
    for (const w of u.words) assert.ok(w.example && (w.at !== undefined || fits(w.term, w.example) >= .3), `${u.id}: ${w.term} is not in its sentence`);
    assert.ok(u.lines.filter((x) => x.text.split(' ').length >= 3).length >= 4, `${u.id}: too few sentences to build and say`);
    if (l === 'ru') for (const x of [...u.lines.map((x) => x.text), ...u.words.map((w) => w.term)]) for (const w of x.split(/[^а-яё\u0301]+/i)) assert.ok((w.match(/\u0301/g) ?? []).length < 2, `${u.id}: ${w}`);
  }
  const all = [...us, ...ps].flatMap((x) => x.words.map((w) => w.id)); assert.equal(new Set(all).size, all.length, `${l}: one card id twice`);
}
// The Qur'an path: every example word shows the rule its lesson teaches.
const { read: book, notes } = await load('quran/read'), { lemmas, ayahs: extra, same, total } = await load('quran/words'), { quranWords } = await load('quranVocab');
const at = (s, a, w) => book.find((x) => x[0] === s)?.[1][a - 1]?.[1][w - 1], seen = (x) => `${notes[x[1]]} | ${lemmas[x[2]]?.[2] ?? ''} | ${lemmas[x[2]]?.[1] ?? ''}`;
for (const n of nahv) {
  for (const r of n.refs) assert.ok(at(...r) || surahs.find((x) => x.id === r[0])?.ayahs.find((x) => x.n === r[1])?.words[r[2] - 1], `${n.id} ${r}`);
  if (n.find) assert.ok(n.ask && n.refs.filter((r) => n.find.test(seen(at(...r)))).length >= 1 && book.flatMap(([, ay]) => ay.flatMap(([, ws]) => ws)).filter((x) => n.find.test(seen(x))).length >= 10, `${n.id}: no such words`);
}
const far = new Map(fs.readdirSync('public/quran').map((f) => [Number(f.slice(0, -5)), JSON.parse(fs.readFileSync(`public/quran/${f}`, 'utf8'))]));
for (const [f, g, , , s, a, w] of lemmas) if (f && far.has(s) && !extra[`${s}:${a}`]) assert.ok(g && far.get(s).ayahs[a - 1][1][w - 1][0] === f, `${s}:${a}:${w} ${f}`); else if (f) { assert.ok(g && (extra[`${s}:${a}`] ? extra[`${s}:${a}`][0].split(' ')[w - 1] : at(s, a, w)?.[0]) === f, `${s}:${a}:${w} ${f}`); }
for (const [, ay] of book) for (const [uz, ws] of ay) { assert.ok(uz.length > 2 && !/[()\u0400-\u04ff]/.test(uz), uz); for (const x of ws) assert.ok(notes[x[1]] !== undefined && x.slice(2).every((i) => lemmas[i][0])); }
// The whole Qur'an can be read word by word: 114 surahs, 6236 ayahs, 77429 words, each with a meaning or a grammar note.
assert.equal(book.length + far.size, 114);
const words = [...book.flatMap(([, ay]) => ay.map(([uz, ws]) => [uz, ws, notes])), ...[...far.values()].flatMap((x) => x.ayahs.map(([uz, ws]) => [uz, ws, x.notes]))];
assert.equal(words.length, 6236); assert.equal(words.reduce((n, x) => n + x[1].length, 0), 77429);
for (const [uz, ws, ns] of words) { assert.ok(uz.length > 1 && !/[()\u0400-\u04ff]/.test(uz), uz); for (const [w, n, ...ids] of ws) assert.ok(w && ns[n] && ids.every((i) => lemmas[i][1] && lemmas[i][1] !== '-'), w); }
// The Qur'an path teaches the surahs of the reader once, from first ayah to last, and every grammar lesson before it is drilled again.
const { arUnits, wordsByUnit } = await load('quran/units'), seenIn = new Map(), taught = new Set();
for (const u of arUnits) {
  for (const [s, a, b] of u.parts) { assert.equal(a, (seenIn.get(s) ?? 0) + 1, `${u.id} ${s}:${a}`); assert.ok(b <= book.find((x) => x[0] === s)[1].length, u.id); seenIn.set(s, b); }
  assert.ok(u.nahv.length === 1 ? !taught.has(u.nahv[0]) : u.nahv.length === 2 && u.nahv.every((x) => taught.has(x)), `${u.id} ${u.nahv}`);
  for (const x of u.nahv) { const r = nahv.find((y) => y.id === x); assert.ok(r && (r.level ?? 'A1') <= u.level, `${u.id} ${x}`); taught.add(x); }
  assert.equal(u.qs.length, 2); for (const q of u.qs) assert.equal(new Set(q).size, 4, u.id); assert.ok(u.can && u.intro && u.think && u.pic, u.id);
}
for (const [s, ay] of book) assert.equal(seenIn.get(s), ay.length, `surah ${s} is not finished`);
assert.equal(taught.size, nahv.length, 'every grammar lesson is on the path'); assert.equal(new Set(arUnits.map((u) => u.title)).size, arUnits.length);
const fresh = wordsByUnit(new Map(book)); for (const u of arUnits) assert.ok(fresh[u.id].length >= 3, `${u.id}: ${fresh[u.id].length} new words`);
console.log(`Qur'an path: ${arUnits.length} lessons, ${Object.values(fresh).flat().length} words`);
// The eight reading levels: enough words for a lesson, each readable by its rule, and the next level after two passed sittings.
const { LEVELS, fitsLevel, drillScore, advance, place, SHORT_SURAHS } = await import('../src/lib/levels.ts'), { latin } = await load('quran/latin');
const amma = book.filter(([s]) => s === 1 || s > 77); for (const [s, ay] of amma) ay.forEach(([, ws], a) => assert.equal(latin[`${s}:${a + 1}`].split(' ').length, ws.length, `${s}:${a + 1}`));
const juz = [...new Set(amma.flatMap(([, ay]) => ay.flatMap(([, ws]) => ws.map((w) => w[0]))))];
LEVELS.forEach((l, i) => { const n = i === 7 ? SHORT_SURAHS.length : juz.filter((w) => fitsLevel(i + 1, w)).length; assert.ok(i === 7 || (n >= l.count + 17 && fitsLevel(i + 1, l.ex)), `${l.name}: ${n}`); });
assert.ok(!fitsLevel(1, 'قُلْ') && !fitsLevel(2, 'رَبِّ') && !fitsLevel(3, 'ٱللَّهِ') && !fitsLevel(4, 'رَبِّ'));
assert.deepEqual(drillScore(1, 24, 24, 22, 40000), { r: 36, ok: 92, passed: true }); assert.equal(drillScore(1, 24, 24, 24, 60000).passed, false, 'too slow'); assert.equal(drillScore(1, 24, 24, 20, 40000).passed, false, 'too many mistakes'); assert.equal(drillScore(1, 24, 24, 24, 500), null);
let at1 = advance(place({}), 1, true, ['1|1:1:1'], []); assert.deepEqual(at1, { n: 1, streak: 1, again: ['1|1:1:1'] }); assert.deepEqual(advance(at1, 3, true, [], []), at1, 'practice on another level');
assert.deepEqual(advance(at1, 1, false, [], []).streak, 0); assert.deepEqual(advance(at1, 1, true, [], ['1|1:1:1']), { n: 2, streak: 0, again: [] });
// Tajweed places are read off the letters; the mushaf's own signs, which the code does not look at, must agree in the whole Qur'an.
const { spots, places, fairToFind, lettersOf } = await import('../src/lib/tajweed.ts'), { tajweedRules } = await load('arabicData');
const quran = [...book, ...[...far].map(([s, x]) => [s, x.ayahs])].flatMap(([s, ay]) => ay.map(([, ws], i) => ({ s, a: i + 1, words: ws.map((w) => w[0]) })));
let nuns = 0;
for (const v of quran) {
  const sp = spots(v.words), ls = lettersOf(v.words), id = `${v.s}:${v.a}`;
  ls.forEach((l, i) => {
    const n = ls[i + 1]; if (!n) return;
    if (/[\u064b-\u064d]/.test(l.m)) { const m = ls.find((x) => x.w === l.w + 1); if (m) assert.equal(/[\u06e2\u06ed]/.test(l.m), sp.some((x) => x.w === l.w && x.to === m.w && x.rule === 'iqlab' && x.sign[0] === 'ـ'), `${id} ${l.w}`); return; }
    if (l.c !== 'ن' || /[\u064b-\u0651\u0670]/.test(l.m) || id === '68:1' || id === '75:27') return; // a letter read by name; the reader's silent stop
    const rule = sp.find((x) => x.w === l.w && x.to === n.w && x.sign.startsWith('ن +'))?.rule; nuns++;
    if (!rule) assert.ok(l.m.includes('\u0652') && l.w === n.w && 'وي'.includes(n.c), `${id} ${v.words[l.w]}`); // dunya, bunyan
    else assert.equal(rule === 'iqlab' ? 'm' : rule === 'izhar' ? 'n' : '', l.m.includes('\u06e2') ? 'm' : l.m.includes('\u0652') ? 'n' : '', `${id} ${v.words[l.w]} ${rule}`);
  });
}
const short = quran.filter((v) => v.s === 1 || v.s > 77);
for (const r of tajweedRules) { assert.ok(places(short, r.id).length >= 10, r.id); assert.ok(short.filter((v) => fairToFind(v, r.id)).length >= 8, `${r.id}: too few to find`); for (const e of r.examples) if (r.id !== 'madd') assert.ok(spots(quran.find((v) => v.s === e.surah && v.a === e.ayah).words).some((x) => x.rule === r.id), `${r.id} ${e.surah}:${e.ayah}`); }
// Memorizing: every surah once, a forgotten ayah comes back at once, a known one at least monthly, early recitals change nothing.
const { HIFZ_ORDER, nextRecital, recitalGrade, recitals, hidden } = await import('../src/lib/hifz.ts');
assert.equal(new Set(HIFZ_ORDER).size, 114); assert.deepEqual(HIFZ_ORDER.slice(0, 3), [1, 114, 113]); assert.deepEqual([HIFZ_ORDER[37], HIFZ_ORDER[38], HIFZ_ORDER[113]], [78, 2, 77]);
assert.deepEqual([recitalGrade(0, 5), recitalGrade(1, 5), recitalGrade(1, 2)], [2, 1, 0]);
const learned = nextRecital('114:1', undefined, 2, evening); assert.equal(learned.due, new Date(2026, 0, 6).getTime()); assert.equal(nextRecital('114:1', learned, 2, evening), learned); assert.equal(nextRecital('114:1', learned, 0, evening).reps, 0);
assert.equal(nextRecital('114:1', { ...learned, reps: 5, interval: 28 }, 2, evening + 9e8).interval, 30);
assert.deepEqual(recitals(Object.fromEntries(['114:2', '1:1', '114:1', '114:4'].map((id) => [id, { ...learned, id }])), evening + 864e5).map((x) => x.map((y) => `${y.s}:${y.a}`)), [['1:1'], ['114:1', '114:2'], ['114:4']]);
assert.deepEqual([1, 2, 3, 4].map((k) => hidden(9, k, 4)), [3, 5, 7, 9]); assert.deepEqual([1, 2].map((k) => hidden(2, k, 2)), [1, 2]);
// A teacher's recording: silence cut, loudness evened, nothing kept when nobody spoke.
const { trim, wav, RATE } = await import('../src/lib/wav.ts');
const tone = new Float32Array(RATE * 3).map((_, i) => (i > RATE && i < RATE * 2 ? Math.sin(i / 5) * 0.3 : 0.001)), cut = trim(tone);
assert.ok(Math.abs(cut.length / RATE - 1.3) < 0.01 && Math.abs(Math.max(...cut) - 0.9) < 0.01); assert.equal(trim(new Float32Array(100)), null); assert.equal(wav(cut).size, 44 + cut.length * 2);
console.log(`Tajweed: ${nuns} places with nun agree with the signs of the mushaf`);
for (const id of Object.keys(same)) assert.ok(quranWords.some((w) => w.id === id), id);
// Conversations: every place is reached, has a choice or an ending, and no answer is lost.
const { parseTalks, endings, START } = await load('talks/parse');
for (const l of ['en', 'ru']) {
  const list = parseTalks(l, (await load(`talks/${l}`)).default); assert.equal(list.length, 20);
  for (const x of list) {
    const seen = new Set([START]); for (const p of seen) { assert.ok(x.places[p], `${x.id}: no @${p}`); x.places[p].answers.forEach((a) => seen.add(a.to)); }
    for (const [p, y] of Object.entries(x.places)) { assert.ok(seen.has(p) && y.text && y.uz && (y.end ? !y.answers.length : y.answers.length > 1), `${x.id} @${p}`); y.answers.forEach((a, i) => assert.equal(choose(y.answers.map((b) => b.text), [a.text], l), i, `${x.id}: ${a.text}`)); }
    assert.ok(endings(x).length > 1, x.id);
  }
}
const share = (s, h, l) => compare(s, [h].flat(), l).share;
assert.equal(share("I'm Dilnoza. It's twenty-five dollars.", "i am dill nose a it's $25", 'en'), 1, 'names are not judged, numbers may be digits');
assert.equal(share('Приходи́те в четы́ре часа́, за две ты́сячи.', 'приходите в 4 часа за 2000', 'ru'), 1);
assert.equal(share('Я говорю́ по-ру́сски.', ['я говорит по-русски'], 'ru'), 2 / 3); assert.equal(share('Hello', [], 'en'), 0);
assert.equal(choose(['Red apples, please.', 'Green apples, please.'], ['apples please'], 'en'), -1, 'not clear: she is asked again');
console.log(`Qur'an words cover ${Math.round(lemmas.reduce((n, x) => n + (x[0] ? x[3] : 0), 0) / total * 100)}% of the text`);
console.log(`OK: ${clips.length} voiced items, ${kidWords.length} child words, ${nahv.length} nahv lessons`);
