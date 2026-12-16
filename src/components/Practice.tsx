import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { cards, allCards, cardById, stripStress, trackName, playCard, type Track } from '../lib/cards';
import { letters, harakat } from '../data/arabicData';
import { enGrammar } from '../data/englishData';
import { ruGrammar } from '../data/russianData';
import { dueCount, whenLabel, type Grade } from '../lib/sm2';
import { addXp, addCard, gradeCard, useApp } from '../lib/store';
import type { BuilderTask } from '../types';
import { Page, SubTabs, SpeakBtn, useT } from './ui';
import TileBuilder from './TileBuilder';

const shuffle = <T,>(a: T[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const pick = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);

type Q =
  | { kind: 'choice'; title: string; prompt: string; arabic?: boolean; audio?: () => void; options: string[]; answer: string }
  | { kind: 'match'; title: string; pairs: [string, string][] }
  | { kind: 'build'; title: string; task: BuilderTask };

const choicesFrom = (pool: string[], answer: string) => shuffle([answer, ...pick(pool.filter((x) => x !== answer), 3)]);

function makeQuestion(track: Track | 'all'): Q {
  const tr: Track = track === 'all' ? (['en', 'ru', 'ar'] as Track[])[Math.floor(Math.random() * 3)] : track;
  const types = tr === 'ar' ? ['match', 'harakat'] : ['listen', 'match', 'build', 'fill'];
  const type = types[Math.floor(Math.random() * types.length)];
  const pool = cards[tr];
  if (type === 'listen') {
    const c = pick(pool, 1)[0];
    return { kind: 'choice', title: 'Tinglang va tanlang', prompt: 'Qaysi so\'zni eshitdingiz?', audio: () => { void playCard(c); }, options: choicesFrom(pool.map((x) => x.front), c.front), answer: c.front };
  }
  if (type === 'match') {
    const set = pick(pool, 5);
    return { kind: 'match', title: "So'zni o'zbekcha ma'nosi bilan juftlang", pairs: set.map((c) => [c.front, c.back]) };
  }
  if (type === 'build') {
    const g = tr === 'en' ? enGrammar : ruGrammar;
    const b = pick(g.flatMap((x) => x.builders), 1)[0];
    return { kind: 'build', title: 'Gapni tuzing', task: b };
  }
  if (type === 'fill') {
    const withBlank = pool.filter((c) => c.example && stripStress(c.example).toLowerCase().includes(stripStress(c.front).toLowerCase()));
    const c = pick(withBlank.length ? withBlank : pool.filter((x) => x.example), 1)[0];
    const ex = stripStress(c.example);
    const term = stripStress(c.front);
    const i = ex.toLowerCase().indexOf(term.toLowerCase());
    const sentence = i >= 0 ? ex.slice(0, i) + '_____' + ex.slice(i + term.length) : c.example;
    return { kind: 'choice', title: "Bo'sh joyni to'ldiring", prompt: `${sentence}\n(${c.exampleUz})`, options: choicesFrom(pool.map((x) => stripStress(x.front)), term), answer: term };
  }
  // harakat / letter recognition
  const L = pick(letters, 1)[0];
  if (Math.random() < 0.4) {
    return { kind: 'choice', title: 'Harfni taniting', prompt: L.char, arabic: true, options: choicesFrom(letters.map((x) => x.name), L.name), answer: L.name };
  }
  const H = pick(harakat.filter((h) => ['fatha', 'kasra', 'damma'].includes(h.id)), 1)[0];
  const v = { fatha: 'a', kasra: 'i', damma: 'u' }[H.id as 'fatha'];
  const ans = L.sound + v;
  const opts = shuffle(['a', 'i', 'u']).map((x) => L.sound + x);
  return { kind: 'choice', title: 'Qanday o\'qiladi?', prompt: L.char + H.mark, arabic: true, options: opts.length === 3 ? [...opts, L.sound + 'aa'] : opts, answer: ans };
}

function Match({ q, onDone }: { q: Extract<Q, { kind: 'match' }>; onDone: (ok: boolean) => void }) {
  const t = useT();
  const left = useMemo(() => shuffle(q.pairs.map((p) => p[0])), [q]);
  const right = useMemo(() => shuffle(q.pairs.map((p) => p[1])), [q]);
  const [a, setA] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [miss, setMiss] = useState(0);
  const isAr = (s: string) => /[؀-ۿ]/.test(s);
  const tapRight = (r: string) => {
    if (!a) return;
    const ok = q.pairs.some(([l, rr]) => l === a && rr === r);
    if (ok) {
      const nd = [...done, a];
      setDone(nd);
      if (nd.length === q.pairs.length) onDone(miss === 0);
    } else setMiss(miss + 1);
    setA(null);
  };
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="space-y-2">{left.map((l) => <button key={l} disabled={done.includes(l)} className={`chip w-full ${a === l ? 'chip-on' : ''} ${isAr(l) ? 'ar text-2xl' : ''} disabled:opacity-30`} onClick={() => setA(l)}>{l}</button>)}</div>
      <div className="space-y-2">{right.map((r) => {
        const used = q.pairs.some(([l, rr]) => rr === r && done.includes(l));
        return <button key={r} disabled={used} className="chip w-full disabled:opacity-30" onClick={() => tapRight(r)}>{t(r)}</button>;
      })}</div>
      {miss > 0 && <p className="col-span-2 text-sm text-red-700" role="status">{t('Xatolar')}: {miss}</p>}
    </div>
  );
}

