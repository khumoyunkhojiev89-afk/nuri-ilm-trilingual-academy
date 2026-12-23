const SHELL = 'nuri-ilm-shell-v6';
const AUDIO = 'nuri-ilm-audio-v2'; // raise the number after remaking an existing clip: phones keep the old take otherwise
const QURAN = 'nuri-ilm-quran-v1'; // filled only when the user presses "save"
const QURAN_HOSTS = ['cdn.islamic.network', 'audio.qurancdn.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    fetch('./precache.json', { cache: 'no-cache' })
      .then((r) => r.json())
      .then((list) => caches.open(SHELL).then((c) => c.addAll(list.map((u) => new Request(u, { cache: 'no-cache' })))))
      .catch(() => {}) // dev server has no precache.json: runtime caching still works
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SHELL && k !== AUDIO && k !== QURAN).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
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
  if (req.method === 'GET' && QURAN_HOSTS.includes(url.host)) {
    e.respondWith(caches.open(QURAN).then((c) => c.match(url.href)).then((hit) => (!hit ? fetch(req) : hit.type !== 'opaque' && req.headers.has('range') ? rangeResponse(req, hit) : hit)));
    return;
  }
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') { // newest version first (GitHub Pages lets browsers keep a page 10 minutes), so updates reach every phone; the saved page when offline or slow
    e.respondWith(
      Promise.race([fetch(req.url, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 4000))])
        .then((res) => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(SHELL).then((c) => c.put('./', copy))); } return res; })
        .catch(async () => (await caches.match('./')) || (await caches.match('./index.html')) || fetch(req)),
    );
    return;
  }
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
        return Response.error();
      }
    })(),
  );
});
