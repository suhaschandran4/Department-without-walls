/* Department Without Walls: my question cards.
   The resident writes the cards. Five boxes: a card answered correctly moves up a box and comes back after 1, 3, 7, 14 or 30 days;
   a card missed goes back to the first box and comes back tomorrow. Everything stays on this device. */
(function () {
  var D = window.DWW; if (!D || !document.getElementById('cdRev')) return;
  var $ = function (id) { return document.getElementById(id); }, esc = D.esc;
  var KEY = 'cards', GAP = [1, 3, 7, 14, 30];
  var IDS = /\b(\d{6,}|uhid|mrn|ip no|op no|cr no|mrd|aadhaar)\b/i;
  var C = D.store.get(KEY, null) || [], editing = null, shown = false;
  var today = function () { return D.iso(D.today()); };
  function save() { D.store.set(KEY, C); }
  function due() { var t = today(); return C.filter(function (c) { return c.due <= t; }).sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; }); }
  function plus(n) { return D.iso(D.addDays(D.today(), n)); }
  function rev() {
    var L = due(), box = $('cdRev');
    if (!C.length) { box.innerHTML = '<h3 style="margin-top:0">Due today</h3><p>No cards yet. Write your first one: a question you got wrong this week is a good place to start.</p>'; return; }
    if (!L.length) {
      var next = C.map(function (c) { return c.due; }).sort()[0];
      box.innerHTML = '<h3 style="margin-top:0">Due today</h3><p>Nothing is due. The next card comes back on ' + esc(D.fmt(D.parseD(next))) + '.</p>'; return;
    }
    var c = L[0];
    box.innerHTML = '<h3 style="margin-top:0">Due today <span class="small muted" style="font-weight:400">' + L.length + ' left</span></h3>' +
      '<p class="small muted" style="margin:0">' + esc(c.tag || '') + ', box ' + c.box + ' of 5</p><p style="font-size:18px;margin:8px 0 12px;white-space:pre-line">' + esc(c.q) + '</p>' +
      (shown ? '<div class="note"><p style="white-space:pre-line;margin:0">' + esc(c.a) + '</p></div><div class="row" style="margin-top:12px"><button type="button" class="primary" data-cd="yes">I knew it</button><button type="button" data-cd="no">Not yet</button></div>'
             : '<p class="small muted">Say the answer aloud, or write it, before you look.</p><button type="button" class="primary" data-cd="show">Show the answer</button>');
    box.setAttribute('data-id', c.id);
  }
  function all() {
    var n = [0, 0, 0, 0, 0]; C.forEach(function (c) { n[c.box - 1]++; });
    $('cdAll').innerHTML = (C.length ? '<p class="small muted" style="margin:0 0 8px">' + C.length + (C.length === 1 ? ' card' : ' cards') + '. In boxes 1 to 5: ' + n.join(', ') + '.</p>' : '<p class="small muted" style="margin:0">None yet.</p>') +
      '<ul class="loglist">' + C.slice().reverse().map(function (c) {
        return '<li><span>' + esc(c.q.length > 90 ? c.q.slice(0, 90) + '...' : c.q) + ' <span class="small muted">(' + esc(c.tag || '') + ', box ' + c.box + ')</span></span><span class="row" style="gap:6px"><button type="button" class="small" data-ed="' + esc(c.id) + '">Edit</button><button type="button" class="small" data-del="' + esc(c.id) + '">Delete</button></span></li>';
      }).join('') + '</ul>';
  }
  function draw() { rev(); all(); }
  function msg(t) { $('cdMsg').textContent = t; }
  function reset() { editing = null; $('cdQ').value = ''; $('cdA').value = ''; $('cdAddH').textContent = 'Add a card'; $('cdSave').textContent = 'Add the card'; $('cdCancel').hidden = true; }

  /* After a miss, ask why (learn.js keeps the answer in whyLog, and the mistake notebook shows it). Optional, and one press. */
  function clearWhy() { var w = $('cdWhy'); if (w) w.innerHTML = ''; }
  function askWhy(c) { var w = $('cdWhy'); if (w && D.learn && D.learn.whyHTML) w.innerHTML = D.learn.whyHTML({ t: c.q.length > 80 ? c.q.slice(0, 80) + '...' : c.q, src: 'card' }); }
  $('cdRev').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cd]'); if (!b) return;
    var id = $('cdRev').getAttribute('data-id'), c = C.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    var a = b.getAttribute('data-cd');
    if (a === 'show') { shown = true; rev(); return; }
    if (a === 'yes') { c.box = Math.min(5, c.box + 1); c.due = plus(GAP[c.box - 1]); clearWhy(); } else { c.box = 1; c.due = plus(1); askWhy(c); }
    shown = false; save(); draw();
  });
  $('cdAdd').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('cdQ').value.trim(), a = $('cdA').value.trim();
    if (!q || !a) { msg('Write both the question and the answer.'); return; }
    if (IDS.test(q + ' ' + a)) { msg('That looks like a hospital or ID number. Remove it: no patient details on a card.'); return; }
    if (editing) { var c = C.filter(function (x) { return x.id === editing; })[0]; if (c) { c.q = q; c.a = a; c.tag = $('cdTag').value; } msg('Card changed.'); }
    else { C.push({ id: 'c' + Date.now().toString(36), q: q, a: a, tag: $('cdTag').value, box: 1, due: today() }); msg('Card added. It is due today.'); }
    save(); reset(); draw();
  });
  $('cdCancel').addEventListener('click', function () { reset(); msg(''); });
  $('cdAll').addEventListener('click', function (e) {
    var ed = e.target.closest('[data-ed]'), dl = e.target.closest('[data-del]');
    if (ed) {
      var c = C.filter(function (x) { return x.id === ed.getAttribute('data-ed'); })[0]; if (!c) return;
      editing = c.id; $('cdQ').value = c.q; $('cdA').value = c.a; $('cdTag').value = c.tag || 'Other';
      $('cdAddH').textContent = 'Change this card'; $('cdSave').textContent = 'Save the change'; $('cdCancel').hidden = false; $('cdQ').focus();
    } else if (dl) {
      D.confirmBox('Delete this card?', 'It will be removed from this device.', 'Delete').then(function (ok) {
        if (!ok) return; C = C.filter(function (x) { return x.id !== dl.getAttribute('data-del'); }); save(); if (editing) reset(); draw();
      });
    }
  });
  $('cdOut').addEventListener('click', function () {
    if (!C.length) { D.toast('No cards yet'); return; }
    D.saveFile('My question cards.json', JSON.stringify({ app: 'dww-cards', v: 1, saved: today(), cards: C.map(function (c) { return { q: c.q, a: c.a, tag: c.tag }; }) }, null, 1), 'application/json');
  });
  $('cdIn').addEventListener('click', function () { $('cdFile').click(); });
  $('cdFile').addEventListener('change', function () {
    D.readFile($('cdFile')).then(function (t) {
      var o = JSON.parse(t); if (!o || o.app !== 'dww-cards' || !Array.isArray(o.cards)) throw new Error('not cards');
      var have = {}, n = 0; C.forEach(function (c) { have[c.q] = 1; });
      o.cards.forEach(function (x, i) {
        var q = String(x.q || '').trim(), a = String(x.a || '').trim(); if (!q || !a || have[q]) return;
        C.push({ id: 'c' + Date.now().toString(36) + i, q: q.slice(0, 2000), a: a.slice(0, 4000), tag: String(x.tag || 'Other').slice(0, 40), box: 1, due: today() }); have[q] = 1; n++;
      });
      save(); draw(); msg(n ? n + (n === 1 ? ' card added.' : ' cards added.') + ' Check the answers as you meet them.' : 'No new cards in that file.');
    }).catch(function () { msg('That file is not a set of question cards.'); }).then(function () { $('cdFile').value = ''; });
  });
  var st = document.querySelector('#cards [data-stamp]'); if (st) st.outerHTML = D.stamp('cards', 'My question cards');
  draw();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['cards.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
