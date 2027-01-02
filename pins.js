/* Department Without Walls (PG Edition), added in 0.18: the pin board and this week's goals.
   Residents asked for a place to keep viva questions, points from rounds and landmark papers, and a weekly list to tick off.
   Everything stays on this device. Nothing here is scored. */
(function () {
  var D = window.DWW; if (!D || !document.getElementById('pinAdd')) return;
  var esc = D.esc, $ = function (id) { return document.getElementById(id); };
  var IDS = /\b(\d{6,}|uhid|mrn|ip no|op no|cr no|mrd|aadhaar)\b/i;
  var P = D.store.get('pins', null) || [];
  function drawPins() {
    var f = $('pinF').value, L = P.filter(function (x) { return f === 'All' || x.k === f; });
    $('pinList').innerHTML = L.length ? '<ul class="loglist">' + L.slice().reverse().map(function (x) {
      return '<li><span><span class="small muted">' + esc(x.k) + ', ' + esc(D.fmt(D.parseD(x.d))) + '</span><br>' + esc(x.t) + '</span><button type="button" class="small" data-pindel="' + esc(x.id) + '" aria-label="Remove this pin">Remove</button></li>';
    }).join('') + '</ul>' : '<p class="small muted" style="margin:8px 0 0">' + (P.length ? 'None of this kind.' : 'Nothing pinned yet.') + '</p>';
  }
  $('pinAdd').addEventListener('submit', function (e) {
    e.preventDefault(); var t = $('pinT').value.trim();
    if (!t) { $('pinMsg').textContent = 'Write the point first.'; return; }
    if (IDS.test(t)) { $('pinMsg').textContent = 'That looks like a hospital or ID number. Remove it: no patient details here.'; return; }
    P.push({ id: 'p' + Date.now().toString(36), d: D.iso(D.today()), k: $('pinK').value, t: t.slice(0, 400) }); D.store.set('pins', P);
    $('pinT').value = ''; $('pinMsg').textContent = 'Pinned.'; drawPins();
  });
  $('pinF').addEventListener('change', drawPins);
  $('pinList').addEventListener('click', function (e) { var b = e.target.closest('[data-pindel]'); if (!b) return; P = P.filter(function (x) { return x.id !== b.getAttribute('data-pindel'); }); D.store.set('pins', P); drawPins(); });
  $('pinWord').addEventListener('click', function () {
    if (!P.length) { $('pinMsg').textContent = 'Nothing pinned yet.'; return; }
    var b = [{ h: 1, t: 'My pin board' }, { kv: ['Date', D.fmt(D.today())] }];
    ['Viva question', 'Point from rounds', 'Landmark paper', 'To read', 'Other'].forEach(function (k) { var L = P.filter(function (x) { return x.k === k; }); if (!L.length) return; b.push({ h: 2, t: k }); L.forEach(function (x) { b.push({ li: x.t }); }); });
    D.saveFile('My pin board.docx', D.docx(b));
  });

  /* this week's goals: the week starts on Monday; what is unfinished is offered back, never carried over silently */
  var now = D.today(), mon = D.iso(D.addDays(now, -((now.getDay() + 6) % 7)));
  var W = D.store.get('weekgoals', null) || { wk: mon, items: [] };
  if (W.wk !== mon) { W = { wk: mon, items: [], last: { done: W.items.filter(function (x) { return x.done; }).length, total: W.items.length, open: W.items.filter(function (x) { return !x.done; }).map(function (x) { return x.t; }) } }; D.store.set('weekgoals', W); }
  function drawWeek() {
    $('wkList').innerHTML = W.items.length ? '<ul class="wklist">' + W.items.map(function (x, i) {
      return '<li><label class="chk"><input type="checkbox" data-wk="' + i + '"' + (x.done ? ' checked' : '') + '> <span' + (x.done ? ' class="done"' : '') + '>' + esc(x.t) + '</span></label><button type="button" class="link" data-wkdel="' + i + '" aria-label="Remove: ' + esc(x.t) + '">Remove</button></li>';
    }).join('') + '</ul>' : '<p class="small muted" style="margin:10px 0 0">No goals yet for this week.</p>';
    var d = W.items.filter(function (x) { return x.done; }).length, L = W.last, h = W.items.length ? d + ' of ' + W.items.length + ' done this week.' : '';
    if (L && L.total) h += ' Last week: ' + L.done + ' of ' + L.total + '.';
    $('wkNote').textContent = h;
    $('wkBack').innerHTML = L && L.open && L.open.length ? '<p class="small" style="margin:8px 0 4px">Left from last week:</p>' + L.open.map(function (t, i) { return '<button type="button" class="small" data-wkback="' + i + '">Add: ' + esc(t) + '</button>'; }).join(' ') + ' <button type="button" class="link" data-wkdrop="1">Let them go</button>' : '';
  }
  var saveW = function () { D.store.set('weekgoals', W); drawWeek(); };
  $('wkAdd').addEventListener('submit', function (e) { e.preventDefault(); var t = $('wkT').value.trim(); if (!t || IDS.test(t) || W.items.length >= 8) return; W.items.push({ t: t.slice(0, 120), done: false }); $('wkT').value = ''; saveW(); });
  $('wkBox').addEventListener('change', function (e) { var i = e.target.getAttribute('data-wk'); if (i !== null) { W.items[+i].done = e.target.checked; saveW(); } });
  $('wkBox').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-wkdel')) { W.items.splice(+b.getAttribute('data-wkdel'), 1); saveW(); }
    else if (b.hasAttribute('data-wkback')) { var i = +b.getAttribute('data-wkback'); if (W.items.length < 8) { W.items.push({ t: W.last.open[i], done: false }); W.last.open.splice(i, 1); saveW(); } }
    else if (b.hasAttribute('data-wkdrop')) { W.last.open = []; saveW(); }
  });
  var st = document.querySelector('#pins [data-stamp]'); if (st) st.outerHTML = D.stamp('pins', 'Pin board and weekly goals');
  drawPins(); drawWeek();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['pins.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
