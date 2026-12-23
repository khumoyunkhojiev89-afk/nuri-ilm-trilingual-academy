import { useMemo, useRef, useState } from 'react';
import { aiPrompt, askText, courseName, enKeep, HALF, hours, nextUnit, STEPS, units, type PathLang, type Unit } from '../lib/path';
import { playCard, trackName, unitCards } from '../lib/cards';
import { say, stopAll, vk } from '../lib/audio';
import { addCard, addXp, getState, mark, patch, useApp } from '../lib/store';
import { langOfDay } from '../lib/kidStore';
import { Lesson, LevelExam, LevelList } from './Lesson';
import QuranPath from './QuranPath';
import Choice, { type Item } from '../components/Choice';
import Shadow from '../components/Shadow';
import TileBuilder from '../components/TileBuilder';
import { shuffle } from '../components/Practice';
import { SpeakBtn, SubTabs, useT } from '../components/ui';

const LANGS: [PathLang | 'ar', string][] = [['ar', "Qur'on arab tili"], ['en', 'Ingliz tili'], ['ru', 'Rus tili']];
export const mainLang = (): PathLang => (getState().focus as PathLang) || langOfDay();

function Copy({ text, label }: { text: string; label: string }) {
  const t = useT();
  const [ok, setOk] = useState<boolean>();
  return <><button className="btn-ghost" onClick={() => navigator.clipboard.writeText(text).then(() => setOk(true), () => setOk(false))}>{ok ? `✓ ${t('Nusxa olindi')}` : `📋 ${t(label)}`}</button>
    {ok === false && <textarea readOnly aria-label={t('Matn')} className="w-full border rounded-xl p-2 text-sm" rows={5} value={text} onFocus={(e) => e.target.select()} />}</>;
}

