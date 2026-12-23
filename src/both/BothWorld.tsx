import { useEffect, useRef, useState } from 'react';
import { buddy, familyTask, mumPhrases, parentPrompts, stories, weekId, type Story } from '../data/kids';
import { skills } from '../data/maths';
import { surahs } from '../data/quranSurahs';
import { quranWords } from '../data/quranVocab';
import { tajweedRules } from '../data/arabicData';
import { letterWords } from '../lib/letters';
import { ayahUrl, clipUrls, playUrl, QURAN_CACHE, saveOffline, say, stopAll, wordUrl } from '../lib/audio';
import { cancelled, cancelRecord, deletePrompt, getPrompt, promptIds, record, savePrompt } from '../lib/recorder';
import { addStars, dueWords, setKid, strongWords, useKid, week, wordOfDay } from '../lib/kidStore';
import { addXp, exportJson, importJson, patch, today, useApp } from '../lib/store';
import { ListenSetting } from '../components/Listen';
import { canSync, joinFamily, leaveFamily, startFamily, sync, useSync } from '../lib/sync';
import { SubTabs, useT } from '../components/ui';
import { wait } from '../kid/parts';
import { isTeacher } from '../lib/teacher';
import TeacherTab from './Teacher';

const voice = { en: 'emma', ru: 'anna' };
function MumTeaches() {
  const t = useT();
  const [i, setI] = useState(() => Math.floor(Date.now() / 864e5) % mumPhrases.length);
  const d = mumPhrases[i];
  return <div className="space-y-3"><p className="text-sm text-ink/70">{t("Ertalab beshta iborani o'rganing, kun davomida bolangizga ayting. Bugungi to'plam tanlangan.")}</p><div className="flex flex-wrap gap-2">{mumPhrases.map((x, k) => <button key={k} className={`chip ${k === i ? 'chip-on' : ''}`} onClick={() => setI(k)}>{x.lang === 'en' ? '🐰' : '🐻'} {t(x.title)}</button>)}</div>{d.rows.map(([a, uz]) => <div key={a} className="card flex justify-between items-center gap-3"><span><b className="text-lg">{a}</b><br />{t(uz)}</span><span className="flex gap-1"><button aria-label={t('Tinglash')} className="btn-ghost" onClick={() => void say(voice[d.lang], a)}>🔊</button><button aria-label={t('Sekin tinglash')} className="btn-ghost" onClick={() => void say(voice[d.lang], a, 0.75)}>🐢</button></span></div>)}</div>;
}
function DayWord() {
  const t = useT();
  useKid();
  const { w, lang } = wordOfDay(), other = lang === 'en' ? 'ru' : 'en';
  const Say = ({ l }: { l: 'en' | 'ru' }) => <div className="flex items-center justify-between border-t py-2"><b className="text-2xl">{w[l]}</b><span className="flex gap-1"><button aria-label={`${w[l]}: ${t('Tinglash')}`} className="btn-ghost" onClick={() => void say(buddy[l].voice, w[l])}>🔊</button><button aria-label={`${w[l]}: ${t('Sekin tinglash')}`} className="btn-ghost" onClick={() => void say(buddy[l].voice, w[l], 0.75)}>🐢</button></span></div>;
  return (
    <div className="card space-y-3"><div className="text-center"><span className="text-8xl">{w.pic}</span><p className="text-xl font-bold">{t(w.uz)}</p></div><Say l={lang} /><Say l={other} />
      <ol className="list-decimal pl-5 space-y-1 text-sm"><li>{t("Ertalab so'zni uch marta eshiting va ovoz chiqarib ayting.")}</li><li>{t("Kun davomida shu narsani ko'rganda bolangizga ayting va undan so'rang.")}</li><li>{t("Bugungi sayohatda bola shu so'zni birinchi bo'lib uchratadi.")}</li></ol></div>
  );
}
function FamilyTask() {
  const t = useT();
  const { family } = useKid();
  const id = weekId(), f = familyTask(id), done = family.includes(id);
  return (
    <div className="card space-y-3 text-center"><p className="text-sm text-ink/70">{t('Shu haftaning oilaviy topshirig\'i')}</p><div className="text-8xl">{f.pic}</div><h2 className="text-xl font-bold">{t(f.title)}</h2><p>{t(f.how)}</p>
      {done ? <p role="status" className="font-bold text-emerald">{t('Bajarildi: bolaga 5 ⭐, onaga 20 XP')}</p> : <button className="btn" onClick={() => { setKid({ family: [...family, id] }); addStars(5); addXp(20); }}>✅ {t('Birga bajardik')}</button>}
      <p className="text-sm text-ink/70">{t('Jami bajarilgan')}: {family.length}</p></div>
  );
}
function Bedtime() {
  const t = useT();
  const [s, setS] = useState<Story>();
  const run = useRef(0);
  const close = useRef<HTMLButtonElement>(null);
  const start = async (x: Story) => {
    const me = ++run.current; setS(x);
    for (const c of x.scenes) { if (me !== run.current) return; await say(voice[x.lang], c.text, 0.85); await wait(1800); }
  };
  const stop = () => { run.current++; stopAll(); setS(undefined); };
  useEffect(() => () => { run.current++; }, []);
  useEffect(() => { if (s) close.current?.focus(); }, [s]);
  return (
    <div className="space-y-3"><p className="text-sm text-ink/70">{t("Ekran qorayadi, faqat mayin ovoz qoladi.")}</p>
      {stories.filter((x) => x.bedtime).map((x) => <button key={x.id} className="card w-full text-left text-lg" onClick={() => void start(x)}>{x.cover} <b>{t(x.title)}</b> · {x.lang === 'en' ? t('Inglizcha') : t('Ruscha')}</button>)}
      {s && <div role="dialog" aria-modal="true" aria-label={t(s.title)} className="fixed inset-0 bg-black z-50 grid place-items-center"><button ref={close} className="text-indigo-300/60 text-6xl p-10 rounded-full" aria-label={t('Ertakni yopish')} onClick={stop}>🌙<span className="block text-base mt-4">{t('Yopish')}</span></button></div>}
    </div>
  );
}
function Goal() {
  const t = useT();
  const k = useKid(), s = useApp();
  const stars = week().reduce((a, d) => a + d.stars, 0);
  const pct = Math.min(100, Math.round((stars / k.goal) * 100));
  return <div className="card space-y-4"><p className="text-lg font-bold">{t("So'nggi 7 kun")}: ⭐ {stars} / {k.goal}</p><div className="h-5 rounded-full bg-emerald-soft overflow-hidden"><div className="h-full bg-gold" style={{ width: `${pct}%` }} /></div><p>{pct >= 100 ? t("Maqsadga yetdingiz! Va'da qilingan sovg'a vaqti 🎉") : t("Maqsadga yetganda birga bajaradigan ishni kelishib oling: park, pishiriq, mehmon.")}</p><p className="text-sm">{t('Ona seriyasi')}: 🔥 {s.streak}</p><label className="text-sm">{t('Haftalik maqsad')}: <select className="border rounded-lg px-2 py-1" value={k.goal} onChange={(e) => setKid({ goal: Number(e.target.value) })}>{[30, 60, 90, 120].map((n) => <option key={n} value={n}>{n} ⭐</option>)}</select></label></div>;
}
function OurVoices() {
  const t = useT();
  const [have, setHave] = useState<string[]>([]);
  const [rec, setRec] = useState<{ id: string; stop: () => Promise<Blob> }>();
  const [err, setErr] = useState('');
  const load = () => void promptIds().then((ids) => setHave(ids.filter((id) => !isTeacher(id))));
  useEffect(load, []);
  useEffect(() => cancelRecord, []);
  const mic = async (id: string) => {
    try {
      if (rec) { const b = await rec.stop(); setRec(undefined); await savePrompt(rec.id, b); load(); return; }
      setErr(''); setRec({ id, stop: await record() });
    } catch (e) { if (cancelled(e)) return; setRec(undefined); setErr("Yozib bo'lmadi. Brauzerda mikrofonga ruxsat bering."); }
  };
  const hear = async (id: string) => { const b = await getPrompt(id); if (b) { const u = URL.createObjectURL(b); await playUrl(u); URL.revokeObjectURL(u); } };
  return (
    <div className="space-y-3"><p>{t("Bola ko'rsatmalarni ona yoki dadasining ovozida eshitadi. Har birini bir marta yozing.")} <b>{have.length} / {parentPrompts.length}</b></p>{err && <p role="alert" className="text-red-700">{t(err)}</p>}
      {parentPrompts.map((p) => { const on = rec?.id === p.id; return <div key={p.id} className="card flex items-center justify-between gap-3"><span>{have.includes(p.id) && '✅ '}{t(p.text)}</span><span className="flex gap-1 shrink-0"><button aria-label={on ? t("To'xtatish") : t('Yozish')} disabled={!!rec && !on} className={`btn ${on ? '!bg-red-700' : ''}`} onClick={() => void mic(p.id)}>{on ? '⏹' : '🎤'}</button>{have.includes(p.id) && <><button aria-label={t('Tinglash')} className="btn-ghost" onClick={() => void hear(p.id)}>▶️</button><button aria-label={t("O'chirish")} className="btn-ghost" onClick={() => void deletePrompt(p.id).then(load)}>🗑️</button></>}</span></div>; })}
      <p className="text-xs text-ink/60">{t("Yozuvlar faqat shu qurilmada saqlanadi va zaxira fayliga kirmaydi.")}</p>
    </div>
  );
}
const CAST: [string, string, string][] = [['lily', 'Lily, bolalar uchun, inglizcha', "Hello! I'm Lily. Let's play!"], ['misha', 'Misha, bolalar uchun, ruscha', 'Приве́т! Я Ми́ша. Дава́й игра́ть!'], ['emma', 'Emma, inglizcha', 'My name is Madina.'], ['james', 'James, inglizcha', 'What is the problem?'], ['sara', 'Sara, inglizcha', "I'm fine, thank you. And you?"], ['anna', 'Anna, ruscha', 'Меня́ зову́т Мади́на.'], ['dmitriy', 'Dmitriy, ruscha', 'До́брый день! Что вы жела́ете?'], ['olga', 'Olga, ruscha', 'Здра́вствуйте! Меня́ зову́т Мари́я. А вас?']];
const SYNC_ERR = {
  net: "Internet yo'q yoki server javob bermadi. Natijalar shu qurilmada saqlangan, keyinroq o'zi yuboriladi.",
  code: "Bunday oila kodi topilmadi. Kodni tekshirib, qayta yozing.",
  full: "Joy yetmadi. Natijalar shu qurilmada saqlangan, lekin umumiy nusxaga yuborilmadi.",
  old: "Bu brauzer eski. Umumiy natija uchun telefonni yoki brauzerni yangilang.",
};
function Devices() {
  const t = useT();
  const s = useSync();
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const err = canSync() ? s.err : 'old';
  const copy = () => void navigator.clipboard.writeText(s.code).then(() => setCopied(true), () => setCopied(false));
  return (
    <div className="card space-y-3"><h2 className="font-bold">{t('Barcha qurilmalarda bitta natija')}</h2>
      {s.on ? <>
        <p>{t('Oila kodi')}: <b className="font-mono text-lg whitespace-nowrap select-all">{s.code}</b></p>
        <p className="text-sm text-ink/70">{t("Boshqa telefonda shu bo'limni oching va kodni yozing. Kodni saqlab qo'ying va faqat oilangizga bering: u bilan natijalarni ko'rish va o'zgartirish mumkin.")}</p>
        <div className="flex flex-wrap gap-2"><button className="btn-ghost" onClick={copy}>{copied ? t('Nusxalandi ✓') : `📋 ${t('Kodni nusxalash')}`}</button><button className="btn-ghost" disabled={s.busy} onClick={() => void sync()}>🔄 {t('Hozir yangilash')}</button><button className="btn-ghost" onClick={() => { if (window.confirm(t("Bu qurilma umumiy natijadan uziladi. Natijalar shu qurilmada qoladi. Davom etasizmi?"))) leaveFamily(); }}>{t('Uzish')}</button></div>
      </> : <>
        <p className="text-sm text-ink/70">{t("Telefon va planshetda o'rganilganlar birlashadi. Ma'lumot qurilmaning o'zida shifrlanadi, uni faqat oila kodi ochadi. Ovoz yozuvlari yuborilmaydi.")}</p>
        <button className="btn" disabled={s.busy || err === 'old'} onClick={() => void startFamily()}>{t('Birinchi qurilma: kod yaratish')}</button>
        <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); void joinFamily(code); }}>
          <label className="block">{t('Kodingiz bormi? Shu yerga yozing')}<br /><input className="border rounded-xl px-3 py-2 font-mono w-60 max-w-full uppercase" value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="XXXX-XXXX-XXXX-XXXX" /></label>
          <button className="btn-ghost" disabled={s.busy || err === 'old' || code.replace(/[^0-9a-z]/gi, '').length !== 16}>{t('Ulash')}</button></form>
      </>}
      {err ? <p role="alert" className="text-sm text-red-700">{t(SYNC_ERR[err])}</p> : <p role="status" className="text-sm text-emerald">{s.busy ? t('Yangilanmoqda...') : s.on && s.at ? `${t('Oxirgi yangilanish')}: ${new Date(s.at).toLocaleString('sv-SE').slice(0, 16)}` : ''}</p>}
    </div>
  );
}
function ParentRoom() {
  const t = useT();
  const k = useKid(), s = useApp();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [prog, setProg] = useState('');
  const days = week(), max = Math.max(1, ...days.map((d) => d.sec));
  const single = !!window.NURI_AUDIO, shared = useSync().on;
  const doExport = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' })); a.download = `nuri-ilm-zaxira-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const onImport = async (f?: File) => { if (f && confirmImport()) setMsg(importJson(await f.text()) ?? 'Zaxira tiklandi ✓'); };
  const confirmImport = () => window.confirm(t(shared ? "Hozirgi natijalar BARCHA ulangan qurilmalarda zaxiradagi bilan almashtiriladi. Davom etasizmi?" : "Hozirgi natijalar zaxiradagi bilan almashtiriladi. Davom etasizmi?"));
  const save = async (name: string, urls: string[]) => {
    try { const failed = await saveOffline(name, urls, (d, n) => setProg(`${d} / ${n}`)); setMsg(failed ? `${failed} ta fayl yuklanmadi. Internetni tekshirib, qayta bosing.` : 'Oflayn uchun saqlandi ✓'); }
    catch { setMsg("Bu brauzerda oflayn saqlash ishlamaydi."); }
    setProg('');
  };
  const saveQuran = () => {
    const u = new Set<string>();
    for (const x of surahs) for (const a of x.ayahs) { u.add(ayahUrl(x.id, a.n)); a.words.forEach((_, i) => u.add(wordUrl(x.id, a.n, i + 1))); }
    for (const w of quranWords) u.add(ayahUrl(w.verse.surah, w.verse.ayah));
    for (const r of tajweedRules) for (const e of r.examples) u.add(ayahUrl(e.surah, e.ayah));
    for (const w of letterWords) u.add(wordUrl(w.s, w.a, w.w));
    void save(QURAN_CACHE, [...u]);
  };
  return (
    <div className="space-y-4">
      <div className="card space-y-3"><h2 className="font-bold">{t('Bolaning haftasi')}</h2><div className="flex items-end gap-2 h-32">{days.map((d) => <div key={d.d} className="flex-1 text-center text-xs"><span>{Math.round(d.sec / 60)}</span><div className="bg-emerald rounded-t" style={{ height: `${(d.sec / max) * 80}px` }} />{d.d.slice(8)}</div>)}</div><p className="text-xs text-ink/60">{t('Kunlik daqiqalar')} · ⭐ {k.stars} · {t('Harflar')}: {k.letters.length} / 28 · {t("Uchragan so'zlar")}: {Object.keys(k.seen).filter((x) => /^(en|ru):/.test(x)).length} · {t("Mustahkam so'zlar")}: {strongWords()} · {t('Bugun qaytadigan')}: {dueWords('en').length + dueWords('ru').length}</p>
        <p className="text-sm font-semibold">{t('Matematika darajalari')}</p><div className="grid grid-cols-2 gap-x-4 text-sm">{skills.map((x) => <span key={x.id}>{x.pic} {t(x.title)}: {x.id in k.maths ? `${k.maths[x.id] + 1} / ${x.top + 1}` : t('boshlanmagan')}</span>)}</div>
        <label className="block">{t('Kunlik vaqt')}: <select className="border rounded-lg px-2 py-1" value={k.limit} onChange={(e) => setKid({ limit: Number(e.target.value) })}>{[10, 15, 20, 30, 45].map((n) => <option key={n} value={n}>{n} {t('daqiqa')}</option>)}</select></label></div>
      <div className="card space-y-2"><h2 className="font-bold">{t("Ovozlarni tinglab ko'ring")}</h2>{CAST.map(([v, n, x]) => <button key={v} className="btn-ghost w-full !justify-start" onClick={() => void say(v, x)}>🔊 {t(n)}</button>)}</div>
      <Devices />
      <div className="card space-y-3"><h2 className="font-bold">{t('Sozlamalar va zaxira')}</h2>
        <label className="flex items-center gap-2"><input type="checkbox" checked={s.cyr} onChange={(e) => patch({ cyr: e.target.checked })} />Ўзбекча матнлар кирилл алифбосида</label>
        <ListenSetting />
        <div className="flex flex-wrap gap-2"><button className="btn-ghost" onClick={doExport}>💾 {t('Zaxira nusxa')}</button><button className="btn-ghost" onClick={() => file.current?.click()}>📂 {t('Tiklash')}</button>{!single && <><button className="btn-ghost" disabled={!!prog} onClick={() => void save('nuri-ilm-audio-v2', clipUrls())}>⬇️ {t('Ingliz va rus ovozlarini saqlash')}</button><button className="btn-ghost" disabled={!!prog} onClick={saveQuran}>⬇️ {t("Qur'on tilovatini saqlash")}</button></>}</div>
        <input ref={file} type="file" accept="application/json" hidden onChange={(e) => { void onImport(e.target.files?.[0]); e.target.value = ''; }} />
        {(prog || msg) && <p role="status" className="text-emerald">{prog || t(msg)}</p>}
        <p className="text-xs text-ink/60">{t("Tilovat: Mishary Rashid Alafasy (Islamic Network). So'zma-so'z tilovat: Quran Foundation (Quran.com). Oyat ma'nolari: Shayx Muhammad Sodiq Muhammad Yusuf, izohlarsiz. Ingliz va rus ovozlari: Supertonic 3, sun'iy ovoz.")}</p></div>
    </div>
  );
}
const TABS = [['word', "Kun so'zi"], ['week', 'Hafta topshirig\'i'], ['mum', "Ona o'rgatadi"], ['bed', 'Uyqu oldi ertagi'], ['goal', 'Oila maqsadi'], ['voices', 'Bizning ovozlar'], ['teacher', 'Ustoz ovozi'], ['room', 'Ota-ona xonasi']] as [string, string][];
export default function BothWorld({ onExit }: { onExit: () => void }) {
  const t = useT();
  const [v, setV] = useState('word');
  useEffect(() => stopAll, []);
  return <div className="max-w-3xl mx-auto p-4 pb-16"><header className="flex items-center gap-3 mb-4"><button className="btn-ghost" onClick={onExit}>← {t('Bosh sahifa')}</button><h1 className="h1">{t('Birga')}</h1></header><SubTabs items={TABS} value={v} onChange={setV} />{v === 'word' && <DayWord />}{v === 'week' && <FamilyTask />}{v === 'mum' && <MumTeaches />}{v === 'bed' && <Bedtime />}{v === 'goal' && <Goal />}{v === 'voices' && <OurVoices />}{v === 'teacher' && <TeacherTab />}{v === 'room' && <ParentRoom />}</div>;
}
