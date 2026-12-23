import { useMemo, useState } from 'react';
import { arSteps, ruSteps, type ArStep } from '../data/letterSteps';
import { letters, harakat } from '../data/arabicData';
import { ruAlphabet } from '../data/russianData';
import { consonant, letterWords, stepWord as word, VOWEL } from '../lib/letters';
import { stepTask } from '../lib/speedTasks';
import SpeedCoach from './SpeedCoach';
import { play, playWord } from '../lib/audio';
import { addXp, getState, mark, toggleIn, useApp } from '../lib/store';
import { hasSound, nameId, playTeacher, useTeacher, vowelId } from '../lib/teacher';
import { shuffle } from './Practice';
import { useT } from './ui';

interface Q { show?: string; ar?: boolean; ask: string; options: string[]; optAr?: boolean; uz?: boolean; answer: string; hear?: () => void; after?: () => void }
const others = (pool: string[], a: string, n = 3) => shuffle([...new Set(pool)].filter((x) => x !== a)).slice(0, n);
const L = (c: string) => letters.find((l) => l.char === c)!;

function arQuiz(s: ArStep): Q[] {
  const q: Q[] = [];
  const known = letters.filter((l) => arSteps.slice(0, arSteps.indexOf(s) + 1).some((x) => x.letters?.includes(l.char)));
  const names = known.length > 3 ? known : letters.slice(0, 8);
  for (const c of s.letters ?? '') {
    const l = L(c);
    q.push({ show: l.char, ar: true, ask: 'Bu qaysi harf?', options: shuffle([l.name, ...others(names.map((x) => x.name), l.name)]), uz: true, answer: l.name });
    q.push({ ...(hasSound(nameId(c)) ? { hear: () => void playTeacher(nameId(c)), ask: 'Tinglang va harfni toping' } : { show: l.name, uz: true, ask: 'Harfni toping' }), options: shuffle([l.char, ...others(names.map((x) => x.char), l.char)]), optAr: true, answer: l.char });
  }
  for (const id of s.marks ?? []) for (const l of shuffle(letters.slice(1)).slice(0, s.marks!.length > 1 ? 4 : 8)) {
    const a = consonant(l) + VOWEL[id], more = s.marks!.length > 1 ? ['a', 'i', 'u'].map((v) => consonant(l) + v) : others(letters.slice(1).map((x) => consonant(x) + 'a'), a);
    q.push({ show: l.char + harakat.find((h) => h.id === id)!.mark, ar: true, ask: "Qanday o'qiladi?", options: shuffle([...new Set([a, ...more])]), answer: a, after: hasSound(vowelId(l.char, id)) ? () => void playTeacher(vowelId(l.char, id)) : undefined });
  }
  for (const c of s.forms ?? '') { const l = L(c), form = shuffle([l.initial, l.medial, l.final])[0]; q.push({ show: form, ar: true, ask: "So'z ichida shunday yoziladi. Bu qaysi harf?", options: shuffle([l.char, ...others([...s.forms!], l.char)]), optAr: true, answer: l.char }); }
  const ws = (s.words ?? []).map(word);
  for (const w of ws) { const hear = () => void playWord(w.s, w.a, w.w); q.push({ show: w.ar, ar: true, ask: "Avval o'zingiz o'qing, keyin tanlang", options: shuffle([w.translit, ...others(ws.map((x) => x.translit), w.translit, 2)]), answer: w.translit, after: hear }); }
  return s.words ? q : shuffle(q).slice(0, 10);
}
const ru = (c: string) => ruAlphabet.find((l) => l.upper === c)!;
const ruQuiz = (s: (typeof ruSteps)[number]): Q[] => {
  const seen = ruSteps.slice(0, ruSteps.indexOf(s) + 1).map((x) => x.letters).join('');
  return shuffle([...s.letters].flatMap((c): Q[] => [
    { ask: 'Tinglang va harfni toping', hear: () => void play('ru-letter:' + c), options: shuffle([c, ...others([...seen], c)]), answer: c },
    { show: ru(c).example, ask: "So'zni o'qing, keyin tinglab ma'nosini tanlang", hear: () => void play(`ru-letter:${c}:ex`), options: shuffle([ru(c).exampleUz, ...others(ruAlphabet.map((x) => x.exampleUz), ru(c).exampleUz, 2)]), uz: true, answer: ru(c).exampleUz },
  ]));
};

