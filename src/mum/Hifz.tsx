import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { surahs } from '../data/quranSurahs';
import { latin } from '../data/quran/latin';
import { HIFZ_ORDER, hidden, known, recitalGrade, recitals } from '../lib/hifz';
import { loadSurah, NAMES, surahOf } from '../lib/quran';
import { ayahUrl, playAyah, playUrl, playWord, QURAN_CACHE, saveOffline, stopAll } from '../lib/audio';
import { cancelled, cancelRecord, record } from '../lib/recorder';
import { addXp, getState, gradeAyah, mark, patch, useApp } from '../lib/store';
import Shadow from '../components/Shadow';
import { shuffle } from '../components/Practice';
import { SpeakBtn, useT } from '../components/ui';

type A = { s: number; a: number };
const HIDE = 4; // rounds of hiding; a short ayah hides one word a round
const TIMES = 3;
const wordsOf = ({ s, a }: A) => surahOf(s)![a - 1][1].map((w) => w[0]);
const size = (s: number) => surahOf(s)?.length ?? 0;
/** How the ayah is read in Latin letters, where the app has it. */
const readAs = ({ s, a }: A) => surahs.find((x) => x.id === s)?.ayahs.find((x) => x.n === a)?.words.map((w) => w.translit).join(' ') ?? latin[`${s}:${a}`];
/** The surah she is memorizing: her own choice, else the first unfinished one. */
export const hifzSurah = () => { const { step, hifz } = getState(); return step.hifz || (HIFZ_ORDER.find((s) => !size(s) || Array.from({ length: size(s) }, (_, i) => i + 1).some((a) => !known(hifz, s, a))) ?? 1); };
export const nextAyah = (s: number) => { const h = getState().hifz; for (let a = 1; a <= size(s); a++) if (!known(h, s, a)) return a; };

/** Plays ayahs one after another; `stop` also ends a run that is between two sounds. */
function useRecite() {
  const run = useRef(0);
  const [on, setOn] = useState(false);
  const stop = () => { run.current++; stopAll(); setOn(false); };
  const play = async (list: A[], each?: () => void) => { stop(); const me = run.current; setOn(true); for (const x of list) { if (!(await playAyah(x.s, x.a)) || me !== run.current) break; each?.(); } if (me === run.current) setOn(false); };
  useEffect(() => () => { run.current++; stopAll(); }, []);
  return { on, play, stop };
}

/** A word she has to remember: a tap shows it. */
const Hidden = ({ w, show, onShow }: { w: string; show: boolean; onShow: () => void }) => { const t = useT(); return show ? <span className="px-1">{w}</span> : <button aria-label={t("Yashirilgan so'z")} onClick={onShow} className="rounded-lg px-1 bg-emerald-soft text-transparent select-none">{w}</button>; };
const End = ({ a }: { a: number }) => <span className="text-gold text-lg"> ﴿{a.toLocaleString('ar-EG')}﴾</span>;

