/* Department Without Walls: My notebook (PG 0.53, Faculty 0.45, CAP 0.23). One file, the same in the three editions.
   A quick note, a note on each part of a page, on one card or one case of it, and marks on paragraphs, for the reader's own learning.
   Where it is kept: only on a device the reader has said is their own, in this browser, under names that begin "dww-notes.v1." and are
   outside everything the rest of the toolkit reads, backs up, restores, moves or erases. On a shared device, or before the question is answered,
   a note lives in this page only: not in the browser's storage, and it goes when the page is left.
   Nothing here is sent anywhere, put in an address, a file name, the search, a backup or the offline copy. Reading the toolkit never needs this file.
   0.53: a note belongs to one thing, and carries the name of that thing: a part, a card (its name is in the page, data-cid), or one case of a tool that shows many (data-item).
   What prints is one note or one card, chosen by hand, shown first, and looked at again at the moment of printing. */
(function () {
  'use strict';
  var D = window.DWW; if (!D || !D.device || !D.prefix || window.DWW_NB) return;
  var ED = { 'dww.': 'pg', 'dwwf.': 'fac', 'dwwc.': 'cap' }[D.prefix]; if (!ED) return;
  var NAMES = { pg: 'PG Edition', fac: 'Faculty Edition', cap: 'CAP Edition' }, DEVKEY = { pg: 'dww.device', fac: 'dwwf.device', cap: 'dwwc.device' }, HELDKEY = { pg: 'dww-held.v1.dww', fac: 'dww-held.v1.dwwf', cap: 'dww-held.v1.dwwc' };
  var ROOT = 'dww-notes.v1.', NS = ROOT + ED + ':', COMMON = ROOT + 'common:', SCHEMA = 1;
  var FILE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  /* pages with no notes on them, and why (the inventory in the test suite reads this list) */
  var SKIP = {
    pg: { 'ask.html': 'a guide to the parts: a list of ways in, and nothing that is typed on it is kept', 'index.html': 'the home page: a list of ways in', 'start.html': 'the way in to the editions', 'about.html': 'about the toolkit and your data: settings, not teaching text', 'review.html': 'the page for invited reviewers', 'record.html': 'your own training record: private fields', 'longround.html': 'one scene, played from beginning to end on a page of its own, with none of the shared scripts: what you take from it goes into the Quick note of any other page' },
    fac: { 'ask.html': 'a guide to the parts: a list of ways in, and nothing that is typed on it is kept', 'index.html': 'the home page: a list of ways in', 'about.html': 'about the toolkit and your data: settings, not teaching text', 'review.html': 'the page for invited reviewers', 'tools.html': 'the A to Z of tools: a list of ways in', 'longround.html': 'one scene, played from beginning to end on a page of its own, with none of the shared scripts: what you take from it goes into the Quick note of any other page' },
    cap: { 'ask.html': 'a guide to the parts: a list of ways in, and nothing that is typed on it is kept', 'index.html': 'the home page: a list of ways in', 'about.html': 'about the toolkit and your data: settings, not teaching text', 'map.html': 'the map of the edition: a list of ways in' }
  }[ED];
  var NOMARK = 'textarea, input, select, button, pre, output, nav, header, footer, summary, label, form, table.mine, [aria-live], [role=status], [role=log], [contenteditable], [hidden], .nb51, .nb51drawer, .modal, .devbar, .toast, .noprint, [data-nomark], [data-private]';
  var PARA = 'p, li, blockquote, dd, dt';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function slug(s) { return norm(s).toLowerCase().replace(/['\u2019"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 56).replace(/-+$/, ''); }
  function newId() { try { var a = new Uint32Array(2); window.crypto.getRandomValues(a); return (a[0].toString(36) + a[1].toString(36)).slice(0, 12); } catch (e) { return Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-3); } }
  function own() { try { return D.device() === 'own'; } catch (e) { return false; } }
  function ls() { try { return window.localStorage; } catch (e) { return null; } }
  function idLike(t) { try { return !!(D.idCheck && D.idCheck(t)); } catch (e) { return false; } }
  function shown(el) { return !!(el && el.getClientRects && el.getClientRects().length); }
  function caseAddr(id) { var m = /^#([A-Za-z][\w-]*):([\w-]+)$/.exec(location.hash || ''); return m && m[1] === id ? m[2] : ''; }   /* the name in the address of the case that is open, where a tool gives one */

  /* ---------- the store: one record for each note, read and checked again at every save ---------- */
  var TEMP = {};    /* notes of a page that is not keeping work: here only */
  var DRAFT = {};   /* words that the browser would not keep, or that wait for a choice, by the note they were meant for: in this page only, until they are saved, or cleared by the reader */
  function rawGet(key) { var s = ls(); if (!s) return null; return s.getItem(key); }
  function readRec(key) {   /* {rec} | {none:true} | {bad:true} */
    var raw; try { raw = rawGet(key); } catch (e) { return { bad: true }; }
    if (raw === null || raw === undefined) return { none: true };
    try { var r = JSON.parse(raw); if (!r || typeof r !== 'object' || typeof r.text !== 'string') return { bad: true }; return { rec: r }; } catch (e) { return { bad: true }; }
  }
  function keysOf(ns) { var out = [], s = ls(); if (!s) return out; try { for (var i = 0; i < s.length; i++) { var k = s.key(i); if (k && k.indexOf(ns) === 0 && k !== ns + 'all') out.push(k); } } catch (e) {} return out; }
  function listRecs(ns) {
    var out = []; keysOf(ns).forEach(function (k) { var r = readRec(k); if (r.rec) { r.rec._key = k; out.push(r.rec); } });
    return out.sort(function (a, b) { return String(b.t || '').localeCompare(String(a.t || '')); });
  }
  function other(rec, base) { return (rec.rev || 0) !== base.rev || (base.rev > 0 && (rec.nid || '') !== (base.nid || '')); }   /* not the note this box was filled from: changed since, or cleared and written anew */
  /* save: returns {ok, rev, nid} | {temp} | {id} | {fail} | {bad} | {newer} | {conflict: rec} | {gone} | {empty} */
  function save(key, fields, text, base) {
    var keep = fields.kind === 'mark';   /* a mark stays when its comment is empty */
    if (!own()) { if (text || keep) TEMP[key] = { fields: fields, text: text }; else delete TEMP[key]; return { temp: true }; }
    if (idLike(text)) return { id: true };
    if (key.indexOf(COMMON) === 0 && !opted(ED)) return { left: true };
    var s = ls(); if (!s) return { fail: true };
    var cur = readRec(key);
    if (cur.bad) return { bad: true };
    if (cur.rec && (cur.rec.v || 1) > SCHEMA) return { newer: true };
    if (cur.none && base.rev > 0) return { gone: true };
    if (cur.rec && other(cur.rec, base)) return { conflict: cur.rec };
    if (!text && !keep) { if (cur.rec) { try { s.removeItem(key); if (s.getItem(key) !== null) return { fail: true }; } catch (e) { return { fail: true }; } } return { empty: true }; }
    var rec = { v: SCHEMA, ed: ED, nid: (cur.rec && cur.rec.nid) || newId(), text: text, rev: (cur.rec ? cur.rec.rev || 0 : 0) + 1, t: new Date().toISOString(), base: location.pathname.replace(/[^/]*$/, '') };
    Object.keys(fields).forEach(function (k) { rec[k] = fields[k]; });
    var out = JSON.stringify(rec);
    try { s.setItem(key, out); if (s.getItem(key) !== out) return { fail: true }; } catch (e) { return { fail: true }; }
    return { ok: true, rev: rec.rev, nid: rec.nid };
  }
  function removeRec(key) { delete TEMP[key]; if (!own()) return true; var s = ls(); try { if (s) s.removeItem(key); return !s || s.getItem(key) === null; } catch (e) { return false; } }   /* looked at again: a browser can refuse without saying so */

  /* ---------- an editor: a box, a line that says where the words are, and what to do when they could not be kept ---------- */
  var EDITORS = [];   /* {key, fields, box, stat, acts, baseRev, baseNid, dirty, timer, composing, stop, theirs} */
  var LINE_OWN = 'Learning notes only. A note is kept in this browser when the line under its box says so. Anyone using this profile may be able to read it. Leave out patient and trainee details.';
  var LINE_TEMP = 'Temporary note. Nothing here is saved by the toolkit, and it goes when you leave this page. Copy what you need before leaving.';
  var COPYB = '<button type="button" data-nb="copy">Copy this note</button>', DROPB = ' <button type="button" data-nb="drop">Let these words go</button>';
  function say(ed, text, kind) { if (ed.stat.textContent !== text) ed.stat.textContent = text; ed.stat.setAttribute('data-state', kind || ''); }
  function acts(ed, html) { ed.acts.innerHTML = html || ''; }
  function base(ed) { return { rev: ed.baseRev, nid: ed.baseNid }; }
  function stash(ed) { if (ed.key && ed.dirty && own()) DRAFT[ed.key] = { text: ed.box.value, rev: ed.baseRev, nid: ed.baseNid, stop: ed.stop, theirs: ed.theirs, fields: ed.fields() }; }
  function kept(ed) { ed.dirty = false; ed.stop = ''; ed.theirs = null; delete DRAFT[ed.key]; }
  function flush(ed) {
    if (ed.off) return;   /* no card is chosen */
    clearTimeout(ed.timer); ed.timer = null;
    if (!ed.dirty || ed.composing) return;
    if (ed.stop || ed.theirs) { stash(ed); return; }   /* 0.53: a choice is waiting. Nothing is written until the reader makes it, whichever way the box is left */
    var text = ed.box.value.replace(/\s+$/, ''), r = save(ed.key, ed.fields(), text, base(ed));
    if (r.temp) { ed.dirty = false; say(ed, text ? 'Temporary: in this page only.' : '', 'temp'); acts(ed); return; }
    if (r.ok) { ed.baseRev = r.rev; ed.baseNid = r.nid; kept(ed); say(ed, 'Saved in this browser.', 'ok'); acts(ed); if (ed.after) ed.after(); changed(); return; }
    if (r.empty) { ed.baseRev = 0; ed.baseNid = ''; kept(ed); say(ed, '', ''); acts(ed); changed(); return; }
    if (r.conflict) { conflict(ed, r.conflict); return; }
    why(ed, r.id ? 'id' : r.gone ? 'gone' : r.left ? 'left' : r.bad ? 'bad' : r.newer ? 'newer' : 'fail');
  }
  function why(ed, w) {   /* not saved: what happened, and what can be done. The words stay in the box, and come back to it if it is closed and opened again */
    if (w === 'gone' || w === 'left') ed.stop = w;
    if (w === 'id') { say(ed, 'Not saved. This looks like a hospital or ID number: take it out and the note will be saved.', 'bad'); acts(ed); }
    else if (w === 'gone') { say(ed, 'Not saved. This note was cleared in another tab. Your words are still in the box, and nothing is written until you choose.', 'bad'); acts(ed, '<button type="button" data-nb="again">Save them as a new note</button> ' + COPYB + DROPB); }
    else if (w === 'left') { say(ed, 'Not saved. This edition has been taken out of "All editions". Copy these words if you need them.', 'bad'); acts(ed, COPYB + DROPB); }
    else if (w === 'bad') { say(ed, 'Not saved. What is stored for this note cannot be read, so it was left as it is. Copy this before leaving.', 'bad'); acts(ed, COPYB); }
    else if (w === 'newer') { say(ed, 'Not saved. This note was last written by a newer version of the toolkit, so it was left as it is. Copy this before leaving.', 'bad'); acts(ed, COPYB); }
    else { say(ed, 'Not saved. Copy this before leaving.', 'bad'); acts(ed, '<button type="button" data-nb="retry">Try again</button> ' + COPYB); }
    stash(ed); changed();
  }
  function conflict(ed, cur) {
    clearTimeout(ed.timer); ed.theirs = cur;
    say(ed, 'Not saved yet. This note was changed in another tab. Both versions are here: choose which to keep.', 'bad');
    acts(ed, '<div class="nb51other"><b>The version saved from the other tab</b><div class="nb51pre"></div></div><button type="button" data-nb="mine">Keep what is in the box</button> <button type="button" data-nb="theirs">Keep the other version</button> ' + COPYB);
    var pre = $('.nb51pre', ed.acts); if (pre) pre.textContent = cur.text || '(empty)';
    stash(ed); changed();
  }
  function fill(ed, rec) { ed.box.value = rec ? rec.text : ''; ed.baseRev = rec ? rec.rev || 0 : 0; ed.baseNid = rec ? rec.nid || '' : ''; }
  function load(ed) {   /* put the saved words into the box: only on a device set as the reader's own, and only when asked (an open drawer, an opened "My notes") */
    ed.loaded = true; clearTimeout(ed.timer); ed.dirty = false; ed.theirs = null; ed.stop = ''; acts(ed);
    if (!own()) { var t = TEMP[ed.key]; ed.box.value = t ? t.text : ''; ed.baseRev = 0; ed.baseNid = ''; say(ed, t ? 'Temporary: in this page only.' : '', 'temp'); return; }
    var p = DRAFT[ed.key];
    if (p) {   /* 0.53: words that were never saved come back, before anything that is stored */
      ed.box.value = p.text; ed.baseRev = p.rev; ed.baseNid = p.nid; ed.dirty = true;
      if (p.theirs) conflict(ed, p.theirs); else if (p.stop) why(ed, p.stop); else { say(ed, 'Not saved. These words are in this page only.', 'bad'); acts(ed, '<button type="button" data-nb="retry">Try again</button> ' + COPYB); }
      return;
    }
    var r = readRec(ed.key);
    if (r.bad) { fill(ed, null); say(ed, 'What is stored for this note cannot be read. It has been left as it is.', 'bad'); return; }
    fill(ed, r.rec);
    var f = ed.fields(), moved = r.rec && r.rec.cv && f.cv && r.rec.cv !== f.cv;
    say(ed, r.rec ? (moved ? 'Saved in this browser. The text of this part has changed since you wrote this note.' : 'Saved in this browser.') : '', r.rec ? 'ok' : '');
  }
  function settle(ed) { if (ed.loaded && (ed.dirty || ed.theirs || ed.stop)) return; load(ed); }   /* opening a box never puts a stored note over words that were not saved */
  function editor(key, fields, box, stat, actsEl) {
    var ed = { key: key, fields: fields, box: box, stat: stat, acts: actsEl, baseRev: 0, baseNid: '', dirty: false, timer: null, composing: false, loaded: false, stop: '', theirs: null };
    box.setAttribute('autocomplete', 'off');
    box.addEventListener('compositionstart', function () { ed.composing = true; });
    box.addEventListener('compositionend', function () { ed.composing = false; ed.dirty = true; clearTimeout(ed.timer); ed.timer = setTimeout(function () { flush(ed); }, 900); });
    box.addEventListener('input', function () {
      ed.dirty = true; grow(box);
      if (ed.theirs || ed.stop) { stash(ed); return; }   /* a choice is waiting */
      if (ed.stat.getAttribute('data-state') !== 'bad') say(ed, own() ? 'Not saved yet.' : 'Temporary: in this page only.', own() ? 'wait' : 'temp');
      clearTimeout(ed.timer); if (!ed.composing) ed.timer = setTimeout(function () { flush(ed); }, 900);
    });
    box.addEventListener('blur', function () { flush(ed); });
    actsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nb]'); if (!b) return; var a = b.getAttribute('data-nb');
      if (a === 'retry') { ed.dirty = true; flush(ed); }
      else if (a === 'again') { ed.stop = ''; ed.baseRev = 0; ed.baseNid = ''; ed.dirty = true; flush(ed); }
      else if (a === 'drop') { kept(ed); load(ed); grow(box); changed(); }
      else if (a === 'copy') copyText(ed.box.value, ed.stat);
      else if (a === 'mine') { var k = readRec(ed.key).rec, t0 = ed.theirs; if (k && t0 && ((k.rev || 0) !== (t0.rev || 0) || (k.nid || '') !== (t0.nid || ''))) { conflict(ed, k); return; } if (!k && t0 && t0.rev) { ed.theirs = null; why(ed, 'gone'); return; } ed.baseRev = t0 ? t0.rev || 0 : ed.baseRev; ed.baseNid = t0 ? t0.nid || '' : ed.baseNid; ed.theirs = null; ed.dirty = true; flush(ed); }
      else if (a === 'theirs') { kept(ed); load(ed); grow(box); changed(); }
      else if (a === 'savenow') { ed.dirty = true; flush(ed); }
      else if (a === 'attach') attach53(ed);
    });
    EDITORS.push(ed); return ed;
  }
  function grow(box) { try { box.style.height = 'auto'; box.style.height = Math.min(Math.max(box.scrollHeight + 2, 84), 420) + 'px'; } catch (e) {} }
  function copyText(text, stat) {
    var done = function (ok) { if (stat) { stat.textContent = ok ? 'Copied. The copy is outside this site now: it cannot be cleared from here.' : 'Not copied for you: the browser did not allow it. Select the words in the box and copy them.'; stat.setAttribute('data-state', ok ? 'ok' : 'bad'); } };
    if (!text) { done(false); return; }
    if (idLike(text)) { if (stat) { stat.textContent = 'Not copied. This looks like a hospital or ID number: take it out first.'; stat.setAttribute('data-state', 'bad'); } return; }
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); return; } } catch (e) {}
    done(false);
  }

  /* ---------- what has been held back since a note was written. The reader's words stay; the toolkit's words, and the way back to them, do not ---------- */
  function heldList(ed) { var L = []; try { L = JSON.parse(ls().getItem(HELDKEY[ed]) || '[]') || []; } catch (e) {} if (ed === ED && D.heldNames) L = L.concat(D.heldNames()); return L; }
  function held(r, ed) {
    if (!r.page || r.kind === 'quick') return false; ed = ed || ED;
    if (ed === ED && D.heldName && (D.heldName(r.page) || (r.item && D.heldName(r.item)))) return true;
    if (ed === ED && r.page.split('#')[0] === FILE) { var s = document.getElementById(r.page.split('#')[1] || ''); if (s && (s.hasAttribute('data-hold52') || s.querySelector(':scope > [data-heldc], :scope [data-box] > [data-heldc]')) && r.kind !== 'card') return true; }
    var L = heldList(ed); if (!L.length) return false; var f = r.page.split('#')[0];
    if (L.indexOf(r.page) >= 0 || (r.item && L.indexOf(r.item) >= 0) || (r.in || []).some(function (x) { return L.indexOf(x) >= 0; })) return true;
    /* a note from before 0.53 does not say which piece of the part it was made on. If something on that page is held back, its quotation is shown only beside the paragraph itself */
    return !r.in && (r.kind === 'mark' || r.kind === 'sub') && L.some(function (x) { return String(x).split('#')[0] === f && String(x).indexOf('#') > 0; });
  }
  function around(el, sec) { var L = []; for (var x = el; x && x !== document.body; x = x.parentElement) { if (x.id) L.push(FILE + '#' + x.id); if (x === sec) break; } return L; }

  /* ---------- the parts of a page that can carry a note ---------- */
  function cardOf(sec) {
    var h = sec.querySelector('h1, h2, h3'), title = norm(h ? h.textContent : sec.id).slice(0, 90);
    return { id: FILE + '#' + sec.id, page: FILE + '#' + sec.id, title: title, cv: sec.getAttribute('data-h') || hash(title) };
  }
  function eligible() {   /* [{el, card}] and, for the inventory, the parts left out with the reason */
    var out = [], left = [];
    if (SKIP[FILE]) { $$('main section[id]').forEach(function (s) { left.push({ id: FILE + '#' + s.id, why: SKIP[FILE] }); }); return { list: out, left: left }; }
    $$('main section[id]').forEach(function (s) {
      var id = FILE + '#' + s.id;
      if (s.parentNode && s.parentNode.closest && s.parentNode.closest('section[id]')) return;   /* a part inside a part shares the note of the part around it */
      if (s.hasAttribute('data-nonote')) { left.push({ id: id, why: 'marked as carrying no notes' }); return; }
      try { if (D.privatePlace && D.privatePlace(id)) { left.push({ id: id, why: 'a page of support: no trace of a visit is kept' }); return; } } catch (e) {}
      out.push({ el: s, card: cardOf(s) });
    });
    return { list: out, left: left };
  }
  function cardKey(id) { return NS + 'c|' + id; }
  function markKey(id, item, ph, q) { return NS + 'm|' + id + '|' + (item ? item + '~' : '') + ph + '|' + hash(q); }

  /* ---------- one case of a tool that shows many. The box of the tool carries the name of the case that is open (data-item) and its title (data-item-t).
     A tool that has names for its cases gives them; for the others the name is made from the words on the button that is pressed, never from its place in the row ---------- */
  var WHERE = {   /* part: [the box that is drawn again, what says which case is open, the attribute with its name (or the words on it)] */
    pg: { 'practice.html#notes': ['#ntOut', '#ntChips [data-nt][aria-pressed="true"]', 'data-nt'], 'cases.html#chart': ['#chartBox', '#chart [data-chc][aria-pressed="true"]', 'data-chc'], 'cases.html#phenomenology': ['#phOut, #phTest', '#phenomenology [data-ph][aria-pressed="true"]', ''],
      'seen.html#restart': ['#rsPlan', '#restart [data-rs][aria-pressed="true"]', 'data-rs'], 'cases.html#onecase': ['#ocBox', '#onecase [data-ocy][aria-pressed="true"]', ''] },
    fac: { 'teaching.html#teach': ['#tgSheet', '#tgKit', 'value'], 'assessment.html#loop': ['#lpOut', '#lpPick', ''], 'development.html#stalls': ['#edOut', '#edPick', ''], 'teaching.html#onecase': ['#ocFa', '#onecase [data-ocy][aria-pressed="true"]', ''] },
    cap: {}
  }[ED];
  var PICKS = '[data-a="pick"][aria-pressed="true"], [data-a="item"][aria-pressed="true"], [data-a="ex"][aria-pressed="true"], [data-a="go"][aria-pressed="true"]', BOX = '[data-box], [id$="Box"], [id$="Box37"], [id$="Box38"]';
  function wordsOf(b) { var c = b.cloneNode(true); $$('small, .badge, .tag36', c).forEach(function (x) { x.parentNode.removeChild(x); }); return norm(c.textContent).replace(/^\d{1,2}[.)]\s+/, ''); }
  function name53(box, key, title) { key = slug(key || title); if (!key) return; if (box.getAttribute('data-item') !== key) box.setAttribute('data-item', key); if (box.getAttribute('data-item-t') !== title) box.setAttribute('data-item-t', title); }
  function stamp53(sec) {
    var w = WHERE[FILE + '#' + sec.id];
    if (w) { var c = $(w[1]), t = c ? (c.tagName === 'SELECT' ? norm((c.options[c.selectedIndex] || {}).text) : wordsOf(c)) : ''; $$(w[0], sec).forEach(function (b) { if (c && t && (c.tagName !== 'SELECT' || c.value !== '')) name53(b, w[2] === 'value' ? c.value : (w[2] ? c.getAttribute(w[2]) : ''), t.slice(0, 90)); else { b.removeAttribute('data-item'); b.removeAttribute('data-item-t'); } }); }
    $$(PICKS, sec).forEach(function (b) {
      var box = b.closest(BOX); if (!box || !sec.contains(box) || box._it53 === b) return; if ($(PICKS, box) !== b) return;   /* the first row of a tool says which case it is; rows inside the case are choices */
      var t = wordsOf(b); if (/^\d{0,2}$/.test(t)) { var h = $$('h3, h4, .tag36, p > b', box).filter(shown)[0]; t = h ? norm(h.textContent) : ''; }   /* a row of numbers: the case is known by its own title */
      if (t) name53(box, '', t.slice(0, 90));
    });
    $$('[data-box], [id$="Box37"], [id$="Box38"]', sec).forEach(function (box) { if (box.hasAttribute('data-item') && !$(PICKS, box) && $('.list37 [data-a][aria-pressed]', box)) { box.removeAttribute('data-item'); box.removeAttribute('data-item-t'); } });   /* back at the list: no case is open */
  }
  function itemOf(el, sec) { var b = el.closest('[data-item]'); return b && sec.contains(b) && b !== sec ? { id: b.getAttribute('data-item'), t: b.getAttribute('data-item-t') || '', el: b } : null; }
  function openItems(sec) { stamp53(sec); return $$('[data-item]', sec).filter(shown).map(function (b) { return { id: b.getAttribute('data-item'), t: b.getAttribute('data-item-t') || '', el: b }; }); }

  /* ---------- the box under a part ---------- */
  function area(item) {
    var sec = item.el, c = item.card;
    var old = sec.querySelector(':scope > details.nb51'); if (old) return old;
    EDITORS = EDITORS.filter(function (e) { return document.contains(e.box); });
    var d = document.createElement('details'); d.className = 'nb51 noprint'; d.setAttribute('data-card', c.id);
    var n = 'nb51t' + hash(c.id);
    d.innerHTML = '<summary><span class="nb51s">My notes</span><span class="nb51has" hidden> (a note is saved here)</span></summary>' +
      '<div class="nb51in"><p class="nb51line" data-line></p>' +
      '<label for="' + n + '">My note on this whole part: ' + esc(c.title) + '</label><textarea id="' + n + '" rows="3" spellcheck="true"></textarea>' +
      '<p class="nb51stat" role="status" data-stat></p><div class="nb51acts" data-acts></div>' +
      '<div class="nb51row"><button type="button" data-do="copy">Copy this note</button><button type="button" data-do="nprint">Print this note</button><button type="button" data-do="print">Print this part</button><button type="button" data-do="clear">Clear this note</button><button type="button" data-do="book">Open my notebook</button></div>' +
      '<div class="nb52cards" data-cards hidden><label for="' + n + 'c">A note on one card or case of this part</label><select id="' + n + 'c" data-cardsel></select>' +
      '<div data-cardbox hidden><label for="' + n + 'k" data-cardlab>My note on this card</label><textarea id="' + n + 'k" rows="3" spellcheck="true"></textarea><p class="nb51stat" role="status" data-cstat></p><div class="nb51acts" data-cacts></div>' +
      '<div class="nb51row"><button type="button" data-do="ccopy">Copy this note</button><button type="button" data-do="cnprint">Print this note</button><button type="button" data-do="cprint">Print this card</button><button type="button" data-do="cclear">Clear this note</button></div><p class="small" data-cshut hidden>This card is not open on the page now. Open its case to print it.</p></div></div>' +
      '<div class="nb51marks"><p class="nb51mh">Marked passages</p><div class="nb51row"><button type="button" data-do="pick">Mark a paragraph</button><button type="button" data-do="sel">Mark the selected words</button></div><ul data-marks></ul><p class="small" data-else hidden></p></div></div>';
    sec.appendChild(d);
    var ed = editor(cardKey(c.id), function () { var k = cardOf(sec); return { kind: 'card', card: k.id, page: k.page, title: k.title, cv: k.cv, in: [k.page] }; }, $('textarea', d), $('[data-stat]', d), $('[data-acts]', d));
    d._ed = ed; d._sec = sec; subEditor(d, c);
    d.addEventListener('toggle', function () { if (d.open) { line(d); settle(ed); grow(ed.box); paintMarks(d); paintCards(d); } else { flush(ed); flush(d._sub); $$('[data-marks] textarea', d).forEach(function (b) { var m = edOf(b); if (m) flush(m); }); } });
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-do]'); if (!b) return; var a = b.getAttribute('data-do');
      if (a === 'copy') { flush(ed); copyText(ed.box.value, ed.stat); }
      else if (a === 'clear') clearOne(ed, 'this note');
      else if (a === 'print') printPart(d);
      else if (a === 'nprint') printNote(ed, 'My note on the whole part: ' + c.title, c.title);
      else if (a === 'pick') pick(d);
      else if (a === 'sel') markSel(d);
      else if (a === 'unmark') unmark(d, b.getAttribute('data-k'));
      else if (a === 'mprint') { var m = edOf($('textarea', b.closest('li'))); if (m) printMark(d, m); }
      else if (a === 'book') { flush(ed); openDrawer(b); }
      else if (a === 'ccopy') { flush(d._sub); copyText(d._sub.box.value, d._sub.stat); }
      else if (a === 'cnprint') printNote(d._sub, 'My note on: ' + (d._at ? d._at.title : ''), c.title);
      else if (a === 'cprint') printCard(d);
      else if (a === 'cclear') clearOne(d._sub, 'this note');
    });
    return d;
  }
  function edOf(box) { return EDITORS.filter(function (x) { return x.box === box; })[0]; }

  /* ---------- one card, one case. A card in the text of a page has a name there (data-cid) that stays when its title is reworded. A card inside a case is known by the case and by what it is in it ("put-in").
     Notes from before 0.53 were known by the title alone, so two cases with the same inner titles shared one. Those are never moved by guessing: see unplaced() ---------- */
  var CARDT = 'h3, h4, summary', NOCARD = '.nb51, .nb51drawer, nav, .onpage, .secnav, .favrow, .toolline, .fform, .stuck37, .missed37, .why37, .hint, .modal, #end51';
  function cardTitle(h) { var c = h.cloneNode(true); $$('small, .badge, .clock, .tag36, .noprint, [hidden], button, input, select', c).forEach(function (x) { x.parentNode.removeChild(x); }); return norm(c.textContent).replace(/^\d{1,2}[.)]\s+/, '').slice(0, 90); }
  function cards(sec) {   /* in the order of the page: [{h: its name, title, el, item, old: the name it had before 0.53}] */
    var items = openItems(sec), H = $$(CARDT, sec).filter(function (h) { return !h.closest(NOCARD) && shown(h) && cardTitle(h).length >= 3; }), big = H.filter(function (h) { return h.tagName === 'H3'; }).length, out = [], n = {}, m = {}, up = '', many = {}, done = [];
    if (big >= 4 && H.length > 24) { var past = false; H = H.filter(function (h) { if (h.tagName === 'H3') { past = true; return true; } return !past; }); }   /* a part with very many headings lists the cards, and not what is inside each */
    H.forEach(function (h) { var t = cardTitle(h); many[t.toLowerCase()] = (many[t.toLowerCase()] || 0) + 1; });
    var whole = function (it) { done.push(it.el); if (out.some(function (x) { return x.h === it.id + '~'; })) return; out.push({ h: it.id + '~', title: it.t, el: it.el, item: it, all: true, old: '' }); };
    H.forEach(function (h) {
      var t = cardTitle(h), low = h.tagName !== 'H3', k, name = t, it = itemOf(h, sec), cid = h.getAttribute('data-cid'), old, id;
      if (!low) up = t;
      k = (low && up ? up + ' / ' + t : t).toLowerCase(); if (low && up && many[t.toLowerCase()] > 1) name = up + ': ' + t;
      n[k] = (n[k] || 0) + 1; old = hash(k + (n[k] > 1 ? '#' + n[k] : ''));
      if (it) {
        if (done.indexOf(it.el) < 0) whole(it);
        if (slug(t) === slug(it.t) || slug(it.t).indexOf(slug(t)) === 0) { out.forEach(function (x) { if (x.h === it.id + '~') x.old = old; }); return; }   /* the title of the case itself */
        id = it.id + '~' + slug(t); name = it.t + ': ' + t;
      } else id = cid || (slug(low && up ? up + ' ' + t : t) ? 'x~' + slug(low && up ? up + ' ' + t : t) : old);
      m[id] = (m[id] || 0) + 1; if (m[id] > 1) { id += '-' + m[id]; if (!cid) name += ' (' + m[id.replace(/-\d+$/, '')] + ')'; }
      out.push({ h: id, title: name, el: h, item: it, old: old });
    });
    items.forEach(function (it) { if (done.indexOf(it.el) < 0) whole(it); });
    return out;
  }
  function subKey(id, h) { return NS + 'k|' + id + '|' + h; }
  function subsOf(id) {   /* the cards of this part that have a note, newest first */
    if (own()) return listRecs(NS + 'k|' + id + '|').map(function (r) { return { h: r._key.split('|').pop(), title: (r.itemT && r.sub !== r.itemT && String(r.sub).indexOf(r.itemT) !== 0 ? r.itemT + ': ' : '') + (r.sub || 'A card'), text: r.text, item: r.item || '', rec: r }; });
    return Object.keys(TEMP).filter(function (k) { return k.indexOf(NS + 'k|' + id + '|') === 0; }).map(function (k) { return { h: k.split('|').pop(), title: TEMP[k].fields.sub || 'A card', text: TEMP[k].text, item: TEMP[k].fields.item || '' }; });
  }
  /* a note from before 0.53 belongs to a card of the page's own text (its name has not changed), or, where a tool shows many cases, to one of several. The second kind waits for its writer */
  function unplaced(x, on) { return /^[0-9a-f]{8}$/.test(x.h) && !on.some(function (c) { return c.h === x.h; }); }
  function subEditor(d, c) {
    var sel = $('[data-cardsel]', d), wrap = $('[data-cardbox]', d), box = $('textarea', wrap), at = null;
    var sub = editor('', function () {
      var k = cardOf(d._sec), f = { kind: 'sub', card: k.id, page: k.page, title: k.title, sub: at ? at.title : '', cv: k.cv };
      if (at && at.item) { f.item = at.item.id || at.item; f.itemT = at.item.t || ''; }
      if (at && at.el && document.contains(at.el)) f.in = around(at.el, d._sec);
      var a = caseAddr(d._sec.id); if (a) f.addr = a;
      if (at && !at.el && at.rec) ['item', 'itemT', 'in', 'addr', 'sub'].forEach(function (x) { if (at.rec[x] !== undefined) f[x] = at.rec[x]; });   /* a note written while its card is not open keeps what it knew */
      return f;
    }, box, $('[data-cstat]', d), $('[data-cacts]', d));
    sub.off = true; d._sub = sub;
    d._choose = function (h) {
      if (!sub.off) { flush(sub); stash(sub); }   /* what could not be saved is set aside, and comes back when its card is chosen again */
      var on = cards(d._sec), L = on.concat(subsOf(c.id)), hit = null; L.forEach(function (x) { if (!hit && x.h === h) hit = x; });
      if (!hit && DRAFT[subKey(c.id, h)]) hit = { h: h, title: DRAFT[subKey(c.id, h)].fields.sub || 'A card' };
      at = hit; d._at = hit; sub.off = !hit; wrap.hidden = !hit; if (!hit) { sub.key = ''; box.value = ''; sub.dirty = false; sub.stop = ''; sub.theirs = null; return; }
      if (hit.el && !readRec(subKey(c.id, h)).rec && hit.old && own()) {   /* the title of a case is in one place only: a note kept under it before 0.53 is this one */
        var o = readRec(subKey(c.id, hit.old)).rec; if (o && hit.all && hit.old) place(c.id, hit.old, hit, d);
      }
      sub.key = subKey(c.id, h); sub.stop = ''; sub.theirs = null; $('[data-cardlab]', d).textContent = 'My note on: ' + hit.title; load(sub); grow(box); sel.value = h;
      shut(d, on);
      if (hit.rec && unplaced(hit, on)) { var to = on.filter(function (x) { return x.old === h || slug(x.title.split(': ').pop()) === slug(String(hit.rec.sub || '').split(': ').pop()); })[0];
        say(sub, 'This note was written before a note could belong to one case, on "' + (hit.rec.sub || 'a card') + '". Confirm where it belongs.', 'bad'); sub._to = to || null;
        acts(sub, to ? '<button type="button" data-nb="attach">Attach it to: ' + esc(to.title) + '</button> ' + COPYB : '<span class="small">Open the case it was about, then choose it here again.</span> ' + COPYB); }
    };
    sel.addEventListener('change', function () { d._choose(sel.value); if (!wrap.hidden) try { box.focus({ preventScroll: true }); } catch (e) {} });
    ['focus', 'pointerdown'].forEach(function (t) { sel.addEventListener(t, function () { paintCards(d); }); });
  }
  function shut(d, on) { var open = d._at && (on || cards(d._sec)).some(function (x) { return x.h === d._at.h; }), b = $('[data-do="cprint"]', d); if (b) b.disabled = !open; var s = $('[data-cshut]', d); if (s) s.hidden = !d._at || open; }
  function place(id, from, to, d) {   /* moves one note to the card its writer, or its title, names: written there, read back, and only then taken from the old name. Nothing is ever put over another note */
    var a = subKey(id, from), b = subKey(id, to.h), r = readRec(a).rec, s = ls(); if (!r || !s || readRec(b).rec) return false;
    r.sub = to.title; if (to.item) { r.item = to.item.id; r.itemT = to.item.t; } if (to.el) r.in = around(to.el, d._sec); if (!r.nid) r.nid = newId(); r.rev = (r.rev || 0) + 1;
    var out = JSON.stringify(r); try { s.setItem(b, out); if (s.getItem(b) !== out) return false; s.removeItem(a); } catch (e) { return false; } return true;
  }
  function attach53(ed) {
    var d = $$('details.nb51').filter(function (x) { return x._sub === ed; })[0]; if (!d || !ed._to) return; var id = d.getAttribute('data-card'), from = ed.key.split('|').pop(), to = ed._to;
    if (readRec(subKey(id, to.h)).rec) { say(ed, 'That card already has a note of its own. Copy this one into it if you want both.', 'bad'); acts(ed, COPYB); return; }
    if (!place(id, from, to, d)) { say(ed, 'Not moved: the browser did not allow it. The note is where it was.', 'bad'); return; }
    ed.dirty = false; ed.off = true; paintCards(d); d._choose(to.h); changed();
  }
  function paintCards(d) {
    var id = d.getAttribute('data-card'), on = cards(d._sec), has = subsOf(id), sel = $('[data-cardsel]', d), cur = sel.value, seen = {}, pre = NS + 'k|' + id + '|';
    var opt = function (x, mark) { seen[x.h] = 1; return '<option value="' + esc(x.h) + '">' + esc(x.title) + (DRAFT[pre + x.h] ? ' (not saved)' : mark ? ' (a note is saved)' : '') + '</option>'; }, note = {}; has.forEach(function (x) { note[x.h] = 1; });
    on.forEach(function (x) { if (x.all && x.old && note[x.old]) { note[x.h] = 1; seen[x.old] = 1; } });
    var html = '<option value="">' + (on.length ? 'Choose a card or case' : 'Open a case first') + '</option>' + on.map(function (x) { return opt(x, note[x.h]); }).join('');
    var wait = has.filter(function (x) { return !seen[x.h] && unplaced(x, on); }), rest = has.filter(function (x) { return !seen[x.h] && wait.indexOf(x) < 0; });
    Object.keys(DRAFT).forEach(function (k) { var h = k.split('|').pop(); if (k.indexOf(pre) === 0 && !seen[h] && !rest.some(function (x) { return x.h === h; })) rest.push({ h: h, title: DRAFT[k].fields.sub || 'A card' }); });
    if (rest.length) html += '<optgroup label="With a note, and not open on the page now">' + rest.map(function (x) { return opt(x, 1); }).join('') + '</optgroup>';
    if (wait.length) html += '<optgroup label="Confirm where these belong">' + wait.map(function (x) { return opt(x, 1); }).join('') + '</optgroup>';
    if (sel._html !== html) { sel.innerHTML = html; sel._html = html; sel.value = cur && [].some.call(sel.options, function (o) { return o.value === cur; }) ? cur : ''; }
    $('[data-cards]', d).hidden = !on.length && !has.length; shut(d, on);
  }
  function line(host) { var p = $('[data-line]', host); if (p) p.textContent = own() ? LINE_OWN : LINE_TEMP; }
  function clearOne(ed, what) {
    Promise.resolve(D.confirmBox('Clear ' + what + '?', 'This removes ' + what + ' from ' + (own() ? 'this browser' : 'this page') + '. Nothing else is removed: not your other notes, not your training record, not your settings.', 'Clear')).then(function (ok) {
      if (!ok) return; clearTimeout(ed.timer);
      if (!removeRec(ed.key)) { say(ed, 'Not cleared: the browser did not allow it. The note is still in this browser.', 'bad'); changed(); return; }
      ed.box.value = ''; ed.baseRev = 0; ed.baseNid = ''; kept(ed); acts(ed); say(ed, 'Cleared.', ''); grow(ed.box); changed();
    });
  }
  function markers() {   /* the quiet sign on a part that has a note: only on a device set as the reader's own */
    $$('details.nb51').forEach(function (d) {
      var has = false; if (own()) { var id = d.getAttribute('data-card'); has = !!readRec(cardKey(id)).rec || keysOf(NS + 'm|' + id + '|').length > 0 || keysOf(NS + 'k|' + id + '|').length > 0; }
      var s = $('.nb51has', d); if (s) s.hidden = !has;
    });
  }

  /* ---------- marks on a paragraph ---------- */
  function paras(sec) { return $$(PARA, sec).filter(function (p) { return !p.closest(NOMARK) && shown(p) && norm(p.textContent).length >= 12 && !$(PARA, p); }); }
  function typedHere() { return $$('textarea, input[type=text], input:not([type])').filter(function (f) { return !f.closest('.nb51, .nb51drawer'); }).map(function (f) { return norm(f.value); }).filter(function (v) { return v.length >= 4; }); }
  function holdsTyped(text) { var t = norm(text); return typedHere().some(function (v) { return t.indexOf(v) >= 0; }); }
  function marksOf(id) {
    if (own()) return listRecs(NS + 'm|' + id + '|');
    return Object.keys(TEMP).filter(function (k) { return k.indexOf(NS + 'm|' + id + '|') === 0; }).map(function (k) { var r = { text: TEMP[k].text, _key: k }; Object.keys(TEMP[k].fields).forEach(function (f) { r[f] = TEMP[k].fields[f]; }); return r; });
  }
  function addMark(d, para, quote) {
    var sec = d._sec, c = cardOf(sec), full = norm(para.textContent); quote = norm(quote).slice(0, 300); stamp53(sec);
    var stat = $('[data-stat]', d), it = itemOf(para, sec);
    if (holdsTyped(full)) { stat.textContent = 'Not marked. This paragraph holds something typed on this page, and what is typed is never copied into a note.'; stat.setAttribute('data-state', 'bad'); return; }
    if (idLike(quote)) { stat.textContent = 'Not marked. This looks like a hospital or ID number.'; stat.setAttribute('data-state', 'bad'); return; }
    var ph = hash(full), key = markKey(c.id, it ? it.id : '', ph, quote), fields = { kind: 'mark', card: c.id, page: c.page, title: c.title, cv: c.cv, ph: ph, quote: quote, whole: quote === full.slice(0, 300), in: around(para, sec) };
    if (it) { fields.item = it.id; fields.itemT = it.t; } var ca = caseAddr(sec.id); if (ca) fields.addr = ca;
    if (own()) {
      var cur = readRec(key); if (cur.rec) { stat.textContent = 'This passage is already marked.'; return; }
      var s = ls(), rec = { v: SCHEMA, ed: ED, nid: newId(), text: '', rev: 1, t: new Date().toISOString(), base: location.pathname.replace(/[^/]*$/, '') }; Object.keys(fields).forEach(function (k) { rec[k] = fields[k]; });
      var out = JSON.stringify(rec);
      try { s.setItem(key, out); if (s.getItem(key) !== out) throw 0; } catch (e) { stat.textContent = 'Not marked: the browser did not keep it.'; stat.setAttribute('data-state', 'bad'); return; }
    } else TEMP[key] = { fields: fields, text: '' };
    stat.textContent = own() ? 'Marked. Saved in this browser.' : 'Marked, in this page only.'; stat.setAttribute('data-state', 'ok');
    paintMarks(d); changed();
  }
  function unmark(d, key) {
    var li = $$('[data-marks] li', d).filter(function (x) { return x.getAttribute('data-k') === key; })[0], m = li && edOf($('textarea', li)), go = function () {
      if (!removeRec(key)) { if (m) say(m, 'Not removed: the browser did not allow it.', 'bad'); return; } if (m) kept(m); delete DRAFT[key]; paintMarks(d); changed(); };
    if (m && norm(m.box.value)) Promise.resolve(D.confirmBox('Remove this mark?', 'This removes the mark and the comment you wrote on it. Nothing else is removed.', 'Remove')).then(function (ok) { if (ok) go(); }); else go();
  }
  function clearPaint(sec) {
    $$('mark.nb51m', sec).forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); });
    $$('.nb51p', sec).forEach(function (p) { p.classList.remove('nb51p'); p.removeAttribute('data-nb51mark'); });
  }
  function wrap(para, quote) {   /* the words, where they come once in the paragraph; otherwise the whole paragraph carries the mark */
    var walker = document.createTreeWalker(para, NodeFilter.SHOW_TEXT, null), nodes = [], text = '', n;
    while ((n = walker.nextNode())) { nodes.push([n, text.length]); text += n.nodeValue; }
    var flat = '', map = [], sp = false, i;
    for (i = 0; i < text.length; i++) { var ch = text.charAt(i); if (/\s/.test(ch)) { if (!sp) { flat += ' '; map.push(i); } sp = true; } else { flat += ch; map.push(i); sp = false; } }
    var fa = flat.indexOf(quote); if (fa < 0 || flat.indexOf(quote, fa + 1) >= 0) return false;
    var at = map[fa], end = map[fa + quote.length - 1] + 1;
    nodes.forEach(function (x) {
      var node = x[0], s = x[1], e = s + node.nodeValue.length, a = Math.max(at, s), b = Math.min(end, e); if (a >= b) return;
      var r = document.createRange(); r.setStart(node, a - s); r.setEnd(node, b - s);
      var m = document.createElement('mark'); m.className = 'nb51m'; try { r.surroundContents(m); } catch (x2) {}
    });
    return true;
  }
  var painting = false;
  function paintMarks(d) {   /* the list is brought up to date, not made again: a comment that is being written, or waits for a choice, is left alone */
    var sec = d._sec, id = d.getAttribute('data-card'), list = $('[data-marks]', d), ps, byHash = {}, now = openItems(sec).map(function (x) { return x.id; }), all = marksOf(id), ms, away = 0;
    ms = all.filter(function (m) { if (m.item && now.indexOf(m.item) < 0) { away++; return false; } return true; });
    painting = true;
    try {
      clearPaint(sec); ps = paras(sec);
      ps.forEach(function (p) { var it = itemOf(p, sec); byHash[(it ? it.id + '~' : '') + hash(norm(p.textContent))] = p; byHash[hash(norm(p.textContent))] = byHash[hash(norm(p.textContent))] || p; });
      var have = {}; $$('li', list).forEach(function (li) { have[li.getAttribute('data-k')] = li; });
      ms.forEach(function (m) {
        var p = m.item ? byHash[m.item + '~' + m.ph] : byHash[m.ph], li = have[m._key], here = !!p, off = !here && held(m);
        if (p) { if (m.whole || !wrap(p, m.quote)) { p.classList.add('nb51p'); p.setAttribute('data-nb51mark', '1'); } }
        if (!li) {
          var n = 'nb51m' + hash(m._key); li = document.createElement('li'); li.setAttribute('data-k', m._key);
          li.innerHTML = '<div data-said></div><label for="' + n + '">My comment on this passage</label><textarea id="' + n + '" rows="2"></textarea><p class="nb51stat" role="status"></p><div class="nb51acts"></div>' +
            '<div class="nb51row"><button type="button" data-do="mprint">Print this comment</button><button type="button" data-do="unmark" data-k="' + esc(m._key) + '">Remove this mark</button></div>';
          list.appendChild(li);
          var f = {}; ['kind', 'card', 'page', 'title', 'cv', 'ph', 'quote', 'whole', 'item', 'itemT', 'in', 'addr'].forEach(function (k) { if (m[k] !== undefined) f[k] = m[k]; }); f.kind = 'mark'; f.whole = !!m.whole;
          var ed = editor(m._key, function () { return f; }, $('textarea', li), $('.nb51stat', li), $('.nb51acts', li)); ed.mark = f; load(ed); grow(ed.box);
        } else { var e2 = edOf($('textarea', li)); if (e2 && !e2.dirty && !e2.theirs && !e2.stop) { if (!own() || (readRec(m._key).rec || {}).rev !== e2.baseRev || ((readRec(m._key).rec || {}).nid || '') !== e2.baseNid) { load(e2); grow(e2.box); } } }
        delete have[m._key]; li._here = here;
        var said = $('[data-said]', li), want = here ? 'q' : off ? 'off' : 'lost';
        if (li._said !== want) { li._said = want; said.innerHTML = want === 'q' ? '<q class="nb51q"></q>' : '<span class="nb51lost">' + (off ? 'The passage this marked has been held back, so its words are not shown. Check the current edition. Your comment is kept.' : 'The words this marked are not showing on the page now, or have changed. Your comment is kept.') + '</span>'; }
        if (want === 'q') $('q', said).textContent = m.quote.length > 140 ? m.quote.slice(0, 140) + '\u2026' : m.quote;
      });
      Object.keys(have).forEach(function (k) {   /* a mark that is gone from the store: its row goes too, unless words in it were never saved */
        var li = have[k], ed = edOf($('textarea', li)); if (ed && ed.dirty) { if (!ed.stop && !ed.theirs && own()) why(ed, 'gone'); return; }
        if (ed) EDITORS.splice(EDITORS.indexOf(ed), 1); list.removeChild(li);
      });
      var el = $('[data-else]', d); el.hidden = !away; el.textContent = away ? (away === 1 ? 'One more marked passage belongs' : away + ' more marked passages belong') + ' to another case of this part. Open that case, or look in My notebook.' : '';
    } finally { setTimeout(function () { painting = false; }, 0); }
  }
  var picking = null;
  function pick(d) {
    if (picking) { endPick(); return; }
    var ps = paras(d._sec).filter(function (p) { return !p.closest('.toolline, .meta38, .fict, .stamp, .rvline, .chgnote, .sh52k'); });   /* 0.52: the lines about a part (minutes to read, who has checked it) are not offered: with the keyboard they came first */
    if (!ps.length) { $('[data-stat]', d).textContent = 'There is no paragraph of the toolkit\'s own text showing in this part to mark.'; return; }
    picking = { d: d, ps: ps }; d._sec.classList.add('nb51pick');
    ps.forEach(function (p) { p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button'); p.setAttribute('aria-label', 'Mark this paragraph: ' + norm(p.textContent).slice(0, 60)); p.setAttribute('data-nb51pick', ''); });
    $('[data-do="pick"]', d).textContent = 'Stop marking'; $('[data-stat]', d).textContent = 'Choose a paragraph in this part: tap it, or move to it with Tab and press Enter. Escape stops.';
    try { ps[0].focus(); } catch (e) {}
  }
  function endPick() {
    if (!picking) return; var d = picking.d;
    picking.ps.forEach(function (p) { p.removeAttribute('tabindex'); p.removeAttribute('role'); p.removeAttribute('aria-label'); p.removeAttribute('data-nb51pick'); });
    d._sec.classList.remove('nb51pick'); $('[data-do="pick"]', d).textContent = 'Mark a paragraph'; picking = null;
  }
  function chosen(p) { var d = picking.d; endPick(); addMark(d, p, norm(p.textContent).slice(0, 300)); try { $('[data-do="pick"]', d).focus(); } catch (e) {} }
  document.addEventListener('click', function (e) { if (!picking) return; var p = e.target.closest && e.target.closest('[data-nb51pick]'); if (p) { e.preventDefault(); chosen(p); } }, true);
  document.addEventListener('keydown', function (e) {
    if (picking) { if (e.key === 'Escape') { var d = picking.d; endPick(); try { $('[data-do="pick"]', d).focus(); } catch (x) {} } else if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute && e.target.hasAttribute('data-nb51pick')) { e.preventDefault(); chosen(e.target); } return; }
    if (e.key === 'Escape' && drawer && !drawer.hidden && !$('.modal.open')) closeDrawer();
  });
  var lastSel = null;
  document.addEventListener('selectionchange', function () {
    try {
      var s = window.getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return;
      var a = s.anchorNode, b = s.focusNode, pa = a && (a.nodeType === 1 ? a : a.parentNode).closest(PARA), pb = b && (b.nodeType === 1 ? b : b.parentNode).closest(PARA);
      if (!pa || pa !== pb || pa.closest(NOMARK)) return;
      var q = norm(s.toString()); if (q.length < 3 || q.length > 300) return;
      lastSel = { para: pa, quote: q, at: Date.now() };
    } catch (e) {}
  });
  function markSel(d) {
    var stat = $('[data-stat]', d);
    if (!lastSel || !d._sec.contains(lastSel.para) || Date.now() - lastSel.at > 45000) { stat.textContent = 'Select a few words in one paragraph of this part first (up to 300 letters), then press this. Or use "Mark a paragraph".'; return; }
    var s = lastSel; lastSel = null; addMark(d, s.para, s.quote);
  }

  /* ---------- printing. One part, one card, or one note. The toolkit's text prints by itself unless the reader ticks the one note that goes with it, each time.
     What is shown is what prints: it is looked at again when Print is pressed, and if anything has changed in between it is shown again instead. ---------- */
  function cleanClone(nodes) {
    var out = document.createElement('div');
    nodes.forEach(function (sec) {
      var all = [sec].concat($$('*', sec)), clone = sec.cloneNode(true), call = [clone].concat($$('*', clone)), drop = [];
      all.forEach(function (el, i) { var c = call[i]; if (!c) return; if (i && (el.matches('textarea, input, select, button, details.nb51, script, style, .noprint, [hidden], [aria-live]:not([data-item]), [role=status]') || (!shown(el) && el.tagName !== 'BR'))) drop.push(c); });
      if (sec.matches('button, textarea, input, select, .noprint, details.nb51, script, style') || !shown(sec)) return;
      drop.forEach(function (c) { if (c.parentNode) c.parentNode.removeChild(c); });
      $$('mark.nb51m', clone).forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); });
      [clone].concat($$('*', clone)).forEach(function (x) { x.removeAttribute('id'); x.classList && x.classList.remove('nb51p'); ['data-item', 'data-item-t', 'data-nb51mark', 'data-cid', 'data-box'].forEach(function (a) { x.removeAttribute(a); }); }); clone.hidden = false;
      out.appendChild(clone);
    });
    return out;
  }
  function bounds(x, sec) {   /* the card itself: from its heading to the next heading of the same weight, inside its own case. null when the page does not say where it ends */
    if (!x || !x.el || !document.contains(x.el)) return null; if (x.all) return [x.el]; var h = x.el; if (h.tagName === 'SUMMARY') return [h.parentNode];
    var lv = +h.tagName.charAt(1), stop = x.item ? x.item.el : sec;
    for (var at = h; at && at !== stop; at = at.parentElement) {
      var L = [at], n = at.nextElementSibling, len = 0;
      for (; n; n = n.nextElementSibling) { if (n.matches('.nb51, .secnav, [data-stamp], .onpage')) break; var hd = /^H[1-6]$/.test(n.tagName) ? n : n.querySelector('h1, h2, h3, h4'); if (hd && shown(hd) && +hd.tagName.charAt(1) <= lv && (/^H[1-6]$/.test(n.tagName) || n.firstElementChild === hd || norm(n.textContent).indexOf(norm(hd.textContent)) === 0)) break; if (hd && hd !== n && shown(hd) && +hd.tagName.charAt(1) < lv) break; L.push(n); len += norm(n.textContent).length; }
      if (len >= 12) return L; if (at !== h && norm(at.textContent).length > norm(h.textContent).length + 12) return [at];
    }
    return null;
  }
  var job = null;
  function dropJob() { if (!job) return; var h = job.host; job = null; document.documentElement.classList.remove('nb51printing'); if (h.parentNode) h.parentNode.removeChild(h); }
  window.addEventListener('beforeprint', function () { if (!job) return; if (!job.go || Date.now() - job.at > 6000) dropJob(); else job.go = false; }, true);   /* a print the reader starts from the browser's own menu is never the sheet with a note on it */
  window.addEventListener('afterprint', dropJob); window.addEventListener('hashchange', dropJob); window.addEventListener('pagehide', dropJob);
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (t) { document.addEventListener(t, function () { if (job && Date.now() - job.at > 400) dropJob(); }, { capture: true, passive: true }); });
  function send(node) {
    dropJob(); var host = document.createElement('div'); host.id = 'nb51print'; host.appendChild(node); document.body.appendChild(host); document.documentElement.classList.add('nb51printing'); job = { host: host, go: true, at: Date.now() };
    setTimeout(function () { if (!job) return; job.at = Date.now(); try { window.print(); } catch (e) { dropJob(); } }, 60);
  }
  var asking = false;
  function printBox(o) {
    /* o.head: the title of the panel. o.src: the title of the source. o.body(): the nodes of the toolkit's text, or nothing when a note prints by itself.
       o.note(): {title, text, rev, quote} as it stands now, or null. o.only: the note is what prints. o.may(): false when permission has been taken back */
    var cfg = window.DWW_CONFIG || {}, ver = cfg.version ? ', version ' + cfg.version : '', snap = null, inc = false, quo = false;
    var take = function () { var n = o.note ? o.note() : null, b = o.body ? o.body() : null, c = b ? cleanClone(b) : null; if (n && !norm(n.text)) n = null; return { n: n, c: c, ok: !o.may || o.may(), sig: hash(JSON.stringify([own(), n ? [n.text, n.rev, n.title, n.quote || ''] : 0, c ? norm(c.textContent) : '', location.hash])) }; };
    var make = function () {
      var box = document.createElement('div'); box.className = 'nb51sheet'; if (snap.c) box.appendChild(snap.c.cloneNode(true));
      if (snap.n && (o.only || inc) && !idLike(snap.n.text + ' ' + (quo ? snap.n.quote || '' : ''))) {
        var n = document.createElement('div'); n.className = 'nb51pnote'; n.innerHTML = '<p><b>My own learning note.</b> Written by me. It is not part of the toolkit\'s text.</p><p class="nb51pt"></p>' + (quo && snap.n.quote ? '<p class="nb51pq"></p>' : '') + '<p class="nb51ptext"></p>';
        $('.nb51pt', n).textContent = snap.n.title; if (quo && snap.n.quote) $('.nb51pq', n).textContent = 'The words it is about: "' + snap.n.quote + '"'; $('.nb51ptext', n).textContent = snap.n.text; box.appendChild(n);
      }
      var f = document.createElement('p'); f.className = 'nb51pfoot'; f.textContent = 'Department Without Walls, ' + NAMES[ED] + ver + '. ' + (o.src ? o.src + '. ' : '') + 'Printed on ' + (D.fmt ? D.fmt(D.today()) : new Date().toDateString()) + '. Practice only. Verify current local guidance and seek live supervision.'; box.appendChild(f);
      return box;
    };
    snap = take(); var bad = snap.n && idLike(snap.n.text), can = !!snap.n && !bad;
    if (o.only && !snap.n) { D.toast('There is nothing in this note to print.'); return; }
    if (o.body && !snap.c) { D.toast('This page does not say where this card ends. Use "Print this part".'); return; }
    asking = true;
    D.modal(o.head, '<p class="small" id="nb53chg" role="status"></p><p class="small">Check the preview. A printer, a print queue or a saved PDF may keep a copy. Keep patient details out. To keep a PDF, choose it in the print window of your browser.</p>' +
      (o.only ? (bad ? '<p class="small"><b>Your note looks as if it holds a hospital or ID number, so it cannot be printed.</b></p>' : '') :
        '<p><label class="nb51chk"><input type="checkbox" id="nb51inc"' + (can ? '' : ' disabled') + '> <span>Include this note, this once<span data-nt></span></span></label>' + (bad ? ' <span class="small">It looks as if it holds a hospital or ID number, so it cannot be printed.</span>' : !snap.n ? ' <span class="small">There is no note on it.</span>' : '') + '</p>') +
      (can && snap.n.quote ? '<p><label class="nb51chk"><input type="checkbox" id="nb53quo"> <span>Include the words that were marked</span></label></p>' : '') +
      '<div class="nb51prev" id="nb51prev" tabindex="0" role="region" aria-label="What will print"></div>', [
        { label: 'Cancel', fn: function () { asking = false; } },
        { label: 'Print', primary: true, fn: function () {
            var now = take(), m = $('#nb53chg');
            if (!now.ok) { if (m) m.textContent = 'This note may no longer be shown here, so nothing was printed.'; $('#nb51prev').innerHTML = ''; return true; }
            if (now.sig !== snap.sig) { snap = now; inc = false; quo = false; $$('#nb51inc, #nb53quo').forEach(function (b) { b.checked = false; }); if (m) m.textContent = 'Something changed since this preview. Look at it again, then print.'; if (o.only && !snap.n) { $('#nb51prev').innerHTML = ''; return true; } show(); return true; }
            if (o.only && bad) return true; asking = false; send(make());
          } }]);
    var t = $('[data-nt]'); if (t && snap.n) t.textContent = ': ' + snap.n.title;
    function show() { var p = $('#nb51prev'); if (!p) return; p.innerHTML = ''; p.appendChild(make()); }
    show(); var a = $('#nb51inc'), q = $('#nb53quo'); if (a) a.addEventListener('change', function () { inc = a.checked; show(); }); if (q) q.addEventListener('change', function () { quo = q.checked; show(); });
  }
  function noteOf(ed, title, quote) { return function () { flush(ed); return { title: title, text: ed.box.value.replace(/\s+$/, ''), rev: ed.baseRev, quote: quote || '' }; }; }
  function printPart(d) { var c = cardOf(d._sec); printBox({ head: 'Print this part', src: c.title, body: function () { return [d._sec]; }, note: noteOf(d._ed, 'My note on the whole part: ' + c.title) }); }
  function printCard(d) {
    var x = d._at, c = cardOf(d._sec); if (!x) return;
    var now = function () { return cards(d._sec).filter(function (y) { return y.h === x.h; })[0]; };   /* the card that is open now under this name, never another one in its place */
    printBox({ head: 'Print this card', src: x.title, body: function () { return bounds(now(), d._sec); }, note: function () { return d._at && d._at.h === x.h ? noteOf(d._sub, 'My note on: ' + x.title)() : null; } });
  }
  function printNote(ed, title, src, may) { printBox({ head: 'Print this note', only: true, src: src, note: noteOf(ed, title), may: may }); }
  function printMark(d, ed) { var li = ed.box.closest('li'), c = cardOf(d._sec); printBox({ head: 'Print this comment', only: true, src: c.title, note: noteOf(ed, 'My comment on a passage in: ' + c.title, li._here ? ed.mark.quote : '') }); }   /* the passage is offered only while it stands on the page as it was marked */
  function printRow(r, edn) {   /* from the list: one note, read again from the store when it prints */
    var off = held(r, edn), title = off ? 'A note on something that has been held back' : (r.title || 'Note') + (r.sub ? ': ' + r.sub : '');
    printBox({ head: 'Print this note', only: true, src: off ? '' : r.title || '', may: function () { return edn === ED || opted(edn); }, note: function () { var n = readRec(r._key).rec; return n ? { title: title, text: n.text, rev: n.rev } : null; } });
  }

  /* ---------- the drawer ---------- */
  var drawer = null, btn = null, quick = null, lastFocus = null;
  function makeDrawer() {
    if (drawer) return drawer;
    drawer = document.createElement('aside'); drawer.className = 'nb51drawer noprint'; drawer.id = 'nb51drawer'; drawer.hidden = true;
    drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'false'); drawer.setAttribute('aria-labelledby', 'nb51h');
    drawer.innerHTML = '<div class="nb51head"><h2 id="nb51h" tabindex="-1">My notebook</h2><button type="button" data-nbd="close">Close</button></div>' +
      '<div class="nb51body"><p class="nb51scope" data-scope></p><p class="nb51line" data-line></p>' +
      '<label for="nb51quick">Quick note: a question for supervision, a teaching idea, something to look up</label><textarea id="nb51quick" rows="4" spellcheck="true"></textarea>' +
      '<p class="nb51stat" role="status" data-stat></p><div class="nb51acts" data-acts></div>' +
      '<div class="nb51row"><button type="button" data-nbd="copyq">Copy this note</button><button type="button" data-nbd="printq">Print this note</button><button type="button" data-nbd="clearq">Clear this note</button></div>' +
      '<div data-lostwrap hidden><h3>Not saved</h3><p class="small">These words are in this page only. Copy them, or go back to their card and try again.</p><ul class="nb51list" data-lost></ul></div>' +
      '<div data-listwrap><h3>My notes and marked passages</h3>' +
      '<div class="nb51find"><label for="nb51find">Find in my notes</label><input type="search" id="nb51find" autocomplete="off"><label for="nb51where">Part of the edition</label><select id="nb51where"><option value="">All parts</option></select></div>' +
      '<p class="nb51stat" role="status" data-lstat></p><ul class="nb51list" data-list></ul><p class="small" data-none hidden>No notes are saved in this edition on this browser.</p></div>' +
      '<details class="nb51all" data-allwrap><summary>All editions on this browser</summary><div data-all></div></details>' +
      '<details class="nb51clear" data-clearwrap><summary>Clear my notebook</summary><p class="small">This clears the notebook of the ' + NAMES[ED] + ' in this browser: the quick note, the notes on parts, cards and cases, and the marked passages. It does not touch your training record, your settings, your pins or the notebook of another edition.</p><div class="nb51row"><button type="button" data-nbd="clearall">Clear the notebook of this edition</button></div><p class="nb51stat" role="status" data-clstat></p></details>' +
      '<div data-endwrap hidden><p class="small">This tab is not keeping work. What is typed here lives in this page only.</p><div class="nb51row"><button type="button" data-end51>End session</button></div></div>' +
      '<p class="small"><a href="about.html#data">How notes are kept, and what this site cannot do</a></p></div>';
    document.body.appendChild(drawer);
    quick = editor(NS + 'q', function () { return { kind: 'quick', title: 'Quick note', page: '' }; }, $('#nb51quick', drawer), $('[data-stat]', drawer), $('[data-acts]', drawer));
    drawer.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nbd]'); if (!b) return; var a = b.getAttribute('data-nbd'), k = b.getAttribute('data-k'), lst = $('[data-lstat]', drawer);
      if (a === 'close') closeDrawer();
      else if (a === 'copyq') { flush(quick); copyText(quick.box.value, quick.stat); }
      else if (a === 'printq') printNote(quick, 'My quick note', '');
      else if (a === 'clearq') clearOne(quick, 'the quick note');
      else if (a === 'clearall') clearAll();
      else if (a === 'del') Promise.resolve(D.confirmBox('Clear this note?', 'This removes this one note from this browser. Nothing else is removed.', 'Clear')).then(function (ok) { if (!ok) return; var did = removeRec(k); lst.textContent = did ? '' : 'Not cleared: the browser did not allow it. The note is still in this browser.'; lst.setAttribute('data-state', did ? '' : 'bad'); if (did) { delete DRAFT[k]; EDITORS.slice().forEach(function (ed) { if (ed.key === k && ed.loaded) { kept(ed); load(ed); } }); $$('details.nb51').forEach(function (d) { if (d.open) paintMarks(d); }); } changed(); });
      else if (a === 'prow') { var r = readRec(k).rec, en = b.getAttribute('data-ed') || ED; if (en !== ED && !opted(en)) { consent(); return; } if (r) { r._key = k; printRow(r, en); } }
      else if (a === 'copylost') { var x = DRAFT[k]; if (x) copyText(x.text, lst); }
      else if (a === 'droplost') { delete DRAFT[k]; EDITORS.forEach(function (ed) { if (ed.key === k) { kept(ed); if (ed.loaded) load(ed); } }); changed(); }
      else if (a === 'optin') optIn(true);
      else if (a === 'optout') optIn(false);
      else if (!opted(ED)) consent();   /* the three below are for an edition that has joined: asked again at the moment of use */
      else if (a === 'copyc') { if (common) { flush(common); copyText(common.box.value, common.stat); } }
      else if (a === 'printc') { if (common) printNote(common, 'My quick note, in common between the editions', '', function () { return opted(ED); }); }
      else if (a === 'clearc') { if (common) clearOne(common, 'the quick note shared between editions'); }
    });
    $('#nb51find', drawer).addEventListener('input', paintList); $('#nb51where', drawer).addEventListener('change', paintList);
    $('[data-allwrap]', drawer).addEventListener('toggle', function () { if ($('[data-allwrap]', drawer).open) { heldOthers(); paintAll(); } });
    return drawer;
  }
  function openDrawer(from) {
    makeDrawer(); lastFocus = (from && from.focus) ? from : document.activeElement; drawer.hidden = false; if (btn) btn.setAttribute('aria-expanded', 'true');
    paintDrawer(); try { $('#nb51h', drawer).focus({ preventScroll: true }); } catch (e) {}
  }
  function closeDrawer() {
    if (!drawer || drawer.hidden) return; EDITORS.slice().forEach(function (ed) { if (drawer.contains(ed.box)) flush(ed); });
    drawer.hidden = true; if (btn) btn.setAttribute('aria-expanded', 'false');
    try { (lastFocus && document.contains(lastFocus) ? lastFocus : btn).focus({ preventScroll: true }); } catch (e) {}
  }
  function paintDrawer() {
    if (!drawer || drawer.hidden) return;
    var mine = own();
    $('[data-scope]', drawer).textContent = NAMES[ED] + (mine ? '. Kept in this browser, for this edition.' : '. This tab is not keeping work.');
    line(drawer); settle(quick); grow(quick.box);
    $('[data-listwrap]', drawer).hidden = !mine; $('[data-allwrap]', drawer).hidden = !mine; $('[data-clearwrap]', drawer).hidden = !mine; $('[data-endwrap]', drawer).hidden = mine;
    paintLost(); if (mine) { fillWhere(); paintList(); if ($('[data-allwrap]', drawer).open) paintAll(); } else { $('[data-list]', drawer).innerHTML = ''; $('[data-all]', drawer).innerHTML = ''; $('#nb51where', drawer).innerHTML = '<option value="">All parts</option>'; $('#nb51find', drawer).value = ''; }
  }
  function paintLost() {   /* what could not be saved can be found from anywhere on the page, not only from the card it was typed on */
    if (!drawer) return; var ks = own() ? Object.keys(DRAFT).filter(function (k) { return norm(DRAFT[k].text) && k !== NS + 'q' && k !== COMMON + 'q'; }) : [];
    $('[data-lostwrap]', drawer).hidden = !ks.length;
    $('[data-lost]', drawer).innerHTML = ks.map(function (k) { var x = DRAFT[k]; return '<li><b>' + esc((x.fields.title || 'Note') + (x.fields.sub ? ': ' + x.fields.sub : '')) + '</b><p class="nb51first">' + esc(norm(x.text).slice(0, 160)) + '</p><span class="nb51row"><button type="button" data-nbd="copylost" data-k="' + esc(k) + '">Copy this note</button><button type="button" data-nbd="droplost" data-k="' + esc(k) + '">Let these words go</button></span></li>'; }).join('');
  }
  function fillWhere() {
    var sel = $('#nb51where', drawer), cur = sel.value, pages = {};
    listRecs(NS).forEach(function (r) { if (r.page) pages[r.page.split('#')[0]] = 1; });
    sel.innerHTML = '<option value="">All parts</option>' + Object.keys(pages).sort().map(function (p) { return '<option value="' + esc(p) + '">' + esc(p.replace(/\.html$/, '')) + '</option>'; }).join('');
    sel.value = pages[cur] ? cur : '';
  }
  function rowHtml(r, basePath, edn) {
    var first = norm(r.text).slice(0, 160), what = r.kind === 'mark' ? 'Marked passage' : (r.kind === 'quick' ? 'Quick note' : (r.kind === 'sub' ? 'Note on a card' : 'Note')), off = held(r, edn);
    var href = r.page && !off ? (basePath || '') + r.page : '', gone = false, h = r._key.split('|').pop();
    if (!basePath && !off && r.page && r.page.split('#')[0] === FILE && !document.getElementById(r.page.split('#')[1] || '')) { gone = true; href = ''; }   /* the part is not on this page any more: the reader's words stay, and nothing of the old text is shown */
    var t = off ? 'Source withdrawn' : (r.title || what) + (r.sub ? ': ' + r.sub : (r.kind === 'mark' && r.itemT ? ': ' + r.itemT : '')), old = r.kind === 'sub' && /^[0-9a-f]{8}$/.test(h) && r.addr && !r.nid && !r.item;
    return '<li' + (off ? ' data-off53' : '') + '><b>' + esc(t) + '</b><span class="nb51meta">' + esc(what) + (edn !== ED ? ', ' + esc(NAMES[edn]) : '') + '</span>' +
      (r.kind === 'mark' && r.quote && !gone && !off ? '<q class="nb51q">' + esc(r.quote.length > 120 ? r.quote.slice(0, 120) + '\u2026' : r.quote) + '</q>' : '') +
      (first ? '<p class="nb51first">' + esc(first) + (norm(r.text).length > 160 ? '\u2026' : '') + '</p>' : '') +
      (off ? '<p class="nb51lost">What this was written on has been held back. Check the current edition. Your own words are kept, and the text they were about is not shown.</p>' : '') +
      (gone ? '<p class="nb51lost">The part this was written on is not on its page now: it was changed or taken out. Your own words are kept.</p>' : '') +
      (old && !off && !gone ? '<p class="nb51lost">Written before a note could belong to one case. Open its part to confirm where it belongs.</p>' : '') +
      '<span class="nb51row">' + (href ? '<a href="' + esc(href + ((r.kind === 'sub' || r.item) && r.addr ? ':' + r.addr : '')) + '" data-return' + (edn !== ED ? ' data-of="' + edn + '"' : '') + (r.kind === 'sub' ? ' data-go="' + esc(h) + '"' : '') + (r.item ? ' data-item53="' + esc(r.item) + '"' : '') + '>Return to card</a>' : '') +
      (first ? '<button type="button" data-nbd="prow" data-k="' + esc(r._key) + '"' + (edn !== ED ? ' data-ed="' + edn + '"' : '') + '>Print this note</button>' : '') + (basePath ? '' : '<button type="button" data-nbd="del" data-k="' + esc(r._key) + '">Clear</button>') + '</span></li>';
  }
  function paintList() {
    if (!drawer || !own()) return;
    var q = norm($('#nb51find', drawer).value).toLowerCase(), w = $('#nb51where', drawer).value;
    var rows = listRecs(NS).filter(function (r) { return r.kind !== 'quick'; }).filter(function (r) { return (!w || (r.page || '').split('#')[0] === w) && (!q || (held(r) ? r.text : r.text + ' ' + (r.title || '') + ' ' + (r.sub || '') + ' ' + (r.itemT || '') + ' ' + (r.quote || '')).toLowerCase().indexOf(q) >= 0); });
    $('[data-list]', drawer).innerHTML = rows.map(function (r) { return rowHtml(r, '', ED); }).join('');
    var none = $('[data-none]', drawer); none.hidden = rows.length > 0; none.textContent = (q || w) ? 'No note matches.' : 'No notes are saved in this edition on this browser yet.';
  }
  function clearAll() {
    Promise.resolve(D.confirmBox('Clear the notebook of this edition?', 'This removes, from this browser, the quick note, every note on a part, a card or a case, and every marked passage of the ' + NAMES[ED] + '. It cannot be undone. Your training record, settings and pins stay, and so does the notebook of any other edition.', 'Clear this notebook')).then(function (ok) {
      if (!ok || !own()) return; keysOf(NS).forEach(removeRec); var left = keysOf(NS);   /* 0.53: each one is looked for again. A browser that refuses used to be reported as cleared */
      EDITORS.slice().forEach(function (ed) { if (ed.key.indexOf(NS) !== 0) return; clearTimeout(ed.timer); if (left.indexOf(ed.key) >= 0) { if (ed.loaded) { kept(ed); load(ed); } return; } ed.box.value = ''; ed.baseRev = 0; ed.baseNid = ''; kept(ed); acts(ed); say(ed, '', ''); });
      Object.keys(DRAFT).forEach(function (k) { if (k.indexOf(NS) === 0) delete DRAFT[k]; });
      $$('details.nb51').forEach(function (d) { if (d.open) { paintMarks(d); paintCards(d); } else clearPaint(d._sec); });
      changed(); var st = $('[data-clstat]', drawer);
      if (left.length) { st.textContent = 'Not everything was cleared. ' + (left.length === 1 ? 'One note is' : left.length + ' notes are') + ' still in this browser, because it did not allow ' + (left.length === 1 ? 'it' : 'them') + ' to be removed. Close other tabs of the toolkit and try again.'; st.setAttribute('data-state', 'bad'); }
      else { st.textContent = 'The notebook of this edition is cleared.'; st.setAttribute('data-state', 'ok'); D.toast('The notebook of this edition is cleared'); }
    });
  }

  /* ---------- all editions on this browser: only where each edition has been chosen here, by hand ---------- */
  var common = null;
  function opted(ed) { try { var s = ls(); return !!s && s.getItem(ROOT + ed + ':all') === '1' && s.getItem(DEVKEY[ed]) === 'own'; } catch (e) { return false; } }
  function optIn(on) {
    if (!own()) return; var s = ls();
    try { if (on) s.setItem(NS + 'all', '1'); else s.removeItem(NS + 'all'); } catch (e) {}
    consent();
  }
  function consent() {   /* somebody joined or left, here or in another tab: what may no longer be seen goes from the screen now, and an open print panel with it */
    if (!drawer) return; if (asking && common && !opted(ED)) { asking = false; if (D.closeModal) D.closeModal(); }
    var box = $('[data-all]', drawer); if (common) { flush(common); } box.innerHTML = '';
    if (own() && $('[data-allwrap]', drawer).open) paintAll(); else { if (common) EDITORS.splice(EDITORS.indexOf(common), 1); common = null; }
  }
  var asked = {};
  function heldOthers() {   /* with a connection, the list of what another edition has held back is asked for before its notes are shown */
    if (navigator.onLine === false || !window.fetch || !/^https?:$/.test(location.protocol)) return;
    ['pg', 'fac', 'cap'].forEach(function (e) {
      if (e === ED || !opted(e) || asked[e]) return; var r = listRecs(ROOT + e + ':').filter(function (x) { return x.base; })[0]; if (!r) return; asked[e] = 1;
      fetch(location.origin + r.base + 'corrections.json', { cache: 'no-store' }).then(function (x) { return x.ok ? x.json() : null; }).then(function (c) { if (!c || !Array.isArray(c.hold)) return; try { if (c.hold.length) ls().setItem(HELDKEY[e], JSON.stringify(c.hold)); } catch (x2) {} if (c.hold.length) consent(); }).catch(function () {});
    });
  }
  function paintAll() {
    var box = $('[data-all]', drawer); if (!box || !own()) return;
    if (common) { flush(common); EDITORS = EDITORS.filter(function (ed) { return ed !== common; }); common = null; }
    var me = opted(ED), others = ['pg', 'fac', 'cap'].filter(function (e) { return e !== ED; }), html = '';
    html += '<p class="small">Each edition keeps its own notebook. If you use more than one edition in this browser, you can see their notes together here, and keep one quick note in common. Nothing is copied from one edition to another, and nothing leaves this browser. Each edition joins only when you choose this inside that edition. The three editions are on one web address, so this keeps them tidy: it is not a lock.</p>';
    if (!me) { box.innerHTML = html + '<div class="nb51row"><button type="button" data-nbd="optin">Let the ' + NAMES[ED] + ' join "All editions"</button></div>'; return; }
    html += '<p class="small"><b>The ' + NAMES[ED] + ' has joined.</b></p><div class="nb51row"><button type="button" data-nbd="optout">Take the ' + NAMES[ED] + ' out of "All editions"</button></div>';
    html += '<label for="nb51common">Quick note in common, for the editions that have joined</label><textarea id="nb51common" rows="3" spellcheck="true"></textarea><p class="nb51stat" role="status" data-cstat></p><div class="nb51acts" data-cacts></div><div class="nb51row"><button type="button" data-nbd="copyc">Copy this note</button><button type="button" data-nbd="printc">Print this note</button><button type="button" data-nbd="clearc">Clear this note</button></div>';
    others.forEach(function (e) {
      if (!opted(e)) { html += '<p class="small"><b>' + NAMES[e] + '.</b> Not joined in this browser at this site address. Its notes are not shown here. To join it, open that edition in this browser, set the device as your own there, and choose "All editions" in its notebook.</p>'; return; }
      var rows = listRecs(ROOT + e + ':').filter(function (r) { return r.kind !== 'quick'; });
      html += '<h4>' + NAMES[e] + '</h4>' + (rows.length ? '<ul class="nb51list">' + rows.map(function (r) { return rowHtml(r, r.base ? location.origin + r.base : '', e); }).join('') + '</ul>' : '<p class="small">No notes are saved in that edition.</p>');
    });
    box.innerHTML = html;
    common = editor(COMMON + 'q', function () { return { kind: 'quick', title: 'Quick note in common', page: '', ed: 'common' }; }, $('#nb51common', box), $('[data-cstat]', box), $('[data-cacts]', box));
    load(common); grow(common.box);
  }

  /* ---------- what changes outside this page ---------- */
  function changed() { markers(); if (drawer && !drawer.hidden && own()) { fillWhere(); paintList(); paintLost(); } }
  function fresh(key) {   /* the store holds something else for this note now */
    EDITORS.slice().forEach(function (ed) {
      if ((key && ed.key !== key) || !ed.loaded || ed.off || !ed.key) return; var r = readRec(ed.key); if (r.bad) return;
      if (!r.rec && !ed.baseRev) return; if (r.rec && !other(r.rec, base(ed)) && ed.baseRev) return;
      if (!ed.dirty && !ed.theirs && !ed.stop) { if (!ed.mark || r.rec) { var was = ed.baseRev; load(ed); grow(ed.box); if (!r.rec && was) say(ed, 'Cleared in another tab.', ''); } return; }   /* nothing unsaved here: show what the other tab saved */
      if (ed.composing) return;
      if (!r.rec) { ed.theirs = null; if (ed.stop !== 'gone') why(ed, 'gone'); }   /* cleared elsewhere while words were being written here: said at once, and nothing is written back by itself */
      else if (!ed.stop) conflict(ed, r.rec);
    });
  }
  var mem = '';
  function sign() { try { return JSON.stringify([D.device(), ['pg', 'fac', 'cap'].map(function (e) { return [opted(e), heldList(e).length]; }), keysOf(ROOT).map(function (k) { return k + ':' + (rawGet(k) || '').length; }).sort()]); } catch (e) { return ''; } }
  function again() {   /* the page is looked at again: another tab may have changed something while this one slept */
    var s = sign(); if (s === mem) return; mem = s; if (!own()) return;
    fresh(); $$('details.nb51').forEach(function (d) { if (d.open) { paintMarks(d); paintCards(d); } }); if (drawer && !drawer.hidden) { consent(); changed(); } else if (drawer) { $('[data-all]', drawer).innerHTML = ''; } markers();
  }
  try {
    window.addEventListener('storage', function (e) {
      var k = e.key;
      if (k === null) { again(); return; }
      if (['pg', 'fac', 'cap'].some(function (x) { return k === DEVKEY[x] || k === ROOT + x + ':all' || k === HELDKEY[x]; })) { setTimeout(function () { consent(); if (own()) { $$('details.nb51').forEach(function (d) { if (d.open) paintMarks(d); }); changed(); } }, 0); return; }
      if (k.indexOf(ROOT) !== 0 || !own()) return;
      if (k.indexOf(NS) !== 0 && k.indexOf(COMMON) !== 0) { if (drawer && !drawer.hidden) consent(); return; }   /* a note of another edition that is shown here */
      fresh(k);
      $$('details.nb51').forEach(function (d) { if (!d.open) return; var id = d.getAttribute('data-card'); if (k.indexOf(NS + 'm|' + id + '|') === 0) paintMarks(d); if (k.indexOf(NS + 'k|' + id + '|') === 0) paintCards(d); });
      changed();
    });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') again(); });
    window.addEventListener('pageshow', again); window.addEventListener('focus', again);
  } catch (e) {}
  function modeChanged(m, was, here) {
    dropJob(); if (asking) { asking = false; if (D.closeModal) D.closeModal(); }   /* a preview never outlives the setting it was made under */
    EDITORS.forEach(function (ed) { clearTimeout(ed.timer); ed.timer = null; });
    if (m !== 'own' && was !== 'own') { $$('details.nb51').forEach(function (d) { line(d); }); paintDrawer(); return; }   /* still not keeping work: what is in this page stays in this page */
    if (m !== 'own') {   /* the tab stops keeping work: nothing personal stays on the screen, nothing is copied anywhere, nothing is deleted */
      EDITORS.forEach(function (ed) { ed.box.value = ''; ed.baseRev = 0; ed.baseNid = ''; ed.dirty = false; ed.theirs = null; ed.stop = ''; acts(ed); say(ed, '', ''); });
      TEMP = {}; DRAFT = {}; $$('details.nb51').forEach(function (d) { clearPaint(d._sec); var l = $('[data-marks]', d); if (l) l.innerHTML = ''; var el = $('[data-else]', d); if (el) el.hidden = true; line(d); if (d._choose) { d._sub.off = true; d._choose(''); paintCards(d); } });
      if (drawer) { $('[data-all]', drawer).innerHTML = ''; if (common) { EDITORS.splice(EDITORS.indexOf(common), 1); common = null; } }
    } else {
      EDITORS.forEach(function (ed) {
        if (ed.off) return;
        var typed = ed.box.value.replace(/\s+$/, '');
        if (typed) { ed.dirty = true; ed.baseRev = 0; ed.baseNid = ''; ed.stop = ''; ed.theirs = null; var cur = readRec(ed.key); if (cur.rec) conflict(ed, cur.rec); else { ed.dirty = false; say(ed, 'Not saved yet. These words were typed before this device was set as your own.', 'wait'); acts(ed, '<button type="button" data-nb="savenow">Save this note in this browser</button>'); } }
        else if (ed.loaded) load(ed);
      });
      var lostMarks = Object.keys(TEMP).some(function (k) { return TEMP[k].fields && TEMP[k].fields.kind === 'mark'; });
      TEMP = {}; $$('details.nb51').forEach(function (d) { line(d); if (d.open) { $('[data-marks]', d).innerHTML = ''; paintMarks(d); paintCards(d); } });
      if (lostMarks) D.toast('Marks made before this device was set as your own were in this page only. Mark the passages again to keep them.');
    }
    markers(); paintDrawer(); mem = sign();
  }
  if (D.onDevice) D.onDevice(modeChanged);
  if (D.onTemp) D.onTemp(function () { return !own() && (Object.keys(TEMP).length > 0 || EDITORS.some(function (ed) { return !!ed.box.value; })); });
  if (D.onEnd) D.onEnd(function () { dropJob(); if (asking) { asking = false; if (D.closeModal) D.closeModal(); } EDITORS.forEach(function (ed) { clearTimeout(ed.timer); ed.box.value = ''; ed.dirty = false; ed.baseRev = 0; ed.baseNid = ''; ed.stop = ''; ed.theirs = null; acts(ed); say(ed, '', ''); }); TEMP = {}; DRAFT = {}; $$('details.nb51').forEach(function (d) { clearPaint(d._sec); }); if (drawer) drawer.hidden = true; });
  /* Leaving the page: unsaved words are saved where they may be. A page that holds temporary notes, or words that could not be saved, asks before it goes.
     When the notebook holds nothing, the device is not asked about at all: a page that has just cleared its own data reloads as it did before (0.21, found by an older check). */
  function holds() { return EDITORS.some(function (ed) { return ed.dirty || !!ed.box.value; }) || Object.keys(TEMP).length > 0 || Object.keys(DRAFT).length > 0; }
  window.addEventListener('beforeunload', function (e) {
    if (!holds()) return;
    if (own()) { EDITORS.slice().forEach(function (ed) { if (ed.dirty) flush(ed); }); if (Object.keys(DRAFT).some(function (k) { return norm(DRAFT[k].text); })) { e.preventDefault(); e.returnValue = ''; } return; }
    if (Object.keys(TEMP).some(function (k) { return TEMP[k].text; }) || EDITORS.some(function (ed) { return !!ed.box.value; })) { e.preventDefault(); e.returnValue = ''; }
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && holds() && own()) EDITORS.slice().forEach(function (ed) { if (ed.dirty) flush(ed); }); });

  /* ---------- back to a card: only the name of the part, the card and the case are passed on, never a word of the note ---------- */
  var GO = 'dww-notes.go';
  function reopen(sec, item) {   /* press the button, or choose the line, whose case has this name */
    stamp53(sec); if ($('[data-item="' + item + '"]', sec)) return; var w = WHERE[FILE + '#' + sec.id], hit = null;
    if (w && /^#/.test(w[1]) && $(w[1]) && $(w[1]).tagName === 'SELECT') { var s = $(w[1]); [].forEach.call(s.options, function (o, i) { if (!hit && slug(w[2] === 'value' ? o.value : norm(o.text).slice(0, 90)) === item) hit = o; }); if (hit) { s.value = hit.value; s.dispatchEvent(new Event('change', { bubbles: true })); } return; }
    $$('button[data-nt], button[data-chc], button[data-ph], button[data-rs], button[data-ocy], [data-a="pick"], [data-a="item"], [data-a="ex"]', sec).forEach(function (b) { if (!hit && (slug(wordsOf(b).slice(0, 90)) === item || (w && w[2] && b.getAttribute(w[2]) === item))) hit = b; }); if (hit) hit.click();
  }
  function goTo() {
    var g = null; try { g = JSON.parse(sessionStorage.getItem(GO) || 'null'); } catch (e) {}
    if (!g || g.page.split('#')[0] !== FILE) return; try { sessionStorage.removeItem(GO); } catch (e) {} if (Date.now() - g.at > 30000) return;
    setTimeout(function () {
      var d = $$('details.nb51').filter(function (x) { return x.getAttribute('data-card') === g.page; })[0]; if (!d || !shown(d)) return;
      if (g.item) reopen(d._sec, g.item);
      setTimeout(function () {
        if (!g.h) return; d.open = true; setTimeout(function () {
          paintCards(d); d._choose(g.h); var hit = cards(d._sec).filter(function (x) { return x.h === g.h; })[0], el = hit ? hit.el : $('[data-cardsel]', d);
          try { if (hit && !/^(SUMMARY|A|BUTTON)$/.test(el.tagName) && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } catch (e) {}
        }, 60);
      }, g.item ? 120 : 0);
    }, 650);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('.nb51drawer a[data-return]') : null; if (!a) return;
    if (a.hasAttribute('data-of') && !opted(a.getAttribute('data-of'))) { e.preventDefault(); consent(); return; }   /* permission is asked for again at the moment the link is followed */
    if (a.hasAttribute('data-go') || a.hasAttribute('data-item53')) try { sessionStorage.setItem(GO, JSON.stringify({ page: a.getAttribute('href').split('/').pop().split(':')[0], h: a.getAttribute('data-go') || '', item: a.getAttribute('data-item53') || '', at: Date.now() })); } catch (x) {}
    if (a.pathname.split('/').pop() === location.pathname.split('/').pop() || (FILE === 'index.html' && /\/$/.test(location.pathname))) { closeDrawer(); setTimeout(goTo, 30); }   /* the same page: the notebook makes room for the card */
  }, true);

  /* ---------- start ---------- */
  function attach() {
    var e = eligible(); e.list.forEach(area); markers();
    var open = $$('details.nb51').filter(function (d) { return d.open; }); if (!painting) open.forEach(function (d) { if (own() || Object.keys(TEMP).length) { var now = openItems(d._sec).map(function (x) { return x.id; }).join(' '), n = $$('mark.nb51m, .nb51p', d._sec).length, want = marksOf(d.getAttribute('data-card')).length; if (d._now !== now || (want && !n)) { d._now = now; paintMarks(d); } shut(d); } });
    return e;
  }
  /* 0.53: the button never lies over the text. On a wide screen it is in the strip at the top; on a phone it has a place of its own in the bar at the foot, beside the others */
  var ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M7 3.5h11.5v17H7zM7 3.5 5.500 5v14L7 20.500M10 8h5.500M10 12h5.500M10 16h3.500"/></svg>';
  function button() {
    var bar = $('.top .wrap') || $('.initbar .wrap') || document.body; if ($('.nb51btn')) return;
    var make = function (cls, html) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = html; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'nb51drawer'); b.addEventListener('click', function () { if (drawer && !drawer.hidden) closeDrawer(); else openDrawer(b); }); return b; };
    btn = make('nb51btn noprint', ICON + '<span>My notebook</span>'); if (ED === 'fac') btn.title = 'My notebook'; bar.appendChild(btn);
    var foot = $('nav.botbar') || $('nav.nowfab'), small = foot ? make('nb53foot', ICON + '<span>Notebook</span>') : null;
    if (small) { small.setAttribute('aria-label', 'My notebook'); foot.appendChild(small); foot.classList.add('has53'); }
    else btn.classList.add('inflow53');
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}   /* the row at the top has one more button: shell.js looks again whether it is full */
    seat(); try { window.addEventListener('resize', seat); window.addEventListener('orientationchange', seat); setTimeout(seat, 600); new MutationObserver(seat).observe(document.body, { childList: true, attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  }
  function seat() {   /* what is fixed at the foot of the screen stays on top of the open notebook: room is left at its end, so that its last lines are not under it */
    try { var vh = window.innerHeight, n = ['.nowfab', '.devbar'].reduce(function (m, q) { var x = $(q); return x && shown(x) && getComputedStyle(x).position === 'fixed' ? Math.max(m, vh - x.getBoundingClientRect().top) : m; }, 0); document.documentElement.style.setProperty('--nb51c', Math.round(n) + 'px'); } catch (e) {}
  }
  var t = null;
  function start() {
    try { button(); attach(); goTo(); mem = sign(); } catch (e) { return; }
    var main = $('main'); if (!main) return;
    try { new MutationObserver(function () { if (painting) return; clearTimeout(t); t = setTimeout(function () { try { attach(); } catch (e) {} }, 200); }).observe(main, { childList: true, subtree: true }); } catch (e) {}
  }
  window.DWW_NB = {
    ed: ED, ns: NS, skip: SKIP,
    cards: function (id) { var s = document.getElementById(id); return s ? cards(s).map(function (x) { var L = bounds(x, s); return [x.h, x.title, x.item ? x.item.id : '', L ? hash(norm(L.map(function (n) { return n.textContent; }).join(' '))) : '']; }) : []; },   /* for the test suite: a name that stands for two different cards is a fault */
    inventory: function () { var e = eligible(), have = $$('details.nb51').map(function (d) { return d.getAttribute('data-card'); }); return { page: FILE, eligible: e.list.map(function (x) { return x.card.id; }), annotated: have, left: e.left, missing: e.list.map(function (x) { return x.card.id; }).filter(function (id) { return have.indexOf(id) < 0; }), duplicate: have.filter(function (id, i) { return have.indexOf(id) !== i; }) }; },
    open: function () { openDrawer(); }, close: closeDrawer
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); }); else setTimeout(start, 0);
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['notebook.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