/** One episode, eight short steps; she can stop after any of them and come back. */
function Episode({ u, onExit, onNext }: { u: Unit; onExit: () => void; onNext?: () => void }) {
  const t = useT();
  const s = useApp();
  const [at, setAt] = useState(-1);
  const [open, setOpen] = useState<number>();
  const [seen, setSeen] = useState(false);
  const [n, setN] = useState(0);
  const [model, setModel] = useState(false);
  const run = useRef(0);
  const keep = u.lang === 'en' ? enKeep : undefined;
  const cards = unitCards[u.id];
  // The shortest sentences: three to build, four to say aloud.
  const short = useMemo(() => u.lines.map((x) => ({ x, n: x.text.split(' ').length })).filter((y) => y.n >= 3).sort((p, q) => p.n - q.n).map((y) => y.x), [u]);
  const build = useMemo(() => shuffle(short.slice(0, 6)).slice(0, 3), [short]);
  const aloud = useMemo(() => u.lines.filter((x) => short.slice(0, 4).includes(x)), [u, short]);
  const stop = () => { run.current++; setAt(-1); stopAll(); };
  const all = async (rate: number) => { stop(); const me = run.current; for (const [k, x] of u.lines.entries()) { setAt(k); if (!(await say(x.voice, x.text, rate)) || me !== run.current) break; } if (me === run.current) { setAt(-1); setSeen(true); } };
  const onDone = (i: number) => {
    if (i === 1) for (const c of cards) addCard({ id: c.id, track: u.lang });
    if (i + 1 === HALF || i + 1 === STEPS.length) mark('path');
  };

  return (
    <Lesson u={u} steps={STEPS} words={cards.length} stop={stop} onDone={onDone} onGo={() => { setN(0); setOpen(undefined); }} onExit={onExit} onNext={onNext} next={units[u.lang][u.n]}>{(i, done) => { const next = (label = 'Davom etish') => <button className="btn w-full !py-4" onClick={done}>{t(label)}</button>; return <>
      {i === 0 && <><div className="card text-center space-y-4"><p className="text-7xl">{u.pic}</p><p>{t("Matnga qaramay tinglang. Hammasini tushunish shart emas: kim gapiryapti, nima bo'lyapti?")}</p>
        <div className="flex justify-center gap-2"><button className="btn text-lg" onClick={() => void all(1)}>🔊 {t('Tinglash')}</button><button className="btn-ghost" onClick={() => void all(0.8)}>🐢 {t('Sekin')}</button></div>
        {at >= 0 && <p className="text-sm text-ink/60" role="status">{at + 1} / {u.lines.length}</p>}</div>{seen || (s.step[u.id] ?? 0) > 0 ? next() : <button className="btn-ghost w-full" onClick={done}>{t("Ovozsiz davom etish")}</button>}</>}

      {i === 1 && <><p className="text-sm text-ink/70">{t("Har bir so'zni eshiting va ovoz chiqarib qaytaring.")}</p><div className="card divide-y">{cards.map((c) => <button key={c.id} className="w-full py-2 flex items-center justify-between text-left" onClick={() => void playCard(c)}><span><b className="text-lg">{c.front}</b> — {t(c.back)}</span><span aria-hidden>🔊</span></button>)}</div>
        {n === 0 ? <button className="btn w-full" onClick={() => setN(1)}>{t("Tekshirib ko'raman")}</button> : <Choice key={u.id} items={shuffle(cards).slice(0, 6).map((c): Item => ({ q: t(c.back), o: [c.front, ...shuffle(cards.filter((x) => x.back !== c.back)).slice(0, 3).map((x) => x.front)] }))} onDone={done} />}</>}

      {i === 2 && <><p className="text-sm text-ink/70">{t("Gapni bossangiz, ovozi va tarjimasi chiqadi.")}</p><div className="flex gap-2"><button className="btn" onClick={() => void all(1)}>🔊 {t('Hammasi')}</button><button className="btn-ghost" onClick={() => void all(0.8)}>🐢 {t('Sekin')}</button>{at >= 0 && <button className="btn-ghost" onClick={stop}>⏹ {t("To'xtatish")}</button>}</div>
        <div className="card space-y-1">{u.lines.map((x, k) => <button key={k} className={`block w-full text-left text-lg rounded-lg px-2 py-1 ${at === k || open === k ? 'bg-gold-soft' : ''}`} onClick={() => { stop(); setOpen(k); void say(x.voice, x.text); }}>{x.who !== 'N' && '— '}{x.text}{open === k && <span className="block text-sm text-ink/70">{t(x.uz)}</span>}</button>)}</div>{next("O'qib chiqdim")}</>}

      {i === 3 && <Choice key="q" items={u.qs.map((x) => ({ q: x.q, o: x.o }))} onDone={done} />}

      {i === 4 && <><div className="card space-y-2"><h3 className="font-bold">{t(u.grammar.title, keep)}</h3>{u.grammar.body.map((b) => <p key={b}>{t(b, keep)}</p>)}</div><Choice key="g" items={u.grammar.tasks.map((x) => ({ q: askText(x.q, u.lang, t), o: x.o }))} onDone={done} /></>}

      {i === 5 && <><div className="card space-y-3"><p className="text-sm text-ink/60">{n + 1} / {build.length}</p><SpeakBtn k={vk(build[n].voice, build[n].text)} /><TileBuilder key={n} task={{ uz: build[n].uz, answer: build[n].text.split(' ') }} onResult={(ok) => { if (ok) setOpen(n); }} /></div>
        {open === n ? (n + 1 < build.length ? <button className="btn w-full" onClick={() => setN(n + 1)}>{t('Keyingi')}</button> : next()) : <button className="btn-ghost w-full" onClick={() => (n + 1 < build.length ? setN(n + 1) : done())}>{t("O'tkazib yuborish")}</button>}</>}

      {i === 6 && <><p className="text-sm text-ink/70">{t("Eshiting, soya kabi ortidan ayting, keyin yozib solishtiring.")}</p><div className="card"><Shadow key={n} src={aloud[n].text} uz={aloud[n].uz} k={vk(aloud[n].voice, aloud[n].text)} /></div>{n + 1 < aloud.length ? <button className="btn w-full" onClick={() => setN(n + 1)}>{t('Keyingi')} ({n + 1} / {aloud.length})</button> : next()}</>}

      {i === 7 && <><div className="card space-y-2"><h3 className="font-bold">🎤 {t('Ayting')}</h3><p>{t(u.speak, keep)}</p><Copy label="AI bilan suhbat uchun matn" text={aiPrompt(u)} /><p className="text-xs text-ink/60">{t("Nusxani istalgan AI suhbatdoshga qo'ying: u shu hikoya haqida siz bilan gaplashadi va xatolarni o'zbekcha tushuntiradi.")}</p></div>
        <div className="card space-y-2"><h3 className="font-bold">✍️ {t('Yozing')}</h3><p>{t(u.write.task, keep)}</p><textarea aria-label={t('Javobingiz')} lang={u.lang} rows={5} className="w-full border rounded-xl p-3 text-lg" value={s.notes[u.id] ?? ''} onChange={(e) => patch({ notes: { ...getState().notes, [u.id]: e.target.value } })} />
          <div className="flex flex-wrap gap-2"><button className="btn-ghost" onClick={() => setModel(!model)}>{model ? t('Namunani yopish') : t("Namunani ko'rsatish")}</button>{s.notes[u.id]?.trim() && <Copy label="Xatolarni tekshirtirish uchun matn" text={aiPrompt(u, s.notes[u.id])} />}</div>{model && <p className="bg-gold-soft rounded-xl p-3">{u.write.model}</p>}</div>{next('Qismni tugatish')}</>}
    </>; }}</Lesson>
  );
}