/** Recites the ayahs with the text hidden, then marks her own mistakes against the text and the reciter. */
function Recite({ list, onDone }: { list: A[]; onDone: (missed: number[]) => void }) {
  const t = useT();
  const [check, setCheck] = useState(false);
  const [bad, setBad] = useState<string[]>([]); // "ayah index:word index": prompted or wrong
  const [rec, setRec] = useState<() => Promise<Blob>>();
  const [mine, setMine] = useState<string>();
  const [err, setErr] = useState(false);
  const r = useRecite(), first = list[0], cue = first.a > 1 ? wordsOf({ s: first.s, a: first.a - 1 }).join(' ') : '';
  useEffect(() => cancelRecord, []);
  useEffect(() => () => { if (mine) URL.revokeObjectURL(mine); }, [mine]);
  const mic = async () => { try { const x = await record(); setErr(false); setRec(() => x); } catch (e) { if (!cancelled(e)) setErr(true); } };
  const open = async () => { if (rec) { const b = await rec(); setRec(undefined); setMine(URL.createObjectURL(b)); } setCheck(true); };
  const flip = (id: string) => setBad((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));
  return (
    <div className="card space-y-4">
      <div><b>{t(NAMES[first.s][0])}, {first.a}{list.length > 1 && `-${first.a + list.length - 1}`}-{t('oyat')}</b>{!check && cue && <p className="text-sm text-ink/70">{t('Oldingi oyat')}: <span className="ar text-xl">{cue}</span></p>}</div>
      <p className="text-sm">{t(check ? "Adashgan yoki unutgan so'zlaringizni bosib belgilang. Bosilgan so'zni qori o'qib beradi." : "Yoddan ovoz chiqarib o'qing. Esingizdan chiqqan so'zni bosing, u ochiladi va xato deb belgilanadi.")}</p>
      <p className="ar ar-lg flex flex-wrap gap-x-2">{list.flatMap((x, i) => [...wordsOf(x).map((w, k) => { const id = `${i}:${k}`; return check
        ? <button key={id} aria-pressed={bad.includes(id)} className={`rounded-lg px-1 ${bad.includes(id) ? 'bg-red-100 text-red-800' : 'hover:bg-emerald-soft'}`} onClick={() => { if (!bad.includes(id)) { r.stop(); void playWord(x.s, x.a, k + 1); } flip(id); }}>{w}</button>
        : <Hidden key={id} w={w} show={bad.includes(id)} onShow={() => flip(id)} />; }), <End key={`e${i}`} a={x.a} />])}</p>
      {err && <p role="alert" className="text-sm text-red-700">{t("Mikrofonga ruxsat berilmadi. Yozmasdan ham davom etishingiz mumkin.")}</p>}
      {!check ? <div className="flex gap-2 flex-wrap">{rec ? <span role="status" className="self-center text-red-700 font-semibold">● {t('Yozilmoqda')}</span> : <button className="btn-ghost" onClick={() => void mic()}>🎤 {t("O'zimni yozib olish")}</button>}<button className="btn flex-1" onClick={() => void open()}>{t("O'qidim, tekshiraman")}</button></div>
        : <div className="flex gap-2 flex-wrap">{mine && <button className="btn-ghost" onClick={() => { r.stop(); void playUrl(mine); }}>▶️ {t("O'zimni eshitish")}</button>}<button className="btn-ghost" onClick={() => (r.on ? r.stop() : void r.play(list))}>{r.on ? `⏹ ${t("To'xtatish")}` : `🔊 ${t('Qoridan tekshirish')}`}</button><button className="btn flex-1" onClick={() => { r.stop(); onDone(list.map((_, i) => bad.filter((b) => b.startsWith(`${i}:`)).length)); }}>{bad.length ? `${t('Xatolar')}: ${bad.length}. ${t('Davom etish')}` : t("Xato yo'q. Davom etish")}</button></div>}
    </div>
  );
}
const grade = (list: A[], missed: number[]) => list.map((x, i) => { const q = recitalGrade(missed[i], wordsOf(x).length); gradeAyah(`${x.s}:${x.a}`, q); return q; });

/** Words disappear a few at a time until she says the whole ayah without the text. */
function Hide({ x, onDone }: { x: A; onDone: () => void }) {
  const t = useT();
  const words = wordsOf(x), rounds = Math.min(HIDE, words.length);
  const [order] = useState(() => shuffle(words.map((_, i) => i)));
  const [k, setK] = useState(1);
  const [seen, setSeen] = useState<number[]>([]);
  const off = order.slice(0, hidden(words.length, k, rounds));
  const go = (n: number) => { stopAll(); setSeen([]); setK(n); };
  return (
    <>
      <div className="card space-y-4"><div className="flex justify-between items-center"><span className="text-sm text-ink/60">{k} / {rounds}</span><SpeakBtn small slow={false} onPlay={() => void playAyah(x.s, x.a)} /></div>
        <p className="text-sm">{t("Oyatni to'liq, ovoz chiqarib o'qing, yashirilgan so'zlarni ham. Esingizga kelmasa, so'zni bosing.")}</p>
        <p className="ar ar-lg flex flex-wrap gap-x-2">{words.map((w, i) => <Hidden key={i} w={w} show={!off.includes(i) || seen.includes(i)} onShow={() => { setSeen([...seen, i]); void playWord(x.s, x.a, i + 1); }} />)}</p></div>
      <div className="flex gap-2">{k > 1 && <button className="btn-ghost" onClick={() => go(k - 1)}>{t('Osonroq')}</button>}<button className="btn flex-1 !py-4" onClick={() => (seen.length ? go(k) : k < rounds ? go(k + 1) : onDone())}>{t(seen.length ? 'Shu bosqichni qaytaraman' : k < rounds ? "Aytdim, yana so'z yashiring" : 'Aytdim, endi yoddan')}</button></div>
    </>
  );
}

