/* Shared shell: floor plan menu, search, theme, syllabus tracker, spaced review, offline use */
(function () {
  var D = window.DWW; if (!D) return;
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase() || 'index.html';
  var CFG = window.DWW_CONFIG || {}; CFG.feedback = CFG.feedback || {}; CFG.clinic = CFG.clinic || {}; CFG.credits = CFG.credits || {};
  D.CFG = CFG;

  /* ---------- first use and backups ---------- */
  var META = D.store.get('meta', null) || {};
  if (!META.first) { META.first = D.iso(D.today()); D.store.set('meta', META); }
  D.meta = function () { return D.store.get('meta', null) || {}; };
  D.markBackup = function () { var m = D.meta(); m.backup = D.iso(D.today()); delete m.snooze; D.store.set('meta', m); };
  D.backupDue = function () {
    if (D.device() !== 'own') return null;   // nothing is kept on a shared device, so there is nothing to back up
    var m = D.meta(), t = D.today(), n = Object.keys(D.store.all()).filter(function (k) { return ['meta', 'ui', 'timer', 'vivaDay'].indexOf(k) < 0; }).length;
    if (!n) return null;
    if (m.snooze && D.parseD(m.snooze) > t) return null;
    if (m.backup) { var d = D.days(D.parseD(m.backup), t); return d >= 30 ? { days: d } : null; }
    var f = D.parseD(m.first) || t; return D.days(f, t) >= 14 ? { never: true, days: D.days(f, t) } : null;
  };
  D.saveBackup = function () { D.saveFile('Department Without Walls backup ' + D.iso(D.today()) + '.json', D.backupText(), 'application/json'); D.markBackup(); };

  /* ---------- draft line: on every page until a reviewed release sets draft to false in config.js ---------- */
  if (CFG.draft !== false && !document.querySelector('.draftbar')) {
    var dbar = document.createElement('div'); dbar.className = 'draftbar'; dbar.setAttribute('role', 'note');
    dbar.innerHTML = '<div class="wrap"><b>Draft for review.</b> Not yet checked by faculty reviewers. Use it for learning, not for decisions about a patient. <a href="about.html#status">What this means</a></div>';
    var ib = document.querySelector('.initbar');
    if (ib && ib.parentNode) ib.parentNode.insertBefore(dbar, ib.nextSibling); else if (document.body) document.body.insertBefore(dbar, document.body.firstChild);
  }

  /* ---------- who wrote it, who checked it, and how to report an error ---------- */
  if ((CFG.credits.cards || {}).r) document.documentElement.setAttribute('data-kp', 'ok');
  /* The answer cards state clinical facts. With withhold on in config.js, their key points stay hidden until 'cards' has a reviewer. */
  D.held = function () { return !!CFG.withhold && !(CFG.credits.cards || {}).r; };
  D.kp = function (text, lead, extra) {
    if (D.held()) return '<div class="kp held">The key points for this card are held back until a teacher has checked them. Say your answer aloud, then check it in a standard textbook.</div>';
    return '<div class="kp">' + (lead ? '<b>Key points.</b> ' : '') + D.esc(text) + (extra || '') + '</div>';
  };
  D.credit = function (id) { var c = CFG.credits[id] || {}; return { a: c.a || CFG.team || 'Toolkit team', r: c.r || '', d: c.d || CFG.updated || '' }; };
  /* Two tiers of review. Tier 1 states clinical facts, rules or law, or speaks to a resident in difficulty: it is checked first.
     Tier 2 is structure: objectives, reading lists, questions and formats. */
  D.tier = function (id) { return /^(rc\.|lab\.|ph$|enc$|restart$|first$|hard$|unwritten$|post\.emer$|cm\.after$|cm\.online$|cm\.voice$|rules$|page\.(cases|planner|thesis|practice|labs)\.html$)/.test(id) ? 1 : 2; };
  D.stamp = function (id, what) {
    var c = D.credit(id), d = D.parseD(c.d), t1 = D.tier(id) === 1;
    return '<div class="stamp noprint"><span>Drafted by ' + D.esc(c.a) + '</span>' +
      (c.r ? '<span class="rv">Reviewed by ' + D.esc(c.r) + '</span>' : (t1 ? '<span class="aw">Not yet checked by a teacher</span><span>Clinical facts, rules or advice: first in the review queue</span>' : '<span class="aw">Awaiting faculty review</span><span>Structure and prompts</span>')) +
      (d ? '<span>' + (c.r ? 'Reviewed ' : 'Updated ') + D.esc(D.fmtMY ? D.fmtMY(d) : D.fmt(d)) + '</span>' : '') +
      '<button type="button" class="link" data-report="' + D.esc(what || id) + '">Report an error</button></div>';
  };
  D.report = function (what) {
    var title = (document.querySelector('h1') || {}).textContent || document.title;
    var part = what && what !== 'page' ? what : '';
    D.modal('Report an error', '<p class="small muted" style="margin-top:0">Tell us what is wrong and what it should say. A source helps a reviewer fix it quickly. Do not include patient details.</p>' +
      '<div class="field"><label for="rpWhat">What is wrong</label><textarea id="rpWhat" style="min-height:80px"></textarea></div>' +
      '<div class="field"><label for="rpFix">What it should say</label><textarea id="rpFix" style="min-height:70px"></textarea></div>' +
      '<div class="field"><label for="rpSrc">Source<span class="hint">A textbook, guideline, rule or paper</span></label><input id="rpSrc"></div>' +
      '<div class="field"><label for="rpWho">Your name and college<span class="hint">Optional. Reviewers are credited by name.</span></label><input id="rpWho" autocomplete="name"></div>' +
      (CFG.feedback.email || CFG.feedback.form ? '' : '<p class="small muted" style="margin:0">Copy the report and send it to your IToP representative or the toolkit team.</p>'),
      [{ label: 'Cancel' }, { label: CFG.feedback.email ? 'Open in email' : (CFG.feedback.form ? 'Copy and open the form' : 'Copy the report'), primary: true, fn: function () {
        var g = function (i) { return (document.getElementById(i).value || '').trim(); };
        if (!g('rpWhat')) { D.toast('Say what is wrong first'); return true; }
        var txt = ['Department Without Walls, version ' + (CFG.version || ''), 'Error report', '', 'Page: ' + title.trim() + ' (' + here + (location.hash || '') + ')', part ? 'Part: ' + part : '', 'What is wrong: ' + g('rpWhat'), 'What it should say: ' + g('rpFix'), 'Source: ' + g('rpSrc'), 'From: ' + g('rpWho'), 'Date: ' + D.iso(D.today())].filter(function (l, i) { return l !== '' || i === 2; }).join('\n');
        if (CFG.feedback.email) { location.href = 'mailto:' + CFG.feedback.email + '?subject=' + encodeURIComponent('Department Without Walls: error report') + '&body=' + encodeURIComponent(txt); }
        else { D.copy(txt); if (CFG.feedback.form) { try { window.open(CFG.feedback.form, '_blank', 'noopener'); } catch (e) {} } }
      } }]);
    setTimeout(function () { var x = document.getElementById('rpWhat'); if (x) x.focus(); }, 50);
  };
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-report]'); if (b) { e.preventDefault(); D.report(b.getAttribute('data-report')); } });
  var mainEl = document.querySelector('main');
  if (mainEl && ['index.html', 'about.html', 'seen.html', 'postings.html'].indexOf(here) < 0) {
    var ps = document.createElement('div'); ps.className = 'wrapstamp'; ps.innerHTML = D.stamp('page.' + here, 'page');
    if (mainEl.classList.contains('wrap')) mainEl.appendChild(ps); else { ps.classList.add('wrap'); mainEl.appendChild(ps); }
  }
  var footCol = document.querySelector('.foot .wrap > div:last-child');
  if (footCol) { var fr = document.createElement('div'); fr.innerHTML = '<button type="button" class="link" data-report="page" style="padding-left:0">Report an error on this page</button>'; footCol.appendChild(fr); }

  /* ---------- whose device is this? ---------- */
  function footMode() {
    if (!footCol) return;
    var first = footCol.firstChild, m = D.device();
    if (first && first.nodeType === 3) first.textContent = m === 'own' ? 'Everything you enter stays on this device.' : (m === 'shared' ? 'Shared device: nothing you enter is kept after you close this tab.' : 'Nothing you enter is kept until you say this is your own device.');
  }
  footMode();
  if (D.device() === '') {
    var db = document.createElement('div'); db.className = 'devbar noprint'; db.setAttribute('role', 'region'); db.setAttribute('aria-label', 'Saving on this device');
    db.innerHTML = '<p><b>Is this your own phone or computer?</b> Until you answer, nothing you type is kept after you close this tab.</p><div class="row"><button type="button" class="primary small" data-dev="own">Yes, save my work here</button><button type="button" class="small" data-dev="shared">No, it is shared</button></div>';
    document.body.appendChild(db); document.body.classList.add('hasdev');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.devbar [data-dev]'); if (!b) return;
    var v = b.getAttribute('data-dev');
    if (v === 'own' && !D.setDevice('own')) { D.toast('This browser will not keep data. Use the backup file instead.'); return; }
    if (v === 'shared') D.setDevice('shared');
    D.toast(v === 'own' ? 'Your work will be kept on this device' : 'Nothing will be kept after you close this tab');
    var bar = document.querySelector('.devbar'); if (bar) bar.remove(); document.body.classList.remove('hasdev'); footMode();
  });

  /* ---------- rooms ---------- */
  var ROOMS = [
    ['planner.html', 'Planning office', 'My 36 Months'],
    ['academics.html', 'Seminar hall', 'Seminar in a Box'],
    ['thesis.html', 'Research room', 'Thesis Navigator'],
    ['cases.html', 'Case room', 'Case Studio'],
    ['postings.html', 'Wards', 'Posting guides'],
    ['atlas.html', 'Archive', 'Past Paper Atlas'],
    ['record.html', 'Record room', 'My record'],
    ['index.html#programme', 'Meeting room', 'Circles and clinics'],
    ['common.html', 'Common room', 'With your teachers']
  ];
  D.ROOMS = ROOMS;
  function openPlan() {
    D.modal('Floor plan', '<a class="fdesk' + (here === 'seen.html' ? ' on' : '') + '" href="seen.html"><small>Front desk</small><b>Seen today</b><span>Start from a patient you saw. Five minutes.</span>' + (here === 'seen.html' ? '<em>You are here</em>' : '') + '</a><a class="fdesk' + (here === 'practice.html' ? ' on' : '') + '" href="practice.html"><small>Duty room</small><b>Practice toolkit</b><span>Notes, handover, calls to a senior, timelines and letters.</span>' + (here === 'practice.html' ? '<em>You are here</em>' : '') + '</a><a class="fdesk' + (here === 'labs.html' ? ' on' : '') + '" href="labs.html"><small>Skills lab</small><b>Skills Lab</b><span>Judgment, conversations, therapy skills and more, on fictional cases.</span>' + (here === 'labs.html' ? '<em>You are here</em>' : '') + '</a><div class="fplan">' + ROOMS.map(function (r) {
      var on = r[0] === here;
      return '<a href="' + r[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '><small>' + D.esc(r[1]) + '</small><b>' + D.esc(r[2]) + '</b>' + (on ? '<em>You are here</em>' : '') + '</a>';
    }).join('') + '</div><p class="small" style="margin:14px 0 0"><a href="index.html">Home</a> · <a href="about.html">About, safeguards and sources</a> · <a href="about.html#data">Back up your data</a></p>');
  }
  D.openPlan = openPlan;
  var ph = document.querySelector('.pagehead');
  if (ph) {
    var inner = document.createElement('div');
    while (ph.firstChild) inner.appendChild(ph.firstChild);
    ph.appendChild(inner);
    var cur = ROOMS.filter(function (r) { return r[0] === here; })[0];
    var mm = document.createElement('button');
    mm.type = 'button'; mm.className = 'minimap';
    mm.setAttribute('aria-label', 'Open the floor plan' + (cur ? '. You are in the ' + cur[1].toLowerCase() : (here === 'seen.html' ? '. You are at the front desk' : (here === 'practice.html' ? '. You are in the duty room' : (here === 'labs.html' ? '. You are in the skills lab' : '')))));
    mm.innerHTML = ROOMS.map(function (r) { return '<i' + (r[0] === here ? ' class="on"' : '') + '></i>'; }).join('') + '<u' + (here === 'seen.html' || here === 'practice.html' || here === 'labs.html' ? ' class="on"' : '') + '></u><span>Floor plan</span>';
    mm.addEventListener('click', openPlan);
    ph.appendChild(mm); ph.classList.add('has-map');
  }

  /* ---------- theme ---------- */
  var UI = D.store.get('ui', null) || {}; D.ui = UI;
  function applyTheme() {
    var t = UI.theme || 'auto', h = document.documentElement;
    if (t === 'auto') h.removeAttribute('data-theme'); else h.setAttribute('data-theme', t);
    if (UI.size) h.setAttribute('data-size', UI.size); else h.removeAttribute('data-size');
    if (UI.space) h.setAttribute('data-space', UI.space); else h.removeAttribute('data-space');
  }
  applyTheme();
  var bar = document.querySelector('.initbar .wrap');
  if (bar) {
    var tb = document.createElement('button');
    tb.type = 'button'; tb.className = 'themebtn';
    var ICON = { auto: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>', light: '<circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', dark: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' };
    var NAME = { auto: 'Colours follow your device', light: 'Light colours', dark: 'Dark colours' };
    var paint = function () { var t = UI.theme || 'auto'; tb.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">' + ICON[t] + '</svg>'; tb.setAttribute('aria-label', NAME[t] + '. Tap to change.'); tb.title = NAME[t]; };
    tb.addEventListener('click', function () { var o = ['auto', 'light', 'dark']; UI.theme = o[(o.indexOf(UI.theme || 'auto') + 1) % 3]; D.store.set('ui', UI); applyTheme(); paint(); D.toast(NAME[UI.theme]); });
    paint();
    /* reading comfort: text size and spacing. Asks nothing about the reader. */
    var sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'sizebtn'; sb.textContent = 'Aa'; sb.setAttribute('aria-label', 'Reading comfort: text size and spacing'); sb.title = 'Reading comfort';
    var SIZES = [['', 'Standard'], ['l', 'Large'], ['xl', 'Larger']], SPACES = [['', 'Standard'], ['wide', 'Wider']];
    var comfort = function () {
      var row = function (key, list) { return '<div class="chips" data-ck="' + key + '">' + list.map(function (o) { return '<button type="button" data-cv="' + o[0] + '" aria-pressed="' + ((UI[key] || (key === 'theme' ? 'auto' : '')) === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
      D.modal('Reading comfort', '<h4 style="margin:0 0 6px">Text size</h4>' + row('size', SIZES) + '<h4 style="margin:14px 0 6px">Spacing of lines and letters</h4>' + row('space', SPACES) +
        '<h4 style="margin:14px 0 6px">Colours</h4>' + row('theme', [['auto', 'Follow my device'], ['light', 'Light'], ['dark', 'Dark']]) +
        '<p class="small muted" style="margin:14px 0 0">Saved on this device only. Use whatever is easier on a tired day; nobody is told, and no reason is asked.</p>');
    };
    sb.addEventListener('click', comfort);
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-ck] [data-cv]'); if (!b) return;
      var key = b.parentNode.getAttribute('data-ck'), v = b.getAttribute('data-cv');
      if (key === 'theme') UI.theme = v; else if (v) UI[key] = v; else delete UI[key];
      D.store.set('ui', UI); applyTheme(); paint();
      Array.prototype.forEach.call(b.parentNode.children, function (c) { c.setAttribute('aria-pressed', c === b); });
    });
    bar.appendChild(sb); bar.appendChild(tb);
  }

  /* ---------- syllabus tracker and spaced review ---------- */
  var GAP = [14, 42, 120];
  D.syl = {
    LABEL: { read: 'Read', disc: 'Discussed', rev: 'Revised' },
    all: function () { return D.store.get('syllabus', null) || {}; },
    get: function (id) { return (this.all()[id] || {}).st || ''; },
    set: function (id, st) {
      var s = this.all(), t = D.iso(D.today());
      if (!st) delete s[id];
      else { var o = s[id] || { d: t, r: 0, last: t }; if (st === 'rev' && o.st !== 'rev') { o.r = (o.r || 0) + 1; o.last = t; } o.st = st; s[id] = o; }
      D.store.set('syllabus', s);
    },
    review: function (id) { var s = this.all(), o = s[id]; if (!o) return; o.r = (o.r || 0) + 1; o.last = D.iso(D.today()); o.st = 'rev'; D.store.set('syllabus', s); },
    due: function () {
      var s = this.all(), t = D.today(), out = [];
      Object.keys(s).forEach(function (id) { var o = s[id], r = o.r || 0; if (r >= GAP.length) return; var base = D.parseD(o.last || o.d); if (base && D.addDays(base, GAP[r]) <= t) out.push(id); });
      return out;
    }
  };
  var VGAP = [1, 3, 7, 21, 60];
  D.vsr = {
    all: function () { return D.store.get('vivaSR', null) || {}; },
    rate: function (id, knew) {
      var s = this.all(), o = s[id] || { b: 0 };
      o.b = knew ? Math.min(VGAP.length - 1, (o.b || 0) + (s[id] ? 1 : 0)) : 0;
      if (!knew) o.m = (o.m || 0) + 1;
      o.n = D.iso(D.addDays(D.today(), knew ? VGAP[o.b] : 1)); s[id] = o; D.store.set('vivaSR', s);
      var t = D.iso(D.today()), day = D.store.get('vivaDay', null) || {}; if (day.d !== t) day = { d: t, n: 0 }; day.n++; D.store.set('vivaDay', day);
    },
    isDue: function (id) { var o = this.all()[id]; return !o || D.parseD(o.n) <= D.today(); },
    doneToday: function () { var day = D.store.get('vivaDay', null) || {}; return day.d === D.iso(D.today()) ? (day.n || 0) : 0; }
  };

  /* ---------- search ---------- */
  var STATIC = [
    ['Unit phrasebook: the interview in your patients\' language', 'practice.html#phrases', 'Tool', 'language translate kannada hindi tamil telugu malayalam bengali marathi interpreter phrases questions local'],
    ['Play the patient: scripts for long-case practice', 'cases.html#play', 'Tool', 'role play simulated patient batchmate long case practice script chatbot'],
    ['First poster, first letter, first case report', 'thesis.html#small', 'Tool', 'poster letter to the editor case report publish publication care checklist abstract conference'],
    ['Leave and hours: what the regulation says', 'seen.html#rules', 'Tool', 'leave casual academic weekly off duty hours maternity paternity attendance regulation pgmer rights 74'],
    ['Hear yourself: record a two-minute answer', 'cases.html#viva', 'Also called', 'record voice listen aloud speak say answer microphone'],
    ['Starting a thesis: is the idea feasible?', 'thesis.html#feasibility', 'Also called', 'start thesis topic begin choose idea'],
    ['Presenting a case: the order, then the timing', 'cases.html#present', 'Also called', 'present case presentation cannot nervous'],
    ['When you have not studied for months: a focused week', 'seen.html#restart', 'Also called', 'studied months behind study again start over'],
    ['Understanding phenomenology: one pair at a time', 'cases.html#phenomenology', 'Also called', 'understand phenomenology psychopathology confused terms'],
    ['Struggling with statistics: which test?', 'thesis.html#tests', 'Also called', 'struggling statistics statistic stats lost p value'],
    ['One address for both editions', 'start.html', 'Tool', 'start front door share link resident teacher both editions'],
    ['Mistake notebook: why answers go wrong, and the next step', 'atlas.html#mistakes', 'Tool', 'mistake library error notebook wrong answer why missed pattern slip same mistake'],
    ['A case that changes: one case, one fact changed at a time', 'cases.html#change', 'Tool', 'case mutation variation contrast differential what changes reasoning open diagnosis'],
    ['Say what you need, and how much time you have', 'index.html#needs', 'Tool', 'what do i need help route front door time minutes where to start'],
    ['Common room: routines you share with your teachers', 'common.html', 'Tool', 'common room teachers together supervision'],
    ["What good supervision looks like", 'common.html#super', 'Tool', "supervision feedback appraisal teachers expect"],
    ["Be observed", 'common.html#observe', 'Tool', "observed interview watch feedback sheet three a year"],
    ["A learning goal", 'common.html#goal', 'Tool', "learning goal feedback practice observe again teacher difficulty why is it hard"],
    ["My first 30 days", 'common.html#first30', 'Tool', "induction first month joining late buddy safety checklist"],
    ["After a serious event", 'common.html#after', 'Tool', "patient suicide death assault injured complaint legal notice error serious event what to do"],
    ["Presenting a case for review", 'common.html#review', 'Tool', "case review morbidity mortality m&m thinking systems presenting"],
    ["What went well", 'common.html#well', 'Tool', "excellence note went well thank colleague"],
    ["Feedback to your department", 'common.html#voice', 'Tool', "feedback to department upward batch representative programme"],
    ["A case group", 'common.html#group', 'Tool', "balint case discussion group reflective"],
    ["My first audit", 'common.html#audit', 'Tool', "audit standard quality improvement shared collaborative"],
    ["Handbook for the next batch", 'common.html#handbook', 'Tool', "handbook next batch posting survival guide juniors"],
    ["AI, groups and social media", 'common.html#online', 'Tool', "ai chatgpt whatsapp group social media confidentiality photographs disclosure"],
    ["Open shelf", 'common.html#shelf', 'Tool', "free resources nnci mededportal guidelines mhgap open shelf"],
    ["Find my feet again: a plan for when you have fallen behind", "seen.html#restart", 'Also called', "rescue recovery behind overwhelmed restart help me"],
    ["What my department can and cannot offer: my training map", "planner.html#gaps", 'Also called', "opportunity ledger assurance gap exposure missing posting record"],
    ["First 90 days, final 100 days and the next sitting", "planner.html#catchup", 'Also called', "first 100 days last 100 days final examination recovery unsuccessful attempt repeat"],
    ["When the class is cancelled: run it yourselves", "academics.html#circles", 'Also called', "cancelled class teacher absent peer session alternative"],
    ["A ward morning: what to do first", "labs.html#ward", 'Also called', "prioritise priorities duty simulator flight busy pressure"],
    ["One patient, one year", "labs.html#year", 'Also called', "longitudinal case virtual patient hospital follow up"],
    ['My question cards', 'atlas.html#cards', 'Tool', 'flashcards spaced repetition cards revise questions leitner'],
    ["Reviewer's route", 'review.html', 'Tool', 'review reviewer verdict comment feedback on this draft'],
    ['Practice toolkit: notes, calls, timelines and letters', 'practice.html', 'Tool', 'practice duty room everyday documentation paperwork nobody taught'],
    ['Skills Lab: practise on fictional cases', 'labs.html', 'Tool', 'skills lab simulation practice fictional cases'],
    ['Clinical judgment: cases in parts', 'labs.html#judgment', 'Tool', 'reasoning diagnosis uncertainty anchoring premature closure delirium bipolar borderline differential'],
    ['Hard conversations: eight to practise', 'labs.html#talk', 'Tool', 'communication breaking diagnosis family violence ipv sexual side effects possession autism angry cost criticism'],
    ['Therapy micro-skills', 'labs.html#skills', 'Tool', 'psychotherapy silence reflection goals automatic thoughts rupture boundaries supervision'],
    ['A ward morning: what comes first', 'labs.html#ward', 'Tool', 'prioritisation prioritization triage delegation ward workload'],
    ['One patient, one year', 'labs.html#year', 'Tool', 'longitudinal follow up first episode psychosis relapse adherence'],
    ['Prescribing reasoning', 'labs.html#rx', 'Tool', 'adherence adequate trial treatment resistant clozapine lithium toxicity interactions polypharmacy deprescribing'],
    ['Research in miniature: a practice dataset', 'labs.html#research', 'Tool', 'data cleaning data dictionary statistics confounding authorship predatory journals plagiarism ai integrity'],
    ['Language and culture: interpreters and explanatory models', 'labs.html#culture', 'Tool', 'interpreter translation cultural formulation explanatory model kleinman delusion belief'],
    ['Teaching as a resident', 'academics.html#teach', 'Tool', 'teach teaching undergraduates interns one minute preceptor snapps feedback teaching log resident as teacher'],
    ['When the training is the hard part', 'seen.html#hard', 'Tool', 'wellbeing workload bullying harassment posh ragging leave illness exam result disability supervision burnout'],
    ['Things nobody tells you', 'seen.html#unwritten', 'Tool', 'hidden curriculum unwritten asking consultant mistake disagreement feedback hod'],
    ['After residency', 'planner.html#after', 'Tool', 'career after md dnb first 100 days job senior residency fellowship'],
    ['Competency passport', 'record.html#passport', 'Tool', 'competency passport supervisor review observed supervised epa'],
    ['Discharge summary: how to write one', 'practice.html#notes:disc', 'Tool', 'discharge summary template note'],
    ['OPD follow-up note: how to write one', 'practice.html#notes:opdf', 'Tool', 'follow up followup review note template'],
    ['Admission note: how to write one', 'practice.html#notes:adm', 'Tool', 'admission ward note template'],
    ['Progress note and ward round note: how to write one', 'practice.html#notes:prog', 'Tool', 'daily progress ward round note template'],
    ['Emergency assessment note: how to write one', 'practice.html#notes:emer', 'Tool', 'emergency casualty on call note template'],
    ['Referral from another department: how to reply', 'practice.html#notes:cl', 'Tool', 'consultation liaison referral reply note template'],
    ['Handover note: how to hand over', 'practice.html#notes:hand', 'Tool', 'handover shift duty note template i-pass transfer'],
    ['One case, four notes: follow-up, presentation, handover, summary', 'practice.html#compress', 'Tool', 'note compression concise short long practise'],
    ['Say what you saw: observation, the patient\'s words or interpretation', 'practice.html#words', 'Tool', 'mse mental state describe label judgemental language'],
    ['Check the words of a practice note', 'practice.html#words:check', 'Tool', 'documentation quality checker language note'],
    ['Call a senior: what to say before you ring', 'practice.html#calls', 'Tool', 'call senior consultant phone sbar ask help'],
    ['Refer a patient to another department', 'practice.html#calls:refer', 'Tool', 'referral interdepartmental refer neurology medicine'],
    ['Clinical timeline builder', 'practice.html#timeline', 'Tool', 'timeline chronology complicated history order'],
    ['Letters: leave, thesis meeting, observership, recommendation', 'practice.html#paperwork', 'Tool', 'letter message email leave recommendation observership feedback chair template write'],
    ['Every template in the toolkit', 'practice.html#paperwork:library', 'Tool', 'template library format blank download paperwork'],
    ['Seen today: start from a patient you saw', 'seen.html', 'Tool', 'seen today clinical learning loop encounter patient ward opd logbook'],
    ['A focused week: five small steps on one thing', 'seen.html#restart', 'Tool', 'start again lost behind struggling failed exam afraid recovery'],
    ['Before your first: OPD, night duty, ward round and more', 'seen.html#first', 'Tool', 'before your first night duty opd ward round ect family meeting rehearsal'],
    ['Feedback I was given: turn it into a next step', 'seen.html#feedback', 'Tool', 'feedback given told objective recheck observed again improve'],
    ['Meeting sheet: before you meet your guide or mentor', 'seen.html#feedback:meet', 'Tool', 'meeting sheet supervisor guide mentor prepare supervision questions agenda'],
    ['A heavy week: show only what cannot wait', 'index.html#mine', 'Tool', 'heavy week overwhelmed minimum leave unwell pause busy workload'],
    ['No question is too basic', 'seen.html#debrief:basic', 'Tool', 'basic question embarrassed ask simple beginner'],
    ['One-minute feedback note for teachers', 'teachers.html#feedback', 'Tool', 'one minute feedback note teacher quick'],
    ['Residency portfolio', 'record.html#portfolio', 'Tool', 'portfolio cv exit development plan'],
    ['Evidence brief: a journal club that leaves something behind', 'academics.html#formats', 'Tool', 'evidence brief journal club unanswered question'],
    ['Two-question debrief', 'seen.html#debrief', 'Tool', 'debrief reflection end of day question could not answer'],
    ['What I have seen, and what I have not', 'seen.html#log', 'Tool', 'clinical log exposure blind spots not seen'],
    ['Online clinic: bring a case or a thesis problem', 'academics.html#openclinic', 'Tool', 'online clinic echo case discussion teacher hub monthly'],
    ['My university: exam pattern and internal exams', 'planner.html#details', 'Tool', 'university deemed dnb nbems exam pattern internal assessment settings'],
    ['Facilitator guide for a session', 'teachers.html#teach', 'Tool', 'facilitator guide teach session chair teacher run'],
    ['Teaching roster with names', 'teachers.html#roster', 'Tool', 'roster rota timetable presenters names print'],
    ['First-time thesis guide', 'teachers.html#supervision', 'Tool', 'first time guide supervisor new thesis'],
    ['Contribute and be credited', 'teachers.html#contribute', 'Tool', 'contribute review reviewer credit author case consultant'],
    ['My 36 Months: deadlines', 'planner.html', 'Tool', 'planner deadline calendar dates exam district residency drp'],
    ['Plans: first 90 days, from today, final 100 days, next sitting', 'planner.html#catchup', 'Tool', 'plan behind rescue revision weeks study timetable'],
    ['My training map: what to use here, and what to ask for', 'planner.html#gaps', 'Tool', 'gap profile missing postings supervision college offers training map'],
    ['Thesis Navigator: stages', 'thesis.html', 'Tool', 'thesis dissertation stages checklist'],
    ['Choose a study design', 'thesis.html#design', 'Tool', 'cross-sectional cohort case-control trial qualitative design'],
    ['Thesis feasibility check', 'thesis.html#feasibility', 'Tool', 'finer feasible recruitment'],
    ['Sample size calculator', 'thesis.html#sample-size', 'Tool', 'sample size power prevalence proportion mean correlation sensitivity'],
    ['Protocol builder', 'thesis.html#protocol', 'Tool', 'synopsis protocol word'],
    ['Ethics committee checklist', 'thesis.html#ethics', 'Tool', 'iec ethics consent ctri'],
    ['Recruitment tracker', 'thesis.html#recruitment', 'Tool', 'recruitment data collection chart'],
    ['Which statistical test?', 'thesis.html#tests', 'Tool', 'statistics test chi square t test anova regression'],
    ['Thesis to paper', 'thesis.html#paper', 'Tool', 'publish journal manuscript imrad predatory'],
    ['Thesis Clinic form', 'thesis.html#clinic', 'Tool', 'thesis clinic feedback research forum'],
    ['Thesis troubleshooting', 'thesis.html#stuck', 'Tool', 'stuck problem recruitment low dropout non-significant guide returned plagiarism'],
    ['Seminar in a Box: calendar', 'academics.html', 'Tool', 'seminar calendar timetable academics'],
    ['Session library', 'academics.html#library', 'Tool', 'kits seminars journal clubs case conferences skills'],
    ['Running a session', 'academics.html#formats', 'Tool', 'session plan chair journal club appraisal rubric grand rounds tutorial'],
    ['Prepare a presentation', 'academics.html#prepare', 'Tool', 'seminar journal club case conference grand rounds countdown'],
    ['How to study psychiatry', 'academics.html#reading', 'Tool', 'reading textbooks study methods recall spaced'],
    ['Batch Circles', 'academics.html#circles', 'Tool', 'peer group circle attendance'],
    ['Case record', 'cases.html#record', 'Tool', 'history case sheet write up'],
    ['Diagnostic formulation', 'cases.html#formulation', 'Tool', 'formulation kuruvilla 4p biopsychosocial'],
    ['Presentations and on-call', 'cases.html#present', 'Tool', 'ward round sbar handover on call opd presentation'],
    ['Reasoning cases', 'cases.html#reasoning', 'Tool', 'clinical reasoning diagnostic error bias staged case'],
    ['Phenomenology lab', 'cases.html#phenomenology', 'Tool', 'psychopathology obsession delusion hallucination distinction'],
    ['Long-case timer', 'cases.html#timer', 'Tool', 'timer long case short case'],
    ['Viva practice and daily five', 'cases.html#viva', 'Tool', 'viva cards questions daily'],
    ['Mock exam rubric', 'cases.html#mock', 'Tool', 'mock exam scoring rubric'],
    ['Psychotherapy log and case formulations', 'cases.html#therapy', 'Tool', 'psychotherapy hours supervision cbt log'],
    ['Posting guides', 'postings.html', 'Tool', 'rotation posting ward child addiction neurology liaison district'],
    ['Past Paper Atlas', 'atlas.html', 'Tool', 'question papers topics frequency university'],
    ['Mock theory paper', 'atlas.html#mock', 'Tool', 'mock paper theory exam'],
    ['Answer-writing practice', 'atlas.html#writing', 'Tool', 'answer writing command words error notebook'],
    ['My record: quarterly summary', 'record.html', 'Tool', 'portfolio logbook appraisal summary quarter'],
    ['Syllabus map', 'record.html#syllabus', 'Tool', 'syllabus coverage 53 topics tracker'],
    ['Log an activity', 'record.html#log', 'Tool', 'conference cme poster paper teaching log'],
    ['For teachers', 'teachers.html', 'Tool', 'faculty teachers department'],
    ['Quarterly appraisal form', 'teachers.html#appraisal', 'Tool', 'appraisal nmc formative assessment'],
    ['Thesis supervision checklist', 'teachers.html#supervision', 'Tool', 'guide supervision thesis'],
    ['Mentoring', 'teachers.html#mentoring', 'Tool', 'mentor mentee meeting'],
    ['Feedback guide', 'teachers.html#feedback', 'Tool', 'feedback observed encounter mini-cex'],
    ['A resident who needs support', 'teachers.html#struggling', 'Tool', 'struggling difficulty burnout distress support'],
    ['Back up or restore your data', 'about.html#data', 'Tool', 'backup restore erase data'],
    ['Sources', 'about.html#sources', 'Tool', 'references sources nmc pgmer ips itop']
  ];
  function loadData() {
    return new Promise(function (res) {
      if (window.DWW_DATA) return res(window.DWW_DATA);
      var s = document.createElement('script'); s.src = 'curriculum.js?v=' + (CFG.version || '');
      s.onload = function () { res(window.DWW_DATA || null); }; s.onerror = function () { res(null); };
      document.head.appendChild(s);
    }).then(function (X) {
      if (window.DWW_CLIN) return X;
      return new Promise(function (res) { var c = document.createElement('script'); c.src = 'clinical.js?v=' + (CFG.version || ''); c.onload = c.onerror = function () { res(X); }; document.head.appendChild(c); });
    });
  }
  var INDEX = null;
  function buildIndex(X) {
    INDEX = STATIC.slice();
    if (X) {
      X.seminars.forEach(function (x) { INDEX.push([x.t, 'academics.html#' + x.id, 'Seminar', (x.o || []).join(' ')]); });
      X.journals.forEach(function (x) { INDEX.push([x.t, 'academics.html#' + x.id, 'Journal club', x.f || '']); });
      X.cases.forEach(function (x) { INDEX.push([x.t, 'academics.html#' + x.id, 'Case conference', x.b || '']); });
      X.skills.forEach(function (x) { INDEX.push([x.t, 'academics.html#' + x.id, 'Skills', x.w || '']); });
    }
    if (window.DWW_CLIN) window.DWW_CLIN.ENC.forEach(function (e) { INDEX.push([e.t, 'seen.html#today:' + e.id, 'Seen today', '']); });
    (D.EXTRA_INDEX || []).forEach(function (e) { INDEX.push(e); });
  }
  /* What residents type on the ward: abbreviations and other names for the same thing. A word listed here is searched as its alternatives. */
  var SYN = {
    ocd: ['obsessive'], ect: ['electroconvulsive', ' ect'], mse: ['mental status', 'mental state', 'mse'], nms: ['neuroleptic malignant'], mhca: ['mental healthcare act', 'the act'], mha: ['mental healthcare act'],
    cbt: ['cognitive behav', 'cbt'], adhd: ['adhd', 'attention-deficit', 'attention deficit'], asd: ['autis'], autism: ['autis'], idd: ['intellectual disab'], sld: ['learning disorder', 'learning disab'],
    dsh: ['self-harm', 'self harm', 'suicid'], suicide: ['suicid'], suicidal: ['suicid'], bpad: ['bipolar'], bipolar: ['bipolar', 'mania'], mdd: ['depress'], depression: ['depress'], gad: ['generalised anxiety', 'anxiety'],
    ptsd: ['post-traumatic', 'posttraumatic', 'trauma'], eps: ['extrapyramidal', 'dystonia', 'movement disorder'], dts: ['delirium tremens', 'alcohol withdrawal'], ads: ['alcohol'], sud: ['substance'],
    clp: ['liaison'], liaison: ['liaison', 'referral'], drp: ['district residency'], dmhp: ['district mental health'], jc: ['journal club'], rct: ['randomi'], iec: ['ethics committee', 'ethics'], ctri: ['trials registry', 'ctri', 'registration'],
    lama: ['against medical advice', 'leave against', 'discharge'], dama: ['against medical advice', 'discharge'], sbar: ['sbar', 'call a senior', 'call to'], ipass: ['i-pass', 'handover'], handoff: ['handover'], handing: ['handover'],
    ssri: ['antidepress'], cloz: ['clozapine'], fep: ['first-episode', 'first episode'], scz: ['schizophren'], schizophrenia: ['schizophren'], dissertation: ['thesis', 'dissertation'], synopsis: ['protocol', 'synopsis'],
    mmse: ['cognitive', 'hmse', 'moca'], bpsd: ['behavioural and psychological', 'dementia'], pocso: ['pocso', 'abuse'], ndps: ['ndps', 'narcotic'], rpwd: ['rpwd', 'disabilit'], udid: ['disability certif'], opd: ['opd', 'outpatient'],
    nbe: ['dnb', 'nbems'], dnb: ['dnb', 'nbems'], osce: ['osce', 'short case', 'mock'], mcq: ['mcq', 'question'], notes: ['note'], summary: ['summary'], certificate: ['certificate', 'letter'], stats: ['statistic', 'sample size'],
    burnout: ['burnout', 'wellbeing', 'heavy week', 'needs support', 'some support'], tired: ['heavy week', 'wellbeing', 'rest'], leave: ['leave'], logbook: ['logbook', 'log '], roster: ['roster', 'rota'], rota: ['roster', 'rota']
  };
  function alts(t) { var s = SYN[t]; return s ? (s.indexOf(t) < 0 && t.length > 4 ? s.concat([t]) : s) : [t]; }
  /* Small words dropped from a search typed as a sentence, so that "I do not know how to start my thesis" finds the thesis tools. */
  var STOP = {}; "i i'm im a an the to my me do don't dont does not no how what when where why is am are was can can't cant cannot could need want have has had with for of in on at and or it this that these know should would we our be been get got about some any just very really please help".split(' ').forEach(function (w) { STOP[w] = 1; });
  function runSearch(q) {
    var words = q.toLowerCase().replace(/[?!.,;:"]/g, ' ').split(/\s+/).filter(Boolean), kept = words.filter(function (w) { return !STOP[w]; });
    var toks = (kept.length ? kept : words).map(alts); if (!toks.length || !INDEX) return [];
    var out = [];
    INDEX.forEach(function (e) {
      var title = e[0].toLowerCase(), all = ' ' + title + ' ' + (e[3] || '').toLowerCase();
      if (!toks.every(function (al) { return al.some(function (t) { return all.indexOf(t) >= 0; }); })) return;
      var sc = toks.reduce(function (a, al) { var best = 0; al.forEach(function (t) { var i = title.indexOf(t.trim()); best = Math.max(best, i === 0 ? 4 : i > 0 ? 2 : 0); }); return a + best; }, 0) + (e[2] === 'Tool' ? 1 : 0);
      out.push([sc, e]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    return out.slice(0, 14).map(function (x) { return x[1]; });
  }
  D.runSearch = function (q) { if (!INDEX) buildIndex(window.DWW_DATA); return runSearch(q); };
  function openSearch() {
    D.modal('Search the toolkit', '<input id="sq" type="search" placeholder="What are you trying to do?" autocomplete="off" aria-label="Search"><ul class="sres" id="sres" aria-live="polite"><li class="muted">A task, a topic or a tool. For example: discharge summary, catatonia, sample size.</li></ul>');
    var q = document.getElementById('sq'), r = document.getElementById('sres');
    var show = function () {
      var v = q.value.trim(); if (!v) { r.innerHTML = '<li class="muted">A task, a topic or a tool. For example: discharge summary, catatonia, sample size.</li>'; return; }
      var hits = runSearch(v);
      r.innerHTML = hits.length ? hits.map(function (e) { return '<li><a href="' + e[1] + '"><span>' + D.esc(e[0]) + '</span><small>' + D.esc(e[2]) + '</small></a></li>'; }).join('') : '<li class="muted">Nothing found. Try a shorter word.</li>';
    };
    q.addEventListener('input', show);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = r.querySelector('a'); if (a) location.href = a.getAttribute('href'); } });
    r.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) { D.closeModal(); var h = a.getAttribute('href'); if (h.split('#')[0] === here) { setTimeout(function () { location.href = h; if (h.indexOf('#') < 0) location.reload(); }, 0); } } });
    loadData().then(function (X) { buildIndex(X); show(); });
    q.focus();
  }
  D.openSearch = openSearch;
  var top = document.querySelector('.top .wrap');
  if (top) {
    var sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'srch'; sb.setAttribute('aria-label', 'Search the toolkit');
    sb.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Search</span>';
    sb.addEventListener('click', openSearch);
    top.appendChild(sb);
    document.addEventListener('keydown', function (e) { if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); openSearch(); } });
  }

  /* ---------- offline use, outside Claude ---------- */
  try {
    if ('serviceWorker' in navigator && location.protocol === 'https:' && !D.inClaude && !/claude/i.test(location.hostname)) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    }
  } catch (e) {}
})();

