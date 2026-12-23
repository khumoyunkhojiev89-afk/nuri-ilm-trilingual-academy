import { useSyncExternalStore } from 'react';
import { harakat, letters } from '../data/arabicData';
import { playUrl } from './audio';
import { deletePrompt, getPrompt, promptIds, savePrompt } from './recorder';
import { RATE, trim, wav } from './wav';

// The Arabic letters in the voice of a real teacher. Until a letter is recorded, lessons use the reciter's words, as before.
const VOWELS = ['fatha', 'kasra', 'damma'] as const;
export interface Sound { id: string; show: string; ask: string }
export const nameId = (c: string) => 'ar:' + c;
export const vowelId = (c: string, v: string) => `ar:${c}:${v}`;
/** The letter with a vowel sign; a vowelled alif is written with hamza. */
export const withVowel = (c: string, v: string) => (c !== 'ا' ? c : v === 'kasra' ? 'إ' : 'أ') + harakat.find((h) => h.id === v)!.mark;
export const nameSounds: Sound[] = letters.map((l) => ({ id: nameId(l.char), show: l.char, ask: l.name }));
export const vowelSounds: Sound[] = letters.flatMap((l) => VOWELS.map((v) => ({ id: vowelId(l.char, v), show: withVowel(l.char, v), ask: `${l.name}, ${v}` })));
const IDS = new Set([...nameSounds, ...vowelSounds].map((x) => x.id));
export const isTeacher = (id: string) => id.startsWith('ar:');

let have: ReadonlySet<string> = new Set();
const subs = new Set<() => void>();
const load = () => promptIds().then((ids) => { have = new Set(ids.filter((id) => IDS.has(id))); subs.forEach((f) => f()); });
void load();
/** The sounds that are recorded on this device. */
export const useTeacher = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => have);
export const hasSound = (id: string) => have.has(id);

/** Undefined: not recorded. False: another sound or screen interrupted it. */
export async function playTeacher(id: string): Promise<boolean | undefined> {
  const b = have.has(id) ? await getPrompt(id) : undefined;
  if (!b) return undefined;
  const u = URL.createObjectURL(b), ok = await playUrl(u);
  URL.revokeObjectURL(u);
  return ok;
}
/** Cleans and keeps one recording. False: no voice in it. */
export async function keep(id: string, b: Blob): Promise<boolean> {
  const x = trim((await new OfflineAudioContext(1, 1, RATE).decodeAudioData(await b.arrayBuffer())).getChannelData(0));
  if (!x) return false;
  await savePrompt(id, wav(x)); await load();
  return true;
}
export const drop = (id: string) => deletePrompt(id).then(load);

const dataUrl = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error); r.readAsDataURL(b); });
/** All recordings in one file. Plain text, because phones refuse to share other kinds. */
export async function pack(): Promise<File> {
  const clips: Record<string, string> = {};
  for (const id of have) { const b = await getPrompt(id); if (b) clips[id] = await dataUrl(b); }
  return new File([JSON.stringify({ nuriLetters: 1, clips })], 'nuri-ilm-ustoz-ovozi.txt', { type: 'text/plain' });
}
/** Takes recordings from a teacher's file. Returns how many came in; 0 when it is some other file. */
export async function unpack(text: string): Promise<number> {
  let clips: unknown;
  try { const d = JSON.parse(text); clips = d?.nuriLetters === 1 && d.clips; } catch { return 0; }
  if (typeof clips !== 'object' || !clips) return 0;
  let n = 0;
  for (const [id, u] of Object.entries(clips)) {
    if (!IDS.has(id) || typeof u !== 'string' || !/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(u)) continue;
    const raw = atob(u.slice(u.indexOf(',') + 1));
    await savePrompt(id, new Blob([Uint8Array.from(raw, (c) => c.charCodeAt(0))], { type: 'audio/wav' })); n++;
  }
  await load();
  return n;
}
