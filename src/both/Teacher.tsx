import { useEffect, useRef, useState } from 'react';
import { drop, keep, nameSounds, pack, playTeacher, unpack, useTeacher, vowelSounds } from '../lib/teacher';
import { stopAll } from '../lib/audio';
import { cancelled, cancelRecord, record } from '../lib/recorder';
import { patch, useApp } from '../lib/store';
import { SubTabs, useT } from '../components/ui';

const LONGEST = 5000; // a letter is short: stop by itself if the teacher forgets to
const VOICE = { echoCancellation: false, noiseSuppression: false, autoGainControl: true }; // phone filters built for calls eat the breath of ح ه ف
const PARTS = { names: nameSounds, vowels: vowelSounds };

/** One letter on the screen, one button: record, hear, next. Can be stopped and continued at any time. */
export function TeacherRecorder() {
  const t = useT();
  const have = useTeacher();
  const [part, setPart] = useState<keyof typeof PARTS>('names');
  const list = PARTS[part], left = (from: number) => { const n = list.length; for (let k = 0; k < n; k++) if (!have.has(list[(from + k) % n].id)) return (from + k) % n; return undefined; };
  const [at, setAt] = useState<number>(); // chosen by hand or after a recording; else the first missing one
  const i = at ?? left(0) ?? 0, x = list[i], done = list.filter((y) => have.has(y.id)).length, ready = have.has(x.id);
  const [rec, setRec] = useState<() => Promise<Blob>>();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [file, setFile] = useState<File>();
  const timer = useRef(0), live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; clearTimeout(timer.current); cancelRecord(); stopAll(); }; }, []);
  // Made beforehand: a phone opens its share list only straight after a tap.
  useEffect(() => { let on = true; setFile(undefined); if (have.size) void pack().then((f) => { if (on) setFile(f); }); return () => { on = false; }; }, [have]);
  const go = (k: number) => { stopAll(); setMsg(''); setAt(k); };
  const finish = async (stop: () => Promise<Blob>) => {
    clearTimeout(timer.current); setRec(undefined); setBusy(true);
    try {
      const b = await stop(); if (!live.current) return;
      setAt(i);
      if (await keep(x.id, b)) { if (live.current) void playTeacher(x.id); } else setMsg("Ovoz eshitilmadi. Telefonni yaqinroq tutib, qayta yozing.");
    } catch { setMsg("Yozuvni saqlab bo'lmadi. Qayta urinib ko'ring."); }
    setBusy(false);
  };
  const mic = async () => {
    if (rec) return void finish(rec);
    setMsg('');
    try { const stop = await record(VOICE); setRec(() => stop); timer.current = window.setTimeout(() => void finish(stop), LONGEST); } catch (e) { if (!cancelled(e)) setMsg("Mikrofon ochilmadi. Brauzerda mikrofonga ruxsat bering."); }
  };
  const save = (f: File) => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); setMsg("Fayl telefonga saqlandi. Uni Telegram orqali yuboring."); };
  const send = async () => {
    if (!file) return;
    if (!navigator.canShare?.({ files: [file] })) return save(file);
    try { await navigator.share({ files: [file] }); } catch (e) { if (!(e instanceof Error && e.name === 'AbortError')) save(file); }
  };
  const next = left(i + 1);
  return (
    <div className="space-y-4">
      <SubTabs items={[['names', `1. ${t('Harf nomlari')}`], ['vowels', `2. ${t("Bo'g'inlar")}`]]} value={part} onChange={(p) => { clearTimeout(timer.current); cancelRecord(); setRec(undefined); setMsg(''); setAt(undefined); setPart(p); }} />
      <div className="card text-center space-y-4">
        <p className="text-sm text-ink/60">{t('Yozildi')}: {done} / {list.length}</p>
        <p className="ar text-8xl leading-[1.8]">{x.show}</p>
        <p>{t(part === 'names' ? "Harfning nomini ayting" : "Shu bo'g'inni bir marta, cho'zmasdan ayting")}: <b>{t(x.ask)}</b></p>
        <button className={`btn w-full !py-6 text-xl ${rec ? '!bg-red-700' : ''}`} disabled={busy} onClick={() => void mic()}>{rec ? `⏹ ${t("Aytdim, to'xtatish")}` : `🎤 ${t(ready ? 'Qayta yozish' : 'Yozish')}`}</button>
        {msg && <p role="alert" className="text-red-700">{t(msg)}</p>}
        {ready && !rec && !busy && <div className="flex justify-center gap-2 flex-wrap"><button className="btn-ghost" onClick={() => void playTeacher(x.id)}>▶️ {t('Tinglash')}</button><button className="btn-ghost" aria-label={t("O'chirish")} onClick={() => { stopAll(); setAt(i); void drop(x.id); }}>🗑️</button>{next !== undefined && <button className="btn flex-1" onClick={() => go(next)}>{t('Keyingi harf')} →</button>}</div>}
        {next === undefined && ready && <p role="status" className="font-bold text-emerald">{t(part === 'names' ? "Harf nomlari tayyor! Endi faylni yuboring yoki 2-bo'limga o'ting." : 'Hammasi tayyor! Endi faylni yuboring.')}</p>}
      </div>
      {have.size > 0 && <div className="card space-y-2"><button className="btn w-full !py-4" disabled={!file || !!rec} onClick={() => void send()}>📤 {t('Yozuvlarni yuborish')} ({have.size})</button><p className="text-sm text-ink/70">{t("Telegram ro'yxatdan tanlanadi. Hammasi tugamagan bo'lsa ham yuborish mumkin.")}</p></div>}
      <div className={`grid gap-2 ${part === 'names' ? 'grid-cols-7' : 'grid-cols-6'}`} dir="rtl">{list.map((y, k) => <button key={y.id} aria-label={`${t(y.ask)}${have.has(y.id) ? `, ${t('yozilgan')}` : ''}`} aria-current={k === i} disabled={!!rec || busy} onClick={() => go(k)} className={`rounded-xl border ar text-2xl leading-[1.9] ${k === i ? 'border-emerald border-2' : ''} ${have.has(y.id) ? 'bg-emerald text-white' : 'bg-white'}`}>{y.show}</button>)}</div>
    </div>
  );
}

