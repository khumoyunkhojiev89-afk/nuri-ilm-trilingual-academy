import type { Lang } from '../data/kids';

/** Lily and Misha, drawn, so they look the same on every phone. The mouth moves while any sound plays (see .hero-mouth in index.css). */
export function Hero({ who, sleep, size = '1em' }: { who: Lang; sleep?: boolean; size?: string }) {
  const lily = who === 'en';
  const fur = lily ? '#fff7f2' : '#b9793f', line = lily ? '#c98f86' : '#6b3f1c', soft = lily ? '#fbcfe8' : '#e8bf92';
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={lily ? 'Lily' : 'Misha'} className="hero inline-block align-[-.12em]">
      <g stroke={line} strokeWidth="2" strokeLinejoin="round">
        {lily ? <>
          <g className="hero-ear"><path d="M34 40C22 20 24 3 33 4s13 18 11 34Z" fill={fur} /><path d="M35 33c-6-12-5-22-2-22s7 10 6 21Z" fill={soft} stroke="none" /></g>
          <path d="M66 40C78 20 76 3 67 4s-13 18-11 34Z" fill={fur} /><path d="M65 33c6-12 5-22 2-22s-7 10-6 21Z" fill={soft} stroke="none" />
        </> : <>
          <circle cx="24" cy="32" r="13" fill={fur} /><circle cx="24" cy="32" r="6" fill={soft} stroke="none" />
          <circle cx="76" cy="32" r="13" fill={fur} /><circle cx="76" cy="32" r="6" fill={soft} stroke="none" />
        </>}
        <ellipse cx="50" cy="60" rx="35" ry="31" fill={fur} />
      </g>
      {!lily && <ellipse cx="50" cy="71" rx="17" ry="13" fill={soft} />}
      <circle cx="24" cy="68" r="6" fill="#fb7185" opacity=".45" /><circle cx="76" cy="68" r="6" fill="#fb7185" opacity=".45" />
      {sleep ? <g fill="none" stroke="#23302D" strokeWidth="3" strokeLinecap="round"><path d="M31 56q6 5 12 0M57 56q6 5 12 0" /></g>
        : <g className="hero-eyes"><ellipse cx="37" cy="55" rx="5" ry="6.5" fill="#23302D" /><ellipse cx="63" cy="55" rx="5" ry="6.5" fill="#23302D" /><circle cx="39" cy="52.5" r="1.8" fill="#fff" /><circle cx="65" cy="52.5" r="1.8" fill="#fff" /></g>}
      <path d="M45.500 64h9L50 68.500Z" fill={lily ? '#ec4899' : '#3b2010'} />
      <path className="hero-smile" d="M42 71q8 8 16 0" fill="none" stroke="#23302D" strokeWidth="2.500" strokeLinecap="round" />
      <ellipse className="hero-mouth" cx="50" cy="76" rx="6" ry="5" fill="#9f1239" />
      {lily ? <><circle cx="73" cy="38" r="3" fill="#facc15" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={73 + 5 * Math.cos((a * Math.PI) / 180)} cy={38 + 5 * Math.sin((a * Math.PI) / 180)} r="3.200" fill="#f472b6" />)}</>
        : <path d="M36 91q14 7 28 0l-3 8q-11 3-22 0Z" fill="#0ea5e9" />}
    </svg>
  );
}
/** An emoji, or the drawn hero in its place. */
export const Emo = ({ p, sleep }: { p: string; sleep?: boolean }) => (p === '🐰' || p === '🐻' ? <Hero who={p === '🐰' ? 'en' : 'ru'} sleep={sleep} /> : <>{p}</>);
export const split = (s: string) => Array.from(new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(s), (x) => x.segment);
export const Emos = ({ s }: { s: string }) => <>{split(s).map((p, i) => <Emo key={i} p={p} />)}</>;