function Quiz({ track, onExit }: { track: Track | 'all'; onExit: () => void }) {
  const t = useT();
  const N = 10;
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState(() => makeQuestion(track));
  const [res, setRes] = useState<null | boolean>(null);
  const [picked, setPicked] = useState('');
  const finished = i >= N;
  const report = (ok: boolean) => { setRes(ok); if (ok) { setScore((s) => s + 1); addXp(5); } };
  const next = () => {
    const ni = i + 1;
    if (ni >= N && score >= 8) confetti({ particleCount: 150, spread: 90 });
    setI(ni); setQ(makeQuestion(track)); setRes(null); setPicked('');
  };
  if (finished) return (
    <div className="card text-center space-y-3">
      <h2 className="text-xl font-bold">{score >= 8 ? t('Barakalla! 🌟') : t("Yaxshi harakat! 💪")}</h2>
      <p>{score} / {N}</p>
      <button className="btn" onClick={onExit}>{t('Tugatish')}</button>
    </div>
  );
  return (
    <div className="card space-y-3">
      <div className="text-sm text-ink/60">{i + 1}/{N} · {t(q.title)}</div>
      {q.kind === 'choice' && (
        <>
          <p className={`${q.arabic ? 'ar ar-xl text-center' : 'text-lg font-semibold'} whitespace-pre-line`}>{q.prompt}</p>
          {q.audio && <button className="btn-ghost" onClick={q.audio}>🔊 {t('Tinglash')}</button>}
          <div className="grid grid-cols-2 gap-2">
            {q.options.map((o) => (
              <button key={o} disabled={res !== null}
                className={`chip py-3 text-base ${res !== null && o === q.answer ? 'bg-emerald-soft border-emerald' : ''} ${res === false && o === picked ? 'bg-red-100 border-red-500' : ''}`}
                onClick={() => { setPicked(o); report(o === q.answer); }}>{t(o)}</button>
            ))}
          </div>
        </>
      )}
      {q.kind === 'match' && <Match key={i} q={q} onDone={report} />}
      {q.kind === 'build' && <TileBuilder key={i} task={q.task} onResult={(ok) => { if (ok) report(true); }} />}
      {q.kind === 'build' && res === null && <button className="btn-ghost" onClick={() => report(false)}>{t("O'tkazib yuborish")}</button>}
      {res !== null && (
        <div className="flex items-center justify-between" role="status">
          <span className={res ? 'text-emerald font-semibold' : 'text-red-700 font-semibold'}>{res ? t("To'g'ri! +5 XP") : t("To'g'ri javob ko'rsatildi.")}</span>
          <button className="btn" onClick={next}>{t('Keyingi')}</button>
        </div>
      )}
    </div>
  );
}

const GRADES: { g: Grade; uz: string; ru: string; en: string; cls: string }[] = [
  { g: 0, uz: 'Qayta', ru: 'Снова', en: 'Again', cls: 'bg-red-700 text-white' },
  { g: 1, uz: 'Qiyin', ru: 'Трудно', en: 'Hard', cls: 'bg-gold text-ink' },
  { g: 2, uz: 'Yaxshi', ru: 'Хорошо', en: 'Good', cls: 'bg-emerald text-white' },
  { g: 3, uz: 'Oson', ru: 'Легко', en: 'Easy', cls: 'bg-emerald-dark text-white' },
];