const EXAM = { grammar: 8, listen: 6, words: 6 };
const examOf = (l: PathLang, lv: string, t: ReturnType<typeof useT>): Item[] => {
  const us = units[l].filter((u) => u.level === lv), lines = us.flatMap((u) => u.lines), cs = us.flatMap((u) => unitCards[u.id]);
  const other = <T,>(pool: T[], f: (x: T) => string, not: string) => shuffle([...new Set(pool.map(f))].filter((x) => x !== not)).slice(0, 3);
  return [
    ...shuffle(us.flatMap((u) => u.grammar.tasks.map((x) => ({ q: askText(x.q, l, t), o: x.o })))).slice(0, EXAM.grammar),
    ...shuffle(lines).slice(0, EXAM.listen).map((x): Item => ({ q: t("Nima deyildi?"), play: () => void say(x.voice, x.text), uz: true, o: [x.uz, ...other(lines, (y) => y.uz, x.uz)] })),
    ...shuffle(cs).slice(0, EXAM.words).map((c): Item => ({ q: c.front, uz: true, o: [c.back, ...other(cs, (y) => y.back, c.back)] })),
  ];
};

const WHERE: Record<PathLang, [string, string][]> = {
  en: [['A0-A2', "Peppa Pig (bolangiz bilan birga), British Council «LearnEnglish»"], ['B1-B2', '«6 Minute English» podkasti, BBC Learning English'], ['C1', "Ingliz tilidagi kitoblar, ma'ruzalar va siz yaxshi ko'rgan mavzudagi podkastlar"]],
  ru: [['A0-A2', '«Смешарики» (bolangiz bilan birga), «Slow Russian» podkasti'], ['B1-B2', '«Slow Russian», rus tilidagi oilaviy filmlar'], ['C1', "«Радио Arzamas» ma'ruzalari, Chexov hikoyalari"]],
};
const GOAL = { en: 800, ru: 1100 };
/** What no app can give: real films, books and people. She logs the time and brings back words. */
export function RealLife({ l }: { l: PathLang }) {
  const t = useT();
  const s = useApp();
  const [term, setTerm] = useState(''), [uz, setUz] = useState('');
  const add = (m: number) => { patch({ mins: { ...getState().mins, [l]: Math.max(0, (getState().mins[l] ?? 0) + m) } }); if (m > 0) { addXp(Math.round(m / 2)); if (!nextUnit(l)) mark('path'); } };
  const mine = s.own.filter((w) => w.track === l), h = hours(l, s);
  return (
    <div className="space-y-3">
      <div className="card space-y-2"><h2 className="font-bold">🌍 {t('Tirik til')}: {Math.round(h)} / {GOAL[l]} {t('soat')}</h2><p className="text-sm text-ink/70">{t("C1 darajaga ilova yolg'iz olib bormaydi. Taxminan shuncha soat tinglash, o'qish va suhbat kerak. Ko'rgan, o'qigan, gaplashgan vaqtingizni qo'shing.")}</p><div className="h-3 rounded-full bg-emerald-soft overflow-hidden"><div className="h-full bg-gold" style={{ width: `${Math.min(100, (h / GOAL[l]) * 100)}%` }} /></div><div className="flex gap-2">{[10, 30, 60].map((m) => <button key={m} className="btn-ghost" onClick={() => add(m)}>+{m} {t('daq')}</button>)}{(s.mins[l] ?? 0) > 0 && <button className="btn-ghost" onClick={() => add(-10)}>−10</button>}</div>
        <ul className="text-sm space-y-1">{WHERE[l].map(([lv, x]) => <li key={lv}><b className="text-gold">{lv}</b> {t(x, new Set(x.toLowerCase().match(/peppa|pig|british|council|learnenglish|minute|english|bbc|learning|slow|russian|arzamas/g) ?? []))}</li>)}</ul></div>
      <form className="card space-y-2" onSubmit={(e) => { e.preventDefault(); const id = `my:${l}:${term.trim().toLowerCase()}`; patch({ own: [...s.own.filter((w) => w.id !== id), { id, track: l, term: term.trim(), uz: uz.trim() }] }); addCard({ id, track: l }); setTerm(''); setUz(''); }}>
        <h2 className="font-bold">📓 {t("Mening so'zlarim")} ({mine.length})</h2><p className="text-sm text-ink/70">{t("Kino yoki kitobda uchragan so'zni qo'shing, u ham takrorlashga tushadi.")}</p>
        <div className="grid sm:grid-cols-2 gap-2"><input aria-label={t("So'z")} placeholder={t("So'z")} lang={l} className="border rounded-xl px-3 py-2" value={term} onChange={(e) => setTerm(e.target.value)} /><input aria-label={t("Ma'nosi")} placeholder={t("Ma'nosi")} className="border rounded-xl px-3 py-2" value={uz} onChange={(e) => setUz(e.target.value)} /></div><button className="btn" disabled={!term.trim() || !uz.trim()}>{t("Qo'shish")}</button>
        {mine.slice(-10).reverse().map((w) => <p key={w.id} className="flex justify-between border-t py-1"><span><b>{w.term}</b> — {t(w.uz)}</span><button type="button" aria-label={`${t("O'chirish")}: ${w.term}`} className="text-ink/50 px-2" onClick={() => { const { [w.id]: _, ...srs } = getState().srs; patch({ own: getState().own.filter((x) => x.id !== w.id), srs }); }}>✕</button></p>)}
      </form>
    </div>
  );
}

