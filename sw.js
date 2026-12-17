// Offline service worker: precaches the whole app, then serves cache-first.
// IMPORTANT: bump CACHE_VERSION whenever any file changes, otherwise installed apps keep the old files.
// (If you add/remove files, update ASSETS too - tests/run.mjs checks that every file is listed.)
const CACHE_VERSION = 'v8';
const CACHE = 'wordup-' + CACHE_VERSION;

const ASSETS = [
  './',
  './css/style.css',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon-maskable.svg',
  './icons/icon.svg',
  './index.html',
  './js/app.js',
  './js/check.js',
  './js/data/sentences.js',
  './js/data/words.js',
  './js/engine.js',
  './js/games/common.js',
  './js/games/context.js',
  './js/games/hangman.js',
  './js/games/hint.js',
  './js/games/index.js',
  './js/games/listen.js',
  './js/games/match.js',
  './js/games/session.js',
  './js/games/translate.js',
  './js/i18n.js',
  './js/learn.js',
  './js/screens/backup.js',
  './js/screens/home.js',
  './js/screens/learn.js',
  './js/screens/mywords.js',
  './js/screens/placement.js',
  './js/screens/progress.js',
  './js/screens/settings.js',
  './js/sentences.js',
  './js/state.js',
  './js/storage.js',
  './js/tts.js',
  './js/ui.js',
  './js/words.js',
  './manifest.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('wordup-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    }));
});
