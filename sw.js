/**
 * Offline support.
 *
 * Every app asset is precached at install, so the app opens with no network.
 * Bump CACHE_VERSION on every release: the new cache replaces the old one and
 * the updated shell is served on the next launch.
 */

const CACHE_VERSION = 'wordsteps-v2.5.0';

const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'js/app.js',
  'js/core/config.js',
  'js/core/util.js',
  'js/core/schema.js',
  'js/core/dictionary.js',
  'js/core/starter-words.js',
  'js/core/profiles.js',
  'js/core/lexicon.js',
  'js/core/word-types.js',
  'js/core/dictation.js',
  'js/core/sentences.js',
  'js/core/backup.js',
  'js/storage/db.js',
  'js/storage/store.js',
  'js/ui/dom.js',
  'js/ui/dashboard.js',
  'js/ui/header.js',
  'js/ui/hold-button.js',
  'js/ui/kids.js',
  'js/ui/dialogs.js',
  'js/ui/add-summary.js',
  'js/ui/dictionary.js',
  'js/ui/word-list.js',
  'js/ui/dictate-words.js',
  'js/ui/dictate-sentences.js',
  'js/ui/backup.js',
  'js/ui/router.js',
  'icons/favicon.ico',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      caches
        .match('index.html')
        .then((cached) => cached ?? fetch(request))
        .catch(() => caches.match('index.html')),
    );
    return;
  }

  // Cache first (instant, works offline), then refresh the entry in the
  // background so a normal reload picks up a new deployment.
  const refresh = fetch(request)
    .then((response) => {
      if (response.ok && response.type === 'basic') {
        return caches.open(CACHE_VERSION).then((cache) => cache.put(request, response.clone())).then(() => response);
      }
      return response;
    })
    .catch(() => null);

  event.respondWith(
    caches.match(request).then(async (cached) => {
      if (cached) return cached;
      return (await refresh) ?? Response.error();
    }),
  );
  event.waitUntil(refresh);
});
