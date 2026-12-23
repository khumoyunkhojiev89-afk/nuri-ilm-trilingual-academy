import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { latin } from '../data/quran/latin';
import { read as book } from '../data/quran/read';
import { shuffle } from '../components/Practice';
import SpeedCoach from '../components/SpeedCoach';
import { useT } from '../components/ui';
import { playAyah, playWord, stopAll } from '../lib/audio';
import { advance, drillScore, fitsLevel, LEVELS, place, SHORT_SURAHS, SITTINGS } from '../lib/levels';
import { cardFor, qword, surahOf } from '../lib/quran';
import { ayahTask } from '../lib/speedTasks';
import { addCard, addXp, getState, mark, patch, today, useApp } from '../lib/store';

interface Item { ref: string; ar: string; tr: string; uz: string; n: number; s: number; a: number; w?: number }
const wordItem = (s: number, a: number, w: number): Item => { const q = qword(s, a, w)!; return { ref: `${s}:${a}:${w}`, ar: q.ar, tr: latin[`${s}:${a}`].split(' ')[w - 1], uz: q.uz || q.note, n: 1, s, a, w }; };
const ayahItem = (s: number, a: number): Item => { const [uz, ws] = surahOf(s)![a - 1]; return { ref: `${s}:${a}`, ar: ws.map((x) => x[0]).join(' '), tr: '', uz, n: ws.length, s, a }; };
const shortAyahs = () => SHORT_SURAHS.flatMap((s) => surahOf(s)!.map((_, i) => ayahItem(s, i + 1)));
function pool(level: number): Item[] {
  if (level === LEVELS.length) return shortAyahs();
  const seen = new Set<string>(), out: Item[] = [];
  for (const [s, ay] of book) if (s === 1 || s >= 78) ay.forEach(([, ws], a) => ws.forEach(([ar], w) => { if (!seen.has(ar) && fitsLevel(level, ar)) { seen.add(ar); out.push(wordItem(s, a + 1, w + 1)); } }));
  return out;
}
const hear = (x: Item) => void (x.w ? playWord(x.s, x.a, x.w) : playAyah(x.s, x.a));
/** A quarter of the drill at most is words she stumbled on before; the examples never repeat in the drill. */
function lesson(level: number) {
  const all = pool(level), { count } = LEVELS[level - 1], refs = place(getState().rl).again.filter((x) => x.startsWith(level + '|')).map((x) => x.slice(2));
  const hard = all.filter((x) => refs.includes(x.ref)).slice(0, Math.max(3, Math.floor(count / 4)));
  const rest = shuffle(all.filter((x) => !hard.includes(x))), items = shuffle([...hard, ...rest.slice(0, count - hard.length)]), left = rest.slice(count - hard.length), ayah = level === LEVELS.length;
  return { items, model: ayah ? left.slice(0, 1) : left.slice(0, 12).sort((a, b) => a.ar.length - b.ar.length).slice(0, 3), echo: ayah ? left.slice(1, 3) : left.slice(12, 17),
    last: level > 1 ? shuffle(shortAyahs().filter((x) => x.n > 3).sort((a, b) => a.n - b.n).slice(0, 40))[0] : undefined };
}