/** Questions one by one; a wrong one comes back at the end, so the lesson ends only when everything is known. */
function Drill({ make, onDone }: { make: () => Q[]; onDone: () => void }) {
  const t = useT();
  const [list, setList] = useState(make);
  const [i, setI] = useState(0);
  const [got, setGot] = useState<string>();
  const q = list[i], ok = got === q.answer;
  const pick = (o: string) => { if (got) return; setGot(o); q.after?.(); if (o !== q.answer) setList([...list, q]); };
  return (
    <div className="card space-y-4 text-center">
      <p className="text-sm text-ink/60">{i + 1} / {list.length} · {t(q.ask)}</p>
      {q.show && <p className={q.ar ? 'ar ar-xl' : 'text-4xl font-bold text-emerald-dark'}>{q.uz && !q.ar ? t(q.show) : q.show}</p>}
      {q.hear && <button className="btn mx-auto" onClick={q.hear}>🔊 {t('Tinglash')}</button>}
      <div className="grid grid-cols-2 gap-2">{q.options.map((o) => <button key={o} disabled={!!got} onClick={() => pick(o)} className={`btn-ghost min-h-14 ${q.optAr ? 'ar text-4xl' : 'text-lg'} ${got && o === q.answer ? '!bg-emerald-soft !border-emerald' : ''} ${got === o && !ok ? '!bg-red-100 !border-red-500' : ''}`}>{q.uz ? t(o) : o}</button>)}</div>
      {got && <div role="status" className="flex items-center justify-between"><b className={ok ? 'text-emerald' : 'text-red-700'}>{ok ? t("To'g'ri!") : t("Bu savol yana keladi")}</b><button className="btn" onClick={() => { setGot(undefined); if (i + 1 < list.length) setI(i + 1); else onDone(); }}>{t('Keyingi')}</button></div>}
    </div>
  );
}
const finish = (id: string) => { if (!getState().read.includes(id)) { toggleIn('read', id); addXp(15); } };
export const nextAr = () => arSteps.find((s) => !getState().read.includes('ar0:' + s.id));
export const nextRu = () => ruSteps.find((s) => !getState().read.includes('ru0:' + s.id));

