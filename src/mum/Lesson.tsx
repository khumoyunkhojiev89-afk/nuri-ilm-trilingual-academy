import { useMemo, useState, type ReactNode } from 'react';
import confetti from 'canvas-confetti';
import { HALF } from '../lib/path';
import { LEVELS } from '../lib/cards';
import { stopAll } from '../lib/audio';
import { addXp, getState, patch, today, toggleIn, useApp } from '../lib/store';
import Choice, { type Item } from '../components/Choice';
import { useT } from '../components/ui';

/** What the stories and the Qur'an path have in common: a lesson in eight short steps, a list by level, an exam. */
export interface Lessonish { id: string; n: number; level: string; pic: string; title: string; can: string }
const EXAM_PASS = 80;

/** One lesson; she can stop after any step and come back to it. */
export function Lesson({ u, steps, words, name = 'Qism', stop = stopAll, onDone, onGo, onExit, onNext, next, children }: {
  u: Lessonish; steps: string[]; words: number; name?: string; stop?: () => void;
  /** Before the place is saved: step i is finished. */ onDone: (i: number) => void; onGo: () => void; onExit: () => void;
  onNext?: () => void; next?: Lessonish; children: (i: number, done: () => void) => ReactNode;
}) {
  const t = useT();
  const s = useApp(), at = s.step[u.id] ?? 0;
  const [i, setI] = useState(() => at % steps.length);
  const [over, setOver] = useState(false);
  const [pause, setPause] = useState(false);
  const go = (k: number) => { stop(); setI(k); onGo(); window.scrollTo(0, 0); };
  const done = () => {
    const k = i + 1;
    onDone(i);
    addXp(5);
    patch({ step: { ...getState().step, [u.id]: Math.max(getState().step[u.id] ?? 0, k) } });
    if (k === steps.length) { stop(); if (!getState().read.includes(u.id)) toggleIn('read', u.id); addXp(30); confetti({ particleCount: 120, spread: 80 }); setOver(true); } else if (k === HALF && at < HALF) { stop(); setI(k); setPause(true); } else go(k);
  };
  if (over) return <div className="card text-center space-y-3" role="status"><p className="text-6xl">{u.pic}</p><h2 className="text-xl font-bold">{t(`${u.n}-${name.toLowerCase()} tugadi!`)}</h2><p>{t('Endi siz')}: <b>{t(u.can)}</b></p><p className="text-sm text-ink/70">{words} {t("ta so'z takrorlashga qo'shildi, ular o'z vaqtida qaytadi.")}</p>{next && <button className="btn w-full !py-4" onClick={onNext}>{t(`Keyingi ${name.toLowerCase()}`)}: {t(next.title)} {next.pic}</button>}<button className="btn-ghost w-full" onClick={onExit}>{t('Bugunga yetarli')}</button></div>;
  if (pause) return <div className="card text-center space-y-3" role="status"><p className="text-5xl">☕</p><h2 className="text-xl font-bold">{t('Yarmi tayyor. Barakalla!')}</h2><p>{t("Bugunga shu yetarli. Ertaga davom etsangiz, miya o'rganganingizni uyquda mustahkamlaydi.")}</p><button className="btn w-full" onClick={onExit}>{t('Bugunga yetarli')}</button><button className="btn-ghost w-full" onClick={() => { setPause(false); go(HALF); }}>{t('Davom etaman')}</button></div>;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3"><button className="btn-ghost" onClick={() => { stop(); onExit(); }}>← {t(`${name}lar`)}</button><b>{u.pic} {u.n}. {t(u.title)}</b><span className="ml-auto text-gold font-bold">{u.level}</span></div>
      <div className="flex gap-1" role="group" aria-label={t('Bosqichlar')}>{steps.map((x, k) => <button key={x} aria-label={`${k + 1}. ${t(x)}`} aria-current={k === i ? 'step' : undefined} disabled={k > at} onClick={() => go(k)} className={`flex-1 h-8 rounded-lg text-xs font-bold ${k === i ? 'bg-emerald text-white' : k < at ? 'bg-gold text-ink' : 'bg-emerald-soft text-emerald'}`}>{k + 1}</button>)}</div>
      <h2 className="font-bold text-lg">{i + 1}. {t(steps[i])}</h2>
      {children(i, done)}
    </div>
  );
}

