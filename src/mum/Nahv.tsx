import { useMemo, useState } from 'react';
import { nahv, type Nahv as Rule } from '../data/nahv';
import { ayah, drill, qword } from '../lib/quran';
import { playAyah, playWord } from '../lib/audio';
import { addXp, mark, toggleIn, useApp } from '../lib/store';
import Choice, { type Item } from '../components/Choice';
import { useT } from '../components/ui';

/** Questions that ask for the rule among real words of the Qur'an. */
export const ruleItems = (n: Rule, count: number, t: (s: string) => string): Item[] => Array.from({ length: count }, () => drill(n)).map(({ right, words }) => ({ q: <>{t("Toping")}: {t(n.ask!)}</>, ar: true, o: [right.ar, ...words.filter((w) => w !== right).map((w) => w.ar)], why: `${right.uz} · ${right.note} (${right.s}:${right.a})` }));
function Drill({ n, onDone }: { n: Rule; onDone: () => void }) {
  const t = useT();
  const items = useMemo(() => ruleItems(n, 5, t), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [score, setScore] = useState<number>();
  return score === undefined ? <Choice items={items} onDone={(r) => { addXp(r * 2); setScore(r); }} /> : <div role="status" className="card flex justify-between items-center"><b>{t('Mashq')}: {score} / 5</b><button className="btn-ghost" onClick={onDone}>{t('Yana mashq')}</button></div>;
}
/** One rule: what it is, words that show it, practice. */
export function RuleView({ n }: { n: Rule }) {
  const t = useT();
  const [round, setRound] = useState(0);
  return <>
    <div className="card space-y-2"><h2 className="font-bold text-lg">{t(n.title)}</h2>{n.body.map((b) => <p key={b}>{t(b)}</p>)}</div>
    {n.refs.map(([s, a, w]) => { const W = qword(s, a, w)!, ay = ayah(s, a)!.ar; return <div key={`${s}:${a}:${w}`} className="card flex items-center justify-between gap-3"><div><span className="ar text-3xl">{W.ar}</span> — <b>{t(W.uz)}</b><p className="text-xs text-ink/60">{t(W.note)}</p><p className="ar text-lg text-ink/70">{ay.split(' ').length > 14 ? `${s}:${a}` : ay}</p></div><span className="flex gap-1"><button aria-label={t("So'zni tinglash")} className="btn-ghost" onClick={() => void playWord(s, a, w)}>🔊</button><button aria-label={t('Oyatni tinglash')} className="btn-ghost" onClick={() => void playAyah(s, a)}>📖</button></span></div>; })}
    {n.find && <Drill key={round} n={n} onDone={() => setRound(round + 1)} />}
  </>;
}
export default function Nahv() {
  const t = useT();
  const { read } = useApp();
  const [i, setI] = useState(() => Math.max(0, nahv.findIndex((n) => !read.includes('nahv:' + n.id))));
  const n = nahv[i], done = read.includes('nahv:' + n.id);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">{nahv.map((x, k) => <button key={x.id} className={`chip ${k === i ? 'chip-on' : ''}`} onClick={() => setI(k)}>{x.level && x.level !== nahv[k - 1]?.level && <b>{x.level} · </b>}{k + 1}{read.includes('nahv:' + x.id) && ' ✓'}</button>)}</div>
      <RuleView key={n.id} n={n} />
      <button className={done ? 'btn-ghost' : 'btn'} onClick={() => { if (!done) { toggleIn('read', 'nahv:' + n.id); addXp(15); mark('quran'); } setI(Math.min(nahv.length - 1, i + 1)); }}>{done ? t('Keyingi') : t('Tushundim, keyingisi')}</button>
    </div>
  );
}