/** Lesson list, then: look and listen, then the drill. */
export default function Steps({ lang }: { lang: 'ar' | 'ru' }) {
  const t = useT();
  const { read } = useApp();
  const teacher = useTeacher();
  const all = lang === 'ar' ? arSteps : ruSteps, key = (id: string) => `${lang}0:${id}`;
  const [id, setId] = useState(() => (lang === 'ar' ? nextAr() : nextRu())?.id ?? '1');
  const [drill, setDrill] = useState(false);
  const [end, setEnd] = useState(false);
  const i = all.findIndex((s) => s.id === id);
  const a = lang === 'ar' ? arSteps[i] : undefined, r = lang === 'ru' ? ruSteps[i] : undefined;
  const ws = useMemo(() => (a?.words ?? []).map(word), [a]);
  const go = (x: string) => { setId(x); setDrill(false); setEnd(false); };
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">{all.map((s) => <button key={s.id} aria-label={t(s.title)} aria-pressed={s.id === id} className={`chip ${s.id === id ? 'chip-on' : ''}`} onClick={() => go(s.id)}>{s.id}{read.includes(key(s.id)) && ' ✓'}</button>)}</div>
      {end ? <><div className="card text-center space-y-3"><p className="text-xl font-bold">{t('Barakalla! Dars tugadi.')} ✓</p>{i + 1 < all.length ? <button className="btn" onClick={() => go(all[i + 1].id)}>{t('Keyingi dars')}: {t(all[i + 1].title)}</button> : <p>{t(lang === 'ar' ? "Endi Qur'onni so'zma-so'z o'qiy olasiz. Keyingisi: Nahv." : "Endi ruscha so'zlarni o'qiy olasiz.")}</p>}</div>{a && <SpeedCoach key={id} task={stepTask(i)} />}</>
        : drill ? <Drill key={id} make={() => (a ? arQuiz(a) : ruQuiz(r!))} onDone={() => { finish(key(id)); mark(lang === 'ar' ? 'quran' : 'path'); setEnd(true); }} />
          : <>
            <div className="card space-y-2"><h2 className="font-bold text-lg">{id}. {t(all[i].title)}</h2>{(a ? a.body : [r!.body]).map((b) => <p key={b}>{t(b)}</p>)}</div>
            {a?.letters && [...a.letters].map((c) => { const l = L(c), w = letterWords[letters.indexOf(l)]; return (
              <div key={c} className="card flex items-center gap-4"><span className="ar text-6xl leading-[1.7] w-20 text-center">{c}</span><div className="flex-1"><b>{t(l.name)}</b> {teacher.has(nameId(c)) && <button className="btn-ghost !px-2 !py-1" aria-label={`${l.name}: ${t('Ustoz ovozida')}`} onClick={() => void playTeacher(nameId(c))}>🔊</button>} <span className="text-ink/70">({t(l.sound)})</span><div className="ar text-2xl">{l.initial} {l.medial} {l.final}</div></div><button className="btn-ghost ar text-2xl" aria-label={`${l.name}: ${t('Qori ovozida tinglash')}`} onClick={() => void playWord(w.s, w.a, w.w)}>🔊 {w.ar}</button></div>); })}
            {a?.marks && <div className="card grid grid-cols-3 gap-3 text-center">{letters.slice(1, 7).flatMap((l) => a.marks!.map((m) => <span key={l.char + m}><span className="ar text-4xl">{l.char + harakat.find((h) => h.id === m)!.mark}</span><br /><b className="text-emerald">{consonant(l) + VOWEL[m]}</b>{teacher.has(vowelId(l.char, m)) && <button className="btn-ghost !px-2 !py-1 ml-1" aria-label={`${consonant(l) + VOWEL[m]}: ${t('Ustoz ovozida')}`} onClick={() => void playTeacher(vowelId(l.char, m))}>🔊</button>}</span>))}</div>}
            {a?.forms && <div className="card"><table className="w-full text-center"><thead className="text-xs"><tr>{['Alohida', 'Boshida', "O'rtasida", 'Oxirida'].map((x) => <th key={x}>{t(x)}</th>)}</tr></thead><tbody>{[...a.forms].map((c) => { const l = L(c); return <tr key={c} className="ar text-3xl border-t">{[l.isolated, l.initial, l.medial, l.final].map((x, k) => <td key={k}>{x}</td>)}</tr>; })}</tbody></table></div>}
            {ws.map((w) => <div key={`${w.s}:${w.a}:${w.w}`} className="card flex items-center justify-between"><span><span className="ar text-4xl">{w.ar}</span><br /><b className="text-emerald">{w.translit}</b> · {t(w.uz)}</span><button className="btn-ghost" aria-label={`${w.translit}: ${t('Qori ovozida tinglash')}`} onClick={() => void playWord(w.s, w.a, w.w)}>🔊</button></div>)}
            {r && [...r.letters].map((c) => <div key={c} className="card flex items-center gap-4"><span className="text-5xl font-bold text-emerald-dark w-24">{ru(c).upper}{ru(c).lower}</span><div className="flex-1"><b>{t(ru(c).sound)}</b><br />{ru(c).example} <span className="text-ink/60">{t(ru(c).exampleUz)}</span></div><span className="flex gap-1"><button className="btn-ghost" aria-label={`${c}: ${t('Tinglash')}`} onClick={() => void play('ru-letter:' + c)}>🔊</button><button className="btn-ghost" aria-label={`${ru(c).example}: ${t('Tinglash')}`} onClick={() => void play(`ru-letter:${c}:ex`)}>🗣️</button></span></div>)}
            <button className="btn w-full !py-4" onClick={() => setDrill(true)}>{t('Mashq qilish')} →</button>
          </>}
    </div>
  );
}
