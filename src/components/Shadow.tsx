import { useEffect, useState } from 'react';
import { play, playUrl } from '../lib/audio';
import { cancelled, cancelRecord, record } from '../lib/recorder';
import { SpeakBtn, useT } from './ui';

/** Hear a sentence, say it, compare. The recording is never kept. */
export default function Shadow({ src, uz, k }: { src: string; uz: string; k: string }) {
  const t = useT();
  const [rec, setRec] = useState<null | (() => Promise<Blob>)>(null);
  const [mine, setMine] = useState<string>();
  const [err, setErr] = useState(false);
  useEffect(() => cancelRecord, []);
  const mic = async () => {
    if (rec) { const b = await rec(); setRec(null); if (mine) URL.revokeObjectURL(mine); setMine(URL.createObjectURL(b)); return; }
    try { const s = await record(); setRec(() => s); setErr(false); } catch (e) { if (!cancelled(e)) setErr(true); }
  };
  return (
    <div className="text-center space-y-4">
      <p className="text-2xl font-bold">{src}</p><p>{t(uz)}</p>
      <div className="flex justify-center gap-2 flex-wrap"><SpeakBtn k={k} /><button className={`btn ${rec ? '!bg-red-700' : ''}`} onClick={() => void mic()}>{rec ? `⏹ ${t("To'xtatish")}` : `🎤 ${t('Yozish')}`}</button>{mine && <button className="btn-ghost" onClick={async () => { if (await play(k)) await playUrl(mine); }}>⚖️ {t('Solishtirish')}</button>}</div>
      {err && <p role="alert" className="text-sm text-red-700">{t("Mikrofonga ruxsat berilmadi. Brauzer sozlamasida yoqing yoki ovoz chiqarib qaytaring.")}</p>}
    </div>
  );
}
