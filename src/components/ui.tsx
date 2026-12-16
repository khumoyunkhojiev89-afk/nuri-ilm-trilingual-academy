import { ReactNode } from 'react';
import { Volume2, Turtle, Bookmark, BookmarkCheck } from 'lucide-react';
import { useApp, toggleIn } from '../lib/store';
import { toCyr } from '../lib/cyrillic';
import { hasAudio, play } from '../lib/audio';

/** Returns a function that renders Uzbek (Lotin) text in Lotin or Kirill depending on the setting. */
export function useT() {
  const { cyr } = useApp();
  return (s: string) => (cyr ? toCyr(s) : s);
}

/** Plays the human recording `k` (normal and slow). Renders nothing when no verified recording exists. */
export function SpeakBtn({ k, onPlay, slow = true, small = false }: { k?: string; onPlay?: (slow: boolean) => void; slow?: boolean; small?: boolean }) {
  if (k && !hasAudio(k)) return null;
  const go = (s: boolean) => (onPlay ? onPlay(s) : void play(k!, s ? 0.75 : 1));
  const sz = small ? 'px-2 py-1' : 'px-3 py-2';
  return (
    <span className="inline-flex gap-1">
      <button aria-label="Tinglash" className={`btn-ghost ${sz}`} onClick={() => go(false)}><Volume2 size={18} /></button>
      {slow && <button aria-label="Sekin tinglash" className={`btn-ghost ${sz}`} onClick={() => go(true)}><Turtle size={18} /></button>}
    </span>
  );
}

export function BookmarkBtn({ id }: { id: string }) {
  const { bookmarks } = useApp();
  const on = bookmarks.includes(id);
  return (
    <button aria-label="Xatcho'p" aria-pressed={on} className="p-2 text-gold" onClick={() => toggleIn('bookmarks', id)}>
      {on ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
    </button>
  );
}

export function SubTabs<T extends string>({ items, value, onChange }: { items: [T, string][]; value: T; onChange: (v: T) => void }) {
  const t = useT();
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 mb-3" role="tablist">
      {items.map(([k, label]) => (
        <button key={k} role="tab" aria-selected={value === k} className={`chip whitespace-nowrap ${value === k ? 'chip-on' : ''}`} onClick={() => onChange(k)}>{t(label)}</button>
      ))}
    </div>
  );
}

export function Page({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  const t = useT();
  return (
    <section>
      <h1 className="h1">{t(title)}</h1>
      {sub && <p className="text-ink/70 mb-3">{t(sub)}</p>}
      {children}
    </section>
  );
}
