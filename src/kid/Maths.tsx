import { useEffect, useRef, useState, type ReactNode } from 'react';
import { buddy, kidWords, kidQ, type Lang } from '../data/kids';
import { giveMe, mathSay, numbers, skills, type MathPhrase, type Skill } from '../data/maths';
import { say, stopAll } from '../lib/audio';
import { gradeMaths, kid, langOfDay, nextSkill, setKid, useKid } from '../lib/kidStore';
import { Buddy, Center, Dots, Finish, playPrompt, shuffle, useOnce, useScene, useWin, wait } from './parts';
import { Hero } from './Hero';

interface G { lang: Lang; onDone: () => void }
const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const THINGS = ['🍎', '⭐', '🐟', '🚗', '🌸', '🎈', '🐞', '🍓'];
const num = (l: Lang, n: number) => say(buddy[l].voice, numbers[l][n]);
const tell = (l: Lang, p: MathPhrase) => say(buddy[l].voice, mathSay[l][p]);
/** The answer and its neighbours, in order as on the number line. */
const near = (n: number, lo: number, hi: number, k = 3) => { const c = shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((x) => x !== n)).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)).slice(0, k + 1); return [n, ...shuffle(c).slice(0, k - 1)].sort((a, b) => a - b); };

/** Five rounds. The level follows his answers; in the very first round of a game the right answer glows to show what to do. */
function useRounds<T>(skill: Skill, make: (level: number) => T, same: (a: T, b: T) => boolean) {
  const [demo, list] = useOnce(() => {
    const lv = kid().maths[skill] ?? 0, out: T[] = [];
    for (let k = 0; out.length < 5; k++) { const r = make(lv); if (k > 40 || !out.length || !same(r, out[out.length - 1])) out.push(r); }
    return [!(skill in kid().maths), out] as const;
  });
  const [i, setI] = useState(0);
  const miss = useRef(0), good = useRef(0);
  const [hint, setHint] = useState(false);
  const { win, busy } = useWin();
  const right = (l: Lang) => win(l, () => { if (!miss.current) good.current++; miss.current = 0; setHint(false); if (i === 4) gradeMaths(skill, good.current); setI(i + 1); });
  const wrong = () => { if (++miss.current > 1) setHint(true); };
  return { r: list[i] as T | undefined, i, right, wrong, busy, show: hint || (demo && i === 0) };
}
function Digits({ opts, answer, show, onPick }: { opts: number[]; answer: number; show: boolean; onPick: (n: number) => void }) {
  const [bad, setBad] = useState<number[]>([]);
  return <div className="flex flex-wrap justify-center gap-4">{opts.map((n) => <button key={n} onClick={() => { if (n !== answer) setBad([...bad, n]); onPick(n); }} className={`kid-card w-24 h-24 text-6xl font-extrabold text-sky-800 ${bad.includes(n) ? 'opacity-30' : ''} ${show && n === answer ? 'kid-glow' : ''}`}>{n}</button>)}</div>;
}
/** Things to count. `at` = how many are already counted aloud. */
function Pile({ pic, n, at = 0, onTap, size = 'text-5xl', cols = 5 }: { pic: string; n: number; at?: number; onTap?: () => void; size?: string; cols?: number }) {
  return <div className="grid gap-2 justify-center" style={{ gridTemplateColumns: `repeat(${Math.min(n, cols)}, auto)` }}>{Array.from({ length: n }, (_, k) => <button key={k} aria-label={onTap ? 'Sanash' : `${k + 1}`} tabIndex={onTap ? 0 : -1} onClick={onTap} className={`${size} leading-none rounded-full p-1 transition ${k < at ? 'bg-amber-300 scale-110' : ''}`}>{pic}</button>)}</div>;
}
const Row = ({ lang, i, onHear, children }: { lang: Lang; i: number; onHear: () => void; children: ReactNode }) => <Center><Dots n={5} at={i} /><Buddy lang={lang} onClick={onHear} />{children}</Center>;
/** Counts things aloud one by one: the answer to a mistake is to count together, not a red cross. */
const useCount = (lang: Lang) => {
  const [at, setAt] = useState(0);
  const run = useRef(0);
  useEffect(() => () => { run.current++; }, []);
  const aloud = async (n: number, from = 0) => { const me = ++run.current; await tell(lang, 'count'); for (let k = from + 1; k <= n && me === run.current; k++) { setAt(k); await num(lang, k); await wait(150); } };
  return { at, setAt, aloud, stop: () => { run.current++; setAt(0); } };
};

