const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

/* ============================================================
   AUTO-SYNC — detect newly published bio codes
   Watches every category page of the reference catalogue and
   returns raw codes so the app can add them to New Drops and
   their related category. (Garena publishes no public bio feed,
   so new game drops surface on the reference site first.)
   ============================================================ */
const SOURCES = [
  ['new',      '/new-ff-bio-code-2026'],
  ['popular',  '/new-popular-free-fire-bio-codes-2026'],
  ['attitude', '/new-stylish-bio-code-ff-2026'],
  ['premium',  '/new-premium-ff-bio-colour-code-2026'],
  ['guns',     '/new-ff-gun-bio-codes-2026'],
  ['multi',    '/new-ff-multi-colour-codes-2026'],
  ['nickname', '/colour-nickname'],
  ['alphabet', '/new-alphabet-bio-codes-2026'],
  ['ascii',    '/new-ascii-ff-bio-codes-2026'],
  ['vbadge',   '/new-v-badge-colour-codes-2026'],
  ['god',      '/new-free-fire-god-bio-code-2026'],
  ['flags',    '/new-country-flag-bio-codes-2026'],
  ['sad',      '/ff-sad-bio'],
  ['social',   '/social-media-bio-2026'],
  ['arcolour', '/ar/ar-colour-bio-codes-2026'],
  ['arsad', '/ar/ar-sad-quotes-bios-2026'],
  ['arsocial', '/ar/ar-social-bio-codes-2026'],
  ['artrend', '/ar/ar-trending-bio-codes-2026'],
  ['arvbadge', '/ar/ar-v-badge-bio-codes-2026'],
  ['arvip', '/ar/ar-vip-legend-bios-2026'],
  ['arweapons', '/ar/ar-weapons-symbols-bios-2026']
];
const SITE = 'https://biostylish.com';
const CACHE_MS = 10 * 60 * 1000; /* re-check the source at most every 10 min */
let cache = { at: 0, sources: {}, failed: 0 };

function decodeEntities(s){
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ');
}

function parseCodes(html){
  const out = [];
  const re = /data-c="([^"]*)"|data-c='([^']*)'/g;
  let m;
  while((m = re.exec(html)) !== null){
    const raw = decodeEntities(m[1] !== undefined ? m[1] : m[2]);
    if(raw && raw.trim()) out.push(raw);
  }
  return out;
}

async function fetchSource(urlPath){
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try{
    const res = await fetch(SITE + urlPath, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml'
      }
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    return parseCodes(await res.text());
  } finally {
    clearTimeout(timer);
  }
}

async function syncAll(){
  const settled = await Promise.allSettled(SOURCES.map(async ([id, p]) => [id, await fetchSource(p)]));
  const sources = {};
  let failed = 0;
  settled.forEach((r, i) => {
    if(r.status === 'fulfilled') sources[r.value[0]] = r.value[1];
    else { failed++; sources[SOURCES[i][0]] = []; }
  });
  return { sources, failed };
}

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);

  /* ---- auto-sync endpoint ---- */
  if(urlPath === '/api/sync'){
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    const fresh = cache.at && (Date.now() - cache.at) < CACHE_MS;
    if(fresh){
      return res.end(JSON.stringify({ ok: true, cached: true, at: cache.at, ...cache }));
    }
    syncAll().then(result => {
      cache = { at: Date.now(), sources: result.sources, failed: result.failed };
      res.end(JSON.stringify({ ok: true, cached: false, at: cache.at, ...cache }));
    }).catch(err => {
      res.end(JSON.stringify({ ok: false, error: String(err && err.message || err), at: cache.at, ...cache }));
    });
    return;
  }

  let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(8765, () => console.log('FF Bio Lab running on http://localhost:8765'));
