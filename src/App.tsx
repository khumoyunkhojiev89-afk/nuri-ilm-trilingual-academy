import { useState } from 'react';
import { Home, BookOpen, Languages, MessageSquareText, Dumbbell } from 'lucide-react';
import Dashboard from './components/Dashboard';
import QuranHub from './components/QuranHub';
import LangHub from './components/LangHub';
import Practice from './components/Practice';
import { useT } from './components/ui';
import { enConfig, ruConfig } from './components/langConfigs';

export type TabId = 'home' | 'quran' | 'en' | 'ru' | 'practice';
const TABS: { id: TabId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Bosh sahifa', Icon: Home },
  { id: 'quran', label: "Qur'on arab tili", Icon: BookOpen },
  { id: 'en', label: 'Ingliz tili', Icon: Languages },
  { id: 'ru', label: 'Rus tili', Icon: MessageSquareText },
  { id: 'practice', label: 'Mashqlar', Icon: Dumbbell },
];

export default function App() {
  const [tab, setTab] = useState<TabId>('home');
  const t = useT();
  const view =
    tab === 'home' ? <Dashboard go={setTab} /> :
    tab === 'quran' ? <QuranHub /> :
    tab === 'en' ? <LangHub cfg={enConfig} /> :
    tab === 'ru' ? <LangHub cfg={ruConfig} /> : <Practice />;
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden md:flex md:w-64 flex-col gap-1 bg-emerald-dark text-cream p-4 sticky top-0 h-screen">
        <div className="mb-6"><div className="text-2xl font-bold">Nuri Ilm</div><div className="text-sm text-gold">{t("Til va Qur'on Akademiyasi")}</div></div>
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left ${tab === id ? 'bg-gold text-ink font-semibold' : 'hover:bg-white/10'}`}>
            <Icon size={20} />{t(label)}
          </button>
        ))}
      </aside>
      <main className="flex-1 max-w-3xl w-full mx-auto p-4 pb-28 md:pb-8">{view}</main>
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-emerald/20 grid grid-cols-5 pb-[env(safe-area-inset-bottom)] z-20">
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${tab === id ? 'text-emerald font-bold' : 'text-ink/60'}`}>
            <Icon size={22} />{t(label)}
          </button>
        ))}
      </nav>
    </div>
  );
}
