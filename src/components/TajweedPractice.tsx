import { useMemo, useState, type ReactNode } from 'react';
import { tajweedRules } from '../data/arabicData';
import { read, surahOf } from '../lib/quran';
import { fairToFind, places, spots, type Place } from '../lib/tajweed';
import { playAyah, stopAll } from '../lib/audio';
import { addXp, getState, noteAnswer, useApp } from '../lib/store';
import type { RuleId } from '../types';
import Choice, { type Item } from './Choice';
import Shadow from './Shadow';
import { shuffle } from './Practice';
import { useT } from './ui';

export type Mode = 'which' | 'find' | 'say';
const COUNT = { which: 10, find: 8, say: 5 };
const RULE = Object.fromEntries(tajweedRules.map((r) => [r.id, r])) as Record<RuleId, (typeof tajweedRules)[number]>;
const ALL = tajweedRules.map((r) => r.id);
const NASAL: RuleId[] = ['idgham', 'iqlab', 'ikhfa']; // these are read with g'unna too, so "G'unna" is never a wrong answer beside them
const label = (r: RuleId) => RULE[r].name + (r === 'madd' ? " (to'lqin belgili)" : NASAL.includes(r) || r === 'izhar' ? ' (nun yoki tanvin)' : '');
const wordsOf = (s: number, a: number) => surahOf(s)![a - 1][1].map((w) => w[0]);
const verses = read.flatMap(([s, ay]) => ay.map((_, i) => ({ s, a: i + 1, words: wordsOf(s, i + 1) })));
const amma = verses.filter((v) => v.s === 1 || v.s > 77);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Real ayahs for the chosen rules, the short surahs only; rules with more mistakes come more often. */
function questions(rules: RuleId[], n: number, mode: Mode): Place[] {
  const { miss } = getState(), bag = rules.flatMap((r) => Array<RuleId>(1 + Math.min(3, miss['tj:' + r] ?? 0)).fill(r)), out: Place[] = [];
  const order = [...shuffle(rules), ...Array.from({ length: n }, () => pick(bag))].slice(0, n);
  for (const r of shuffle(order)) {
    const all = places(mode === 'find' ? amma.filter((v) => fairToFind(v, r)) : amma, r), fresh = all.filter((p) => !out.some((q) => q.s === p.s && q.a === p.a));
    out.push(pick(fresh.length ? fresh : all));
  }
  return out;
}
const Name = ({ r }: { r: RuleId }) => { const t = useT(); return <b style={{ color: RULE[r].color }}>{t(label(r))}</b>; };
/** The ayah with the place marked. */
const Marked = ({ p, color }: { p: Place; color?: string }) => <p className="ar ar-lg font-normal">{wordsOf(p.s, p.a).map((w, i) => <span key={i} className={i >= p.w && i <= p.to ? 'rounded-lg bg-gold-soft' : ''} style={color && i >= p.w && i <= p.to ? { color } : undefined}>{w} </span>)}</p>;

