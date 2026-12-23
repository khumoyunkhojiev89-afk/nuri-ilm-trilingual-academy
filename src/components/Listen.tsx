import { useEffect, useRef, useState } from 'react';
import { allow, allowed, canListen, listen, type Trouble } from '../lib/speech';
import type { Heard, SpeechLang } from '../lib/heard';
import { useT } from './ui';

const WHY: Record<Trouble, string> = {
  cancelled: '',
  denied: "Mikrofonga yoki nutqni tanishga ruxsat berilmadi. Brauzer sozlamasida yoqing.",
  off: "Telefonda nutqni tanish o'chirilgan. Telefon sozlamasining klaviatura bo'limida Dictation (Диктовка) ni yoqing. Bo'lmasa, ilovani Safari yoki Chrome'da oching.",
  offline: "Nutqni tekshirish uchun internet kerak.",
  lang: "Bu telefon ushbu tilni taniy olmaydi.",
  silent: "Ovoz eshitilmadi. Telefonga yaqinroq gapiring. Yana bo'lmasa, ilovani yopib, qayta oching.",
};
/** A microphone button that hands over what the phone understood. Not there while the check is switched off. */
export default function Listen({ lang, label, onHeard }: { lang: SpeechLang; label: string; onHeard: (versions: string[]) => void }) {
  const t = useT();
  const [stop, setStop] = useState<() => void>();
  const [err, setErr] = useState('');
  const live = useRef<ReturnType<typeof listen>>();
  const off = useRef(false);
  useEffect(() => { off.current = false; return () => { off.current = true; live.current?.drop(); }; }, []);
  if (!allowed() || !canListen()) return null;
  const go = async () => {
    if (stop) { stop(); return; }
    setErr('');
    const me = live.current = listen(lang);
    setStop(() => me.stop);
    try { const v = await me.heard; if (!off.current) onHeard(v); } catch (e) { if (!off.current) setErr(WHY[e as Trouble]); }
    if (!off.current) setStop(undefined);
  };
  return <><button className={`btn ${stop ? '!bg-red-700' : ''}`} onClick={() => void go()}>{stop ? `👂 ${t('Eshityapman, gapiring')}` : `🗣️ ${t(label)}`}</button>{err && <p role="alert" className="text-sm text-red-700 w-full">{t(err)}</p>}</>;
}

/** The sentence with every word marked; not by colour alone. */
export function Result({ x }: { x: Heard }) {
  const t = useT();
  const judged = x.words.filter((w) => w.ok !== undefined), good = judged.filter((w) => w.ok).length;
  return (
    <div role="status" className="space-y-1">
      <p className="text-lg flex flex-wrap gap-x-2 justify-center">{x.words.map((w, i) => <span key={i} className={w.ok ? 'text-emerald font-semibold' : w.ok === false ? 'text-red-700 underline decoration-wavy underline-offset-4' : 'text-ink/60'}>{w.w}</span>)}</p>
      <p className="font-semibold">{good === judged.length ? `✅ ${t("Hammasi tushunarli!")}` : `${good} / ${judged.length} ${t("so'z tushunildi. Tagi chizilgan so'zlarni tinglab, qayta ayting.")}`}</p>
      {good < judged.length && <p className="text-sm text-ink/70">{t('Telefon eshitgani')}: «{x.said}»</p>}
    </div>
  );
}

/** The switch in the parents' room: off until they turn it on. */
export function ListenSetting() {
  const t = useT();
  const [on, setOn] = useState(allowed);
  if (!canListen()) return <p className="text-sm text-ink/70">🗣️ {t("Nutqni tekshirish bu brauzerda ishlamaydi. Chrome yoki Safari'da oching.")}</p>;
  return <label className="flex items-start gap-2"><input type="checkbox" className="mt-1" checked={on} onChange={(e) => { allow(e.target.checked); setOn(e.target.checked); }} /><span>{t("Ona gapirganda nutqini tekshirish")}<br /><span className="text-sm text-ink/70">{t("Telefonning o'z nutq tanish xizmati ishlatiladi. U ovozni Google yoki Apple serveriga yuborishi mumkin. Bola va Qur'on bo'limlarida ishlatilmaydi. Har bir qurilmada alohida yoqiladi.")}</span></span></label>;
}
