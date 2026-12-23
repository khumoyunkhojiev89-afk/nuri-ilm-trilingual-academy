import { useEffect, useMemo, useRef, useState } from 'react';
import { buddy, chants, kidById, kidQ, kidTasks, kidThemes, kidWords, missions, stories, type KidWord, type Lang, type Story } from '../data/kids';
import { letters } from '../data/arabicData';
import { ruAlphabet } from '../data/russianData';
import { surahs } from '../data/quranSurahs';
import { letterWords } from '../lib/letters';
import { nameId, playTeacher } from '../lib/teacher';
import { playAyah, playUrl, playWord, say } from '../lib/audio';
import { cancelled, cancelRecord, record } from '../lib/recorder';
import { dueWords, gameWords, gradeWord, kid, newPace, newWords, saw, setKid, useKid, wordOfDay } from '../lib/kidStore';
import { Emo, Emos, Hero, split } from './Hero';
import { Buddy, Center, Dots, Finish, Next, Pic, PickLang, playPrompt, shuffle, tryAgain, useOnce, useScene, useWin, wait } from './parts';

export interface Act { lang?: Lang; onDone: () => void }
const sayW = (w: KidWord, l: Lang) => say(buddy[l].voice, w[l]);

type Skin = 'grid' | 'bubbles' | 'hide';
interface Round { k: 'meet' | 'find' | 'say'; w: KidWord; l: Lang; opts: KidWord[]; skin: Skin }
// Two pictures that could both be right answers never stand together.
const CLASH = ['bear teddy', 'egg pan', 'bed sleeping sleepy', 'bike cycling', 'wind cloud', 'orange mandarin', 'snow ice cold', 'mouth tooth', 'moon star', 'grandmother mother girl', 'grandfather father boy', 'hen chick'].map((x) => x.split(' '));
const CLOSED = ['colors', 'shapes', 'feelings', 'actions']; // "Find red!" makes sense only among colours
const clash = (a: KidWord, b: KidWord) => a.id === b.id || CLASH.some((c) => c.includes(a.id) && c.includes(b.id));
/** The word and `n - 1` others that can not be mixed up with it; words he already met first. */
export function options(w: KidWord, l: Lang, n: number, near: KidWord[] = []): KidWord[] {
  const fits = (x: KidWord) => !clash(x, w) && (CLOSED.includes(w.theme) ? x.theme === w.theme : !CLOSED.includes(x.theme));
  const met = shuffle(kidWords.filter((x) => kid().seen[`${l}:${x.id}`]));
  return shuffle([w, ...[...new Set([...shuffle(near), ...met, ...shuffle(kidWords)])].filter(fits).slice(0, n - 1)]);
}
const SKINS: Skin[] = ['grid', 'bubbles', 'hide'];
/** New words between finds of the ones just met: remembering, not only looking, is what makes a word stay. */
export function plan(fresh: KidWord[], due: [KidWord, Lang][], l: Lang, say = true): Round[] {
  const find = (w: KidWord, g: Lang, n: number, i: number): Round => ({ k: 'find', w, l: g, opts: options(w, g, n, fresh), skin: SKINS[Math.floor(i / 3) % 3] });
  const out: Round[] = due.map(([w, g], i) => find(w, g, 4, i));
  fresh.forEach((w, i) => {
    out.push({ k: 'meet', w, l, opts: [], skin: 'grid' }, find(w, l, 2 + Math.min(i, 2), 0));
    if (i) out.push(find(fresh[i - 1], l, 3, 1));
  });
  if (fresh.length > 1) out.push(...shuffle(fresh).map((w) => find(w, l, 4, 3)));
  if (say) out.push(...fresh.map((w): Round => ({ k: 'say', w, l, opts: [], skin: 'grid' })));
  return out;
}
/** Runs a list of rounds. A known word missed at the first try comes once more at the end. */
export function Lesson({ make, stars = 2, onDone }: { make: () => Round[]; stars?: number; onDone: () => void }) {
  const [list, setList] = useState(make);
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [ok, setOk] = useState(false);
  const [shut, setShut] = useState(false);
  const { win, busy } = useWin();
  const r = list[i];
  const hear = () => (r.k === 'find' ? say(buddy[r.l].voice, kidQ(r.w, r.l)) : sayW(r.w, r.l));
  const next = () => { setOk(false); setWrong([]); setShut(false); setI((n) => n + 1); };
  useScene(async (alive) => {
    if (!r) return;
    await wait(300);
    if (r.k === 'say') { if (alive()) await playPrompt('say'); if (alive()) await say(buddy[r.l].voice, buddy[r.l].say); return; }
    if (r.k === 'find' && r.skin === 'hide') { await wait(1800); if (alive()) setShut(true); }
    if (!alive()) return;
    await hear();
    if (r.k === 'meet' && alive()) { await wait(700); if (alive()) await hear(); }
  }, [i]);
  if (!r) return <Finish stars={stars} onDone={onDone} />;
  if (r.k !== 'find') return (
    <Center><Dots n={list.length} at={i} />
      {r.k === 'say' && <Buddy lang={r.l} onClick={() => void hear()} />}
      <Pic big pic={r.w.pic} label={r.w[r.l]} cls={r.k === 'meet' ? 'kid-pop' : ''} onClick={() => { setOk(true); void hear(); }} />
      {(r.k === 'meet' || ok) && <Next onClick={() => { if (r.k === 'meet') saw(`${r.l}:${r.w.id}`); next(); }} />}
      {r.k === 'say' && <p className="text-sm">Ota-onaga: avval bola aytsin, keyin rasmni bosib solishtiring.</p>}
    </Center>
  );
  const pick = async (w: KidWord) => {
    if (busy.current || ok) return;
    if (w.id !== r.w.id) {
      if (!wrong.length) { gradeWord(r.l, r.w.id, false); if (!list.slice(i + 1).some((x) => x.k === 'find' && x.w === r.w && x.l === r.l)) setList([...list, { ...r, skin: 'grid' }]); }
      setWrong([...wrong, w.id]);
      if ((await sayW(w, r.l)) && (await tryAgain(r.l))) void hear();
      return;
    }
    if (!wrong.length) gradeWord(r.l, w.id, true);
    setOk(true);
    await win(r.l, next);
  };
  return (
    <Center>
      <Dots n={list.length} at={i} />
      <Buddy lang={r.l} onClick={() => void hear()} />
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">{r.opts.map((w) => {
        const hidden = shut && !ok && !wrong.includes(w.id);
        return <Pic key={w.id} pic={hidden ? '🎁' : w.pic} label={hidden ? 'Yopiq quti' : w[r.l]} cls={r.skin === 'bubbles' ? 'kid-bubble' : ''} glow={wrong.length > (r.opts.length > 2 ? 1 : 0) && w.id === r.w.id} state={ok && w.id === r.w.id ? 'ok' : wrong.includes(w.id) ? 'no' : undefined} onClick={() => void pick(w)} />;
      })}</div>
    </Center>
  );
}
/** The word part of the daily journey: words whose day has come, in both languages, then three new ones; the word of the day goes first. */
export function Daily({ lang, onDone }: Act & { lang: Lang }) {
  return <Lesson stars={3} onDone={onDone} make={() => {
    const other: Lang = lang === 'en' ? 'ru' : 'en', day = wordOfDay();
    const old = [...dueWords(lang).slice(0, 8).map((w): [KidWord, Lang] => [w, lang]), ...dueWords(other).slice(0, 4).map((w): [KidWord, Lang] => [w, other])];
    const fresh = [...new Set([...(day.lang === lang && !kid().seen[`${lang}:${day.w.id}`] ? [day.w] : []), ...newWords(lang)])].slice(0, newPace(lang));
    const list = plan(fresh, old, lang);
    return list.length ? list : plan([], gameWords(lang, 6).map((w): [KidWord, Lang] => [w, lang]), lang);
  }} />;
}
/** One theme: four words seen least, met and found. */
export function WordGame({ lang, theme, onDone }: Act & { lang: Lang; theme: string }) {
  return <Lesson onDone={onDone} make={() => {
    const seen = kid().seen, n = (w: KidWord) => seen[`${lang}:${w.id}`] ?? 0;
    return plan(kidWords.filter((w) => w.theme === theme).sort((a, b) => n(a) - n(b)).slice(0, 4), [], lang, false);
  }} />;
}
export function Words({ lang, onDone }: Act) {
  const [l, setL] = useState<Lang | undefined>(lang);
  const [th, setTh] = useState<string>();
  const { seen } = useKid();
  const [n, setN] = useState(0);
  useScene(() => { if (!l) void playPrompt('words'); }, []);
  if (!l) return <PickLang onPick={setL} />;
  if (!th) return <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{kidThemes.map((t) => { const ws = kidWords.filter((w) => w.theme === t.id), got = ws.filter((w) => seen[`${l}:${w.id}`]).length; return <button key={t.id} className="kid-card p-4" onClick={() => setTh(t.id)}><span className="text-6xl">{t.pic}</span><span className="block font-semibold mt-2">{t.title}</span><span className="block h-2 mt-1 rounded-full bg-sky-100 overflow-hidden" aria-label={`${got} / ${ws.length}`}><span className="block h-full bg-lime-500" style={{ width: `${(got / ws.length) * 100}%` }} /></span></button>; })}</div>;
  return <WordGame key={n} lang={l} theme={th} onDone={() => { setTh(undefined); setN(n + 1); onDone(); }} />;
}

