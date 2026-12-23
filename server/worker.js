// The shared copy of each family's progress: Cloudflare Worker + D1, both free. It sees only encrypted bytes and an address nobody can guess.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, PUT', 'Access-Control-Expose-Headers': 'x-version', 'Access-Control-Max-Age': '86400' };
const FAMILIES = 20, MAX = 1.9e6; // strangers can not fill the free database; one D1 row holds 2 MB
const answer = (status, body = null, v = 0) => new Response(body, { status, headers: { ...CORS, 'Cache-Control': 'no-store', 'x-version': String(v) } });
let ready;

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return answer(204);
    const url = new URL(req.url), id = url.pathname.slice(1);
    if (!/^[0-9a-f]{32}$/.test(id)) return answer(400);
    try {
      await (ready ??= env.DB.prepare('CREATE TABLE IF NOT EXISTS family (id TEXT PRIMARY KEY, v INTEGER NOT NULL, body BLOB NOT NULL)').run());
      if (req.method === 'GET') {
        const row = await env.DB.prepare('SELECT v, CASE WHEN v = ?2 THEN NULL ELSE body END AS body FROM family WHERE id = ?1').bind(id, Number(url.searchParams.get('have')) || 0).first();
        return !row ? answer(404) : row.body ? answer(200, new Uint8Array(row.body), row.v) : answer(204, null, row.v);
      }
      if (req.method !== 'PUT') return answer(405);
      if (Number(req.headers.get('content-length')) > MAX) return answer(413);
      const was = Number(url.searchParams.get('was')), body = await req.arrayBuffer();
      if (!Number.isInteger(was) || was < 0 || body.byteLength < 28 || body.byteLength > MAX) return answer(400);
      // Written only over the version the device has read, so two devices never erase each other.
      const { meta } = was
        ? await env.DB.prepare('UPDATE family SET v = v + 1, body = ?2 WHERE id = ?1 AND v = ?3').bind(id, body, was).run()
        : await env.DB.prepare('INSERT INTO family (id, v, body) SELECT ?1, 1, ?2 WHERE (SELECT count(*) FROM family) < ?3 ON CONFLICT DO NOTHING').bind(id, body, FAMILIES).run();
      if (meta.changes) return answer(200, null, was + 1);
      return answer(was || (await env.DB.prepare('SELECT 1 FROM family WHERE id = ?').bind(id).first()) ? 409 : 507);
    } catch { ready = undefined; return answer(503); }
  },
};
