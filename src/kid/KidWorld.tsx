import { useEffect, useState, type ComponentType } from 'react';
import { buddy, kidById, type Lang } from '../data/kids';
import { say, stopAll } from '../lib/audio';
import { addSeconds, langOfDay, setKid, timeUp, tripDone, useKid } from '../lib/kidStore';
import { today } from '../lib/store';
import { Center, playPrompt, useOnce, useScene } from './parts';
import { Chants, Daily, DailyStory, Friends, Games, LetterLesson, Letters, Mission, QuranCorner, Speak, Stories, Tracing, Words, type Act } from './activities';
import Garden, { friendAt } from './Garden';
import { STARS_PER } from '../data/garden';
import Maths, { DailyMaths } from './Maths';
import { Hero } from './Hero';

type Stop = { pic: string; C: ComponentType<Act & { lang: Lang }> };
const words: Stop = { pic: '🏝️', C: Daily }, song: Stop = { pic: '👏', C: Chants }, maths: Stop = { pic: '🎲', C: DailyMaths }, mission: Stop = { pic: '🏃', C: Mission },
  story: Stop = { pic: '📚', C: DailyStory }, letter: Stop = { pic: '🔤', C: ({ onDone }) => <LetterLesson onDone={onDone} /> }, quran: Stop = { pic: '🕌', C: QuranCorner };
/** Sitting and moving take turns, and the last stop is away from the screen. Sunday first, as in Date.getDay(). */
const WEEK: Stop[][] = [story, letter, story, letter, story, quran, story].map((x) => [words, song, maths, x, mission]);
/** Today's journey: a road with five stops. It remembers where he stopped. */
function Journey({ onDone }: Act) {
  const lang = useOnce(langOfDay), stops = useOnce(() => WEEK[new Date().getDay()]);
  const [i, setI] = useState(tripDone);
  const [on, setOn] = useState(false);
  const { stars } = useKid();
  const start = useOnce(() => Math.floor(stars / STARS_PER));
  const [open, setOpen] = useState(false);
  const end = i >= stops.length, now = Math.floor(stars / STARS_PER);
  const friends = Array.from({ length: Math.max(0, now - start) }, (_, k) => friendAt(start + k)).filter((x) => !!x);
  useScene(async (alive) => {
    if (on) return;
    if (i === 0) { await playPrompt('hello'); if (alive()) await say(buddy[lang].voice, buddy[lang].hello); if (alive()) await playPrompt('map'); }
    if (end) { await say(buddy[lang].voice, buddy[lang].bye); if (alive()) await playPrompt('bye'); }
  }, [i, on]);
  if (on && !end) { const S = stops[i].C; return <S key={i} lang={lang} onDone={() => { setKid({ trip: { d: today(), i: i + 1 } }); setI(i + 1); setOn(false); }} />; }
  return (
    <Center>
      <Hero who={lang} size="9rem" />
      <ol className="flex flex-wrap justify-center items-center gap-3">{stops.map((s, k) => (
        <li key={k} className={k % 2 ? 'mt-10' : ''}><button aria-label={k < i ? 'Bajarildi' : k === i ? 'Boshlash' : 'Keyinroq'} disabled={k !== i} onClick={() => setOn(true)} className={`w-24 h-24 rounded-full text-5xl shadow-md border-4 ${k < i ? 'bg-lime-300 border-lime-500' : k === i ? 'bg-amber-300 border-white kid-glow' : 'bg-white/60 border-white opacity-60'}`}>{k < i ? '⭐' : s.pic}</button></li>))}</ol>
      {end && (open || !friends.length
        ? <><div className="flex flex-wrap justify-center gap-3 text-7xl">{friends.map((w) => <button key={w!.id} aria-label={w!.uz} className="kid-pop" onClick={() => void say(buddy[lang].voice, w![lang])}>{w!.pic}</button>)}</div><p className="text-2xl font-bold">Bugunga yetadi. Barakalla!</p><button aria-label="Bosh sahifa" className="kid-next !w-auto px-8 text-2xl" onClick={onDone}>🏡</button></>
        : <button aria-label="Sovg'ani ochish" className="text-9xl kid-glow rounded-full" onClick={() => { setOpen(true); void say(buddy[lang].voice, friends[0]![lang]); }}>🎁</button>)}
    </Center>
  );
}