/** One Arabic letter: its shape, a real reciter's word with it, then find it among four. */
export function LetterLesson({ index, onDone }: { index?: number; onDone: () => void }) {
  const li = useOnce(() => {
    const next = index ?? letters.findIndex((l) => !kid().letters.includes(l.char));
    return next >= 0 ? next : Math.floor(Math.random() * letters.length); // all learned: repeat any
  });
  const L = letters[li], W = letterWords[li];
  const [step, setStep] = useState(0);
  const [bad, setBad] = useState<string[]>([]);
  const { win, busy } = useWin();
  const opts = useMemo(() => shuffle([L, ...shuffle(letters.filter((x) => x.char !== L.char)).slice(0, 3)]), [L]);
  const hear = async () => { if ((await playTeacher(nameId(L.char))) !== false) await playWord(W.s, W.a, W.w); }; // the teacher's name of the letter, if recorded, then the reciter's word
  useScene(async (alive) => { if (step === 0) { await playPrompt('letters'); if (alive()) await hear(); } }, [step]);
  if (step === 3) return <Finish stars={2} onDone={() => { if (!kid().letters.includes(L.char)) setKid({ letters: [...kid().letters, L.char] }); onDone(); }} />;
  if (step === 0) return (
    <Center>
      <div className="kid-card ar text-[9rem] leading-[1.7] px-14">{L.char}</div>
      <button className="kid-card ar text-5xl px-6 py-2" onClick={() => void hear()} aria-label="Qori ovozida tinglash">🔊 {W.ar}</button>
      <p className="text-sm">Ota-onaga: harf nomi <b>{L.name}</b>, tovushi «{L.sound}». So'z: {W.uz} ({W.s}:{W.a}).</p>
      <Next onClick={() => setStep(1)} />
    </Center>
  );
  if (step === 1) return <Trace glyph={L.char} arabic onDone={() => setStep(2)} />;
  return (
    <Center>
      <button className="kid-buddy ar !text-6xl leading-[1.6]" aria-label={`Tinglash: ${L.name}`} onClick={() => { if (!busy.current) void hear(); }}>{L.char}</button>
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">{opts.map((o) => (
        <button key={o.char} aria-label={o.name} className={`kid-card ar text-7xl leading-[1.7] ${bad.includes(o.char) ? 'opacity-30' : ''} ${bad.length > 1 && o.char === L.char ? 'kid-glow' : ''}`}
          onClick={() => { if (busy.current) return; if (o.char === L.char) void win('en', () => setStep(3)); else { setBad([...bad, o.char]); void playPrompt('again'); } }}>{o.char}</button>
      ))}</div>
    </Center>
  );
}
export function Letters({ onDone }: Act) {
  const done = useKid().letters;
  const [i, setI] = useState<number>();
  if (i !== undefined) return <LetterLesson index={i} onDone={() => { setI(undefined); onDone(); }} />;
  return <div dir="rtl" className="grid grid-cols-4 sm:grid-cols-7 gap-3">{letters.map((l, k) => <button key={l.char} aria-label={l.name} onClick={() => setI(k)} className={`kid-card ar text-5xl leading-[1.8] ${done.includes(l.char) ? '!bg-lime-100' : ''}`}>{l.char}</button>)}</div>;
}

