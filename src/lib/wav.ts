export const RATE = 24000; // enough for the hiss of س ص ث, and small to send
const PAD = 0.15 * RATE; // soft letters (ه ح ف) begin quietly: leave some air around the loud part
/** Cuts the silence before and after the voice and brings it to an even loudness. Null when nothing was said. */
export function trim(x: Float32Array): Float32Array | null {
  const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  if (peak < 0.02) return null;
  const loud = (v: number) => Math.abs(v) > peak * 0.04;
  let from = x.findIndex(loud), to = x.length - 1;
  while (!loud(x[to])) to--;
  from = Math.max(0, from - PAD); to = Math.min(x.length, to + PAD);
  return x.slice(from, to).map((v) => (v / peak) * 0.9);
}
/** Plain WAV: every phone plays it, while the format a phone records in may not play on another one. */
export function wav(x: Float32Array): Blob {
  const b = new DataView(new ArrayBuffer(44 + x.length * 2)), str = (at: number, s: string) => [...s].forEach((c, i) => b.setUint8(at + i, c.charCodeAt(0)));
  str(0, 'RIFF'); b.setUint32(4, 36 + x.length * 2, true); str(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); str(36, 'data'); b.setUint32(40, x.length * 2, true);
  x.forEach((v, i) => b.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, v)) * 32767), true));
  return new Blob([b], { type: 'audio/wav' });
}
