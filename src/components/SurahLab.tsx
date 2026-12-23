import { useState } from 'react';
import { surahs } from '../data/quranSurahs';
import { playAyah, playWord, stopAll } from '../lib/audio';
import { useApp, patch, addXp, mark } from '../lib/store';
import { useT, SpeakBtn, BookmarkBtn } from './ui';

export default function SurahLab() {
  const t = useT();
  const { recitationSpeed } = useApp();
  const [si, setSi] = useState(0);
  const [loop, setLoop] = useState(false);
  const [pick, setPick] = useState<{ a: number; w: number } | null>(null);
  const S = surahs[si];
  const sel = pick ? S.ayahs.find((a) => a.n === pick.a)?.words[pick.w] : undefined;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {surahs.map((s, i) => <button key={s.id + s.nameUz} className={`chip ${i === si ? 'chip-on' : ''}`} onClick={() => { stopAll(); setSi(i); setPick(null); }}>{t(s.nameUz)}</button>)}
      </div>
      <div className="card">
        <h2 className="font-bold text-lg">{t(S.nameUz)} <span className="ar text-2xl">{S.nameAr}</span></h2>
        <p className="text-sm text-ink/70">{t(S.meaning)} — {t(S.intro)}</p>
        <div className="flex items-center gap-2 mt-2 text-sm flex-wrap">
          {[0.75, 1].map((r) => <button key={r} className={`chip ${recitationSpeed === r ? 'chip-on' : ''}`} onClick={() => patch({ recitationSpeed: r })}>{r}x</button>)}
          <label className="flex items-center gap-1"><input type="checkbox" checked={loop} onChange={(e) => { if (!e.target.checked) stopAll(); setLoop(e.target.checked); }} /> {t('Oyatni takrorlash')}</label>
        </div>
      </div>
      {sel && pick && (
        <div className="card sticky top-2 z-10 bg-gold-soft border-gold" role="status">
          <div className="ar ar-lg">{sel.ar}</div>
          <div><b>{t(sel.uz)}</b> · {sel.translit}</div>
        </div>
      )}
      {S.ayahs.map((a) => (
        <div key={a.n} className="card space-y-2">
          <div className="flex items-center justify-between text-sm text-ink/60">
            <span>{S.id}:{a.n}</span>
            <span className="flex items-center">
              <BookmarkBtn id={`ay:${S.id}:${a.n}`} />
              <SpeakBtn onPlay={(slow) => { void playAyah(S.id, a.n, slow ? 0.75 : recitationSpeed, loop); addXp(1); mark('quran'); }} />
            </span>
          </div>
          <p className="ar ar-lg flex flex-wrap gap-x-3 justify-start" style={{ direction: 'rtl' }}>
            {a.words.map((w, i) => {
              const on = pick?.a === a.n && pick.w === i;
              return (
                <button key={i} className={`rounded-lg px-1 ${on ? 'bg-gold text-ink' : 'hover:bg-emerald-soft'}`}
                  onClick={() => { setPick({ a: a.n, w: i }); void playWord(S.id, a.n, i + 1, recitationSpeed); }}>{w.ar}</button>
              );
            })}
          </p>
          <p className="text-sm">{t(a.uz)}</p>
        </div>
      ))}
    </div>
  );
}