const STEPS = ['Tinglang', 'Qori ortidan qaytaring', "So'zlar yashirinadi", 'Yoddan'];
/** One new ayah: hear it, repeat it, lose the text word by word, recite it joined to the ayah before. */
function Learn({ x, onExit, onNext }: { x: A; onExit: () => void; onNext?: () => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [heard, setHeard] = useState(0);
  const [again, setAgain] = useState(false);
  const [over, setOver] = useState(false);
  const [list] = useState<A[]>(() => (x.a > 1 && known(getState().hifz, x.s, x.a - 1) ? [{ s: x.s, a: x.a - 1 }, x] : [x]));
  const r = useRecite(), text = wordsOf(x).join(' '), uz = surahOf(x.s)![x.a - 1][0], as = readAs(x);
  const go = (k: number) => { r.stop(); setI(k); window.scrollTo(0, 0); };
  const done = (missed: number[]) => {
    const mine = missed[missed.length - 1];
    if (recitalGrade(mine, wordsOf(x).length) === 0) { setAgain(true); go(2); return; } // not known yet: nothing is saved
    grade(list, missed); addXp(10); mark('hifz'); confetti({ particleCount: 80, spread: 70, disableForReducedMotion: true }); setOver(true);
  };
  if (over) return <div className="card text-center space-y-3" role="status"><p className="text-6xl">🌟</p><h2 className="text-xl font-bold">{t(NAMES[x.s][0])}, {x.a}-{t('oyat yod olindi!')}</h2><p>{t("Ertaga uni yoddan so'raymiz, keyin orasi asta-sekin uzayadi. Bugun namozda o'qing: shunda mustahkam qoladi.")}</p>{onNext && <button className="btn w-full !py-4" onClick={onNext}>{t('Keyingi oyat')}</button>}<button className="btn-ghost w-full" onClick={onExit}>{t('Bugunga yetarli')}</button></div>;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3"><button className="btn-ghost" onClick={onExit}>← {t('Yod olish')}</button><b>{t(NAMES[x.s][0])}, {x.a}-{t('oyat')}</b></div>
      <div className="flex gap-1" role="group" aria-label={t('Bosqichlar')}>{STEPS.map((n, k) => <button key={n} aria-label={`${k + 1}. ${t(n)}`} aria-current={k === i ? 'step' : undefined} onClick={() => go(k)} className={`flex-1 h-8 rounded-lg text-xs font-bold ${k === i ? 'bg-emerald text-white' : 'bg-emerald-soft text-emerald'}`}>{k + 1}</button>)}</div>
      <h2 className="font-bold text-lg">{i + 1}. {t(STEPS[i])}</h2>
      {again && i === 2 && <p role="status" className="card bg-gold-soft border-gold">{t("Oyat hali mustahkam emas, bu oddiy hol. Yana bir marta yashirib o'qing.")}</p>}
      {i === 0 && <><div className="card space-y-3 text-center"><p className="ar ar-lg">{text}</p>{as && <p className="text-emerald" lang="ar-Latn">{as}</p>}<p>{t(uz)}</p>
        <div className="flex justify-center gap-2 flex-wrap"><button className="btn text-lg" onClick={() => (r.on ? r.stop() : void r.play(Array<A>(TIMES).fill(x), () => setHeard((n) => n + 1)))}>{r.on ? `⏹ ${t("To'xtatish")}` : `🔊 ${TIMES} ${t('marta tinglash')}`}</button><button className="btn-ghost" onClick={() => { r.stop(); void playAyah(x.s, x.a, 0.75); }}>🐢 {t('Sekin')}</button></div>
        <p className="text-sm text-ink/60" role="status">{t('Tinglandi')}: {heard}</p></div><button className={`${heard ? 'btn' : 'btn-ghost'} w-full !py-4`} onClick={() => go(1)}>{t('Davom etish')}</button></>}
      {i === 1 && <><div className="card space-y-3"><p className="text-sm text-ink/70">{t("Qoridan keyin besh marta qaytaring. Bir marta yozib, solishtiring.")}</p><Shadow src={text} uz={uz} recite={(rate) => playAyah(x.s, x.a, rate)} /></div><button className="btn w-full !py-4" onClick={() => go(2)}>{t('Davom etish')}</button></>}
      {i === 2 && <Hide x={x} onDone={() => go(3)} />}
      {i === 3 && <>{list.length > 1 && <p className="text-sm text-ink/70">{t("Yangi oyatni oldingisiga ulab o'qing.")}</p>}<Recite list={list} onDone={done} /></>}
    </div>
  );
}

