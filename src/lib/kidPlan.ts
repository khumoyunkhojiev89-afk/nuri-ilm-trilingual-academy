/** Days until a word comes back, by memory box. */
const GAPS = [1, 3, 7, 14, 30, 60];
export interface Due { b: number; d: string }
export const after = (day: string, n: number) => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d + n).toLocaleDateString('sv-SE'); };
/** A word climbs at most one box a day; a miss brings it back tomorrow. */
export function step(x: Due | undefined, ok: boolean, today: string): Due {
  if (!ok) return { b: 0, d: after(today, 1) };
  if (x && x.d > today) return x;
  const b = Math.min((x?.b ?? 0) + 1, GAPS.length);
  return { b, d: after(today, GAPS[b - 1]) };
}
