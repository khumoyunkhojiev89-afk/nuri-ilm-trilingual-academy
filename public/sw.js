const SHELL = 'nuri-ilm-shell-v2';
const AUDIO = 'nuri-ilm-audio-v1';

self.addEventListener('install', (e) => {
  e.waitUntil(
    fetch('./precache.json', { cache: 'no-cache' })
      .then((r) => r.json())
      .then((list) => caches.open(SHELL).then((c) => c.addAll(list)))
      .catch(() => {}) // dev server has no precache.json: runtime caching still works
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SHELL && k !== AUDIO).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

// Safari/Chrome request audio with Range headers: answer them from the cached full file.
async function rangeResponse(req, full) {
  const buf = await full.arrayBuffer();
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  const start = m ? Number(m[1]) : 0;
  const end = m && m[2] ? Number(m[2]) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': full.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' },
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const isAudio = /\.mp3$/.test(url.pathname);
  e.respondWith(
    (async () => {
      const key = isAudio ? new Request(url.href) : req; // ignore Range header when matching
      const cache = await caches.open(isAudio ? AUDIO : SHELL);
      const hit = (await cache.match(key, { ignoreSearch: !isAudio })) || (!isAudio && (await caches.match(req)));
      if (hit) return isAudio && req.headers.has('range') ? rangeResponse(req, hit) : hit;
      try {
        const res = await fetch(isAudio ? new Request(url.href) : req);
        if (res.ok && res.status === 200) cache.put(key, res.clone());
        return isAudio && req.headers.has('range') && res.ok ? rangeResponse(req, res) : res;
      } catch {
        if (req.mode === 'navigate') return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error();
        return Response.error();
      }
    })(),
  );
});
