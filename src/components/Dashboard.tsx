import { useRef, useState } from 'react';
import { Flame, Download, Upload, Play, Star, CloudDownload } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp, patch, exportJson, importJson, addCard, getState } from '../lib/store';
import { cards, cardById, trackName, type Track } from '../lib/cards';
import { dueCount } from '../lib/sm2';
import { cacheAllAudio } from '../lib/audio';
import { useT, BookmarkBtn } from './ui';
import type { TabId } from '../App';

const QUOTES = [
  { t: "Kim ilm izlab yo'lga chiqsa, Alloh unga jannat yo'lini yengillashtiradi.", s: 'Sahih Muslim' },
  { t: "Sizlarning eng yaxshingiz Qur'onni o'rganib, o'rgatganingizdir.", s: 'Sahih Buxoriy' },
  { t: "Ilm talab qilish har bir musulmon uchun farzdir.", s: 'Ibn Moja' },
  { t: "Qur'onni mohirlik bilan o'qigan kishi muqarrab, itoatkor farishtalar bilan birgadir.", s: 'Sahih Buxoriy va Muslim' },
  { t: "Kichik bo'lsa ham, doimiy qilingan amal Allohga eng suyukli amaldir.", s: 'Sahih Buxoriy va Muslim' },
  { t: "Ilm — nur, jaholat — zulmat.", s: "O'zbek maqoli" },
];

