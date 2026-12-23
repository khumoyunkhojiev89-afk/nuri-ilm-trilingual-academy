import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { playAyah, stopAll } from '../lib/audio';
import { ACCURATE, fast, goal, juzMinutes, pace, score, UNIT } from '../lib/speed';
import type { SpeedTask } from '../lib/speedTasks';
import { addXp, getState, mark, patch, today } from '../lib/store';
import { useT } from './ui';

const ROUNDS = 3; // readings of one text in one sitting
type Phase = 'ready' | 'read' | 'mark' | 'result' | 'pace';
/** Read aloud against the clock, mark the mistakes, follow the moving focus a little faster, read again. */
export default function SpeedCoach({ task }: { task: SpeedTask }) {
  const t = useT();
  const [phase, setPhase] = useState<Phase>('ready');
  const [items, setItems] = useState(task.make);
  const [bad, setBad] = useState<number[]>([]);
  const [ms, setMs] = useState(0);
  const [at, setAt] = useState(0); // the item in focus during the drill
  const [mine, setMine] = useState<{ r: number; ok: number }[]>([]); // the readings of this sitting
  const [note, setNote] = useState('');
  const [record, setRecord] = useState(false);
  const from = useRef(0), run = useRef(0);
  const last = mine[mine.length - 1], aim = last && goal(task.k, last.r, last.ok), unit = t(UNIT[task.k]);
  const quiet = () => { run.current++; stopAll(); };
  useEffect(() => () => { run.current++; stopAll(); }, []);

  // While she reads she does not touch the phone: keep the screen on, and drop the timing if she leaves the app.
  useEffect(() => {
    if (phase !== 'read' && phase !== 'pace') return;
    let lock: WakeLockSentinel | undefined, over = false;
    navigator.wakeLock?.request('screen').then((x) => { if (over) void x.release(); else lock = x; }).catch(() => undefined);
    const left = () => { if (document.hidden) { setPhase(mine.length ? 'result' : 'ready'); setNote("O'qish to'xtab qoldi, bu safar hisoblanmadi."); } };
    document.addEventListener('visibilitychange', left);
    return () => { over = true; void lock?.release().catch(() => undefined); document.removeEventListener('visibilitychange', left); };
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase !== 'pace') return;
    const h = setTimeout(() => (at + 1 < items.length ? setAt(at + 1) : setPhase('result')), pace(items.map((x) => x.ar), aim)[at]);
    return () => clearTimeout(h);
  }, [phase, at]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => { quiet(); if (mine.length) setItems(task.make()); setBad([]); setNote(''); setRecord(false); from.current = performance.now(); setPhase('read'); };
  const stop = () => {
    const spent = performance.now() - from.current;
    if (!score(task.k, items.length, 0, spent)) { setNote("Juda tez tugadi, bu safar hisoblanmadi. Har birini ovoz chiqarib o'qing."); setPhase(mine.length ? 'result' : 'ready'); return; }
    setMs(spent); setPhase('mark');
  };
  const save = () => {
    quiet();
    const x = score(task.k, items.length, bad.length, ms)!, log = getState().speed, old = log.filter((y) => y.k === task.k && y.ok >= ACCURATE);
    const best = old.length > 0 && x.ok >= ACCURATE && x.r > Math.max(...old.map((y) => y.r));
    patch({ speed: [...log, { d: today(), k: task.k, id: task.id, ...x, first: !mine.length }].slice(-500) });
    addXp(5); mark('speed');
    setMine([...mine, x]); setRecord(best); setPhase('result');
    if (best) confetti({ particleCount: 100, spread: 70 });
  };
  const reciter = async () => { quiet(); const me = run.current; for (const x of task.ayahs!) if (!(await playAyah(x.s, x.a)) || me !== run.current) break; };
  const advice = last && (last.ok < ACCURATE ? "Tezlikni hozircha qo'ying: avval xatosiz o'qish. Qiyin so'zlarni eshiting va yana o'qing."
    : fast(task.k, last.r) ? "Tezligingiz yetarli. Endi tezroq emas, chiroyliroq o'qing: tajvid va ma'noga e'tibor bering."
      : "Toza o'qidingiz! Endi fokus mashqida belgi ortidan sal tezroq yuring, keyin yana o'qing.");
  const drill = last && last.ok >= ACCURATE && !fast(task.k, last.r), drillNext = drill && mine.length % 2 === 1;
  const again = <button className={drillNext ? 'btn-ghost' : 'btn'} onClick={start}>⏱️ {t("Yana o'qish")}</button>;

  return (
    <section className="card space-y-4" aria-label={t("O'qish tezligi")}>
      <div className="flex justify-between gap-2"><b>⏱️ {t(task.title)}</b><span className="text-sm text-ink/60">{Math.min(mine.length + (phase === 'result' ? 0 : 1), 99)} / {ROUNDS}</span></div>
      {note && <p role="alert" className="text-sm text-red-700">{t(note)}</p>}

      {phase === 'ready' && <><p className="text-sm text-ink/70">{t("Boshlashni bosing, matn ochiladi. Ovoz chiqarib, o'z tezligingizda o'qing va oxirida tugmani bosing. Shoshilmang: xato o'qilgani hisobga kirmaydi.")}</p><button className="btn w-full !py-4" onClick={start}>{t('Boshlash')} ({items.length} {t(task.k === 'letter' ? 'harf' : task.k === 'syllable' ? "bo'g'in" : "so'z")})</button></>}

      {(phase === 'read' || phase === 'pace' || phase === 'mark') && <>
        {phase === 'mark' && <p className="text-sm">{t(task.k === 'ayah' ? "Adashgan yoki qoqilgan so'zlaringizni bosing. Bosilgan so'zni qori o'qib beradi." : "Adashganlaringizni bosib belgilang. Tagida to'g'ri o'qilishi yozilgan.")}</p>}
        {phase === 'pace' && <p className="text-sm">{t('Belgilangan joyni ovoz chiqarib o\'qing')}: <b>{aim}</b> {unit}</p>}
        <p className="ar ar-lg flex flex-wrap gap-x-2">{items.map((x, i) => {
          const body = <>{x.ar}{x.end && <span className="text-gold text-lg"> ﴿{x.end.toLocaleString('ar-EG')}﴾</span>}</>, wide = task.k === 'ayah' ? 'px-1' : 'px-3 text-center';
          return phase === 'mark'
            ? <button key={i} aria-pressed={bad.includes(i)} className={`rounded-lg ${wide} ${bad.includes(i) ? 'bg-red-100 text-red-800' : 'hover:bg-emerald-soft'}`} onClick={() => { const on = bad.includes(i); setBad(on ? bad.filter((y) => y !== i) : [...bad, i]); if (!on && x.play) { quiet(); x.play(); } }}>{body}{x.hint && <span dir="ltr" className="block font-sans text-xs leading-4 text-ink/70">{x.hint}</span>}</button>
            : <span key={i} ref={phase === 'pace' && i === at ? (e) => e?.scrollIntoView({ block: 'nearest' }) : undefined} className={`rounded-lg ${wide} ${phase === 'pace' ? (i === at ? 'bg-gold text-ink' : 'opacity-40') : ''}`}>{body}</span>;
        })}</p>
        {phase === 'read' && <button className="btn w-full !py-4 sticky bottom-4" onClick={stop}>✓ {t("O'qib bo'ldim")}</button>}
        {phase === 'pace' && <button className="btn-ghost w-full sticky bottom-4" onClick={() => setPhase('result')}>{t("To'xtatish")}</button>}
        {phase === 'mark' && <div className="flex gap-2 flex-wrap">{task.ayahs && <button className="btn-ghost" onClick={() => void reciter()}>🔊 {t('Qoridan tekshirish')}</button>}<button className="btn flex-1" onClick={save}>{bad.length ? `${t('Xatolar')}: ${bad.length}. ${t('Natija')}` : t("Xato yo'q. Natija")}</button></div>}
      </>}

      {phase === 'result' && last && <div role="status" className="space-y-3 text-center">
        {record && <p className="font-bold text-gold">🏅 {t('Yangi rekord!')}</p>}
        <p><b className="text-5xl text-emerald">{last.r}</b> {unit}</p>
        <p className="text-sm">{t("To'g'ri o'qildi")}: <b>{last.ok}%</b>{mine.length > 1 && <> · {mine.map((x) => x.r).join(' → ')}</>}</p>
        {task.k === 'ayah' && <p className="text-sm text-ink/70">{t('Shu tezlikda bir pora')}: {juzMinutes(last.r)} {t('daqiqa')}</p>}
        {bad.length > 0 && <div className="flex flex-wrap justify-center gap-2" dir="rtl">{bad.map((i) => { const x = items[i]; return x.play ? <button key={i} className="btn-ghost ar text-2xl" onClick={() => { quiet(); x.play!(); }}>{x.ar} 🔊</button> : <span key={i} className="btn-ghost"><span className="ar text-2xl">{x.ar}</span> {x.hint}</span>; })}</div>}
        <p>{t(mine.length >= ROUNDS ? "Bugunga yetarli. Ertaga davom ettirsangiz, ko'z va til o'rganadi." : advice!)}</p>
        <div className="flex justify-center gap-2 flex-wrap">{drill && <button className={drillNext ? 'btn' : 'btn-ghost'} onClick={() => { quiet(); setNote(''); setAt(0); setPhase('pace'); }}>🎯 {t('Fokus mashqi')}: {aim}</button>}{again}</div>
      </div>}
    </section>
  );
}
