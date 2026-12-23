import { useSyncExternalStore } from 'react';
import type { AppState } from '../types';
import { APP_KEY, appChanged, fresh as freshApp, getState, reloadApp } from './store';
import { fresh as freshKid, kid, KID_KEY, kidChanged, reloadKid, type KidState } from './kidStore';
import { joinApp, joinKid, same } from './join';
import { merge } from './merge';

/** The family's store (server/worker.js). Not a secret: without a family code it gives nothing, and what it holds is encrypted here first. */
const STORE = 'https://nuri-ilm-sync.khumoyunkhojiev.workers.dev';
const KEY = 'nuri-ilm-sync-v1', EVERY = 3 * 60e3;

interface Both { app: AppState; kid: KidState }
interface Doc extends Both { by: Record<string, string> } // device -> its last push that arrived
interface Save {
  on: boolean; code: string; id: string; key: string; dev: string; v: number; at: number;
  base?: Both;                      // what this device and the shared copy both had at the last sync
  sent?: { n: string; base: Both }; // a push whose answer has not come: if it did arrive, the next sync starts from here and adds nothing twice
}
export type SyncError = 'net' | 'code' | 'full' | 'old';
class Fail extends Error { constructor(public why: SyncError) { super(why); } }

const load = (): Save | undefined => { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return s?.id && s.key ? s : undefined; } catch { return undefined; } };
const put = (key: string, x: unknown) => { try { localStorage.setItem(key, JSON.stringify(x)); } catch { throw new Fail('full'); } };
const known = (x: Partial<Both>): Both => ({ app: merge(freshApp(), x.app), kid: merge(freshKid(), x.kid) });
const now = (): Both => ({ app: getState(), kid: kid() });
const join = (b: Both, l: Both, r: Both): Both => ({ app: joinApp(b.app, l.app, r.app), kid: joinKid(b.kid, l.kid, r.kid) });

// ---- What the screen shows ----
export interface Status { on: boolean; code: string; at: number; busy: boolean; err?: SyncError }
const look = (busy = false, err?: SyncError): Status => { const s = load(); return { on: !!s?.on, code: s?.code ?? '', at: s?.at ?? 0, busy, err }; };
let status = look();
const subs = new Set<() => void>();
const show = (busy: boolean, err?: SyncError) => { status = look(busy, err); subs.forEach((f) => f()); };
export const useSync = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => status);

// ---- Family code: 80 random bits, easy to read out and type ----
const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const newCode = () => [...crypto.getRandomValues(new Uint8Array(16))].map((x) => ABC[x % 32]).join('').replace(/(.{4})(?=.)/g, '$1-');
const clean = (s: string) => s.toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-Z]/g, '');
const hex = (a: Uint8Array) => [...a].map((x) => x.toString(16).padStart(2, '0')).join('');
/** The code gives the address of the shared copy and the key that opens it. The key never leaves the device. */
async function keys(code: string) {
  const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', salt: new TextEncoder().encode('nuri-ilm'), iterations: 300000 }, raw, 512));
  return { id: hex(bits.slice(0, 16)), key: hex(bits.slice(32)) };
}
const aes = (key: string) => crypto.subtle.importKey('raw', new Uint8Array(key.match(/../g)!.map((x) => parseInt(x, 16))), 'AES-GCM', false, ['encrypt', 'decrypt']);
const zip = (data: BlobPart, how: GenericTransformStream) => new Response(new Blob([data]).stream().pipeThrough(how));
async function seal(key: string, doc: Doc): Promise<Blob> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return new Blob([iv, await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(key), await zip(JSON.stringify(doc), new CompressionStream('gzip')).arrayBuffer())]);
}
async function unseal(key: string, b: ArrayBuffer): Promise<Doc> {
  try { return await zip(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, await aes(key), b.slice(12)), new DecompressionStream('gzip')).json(); } catch { throw new Fail('code'); }
}
async function api(path: string, init?: RequestInit) {
  const r = await fetch(`${STORE}/${path}`, { ...init, cache: 'no-store', signal: AbortSignal.timeout(20e3) }).catch(() => { throw new Fail('net'); });
  if (r.status === 507) throw new Fail('full');
  if (!r.ok && r.status !== 404 && r.status !== 409) throw new Fail('net');
  return r;
}

