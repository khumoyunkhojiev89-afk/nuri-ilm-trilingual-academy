import { useEffect, useState } from 'react';
import { play, playUrl } from '../lib/audio';
import { cancelled, cancelRecord, record } from '../lib/recorder';
import { compare, type Heard, type SpeechLang } from '../lib/heard';
import Listen, { Result } from './Listen';
import { SpeakBtn, useT } from './ui';

/** Hear a sentence, say it, compare. The recording is never kept. */
export default function Shadow({ src, uz, k, recite }: { src: string; uz: string; k?: string; /** An ayah: the reciter reads it instead of a voice clip. */ recite?: (rate?: number) => Promise<boolean> }) {
  const t = useT();
  const [rec, setRec] = useState<null | (() => Promise<Blob>)>(null);
  const [mine, setMine] = useState<string>();
  const [err, setErr] = useState(false);
  const [heard, setHeard] = useState<Heard>();
  const lang: SpeechLang = /[а-яё]/i.test(src) ? 'ru' : 'en';
  useEffect(() => cancelRecord, []);
  const mic = async () => {
    if (rec) { const b = await rec(); setRec(null); if (mine) URL.revokeObjectURL(mine); setMine(URL.createObjectURL(b)); return; }
    try { const s = await record(); setRec(() => s); setErr(false); } catch (e) { if (!cancelled(e)) setErr(true); }
  };
  return (
    <div className="text-center space-y-4">
      {src && <p className={recite ? 'ar ar-lg' : 'text-2xl font-bold'}>{src}</p>}<p>{t(uz)}</p>
      <div className="flex justify-center gap-2 flex-wrap"><SpeakBtn k={k} onPlay={recite && ((slow) => void recite(slow ? 0.75 : 1))} /><button className={`btn ${rec ? '!bg-red-700' : ''}`} onClick={() => void mic()}>{rec ? `⏹ ${t("To'xtatish")}` : `🎤 ${t('Yozish')}`}</button>{mine && <button className="btn-ghost" onClick={async () => { if (await (recite ? recite() : play(k!))) await playUrl(mine); }}>⚖️ {t('Solishtirish')}</button>}
        {!recite && !rec && <Listen lang={lang} label="Nutqimni tekshirish" onHeard={(v) => setHeard(compare(src, v, lang))} />}</div>
      {heard && <Result x={heard} />}
      {err && <p role="alert" className="text-sm text-red-700">{t("Mikrofonga ruxsat berilmadi. Brauzer sozlamasida yoqing yoki ovoz chiqarib qaytaring.")}</p>}
    </div>
  );
}