function Flashcards() {
  const t = useT();
  const { srs } = useApp();
  const [shown, setShown] = useState(false);
  const [last, setLast] = useState('');
  const now = Date.now();
  const due = Object.values(srs).filter((c) => c.due <= now).sort((a, b) => a.due - b.due);
  const cur = due[0];
  const card = cur && cardById.get(cur.id);
  const addNew = (tr: Track) => {
    let n = 0;
    for (const c of cards[tr]) { if (n >= 5) break; if (!srs[c.id]) { addCard({ id: c.id, track: tr }); n++; } }
  };
  const grade = (g: Grade) => {
    if (!cur) return;
    setLast(whenLabel(cur, g));
    gradeCard(cur.id, g);
    setShown(false);
  };
  return (
    <div className="space-y-3">
      <div className="card flex flex-wrap gap-2 items-center text-sm">
        <span>{t('Takrorlash kerak')} · Нужно повторить · Review due: <b>{dueCount(srs)}</b> / {Object.keys(srs).length}</span>
        {(['en', 'ru', 'ar'] as Track[]).map((tr) => <button key={tr} className="chip" onClick={() => addNew(tr)}>+5 {t(trackName[tr])}</button>)}
      </div>
      {last && <p role="status" className="text-sm text-emerald">{t('Keyingi takrorlash')} · Следующее повторение · Next review: {last}</p>}
      {!card || !cur ? (
        <div className="card text-center space-y-1">
          <p>{Object.keys(srs).length ? t("Bugungi takrorlash tugadi. Barakalla! 🌙") : t("Boshlash uchun yuqoridan yangi so'zlar qo'shing.")}</p>
          <p className="text-sm text-ink/60">Повторение на сегодня завершено · All reviews done for today</p>
        </div>
      ) : (
        <div className="card text-center space-y-3">
          <div className="text-xs text-ink/50">{t(trackName[card.track])}</div>
          <div className={card.track === 'ar' ? 'ar ar-xl' : 'text-4xl font-bold text-emerald-dark'}>{card.front}</div>
          <SpeakBtn k={card.key} />
          {shown ? (
            <>
              <div className="text-xl">{t(card.back)} <span className="text-ink/60 text-base">[{t(card.phon)}]</span></div>
              {card.example && <div className={`text-sm text-ink/70 ${card.track === 'ar' ? 'ar text-xl' : ''}`}>{card.example}<br />{t(card.exampleUz)}</div>}
              {card.exKey && <SpeakBtn small slow={false} k={card.exKey} />}
              <div className="grid grid-cols-4 gap-2">
                {GRADES.map((x) => (
                  <button key={x.g} className={`btn flex-col !px-1 ${x.cls}`} onClick={() => grade(x.g)}>
                    <span>{t(x.uz)}</span><span className="text-[11px] font-normal opacity-90">{x.ru} · {x.en}</span>
                    <span className="text-[10px] font-normal opacity-80">{whenLabel(cur, x.g).split(' · ')[0]}</span>
                  </button>
                ))}
              </div>
            </>
          ) : <button className="btn" onClick={() => setShown(true)}>{t("Javobni ko'rsatish")}</button>}
        </div>
      )}
      <p className="text-xs text-ink/50">{allCards.length} {t("ta karta mavjud")}</p>
    </div>
  );
}

export default function Practice() {
  const [m, setM] = useState<'cards' | 'quiz'>('cards');
  const [track, setTrack] = useState<Track | 'all'>('all');
  const [run, setRun] = useState(0);
  const t = useT();
  return (
    <Page title="Mashqlar va Takrorlash" sub="SM-2 aqlli takrorlash va viktorina.">
      <SubTabs items={[['cards', 'Kartalar (SM-2)'], ['quiz', 'Viktorina']]} value={m} onChange={setM} />
      {m === 'cards' && <Flashcards />}
      {m === 'quiz' && (
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            {(['all', 'en', 'ru', 'ar'] as const).map((k) => <button key={k} className={`chip ${track === k ? 'chip-on' : ''}`} onClick={() => { setTrack(k); setRun((r) => r + 1); }}>{k === 'all' ? t('Hammasi') : t(trackName[k])}</button>)}
          </div>
          <Quiz key={track + run} track={track} onExit={() => setRun((r) => r + 1)} />
        </div>
      )}
    </Page>
  );
}
