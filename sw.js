// Service worker de Imperios del Vacío: guarda el juego para jugar sin conexión.
// La página (index.html) se pide primero a la red y solo usa la copia guardada si no hay conexión, así las versiones nuevas se ven al recargar.
// El resto de archivos se sirven de la copia guardada y se actualizan en segundo plano.
const CACHE = 'imperios-v8';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './iconos/icono-192.png',
  './iconos/icono-512.png',
  './iconos/icono-maskable-512.png',
  './iconos/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(c => c.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches
      .keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('imperios-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // fuentes de Google: de la caché si ya se descargaron
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(
      caches.open(CACHE).then(c =>
        c.match(req).then(
          hit =>
            hit ||
            fetch(req).then(r => {
              if (r.ok || r.type === 'opaque') c.put(req, r.clone());
              return r;
            }),
        ),
      ),
    );
    return;
  }
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname)) {
    e.respondWith(
      fetch(req)
        .then(r => {
          if (r.ok) {
            const cp = r.clone();
            caches.open(CACHE).then(c => c.put(req, cp));
          }
          return r;
        })
        .catch(() => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }).then(h => h || c.match('./index.html')))),
    );
    return;
  }
  // archivos con versión en la dirección (batalla3d.js?v=…): se guarda solo la última; sin conexión sirve la que haya
  if (url.searchParams.has('v')) {
    e.respondWith(
      caches.open(CACHE).then(c =>
        c.match(req).then(
          hit =>
            hit ||
            fetch(req)
              .then(r => {
                if (r.ok) {
                  const cp = r.clone();
                  c.delete(req, { ignoreSearch: true }).then(() => c.put(req, cp));
                }
                return r;
              })
              .catch(() => c.match(req, { ignoreSearch: true }).then(h => h || Response.error())),
        ),
      ),
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE).then(c =>
      c.match(req, { ignoreSearch: true }).then(hit => {
        const net = fetch(req)
          .then(r => {
            if (r.ok) c.put(req, r.clone());
            return r;
          })
          .catch(() => hit || Response.error());
        return hit || net;
      }),
    ),
  );
});
