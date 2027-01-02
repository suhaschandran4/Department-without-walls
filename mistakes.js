/* Department Without Walls: the mistake notebook.
   The toolkit already asks "Why did you miss it?" after a missed viva card or loop question (learn.js) and keeps the answers in whyLog.
   This page shows that log to the resident: which reason came up most in the last 30 days, and the next step for it.
   It also takes notes by hand, for written answers, vivas and presentations. It counts reasons. It does not score, rank or describe the resident. */
(function () {
  var D = window.DWW, L = D && D.learn; if (!D || !L || !L.WHY || !document.getElementById('msAdd')) return;
  var KEY = 'whyLog', DAYS = 30, esc = D.esc;
  var IDS = /\b(\d{6,}|uhid|mrn|ip no|op no|cr no|mrd|aadhaar)\b/i;
  var SRC = { viva: 'Viva practice', seen: 'Seen today', card: 'A question card' };
  var NAME = {}; L.WHY.forEach(function (w) { NAME[w[0]] = w[1]; });
  var $ = function (id) { return document.getElementById(id); };
  function log() { return D.store.get(KEY, null) || []; }
  function drawOut() {
    var from = D.iso(D.addDays(D.today(), -DAYS)), c = {}, tot = 0;
    log().forEach(function (x) { if (x.d >= from && NAME[x.w]) { c[x.w] = (c[x.w] || 0) + 1; tot++; } });
    var order = L.WHY.filter(function (w) { return c[w[0]]; }).sort(function (a, b) { return c[b[0]] - c[a[0]]; });
    var h = '<h3 style="margin-top:0">The last ' + DAYS + ' days</h3>';
    if (!tot) { $('msOut').innerHTML = h + '<p style="margin-bottom:0">No notes yet. The next time a card, an answer or a viva goes wrong, note why.</p>'; return; }
    var max = c[order[0][0]];
    h += '<ul class="msbars">' + order.map(function (w) {
      return '<li><span class="msl">' + esc(w[1]) + '</span><span class="msb" aria-hidden="true"><span style="width:' + Math.round(100 * c[w[0]] / max) + '%"></span></span><span class="msn">' + c[w[0]] + '</span></li>';
    }).join('') + '</ul>';
    if (max < 3) h += '<p class="small muted" style="margin-bottom:0">' + tot + (tot === 1 ? ' note' : ' notes') + ' so far. Three for one reason is enough to show a pattern.</p>';
    else {
      var top = order[0];
      h += '<div class="note" style="margin-top:14px"><p style="margin:0 0 6px"><b>Coming up most: "' + esc(top[1]) + '".</b></p><p style="margin:0 0 8px">' + esc(L.whyTip(top[0])) + '</p><p style="margin:0">' + L.route(top[0], {}) + '</p></div>' +
        '<p class="small muted" style="margin:10px 0 0">When this reason stops coming up, the notebook will show the next one. It tracks nothing else.</p>';
    }
    $('msOut').innerHTML = h;
  }
  function drawAll() {
    var S = log();
    if (!S.length) { $('msAll').innerHTML = '<p class="small muted" style="margin:0">None yet.</p>'; return; }
    $('msAll').innerHTML = '<ul class="loglist">' + S.map(function (x, i) { return [x, i]; }).reverse().slice(0, 60).map(function (p) {
      var x = p[0], when = D.parseD(x.d);
      return '<li><span>' + (when ? esc(D.fmt(when)) + ': ' : '') + esc(NAME[x.w] || 'A slip') + ' <span class="small muted">(' + esc(SRC[x.s] || x.s || 'Not stated') + (x.t ? ', ' + esc(String(x.t).slice(0, 90)) : '') + ')</span></span>' +
        '<button type="button" class="small" data-msdel="' + p[1] + '" aria-label="Delete this note">Delete</button></li>';
    }).join('') + '</ul>' + (S.length > 60 ? '<p class="small muted">Showing the latest 60 of ' + S.length + '.</p>' : '') +
      '<div class="row" style="margin-top:12px"><button type="button" class="small" id="msClear">Clear the notebook</button></div>';
  }
  function draw() { drawOut(); drawAll(); }

  $('msKinds').innerHTML = L.WHY.map(function (w) { return '<label class="chk"><input type="radio" name="msK" value="' + w[0] + '"> <span>' + esc(w[1]) + '</span></label>'; }).join('');
  var msg = function (t) { $('msMsg').textContent = t; };
  $('msAdd').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = document.querySelector('input[name="msK"]:checked'), t = $('msTopic').value.trim();
    if (!r) { msg('Choose a reason.'); return; }
    if (IDS.test(t)) { msg('That looks like a hospital or ID number. Remove it: no patient details here.'); return; }
    var S = log(); S.push({ d: D.iso(D.today()), w: r.value, t: t.slice(0, 80), s: $('msSrc').value }); if (S.length > 400) S = S.slice(-400);
    D.store.set(KEY, S); r.checked = false; $('msTopic').value = ''; msg('Noted.'); draw();
  });
  $('msAll').addEventListener('click', function (e) {
    var dl = e.target.closest('[data-msdel]');
    if (dl) { var S = log(); S.splice(+dl.getAttribute('data-msdel'), 1); D.store.set(KEY, S); draw(); return; }
    if (e.target.id === 'msClear') D.confirmBox('Clear the notebook?', 'Every note will be removed from this device.', 'Clear').then(function (ok) { if (!ok) return; D.store.set(KEY, []); msg(''); draw(); });
  });
  /* A reason tapped elsewhere on this page (after a missed question card) is written by learn.js; redraw once it has been. */
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.whybox [data-why]')) setTimeout(draw, 0); }, true);
  window.addEventListener('hashchange', draw);
  var st = document.querySelector('#mistakes [data-stamp]'); if (st) st.outerHTML = D.stamp('mistakes', 'Mistake notebook');
  draw();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['mistakes.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
