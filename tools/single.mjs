// Packs dist/ into one HTML file that opens with a double click (English and Russian audio included).
import fs from 'node:fs';
import path from 'node:path';
const D = 'dist', b64 = (f) => fs.readFileSync(f).toString('base64');
let html = fs.readFileSync(`${D}/index.html`, 'utf8');
const css = html.match(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/), js = html.match(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/);
const style = fs.readFileSync(path.join(D, css[1]), 'utf8').replace(/url\(([^)]+\.(woff2?))\)/g, (_, u, t) => `url(data:font/${t};base64,${b64(path.join(D, path.dirname(css[1]), u.replace(/["']/g, '')))})`);
const audio = Object.fromEntries(fs.readdirSync(`${D}/audio/v`).map((f) => [f.slice(0, -4), b64(`${D}/audio/v/${f}`)]));
const quran = Object.fromEntries(fs.readdirSync(`${D}/quran`).map((f) => [f.slice(0, -5), JSON.parse(fs.readFileSync(`${D}/quran/${f}`, 'utf8'))]));
const code = fs.readFileSync(path.join(D, js[1]), 'utf8').replace(/<\/script/g, '<\\/script');
html = html.replace(js[0], '').replace(css[0], () => `<style>${style}</style>`).replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g, '')
  .replace('</body>', () => `<script>window.NURI_AUDIO=${JSON.stringify(audio)};window.NURI_QURAN=${JSON.stringify(quran)}</script>\n<script type="module">${code}</script>\n</body>`);
fs.writeFileSync('Nuri-Ilm.html', html);
console.log('Nuri-Ilm.html', (html.length / 1e6).toFixed(1), 'MB,', Object.keys(audio).length, 'clips');
