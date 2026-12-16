import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Dialogue } from '../types';
import type { LangConfig } from './langConfigs';
import { speak } from '../lib/audio';
import { addXp, addCard, useApp } from '../lib/store';
import { Page, SubTabs, SpeakBtn, BookmarkBtn, useT } from './ui';
import TileBuilder from './TileBuilder';

type V = 'path' | 'grammar' | 'dialogs' | 'vocab' | 'extra';

function Roleplay({ d, lang }: { d: Dialogue; lang: LangConfig['lang'] }) {
  const t = useT();
  const roles = Array.from(new Set(d.lines.map((l) => l.speaker)));
  const [me, setMe] = useState(roles[0]);
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(false);
  const line = d.lines[step];
  const mine = line.speaker === me;
  const next = () => {
    if (step + 1 >= d.lines.length) { addXp(10); confetti({ particleCount: 80, spread: 70 }); setStep(0); setShown(false); return; }
    const n = d.lines[step + 1];
    setStep(step + 1); setShown(false);
    if (n.speaker !== me) speak(n.text, lang, 0.9);
  };
  return (
    <div className="space-y-2 bg-emerald-soft rounded-xl p-3">
      <div className="flex gap-2 items-center text-sm">{t('Sizning rolingiz')}:
        {roles.map((r) => <button key={r} className={`chip ${r === me ? 'chip-on' : ''}`} onClick={() => { setMe(r); setStep(0); setShown(false); }}>{r}</button>)}
      </div>
      <p className="text-sm text-ink/70">{line.speaker} ({step + 1}/{d.lines.length})</p>
      {mine && !shown ? (
        <div>
          <p className="font-medium">{t('Sizning navbatingiz. Uzbekcha:')} {t(line.uz)}</p>
          <button className="btn-ghost mt-2" onClick={() => setShown(true)}>{t("Javobni ko'rsatish")}</button>
        </div>
      ) : (
        <div>
          <p className="text-lg font-semibold">{line.text}</p>
          <p className="text-sm">{t(line.uz)} · <i>{t(line.phon)}</i></p>
          <SpeakBtn onPlay={(s) => speak(line.text, lang, s ? 0.7 : 1)} />
        </div>
      )}
      <button className="btn" onClick={next}>{step + 1 >= d.lines.length ? t('Tugatish (+10 XP)') : t('Keyingi')}</button>
    </div>
  );
}

export default function LangHub({ cfg }: { cfg: LangConfig }) {
  const t = useT();
  const { srs } = useApp();
  const [v, setV] = useState<V>('path');
  const [gi, setGi] = useState(0);
  const [bi, setBi] = useState(0);
  const [di, setDi] = useState(0);
  const [role, setRole] = useState(false);
  const [deck, setDeck] = useState(cfg.decks[0].id);
  const items: [V, string][] = [['path', "Yo'l"], ['grammar', 'Grammatika'], ['dialogs', 'Dialoglar'], ['vocab', "Lug'at"]];
  if (cfg.extra) items.splice(1, 0, ['extra', cfg.extra.label]);
  const g = cfg.grammar[gi];
  const dlg = cfg.dialogues[di];
  const words = cfg.words.filter((w) => w.deck === deck);

  return (
    <Page title={cfg.title} sub={cfg.sub}>
      <SubTabs<V> items={items} value={v} onChange={setV} />
      {v === 'path' && (
        <div className="space-y-3">
          {cfg.path.map((p) => (
            <div key={p.level} className="card">
              <h2 className="font-bold"><span className="text-gold mr-2">{p.level}</span>{t(p.title)}</h2>
              <ul className="list-disc pl-5 text-sm mt-1">{p.goals.map((x) => <li key={x}>{t(x)}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {v === 'extra' && cfg.extra?.node}
      {v === 'grammar' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {cfg.grammar.map((x, i) => <button key={x.id} className={`chip ${i === gi ? 'chip-on' : ''}`} onClick={() => { setGi(i); setBi(0); }}>{x.level} · {t(x.title)}</button>)}
          </div>
          <div className="card space-y-2">
            <h2 className="font-bold text-lg">{t(g.title)}</h2>
            {g.body.map((p, i) => <p key={i}>{t(p)}</p>)}
            <ul className="divide-y text-sm">
              {g.examples.map((e) => (
                <li key={e.src} className="py-1 flex items-center justify-between gap-2"><span><b>{e.src}</b><br /><span className="text-ink/70">{t(e.uz)}</span></span><SpeakBtn small onPlay={(s) => speak(e.src, cfg.lang, s ? 0.7 : 1)} /></li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="font-bold mb-2">{t('Gap tuzing')} ({bi + 1}/{g.builders.length})</h3>
            <TileBuilder key={g.id + bi} task={g.builders[bi]} onResult={(ok) => ok && addXp(5)} />
            <div className="flex gap-2 mt-3">
              <button className="btn-ghost" disabled={bi === 0} onClick={() => setBi(bi - 1)}>{t('Oldingi')}</button>
              <button className="btn-ghost" disabled={bi + 1 >= g.builders.length} onClick={() => setBi(bi + 1)}>{t('Keyingi')}</button>
            </div>
          </div>
        </div>
      )}
      {v === 'dialogs' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {cfg.dialogues.map((x, i) => <button key={x.id} className={`chip ${i === di ? 'chip-on' : ''}`} onClick={() => { setDi(i); setRole(false); }}>{x.emoji} {t(x.title)}</button>)}
          </div>
          <div className="flex gap-2">
            <button className={`chip ${!role ? 'chip-on' : ''}`} onClick={() => setRole(false)}>{t("O'qish")}</button>
            <button className={`chip ${role ? 'chip-on' : ''}`} onClick={() => setRole(true)}>{t('Rolli mashq')}</button>
          </div>
          {role ? <Roleplay key={dlg.id} d={dlg} lang={cfg.lang} /> : (
            <div className="card divide-y">
              {dlg.lines.map((l, i) => (
                <div key={i} className="py-2 flex items-start justify-between gap-2">
                  <div><span className="text-xs text-gold font-semibold">{l.speaker}</span>
                    <p className="font-semibold">{l.text}</p><p className="text-sm">{t(l.uz)}</p><p className="text-sm text-ink/60 italic">{t(l.phon)}</p></div>
                  <SpeakBtn small onPlay={(s) => { speak(l.text, cfg.lang, s ? 0.7 : 1); addXp(1); }} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {v === 'vocab' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">{cfg.decks.map((d) => <button key={d.id} className={`chip ${d.id === deck ? 'chip-on' : ''}`} onClick={() => setDeck(d.id)}>{d.emoji} {t(d.title)}</button>)}</div>
          {words.map((w) => (
            <div key={w.id} className="card flex items-start justify-between gap-2">
              <div>
                <div className="text-lg font-bold">{w.term} <span className="text-sm font-normal text-ink/60">[{t(w.phon)}]</span></div>
                <div>{t(w.uz)}</div>
                <div className="text-sm text-ink/70">{w.example} — {t(w.exampleUz)}</div>
              </div>
              <div className="flex flex-col items-end">
                <span className="flex"><BookmarkBtn id={w.id} /><SpeakBtn small onPlay={(s) => speak(w.term, cfg.lang, s ? 0.7 : 1)} /></span>
                <button className="text-sm text-emerald underline mt-1" disabled={!!srs[w.id]} onClick={() => addCard({ id: w.id, track: cfg.track })}>{srs[w.id] ? <CheckCircle2 size={16} /> : t("Takrorlashga")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Page>
  );
}
