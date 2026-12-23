import { useState } from 'react';
import { letters, harakat } from '../data/arabicData';
import { addXp } from '../lib/store';
import { consonant, letterWords } from '../lib/letters';
import { playWord } from '../lib/audio';
import { nameId, playTeacher, useTeacher, vowelId } from '../lib/teacher';
import { useT } from './ui';

const VOWEL: Record<string, string> = { fatha: 'a', kasra: 'i', damma: 'u', sukun: '' };

export default function ArabicAlphabet() {
  const t = useT();
  const teacher = useTeacher();
  const [sel, setSel] = useState(0);
  const [hk, setHk] = useState('fatha');
  const L = letters[sel];
  const W = letterWords[sel];
  const H = harakat.find((h) => h.id === hk) ?? harakat[0];
  // Shadda doubles the consonant; tanwin adds -n; madd lengthens the vowel.
  const sound = (): string => {
    const v = VOWEL[H.id], c = consonant(L);
    if (v !== undefined) return c + v || "'";
    if (H.id === 'shadda') return c + c + 'a';
    if (H.id.startsWith('tanwin')) return c + { 'tanwin-fath': 'an', 'tanwin-kasr': 'in', 'tanwin-damm': 'un' }[H.id];
    return c + 'aa';
  };
  const alif = L.char === 'ا', seat = !alif ? L.char : H.id.endsWith('kasra') || H.id === 'tanwin-kasr' ? 'إ' : 'أ'; // a vowelled alif is written with hamza
  const shown = H.id === 'madd' ? (alif ? 'آ' : L.char + 'َا') : seat + H.mark + (H.id === 'shadda' ? 'َ' : '');

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex items-center justify-between mb-2"><h2 className="font-bold">{t('28 harf')}</h2></div>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2" dir="rtl">
          {letters.map((l, i) => (
            <button key={l.char} onClick={() => { setSel(i); addXp(1); }} aria-label={l.name}
              className={`rounded-xl border py-2 ar text-3xl leading-[1.6] ${i === sel ? 'bg-emerald text-white' : 'bg-cream'}`}>{l.char}</button>
          ))}
        </div>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">{L.name} <span className="text-ink/60 font-normal">({L.sound})</span></h3>{teacher.has(nameId(L.char)) && <button className="btn-ghost" onClick={() => void playTeacher(nameId(L.char))}>🔊 {t('Ustoz ovozida')}</button>}
        </div>
        <div className="grid grid-cols-4 gap-2 text-center">
          {([['Alohida', L.isolated], ['Boshida', L.initial], ["O'rtasida", L.medial], ['Oxirida', L.final]] as const).map(([k, v]) => (
            <div key={k} className="rounded-xl bg-emerald-soft py-2"><div className="ar text-4xl leading-[1.8]">{v}</div><div className="text-xs">{t(k)}</div></div>
          ))}
        </div>
        <button className="btn-ghost ar text-3xl" onClick={() => void playWord(W.s, W.a, W.w)}>🔊 {W.ar}</button>
        <p className="text-xs text-ink/60">{t("Harf tovushini qori ovozida, shu so'z ichida eshiting:")} {t(W.uz)} ({W.s}:{W.a})</p>
        {!L.joinsNext && <p className="text-sm text-gold">{t("Bu harf keyingi harfga ulanmaydi.")}</p>}
        <p className="text-sm"><b>{t('Maxraj')} ({t(L.makhrajGroup)}):</b> {t(L.makhraj)}</p>
      </div>

      <div className="card space-y-3">
        <h2 className="font-bold">{t('Harakat simulyatori')}</h2>
        <p className="text-sm text-ink/70">{t('Yuqorida harfni, pastda harakatni tanlang.')}</p>
        <div className="flex flex-wrap gap-2">
          {harakat.map((h) => <button key={h.id} className={`chip ${hk === h.id ? 'chip-on' : ''}`} onClick={() => setHk(h.id)}>{t(h.name)}</button>)}
        </div>
        <div className="text-center py-2">
          <div className="ar ar-xl">{shown}</div>
          <div className="text-xl font-semibold text-emerald-dark">{sound()}</div>{teacher.has(vowelId(L.char, H.id)) && <button className="btn-ghost mt-2" onClick={() => void playTeacher(vowelId(L.char, H.id))}>🔊 {t('Ustoz ovozida')}</button>}
        </div>
        <p className="text-sm">{t(H.sound)} {t(H.explain)}</p>
      </div>
    </div>
  );
}
