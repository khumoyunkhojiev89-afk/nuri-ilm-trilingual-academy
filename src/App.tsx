import { useEffect, useRef, useState } from 'react';
import KidWorld from './kid/KidWorld';
import { Hero } from './kid/Hero';
import MumWorld from './mum/MumWorld';
import BothWorld from './both/BothWorld';
import { useT } from './components/ui';
import { stopAll } from './lib/audio';

type World = 'kid' | 'mum' | 'both';
interface Nav { w?: World; id?: string }
/** Keeps a small child inside their world: a sum only an adult can solve. */
function Gate({ onOk, onClose }: { onOk: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [[a, b]] = useState(() => [6 + Math.floor(Math.random() * 4), 3 + Math.floor(Math.random() * 6)]);
  const [v, setV] = useState('');
  const [bad, setBad] = useState(false);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="gate" className="rounded-3xl p-6 backdrop:bg-black/60 w-80 max-w-full">
      <form className="space-y-4 text-center" onSubmit={(e) => { e.preventDefault(); if (Number(v) === a * b) onOk(); else { setBad(true); setV(''); } }}>
        <h2 id="gate" className="font-bold text-lg">Kattalar uchun: {a} × {b} = ?</h2>
        <input aria-label="Javob" autoFocus inputMode="numeric" className="border rounded-xl px-3 py-2 text-2xl w-28 text-center" value={v} onChange={(e) => setV(e.target.value)} />
        {bad && <p role="alert" className="text-red-700 text-sm">Javob noto'g'ri. Yana urinib ko'ring.</p>}
        <div className="flex justify-center gap-2"><button className="btn">Chiqish</button><button type="button" className="btn-ghost" onClick={() => ref.current?.close()}>Bekor qilish</button></div>
      </form>
    </dialog>
  );
}
export default function App() {
  const t = useT();
  const [{ w, id }, setNav] = useState<Nav>({});
  const [gate, setGate] = useState(false);
  const [net, setNet] = useState(false);
  useEffect(() => { let h = 0; const f = () => { setNet(true); clearTimeout(h); h = window.setTimeout(() => setNet(false), 5000); }; window.addEventListener('quran-audio-failed', f); return () => window.removeEventListener('quran-audio-failed', f); }, []);
  // The phone's own back button goes one step up, like the buttons on screen; out of the child's world only through the gate.
  const cur = useRef<Nav>({}), leaving = useRef(false), free = useRef(false);
  const show = (n: Nav) => { stopAll(); cur.current = n; setNav(n); window.scrollTo(0, 0); };
  const open = (n: Nav, replace = false) => { history[replace ? 'replaceState' : 'pushState'](n, ''); show(n); };
  const back = () => { if (!leaving.current) { leaving.current = true; history.back(); } };
  useEffect(() => {
    history.replaceState({}, '');
    const f = (e: PopStateEvent) => {
      leaving.current = false;
      const n = (e.state ?? {}) as Nav;
      if (cur.current.w === 'kid' && n.w !== 'kid' && !free.current) { history.pushState({ w: 'kid' }, ''); show({ w: 'kid' }); setGate(true); } else { free.current = false; show(n); }
    };
    window.addEventListener('popstate', f);
    return () => window.removeEventListener('popstate', f);
  }, []);
  return (
    <>
      {net && <p role="alert" className="fixed top-3 inset-x-3 z-50 mx-auto max-w-md rounded-xl bg-ink text-white p-3 text-center">{t("Tilovat ochilmadi. Qur'on ovozi uchun internet kerak.")}</p>}
      {gate && <Gate onOk={() => { setGate(false); free.current = true; back(); }} onClose={() => setGate(false)} />}
      {w === 'kid' ? <KidWorld id={id} open={(x) => open({ w, id: x })} back={back} onExit={() => setGate(true)} /> : w === 'mum' ? <MumWorld id={id} open={(x, replace) => open({ w, id: x }, replace)} back={back} /> : w === 'both' ? <BothWorld onExit={back} /> : (
        <main className="min-h-screen max-w-3xl mx-auto p-5 flex flex-col justify-center gap-5">
          <header className="text-center"><h1 className="text-4xl font-extrabold text-emerald-dark">Nuri Ilm</h1><p className="text-ink/70">{t("Oilamizning til va Qur'on maktabi")}</p></header>
          <button className="rounded-[2rem] p-6 text-left shadow-md active:scale-[.98] transition flex items-center gap-5" style={{ background: 'linear-gradient(100deg,#bae6fd,#d9f99d)' }} onClick={() => open({ w: 'kid' })}><span className="text-6xl whitespace-nowrap"><Hero who="en" /><Hero who="ru" /></span><span><b className="text-2xl">{t('Bolajon dunyosi')}</b><br />{t("4-5 yosh · o'qish shart emas")}</span></button>
          <div className="grid sm:grid-cols-2 gap-5">
            <button className="rounded-[2rem] p-6 text-left shadow-md bg-emerald text-white active:scale-[.98] transition" onClick={() => open({ w: 'mum' })}><span className="text-5xl">🌙</span><b className="block text-2xl mt-2">{t('Ona akademiyasi')}</b>{t("Qur'on arab tili, ingliz tili, rus tili")}</button>
            <button className="rounded-[2rem] p-6 text-left shadow-md bg-gold-soft active:scale-[.98] transition" onClick={() => open({ w: 'both' })}><span className="text-5xl">🏡</span><b className="block text-2xl mt-2">{t('Birga')}</b>{t("Kun so'zi, hafta topshirig'i, uyqu ertagi, ota-ona xonasi")}</button>
          </div>
        </main>
      )}
    </>
  );
}
