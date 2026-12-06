#!/usr/bin/env node
/* Builds "Elamaran-Portfolio.html": one self-contained file (CSS, JS, images inlined)
   that opens by double-click. Run after: node build.mjs */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const d = (p) => path.join(root, 'dist', p);
let html = await fs.readFile(d('index.html'), 'utf8');
const css = await fs.readFile(d('assets/css/folio.css'), 'utf8');
const shared = (await fs.readFile(d('assets/js/shared.js'), 'utf8')).replace(/^export /gm, '');
const folio = (await fs.readFile(d('assets/js/folio.js'), 'utf8')).replace(/^import .*?;\s*$/m, '');
const uri = async (p, mime) => `data:${mime};base64,${(await fs.readFile(d(p))).toString('base64')}`;
const imgs = {};
for (const f of ['avatar.webp', 'avatar.jpg', 'portrait.webp', 'portrait.jpg']) imgs[`/assets/img/${f}`] = await uri(`assets/img/${f}`, f.endsWith('webp') ? 'image/webp' : 'image/jpeg');
html = html
  .replace(/<link rel="stylesheet" href="\/assets\/css\/folio\.css[^"]*">/, () => `<style>${css}</style>`)
  .replace(/<script type="module" src="\/assets\/js\/folio\.js[^"]*"><\/script>/, () => `<script type="module">${shared}\n${folio}</script>`)
  .replace(/\/assets\/img\/(avatar|portrait)\.(webp|jpg)/g, (m) => imgs[m])
  .replace(/<link rel="icon"[^>]*>/, '')
  .replace(/href="\/assets\/docs\//g, 'href="website/dist/assets/docs/')
  .replace(/href="\/immersive\.html"/g, 'href="https://creative.elawmaran.tech/immersive.html"');
const out = path.join(root, '..', 'Elamaran-Portfolio.html');
await fs.writeFile(out, html);
console.log('✓ Wrote', out, `(${Math.round(html.length / 1024)} KB)`);