/** The lessons of each level with her place in them, and the exam of the level. */
export function LevelList<U extends Lessonish>({ track, units, next, steps, onOpen, onExam }: { track: string; units: U[]; next?: U; steps: number; onOpen: (u: U) => void; onExam: (lv: string) => void }) {
  const t = useT();
  const s = useApp();
  return <>{LEVELS.map((lv) => {
    const us = units.filter((x) => x.level === lv), n = us.filter((x) => s.read.includes(x.id)).length, passed = s.read.includes(`exam:${track}:${lv}`);
    return us.length > 0 && <details key={lv} className="card" open={next?.level === lv}><summary className="font-bold cursor-pointer"><span className="text-gold mr-2">{lv}</span>{n} / {us.length}{passed && ` 🏅 ${t('imtihon topshirilgan')}`}</summary>
      <ul className="mt-2 divide-y">{us.map((x) => <li key={x.id}><button className={`w-full text-left py-2 flex gap-3 items-center ${x === next ? 'bg-gold-soft rounded-xl px-2' : ''}`} onClick={() => onOpen(x)}><span className="text-2xl">{x.pic}</span><span className="flex-1"><b>{x.n}. {t(x.title)}</b><span className="block text-sm text-ink/70">{t(x.can)}</span></span>{s.read.includes(x.id) ? '✅' : s.step[x.id] ? `${s.step[x.id]}/${steps}` : ''}</button></li>)}</ul>
      <button className={`${n === us.length && !passed ? 'btn' : 'btn-ghost'} w-full mt-2`} onClick={() => onExam(lv)}>🏅 {lv} {t('imtihoni')}</button></details>;
  })}</>;
}

/** Mixed test on what the lessons of one level taught. */
export function LevelExam({ track, title, lv, units, make, onExit }: { track: string; title: string; lv: string; units: Lessonish[]; make: () => Item[]; onExit: () => void }) {
  const t = useT();
  const [score, setScore] = useState<number>();
  const items = useMemo(make, [track, lv]); // eslint-disable-line react-hooks/exhaustive-deps
  if (score === undefined) return <div className="space-y-3"><button className="btn-ghost" onClick={onExit}>← {t('Qismlar')}</button><h2 className="font-bold text-lg">{t(title)}: {lv} {t('imtihoni')}</h2><Choice exam items={items} onDone={(r) => { const p = Math.round((r / items.length) * 100); patch({ exams: [{ track, level: lv, score: p, date: today() }, ...getState().exams].slice(0, 30) }); addXp(r * 2); if (p >= EXAM_PASS) { confetti({ particleCount: 160, spread: 90 }); const id = `exam:${track}:${lv}`; if (!getState().read.includes(id)) toggleIn('read', id); } setScore(p); }} /></div>;
  return <div className="card space-y-3" role="status"><p className="text-center text-4xl font-bold text-emerald">{score}%</p><p className="text-center font-bold">{score >= EXAM_PASS ? t(`${lv} qismi topshirildi! 🌟`) : t("80% kerak. Qiyin qismlarni qayta tinglab, yana urinib ko'ring.")}</p><h3 className="font-bold">{t("Endi o'zingiz belgilang: shularni qila olasizmi?")}</h3><ul className="space-y-1">{units.filter((u) => u.level === lv).map((u) => <li key={u.id}><label className="flex gap-2"><input type="checkbox" /> {t(u.can)}</label></li>)}</ul><p className="text-sm text-ink/70">{t("Bu ilova ichidagi test, rasmiy sertifikat emas.")}</p><button className="btn w-full" onClick={onExit}>{t('Tugatish')}</button></div>;
}
