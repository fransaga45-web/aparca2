/* Aparca2 · Service Worker v20 · un solo botón Salir, sin flotantes duplicados */
const CACHE = 'aparca2-v20';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './salir.js', './galeria.html', './reparar.html', './veh-coche.png', './veh-moto.png'];
const TAG = '<script src="salir.js?v=20"></script>';
const HTML = { 'Content-Type': 'text/html; charset=utf-8' };
const NO_STORE = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' };
const LEGACY = /__aparcaExit|__ax3|__aparcaSalir|__aparcaControls195|galFab|axFab/;

const OFFLINE = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aparca2 · sin conexión</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070B12;color:#EAF1FB;font-family:system-ui,sans-serif;padding:24px;text-align:center}h1{font-size:1.3rem;margin:0 0 10px}p{color:#8CA0BE;font-size:.9rem;max-width:34ch;margin:0 auto 18px}button{padding:12px 20px;border:0;border-radius:12px;background:linear-gradient(120deg,#4CC3FF,#3DDC84);color:#071018;font-weight:700;font-size:.9rem;cursor:pointer}</style></head><body><div><h1>📴 Sin conexión</h1><p>No hay copia guardada de la app todavía. Conéctate un momento y vuelve a intentarlo.</p><button onclick="location.reload()">🔄 Reintentar</button></div></body></html>';

function clean(txt) {
  return txt
    .replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*salir\.js[^"']*["'][^>]*>\s*<\/script>/gi, '')
    .replace(/<script\b(?![^>]*\bsrc\s*=)[^>]*>[\s\S]*?<\/script>/gi, function (m) { return LEGACY.test(m) ? '' : m; })
    + '\n' + TAG + '\n';
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
  if (e.data === 'CLEAR') e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))));
});

async function serveShell(request) {
  let res = null;
  try { res = await fetch(request, { cache: 'no-store' }); } catch (err) { res = null; }
  if (!res || !res.ok) res = (await caches.match('./index.html')) || (await caches.match('./'));
  if (!res) return new Response(OFFLINE, { status: 200, headers: HTML });
  let txt = '';
  try { txt = await res.text(); } catch (err) { return new Response(OFFLINE, { status: 200, headers: HTML }); }
  try { const c = await caches.open(CACHE); await c.put('./index.html', new Response(txt, { status: 200, headers: HTML })); } catch (err) {}
  return new Response(clean(txt), { status: 200, headers: NO_STORE });
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const path = url.pathname;
  const isShell = e.request.mode === 'navigate' || path.endsWith('/') || path.endsWith('index.html');
  if (isShell) { e.respondWith(serveShell(e.request)); return; }
  if (path.endsWith('reparar.html') || path.endsWith('galeria.html') || path.endsWith('salir.js')) {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(e.request, { cache: 'no-store' });
        if (fresh && fresh.ok) { const c = await caches.open(CACHE); c.put(e.request, fresh.clone()).catch(() => {}); return fresh; }
      } catch (err) {}
      return (await caches.match(e.request)) || new Response('', { status: 504 });
    })());
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && res.ok) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cl)).catch(() => {}); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
