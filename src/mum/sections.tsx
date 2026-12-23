import { useMemo, useRef, useState } from 'react';
import { buddy, type Lang } from '../data/kids';
import { nahv } from '../data/nahv';
import { quranWords } from '../data/quranVocab';
import { placement, texts, writingPrompts, type Text } from '../data/reading';
import { enWords } from '../data/englishVocab';
import { cardOf, cards, hasSound, LEVELS, nextNew, playCard, stripStress, trackName, type Card, type Track } from '../lib/cards';
import { playAyah, playWord, say, stopAll } from '../lib/audio';
import Shadow from '../components/Shadow';
import Choice from '../components/Choice';
import Reader, { Meter, nextSurah } from './Reader';
import SurahLab from '../components/SurahLab';
import { ayah, drill, NAMES, qword } from '../lib/quran';
import { mainLang } from './Path';
import { nextUnit, STEPS } from '../lib/path';
import { dueCount } from '../lib/sm2';
import { addCard, addXp, doneToday, getState, isDone, mark, noteAnswer, patch, toggleIn, useApp } from '../lib/store';
import { today } from '../lib/store';
import { langOfDay, wordOfDay } from '../lib/kidStore';
import Steps, { nextAr, nextRu } from '../components/Steps';
import ArabicAlphabet from '../components/ArabicAlphabet';
import RussianAlphabet from '../components/RussianAlphabet';
import LangHub, { type V } from '../components/LangHub';
import QuranVocabView from '../components/QuranVocabView';
import { Flashcards, Quiz, shuffle } from '../components/Practice';
import { enConfig, ruConfig } from '../components/langConfigs';
import { SpeakBtn, SubTabs, useT } from '../components/ui';

export type Go = (id: string) => void;
const LANGS: [Lang, string][] = [['en', 'Ingliz tili'], ['ru', 'Rus tili']];
const main = { en: 'emma', ru: 'anna' };
const PRAISE = "To'g'ri!";

