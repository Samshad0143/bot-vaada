/* Builds single-file index.html by inlining core.js + packs.js into web/template.html. */
import { readFileSync, writeFileSync } from 'fs';
const root = new URL('../', import.meta.url);
const core = readFileSync(new URL('core.js', root), 'utf8');
const packs = readFileSync(new URL('packs.js', root), 'utf8');
let html = readFileSync(new URL('web/template.html', root), 'utf8');
html = html.replace('/*__CORE__*/', () => core).replace('/*__PACKS__*/', () => packs);
writeFileSync(new URL('index.html', root), html);
console.log('index.html built', html.length, 'bytes');
