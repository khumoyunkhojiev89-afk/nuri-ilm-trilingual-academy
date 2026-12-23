import { useEffect, useRef, useState } from 'react';
import { cardFor, coverage, loadSurah, NAMES, ORDER, qword, surahOf, type QWord } from '../lib/quran';
import { playAyah, playWord } from '../lib/audio';
import { addCard, addXp, getState, mark, patch, toggleIn, useApp } from '../lib/store';
import SpeedCoach from '../components/SpeedCoach';
import { ayahTask, type SpeedTask } from '../lib/speedTasks';
import { SpeakBtn, useT } from '../components/ui';

const PAGE = 7;
export const nextSurah = (read: string[]) => ORDER.find((s) => !read.includes('sura:' + s)) ?? ORDER[ORDER.length - 1];
export const markSurah = (s: number) => { if (!getState().read.includes('sura:' + s)) { toggleIn('read', 'sura:' + s); addXp(20); } };

/** How much of the Qur'an's text her words already open. */
export function Meter() {
  const t = useT();
  const { srs } = useApp();
  const p = coverage(srs) * 100;
  if (!p) return null;
  return <div className="card"><p>{t("Qur'ondagi so'zlarning taxminan")} <b className="text-emerald text-xl">{p < 10 ? p.toFixed(1) : Math.round(p)}%</b> {t('i sizga tanish')}</p><div className="h-2 rounded-full bg-emerald-soft mt-1 overflow-hidden"><div className="h-full bg-gold" style={{ width: `${p}%` }} /></div></div>;
}

/** One ayah: every word opens its meaning, root and grammar; the translation comes after she has tried. */
export function AyahCard({ s, a }: { s: number; a: number }) {
  const t = useT();
  const { srs } = useApp();
  const [pick, setPick] = useState<QWord>();
  const [open, setOpen] = useState(false);
  const [uz, ws] = surahOf(s)![a - 1];
  return (
    <div className="card space-y-2">
      <div className="flex items-center justify-between text-sm text-ink/60"><span>{s}:{a}</span><SpeakBtn small onPlay={(slow) => { void playAyah(s, a, slow ? 0.75 : 1); mark('quran'); }} /></div>
      <p className="ar ar-lg flex flex-wrap gap-x-2" style={{ direction: 'rtl' }}>{ws.map(([w], i) => <button key={i} className={`rounded-lg px-1 ${pick?.w === i + 1 ? 'bg-gold text-ink' : 'hover:bg-emerald-soft'}`} onClick={() => { setPick(qword(s, a, i + 1)); void playWord(s, a, i + 1); }}>{w}</button>)}</p>
      {pick && <div role="status" className="bg-gold-soft rounded-xl p-3 text-sm space-y-1"><p className="text-base"><span className="ar text-2xl">{pick.ar}</span> — <b>{t(pick.uz || pick.note)}</b></p><p>{t(pick.note)}{pick.root && <> · {t("o'zak")}: <span className="ar text-lg">{pick.root}</span></>}</p>{pick.ids.map((i) => <button key={i} className="text-emerald underline mr-3" disabled={!!srs[cardFor(i)]} onClick={() => addCard({ id: cardFor(i), track: 'ar' })}>{srs[cardFor(i)] ? t('Takrorlashda ✓') : t("Takrorlashga qo'shish")}</button>)}</div>}
      {open ? <p className="text-sm">{t(uz)}</p> : <button className="text-sm text-emerald underline" onClick={() => setOpen(true)}>{t('Tarjima')}</button>}
    </div>
  );
}
/** Opens the reading speed coach for the text on this screen. */
export function Timed({ make }: { make: () => SpeedTask }) {
  const t = useT();
  const [task, setTask] = useState<SpeedTask>();
  return task ? <SpeedCoach task={task} /> : <button className="btn-ghost w-full" onClick={() => setTask(make())}>⏱️ {t("O'qish tezligimni o'lchash")}</button>;
}
export function Source() {
  const t = useT();
  return <p className="text-xs text-ink/60">{t("Oyat ma'nolari: Shayx Muhammad Sodiq Muhammad Yusuf. So'zma-so'z ma'no va grammatika izohlari o'rganish uchun qisqartirilgan, ularni ustoz bilan tekshirib boring.")}</p>;
}

export default function Reader() {
  const t = useT();
  const { read } = useApp();
  const [s, setS] = useState(() => nextSurah(read));
  const [page, setPage] = useState(() => getState().step['sura:' + nextSurah(read)] ?? 0); // a long surah opens where she left it
  const [, setHere] = useState(0);
  const [lost, setLost] = useState(false);
  const top = useRef<HTMLDivElement>(null), first = useRef(true);
  const ayahs = surahOf(s), fetchIt = () => { setLost(false); void loadSurah(s).then((ok) => (ok ? setHere(s) : setLost(true))); };
  useEffect(() => { if (!surahOf(s)) fetchIt(); else setLost(false); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (first.current) first.current = false; else top.current?.scrollIntoView(); }, [s, page]);
  const turn = (n: number) => { setPage(n); patch({ step: { ...getState().step, ['sura:' + s]: n } }); };
  const show = (x: number) => { setS(x); setPage(getState().step['sura:' + x] ?? 0); };
  const pages = Math.ceil((ayahs?.length ?? 1) / PAGE), last = page === pages - 1;
  return (
    <div className="space-y-3">
      <Meter />
      <label className="block text-sm">{t('Sura')}<select className="block w-full border rounded-xl px-3 py-2 text-base bg-white" value={s} onChange={(e) => show(Number(e.target.value))}>{ORDER.map((x) => <option key={x} value={x}>{read.includes('sura:' + x) ? '✓ ' : ''}{x}. {t(NAMES[x][0])}{surahOf(x) && ` (${surahOf(x)!.length} ${t('oyat')})`}</option>)}</select></label>
      <div ref={top} className="card text-center"><h2 className="ar text-3xl">{NAMES[s][1]}</h2><p className="text-sm text-ink/70">{t("Avval o'zingiz o'qing, so'zni bosib ma'nosini bilib oling, keyin tarjimani oching.")}</p></div>
      {ayahs ? <>
        {ayahs.slice(page * PAGE, page * PAGE + PAGE).map((_, k) => <AyahCard key={`${s}:${page * PAGE + k + 1}`} s={s} a={page * PAGE + k + 1} />)}
        <Timed key={`${s}:${page}`} make={() => ayahTask(`${s}:${page}`, ayahs.slice(page * PAGE, page * PAGE + PAGE).map((_, k) => ({ s, a: page * PAGE + k + 1 })))} />
        <div className="flex gap-2"><button className="btn-ghost" disabled={page === 0} onClick={() => turn(page - 1)}>← {t('Oldingi')}</button><span className="flex-1 text-center self-center text-sm">{page + 1} / {pages}</span>{last ? <button className="btn" onClick={() => { mark('quran'); markSurah(s); turn(0); show(nextSurah(getState().read)); }}>{t("Surani o'qib chiqdim")}</button> : <button className="btn" onClick={() => { mark('quran'); turn(page + 1); }}>{t('Keyingi')} →</button>}</div>
      </> : lost ? <div role="alert" className="card text-center space-y-2"><p>{t("Bu sura hali yuklanmagan. Internetni yoqib, qayta urinib ko'ring.")}</p><button className="btn" onClick={fetchIt}>{t('Qayta urinish')}</button></div> : <p role="status" className="card text-center">{t('Yuklanmoqda...')}</p>}
      <Source />
    </div>
  );
}