const ENOUGH = 30; // reviews that are enough for one day
/** She reads Arabic words only after she knows the letters and vowels. */
const canReadAr = (read: string[]) => read.includes('ar0:10');
export function Today({ go }: { go: Go }) {
  const t = useT();
  const s = useApp();
  const due = dueCount(s.srs), lang = mainLang(), enough = (doneToday().n ?? 0) >= ENOUGH;
  const ar = nextAr(), nextNahv = nahv.find((n) => !s.read.includes('nahv:' + n.id));
  const letters = lang === 'ru' ? nextRu() : undefined, u = nextUnit(lang, s.read, s.level[lang]), at = u ? s.step[u.id] ?? 0 : 0;
  // Away for more than three days: no pile of debts, a short way back in.
  const [away] = useState(() => { const x = getState().lastActive; return !!x && x < new Date(Date.now() - 4 * 864e5).toLocaleDateString('sv-SE'); });
  const { w, lang: wl } = wordOfDay();
  const started = s.newDay === today();
  const start = () => {
    if (!started) {
      if (!away) {
        for (const c of nextNew(lang, s.srs, 6, s.level[lang])) addCard({ id: c.id, track: lang });
        if (canReadAr(s.read)) for (const c of nextNew('ar', s.srs, 4)) addCard({ id: c.id, track: 'ar' });
      }
      patch({ newDay: today() });
    }
    go('words');
  };
  const surah = new Date().getDate() % 2 === 0 || !nextNahv; // grammar and reading take turns
  const plan: { id: string; a: string; b: string; ok: boolean; f: () => void }[] = [
    { id: 'words', a: `So'zlar: ${trackName[lang]}`, b: started && (enough || isDone('words')) ? 'Bugunga yetarli takrorladingiz' : due ? `${due} ta karta kutmoqda${due > ENOUGH ? `, bugunga ${ENOUGH} tasi yetarli` : ''}, 6 daqiqa` : started ? "Bugungi so'zlar tugadi" : away ? 'Faqat takrorlash, 5 daqiqa' : "6 ta yangi so'z va takrorlash, 6 daqiqa", ok: started && (!due || enough || isDone('words')), f: start },
    letters ? { id: 'path', a: `Rus harflari: ${letters.title}`, b: "Avval harflar, keyin hikoya. 6 daqiqa", ok: isDone('path'), f: () => go('ruletters') }
      : { id: 'path', a: u ? `Hikoya, ${u.n}-qism: ${u.title}` : "Hikoya tugagan: kitob yoki film", b: u ? `${trackName[lang]}, ${u.level}. ${at ? `${at}/${STEPS.length} bosqich tayyor` : 'Tinglash, so\'z, o\'qish'}, 10 daqiqa` : trackName[lang], ok: isDone('path'), f: () => go('path') },
    ar ? { id: 'quran', a: `Qur'on: ${ar.id}-dars. ${ar.title}`, b: "Arab harflari noldan, 7 daqiqa", ok: isDone('quran'), f: () => go('letters') }
      : { id: 'quran', a: surah ? `Qur'on o'qish: ${NAMES[nextSurah(s.read)][0]} surasi` : `Nahv: ${nextNahv!.title}`, b: "Qur'on arab tili, 7 daqiqa", ok: isDone('quran'), f: () => go(surah ? 'quran' : 'nahv') },
  ];
  const left = plan.filter((p) => !p.ok).length;
  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex justify-between font-semibold"><span>{left ? `${t('Bugungi reja')}: ${plan.length - left} / ${plan.length}` : t('Bugungi reja bajarildi. Barakalla! 🌙')}</span><span>{s.todayXp} XP · 🔥 {s.streak}</span></div>
        <div className="h-3 rounded-full bg-emerald-soft mt-2 overflow-hidden" role="progressbar" aria-valuenow={plan.length - left} aria-valuemin={0} aria-valuemax={plan.length} aria-label={t('Bugungi reja')}><div className="h-full bg-gold" style={{ width: `${((plan.length - left) / plan.length) * 100}%` }} /></div>
        <p className="text-sm text-ink/70 mt-2">{t("Jami 25 daqiqa. Ketma-ket ikki kun dam olsangiz ham seriya uzilmaydi.")}</p>
      </div>
      {away && <div className="card border-gold bg-gold-soft"><b>🌷 {t('Qaytganingiz zo\'r!')}</b><p className="text-sm">{t("Tanaffus oddiy narsa, hech narsa yo'qolmadi. Bugun yangi so'z yo'q: bir necha kartani takrorlang va hikoyaning oxirgi qismini tinglang.")}</p></div>}
      <Meter />
      {new Date().getDay() === 5 && <button className="card w-full text-left border-gold bg-gold-soft" onClick={() => go('week')}><b>📅 {t('Juma: haftalik sharh')}</b><br /><span className="text-sm">{t("Bu hafta nimani o'rgandingiz, eng qiyin 10 so'z va qisqa test.")}</span></button>}
      {plan.map((p, i) => <button key={p.id} onClick={p.f} className={`card w-full flex items-center gap-4 text-left active:scale-[.99] ${p.ok ? 'opacity-70' : ''}`}><span aria-label={p.ok ? t('Bajarildi') : `${i + 1}`} className={`w-10 h-10 shrink-0 rounded-full font-bold grid place-items-center ${p.ok ? 'bg-gold text-ink' : 'bg-emerald text-white'}`}>{p.ok ? '✓' : i + 1}</span><span><b>{t(p.a)}</b><br /><span className="text-sm text-ink/70">{t(p.b)}</span></span></button>)}
      <div className="card flex items-center gap-4"><span className="text-5xl">{w.pic}</span><span className="flex-1"><span className="text-sm text-ink/70">{t('Kun so\'zi: bugun bolangiz ham shu so\'zni eshitadi')}</span><br /><b className="text-xl">{w[wl]}</b> · {t(w.uz)}</span><button className="btn-ghost" aria-label={t('Tinglash')} onClick={() => void say(buddy[wl].voice, w[wl])}>🔊</button></div>
      {!s.level.en && !s.level.ru && <button className="text-sm text-emerald underline" onClick={() => go('level')}>{t("Agar tillarni qisman bilsangiz, avval qisqa testdan o'ting")}</button>}
    </div>
  );
}

