import { useMemo, useState } from 'react';
import type { BuilderTask } from '../types';
import { useT } from './ui';

const shuffle = <T,>(a: T[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

export default function TileBuilder({ task, ar = false, onResult }: { task: BuilderTask; ar?: boolean; onResult?: (ok: boolean) => void }) {
  const t = useT();
  const tiles = useMemo(() => shuffle([...task.answer, ...(task.extra ?? [])].map((w, i) => ({ w, i }))), [task]);
  const [chosen, setChosen] = useState<number[]>([]);
  const [state, setState] = useState<'idle' | 'ok' | 'bad'>('idle');
  const built = chosen.map((i) => tiles.find((x) => x.i === i)!.w);
  const check = () => {
    const ok = built.length === task.answer.length && built.every((w, i) => w === task.answer[i]);
    setState(ok ? 'ok' : 'bad');
    onResult?.(ok);
  };
  return (
    <div className="space-y-3">
      <p className="font-medium">{t(task.uz)}</p>
      <div className="min-h-[3rem] rounded-xl border-2 border-dashed border-emerald/30 p-2 flex flex-wrap gap-2" aria-label={t('Javob')} dir={ar ? 'rtl' : undefined}>
        {chosen.map((i) => {
          const x = tiles.find((y) => y.i === i)!;
          return <button key={i} disabled={state === 'ok'} className={`chip chip-on ${ar ? 'ar text-2xl' : ''}`} onClick={() => { setChosen(chosen.filter((c) => c !== i)); setState('idle'); }}>{x.w}</button>;
        })}
      </div>
      <div className="flex flex-wrap gap-2" dir={ar ? 'rtl' : undefined}>
        {tiles.filter((x) => !chosen.includes(x.i)).map((x) => <button key={x.i} className={`chip ${ar ? 'ar text-2xl' : ''}`} onClick={() => { setChosen([...chosen, x.i]); setState('idle'); }}>{x.w}</button>)}
      </div>
      <div className="flex items-center gap-3">
        <button className="btn" disabled={!chosen.length || state === 'ok'} onClick={check}>{t('Tekshirish')}</button>
        {state === 'ok' && <span className="text-emerald font-semibold" role="status">{t("To'g'ri! Barakalla 🌟")}</span>}
        {state === 'bad' && <span className="text-red-700" role="status">{t("Yana urinib ko'ring.")}</span>}
        {state === 'bad' && <button className="btn-ghost" onClick={() => { setChosen([]); setState('idle'); }}>{t('Tozalash')}</button>}
      </div>
    </div>
  );
}