/** Finger tracing: done when most of the letter is covered. */
export function Trace({ glyph, arabic, onDone }: { glyph: string; arabic?: boolean; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const grid = useRef<Set<number>>(new Set());
  const [left, setLeft] = useState(1);
  const S = 320, CELL = 16;
  const last = useRef<[number, number] | null>(null);
  const reset = async () => {
    const c = ref.current!, g = c.getContext('2d', { willReadFrequently: true })!;
    const font = `${arabic ? 170 : 230}px ${arabic ? '"Noto Naskh Arabic"' : 'system-ui, sans-serif'}`;
    await document.fonts.load(font, glyph).catch(() => undefined);
    g.clearRect(0, 0, S, S); g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c7d2fe'; g.fillText(glyph, S / 2, S / 2 + 8);
    const d = g.getImageData(0, 0, S, S).data; const cells = new Set<number>();
    for (let y = 0; y < S; y += 4) for (let x = 0; x < S; x += 4) if (d[(y * S + x) * 4 + 3] > 100) cells.add(Math.floor(y / CELL) * 100 + Math.floor(x / CELL));
    grid.current = cells; total.current = cells.size; setLeft(1);
  };
  const total = useRef(1);
  useEffect(() => { void reset(); void playPrompt('trace'); }, [glyph]); // eslint-disable-line react-hooks/exhaustive-deps
  const draw = (e: React.PointerEvent) => {
    if (!last.current) return;
    const r = ref.current!.getBoundingClientRect(), k = S / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const g = ref.current!.getContext('2d')!;
    g.strokeStyle = '#f97316'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(...last.current); g.lineTo(x, y); g.stroke();
    const [px, py] = last.current, n = Math.ceil(Math.hypot(x - px, y - py) / 6) + 1;
    for (let i = 0; i <= n; i++) for (const [dx, dy] of [[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9]]) grid.current.delete(Math.floor((py + ((y - py) * i) / n + dy) / CELL) * 100 + Math.floor((px + ((x - px) * i) / n + dx) / CELL));
    last.current = [x, y]; setLeft(grid.current.size / total.current);
  };
  const ok = left < 0.25;
  return (
    <Center>
      <canvas ref={ref} width={S} height={S} aria-label={`${glyph} ustidan chizish`} className="kid-card touch-none w-80 max-w-full"
        onPointerDown={(e) => { const r = ref.current!.getBoundingClientRect(), k = S / r.width; e.currentTarget.setPointerCapture(e.pointerId); last.current = [(e.clientX - r.left) * k - 0.1, (e.clientY - r.top) * k]; draw(e); }}
        onPointerMove={draw} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }} />
      <div className="flex gap-4 items-center">
        <button className="kid-next !bg-white" aria-label="O'chirish" onClick={() => void reset()}>🧽</button>
        {ok ? <Next onClick={onDone} /> : <button className="kid-next !bg-white opacity-60" aria-label="O'tkazib yuborish" onClick={onDone}>⏭️</button>}
      </div>
    </Center>
  );
}
export function Tracing({ onDone }: Act) {
  const [set, setSet] = useState<'ar' | 'en' | 'ru'>('ar');
  const [g, setG] = useState<string>();
  const list = set === 'ar' ? letters.map((l) => l.char) : set === 'en' ? [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'] : ruAlphabet.map((l) => l.upper);
  const [fin, setFin] = useState(false);
  if (fin) return <Finish stars={1} onDone={() => { setFin(false); setG(undefined); onDone(); }} />;
  if (g) return <Trace glyph={g} arabic={set === 'ar'} onDone={() => setFin(true)} />;
  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-3">{([['ar', 'ب'], ['en', 'A'], ['ru', 'Я']] as const).map(([k, c]) => <button key={k} aria-pressed={set === k} aria-label={{ ar: 'Arab harflari', en: 'Lotin harflari', ru: 'Kirill harflari' }[k]} className={`kid-next ${set === k ? '' : '!bg-white'}`} onClick={() => setSet(k)}>{c}</button>)}</div>
      <div dir={set === 'ar' ? 'rtl' : 'ltr'} className="grid grid-cols-5 sm:grid-cols-7 gap-3">{list.map((c) => <button key={c} className={`kid-card text-4xl py-2 ${set === 'ar' ? 'ar leading-[1.8]' : 'font-bold'}`} onClick={() => setG(c)}>{c}</button>)}</div>
    </div>
  );
}