const quizOf = (list: Card[], n: number) => shuffle(list).slice(0, n).map((c, i) => ({ c, listen: i % 2 === 0 && !!c.key, options: shuffle([c.back, ...shuffle([...new Set(cards[c.track].map((x) => x.back))].filter((b) => b !== c.back)).slice(0, 3)]) }));
/** Hears a word she has met and picks its meaning; the written word shows after the answer. */
function ListenWords() {
  const t = useT();
  const [l, setL] = useState<Lang>(langOfDay);
  const [n, setN] = useState(0);
  const qs = useMemo(() => { const s = getState(), mine = cards[l].filter((c) => s.srs[c.id]); return quizOf(mine.length >= 8 ? mine : [...mine, ...nextNew(l, s.srs, 8 - mine.length, s.level[l])], 8); }, [l, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [got, setGot] = useState<string>();
  const q = qs[i];
  const reset = () => { setI(0); setGot(undefined); };
  const pick = (o: string) => { if (got) return; setGot(o); noteAnswer(q.c.id, o === q.c.back); if (o === q.c.back) addXp(2); };
  return (
    <div className="space-y-3">
      <SubTabs items={LANGS} value={l} onChange={(x) => { setL(x); reset(); }} />
      {!q ? <div className="card text-center space-y-3"><p className="text-xl font-bold">{t("Barakalla! 8 ta so'z tingladingiz.")}</p><button className="btn" onClick={() => { setN(n + 1); reset(); }}>{t('Yana')}</button></div>
        : <div className="card text-center space-y-4"><p className="text-sm text-ink/60">{i + 1} / {qs.length}</p>
          <div className="flex justify-center gap-2"><button className="btn text-xl" onClick={() => void playCard(q.c)}>🔊 {t('Tinglash')}</button><button className="btn-ghost" aria-label={t('Sekin tinglash')} onClick={() => void playCard(q.c, true)}>🐢</button></div>
          <div className="grid gap-2">{q.options.map((o) => <button key={o} disabled={!!got} className={`btn-ghost ${got && o === q.c.back ? '!bg-emerald-soft !border-emerald' : ''} ${got === o && o !== q.c.back ? '!bg-red-100 !border-red-500' : ''}`} onClick={() => pick(o)}>{t(o)}</button>)}</div>
          {got && <div role="status" className="flex justify-between items-center"><b className="text-xl">{q.c.front} {q.c.phon && <span className="text-sm font-normal text-ink/60">[{t(q.c.phon)}]</span>}</b><button className="btn" onClick={() => { if (i + 1 === qs.length) mark('listen'); setGot(undefined); setI(i + 1); }}>{t('Keyingi')}</button></div>}</div>}
    </div>
  );
}
/** Friday: what was learned in seven days, the ten weakest words, one short test on both. */
export function Week() {
  const t = useT();
  const s = useApp();
  const from = new Date(Date.now() - 6 * 864e5).toLocaleDateString('sv-SE');
  const fresh = Object.values(s.srs).filter((c) => (c.at ?? '') >= from).map((c) => cardOf(c.id)).filter((c): c is Card => !!c);
  const weak = Object.values(s.srs).filter((c) => s.miss[c.id] || c.ease < 2.5).sort((a, b) => (s.miss[b.id] ?? 0) - (s.miss[a.id] ?? 0) || a.ease - b.ease).slice(0, 10).map((c) => cardOf(c.id)).filter((c): c is Card => !!c);
  const [qs, setQs] = useState<ReturnType<typeof quizOf>>();
  const list = (ws: Card[]) => ws.map((c) => <div key={c.id} className="flex justify-between items-center border-t py-1"><span><b className={c.track === 'ar' ? 'ar text-2xl' : ''}>{c.front}</b> — {t(c.back)}</span>{hasSound(c) && <SpeakBtn small slow={false} onPlay={() => void playCard(c)} />}</div>);
  if (qs) return <Exam key={qs[0].c.id} qs={qs} track="week" onDone={() => setQs(undefined)} />;
  const pool = [...new Set([...weak, ...fresh])];
  return (
    <div className="space-y-4">
      <div className="card"><h2 className="font-bold">{t("Bu hafta")}: {fresh.length} {t("ta yangi so'z")}</h2>{fresh.length ? list(fresh) : <p className="text-sm text-ink/70">{t("Hali yangi so'z yo'q. «Bugun» bo'limidan boshlang.")}</p>}</div>
      <div className="card"><h2 className="font-bold">{t("Eng qiyin so'zlar")} ({weak.length})</h2>{weak.length ? list(weak) : <p className="text-sm text-ink/70">{t("Hozircha qiyin so'z yo'q.")}</p>}</div>
      {pool.length > 0 && <button className="btn w-full !py-4" onClick={() => setQs(quizOf(pool, 12))}>{t('Haftalik testni boshlash')}</button>}
      {s.exams.filter((e) => e.track === 'week').slice(0, 8).map((e, k) => <p key={k} className="text-sm">{e.date} · <b>{e.score}%</b></p>)}
    </div>
  );
}

export function LevelTest() {
  const t = useT();
  const s = useApp();
  const [l, setL] = useState<Lang>();
  const [i, setI] = useState(0);
  const [right, setRight] = useState<string[]>([]);
  if (!l) return <div className="grid sm:grid-cols-2 gap-3">{LANGS.map(([k, n]) => <button key={k} className="card text-left" onClick={() => { setL(k); setI(0); setRight([]); }}><b className="text-lg">{t(n)}</b><br />{t('Daraja')}: <b>{s.level[k] ?? t('aniqlanmagan')}</b><br /><span className="text-emerald underline">{t('Testni boshlash')}</span></button>)}</div>;
  const qs = placement[l], q = qs[i];
  if (!q) {
    const failed = LEVELS.find((x) => qs.filter((y) => y.level === x).length !== right.filter((y) => y === x).length);
    const level = failed ?? 'C1';
    return <div className="card space-y-3 text-center"><p>{t('Taxminiy darajangiz')}</p><p className="text-4xl font-bold text-emerald">{level}</p><p className="text-sm text-ink/70">{t("Bu qisqa test, rasmiy sertifikat emas. Shu darajadan boshlang.")}</p><button className="btn" onClick={() => { patch({ level: { ...s.level, [l]: level } }); addXp(10); setL(undefined); }}>{t('Saqlash')}</button></div>;
  }
  return <div className="card space-y-3"><p className="text-sm text-ink/60">{i + 1} / {qs.length}</p><p className="text-xl font-semibold">{q.q}</p><div className="grid gap-2">{q.options.map((o, k) => <button key={o} className="btn-ghost" onClick={() => { if (k === q.answer) setRight([...right, q.level]); setI(i + 1); }}>{o}</button>)}<button className="text-sm text-ink/70 underline" onClick={() => setI(i + 1)}>{t('Bilmayman')}</button></div></div>;
}

/** Hard English sounds for Uzbek speakers, taught on words that are already voiced. */
const EN_SOUNDS: { s: string; tip: string; words: string[] }[] = [
  { s: 'th', tip: "Til uchini tishlar orasiga qo'ying va puflang. «s» yoki «z» emas.", words: ['three', 'mother', 'father', 'thirsty', 'month'] },
  { s: 'w', tip: "Lablarni «u» kabi dumaloq qiling, tishga tegizmang. «v» emas.", words: ['water', 'window', 'week', 'winter', 'wind'] },
  { s: 'ng', tip: "Tilning orqasi tanglayga tegadi, «g» alohida eshitilmaydi: «ming» so'zidagi kabi.", words: ['morning', 'evening', 'long', 'spring'] },
  { s: 'æ', tip: "Og'izni keng oching: «a» va «e» orasidagi tovush.", words: ['apple', 'hand', 'bad', 'bank', 'cat', 'bag', 'map'] },
];
export function Sounds() {
  const t = useT();
  const [v, setV] = useState<'ar' | 'ru' | 'en'>('ar');
  return (
    <div>
      <SubTabs items={[['ar', 'Arab harflari'], ['ru', 'Kirill va talaffuz'], ['en', 'Ingliz tovushlari']]} value={v} onChange={setV} />
      {v === 'ar' && <ArabicAlphabet />}{v === 'ru' && <RussianAlphabet />}
      {v === 'en' && <div className="space-y-3">{EN_SOUNDS.map((x) => <div key={x.s} className="card"><h2 className="font-bold text-xl text-emerald">{x.s}</h2><p className="text-sm">{t(x.tip)}</p><ul className="divide-y">{enWords.filter((w) => x.words.includes(w.term)).map((w) => <li key={w.id} className="py-1 flex justify-between items-center"><span><b>{w.term}</b> — {t(w.uz)}</span><SpeakBtn small k={w.id} /></li>)}</ul></div>)}</div>}
    </div>
  );
}
export const ArLetters = () => <Steps lang="ar" />; export const RuLetters = () => <Steps lang="ru" />;
export function Words() {
  const [v, setV] = useState<'srs' | 'quiz' | 'en' | 'ru' | 'ar'>('srs');
  const [n, setN] = useState(0);
  return (
    <div>
      <SubTabs items={[['srs', 'Takrorlash'], ['quiz', 'Viktorina'], ['en', 'Inglizcha'], ['ru', 'Ruscha'], ['ar', "Qur'on so'zlari"]]} value={v} onChange={setV} />
      {v === 'srs' && <Flashcards />}{v === 'quiz' && <Quiz key={n} track="all" onExit={() => setN(n + 1)} />}
      {v === 'en' && <LangHub cfg={enConfig} view="vocab" />}{v === 'ru' && <LangHub cfg={ruConfig} view="vocab" />}{v === 'ar' && <QuranVocabView />}
    </div>
  );
}
const Hub = (view: V) => function HubSection() {
  const [l, setL] = useState<Lang>('en');
  return <div><SubTabs items={LANGS} value={l} onChange={setL} /><LangHub key={l} cfg={l === 'en' ? enConfig : ruConfig} view={view} /></div>;
};
export const Grammar = Hub('grammar'); export const Dialogs = Hub('dialogs'); export const Roles = Hub('role');

function TextList({ onPick }: { onPick: (x: Text) => void }) {
  const t = useT();
  const { read } = useApp();
  const [l, setL] = useState<Lang>('en');
  return <div><SubTabs items={LANGS} value={l} onChange={setL} /><div className="space-y-2">{texts.filter((x) => x.lang === l).map((x) => <button key={x.id} className="card w-full text-left flex justify-between" onClick={() => onPick(x)}><span><span className="text-gold font-bold mr-2">{x.level}</span>{t(x.title)}</span>{read.includes(x.id) && '✅'}</button>)}</div></div>;
}
function Questions({ x }: { x: Text }) {
  const t = useT();
  const [a, setA] = useState<Record<number, number>>({});
  const all = Object.keys(a).length === x.qs.length;
  const choose = (i: number, k: number) => {
    if (i in a) return;
    const n = { ...a, [i]: k }; setA(n);
    if (Object.keys(n).length === x.qs.length) { addXp(10); mark('listen'); if (!getState().read.includes(x.id)) toggleIn('read', x.id); }
  };
  return <div className="space-y-3">{x.qs.map((q, i) => <div key={i} className="card space-y-2"><p className="font-semibold">{q.q}</p><div className="flex flex-wrap gap-2">{q.options.map((o, k) => <button key={o} className={`chip ${i in a && k === q.answer ? 'chip-on' : ''} ${a[i] === k && k !== q.answer ? '!bg-red-100 !border-red-500 !text-red-800' : ''}`} onClick={() => choose(i, k)}>{o}</button>)}</div></div>)}{all && <p role="status" className="font-semibold text-emerald">{x.qs.filter((q, i) => a[i] === q.answer).length} / {x.qs.length} · +10 XP {t('Barakalla!')}</p>}</div>;
}
export function Listening() {
  const [v, setV] = useState<'words' | 'texts'>('words');
  return <div><SubTabs items={[['words', "So'zlar"], ['texts', 'Matnlar']]} value={v} onChange={setV} />{v === 'words' ? <ListenWords /> : <ListenTexts />}</div>;
}
function ListenTexts() {
  const t = useT();
  const [x, setX] = useState<Text>();
  const [show, setShow] = useState(false);
  const stop = useRef(0);
  if (!x) return <TextList onPick={(y) => { setX(y); setShow(false); }} />;
  const all = async (rate: number) => { const me = ++stop.current; for (const [s] of x.lines) { if (me !== stop.current || !(await say(main[x.lang], s, rate))) return; } };
  return (
    <div className="space-y-3">
      <button className="btn-ghost" onClick={() => { stop.current++; stopAll(); setX(undefined); }}>← {t('Matnlar')}</button>
      <div className="card space-y-3 text-center"><h2 className="font-bold">{t(x.title)}</h2><p className="text-sm">{t("Avval matnsiz tinglang, savollarga javob bering, keyin matnni oching.")}</p><div className="flex justify-center gap-2"><button className="btn" onClick={() => void all(1)}>🔊 {t('Tinglash')}</button><button className="btn-ghost" onClick={() => void all(0.8)}>🐢 {t('Sekin')}</button><button className="btn-ghost" onClick={() => setShow(!show)}>{show ? t('Matnni yopish') : t('Matnni ochish')}</button></div>{show && x.lines.map(([s, uz]) => <p key={s} className="text-left"><b>{s}</b><br /><span className="text-sm text-ink/70">{t(uz)}</span></p>)}</div>
      <Questions key={x.id} x={x} />
    </div>
  );
}
export function Reading() {
  const t = useT();
  const [x, setX] = useState<Text>();
  const [at, setAt] = useState<number>();
  if (!x) return <TextList onPick={(y) => { setX(y); setAt(undefined); }} />;
  return (
    <div className="space-y-3">
      <button className="btn-ghost" onClick={() => { stopAll(); setX(undefined); }}>← {t('Matnlar')}</button>
      <div className="card space-y-2"><h2 className="font-bold">{t(x.title)}</h2><p className="text-sm text-ink/70">{t("Gapni bossangiz, ovozi va tarjimasi chiqadi.")}</p>{x.lines.map(([s, uz], i) => <button key={s} className={`block text-left text-lg rounded-lg px-2 py-1 w-full ${at === i ? 'bg-gold-soft' : ''}`} onClick={() => { setAt(i); void say(main[x.lang], s); }}>{s}{at === i && <span className="block text-sm text-ink/70">{t(uz)}</span>}</button>)}</div>
      <Questions key={x.id} x={x} />
    </div>
  );
}

const clean = (s: string) => stripStress(s).toLowerCase().replace(/ё/g, 'е').replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}' ]/gu, '').replace(/\s+/g, ' ').trim();
export function Writing() {
  const t = useT();
  const [l, setL] = useState<Lang>('en');
  const lines = useMemo(() => shuffle(texts.filter((x) => x.lang === l && x.level !== 'B1').flatMap((x) => x.lines)), [l]);
  const [i, setI] = useState(0);
  const [v, setV] = useState('');
  const [res, setRes] = useState<boolean>();
  const [open, setOpen] = useState<number>();
  const [s, uz] = lines[i % lines.length];
  const next = () => { setI(i + 1); setV(''); setRes(undefined); };
  return (
    <div className="space-y-4">
      <SubTabs items={LANGS} value={l} onChange={(x) => { setL(x); setI(0); setV(''); setRes(undefined); setOpen(undefined); }} />
      <form className="card space-y-3" onSubmit={(e) => { e.preventDefault(); if (res !== undefined) return; const ok = clean(v) === clean(s); setRes(ok); if (ok) addXp(5); }}>
        <h2 className="font-bold">{t('Diktant: eshiting va yozing')}</h2>
        <div className="flex gap-2"><button type="button" className="btn" onClick={() => void say(main[l], s)}>🔊 {t('Tinglash')}</button><button type="button" className="btn-ghost" onClick={() => void say(main[l], s, 0.75)}>🐢</button></div>
        <label className="block text-sm">{t(uz)}<input className="mt-1 w-full border rounded-xl px-3 py-3 text-lg" lang={l} value={v} onChange={(e) => { setV(e.target.value); setRes(undefined); }} autoComplete="off" autoCorrect="off" spellCheck={false} /></label>
        {res === undefined ? <button className="btn" disabled={!v.trim()}>{t('Tekshirish')}</button> : <div role="status" className={res ? 'text-emerald' : 'text-red-700'}><p>{res ? `${PRAISE} +5 XP` : t("To'g'ri javob:")} <b>{s}</b></p><button type="button" className="btn mt-2" onClick={next}>{t('Keyingi')}</button></div>}
      </form>
      <h2 className="font-bold">{t("Erkin yozish (daftarda)")}</h2>
      {writingPrompts[l].map((p, k) => <div key={k} className="card"><span className="text-gold font-bold mr-2">{p.level}</span>{t(p.uz)}<br /><button className="text-sm text-emerald underline" onClick={() => setOpen(open === k ? undefined : k)}>{t("Namunani ko'rsatish")}</button>{open === k && <p className="mt-1">{p.model}</p>}</div>)}
    </div>
  );
}
export function Speaking() {
  const t = useT();
  const [l, setL] = useState<Lang>(langOfDay);
  // Sentences with the words she is learning now; at zero, the first ones of the course.
  const list = useMemo(() => { const s = getState(), mine = shuffle(cards[l].filter((c) => s.srs[c.id] && c.exKey)).slice(0, 5); return [...mine, ...nextNew(l, s.srs, 200, s.level[l]).filter((c) => c.exKey).slice(0, 5 - mine.length)].map((c) => ({ src: c.example, uz: c.exampleUz, k: c.exKey! })); }, [l]);
  const [i, setI] = useState(0);
  const x = list[i];
  return (
    <div className="space-y-3">
      <SubTabs items={LANGS} value={l} onChange={(v) => { setL(v); setI(0); }} />
      {!x ? <div className="card text-center space-y-2"><p className="font-bold">{t('Barakalla! 5 ta gap aytdingiz.')}</p><button className="btn" onClick={() => setI(0)}>{t('Yana')}</button></div> : (
        <div className="card text-center space-y-4">
          <p className="text-sm text-ink/60">{i + 1} / 5</p><Shadow key={l + i} src={x.src} uz={x.uz} k={x.k} />
          <button className="btn-ghost" onClick={() => { addXp(3); if (i === 4) mark('speak'); setI(i + 1); }}>{t('Keyingi')} →</button>
        </div>
      )}
    </div>
  );
}

export function Quran() {
  const { read } = useApp();
  const [v, setV] = useState<'read' | 'short'>(canReadAr(read) ? 'read' : 'short');
  return <div><SubTabs items={[['read', "O'qish: 44 sura"], ['short', 'Qisqa suralar, talaffuz bilan']]} value={v} onChange={setV} />{v === 'read' ? <Reader /> : <SurahLab />}</div>;
}
export function Roots() {
  const t = useT();
  const groups = useMemo(() => { const m = new Map<string, typeof quranWords>(); for (const w of quranWords) if (w.root.length > 2) m.set(w.root, [...(m.get(w.root) ?? []), w]); return [...m].filter(([, v]) => v.length > 1); }, []);
  return <div className="space-y-3"><p className="text-sm text-ink/70">{t("Arab so'zlari odatda uch harfli ildizdan yasaladi. Bitta ildizni bilsangiz, bir oila so'zni taniysiz.")}</p>{groups.map(([r, ws]) => <div key={r} className="card"><h2 className="ar text-3xl text-emerald">{r}</h2>{ws.map((w) => <div key={w.id} className="flex items-center justify-between border-t py-1"><span><span className="ar text-2xl">{w.ar}</span> — {t(w.uz)} <span className="text-xs text-ink/60">{w.verse.surah}:{w.verse.ayah}</span></span><SpeakBtn small slow={false} onPlay={() => void playAyah(w.verse.surah, w.verse.ayah)} /></div>)}</div>)}</div>;
}
/** Finds the rule among real words of the Qur'an, five times. */
function Drill({ n, onDone }: { n: (typeof nahv)[number]; onDone: () => void }) {
  const t = useT();
  const items = useMemo(() => Array.from({ length: 5 }, () => drill(n)).map(({ right, words }) => ({ q: <>{t("Toping")}: {t(n.ask!)}</>, ar: true, o: [right.ar, ...words.filter((w) => w !== right).map((w) => w.ar)], why: `${right.uz} · ${right.note} (${right.s}:${right.a})` })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [score, setScore] = useState<number>();
  return score === undefined ? <Choice items={items} onDone={(r) => { addXp(r * 2); setScore(r); }} /> : <div role="status" className="card flex justify-between items-center"><b>{t('Mashq')}: {score} / 5</b><button className="btn-ghost" onClick={onDone}>{t('Yana mashq')}</button></div>;
}
export function Nahv() {
  const t = useT();
  const { read } = useApp();
  const [i, setI] = useState(() => Math.max(0, nahv.findIndex((n) => !read.includes('nahv:' + n.id))));
  const [round, setRound] = useState(0);
  const n = nahv[i], done = read.includes('nahv:' + n.id);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">{nahv.map((x, k) => <button key={x.id} className={`chip ${k === i ? 'chip-on' : ''}`} onClick={() => setI(k)}>{x.level && x.level !== nahv[k - 1]?.level && <b>{x.level} · </b>}{k + 1}{read.includes('nahv:' + x.id) && ' ✓'}</button>)}</div>
      <div className="card space-y-2"><h2 className="font-bold text-lg">{t(n.title)}</h2>{n.body.map((b) => <p key={b}>{t(b)}</p>)}</div>
      {n.refs.map(([s, a, w]) => { const W = qword(s, a, w)!, ay = ayah(s, a)!.ar; return <div key={`${s}:${a}:${w}`} className="card flex items-center justify-between gap-3"><div><span className="ar text-3xl">{W.ar}</span> — <b>{t(W.uz)}</b><p className="text-xs text-ink/60">{t(W.note)}</p><p className="ar text-lg text-ink/70">{ay.split(' ').length > 14 ? `${s}:${a}` : ay}</p></div><span className="flex gap-1"><button aria-label={t("So'zni tinglash")} className="btn-ghost" onClick={() => void playWord(s, a, w)}>🔊</button><button aria-label={t('Oyatni tinglash')} className="btn-ghost" onClick={() => void playAyah(s, a)}>📖</button></span></div>; })}
      {n.find && <Drill key={n.id + round} n={n} onDone={() => setRound(round + 1)} />}
      <button className={done ? 'btn-ghost' : 'btn'} onClick={() => { if (!done) { toggleIn('read', 'nahv:' + n.id); addXp(15); mark('quran'); } setI(Math.min(nahv.length - 1, i + 1)); }}>{done ? t('Keyingi') : t('Tushundim, keyingisi')}</button>
    </div>
  );
}

const EXAM_N = 15;
/** Runs a word test, notes the mistakes and saves the score. */
function Exam({ qs, track, onDone }: { qs: ReturnType<typeof quizOf>; track: string; onDone: () => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const q = qs[i], n = qs.length;
  if (!q) return <div role="status" className="card text-center space-y-3"><p className="font-bold">{score} / {n} — {score >= n * 0.8 ? t("O'tdingiz! 🌟") : t("80% kerak. Xatolarni takrorlab, yana urinib ko'ring.")}</p><button className="btn" onClick={onDone}>{t('Tugatish')}</button></div>;
  const pick = (o: string) => {
    const ok = o === q.c.back, sum = score + (ok ? 1 : 0); noteAnswer(q.c.id, ok); setScore(sum); setI(i + 1);
    if (i + 1 === n) { patch({ exams: [{ track, level: '', score: Math.round((sum / n) * 100), date: today() }, ...getState().exams].slice(0, 30) }); addXp(sum * 2); }
  };
  return <div className="card space-y-3 text-center"><p className="text-sm text-ink/60">{i + 1} / {n}</p>{q.listen ? <button className="btn mx-auto text-xl" onClick={() => void playCard(q.c)}>🔊 {t('Tinglang')}</button> : <p className={q.c.track === 'ar' ? 'ar ar-xl' : 'text-3xl font-bold'}>{q.c.front}</p>}<div className="grid gap-2">{q.options.map((o) => <button key={o} className="btn-ghost" onClick={() => pick(o)}>{t(o)}</button>)}</div></div>;
}
export function Exams() {
  const t = useT();
  const s = useApp();
  const [qs, setQs] = useState<{ tr: Track; list: ReturnType<typeof quizOf> }>();
  const wrong = Object.entries(s.miss).sort((a, b) => b[1] - a[1]).map(([id]) => cardOf(id)).filter((c): c is Card => !!c);
  if (qs) return <Exam qs={qs.list} track={qs.tr} onDone={() => setQs(undefined)} />;
  const pool = (tr: Track) => { const mine = cards[tr].filter((c) => s.srs[c.id]); return mine.length >= EXAM_N ? mine : [...mine, ...nextNew(tr, s.srs, EXAM_N - mine.length, tr === 'ar' ? undefined : s.level[tr])]; }; // words she has met, not all 800
  return (
    <div className="space-y-4">
      <div className="card space-y-2"><h2 className="font-bold">{t("So'z imtihoni")}: {EXAM_N} {t('savol')}</h2><div className="flex flex-wrap gap-2">{(['en', 'ru', 'ar'] as Track[]).map((tr) => <button key={tr} className="btn" onClick={() => setQs({ tr, list: quizOf(pool(tr), EXAM_N) })}>{t(trackName[tr])}</button>)}</div>{s.exams.slice(0, 5).map((e, k) => <p key={k} className="text-sm">{e.date} · {t(trackName[e.track as Track] ?? 'Haftalik test')} {e.level} · <b>{e.score}%</b></p>)}</div>
      <div className="card"><h2 className="font-bold">{t('Xatolarim')} ({wrong.length})</h2>{wrong.length ? wrong.slice(0, 30).map((c) => <div key={c.id} className="flex justify-between items-center border-t py-1"><span><b className={c.track === 'ar' ? 'ar text-2xl' : ''}>{c.front}</b> — {t(c.back)}</span>{hasSound(c) && <SpeakBtn small slow={false} onPlay={() => void playCard(c)} />}</div>) : <p className="text-sm text-ink/70">{t("Hozircha xato yo'q. Viktorina va imtihondagi xatolar shu yerga tushadi.")}</p>}</div>
    </div>
  );
}
