import { useMemo, useRef, useState, type ReactNode } from 'react';
import { arUnits, type ArUnit } from '../data/quran/units';
import { arSteps } from '../data/letterSteps';
import { nahv } from '../data/nahv';
import { cardFor, lessonWords, surahOf } from '../lib/quran';
import { HALF } from '../lib/path';
import { cardOf, LEVELS, playCard, trackName, type Card } from '../lib/cards';
import { playAyah, stopAll } from '../lib/audio';
import { addCard, getState, mark, patch, toggleIn, useApp } from '../lib/store';
import Choice, { type Item } from '../components/Choice';
import Shadow from '../components/Shadow';
import TileBuilder from '../components/TileBuilder';
import { shuffle } from '../components/Practice';
import { nextAr } from '../components/Steps';
import { unitTask } from '../lib/speedTasks';
import { useT } from '../components/ui';
import { Lesson, LevelExam, LevelList } from './Lesson';
import { RuleView, ruleItems } from './Nahv';
import { AyahCard, markSurah, Meter, Source, Timed } from './Reader';

const AR_STEPS = ['Tinglang', "Yangi so'zlar", 'Qoida', "So'zma-so'z o'qing", "Ma'nosini toping", 'Oyatni tuzing', "Qori ortidan o'qing", "O'z so'zingiz bilan"];
export const nextArUnit = (read: string[]) => arUnits.find((u) => !read.includes(u.id));
interface A { s: number; a: number; ar: string; uz: string; n: number }
const ayahsOf = (u: ArUnit): A[] => u.parts.flatMap(([s, from, to]) => surahOf(s)!.slice(from - 1, to).map(([uz, ws], k) => ({ s, a: from + k, uz, ar: ws.map((w) => w[0]).join(' '), n: ws.length })));
const cardsOf = (u: ArUnit) => lessonWords[u.id].map((i) => cardOf(cardFor(i))!);
const other = (pool: string[], not: string) => shuffle([...new Set(pool)].filter((x) => x !== not)).slice(0, 3);
const wordItem = (c: Card, pool: Card[]): Item => ({ q: <span className="ar text-3xl">{c.front}</span>, uz: true, o: [c.back, ...other(pool.map((x) => x.back), c.back)], play: () => void playCard(c) });
const ayahItem = (x: A, pool: A[]): Item => ({ q: <span className="ar text-2xl">{x.ar}</span>, uz: true, o: [x.uz, ...other(pool.map((y) => y.uz), x.uz).slice(0, 2)], play: () => void playAyah(x.s, x.a) });
/** The easiest ayahs to work with, in the order of the surah. */
const easy = (list: A[], max: number, count: number) => { const few = list.filter((x, k) => x.n >= 3 && x.n <= max && list.findIndex((y) => y.ar === x.ar) === k).sort((p, q) => p.n - q.n).slice(0, count); return list.filter((x) => few.includes(x)); };