export function StoryPlayer({ s, onDone }: { s: Story; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [found, setFound] = useState(false);
  const [bad, setBad] = useState<string[]>([]);
  const { win, busy } = useWin();
  const c = s.scenes[i];
  const main = s.lang === 'en' ? 'emma' : 'anna';
  const asking = !c && !!s.ask && i === s.scenes.length;
  const opts = useOnce(() => (s.ask ? shuffle([s.ask.a, ...s.ask.o]) : []));
  useScene(async (alive) => { if (asking) { await say(buddy[s.lang].voice, s.ask!.q); return; } if (!c) return; if (i === 0) await playPrompt('story'); if (alive()) await say(main, c.text); }, [i]);
  if (asking) return (
    <Center>
      <Buddy lang={s.lang} onClick={() => void say(buddy[s.lang].voice, s.ask!.q)} />
      <p className="text-xl font-semibold">{s.ask!.q}</p>
      <div className="grid grid-cols-3 gap-4 w-full max-w-lg">{opts.map((p) => <button key={p} aria-label={p} className={`kid-card text-6xl p-4 ${bad.includes(p) ? 'opacity-30' : ''} ${bad.length > 1 && p === s.ask!.a ? 'kid-glow' : ''}`} onClick={async () => { if (busy.current) return; if (p === s.ask!.a) void win(s.lang, () => setI((n) => n + 1)); else { setBad([...bad, p]); if (await tryAgain(s.lang)) void say(buddy[s.lang].voice, s.ask!.q); } }}><Emo p={p} /></button>)}</div>
    </Center>
  );
  if (!c) return <Finish stars={2} onDone={() => { saw('story:' + s.id); onDone(); }} />;
  return (
    <Center>
      <Dots n={s.scenes.length} at={i} />
      <div className="kid-scene !flex-wrap">{split(c.pic).map((p, k) => <button key={k} aria-label={p === c.tap ? 'Shu rasmni bosing' : 'Rasm'} className={`${split(c.pic).length > 4 ? 'text-6xl' : 'text-8xl'} ${p === c.tap ? (found ? 'kid-jump' : 'kid-glow rounded-full') : ''}`} onClick={() => { if (p === c.tap) setFound(true); void say(main, c.text); }}><Emo p={p} sleep={s.bedtime} /></button>)}</div>
      <p className="text-xl font-semibold max-w-md">{c.text}</p>
      <p className="text-sm">{c.uz}</p>
      <Next onClick={() => { setFound(false); setI(i + 1); }} />
    </Center>
  );
}
/** The same story three times before the next one: children learn more words from a repeated story than from three different ones. */
export const nextStory = (l: Lang) => { const list = stories.filter((s) => !s.bedtime && s.lang === l), n = (s: Story) => kid().seen['story:' + s.id] ?? 0; return list.find((s) => n(s) < 3) ?? [...list].sort((a, b) => n(a) - n(b))[0]; };
export function DailyStory({ lang, onDone }: Act & { lang: Lang }) { return <StoryPlayer s={useOnce(() => nextStory(lang))} onDone={onDone} />; }
export function Stories({ lang, onDone }: Act) {
  const { seen } = useKid();
  const list = stories.filter((s) => !s.bedtime && (!lang || s.lang === lang));
  const [s, setS] = useState<Story>();
  if (s) return <StoryPlayer s={s} onDone={() => { setS(undefined); onDone(); }} />;
  return <div className="grid grid-cols-2 gap-4">{list.map((x) => <button key={x.id} className="kid-card p-5" onClick={() => setS(x)}><span className="text-5xl whitespace-nowrap"><Emos s={x.cover} /></span><span className="block font-bold mt-2">{x.title}</span><span className="text-2xl"><Hero who={x.lang} /> {'⭐'.repeat(Math.min(3, seen['story:' + x.id] ?? 0))}</span></button>)}</div>;
}

export function Chants({ lang, onDone }: Act) {
  const list = chants.filter((c) => !lang || c.lang === lang);
  const [c, setC] = useState<(typeof chants)[number] | undefined>(() => (lang ? [...list].sort((a, b) => (kid().seen['chant:' + a.id] ?? 0) - (kid().seen['chant:' + b.id] ?? 0))[0] : undefined)); // in the journey the song is already chosen
  const [at, setAt] = useState(-1);
  const [fin, setFin] = useState(false);
  useScene(async (alive) => {
    if (!c || lang) await playPrompt('chant');
    if (!c) return;
    for (let i = 0; i < c.lines.length && alive(); i++) { setAt(i); await say(buddy[c.lang].voice, c.lines[i].text); await wait(900); }
    if (alive()) setAt(c.lines.length);
  }, [c]);
  if (fin) return <Finish stars={1} onDone={() => { saw('chant:' + c!.id); if (!lang) { setFin(false); setC(undefined); } onDone(); }} />;
  if (!c) return <div className="grid grid-cols-2 gap-4">{list.map((x) => <button key={x.id} className="kid-card p-5" onClick={() => { setAt(-1); setC(x); }}><span className="text-7xl">{x.pic}</span><span className="block font-bold mt-2">{x.title}</span><Hero who={x.lang} size="2rem" /></button>)}</div>;
  return (
    <Center>
      <Hero who={c.lang} size="6rem" />
      {c.lines.map((l, i) => <button key={i} onClick={() => void say(buddy[c.lang].voice, l.text)} className={`kid-card w-full max-w-lg flex items-center gap-4 p-3 text-left ${i === at ? '!bg-amber-200 scale-105' : ''}`}><span className="text-6xl">{l.pic}</span><span><b className="text-lg">{l.text}</b><br /><span className="text-sm">{l.uz}</span></span></button>)}
      <div className="flex gap-4"><button className="kid-next !bg-white" aria-label="Yana bir marta" onClick={() => setC({ ...c })}>🔁</button>{at >= c.lines.length && <Next onClick={() => setFin(true)} />}</div>
    </Center>
  );
}

export function Speak({ lang, onDone }: Act) {
  const [l, setL] = useState<Lang | undefined>(lang);
  const words = useMemo(() => (l ? gameWords(l, 4) : []), [l]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [rec, setRec] = useState<null | (() => Promise<Blob>)>(null);
  const [mine, setMine] = useState<string>();
  const [noMic, setNoMic] = useState(false);
  const w = words[i];
  useScene(async (alive) => { if (!l || !w) return; if (i === 0) await playPrompt('speak'); if (!alive()) return; await sayW(w, l); if (alive()) await say(buddy[l].voice, buddy[l].say); }, [l, i]);
  useEffect(() => () => { if (mine) URL.revokeObjectURL(mine); }, [mine]);
  useEffect(() => cancelRecord, []);
  if (!l) return <PickLang onPick={setL} />;
  if (!w) return <Finish stars={2} onDone={onDone} />;
  const mic = async () => {
    if (rec) { const b = await rec(); setRec(null); const u = URL.createObjectURL(b); setMine(u); if (await sayW(w, l)) await playUrl(u); return; }
    try { const stop = await record(); setRec(() => stop); } catch (e) { if (!cancelled(e)) setNoMic(true); }
  };
  return (
    <Center>
      <Dots n={words.length} at={i} />
      <Pic big pic={w.pic} label={w[l]} onClick={() => void sayW(w, l)} />
      {noMic ? <p className="text-sm">Mikrofon yoqilmagan. So'zni ovoz chiqarib ayting va davom eting.</p>
        : <button aria-label={rec ? "To'xtatish" : 'Gapirish'} onClick={() => void mic()} className={`kid-next !text-5xl !w-24 !h-24 ${rec ? '!bg-red-500 animate-pulse' : '!bg-white'}`}>{rec ? '⏹️' : '🎤'}</button>}
      <Next onClick={() => { cancelRecord(); setRec(null); setMine(undefined); setI(i + 1); }} />
    </Center>
  );
}

type Game = 'memory' | 'odd' | 'who';
export function Games({ lang, onDone }: Act) {
  const [g, setG] = useState<Game>();
  const l = useOnce<Lang>(() => lang ?? (Math.random() < 0.5 ? 'en' : 'ru'));
  const done = () => { setG(undefined); onDone(); };
  if (g === 'memory') return <Memory lang={l} onDone={done} />;
  if (g === 'odd') return <Odd lang={l} onDone={done} />;
  if (g === 'who') return <Who onDone={done} />;
  return <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{([['memory', '🃏', 'Juftini top'], ['odd', '🧐', 'Qaysi biri ortiqcha?'], ['who', '👂', 'Kim gapirdi?']] as const).map(([k, p, t]) => <button key={k} className="kid-card p-5" onClick={() => setG(k)}><span className="text-7xl">{p}</span><span className="block font-bold mt-2">{t}</span></button>)}</div>;
}
function Memory({ lang, onDone }: Act & { lang: Lang }) {
  const cards = useOnce(() => shuffle(gameWords(lang, 4).flatMap((w) => [w, w])));
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [fin, setFin] = useState(false);
  const { win } = useWin();
  useScene(() => { void playPrompt('games'); }, []);
  const flip = async (i: number) => {
    if (open.length > 1 || open.includes(i) || done.includes(cards[i].id)) return;
    const o = [...open, i]; setOpen(o);
    await sayW(cards[i], lang);
    if (o.length < 2) return;
    if (cards[o[0]].id === cards[o[1]].id) { const d = [...done, cards[i].id]; setDone(d); saw(`${lang}:${cards[i].id}`); if (d.length === 4) void win(lang, () => setFin(true)); } else await wait(500);
    setOpen([]);
  };
  if (fin) return <Finish stars={2} onDone={onDone} />;
  return <div className="grid grid-cols-4 gap-3">{cards.map((c, i) => { const up = open.includes(i) || done.includes(c.id); return <button key={i} aria-label={up ? c[lang] : 'Yopiq karta'} onClick={() => void flip(i)} className={`kid-card aspect-square text-5xl ${up ? '' : '!bg-sky-600'}`}>{up ? c.pic : '❔'}</button>; })}</div>;
}
// Themes that share no pictures of the same kind, so only one answer is right.
const ODD = ['animals', 'colors', 'body', 'transport', 'fruit', 'clothes', 'family', 'school'];
function Odd({ lang, onDone }: Act & { lang: Lang }) {
  const rounds = useOnce(() => Array.from({ length: 4 }, () => { const [a, b] = shuffle(kidThemes.filter((t) => ODD.includes(t.id))); const same = shuffle(kidWords.filter((w) => w.theme === a.id)).slice(0, 3); const odd = shuffle(kidWords.filter((w) => w.theme === b.id))[0]; return { odd, all: shuffle([...same, odd]) }; }));
  const [i, setI] = useState(0);
  const [bad, setBad] = useState<string[]>([]);
  const { win, busy } = useWin();
  const r = rounds[i];
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return <Center><Dots n={4} at={i} /><div className="text-6xl">🧐</div><div className="grid grid-cols-2 gap-4 w-full max-w-md">{r.all.map((w) => <Pic key={w.id} pic={w.pic} label={w[lang]} glow={bad.length > 1 && w === r.odd} state={bad.includes(w.id) ? 'no' : undefined} onClick={async () => { if (busy.current) return; await sayW(w, lang); if (w !== r.odd) { setBad((b) => [...b, w.id]); return; } void win(lang, () => { setBad([]); setI((n) => n + 1); }); }} />)}</div></Center>;
}
function Who({ onDone }: Act) {
  const rounds = useOnce(() => shuffle([...gameWords('en', 3).map((w) => ({ w, l: 'en' as Lang })), ...gameWords('ru', 2).map((w) => ({ w, l: 'ru' as Lang }))]));
  const [i, setI] = useState(0);
  const { win, busy } = useWin();
  const r = rounds[i];
  useScene(async (alive) => { if (r) { await wait(300); if (alive()) await sayW(r.w, r.l); } }, [i]);
  if (!r) return <Finish stars={2} onDone={onDone} />;
  return <Center><Dots n={5} at={i} /><Pic pic={r.w.pic} label="Qayta tinglash" onClick={() => void sayW(r.w, r.l)} /><div className="grid grid-cols-2 gap-4 w-full max-w-md">{(['en', 'ru'] as Lang[]).map((l) => <button key={l} aria-label={buddy[l].name} className="kid-card p-4" onClick={() => { if (busy.current) return; if (l === r.l) void win(l, () => setI((n) => n + 1)); else void sayW(r.w, r.l); }}><Hero who={l} size="6rem" /></button>)}</div></Center>;
}

export function Friends({ lang, onDone }: Act) {
  const [l, setL] = useState<Lang | undefined>(lang);
  if (!l) return <PickLang onPick={setL} />;
  return <FriendTasks lang={l} onDone={onDone} />;
}
function FriendTasks({ lang, onDone }: Act & { lang: Lang }) {
  const list = useOnce(() => shuffle(kidTasks.filter((t) => t.lang === lang)).slice(0, 4).map((t) => ({ ...t, opts: shuffle([t.answer, ...t.others]) })));
  const [i, setI] = useState(0);
  const [bad, setBad] = useState<string[]>([]);
  const { win, busy } = useWin();
  const t = list[i];
  const hear = () => say(buddy[lang].voice, t.ask);
  useScene(async (alive) => { if (!t) return; if (i === 0) await playPrompt('friends'); if (alive()) await hear(); }, [i]);
  if (!t) return <Finish stars={2} onDone={onDone} />;
  return (
    <Center>
      <Dots n={list.length} at={i} /><Buddy lang={lang} onClick={() => void hear()} />
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">{t.opts.map((id) => { const w = kidById.get(id)!; return <Pic key={id} pic={w.pic} label={w[lang]} glow={bad.length > 1 && id === t.answer} state={bad.includes(id) ? 'no' : undefined} onClick={async () => { if (busy.current) return; if (!bad.length) gradeWord(lang, t.answer, id === t.answer); if (id === t.answer) void win(lang, () => { setBad([]); setI((n) => n + 1); }); else { setBad([...bad, id]); if (await tryAgain(lang)) void hear(); } }} />; })}</div>
      <p className="text-sm">Ota-onaga: {t.uz}</p>
    </Center>
  );
}

export function QuranCorner({ onDone }: Act) {
  const list = surahs.filter((s) => s.ayahs.length > 1);
  const [s, setS] = useState<(typeof surahs)[number]>();
  const [i, setI] = useState(0);
  const [fin, setFin] = useState(false);
  const a = s?.ayahs[i];
  useScene(async () => { if (!s) await playPrompt('quran'); else if (a) await playAyah(s.id, a.n); }, [s, i]);
  if (fin) return <Finish stars={3} onDone={() => { setFin(false); setS(undefined); onDone(); }} />;
  if (!s || !a) return <div className="grid grid-cols-2 gap-4">{list.map((x) => <button key={x.id} className="kid-card p-4" onClick={() => { setI(0); setS(x); }}><span className="ar text-4xl">{x.nameAr}</span><span className="block font-bold">{x.nameUz}</span></button>)}</div>;
  return (
    <Center>
      <Dots n={s.ayahs.length} at={i} />
      <div className="kid-card ar text-4xl p-6 w-full">{a.words.map((w) => w.ar).join(' ')}</div>
      <p className="text-sm max-w-md">{a.uz}</p>
      <div className="flex gap-4"><button className="kid-next !bg-white" aria-label="Yana tinglash" onClick={() => void playAyah(s.id, a.n)}>🔁</button><Next onClick={() => (i + 1 < s.ayahs.length ? setI(i + 1) : setFin(true))} /></div>
    </Center>
  );
}

export function Mission({ lang, onDone }: Act) {
  const m = useOnce(() => shuffle(missions.filter((x) => !lang || x.lang === lang)).sort((a, b) => (kid().seen['mission:' + a.phrase + a.pic] ?? 0) - (kid().seen['mission:' + b.phrase + b.pic] ?? 0))[0]);
  const [fin, setFin] = useState(false);
  const hear = () => say(buddy[m.lang].voice, m.phrase);
  useScene(async (alive) => { await playPrompt('mission'); if (alive()) await hear(); }, []);
  if (fin) return <Finish stars={3} onDone={onDone} />;
  return <Center><div className="text-9xl">{m.pic}</div><p className="text-xl font-semibold max-w-md">{m.uz}</p><button className="kid-card text-2xl font-bold px-6 py-4" onClick={() => void hear()}>🔊 {m.phrase}</button><button className="kid-next !w-auto px-6 text-2xl font-bold" onClick={() => { saw('mission:' + m.phrase + m.pic); setFin(true); }}>✅ Bajardik!</button></Center>;
}
