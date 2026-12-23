import { useMemo, useState, type ReactNode } from 'react';
import { shuffle } from './Practice';
import { useT } from './ui';

export interface Item { q: ReactNode; o: string[]; uz?: boolean; ar?: boolean; play?: () => void; why?: string } // o[0] is right; uz: the options are Uzbek
/** Questions one after another. The right answer is shown at once, except in an exam. */
export default function Choice({ items: given, onDone, onAnswer, exam = false }: { items: Item[]; onDone: (right: number) => void; onAnswer?: (i: number, ok: boolean) => void; exam?: boolean }) {
  const t = useT();
  const [items] = useState(given); // the same questions even if the parent shuffles again
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [got, setGot] = useState<string>();
  const x = items[i], options = useMemo(() => shuffle(x.o), [x]);
  const go = (sum: number) => { if (i + 1 === items.length) onDone(sum); else { setGot(undefined); setI(i + 1); } };
  const pick = (o: string) => { const sum = right + (o === x.o[0] ? 1 : 0); setRight(sum); onAnswer?.(i, o === x.o[0]); if (exam) go(sum); else setGot(o); };
  return (
    <div className="card space-y-3">
      <p className="text-sm text-ink/60">{i + 1} / {items.length}</p>
      <div className="text-xl font-semibold">{x.q}</div>
      {x.play && <button className="btn" onClick={x.play}>🔊 {t('Tinglash')}</button>}
      <div className="grid gap-2">{options.map((o) => <button key={o} disabled={!!got} className={`btn-ghost ${x.ar ? 'ar text-2xl' : ''} ${got && o === x.o[0] ? '!bg-emerald-soft !border-emerald' : ''} ${got === o && o !== x.o[0] ? '!bg-red-100 !border-red-500' : ''}`} onClick={() => pick(o)}>{x.uz ? t(o) : o}</button>)}</div>
      {got && <div role="status" className="flex justify-between items-center gap-3"><span className={got === x.o[0] ? 'text-emerald font-semibold' : 'text-red-700'}>{got === x.o[0] ? t("To'g'ri!") : t("To'g'ri javob ko'rsatildi.")}{x.why && <span className="block text-sm font-normal text-ink/70">{t(x.why)}</span>}</span><button className="btn" onClick={() => go(right)}>{t('Keyingi')}</button></div>}
    </div>
  );
}
