import { useEffect, useRef, useState } from 'react';
import { MAIN } from '../data/path/parse';
import { endId, endings, START, talks, type Answer, type Talk } from '../lib/talks';
import { choose, compare, type Heard } from '../lib/heard';
import { say, stopAll, vk } from '../lib/audio';
import { addXp, mark, toggleIn, useApp } from '../lib/store';
import { shuffle } from '../components/Practice';
import Listen from '../components/Listen';
import { SpeakBtn, SubTabs, useT } from '../components/ui';
import { mainLang } from './Path';

const found = (x: Talk, read: string[]) => endings(x).filter((p) => read.includes(endId(x.id, p))).length;

/** One conversation: her answer decides what the other person says next. */
function Chat({ x, onExit }: { x: Talk; onExit: () => void }) {
  const t = useT();
  const { read } = useApp();
  const [at, setAt] = useState(START);
  const [past, setPast] = useState<{ from: string; a: Answer; heard?: Heard }[]>([]);
  const [uz, setUz] = useState(/^A[01]/.test(x.level)); // from A2 on she first tries without the translation
  const [miss, setMiss] = useState<string>();
  const [answers, setAnswers] = useState(() => shuffle(x.places[START].answers));
  const last = useRef<HTMLDivElement>(null);
  const here = x.places[at], me = MAIN[x.lang];
  useEffect(() => { if (past.length) last.current?.scrollIntoView({ block: 'center' }); }, [past]);
  useEffect(() => stopAll, []);
  const enter = (p: string) => { setAt(p); setAnswers(shuffle(x.places[p].answers)); setMiss(undefined); };
  const start = () => { setPast([]); enter(START); void say(x.voice, x.places[START].text); };
  const answer = async (a: Answer, heard?: Heard) => {
    setPast([...past, { from: at, a, heard }]); enter(a.to);
    const next = x.places[a.to], id = endId(x.id, a.to);
    if (next.end) { const first = !read.includes(id); if (first) toggleIn('read', id); addXp(first ? 10 : 3); mark('speak'); }
    // She hears her own sentence said well, then the reply.
    if (await say(me, a.text)) void say(x.voice, next.text);
  };
  const spoken = (v: string[]) => {
    const i = choose(answers.map((a) => a.text), v, x.lang);
    if (i < 0) setMiss(v[0]); else void answer(answers[i], compare(answers[i].text, v, x.lang));
  };
  const theirs = (p: string, now: boolean) => <div key={p} ref={now ? last : undefined} className="card !rounded-bl-none mr-8 flex justify-between items-start gap-2"><span><span className="text-xs text-gold font-semibold">{t(x.who)}</span><br /><b lang={x.lang} className="text-lg">{x.places[p].text}</b>{uz && <span className="block text-sm text-ink/70">{t(x.places[p].uz)}</span>}</span><SpeakBtn small slow={now} k={vk(x.voice, x.places[p].text)} /></div>;
  const n = found(x, read), all = endings(x).length;
  return (
    <div className="space-y-3">
      <div className="flex justify-between gap-2"><button className="btn-ghost" onClick={onExit}>← {t('Suhbatlar')}</button><button className={`chip ${uz ? 'chip-on' : ''}`} aria-pressed={uz} onClick={() => setUz(!uz)}>{t("O'zbekcha tarjima")}</button></div>
      <p className="text-sm">{x.pic} <b>{t(x.title)}.</b> {t(x.about)}</p>
      {past.map((h, i) => <div key={i} className="space-y-3">{theirs(h.from, false)}<div className="ml-8 rounded-2xl rounded-br-none bg-emerald text-white p-4"><b lang={x.lang}>{h.a.text}</b>{uz && <span className="block text-sm opacity-90">{t(h.a.uz)}</span>}{h.heard && <span className="block text-sm mt-1">🗣️ {h.heard.words.filter((w) => w.ok).length} / {h.heard.words.filter((w) => w.ok !== undefined).length} {t("so'z tushunildi")}{h.heard.words.some((w) => w.ok === false) && `. ${t('Yana mashq qiling')}: ${h.heard.words.filter((w) => w.ok === false).map((w) => w.w).join(' ')}`}</span>}</div></div>)}
      {theirs(at, true)}
      {here.end ? (
        <div role="status" className="card border-gold bg-gold-soft space-y-3">
          <p className="font-semibold">🏁 {t(here.end)}</p>
          <p className="text-sm">{t('Topilgan yakunlar')}: {n} / {all}. {n < all ? t("Boshqa javob bersangiz, suhbat boshqacha tugaydi.") : t("Hamma yakunni topdingiz! 🌟")}</p>
          <div className="flex flex-wrap gap-2"><button className="btn" onClick={start}>🔁 {t(n < all ? "Boshqacha gaplashib ko'rish" : 'Yana bir marta')}</button><button className="btn-ghost" onClick={onExit}>{t('Tugatish')}</button></div>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-sm text-ink/70">{t("Nima deysiz? Avval ovoz chiqarib ayting, keyin tanlang.")}</p>
          {answers.map((a) => <div key={a.text} className="flex gap-2 items-stretch"><button className="btn-ghost flex-1 !justify-start text-left" onClick={() => void answer(a)}><span><span lang={x.lang} className="font-semibold">{a.text}</span>{uz && <span className="block text-sm font-normal text-ink/70">{t(a.uz)}</span>}</span></button><SpeakBtn small slow={false} k={vk(me, a.text)} /></div>)}
          <div className="flex flex-wrap justify-center"><Listen key={at + past.length} lang={x.lang} label="Javobni aytish" onHeard={spoken} /></div>
          {miss !== undefined && <p role="status" className="text-sm text-red-700">{t('Telefon eshitgani')}: «{miss}». {t("Javoblardan biriga o'xshamadi. Tinglab, qayta ayting yoki bosib tanlang.")}</p>}
        </div>
      )}
    </div>
  );
}

export default function Talks() {
  const t = useT();
  const { read } = useApp();
  const [l, setL] = useState<Talk['lang']>(mainLang);
  const [x, setX] = useState<Talk>();
  if (x) return <Chat key={x.id} x={x} onExit={() => setX(undefined)} />;
  return (
    <div className="space-y-2">
      <SubTabs items={[['en', 'Ingliz tili'], ['ru', 'Rus tili']]} value={l} onChange={setL} />
      <p className="text-sm text-ink/70">{t("Suhbat javobingizga qarab boshqacha davom etadi. Har birida bir nechta yakun bor.")}</p>
      {talks[l].map((k) => <button key={k.id} className="card w-full text-left flex justify-between items-center gap-3" onClick={() => { setX(k); void say(k.voice, k.places[START].text); }}><span className="text-3xl">{k.pic}</span><span className="flex-1"><span className="text-gold font-bold mr-2">{k.level}</span><b>{t(k.title)}</b><span className="block text-sm text-ink/70">{t(k.about)}</span></span><span className="text-sm whitespace-nowrap" aria-label={t('Topilgan yakunlar')}>{found(k, read) === endings(k).length ? '🌟' : '🏁'} {found(k, read)}/{endings(k).length}</span></button>)}
    </div>
  );
}