// ---- How many? Tap things to count them, then find the digit. ----
function Count({ lang, onDone }: G) {
  const g = useRounds('count', (lv) => ({ n: lv === 0 ? rnd(2, 5) : lv === 1 ? rnd(4, 8) : lv === 2 ? rnd(6, 10) : rnd(11, 20), pic: shuffle(THINGS)[0] }), (a, b) => a.n === b.n);
  const c = useCount(lang), r = g.r;
  const opts = useNew(g.i, () => (r ? near(r.n, 1, r.n > 10 ? 20 : 10) : []));
  useScene(async (alive) => { if (!r) return; if (g.i === 0) await playPrompt('count'); if (alive()) await tell(lang, 'how'); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return (
    <Row lang={lang} i={g.i} onHear={() => void tell(lang, 'how')}>
      <Pile pic={r.pic} n={r.n} at={c.at} size={r.n > 10 ? 'text-3xl' : 'text-5xl'} cols={r.n > 10 ? 10 : 5} onTap={() => { if (g.busy.current) return; const k = c.at >= r.n ? 1 : c.at + 1; c.setAt(k); void num(lang, k); }} />
      <Digits key={g.i} opts={opts} answer={r.n} show={g.show} onPick={async (n) => { if (g.busy.current) return; if (n === r.n) { c.stop(); await num(lang, n); void g.right(lang).then(() => c.setAt(0)); } else { g.wrong(); void c.aloud(r.n); } }} />
    </Row>
  );
}
/** A value made anew for every round. */
function useNew<T>(i: number, make: () => T): T { const v = useRef<{ i: number; v: T }>(); if (v.current?.i !== i) v.current = { i, v: make() }; return v.current.v; }

// ---- Give me 4 apples: knowing that the last number said is "how many". ----
function Give({ lang, onDone }: G) {
  const g = useRounds('give', (lv) => ({ n: lv === 0 ? rnd(1, 4) : lv === 1 ? rnd(3, 6) : rnd(5, 10) }), (a, b) => a.n === b.n);
  const [in_, setIn] = useState(0);
  const r = g.r, total = r ? Math.min(10, r.n + 3) : 0;
  const ask = () => say(buddy[lang].voice, giveMe(lang, r!.n));
  useScene(async (alive) => { setIn(0); if (!r) return; if (g.i === 0) await playPrompt('give'); if (alive()) await ask(); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  const put = (d: number) => { if (g.busy.current) return; const n = in_ + d; setIn(n); if (d > 0) void num(lang, n); };
  const check = async () => { if (g.busy.current || !in_) return; if (in_ === r.n) return void g.right(lang); g.wrong(); await num(lang, in_); void ask(); };
  return (
    <Row lang={lang} i={g.i} onHear={() => void ask()}>
      <div className="text-5xl font-extrabold text-sky-800" aria-hidden>{r.n}</div>
      <div className="grid grid-cols-5 gap-2 min-h-28 content-start">{Array.from({ length: total - in_ }, (_, k) => <button key={k} aria-label="Olmani savatga solish" className={`text-5xl ${g.show && in_ < r.n && k === 0 ? 'kid-glow rounded-full' : ''}`} onClick={() => put(1)}>🍎</button>)}</div>
      <div className="flex items-center gap-4"><div className="kid-card min-h-24 min-w-56 px-4 py-2 flex flex-wrap items-center justify-center gap-1 !bg-amber-100"><span className="text-4xl">🧺</span>{Array.from({ length: in_ }, (_, k) => <button key={k} aria-label="Olmani qaytarish" className="text-4xl kid-pop" onClick={() => put(-1)}>🍎</button>)}</div>
        <button aria-label="Tayyor" onClick={() => void check()} className={`kid-next !bg-lime-300 ${g.show && in_ === r.n ? 'kid-glow' : ''}`}>✅</button></div>
    </Row>
  );
}

// ---- Quick look: seeing "how many" without counting. ----
const FACE: Record<number, number[]> = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
export const Die = ({ n, size = 8 }: { n: number; size?: number }) => <span role="img" aria-label={`${n} nuqta`} className="inline-grid grid-cols-3 gap-1 bg-white rounded-2xl border-4 border-sky-700 p-2" style={{ width: `${size}rem`, height: `${size}rem` }}>{Array.from({ length: 9 }, (_, k) => <span key={k} className={`rounded-full ${FACE[n]?.includes(k) ? 'bg-sky-700' : ''}`} />)}</span>;
/** Two rows of five, the picture of ten. */
export const Ten = ({ n, of = 10, at = 0, onTap }: { n: number; of?: number; at?: number; onTap?: (k: number) => void }) => <div className="grid grid-cols-5 gap-1.5 p-2 rounded-2xl bg-sky-700">{Array.from({ length: of }, (_, k) => <button key={k} tabIndex={onTap ? 0 : -1} aria-label={k < n ? "To'la" : "Bo'sh"} onClick={() => onTap?.(k)} className={`w-12 h-12 rounded-xl grid place-items-center text-3xl ${k >= n && k < n + at ? 'bg-amber-300' : 'bg-white'}`}>{k < n ? '🥚' : ''}</button>)}</div>;
function Quick({ lang, onDone }: G) {
  const g = useRounds('dots', (lv) => ({ n: lv === 0 ? rnd(1, 3) : lv === 1 ? rnd(2, 5) : lv === 2 ? rnd(3, 6) : rnd(5, 10), lv }), (a, b) => a.n === b.n);
  const [seen, setSeen] = useState(true);
  const [again, setAgain] = useState({ i: 0, k: 0 });
  const look = again.i === g.i ? again.k : 0, setLook = (k: number) => setAgain({ i: g.i, k }); // counts looks of this round only
  const r = g.r;
  const opts = useNew(g.i, () => (r ? near(r.n, 1, r.lv > 2 ? 10 : 6) : []));
  useScene(async (alive) => {
    if (!r) return;
    setSeen(false);
    if (g.i === 0 && !look) await playPrompt('dots');
    if (alive()) await tell(lang, 'look');
    if (!alive()) return;
    setSeen(true); await wait(look > 1 ? 4000 : r.lv > 2 ? 2500 : 1600);
    if (alive()) { setSeen(false); await tell(lang, 'how'); }
  }, [g.i, look]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return (
    <Row lang={lang} i={g.i} onHear={() => setLook(look + 1)}>
      <button aria-label="Yana ko'rish" className="h-40 grid place-items-center" onClick={() => setLook(look + 1)}>{seen ? r.lv > 2 ? <Ten n={r.n} /> : <Die n={r.n} /> : <span className="text-8xl">🙈</span>}</button>
      <Digits key={g.i} opts={opts} answer={r.n} show={g.show} onPick={async (n) => { if (g.busy.current) return; if (n === r.n) { setSeen(true); await num(lang, n); void g.right(lang); } else { g.wrong(); setLook(look + 1); } }} />
    </Row>
  );
}

// ---- The number road: a straight board, a die with dots, and saying the number of each square he steps on. ----
function Board({ lang, onDone }: G) {
  const lv = useOnce(() => kid().maths.board ?? 0);
  const demo = useOnce(() => !('board' in kid().maths));
  const end = lv < 2 ? 10 : 20, max = lv === 0 ? 2 : lv === 1 ? 3 : 6;
  const other: Lang = lang === 'en' ? 'ru' : 'en';
  const [me, setMe] = useState(0);
  const [pal, setPal] = useState(0);
  const [left, setLeft] = useState(0);      // steps he still has to make
  const [die, setDie] = useState(0);
  const [turn, setTurn] = useState<'me' | 'pal' | 'end'>('me');
  const [slip, setSlip] = useState(0);      // wrong squares in this game
  const [hint, setHint] = useState(false);
  const live = useRef(true), busy = useRef(false);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  useScene(async (alive) => { await playPrompt('board'); if (alive()) await tell(lang, 'yours'); }, []);
  const roll = async () => {
    if (busy.current || left || turn !== 'me') return;
    busy.current = true;
    for (let k = 0; k < 6 && live.current; k++) { setDie(rnd(1, max)); await wait(90); }
    const n = rnd(1, max);
    setDie(n); setLeft(Math.min(n, end - me)); setHint(false);
    await num(lang, n); busy.current = false;
  };
  const walk = async (sq: number) => {
    if (busy.current || !left) return;
    if (sq !== me + 1) { setSlip(slip + 1); setHint(true); if (me) await num(lang, me); return; }
    busy.current = true; setMe(sq); setLeft(left - 1); setHint(false);
    await num(lang, sq); busy.current = false;
    if (!live.current) return;
    if (sq === end) { setTurn('end'); await tell(lang, 'end'); if (live.current) { gradeMaths('board', slip === 0 ? 5 : slip > 5 ? 1 : 3); setTurn('end'); setDone(true); } return; }
    if (left === 1) void friend();
  };
  const [done, setDone] = useState(false);
  const friend = async () => {
    setTurn('pal');
    await tell(other, 'mine');
    const n = rnd(1, Math.max(1, max - (pal > me ? 1 : 0))); // the friend slows down when ahead, so the race stays close
    if (!live.current) return;
    setDie(n); await num(other, n);
    // The friend stops one square before the end: the child always finishes the road himself.
    for (let k = 1; k <= n && pal + k < end && live.current; k++) { setPal(pal + k); await num(other, pal + k); }
    if (!live.current) return;
    setTurn('me'); await tell(lang, 'yours');
  };
  if (done) return <Finish stars={3} onDone={onDone} />;
  return (
    <Center>
      <div className="self-stretch -mx-3 grid grid-cols-10 gap-1">{Array.from({ length: end }, (_, k) => k + 1).map((n) => (
        <div key={n} className="flex flex-col items-center">
          <span className="h-16 flex flex-col justify-end items-center">{me === n && <Hero who={lang} size="1.9rem" />}{pal === n && <Hero who={other} size="1.9rem" />}</span>
          <button aria-label={`${n}-katak`} onClick={() => void walk(n)} className={`w-full aspect-[1/2] rounded-lg text-xl font-extrabold border-2 ${n <= me ? 'bg-lime-300 border-lime-600' : 'bg-white border-sky-300'} ${left > 0 && n === me + 1 && (hint || demo) ? 'kid-glow' : ''}`}>{n}{n === end && <span className="block text-sm">🏁</span>}</button>
        </div>))}</div>
      <div className="flex items-center gap-6">
        <span className={turn === 'me' ? '' : 'opacity-40'}><Hero who={lang} size="5rem" /></span>
        <button aria-label="Kubikni tashlash" disabled={turn !== 'me' || left > 0} onClick={() => void roll()} className={turn === 'me' && !left ? 'kid-glow rounded-2xl' : ''}><Die n={die} size={7} /></button>
        <span className={turn === 'pal' ? '' : 'opacity-40'}><Hero who={other} size="5rem" /></span>
      </div>
      {left > 0 && <div className="text-4xl" aria-label={`${left} qadam qoldi`}>{'👣'.repeat(left)}</div>}
    </Center>
  );
}

// ---- Where are there more? ----
function More({ lang, onDone }: G) {
  const g = useRounds('more', (lv) => {
    const a = rnd(1, 9), d = lv === 0 ? rnd(3, 5) : rnd(1, 2), b = a + d > 10 ? Math.max(1, a - d) : a + d;
    return { ab: shuffle([a, b]), digits: lv >= 2, less: lv === 3 && Math.random() < 0.5, pics: shuffle(THINGS).slice(0, 2) };
  }, (x, y) => x.ab[0] === y.ab[0] && x.ab[1] === y.ab[1]);
  const [bad, setBad] = useState(false);
  const r = g.r;
  const q: MathPhrase = r?.digits ? (r.less ? 'smaller' : 'bigger') : 'more';
  useScene(async (alive) => { setBad(false); if (!r) return; if (g.i === 0) await playPrompt('more'); if (alive()) await tell(lang, q); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  const ans = r.less ? Math.min(...r.ab) : Math.max(...r.ab);
  return (
    <Row lang={lang} i={g.i} onHear={() => void tell(lang, q)}>
      <div className="grid grid-cols-2 gap-4 w-full max-w-lg">{r.ab.map((n, k) => <button key={k} aria-label={`${n}`} className={`kid-card min-h-44 p-3 grid place-items-center ${g.show && n === ans ? 'kid-glow' : ''}`} onClick={async () => { if (g.busy.current) return; if (n === ans) { await num(lang, n); void g.right(lang); } else { g.wrong(); setBad(true); await num(lang, r.ab[0]); await num(lang, r.ab[1]); } }}>
        {r.digits && <span className="text-7xl font-extrabold text-sky-800">{n}</span>}
        {(!r.digits || bad) && <span className="grid grid-cols-5 gap-1" aria-hidden>{Array.from({ length: n }, (_, j) => <span key={j} className="text-2xl">{r.pics[k]}</span>)}</span>}
      </button>)}</div>
    </Row>
  );
}

// ---- The number line: a missing number, then where a number lives. ----
function Line({ lang, onDone }: G) {
  const g = useRounds('line', (lv) => ({ lv, n: lv === 0 ? rnd(2, 9) : lv === 1 ? rnd(2, 9) : rnd(11, 19) }), (a, b) => a.n === b.n);
  const [bad, setBad] = useState<number[]>([]);
  const r = g.r, lo = r && r.lv === 2 ? 10 : 0;
  const opts = useNew(g.i, () => (r ? near(r.n, lo + 1, lo + 10) : []));
  const ask = async (alive: () => boolean = () => true) => { if (r!.lv !== 1) return void tell(lang, 'missing'); await tell(lang, 'find'); if (alive()) await num(lang, r!.n); };
  useScene(async (alive) => { setBad([]); if (!r) return; if (g.i === 0) await playPrompt('line'); if (alive()) await ask(alive); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  const put = async (n: number) => { if (g.busy.current) return; if (n === r.n) { await num(lang, n); void g.right(lang); } else { g.wrong(); setBad([...bad, n]); await num(lang, n); void ask(); } };
  return (
    <Row lang={lang} i={g.i} onHear={() => void ask()}>
      {r.lv === 1 && <div className="text-7xl font-extrabold text-sky-800">{r.n}</div>}
      <div className="self-stretch -mx-3 grid grid-cols-10 gap-1">{Array.from({ length: 10 }, (_, k) => lo + k + 1).map((n) => {
        const open = r.lv === 1 ? n === 1 || n === 10 || bad.includes(n) : n !== r.n;
        return r.lv === 1 ? <button key={n} aria-label={open ? `${n}` : 'Yopiq katak'} onClick={() => void put(n)} className={`aspect-[1/2] rounded-lg bg-white border-2 border-sky-300 text-xl font-extrabold ${g.show && n === r.n ? 'kid-glow' : ''}`}>{open ? n : ''}</button>
          : <span key={n} className={`aspect-[1/2] rounded-lg border-2 text-xl font-extrabold grid place-items-center ${open ? 'bg-white border-sky-300' : 'bg-amber-200 border-amber-500'}`}>{open ? n : '?'}</span>;
      })}</div>
      {r.lv !== 1 && <Digits key={g.i} opts={opts} answer={r.n} show={g.show} onPick={(n) => void put(n)} />}
    </Row>
  );
}

// ---- Fill the box: friends of 5 and 10. ----
function Make({ lang, onDone }: G) {
  const g = useRounds('make', (lv) => ({ of: lv === 0 ? 5 : 10, n: lv === 0 ? rnd(1, 4) : lv === 1 ? rnd(5, 9) : rnd(1, 9) }), (a, b) => a.n === b.n);
  const c = useCount(lang), r = g.r;
  const need = r ? r.of - r.n : 0;
  const opts = useNew(g.i, () => (r ? near(need, 1, r.of - 1) : []));
  const ask = () => tell(lang, r!.of === 5 ? 'five' : 'ten');
  useScene(async (alive) => { c.stop(); if (!r) return; if (g.i === 0) await playPrompt('make'); if (alive()) await ask(); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return (
    <Row lang={lang} i={g.i} onHear={() => void ask()}>
      <Ten n={r.n} of={r.of} at={c.at} onTap={(k) => { if (g.busy.current || k < r.n) return; const n = c.at >= need ? 1 : c.at + 1; c.setAt(n); void num(lang, n); }} />
      <Digits key={g.i} opts={opts} answer={need} show={g.show} onPick={async (n) => { if (g.busy.current) return; if (n === need) { c.stop(); c.setAt(need); await num(lang, n); void g.right(lang); } else { g.wrong(); void c.aloud(need); } }} />
    </Row>
  );
}

// ---- More come, some go. ----
function Add({ lang, onDone }: G) {
  const g = useRounds('add', (lv) => {
    const top = lv < 2 ? 5 : 10, minus = lv === 1 || (lv > 1 && Math.random() < 0.5);
    const sum = rnd(top === 5 ? 2 : 4, top), b = rnd(1, Math.min(lv < 2 ? 2 : 4, sum - 1));
    return { a: minus ? sum : sum - b, b, minus, digits: lv === 3, pic: shuffle(['🐥', '🚗', '🐟', '🐞'])[0] };
  }, (x, y) => x.a === y.a && x.b === y.b && x.minus === y.minus);
  const [moved, setMoved] = useState(false);
  const c = useCount(lang), r = g.r;
  const ans = r ? (r.minus ? r.a - r.b : r.a + r.b) : 0;
  const opts = useNew(g.i, () => (r ? near(ans, 1, 10) : []));
  const ask = () => tell(lang, r!.minus ? 'left' : 'now');
  useScene(async (alive) => {
    c.stop(); setMoved(false); if (!r) return;
    if (g.i === 0) await playPrompt('add');
    if (alive()) await num(lang, r.a);
    await wait(500); if (!alive()) return;
    setMoved(true); await wait(900);
    if (alive()) await ask();
  }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  const shown = r.minus ? r.a : r.a + (moved ? r.b : 0);
  return (
    <Row lang={lang} i={g.i} onHear={() => void ask()}>
      <div className="kid-scene !min-h-36 !items-center !gap-2 flex-wrap">{Array.from({ length: shown }, (_, k) => <span key={`${g.i}-${k}`} className={`text-5xl rounded-full ${k < c.at ? 'bg-amber-300' : ''} ${r.minus && moved && k >= ans ? 'kid-away' : !r.minus && k >= r.a ? 'kid-pop' : ''}`}>{r.pic}</span>)}</div>
      {r.digits && <div className="text-5xl font-extrabold text-sky-800">{r.a} {r.minus ? '−' : '+'} {r.b} = ?</div>}
      <Digits key={g.i} opts={opts} answer={ans} show={g.show} onPick={async (n) => { if (g.busy.current) return; if (n === ans) { c.stop(); await num(lang, n); void g.right(lang); } else { g.wrong(); void c.aloud(ans); } }} />
    </Row>
  );
}

// ---- What comes next? ----
function Pattern({ lang, onDone }: G) {
  const g = useRounds('pattern', (lv) => {
    const p = shuffle(['🔴', '🔵', '🟡', '🟢', '⭐', '🍎', '🐟', '🌸']), unit = shuffle([['AB'], ['AAB', 'ABB'], ['ABC', 'AABB']][lv])[0].split('').map((x) => p['ABC'.indexOf(x)]);
    const len = unit.length * 2 + rnd(0, unit.length - 1);
    return { row: Array.from({ length: len }, (_, k) => unit[k % unit.length]), ans: unit[len % unit.length], opts: shuffle(p.slice(0, 3)) };
  }, (a, b) => a.row.join() === b.row.join());
  const [bad, setBad] = useState<string[]>([]);
  const r = g.r;
  useScene(async (alive) => { setBad([]); if (!r) return; if (g.i === 0) await playPrompt('pattern'); if (alive()) await tell(lang, 'next'); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return (
    <Row lang={lang} i={g.i} onHear={() => void tell(lang, 'next')}>
      <div className="kid-scene !min-h-24 !items-center !gap-1 !p-3 flex-wrap">{r.row.map((x, k) => <span key={k} className="text-4xl">{x}</span>)}<span className="text-4xl w-12 h-12 grid place-items-center rounded-xl border-4 border-dashed border-sky-600">?</span></div>
      <div className="flex gap-4">{r.opts.map((x) => <button key={x} aria-label={x} className={`kid-card text-5xl p-4 ${bad.includes(x) ? 'opacity-30' : ''} ${g.show && x === r.ans ? 'kid-glow' : ''}`} onClick={() => { if (g.busy.current) return; if (x === r.ans) void g.right(lang); else { g.wrong(); setBad([...bad, x]); void tell(lang, 'next'); } }}>{x}</button>)}</div>
    </Row>
  );
}

// ---- Shapes, big and small and turned, so he learns the shape and not one picture of it. ----
const SHAPES = kidWords.filter((w) => w.theme === 'shapes');
const DRAW: Record<string, ReactNode> = {
  circle: <circle cx="50" cy="50" r="42" />, square: <rect x="12" y="12" width="76" height="76" />, triangle: <path d="M50 8 94 88H6Z" />,
  heart: <path d="M50 90C-10 45 20 0 50 30 80 0 110 45 50 90Z" />, diamond: <path d="M50 4 84 50 50 96 16 50Z" />,
};
function Shapes({ lang, onDone }: G) {
  const g = useRounds('shapes', (lv) => {
    const set = shuffle(SHAPES).slice(0, lv ? 5 : 3), tones = shuffle(['#e11d48', '#0284c7', '#65a30d', '#d97706', '#7c3aed']);
    // A turned square looks like a diamond, so those two stay upright.
    return { w: set[0], opts: shuffle(set).map((w, k) => ({ w, c: tones[k], s: lv ? rnd(55, 100) / 100 : 1, a: lv && !['square', 'diamond'].includes(w.id) ? rnd(-60, 60) : 0 })) };
  }, (a, b) => a.w === b.w);
  const [bad, setBad] = useState<string[]>([]);
  const r = g.r;
  const ask = () => say(buddy[lang].voice, kidQ(r!.w, lang));
  useScene(async (alive) => { setBad([]); if (!r) return; if (g.i === 0) await playPrompt('shapes'); if (alive()) await ask(); }, [g.i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return (
    <Row lang={lang} i={g.i} onHear={() => void ask()}>
      <div className="grid grid-cols-3 gap-4">{r.opts.map(({ w, c, s, a }) => <button key={w.id} aria-label={w[lang]} className={`kid-card p-3 ${bad.includes(w.id) ? 'opacity-30' : ''} ${g.show && w === r.w ? 'kid-glow' : ''}`} onClick={async () => { if (g.busy.current) return; if (w === r.w) void g.right(lang); else { g.wrong(); setBad([...bad, w.id]); await say(buddy[lang].voice, w[lang]); void ask(); } }}><svg viewBox="0 0 100 100" width="80" height="80" fill={c} style={{ transform: `rotate(${a}deg) scale(${s})` }}>{DRAW[w.id]}</svg></button>)}</div>
    </Row>
  );
}

const GAME: Record<Skill, (p: G) => ReactNode> = { count: Count, give: Give, dots: Quick, board: Board, more: More, line: Line, make: Make, add: Add, pattern: Pattern, shapes: Shapes };
/** The maths step of the daily journey: the next game in the order. */
export function DailyMaths({ lang, onDone }: G) {
  const id = useOnce(nextSkill);
  const C = GAME[id];
  return <C lang={lang} onDone={() => { setKid({ mathsAt: kid().mathsAt + 1 }); onDone(); }} />;
}
export default function Maths({ onDone }: { onDone: () => void }) {
  const { maths } = useKid();
  const [id, setId] = useState<Skill>();
  const [lang, setLang] = useState<Lang>(langOfDay);
  if (id) { const C = GAME[id]; return <C lang={lang} onDone={() => { stopAll(); setId(undefined); onDone(); }} />; }
  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-4">{(['en', 'ru'] as Lang[]).map((l) => <button key={l} aria-label={buddy[l].name} aria-pressed={l === lang} onClick={() => setLang(l)} className={`kid-card p-2 ${l === lang ? '!bg-amber-200' : 'opacity-60'}`}><Hero who={l} size="4rem" /></button>)}</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">{skills.map((s, i) => <button key={s.id} onClick={() => setId(s.id)} className={`kid-card p-4 ${i ? '' : 'col-span-2 sm:col-span-3 !bg-amber-100'}`}><span className="text-6xl">{s.pic}</span><span className="block font-bold mt-2">{s.title}</span><span className="text-xl" aria-label={`Daraja ${(maths[s.id] ?? 0) + 1}`}>{Array.from({ length: s.top + 1 }, (_, k) => (s.id in maths && k <= maths[s.id] ? '🟡' : '⚪')).join('')}</span></button>)}</div>
    </div>
  );
}