function ArLesson({ u, onExit, onNext }: { u: ArUnit; onExit: () => void; onNext: () => void }) {
  const t = useT();
  const s = useApp();
  const [n, setN] = useState(0);
  const [at, setAt] = useState(-1);
  const [heard, setHeard] = useState(false);
  const [ok, setOk] = useState(false);
  const [open, setOpen] = useState(false);
  const run = useRef(0);
  const list = useMemo(() => ayahsOf(u), [u]), cards = useMemo(() => cardsOf(u), [u]);
  const before = useMemo(() => arUnits.slice(Math.max(0, u.n - 3), u.n), [u]); // this lesson and the two before it, for wrong answers
  const pool = useMemo(() => before.flatMap(cardsOf), [before]), build = useMemo(() => easy(list, 10, 3), [list]);
  const aloud = useMemo(() => easy(list, 14, 4), [list]);
  const meaning = useMemo((): Item[] => { const all = before.flatMap(ayahsOf); return [...shuffle(easy(list, 25, 99)).slice(0, 3).map((x) => ayahItem(x, all)), ...u.qs.map(([q, ...o]) => ({ q: t(q), o, uz: true }))]; }, [u]); // eslint-disable-line react-hooks/exhaustive-deps
  const stop = () => { run.current++; setAt(-1); stopAll(); };
  const all = async (rate: number) => { stop(); const me = run.current; for (const [k, x] of list.entries()) { setAt(k); if (!(await playAyah(x.s, x.a, rate)) || me !== run.current) break; } if (me === run.current) { setAt(-1); setHeard(true); } };
  const onDone = (i: number) => {
    if (i === 1) for (const c of cards) addCard({ id: c.id, track: 'ar' });
    if (i === 2) for (const id of u.nahv) if (!getState().read.includes('nahv:' + id)) toggleIn('read', 'nahv:' + id);
    if (i + 1 === HALF || i + 1 === AR_STEPS.length) mark('quran');
    if (i + 1 === AR_STEPS.length) for (const [x] of u.parts) if (arUnits.every((y) => y === u || !y.parts.some((p) => p[0] === x) || getState().read.includes(y.id))) markSurah(x);
  };
  const player = <><div className="flex justify-center gap-2 flex-wrap"><button className="btn text-lg" onClick={() => void all(1)}>🔊 {t('Tinglash')}</button><button className="btn-ghost" onClick={() => void all(0.8)}>🐢 {t('Sekin')}</button>{at >= 0 && <button className="btn-ghost" onClick={stop}>⏹ {t("To'xtatish")}</button>}</div>{at >= 0 && <p className="text-sm text-ink/60 text-center" role="status">{at + 1} / {list.length}</p>}</>;
  return (
    <Lesson u={u} name="Dars" steps={AR_STEPS} words={cards.length} stop={stop} onDone={onDone} onGo={() => { setN(0); setOk(false); setOpen(false); }} onExit={onExit} onNext={onNext} next={arUnits[u.n]}>{(i, done) => { const next = (label = 'Davom etish') => <button className="btn w-full !py-4" onClick={done}>{t(label)}</button>; return <>
      {i === 0 && <><div className="card text-center space-y-4"><p className="text-7xl">{u.pic}</p><p>{t(u.intro)}</p><p className="text-sm text-ink/70">{t("Hozir faqat tinglang. Tanish so'z eshitilsa, barmoq buking.")}</p>{player}</div>{heard || s.step[u.id] ? next() : <button className="btn-ghost w-full" onClick={done}>{t("Ovozsiz davom etish")}</button>}</>}

      {i === 1 && <><p className="text-sm text-ink/70">{t("Eng ko'p uchraydigan yangi so'zlar. Har birini eshiting va qaytaring.")}</p><div className="card divide-y">{cards.map((c) => <button key={c.id} className="w-full py-1 flex items-center justify-between gap-3 text-left" onClick={() => void playCard(c)}><span><span className="ar text-3xl">{c.front}</span> — {t(c.back)}</span><span aria-hidden>🔊</span></button>)}</div>
        {n === 0 ? <button className="btn w-full" onClick={() => setN(1)}>{t("Tekshirib ko'raman")}</button> : <Choice key={u.id} items={shuffle(cards).slice(0, 6).map((c) => wordItem(c, pool))} onDone={done} />}</>}

      {i === 2 && <>{u.nahv.length > 1 && <p className="text-sm text-ink/70">{t("Takrorlash darsi: ikki tanish qoida.")}</p>}{u.nahv.map((id) => <RuleView key={id} n={nahv.find((x) => x.id === id)!} />)}{next('Tushundim')}</>}

      {i === 3 && <><p className="text-sm text-ink/70">{t("Avval o'zingiz o'qing, so'zni bosib ma'nosini bilib oling, keyin tarjimani oching.")}</p>{list.map((x) => <AyahCard key={`${x.s}:${x.a}`} s={x.s} a={x.a} />)}<Source />{next("O'qib chiqdim")}</>}

      {i === 4 && <Choice key="m" items={meaning} onDone={done} />}

      {i === 5 && (build.length ? <><div className="card space-y-3"><p className="text-sm text-ink/60">{n + 1} / {build.length}</p><button className="btn-ghost" onClick={() => void playAyah(build[n].s, build[n].a)}>🔊 {t('Tinglash')}</button><TileBuilder key={n} ar task={{ uz: build[n].uz, answer: build[n].ar.split(' ') }} onResult={(x) => { if (x) setOk(true); }} /></div>
        {ok ? (n + 1 < build.length ? <button className="btn w-full" onClick={() => { setN(n + 1); setOk(false); }}>{t('Keyingi')}</button> : next()) : <button className="btn-ghost w-full" onClick={() => (n + 1 < build.length ? setN(n + 1) : done())}>{t("O'tkazib yuborish")}</button>}</> : <><p className="card">{t("Bu darsdagi oyatlar uzun. Ularni yana bir marta tinglab, ko'zingiz bilan kuzating.")}</p>{list.slice(0, 3).map((x) => <AyahCard key={x.a} s={x.s} a={x.a} />)}{next()}</>)}

      {i === 6 && <Timed make={() => unitTask(u)} />}
      {i === 6 && (aloud.length ? <><p className="text-sm text-ink/70">{t("Qorini eshiting, ortidan o'qing, keyin yozib solishtiring. Yozuv hech qayerga yuborilmaydi.")}</p><div className="card"><Shadow key={n} src={aloud[n].ar} uz={aloud[n].uz} recite={(rate) => playAyah(aloud[n].s, aloud[n].a, rate)} /></div>{n + 1 < aloud.length ? <button className="btn w-full" onClick={() => setN(n + 1)}>{t('Keyingi')} ({n + 1} / {aloud.length})</button> : next()}</> : <><p className="card">{t("Qori bilan birga, past ovozda butun parchani o'qing.")}</p>{player}{next()}</>)}

      {i === 7 && <><div className="card space-y-2"><h3 className="font-bold">✍️ {t("Bu oyatlar nima haqida? 2-3 gap yozing")}</h3><p>💭 {t(u.think)}</p><textarea aria-label={t('Javobingiz')} rows={5} className="w-full border rounded-xl p-3" value={s.notes[u.id] ?? ''} onChange={(e) => patch({ notes: { ...getState().notes, [u.id]: e.target.value } })} />
        <button className="btn-ghost" onClick={() => setOpen(!open)}>{open ? t('Tarjimani yopish') : t('Tarjima bilan solishtirish')}</button>{open && <div className="bg-gold-soft rounded-xl p-3 text-sm space-y-1">{list.map((x) => <p key={`${x.s}:${x.a}`}><b>{x.s}:{x.a}</b> {t(x.uz)}</p>)}</div>}
        <p className="text-xs text-ink/60">{t("Bu shaxsiy mulohaza. Oyatning tafsiri va hukmini kitobdan yoki ustozdan o'rganing.")}</p></div>{next('Darsni tugatish')}</>}
    </>; }}</Lesson>
  );
}

