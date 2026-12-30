const CACHE = 'aparca2-v194';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './veh-coche.png', './veh-moto.png', './salir.js', './galeria.html'];
const TAG = '<script src="salir.js?v=194"></script>';

function inject(txt) {
  if (txt.indexOf('salir.js') !== -1) return txt;
  if (txt.indexOf('</body>') !== -1) return txt.replace('</body>', TAG + '</body>');
  return txt + TAG;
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

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  const isShell = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');

  if (isShell) {
    e.respondWith((async () => {
      let res = null;
      try { res = await fetch(e.request, { cache: 'no-store' }); } catch (err) { res = null; }
      if (!res || res.status !== 200) {
        res = (await caches.match('./index.html')) || (await caches.match('./'));
      }
      if (res && res.status === 200) {
        const txt = await res.text();
        const out = new Response(inject(txt), { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        const clone = out.clone();
        caches.open(CACHE).then(c => c.put('./index.html', clone)).catch(() => {});
        return out;
      }
      return res || new Response('Sin conexión', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }

  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const cl = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, cl)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
