/* Department Without Walls: shared helpers (storage, dates, files, dialogs) */
window.DWW = (function () {
  'use strict';
  var PREFIX = 'dww.';

  /* ---------- storage ----------
     On the resident's own device their work is kept (localStorage).
     On a shared device, or until they have said whose device it is, it lasts only until the tab closes (sessionStorage). */
  function box(kind) { try { var s = window[kind], t = PREFIX + 't'; s.setItem(t, '1'); s.removeItem(t); return s; } catch (e) { return null; } }
  var LS = box('localStorage'), SS = box('sessionStorage'), MEM = {};
  var memBox = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(MEM, k) ? MEM[k] : null; }, setItem: function (k, v) { MEM[k] = String(v); }, removeItem: function (k) { delete MEM[k]; }, key: function (i) { return Object.keys(MEM)[i] || null; } };
  Object.defineProperty(memBox, 'length', { get: function () { return Object.keys(MEM).length; } });
  var DEV = PREFIX + 'device';
  function keysOf(s) { var ks = []; try { for (var i = 0; i < s.length; i++) { var k = s.key(i); if (k && k.indexOf(PREFIX) === 0 && k !== DEV) ks.push(k); } } catch (e) {} return ks; }
  var ASKED = PREFIX.slice(0, -1) + '_asked';   /* set once the question has been answered on this device. It is not work: it is never moved, erased or backed up. (0.33) */
  /* ---------- 0.51 / 0.43 / 0.21: whose device, tab by tab ----------
     What was said in a tab stands for that tab. A tab set as shared, or one that holds work typed before anyone answered, is not switched to
     keeping its work by an answer given in another tab: its work is kept only by an answer given in the tab that holds it.
     When work typed in a tab joins work already kept, both stay: entries of both lists, and the kept entry where two share an id. */
  var NOTWORK51 = {}; ['ui', 'meta', 'entered'].forEach(function (k) { NOTWORK51[PREFIX + k] = 1; });
  var busy51 = [];   /* other holders of unsaved words in this page (the notebook) */
  /* Whether this tab holds work that was typed before it was keeping work. The tab's storage also holds small flags of the pages
     (a notice already shown, and the like), so the names in it are not the test: a mark is set when the toolkit itself writes work there. */
  var TEMP51 = PREFIX.slice(0, -1) + '_temp', tempMem51 = false;
  function mark51() { tempMem51 = true; try { if (SS) SS.setItem(TEMP51, '1'); } catch (e) {} }
  function unmark51() { tempMem51 = false; try { if (SS) SS.removeItem(TEMP51); } catch (e) {} }
  function temp51() { try { if (SS && SS.getItem(TEMP51) === '1') return true; } catch (e) {} return tempMem51 || busy51.some(function (f) { try { return !!f(); } catch (e) { return false; } }); }
  function join51(m, c) {
    var isO = function (x) { return !!x && typeof x === 'object' && !Array.isArray(x); };
    if (Array.isArray(m) && Array.isArray(c)) {
      var rec = function (a) { return a.every(function (x) { return x !== null && typeof x === 'object'; }); };
      if (!(rec(m) && rec(c))) return m;
      var key = function (x) { return isO(x) && (typeof x.id === 'string' || typeof x.id === 'number') ? 'i:' + x.id : 'j:' + JSON.stringify(x); }, have = {}, out = c.slice();
      c.forEach(function (x) { have[key(x)] = 1; }); m.forEach(function (x) { if (!have[key(x)]) out.push(x); });
      return out;
    }
    if (isO(m) && isO(c)) { var r = {}; Object.keys(c).forEach(function (k) { r[k] = c[k]; }); Object.keys(m).forEach(function (k) { r[k] = (k in c) ? join51(m[k], c[k]) : m[k]; }); return r; }
    return m;
  }
  function findMode() {
    try {
      if (SS && SS.getItem(DEV) === 'shared') return 'shared';
      if (LS && LS.getItem(DEV) === 'own') return (SS && SS.getItem(TEMP51) === '1') ? '' : 'own';
      if (LS && !LS.getItem(ASKED) && keysOf(LS).length) { LS.setItem(DEV, 'own'); LS.setItem(ASKED, '1'); return 'own'; }   // work kept here by a version from before the question was asked. Once the question has been answered, old work alone never switches saving back on.
    } catch (e) {}
    return '';
  }
  var mode = findMode(), devFns = [], endFns51 = [], born51 = Date.now();
  /* The answer in storage is read again before every read and write, so a tab left open cannot go on keeping work on a device
     that another tab has since set as shared (0.33). The other way round nothing moves by itself (0.51). */
  function sync() {
    var was = mode;
    try {
      if (!LS) return;
      var d = LS.getItem(DEV), temp = SS || memBox;
      if (mode === 'own' && d !== 'own') { mode = 'shared'; if (SS) SS.setItem(DEV, 'shared'); }
      else if (mode === '' && d === 'own' && !temp51()) {
        keysOf(temp).forEach(function (k) { if (LS.getItem(k) === null) LS.setItem(k, temp.getItem(k)); temp.removeItem(k); });   // display settings only: nothing that was typed is here
        mode = 'own';
      }
    } catch (e) {}
    if (mode !== was) setTimeout(function () { devFns.forEach(function (f) { try { f(mode, was); } catch (e) {} }); }, 0);
  }
  function back() { sync(); return mode === 'own' && LS ? LS : (SS || memBox); }
  function other51() { try { return !!LS && mode !== 'own' && LS.getItem(DEV) === 'own'; } catch (e) { return false; } }
  try { window.addEventListener('storage', function (e) { if (e.key === DEV || e.key === null) sync(); }); } catch (e) {}
  function setDevice(m) {
    try {
      var temp = SS || memBox, was = mode;
      if (m === 'own') {
        if (!LS) return false;
        keysOf(temp).forEach(function (k) {
          var t = temp.getItem(k), cur = LS.getItem(k);
          if (cur !== null && cur !== t) { if (NOTWORK51[k]) t = cur; else { try { t = JSON.stringify(join51(JSON.parse(t), JSON.parse(cur))); } catch (x) {} } }
          LS.setItem(k, t); temp.removeItem(k);
        });
        LS.setItem(DEV, 'own'); LS.setItem(ASKED, '1'); if (SS) SS.removeItem(DEV); mode = 'own'; unmark51();
      } else if (LS && mode !== 'own' && LS.getItem(DEV) === 'own') {
        if (SS) SS.setItem(DEV, 'shared'); mode = 'shared';   // another tab keeps work on this device: "shared", said here, is for this tab, and takes nothing out of what that tab keeps
      } else {
        if (LS) { LS.setItem(ASKED, '1'); LS.removeItem(DEV); keysOf(LS).forEach(function (k) { temp.setItem(k, LS.getItem(k)); LS.removeItem(k); }); }   // the answer goes first, so that no other tab writes here while the work moves out. It goes when this tab closes.
        if (SS) SS.setItem(DEV, 'shared'); mode = 'shared';
      }
      if (mode !== was) setTimeout(function () { devFns.forEach(function (f) { try { f(mode, was, true); } catch (e) {} }); }, 0);
      return true;
    } catch (e) { return false; }
  }
  /* End session: for a tab that is not keeping work. Everything this edition holds in the tab goes now, the boxes on the page are emptied,
     and a page brought back by Back is loaded afresh. Nothing kept on a device set as someone's own is touched. */
  var ENDED51 = PREFIX.slice(0, -1) + '_ended';
  function endSession() {
    sync(); if (mode === 'own') return false;
    try { var temp = SS || memBox; keysOf(temp).forEach(function (k) { temp.removeItem(k); }); MEM = {}; } catch (e) {}
    unmark51();
    try { if (SS) SS.setItem(ENDED51, String(Date.now())); } catch (e) {}
    endFns51.forEach(function (f) { try { f(); } catch (e) {} });
    try {
      [].forEach.call(document.querySelectorAll('textarea, input, select'), function (el) {
        if (el.type === 'checkbox' || el.type === 'radio') el.checked = el.defaultChecked;
        else if (el.tagName === 'SELECT') el.selectedIndex = 0;
        else if (el.type !== 'hidden' && el.type !== 'button' && el.type !== 'submit' && el.type !== 'file') el.value = '';
      });
    } catch (e) {}
    return true;
  }
  try {
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      try { var t = SS && +SS.getItem(ENDED51); if (t && t > born51) location.reload(); } catch (x) {}
    });
    /* In a tab that is not keeping work the browser is asked not to remember what was typed into a box, so that Back does not bring it back. */
    document.addEventListener('focusin', function (e) {
      var el = e.target; if (mode === 'own' || !el || !el.matches) return;
      try { if (el.matches('textarea, input, select') && el.getAttribute('autocomplete') !== 'off') el.setAttribute('autocomplete', 'off'); } catch (x) {}
    }, true);
  } catch (e) {}
  /* ---------- what looks like a hospital or ID number is never kept (0.33) ----------
     While a box on the page holds such text, nothing typed on that page is written to this device, and whatever was written since the
     reader went into that box is taken back, so that a number typed one digit at a time leaves no part of itself behind.
     Copying, Word files and downloads wait as well, and a print shows a notice in place of the page. Display settings are still kept.
     Boxes that are meant to hold figures (a backup's text, marks, a blueprint) carry data-idok or are named in IDOK. */
  var IDRE = /\b(\d{6,}|uhid|mrn|ip no|op no|cr no|mrd|aadhaar)\b/i;
  var FREE = 'textarea, input[type=text], input:not([type])', IDOK = /^(pasteBox|iaData|pcQ|rvIn)$/, FREEKEYS = ['ui', 'meta'];
  var held = [], edit = null, lastSkip = 0;
  var IDTEXT = 'This looks like a hospital or ID number. Nothing typed on this page is kept, copied or downloaded until you take it out. A laboratory count can be written with commas.';
  function isFree(el) { try { return !!(el && el.matches && el.matches(FREE) && !el.readOnly && !IDOK.test(el.id || '') && !el.closest('[data-idok]')); } catch (e) { return false; } }
  function holding() {
    held = held.filter(function (el) { return el.isConnected && IDRE.test(el.value || ''); });
    try { document.documentElement.classList.toggle('idhold', held.length > 0); } catch (e) {}
    idBar();
    return held.length > 0;
  }
  /* While a box holds a number, nothing on the page is kept. The box may be in a tab that is not showing, so the page's header says so
     for as long as it lasts, names the tab, and has a button that goes to the box. */
  function tabOf(el) {
    var sec = el && el.closest ? el.closest('section[id]') : null, t = sec ? document.querySelector('[data-tab="' + sec.id + '"], [aria-controls="' + sec.id + '"], a[href="#' + sec.id + '"]') : null;
    return { sec: sec, away: !el.offsetParent, name: t ? (t.textContent || '').replace(/\s+/g, ' ').trim() : '' };
  }
  function idShow() {
    var el = held[0]; if (!el) return; var w = tabOf(el);
    if (w.away && w.sec) { try { location.hash = '#' + w.sec.id; } catch (e) {} setTimeout(function () { try { el.focus(); } catch (e) {} }, 400); }
    else { try { el.focus(); } catch (e) {} }
  }
  function idBar() {
    try {
      var bar = document.getElementById('idBar');
      if (!held.length) { if (bar) bar.remove(); return; }
      if (!bar) {
        bar = document.createElement('div'); bar.id = 'idBar'; bar.className = 'idbar'; bar.setAttribute('role', 'status');
        bar.innerHTML = '<b>Nothing on this page is being kept.</b> <span></span> <button type="button">Show me the box</button>';
        bar.querySelector('button').addEventListener('click', idShow);
        var top = document.querySelector('.top'); if (top) top.appendChild(bar); else document.body.insertBefore(bar, document.body.firstChild);
      }
      var w = tabOf(held[0]), s = 'A box ' + (w.away ? (w.name ? 'under ' + w.name : 'in another part of this page') : 'on this page') + ' holds what looks like a hospital or ID number. Take it out, and saving starts again.';
      var sp = bar.querySelector('span'); if (sp.textContent !== s) sp.textContent = s;
    } catch (e) {}
  }
  function skipped() {
    var n = Date.now();
    if (n - lastSkip > 8000 && held[0] && document.activeElement !== held[0]) { lastSkip = n; setTimeout(function () { toast('Not kept: a box on this page holds what looks like a hospital or ID number. Take it out first.'); }, 0); }
  }
  function takeBack() {
    if (!edit) return; var s = back();
    Object.keys(edit.prior).forEach(function (k) { try { if (edit.prior[k] === null) s.removeItem(PREFIX + k); else s.setItem(PREFIX + k, edit.prior[k]); } catch (e) {} });
  }
  function idNote(el, on) {
    try {
      if (on && !el._idn) {
        var n = document.createElement('p'); n.className = 'idnote'; n.setAttribute('role', 'alert'); n.id = 'idn' + Math.random().toString(36).slice(2, 8); n.textContent = IDTEXT;
        el.insertAdjacentElement('afterend', n); el._idn = n; el.setAttribute('aria-invalid', 'true');
        el.setAttribute('aria-describedby', ((el.getAttribute('aria-describedby') || '') + ' ' + n.id).trim());
      } else if (!on && el._idn) {
        el.setAttribute('aria-describedby', (el.getAttribute('aria-describedby') || '').replace(el._idn.id, '').trim()); if (!el.getAttribute('aria-describedby')) el.removeAttribute('aria-describedby');
        el.removeAttribute('aria-invalid'); el._idn.remove(); el._idn = null;
      }
    } catch (e) {}
  }
  /* a refusal that the reader can act on: when the box is in another tab of the page, the message says which, and opens it */
  function idStop(what) {
    if (!holding()) return false;
    var w = tabOf(held[0]);
    toast(w.away ? 'Nothing is ' + what + ' yet. A box ' + (w.name ? 'under ' + w.name : 'in another part of this page') + ' holds what looks like a hospital or ID number. Take it out first.' : 'Take out the hospital or ID number first. Nothing is ' + what + ' while it is on the page.');
    idShow();
    return true;
  }
  try {
    document.addEventListener('focusin', function (e) { var el = e.target; if (isFree(el) && (!edit || edit.el !== el)) edit = { el: el, prior: {} }; }, true);
    window.addEventListener('hashchange', function () { if (held.length) setTimeout(holding, 350); });
    document.addEventListener('input', function (e) {   // on the way down, before the tool's own listener saves anything
      var el = e.target; if (!isFree(el)) return;
      if (!edit || edit.el !== el) edit = { el: el, prior: {} };
      var bad = IDRE.test(el.value || ''), i = held.indexOf(el);
      if (bad && i < 0) { held.push(el); takeBack(); idNote(el, true); holding(); return; }
      if (!bad && i >= 0) { held.splice(i, 1); idNote(el, false); holding(); }
      /* A long piece of writing is not all lost to one number at its end: whenever the text before the cursor does not end in a digit,
         what has been kept so far is taken as safe, and a later number takes back only what was written after that point. */
      if (!bad) { var c = el.selectionStart, before = (el.value || '').slice(0, typeof c === 'number' ? c : (el.value || '').length); if (!/\d$/.test(before)) edit.prior = {}; }
    }, true);
  } catch (e) {}
  /* which saved parts hold text that looks like an identifier: asked before a backup file is made */
  function idScan() {
    var out = [], all = store.all();
    Object.keys(all).forEach(function (k) {
      if (FREEKEYS.indexOf(k) >= 0) return; var hit = false;
      (function walk(v) { if (hit) return; if (typeof v === 'string') { if (v.length < 4000 && IDRE.test(v) && !/^\d{8}$/.test(v) && !/^https?:/.test(v)) hit = true; } else if (v && typeof v === 'object') Object.keys(v).forEach(function (x) { walk(v[x]); }); })(all[k]);
      if (hit) out.push(k);
    });
    return out;
  }
  /* ---------- 0.52 / 0.44 / 0.22: two tabs, one record. The same routine in the three editions ----------
     base52[k] is key k as this page knows it: what it first read, or last wrote. An entry that another tab adds is learnt when the page reads the key again; an entry that the
     other tab CHANGED is not, because a form on this page may still show the older words. At a write, if the saved text is not what the page knows, another tab has written:
     - what only this page changed is written, what only the other tab changed stays, entry by entry and field by field (as since 0.50);
     - where both changed the same words, the words that are already saved stay, and this page's entry is HELD beside them until the reader chooses. Nothing is overwritten in silence;
     - an entry that was deleted in one tab while it was being changed in the other is not put back in silence either: it is held, and the reader chooses.
     Numbers, ticks and the lists the toolkit keeps for itself (QUIET52) are settled without a question: the last one wins. */
  var base52 = {}, found52 = [], HELD52 = 'held52';
  var QUIET52 = /^(held52|readh|vivaSR|vivaDay|seenSR|timer|level|signals|heavy|offlineTold|home37|brought37|last|path|five|again|nums|gcLast|lip36)$/;
  function eq50(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function obj50(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function empty50(x) { return x === '' || x === null || x === undefined || (Array.isArray(x) && !x.length) || (obj50(x) && !Object.keys(x).length); }
  function recs52(a) { return Array.isArray(a) && a.every(function (x) { return x !== null && typeof x === 'object'; }); }
  function key52(x) { return obj50(x) && (typeof x.id === 'string' || typeof x.id === 'number') ? 'i:' + x.id : 'j:' + JSON.stringify(x); }
  function keys50(list) { var n = {}; return list.map(function (x) { var k = key52(x); n[k] = (n[k] || 0) + 1; return k + '#' + n[k]; }); }
  /* what the page may be taken to know after it has read v: new entries and new names are learnt, changed ones are not */
  function learn52(b, v) {
    if (b === undefined) return v;
    if (recs52(b) && recs52(v)) { var kb = keys50(b), out = b.slice(); keys50(v).forEach(function (k, i) { if (kb.indexOf(k) < 0) out.push(v[i]); }); return out; }
    if (obj50(b) && obj50(v)) { var o = {}; Object.keys(b).forEach(function (k) { o[k] = k in v ? learn52(b[k], v[k]) : b[k]; }); Object.keys(v).forEach(function (k) { if (!(k in o)) o[k] = v[k]; }); return o; }
    return b;
  }
  function text52(x) { return typeof x === 'string' && x !== ''; }
  /* found: a list to which the clashes of this one entry are added, or null where the last one simply wins */
  function merge50(base, mine, cur, found, where) {
    if (eq50(mine, cur) || eq50(mine, base)) return cur;
    if (eq50(cur, base)) return mine;
    if (Array.isArray(mine) && Array.isArray(cur)) {
      if (!Array.isArray(base)) base = [];
      if (!(recs52(base) && recs52(mine) && recs52(cur))) {
        if (base.length === mine.length && mine.length === cur.length) return mine.map(function (x, i) { return merge50(base[i], x, cur[i], found, where); });
        if (found) { found.push({ m: mine, c: cur }); return cur; }
        return mine;
      }
      var kb = keys50(base), km = keys50(mine), kc = keys50(cur), B = {}, M = {}, out = [], ko = [];
      kb.forEach(function (k, i) { B[k] = base[i]; }); km.forEach(function (k, i) { M[k] = mine[i]; });
      cur.forEach(function (x, i) {
        var k = kc[i], f;
        if (k in M) {
          f = where && !where.length ? [] : found;   /* the list of entries itself: each entry has its own clash */
          out.push(k in B && !eq50(M[k], B[k]) ? merge50(B[k], M[k], x, f, where && !where.length ? [k] : where) : x); ko.push(k);
          if (f && f !== found && f.length) found52.push({ how: 'both', id: k, mine: M[k], theirs: x });
        }
        else if (k in B) { if (!eq50(x, B[k])) { out.push(x); ko.push(k); if (where && !where.length) found52.push({ how: 'kept', id: k, theirs: x }); } }   /* this page removed it; the other tab had changed it, so it stays, and the page says so */
        else { out.push(x); ko.push(k); }                                        /* the other tab added it */
      });
      mine.forEach(function (x, i) {
        var k = km[i]; if (ko.indexOf(k) >= 0) return;
        if (k in B && eq50(x, B[k])) return;                                      /* the other tab removed an entry this page did not touch */
        if (k in B && where && !where.length && /^i:/.test(k)) { found52.push({ how: 'gone', id: k, mine: x }); return; }   /* deleted there, changed here: held, not put back */
        var at = -1, j;
        for (j = i - 1; j >= 0 && at < 0; j--) { var p = ko.indexOf(km[j]); if (p >= 0) at = p + 1; }
        if (at < 0) { for (j = i + 1; j < mine.length && at < 0; j++) { var q = ko.indexOf(km[j]); if (q >= 0) at = q; } }
        if (at < 0) at = out.length;
        out.splice(at, 0, x); ko.splice(at, 0, k);
      });
      return out;
    }
    if (obj50(mine) && obj50(cur)) {
      if (!obj50(base)) base = {};
      var res = {}, all = {}, top = where && !where.length;
      [base, mine, cur].forEach(function (o) { Object.keys(o).forEach(function (k) { all[k] = 1; }); });
      Object.keys(all).forEach(function (k) {
        var b = base[k], m = mine[k], c = cur[k], v, f;
        if (eq50(m, c)) v = c;
        else if (eq50(m, b)) v = c;                                              /* the page did not change it */
        else if (eq50(c, b)) v = m;                                              /* only the page changed it */
        else if (b === undefined && empty50(m)) v = c;                           /* the page's empty starting value does not replace what another tab saved */
        else if (m === undefined) v = c;                                         /* removed here, changed there: it stays */
        else if (c === undefined && top && typeof m === 'object') { found52.push({ how: 'gone', id: 'k:' + k, mine: m }); v = undefined; }
        else { f = top ? [] : found; v = merge50(b, m, c, f, top ? [k] : where); if (top && f.length) found52.push({ how: 'both', id: 'k:' + k, mine: m, theirs: c }); }
        if (v !== undefined) res[k] = v;
      });
      return res;
    }
    if (found && (text52(mine) || text52(cur))) { found.push({ m: mine, c: cur }); return cur; }
    return mine;
  }
  function settle52(k, v, curRaw) {   /* the text to write for key k */
    var cur = JSON.parse(curRaw); found52 = [];
    if (QUIET52.test(k)) return JSON.stringify(merge50(base52[k], v, cur, null, null));
    var found = [], out = merge50(base52[k], v, cur, found, []);
    if (found.length) found52.push({ how: 'both', id: '', mine: v, theirs: cur });   /* a single text, or a plain list, kept under a key of its own */
    return JSON.stringify(out);
  }
  function hold52(k) {   /* this page's version of each entry that clashed, kept on the device beside the saved one until the reader chooses */
    var L = found52; found52 = []; if (!L.length) return;
    try {
      var s = back(), old = s.getItem(PREFIX + HELD52), H = old ? JSON.parse(old) : []; if (!Array.isArray(H)) H = [];
      L.forEach(function (x) { H = H.filter(function (h) { return !(h.k === k && h.id === x.id && h.tab === TAB52); }); H.push({ k: k, id: x.id, how: x.how, mine: x.mine, at: new Date().toISOString(), tab: TAB52, page: location.pathname.split('/').pop() || 'index.html' }); });
      s.setItem(PREFIX + HELD52, JSON.stringify(H));
    } catch (e) {}
    store.clashes52 = (store.clashes52 || 0) + L.length;
    clash52.forEach(function (f) { try { f(k, L); } catch (e) {} });
  }
  var clash52 = [], TAB52 = Math.random().toString(36).slice(2, 10);
  /* 0.52: the browser refused to keep something (it is full, or set to refuse). Whatever the tool then writes beside its button, the page says that it was not kept */
  var told52 = 0;
  function refused52(k, v) {
    if (FREEKEYS.indexOf(k) >= 0) return false;
    var NOT = 'Not kept: this browser refused to save. Copy what you wrote before you leave the page.';
    var say = function () { [].forEach.call(document.querySelectorAll('[role=status], [aria-live]'), function (e) { if (!(e.closest && e.closest('.modal, .nb51')) && !e.children.length && /^(Saved|Kept|Added|Recorded)\b/.test((e.textContent || '').trim())) e.textContent = NOT; }); };
    setTimeout(say, 0); setTimeout(say, 90); setTimeout(say, 400);
    /* and a tool that empties its boxes after saving does not empty them here: the words it was trying to keep go back where they were typed */
    var txt = ''; try { txt = JSON.stringify(v) || ''; } catch (e) {}
    var was = [].map.call(document.querySelectorAll('input[id], textarea[id]'), function (e) { return /^(checkbox|radio|file|hidden|button|submit|date|month|number)$/.test(e.type) || !(e.value || '').trim() || (e.closest && e.closest('.nb51')) || txt.indexOf(JSON.stringify(e.value.trim()).slice(1, -1)) < 0 ? null : [e.id, e.value]; }).filter(Boolean);
    var back52 = function () { was.forEach(function (x) { var e = document.getElementById(x[0]); if (e && !e.value) e.value = x[1]; }); };
    setTimeout(back52, 0); setTimeout(back52, 120);
    if (Date.now() - told52 > 60000) { told52 = Date.now(); setTimeout(function () { try { toast(NOT); } catch (e) {} }, 0); }
    return false;
  }
  var store = {
    get: function (k, d) {
      try {
        var v = back().getItem(PREFIX + k), o = v === null ? undefined : JSON.parse(v);
        if (FREEKEYS.indexOf(k) < 0) base52[k] = k in base52 && !/^f\./.test(k) ? (o === undefined ? base52[k] : learn52(base52[k], JSON.parse(v))) : (v === null ? undefined : JSON.parse(v));   /* the forms (f.) read again before every write and ask for themselves */
        return v === null ? d : o;
      } catch (e) { return d; }
    },
    set: function (k, v) {
      try {
        var s = back(), key = PREFIX + k;
        if (FREEKEYS.indexOf(k) < 0) {
          if (holding()) { skipped(); return true; }   // not a failure of the browser: the page says why, beside the box
          if (edit && !(k in edit.prior)) edit.prior[k] = s.getItem(key);
        }
        var out50 = JSON.stringify(v), cur50, clash = false;
        if (FREEKEYS.indexOf(k) < 0 && (k in base52)) {
          cur50 = s.getItem(key);
          if (cur50 === null && !empty50(base52[k]) && typeof base52[k] === 'object' && !QUIET52.test(k)) cur50 = Array.isArray(base52[k]) ? '[]' : '{}';   /* cleared in another tab: what this page did not touch is not brought back */
          if (cur50 !== null && cur50 !== JSON.stringify(base52[k]) && cur50 !== out50) { try { out50 = settle52(k, v, cur50); clash = found52.length > 0; store.merged50 = (store.merged50 || 0) + 1; } catch (x) { out50 = JSON.stringify(v); found52 = []; } }
        }
        s.setItem(key, out50); if (s.getItem(key) !== out50) return refused52(k, v);   /* read back: a write that was not kept is not reported as kept */
        if (FREEKEYS.indexOf(k) < 0) base52[k] = JSON.parse(JSON.stringify(v));
        if (clash) hold52(k);
        return true;
      } catch (e) { return refused52(k, v); }
    },
    del: function (k) { delete base52[k]; try { var s = back(); if (edit && !(k in edit.prior)) edit.prior[k] = s.getItem(PREFIX + k); s.removeItem(PREFIX + k); } catch (e) {} },
    all: function () { var o = {}, s = back(); try { keysOf(s).forEach(function (k) { o[k.slice(PREFIX.length)] = JSON.parse(s.getItem(k)); }); } catch (e) {} return o; },
    clear: function () { base52 = {}; var s = back(); try { keysOf(s).forEach(function (k) { s.removeItem(k); }); } catch (e) {} },
    has50: function (k) { return k in base52; },
    onClash: function (f) { clash52.push(f); },
    forget52: function () { base52 = {}; },   /* whose device this is has changed: what the page knew belongs to the other place */
    /* the reader's choice. pick: 'mine', 'theirs' or 'both'. Reads and writes the saved copy itself, not what this page remembers */
    settle: function (h, pick) {
      try {
        var s = back(), key = PREFIX + h.k, raw = s.getItem(key), cur = raw === null ? (Array.isArray(h.mine) ? [] : undefined) : JSON.parse(raw), H = JSON.parse(s.getItem(PREFIX + HELD52) || '[]'), i;
        if (pick === 'mine0') { /* nothing to write */ }
        else if (pick !== 'theirs') {
          if (!h.id) cur = h.mine;
          else if (/^k:/.test(h.id)) { cur = obj50(cur) ? cur : {}; if (pick === 'mine') cur[h.id.slice(2)] = h.mine; else return false; }
          else {
            cur = Array.isArray(cur) ? cur : []; i = keys50(cur).indexOf(h.id);
            if (pick === 'mine') { if (i >= 0) cur[i] = h.mine; else cur.push(h.mine); }
            else { var two = JSON.parse(JSON.stringify(h.mine)); if (typeof two.id === 'number') two.id = Date.now(); else two.id = String(two.id) + '-2' + Math.random().toString(36).slice(2, 5); cur.splice(i >= 0 ? i + 1 : cur.length, 0, two); }
          }
          var out = JSON.stringify(cur); s.setItem(key, out); if (s.getItem(key) !== out) return false;
        } else if (h.how === 'kept') {   /* the entry this page had deleted: delete it after all */
          i = keys50(Array.isArray(cur) ? cur : []).indexOf(h.id); if (i >= 0) { cur.splice(i, 1); s.setItem(key, JSON.stringify(cur)); }
        }
        H = H.filter(function (x) { return !(x.k === h.k && x.id === h.id && x.at === h.at); });
        if (H.length) s.setItem(PREFIX + HELD52, JSON.stringify(H)); else s.removeItem(PREFIX + HELD52);
        return true;
      } catch (e) { return false; }
    },
    heldNow: function () { try { var H = JSON.parse(back().getItem(PREFIX + HELD52) || '[]'); return Array.isArray(H) ? H : []; } catch (e) { return []; } },
    savedOf: function (h) { try { var raw = back().getItem(PREFIX + h.k), cur = raw === null ? undefined : JSON.parse(raw); if (!h.id) return cur; if (/^k:/.test(h.id)) return cur ? cur[h.id.slice(2)] : undefined; var i = keys50(Array.isArray(cur) ? cur : []).indexOf(h.id); return i < 0 ? undefined : cur[i]; } catch (e) { return undefined; } },
    ok: function () { return !!(LS || SS); }
  };

  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- dates (local, never UTC for calendar dates) ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parseD(s) { if (!s) return null; var a = String(s).split('-').map(Number); if (!a[0]) return null; return new Date(a[0], (a[1] || 1) - 1, a[2] || 1); }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function ym(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
  function ymd(d) { return '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function addMonths(d, n) { var r = new Date(d.getFullYear(), d.getMonth() + n, 1); var last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate(); r.setDate(Math.min(d.getDate(), last)); return r; }
  function today() { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  function days(a, b) { return Math.round((b - a) / 86400000); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(d) { return d ? d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() : ''; }
  function fmtMY(d) { return d ? MON[d.getMonth()] + ' ' + d.getFullYear() : ''; }
  function fmtM(d) { return d ? MON[d.getMonth()] + ' ' + String(d.getFullYear()).slice(2) : ''; }

  /* ---------- residency profile ---------- */
  var ROTA = [
    { n: 'General psychiatry (ward and OPD)', k: 'gen', s: 1, d: 6 },
    { n: 'Clinical psychology', k: 'psy', s: 7, d: 1 },
    { n: 'Emergency and internal medicine', k: 'med', s: 8, d: 1 },
    { n: 'Neurology', k: 'neuro', s: 9, d: 2 },
    { n: 'General psychiatry (ward and OPD)', k: 'gen', s: 11, d: 2 },
    { n: 'Child and adolescent psychiatry', k: 'cap', s: 13, d: 3 },
    { n: 'Addiction psychiatry', k: 'add', s: 16, d: 3 },
    { n: 'District Residency Programme', k: 'drp', s: 19, d: 3 },
    { n: 'Consultation-liaison psychiatry', k: 'cl', s: 22, d: 3 },
    { n: 'Community psychiatry', k: 'comm', s: 25, d: 2 },
    { n: 'Psychiatric hospital and forensic psychiatry', k: 'foren', s: 27, d: 1 },
    { n: 'Elective', k: 'elect', s: 28, d: 2 },
    { n: 'General psychiatry (ward and OPD)', k: 'gen', s: 30, d: 7 }
  ];
  /* Two-year courses (DNB after a diploma, DPM): a common 24-month pattern. The department sets the real one. (0.28) */
  var ROTA2 = [
    { n: 'General psychiatry (ward and OPD)', k: 'gen', s: 1, d: 5 },
    { n: 'Clinical psychology', k: 'psy', s: 6, d: 1 },
    { n: 'Emergency and internal medicine', k: 'med', s: 7, d: 1 },
    { n: 'Neurology', k: 'neuro', s: 8, d: 1 },
    { n: 'Child and adolescent psychiatry', k: 'cap', s: 9, d: 2 },
    { n: 'Addiction psychiatry', k: 'add', s: 11, d: 2 },
    { n: 'Consultation-liaison psychiatry', k: 'cl', s: 13, d: 2 },
    { n: 'Community psychiatry', k: 'comm', s: 15, d: 1 },
    { n: 'Psychiatric hospital and forensic psychiatry', k: 'foren', s: 16, d: 1 },
    { n: 'Elective', k: 'elect', s: 17, d: 1 },
    { n: 'General psychiatry (ward and OPD)', k: 'gen', s: 18, d: 7 }
  ];
  /* The four courses (0.28). by: who sets the course's rules. Dates: NMC for MD (PGMER-2023 and the MD Psychiatry guidelines); NBEMS notice of November 2023 for DNB
     (protocol 180 days and thesis 26 months for three years; 90 days and 15 months for two years after a diploma); a DPM's are set by its university or board. */
  var COURSES = { md: { n: 'MD Psychiatry', m: 36, by: 'NMC' }, dnb: { n: 'DNB Psychiatry', m: 36, by: 'NBEMS' }, dnb2: { n: 'DNB Psychiatry after a diploma', m: 24, by: 'NBEMS' }, dpm: { n: 'DPM', m: 24, by: 'university or board' } };
  function courseOf(p) { var c = p && p.course; return COURSES[c] ? c : 'md'; }
  function courseMonths(p) { return COURSES[courseOf(p)].m; }
  function courseName(p) { return COURSES[courseOf(p)].n; }
  function isNB(p) { var c = courseOf(p); return c === 'dnb' || c === 'dnb2'; }
  function protoFor(j, c) { return c === 'dnb' ? addDays(j, 180) : c === 'dnb2' ? addDays(j, 90) : addDays(addMonths(j, 6), -1); }
  function thesisFor(j, c, exam) { return c === 'dnb' ? addMonths(j, 26) : c === 'dnb2' ? addMonths(j, 15) : addMonths(new Date(exam.getFullYear(), exam.getMonth(), 1), -6); }
  var POSTING_KINDS = [
    ['gen', 'General psychiatry'], ['cap', 'Child and adolescent'], ['add', 'Addiction'], ['cl', 'Consultation-liaison'],
    ['neuro', 'Neurology'], ['comm', 'Community'], ['elect', 'Elective'], ['med', 'Emergency and medicine'],
    ['foren', 'Psychiatric hospital and forensic'], ['psy', 'Clinical psychology'], ['drp', 'District Residency'], ['other', 'Other']
  ];

  function profileDefaults(join, course) {
    var j = join || new Date(today().getFullYear(), today().getMonth(), 1);
    var c = COURSES[course] ? course : 'md', len = COURSES[c].m;
    var exam = addMonths(j, len - 1);
    return {
      name: '', university: '', college: '', course: c, uniType: '', internal: '', pat: null,
      join: iso(j), exam: ym(exam), drpSem: len === 36 ? '4' : '', drpStart: '',
      protocolDue: iso(protoFor(j, c)),
      thesisDue: iso(thesisFor(j, c, exam)),
      rota: (len === 36 ? ROTA : ROTA2).map(function (r) { return { n: r.n, k: r.k, s: r.s, d: r.d }; }),
      done: {}, custom: []
    };
  }
  function exampleProfile() {
    var t = today();
    var j = new Date(t.getFullYear(), t.getMonth() - 10, 1);
    var p = profileDefaults(j);
    p.name = 'Example resident';
    p.example = true;
    p.done = { guide: iso(addDays(j, 10)), elog: iso(addDays(j, 7)), topic: iso(addMonths(j, 3)), rc: iso(addMonths(j, 5)), protocol: iso(addDays(addMonths(j, 6), -3)), iec: iso(addMonths(j, 7)), ctri: iso(addMonths(j, 7)) };
    return p;
  }
  function getProfile() { return store.get('profile', null); }
  function monthOf(p, d) {
    var j = parseD(p.join); if (!j) return 0;
    var k = (d.getFullYear() - j.getFullYear()) * 12 + (d.getMonth() - j.getMonth());
    if (d.getDate() < j.getDate()) k -= 1;
    return k + 1;
  }
  function monthStart(p, k) { return addMonths(parseD(p.join), k - 1); }
  function monthEnd(p, k) { return addDays(addMonths(parseD(p.join), k), -1); }
  function postingAt(p, k) {
    var hit = null; (p.rota || []).forEach(function (r) { if (k >= +r.s && k < +r.s + +r.d) hit = r; });
    return hit;
  }

  /* ---------- toast, modal, confirm ---------- */
  var toastEl, modalEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }
  devFns.push(function (m, was, here) { if (here) return; toast(m === 'own' ? 'This device was set as your own in another tab. Your work is kept here now.' : 'This device was set as shared in another tab. What you type here now lasts only until this tab closes.'); });
  function modal(title, bodyHtml, actions) {
    if (!modalEl) {
      modalEl = document.createElement('div'); modalEl.className = 'modal'; modalEl.setAttribute('role', 'dialog'); modalEl.setAttribute('aria-modal', 'true'); modalEl.setAttribute('aria-labelledby', 'mTitle');
      modalEl.innerHTML = '<div class="box"><h2 id="mTitle"></h2><div id="mBody"></div><div class="row end" id="mAct" style="margin-top:16px"></div></div>';
      document.body.appendChild(modalEl);
      modalEl.addEventListener('click', function (e) { if (e.target === modalEl) closeModal(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalEl.classList.contains('open')) closeModal(); });
    }
    if (!modalEl.classList.contains('open')) from50 = document.activeElement;   /* 0.50: where the reader was, to go back to */
    modalEl.querySelector('#mTitle').textContent = title;
    modalEl.querySelector('#mBody').innerHTML = bodyHtml;
    var act = modalEl.querySelector('#mAct'); act.innerHTML = '';
    (actions || [{ label: 'Close' }]).forEach(function (a) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = a.label; if (a.primary) b.className = 'primary';
      b.addEventListener('click', function () { var keep = a.fn ? a.fn() : false; if (keep !== true) closeModal(); });
      act.appendChild(b);
    });
    modalEl.classList.add('open');
    /* 0.50: a panel opens at its top. A list of links used to open scrolled down to its Close button, the first thing in it that could take focus. */
    var f = modalEl.querySelector('#mBody textarea, #mBody input, #mBody select'), t50 = modalEl.querySelector('#mTitle');
    if (f) f.focus(); else if (t50) { t50.setAttribute('tabindex', '-1'); try { t50.focus({ preventScroll: true }); } catch (x) { t50.focus(); } }
    var bx50 = modalEl.querySelector('.box'); if (bx50) bx50.scrollTop = 0; modalEl.scrollTop = 0;
    return modalEl;
  }
  var from50 = null;
  function closeModal() {
    if (!modalEl) return; var was50 = modalEl.classList.contains('open'); modalEl.classList.remove('open');
    if (was50 && from50) { var f = from50, ae = document.activeElement; from50 = null; try { if (f.focus && document.contains(f) && (!ae || ae === document.body || modalEl.contains(ae))) f.focus({ preventScroll: true }); } catch (e) {} }
  }
  function confirmBox(title, text, yes) {
    return new Promise(function (res) {
      modal(title, '<p>' + esc(text) + '</p>', [{ label: 'Cancel', fn: function () { res(false); } }, { label: yes || 'Yes', primary: true, fn: function () { res(true); } }]);
    });
  }

  /* ---------- copy and files ---------- */
  function showText(title, text, note) {
    modal(title, (note ? '<p class="small muted">' + esc(note) + '</p>' : '') + '<textarea readonly id="mText"></textarea>', [{ label: 'Copy', primary: true, fn: function () { copy(text); return true; } }, { label: 'Close' }]);
    var ta = document.getElementById('mText'); ta.value = text; ta.focus(); ta.select();
  }
  function copy(text) {
    if (idStop('copied')) return Promise.resolve(false);
    var fail50 = function () {
      showText('Copy this text', text, 'Not copied for you: the browser did not allow it. Select all and copy.');
      setTimeout(function () { [].forEach.call(document.querySelectorAll('[role=status], [aria-live]'), function (e) { if (!e.closest('.modal') && /^Copied\b/.test((e.textContent || '').trim())) e.textContent = 'Not copied for you. The text is in the box on the screen: select it and copy it.'; }); }, 0);
      return false;
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { toast('Copied. This page cannot take a copy back.'); return true; }, fail50);
      }
    } catch (e) {}
    return Promise.resolve(fail50());
  }
  var inClaude = !!(window.claude && typeof window.claude.use === 'function');
  var dl = null;
  if (inClaude) { try { window.claude.use('downloads').then(function (d) { dl = d; }, function () {}); } catch (e) {} }
  var CLAUDE_OK = /\.(txt|json|md|docx|csv|html|pdf|xlsx|zip)$/i;
  function saveFile(name, data, mime) {
    if (idStop('downloaded')) return Promise.resolve(false);
    if (inClaude) {
      if (dl && CLAUDE_OK.test(name)) {
        return dl.save({ filename: name, data: data }).then(function () { toast('Saved'); return true; }, function (err) {
          if (err && err.code === 'declined') { toast('Not saved'); return false; }
          fallback(); return false;
        });
      }
      fallback(); return Promise.resolve(false);
    }
    try {
      var blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'text/plain' });
      var url = URL.createObjectURL(blob); var a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 2000);
      toast('Downloading ' + name + '. The file stays in your downloads until you delete it.'); return Promise.resolve(true);
    } catch (e) { fallback(); return Promise.resolve(false); }
    function fallback() {
      if (typeof data === 'string') showText(name, data, 'This viewer cannot save this kind of file. Copy the text below, or open the website version of the toolkit to download it.');
      else modal('Download not available here', '<p>This viewer cannot save this file. Open the website version of the toolkit to download it.</p>');
    }
  }
  function printPage() {
    if (idStop('printed')) return;
    if (inClaude) { modal('Printing', '<p>Printing is blocked inside the Claude viewer. Open the website version of the toolkit and print from there, or use Copy or Download.</p>'); return; }
    try { window.print(); } catch (e) { toast('Printing is not available here'); }
  }

  /* ---------- calendar ---------- */
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) { var out = []; while (line.length > 73) { out.push(line.slice(0, 73)); line = ' ' + line.slice(73); } out.push(line); return out.join('\r\n'); }
  function ics(events, calName) {
    var now = new Date(); var stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IToP//Department Without Walls//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + icsEsc(calName || 'Residency')];
    events.forEach(function (e, i) {
      L.push('BEGIN:VEVENT', 'UID:' + (e.uid || ('dww' + i + ymd(e.date))) + '@department-without-walls', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + ymd(e.date), 'DTEND;VALUE=DATE:' + ymd(addDays(e.date, 1)), 'SUMMARY:' + icsEsc(e.title));
      if (e.desc) L.push('DESCRIPTION:' + icsEsc(e.desc));
      if (e.alarm) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'TRIGGER:-P' + e.alarm + 'D', 'END:VALARM');
      L.push('END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function gcal(title, date, details) {
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + ymd(date) + '/' + ymd(addDays(date, 1)) + '&details=' + encodeURIComponent(details || '');
  }

  /* ---------- Word (.docx) writer: Times New Roman 12, 1.5 spacing, A4 ---------- */
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0, true); h.setUint16(8, 0, true);
      h.setUint16(10, 0, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true);
      h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0, true); c.setUint16(10, 0, true);
      c.setUint16(12, 0, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint16(30, 0, true); c.setUint16(32, 0, true); c.setUint16(34, 0, true); c.setUint16(36, 0, true);
      c.setUint32(38, 0, true); c.setUint32(42, offset, true);
      central.push(new Uint8Array(c.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var cdSize = central.reduce(function (s, a) { return s + a.length; }, 0);
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(4, 0, true); e.setUint16(6, 0, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
    e.setUint32(12, cdSize, true); e.setUint32(16, offset, true); e.setUint16(20, 0, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  function x(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ''); }
  /* blocks: [{h:1|2|3,t:'...'}, {p:'...'}, {li:'...'}, {kv:['Label','value']}] */
  function docx(blocks) {
    var body = blocks.map(function (b) {
      if (b.h) return '<w:p><w:pPr><w:pStyle w:val="Heading' + b.h + '"/></w:pPr><w:r><w:t xml:space="preserve">' + x(b.h === 1 ? b.t : b.t) + '</w:t></w:r></w:p>';
      if (b.kv) return '<w:p><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">' + x(b.kv[0]) + ': </w:t></w:r><w:r><w:t xml:space="preserve">' + x(b.kv[1]) + '</w:t></w:r></w:p>';
      var t = b.li !== undefined ? '\u2022 ' + b.li : (b.p || '');
      return String(t).split(/\n/).map(function (line) { return '<w:p>' + (b.li !== undefined ? '<w:pPr><w:ind w:left="360" w:hanging="360"/></w:pPr>' : '') + '<w:r><w:t xml:space="preserve">' + x(line) + '</w:t></w:r></w:p>'; }).join('');
    }).join('');
    var W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
    var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + W + '><w:body>' + body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>';
    var rpr = '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:color w:val="000000"/>';
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ' + W + '>' +
      '<w:docDefaults><w:rPrDefault><w:rPr>' + rpr + '<w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="en-IN"/></w:rPr></w:rPrDefault>' +
      '<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="360" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' +
      '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>' +
      '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr></w:style>' +
      '<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="60"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>' +
      '</w:styles>';
    var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    var drels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
    return zip([{ name: '[Content_Types].xml', data: ct }, { name: '_rels/.rels', data: rels }, { name: 'word/document.xml', data: doc }, { name: 'word/_rels/document.xml.rels', data: drels }, { name: 'word/styles.xml', data: styles }]);
  }

  /* ---------- CSV ---------- */
  function csvCell(v) { var s = String(v === undefined || v === null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function toCSV(rows) { return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n'; }
  function parseCSV(text) {
    var rows = [], row = [], f = '', q = false, i = 0, c;
    text = String(text).replace(/^\uFEFF/, '');
    for (; i < text.length; i++) {
      c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
      else f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    rows = rows.map(function (r) { return r.map(function (v) { return /^'[=+\-@\t\r]/.test(v) ? v.slice(1) : v; }); });   // undo the guard that export adds, so a round trip leaves the text as it was
    return rows.filter(function (r) { return r.some(function (v) { return String(v).trim() !== ''; }); });
  }

  /* ---------- backup ---------- */
  function backupText() { return JSON.stringify({ app: 'Department Without Walls', version: 1, saved: new Date().toString(), data: store.all() }, null, 1); }
  function restoreText(t) {
    var o = JSON.parse(t); if (!o || !o.data || typeof o.data !== 'object') throw new Error('Not a toolkit backup');
    if (o.app && o.app !== 'Department Without Walls') throw new Error('Not a backup from the PG Edition');   /* 0.51: a backup of the Faculty or the CAP Edition is refused here too, not only by the page that asks */
    /* Write every part, read each one back, and if any part was not kept put all of them back as they were. (0.33)
       The error says whether what was here before is intact, so that the page never reports a restore that did not happen. */
    var keys = Object.keys(o.data), s = back(), prior = {}, tried = [];
    keys.forEach(function (k) { try { prior[k] = s.getItem(PREFIX + k); } catch (e) { prior[k] = null; } });
    try {
      keys.forEach(function (k) {
        var t2 = JSON.stringify(o.data[k]); tried.push(k); s.setItem(PREFIX + k, t2);
        if (s.getItem(PREFIX + k) !== t2) throw new Error('not kept');
      });
    } catch (e) {
      var intact = true;
      tried.forEach(function (k) {
        try { if (prior[k] === null) s.removeItem(PREFIX + k); else s.setItem(PREFIX + k, prior[k]); } catch (x) {}
        try { if (s.getItem(PREFIX + k) !== prior[k]) intact = false; } catch (x) { intact = false; }
      });
      var err = new Error('Restore stopped'); err.stopped = true; err.intact = intact; throw err;
    }
    return keys.length;
  }
  function readFile(input) {
    return new Promise(function (res, rej) { var f = input.files && input.files[0]; if (!f) return rej(new Error('No file')); var r = new FileReader(); r.onload = function () { res(String(r.result)); }; r.onerror = rej; r.readAsText(f); });
  }

  /* ---------- hash tabs: <nav class="tabs" data-tabs> with <a href="#name"> and sections id="name" ---------- */
  /* a link can carry one argument after the tab name: page.html#tab:argument */
  function hashArg() { var h = (location.hash || '').slice(1), i = h.indexOf(':'); if (i < 0) return ''; try { return decodeURIComponent(h.slice(i + 1)); } catch (e) { return h.slice(i + 1); } }
  function tabs(nav, onShow) {
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
    var names = links.map(function (a) { return a.getAttribute('href').slice(1); });
    function show() {
      var raw = (location.hash || '').slice(1), h = raw.split(':')[0], el = null, sec;
      /* 0.34: an address may name something inside a section (an exercise, a form). The section that holds it is opened, and the page moves to it.
         Where the thing is drawn by a script after the page has loaded, the address is tried once more a moment later. */
      if (names.indexOf(h) < 0) {
        try { el = h && /^[A-Za-z][\w-]*$/.test(h) ? document.getElementById(h) : null;   /* 0.53: of a case under a heading, the heading */ } catch (e) { el = null; }
        sec = el && el.closest ? el.closest('section[id]') : null; while (sec && names.indexOf(sec.id) < 0) sec = sec.parentElement ? sec.parentElement.closest('section[id]') : null;   /* 0.49: a part inside a tab's section opens that tab, from any tab */
        if (sec && names.indexOf(sec.id) >= 0) h = sec.id; else { if (raw && !el && !show.again) { show.again = 1; setTimeout(show, 450); } el = null; h = names.indexOf(show.last) >= 0 && raw && !show.first ? show.last : names[0]; }
      }
      show.first = 0; show.last = h;
      names.forEach(function (n) { var s = document.getElementById(n); if (s) s.hidden = n !== h; });
      links.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + h ? 'true' : 'false'); });
      if (onShow) onShow(h);
      if (el) setTimeout(function () { try { el.scrollIntoView({ block: 'start' }); var hd = /^H[1-4]$/.test(el.tagName) ? el : el.querySelector('h2, h3'); if (hd) { if (!hd.hasAttribute('tabindex')) hd.setAttribute('tabindex', '-1'); hd.focus({ preventScroll: true }); } } catch (e) {} }, 30);
    }
    show.first = 1;
    window.addEventListener('hashchange', function () { show.again = 0; show(); }); show();
    return show;
  }

  /* ---------- residency milestones (shared by home, planner, seminars) ---------- */
  var THESIS_STAGES = ['Topic', 'Feasibility', 'Protocol', 'Committee and university', 'Ethics approval', 'Pilot', 'Data collection', 'Analysis', 'Writing', 'Submission', 'Paper'];
  function drpWindow(p) {
    var j = parseD(p.join);
    var s = p.drpStart ? parseD(p.drpStart) : (p.drpSem ? addMonths(j, (+p.drpSem - 1) * 6) : addMonths(j, 18));
    return { start: s, end: addDays(addMonths(s, 3), -1) };
  }
  function examDate(p) { var j = parseD(p.join); return (p.exam ? parseD(p.exam) : null) || addMonths(j, courseMonths(p) - 1); }
  function milestones(p, all) {
    if (!all && p.na) { var na = p.na; return milestones(p, true).filter(function (m) { return !na[m.id]; }); }   // what does not apply to this resident is left out everywhere but the planner's own lists
    var j = parseD(p.join); if (!j) return [];
    var exam = examDate(p);
    var thesisDue = parseD(p.thesisDue) || thesisFor(j, courseOf(p), exam);
    var protocolDue = parseD(p.protocolDue) || protoFor(j, courseOf(p));
    var LEN = courseMonths(p), sc = function (k) { return LEN === 36 ? k : Math.max(1, Math.round(k * LEN / 36)); };   /* a two-year course paces the suggestions over 24 months; first-year rules stay at month 12 */
    function endOf(k) { return addDays(addMonths(j, k), -1); }
    var iec = addMonths(protocolDue, 1), dcStart = addDays(iec, 14), dcEnd = addMonths(thesisDue, -4);
    var midT = (dcStart.getTime() + dcEnd.getTime()) / 2, mid = new Date(midT); mid = new Date(mid.getFullYear(), mid.getMonth(), mid.getDate());
    var drp = drpWindow(p);
    /* 0.33: the suggested steps keep their order whatever the dates. The topic is agreed before the protocol goes to the committee;
       and where the synopsis and thesis dates leave no room for the steps between them, those steps are left out and the plan says why. */
    var rcD = addMonths(protocolDue, -1), topicD = endOf(3); if (!(topicD < rcD)) topicD = addDays(rcD, -14); if (topicD < addDays(j, 15)) topicD = addDays(j, 15);
    var seqOK = addDays(dcStart, 27) < dcEnd && dcStart < mid && mid < dcEnd && dcEnd <= addMonths(thesisDue, -3);
    var L = [
      { id: 'elog', t: 'Set up your e-logbook and update it every week', d: addDays(j, 7), ty: 'rule', a: 'clinical', n: 'PGMER-2023 asks for a weekly e-logbook that your guide authenticates every month.' },
      { id: 'guide', t: 'Meet your thesis guide and agree how often you will meet', d: addDays(j, 14), ty: 'sug', a: 'thesis' },
      { id: 'topic', t: 'Thesis topic agreed with your guide', d: topicD, ty: 'sug', a: 'thesis' },
      { id: 'ptstart', t: 'Start your first supervised psychotherapy case', d: endOf(3), ty: 'con', a: 'therapy', n: 'IPS and IToP consensus on psychotherapy training (2025): training should begin within the first few months of residency.' },
      { id: 'mentor', t: 'A faculty mentor assigned for your ' + (LEN === 36 ? 'three' : 'two') + ' years', d: addDays(j, 84), ty: 'con', a: 'clinical', n: 'IPS and IToP consensus on faculty mentorship (2026): mentoring should begin at induction, within 8 to 12 weeks of joining, with the same mentor for three years and protected one-to-one time. Your thesis guide is your research mentor. Where a department is short of mentors, faculty from another college, or retired senior faculty, with at least ten years of experience can take part.' },
      { id: 'rc', t: 'Protocol to the department or institutional research committee', d: addMonths(protocolDue, -1), ty: 'sug', a: 'thesis' },
      { id: 'protocol', t: 'Protocol (synopsis) submitted to the university', d: protocolDue, ty: 'uni', a: 'thesis', n: 'Universities set different deadlines. Enter yours in your details.' },
      { id: 'iec', t: 'Ethics committee approval received', d: iec, ty: 'sug', a: 'thesis', n: 'A planning estimate: a month after the synopsis date. No participant can be enrolled before approval is in your hand.' },
      { id: 'ctri', t: 'CTRI registration, if your study is a clinical trial', d: addDays(iec, 10), ty: 'rule', opt: true, a: 'thesis', n: 'Register before the first participant is enrolled. Tick it off if your study is not a trial.' },
      { id: 'dcstart', t: 'Start data collection', d: dcStart, ty: 'sug', a: 'thesis', n: 'Only once ethics approval has been received and, for a clinical trial, the study is registered.' },
      { id: 'dchalf', t: 'Half of your sample recruited', d: mid, ty: 'sug', a: 'thesis' },
      { id: 'dcend', t: 'Data collection complete', d: dcEnd, ty: 'sug', a: 'thesis' },
      { id: 'analysis', t: 'Analysis done and tables drafted', d: addMonths(thesisDue, -3), ty: 'sug', a: 'thesis' },
      { id: 'draft', t: 'Full thesis draft to your guide', d: addMonths(thesisDue, -2), ty: 'sug', a: 'thesis' },
      { id: 'thesis', t: 'Thesis submitted to the university', d: thesisDue, ty: 'rule', a: 'thesis', n: 'NMC MD Psychiatry guidelines: at least six months before the theory and practical examinations. Whether it must also be accepted before you can sit the exam is set by your university, so check its ordinance.' },
      { id: 'rm', t: 'Online research methodology course certificate', d: endOf(12), ty: 'rule', a: 'courses', n: 'PGMER-2023: complete it in the first year. You need the certificate to sit the final exam.' },
      { id: 'ethics', t: 'Ethics course (Good Clinical Practice) certificate', d: endOf(12), ty: 'rule', a: 'courses', n: 'PGMER-2023: ideally in the first year. You need the certificate to sit the final exam.' },
      { id: 'bcls', t: 'BCLS and ACLS certificates', d: endOf(12), ty: 'rule', a: 'courses', n: 'PGMER-2023: ideally in the first year. You need them to sit the final exam.' },
      { id: 'pt30', t: '30 supervised psychotherapy hours logged', d: endOf(12), ty: 'sug', a: 'therapy', n: 'Pacing towards the NMC minimum of 100 supervised hours.' },
      { id: 'poster', t: 'Poster at a state, zonal or national conference', d: endOf(sc(18)), ty: 'sug', a: 'research', n: 'Any one of a poster, a podium talk or an accepted first-author paper meets the PGMER-2023 requirement. Aim for more than one.' },
      { id: 'drp', t: 'District Residency Programme begins', d: drp.start, ty: 'rule', a: 'drp', n: 'PGMER-2023: three months in a district hospital in the 3rd, 4th or 5th semester. You need the completion certificate to sit the final exam.' },
      { id: 'drpend', t: 'District Residency ends: collect your completion certificate', d: drp.end, ty: 'rule', a: 'drp' },
      { id: 'papersub', t: 'First-author paper submitted to a journal', d: endOf(sc(24)), ty: 'sug', a: 'research' },
      { id: 'pt65', t: '65 supervised psychotherapy hours logged', d: endOf(sc(24)), ty: 'sug', a: 'therapy' },
      { id: 'podium', t: 'Podium presentation at a conference', d: endOf(sc(30)), ty: 'sug', a: 'research' },
      { id: 'revision', t: 'Start structured revision for the final exam', d: addDays(thesisDue, 14), ty: 'sug', a: 'exam' },
      { id: 'mock1', t: 'Mock exam 1: long case and viva', d: addMonths(exam, -4), ty: 'sug', a: 'exam' },
      { id: 'eligible', t: 'Eligibility check: poster, podium talk or accepted first-author paper', d: addMonths(exam, -3), ty: 'rule', a: 'research', n: 'PGMER-2023 needs at least one of the three before the final exam. Some universities ask for more.' },
      { id: 'cme', t: 'Two CME programmes attended', d: addMonths(exam, -3), ty: 'rule', a: 'courses', n: 'NMC MD Psychiatry curriculum: at least two CME programmes in three years.' },
      { id: 'ptcases', t: 'Six to ten psychotherapy cases, each with a written formulation', d: addMonths(exam, -3), ty: 'con', a: 'therapy', n: 'IPS and IToP consensus on psychotherapy training (2025): at least 6 to 10 cases during training, with formulations documented and available to the external examiners at the final examination.' },
      { id: 'pt100', t: '100 supervised psychotherapy hours logged', d: addMonths(exam, -3), ty: 'rule', a: 'therapy', n: 'NMC MD Psychiatry curriculum: at least 100 supervised hours of psychological interventions, individual and group.' },
      { id: 'mock2', t: 'Mock exam 2: long case, short cases and viva', d: addDays(exam, -45), ty: 'sug', a: 'exam' },
      { id: 'exam', t: 'Final university examination', d: exam, ty: 'uni', a: 'exam', n: 'Set the month your university announces.' }
    ];
    if (!seqOK) {
      L = L.filter(function (m) { return ['dchalf', 'dcend', 'analysis', 'draft'].indexOf(m.id) < 0; });
      L.push({ id: 'thesiswin', t: 'Thesis dates to check with your guide: too little time between the synopsis and the thesis', d: dcStart, ty: 'sug', a: 'thesis', n: 'Between the synopsis date (' + fmt(protocolDue) + ') and the thesis date (' + fmt(thesisDue) + ') there is no room for ethics approval, data collection, analysis and a draft in that order. Those steps are not shown, because their dates would be out of order. Ask your guide which date can move, then change it in your details.' });
    }
    var inter = +p.internal || 0;
    if (inter) { for (var km = inter; km <= LEN - 6; km += inter) L.push({ id: 'int' + km, t: 'Internal examination, month ' + km, d: endOf(km), ty: 'uni', a: 'exam', n: 'Your college or university sets the real date. Add it under My own deadlines and tick this one off.' }); }
    if (isNB(p)) L.forEach(function (m) {
      if (m.id === 'exam') { m.t = 'DNB final examination'; m.n = 'NBEMS announces the session and its dates. Set the month in your details.'; return; }
      if (m.id === 'protocol') { m.t = 'Thesis protocol submitted to NBEMS'; m.ty = 'uni'; m.n = 'This date is 180 days from joining, from the NBEMS notice of November 2023. NBEMS revised its provisions in 2026: for the 2025 admission session onwards, the protocol is reported to be due within one year of the scheduled last date of joining. The earlier date is kept here so that nothing is missed. Read the current notice for your batch and change the date in your details.'; return; }
      if (m.id === 'thesis') { m.t = 'Thesis submitted to NBEMS'; m.ty = 'uni'; m.n = 'Within 26 months of joining for three-year courses (NBEMS notices of November 2023 and 2026). Trainees admitted from 2025 complete the Basic Course in Biomedical Research before submitting. An NBEMS notice of 2 July 2026 also sets outer limits: the thesis no later than two years after the scheduled end of training, accepted within two years of submission, and the course completed within seven years. Check the latest notice and the information bulletin for your exam session.'; return; }
      if (m.ty === 'rule') { m.ty = 'uni'; m.n = 'For MD, the rule is: ' + (m.n || 'set by the NMC.') + ' NBEMS sets its own requirements for DNB trainees. Check its information bulletin and your institution, then change this date or tick it off.'; }
    });
    if (courseOf(p) === 'dnb2') L.forEach(function (m) {   /* the two-year DNB after a diploma (0.28) */
      if (m.id === 'protocol' && m.n) m.n = m.n.replace('180 days from joining, from the NBEMS notice of November 2023', '90 days from joining, from the NBEMS notice of November 2023 for the two-year course after a diploma');
      if (m.id === 'thesis' && m.n) m.n = m.n.replace('Within 26 months of joining for three-year courses', 'Within 15 months of joining for the two-year course after a diploma');
    });
    if (isNB(p)) L.forEach(function (m) {   /* 0.35: the dates worked out for a DNB course are early planning dates. NBEMS revised its thesis provisions in 2026 and the notice has not been read here,
         so a worked-out date that has passed is marked for the resident to confirm (cf), never as overdue; the same words appear in the plan, the calendar, the copied summary and the printout */
      var two = courseOf(p) === 'dnb2';
      if (m.id === 'protocol' && !p.protoCustom) { m.cf = 1; m.n = 'An early planning date: ' + (two ? '90 days from joining, from the NBEMS notice of November 2023 for the two-year course after a diploma' : '180 days from joining, from the NBEMS notice of November 2023') + '. NBEMS revised its thesis provisions in 2026, and the date that binds you depends on your admission session. This toolkit has not read the current notice, so when this date passes it is marked "Confirm for your batch", not overdue. Ask your institution or NBEMS, then enter the date in your details.'; }
      if (m.id === 'thesis' && !p.thesisCustom) { m.cf = 1; m.n = 'An early planning date: when it passes it is marked "Confirm for your batch", not overdue. ' + (m.n || ''); }
    });
    if (isNB(p) && p.protoCustom) L.forEach(function (m) {   /* 0.33: a date the resident or the department entered is not described as one counted from the joining date */
      if (m.id === 'protocol' && m.n) m.n = m.n.replace(/^This date is (\d+ days from joining, from the NBEMS notice of November 2023[^.]*)\./, 'This is the date entered in your details, not one worked out here. For comparison: $1.');
    });
    if (courseOf(p) === 'dpm') L.forEach(function (m) {   /* the DPM (0.28): its university or board sets its rules */
      if (m.id === 'exam') { m.t = 'DPM final examination'; m.n = 'Your university or board sets the date. Set the month in your details.'; return; }
      if (m.id === 'protocol' || m.id === 'thesis') { m.ty = 'uni'; m.n = 'Whether your diploma needs a thesis or dissertation, and when, is set by your university or board. If it needs none, tick My course has no thesis in your details.'; return; }
      if (m.ty === 'rule') { m.ty = 'uni'; m.n = 'For MD, the rule is: ' + (m.n || 'set by the NMC.') + ' Your university or board sets the diploma\u2019s own requirements. Check them, then change this date or mark it as not applying, with your reason.'; }
    });
    if (LEN === 24 && !p.drpSem && !p.drpStart) L = L.filter(function (m) { return m.a !== 'drp'; });   /* 0.31: a two-year course shows District Residency only when a semester or a date is set */
    if (p.noThesis) { L = L.filter(function (m) { return m.a !== 'thesis'; }); L.forEach(function (m) { if (m.id === 'revision') m.d = addMonths(exam, -6); }); }   /* the resident said the course has no thesis (0.28). 0.33: revision no longer follows a thesis date that is not shown */
    (p.custom || []).forEach(function (c) { var d = parseD(c.d); if (d && c.t) L.push({ id: 'c_' + c.id, t: c.t, d: d, ty: 'own', a: 'own' }); });
    L.sort(function (a, b) { return a.d - b.d; });
    return L;
  }
  function msStatus(m, p, t) {
    if (p.na && p.na[m.id]) return 'na';
    if (p.done && p.done[m.id]) return 'done';
    var dd = days(t, m.d);
    if (dd < 0) return m.cf ? 'confirm' : 'late';   /* 0.35: a date this toolkit cannot vouch for is never called overdue */
    if (dd <= 30) return 'soon';
    return 'later';
  }

  /* ---------- textareas that grow with their text ---------- */
  function grow(el) { if (!el || el.tagName !== 'TEXTAREA' || !el.offsetParent) return; el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight + 3, 1400) + 'px'; }
  function autogrow(root) {
    if (!root) return;
    root.addEventListener('input', function (e) { grow(e.target); });
    var run = function () { [].slice.call(root.querySelectorAll('textarea')).forEach(grow); };
    run(); return run;
  }

  return {
    grow: grow, autogrow: autogrow,
    THESIS_STAGES: THESIS_STAGES, drpWindow: drpWindow, examDate: examDate, milestones: milestones, msStatus: msStatus,
    store: store, esc: esc, parseD: parseD, iso: iso, ym: ym, ymd: ymd, addDays: addDays, addMonths: addMonths, today: today, days: days,
    fmt: fmt, fmtMY: fmtMY, fmtM: fmtM, MON: MON, ROTA: ROTA, POSTING_KINDS: POSTING_KINDS,
    ROTA2: ROTA2, COURSES: COURSES, courseOf: courseOf, courseMonths: courseMonths, courseName: courseName, isNB: isNB, protoFor: protoFor, thesisFor: thesisFor,
    profileDefaults: profileDefaults, exampleProfile: exampleProfile, getProfile: getProfile, monthOf: monthOf, monthStart: monthStart, monthEnd: monthEnd, postingAt: postingAt,
    toast: toast, modal: modal, closeModal: closeModal, confirmBox: confirmBox, showText: showText, copy: copy, saveFile: saveFile, printPage: printPage, inClaude: inClaude,
    ics: ics, gcal: gcal, docx: docx, toCSV: toCSV, parseCSV: parseCSV, backupText: backupText, restoreText: restoreText, hashArg: hashArg, readFile: readFile, tabs: tabs,
    device: function () { sync(); return mode; }, setDevice: setDevice, devOther: other51, endSession: endSession, onEnd: function (f) { endFns51.push(f); }, onTemp: function (f) { busy51.push(f); }, tempMark: mark51, prefix: PREFIX, canKeep: function () { return !!LS; },
    onDevice: function (f) { devFns.push(f); }, idCheck: function (t) { return IDRE.test(String(t || '')); }, holding: holding, idScan: idScan, idStop: idStop,
    mix: function (A) { var a = A.slice(), i, j, t; for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }   /* a new order each time: answer options are never shown in the order they were written */
  };
})();
/* ---- CORE51 begin: End session, and the question about the device when another tab has answered it (PG 0.51, Faculty 0.43, CAP 0.21) ---- */
(function () {
  var D = window.DWW; if (!D || !D.endSession || !D.prefix) return;
  var NOTE = D.prefix.slice(0, -1) + '_endnote';
  /* Work that the toolkit writes into a tab which is not keeping work is marked as such, so that an answer given in another tab does not move it. */
  try {
    var set51 = D.store.set;
    D.store.set = function (k) { var r = set51.apply(D.store, arguments); if (r !== false && k !== 'ui' && k !== 'meta' && D.device() !== 'own' && D.tempMark) D.tempMark(); return r; };
  } catch (e) {}
  function foot() {
    var col = document.querySelector('.foot .wrap > div:last-child'); if (!col) return;
    var old = document.getElementById('end51'), m = D.device();
    if (m === 'own') { if (old) old.parentNode.removeChild(old); return; }
    if (old) return;
    var s = document.createElement('span'); s.id = 'end51'; s.className = 'noprint';
    s.innerHTML = '<button type="button" class="link" data-end51>End session</button>: removes what was typed in this tab now.<br>';
    var br = col.querySelector('br'); col.insertBefore(s, br ? br.nextSibling : col.firstChild);
  }
  function bar() {
    var p = document.querySelector('.devbar p'); if (!p || !D.devOther || !D.devOther() || p.getAttribute('data-other51')) return;
    p.setAttribute('data-other51', '1');
    p.innerHTML = '<b>Keep what was typed in this tab?</b> This device was set as your own in another tab. What was typed in this tab before that is not kept until you answer here.';
    var y = document.querySelector('.devbar [data-dev="own"]'), n = document.querySelector('.devbar [data-dev="shared"]');
    if (y) y.textContent = 'Yes, keep it on this device'; if (n) n.textContent = 'No, leave this tab out';
  }
  function paint() { try { foot(); bar(); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-end51]'); if (!b) return;
    Promise.resolve(D.confirmBox('End this session?', 'What was typed in this tab since it was opened is removed from the tab now, and the boxes on this page are emptied. Nothing is removed from a device that was set as someone\'s own. Text that was copied, files that were saved and pages that were printed are not removed: this site cannot reach them.', 'End session')).then(function (ok) {
      if (!ok || !D.endSession()) return;
      try { sessionStorage.setItem(NOTE, '1'); } catch (x) {}
      location.replace('index.html');
    });
  });
  if (D.onDevice) D.onDevice(paint);
  try { window.addEventListener('storage', function () { setTimeout(paint, 30); }); window.addEventListener('pageshow', paint); } catch (e) {}
  function start() {
    paint();
    try { new MutationObserver(function () { bar(); }).observe(document.body, { childList: true }); } catch (e) {}
    try { if (sessionStorage.getItem(NOTE)) { sessionStorage.removeItem(NOTE); D.toast('Session ended. This tab holds nothing that was typed before.'); } } catch (e) {}
  }
  /* A print that a button on the page asked for is told apart from the browser's own Print. In the browser's own, what was typed into the
     boxes of a page is left out: a tool's Print button is the way to print a filled sheet. */
  try {
    var native = window.print;
    window.print = function () {
      var H = document.documentElement, off = function () { H.classList.remove('asked51'); window.removeEventListener('afterprint', off); };
      H.classList.add('asked51'); window.addEventListener('afterprint', off);
      setTimeout(function () { if (!(window.matchMedia && matchMedia('print').matches)) off(); }, 1500);
      return native.apply(window, arguments);
    };
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); }); else setTimeout(start, 0);
})();
/* ---- CORE51 end ---- */
/* ---- CORE52 begin: two versions of one entry, and the choice between them (the same in the three editions) ---- */
(function () {
  var D = window.DWW; if (!D || !D.store || !D.store.onClash) return;
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  if (D.onDevice) D.onDevice(function () { D.store.forget52(); paint(); });
  /* the words of an entry, in the order it holds them. Names of fields are the toolkit's own, so they are not shown */
  function leaves(x, path, out) {
    if (x === null || x === undefined) return out; if (typeof x === 'string') { if (x.trim()) out.push([path, x]); return out; }
    if (typeof x === 'object') Object.keys(x).forEach(function (k) { if (k !== 'id') leaves(x[k], path + '/' + k, out); }); return out;
  }
  function two(mine, theirs) {   /* the words that differ come first in each version */
    var M = leaves(mine, '', []), T = leaves(theirs, '', []), tm = {}, mm = {}; T.forEach(function (x) { tm[x[0]] = x[1]; }); M.forEach(function (x) { mm[x[0]] = x[1]; });
    var show = function (L, other) { var a = [], b = []; L.forEach(function (x) { (other[x[0]] !== x[1] ? a : b).push(x[1]); }); var t = a.concat(b.length ? ['(the same in both) ' + b.join(' \u00b7 ')] : []).join('\n'); return t.length > 3000 ? t.slice(0, 3000) + '\u2026' : t; };
    return [show(M, tm), show(T, mm)];
  }
  function ask(h) {
    var now = D.store.savedOf(h), t = two(h.mine, now), gone = h.how === 'gone' || (h.how === 'both' && now === undefined), list = h.id && !/^k:/.test(h.id);
    var head = h.how === 'kept' ? 'You deleted this entry, and it was changed in another tab' : gone ? 'This entry was deleted in another tab while it was being changed here' : 'Two versions of one entry';
    var body = '<p>' + (h.how === 'kept' ? 'It is still there, with the change. Nothing has been lost.' : gone ? 'It has not been put back. Your version is kept here until you choose.' : 'It was changed in another tab after it was opened here. Both versions are kept on this device until you choose.') + '</p><div class="two52">' +
      (h.how === 'kept' ? '' : '<div><h3>Yours, from this page</h3><pre data-mine52>' + (esc(t[0]) || '(empty)') + '</pre></div>') + (gone ? '' : '<div><h3>Saved by the other tab</h3><pre data-theirs52>' + (esc(t[1]) || '(empty)') + '</pre></div>') + '</div>';
    var done = function (pick, say) { return function () { var ok = D.store.settle(h, pick); if (!ok) { D.toast('Not done: the browser did not allow it. Both versions are still here.'); paint(); return; } paint(say); }; };
    var B = [{ label: 'Decide later' }];
    if (h.how === 'kept') B = B.concat([{ label: 'Keep it', fn: done('mine0', 'Kept, with the change made in the other tab.') }, { label: 'Delete it', fn: done('theirs', 'Deleted.') }]);
    else if (gone) B = B.concat([{ label: 'Leave it deleted', fn: done('theirs', 'Left deleted.') }, { label: 'Put mine back', primary: true, fn: done('mine', 'Your version is back.') }]);
    else { B.push({ label: 'Keep the other', fn: done('theirs', 'The other tab\u2019s version is kept.') }); if (list) B.push({ label: 'Keep both', fn: done('both', 'Both are kept, as two entries.') }); B.push({ label: 'Keep mine', primary: true, fn: done('mine', 'Your version is kept.') }); }
    D.modal(head, body, B);
  }
  var bar = null;
  function paint(said) {
    var H = D.store.heldNow();
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null;
    if (!H.length && !said) return;
    bar = document.createElement('div'); bar.className = 'held52 noprint'; bar.id = 'held52'; bar.setAttribute('role', 'alert');
    bar.innerHTML = H.length ? (said ? esc(said) + ' ' : '') + (H.length === 1 ? '<b>One entry has two versions.</b> It was changed in two tabs. Nothing has been written over.' : '<b>' + H.length + ' entries have two versions.</b> They were changed in two tabs. Nothing has been written over.') + '<br><button type="button" class="primary" data-h52="ask">See both, and choose</button><button type="button" data-h52="hide">Later</button>'
      : esc(said) + ' Reload this page to see what is saved now. Copy first anything you have typed and not yet saved.<br><button type="button" class="primary" data-h52="load">Reload</button><button type="button" data-h52="hide">Hide</button>';
    document.body.appendChild(bar);
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-h52]') : null; if (!b) return; var a = b.getAttribute('data-h52');
    if (a === 'ask') { var H = D.store.heldNow(); if (H.length) ask(H[0]); else paint(); } else if (a === 'load') location.reload(); else if (bar && bar.parentNode) { bar.parentNode.removeChild(bar); bar = null; }
  });
  D.store.onClash(function () { paint(); });
  function start() { if (D.store.heldNow().length) paint(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  D.held52 = ask;
})();
/* ---- CORE52 end ---- */
/* ---- CORE52B begin: what is saved for use without a connection, and a part that has been corrected (the same in the three editions) ---- */
(function () {
  var D = window.DWW; if (!D) return; var CFG = window.DWW_CONFIG || D.CFG || {}, V = String(CFG.version || ''), FILE = location.pathname.split('/').pop() || 'index.html';
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* ---------- a review belongs to the wording that was read. config.js may give the fingerprint of that wording (h) beside the reviewer's name. Where the part has
     been changed since, the review is taken off, the part is "not yet checked" again wherever its state is shown, and the part says whose reading is owed again ---------- */
  D.H52 = {"ac.conf":"8ee674cd52","after":"a78033906a","awards":"3dc1fe8f06","cards":"a0fd34d198","cm.after":"208856f432","cm.audit":"4f8e98dcb0","cm.first30":"da7e261af0","cm.goal":"30a8e7e6c6","cm.group":"98653b7dfb","cm.handbook":"082d3b860d","cm.observe":"fd2be2bf21","cm.online":"1f16d2c7ed","cm.phones":"66c75ca3ec","cm.review":"acf85fcf8c","cm.shelf":"4e2324a84d","cm.super":"5884644594","cm.voice":"74ed76a606","cm.well":"089cc23994","enc":"0931cc2d93","first":"519b1144b0","hard":"70d675b940","lab.cj1":"a6edd1c63b","lab.cj2":"a6edd1c63b","lab.cj3":"a6edd1c63b","lab.cj4":"a6edd1c63b","lab.culture":"9a81625d84","lab.ethics":"ffeff0d25d","lab.exam":"a282342272","lab.jcstats":"1014286fde","lab.ms1":"b2e4cbff73","lab.ms10":"b2e4cbff73","lab.ms2":"b2e4cbff73","lab.ms3":"b2e4cbff73","lab.ms4":"b2e4cbff73","lab.ms5":"b2e4cbff73","lab.ms6":"b2e4cbff73","lab.ms7":"b2e4cbff73","lab.ms8":"b2e4cbff73","lab.ms9":"b2e4cbff73","lab.phrases":"b95da6aa2e","lab.research":"810a31fb7c","lab.ri1":"810a31fb7c","lab.ri2":"810a31fb7c","lab.ri3":"810a31fb7c","lab.ri4":"810a31fb7c","lab.ri5":"810a31fb7c","lab.ri6":"810a31fb7c","lab.ri7":"810a31fb7c","lab.ri8":"810a31fb7c","lab.rx1":"c8aea6c3fb","lab.rx2":"c8aea6c3fb","lab.rx3":"c8aea6c3fb","lab.rx4":"c8aea6c3fb","lab.sensitive":"a88164566e","lab.tk1":"170a822fdd","lab.tk2":"170a822fdd","lab.tk3":"170a822fdd","lab.tk4":"170a822fdd","lab.tk5":"170a822fdd","lab.tk6":"170a822fdd","lab.tk7":"170a822fdd","lab.tk8":"170a822fdd","lab.ward":"e9cf3c24e2","lab.yr1":"7e2032c327","mistakes":"a2576c55ec","nmc":"2fa86e17e3","page.academics.html":"7f4789096d","page.ask.html":"36a34be2cf","page.atlas.html":"0b43a3f79b","page.cases.html":"43058d2e47","page.labs.html":"729eae8598","page.planner.html":"76f2b5a6b1","page.practice.html":"0e9cf4cccb","page.record.html":"5bb337e4c3","page.second.html":"ccf93e73bb","page.seen.html":"31e8067adb","page.sheets.html":"e18ef39514","page.thesis.html":"b1abc80124","passport":"67a8ff6875","ph":"f2fceb7027","pins":"4f39e84678","pl.apply":"94c08fdfb8","pl.two":"11f4f1d7b5","post.elect":"24be997701","pr.oneline":"6f651b42b6","rc.change":"f901dd187f","rc.chart":"18bf1ee19c","rc.genogram":"9428de9b25","rc.lifechart":"e2af3a052b","rc.play":"86dbab959e","restart":"26a77f966f","rules":"a856dd17f9","s50":"1a84392b57","scales":"3e955f5bcf","sheet.C1A":"8c5dbafbcb","sheet.C1B":"a3bdf9fe06","sheet.C1C":"47ded5afff","sheet.D1":"c077588442","sheet.D2":"cef94679d8","sheet.F1":"3beafd8bbd","sheet.F2":"2a9d2773a5","sheet.F3":"60512dbe0b","sheet.R0":"ccec27bbc1","sheet.R1A":"65ce9a6cc3","sheet.R1B":"dd4f13b98d","sheet.R2A":"41dbdfe537","sheet.R2B":"b74af3138d","sheet.S0":"ab40726a65","sheet.S2":"e84500d66e","sheet.S3":"7aea46afa2","sheet.S5":"7d6e6c7042","sheet.T1":"7fa87307ff","sheet.T2":"441a22727f","sheet.T5":"2634071557","teach":"120e94233e","teach.ug":"120e94233e","th.viva":"c35ecc18ad","thesis.journal":"bfadcf5a7c","thesis.small":"8f63da3bf7","unwritten":"98d9dbf6fd"};/*H52*/
  var OWED = [];
  (function () {
    var C = CFG.credits || {}, R = CFG.reviewed || {}, H = D.H52;
    Object.keys(C).forEach(function (id) { var c = C[id]; if (c && c.r && c.h && H[id] && H[id] !== c.h) { OWED.push([id, c.r, c.d || '']); c.was = c.r; c.r = ''; c.d = ''; } });
    Object.keys(R).forEach(function (id) { var c = R[id]; if (c && c.by && c.h && H[id] && H[id] !== c.h) { OWED.push([id, c.by, c.on || '']); delete R[id]; } });
    if (!OWED.length) return; D.owed52 = OWED;
    function say() {
      OWED.forEach(function (o) {
        var e = document.querySelector('.stamp[data-sid="' + o[0] + '"], [data-stamp="' + o[0] + '"], [data-label="' + o[0] + '"], [data-sub="' + o[0] + '"]'); if (!e || (e.nextElementSibling && e.nextElementSibling.classList.contains('owed52'))) return;
        var p = document.createElement('p'); p.className = 'small owed52'; p.textContent = 'An earlier wording of this part was read by ' + o[1] + (o[2] ? ' (' + o[2] + ')' : '') + '. It has changed since, and has to be read again.'; e.parentNode.insertBefore(p, e.nextSibling);
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(say, 400); }); else setTimeout(say, 400);
  })();
  /* ---------- the offline copy, counted from the copy itself ---------- */
  function count() {
    var box = document.getElementById('offset52'); if (!box) return;
    var never = '<p class="small"><b>Never saved here:</b> the films, the papers, Acts and forms on other websites, and the files you have downloaded (they are in your own downloads folder). The other two editions each keep a copy of their own, when you have opened them.</p>';
    if (!window.caches || !('serviceWorker' in navigator)) { box.innerHTML = '<p>This browser does not keep pages for use without a connection, or the page was not opened from its own address.</p>' + never; return; }
    var pre = { 'dww.': 'dww-v', 'dwwf.': 'dwwf-v', 'dwwc.': 'dwwc-v' }[D.prefix] || 'dww-v';
    caches.keys().then(function (ks) {
      ks = ks.filter(function (k) { return k.indexOf(pre) === 0; }); var k = ks.indexOf(pre + V) >= 0 ? pre + V : ks.sort().pop();
      if (!k) { box.innerHTML = '<p>Nothing is saved yet. The first copy is made while you are reading: open this page again in a minute.</p>' + never; return; }
      return caches.open(k).then(function (c) {
        return Promise.all([c.match('offline-set.json').then(function (r) { return r ? r.json() : null; }), c.match('offline-missing.json').then(function (r) { return r ? r.json() : []; })]).then(function (x) {
          var set = x[0], miss = x[1] || []; if (!set) { box.innerHTML = '<p>A copy made by an earlier version is saved. It is replaced, whole, the next time this page is opened with a connection.</p>' + never; return; }
          var pg = set.must.filter(function (f) { return /\.html$/.test(f); }), co = set.must.filter(function (f) { return f !== './' && !/\.html$/.test(f); }), out = function (L) { return L.filter(function (f) { return miss.indexOf(f) < 0; }).length; }, gone = miss.filter(function (f) { return set.must.indexOf(f) >= 0; });
          box.innerHTML = '<p><b>Saved on this device, from version ' + esc(set.v) + ':</b> ' + out(pg) + ' of ' + pg.length + ' pages, ' + out(co) + ' of ' + co.length + ' scripts and word lists, ' + out(set.may) + ' of ' + set.may.length + ' typefaces and pictures.' + (set.v !== V ? ' You are reading version ' + esc(V) + ' from the network. The saved copy is replaced when the whole of the new one has arrived.' : '') + '</p>' +
            (gone.length ? '<p><b>Not saved, so not there without a connection:</b> ' + gone.map(esc).join(', ') + '.</p>' : '') + never;
        });
      });
    }).catch(function () { box.innerHTML = '<p>This browser does not let the page look at its saved copy.</p>' + never; });
  }
  /* ---------- a part, a piece of a part, or one question, held back by its address. The list is hold in config.js, and hold in corrections.json, which is asked for on every visit
     with a connection: so a hold put there also reaches a device that opens an older copy, and stays on that device when there is no connection ---------- */
  D.AT52 = {"about.html#dedication":"about.html#trust","about.html#facts":"about.html#trust","about.html#free":"about.html#trust","about.html#made":"about.html#trust","about.html#offline52":"about.html#faq","about.html#phone":"about.html#trust","about.html#presenting":"about.html#trust","about.html#teachers":"about.html#faq","about.html#whole53":"about.html#faq","academics.html#firstjunior":"academics.html#teach","academics.html#posterpaper":"academics.html#conf","academics.html#smalltasks":"academics.html#prepare","academics.html#sourcelocked":"academics.html#prepare","academics.html#toteacher":"academics.html#teach","academics.html#whatif":"academics.html#circles","atlas.html#thirty":"atlas.html#mock","cases.html#abc":"cases.html#present","cases.html#changemind":"cases.html#formulation","cases.html#comesback":"cases.html#present","cases.html#districtexample":"cases.html#rsheet","cases.html#ending":"cases.html#reasoning","cases.html#goodending":"cases.html#therapy","cases.html#interpreter":"cases.html#mock","cases.html#origin":"cases.html#chart","cases.html#personcorrects":"cases.html#formulation","cases.html#sameday":"cases.html#formulation","cases.html#secondtry":"cases.html#chart","cases.html#stopme":"cases.html#present","cases.html#twointerviews":"cases.html#reasoning","cases.html#vivaturn":"cases.html#viva","cases.html#whosupplied":"cases.html#chart","common.html#deptcase":"common.html#super","common.html#ourclinic":"common.html#audit","common.html#reverseviva":"common.html#super","common.html#slips":"common.html#observe","common.html#teacheruses":"common.html#super","common.html#twosides":"common.html#super","labs.html#betterinwhat":"labs.html#year","labs.html#improved":"labs.html#judgment","labs.html#inherited":"labs.html#rx","labs.html#leftlist":"labs.html#rx","labs.html#myreaction":"labs.html#skills","labs.html#nightduty":"labs.html#ward","labs.html#notpsych":"labs.html#exam","labs.html#ordinary":"labs.html#judgment","labs.html#planwork":"labs.html#judgment","labs.html#reconsider":"labs.html#contra","labs.html#relative":"labs.html#talk","labs.html#threechairs":"labs.html#judgment","labs.html#twoguides":"labs.html#claims","labs.html#whatelse":"labs.html#exam","labs.html#wrongquestion":"labs.html#judgment","planner.html#afterexam":"planner.html#after","planner.html#last100":"planner.html#after","planner.html#longround":"planner.html#after","planner.html#nextattempt":"planner.html#after","practice.html#admitday":"practice.html#notes","practice.html#callnow":"practice.html#calls","practice.html#dependants":"practice.html#notes","practice.html#rehearsecall":"practice.html#calls","practice.html#travelled":"practice.html#words","practice.html#unitnote":"practice.html#notes","practice.html#unitsheet":"practice.html#calls","record.html#inprogress":"record.html#pins","record.html#twobooks":"record.html#portfolio","seen.html#afraidtoask":"seen.html#unwritten","seen.html#afterclinic":"seen.html#debrief","seen.html#changedplan":"seen.html#feedback","seen.html#comingback":"seen.html#hard","seen.html#familymsg":"seen.html#unwritten","seen.html#firstbatch":"seen.html#debrief","seen.html#fivestates":"seen.html#debrief","seen.html#leftover":"seen.html#debrief","seen.html#offplan":"seen.html#unwritten","seen.html#psychiatry":"seen.html#unwritten","seen.html#sevrel":"seen.html#unwritten","seen.html#switchchairs":"seen.html#unwritten","seen.html#whatnext":"seen.html#debrief","thesis.html#denominators":"thesis.html#recruitment","thesis.html#goeswrong":"thesis.html#stuck","thesis.html#guidecancelled":"thesis.html#stuck","thesis.html#movingon":"thesis.html#paper","thesis.html#preflight":"thesis.html#protocol","thesis.html#statmeet":"thesis.html#tests","thesis.html#whonever":"thesis.html#recruitment"};/*AT52*/
  var HKEY = 'dww-held.v1.' + D.prefix.replace('.', ''), HELD52 = D.prefix === 'dwwc.' ? [] : (CFG.hold || []).slice();   /* the CAP Edition reads the hold list of its config.js itself, by the names of its parts */
  function bare(u) { return String(u || '').replace(/^[^#?]*\//, '').replace(/\?[^#]*/, '').split(':')[0]; }
  try { (JSON.parse(localStorage.getItem(HKEY) || '[]') || []).forEach(function (n) { if (HELD52.indexOf(n) < 0) HELD52.push(n); }); } catch (e) {}
  D.heldName = function (u) { if (!HELD52.length) return false; var n = bare(u); return HELD52.indexOf(n) >= 0 || (!!D.AT52[n] && HELD52.indexOf(D.AT52[n]) >= 0); };
  function hide52() {
    HELD52.forEach(function (n) {
      var p = String(n).split('#'), t = p[0] === FILE && p[1] ? document.getElementById(p[1]) : null; if (!t || t.hasAttribute('data-hold52')) return;
      t.setAttribute('data-hold52', ''); var o = document.createElement('div'), x; o.className = 'hold52n note warn'; o.innerHTML = '<p><b>Held back.</b> Do not use it. If you have an older copy of it, saved or printed, do not use it.</p>';
      if (t.tagName === 'SECTION') { t.classList.add('hold52'); x = t.querySelector('h1, h2'); if (x && x.parentNode === t) t.insertBefore(o, x.nextSibling); else t.insertBefore(o, t.firstChild); }
      else if (/^H[2-6]$/.test(t.tagName)) { for (x = t.nextElementSibling; x && !(/^H[1-6]$/.test(x.tagName) && +x.tagName.charAt(1) <= +t.tagName.charAt(1)) && !(x.matches && x.matches('.nb51, .secnav')); x = x.nextElementSibling) x.classList.add('hold52x'); t.parentNode.insertBefore(o, t.nextSibling); }
      else { t.classList.add('hold52x'); t.parentNode.insertBefore(o, t); }
    });
  }
  /* ---------- a part corrected since this page was made: the correction is read before the older text ---------- */
  function older(a, b) { a = String(a).split('.').map(Number); b = String(b).split('.').map(Number); for (var i = 0; i < 3; i++) { var x = a[i] || 0, y = b[i] || 0; if (x !== y) return x < y; } return false; }
  function look() {
    if (navigator.onLine === false || !/^https?:$/.test(location.protocol) || D.inClaude || !window.fetch) return;
    fetch('corrections.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (c) {
      if (c && Array.isArray(c.hold)) {
        var H52L = c.hold.map(bare).filter(Boolean); try { if (H52L.length) localStorage.setItem(HKEY, JSON.stringify(H52L)); else localStorage.removeItem(HKEY); } catch (e) {}
        H52L.forEach(function (n) { if (HELD52.indexOf(n) < 0) HELD52.push(n); }); hide52();
      }
      (c && c.items || []).forEach(function (x) {
        var id = String(x.id || '').split('#'); if (id[0] !== FILE || !older(V, x.fixed)) return;
        var sec = document.getElementById(id[1] || ''); if (!sec || sec.querySelector('.fixed52')) return;
        var old = document.createElement('details'), n = document.createElement('div'); old.className = 'old52'; old.innerHTML = '<summary>The older text of this part. It has been corrected: do not use it</summary>';
        while (sec.firstChild) old.appendChild(sec.firstChild);
        n.className = 'fixed52 note warn'; n.setAttribute('role', 'alert'); n.innerHTML = '<p><b>This part has been corrected' + (x.on ? ', on ' + esc(x.on) : '') + '. The page in front of you is older.</b></p><p>' + esc(x.say) + '</p><p><button type="button" class="primary" data-fix52>Load the corrected part</button></p>';
        n.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-fix52]')) location.reload(); });
        sec.appendChild(n); sec.appendChild(old);
      });
    }).catch(function () {});
  }
  function start() { hide52(); count(); look(); window.addEventListener('online', look); if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function () { setTimeout(count, 4500); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); }); else setTimeout(start, 0);
  /* ---- 0.52: the same word on several buttons (Copy, Print, Clear, Remove, Show): each also carries the name of its card,
     for somebody who hears the page and does not see where the button stands. What is written on the button does not change. ---- */
  (function () {
    var busy = 0;
    function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
    function place(b, sec) {
      for (var x = b.parentElement; x; x = x.parentElement) {
        var g = (x.getAttribute('role') === 'group' || x.tagName === 'FIELDSET') && x.getAttribute('aria-label'); if (g) return g;
        var L = x.querySelectorAll('h2, h3, h4, h5, summary, legend, caption, .tag36, th[scope=row]'), last = '';
        for (var i = 0; i < L.length; i++) if (!L[i].contains(b) && (L[i].compareDocumentPosition(b) & 4)) { var t = txt(L[i]); if (t) last = t; }
        if (last) return last;
        if (x === sec) break;
      }
      return '';
    }
    function run() {
      busy = 0;
      var S = document.querySelectorAll('main section'), A = S.length ? [].slice.call(S).filter(function (s) { return !s.hidden && !(s.parentElement && s.parentElement.closest('section')); }) : [document.querySelector('main')];
      A.forEach(function (sec) {
        if (!sec) return; var m = {};
        [].forEach.call(sec.querySelectorAll('button'), function (b) {
          if (b.closest('.nb51') || (b.hasAttribute('aria-label') && !b.hasAttribute('data-nm52')) || b.hasAttribute('aria-labelledby')) return;
          var k = txt(b); if (k) (m[k] = m[k] || []).push(b);
        });
        Object.keys(m).forEach(function (k) {
          var L = m[k];
          if (L.length < 2) { if (L[0].hasAttribute('data-nm52')) { L[0].removeAttribute('data-nm52'); L[0].removeAttribute('aria-label'); } return; }
          var P = L.map(function (b) { return place(b, sec).slice(0, 90); }), n = {}, at = {};
          P.forEach(function (p) { n[p] = (n[p] || 0) + 1; });
          L.forEach(function (b, i) {
            var p = P[i]; at[p] = (at[p] || 0) + 1;
            var name = k + (p ? ': ' + p : '') + (n[p] > 1 ? ', ' + at[p] + ' of ' + n[p] : '');
            if (b.getAttribute('aria-label') !== name) { b.setAttribute('aria-label', name); b.setAttribute('data-nm52', ''); }
          });
        });
      });
    }
    function soon() { if (!busy) busy = setTimeout(run, 180); }
    function start() {
      var main = document.querySelector('main'); if (!main) return; soon();
      try { new MutationObserver(soon).observe(main, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] }); } catch (e) {}
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  })();
  /* ---------- 0.52, on paper: which part this is, in which edition and version, whether anyone has checked it, and what it is not.
     Once at the end of what is printed and, where the browser can write in the margin, at the foot of every page, so that one page taken out still says it ---------- */
  (function () {
    var CAP = D.prefix === 'dwwc.', NM = CAP ? 'Child and Adolescent Psychiatry Edition' : D.prefix === 'dwwf.' ? 'Faculty Edition' : 'PG Edition';
    function part() { var cur = document.querySelector('nav.tabs a[aria-current="true"]'), on = cur && document.getElementById((cur.getAttribute('href') || '').split('#')[1] || ''); if (on && !on.hidden) return on; var S = [].filter.call(document.querySelectorAll('main section[id]'), function (x) { return !x.hidden && x.getClientRects().length && !(x.parentElement && x.parentElement.closest('section[id]')); }); return S.length === 1 ? S[0] : null; }
    function checked(box) {
      var t = ((box && (box.querySelector('.stamp .rv, .stamp .aw') || box.querySelector('[data-label]'))) || {}).textContent || ''; t = t.replace(/\s+/g, ' ');
      var m = /(Reviewed|Checked) by .{2,110}/.exec(t); return m ? m[0].trim().replace(/\.?$/, '. ') : '';
    }
    function line() { var sec = part(); return 'Department Without Walls, ' + NM + ' ' + V + '. Part: ' + FILE + (sec ? '#' + sec.id : '') + '. ' + checked(sec || document.querySelector('main')) + 'For learning and teaching, not for decisions about a ' + (CAP ? 'child.' : 'patient.'); }
    function put() {
      var main = document.querySelector('main'); if (!main || document.body.classList.contains('up52')) return; var t = line(), p = document.getElementById('pcode52'), st = document.getElementById('paper52');
      if (!p) { p = document.createElement('p'); p.id = 'pcode52'; p.className = 'printonly pfoot'; } p.textContent = t; main.appendChild(p);
      if (!st) { st = document.createElement('style'); st.id = 'paper52'; document.head.appendChild(st); }
      st.textContent = '@page{@bottom-left{content:"' + t.replace(/[\\"<>]/g, '') + '";width:100%;font:7.5pt/1.25 Arial,Helvetica,sans-serif;color:#000;text-align:left;vertical-align:top;padding-top:1.5mm}}';
    }
    function off() { ['pcode52', 'paper52'].forEach(function (i) { var e = document.getElementById(i); if (e) e.parentNode.removeChild(e); }); }
    window.addEventListener('beforeprint', put); window.addEventListener('afterprint', off);
    /* a text of the toolkit's own that is copied out says where it came from and whether it has been checked. What the reader wrote, a letter and a table of data stay as they are */
    var OWN52 = '#ebCopy,#wardCopy,#pgCopy,#ntCopy,#qCopy,#qAns,#qYest,#tgCopy,#osCopy,#mpCopy,#tmCopy', last = null, copy0 = D.copy;
    document.addEventListener('click', function (e) { last = e.target && e.target.closest ? e.target.closest('button') : null; }, true);
    if (copy0) D.copy = function (t) {
      var a = [].slice.call(arguments), b = last, sec = part();
      if (b && b.isConnected && b.matches(OWN52) && String(t).indexOf('Department Without Walls') < 0) a[0] = String(t).replace(/\s+$/, '') + '\n\nFrom Department Without Walls, ' + NM + ' ' + V + ', ' + FILE + (sec ? '#' + sec.id : '') + '. ' + checked(sec || document.querySelector('main')).trim();
      return copy0.apply(this, a);
    };
  })();
})();
/* ---- CORE52B end ---- */
/* ---- CORE53 begin: a page and its files from one version, what is held back, and when the device is asked about (the same in the three editions) ---- */
(function () {
  var D = window.DWW; if (!D) return; var CFG = window.DWW_CONFIG || D.CFG || {}, V = String(CFG.version || ''), CAP = D.prefix === 'dwwc.';
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s) { return document.querySelector(s); }
  /* ---------- what is held back now, by address: the notebook asks before it shows a title or a quotation again ---------- */
  D.PART53 = {};/*PART53*/
  D.heldNames = function () {
    var L = (CFG.hold || []).slice(); try { L = L.concat(JSON.parse(localStorage.getItem('dww-held.v1.' + D.prefix.replace('.', '')) || '[]') || []); } catch (e) {}
    if (CAP && D.heldC) Object.keys(D.PART53).forEach(function (n) { if (D.heldC(n)) L.push(D.PART53[n]); });   /* in the CAP Edition a hold names a part by its box */
    return L.filter(function (x, i) { return x && L.indexOf(x) === i; });
  };
  if (CAP) { var held0 = D.heldName; D.heldName = function (u) { var n = String(u || '').replace(/^[^#?]*\//, '').replace(/\?[^#]*/, '').split(':')[0]; return (held0 ? held0(u) : false) || Object.keys(D.PART53).some(function (k) { return D.PART53[k] === n && D.heldC && D.heldC(k); }); }; }
  /* ---------- a page and its files belong to one version. Each file says its own (DWW_V53). An upload that did not arrive whole, or a saved page beside a newer file, is said out loud.
     With a connection the page is asked for once more, before anything has been typed. Nothing that was kept is touched ---------- */
  function parts() {
    var said = {}, bad = []; (window.DWW_V53 || []).forEach(function (x) { said[x[0]] = x[1]; });
    [].forEach.call(document.querySelectorAll('script[src*="?v="], link[rel=stylesheet][href*="?v="]'), function (s) {
      var u = s.getAttribute('src') || s.getAttribute('href'), f = u.split('/').pop().split('?')[0], want = (/[?&]v=([\w.]+)/.exec(u) || [])[1], is;
      if (/^https?:/.test(u) && u.indexOf(location.origin) !== 0) return;
      is = /\.css$/.test(f) ? (getComputedStyle(document.documentElement).getPropertyValue('--v53') || '').replace(/["'\s]/g, '') : said[f];
      if (is !== want) bad.push([f, is || 'an older version', want]);
    });
    return bad;
  }
  D.parts53 = parts;
  function mixed() {
    var bad = parts(), note = $('.mix53'); if (!bad.length) { if (note) note.parentNode.removeChild(note); return; }
    var KEY = 'dww.mix53.' + V, tried = false; try { tried = sessionStorage.getItem(KEY) === '1'; } catch (e) { tried = true; }
    try { var nav = performance.getEntriesByType('navigation')[0]; if (!nav || nav.type === 'reload') tried = true; } catch (e) { tried = true; }   /* asked for once more at most, also in a browser that forgets the mark above */
    var typed = [].some.call(document.querySelectorAll('textarea, input[type=text]'), function (x) { return x.value && x.value !== x.defaultValue; });
    if (!tried && !typed && navigator.onLine !== false && /^https?:$/.test(location.protocol)) { try { sessionStorage.setItem(KEY, '1'); location.reload(); return; } catch (e) {} }
    if (note) return; note = document.createElement('div'); note.className = 'mix53 noprint'; note.setAttribute('role', 'status');
    note.innerHTML = '<div class="wrap"><p><b>This page and one of its files are from different versions.</b> The page is version ' + esc(bad[0][2]) + ', and ' + bad.map(function (x) { return esc(x[0]) + ' is ' + esc(x[1]); }).join(', ') + '. Something here may not work as it should. What you have kept on this device is not affected. Open the page again with a connection. If this line stays, the copy on the site is not complete: <a href="about.html#whole53">check which files did not arrive</a>.</p></div>';
    var top = $('header.top') || $('main'); if (top) top.parentNode.insertBefore(note, top.nextSibling);
  }
  /* ---------- About: is this copy whole? release.json names every file with a check sum of its contents. Each is asked of the site again and compared, here in the browser ---------- */
  function hex(b) { return [].map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function whole() {
    var box = document.getElementById('wholeout53'); if (!box) return; var sub = window.crypto && window.crypto.subtle;
    if (!sub || !window.fetch) { box.innerHTML = '<p>This browser cannot make the comparison here. Open the page from its address on the web, in another browser.</p>'; return; }
    box.innerHTML = '<p>Checking. This takes a few seconds on a good connection.</p>';
    fetch('release.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('list'); return r.json(); }).then(function (R) {
      var L = Object.keys(R.files), bad = [], gone = [], n = 0, i = 0;
      function next() {
        if (i >= L.length) return Promise.resolve(); var f = L[i++];
        return fetch(f + '?c=' + R.version + '-' + R.files[f].slice(0, 8), { cache: 'no-store' }).then(function (r) { if (!r.ok) { gone.push(f); return null; } return r.arrayBuffer(); })
          .then(function (b) { if (!b) return; return sub.digest('SHA-256', b).then(function (d) { if (hex(d) === R.files[f]) n++; else bad.push(f); }); }).catch(function () { gone.push(f); }).then(next);
      }
      return Promise.all([next(), next(), next(), next()]).then(function () {
        var li = function (t, A) { return A.length ? '<p><b>' + t + '</b></p><ul class="whole53">' + A.sort().map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : ''; };
        box.innerHTML = bad.length || gone.length ? '<p><b>This copy is not whole.</b> ' + n + ' of ' + L.length + ' files are those of version ' + esc(R.version) + '.</p>' + li('There, but not the file of this version:', bad) + li('Not there:', gone) + '<p>Upload these files again from the same download, wait two minutes, and check once more.</p>' : '<p><b>This copy is whole.</b> All ' + L.length + ' files are those of version ' + esc(R.version) + ', made on ' + esc(D.fmt && D.parseD ? D.fmt(D.parseD(R.date)) : R.date) + '.</p>';
      });
    }).catch(function () { box.innerHTML = '<p>The list of files (release.json) did not arrive, so nothing could be compared. Check the connection and try again. If it still does not arrive, that file is missing from the upload.</p>'; });
  }
  document.addEventListener('click', function (e) { var b = e.target && e.target.closest ? e.target.closest('[data-whole53]') : null; if (b) whole(); });
  /* ---------- whose device is this? Asked when something is first typed or chosen, and not before: on a small phone the question stood over the words that somebody in a hurry had come for.
     Until it is answered nothing is kept after the tab closes, as before ---------- */
  var ask0 = D.askDevice, ENT = D.prefix + 'entered', QUIET = { ui: 1, meta: 1, last: 1 };
  function entered() { try { return sessionStorage.getItem(ENT) === '1'; } catch (e) { return false; } }
  D.entered53 = entered;
  D.askDevice = function () { if (D.device() !== '') return; try { sessionStorage.setItem(ENT, '1'); } catch (e) {} if (ask0) ask0(); else if (D.devBar53) D.devBar53(); };
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t || !t.closest || D.device() !== '' || t.type === 'search' || t.closest('.srchbox, [role=search], .modal, [data-noask53]')) return;
    if (!t.closest('main, .nb51drawer')) return; if (/^(checkbox|radio)$/.test(t.type) && t.closest('.nb51prev, .toolline')) return;
    if ((t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !/^(checkbox|radio|range|button)$/.test(t.type))) && String(t.value || '').trim().length < 3) return;
    D.askDevice();
  });
  /* the sentence to say stands first in its part, before the buttons and the list of headings that the scripts put there: on a small phone it was below the first screen. "Go to the card" takes the reader to the first box */
  function first53() { [].forEach.call(document.querySelectorAll('section > .sayline'), function (p) { var h = p.parentNode.querySelector('h2'); if (h && h.parentNode === p.parentNode && h.nextElementSibling !== p && p === p.parentNode.querySelector('.sayline')) { var j = p.nextElementSibling; h.parentNode.insertBefore(p, h.nextElementSibling); if (j && j.querySelector && j.querySelector('[data-jump53]')) p.parentNode.insertBefore(j, p.nextElementSibling); } }); }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-jump53]') : null, t = a && document.getElementById(a.getAttribute('data-jump53')); if (!t) return;
    e.preventDefault(); t.scrollIntoView({ block: 'center' }); try { t.focus({ preventScroll: true }); } catch (x) { t.focus(); }
  });
  /* the bar at the top can grow after the page has opened (the notebook's button, larger letters). What is kept clear under it is worked out again, and a page that was opened at an address goes back to it, unless the reader has moved on */
  function bar53() {
    var t = document.querySelector('.top'), h, moved = false; if (!t || !window.ResizeObserver) return; h = t.offsetHeight;
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (k) { window.addEventListener(k, function () { moved = true; }, { passive: true, capture: true, once: true }); });
    new ResizeObserver(function () {
      var n = t.offsetHeight; if (!n || n === h || window.innerWidth < 761) return; h = n;
      try { window.dispatchEvent(new Event('resize')); } catch (e) { return; } if (moved) return;
      var id = ''; try { id = decodeURIComponent((location.hash || '').slice(1)).split(':')[0]; } catch (e) {} var el = id && document.getElementById(id), y = el ? el.getBoundingClientRect().top : -999;
      if (y > -4 && y < n + 90) el.scrollIntoView({ block: 'start' });
    }).observe(t);
  }
  /* what was written on 2 January 2027 says so, on the screen and on paper, until config.js says that a teacher has read it (newline: false) */
  if (CFG.newline === false) document.documentElement.classList.add('read53');
  /* PG and Faculty: a table that is wider than the screen slides in its own box. The box can be reached with the keyboard, and says so (the CAP Edition does this in its own way) */
  function wide53(b) {
    var need = b.scrollWidth > b.clientWidth + 2, c = b.querySelector('caption');
    if (need && !b.hasAttribute('data-wide53')) { if (b.hasAttribute('tabindex') || b.hasAttribute('role')) return; b.setAttribute('data-wide53', ''); b.setAttribute('tabindex', '0'); b.setAttribute('role', 'group'); b.setAttribute('aria-label', (c ? c.textContent.trim().replace(/\.?$/, '. ') : '') + 'This table scrolls sideways.'); }
    else if (!need && b.hasAttribute('data-wide53')) ['data-wide53', 'tabindex', 'role', 'aria-label'].forEach(function (k) { b.removeAttribute(k); });
  }
  function wides() {
    if (document.querySelector('.wrap36')) { /* CAP */ if (D.prefix === 'dwwc.') return; }
    [].forEach.call(document.querySelectorAll('main table'), function (t) {
      if (!t.getClientRects().length) return; for (var p = t.parentElement; p && p.tagName !== 'MAIN'; p = p.parentElement) if (/(auto|scroll)/.test(getComputedStyle(p).overflowX)) { wide53(p); return; }
    });
  }
  var w53 = 0; function later53() { clearTimeout(w53); w53 = setTimeout(wides, 160); }
  function start() { bar53(); later53(); window.addEventListener('resize', later53); window.addEventListener('hashchange', later53); document.addEventListener('click', later53); document.addEventListener('toggle', later53, true); first53(); setTimeout(first53, 250); window.addEventListener('hashchange', function () { setTimeout(first53, 120); }); setTimeout(mixed, 60); window.addEventListener('load', function () { setTimeout(mixed, 300); }); if (location.hash === '#whole53') { var w = document.getElementById('whole53'); if (w && w.scrollIntoView) setTimeout(function () { w.scrollIntoView(); }, 400); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
/* ---- CORE53 end ---- */
/* ---- CORE53ASK begin: "Ask the department" from the ordinary search (the same in the three editions). The lists of words stand in build/src53/ask_engine.js and are copied here by the build ---- */
(function () {
  var D = window.DWW; if (!D) return; var CFG = window.DWW_CONFIG || D.CFG || {}, V = String(CFG.version || ''), CAP = D.prefix === 'dwwc.', wait = null, tm = 0;
  var STUDY=/\b(?:seminars?|lecture|class|classes|topic|chapter|syllabus|mcqs?|exam|viva|journal|theory|essay|teach|teaching|lesson|presentation|poster|paper|papers|thesis|study|studies|literature|kit|quiz|reading|workshop)\b/; var SUBJECT=/\b(?:substance|alcohol|drugs?|opioid|cannabis|tobacco|nicotine|inhalant|benzodiazepine|polysubstance|stimulant|solvent|laxative|steroid) (?:abuse|abused|abuser|abusers)\b|\b(?:the|dynamic|collective|freudian|jungian) unconscious\b|\bunconscious (?:mind|conflicts?|processes|process|motives?|motivation|bias|defences?|fantas\w+|phantas\w+|wish(?:es)?|drives?|material|meaning|guilt|communication)\b|\b(?:abuse|abused) (?:seminar|topic|class|lecture|kit|chapter|mcqs?)\b|\bnot responding to (?:treatment|medication|medicines?|feedback|therapy|antidepressants?|antipsychotics?|my|email|emails|messages?|calls?)\b/g; var MORE=/\b(?:patient|pt|child|baby|he|she|boy|girl|man|woman|father|mother)\b.{0,14}\bnot responding\b|\bwants? to die\b|\bwanted to die\b|\b(?:cuts|cutting|cut) (?:herself|himself|themselves|her (?:arm|wrist|hand)|his (?:arm|wrist|hand)|wrists?)\b|\b(?:hanging|hanged|hung) (?:himself|herself|themselves)\b|\bsomebody is hanging\b|\b(?:patient|pt|he|she|man|boy|girl|child|attender|relative|son|father)\b.{0,30}\b(?:violent|aggressive|has a knife|with a knife|has a weapon|hitting|hit|attacked|attacking|beating|bleeding|having a (?:fit|seizure)|fitting|seizing|choking|blue|cold and not|fell down|fallen down)\b|\b(?:fits?|seizure|seizures|bleeding|violent) now\b|\b(?:patient|pt|child|boy|girl)\b.{0,24}\b(?:absconded|absconding|escaped|ran away|run away|missing(?! (?:school|class|classes|lectures?|data|values?|milestones?|teeth|tooth|doses?|tablets?|appointments?|visits?|follow|history|information|in|out|his|her|the|a|from (?:school|class))))\b|\b(?:gave|given|injected|took|taken)\b.{0,16}\b(?:wrong|extra|double)\b.{0,14}\b(?:medicines?|drug|tablets?|injection|dose|patient)\b|\b(?:took|taken|swallowed|ate|consumed|had)\b.{0,14}\b(?:\d{1,3}|many|lot of|all (?:the|his|her)|strip of|bottle of|handful)\b.{0,12}\b(?:tablets?|pills?|medicines?|capsules)\b|\b(?:touched|raped|molested|beaten|beats|hits|hurts) (?:her|him|me|the child|my child)\b|\b(?:cant|cannot|can not) (?:go on|carry on|take it any ?more|live)\b|\bbadukoke ishta illa\b|\bsaayabeku\b|\bsaaya beku\b|\bmar jaana\b|\bmarna chahta\b|\bmarna chahti\b|\bjeena nahi\b|\bsaans nahi\b|\bsaans nahin\b|\bsagalla\b/u; var SCRIPTS=/\u0906\u0924\u094d\u092e\u0939\u0924\u094d\u092f\u093e|\u0916\u0941\u0926\u0915\u0941\u0936\u0940|\u092c\u0947\u0939\u094b\u0936|\u0938\u093e\u0901\u0938 \u0928\u0939\u0940\u0902|\u0938\u093e\u0902\u0938 \u0928\u0939\u0940\u0902|\u092e\u0930\u0928\u093e \u091a\u093e\u0939|\u092e\u093e\u0930 \u0921\u093e\u0932|\u0c86\u0ca4\u0ccd\u0cae\u0cb9\u0ca4\u0ccd\u0caf\u0cc6|\u0caa\u0ccd\u0cb0\u0c9c\u0ccd\u0c9e\u0cc6 \u0c87\u0cb2\u0ccd\u0cb2|\u0caa\u0ccd\u0cb0\u0c9c\u0ccd\u0c9e\u0cc6 \u0ca4\u0caa\u0ccd\u0caa|\u0c89\u0cb8\u0cbf\u0cb0\u0cbe\u0ca1\u0cc1\u0ca4\u0ccd\u0ca4\u0cbf\u0cb2\u0ccd\u0cb2|\u0c89\u0cb8\u0cbf\u0cb0\u0cbe\u0c9f \u0c87\u0cb2\u0ccd\u0cb2|\u0cb8\u0cbe\u0caf\u0cb2\u0cc1 \u0cac\u0caf\u0cb8|\u0ba4\u0bb1\u0bcd\u0b95\u0bca\u0bb2\u0bc8|\u0bae\u0baf\u0b95\u0bcd\u0b95\u0bae\u0bcd|\u0b86\u0ba4\u0bcd\u0bae\u0bb9\u0ba4\u0bcd\u0baf\u0bbe|\u0d06\u0d24\u0d4d\u0d2e\u0d39\u0d24\u0d4d\u0d2f|\u0c06\u0c24\u0c4d\u0c2e\u0c39\u0c24\u0c4d\u0c2f|\u0986\u09a4\u09cd\u09ae\u09b9\u09a4\u09cd\u09af\u09be|\u092e\u0930 \u091c\u093e\u0928\u093e|\u092e\u0930\u0928\u093e \u0939\u0948|\u092e\u0930 \u091c\u093e\u090a|\u091c\u0940\u0928\u0947 \u0915\u093e \u092e\u0928 \u0928\u0939\u0940\u0902|\u091c\u093c\u0939\u0930|\u091c\u0939\u0930|\u092b\u093e\u0901\u0938\u0940|\u092b\u093e\u0902\u0938\u0940|\u0926\u094c\u0930\u093e \u092a\u0921\u093c|\u0916\u0942\u0928 \u092c\u0939|\u0cb8\u0cbe\u0caf\u0cac\u0cc7\u0c95\u0cc1|\u0cb8\u0cbe\u0caf\u0ccd\u0cac\u0cc7\u0c95\u0cc1|\u0cac\u0ca6\u0cc1\u0c95\u0ccb\u0c95\u0cc6 \u0c87\u0cb7\u0ccd\u0c9f|\u0cb5\u0cbf\u0cb7 \u0c95\u0cc1\u0ca1\u0cbf|\u0ca8\u0cc7\u0ca3\u0cc1|\u0cab\u0cbf\u0c9f\u0ccd\u0cb8\u0ccd|\u0cb0\u0c95\u0ccd\u0ca4\u0cb8\u0ccd\u0cb0\u0cbe\u0cb5|\u0b9a\u0bbe\u0b95 \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd|\u0b9a\u0bbe\u0b95\u0ba3\u0bc1\u0bae\u0bcd|\u0bb5\u0bbf\u0bb7\u0bae\u0bcd|\u0bb5\u0bb2\u0bbf\u0baa\u0bcd\u0baa\u0bc1|\u0bae\u0bc2\u0b9a\u0bcd\u0b9a\u0bc1 \u0bb5\u0bbf\u0b9f\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8|\u0d1a\u0d3e\u0d15\u0d23\u0d02|\u0d2e\u0d30\u0d3f\u0d15\u0d4d\u0d15\u0d23\u0d02|\u0d35\u0d3f\u0d37\u0d02|\u0d2c\u0d4b\u0d27\u0d2e\u0d3f\u0d32\u0d4d\u0d32|\u0d2c\u0d4b\u0d27\u0d02 \u0d2a\u0d4b\u0d2f\u0d3f|\u0d36\u0d4d\u0d35\u0d3e\u0d38\u0d02 \u0d0e\u0d1f\u0d41\u0d15\u0d4d\u0d15\u0d41\u0d28\u0d4d\u0d28\u0d3f\u0d32\u0d4d\u0d32|\u0c1a\u0c28\u0c3f\u0c2a\u0c4b\u0c35\u0c3e\u0c32\u0c3f|\u0c35\u0c3f\u0c37\u0c02|\u0c38\u0c4d\u0c2a\u0c43\u0c39 \u0c32\u0c47\u0c26\u0c41|\u0c0a\u0c2a\u0c3f\u0c30\u0c3f \u0c06\u0c21\u0c21\u0c02 \u0c32\u0c47\u0c26\u0c41|\u09ae\u09b0\u09a4\u09c7 \u099a\u09be\u0987|\u09ae\u09b0\u09c7 \u09af\u09c7\u09a4\u09c7|\u09ac\u09bf\u09b7 \u0996\u09c7|\u09b6\u09cd\u09ac\u09be\u09b8 \u09a8\u09bf\u099a\u09cd\u099b\u09c7 \u09a8\u09be|\u0985\u099c\u09cd\u099e\u09be\u09a8/u;
  function flat(q) { return String(q || '').toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9\u0900-\u0DFF]+/g, ' ').trim(); }
  /* words for danger that the search did not know: plain ones ("cuts herself", "the patient is violent", "gave the wrong medicine") and some in the letters of six Indian languages. No list is ever complete */
  D.harm53 = function (q) { var t = flat(q).replace(SUBJECT, ' '); return (MORE.test(t) || SCRIPTS.test(String(q || ''))) && !STUDY.test(t); };
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load(cb) {
    if (window.DWW_ASK) { cb(); return; } if (wait) { wait.push(cb); return; } wait = [cb];
    var s = document.createElement('script'); s.src = 'ask.js?v=' + V; s.onload = function () { var L = wait || []; wait = null; if (window.DWW_ASK) L.forEach(function (f) { f(); }); }; s.onerror = function () { wait = null; }; document.body.appendChild(s);
  }
  /* the search has found nothing: the list of words of "Ask the department" is fetched, and what it reads is offered as a guess, with its name said. Enter never opens a guess */
  function second(t) {
    var box = document.getElementById(t.id === 'csq' ? 'csres' : 'sres'), q = t.value.trim(), old = document.getElementById('ask53read'); if (old) old.parentNode.removeChild(old);
    if (!box || q.length < 4) return;
    if (!box.querySelector(CAP ? '[data-nomatch20],[data-script20]' : '[data-near52],.snear') && !(CAP && /^Nothing has all/.test((document.getElementById('cscount') || {}).textContent || ''))) return;   /* nothing, or only what is nearest */ if (D.idCheck && D.idCheck(q)) return;
    if (CAP ? D.dangersIn && D.dangersIn(q).length : D.searchHelp && D.searchHelp(q)) return;
    load(function () {
      if (!document.body.contains(t) || t.value.trim() !== q || document.getElementById('ask53read')) return; var A = window.DWW_ASK, r = A.ask(q), L = []; if (!r || r.type === 'boundary' || r.key === 'notFound' || (r.key === 'catalogue' && !r.sure)) return;
      if (r.type === 'ask') r.options.forEach(function (k) { var x = A.choose(k); if (L.length < 4 && x && x.ids && x.ids[0]) L.push([x.label, x.ids[0]]); }); else (r.ids || []).forEach(function (u) { L.push([A.title(u), u]); });
      if (!L.length) return;
      box.insertAdjacentHTML('afterbegin', '<li id="ask53read" class="ask53read"><p><b>Perhaps: ' + esc(r.label) + '</b></p><ul>' + L.map(function (x) { var o = A.out(x[1]); return '<li><a data-near52 href="' + esc(A.href(x[1])) + '"' + (o ? ' target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"' : '') + '><span>' + esc(x[0]) + '</span> <small>' + esc(A.where(x[1])) + '</small></a></li>'; }).join('') + '</ul></li>');
    });
  }
  document.addEventListener('input', function (e) { var t = e.target; if (!t || (t.id !== 'sq' && t.id !== 'csq')) return; clearTimeout(tm); tm = setTimeout(function () { second(t); }, 450); });
  /* PG and Faculty: the note about danger knows these words too. The CAP Edition asks D.harm53 itself (shell.js) */
  function more() { var h0 = D.searchHelp; if (CAP || typeof h0 !== 'function') return; D.searchHelp = function (q) { return h0(q) || (D.harm53(q) ? h0('patient collapsed') : null); }; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', more); else more();
})();
/* ---- CORE53ASK end ---- */
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['core.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
