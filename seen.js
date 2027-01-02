/* Seen today: the clinical learning loop, the two-question debrief and the log of what you have seen */
{
  const D = window.DWW, X = window.DWW_DATA, C = window.DWW_CLIN, $ = (id) => document.getElementById(id);
  const esc = D.esc;
  const get = (k, d) => { const v = D.store.get(k, null); return v === null || v === undefined ? d : v; };
  const t0 = D.today(), iso0 = D.iso(t0);
  let SEEN = get('seen', []); if (!Array.isArray(SEEN)) SEEN = [];      // { id, e, t, d, set }
  let SR = get('seenSR', {});      // { topic id: { r: reviews done, n: next date } }
  let DB = get('debrief', []);     // { id, d, q, act, st, ans, ask, actDone }
  const GAP = [3, 14, 42, 120];
  const GAPTXT = ['in three days', 'in two weeks', 'in six weeks', 'in four months'];
  const SETS = ['Ward', 'OPD', 'Emergency or on call', 'Liaison referral', 'Community or district', 'Case conference or teaching'];
  /* what the resident did, so that watching, discussing and doing are not counted as one thing */
  const ROLES = ['Observed', 'Discussed with a senior', 'Assessed under supervision', 'Presented'];
  const late = (x) => (x.ad && x.ad !== x.d ? ' (entered on ' + D.fmt(D.parseD(x.ad)) + ')' : '');
  const STOP = ['the', 'and', 'for', 'with', 'what', 'why', 'how', 'was', 'were', 'does', 'did', 'not', 'that', 'this', 'from', 'when', 'which', 'before', 'after', 'patient', 'patients', 'about', 'should', 'could', 'would', 'have', 'has', 'are', 'you', 'they', 'them', 'into', 'between', 'tried', 'given', 'use', 'used', 'who', 'had', 'his', 'her', 'can', 'one', 'our', 'any', 'instead', 'rather', 'than', 'first', 'most', 'more', 'some', 'case', 'today', 'disorder', 'disorders', 'syndrome', 'management', 'treatment', 'diagnosis', 'psychiatry', 'psychiatric', 'clinical', 'dose', 'tell', 'start', 'bedside'];
  const words = (s) => String(s).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && STOP.indexOf(w) < 0);
  const stem = (w) => (w.length > 6 ? w.slice(0, w.length - 2) : w);
  const sem = (id) => X.seminars.find((s) => s.id === id);
  const P = D.getProfile();
  const POSTMAP = { other: ['gen'], med: ['emer', 'cl'], drp: ['comm'], elect: [] };
  const PN = { gen: 'General adult psychiatry', emer: 'Emergency and on-call', cap: 'Child and adolescent psychiatry', add: 'Addiction psychiatry', cl: 'Consultation-liaison', neuro: 'Neurology', geri: 'Old age psychiatry', comm: 'Community psychiatry', foren: 'Forensic psychiatry', psy: 'Clinical psychology and psychotherapy' };
  let nowPost = [], nowName = '';
  if (P && P.join) { const k = D.monthOf(P, t0); const post = D.postingAt(P, Math.min(Math.max(k, 1), D.courseMonths(P))); if (post) { nowPost = POSTMAP[post.k] || [post.k]; nowName = post.n; } }
  const save = () => { D.store.set('seen', SEEN); D.store.set('seenSR', SR); };
  const cnt = (id) => SEEN.filter((x) => x.e === id).length;

  const starts = (hay, w) => (' ' + hay.replace(/[^a-z0-9]+/g, ' ')).indexOf(' ' + w) >= 0;   // w begins a word in hay
  function kitMatch(text, n) {
    const tk = words(text).map(stem); if (!tk.length) return [];
    const sc = X.seminars.map((s) => {
      const title = s.t.toLowerCase(), rest = (s.o.join(' ') + ' ' + s.q.join(' ') + ' ' + s.v.join(' ') + ' ' + s.e).toLowerCase();
      let v = 0; tk.forEach((w) => { if (starts(title, w)) v += 3; else if (starts(rest, w)) v += 1; });
      return [v, s];
    }).filter((x) => x[0] >= 1);
    sc.sort((a, b) => b[0] - a[0] || a[1].t.length - b[1].t.length);
    return sc.filter((x) => x[0] >= 2).slice(0, n || 3).map((x) => x[1]);
  }
  const OWN = {};
  const ownId = (t) => 'x_' + t.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
  function encOf(id) {
    const e = C.ENC.find((x) => x.id === id); if (e) return e;
    const was = SEEN.find((x) => x.e === id); const t = was ? was.t : OWN[id];
    if (!t) return null;
    return { id: id, t: t, g: 'own', kits: kitMatch(t, 3).map((s) => s.id), cs: '', post: '', viva: [], ph: [], rc: '', own: true };
  }
  const dueIds = () => Object.keys(SR).filter((id) => SR[id].r < GAP.length && D.parseD(SR[id].n) <= t0 && encOf(id));

  /* ====================== choosing a topic ====================== */
  const chip = (e) => '<button type="button" data-e="' + esc(e.id) + '">' + esc(e.t) + (cnt(e.id) ? '<span class="ct">' + cnt(e.id) + '</span>' : '') + '</button>';
  function matches(q) {
    /* 0.34: an abbreviation first, then a topic whose own name has the words, then one found through its other words or its kits */
    const raw = q.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean), tk = raw.map(stem);
    const byId = (id) => C.ENC.find((e) => e.id === id), out = [];
    const add = (e) => { if (e && out.indexOf(e) < 0) out.push(e); };
    if (raw.length === 1) ((C.ABBR || {})[raw[0]] || []).forEach((id) => add(byId(id)));
    { const nq50 = raw.join(' '); C.ENC.forEach((e) => { if (e.t.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() === nq50) add(e); }); }   /* 0.50: the exact name first */
    C.ENC.forEach((e) => { if (tk.every((w) => starts(e.t.toLowerCase(), w))) add(e); });
    C.ENC.forEach((e) => { const hay = (e.t + ' ' + ((C.SYN || {})[e.id] || []).join(' ') + ' ' + e.kits.map((k) => (sem(k) || {}).t).join(' ')).toLowerCase(); if (tk.every((w) => starts(hay, w))) add(e); });
    return out;
  }
  function renderPick() {
    const q = $('deskQ').value.trim();
    let html = '';
    if (q) {
      const hits = matches(q);
      html = hits.length ? '<div><h3>Matches</h3><div class="chips">' + hits.map(chip).join('') + '</div></div>' : '';
      $('sqNone').innerHTML = hits.length ? '' : '<div class="note" style="max-width:560px;margin:8px 0"><p style="margin:0 0 8px">There is no ready loop for "' + esc(q) + '". You can still log it, and the toolkit will find the closest kits.</p><button type="button" class="primary small" id="sqOwn">Open a loop for this topic</button><p class="small" id="sqRest" style="margin:8px 0 0"></p></div>';
      if (!hits.length && D.searchReady) { const asked = q; D.searchReady().then(() => { const el = $('sqRest'); if (!el || $('deskQ').value.trim() !== asked) return; let r = D.runSearch(asked); if (!r.length && D.runSearchNear) r = D.runSearchNear(asked); r = r.filter((x) => x[1].indexOf('seen.html#today') !== 0).slice(0, 4); if (r.length) el.innerHTML = 'Elsewhere in the toolkit: ' + r.map((x) => '<a href="' + esc(x[1]) + '">' + esc(x[0]) + '</a>').join(' · '); }); }
    } else {
      $('sqNone').innerHTML = '';
      const mine = C.ENC.filter((e) => nowPost.indexOf(e.post) >= 0);
      if (mine.length) html += '<div><h3>Common in your posting now' + (nowName ? ': ' + esc(nowName) : '') + '</h3><div class="chips">' + mine.slice(0, 14).map(chip).join('') + '</div></div>';
      const recent = []; SEEN.slice().reverse().forEach((x) => { if (recent.indexOf(x.e) < 0) recent.push(x.e); });
      if (recent.length) html += '<div><h3>Seen before</h3><div class="chips">' + recent.slice(0, 8).map(encOf).filter(Boolean).map(chip).join('') + '</div></div>';
      html += C.GROUPS.map(([k, n]) => '<div><h3>' + esc(n) + '</h3><div class="chips">' + C.ENC.filter((e) => e.g === k).map(chip).join('') + '</div></div>').join('');
    }
    $('pick').innerHTML = html;
  }
  function renderDue() {
    const due = dueIds();
    $('dueBox').innerHTML = due.length ? '<div class="due"><b>Back today' + (due.length > 1 ? ' (' + due.length + ')' : '') + '.</b> You saw these a while ago. Two minutes each: answer the questions before you look.<div class="chips" style="margin-top:8px">' + due.map((id) => { const e = encOf(id); return '<button type="button" data-test="' + esc(id) + '">' + esc(e.t) + '</button>'; }).join('') + '</div></div>' : '';
  }
  $('deskQ').addEventListener('input', renderPick);
  $('deskQ').addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; e.preventDefault(); if (D.searchHelp && D.searchHelp($('deskQ').value)) return;   /* 0.50: words that bring the note to a person never open a topic */
    const b = $('pick').querySelector('[data-e]'); if (b) { b.click(); return; }
    /* 0.50: with no ready topic, Enter no longer makes one from what was typed. It moves to the first thing offered, and a topic of your own is made by its button. */
    const alt50 = $('sqNone').querySelector('#sqRest a[href]') || $('sqOwn'); if (alt50) { try { alt50.focus(); } catch (x) {} } });
  $('pickBox').addEventListener('click', (e) => {
    const b = e.target.closest('[data-e]'); if (b) { openLoop(encOf(b.dataset.e)); return; }
    if (e.target.id === 'sqOwn') { const t = $('deskQ').value.trim(); if (!t) return; if (D.searchHelp && D.searchHelp(t)) return; const id = ownId(t); OWN[id] = t.charAt(0).toUpperCase() + t.slice(1); openLoop(encOf(id)); }
  });
  $('dueBox').addEventListener('click', (e) => { const b = e.target.closest('[data-test]'); if (b) openLoop(encOf(b.dataset.test), true); });

  /* ====================== the loop ====================== */
  let cur = null, testMode = false, whyNext = false;
  function logLine(e, set, d, x) {
    const kits = e.kits.map((k) => (sem(k) || {}).t).filter(Boolean);
    return D.fmt(d || t0) + (x ? late(x) : '') + ' | ' + (set || 'Ward') + (x && x.role ? ' | ' + x.role : '') + ' | Clinical learning: ' + e.t + (kits.length ? ' | To read: ' + kits.slice(0, 2).join('; ') : '') + ' | Discussed with: ';
  }
  function stateHTML(e) {
    const mine = SEEN.filter((x) => x.e === e.id), sr = SR[e.id];
    if (!mine.length) return '<p class="small muted" style="margin:10px 0 0">Logging takes one tap. It adds a line to your record and sets the first reminder for three days from now.</p>';
    const last = mine[mine.length - 1];
    const own = !(D.device && D.device() !== 'own');   /* 0.35: one sentence about keeping, the same wherever work is saved */
    const next = sr && sr.r < GAP.length ? (own ? 'It comes back on ' + D.fmt(D.parseD(sr.n)) + '.' : 'Available in this tab only, because this device is not keeping work. Suggested review on ' + D.fmt(D.parseD(sr.n)) + '.')
      : (own ? 'You have revisited it four times, so it will not come back unless you log it again.' : 'Available in this tab only, because this device is not keeping work.');
    return '<p class="small" style="margin:10px 0 6px"><b>Logged ' + (mine.length === 1 ? 'once' : mine.length + ' times') + '</b>, last on ' + esc(D.fmt(D.parseD(last.d))) + '. ' + next + '</p>' +
      '<div class="logline" id="lpLine">' + esc(logLine(e, last.set, D.parseD(last.d), last)) + '</div><div class="row" style="margin-top:8px"><button type="button" class="small" id="lpCopy">Copy a draft for my logbook</button><a class="btn small" href="#log">See my log</a>' + (sr && sr.r < GAP.length ? '<button type="button" class="small" id="lpIcs" data-d="' + esc(sr.n) + '">A plain reminder for my calendar</button>' : '') + '</div><p class="small muted" style="margin:8px 0 0">' + (sr && sr.r < GAP.length ? 'The calendar reminder says only "Review time" and the date: no topic, no patient and no name. ' : '') + 'A draft. Change it to say what you read and whom you discussed it with. Your guide signs your logbook, not this toolkit.</p>';
  }
  function openLoop(e, test, keep) {
    if (!e) return;
    cur = e; testMode = !!test;
    const syl = D.syl.all();
    const cs = e.cs ? X.cases.find((c) => c.id === e.cs) : null;
    const kits = e.kits.map(sem).filter(Boolean);
    const cards = e.viva.map((i) => C.VIVA[i]).filter(Boolean);
    /* PG 0.30: only kit questions that fit this topic, and none that repeats an answer card */
    const KW = (C.KW || {})[e.id], fits = (s) => !KW || KW.some((k) => (' ' + String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ')).indexOf(' ' + k) >= 0);
    const cw = (s) => String(s).toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3);
    const same = (a, b) => { const A = cw(a), B = cw(b); if (!A.length || !B.length) return false; return A.filter((w) => B.indexOf(w) >= 0).length / Math.min(A.length, B.length) >= 0.6; };
    const kitV = []; kits.forEach((s) => s.v.forEach((q) => { if (fits(q) && !cards.some((c) => same(c[1], q)) && kitV.indexOf(q) < 0) kitV.push(q); }));
    const asks = []; if (cs) cs.d.forEach((q) => asks.push(q)); kits.forEach((s) => s.q.forEach((q) => { if (fits(q)) asks.push(q); }));
    const kitsF = KW ? kits.map((s, i) => [Object.assign({}, s, { o: s.o.filter(fits), v: s.v.filter(fits), q: s.q.filter(fits) }), i]).sort((a, b) => (b[0].o.length + b[0].v.length + b[0].q.length) - (a[0].o.length + a[0].v.length + a[0].q.length) || a[1] - b[1]).map((x) => x[0]) : kits;
    const objs = []; kitsF.forEach((s) => s.o.forEach((x) => { if (objs.indexOf(x) < 0) objs.push(x); }));
    const phs = e.ph.map((i) => [i, C.PH[i]]).filter((x) => x[1]);
    const rc = e.rc ? C.RC.find((r) => r.id === e.rc) : null;
    const n = cnt(e.id);
    let one;
    if (phs.length) {
      const pi = phs[0][0], p = phs[0][1];
      one = '<h4>1. Tell it apart: ' + esc(p.a.toLowerCase()) + ' or ' + esc(p.b.toLowerCase()) + '?</h4><ul class="tell">' + p.tell.slice(0, 2).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
        '<p class="small" style="margin:6px 0 0"><b>Ask the patient:</b> ' + esc(p.ask[0]) + '</p><p class="small" style="margin:4px 0 0"><a href="cases.html#phenomenology:' + pi + '">Test yourself on this pair</a>' +
        (phs.length > 1 ? '. Also: ' + phs.slice(1).map((x) => '<a href="cases.html#phenomenology:' + x[0] + '">' + esc(x[1].a.toLowerCase() + ' or ' + x[1].b.toLowerCase()) + '</a>').join(', ') : '') + '</p>';
    } else if (cs) one = '<h4>1. What a good work-up has</h4><p style="margin:0">' + esc(cs.b) + '.</p><p class="small muted" style="margin:6px 0 0">The hard part: ' + esc(cs.f.charAt(0).toLowerCase() + cs.f.slice(1)) + '.</p>';
    else if (KW ? objs.length : kits.length) one = '<h4>1. Check that you can</h4><ul class="tell">' + (KW ? objs : kits[0].o).slice(0, 2).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    else one = '<h4>1. Name it</h4><p style="margin:0">Say in one sentence what you saw and what you were unsure about. That sentence is your question for step 3.</p>';
    let two = '<h4>2. Answer aloud, then check</h4>';
    if (cards.length) two += cards.slice(0, 4).map((v) => '<details class="vq"><summary>' + esc(v[1]) + '</summary>' + D.kp(v[2], true) + '</details>').join('') + (kitV.length ? '<p class="small muted" style="margin:8px 0 0">Then, from the kit: ' + esc(kitV[n % kitV.length]) + '</p>' : '');
    else if (kitV.length) two += '<ol class="tell">' + kitV.slice(0, 3).map((q) => '<li>' + esc(q) + '</li>').join('') + '</ol><p class="small muted" style="margin:6px 0 0">There are no answer cards for this topic yet. Check yourself against the reading.</p>';
    else two += '<p class="muted" style="margin:0">There are no questions for this topic yet, so this step is a reading task: open the kit under "Read next", read its outcomes, and write the one question you would want answered in step 3.</p>';
    const ask = asks.length ? asks[n % asks.length] : '';
    const nowT = (C.NOW || {})[e.id];
    const nowBox = nowT ? '<div class="note warn nowfirst" role="note"><p style="margin:0"><b>If this is happening now, act today.</b> ' + esc(nowT) + ' What follows on this page is for learning afterwards.</p></div>' : '';
    const three = '<h4>' + (nowT ? '3. To discuss once the person is safe' : '3. Ask tomorrow') + '</h4>' + (ask ? '<p style="margin:0 0 8px">' + esc(ask) + '</p><button type="button" class="small" id="lpAsk" data-q="' + esc(ask) + '">Add to my questions</button>' : '<p class="muted" style="margin:0 0 8px">What is the one thing you would ask your consultant about this patient?</p><a class="btn small" href="#debrief">Write it in the debrief</a>');
    const lv = D.learn.level(e.id);
    const lo = { t: e.t, kits: kitsF, cards: cards, pairs: phs, clinical: true, g: e.g };
    const rvTop = D.rvLine ? D.rvLine('enc', 'Check anything you will act on with your consultant.') : '';
    const body = nowBox + rvTop + (lv === 's' ? D.learn.support(lo) : (lv === 'x' ? D.learn.challenge(lo) : one + two + three));
    const whyBox = whyNext ? D.learn.whyHTML({ t: e.t, kit: e.kits[0] || '', ph: e.ph.length ? e.ph[0] : '', rc: e.rc, src: 'seen' }) : ''; whyNext = false;
    const testBar = testMode ? '<div class="due" style="margin-top:0"><b>You logged this ' + (n ? 'on ' + esc(D.fmt(D.parseD(SEEN.filter((x) => x.e === e.id).slice(-1)[0].d))) : 'earlier') + '.</b> Answer the questions in step 2 aloud before you open them.<div class="row" style="margin-top:8px"><button type="button" class="primary small" id="lpKnew">I could answer them</button><button type="button" class="small" id="lpNot">Not yet</button></div></div>' : '';
    const kitList = kits.map((s) => '<li><a href="academics.html#' + s.id + '">' + esc(s.t) + '</a> ' + (syl[s.id] ? '<span class="badge ok">' + D.syl.LABEL[syl[s.id].st] + '</span>' : '<button type="button" class="link" data-read="' + s.id + '">Mark as read</button>') + '<div class="small muted">Read: ' + esc(s.r) + '</div></li>').join('');
    const more = [];
    if (rc) more.push('<li><a href="cases.html#reasoning:' + rc.id + '">Reasoning case: ' + esc(rc.t) + '</a><div class="small muted">A staged case built around one thinking error: ' + esc(rc.bias.toLowerCase()) + '.</div></li>');
    if (cs) more.push('<li><a href="academics.html#' + cs.id + '">Case conference guide: ' + esc(cs.t) + '</a><div class="small muted">Present this patient, without identifiers, at your next case conference.</div></li>');
    if (e.post && PN[e.post]) more.push('<li><a href="postings.html#' + e.post + '">Posting guide: ' + esc(PN[e.post]) + '</a></li>');
    more.push('<li><a href="cases.html#record">Write the case up in Case Studio</a></li>');
    const exam = (KW ? kits.filter((s) => fits(s.e)) : kits).slice(0, 2).map((s) => '<li>' + esc(s.e) + ' <a class="small" href="atlas.html#writing:' + encodeURIComponent(s.e) + '">Practise against the clock</a></li>').join('');
    $('loop').innerHTML =
      '<div class="loophead"><div><div class="small muted">' + esc((C.GROUPS.find((g) => g[0] === e.g) || ['', 'Your own topic'])[1]) + '</div><h2>' + esc(e.t) + '</h2></div><button type="button" class="small" id="lpBack">Choose another topic</button></div>' +
      testBar + whyBox +
      '<div class="grid2" style="align-items:start;margin-top:12px"><div class="stack">' +
      '<div class="five"><h3>Now <span class="clock">about 5 min</span></h3><div class="lvlrow noprint"><span class="small muted">How hard should this be?</span>' + D.learn.levelBar(e.id) + '</div>' + body +
      '<div class="row" style="margin-top:18px;align-items:flex-end;border-top:1px dashed var(--line);padding-top:14px"><div class="field" style="margin:0;min-width:170px;flex:1"><label for="lpSet">Where did you see it?</label><select id="lpSet"><option value="">Choose</option>' + SETS.map((s) => '<option>' + esc(s) + '</option>').join('') + '</select></div><div class="field" style="margin:0;min-width:170px;flex:1"><label for="lpRole">What did you do?</label><select id="lpRole"><option value="">Not stated</option>' + ROLES.map((s) => '<option>' + esc(s) + '</option>').join('') + '</select></div><div class="field" style="margin:0;min-width:150px;flex:1"><label for="lpDate">When?</label><input id="lpDate" type="date" value="' + iso0 + '" max="' + iso0 + '"></div><button type="button" class="primary" id="lpLog">Log it</button></div><p id="lpMsg" class="small" role="status" aria-live="polite" style="margin:6px 0 0"></p>' +
      '<div id="lpState">' + stateHTML(e) + '</div><p class="small muted" style="margin:10px 0 0">The topic only. No names, numbers or details that could identify a patient.</p></div>' +
      '</div><div class="stack">' +
      '<div class="panel"><h3 style="margin-top:0">When you have twenty minutes <span class="clock">about 20 min</span></h3>' + (kitList ? '<ul>' + kitList + '</ul>' : '<p class="muted">No kit matches this topic closely. <button type="button" class="link" id="lpSearch">Search the toolkit</button></p>') + '<h4 style="margin:14px 0 4px">Take it further</h4><ul>' + more.join('') + '</ul></div>' +
      (exam || (cs && cs.x) ? '<div class="panel"><h3 style="margin-top:0">For the exam</h3>' + (exam ? '<ul>' + exam + '</ul><p class="small muted">Practice questions in university style, not taken from a past paper.</p>' : '') + (cs && cs.x ? '<p style="margin-bottom:0"><b>Examiners look for:</b> ' + esc(cs.x) + '</p>' : '') + '</div>' : '') +
      '</div></div>' + D.stamp('enc', 'Seen today: ' + e.t);
    $('pickBox').hidden = true; $('dueBox').hidden = true; $('loop').hidden = false;
    const std50 = !!(window.DWW_CLIN && window.DWW_CLIN.ENC.some((x) => x.id === e.id)) && /^[a-z0-9_-]{1,40}$/i.test(String(e.id));   /* 0.50: a topic from the toolkit's own list stays in the address, so a reload or a saved place opens it again. A topic you typed never goes there. */
    const hash36 = '#today' + (std50 ? ':' + e.id : '') + (D.learn.askedName && D.learn.askedName() ? ':' + D.learn.askedName() : '');   /* 0.36: the view asked for stays in the address, so a reload keeps it */
    if ((location.hash || std50) && location.hash !== hash36) { try { history.replaceState(null, '', hash36); } catch (er) { location.hash = hash36; } const sh = $('today'); if (sh && sh.hidden) { ['today', 'debrief', 'log', 'restart', 'first'].forEach((n) => { $(n).hidden = n !== 'today'; }); document.querySelectorAll('#tabs a').forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#today'))); } }
    if (!keep) window.scrollTo({ top: Math.max(0, $('loop').getBoundingClientRect().top + window.scrollY - 90), behavior: 'auto' });
  }
  function closeLoop() { cur = null; try { if (/^#today:/.test(location.hash)) history.replaceState(null, '', '#today' + (D.learn.askedName && D.learn.askedName() ? ':' + D.learn.askedName() : '')); } catch (x50) {} $('loop').hidden = true; $('loop').innerHTML = ''; $('pickBox').hidden = false; $('dueBox').hidden = false; $('deskQ').value = ''; renderPick(); renderDue(); }
  function logSeen(e, set, role, when) {
    /* 0.34: nothing is put right in silence. A date still to come, or no setting, stops the entry and says why; the date typed stays in its box. */
    const say = (m, id) => { const p = $('lpMsg'); if (p) p.textContent = m; ['lpDate', 'lpSet'].forEach((k) => { const el = $(k); if (el) { if (k === id) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); } }); if (m) D.toast(m); };
    if (when && /^\d{4}-\d\d-\d\d$/.test(when) && when > iso0) { say('That date has not come yet, so nothing was logged. Log what you have already seen: choose today or an earlier day.', 'lpDate'); return false; }
    if (!set) { say('Choose where you saw it. A case conference or teaching session is kept apart from clinical work.', 'lpSet'); return false; }
    say('', '');
    const d = when && /^\d{4}-\d\d-\d\d$/.test(when) ? when : iso0;
    if (SEEN.some((x) => x.e === e.id && x.d === d && x.set === set)) { D.toast('Already logged for that day'); return; }
    const x = { id: 'n' + Date.now().toString(36), e: e.id, t: e.t, d: d, set: set }; if (role) x.role = role; if (d !== iso0) x.ad = iso0;   // ad: the day it was typed in, kept when that is later than the day it happened
    SEEN.push(x);
    if (!SR[e.id] || SR[e.id].r >= GAP.length) SR[e.id] = { r: 0, n: D.iso(D.addDays(t0, GAP[0])) };
    save(); D.toast(D.device() === 'own' ? 'Logged. It comes back in three days.' : 'Logged for now. This device is not set to keep your work, so it goes when you close the tab.');
  }
  function review(e, knew) {
    const o = SR[e.id] || { r: 0 };
    if (knew) {
      o.r = Math.min(GAP.length, (o.r || 0) + 1); o.n = D.iso(D.addDays(t0, GAP[Math.min(o.r, GAP.length - 1)]));
      const faded = D.learn.level(e.id) === 's'; if (faded) D.learn.setLevel(e.id, 'c');   // support steps back once the questions are answered unaided
      D.toast(faded ? 'You answered without help, so this topic is back on Core.' : (o.r >= GAP.length ? 'Done. This one has stuck.' : 'Good. It comes back ' + GAPTXT[o.r] + '.'));
    }
    else { o.n = D.iso(D.addDays(t0, 2)); o.m = (o.m || 0) + 1; whyNext = true; D.toast('It comes back in two days.'); }
    SR[e.id] = o; save(); testMode = false; openLoop(e);
  }
  $('loop').addEventListener('click', (ev) => {
    const t = ev.target; if (!cur) return;
    if (t.id === 'lpBack') { closeLoop(); window.scrollTo({ top: 0 }); return; }
    if (t.id === 'lpLog') { logSeen(cur, $('lpSet').value, $('lpRole').value, $('lpDate').value); $('lpState').innerHTML = stateHTML(cur); return; }
    if (t.id === 'lpCopy') { D.copy($('lpLine').textContent); return; }
    if (t.id === 'lpIcs') { const dd = D.parseD(t.dataset.d); D.saveFile('Review reminder.ics', D.ics([{ uid: 'review' + t.dataset.d, date: dd, title: 'Review time' }], 'Review'), 'text/calendar'); return; }
    if (t.id === 'lpKnew') { review(cur, true); return; }
    if (t.id === 'lpNot') { review(cur, false); return; }
    if (t.id === 'lpSearch') { D.openSearch(); return; }
    if (t.id === 'lpAsk') { DB.push({ id: 'q' + Date.now().toString(36), d: iso0, q: t.dataset.q, act: '', st: 'open', ask: true, from: cur.t, fromId: cur.id }); D.store.set('debrief', DB); t.disabled = true; t.textContent = 'Added to my questions'; D.toast('Added. Find it under the debrief.'); return; }
    const lb = t.closest('[data-lvl]'); if (lb) { D.learn.setLevel(lb.dataset.id, lb.dataset.lvl); const y = window.scrollY; openLoop(cur, testMode, true); window.scrollTo(0, y); return; }
    const r = t.closest('[data-read]'); if (r) { D.syl.set(r.dataset.read, 'read'); const b = document.createElement('span'); b.className = 'badge ok'; b.textContent = 'Read'; r.replaceWith(b); D.toast('Marked as read on your syllabus map'); }
  });

  /* ====================== the two-question debrief ====================== */
  const STOP34 = ['what', 'when', 'where', 'which', 'with', 'from', 'that', 'this', 'does', 'have', 'should', 'would', 'could', 'tell', 'apart', 'distinguish', 'differ', 'between', 'after', 'before', 'about', 'patient', 'person', 'child', 'adult', 'woman', 'what\'s', 'they', 'them', 'their', 'there', 'were', 'been', 'into', 'your', 'mine', 'much', 'many', 'most', 'some', 'than', 'then', 'will', 'want', 'need', 'make', 'give', 'take', 'know', 'mean', 'means'];
  function qItem(x) {
    const tk = words(x.q).map(stem).filter((w) => w.length > 3 && STOP34.indexOf(w) < 0);
    const hayOf = (e) => (e.t + ' ' + ((C.SYN || {})[e.id] || []).join(' ')).toLowerCase();
    const encs = [];
    const origin = x.fromId ? C.ENC.find((e) => e.id === x.fromId) : (x.from ? C.ENC.find((e) => e.t === x.from) : null);
    if (origin) encs.push(origin);
    tk.forEach((w) => { if (encs.length >= 3) return; const hit = C.ENC.find((e) => encs.indexOf(e) < 0 && starts(hayOf(e), w)); if (hit && !encs.some((e) => starts(hayOf(e), w))) encs.push(hit); });
    const kits = kitMatch(x.q, 3).filter((s) => !origin || origin.kits.indexOf(s.id) < 0).slice(0, origin ? 2 : 3);
    const look = encs.map((e) => '<a href="#today:' + e.id + '">' + esc(e.t) + ' loop</a>').concat(kits.map((s) => '<a href="academics.html#' + s.id + '">' + esc(s.t) + '</a>'));
    if (x.st !== 'done' && look.length) { look.splice(3); look.push('<button type="button" class="link" data-dbsearch="1">These are the closest matches. Search for something else</button>'); }
    if (x.st === 'done') return '<li class="done"><div class="qd">' + esc(D.fmt(D.parseD(x.d))) + (x.from ? ' · from ' + esc(x.from) : '') + '</div><div class="qq">' + esc(x.q) + '</div>' + (x.ans ? '<div class="qans">' + esc(x.ans) + '</div>' : '') + '<div class="row"><button type="button" class="small" data-reopen="' + x.id + '">Reopen</button><button type="button" class="small" data-qdel="' + x.id + '">Remove</button></div></li>';
    return '<li><div class="qd">' + esc(D.fmt(D.parseD(x.d))) + (x.from ? ' · from ' + esc(x.from) : '') + (x.ask ? ' · <span class="badge uni">To ask</span>' : '') + '</div><div class="qq">' + esc(x.q) + '</div>' +
      (look.length ? '<p class="small" style="margin:0 0 8px"><b>Where to look:</b> ' + look.slice(0, 4).join(' · ') + '</p>' : '<p class="small muted" style="margin:0 0 8px">No kit matches closely. Take this one to your consultant or a Batch Circle.</p>') +
      '<div class="row"><button type="button" class="small primary" data-ans="' + x.id + '">I found the answer</button><button type="button" class="small" data-toask="' + x.id + '" aria-pressed="' + (!!x.ask) + '">' + (x.ask ? 'Marked to ask' : 'Ask my consultant') + '</button><button type="button" class="small" data-qdel="' + x.id + '">Remove</button></div><div data-ansbox="' + x.id + '"></div></li>';
  }
  function dbRender() {
    const open = DB.filter((x) => x.q && x.st !== 'done'), done = DB.filter((x) => x.q && x.st === 'done');
    $('dbCount').textContent = open.length ? '(' + open.length + ')' : '';
    $('dbOpen').innerHTML = open.length ? open.slice().reverse().map(qItem).join('') : '<li class="muted" style="border-style:dashed">Nothing open. A question you save stays here until you close it.</li>';
    $('dbDone').innerHTML = done.length ? '<details style="margin-top:6px"><summary>Answered (' + done.length + ')</summary><div><ul class="qa">' + done.slice().reverse().map(qItem).join('') + '</ul></div></details>' : '';
    const last = DB.slice().reverse().find((x) => x.act && x.d < iso0 && x.actDone === undefined);
    $('dbLast').innerHTML = last ? '<div class="note" style="margin-top:10px"><p style="margin:0 0 8px">On ' + esc(D.fmt(D.parseD(last.d))) + ' you said you would: <b>' + esc(last.act) + '</b></p><div class="row"><button type="button" class="small" data-act="' + last.id + '" data-v="1">I did</button><button type="button" class="small" data-act="' + last.id + '" data-v="0">Not yet</button></div></div>' : '';
  }
  $('dbForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('dbQ').value.trim(), a = $('dbA').value.trim();
    if (!q && !a) { $('dbMsg').textContent = 'Write at least one of the two.'; $('dbQ').focus(); return; }
    DB.push({ id: 'q' + Date.now().toString(36), d: iso0, q: q, act: a, st: 'open' });
    if (!D.kept50('debrief', DB, { near: $('dbMsg'), retry: () => $('dbForm').querySelector('[type=submit]').click(), text: () => [q, a].filter(Boolean).join('\n') })) { DB.pop(); $('dbMsg').textContent = ''; return; }
    $('dbQ').value = ''; $('dbA').value = ''; $('dbMsg').textContent = D.saved50() + (q ? ' Your question is on the list below, with places to look.' : '') + (a ? (D.device() === 'own' ? ' Tomorrow this page will ask how it went.' : ' This device is not set to keep your work, so this will be gone when you close the tab: say it to a colleague or write it on paper if you want to come back to it.') : '');
    dbRender(); D.toast(D.saved50());
  });
  /* 0.50: a change that the device refuses leaves the screen as it is (an answer being typed stays), says so, and the list in memory goes back to the saved one */
  const dbKeep = () => { if (D.kept50('debrief', DB, { near: $('dbMsg'), change: true })) return true; DB = get('debrief', []); return false; };
  $('debrief').addEventListener('click', (e) => {
    const t = e.target, find = (id) => DB.find((x) => x.id === id);
    if (t.closest('[data-dbsearch]')) { D.openSearch(); return; }
    const act = t.closest('[data-act]'); if (act) { const x = find(act.dataset.act); if (x) { x.actDone = act.dataset.v === '1'; if (!dbKeep()) return; dbRender(); D.toast(x.actDone ? 'Good' : 'Noted. Try again tomorrow.'); } return; }
    const an = t.closest('[data-ans]'); if (an) { const box = document.querySelector('[data-ansbox="' + an.dataset.ans + '"]'); box.innerHTML = '<div class="field" style="margin:10px 0 8px"><label for="ansT">The answer, in a line or two<span class="hint">In your own words. Add where you found it.</span></label><textarea id="ansT" style="min-height:70px"></textarea></div><button type="button" class="small primary" data-anssave="' + an.dataset.ans + '">Save and close the question</button>'; $('ansT').focus(); return; }
    const sv = t.closest('[data-anssave]'); if (sv) { const x = find(sv.dataset.anssave); if (x) { x.ans = $('ansT').value.trim(); x.st = 'done'; x.ad = iso0; if (!dbKeep()) return; dbRender(); D.toast('Closed. It is in your questions and answers file.'); } return; }
    const ta = t.closest('[data-toask]'); if (ta) { const x = find(ta.dataset.toask); if (x) { x.ask = !x.ask; if (!dbKeep()) return; dbRender(); } return; }
    const ro = t.closest('[data-reopen]'); if (ro) { const x = find(ro.dataset.reopen); if (x) { x.st = 'open'; if (!dbKeep()) return; dbRender(); } return; }
    const del = t.closest('[data-qdel]'); if (del) { DB = DB.filter((x) => x.id !== del.dataset.qdel); if (!dbKeep()) return; dbRender(); return; }
    if (t.id === 'dbCopy') { const open = DB.filter((x) => x.q && x.st !== 'done'); if (!open.length) { D.toast('No open questions'); return; } const ask = open.filter((x) => x.ask); D.copy(['Questions to ask', ''].concat((ask.length ? ask : open).map((x, i) => (i + 1) + '. ' + x.q)).join('\n')); return; }
    if (t.id === 'dbWord') {
      const qs = DB.filter((x) => x.q); if (!qs.length) { D.toast('Nothing saved yet'); return; }
      const done = qs.filter((x) => x.st === 'done'), open = qs.filter((x) => x.st !== 'done'), acts = DB.filter((x) => x.act);
      const b = [{ h: 1, t: 'My questions and answers' }, { p: (P && P.name ? P.name + '. ' : '') + 'Collected during residency with the Department Without Walls toolkit. Saved on ' + D.fmt(t0) + '.' }];
      if (done.length) { b.push({ h: 2, t: 'Answered' }); done.forEach((x) => { b.push({ p: D.fmt(D.parseD(x.d)) + ': ' + x.q }); b.push({ li: x.ans || 'Closed without a written answer.' }); }); }
      if (open.length) { b.push({ h: 2, t: 'Still open' }); open.forEach((x) => b.push({ li: D.fmt(D.parseD(x.d)) + ': ' + x.q })); }
      if (acts.length) { b.push({ h: 2, t: 'What I decided to do differently' }); acts.forEach((x) => b.push({ li: D.fmt(D.parseD(x.d)) + ': ' + x.act + (x.actDone === true ? ' (done)' : '') })); }
      D.saveFile('My questions and answers.docx', D.docx(b), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    }
  });

  /* ====================== the log ====================== */
  function lgRows() {
    const ids = []; SEEN.forEach((x) => { if (ids.indexOf(x.e) < 0) ids.push(x.e); });
    return ids.map((id) => { const list = SEEN.filter((x) => x.e === id); const last = list.map((x) => x.d).sort().pop(); const sr = SR[id]; return { id: id, e: encOf(id), n: list.length, last: last, sets: Array.from(new Set(list.map((x) => x.set))), roles: Array.from(new Set(list.map((x) => x.role).filter(Boolean))), lateN: list.filter((x) => x.ad && x.ad !== x.d).length, next: sr && sr.r < GAP.length ? sr.n : '' }; }).filter((r) => r.e).sort((a, b) => (a.last < b.last ? 1 : -1));
  }
  function lgRender() {
    const rows = lgRows();
    const std = rows.filter((r) => !r.e.own).length;
    const mon = SEEN.filter((x) => D.parseD(x.d) >= D.addDays(t0, -30)).length;
    const due = dueIds().length;
    $('lgTiles').innerHTML = '<div class="tile"><div class="n">' + std + '<small style="font-size:.5em;color:var(--muted)"> of ' + C.ENC.length + '</small></div><div class="l">common presentations logged</div></div>' +
      '<div class="tile"><div class="n">' + mon + '</div><div class="l">entries in the last 30 days</div></div>' +
      '<div class="tile"><div class="n">' + due + '</div><div class="l">due to revisit today</div>' + (due ? '<a href="#today">Test yourself</a>' : '') + '</div>';
    document.querySelector('#lgTable tbody').innerHTML = rows.length ? rows.map((r) => '<tr><td data-l="Topic"><button type="button" class="link" data-open="' + esc(r.id) + '" style="text-align:left">' + esc(r.e.t) + '</button><div class="small muted">' + esc(r.sets.join(', ')) + (r.roles.length ? '. ' + esc(r.roles.join(', ')) : '') + (r.lateN ? '. ' + r.lateN + ' entered later' : '') + '</div></td><td class="num" data-l="Times">' + r.n + '</td><td data-l="Last seen">' + esc(D.fmt(D.parseD(r.last))) + '</td><td data-l="Comes back">' + (r.next ? esc(D.fmt(D.parseD(r.next))) : 'Finished') + '</td><td><button type="button" class="small" data-rm="' + esc(r.id) + '">Remove last entry</button></td></tr>').join('') : '<tr><td colspan="5" class="muted">Nothing logged yet. Start on the Seen today tab.</td></tr>';
    const have = rows.map((r) => r.id);
    $('lgGaps').innerHTML = C.GROUPS.map(([k, n]) => { const miss = C.ENC.filter((e) => e.g === k && have.indexOf(e.id) < 0); return miss.length ? '<div><h3>' + esc(n) + ' <span style="font-weight:500">(' + miss.length + ')</span></h3><div class="chips">' + miss.map((e) => '<button type="button" data-open="' + e.id + '">' + esc(e.t) + '</button>').join('') + '</div></div>' : ''; }).join('') || '<p class="muted">You have logged every presentation on the list.</p>';
  }
  const lgText = () => ['Clinical learning log', (P && P.name ? P.name + ', ' : '') + 'to ' + D.fmt(t0), ''].concat(SEEN.slice().sort((a, b) => (a.d < b.d ? -1 : 1)).map((x) => D.fmt(D.parseD(x.d)) + late(x) + ' | ' + x.set + (x.role ? ' | ' + x.role : '') + ' | ' + x.t)).join('\n');
  $('log').addEventListener('click', (e) => {
    const t = e.target;
    const o = t.closest('[data-open]'); if (o) { location.hash = '#today'; setTimeout(() => openLoop(encOf(o.dataset.open)), 30); return; }
    const rm = t.closest('[data-rm]'); if (rm) { const id = rm.dataset.rm; let idx = -1; SEEN.forEach((x, i) => { if (x.e === id) idx = i; }); if (idx >= 0) SEEN.splice(idx, 1); if (!SEEN.some((x) => x.e === id)) delete SR[id]; save(); lgRender(); return; }
    if (!SEEN.length && /^lg(Word|Csv|Copy)$/.test(t.id)) { D.toast('Nothing logged yet'); return; }
    if (t.id === 'lgCopy') D.copy(lgText());
    if (t.id === 'lgCsv') D.saveFile('Clinical learning log.csv', D.toCSV([['date', 'entered on', 'setting', 'what I did', 'topic', 'group']].concat(SEEN.map((x) => { const en = encOf(x.e); return [x.d, x.ad || x.d, x.set, x.role || '', x.t, en && !en.own ? (C.GROUPS.find((g) => g[0] === en.g) || ['', ''])[1] : 'Own topic']; }))), 'text/csv');
    if (t.id === 'lgWord') { const rows = lgRows(); D.saveFile('Clinical learning log.docx', D.docx([{ h: 1, t: 'Clinical learning log' }, { p: (P && P.name ? P.name + '. ' : '') + 'Topics met in clinical work or in teaching, the setting beside each, and followed up with the Department Without Walls toolkit. Self-reported. Saved on ' + D.fmt(t0) + '.' }, { h: 2, t: 'By topic' }].concat(rows.map((r) => ({ li: r.e.t + ': ' + (r.n === 1 ? 'once' : r.n + ' times') + ', last on ' + D.fmt(D.parseD(r.last)) + ' (' + r.sets.join(', ') + (r.roles.length ? '; ' + r.roles.join(', ') : '') + (r.lateN ? '; ' + r.lateN + ' entered later' : '') + ')' })), [{ h: 2, t: 'By date' }], SEEN.slice().sort((a, b) => (a.d < b.d ? -1 : 1)).map((x) => ({ li: D.fmt(D.parseD(x.d)) + ' | ' + x.set + ' | ' + x.t })))), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'); }
  });

  /* ====================== start again ====================== */
  let RS = get('restart', null);   // { k, start, done: { step: date }, paused, review }
  const rsSave = () => { if (RS) D.store.set('restart', RS); else D.store.del('restart'); };
  function rsRender() {
    $('rsSay').innerHTML = D.learn.RESTART.map((r) => '<button type="button" data-rs="' + r[0] + '" aria-pressed="' + (!!RS && RS.k === r[0]) + '">' + esc(r[1]) + '</button>').join('');
    if (!RS) { $('rsPlan').innerHTML = ''; return; }
    const plan = D.learn.restartPlan(RS.k); if (!plan) { RS = null; rsSave(); $('rsPlan').innerHTML = ''; return; }
    const steps = plan[2], n = steps.filter((_, i) => RS.done && RS.done[i]).length, day = D.days(D.parseD(RS.start), t0) + 1;
    const list = '<ul class="ticks">' + steps.map((s, i) => '<li class="' + (RS.done[i] ? 'done' : '') + '"><input type="checkbox" id="rs' + i + '" data-rsi="' + i + '"' + (RS.done[i] ? ' checked' : '') + '><label for="rs' + i + '" style="font-weight:400;margin:0"><span>' + esc(s[0]) + (/[.?!]$/.test(s[0]) ? '' : '.') + '</span></label>' + (s[1] ? ' <a class="small" href="' + s[1] + '">Open</a>' : '') + '</li>').join('') + '</ul>';
    let foot;
    if (RS.review === 'better') foot = '<p style="margin:12px 0 8px"><b>Good.</b> Keep whatever worked. Take another line for next week if one fits, or go back to Seen today.</p><div class="row"><button type="button" class="small primary" data-rsact="again">Another week of this</button><button type="button" class="small" data-rsact="clear">I am done with this for now</button></div>';
    else if (RS.review === 'same') foot = '<p style="margin:12px 0 8px"><b>Then make the week smaller.</b> Repeat it with only the first two steps, and talk it through with one person this week. The <a href="academics.html#openclinic">Open Clinic</a> and a <a href="academics.html#circles">Batch Circle</a> are also places to ask.</p><div class="row"><button type="button" class="small primary" data-rsact="again">Repeat the week</button><button type="button" class="small" data-rsact="clear">Choose a different line</button></div>';
    else if (RS.review === 'harder') foot = '<p style="margin:12px 0 8px"><b>Thank you for saying so.</b> Please talk to someone this week: your mentor, your guide or your HOD. You do not need a solution first; "this has got harder" is enough. If you are having thoughts of suicide, speak to a consultant you trust or call Tele MANAS on <a href="tel:14416">14416</a> today. If you might act on them, call <a href="tel:112">112</a> or go to the nearest emergency department now.</p><div class="row"><button type="button" class="small" data-rsact="again">Try a lighter week</button><button type="button" class="small" data-rsact="clear">Close this plan</button></div>';
    else if (RS.paused) foot = '<p class="muted" style="margin:12px 0 8px">Paused. It will wait for you.</p><div class="row"><button type="button" class="small primary" data-rsact="resume">Resume</button><button type="button" class="small" data-rsact="clear">Close this plan</button></div>';
    else if (day >= 7 || n === steps.length) foot = '<p style="margin:12px 0 8px"><b>How did the week go?</b></p><div class="row"><button type="button" class="small" data-rsrev="better">Better</button><button type="button" class="small" data-rsrev="same">About the same</button><button type="button" class="small" data-rsrev="harder">Harder</button></div>';
    else foot = '<p class="small muted" style="margin:12px 0 8px">Day ' + day + ' of 7. You can change this plan, pause it, or ask a person for help at any point.</p><div class="row"><button type="button" class="small" data-rsact="pause">Pause</button><button type="button" class="small" data-rsact="clear">Choose a different line</button></div>';
    $('rsPlan').innerHTML = '<div class="weekplan"><h3>Your week: five steps</h3><p class="muted" style="margin:0 0 6px">' + esc(plan[1]) + '. This week is not for the whole syllabus. It is for these five things. ' + n + ' of ' + steps.length + ' done.</p>' + list + foot + '</div>';
  }
  $('restart').addEventListener('click', (e) => {
    const t = e.target, s = t.closest('[data-rs]');
    if (s) { if (RS && RS.k === s.dataset.rs) return; RS = { k: s.dataset.rs, start: iso0, done: {} }; rsSave(); rsRender(); $('rsPlan').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
    const a = t.closest('[data-rsact]');
    if (a) { const v = a.dataset.rsact; if (v === 'clear') RS = null; else if (v === 'pause') RS.paused = true; else if (v === 'resume') { delete RS.paused; RS.start = iso0; } else if (v === 'again') RS = { k: RS.k, start: iso0, done: {} }; rsSave(); rsRender(); return; }
    const r = t.closest('[data-rsrev]'); if (r && RS) { RS.review = r.dataset.rsrev; rsSave(); rsRender(); }
  });
  $('restart').addEventListener('change', (e) => { const c = e.target.closest('[data-rsi]'); if (!c || !RS) return; if (c.checked) RS.done[c.dataset.rsi] = iso0; else delete RS.done[c.dataset.rsi]; rsSave(); rsRender(); const again = $('rs' + c.dataset.rsi); if (again) again.focus(); });

  /* ====================== before your first ====================== */
  const FIRSTS = [
    ['opd', 'Psychiatry OPD', ['The first two minutes: your name, your role, how long you have, and that a senior will also see them', 'The order of the history, from the IPS and IToP format. Carry it on a card until you no longer need it', 'How you will end: what you think so far, what happens next and who they will see', 'What you may not decide alone in your unit: admissions, new drugs, certificates. Ask before the clinic starts'], [['cases.html#record', 'Case record format'], ['cases.html#present', 'Two-minute presentation']], 'Which patients should I see alone, and when do I call you in?'],
    ['night', 'Night duty', ['Whom you call, for what, and their number, written on paper', 'Where things are: the emergency tray, the observation and restraint forms, the duty roster and the admission register', 'The four calls you will get: an agitated patient, a suicide attempt, a confused patient on a medical ward, and withdrawal. Read your unit\'s protocol for each', 'A morning handover of one minute for each patient', 'The rule that keeps patients and you safe: when in doubt about safety or a medical cause, call. Calling is the right decision; if you are ever criticised for a safety call, tell your mentor'], [['cases.html#present', 'First on-call card and SBAR'], ['cases.html#reasoning', 'Three reasoning cases'], ['academics.html#s7', 'Kit: the agitated or violent patient'], ['academics.html#s8', 'Kit: suicide risk']], 'What do you want to be called about, however late it is?'],
    ['round', 'Ward round', ['One line that says who the patient is and why they are here', 'What has changed since yesterday: sleep, food, behaviour, risk, drugs and side effects', 'Today\'s mental state in three findings, not thirty', 'Your plan, offered as a proposal: "I suggest we..."', 'The one question you want answered'], [['cases.html#present', 'Ward round card'], ['cases.html#timer', 'Two-minute timer']], 'How do you like patients presented on your round?'],
    ['ect', 'ECT posting', ['Where ECT fits and for whom, from the kit', 'What the Mental Healthcare Act asks for: consent, capacity and its rules on ECT', 'Your role on the day in your unit, and who does what: psychiatrist, anaesthetist and nurse', 'What you watch for and record afterwards: recovery, orientation and complaints about memory', 'Explaining ECT to a family in plain words'], [['academics.html#s18', 'Kit: electroconvulsive therapy'], ['seen.html#today:ect', 'ECT loop']], 'May I follow one patient from the work-up to the end of the course?'],
    ['grand', 'Grand rounds', ['The single question your case raises, in one sentence', 'The timeline of the illness on one slide', 'A full run against the clock, twice, aloud', 'Ten questions you expect, and the two you fear, each with an answer', 'No identifiers on any slide: no names, dates, places or faces'], [['academics.html#prepare', 'Preparation countdown'], ['academics.html#formats', 'Grand rounds format']], 'What is the one thing the audience should leave with?'],
    ['family', 'A family meeting', ['Agree with your consultant what the meeting is for, and what you may and may not say', 'Ask the patient who should come and what can be shared. Record what they agree to', 'Open by asking what the family already understands, and what worries them most', 'Give information in small pieces, and check after each one', 'End with what happens next, whom to call, and a date'], [['academics.html#s64', 'Kit: family therapy and family interventions']], 'What should the family know by the end, and what should wait?'],
    ['therapy', 'A psychotherapy session', ['Who supervises you, and when you next meet. Do not start without a supervisor', 'The frame: the time, the place, the length, how sessions end, and what happens with lateness and missed sessions', 'Confidentiality and its limits, said aloud in the first session', 'Listening more than you speak. Plan your first question and little else', 'Your notes, and one line of reflection, written the same day'], [['cases.html#therapy', 'Psychotherapy log and formulations'], ['academics.html#s61', 'Kit: supportive psychotherapy']], 'What should I bring to supervision after the first session?'],
    ['cap', 'Child psychiatry posting', ['The developmental history, in order: pregnancy and birth, milestones, school, play and temperament', 'Seeing the parents and the child, together and apart, and whom to see first at which age', 'Getting the school\'s view, with consent', 'Talking with a child: sit low, begin with what they like, and use drawing or play', 'What your unit does when a child discloses abuse. Read the procedure before the posting starts'], [['postings.html#cap', 'Posting guide'], ['academics.html#s37', 'Kit: child development']], 'Which assessments will I do myself, and which will I watch first?'],
    ['thesis', 'Thesis committee meeting', ['Your question in one sentence, and why it matters here', 'Your sample size, with every assumption and its source', 'Why this design, and what it cannot show', 'Consent, risk, and what you will do if a participant is distressed', 'The six questions reviewers ask, each answered aloud once'], [['thesis.html#protocol', 'The six reviewers\' questions'], ['thesis.html#sample-size', 'Sample size'], ['thesis.html#design', 'Design chooser']], 'To your guide: what will this committee press me on?'],
    ['conf', 'Conference presentation', ['One message. If the audience remembers one sentence, which one?', 'Time it aloud twice, and cut until you finish a minute early', 'For a poster, a two-minute walk-through that you can give standing', 'Three questions you expect, and the one you fear', 'No patient identifiers on any slide, including dates and places'], [['academics.html#prepare', 'Preparation countdown']], 'To a senior: will you hear my talk once this week?'],
    ['exam', 'Practical examination', ['The format and timing at your university. Ask last year\'s candidates', 'A long case against the clock, from start to finish, at least four times', 'Your order of presentation, so that you never search for the next heading', 'Saying "I do not know, but I would find out by..." without freezing', 'What you will carry, and the route to the hall'], [['cases.html#timer', 'Long-case timer'], ['cases.html#mock', 'Mock exam rubric'], ['cases.html#viva', 'Viva cards'], ['planner.html#catchup', 'Final 100 days plan']], 'To two teachers: will you examine me on a mock long case?'],
    ['cons', 'Your first post after residency', ['What you now carry that a consultant used to: the final decision, the certificate and the signature', 'What you should still not do alone, and whom you will ask', 'The papers you will sign under: the Mental Healthcare Act forms, disability certificates and medico-legal records', 'A peer group or a senior you will keep calling. Arrange it before you leave', 'A plan for your own learning: one journal, one conference and one new skill each year'], [['academics.html#s17', 'Kit: the Mental Healthcare Act'], ['record.html#portfolio', 'Your portfolio']], 'To your mentor: what do you wish you had known in your first year as a consultant?']
  ];
  let FS = get('firsts', {});
  function fsRender(openK) {
    $('fsList').innerHTML = FIRSTS.map(([k, t, re, take, ask]) => { const st = FS[k] || {}, n = re.filter((_, i) => st[i]).length;
      return '<details data-fk="' + k + '"' + (openK === k ? ' open' : '') + '><summary>' + esc(t) + (n ? ' <span class="badge ' + (n === re.length ? 'ok' : 'sug') + '">' + n + ' of ' + re.length + '</span>' : '') + '</summary><div><h4 style="margin:4px 0 6px">Rehearse</h4><ul class="ticks">' +
        re.map((x, i) => '<li class="' + (st[i] ? 'done' : '') + '"><input type="checkbox" id="fs_' + k + i + '" data-fk="' + k + '" data-fi="' + i + '"' + (st[i] ? ' checked' : '') + '><label for="fs_' + k + i + '" style="font-weight:400;margin:0"><span>' + esc(x) + (/[.?]$/.test(x) ? '' : '.') + '</span></label></li>').join('') + '</ul>' +
        '<h4 style="margin:12px 0 4px">Take with you</h4><ul>' + take.map(([h, l]) => '<li><a href="' + h + '">' + esc(l) + '</a></li>').join('') + '</ul><p class="askq"><b>Ask on the day:</b> ' + esc(ask) + '</p></div></details>'; }).join('');
  }
  $('fsList').addEventListener('change', (e) => { const c = e.target.closest('[data-fi]'); if (!c) return; const k = c.dataset.fk; FS[k] = FS[k] || {}; if (c.checked) FS[k][c.dataset.fi] = true; else delete FS[k][c.dataset.fi]; D.store.set('firsts', FS); c.closest('li').classList.toggle('done', c.checked); });

  /* ====================== no question is too basic ====================== */
  const BASIC = [
    ['I still do not understand the difference between the form of thought and its content', [['academics.html#s3', 'Kit: mental status examination II, in Support view'], ['academics.html#s5', 'Kit: delusions and formal thought disorder'], ['cases.html#phenomenology', 'Phenomenology lab']]],
    ['How do I formulate a case?', [['cases.html#formulation', 'Formulation, step by step'], ['index.html#shelf', 'The IPS and IToP consensus on formulation']]],
    ['How do I present a patient without rambling?', [['cases.html#present', 'Presentation ladder'], ['cases.html#timer', 'Two-minute timer']]],
    ['What exactly does statistical significance mean?', [['academics.html#s71', 'Kit: biostatistics I, in Support view'], ['thesis.html#tests', 'Which statistical test?']]],
    ['How do I begin reading a research paper?', [['academics.html#formats', 'Journal club format and appraisal sheet'], ['academics.html#s36', 'Kit: research methodology']]],
    ['What should I read first, and from which book?', [['academics.html#reading', 'How to study psychiatry']]],
    ['What may I decide on my own on call, and when must I call?', [['#first:night', 'Before your first night duty'], ['cases.html#present', 'First on-call card and SBAR']]],
    ['How should I prepare for psychotherapy supervision?', [['#first:therapy', 'Before your first psychotherapy session'], ['cases.html#therapy', 'Psychotherapy log and formulations']]],
    ['What goes in the logbook, and how much?', [['seen.html', 'Every loop drafts a logbook line'], ['record.html#log', 'Log an activity']]],
    ['How do I choose a thesis topic?', [['thesis.html#feasibility', 'Feasibility check'], ['thesis.html#design', 'Choose a design']]],
    ['What will my examination actually look like?', [['planner.html#details', 'My university: pattern and internal examinations'], ['atlas.html', 'Past Paper Atlas'], ['#first:exam', 'Before your practical examination']]],
    ['How do I ask my guide for more time?', [['#feedback:meet', 'Meeting sheet'], ['practice.html#paperwork', 'A letter for it']]]
  ];
  $('bqList').innerHTML = BASIC.map(([q, links]) => '<details><summary>' + esc(q) + '</summary><div><b>Start here:</b> ' + links.map(([h, l]) => '<a href="' + h + '">' + esc(l) + '</a>').join(' · ') + '</div></details>').join('');

  /* ====================== feedback I was given, and the meeting sheet ====================== */
  const AREAS = [
    ['hist', 'History taking', [['cases.html#record', 'Case record format'], ['#first:opd', 'Rehearse an OPD consultation']]],
    ['mse', 'Mental state examination', [['academics.html#s2', 'The two MSE kits, in Support view'], ['cases.html#phenomenology', 'Phenomenology lab']]],
    ['form', 'Diagnosis and formulation', [['cases.html#formulation', 'Formulation'], ['cases.html#reasoning', 'Reasoning cases']]],
    ['mgmt', 'Management plan', [['#today', 'A loop on the topic'], ['cases.html#viva', 'Viva cards']]],
    ['risk', 'Risk and safety', [['academics.html#s8', 'Kit: suicide risk'], ['academics.html#s7', 'Kit: the agitated or violent patient'], ['cases.html#present', 'On-call cards']]],
    ['pres', 'Presenting a patient', [['cases.html#present', 'Presentation ladder'], ['cases.html#timer', 'Two-minute timer']]],
    ['comm', 'Talking with patients and families', [['#first:family', 'Rehearse a family meeting'], ['#first:therapy', 'Rehearse a therapy session']]],
    ['rec', 'Notes and records', [['cases.html#record', 'Case record format'], ['postings.html', 'Posting guide']]],
    ['acad', 'A seminar or journal club', [['academics.html#prepare', 'Preparation countdown'], ['academics.html#formats', 'Session formats and rubric']]],
    ['thesis', 'Thesis and research', [['thesis.html#stuck', 'Thesis troubleshooting'], ['thesis.html#protocol', 'The six reviewers\' questions']]],
    ['team', 'Working with the team', [['cases.html#present', 'SBAR and handover cards'], ['academics.html#openclinic', 'Open Clinic']]]
  ];
  const NOAREA = ['', 'Area not stated', [['#today', 'A loop on the topic'], ['cases.html#viva', 'Viva cards']]];   /* 0.52: an area nobody named is not filed under History taking */
  const areaOf = (k) => AREAS.find((a) => a[0] === k) || NOAREA;
  const SEEN52 = { seen: 'Direct observation', part: 'Only part of it was seen', told: 'From a discussion, not seen', sim: 'A simulation', none: 'Not enough was seen to comment' };
  const BY52 = { suggest: 'Your teacher suggests:', agreed: 'Agreed with your teacher:', took: 'Suggested by your teacher, and you took it on:', card: 'Next step on the card:' };
  let FB = get('feedback', []);    // { id, d, txt, area, from, obj, rd, st, cd, n, ask }
  const fbSave = () => { if (D.kept50('feedback', FB, { near: $('fbMsg'), change: true })) return true; FB = get('feedback', []); return false; };   /* 0.50: see dbKeep */
  $('fbA').innerHTML = [['', 'Not stated']].concat(AREAS).map((a) => '<option value="' + a[0] + '">' + esc(a[1]) + '</option>').join('');
  /* 0.52: a pasted card is read, shown beside itself, and corrected by the reader before anything is kept */
  let card52 = null;
  const read52 = () => {
    card52 = D.teacherCard ? D.teacherCard($('fbT').value) : null; $('fbRead').hidden = !card52; if (!card52) return;
    $('fbSeen').value = card52.seen; $('fbBy').value = card52.by; $('fbNext').value = card52.next; $('fbWhen').value = card52.when; $('fbDay').value = card52.rd || ''; $('fbDayF').hidden = card52.when !== 'day';
  };
  $('fbT').addEventListener('input', read52);
  $('fbWhen').addEventListener('change', () => { $('fbDayF').hidden = $('fbWhen').value !== 'day'; });
  function fbItem(x) {
    const a = areaOf(x.area), due = !!x.rd && D.parseD(x.rd) <= t0;
    const head = '<div class="qd">' + esc(D.fmt(D.parseD(x.d))) + (x.from ? ' · ' + esc(x.from) : '') + ' · <span class="badge rule">' + esc(a[1]) + '</span>' + (x.seen && SEEN52[x.seen] ? ' <span class="badge">' + SEEN52[x.seen] + '</span>' : '') + (x.ask && x.st !== 'done' ? ' <span class="badge uni">Ask to be watched again</span>' : '') + '</div><div class="qq">' + esc(x.txt) + '</div>' + (x.seen === 'none' ? '<p class="small" style="margin:0 0 8px">This says nothing about how you did. Ask to be watched, and say what you would like them to listen for.</p>' : '') + (x.orig && x.orig !== x.txt ? '<details class="small"><summary>The card, word for word</summary><div style="white-space:pre-wrap">' + esc(x.orig) + '</div></details>' : '');
    if (x.st === 'done') return '<li class="done">' + head + (x.obj ? '<div class="obj"><b>What I did:</b> ' + esc(x.obj) + '</div>' : '') + '<div class="qd" style="margin-bottom:8px">Closed on ' + esc(D.fmt(D.parseD(x.cd))) + (x.n ? ', after ' + (x.n + 1) + ' looks' : '') + '</div><div class="row"><button type="button" class="small" data-fbre="' + x.id + '">Reopen</button><button type="button" class="small" data-fbdel="' + x.id + '">Remove</button></div></li>';
    const practise = '<p class="small" style="margin:0 0 8px"><b>Practise with:</b> ' + a[2].map(([h, l]) => '<a href="' + h + '">' + esc(l) + '</a>').join(' · ') + '</p>';
    if (!x.obj) return '<li>' + head + practise + '<div class="objrow"><div class="field"><label for="ob_' + x.id + '">One thing I will do, from the next patient<span class="hint">To change something, or to repeat what worked. Small enough for this week, and plain enough for someone to see.</span></label><input id="ob_' + x.id + '" placeholder="For example: draw the timeline before I present"></div><button type="button" class="small primary" data-fbobj="' + x.id + '">Save</button></div><div class="row"><button type="button" class="small" data-fbdel="' + x.id + '">Remove</button></div></li>';
    const whose = BY52[x.by] || 'My next step:', open52 = x.by === 'suggest', day52 = x.rd ? esc(D.fmt(D.parseD(x.rd))) : '';
    const when52 = x.rd ? (due ? '<b>Time to look again.</b> ' + (x.when === 'day' ? 'Your teacher\u2019s card gave this day. ' : x.mine ? 'This is your own reminder. ' : '') + 'Has it changed?' : (x.when === 'day' ? 'Look again on ' + day52 + ', the day on your teacher\u2019s card' : (x.mine ? 'Your own reminder: look again on ' : 'Look again on ') + day52) + (x.n ? ' (look ' + (x.n + 1) + ')' : '') + '. Has it changed already?')
      : (x.when === 'next' ? 'Your teacher wrote that they will look again at the next opportunity. No day is set.' : 'No day is set to look again.');
    return '<li>' + head + practise + '<div class="obj"><b>' + whose + '</b> ' + esc(x.obj) + '</div>' +
      (open52 ? '<p class="small" style="margin:0 0 8px">You have not answered this yet: it is a suggestion, and nothing is agreed. <button type="button" class="small" data-fbtake="' + x.id + '">I will do this</button></p>' : '') +
      '<p class="small' + (due ? '' : ' muted') + '" style="margin:0 0 8px">' + when52 + (x.rd ? '' : ' <button type="button" class="small" data-fbrem="' + x.id + '">Remind me in two weeks</button>') + '</p>' +
      '<div class="row"><button type="button" class="small' + (due ? ' primary' : '') + '" data-fbres="better" data-id="' + x.id + '">It is better</button><button type="button" class="small" data-fbres="same" data-id="' + x.id + '">About the same</button><button type="button" class="small" data-fbask="' + x.id + '" aria-pressed="' + (!!x.ask) + '">' + (x.ask ? 'Marked: ask to be watched' : 'Ask to be watched again') + '</button><button type="button" class="small" data-fbedit="' + x.id + '">Change the step</button><button type="button" class="small" data-fbdel="' + x.id + '">Remove</button></div></li>';
  }
  function fbRender() {
    const open = FB.filter((x) => x.st !== 'done'), done = FB.filter((x) => x.st === 'done');
    $('fbCount').textContent = open.length ? '(' + open.length + ')' : '';
    $('fbOpen').innerHTML = open.length ? open.slice().reverse().map(fbItem).join('') : '<li class="muted" style="border-style:dashed">Nothing yet. The next time someone tells you what to change, or what went well, write it here before the day ends.</li>';
    $('fbDone').innerHTML = done.length ? '<details style="margin-top:6px"><summary>Closed (' + done.length + ')</summary><div><ul class="qa">' + done.slice().reverse().map(fbItem).join('') + '</ul></div></details>' : '';
    mtFill();
  }
  $('fbForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const txt = $('fbT').value.trim();
    if (!txt) { $('fbMsg').textContent = 'Write what was said first.'; $('fbT').focus(); return; }
    const card = D.teacherCard ? D.teacherCard(txt) : null;   /* a teacher's two-minute card from the Faculty Edition (0.27). 0.52: what is kept is what the reader has just been shown, and the card word for word */
    if (card && $('fbRead').hidden) { read52(); $('fbMsg').textContent = 'Check what this page reads in the card, then save.'; $('fbSeen').focus(); return; }
    const nx = card ? $('fbNext').value.trim() : '', wh = card ? $('fbWhen').value : '', dy = wh === 'day' ? $('fbDay').value : '';
    FB.push(card ? { id: 'f' + Date.now().toString(36), d: card.d || iso0, txt: card.txt || txt, orig: txt, area: $('fbA').value, from: $('fbW').value, seen: $('fbSeen').value, obj: nx, by: nx ? ($('fbBy').value === 'me' ? '' : $('fbBy').value || 'card') : '', when: wh, rd: dy || undefined, st: 'open', n: 0 }
      : { id: 'f' + Date.now().toString(36), d: iso0, txt: txt, area: $('fbA').value, from: $('fbW').value, obj: '', st: 'open', n: 0 });
    if (!D.kept50('feedback', FB, { near: $('fbMsg'), retry: () => $('fbForm').querySelector('[type=submit]').click(), text: () => txt })) { FB.pop(); $('fbMsg').textContent = ''; return; }
    $('fbT').value = ''; $('fbRead').hidden = true; card52 = null; $('fbMsg').textContent = nx ? 'Saved, with the step on the card. ' + (dy ? 'The day to look again is the one on the card.' : 'The card sets no day, so none is set here. You can ask for a reminder of your own, in the list below.') : D.saved50() + ' Now give it one next step, in the list below.'; fbRender(); D.toast(D.saved50());
    const first = $('fbOpen').querySelector('input'); if (first) first.focus();
  });
  $('feedback').addEventListener('click', (e) => {
    const t = e.target, find = (id) => FB.find((x) => x.id === id);
    const ob = t.closest('[data-fbobj]');
    if (ob) { const x = find(ob.dataset.fbobj), v = $('ob_' + ob.dataset.fbobj).value.trim(); if (!x) return; if (!v) { $('ob_' + ob.dataset.fbobj).focus(); return; } x.obj = v; x.by = ''; if (!x.rd && !x.when) { x.rd = D.iso(D.addDays(t0, 14)); x.mine = 1; } if (!fbSave()) return; fbRender(); D.toast(x.mine ? 'Saved. Your own reminder is set for two weeks from today.' : 'Saved.'); return; }
    const tk = t.closest('[data-fbtake]'); if (tk) { const x = find(tk.dataset.fbtake); if (x) { x.by = 'took'; if (!fbSave()) return; fbRender(); D.toast('Marked as your own. Your teacher is not told: say so when you next meet.'); } return; }
    const rm = t.closest('[data-fbrem]'); if (rm) { const x = find(rm.dataset.fbrem); if (x) { x.rd = D.iso(D.addDays(t0, 14)); x.mine = 1; if (!fbSave()) return; fbRender(); D.toast('Your own reminder is set for two weeks from today. It is not an appointment.'); } return; }
    const ed = t.closest('[data-fbedit]'); if (ed) { const x = find(ed.dataset.fbedit); if (x) { const old = x.obj; x.obj = ''; fbRender(); const inp = $('ob_' + x.id); if (inp) { inp.value = old; inp.focus(); } x.obj = old; } return; }
    const rs = t.closest('[data-fbres]');
    if (rs) { const x = find(rs.dataset.id); if (!x) return;
      let say50;
      if (rs.dataset.fbres === 'better') { x.st = 'done'; x.cd = iso0; x.ask = false; say50 = 'Closed. Feedback, a step and a second look: that is the whole loop.'; }
      else { x.n = (x.n || 0) + 1; x.rd = D.iso(D.addDays(t0, 14)); x.mine = 1; x.when = ''; x.ask = true; say50 = 'Two more weeks. Make the step smaller, or ask someone to watch you once.'; }
      if (!fbSave()) return; fbRender(); D.toast(say50); return; }
    const ak = t.closest('[data-fbask]'); if (ak) { const x = find(ak.dataset.fbask); if (x) { x.ask = !x.ask; if (!fbSave()) return; fbRender(); } return; }
    const re = t.closest('[data-fbre]'); if (re) { const x = find(re.dataset.fbre); if (x) { x.st = 'open'; x.rd = D.iso(D.addDays(t0, 14)); x.mine = 1; x.when = ''; if (!fbSave()) return; fbRender(); } return; }
    const del = t.closest('[data-fbdel]'); if (del) { FB = FB.filter((x) => x.id !== del.dataset.fbdel); if (!fbSave()) return; fbRender(); return; }
    if (t.id === 'fbWord') {
      if (!FB.length) { D.toast('Nothing saved yet'); return; }
      const b = [{ h: 1, t: 'Feedback, and what I did about it' }, { p: (P && P.name ? P.name + '. ' : '') + 'A private record kept with the Department Without Walls toolkit. Self-reported. Saved on ' + D.fmt(t0) + '.' }];
      const put = (title, list) => { if (!list.length) return; b.push({ h: 2, t: title }); list.forEach((x) => { b.push({ p: D.fmt(D.parseD(x.d)) + ', ' + areaOf(x.area)[1].toLowerCase() + (x.from ? ', from ' + x.from.toLowerCase() : '') + ': ' + x.txt }); if (x.seen && SEEN52[x.seen]) b.push({ li: 'How it was seen: ' + SEEN52[x.seen].toLowerCase() + '.' }); if (x.obj) b.push({ li: (BY52[x.by] ? BY52[x.by].replace(/\byour\b/g, 'my').replace(/\bYour\b/g, 'My').replace('you took', 'I took') : 'My next step:') + ' ' + x.obj }); if (x.st === 'done') b.push({ li: 'Looked again and closed on ' + D.fmt(D.parseD(x.cd)) + '.' }); else if (x.rd) b.push({ li: (x.mine ? 'My own reminder to look again: ' : 'To look again on ') + D.fmt(D.parseD(x.rd)) + '.' }); else if (x.when === 'next') b.push({ li: 'To be looked at again at the next opportunity. No day was set.' }); }); };
      put('Working on', FB.filter((x) => x.st !== 'done')); put('Closed', FB.filter((x) => x.st === 'done'));
      D.saveFile('Feedback and what I did.docx', D.docx(b), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'); return;
    }
    if (t.id === 'mtCopy') { mtKeep(); D.copy(mtLines().join('\n')); return; }
    if (t.id === 'mtShow') { mtKeep(); const o = $('mtOut'); o.hidden = !o.hidden; t.setAttribute('aria-expanded', !o.hidden); t.textContent = o.hidden ? 'Show it' : 'Hide it'; if (!o.hidden) o.textContent = mtLines().join('\n'); return; }
    if (t.id === 'mtWord') { mtKeep(); const ls = mtLines(); D.saveFile('Meeting sheet.docx', D.docx(ls.filter((l) => l.trim()).map((l, i) => (i === 0 ? { h: 1, t: l } : (/:$/.test(l) ? { h: 2, t: l.slice(0, -1) } : (/^\d\.$/.test(l) ? { p: l + ' ________________________________________' } : (/^(- |\d\. )/.test(l) ? { li: l.replace(/^(- |\d\. )/, '') } : { p: l })))))), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'); return; }
    if (t.id === 'mtSave') { const v = $('mtAg').value.trim(); if (!v) { $('mtAg').focus(); return; } const was50 = MT.log; MT.log = (MT.log || []).concat([{ d: iso0, t: v }]); if (!D.kept50('meeting', MT, { near: $('mtSave'), retry: () => $('mtSave').click(), text: () => v })) { MT.log = was50; return; } $('mtAg').value = ''; mtFill(); D.toast(D.saved50()); return; }
    const md = t.closest('[data-mtdel]'); if (md) { const was50 = MT.log.slice(); MT.log.splice(+md.dataset.mtdel, 1); if (!D.kept50('meeting', MT, { near: $('mtSave'), change: true })) MT.log = was50; mtFill(); }
  });
  let MT = get('meeting', { want: ['', '', ''], log: [] });
  [1, 2, 3].forEach((i) => { $('mt' + i).value = (MT.want || [])[i - 1] || ''; $('mt' + i).addEventListener('change', () => mtKeep()); });
  function mtKeep() { MT.want = [1, 2, 3].map((i) => $('mt' + i).value.trim()); D.kept50('meeting', MT, { near: $('mt3'), change: true }); if (!$('mtOut').hidden) $('mtOut').textContent = mtLines().join('\n'); }
  function mtFill() {
    const lg = MT.log || [];
    $('mtLog').innerHTML = lg.length ? '<h4 style="margin:14px 0 4px">Agreed at earlier meetings</h4><ul class="qa">' + lg.map((x, i) => [x, i]).slice(-3).reverse().map(([x, i]) => '<li><div class="qd">' + esc(D.fmt(D.parseD(x.d))) + '</div><div style="white-space:pre-wrap">' + esc(x.t) + '</div><div class="row" style="margin-top:6px"><button type="button" class="small" data-mtdel="' + i + '">Remove</button></div></li>').join('') + '</ul>' : '';
    if (!$('mtOut').hidden) $('mtOut').textContent = mtLines().join('\n');
  }
  function mtLines() {
    const want = (MT.want || []).filter(Boolean), L = ['Meeting sheet, ' + D.fmt(t0)];
    const real = P && P.join && !P.example;
    if (real) { const k = D.monthOf(P, t0), post = D.postingAt(P, Math.min(Math.max(k, 1), D.courseMonths(P))); L.push([P.name || '', k >= 1 && k <= D.courseMonths(P) ? 'month ' + k + ' of ' + D.courseMonths(P) : '', post ? post.n : ''].filter(Boolean).join(', ')); }
    L.push('', 'What I want from this meeting:'); if (want.length) want.forEach((w, i) => L.push((i + 1) + '. ' + w)); else L.push('1.');
    const ask = DB.filter((x) => x.q && x.st !== 'done' && x.ask);
    if (ask.length) { L.push('', 'Questions I could not answer:'); ask.forEach((x) => L.push('- ' + x.q)); }
    const fo = FB.filter((x) => x.st !== 'done');
    if (fo.length) { L.push('', 'Feedback I am working on:'); fo.forEach((x) => L.push('- ' + areaOf(x.area)[1] + ': ' + (x.obj || x.txt) + (x.ask ? ' (please watch me once more)' : ''))); }
    const th = D.store.get('thesis', null);
    if (th && th.stage !== undefined && !th.example) { let s = D.THESIS_STAGES[th.stage]; if (th.rec && +th.rec.target) s += ', ' + (th.rec.log || []).reduce((a, x) => a + (+x.n || 0), 0) + ' of ' + th.rec.target + ' recruited'; L.push('', 'Thesis stage: ' + s); }
    if (real) {
      const ms = D.milestones(P).filter((m) => D.msStatus(m, P, t0) !== 'done'), late = ms.filter((m) => m.d < t0 && !m.opt && !m.cf);
      const hard = late.filter((m) => m.ty === 'rule' || m.ty === 'uni' || m.ty === 'con'), next = ms.filter((m) => m.d >= t0).slice(0, 3);
      if (hard.length && !(late.length >= 4 && !Object.keys(P.done || {}).length)) { L.push('', 'Required dates that have passed:'); hard.slice(0, 5).forEach((m) => L.push('- ' + m.t + ' (' + D.fmt(m.d) + ')')); }
      if (next.length) { L.push('', 'Coming up:'); next.forEach((m) => L.push('- ' + D.fmt(m.d) + ': ' + m.t)); }
    }
    const last = (MT.log || []).slice(-1)[0];
    if (last) { L.push('', 'Agreed last time (' + D.fmt(D.parseD(last.d)) + '):'); last.t.split(/\n+/).filter((x) => x.trim()).forEach((x) => L.push('- ' + x.trim())); }
    L.push('', 'Agreed today:', '1.', '2.');
    return L;
  }

  $('rsStamp').innerHTML = D.stamp('restart', 'A focused week');
  $('fsStamp').innerHTML = D.stamp('first', 'Before your first');

  /* ====================== start ====================== */
  const jump = (id) => { const el = $(id); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
  D.tabs($('tabs'), (h) => { if (h === 'debrief') { dbRender(); if (D.hashArg() === 'basic') jump('basic'); } else if (h === 'log') lgRender(); else if (h === 'feedback') { fbRender(); if (D.hashArg() === 'meet') jump('meet'); } else if (h === 'restart') rsRender(); else if (h === 'first') fsRender(D.hashArg()); else if (!cur) { renderPick(); renderDue(); } });
  function route() {
    if ((location.hash || '').slice(1).split(':')[0] !== 'today') return;
    const a = D.hashArg();
    /* 0.50: words typed on the home page arrive inside this tab and are removed as they are read. An older link that carried them after "t=" is read once and its address cleaned at once. */
    let t50 = ''; try { t50 = sessionStorage.getItem('dwwdesk50') || ''; sessionStorage.removeItem('dwwdesk50'); } catch (x) {}
    if (a.slice(0, 2) === 't=') { t50 = a.slice(2).trim(); try { history.replaceState(null, '', '#today'); } catch (x) {} }
    if (t50) { if (cur) closeLoop(); $('deskQ').value = t50; renderPick(); const hits = matches(t50); if (hits.length === 1) openLoop(hits[0]); return; }
    if (!a) return;
    const parts = a.split(':'); const e = encOf(parts[0]); if (e) openLoop(e, parts[1] === 'test');
  }
  window.addEventListener('hashchange', route); route();
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['seen.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
