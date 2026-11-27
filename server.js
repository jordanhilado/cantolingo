// CantoLingo server: serves the app and keeps your progress in data/progress.json.
// No dependencies.
//   node server.js          this computer only (http://localhost:3000)
//   node server.js --lan    also reachable from your phone on the same network or tailnet
// There are no accounts or passwords: anyone who can reach the port can use the app and
// overwrite its saved progress. Only use --lan on a network you trust.
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const PROGRESS = path.join(DATA_DIR, 'progress.json');
const PORT = Number(process.env.PORT) || 3000;
const LAN = process.argv.includes('--lan');
const HOST = process.env.HOST || (LAN ? '0.0.0.0' : '127.0.0.1');

// Sent with every response. The app loads nothing from other sites, so lock it to itself.
const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; " +
    "connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
};
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.svg', '.webmanifest']);
const gzipCache = new Map(); // file path -> { tag, body }

fs.mkdirSync(DATA_DIR, { recursive: true });

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Length': Buffer.byteLength(body), ...headers });
  res.end(body);
}

async function readBody(req, limit = 2_000_000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error('Body too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function handleProgress(req, res) {
  if (req.method === 'GET') {
    try {
      const text = await fsp.readFile(PROGRESS, 'utf8');
      return send(res, 200, text, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });
    } catch {
      return send(res, 200, 'null', { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });
    }
  }
  if (req.method === 'PUT' || req.method === 'POST') {
    // Only this app's own pages may save. Another website open in the same browser can't:
    // a JSON content type forces a cross-origin check that this server never grants,
    // and a request that names a different origin is turned away outright.
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
      return send(res, 415, '{"error":"Send JSON"}', { 'Content-Type': MIME['.json'] });
    }
    if (!sameOrigin(req)) return send(res, 403, '{"error":"Cross-origin request refused"}', { 'Content-Type': MIME['.json'] });
    try {
      const text = await readBody(req);
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Progress must be an object');
      const tmp = PROGRESS + '.tmp';
      await fsp.writeFile(tmp, JSON.stringify(parsed));
      await fsp.rename(tmp, PROGRESS);
      return send(res, 200, '{"ok":true}', { 'Content-Type': MIME['.json'] });
    } catch (err) {
      return send(res, 400, JSON.stringify({ error: String(err.message || err) }), { 'Content-Type': MIME['.json'] });
    }
  }
  return send(res, 405, 'Method not allowed');
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // not sent by a browser page acting for another site
  try {
    const host = new URL(origin).host;
    return host === req.headers.host || host === req.headers['x-forwarded-host'];
  } catch {
    return false;
  }
}

async function handleStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return send(res, 400, 'Bad request');
  }
  if (rel.includes('\0')) return send(res, 400, 'Bad request');
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(PUBLIC, rel));
  if (file !== PUBLIC && !file.startsWith(PUBLIC + path.sep)) return send(res, 403, 'Forbidden');

  let stat;
  try {
    stat = await fsp.stat(file);
    if (!stat.isFile()) throw new Error('not a file');
  } catch {
    return send(res, 404, 'Not found');
  }

  const ext = path.extname(file).toLowerCase();
  const tag = `"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const isAudio = ext === '.m4a' || ext === '.mp3';
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    ETag: tag,
    // Audio never changes for a given phrase, so let the phone keep it. Everything else revalidates.
    'Cache-Control': isAudio ? 'public, max-age=2592000' : 'no-cache',
  };

  if (req.headers['if-none-match'] === tag) {
    res.writeHead(304, headers);
    return res.end();
  }

  // Safari on iPhone only plays audio from servers that answer byte-range requests.
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (isAudio) headers['Accept-Ranges'] = 'bytes';
  if (range && (range[1] || range[2])) {
    let start = range[1] ? Number(range[1]) : Math.max(0, stat.size - Number(range[2]));
    let end = range[1] && range[2] ? Number(range[2]) : stat.size - 1;
    end = Math.min(end, stat.size - 1);
    if (start > end || start >= stat.size) {
      res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
      return res.end();
    }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': end - start + 1 });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(file, { start, end }).pipe(res);
  }

  if (COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    let hit = gzipCache.get(file);
    if (!hit || hit.tag !== tag) {
      hit = { tag, body: zlib.gzipSync(await fsp.readFile(file)) };
      gzipCache.set(file, hit);
    }
    res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding', 'Content-Length': hit.body.length });
    return res.end(req.method === 'HEAD' ? undefined : hit.body);
  }

  res.writeHead(200, { ...headers, 'Content-Length': stat.size });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(name, value);
  let pathname;
  try {
    ({ pathname } = new URL(req.url, 'http://localhost'));
  } catch {
    return send(res, 400, 'Bad request');
  }
  const run = pathname === '/api/progress' ? handleProgress(req, res) : handleStatic(req, res, pathname);
  run.catch((err) => {
    console.error(err);
    if (!res.headersSent) send(res, 500, 'Server error');
    else res.end();
  });
});

server.listen(PORT, HOST, () => {
  console.log('\n  CantoLingo is running.\n');
  console.log(`  This computer:  http://localhost:${PORT}`);
  if (HOST === '127.0.0.1' || HOST === 'localhost') {
    console.log('\n  Only this computer can reach it. To use it from your phone, run:  node server.js --lan');
  }
  for (const [name, addrs] of HOST === '0.0.0.0' ? Object.entries(os.networkInterfaces()) : []) {
    for (const a of addrs || []) {
      if (a.family !== 'IPv4' || a.internal) continue;
      const tailscale = a.address.startsWith('100.') || /tailscale/i.test(name);
      console.log(`  ${tailscale ? 'Tailscale:    ' : 'Local network:'}  http://${a.address}:${PORT}`);
    }
  }
  console.log(`\n  Progress is saved to ${PROGRESS}`);
  console.log('  Press Ctrl+C to stop.\n');
});
