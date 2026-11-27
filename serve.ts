// NusaStat — peladen statis kecil untuk pengembangan lokal.
// Melayani app/ di http://localhost:8080 (atau --port lain).
// Bukan bagian dari penyerahan; hanya alat uji.

import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const root = join(here, 'app');
const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1]) || 8080;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

createServer((req, res) => {
  const raw = decodeURIComponent((req.url || '/').split('?')[0]);
  let rel = normalize(raw === '/' ? 'index.html' : raw.replace(/^\//, ''));
  if (rel.startsWith('..')) { res.writeHead(400); res.end('bad path'); return; }
  const file = join(root, rel);
  if (!existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('tidak ditemukan');
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
}).listen(port, () => {
  console.log('NusaStat di http://localhost:' + port);
});