const SECTIONS: { id: string; pic: string; title: string; color: string; C: ComponentType<Act> }[] = [
  { id: 'journey', pic: '🎈', title: 'Bugungi sayohat', color: 'bg-amber-200', C: Journey },
  { id: 'maths', pic: '🎲', title: 'Matematika', color: 'bg-cyan-200', C: Maths },
  { id: 'words', pic: '🏝️', title: "So'zlar oroli", color: 'bg-sky-200', C: Words },
  { id: 'letters', pic: '🔤', title: "Harflar bog'i", color: 'bg-lime-200', C: Letters },
  { id: 'trace', pic: '✏️', title: 'Chizamiz', color: 'bg-orange-200', C: Tracing },
  { id: 'stories', pic: '📚', title: 'Ertaklar uyi', color: 'bg-violet-200', C: Stories },
  { id: 'chants', pic: '👏', title: 'Kuylaymiz', color: 'bg-pink-200', C: Chants },
  { id: 'speak', pic: '🎤', title: 'Gapiramiz', color: 'bg-red-200', C: Speak },
  { id: 'games', pic: '🧩', title: "O'yinlar", color: 'bg-teal-200', C: Games },
  { id: 'friends', pic: '🤝', title: "Do'stlarim", color: 'bg-yellow-200', C: Friends },
  { id: 'quran', pic: '🕌', title: "Qur'on burchagi", color: 'bg-emerald-200', C: QuranCorner },
  { id: 'mission', pic: '🏃', title: 'Ekransiz topshiriq', color: 'bg-indigo-200', C: Mission },
  { id: 'garden', pic: '🌟', title: "Yulduzlar bog'i", color: 'bg-fuchsia-200', C: Garden },
];

export default function KidWorld({ id, open, back, onExit }: { id?: string; open: (id: string) => void; back: () => void; onExit: () => void }) {
  const k = useKid();
  const S = SECTIONS.find((s) => s.id === id);
  const rest = timeUp() && !S; // a started activity may finish
  useEffect(() => stopAll, []);
  useEffect(() => { if (rest) return; const t = setInterval(() => { if (!document.hidden) addSeconds(5); }, 5000); return () => clearInterval(t); }, [rest]);
  return (
    <div className="kid-world">
      <header className="flex items-center justify-between p-3">
        {S ? <button className="kid-top" aria-label="Bolalar bosh sahifasi" onClick={back}>🏡</button> : <button className="kid-top" aria-label="Chiqish (kattalar uchun)" onClick={onExit}>🔒</button>}
        <h1 className="font-extrabold text-xl text-sky-950">{S?.title ?? 'Bolajon dunyosi'}</h1>
        <span className="kid-top !w-auto px-4 text-xl font-bold gap-2">{kidById.get(k.pet) && <span aria-hidden>{kidById.get(k.pet)!.pic}</span>}⭐ {k.stars}</span>
      </header>
      <main className="max-w-3xl mx-auto p-4 pb-16">
        {rest ? <Center><div className="text-9xl">😴</div><p className="text-2xl font-bold">Bugunga yetadi. Endi ekransiz o'ynaymiz!</p><p className="text-sm">Kunlik vaqt ota-ona xonasida o'zgartiriladi.</p></Center>
          : S ? <S.C key={S.id} onDone={back} />
            : <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">{SECTIONS.map((s, i) => <button key={s.id} onClick={() => open(s.id)} className={`kid-card ${s.color} p-4 ${i === 0 ? 'col-span-2 sm:col-span-3 kid-glow' : ''}`}><span className="text-5xl whitespace-nowrap">{i === 0 ? <><Hero who="en" />{s.pic}<Hero who="ru" /></> : s.pic}</span><span className="block mt-2 font-bold text-sky-950">{s.title}</span></button>)}</div>}
      </main>
    </div>
  );
}
