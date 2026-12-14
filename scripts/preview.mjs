import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const PUBLIC = path.join(process.cwd(), 'public');
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

async function resolveFile(reqUrl) {
  const urlObj = new URL(reqUrl, `http://127.0.0.1:${PORT}`);
  const cleanPath = decodeURIComponent(urlObj.pathname).replace(/^\/+/, '');
  const candidates = cleanPath
    ? [
        path.join(PUBLIC, cleanPath),
        path.join(PUBLIC, cleanPath, 'index.html'),
        path.join(PUBLIC, `${cleanPath}.html`)
      ]
    : [path.join(PUBLIC, 'index.html')];

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(PUBLIC)) continue;
    try {
      const st = await fs.stat(resolved);
      if (st.isFile()) return { status: 200, file: resolved };
    } catch {
      // try next
    }
  }
  return { status: 404, file: path.join(PUBLIC, '404.html') };
}

const server = http.createServer(async (req, res) => {
  try {
    const { status, file } = await resolveFile(req.url || '/');
    const ext = path.extname(file).toLowerCase();
    const body = await fs.readFile(file);
    res.writeHead(status, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Vista previa de AS-Teje Servicios disponible en http://127.0.0.1:${PORT}`);
});