function Which({ qs, onAnswer, onDone }: { qs: Place[]; onAnswer: (r: RuleId, ok: boolean) => void; onDone: () => void }) {
  const t = useT();
  const items = useMemo((): Item[] => qs.map((p) => ({
    q: <><Marked p={p} /><p className="text-base font-normal">{t('Belgilangan joyda')} <span className="ar text-2xl">{p.sign}</span> {t('bor. Bu qaysi qoida?')}</p></>,
    uz: true, play: () => void playAyah(p.s, p.a), why: p.why,
    o: [p.rule, ...shuffle(ALL.filter((r) => r !== p.rule && !(r === 'ghunna' && NASAL.includes(p.rule)))).slice(0, 3)].map((r) => RULE[r].name),
  })), [qs]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Choice items={items} onAnswer={(i, ok) => onAnswer(qs[i].rule, ok)} onDone={onDone} />;
}
function Find({ qs, onAnswer, onDone }: { qs: Place[]; onAnswer: (r: RuleId, ok: boolean) => void; onDone: () => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [got, setGot] = useState<number>();
  const p = qs[i], words = wordsOf(p.s, p.a), right = spots(words).filter((x) => x.rule === p.rule), at = (w: number) => right.find((x) => w >= x.w && w <= x.to), ok = got !== undefined && !!at(got);
  return (
    <div className="card space-y-3">
      <p className="text-sm text-ink/60">{i + 1} / {qs.length}</p>
      <p>{t("Tinglang va shu qoida bor so'zni bosing:")} <Name r={p.rule} /></p>
      <button className="btn" onClick={() => void playAyah(p.s, p.a)}>🔊 {t('Tinglash')}</button>
      <p className="ar ar-lg flex flex-wrap gap-x-2">{words.map((w, k) => <button key={k} disabled={got !== undefined} className={`rounded-lg px-1 ${got === undefined ? 'hover:bg-emerald-soft' : at(k) ? 'bg-emerald-soft text-emerald-dark' : got === k ? 'bg-red-100 text-red-800' : ''}`} onClick={() => { setGot(k); onAnswer(p.rule, !!at(k)); }}>{w}</button>)}</p>
      {got !== undefined && <div role="status" className="flex justify-between items-center gap-3"><span className={ok ? 'text-emerald font-semibold' : 'text-red-700'}>{ok ? t("To'g'ri!") : t("To'g'ri joy yashil bilan ko'rsatildi.")}<span className="block text-sm font-normal text-ink/70">{t((at(got) ?? right[0]).why)}</span></span><button className="btn" onClick={() => { if (i + 1 === qs.length) onDone(); else { stopAll(); setGot(undefined); setI(i + 1); } }}>{t('Keyingi')}</button></div>}
    </div>
  );
}
function Say({ qs, onDone }: { qs: Place[]; onDone: () => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const p = qs[i];
  return (
    <div className="card space-y-4">
      <p className="text-sm text-ink/60">{i + 1} / {qs.length}</p>
      <div className="text-center space-y-1"><Name r={p.rule} /><Marked p={p} color={RULE[p.rule].color} /><p className="text-sm">{t(p.why)}</p></div>
      <Shadow key={i} src="" uz="Qorini eshiting, xuddi shunday o'qib yozing va solishtiring." recite={(rate) => playAyah(p.s, p.a, rate)} />
      <button className="btn w-full" onClick={() => { stopAll(); addXp(3); if (i + 1 === qs.length) onDone(); else setI(i + 1); }}>{t('Keyingi')}</button>
    </div>
  );
}

/** Rules practised on real ayahs: name the rule, find it by ear, read it aloud. */
export default function TajweedPractice({ mode, onRule }: { mode: Mode; onRule: (id: RuleId) => void }) {
  const t = useT();
  const { tajweed } = useApp();
  const [rules, setRules] = useState<RuleId[]>(() => { const mine = ALL.filter((r) => tajweed.includes(r)); return mine.length > 1 ? mine : ALL; });
  const [qs, setQs] = useState<Place[]>();
  const [log, setLog] = useState<[RuleId, boolean][]>([]);
  const [over, setOver] = useState(false);
  const start = () => { stopAll(); setLog([]); setOver(false); setQs(questions(rules, COUNT[mode], mode)); };
  const answer = (r: RuleId, ok: boolean) => { noteAnswer('tj:' + r, ok); if (ok) addXp(2); setLog((l) => [...l, [r, ok]]); };
  const done = () => { stopAll(); setOver(true); };
  const wrap = (x: ReactNode) => <div className="space-y-3">{x}</div>;
  if (!qs) return wrap(<div className="card space-y-3">
    <p>{t({ which: "Oyatni tinglaysiz va belgilangan joydagi qoidani tanlaysiz.", find: "Qoida aytiladi, siz uni oyat ichidan topasiz.", say: "Qoidasi bor oyatni qoridan eshitasiz, o'zingiz o'qib yozasiz va solishtirasiz." }[mode])}</p>
    <p className="text-sm text-ink/70">{t("Qaysi qoidalarni mashq qilasiz? Kamida ikkitasini tanlang.")}</p>
    <div className="flex flex-wrap gap-2">{ALL.map((r) => { const on = rules.includes(r); return <button key={r} aria-pressed={on} disabled={on && rules.length === 2} className={`chip ${on ? 'chip-on' : ''}`} onClick={() => setRules(on ? rules.filter((x) => x !== r) : [...rules, r])}>{t(RULE[r].name)}</button>; })}</div>
    <button className="btn w-full !py-4" onClick={start}>{t('Boshlash')}</button>
  </div>);
  if (!over) return mode === 'which' ? <Which qs={qs} onAnswer={answer} onDone={done} /> : mode === 'find' ? <Find qs={qs} onAnswer={answer} onDone={done} /> : <Say qs={qs} onDone={done} />;
  const weak = [...new Set(log.filter(([, ok]) => !ok).map(([r]) => r))];
  return wrap(<div className="card text-center space-y-3" role="status">
    {mode === 'say' ? <p className="text-xl font-bold">{t('Barakalla! Oyatlarni ovoz chiqarib o\'qidingiz.')}</p> : <p className="text-4xl font-bold text-emerald">{log.filter(([, ok]) => ok).length} / {log.length}</p>}
    {weak.length > 0 ? <><p>{t("Shu qoidalarni qayta o'qing, ular mashqda ko'proq chiqadi:")}</p><div className="flex flex-wrap justify-center gap-2">{weak.map((r) => <button key={r} className="btn-ghost" onClick={() => onRule(r)}>{t(RULE[r].name)}</button>)}</div></> : mode !== 'say' && <p>{t("Xatosiz! Barakalla.")}</p>}
    <button className="btn" onClick={start}>{t('Yana')}</button>
    <p className="text-xs text-ink/60">{t("Ilova qoidani tanishga yordam beradi. Talaffuzingizni ustoz eshitib tuzatsin.")}</p>
  </div>);
}
