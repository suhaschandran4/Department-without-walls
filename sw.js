/* Offline use: fresh from the network when online, from the saved copy when not. */
var CACHE = 'dww-v9';
var FILES = ['./', 'index.html', 'planner.html', 'thesis.html', 'academics.html', 'cases.html', 'postings.html', 'atlas.html', 'record.html', 'teachers.html', 'about.html', 'seen.html', 'practice.html',
  'styles.css', 'config.js', 'core.js', 'shell.js', 'curriculum.js', 'clinical.js', 'learn.js', 'seen.js', 'practice.js', 'planner.js', 'catchup.js', 'thesis.js', 'thesis2.js', 'academics.js', 'cases.js', 'cases2.js', 'postings.js', 'atlas.js', 'record.js', 'teachers.js',
  'fonts/barlow400.woff2', 'fonts/barlow500.woff2', 'fonts/barlow600.woff2', 'fonts/barlow700.woff2', 'fonts/barlowcondensed600.woff2', 'fonts/barlowcondensed700.woff2',
  'stjohns.png', 'itop.png', 'icon-192.png', 'icon-512.png', 'manifest.json'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copy); }); }
    return res;
  }).catch(function () { return caches.match(r, { ignoreSearch: true }).then(function (m) { return m || caches.match('index.html'); }); }));
});