/** One lesson of a level: the rule, listen and repeat, words against the clock, one ayah three times. */
export default function ReadLevel({ level, onExit }: { level: number; onExit: () => void }) {
  const t = useT();
  const L = LEVELS[level - 1], ayah = level === LEVELS.length;
  const [{ items, model, echo, last }] = useState(() => lesson(level));
  const [step, setStep] = useState(0);
  const [k, setK] = useState(0);
  const [shown, setShown] = useState(false); // the word is read, its sound and meaning are open
  const [wrong, setWrong] = useState<Item[]>([]);
  const [end, setEnd] = useState<{ score: ReturnType<typeof drillScore>; up: boolean; own?: boolean }>();
  const from = useRef(0), spent = useRef(0);
  useEffect(() => stopAll, []);
  // Time away from the app is not reading time.
  useEffect(() => { let gone = 0; const f = () => { if (document.hidden) gone = performance.now(); else if (gone) { from.current += performance.now() - gone; gone = 0; } }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const go = (n: number) => { stopAll(); setStep(n); setK(0); window.scrollTo(0, 0); if (n === 1) hear(echo[0]); if (n === 2) from.current = performance.now(); };
  const reveal = () => { spent.current += performance.now() - from.current; setShown(true); hear(items[k]); };
  const answer = (ok: boolean) => {
    stopAll();
    const bad = ok ? wrong : [...wrong, items[k]];
    setWrong(bad); setShown(false); from.current = performance.now();
    if (k + 1 < items.length) { setK(k + 1); return; }
    const score = drillScore(level, items.reduce((n, x) => n + x.n, 0), items.length, items.length - bad.length, spent.current), was = place(getState().rl);
    if (score) {
      const id = (x: Item) => `${level}|${x.ref}`, now = advance(was, level, score.passed, bad.map(id), items.filter((x) => !bad.includes(x)).map(id));
      patch({ rl: now, speed: [...getState().speed, { d: today(), k: 'level' as const, id: `L${level}`, r: score.r, ok: score.ok, first: true }].slice(-500) });
      for (const x of bad) if (x.w) for (const i of qword(x.s, x.a, x.w)!.ids) addCard({ id: cardFor(i), track: 'ar' });
      addXp(score.passed ? 15 : 10); mark('speed');
      if (now.n > was.n) confetti({ particleCount: 140, spread: 80 });
      setEnd({ score, up: now.n > was.n, own: was.n === level });
    } else setEnd({ score, up: false });
    setStep(3);
  };
  const big = (x: Item) => <p className={`ar ${ayah ? 'ar-lg' : 'ar-xl'} text-center`}>{x.ar}</p>;
  const told = (x: Item) => <div className="text-center" role="status">{x.tr && <b className="text-emerald">{x.tr}</b>}<p className="text-sm">{t(x.uz)}</p></div>;
  const total = last ? 4 : 3;
  return (
    <section className="space-y-3" aria-label={t(L.name)}>
      <div className="flex items-center gap-3"><button className="btn-ghost" onClick={onExit}>← {t('Darajalar')}</button><b className="flex-1">{level}. {t(L.name)}</b><span className="text-sm text-ink/60">{Math.min(step + 1, total)} / {total}</span></div>

      {step === 0 && <div className="card space-y-3"><h2 className="font-bold">{t('Qoida')}</h2><p>{t(L.rule)}</p>
        {model.map((x) => <button key={x.ref} className="w-full flex items-center justify-between gap-3 border-t pt-2" onClick={() => hear(x)}><span className="ar text-3xl">{x.ar}</span><span className="text-sm text-emerald">{x.tr} 🔊</span></button>)}
        <button className="btn w-full !py-4" onClick={() => go(1)}>{t('Tinglang va takrorlang')} →</button></div>}

      {step === 1 && <div className="card space-y-3"><p className="text-sm text-ink/70">{t("Qorini tinglang, so'ng o'zingiz ayting")} ({k + 1} / {echo.length})</p>{big(echo[k])}{told(echo[k])}
        <div className="flex justify-center gap-2"><button className="btn-ghost" onClick={() => hear(echo[k])}>🔊 {t('Yana')}</button><button className="btn" onClick={() => { if (k + 1 < echo.length) { setK(k + 1); hear(echo[k + 1]); } else { stopAll(); setStep(1.5); } }}>{t('Aytdim')}</button></div></div>}

      {step === 1.5 && <div className="card space-y-3 text-center"><h2 className="font-bold">⏱️ {t("Vaqtli o'qish")}</h2><p>{t("Har birini paydo bo'lishi bilan ovoz chiqarib o'qing, keyin tugmani bosing.")}</p><p>{t('Maqsad')}: <b>{L.target}</b> {t("so'z/daqiqa")}, 90% {t("to'g'ri")}</p><button className="btn w-full !py-4" onClick={() => { spent.current = 0; go(2); }}>{t('Boshlash')}</button></div>}

      {step === 2 && <div className="card space-y-3"><div className="h-2 rounded-full bg-emerald-soft overflow-hidden" role="progressbar" aria-label={t("Vaqtli o'qish")} aria-valuenow={k} aria-valuemin={0} aria-valuemax={items.length}><div className="h-full bg-gold" style={{ width: `${(k / items.length) * 100}%` }} /></div>{big(items[k])}
        {shown ? <>{told(items[k])}<div className="grid grid-cols-2 gap-2"><button className="btn-ghost !py-4" onClick={() => answer(false)}>{t('Qiynaldim')}</button><button className="btn !py-4" onClick={() => answer(true)}>{t("To'g'ri o'qidim")}</button></div><button className="btn-ghost w-full" onClick={() => hear(items[k])}>🔊 {t('Yana tinglash')}</button></>
          : <button className="btn w-full !py-4" onClick={reveal}>{t("O'qib bo'ldim")}</button>}</div>}

      {step === 3 && end && <><div className="card space-y-3 text-center" role="status">{end.score ? <>
          <p><b className="text-5xl text-emerald">{end.score.r}</b> {t("so'z/daqiqa")} <span className="text-sm text-ink/70">({t('maqsad')} {L.target})</span></p><p>{t("To'g'ri o'qildi")}: <b>{end.score.ok}%</b></p>
          <p className="font-bold">{t(end.up ? (ayah ? "Barcha darajalar o'tildi! Mashaalloh. 🌟" : 'Yangi daraja ochildi! Mashaalloh. 🌟') : end.score.passed && !end.own ? "Maqsadga yetdingiz! Mashaalloh." : end.score.passed ? "O'tdingiz! Yangi darajaga yana bitta shunday dars qoldi." : "Hali emas, keyingi safar ham shu daraja. Qiynalgan so'zlaringiz qaytib keladi.")}</p></>
          : <p>{t("Juda tez tugadi, bu safar hisoblanmadi. Har birini ovoz chiqarib o'qing.")}</p>}
          {wrong.length > 0 && <div className="flex flex-wrap justify-center gap-2" dir="rtl">{wrong.map((x) => <button key={x.ref} className="btn-ghost ar text-2xl" onClick={() => hear(x)}>{x.ar} 🔊</button>)}</div>}</div>
        {last ? <><p className="text-sm text-ink/70">{t("Oxirgi qadam: bitta oyatni 3 marta o'qing. Har safar tezlashganingizni ko'rasiz.")}</p><SpeedCoach task={ayahTask('a:' + last.ref, [last])} /></> : null}
        <button className="btn-ghost w-full" onClick={onExit}>{t('Tugatish')}</button></>}
    </section>
  );
}

/** The eight levels, the one she is on, and her last drills. */
export function LevelMap({ onOpen }: { onOpen: (level: number) => void }) {
  const t = useT();
  const s = useApp(), p = place(s.rl), now = LEVELS[p.n - 1], drills = s.speed.filter((x) => x.k === 'level').slice(-5).reverse();
  return (
    <div className="space-y-3">
      <div className="card space-y-3"><div className="flex justify-between gap-2"><b>{now ? `${p.n}. ${t(now.name)}` : t("Barcha darajalar o'tildi! Mashaalloh. 🌟")}</b>{now && <span className="text-sm text-ink/60">{p.streak} / {SITTINGS} {t("o'tildi")}</span>}</div>
        {now ? <><p className="ar ar-xl text-center">{now.ex}</p><button className="btn w-full !py-4" onClick={() => onOpen(p.n)}>⏱️ {t('Boshlash')}: {t('maqsad')} {now.target} {t("so'z/daqiqa")}</button></> : <p className="text-sm text-ink/70">{t("Endi «Matnlar»da uzunroq parchalarni o'qing.")}</p>}
        <p className="text-sm text-ink/70">{t("Keyingi daraja ketma-ket ikki dars maqsad tezlikda va 90% to'g'ri o'qilganda ochiladi. Arab harflarini hali bilmasangiz, avval «Arabcha noldan» bo'limini o'ting.")}</p></div>
      <ol className="card divide-y">{LEVELS.map((x, i) => <li key={x.name}><button className={`w-full text-left py-2 flex gap-3 items-center ${i + 1 === p.n ? 'bg-gold-soft rounded-xl px-2' : ''}`} onClick={() => onOpen(i + 1)}><span className="flex-1"><b>{i + 1}. {t(x.name)}</b><span className="block text-sm text-ink/70">{x.target} {t("so'z/daqiqa")}</span></span>{i + 1 < p.n && '✅'}</button></li>)}</ol>
      {drills.length > 0 && <div className="card"><h2 className="font-bold">{t('Oxirgi mashqlar')}</h2>{drills.map((x, i) => <p key={i} className="text-sm border-t py-1">{x.d.slice(8)}.{x.d.slice(5, 7)} · {x.id.slice(1)}-{t('daraja')}: <b>{x.r}</b> {t("so'z/daqiqa")}, {x.ok}%</p>)}</div>}
    </div>
  );
}