export default function Path({ go }: { go: (id: string) => void }) {
  const t = useT();
  const s = useApp();
  const [l, setL] = useState<PathLang | 'ar'>(mainLang);
  const [u, setU] = useState<Unit>();
  const [exam, setExam] = useState<string>();
  const tabs = <SubTabs items={LANGS} value={l} onChange={setL} />;
  if (l === 'ar') return <QuranPath go={go} tabs={tabs} />;
  if (u) return <Episode key={u.id} u={u} onExit={() => setU(undefined)} onNext={() => setU(units[u.lang][u.n])} />;
  if (exam) return <LevelExam track={l} title={trackName[l]} lv={exam} units={units[l]} make={() => examOf(l, exam, t)} onExit={() => setExam(undefined)} />;
  const next = nextUnit(l, s.read, s.level[l]), count = units[l].filter((x) => s.read.includes(x.id)).length;
  return (
    <div className="space-y-4">
      {tabs}
      <div className="card space-y-3"><div className="flex justify-between"><b>«{courseName[l]}»</b><span>{count} / {units[l].length}</span></div><p className="text-sm text-ink/70">{t(l === 'en' ? "Madina buvisining sandig'idan ko'k daftar topadi. Undagi sir uni Edinburggacha olib boradi." : "Zarina yangi hovliga ko'chadi. Keksa qo'shnisi, eski chinor va yo'qolgan aka haqida hikoya.")} {t("Har qismda til bir pog'ona qiyinlashadi: A0 dan C1 gacha.")}</p>
        {next ? <button className="btn w-full !py-4 text-lg" onClick={() => setU(next)}>{next.pic} {s.step[next.id] ? t('Davom ettirish') : t('Boshlash')}: {next.n}. {t(next.title)}</button> : <p className="font-bold text-emerald">{t("Hikoya tugadi! Endi kitoblar va suhbat vaqti.")}</p>}
        <fieldset className="text-sm"><legend className="text-ink/70 mb-1">{t("Kundalik hikoya qaysi tilda bo'lsin? Avval bitta tilga urg'u bersangiz, tezroq gapirasiz.")}</legend><div className="flex flex-wrap gap-2">{([['en', 'Inglizcha'], ['ru', 'Ruscha'], ['', 'Navbat bilan']] as const).map(([k, x]) => <button key={k} aria-pressed={s.focus === k} className={`chip ${s.focus === k ? 'chip-on' : ''}`} onClick={() => patch({ focus: k })}>{t(x)}</button>)}</div></fieldset>
      </div>
      <LevelList track={l} units={units[l]} next={next} steps={STEPS.length} onOpen={setU} onExam={setExam} />
      <RealLife l={l} />
    </div>
  );
}
