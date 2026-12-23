import { useEffect, useRef, useState, type ReactNode } from 'react';
import confetti from 'canvas-confetti';
import { buddy, type Lang } from '../data/kids';
import { playUrl, say, stopAll } from '../lib/audio';
import { getPrompt } from '../lib/recorder';
import { addStars } from '../lib/kidStore';
import { Hero } from './Hero';

export const shuffle = <T,>(a: readonly T[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Plays the parent's own recording of an instruction, if there is one. */
export async function playPrompt(id: string): Promise<boolean> {
  const b = await getPrompt(id);
  if (!b) return false;
  const u = URL.createObjectURL(b);
  await playUrl(u);
  URL.revokeObjectURL(u);
  return true;
}
export async function praise(l: Lang) {
  confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 }, disableForReducedMotion: true });
  if (Math.random() < 0.4 && (await playPrompt('praise'))) return;
  const p = buddy[l].praise;
  await say(buddy[l].voice, p[Math.floor(Math.random() * p.length)]);
}
/** For right answers: praise once, ignore more taps meanwhile, and do nothing if the child has left the screen. */
export function useWin() {
  const live = useRef(true), busy = useRef(false);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  const win = async (l: Lang, then: () => void) => {
    if (busy.current || !live.current) return;
    busy.current = true; await praise(l); busy.current = false;
    if (live.current) then();
  };
  return { win, busy };
}
export const tryAgain = (l: Lang) => say(buddy[l].voice, buddy[l].again);

/** Runs `f` on mount and whenever deps change; `alive()` turns false once the screen has moved on. */
export function useScene(f: (alive: () => boolean) => void | Promise<void>, deps: unknown[]) {
  const run = useRef(0);
  useEffect(() => {
    const me = ++run.current;
    void f(() => run.current === me);
    return () => { run.current++; stopAll(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function Pic({ pic, label, onClick, glow, state, big, cls = '' }: { pic: string; label: string; onClick?: () => void; glow?: boolean; state?: 'ok' | 'no'; big?: boolean; cls?: string }) {
  return (
    <button aria-label={label} onClick={onClick}
      className={`kid-card ${cls} ${big ? 'text-[7.5rem] p-6' : 'text-7xl p-4'} ${glow ? 'kid-glow' : ''} ${state === 'ok' ? '!bg-lime-200 !border-lime-500' : ''} ${state === 'no' ? 'opacity-30' : ''}`}>{pic}</button>
  );
}
export function Buddy({ lang, onClick }: { lang: Lang; onClick?: () => void }) {
  return <button aria-label={`${buddy[lang].name}: qayta tinglash`} onClick={onClick} className="kid-buddy grid place-items-center"><Hero who={lang} size="6.5rem" /><span className="absolute -right-1 -bottom-1 text-2xl">🔊</span></button>;
}
export const Dots = ({ n, at }: { n: number; at: number }) => (n > 8
  ? <div className="w-full max-w-md h-4 rounded-full bg-white overflow-hidden" aria-label={`${Math.min(at + 1, n)} / ${n}`}><div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${(at / n) * 100}%` }} /></div>
  : <div className="flex justify-center gap-2" aria-label={`${Math.min(at + 1, n)} / ${n}`}>{Array.from({ length: n }, (_, i) => <span key={i} className={`w-4 h-4 rounded-full ${i < at ? 'bg-amber-400' : i === at ? 'bg-sky-600' : 'bg-white'}`} />)}</div>
);
export const Next = ({ onClick, label = 'Keyingi' }: { onClick: () => void; label?: string }) => <button aria-label={label} onClick={onClick} className="kid-next kid-glow">➡️</button>;
export const Center = ({ children }: { children: ReactNode }) => <div className="flex flex-col items-center gap-5 text-center">{children}</div>;

export function Finish({ stars, onDone }: { stars: number; onDone: () => void }) {
  const once = useRef(false);
  useEffect(() => { if (!once.current) { once.current = true; addStars(stars); } }, [stars]);
  return <Center><div className="text-8xl" role="img" aria-label={`${stars} yulduz`}>{'⭐'.repeat(stars)}</div><Next onClick={onDone} label="Davom etish" /></Center>;
}
/** Two big buttons: play with Lily (English) or Misha (Russian). */
export function PickLang({ onPick }: { onPick: (l: Lang) => void }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {(['en', 'ru'] as Lang[]).map((l) => (
        <button key={l} className="kid-card p-6" onClick={() => { onPick(l); }}>
          <Hero who={l} size="7rem" /><span className="block text-lg font-bold mt-2">{buddy[l].name}</span><span className="text-sm">{l === 'en' ? 'Inglizcha' : 'Ruscha'}</span>
        </button>
      ))}
    </div>
  );
}
export function useOnce<T>(make: () => T): T { const [v] = useState(make); return v; }
