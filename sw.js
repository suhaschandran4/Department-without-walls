/* Offline use: fresh from the network when online, from the saved copy when not. */
var V = '0.53';   /* keep in step with version in config.js and the ?v= on every page */
var PRE = 'dww-v', CACHE = PRE + V;
var PAGES = ['./', 'index.html', 'planner.html', 'thesis.html', 'academics.html', 'cases.html', 'postings.html', 'atlas.html', 'record.html', 'teachers.html', 'common.html', 'review.html', 'start.html', 'about.html', 'seen.html', 'practice.html', 'labs.html', 'sheets.html', 'longround.html', 'second.html', 'ask.html'];
var CODE = ['sechash.js', 'notebook.js', 'forms.js', 'pdata.js', 'cards.js', 'mistakes.js', 'mutate.js', 'extras.js', 'pins.js', 'chart.js', 'draw.js', 'fulltext.js', 'library.js', 'more19.js', 'abscount.js', 'qr.js', 'exercises.js', 'debrief.js', 'sims35.js', 'sims36.js', 'sims37.js', 'sims38.js', 'more38.js', 'more40.js', 'more41.js', 'ipsawards.js', 'health.js', 'review.js', 'reviewmap.js', 'styles.css', 'config.js', 'core.js', 'shell.js', 'curriculum.js', 'clinical.js', 'learn.js', 'seen.js', 'practice.js', 'planner.js', 'catchup.js', 'thesis.js', 'thesis2.js', 'academics.js', 'cases.js', 'cases2.js', 'postings.js', 'atlas.js', 'record.js', 'labs.js', 'guides.js', 'passport.js', 'second.js', 'ask.js'];
var OTHER = ['licence.txt', 'sourceserif600.woff2', 'sourceserif700.woff2', 'inter400.woff2', 'inter500.woff2', 'inter600.woff2', 'inter700.woff2', 'barlow400.woff2', 'barlow500.woff2', 'barlow600.woff2', 'barlow700.woff2', 'barlowcondensed600.woff2', 'barlowcondensed700.woff2', 'stjohns.png', 'itop.png', 'icon-192.png', 'icon-512.png', 'manifest.json'];
/* What must be saved together, and what may be missing. A page and its scripts are one thing: they are saved together, from one release, or the release that is already on the device stays. */
var MUST = PAGES.concat(CODE.map(function (f) { return f + '?v=' + V; })), MAY = OTHER;
var FILES = MUST.concat(MAY);
/* 0.51: a page that is not in the offline copy is named as missing. The home page is no longer shown under another page's address. */
function missing51(u) {
  var name = (u.pathname.split('/').pop() || 'This page').replace(/[^\w.\-]/g, '');
  var html = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Not in the offline copy</title>' +
    '<style>body{font:17px/1.55 system-ui,-apple-system,Segoe UI,Arial,sans-serif;margin:0;padding:24px;max-width:40em;color:#1c1c1c;background:#fff}h1{font-size:22px;line-height:1.3}a{color:#27286b}p.n{border-left:5px solid #a33;padding:8px 12px;background:#f6f1ea}</style></head><body>' +
    '<h1>This page is not in the offline copy</h1><p><b>' + name + '</b>, a page of Department Without Walls, PG Edition, was not saved on this device, and there is no connection to fetch it now. The link is not broken: open it again when you are connected.</p>' +
    '<p class="n">Urgent? Call now. If there is no answer, use your unit\'s next contact or its emergency route. Nothing on this site has to be read or filled in first.</p><p><a href="index.html">The home page of this edition</a> is saved, and lists what is.</p></body></html>';
  return new Response(html, { status: 503, statusText: 'Not kept for offline use', headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
/* 0.53: every script and style sheet says its own version in its last line, and every page says it in the address of its scripts. A static site answers "core.js?v=old" with whatever core.js it has today.
   So a file is not believed by its address: it is read, and goes into this copy only when it says that it belongs here */
function says53(f, t) {
  if (/\.js$/.test(f)) { var m = /DWW_V53=w\.DWW_V53\|\|\[\]\)\.push\(\['[^']+','([\w.]+)'/.exec(t.slice(-2400)); return m ? m[1] : ''; }
  if (/\.css$/.test(f)) { var c = /--v53:"([\w.]+)"/.exec(t.slice(-400)); return c ? c[1] : ''; }
  var h = /<html[^>]* data-v53="([\w.]+)"/.exec(t) || /core\.js\?v=([\w.]+)/.exec(t); return h ? h[1] : '';
}
function bare53(f) { f = String(f).split('?')[0].split('#')[0]; return f === './' || f === '' || /\/$/.test(f) ? 'index.html' : f.split('/').pop(); }
function text53(f) { return /\.(js|css|html)$/.test(bare53(f)); }
function ours53(f, res) { if (!text53(f)) return Promise.resolve(true); return res.clone().text().then(function (t) { return says53(bare53(f), t) === V; }).catch(function () { return false; }); }
function get53(f) { return fetch(new Request(f, { cache: 'reload' })).then(function (r) { if (!r || !r.ok) throw new Error('not there: ' + f); return ours53(f, r).then(function (y) { if (!y) throw new Error('another version: ' + f); return r; }); }); }   /* 'reload' skips the browser's own short-term copy */
function add53(c, f) { return get53(f).catch(function () { return new Promise(function (ok) { setTimeout(ok, 1200); }).then(function () { return get53(f); }); }).then(function (r) { return c.put(f, r); }); }   /* asked for twice before it is called missing */
function light52(f) { return /^fonts\//.test(f) || /\.(woff2?|png|jpe?g|svg|txt|json|mp4|webm)$/i.test(f); }   /* a typeface or a picture: the page can be read without it */
function json52(x) { return new Response(JSON.stringify(x), { headers: { 'Content-Type': 'application/json' } }); }
function list53(c, n) { return c.match(n).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; }); }
function whole52(k) {   /* an older copy counts as whole when nothing that matters is missing from it, and its settings file is of its own version: a worker of an earlier release could save a newer file under an older address */
  var v = k.slice(PRE.length);
  return caches.open(k).then(function (c) {
    return list53(c, 'offline-missing.json').then(function (m) { if (!m || m.some(function (f) { return !light52(String(f)); })) return false;
      return Promise.all(['config.js', 'core.js', 'shell.js'].map(function (f) { return c.match(f + '?v=' + v).then(function (r) { return r ? r.text() : ''; }).then(function (t) { if (!t) return false; var s = says53(f, t); if (s) return s === v; return f !== 'config.js' || t.indexOf("version: '" + v + "'") >= 0; }); })).then(function (L) { return L.every(Boolean); }); });
  }).catch(function () { return false; });
}
self.addEventListener('install', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PRE) === 0 && k !== CACHE; }).map(whole52));   /* only this edition's older copies are ever looked at */
  }).then(function (older) {
    var last = older.some(Boolean);
    return caches.open(CACHE).then(function (c) {
      var miss = [], take = function (L) { return Promise.all(L.map(function (f) { return add53(c, f).catch(function () { miss.push(f.split('?')[0]); }); })); };
      return take(MUST).then(function () {
        if (miss.length && last) return caches.delete(CACHE).then(function () { throw new Error('The new copy is not whole. The one already saved stays.'); });   /* one page that did not arrive does not cost the reader the last good edition */
        return take(MAY);
      }).then(function () { return Promise.all([c.put('offline-missing.json', json52(miss)), c.put('offline-set.json', json52({ v: V, must: MUST.map(function (f) { return f.split('?')[0]; }), may: MAY }))]); });   /* what could not be kept is written down, so that the page can say so */
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(whole52(CACHE).then(function (whole) { return whole ? caches.keys() : []; }).then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PRE) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));   /* only this edition's older copies: the other editions keep their own */
  }).then(function () { return self.clients.claim(); }));
});
var last53 = 0;
function fill53() {   /* what was missing when the copy was made is asked for again while pages are being read, and older copies go only when this one is whole */
  if (Date.now() - last53 < 60000) return Promise.resolve(); last53 = Date.now();
  return caches.open(CACHE).then(function (c) {
    return list53(c, 'offline-missing.json').then(function (m) {
      if (!m || !m.length) return; var left = [];
      return Promise.all(m.map(function (f) { var u = CODE.indexOf(f) >= 0 ? f + '?v=' + V : f; return get53(u).then(function (r) { return c.put(u, r); }).catch(function () { left.push(f); }); })).then(function () {
        if (left.length === m.length) return; return c.put('offline-missing.json', json52(left)).then(function () { return whole52(CACHE); }).then(function (w) { if (!w) return; return caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf(PRE) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }); });
      });
    });
  }).catch(function () {});
}
function saved53(r, u) {   /* from this copy, else from an older copy of this edition that is still on the device. A script is answered only by a file that says it is of the version that was asked for */
  var m = /[?&]v=([\w.]+)/.exec(u.search), page = r.mode === 'navigate';
  return caches.keys().then(function (ks) {
    ks = [CACHE].concat(ks.filter(function (k) { return k.indexOf(PRE) === 0 && k !== CACHE; }).sort().reverse()); var i = 0;
    function next() {
      if (i >= ks.length) return undefined; var k = ks[i++];
      return caches.open(k).then(function (c) { return c.match(r, page ? { ignoreSearch: true } : undefined).then(function (x) { return x || (m ? undefined : c.match(r, { ignoreSearch: true })); }); }).then(function (x) {
        if (!x) return next(); if (!m || page) return x;
        return x.clone().text().then(function (t) { var s = says53(bare53(u.pathname), t); return s && s !== m[1] ? next() : x; });
      });
    }
    return next();
  });
}
function gone53(r, u) { return r.mode === 'navigate' ? missing51(u) : new Response('', { status: 504, statusText: 'Not kept for offline use' }); }   /* the home page stands in for nothing */
function keep52(r, u, res) {   /* a page that names another release's scripts, or a script of another release, does not go into this copy */
  var m = /[?&]v=([\w.]+)/.exec(u.search); if (m && m[1] !== V) return; var f = bare53(u.pathname);
  if (r.mode !== 'navigate' && !m && text53(f)) return;   /* a script asked for without its version is not one of the pages' own */
  ours53(f, res).then(function (y) { if (y) return caches.open(CACHE).then(function (c) { return c.put(r.mode === 'navigate' ? u.origin + u.pathname : r, res); }); }).catch(function () {});
}
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== location.origin) return;
  if (/\.(mp4|webm|m4v)$/i.test(u.pathname) || r.headers.has('range')) return;   /* films stream from the server in pieces: never through this worker, never into its store */
  if (/\/(corrections|release)\.json$/.test(u.pathname) || /[?&]c=/.test(u.search)) return;   /* asked of the server each time, and never answered from a saved copy */
  var m = /[?&]v=([\w.]+)/.exec(u.search);
  if (m && r.mode !== 'navigate') {   /* a page's own script or style sheet. The saved one, which was read when it was saved, is the same for as long as the version is the same */
    e.respondWith(saved53(r, u).then(function (x) { if (x) return x; return fetch(r).then(function (res) { if (res && res.ok) { try { keep52(r, u, res.clone()); } catch (z) {} } return res; }); }).catch(function () { return gone53(r, u); }));
    return;
  }
  /* pages are always checked with the server, so a page never pairs with code from another release */
  var net = r.mode === 'navigate' ? fetch(r.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' }) : fetch(r);
  if (r.mode === 'navigate') e.waitUntil(net.then(fill53, function () {}));
  e.respondWith(net.then(function (res) {
    if (res && res.status >= 500) return saved53(r, u).then(function (x) { return x || res; });   /* the site answers, but not with the page: the saved one is better than an error */
    if (res && res.ok) { try { keep52(r, u, res.clone()); } catch (x) {} }
    return res;
  }).catch(function () { return saved53(r, u).then(function (x) { return x || gone53(r, u); }); }));
});
