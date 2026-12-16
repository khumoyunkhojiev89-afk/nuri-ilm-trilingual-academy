import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Lists every built file (JS, CSS, fonts, icons) so the service worker can precache the whole app shell.
function precacheList(): Plugin {
  return {
    name: 'precache-list',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve('dist');
      const walk = (d: string): string[] =>
        fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
          const p = path.join(d, e.name);
          return e.isDirectory() ? walk(p) : [path.relative(dist, p).replace(/\\/g, '/')];
        });
      const files = walk(dist).filter((f) => !f.startsWith('audio/') && f !== 'sw.js' && f !== 'precache.json');
      fs.writeFileSync(path.join(dist, 'precache.json'), JSON.stringify(['./', ...files.map((f) => './' + f)]));
    },
  };
}

export default defineConfig({ plugins: [react(), precacheList()], base: './' });
