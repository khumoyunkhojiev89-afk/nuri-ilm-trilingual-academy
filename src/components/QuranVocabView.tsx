import { useState } from 'react';
import { quranDecks, quranWords } from '../data/quranVocab';
import { playAyah } from '../lib/audio';
import { useApp, patch, addCard, addXp } from '../lib/store';
import { useT, SpeakBtn, BookmarkBtn } from './ui';

export default function QuranVocabView() {
  const t = useT();
  const { recitationSpeed, srs } = useApp();
  const [deck, setDeck] = useState(quranDecks[0].id);
  const words = quranWords.filter((w) => w.deck === deck);
  return (
    <div className="space-y-3">
      <p className="text-sm text-ink/70">{t("Eng ko'p uchraydigan 150 ta so'z — Qur'on matnining katta qismini tushunish uchun asos.")}</p>
      <div className="flex flex-wrap gap-2">
        {quranDecks.map((d) => <button key={d.id} className={`chip ${d.id === deck ? 'chip-on' : ''}`} onClick={() => setDeck(d.id)}>{t(d.title)}</button>)}
      </div>
      <div className="flex items-center gap-2 text-sm">
        {t('Tinglash tezligi')}:
        {[0.75, 1].map((r) => <button key={r} className={`chip ${recitationSpeed === r ? 'chip-on' : ''}`} onClick={() => patch({ recitationSpeed: r })}>{r}x</button>)}
      </div>
      {words.map((w) => (
        <div key={w.id} className="card space-y-1">
          <div className="flex items-center justify-between">
            <span className="ar ar-lg">{w.ar}</span>
            <span className="flex items-center">
              <BookmarkBtn id={w.id} />
              <SpeakBtn slow={false} onPlay={() => { void playAyah(w.verse.surah, w.verse.ayah, recitationSpeed); addXp(1); }} />
            </span>
          </div>
          <div><b>{t(w.uz)}</b> · <span className="text-ink/60">{w.translit}</span> · <span className="ar text-lg">{w.root}</span></div>
          <p className="ar text-xl">{w.verse.ar}</p>
          <p className="text-sm text-ink/70">{w.verse.surah}:{w.verse.ayah} — {t(w.verse.uz)}</p>
          <button className="btn-ghost text-sm" disabled={!!srs[w.id]} onClick={() => addCard({ id: w.id, track: 'ar' })}>{srs[w.id] ? t("Takrorlashda ✓") : t("Takrorlashga qo'shish")}</button>
        </div>
      ))}
    </div>
  );
}
