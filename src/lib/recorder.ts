import { stopAll } from './audio';
// Microphone recordings stay on this device (IndexedDB). Nothing is uploaded.
const open = () => new Promise<IDBDatabase>((ok, no) => {
  const r = indexedDB.open('nuri-ilm-voices', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('prompts');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
async function tx<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((ok, no) => { const r = f(db.transaction('prompts', mode).objectStore('prompts')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
}
export const savePrompt = (id: string, b: Blob) => tx('readwrite', (s) => s.put(b, id));
export const deletePrompt = (id: string) => tx('readwrite', (s) => s.delete(id));
export const getPrompt = (id: string) => tx<Blob | undefined>('readonly', (s) => s.get(id)).catch(() => undefined);
export const promptIds = () => tx('readonly', (s) => s.getAllKeys()).then((k) => k.map(String)).catch(() => [] as string[]);

let live: MediaStream | undefined, turn = 0;
/** Turns the microphone off, also when the permission question is still open. */
export function cancelRecord() { turn++; live?.getTracks().forEach((t) => t.stop()); live = undefined; }

/** True when she only moved on before the microphone opened: that is no microphone problem. */
export const cancelled = (e: unknown) => e instanceof Error && e.message === 'cancelled';

/** Starts recording; call the returned function to stop and get the sound. Throws when there is no microphone or permission. */
export async function record(audio: MediaTrackConstraints | true = true): Promise<() => Promise<Blob>> {
  cancelRecord(); stopAll();
  const me = turn;
  const stream = await navigator.mediaDevices.getUserMedia({ audio });
  if (me !== turn) { stream.getTracks().forEach((t) => t.stop()); throw new Error('cancelled'); }
  live = stream;
  const m = new MediaRecorder(stream);
  const parts: Blob[] = [];
  m.ondataavailable = (e) => parts.push(e.data);
  const done = new Promise<Blob>((ok) => { m.onstop = () => ok(new Blob(parts, { type: m.mimeType })); });
  m.start();
  return () => { if (m.state !== 'inactive') m.stop(); cancelRecord(); return done; };
}
