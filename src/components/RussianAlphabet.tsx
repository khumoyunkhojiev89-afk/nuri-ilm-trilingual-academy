import { ruAlphabet, ruSoundDrills } from '../data/russianData';
import { play, hasAudio } from '../lib/audio';
import { useT, SpeakBtn } from './ui';

export default function RussianAlphabet() {
  const t = useT();
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="font-bold mb-2">{t('Kirill alifbosi (33 harf)')}</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {ruAlphabet.map((l) => (
            <div key={l.upper} className="rounded-xl border bg-cream p-2 text-left">
              <div className="text-2xl font-bold text-emerald-dark">{l.upper}{l.lower}</div>
              <div className="text-xs">{t(l.name)} · {t(l.sound)}</div>
              <div className="text-sm mt-1">{l.example} <span className="text-ink/60">— {t(l.exampleUz)}</span></div>
              <div className="flex gap-1 mt-1">{hasAudio('ru-letter:' + l.upper) && <button className="chip" onClick={() => void play('ru-letter:' + l.upper)}>🔊 {l.upper}</button>}<SpeakBtn small slow={false} k={'ru-letter:' + l.upper + ':ex'} /></div>
            </div>
          ))}
        </div>
      </div>
      <h2 className="font-bold">{t("Qiyin tovushlar va urg'u")}</h2>
      {ruSoundDrills.map((d) => (
        <div key={d.letter + d.title} className="card space-y-2">
          <h3 className="font-bold text-lg"><span className="text-emerald text-2xl mr-2">{d.letter}</span>{t(d.title)}</h3>
          <p className="text-sm">{t(d.tip)}</p>
          <ul className="divide-y">
            {d.words.map((w, i) => (
              <li key={w.ru} className="flex items-center justify-between py-1">
                <span><b className="text-lg">{w.ru}</b> <span className="text-ink/60">{t(w.phon)} — {t(w.uz)}</span></span>
                <SpeakBtn small k={`drill:${d.letter}:${i}`} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