/** Everything or nothing: half a write would look like deleted progress at the next sync. */
function adopt(s: Save, start: Both, doc: Both) {
  const base = known(doc), next = join(start, now(), base), old = [APP_KEY, KID_KEY, KEY].map((k) => [k, localStorage.getItem(k)] as const);
  try { put(APP_KEY, next.app); put(KID_KEY, next.kid); put(KEY, { ...s, base, sent: undefined, at: Date.now() }); }
  catch (e) { for (const [k] of old) localStorage.removeItem(k); for (const [k, v] of old) if (v !== null) localStorage.setItem(k, v); throw e; }
  reloadApp(); reloadKid();
}

async function pull(): Promise<void> {
  for (let turn = 0; turn < 6; turn++) { // another device wrote first: join again
    const s = load();
    if (!s?.on) return;
    const start = now(), quiet = !!s.base && !s.sent && same(start, s.base);
    const got = await api(`${s.id}${quiet ? `?have=${s.v}` : ''}`);
    if (got.status === 204) { put(KEY, { ...s, at: Date.now() }); return; }
    let doc: Doc = { ...start, by: {} };
    const v = got.status === 404 ? 0 : Number(got.headers.get('x-version'));
    if (v) {
      const cloud = await unseal(s.key, await got.arrayBuffer()), r = known(cloud);
      if (s.sent && cloud.by[s.dev] === s.sent.n) { s.base = s.sent.base; s.sent = undefined; }
      const from = { ...cloud, app: { ...cloud.app, ...r.app }, kid: { ...cloud.kid, ...r.kid } };
      doc = { ...from, ...join(known(s.base ?? {}), start, from) };
      if (same(doc, from)) { if (load()?.id === s.id) adopt({ ...s, v }, start, doc); return; }
    }
    const n = hex(crypto.getRandomValues(new Uint8Array(8)));
    doc = { ...doc, by: { ...doc.by, [s.dev]: n } };
    put(KEY, { ...s, sent: { n, base: start } });
    const res = await api(`${s.id}?was=${v}`, { method: 'PUT', body: await seal(s.key, doc) });
    if (res.status === 409) continue;
    if (!res.ok) throw new Fail('net');
    if (load()?.id === s.id) adopt({ ...s, on: !!load()?.on, v: v + 1 }, start, doc);
    return;
  }
  throw new Fail('net');
}

/** One sync at a time, also when the app is open in two tabs. */
let going: Promise<void> | undefined;
export function sync(): Promise<void> {
  if (!load()?.on) return Promise.resolve();
  return going ??= (async () => {
    show(true);
    try { await navigator.locks.request(KEY, pull); show(false); }
    catch (e) { show(false, e instanceof Fail ? e.why : 'net'); }
    finally { going = undefined; }
  })();
}

export const canSync = () => !!(globalThis.crypto?.subtle && navigator.locks && window.CompressionStream && AbortSignal.timeout);
async function connect(code: string, must: boolean) {
  await going;
  show(true);
  try {
    const k = await keys(clean(code)), old = load();
    if (must && (await api(k.id)).status === 404) throw new Fail('code');
    // The same family again: go on from the last sync, so that nothing is counted twice.
    put(KEY, old?.id === k.id ? { ...old, on: true } : { on: true, code, ...k, dev: hex(crypto.getRandomValues(new Uint8Array(4))), v: 0, at: 0 });
  } catch (e) { show(false, e instanceof Fail ? e.why : 'net'); return; }
  await sync();
}
export const startFamily = () => connect(newCode(), false);
export const joinFamily = (code: string) => connect(clean(code).replace(/(.{4})(?=.)/g, '$1-'), true);
export function leaveFamily() { const s = load(); if (s) put(KEY, { ...s, on: false }); show(false); }

// Sync when the app is opened, left, or back online, and every few minutes while something changes.
let timer = 0;
const later = () => { if (!timer && status.on) timer = window.setTimeout(() => { timer = 0; void sync(); }, EVERY); };
appChanged(later); kidChanged(later);
document.addEventListener('visibilitychange', () => void sync());
window.addEventListener('online', () => void sync());
window.addEventListener('storage', (e) => { if (e.key === KEY) show(status.busy, status.err); });
void sync();