/** Recites groups of ayahs one after another and tells which ones slipped. */
function Session({ runs, onExit, onLearn }: { runs: A[][]; onExit: () => void; onLearn: (x: A) => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [lost, setLost] = useState<A[]>([]);
  const total = runs.flat().length;
  const done = (missed: number[]) => { const q = grade(runs[i], missed); setLost((l) => [...l, ...runs[i].filter((_, k) => q[k] === 0)]); addXp(3 * q.filter((n) => n > 0).length); if (i + 1 === runs.length) mark('hifz'); window.scrollTo(0, 0); setI(i + 1); };
  if (i < runs.length) return <div className="space-y-3"><div className="flex items-center gap-3"><button className="btn-ghost" onClick={onExit}>← {t('Yod olish')}</button><span>{i + 1} / {runs.length}</span></div><Recite key={i} list={runs[i]} onDone={done} /></div>;
  return <div className="card text-center space-y-3" role="status"><p className="text-4xl font-bold text-emerald">{total - lost.length} / {total}</p><p>{t(lost.length ? "Bu oyatlar bo'shab qolgan. Ularni yana yashirib mashq qiling:" : 'Barakalla! Hammasi esingizda.')}</p>{lost.map((x) => <button key={`${x.s}:${x.a}`} className="btn w-full" onClick={() => onLearn(x)}>{t(NAMES[x.s][0])}, {x.a}-{t('oyat')}</button>)}<button className="btn-ghost w-full" onClick={onExit}>{t('Tugatish')}</button></div>;
}

/** Memorizing the Qur'an: new ayahs step by step, and the known ones before they fade. */
export default function Hifz() {
  const t = useT();
  const { hifz } = useApp();
  const [s, setS] = useState(hifzSurah);
  const [learn, setLearn] = useState<A>();
  const [runs, setRuns] = useState<A[][]>();
  const [, setHere] = useState(0);
  const [lost, setLost] = useState(false);
  const [prog, setProg] = useState('');
  const r = useRecite(), latest = useRef(s);
  latest.current = s;
  const get = () => { setLost(false); void loadSurah(s).then((ok) => { if (ok) setHere((n) => n + 1); else if (latest.current === s) setLost(true); }); };
  useEffect(() => { if (!surahOf(s)) get(); else setLost(false); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  const choose = (x: number) => { r.stop(); setProg(''); patch({ step: { ...getState().step, hifz: x } }); setS(x); };
  const open = (x: A) => { r.stop(); setRuns(undefined); setLearn(x); window.scrollTo(0, 0); };
  const exit = () => { setLearn(undefined); setRuns(undefined); };
  const due = recitals(hifz), n = size(s), next = nextAyah(s), all = Array.from({ length: n }, (_, i) => ({ s, a: i + 1 })), mine = Object.values(hifz).filter((c) => c.reps > 0).length;
  const review = async () => { r.stop(); setLost(false); for (const x of new Set(due.map((d) => d[0].s))) if (!(await loadSurah(x))) { setLost(true); return; } setRuns(due); };
  const save = async () => { try { const bad = await saveOffline(QURAN_CACHE, all.map((x) => ayahUrl(x.s, x.a)), (d, m) => setProg(`${d} / ${m}`)); setProg(bad ? `${bad} ta oyat yuklanmadi. Internetni tekshirib, qayta bosing.` : 'Internetsiz ham eshitiladi ✓'); } catch { setProg("Bu brauzerda oflayn saqlash ishlamaydi."); } };
  if (learn) return <Learn key={`${learn.s}:${learn.a}`} x={learn} onExit={exit} onNext={(() => { const a = nextAyah(learn.s); return a && a !== learn.a ? () => open({ s: learn.s, a }) : undefined; })()} />;
  if (runs) return <Session runs={runs} onExit={exit} onLearn={open} />;
  const after = HIFZ_ORDER[HIFZ_ORDER.indexOf(s) + 1];
  return (
    <div className="space-y-4">
      <div className="card space-y-3"><div className="flex justify-between"><b>🤲 {t('Yod olingan oyatlar')}: {mine}</b><span>{t('Bugun takrorlash')}: {due.flat().length}</span></div>
        {due.length > 0 && <button className="btn w-full !py-4 text-lg" onClick={() => void review()}>{t("Avval takrorlash")}: {due.flat().length} {t('oyat')}</button>}
        {next && <button className={`${due.length ? 'btn-ghost' : 'btn text-lg'} w-full !py-4`} onClick={() => open({ s, a: next })}>{t('Yangi oyat')}: {t(NAMES[s][0])}, {next}-{t('oyat')}</button>}
        {n > 0 && !next && <><p className="font-bold text-emerald">🏅 {t(NAMES[s][0])} {t('surasi yod olingan!')}</p>{after && <button className="btn w-full" onClick={() => choose(after)}>{t('Keyingi sura')}: {t(NAMES[after][0])}</button>}</>}
        <p className="text-sm text-ink/70">{t("Kuniga bitta oyat yetarli. Ustozga yoki yaqiningizga ham o'qib bering: ilova xatoni o'zi eshitmaydi.")}</p></div>
      <label className="block text-sm">{t('Sura')}<select className="block w-full border rounded-xl px-3 py-2 text-base bg-white" value={s} onChange={(e) => choose(Number(e.target.value))}>{HIFZ_ORDER.map((x) => <option key={x} value={x}>{x}. {t(NAMES[x][0])}</option>)}</select></label>
      {lost && <div role="alert" className="card text-center space-y-2"><p>{t("Bu sura hali yuklanmagan. Internetni yoqib, qayta urinib ko'ring.")}</p><button className="btn" onClick={get}>{t('Qayta urinish')}</button></div>}
      {n > 0 ? <div className="card space-y-3"><h2 className="ar text-3xl text-center">{NAMES[s][1]}</h2>
        <div className="flex flex-wrap gap-2" dir="rtl">{all.map(({ a }) => { const c = hifz[`${s}:${a}`], ok = known(hifz, s, a); return <button key={a} aria-label={`${a}-${t('oyat')}${ok ? `, ${t('yod olingan')}` : c ? `, ${t("bo'shab qolgan")}` : ''}`} onClick={() => open({ s, a })} className={`w-11 h-11 rounded-full border font-semibold ${ok ? 'bg-emerald text-white border-emerald' : c ? 'bg-gold-soft border-gold' : 'bg-white border-emerald/30 text-emerald'}`}>{a}</button>; })}</div>
        <div className="flex gap-2 flex-wrap"><button className="btn-ghost" onClick={() => (r.on ? r.stop() : void r.play(all))}>{r.on ? `⏹ ${t("To'xtatish")}` : `🔊 ${t('Surani tinglash')}`}</button>{!next && n > 1 && <button className="btn-ghost" onClick={() => { r.stop(); setRuns([all]); }}>{t("Butun surani yoddan o'qish")}</button>}{!window.NURI_AUDIO && <button className="btn-ghost" onClick={() => void save()}>⬇️ {t('Internetsiz tinglash uchun saqlash')}</button>}</div>
        {prog && <p role="status" className="text-sm text-emerald">{t(prog)}</p>}</div> : !lost && <p role="status" className="card text-center">{t('Yuklanmoqda...')}</p>}
    </div>
  );
}
