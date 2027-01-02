/* Department Without Walls (PG Edition): two drawing tools for Case Studio, added in 0.25.
   A three-generation genogram and a mood life chart. Roles only, never a name or initials; time as the patient's age, never as dates.
   Kept on this device only when the reader has said it is their own. Nothing is sent anywhere. Home-made, no outside library. Unreviewed draft. */
(function () {
  'use strict';
  var D = window.DWW; if (!D) return;
  var NS = 'http://www.w3.org/2000/svg';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(k, d) { var v = D.store ? D.store.get(k, null) : null; return v && typeof v === 'object' ? v : d; }
  function put(k, v) { if (D.store) D.store.set(k, v); }
  function badText(t) { return /\d{6,}/.test(t || ''); }   /* a long run of digits is a telephone, hospital or identity number */
  function toast(m) { if (D.toast) D.toast(m); }
  /* a picture of the drawing: black on white, twice the size, saved as a PNG file */
  function savePng(svg, name) {
    var vb = svg.viewBox.baseVal, W = vb.width, H = vb.height, s = svg.cloneNode(true);
    s.setAttribute('xmlns', NS); s.setAttribute('width', W); s.setAttribute('height', H); s.setAttribute('style', 'color:#111;background:#fff;font-family:Arial,Helvetica,sans-serif');
    var img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; var x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) {
        if (!b) { toast('This browser could not make the picture'); return; }
        var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800); toast('Picture saved');
      }, 'image/png');
    };
    img.onerror = function () { toast('This browser could not make the picture'); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
  }
  function copyText(t) { if (D.copy) D.copy(t); else if (navigator.clipboard) navigator.clipboard.writeText(t); toast('Copied'); }

  /* =========================================================== the genogram =========================================================== */
  var gBox = document.getElementById('genoBox');
  if (gBox) (function () {
    function P(sex) { return { s: sex, a: '', i: 0, n: '', d: 0, h: 0 }; }
    function blank() { return { pt: P('m'), fa: P('m'), mo: P('f'), par: 'married', pgf: P('m'), pgm: P('f'), mgf: P('m'), mgm: P('f'), fs: [], ms: [], sib: [], sp: null, spr: 'married', kid: [] }; }
    function example() {
      var g = blank();
      g.pt = { s: 'm', a: '24', i: 1, n: 'bipolar disorder', d: 0, h: 1 };
      g.fa = { s: 'm', a: '', i: 1, n: 'alcohol dependence', d: 1, h: 0 }; g.mo = { s: 'f', a: '52', i: 0, n: '', d: 0, h: 1 }; g.par = 'married';
      g.pgf = { s: 'm', a: '', i: 0, n: '', d: 1, h: 0 }; g.pgm = { s: 'f', a: '', i: 1, n: 'low mood for years, never treated', d: 1, h: 0 };
      g.mgf = { s: 'm', a: '78', i: 0, n: '', d: 0, h: 0 }; g.mgm = { s: 'f', a: '', i: 0, n: '', d: 1, h: 0 };
      g.fs = [{ s: 'm', a: '', i: 1, n: 'died by suicide', d: 1, h: 0 }]; g.ms = [{ s: 'f', a: '49', i: 0, n: '', d: 0, h: 0 }];
      g.sib = [{ s: 'f', a: '27', i: 0, n: '', d: 0, h: 0, o: 'older' }, { s: 'm', a: '19', i: 0, n: '', d: 0, h: 1, o: 'younger' }];
      return g;
    }
    var G = get('geno', null) || blank();
    ['fs', 'ms', 'sib', 'kid'].forEach(function (k) { if (!Array.isArray(G[k])) G[k] = []; });
    var REL = [['married', 'Together'], ['separated', 'Separated'], ['divorced', 'Divorced'], ['consang', 'Related by blood'], ['unknown', 'Not known']];
    var word = function (s, m, f, u) { return s === 'm' ? m : (s === 'f' ? f : u); };
    function role(path) {
      var k = path.split('.')[0], i = +path.split('.')[1], p = at(path);
      if (k === 'pt') return 'Patient'; if (k === 'fa') return 'Father'; if (k === 'mo') return 'Mother';
      if (k === 'pgf') return 'Father\'s father'; if (k === 'pgm') return 'Father\'s mother'; if (k === 'mgf') return 'Mother\'s father'; if (k === 'mgm') return 'Mother\'s mother';
      if (k === 'fs') return 'Father\'s ' + word(p.s, 'brother', 'sister', 'sibling'); if (k === 'ms') return 'Mother\'s ' + word(p.s, 'brother', 'sister', 'sibling');
      if (k === 'sib') return (p.o === 'younger' ? 'Younger ' : 'Older ') + word(p.s, 'brother', 'sister', 'sibling');
      if (k === 'sp') return word(p.s, 'Husband', 'Wife', 'Partner'); if (k === 'kid') return word(p.s, 'Son', 'Daughter', 'Child');
      return '';
    }
    function at(path) { var a = path.split('.'); return a.length > 1 ? G[a[0]][+a[1]] : G[a[0]]; }
    function rowHtml(path, removable) {
      var p = at(path), id = 'g_' + path.replace('.', '_');
      return '<div class="grow" data-p="' + path + '"><b class="grole">' + esc(role(path)) + '</b>' +
        '<label>Sex <select data-k="s" id="' + id + '_s"><option value="m"' + (p.s === 'm' ? ' selected' : '') + '>Male</option><option value="f"' + (p.s === 'f' ? ' selected' : '') + '>Female</option><option value="u"' + (p.s === 'u' ? ' selected' : '') + '>Not stated</option></select></label>' +
        (path.indexOf('sib.') === 0 ? '<label>Born <select data-k="o"><option value="older"' + (p.o !== 'younger' ? ' selected' : '') + '>Before the patient</option><option value="younger"' + (p.o === 'younger' ? ' selected' : '') + '>After the patient</option></select></label>' : '') +
        '<label>Age <input type="number" min="0" max="120" inputmode="numeric" data-k="a" value="' + esc(p.a) + '"></label>' +
        '<label class="chk"><input type="checkbox" data-k="i"' + (p.i ? ' checked' : '') + '> Illness</label>' +
        '<label class="gnote">Which illness, in a few words <input type="text" maxlength="40" data-k="n" value="' + esc(p.n) + '" autocomplete="off"></label>' +
        '<label class="chk"><input type="checkbox" data-k="d"' + (p.d ? ' checked' : '') + '> Has died</label>' +
        (path === 'pt' ? '' : '<label class="chk"><input type="checkbox" data-k="h"' + (p.h ? ' checked' : '') + '> Same home</label>') +
        (removable ? '<button type="button" class="small" data-del="' + path + '" aria-label="Remove ' + esc(role(path)).toLowerCase() + '">Remove</button>' : '') + '</div>';
    }
    function relSel(key, label) { return '<label class="grel">' + label + ' <select data-rel="' + key + '">' + REL.map(function (r) { return '<option value="' + r[0] + '"' + (G[key] === r[0] ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('') + '</select></label>'; }
    function group(title, body, add) { return '<fieldset class="ggroup"><legend>' + title + '</legend>' + body + (add ? '<div class="row"><button type="button" class="small" data-add="' + add[0] + '">' + add[1] + '</button></div>' : '') + '</fieldset>'; }
    function form() {
      var list = function (k) { return G[k].map(function (x, i) { return rowHtml(k + '.' + i, true); }).join(''); };
      return group('The patient', rowHtml('pt')) +
        group('Parents', rowHtml('fa') + rowHtml('mo') + relSel('par', 'The parents are')) +
        group('Brothers and sisters', list('sib') || '<p class="small muted">None added.</p>', ['sib', 'Add a brother or sister']) +
        group('Spouse and children', (G.sp ? rowHtml('sp', true) + relSel('spr', 'The couple are') : '<p class="small muted">No spouse or partner added.</p>') + list('kid'), null) +
        '<div class="row" style="margin:-6px 0 14px">' + (G.sp ? '' : '<button type="button" class="small" data-add="sp">Add a spouse or partner</button>') + '<button type="button" class="small" data-add="kid">Add a child</button></div>' +
        group('Father\'s side', rowHtml('pgf') + rowHtml('pgm') + list('fs'), ['fs', 'Add a brother or sister of the father']) +
        group('Mother\'s side', rowHtml('mgf') + rowHtml('mgm') + list('ms'), ['ms', 'Add a brother or sister of the mother']);
    }
    /* ---- the drawing ---- */
    var S = 92, Y = [78, 240, 402, 564];
    function draw() {
      var nodes = [], lines = [], nf = G.fs.length, nm = G.ms.length, xf = nf * S, xm = xf + 2.5 * S;
      var put1 = function (path, x, y) { nodes.push({ path: path, p: at(path), x: x, y: y }); };
      G.fs.forEach(function (_, i) { put1('fs.' + i, i * S, Y[1]); }); put1('fa', xf, Y[1]); put1('mo', xm, Y[1]); G.ms.forEach(function (_, i) { put1('ms.' + i, xm + (i + 1) * S, Y[1]); });
      var cP = nf ? xf / 2 : xf, cM = nm ? xm + nm * S / 2 : xm;
      if (cM - cP < 2 * S + 20) { var push = (2 * S + 20 - (cM - cP)) / 2; cP -= push; cM += push; }
      put1('pgf', cP - S / 2, Y[0]); put1('pgm', cP + S / 2, Y[0]); put1('mgf', cM - S / 2, Y[0]); put1('mgm', cM + S / 2, Y[0]);
      var couple = function (x1, x2, y, rel) { lines.push({ t: 'c', x1: x1, x2: x2, y: y, rel: rel }); };
      var descent = function (cx, y, xs, y2) { if (!xs.length) return; lines.push({ t: 'd', cx: cx, y: y, xs: xs, y2: y2 }); };
      couple(cP - S / 2, cP + S / 2, Y[0], 'married'); couple(cM - S / 2, cM + S / 2, Y[0], 'married'); couple(xf, xm, Y[1], G.par);
      descent(cP, Y[0], G.fs.map(function (_, i) { return i * S; }).concat([xf]), Y[1]);
      descent(cM, Y[0], [xm].concat(G.ms.map(function (_, i) { return xm + (i + 1) * S; })), Y[1]);
      var older = [], younger = []; G.sib.forEach(function (s, i) { (s.o === 'younger' ? younger : older).push('sib.' + i); });
      var row3 = older.concat(['pt']).concat(G.sp ? ['sp'] : []).concat(younger), mid = (xf + xm) / 2, x0 = mid - (row3.length - 1) * S / 2, xs3 = [], xpt = 0, xsp = null;
      row3.forEach(function (path, i) { var x = x0 + i * S; put1(path, x, Y[2]); if (path === 'pt') xpt = x; if (path === 'sp') xsp = x; else xs3.push(x); });
      descent(mid, Y[1], xs3, Y[2]);
      if (xsp !== null) couple(xpt, xsp, Y[2], G.spr);
      if (G.kid.length) { var ck = xsp !== null ? (xpt + xsp) / 2 : xpt, k0 = ck - (G.kid.length - 1) * S / 2, kx = G.kid.map(function (_, i) { return k0 + i * S; }); kx.forEach(function (x, i) { put1('kid.' + i, x, Y[3]); }); descent(ck, Y[2], kx, Y[3]); }
      var minX = Math.min.apply(null, nodes.map(function (n) { return n.x; })), maxX = Math.max.apply(null, nodes.map(function (n) { return n.x; }));
      var off = 70 - minX, W = Math.max(maxX - minX + 140, 560), rows = G.kid.length ? 4 : 3, H = Y[rows - 1] + 100 + 112, o = [];
      var L = function (x1, y1, x2, y2, extra) { return '<line x1="' + (x1 + off) + '" y1="' + y1 + '" x2="' + (x2 + off) + '" y2="' + y2 + '" stroke="currentColor" stroke-width="2"' + (extra || '') + '/>'; };
      lines.forEach(function (l) {
        if (l.t === 'c') {
          if (l.rel === 'consang') { o.push(L(l.x1, l.y - 3, l.x2, l.y - 3), L(l.x1, l.y + 3, l.x2, l.y + 3)); } else o.push(L(l.x1, l.y, l.x2, l.y, l.rel === 'unknown' ? ' stroke-dasharray="5 5"' : ''));
          var mx = (l.x1 + l.x2) / 2;
          if (l.rel === 'separated' || l.rel === 'divorced') o.push(L(mx - 6, l.y + 10, mx + 6, l.y - 10)); if (l.rel === 'divorced') o.push(L(mx + 2, l.y + 10, mx + 14, l.y - 10));
        } else {
          var bar = l.y2 - 46, a = Math.min.apply(null, l.xs.concat([l.cx])), b = Math.max.apply(null, l.xs.concat([l.cx]));
          o.push(L(l.cx, l.y, l.cx, bar), L(a, bar, b, bar)); l.xs.forEach(function (x) { o.push(L(x, bar, x, l.y2 - 20)); });
        }
      });
      var two = function (t, n) { t = String(t || ''); if (t.length <= n) return [t]; var i = t.lastIndexOf(' ', n); if (i < 4) i = n; var b = t.slice(i).trim(); return [t.slice(0, i).trim(), b.length > n ? b.slice(0, n - 1) + '…' : b]; };
      nodes.forEach(function (n) {
        var x = n.x + off, y = n.y, p = n.p, fill = p.i ? 'currentColor' : '#fff', shape, pt = n.path === 'pt';
        var sh = function (r, f) {
          if (p.s === 'm') return '<rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + f + '" stroke="currentColor" stroke-width="2"/>';
          if (p.s === 'f') return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="currentColor" stroke-width="2"/>';
          return '<polygon points="' + x + ',' + (y - r - 3) + ' ' + (x + r + 3) + ',' + y + ' ' + x + ',' + (y + r + 3) + ' ' + (x - r - 3) + ',' + y + '" fill="' + f + '" stroke="currentColor" stroke-width="2"/>';
        };
        if (p.h || pt) o.push('<circle cx="' + x + '" cy="' + y + '" r="31" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"' + (pt && !p.h ? ' opacity="0"' : '') + '/>');
        if (pt) o.push(sh(24, '#fff'));
        o.push('<g data-node="' + n.path + '">' + sh(19, fill) + '</g>');
        if (p.a !== '' && p.a != null) o.push('<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + (p.i ? '#fff' : 'currentColor') + '">' + esc(String(p.a).slice(0, 3)) + '</text>');
        if (p.d) { var cr = function (col, wd) { return '<line x1="' + (x - 25) + '" y1="' + (y - 25) + '" x2="' + (x + 25) + '" y2="' + (y + 25) + '" stroke="' + col + '" stroke-width="' + wd + '"/><line x1="' + (x + 25) + '" y1="' + (y - 25) + '" x2="' + (x - 25) + '" y2="' + (y + 25) + '" stroke="' + col + '" stroke-width="' + wd + '"/>'; }; o.push((p.i ? cr('#fff', 6) : '') + cr('currentColor', 2)); }   /* on a filled symbol the cross gets a white edge, so it still shows */
        var lab = two(role(n.path), 12), ty = y + 46;
        lab.forEach(function (t, i) { o.push('<text x="' + x + '" y="' + (ty + i * 13) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">' + esc(t) + '</text>'); });
        if (p.n) two(p.n, 15).forEach(function (t, i) { o.push('<text x="' + x + '" y="' + (ty + lab.length * 13 + 1 + i * 12) + '" text-anchor="middle" font-size="10.5" font-style="italic" fill="currentColor">' + esc(t) + '</text>'); });
      });
      /* the key */
      var ky = H - 86, kx = 16, key = function (svg, text, w) { if (kx + w > W - 8 && kx > 16) { kx = 16; ky += 24; } var s = '<g transform="translate(' + kx + ',' + ky + ')">' + svg + '<text x="30" y="5" font-size="11" fill="currentColor">' + text + '</text></g>'; kx += w; return s; };
      o.push('<line x1="12" y1="' + (ky - 22) + '" x2="' + (W - 12) + '" y2="' + (ky - 22) + '" stroke="currentColor" stroke-width="1" opacity=".35"/>');
      o.push(key('<rect x="2" y="-9" width="18" height="18" fill="#fff" stroke="currentColor" stroke-width="2"/>', 'Male', 74), key('<circle cx="11" cy="0" r="9" fill="#fff" stroke="currentColor" stroke-width="2"/>', 'Female', 86),
        key('<rect x="2" y="-9" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2"/>', 'Has the illness noted', 152),
        key('<line x1="2" y1="-9" x2="20" y2="9" stroke="currentColor" stroke-width="2"/><line x1="20" y1="-9" x2="2" y2="9" stroke="currentColor" stroke-width="2"/>', 'Has died', 92),
        key('<circle cx="11" cy="0" r="10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>', 'Same home as the patient', 176),
        key('<line x1="0" y1="-3" x2="22" y2="-3" stroke="currentColor" stroke-width="2"/><line x1="0" y1="3" x2="22" y2="3" stroke="currentColor" stroke-width="2"/>', 'Couple related by blood', 170),
        key('<line x1="0" y1="0" x2="22" y2="0" stroke="currentColor" stroke-width="2"/><line x1="7" y1="7" x2="15" y2="-7" stroke="currentColor" stroke-width="2"/>', 'Separated (two strokes: divorced)', 232),
        key('<rect x="0" y="-11" width="22" height="22" fill="#fff" stroke="currentColor" stroke-width="2"/><rect x="4" y="-7" width="14" height="14" fill="#fff" stroke="currentColor" stroke-width="2"/>', 'Double outline: the patient', 190),
        key('<polygon points="11,-11 22,0 11,11 0,0" fill="#fff" stroke="currentColor" stroke-width="2"/>', 'Sex not stated', 120), key('<text x="11" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">24</text>', 'Number: age', 110));
      o.push('<text x="' + (W - 14) + '" y="' + (H - 10) + '" text-anchor="end" font-size="10" fill="currentColor" opacity=".75">No names. Drawn with Department Without Walls.</text>');
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(summary().join(' ')) + '" style="min-width:' + Math.min(W, 620) + 'px;max-width:' + Math.round(W * 1.25) + 'px">' + o.join('') + '</svg>';
    }
    function line(path) {
      var p = at(path), bits = [word(p.s, 'male', 'female', 'sex not stated')];
      if (p.a !== '' && p.a != null) bits.push('age ' + p.a); if (p.i) bits.push(p.n ? p.n : 'has an illness'); if (p.d) bits.push('has died'); if (p.h && path !== 'pt') bits.push('lives with the patient');
      return role(path) + ': ' + bits.join(', ') + '.';
    }
    function summary() {
      var relW = { married: 'together', separated: 'separated', divorced: 'divorced', consang: 'related by blood', unknown: 'relationship not known' }, o = [line('pt'), line('fa'), line('mo'), 'Parents: ' + relW[G.par] + '.'];
      G.sib.forEach(function (_, i) { o.push(line('sib.' + i)); }); if (!G.sib.length) o.push('No brothers or sisters recorded.');
      if (G.sp) { o.push(line('sp')); o.push('The couple: ' + relW[G.spr] + '.'); } G.kid.forEach(function (_, i) { o.push(line('kid.' + i)); });
      ['pgf', 'pgm'].forEach(function (k) { o.push(line(k)); }); G.fs.forEach(function (_, i) { o.push(line('fs.' + i)); });
      ['mgf', 'mgm'].forEach(function (k) { o.push(line(k)); }); G.ms.forEach(function (_, i) { o.push(line('ms.' + i)); });
      return o;
    }
    function paint(keepForm, first) {
      if (!keepForm) document.getElementById('genoForm').innerHTML = form();
      document.getElementById('genoDraw').innerHTML = draw();
      document.getElementById('genoText').textContent = summary().join('\n');
      if (!first) put('geno', G);   /* nothing is kept until something is entered */
    }
    gBox.innerHTML = '<div class="row noprint" style="margin:0 0 12px"><button type="button" class="small" id="genoEx">Load a fictional example</button><button type="button" class="small" id="genoPng">Save as a picture</button><button type="button" class="small" id="genoCopy">Copy the family history as text</button><button type="button" class="small" id="genoNew">Start again</button></div>' +
      '<div class="drawbox" id="genoDraw" tabindex="0" aria-label="The genogram. Scroll sideways if it is wider than the screen."></div>' +
      '<details class="gsum"><summary>The same family, in words</summary><pre id="genoText" class="gtext"></pre></details>' +
      '<form id="genoForm" class="gform" novalidate onsubmit="return false"></form>';
    var gf = document.getElementById('genoForm'), t = 0;
    gf.addEventListener('input', function (e) {
      var el = e.target, row = el.closest('.grow'), rel = el.getAttribute('data-rel');
      if (rel) { G[rel] = el.value; paint(true); return; }
      if (!row) return; var p = at(row.getAttribute('data-p')), k = el.getAttribute('data-k'); if (!p || !k) return;
      if (k === 'n' && badText(el.value)) { el.value = el.value.replace(/\d{6,}/g, ''); toast('Leave out numbers that could identify a person'); }
      p[k] = el.type === 'checkbox' ? (el.checked ? 1 : 0) : (k === 'a' ? String(el.value).replace(/[^0-9]/g, '').slice(0, 3) : el.value);
      if (k === 's' || k === 'o') { var b = row.querySelector('.grole'); if (b) b.textContent = role(row.getAttribute('data-p')); }
      clearTimeout(t); t = setTimeout(function () { paint(true); }, k === 'n' || k === 'a' ? 250 : 0);
    });
    gf.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]'), d = e.target.closest('[data-del]');
      if (a) { var k = a.getAttribute('data-add'); if (k === 'sp') G.sp = P(G.pt.s === 'm' ? 'f' : (G.pt.s === 'f' ? 'm' : 'u')); else if (G[k].length < 8) { var n = P('m'); if (k === 'sib') n.o = 'younger'; G[k].push(n); } else toast('Eight is the most this drawing holds'); paint(); var rows = gf.querySelectorAll('.grow[data-p^="' + k + '"]'), last = rows[rows.length - 1]; if (last) { var s = last.querySelector('select'); if (s) s.focus(); } }
      if (d) { var pth = d.getAttribute('data-del').split('.'); if (pth[0] === 'sp') G.sp = null; else G[pth[0]].splice(+pth[1], 1); paint(); }
    });
    document.getElementById('genoEx').addEventListener('click', function () { G = example(); paint(); toast('A fictional family'); });
    document.getElementById('genoNew').addEventListener('click', function () {
      if (D.modal) D.modal('Start again?', '<p>This clears the genogram on this device.</p>', [{ label: 'Clear it', primary: true, fn: function () { G = blank(); paint(); } }, { label: 'Keep it' }]); else { G = blank(); paint(); }
    });
    document.getElementById('genoPng').addEventListener('click', function () { savePng(document.querySelector('#genoDraw svg'), 'Genogram.png'); });
    document.getElementById('genoCopy').addEventListener('click', function () { copyText('Family history (no names)\n' + summary().join('\n')); });
    paint(false, true);
    D.geno = { get: function () { return G; }, set: function (g) { G = g; paint(); }, summary: summary };
  })();

  /* =========================================================== the life chart =========================================================== */
  var lBox = document.getElementById('lifeBox');
  if (lBox) (function () {
    var KIND = [['dep', 'Depression'], ['hyp', 'Hypomania'], ['man', 'Mania'], ['mix', 'Mixed']], SEV = [['1', 'Mild'], ['2', 'Moderate'], ['3', 'Severe']];
    function blank() { return { ep: [], rx: [], ev: [] }; }
    function example() {
      return { ep: [{ k: 'dep', v: '2', fy: '19', fm: '2', ty: '19', tm: '7', psy: 0, adm: 0 }, { k: 'man', v: '3', fy: '21', fm: '0', ty: '21', tm: '3', psy: 1, adm: 1 }, { k: 'dep', v: '3', fy: '21', fm: '5', ty: '22', tm: '0', psy: 0, adm: 0 },
        { k: 'hyp', v: '1', fy: '23', fm: '4', ty: '23', tm: '5', psy: 0, adm: 0 }, { k: 'man', v: '2', fy: '24', fm: '9', ty: '24', tm: '11', psy: 0, adm: 1 }],
        rx: [{ n: 'An antidepressant', fy: '19', fm: '4', ty: '20', tm: '6', on: 0 }, { n: 'Lithium', fy: '21', fm: '1', ty: '23', tm: '0', on: 0 }, { n: 'Lithium, restarted', fy: '24', fm: '10', ty: '', tm: '', on: 1 }],
        ev: [{ y: '18', m: '10', t: 'Left home for college' }, { y: '23', m: '0', t: 'Stopped lithium' }] };
    }
    var C = get('lifechart', null) || blank(); ['ep', 'rx', 'ev'].forEach(function (k) { if (!Array.isArray(C[k])) C[k] = []; });
    var mo = function (y, m) { return y === '' || y == null || isNaN(+y) ? null : (+y) * 12 + (+m || 0); };
    var ageT = function (t) { var y = Math.floor(t / 12), m = t % 12; return y + (m ? ' years ' + m + ' months' : ' years'); };
    var opts = function (L, v) { return L.map(function (x) { return '<option value="' + x[0] + '"' + (String(v) === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); };
    var age2 = function (lab, ky, km, o) { return '<span class="lage"><span>' + lab + '</span><label>years <input type="number" min="0" max="110" inputmode="numeric" data-k="' + ky + '" value="' + esc(o[ky]) + '"></label><label>months <input type="number" min="0" max="11" inputmode="numeric" data-k="' + km + '" value="' + esc(o[km]) + '"></label></span>'; };
    function form() {
      var ep = C.ep.map(function (e, i) { return '<div class="lrow" data-l="ep.' + i + '"><label>Episode <select data-k="k">' + opts(KIND, e.k) + '</select></label><label>How severe <select data-k="v">' + opts(SEV, e.v) + '</select></label>' + age2('From age', 'fy', 'fm', e) + age2('To age', 'ty', 'tm', e) +
        '<label class="chk"><input type="checkbox" data-k="psy"' + (e.psy ? ' checked' : '') + '> Psychotic symptoms</label><label class="chk"><input type="checkbox" data-k="adm"' + (e.adm ? ' checked' : '') + '> Admitted</label><button type="button" class="small" data-del="ep.' + i + '" aria-label="Remove episode ' + (i + 1) + '">Remove</button></div>'; }).join('');
      var rx = C.rx.map(function (e, i) { return '<div class="lrow" data-l="rx.' + i + '"><label class="gnote">Treatment <input type="text" maxlength="30" data-k="n" value="' + esc(e.n) + '" autocomplete="off"></label>' + age2('From age', 'fy', 'fm', e) + age2('To age', 'ty', 'tm', e) +
        '<label class="chk"><input type="checkbox" data-k="on"' + (e.on ? ' checked' : '') + '> Still taking it</label><button type="button" class="small" data-del="rx.' + i + '" aria-label="Remove treatment ' + (i + 1) + '">Remove</button></div>'; }).join('');
      var ev = C.ev.map(function (e, i) { return '<div class="lrow" data-l="ev.' + i + '"><label class="gnote">Life event, in a few words <input type="text" maxlength="40" data-k="t" value="' + esc(e.t) + '" autocomplete="off"></label>' + age2('At age', 'y', 'm', e) + '<button type="button" class="small" data-del="ev.' + i + '" aria-label="Remove event ' + (i + 1) + '">Remove</button></div>'; }).join('');
      var grp = function (t, body, k, add) { return '<fieldset class="ggroup"><legend>' + t + '</legend>' + (body || '<p class="small muted">None added.</p>') + '<div class="row"><button type="button" class="small" data-add="' + k + '">' + add + '</button></div></fieldset>'; };
      return grp('Episodes', ep, 'ep', 'Add an episode') + grp('Treatments', rx, 'rx', 'Add a treatment') + grp('Life events', ev, 'ev', 'Add a life event');
    }
    function spans() {
      var E = [], R = [], V = [];
      C.ep.forEach(function (e, i) { var a = mo(e.fy, e.fm); if (a === null) return; var b = mo(e.ty, e.tm); if (b === null || b < a) b = a + 1; if (b === a) b = a + 1; E.push({ a: a, b: b, k: e.k, v: e.k === 'hyp' ? 1 : (+e.v || 1), psy: e.psy, adm: e.adm, i: i }); });
      C.rx.forEach(function (e) { var a = mo(e.fy, e.fm); if (a === null || !String(e.n || '').trim()) return; var b = e.on ? null : mo(e.ty, e.tm); if (b !== null && b <= a) b = a + 1; R.push({ a: a, b: b, n: e.n, on: e.on || b === null }); });
      C.ev.forEach(function (e) { var a = mo(e.y, e.m); if (a === null || !String(e.t || '').trim()) return; V.push({ a: a, t: e.t }); });
      E.sort(function (x, y) { return x.a - y.a; }); V.sort(function (x, y) { return x.a - y.a; });
      return { E: E, R: R, V: V };
    }
    function draw() {
      var s = spans(), all = [];
      s.E.forEach(function (e) { all.push(e.a, e.b); }); s.R.forEach(function (r) { all.push(r.a); if (r.b !== null) all.push(r.b); }); s.V.forEach(function (v) { all.push(v.a); });
      if (!all.length) return '<p class="muted" style="margin:0;padding:18px">Add the first episode below, or load the fictional example, and the chart draws itself here.</p>';
      var t0 = Math.floor(Math.min.apply(null, all) / 12) * 12, t1 = Math.ceil((Math.max.apply(null, all) + 1) / 12) * 12; if (t1 - t0 < 24) t1 = t0 + 24;
      var years = (t1 - t0) / 12, ppy = Math.max(34, Math.min(120, 860 / years)), left = 64, W = Math.round(left + years * ppy + 40), y0 = 150, u = 30, o = [];
      var X = function (t) { return left + (t - t0) / 12 * ppy; }, top = 34, rxY = y0 + 3 * u + 66, H = rxY + s.R.length * 22 + 26 + (s.V.length ? 18 + s.V.length * 15 : 0) + 30;
      o.push('<defs><pattern id="lcHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-width="2.4"/></pattern></defs>');
      o.push('<text x="8" y="' + (y0 - 2 * u) + '" font-size="11" font-weight="700" fill="currentColor">Mania</text><text x="8" y="' + (y0 + 2 * u + 8) + '" font-size="11" font-weight="700" fill="currentColor">Depression</text>');
      for (var k = 1; k <= 3; k++) { o.push('<line x1="' + left + '" y1="' + (y0 - k * u) + '" x2="' + (W - 30) + '" y2="' + (y0 - k * u) + '" stroke="currentColor" stroke-width="1" opacity=".16"/><line x1="' + left + '" y1="' + (y0 + k * u) + '" x2="' + (W - 30) + '" y2="' + (y0 + k * u) + '" stroke="currentColor" stroke-width="1" opacity=".16"/>'); }
      o.push('<line x1="' + left + '" y1="' + y0 + '" x2="' + (W - 30) + '" y2="' + y0 + '" stroke="currentColor" stroke-width="2"/>');
      var step = years > 24 ? 5 : (years > 12 ? 2 : 1);
      for (var y = t0 / 12; y <= t1 / 12; y++) { var x = X(y * 12); o.push('<line x1="' + x + '" y1="' + (y0 - 4) + '" x2="' + x + '" y2="' + (y0 + 4) + '" stroke="currentColor" stroke-width="1.5"/>'); if ((y - t0 / 12) % step === 0) o.push('<text x="' + x + '" y="' + (y0 + 3 * u + 22) + '" text-anchor="middle" font-size="11" fill="currentColor">' + y + '</text>'); }
      o.push('<text x="' + left + '" y="' + (y0 + 3 * u + 38) + '" font-size="10.5" fill="currentColor" opacity=".8">Age of the patient, in years</text>');
      s.E.forEach(function (e) {
        var x = X(e.a), w = Math.max(4, X(e.b) - x), h = e.v * u, up = e.k === 'man' || e.k === 'hyp' || e.k === 'mix', dn = e.k === 'dep' || e.k === 'mix', hh = e.k === 'hyp' ? u * 0.55 : h;
        if (up) o.push('<rect data-ep="' + e.i + '" x="' + x + '" y="' + (y0 - hh) + '" width="' + w + '" height="' + hh + '" fill="' + (e.k === 'mix' ? 'url(#lcHatch)' : 'currentColor') + '" stroke="currentColor" stroke-width="1.5"' + (e.k === 'hyp' ? ' fill-opacity=".45"' : '') + '/>');
        if (dn) o.push('<rect data-ep="' + e.i + '" x="' + x + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="' + (e.k === 'mix' ? 'url(#lcHatch)' : '#fff') + '" stroke="currentColor" stroke-width="2"/>');
        var mark = (e.psy ? 'P' : '') + (e.adm ? 'H' : ''); if (mark) o.push('<text x="' + (x + w / 2) + '" y="' + (up ? y0 - hh - 5 : y0 + h + 13) + '" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">' + mark + '</text>');
      });
      s.V.forEach(function (v, i) { var x = X(v.a); o.push('<polygon points="' + x + ',' + (top + 14) + ' ' + (x - 6) + ',' + top + ' ' + (x + 6) + ',' + top + '" fill="currentColor"/><text x="' + x + '" y="' + (top - 5) + '" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">' + (i + 1) + '</text><line x1="' + x + '" y1="' + (top + 14) + '" x2="' + x + '" y2="' + (y0 + 3 * u) + '" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4" opacity=".5"/>'); });
      s.R.forEach(function (r, i) {
        var y = rxY + i * 22, x1 = X(r.a), x2 = r.b === null ? W - 30 : X(r.b);
        o.push('<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="currentColor" stroke-width="5"/>' + (r.b === null ? '<polygon points="' + (W - 30) + ',' + (y - 7) + ' ' + (W - 18) + ',' + y + ' ' + (W - 30) + ',' + (y + 7) + '" fill="currentColor"/>' : '') +
          (x1 > W * 0.7 ? '<text x="' + (r.b === null ? W - 16 : x2) + '" y="' + (y - 7) + '" text-anchor="end" font-size="10.5" fill="currentColor">' : '<text x="' + Math.max(8, x1) + '" y="' + (y - 7) + '" font-size="10.5" fill="currentColor">') + esc(String(r.n).slice(0, 30)) + '</text>');
      });
      var ly = rxY + s.R.length * 22 + 20;
      s.V.forEach(function (v, i) { o.push('<text x="' + left + '" y="' + (ly + i * 15) + '" font-size="11" fill="currentColor">' + (i + 1) + '. ' + esc(String(v.t).slice(0, 40)) + ' (age ' + esc(ageT(v.a)) + ')</text>'); });
      o.push('<text x="' + left + '" y="' + (H - 10) + '" font-size="10" fill="currentColor" opacity=".8">Height shows severity. Hatched: mixed. Pale: hypomania. P: psychotic symptoms. H: admitted. No names or dates. Department Without Walls.</text>');
      return '<svg viewBox="0 0 ' + Math.max(W, 620) + ' ' + H + '" role="img" aria-label="' + esc(summary().join(' ')) + '" style="min-width:' + Math.min(Math.max(W, 620), 680) + 'px">' + o.join('') + '</svg>';
    }
    function summary() {
      var s = spans(), E = s.E, o = [], n = function (k) { return E.filter(function (e) { return e.k === k; }).length; };
      if (!E.length) return ['No episodes recorded yet.'];
      var names = { dep: 'depression', hyp: 'hypomania', man: 'mania', mix: 'mixed' }, parts = []; ['dep', 'hyp', 'man', 'mix'].forEach(function (k) { if (n(k)) parts.push(n(k) + ' of ' + names[k]); });
      o.push('Episodes charted: ' + E.length + ' (' + parts.join(', ') + ').'); o.push('Age at the first episode charted: ' + ageT(E[0].a) + '.');
      var adm = E.filter(function (e) { return e.adm; }).length, psy = E.filter(function (e) { return e.psy; }).length;
      o.push('Admissions: ' + adm + '. Episodes with psychotic symptoms: ' + psy + '.');
      var gap = 0, end = E[0].b; E.slice(1).forEach(function (e) { if (e.a - end > gap) gap = e.a - end; if (e.b > end) end = e.b; });
      if (E.length > 1) o.push('Longest time between episodes: ' + gap + (gap === 1 ? ' month.' : ' months.'));
      if (s.R.length) o.push('Treatments charted: ' + s.R.map(function (r) { return r.n + ' from age ' + ageT(r.a) + (r.b === null ? ', still taking it' : ' to ' + ageT(r.b)); }).join('; ') + '.');
      if (s.V.length) o.push('Life events: ' + s.V.map(function (v) { return v.t + ' at age ' + ageT(v.a); }).join('; ') + '.');
      return o;
    }
    function paint(keepForm, first) {
      if (!keepForm) document.getElementById('lifeForm').innerHTML = form();
      document.getElementById('lifeDraw').innerHTML = draw(); document.getElementById('lifeText').textContent = summary().join('\n'); if (!first) put('lifechart', C);
    }
    lBox.innerHTML = '<div class="row noprint" style="margin:0 0 12px"><button type="button" class="small" id="lifeEx">Load a fictional example</button><button type="button" class="small" id="lifePng">Save as a picture</button><button type="button" class="small" id="lifeCopy">Copy the summary as text</button><button type="button" class="small" id="lifeNew">Start again</button></div>' +
      '<div class="drawbox" id="lifeDraw" tabindex="0" aria-label="The life chart. Scroll sideways if it is wider than the screen."></div>' +
      '<details class="gsum" open><summary>The same course, in words</summary><pre id="lifeText" class="gtext"></pre></details>' +
      '<form id="lifeForm" class="gform" novalidate onsubmit="return false"></form>';
    var lf = document.getElementById('lifeForm'), t = 0;
    lf.addEventListener('input', function (e) {
      var el = e.target, row = el.closest('.lrow'); if (!row) return; var a = row.getAttribute('data-l').split('.'), o = C[a[0]][+a[1]], k = el.getAttribute('data-k'); if (!o || !k) return;
      if (el.type === 'text' && badText(el.value)) { el.value = el.value.replace(/\d{6,}/g, ''); toast('Leave out numbers that could identify a person'); }
      o[k] = el.type === 'checkbox' ? (el.checked ? 1 : 0) : (el.type === 'number' ? String(el.value).replace(/[^0-9]/g, '').slice(0, 3) : el.value);
      clearTimeout(t); t = setTimeout(function () { paint(true); }, el.type === 'text' || el.type === 'number' ? 250 : 0);
    });
    lf.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]'), d = e.target.closest('[data-del]');
      if (a) { var k = a.getAttribute('data-add'); if (C[k].length >= 30) { toast('Thirty is the most this chart holds'); return; }
        C[k].push(k === 'ep' ? { k: 'dep', v: '2', fy: '', fm: '', ty: '', tm: '', psy: 0, adm: 0 } : (k === 'rx' ? { n: '', fy: '', fm: '', ty: '', tm: '', on: 0 } : { y: '', m: '', t: '' })); paint();
        var rows = lf.querySelectorAll('.lrow[data-l^="' + k + '."]'), last = rows[rows.length - 1]; if (last) { var f = last.querySelector('select, input'); if (f) f.focus(); } }
      if (d) { var p = d.getAttribute('data-del').split('.'); C[p[0]].splice(+p[1], 1); paint(); }
    });
    document.getElementById('lifeEx').addEventListener('click', function () { C = example(); paint(); toast('A fictional course of illness'); });
    document.getElementById('lifeNew').addEventListener('click', function () {
      if (D.modal) D.modal('Start again?', '<p>This clears the life chart on this device.</p>', [{ label: 'Clear it', primary: true, fn: function () { C = blank(); paint(); } }, { label: 'Keep it' }]); else { C = blank(); paint(); }
    });
    document.getElementById('lifePng').addEventListener('click', function () { var s = document.querySelector('#lifeDraw svg'); if (s) savePng(s, 'Life chart.png'); else toast('Add an episode first'); });
    document.getElementById('lifeCopy').addEventListener('click', function () { copyText('Course of illness (ages, not dates; no names)\n' + summary().join('\n')); });
    paint(false, true);
    D.lifechart = { get: function () { return C; }, set: function (c) { C = c; paint(); }, summary: summary };
  })();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['draw.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