export default function Dashboard({ go }: { go: (t: TabId) => void }) {
  const s = useApp();
  const t = useT();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const day = Math.floor(Date.now() / 864e5);
  const q = QUOTES[day % QUOTES.length];
  const pct = Math.min(1, s.todayXp / s.dailyGoal);
  const R = 52, C = 2 * Math.PI * R;
  const due = dueCount(s.srs);
  const [prog, setProg] = useState<[number, number] | null>(null);
  const downloadAudio = async () => {
    setProg([0, 1]);
    const failed = await cacheAllAudio((d, n) => setProg([d, n]));
    setMsg(failed ? `${failed} ta audio yuklanmadi. Internetni tekshirib, qayta urinib ko'ring.` : "Barcha audio oflayn rejim uchun saqlandi ✓");
    setProg(null);
  };

  // Smart daily mix: top up each track with 4 new cards, then open flashcards.
  const startMix = () => {
    (['en', 'ru', 'ar'] as Track[]).forEach((tr) => {
      let added = 0;
      for (const c of cards[tr]) {
        if (added >= 4) break;
        if (!getState().srs[c.id]) { addCard({ id: c.id, track: tr }); added++; }
      }
    });
    go('practice');
  };

  const onImport = async (f?: File) => {
    if (!f) return;
    const err = importJson(await f.text());
    setMsg(err ?? "Zaxira muvaffaqiyatli tiklandi ✓");
    if (!err) confetti({ particleCount: 60, spread: 70 });
  };
  const doExport = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }));
    a.download = `nuri-ilm-zaxira-${s.todayDate}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const bm = s.bookmarks.map((id) => {
    const c = cardById.get(id);
    return c ? { id, label: `${c.front} — ${c.back}`, ar: c.track === 'ar' } : { id, label: id.startsWith('ay:') ? "Qur'on " + id.slice(3) : id, ar: false };
  });

  return (
    <div className="space-y-4">
      <header>
        <h1 className="h1">{t('Assalomu alaykum! 🌙')}</h1>
        <p className="text-ink/70">{t("Bugun ham ilm yo'lida bir qadam tashlaymiz.")}</p>
      </header>

      <div className="card flex items-center gap-5">
        <svg width="130" height="130" viewBox="0 0 130 130" role="img" aria-label={`Kunlik maqsad: ${s.todayXp} / ${s.dailyGoal} XP`}>
          <circle cx="65" cy="65" r={R} fill="none" stroke="#E3F0EC" strokeWidth="12" />
          <circle cx="65" cy="65" r={R} fill="none" stroke="#C89B3C" strokeWidth="12" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 65 65)" />
          <text x="65" y="62" textAnchor="middle" className="fill-emerald-dark" fontSize="24" fontWeight="700">{s.todayXp}</text>
          <text x="65" y="82" textAnchor="middle" fontSize="12" fill="#23302D">/ {s.dailyGoal} XP</text>
        </svg>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-lg font-semibold"><Flame className="text-gold" /> {s.streak} {t('kunlik seriya')}</div>
          <div className="flex items-center gap-2"><Star className="text-gold" size={18} /> {s.xp} XP · {s.mastered.length} {t("o'zlashtirilgan")}</div>
          <label className="text-sm block">{t('Kunlik maqsad')}:{' '}
            <select className="border rounded-lg px-2 py-1" value={s.dailyGoal} onChange={(e) => patch({ dailyGoal: Number(e.target.value) })}>
              {[30, 50, 80, 120].map((n) => <option key={n} value={n}>{n} XP</option>)}
            </select>
          </label>
        </div>
      </div>

      <button className="card w-full flex items-center justify-between text-left border-gold" onClick={() => go('practice')}>
        <span><b className="text-lg">{t('Takrorlash kerak')}</b><br /><span className="text-sm text-ink/60">Нужно повторить · Review due</span></span>
        <span aria-label={`${due} ta karta`} className="rounded-full bg-gold text-ink font-bold text-xl px-4 py-1">{due}</span>
      </button>

      <div className="card bg-emerald text-white">
        <h2 className="font-bold text-lg">{t('Bugungi Dars')}</h2>
        <p className="text-white/85 mb-3">{t("Har bir yo'nalishdan 4 tadan yangi so'z va takrorlash kartalari.")}</p>
        <ul className="text-sm mb-3 space-y-1">
          {(['ar', 'en', 'ru'] as Track[]).map((tr) => <li key={tr}>• {t(trackName[tr])}: {t('4 ta yangi so\'z')}</li>)}
          <li>• {t('Takrorlash kerak')}: {due} {t('karta')}</li>
        </ul>
        <div className="flex gap-2 flex-wrap">
          <button className="btn bg-gold text-ink" onClick={startMix}><Play size={18} /> {t('Darsni boshlash')}</button>
          <button className="btn-ghost" onClick={() => go('quran')}>{t("Qur'on darsiga qaytish")}</button>
        </div>
      </div>

      <blockquote className="card border-l-4 border-l-gold">
        <p className="font-medium">“{t(q.t)}”</p>
        <footer className="text-sm text-ink/60 mt-1">— {t(q.s)}</footer>
      </blockquote>

      {bm.length > 0 && (
        <div className="card">
          <h2 className="font-bold mb-2">{t("Xatcho'plar")}</h2>
          <ul className="divide-y">
            {bm.map((b) => (
              <li key={b.id} className="flex items-center justify-between py-1"><span className={b.ar ? 'ar text-xl' : ''}>{b.label}</span><BookmarkBtn id={b.id} /></li>
            ))}
          </ul>
        </div>
      )}

      <div className="card space-y-3">
        <h2 className="font-bold">{t('Sozlamalar va zaxira')}</h2>
        <label className="flex items-center gap-2"><input type="checkbox" checked={s.cyr} onChange={(e) => patch({ cyr: e.target.checked })} />
          {t("O'zbekcha tushuntirishlar Kirill alifbosida")} (Ўзбек)</label>
        <div className="flex gap-2 flex-wrap">
          <button className="btn-ghost" disabled={!!prog} onClick={() => { void downloadAudio(); }}><CloudDownload size={18} /> {prog ? `${prog[0]}/${prog[1]}` : t("Audioni oflayn yuklab olish")}</button>
          <button className="btn-ghost" onClick={doExport}><Download size={18} /> {t('Zaxira nusxa (JSON)')}</button>
          <button className="btn-ghost" onClick={() => file.current?.click()}><Upload size={18} /> {t('Tiklash')}</button>
          <input ref={file} type="file" accept="application/json" hidden onChange={(e) => { void onImport(e.target.files?.[0]); e.target.value = ''; }} />
        </div>
        {msg && <p role="status" className="text-sm text-emerald">{t(msg)}</p>}
        <p className="text-xs text-ink/60">{t("Barcha ma'lumotlar faqat shu qurilmada saqlanadi.")}</p>
      </div>
    </div>
  );
}
