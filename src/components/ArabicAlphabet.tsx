import { useState } from 'react';
import { letters, harakat } from '../data/arabicData';
import { speak } from '../lib/audio';
import { addXp } from '../lib/store';
import { useT, SpeakBtn } from './ui';

const VOWEL: Record<string, string> = { fatha: 'a', kasra: 'i', damma: 'u', sukun: '' };

export default function ArabicAlphabet() {
  const t = useT();
  const [sel, setSel] = useState(0);
  const [hk, setHk] = useState('fatha');
  const L = letters[sel];
  const H = harakat.find((h) => h.id === hk) ?? harakat[0];
  // Shadda doubles the consonant; tanwin adds -n; madd lengthens the vowel.
  const sound = (): string => {
    const v = VOWEL[H.id];
    if (v !== undefined) return L.sound + v;
    if (H.id === 'shadda') return L.sound + L.sound + 'a';
    if (H.id.startsWith('tanwin')) return L.sound + { 'tanwin-fath': 'an', 'tanwin-kasr': 'in', 'tanwin-damm': 'un' }[H.id];
    return L.sound + 'aa';
  };
  const shown = L.char + H.mark;
  const hear = (slow: boolean) => speak(shown, 'ar-SA', slow ? 0.6 : 0.9);

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="font-bold mb-2">{t('28 harf')}</h2>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2" dir="rtl">
          {letters.map((l, i) => (
            <button key={l.char} onClick={() => { setSel(i); speak(l.char, 'ar-SA', 0.8); addXp(1); }} aria-label={l.name}
              className={`rounded-xl border py-2 ar text-3xl leading-[1.6] ${i === sel ? 'bg-emerald text-white' : 'bg-cream'}`}>{l.char}</button>
          ))}
        </div>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">{L.name} <span className="text-ink/60 font-normal">({L.sound})</span></h3>
          <SpeakBtn onPlay={(s) => speak(L.char, 'ar-SA', s ? 0.6 : 0.9)} />
        </div>
        <div className="grid grid-cols-4 gap-2 text-center">
          {([['Alohida', L.isolated], ['Boshida', L.initial], ["O'rtasida", L.medial], ['Oxirida', L.final]] as const).map(([k, v]) => (
            <div key={k} className="rounded-xl bg-emerald-soft py-2"><div className="ar text-4xl leading-[1.8]">{v}</div><div className="text-xs">{t(k)}</div></div>
          ))}
        </div>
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
          <div className="text-xl font-semibold text-emerald-dark">{sound()}</div>
          <div className="mt-2"><SpeakBtn onPlay={hear} /></div>
        </div>
        <p className="text-sm">{t(H.sound)} {t(H.explain)}</p>
        <p className="text-xs text-ink/60">{t("Harf va harakat ovozi qurilmangizdagi arabcha ovoz bilan o'qiladi. Ovoz chiqmasa, qurilma sozlamalarida arabcha ovoz o'rnating.")}</p>
      </div>
    </div>
  );
}
