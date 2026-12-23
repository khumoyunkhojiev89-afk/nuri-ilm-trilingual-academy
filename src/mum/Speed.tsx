import { useMemo, useState } from 'react';
import { arSteps } from '../data/letterSteps';
import { arUnits } from '../data/quran/units';
import SpeedCoach from '../components/SpeedCoach';
import { SubTabs, useT } from '../components/ui';
import ReadLevel, { LevelMap } from './ReadLevel';
import { firsts, UNIT, type SpeedKind } from '../lib/speed';
import { lastStep, onLevels, stepTask, taskToday, unitTask } from '../lib/speedTasks';
import { getState, useApp } from '../lib/store';

const KINDS: [SpeedKind, string][] = [['ayah', 'Oyatlar'], ['word', "So'zlar"], ['syllable', "Bo'g'inlar"], ['letter', 'Harflar']];
/** Speed of the first reading of each sitting, the last ten. */
function Progress() {
  const t = useT();
  const { speed } = useApp();
  return <>{KINDS.map(([k, name]) => {
    const all = firsts(speed, k), list = all.slice(-10), max = Math.max(...list.map((x) => x.r));
    return all.length > 0 && <div key={k} className="card space-y-2"><p><b>{t(name)}</b>: {all.length > 1 ? <>{t('boshida')} {all[0].r}, {t('hozir')} <b className="text-emerald">{all[all.length - 1].r}</b></> : <b className="text-emerald">{all[0].r}</b>} {t(UNIT[k])}</p>
      {list.length > 1 && <div className="flex items-end gap-2 h-28">{list.map((x, i) => <div key={i} className="flex-1 max-w-12 text-center text-xs">{x.r}<div className="bg-emerald rounded-t" style={{ height: `${(x.r / max) * 64}px` }} />{x.d.slice(8)}.{x.d.slice(5, 7)}</div>)}</div>}</div>;
  })}</>;
}
function Texts() {
  const t = useT();
  const [id, setId] = useState('');
  const task = useMemo(() => {
    if (!id) return taskToday(getState().read, getState().speed);
    return id.startsWith('step') ? stepTask(Number(id.slice(4))) : unitTask(arUnits.find((u) => u.id === id)!);
  }, [id]);
  const steps = [['letter', 6], ['syllable', 8], ['word', arSteps.length - 1]] as const;
  return (
    <div className="space-y-3">
      <p className="text-sm text-ink/70">{t("Bir matnni 3 marta o'qing: vaqtga, fokus mashqi bilan, yana vaqtga. Kuniga 3 daqiqa yetarli. Maqsad shoshilish emas, ravon va xatosiz o'qish.")}</p>
      <label className="block text-sm">{t('Matn')}<select className="block w-full border rounded-xl px-3 py-2 text-base bg-white" value={id} onChange={(e) => setId(e.target.value)}><option value="">{t('Bugun uchun tanlangan')}</option>{steps.map(([k, i]) => <option key={k} value={`step${i}`}>{t(KINDS.find((x) => x[0] === k)![1])}</option>)}{arUnits.map((u) => <option key={u.id} value={u.id}>{u.n}. {t(u.title)}</option>)}</select></label>
      <SpeedCoach key={id} task={task} />
      <Progress />
    </div>
  );
}
/** The levels first; while she still learns the letters, the letters themselves. */
export default function Speed() {
  const [v, setV] = useState<'levels' | 'texts'>(() => { const { read, rl } = getState(); return onLevels(read, rl) || lastStep(read) < 0 ? 'levels' : 'texts'; });
  const [level, setLevel] = useState<number>();
  if (level) return <ReadLevel level={level} onExit={() => setLevel(undefined)} />;
  return <div><SubTabs items={[['levels', 'Darajalar'], ['texts', 'Matnlar']]} value={v} onChange={setV} />{v === 'levels' ? <LevelMap onOpen={setLevel} /> : <Texts />}</div>;
}
