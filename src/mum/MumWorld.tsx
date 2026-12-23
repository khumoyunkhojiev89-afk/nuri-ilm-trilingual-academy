import { useEffect, type ComponentType } from 'react';
import Hifz from './Hifz';
import Nahv from './Nahv';
import Path from './Path';
import QuranPath from './QuranPath';
import Speed from './Speed';
import TajweedLab from '../components/TajweedLab';
import { useT } from '../components/ui';
import { stopAll } from '../lib/audio';
import { Dialogs, Exams, Grammar, LevelTest, Listening, Quran, Reading, Roles, Roots, Sounds, Speaking, ArLetters, RuLetters, Today, Week, Words, Writing, type Go } from './sections';

const S: { id: string; pic: string; title: string; sub: string; g: string; C: ComponentType<{ go: Go }> }[] = [
  { id: 'today', pic: '☀️', title: 'Bugun', sub: 'Kunlik reja', g: 'Boshlash', C: Today },
  { id: 'path', pic: '🧶', title: "C1 yo'li", sub: 'Uch tilda, noldan', g: 'Boshlash', C: Path },
  { id: 'arpath', pic: '🕋', title: "Qur'on yo'li", sub: "89 dars, noldan C1 gacha", g: 'Boshlash', C: QuranPath },
  { id: 'level', pic: '📏', title: 'Darajam', sub: 'Qisqa test', g: 'Boshlash', C: LevelTest },
  { id: 'week', pic: '📅', title: 'Haftalik sharh', sub: 'Har juma', g: 'Boshlash', C: Week },
  { id: 'letters', pic: '🌱', title: 'Arabcha noldan', sub: "14 dars, harfdan Fotihagacha", g: 'Boshlash', C: ArLetters },
  { id: 'ruletters', pic: 'Я', title: 'Rus harflari', sub: '6 dars', g: 'Boshlash', C: RuLetters },
  { id: 'sounds', pic: '🔤', title: 'Harf va tovush', sub: 'Arab, kirill, ingliz', g: 'Boshlash', C: Sounds },
  { id: 'words', pic: '🗂️', title: "Lug'at", sub: 'Aqlli takrorlash', g: 'Boshlash', C: Words },
  { id: 'grammar', pic: '🧱', title: 'Grammatika', sub: "O'zbekcha bilan solishtirib", g: 'Ingliz va rus tili', C: Grammar },
  { id: 'dialogs', pic: '💬', title: 'Dialoglar', sub: "Shifokor, bozor, mehmon", g: 'Ingliz va rus tili', C: Dialogs },
  { id: 'listen', pic: '🎧', title: 'Tinglash', sub: 'Matnsiz tushunish', g: 'Ingliz va rus tili', C: Listening },
  { id: 'read', pic: '📖', title: "O'qish", sub: 'Darajali matnlar', g: 'Ingliz va rus tili', C: Reading },
  { id: 'write', pic: '✍️', title: 'Yozish', sub: 'Diktant va insho', g: 'Ingliz va rus tili', C: Writing },
  { id: 'speak', pic: '🎤', title: 'Gapirish', sub: 'Ayting va tekshiring', g: 'Ingliz va rus tili', C: Speaking },
  { id: 'roles', pic: '🎭', title: 'Suhbat', sub: "Javobingizga qarab o'zgaradi", g: 'Ingliz va rus tili', C: Roles },
  { id: 'quran', pic: '🕌', title: "Qur'on o'qish", sub: "114 sura, so'zma-so'z", g: "Qur'on arab tili", C: Quran },
  { id: 'hifz', pic: '🤲', title: 'Yod olish', sub: "So'zlar birma-bir yashirinadi", g: "Qur'on arab tili", C: Hifz },
  { id: 'speed', pic: '⏱️', title: "O'qish tezligi", sub: 'Fokus murabbiyi, 8 daraja', g: "Qur'on arab tili", C: Speed },
  { id: 'tajweed', pic: '🎨', title: 'Tajvid', sub: 'Qoidalar va mashq', g: "Qur'on arab tili", C: TajweedLab },
  { id: 'roots', pic: '🌳', title: 'Ildizlar', sub: "So'z oilalari", g: "Qur'on arab tili", C: Roots },
  { id: 'nahv', pic: '🧭', title: 'Nahv', sub: '40 dars, C1 gacha', g: "Qur'on arab tili", C: Nahv },
  { id: 'exams', pic: '🏅', title: 'Xatolar va imtihon', sub: 'Zaif joylaringiz', g: 'Tekshirish', C: Exams },
];
export default function MumWorld({ id, open, back }: { id?: string; open: (id: string, replace?: boolean) => void; back: () => void }) {
  const t = useT();
  useEffect(() => stopAll, []);
  const cur = S.find((s) => s.id === id);
  return (
    <div className="max-w-3xl mx-auto p-4 pb-16">
      <header className="flex items-center gap-3 mb-4"><button className="btn-ghost" onClick={back}>← {cur ? t("Bo'limlar") : t('Bosh sahifa')}</button><h1 className="h1">{cur ? `${cur.pic} ${t(cur.title)}` : t('Ona akademiyasi')}</h1></header>
      {cur ? <cur.C key={cur.id} go={(x) => open(x, true)} /> : [...new Set(S.map((s) => s.g))].map((g) => (
        <section key={g} className="mb-5"><h2 className="font-bold text-ink/70 mb-2">{t(g)}</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{S.filter((s) => s.g === g).map((s) => <button key={s.id} onClick={() => open(s.id)} className={`card text-left active:scale-95 transition ${s.id === 'today' ? '!bg-emerald text-white' : ''}`}><span className="text-3xl">{s.pic}</span><b className="block mt-1">{t(s.title)}</b><span className="text-xs opacity-80">{t(s.sub)}</span></button>)}</div></section>
      ))}
    </div>
  );
}
