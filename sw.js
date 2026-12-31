/* Pitón service worker: precaches the whole app (including Python) for offline use. */
const VERSION = 'v4.0.0';
const CACHE = `piton-${VERSION}`;

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './assets/fonts/Nunito.ttf',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon-32.png',
  './assets/icons/favicon.ico',
  './assets/img/mascot-320.png',
  './assets/img/mascot-640.png',
  './js/app.js',
  './js/store.js',
  './js/python.js',
  './js/pyworker.js',
  './js/course/index.js',
  './js/course/helpers.js',
  './js/course/part1.js',
  './js/course/part2.js',
  './js/course/part3.js',
  './js/course/part4.js',
  './js/course/part5.js',
  './js/course/part6.js',
  './js/course/part7.js',
  './js/course/part8.js',
  './js/course/part9.js',
  './js/course/part10.js',
  './js/course/part11.js',
  './js/course/security.js',
  './js/course/security2.js',
  './js/course/security3.js',
  './js/course/theory.js',
  './vendor/pyodide/pyodide.mjs',
  './vendor/pyodide/pyodide.asm.mjs',
  './vendor/pyodide/pyodide.asm.wasm',
  './vendor/pyodide/python_stdlib.zip',
  './vendor/pyodide/pyodide-lock.json',
  './vendor/pyodide/package.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })));
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('piton-') && k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'PING' && event.source) {
    event.source.postMessage({ type: 'PONG', cache: CACHE });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.ok && res.type === 'basic') {
          const cache = await caches.open(CACHE);
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch {
        if (req.mode === 'navigate') {
          const fallback = await caches.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('Sin conexión y sin copia en caché.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })(),
  );
});