const Script = () => { const { cyr } = useApp(); return <button className="btn-ghost" onClick={() => patch({ cyr: !cyr })}>{cyr ? 'Lotincha' : 'Кириллча'}</button>; };
/** What the teacher sees after opening the link: nothing of the family's app, only the letters. */
export function TeacherPage() {
  const t = useT();
  return (
    <main className="max-w-xl mx-auto p-4 pb-16 space-y-4">
      <header className="flex justify-between items-start gap-3"><h1 className="h1">{t('Assalomu alaykum, ustoz!')}</h1><Script /></header>
      <p>{t("Bir oila Qur'on harflarini sizning ovozingizdan o'rganmoqchi. Tinch xonada o'tiring, tugmani bosing, harfni ayting va tugmani yana bosing. 28 ta harf nomi 5 daqiqacha vaqt oladi. Xohlasangiz, keyin bo'g'inlarni ham yozasiz.")}</p>
      <p className="text-sm text-ink/70">{t("Yozuvlar faqat shu telefonda turadi, oilaga ularni o'zingiz yuborasiz. To'xtab, keyin shu havoladan davom ettirishingiz mumkin.")}</p>
      <TeacherRecorder />
    </main>
  );
}

/** The parents' side: send the link, take the file. */
export default function TeacherTab() {
  const t = useT();
  const have = useTeacher();
  const pick = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [here, setHere] = useState(false);
  const url = location.protocol === 'file:' ? '' : new URL('./?ustoz', location.href).href;
  const share = async () => {
    const text = t("Assalomu alaykum! Arab harflarini oilamiz uchun ovozingizda yozib bera olasizmi? Shu havolani oching, hammasi o'sha yerda tushuntirilgan:");
    try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); setMsg('Havola nusxalandi. Uni ustozga yuboring.'); } } catch (e) { if (!(e instanceof Error && e.name === 'AbortError')) setMsg(`Havola: ${url}`); }
  };
  const take = async (f?: File) => { if (!f) return; const n = await unpack(await f.text()).catch(() => 0); setMsg(n ? `${n} ta yozuv qo'shildi. Endi darslarda ustoz ovozi eshitiladi ✓` : "Bu ustoz yuborgan fayl emas. Nomi «nuri-ilm-ustoz-ovozi» bo'lishi kerak."); };
  return (
    <div className="space-y-4">
      <div className="card space-y-3"><p>{t("Arab harflarining nomi va bo'g'inlarini haqiqiy ustoz o'qib beradi. Yozuv bo'lmaguncha darslar qori ovozidan foydalanadi, sun'iy ovoz ishlatilmaydi.")}</p>
        <p><b>{t('Yozilgan')}:</b> {nameSounds.filter((x) => have.has(x.id)).length} / {nameSounds.length} {t('harf nomi')}, {vowelSounds.filter((x) => have.has(x.id)).length} / {vowelSounds.length} {t("bo'g'in")}</p>
        <ol className="list-decimal pl-5 space-y-1 text-sm"><li>{t("Havolani ustozga yuboring.")}</li><li>{t("Ustoz o'z telefonida harflarni o'qib yozadi va sizga bitta fayl yuboradi.")}</li><li>{t("Faylni har bir telefoningizda shu yerda oching.")}</li></ol>
        <div className="flex flex-wrap gap-2">{url && <button className="btn" onClick={() => void share()}>📨 {t('Ustozga havola yuborish')}</button>}<button className="btn-ghost" onClick={() => pick.current?.click()}>📂 {t('Ustoz faylini ochish')}</button><button className="btn-ghost" aria-expanded={here} onClick={() => setHere(!here)}>🎤 {t('Shu telefonda yozish')}</button></div>
        <input ref={pick} type="file" accept=".txt,text/plain" hidden onChange={(e) => { void take(e.target.files?.[0]); e.target.value = ''; }} />
        {msg && <p role="status" className="text-emerald">{t(msg)}</p>}</div>
      {here && <TeacherRecorder />}
    </div>
  );
}
