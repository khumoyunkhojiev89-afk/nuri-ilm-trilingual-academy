import { useState } from 'react';
import { buddy, kidById, type Lang } from '../data/kids';
import { say } from '../lib/audio';
import { setKid, useKid } from '../lib/kidStore';
import { Center } from './parts';
import { PLACES, SIZE, STARS_PER } from '../data/garden';

export const friendAt = (n: number) => { const p = PLACES[Math.floor(n / SIZE)]; return p && kidById.get(p.ids[n % SIZE]); };

export default function Garden() {
  const { stars, pet } = useKid();
  const all = Math.min(PLACES.length * SIZE, Math.floor(stars / STARS_PER));
  const last = Math.min(PLACES.length - 1, Math.floor(all / SIZE));
  const [at, setAt] = useState(last);
  const [turn, setTurn] = useState<Lang>('en');
  const p = PLACES[at], n = Math.min(SIZE, all - at * SIZE);
  const tap = (id: string) => { const w = kidById.get(id)!; void say(buddy[turn].voice, w[turn]); setTurn(turn === 'en' ? 'ru' : 'en'); setKid({ pet: id }); };
  return (
    <Center>
      <div className="flex flex-wrap justify-center gap-2">{PLACES.map((x, i) => <button key={x.title} disabled={i > last} aria-label={i > last ? `${x.title}: hali yopiq` : x.title} aria-pressed={i === at} onClick={() => setAt(i)} className={`kid-top ${i === at ? '!bg-amber-300' : ''} ${i > last ? 'opacity-40' : ''}`}>{i > last ? '🔒' : x.pic}</button>)}</div>
      <div className="kid-scene min-h-72 !flex-wrap !gap-3" style={{ background: `linear-gradient(${p.bg})` }}>
        {p.ids.slice(0, n).map((id) => <button key={id} aria-label={kidById.get(id)!.uz} className={`text-6xl active:scale-125 transition ${id === pet ? 'kid-jump' : ''}`} onClick={() => tap(id)}>{kidById.get(id)!.pic}</button>)}
        {n < SIZE && <span role="img" aria-label="Yangi do'st yo'lda" className="text-5xl opacity-70">🥚</span>}
      </div>
      <p className="text-sm">{p.title}: {n} / {SIZE}. Har {STARS_PER} yulduzga yangi do'st keladi. Oxirgi bosilgan do'st bosh sahifada yonida yuradi.</p>
    </Center>
  );
}
