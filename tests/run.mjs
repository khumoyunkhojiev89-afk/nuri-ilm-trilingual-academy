// Clicks through the built app like a family would. Run `npm run build` first. One file only: npm run test:app -- fixes
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { preview } from 'vite';
mkdirSync('shots', { recursive: true });
const server = await preview({ preview: { port: 4180 } });
const BASE = server.resolvedUrls.local[0];
const failed = [];
for (const name of process.argv[2] ? process.argv.slice(2) : ['e2e', 'play', 'play2', 'arpath', 'speed', 'hifz', 'talk', 'fixes', 'sync', 'monkey']) {
  console.log(`== ${name}`);
  const code = await new Promise((done) => spawn('node', [`tests/${name}.cjs`], { stdio: 'inherit', env: { ...process.env, BASE }, timeout: 15 * 60e3 }).on('close', done));
  if (code !== 0) failed.push(name);
}
console.log(failed.length ? `FAILED: ${failed.join(', ')}` : 'All passed');
process.exit(failed.length ? 1 : 0);
