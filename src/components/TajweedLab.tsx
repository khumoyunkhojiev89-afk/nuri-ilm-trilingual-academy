import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { tajweedRules } from '../data/arabicData';
import { playAyah } from '../lib/audio';
import type { RuleId } from '../types';
import { useApp, toggleIn, addXp } from '../lib/store';
import TajweedPractice, { type Mode } from './TajweedPractice';
import { useT, SpeakBtn, SubTabs } from './ui';

export default function TajweedLab() {
  const [v, setV] = useState<Mode | 'learn'>('learn');
  const [id, setId] = useState(tajweedRules[0].id);
  return (
    <div>
      <SubTabs items={[['learn', 'Qoidalar'], ['which', 'Qoidani toping'], ['find', 'Joyini toping'], ['say', "Ovoz chiqarib o'qing"]]} value={v} onChange={setV} />
      {v === 'learn' ? <Rules id={id} setId={setId} /> : <TajweedPractice key={v} mode={v} onRule={(r) => { setId(r); setV('learn'); }} />}
    </div>
  );
}
function Rules({ id, setId }: { id: RuleId; setId: (id: RuleId) => void }) {
  const t = useT();
  const { tajweed, recitationSpeed } = useApp();
  const r = tajweedRules.find((x) => x.id === id) ?? tajweedRules[0];
  const done = tajweed.includes(r.id);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tajweedRules.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)} className={`chip flex items-center gap-1 ${x.id === id ? 'chip-on' : ''}`}>
            <span className="inline-block w-3 h-3 rounded-full" style={{ background: x.color }} />{t(x.name)}{tajweed.includes(x.id) && ' ✓'}
          </button>
        ))}
      </div>
      <div className="card space-y-2" style={{ borderColor: r.color }}>
        <div className="flex items-baseline justify-between"><h2 className="text-xl font-bold" style={{ color: r.color }}>{t(r.name)}</h2><span className="ar text-2xl">{r.arName}</span></div>
        <p className="font-medium">{t(r.summary)}</p>
        {r.howTo.map((p, i) => <p key={i} className="text-sm">{t(p)}</p>)}
        <p className="text-sm">{t('Harflar')}: <span className="ar text-xl">{r.letters}</span></p>
      </div>
      <h3 className="font-bold">{t("Qur'ondan misollar")}</h3>
      {r.examples.map((ex, i) => (
        <div key={i} className="card space-y-2">
          <div className="flex justify-between items-center text-sm text-ink/60">
            <span>{ex.surah}:{ex.ayah}</span>
            <SpeakBtn onPlay={(slow) => { void playAyah(ex.surah, ex.ayah, slow ? 0.75 : recitationSpeed); addXp(1); }} />
          </div>
          <p className="ar ar-lg">
            {ex.segments.map((s, j) => {
              const color = s.rule ? tajweedRules.find((x) => x.id === s.rule)?.color : undefined;
              return <span key={j} style={color ? { color, fontWeight: 700, background: color + '22', borderRadius: 6 } : undefined}>{s.t}</span>;
            })}
          </p>
          <p className="text-sm">{t(ex.uz)}</p>
        </div>
      ))}
      <button className={done ? 'btn-ghost' : 'btn'} onClick={() => { toggleIn('tajweed', r.id); if (!done) addXp(15); }}>
        {done ? <CheckCircle2 size={18} /> : <Circle size={18} />} {done ? t('Tushundim ✓') : t('Bu qoidani tushundim')}
      </button>
    </div>
  );
}