const examOf = (lv: string, t: (s: string) => string): Item[] => {
  const us = arUnits.filter((u) => u.level === lv), cs = us.flatMap(cardsOf), as = us.flatMap(ayahsOf);
  const rules = shuffle(nahv.filter((x) => x.find && us.some((u) => u.nahv.includes(x.id)))).slice(0, 6).flatMap((x) => ruleItems(x, 1, t));
  return [...shuffle(easy(as, 20, 999)).slice(0, 6).map((x) => ayahItem(x, as)), ...rules, ...shuffle(cs).slice(0, 14 - rules.length).map((c) => wordItem(c, cs))];
};

/** From the first letter to long surahs: one path for the Arabic of the Qur'an. */
export default function QuranPath({ go, tabs }: { go: (id: string) => void; tabs?: ReactNode }) {
  const t = useT();
  const s = useApp();
  const [u, setU] = useState<ArUnit>();
  const [exam, setExam] = useState<string>();
  if (u) return <ArLesson key={u.id} u={u} onExit={() => setU(undefined)} onNext={() => setU(arUnits[u.n])} />;
  if (exam) return <LevelExam track="ar" title={trackName.ar} lv={exam} units={arUnits} make={() => examOf(exam, t)} onExit={() => setExam(undefined)} />;
  const letter = nextAr(), next = nextArUnit(s.read), a0 = arSteps.filter((x) => s.read.includes('ar0:' + x.id)).length, count = a0 + arUnits.filter((x) => s.read.includes(x.id)).length;
  return (
    <div className="space-y-4">
      {tabs}
      <div className="card space-y-3"><div className="flex justify-between"><b>🕋 {t("Qur'on yo'li")}</b><span>{count} / {arSteps.length + arUnits.length}</span></div><p className="text-sm text-ink/70">{t("Harflardan boshlab Yusuf va Kahf suralarigacha. Har darsda haqiqiy oyatlar: tinglaysiz, so'zma-so'z o'qiysiz, qoidasini bilasiz va ma'nosini o'zingiz aytasiz.")}</p>
        {letter ? <button className="btn w-full !py-4 text-lg" onClick={() => go('letters')}>🌱 {t('Boshlash')}: {letter.id}. {t(letter.title)}</button>
          : next ? <button className="btn w-full !py-4 text-lg" onClick={() => setU(next)}>{next.pic} {s.step[next.id] ? t('Davom ettirish') : t('Boshlash')}: {next.n}. {t(next.title)}</button>
            : <button className="btn w-full !py-4" onClick={() => go('quran')}>📖 {t("Yo'l tugadi! Endi butun Qur'onni o'qing: 114 sura")}</button>}
        {letter && <p className="text-sm text-ink/70">{t("Harflarni allaqachon bilasizmi? Pastdan istalgan darsni oching.")}</p>}
      </div>
      <Meter />
      <details className="card" open={!!letter}><summary className="font-bold cursor-pointer"><span className="text-gold mr-2">{LEVELS[0]}</span>{a0} / {arSteps.length} · {t("Harflar va o'qish")}</summary><ul className="mt-2 divide-y">{arSteps.map((x) => <li key={x.id}><button className={`w-full text-left py-2 flex gap-3 ${x === letter ? 'bg-gold-soft rounded-xl px-2' : ''}`} onClick={() => go('letters')}><b className="flex-1">{x.id}. {t(x.title)}</b>{s.read.includes('ar0:' + x.id) && '✅'}</button></li>)}</ul></details>
      <LevelList track="ar" units={arUnits} next={letter ? undefined : next} steps={AR_STEPS.length} onOpen={setU} onExam={setExam} />
      <p className="text-sm text-ink/70">{t("Bu yo'l Qur'on matnini o'qib tushunishga olib boradi. So'zlashuv arabchasi yoki tafsir ilmi o'rnini bosmaydi: ustoz bilan birga yuring.")}</p>
    </div>
  );
}
