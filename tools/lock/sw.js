// The public website holds only locked files. This opens them on a phone where somebody has logged in; everybody else gets the login page.
importScripts('./lock.js', './range.js');
const BOX = 'nuri-ilm-box-v1'; // locked files of the app, as they came
const AUDIO = 'nuri-ilm-audio-v2'; // opened voices; the app fills it too when a parent saves them
const QURAN = 'nuri-ilm-quran-v1', QURAN_HOSTS = ['cdn.islamic.network', 'audio.qurancdn.com'];
const OPEN = ['index.html', 'manifest.json', 'lock.js', 'range.js', 'sw.js'], here = (p) => new URL(p, self.registration.scope).href; // icons too
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', mp3: 'audio/mpeg', woff2: 'font/woff2', woff: 'font/woff', svg: 'image/svg+xml', png: 'image/png' };
const LOGIN = [...OPEN.filter((x) => x !== 'sw.js'), 'icons/icon.svg'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(BOX).then((c) => c.addAll(LOGIN.map((x) => new Request(here(x), { cache: 'no-cache' })))).catch(() => undefined).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('nuri-ilm-shell')) await caches.delete(k); // the unlocked app of before
  const inside = await getKey().catch(() => undefined);
  for (const k of await caches.keys()) if (k.startsWith('nuri-ilm-audio') && !(inside && k === AUDIO)) await caches.delete(k);
  await self.clients.claim();
})()); });

let mine, lock, map, next; // this phone's key, the version that is open, which locked file holds what, and the newest version seen
/** A file of the site: from the phone if it is there, else from the internet. `fresh`: the internet first. */
async function box(path, fresh) {
  const c = await caches.open(BOX), url = here(path), hit = fresh ? undefined : await c.match(url);
  if (hit) return hit;
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw Error(`${path}: ${r.status}`);
  await c.put(url, r.clone()).catch(() => undefined); // a full phone still shows the page
  return r;
}
const bytes = async (id) => new Uint8Array(await unseal(mine.key, new Uint8Array(await (await box(`x/${id}.bin`)).arrayBuffer())));
const readMap = async (l) => JSON.parse(new TextDecoder().decode(await bytes(l.index)));
/** Closes this phone. */
async function forget() {
  mine = lock = map = next = undefined; await dropKey();
  for (const k of await caches.keys()) if (k.startsWith('nuri-ilm-audio')) await caches.delete(k);
}
/** Ready to open files? `fresh`: ask first whether there is a new password or a newer version. The version that is complete on the phone is the one that opens; a newer one is fetched behind it (keep). */
async function unlock(fresh) {
  mine = await getKey().catch(() => undefined);
  if (!mine) { lock = map = undefined; return false; }
  if (map && !fresh) return true;
  const saved = await (await caches.open(BOX)).match(here('lock.json')).then((r) => r?.json()).catch(() => undefined);
  const had = saved?.id === mine.id ? saved : undefined; // one of an older password says nothing about this key
  const net = () => fetch(here('lock.json'), { cache: 'no-store' }).then((r) => { if (!r.ok) throw Error('net'); return r.json(); });
  next = !had ? await net() : fresh ? await Promise.race([net(), new Promise((_, no) => setTimeout(() => no(Error('slow')), 4000))]).catch(() => had) : had;
  if (next.id !== mine.id) { await forget(); return false; }
  const use = had ?? next;
  if (!map || lock.index !== use.index) { map = await readMap(use); lock = use; }
  return true;
}
async function file(path) {
  const id = map[path];
  return id ? new Response(await bytes(id), { headers: { 'Content-Type': TYPE[path.split('.').pop()] ?? 'application/octet-stream', 'Cache-Control': 'no-store' } }) : new Response('', { status: 404 });
}
/** Brings the newest version except the voices, so that the app opens without internet. Only when all of it has arrived does it replace the old one. */
let busy;
const keep = () => (busy ??= (async () => {
  const l = next, m = await readMap(l), c = await caches.open(BOX), want = new Set([l.index, ...Object.entries(m).filter(([p]) => !p.startsWith('audio/') && p !== 'source.tar.gz').map(([, id]) => id)]);
  for (const id of want) { await box(`x/${id}.bin`); if (!await c.match(here(`x/${id}.bin`))) throw Error('no room'); }
  await c.put(here('lock.json'), new Response(JSON.stringify(l)));
  for (const r of await c.keys()) { const id = /\/x\/(\w+)\.bin$/.exec(r.url)?.[1]; if (id && !want.has(id) && id !== lock?.index && !Object.values(map ?? {}).includes(id)) await c.delete(r); } // the open page may still need its own version
})().catch(() => undefined).finally(() => { busy = undefined; }));

self.addEventListener('message', (e) => { if (e.data === 'logout') e.waitUntil((async () => {
  try { await forget(); e.ports[0]?.postMessage('ok'); } catch { e.ports[0]?.postMessage('fail'); return; }
  for (const c of await self.clients.matchAll()) await c.navigate(c.url).catch(() => undefined); // the other tabs too
})()); });
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url), ranged = req.headers.has('range');
  if (req.method !== 'GET') return;
  if (QURAN_HOSTS.includes(url.host)) {
    e.respondWith(caches.open(QURAN).then((c) => c.match(url.href)).then((hit) => (!hit ? fetch(req) : hit.type !== 'opaque' && ranged ? rangeResponse(req, hit) : hit)));
    return;
  }
  const root = new URL(self.registration.scope);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const path = url.pathname.slice(root.pathname.length);
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const login = () => box('index.html', true).catch(() => box('index.html'));
      try { if (!await unlock(true)) return await login(); const page = await file('index.html'); e.waitUntil(keep()); return page; } catch { return login(); }
    })());
    return;
  }
  if (path === 'lock.json' || path.startsWith('x/')) return;
  if (path === 'manifest.json' || path.startsWith('icons/') || OPEN.includes(path)) { e.respondWith(box(path, true).catch(() => box(path)).catch(() => Response.error())); return; }
  e.respondWith((async () => {
    try {
      if (!await unlock()) return new Response('', { status: 401 });
      if (!path.endsWith('.mp3')) return await file(path);
      const c = await caches.open(AUDIO), key = here(path);
      const id = map[path]; if (!id) return new Response('', { status: 404 });
      let r = await c.match(key);
      if (r?.headers.get('X-Id') !== id) { // a voice is kept opened, once: not in the box as well. One that was remade has another id
        const net = await fetch(here(`x/${id}.bin`), { cache: 'no-store' }); if (!net.ok) return Response.error();
        r = new Response(await unseal(mine.key, new Uint8Array(await net.arrayBuffer())), { headers: { 'Content-Type': 'audio/mpeg', 'X-Id': id } });
        await c.put(key, r.clone()).catch(() => undefined);
      }
      return ranged ? rangeResponse(req, r) : r;
    } catch { return Response.error(); }
  })());
});
