import { useEffect, useRef, useState } from 'react';
import { coverage, lemmaId, NAMES, qword, read as book, type QWord } from '../lib/quran';
import { same } from '../data/quran/words';
import { playAyah, playWord } from '../lib/audio';
import { addCard, addXp, getState, mark, toggleIn, useApp } from '../lib/store';
import { SpeakBtn, useT } from '../components/ui';

const PAGE = 7;
const older = new Map(Object.entries(same).map(([id, i]) => [i, id]));
const cardFor = (i: number) => older.get(i) ?? lemmaId(i);
export const nextSurah = (read: string[]) => (book.find(([s]) => !read.includes('sura:' + s)) ?? book[book.length - 1])[0];

/** How much of the Qur'an's text her words already open. */
export function Meter() {
  const t = useT();
  const { srs } = useApp();
  const p = coverage(srs) * 100;
  if (!p) return null;
  return <div className="card"><p>{t("Qur'ondagi so'zlarning taxminan")} <b className="text-emerald text-xl">{p < 10 ? p.toFixed(1) : Math.round(p)}%</b> {t('i sizga tanish')}</p><div className="h-2 rounded-full bg-emerald-soft mt-1 overflow-hidden"><div className="h-full bg-gold" style={{ width: `${p}%` }} /></div></div>;
}

export default function Reader() {
  const t = useT();
  const { read, srs } = useApp();
  const [s, setS] = useState(() => nextSurah(read));
  const [page, setPage] = useState(0);
  const [pick, setPick] = useState<QWord>();
  const [open, setOpen] = useState<number[]>([]);
  const top = useRef<HTMLDivElement>(null);
  const ayahs = book.find(([x]) => x === s)![1], pages = Math.ceil(ayahs.length / PAGE), last = page === pages - 1;
  const turn = (n: number) => { setPage(n); setPick(undefined); setOpen([]); };
  const first = useRef(true);
  useEffect(() => { if (first.current) first.current = false; else top.current?.scrollIntoView(); }, [s, page]);
  const finish = () => { if (!getState().read.includes('sura:' + s)) { toggleIn('read', 'sura:' + s); addXp(20); } setS(nextSurah(getState().read)); turn(0); };
  return (
    <div className="space-y-3">
      <Meter />
      <label className="block text-sm">{t('Sura')}<select className="block w-full border rounded-xl px-3 py-2 text-base bg-white" value={s} onChange={(e) => { setS(Number(e.target.value)); turn(0); }}>{book.map(([x, a]) => <option key={x} value={x}>{read.includes('sura:' + x) ? '✓ ' : ''}{x}. {t(NAMES[x][0])} ({a.length} {t('oyat')})</option>)}</select></label>
      <div ref={top} className="card text-center"><h2 className="ar text-3xl">{NAMES[s][1]}</h2><p className="text-sm text-ink/70">{t("Avval o'zingiz o'qing, so'zni bosib ma'nosini bilib oling, keyin tarjimani oching.")}</p></div>
      {ayahs.slice(page * PAGE, page * PAGE + PAGE).map(([uz, ws], k) => { const a = page * PAGE + k + 1; return (
        <div key={a} className="card space-y-2">
          <div className="flex items-center justify-between text-sm text-ink/60"><span>{s}:{a}</span><SpeakBtn small onPlay={(slow) => { void playAyah(s, a, slow ? 0.75 : 1); mark('quran'); }} /></div>
          <p className="ar ar-lg flex flex-wrap gap-x-2" style={{ direction: 'rtl' }}>{ws.map(([w], i) => <button key={i} className={`rounded-lg px-1 ${pick?.a === a && pick.w === i + 1 ? 'bg-gold text-ink' : 'hover:bg-emerald-soft'}`} onClick={() => { setPick(qword(s, a, i + 1)); void playWord(s, a, i + 1); }}>{w}</button>)}</p>
          {pick?.a === a && <div role="status" className="bg-gold-soft rounded-xl p-3 text-sm space-y-1"><p className="text-base"><span className="ar text-2xl">{pick.ar}</span> — <b>{t(pick.uz || pick.note)}</b></p><p>{t(pick.note)}{pick.root && <> · {t("o'zak")}: <span className="ar text-lg">{pick.root}</span></>}</p>{pick.ids.map((i) => <button key={i} className="text-emerald underline mr-3" disabled={!!srs[cardFor(i)]} onClick={() => addCard({ id: cardFor(i), track: 'ar' })}>{srs[cardFor(i)] ? t('Takrorlashda ✓') : t("Takrorlashga qo'shish")}</button>)}</div>}
          {open.includes(a) ? <p className="text-sm">{t(uz)}</p> : <button className="text-sm text-emerald underline" onClick={() => setOpen([...open, a])}>{t('Tarjima')}</button>}
        </div>); })}
      <div className="flex gap-2"><button className="btn-ghost" disabled={page === 0} onClick={() => turn(page - 1)}>← {t('Oldingi')}</button><span className="flex-1 text-center self-center text-sm">{page + 1} / {pages}</span>{last ? <button className="btn" onClick={() => { mark('quran'); finish(); }}>{t("Surani o'qib chiqdim")}</button> : <button className="btn" onClick={() => { mark('quran'); turn(page + 1); }}>{t('Keyingi')} →</button>}</div>
      <p className="text-xs text-ink/60">{t("Oyat ma'nolari: Shayx Muhammad Sodiq Muhammad Yusuf. So'zma-so'z ma'no va grammatika izohlari o'rganish uchun qisqartirilgan, ularni ustoz bilan tekshirib boring.")}</p>
    </div>
  );
}