/* ---- MORE: the place you were last in, and a look at a backup before it is restored.
   Shared by both editions. The last place is kept with the display settings, on this device only, and can be forgotten from the home page. ---- */
(function () {
  var D = window.DWW; if (!D || !D.store) return;
  var UI = D.ui || (D.ui = D.store.get('ui', null) || {});
  var file = location.pathname.split('/').pop() || 'index.html';

  function note() {
    var h = (location.hash || '').slice(1), id = h.split(':')[0], tab = null;
    [].forEach.call(document.querySelectorAll('#tabs a[href^="#"]'), function (a) { if (!tab && id && a.getAttribute('href') === '#' + id) tab = a; });
    var room = ((document.querySelector('h1') || {}).textContent || document.title || '').trim();
    UI.last = { u: file + (h ? '#' + h : ''), t: (room + (tab ? ': ' + tab.textContent.trim() : '')).slice(0, 120), d: D.iso(D.today()) };
    D.store.set('ui', UI);
  }
  if (file !== 'index.html') { note(); window.addEventListener('hashchange', note); }

  var el = document.getElementById('resume'), L = UI.last;
  if (el && L && typeof L.u === 'string' && /^[a-z0-9]+\.html(#[\w:.\-]*)?$/i.test(L.u) && D.parseD(L.d) && D.days(D.parseD(L.d), D.today()) <= 30) {
    el.innerHTML = 'Continue where you left off: <a href="' + D.esc(L.u) + '">' + D.esc(L.t || 'the last page you opened') + '</a> <button type="button" class="link" id="resumeX">Forget this</button>';
    el.hidden = false;
    document.getElementById('resumeX').addEventListener('click', function () { delete UI.last; D.store.set('ui', UI); el.hidden = true; });
  }

  /* iPhone and iPad: Safari can clear what a site has saved after seven days without a visit, unless the site is on the Home Screen.
     Say so once, on the home page, to people who chose to keep their work on this device. */
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var onHome = window.navigator.standalone === true || !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (el && ios && !onHome && !UI.iosOk && D.device && D.device() === 'own') {
    var note1 = document.createElement('div'); note1.className = 'iosnote'; note1.setAttribute('role', 'note');
    note1.innerHTML = '<b>On an iPhone or iPad.</b> Safari can clear what you have saved here if you do not open this site for seven days. Add it to your Home Screen (the Share button, then Add to Home Screen), and save a backup now and then. <a href="about.html#data">Back up</a> <button type="button" class="link" id="iosOk">I have done this</button>';
    el.parentNode.insertBefore(note1, el);
    document.getElementById('iosOk').addEventListener('click', function () { UI.iosOk = true; D.store.set('ui', UI); note1.parentNode.removeChild(note1); });
  }

  /* About page: the facts that go out of date (config.js, facts), and today's date for the citation. */
  var fb = document.getElementById('factsBox'), FACTS = (D.CFG && D.CFG.facts) || [];
  if (fb) {
    var t0 = D.today();
    fb.innerHTML = FACTS.length ? '<ul class="factlist">' + FACTS.map(function (f) {
      var d = f.d ? D.parseD(f.d) : null, stale = !d || D.days(d, t0) > 365;
      return '<li><b>' + D.esc(f.t) + '</b><span>Used in: ' + D.esc(f.where || '') + '</span><span>Source: ' + D.esc(f.src || '') + '</span><span>' +
        (d ? 'Last checked ' + D.esc(D.fmt(d)) + '. ' + D.esc(f.how || '') : '') + (stale ? ' <span class="flag">' + (d ? 'Over a year ago: check again' : 'Not checked since it was written') + '</span>' : '') + '</span></li>';
    }).join('') + '</ul>' : '<p class="muted">None listed.</p>';
  }
  var cd = document.getElementById('citeDate');
  if (cd) { var t1 = D.today(); cd.textContent = t1.getFullYear() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][t1.getMonth()] + ' ' + t1.getDate(); }

  /* Show what a backup file holds, and what it would change here, before anything is written. */
  D.restoreAsk = function (text) {
    var o = null, mine = '';
    try { o = JSON.parse(text); } catch (e) { o = null; }
    if (!o || !o.data || typeof o.data !== 'object' || Array.isArray(o.data)) throw new Error('Not a toolkit backup');
    try { mine = JSON.parse(D.backupText()).app || ''; } catch (e) { mine = ''; }
    if (o.app && mine && o.app !== mine) {
      D.modal('This backup is from the other edition', '<p>This file was saved from ' + (/faculty/i.test(o.app) ? 'the Faculty Edition' : 'the PG Edition') + '. Open that edition and restore it there.</p><p>Nothing has been changed on this device.</p>');
      return;
    }
    var skip = ['meta', 'ui'], cur = D.store.all();
    var parts = Object.keys(o.data).filter(function (k) { return skip.indexOf(k) < 0; });
    var nw = 0, ch = 0, same = 0;
    parts.forEach(function (k) { if (!(k in cur)) nw++; else if (JSON.stringify(cur[k]) === JSON.stringify(o.data[k])) same++; else ch++; });
    var stay = Object.keys(cur).filter(function (k) { return skip.indexOf(k) < 0 && !(k in o.data); }).length;
    var when = o.saved ? new Date(o.saved) : null, wtxt = when && !isNaN(when.getTime()) ? 'Saved on ' + D.esc(D.fmt(when)) + '. ' : '';
    var n = function (x, one, many) { return '<li><b>' + x + '</b> ' + (x === 1 ? one : many) + '</li>'; };
    D.modal('Restore this backup?',
      '<p>' + wtxt + 'The file holds ' + parts.length + (parts.length === 1 ? ' part' : ' parts') + ' of your work.</p><ul>' +
      n(nw, 'part is new to this device', 'parts are new to this device') +
      n(ch, 'part will replace what is here now', 'parts will replace what is here now') +
      n(same, 'part is the same as here', 'parts are the same as here') +
      n(stay, 'part on this device is not in the file, and will stay as it is', 'parts on this device are not in the file, and will stay as they are') +
      '</ul>' + (ch ? '<p>What is replaced cannot be brought back unless you save this device first.</p>' : '<p>Nothing on this device will be overwritten.</p>'),
      [{ label: 'Cancel' },
       { label: 'Save this device first', fn: function () { D.saveBackup(); return true; } },
       { label: 'Restore', primary: true, fn: function () { D.restoreText(text); D.toast('Backup restored'); setTimeout(function () { location.reload(); }, 900); } }]);
  };
})();
