// Two phones of one family against the real server code (server/worker.js) on a throwaway database.
const { chromium } = require('playwright'), { DatabaseSync } = require('node:sqlite'); const BASE = process.env.BASE || 'http://localhost:4173/';
(async () => {
  const worker = (await import('../server/worker.js')).default, sql = new DatabaseSync(':memory:');
  const run = (q, a) => { const s = sql.prepare(q), v = a.map((x) => (x instanceof ArrayBuffer ? new Uint8Array(x) : x)); return { run: async () => ({ meta: { changes: Number(s.run(...v).changes) } }), first: async () => s.get(...v) ?? null }; };
  const env = { DB: { prepare: (q) => ({ ...(/\?/.test(q) ? {} : run(q, [])), bind: (...a) => run(q, a) }) } };
  const T = (n, ok, x = '') => { console.log(ok ? 'ok  ' : 'FAIL', n, ok ? '' : x); if (!ok) process.exitCode = 1; };
  const b = await chromium.launch(); const sent = []; let lose = false, offline = false;
  const phone = async () => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', (e) => T('page error', false, String(e)));
    await c.route('https://nuri-ilm-sync.*/**', async (r) => {
      if (offline) return r.abort();
      const q = r.request(), body = q.postDataBuffer(); if (body) sent.push(body);
      const a = await worker.fetch(new Request(q.url(), { method: q.method(), body: body ?? undefined }), env);
      if (lose && q.method() === 'PUT') { lose = false; return r.abort(); } // it arrived, but the phone never hears so
      await r.fulfill({ status: a.status, headers: Object.fromEntries(a.headers), body: Buffer.from(await a.arrayBuffer()) });
    });
    await p.goto(BASE); return p;
  };
  const room = async (p) => { await p.goto(BASE); await p.getByText('Birga', { exact: true }).click(); await p.getByRole('tab', { name: 'Ota-ona xonasi' }).click(); };
  const read = (p) => p.evaluate(() => ({ app: JSON.parse(localStorage['nuri-ilm-state-v1'] ?? '{}'), kid: JSON.parse(localStorage['nuri-ilm-kid-v1'] ?? '{}') }));
  const learn = async (p, app, kid) => { await p.evaluate(([a, k]) => { const f = (key, x) => { localStorage[key] = JSON.stringify({ ...JSON.parse(localStorage[key] ?? '{}'), ...x }); }; f('nuri-ilm-state-v1', a); f('nuri-ilm-kid-v1', k); }, [app, kid]); };
  const again = async (p) => { await room(p); await p.getByText('Hozir yangilash').click(); await p.getByText('Oxirgi yangilanish').waitFor(); await p.waitForTimeout(300); };
  const day = new Date().toLocaleDateString('sv-SE'), card = (id, due, reps) => ({ id, track: 'en', ease: 2.5, interval: 1, reps, due }), base = { letters: [], seen: {}, days: {} };

  const A = await phone(), B = await phone();
  await learn(A, { xp: 100, srs: { a: card('a', 5, 1) }, notes: { u1: 'maxfiy yozuv' } }, { ...base, stars: 10, days: { [day]: { sec: 60, stars: 10 } } });
  await learn(B, { xp: 30, srs: { b: card('b', 5, 1) } }, { ...base, stars: 4 });
  await room(A); T('nothing is sent before she turns it on', sent.length === 0);
  await A.getByText('Birinchi qurilma: kod yaratish').click(); await A.getByText('Oxirgi yangilanish').waitFor();
  const code = await A.locator('b.select-all').innerText(); T('family code', /^([0-9A-Z]{4}-){3}[0-9A-Z]{4}$/.test(code), code);
  await room(B); const type = async (x) => { await B.getByPlaceholder('XXXX').fill(x); await B.getByText('Ulash', { exact: true }).click(); };
  await type('0000-0000-0000-0000'); await B.getByRole('alert').waitFor(); T('a wrong code is refused', (await B.getByRole('alert').innerText()).includes('topilmadi'));
  await type(code.toLowerCase().replace(/-/g, ' ')); await B.getByText('Oxirgi yangilanish').waitFor(); await again(A);
  for (const p of [A, B]) { const s = await read(p); T('both phones have everything', s.app.xp === 130 && s.app.srs.a && s.app.srs.b && s.kid.stars === 14 && s.kid.days[day].sec === 60, JSON.stringify(s)); }
  T('the server sees no readable data', sent.length > 1 && sent.every((x) => !/xp|maxfiy|stars/.test(x.toString('latin1'))));

  // Both learn while apart, the answer to one push is lost, then all meet.
  let s = await read(A); await learn(A, { xp: s.app.xp + 5, miss: { a: 2 } }, { stars: 15 }); s = await read(B); await learn(B, { xp: s.app.xp + 7 }, { stars: 16 });
  lose = true; await room(A); await A.getByRole('alert').waitFor(); T('a lost answer is told', (await A.getByRole('alert').innerText()).includes('keyinroq'));
  await again(A); await again(B); await again(A); const x = await read(A), y = await read(B);
  T('nothing lost, nothing twice', x.app.xp === 142 && y.app.xp === 142 && x.kid.stars === 17 && y.kid.stars === 17 && y.app.miss.a === 2, `${x.app.xp} ${y.app.xp} ${x.kid.stars} ${y.kid.stars}`);
  const n = sent.length; await again(A); await again(B); T('nothing is sent when nothing changed', sent.length === n);

  offline = true; await learn(A, { xp: 150 }, {}); await room(A); await A.getByRole('alert').waitFor(); T('offline: progress stays', (await read(A)).app.xp === 150); offline = false;
  await again(A); await again(B); T('back online', (await read(B)).app.xp === 150);
  B.on('dialog', (d) => void d.accept()); await B.getByText('Uzish', { exact: true }).click(); await learn(B, { xp: 151 }, {}); await room(B); await type(code); await B.getByText('Oxirgi yangilanish').waitFor(); await again(A);
  T('leaving and coming back counts nothing twice', (await read(A)).app.xp === 151 && (await read(B)).app.xp === 151, (await read(A)).app.xp);
  await A.screenshot({ path: 'shots/sync.png', fullPage: true }); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
