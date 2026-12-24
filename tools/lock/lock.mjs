// Turns the built app into the locked website, and back. The key file opens everything: never put it into the repository.
//   node tools/lock/lock.mjs key  KEY.json LOGIN     makes a new login and password (all files are locked anew after that)
//   node tools/lock/lock.mjs lock KEY.json SITE      dist/ and the source -> SITE/ (files that did not change are kept as they are)
//   node tools/lock/lock.mjs open KEY.json SITE OUT  SITE/ -> OUT/dist and OUT/source.tar.gz
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert';
const [what, keyFile, site, out] = process.argv.slice(2), ROUNDS = 1_000_000, ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', HERE = import.meta.dirname;
const seal = (key, data) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, iv); return Buffer.concat([iv, c.update(data), c.final(), c.getAuthTag()]); };
const unseal = (key, b) => { const d = crypto.createDecipheriv('aes-256-gcm', key, b.subarray(0, 12)); d.setAuthTag(b.subarray(-16)); return Buffer.concat([d.update(b.subarray(12, -16)), d.final()]); };
const walk = (d) => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(d, path.join(e.parentPath, e.name)));

if (what === 'key') {
  assert.ok(!fs.existsSync(keyFile), 'there is a key already: move it away first');
  const password = [...crypto.randomBytes(16)].map((x) => ABC[x % 32]).join('').replace(/(.{4})(?=.)/g, '$1-'); // 80 random bits
  fs.writeFileSync(keyFile, JSON.stringify({ login: site.toLowerCase(), password, id: crypto.randomBytes(8).toString('hex'), salt: crypto.randomBytes(16).toString('base64'), key: crypto.randomBytes(32).toString('base64') }, null, 1), { mode: 0o600 });
} else {
  const k = JSON.parse(fs.readFileSync(keyFile, 'utf8')), key = Buffer.from(k.key, 'base64'), lockFile = path.join(site, 'lock.json');
  const old = fs.existsSync(lockFile) ? JSON.parse(fs.readFileSync(lockFile, 'utf8')) : {}, get = (id) => unseal(key, fs.readFileSync(path.join(site, 'x', `${id}.bin`)));
  if (what === 'open') {
    for (const [p, id] of Object.entries(JSON.parse(get(old.index)))) { const to = path.join(out, p === 'source.tar.gz' ? '' : 'dist', p); assert.ok(path.resolve(to).startsWith(path.resolve(out) + path.sep)); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, get(id)); }
  } else {
    if (old.id !== k.id) fs.rmSync(path.join(site, 'x'), { recursive: true, force: true });
    fs.mkdirSync(path.join(site, 'x'), { recursive: true });
    const used = new Set(), put = (data, name) => { const id = crypto.createHmac('sha256', key).update(name + '\0').update(data).digest('hex').slice(0, 32), f = path.join(site, 'x', `${id}.bin`); used.add(`${id}.bin`); if (!fs.existsSync(f)) fs.writeFileSync(f, seal(key, data)); return id; };
    const open = /^(sw\.js|range\.js|manifest\.json|precache\.json|icons\/.*)$/, map = {};
    for (const p of walk('dist').sort()) if (!open.test(p)) { let data = fs.readFileSync(path.join('dist', p)); if (p === 'index.html') data = Buffer.from(data.toString().replace('<head>', '<head>\n    <meta name="nuri-locked" />')); map[p] = put(data, p); }
    // The source of what is committed, without the voices (they are in dist): so the repository can rebuild itself with the key alone.
    map['source.tar.gz'] = put(execFileSync('sh', ['-c', "git archive HEAD -- . ':!public/audio' ':!site' | gzip -n"], { maxBuffer: 1e9 }), 'source.tar.gz');
    const index = put(Buffer.from(JSON.stringify(map)), 'index');
    if (old.id === k.id && old.index !== index) for (const id of [old.index, ...Object.values(JSON.parse(get(old.index)))]) used.add(`${id}.bin`); // the version before stays for phones that have not heard of the new one
    for (const f of fs.readdirSync(path.join(site, 'x'))) if (!used.has(f)) fs.rmSync(path.join(site, 'x', f));
    const salt = Buffer.from(k.salt, 'base64'), mine = crypto.pbkdf2Sync(`${k.login}\n${k.password.replace(/-/g, '')}`, salt, ROUNDS, 32, 'sha256');
    fs.writeFileSync(lockFile, JSON.stringify({ id: k.id, salt: k.salt, rounds: ROUNDS, key: old.id === k.id && old.rounds === ROUNDS ? old.key : seal(mine, key).toString('base64'), index }));
    for (const f of ['index.html', 'lock.js', 'sw.js']) fs.copyFileSync(path.join(HERE, f), path.join(site, f));
    for (const f of ['range.js', 'manifest.json', 'icons']) fs.cpSync(path.join('dist', f), path.join(site, f), { recursive: true });
    console.log(`${Object.keys(map).length} files locked in ${site}`);
  }
}
