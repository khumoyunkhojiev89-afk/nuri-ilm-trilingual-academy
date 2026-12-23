import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { cards, allCards, cardOf, hasSound, nextNew, stripStress, trackName, playCard, type Track } from '../lib/cards';
import { letters, harakat } from '../data/arabicData';
import { enGrammar } from '../data/englishData';
import { ruGrammar } from '../data/russianData';
import { dueCount, whenLabel, type Grade } from '../lib/sm2';
import { addXp, addCard, getState, gradeCard, mark, noteAnswer, useApp } from '../lib/store';
import { consonant } from '../lib/letters';
import { playAyah } from '../lib/audio';
import type { BuilderTask } from '../types';
import { SpeakBtn, useT } from './ui';
import TileBuilder from './TileBuilder';

export const shuffle = <T,>(a: T[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const pick = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);

type Q =
  | { kind: 'choice'; title: string; prompt: string; hint?: string; foreign?: boolean; arabic?: boolean; audio?: () => void; options: string[]; answer: string; id?: string }
  | { kind: 'match'; title: string; pairs: [string, string][] }
  | { kind: 'build'; title: string; task: BuilderTask };

const choicesFrom = (pool: string[], answer: string) => shuffle([answer, ...pick([...new Set(pool)].filter((x) => x !== answer), 3)]);
const SAME_SOUND: Record<string, string> = { son: 'sun', sun: 'son', see: 'sea', sea: 'see' };
/** Where `term` stands as a whole word ("he" is not in "the"), or -1. */
const wordAt = (s: string, term: string) => { const m = new RegExp(`(^|[^\\p{L}])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'iu').exec(s); return m ? m.index + m[1].length : -1; };

function makeQuestion(track: Track | 'all'): Q {
  const tr: Track = track === 'all' ? (['en', 'ru', 'ar'] as Track[])[Math.floor(Math.random() * 3)] : track;
  const types = tr === 'ar' ? ['match', 'harakat'] : ['listen', 'match', 'build', 'fill'];
  const type = types[Math.floor(Math.random() * types.length)];
  const srs = getState().srs, met = cards[tr].filter((c) => srs[c.id]), pool = met.length >= 30 ? met : [...met, ...nextNew(tr, srs, 60, tr === 'ar' ? undefined : getState().level[tr])]; // words she has met or meets next, not C1 on the first day
  if (type === 'listen') {
    const c = pick(pool, 1)[0];
    return { kind: 'choice', title: 'Tinglang va tanlang', prompt: 'Qaysi so\'zni eshitdingiz?', audio: () => { void playCard(c); }, options: choicesFrom(pool.map((x) => x.front).filter((x) => x !== SAME_SOUND[c.front]), c.front), foreign: true, answer: c.front, id: c.id };
  }
  if (type === 'match') {
    const set: typeof pool = [];
    for (const c of shuffle(pool)) if (set.length < 5 && !set.some((x) => x.front === c.front || x.back === c.back)) set.push(c);
    return { kind: 'match', title: "So'zni o'zbekcha ma'nosi bilan juftlang", pairs: set.map((c) => [c.front, c.back]) };
  }
  if (type === 'build') {
    const g = tr === 'en' ? enGrammar : ruGrammar;
    const b = pick(g.flatMap((x) => x.builders), 1)[0];
    return { kind: 'build', title: 'Gapni tuzing', task: b };
  }
  if (type === 'fill') {
    const withBlank = pool.filter((c) => c.example && wordAt(stripStress(c.example), stripStress(c.front)) >= 0);
    if (!withBlank.length) return makeQuestion(track);
    const c = pick(withBlank, 1)[0];
    const ex = stripStress(c.example);
    const term = stripStress(c.front);
    const i = wordAt(ex, term);
    const sentence = ex.slice(0, i) + '_____' + ex.slice(i + term.length);
    return { kind: 'choice', title: "Bo'sh joyni to'ldiring", prompt: sentence, hint: c.exampleUz, foreign: true, options: choicesFrom(pool.map((x) => stripStress(x.front)), term), answer: term, id: c.id };
  }
  // harakat / letter recognition
  const L = pick(letters.slice(1), 1)[0]; // Alif carries no vowel itself
  if (Math.random() < 0.4) {
    return { kind: 'choice', title: 'Harfni taniting', prompt: L.char, arabic: true, options: choicesFrom(letters.map((x) => x.name), L.name), answer: L.name };
  }
  const H = pick(harakat.filter((h) => ['fatha', 'kasra', 'damma'].includes(h.id)), 1)[0];
  const v = { fatha: 'a', kasra: 'i', damma: 'u' }[H.id as 'fatha'];
  const ans = consonant(L) + v;
  const opts = shuffle(['a', 'i', 'u', 'aa']).map((x) => consonant(L) + x);
  return { kind: 'choice', title: 'Qanday o\'qiladi?', prompt: L.char + H.mark, arabic: true, options: opts, answer: ans };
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

export function Quiz({ track, onExit }: { track: Track | 'all'; onExit: () => void }) {
  const t = useT();
  const N = 10;
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState(() => makeQuestion(track));
  const [res, setRes] = useState<null | boolean>(null);
  const [picked, setPicked] = useState('');
  const finished = i >= N;
  const report = (ok: boolean) => { setRes(ok); if (q.kind === 'choice' && q.id) noteAnswer(q.id, ok); if (ok) { setScore((s) => s + 1); addXp(5); } };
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
          <p className={`${q.arabic ? 'ar ar-xl text-center' : 'text-lg font-semibold'} `}>{q.audio ? t(q.prompt) : q.prompt}</p>
          {q.hint && <p className="text-sm text-ink/70">{t(q.hint)}</p>}
          {q.audio && <button className="btn-ghost" onClick={q.audio}>🔊 {t('Tinglash')}</button>}
          <div className="grid grid-cols-2 gap-2">
            {q.options.map((o) => (
              <button key={o} disabled={res !== null}
                className={`chip py-3 text-base ${res !== null && o === q.answer ? 'bg-emerald-soft border-emerald' : ''} ${res === false && o === picked ? 'bg-red-100 border-red-500' : ''}`}
                onClick={() => { setPicked(o); report(o === q.answer); }}>{q.foreign ? o : t(o)}</button>
            ))}
          </div>
        </>
      )}
      {q.kind === 'match' && <Match key={i} q={q} onDone={report} />}
      {q.kind === 'build' && <TileBuilder key={i} task={q.task} onResult={(ok) => { if (ok && res === null) report(true); }} />}
      {q.kind === 'build' && res === null && <button className="btn-ghost" onClick={() => report(false)}>{t("O'tkazib yuborish")}</button>}
      {res !== null && (
        <div className="flex items-center justify-between" role="status">
          <span className={res ? 'text-emerald font-semibold' : 'text-red-700 font-semibold'}>{res ? t("To'g'ri! +5 XP") : q.kind === 'build' ? <>{t("To'g'ri javob:")} {q.task.answer.join(' ')}</> : t("To'g'ri javob ko'rsatildi.")}</span>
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

export function Flashcards() {
  const t = useT();
  const { srs, level } = useApp();
  const [shown, setShown] = useState(false);
  const [last, setLast] = useState('');
  const now = Date.now();
  const due = Object.values(srs).filter((c) => c.due <= now && cardOf(c.id)).sort((a, b) => a.due - b.due);
  const cur = due[0];
  const card = cur && cardOf(cur.id);
  const addNew = (tr: Track) => { setShown(false); for (const c of nextNew(tr, srs, 5, tr === 'ar' ? undefined : level[tr])) addCard({ id: c.id, track: tr }); };
  const grade = (g: Grade) => {
    if (!cur) return;
    setLast(whenLabel(cur, g));
    gradeCard(cur.id, g);
    if (!dueCount(getState().srs)) mark('words'); // the story may bring new cards later today; the plan stays ticked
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
          {hasSound(card) && <SpeakBtn onPlay={(slow) => void playCard(card, slow)} />}
          {shown ? (
            <>
              <div className="text-xl">{t(card.back)}{card.phon && <span className="text-ink/60 text-base"> [{t(card.phon)}]</span>}</div>
              {card.note && <div className="text-sm text-ink/60">{t(card.note)}</div>}
              {card.example && <div className={`text-sm text-ink/70 ${card.track === 'ar' ? 'ar text-xl' : ''}`}>{card.example}<br />{t(card.exampleUz)}</div>}
              {card.exKey && <SpeakBtn small slow={false} k={card.exKey} />}{card.word && <SpeakBtn small slow={false} onPlay={() => void playAyah(...card.ayah!)} />}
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

