/** Takes from `d` only the fields that have the same type as in `base`, so a damaged save or backup can not break the app. */
export function merge<T extends object>(base: T, d: unknown): T {
  const out = { ...base }, from = (typeof d === 'object' && d !== null ? d : {}) as Partial<T>;
  for (const k of Object.keys(base) as (keyof T)[]) {
    const v = from[k];
    if (v != null && typeof v === typeof base[k] && Array.isArray(v) === Array.isArray(base[k])) out[k] = v as T[keyof T];
  }
  return out;
}
