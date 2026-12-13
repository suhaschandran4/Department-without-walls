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
  D.tier = function (id) { return /^(rc\.|lab\.|ph$|enc$|restart$|first$|hard$|unwritten$|post\.emer$|cm\.after$|cm\.online$|cm\.voice$|rules$|nmc$|scales$|awards$|page\.(cases|planner|thesis|practice|labs)\.html$)/.test(id) ? 1 : 2; };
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
    ['The fragmented chart: one story from six notes that disagree', 'cases.html#chart', 'Tool', 'fragmented chart synthesis longitudinal summary conflicting records collateral discrepancy old notes discharge summary reconstruct chronology provenance'],
    ['The one-line summary, before you call a senior', 'practice.html#oneline', 'Tool', 'one line summary problem representation sbar call consultant handover concise present telephone'],
    ['Rating scales: a directory', 'practice.html#scales', 'Tool', 'rating scale scales panss hamd ham-d madrs ymrs ybocs phq gad mmse moca hmse aims ciwa bprs cgi copyright licence permission questionnaire instrument tool thesis'],
    ['Beyond the interview: physical, neurological and cognitive examination, tests and reports', 'labs.html#exam', 'Tool', 'physical examination neurological neurology cognitive bedside investigations laboratory blood tests sodium thyroid ecg eeg mri scan psychologist report iq psychometric organic red flags'],
    ['Sensitive interviewing', 'labs.html#sensitive', 'Tool', 'sexual history sex violence domestic abuse childhood trauma gender sexuality lgbt money debt alcohol confidentiality private ask difficult questions pocso'],
    ['Ethics in ten situations', 'labs.html#ethics', 'Tool', 'ethics legal law certificate court employer covert medication consent capacity confidentiality restraint photograph error mistake minor adolescent forensic mhca'],
    ['Thesis viva: questions examiners ask', 'thesis.html#viva', 'Tool', 'thesis viva defence defend dissertation examiner questions rehearsal two minutes'],
    ['A two-year course: a plan for 24 months', 'planner.html#two', 'Tool', 'dpm diploma dnb post diploma two year 24 months secondary plan'],
    ['Awards of the Indian Psychiatric Society', 'planner.html#awards', 'Tool', 'ips awards murugappan poster bhagwat young psychiatrist dube poona bpss tilak venkoba rao zonal quiz ancips award paper best paper pg award membership jspn fellowship'],
    ['Applications: CV, fellowship, award, interview, starting practice', 'planner.html#apply', 'Tool', 'cv curriculum vitae resume fellowship award grant application statement of purpose interview senior resident job private practice clinic career referee'],
    ['Abstract counter for a conference', 'academics.html#conf', 'Also called', 'word count character count abstract limit counter structured title'],
    ['My shelf: places you have saved', 'index.html', 'Also called', 'shelf saved favourites favorite bookmark star keep place'],
    ['The statistics in a paper, for journal club', 'academics.html#stats', 'Tool', 'statistics stats journal club p value confidence interval odds ratio effect size interpret data results table numbers where to read'],
    ['Pin board and this week\'s goals', 'record.html#pins', 'Tool', 'pin post-it postit note save remember viva question rounds landmark article weekly goal tick track'],
    ['What the NMC asks, and where this toolkit helps', 'planner.html#nmc', 'Tool', 'nmc requirements guideline eligibility thesis logbook 100 hours psychotherapy rotations postings papers practical'],
    ['Conferences: before, there and after', 'academics.html#conf', 'Tool', 'conference abstract submission poster oral paper symposium cme ancips present'],
    ['Journals and reviewers', 'thesis.html#journal', 'Tool', 'journal choose predatory fake indexed scopus pubmed reviewer comments revision response publish paper'],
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
    ['One-minute feedback note for teachers', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/assessment.html#feedback', 'Tool', 'one minute feedback note teacher quick'],
    ['Residency portfolio', 'record.html#portfolio', 'Tool', 'portfolio cv exit development plan'],
    ['Evidence brief: a journal club that leaves something behind', 'academics.html#formats', 'Tool', 'evidence brief journal club unanswered question'],
    ['Two-question debrief', 'seen.html#debrief', 'Tool', 'debrief reflection end of day question could not answer'],
    ['What I have seen, and what I have not', 'seen.html#log', 'Tool', 'clinical log exposure blind spots not seen'],
    ['Online clinic: bring a case or a thesis problem', 'academics.html#openclinic', 'Tool', 'online clinic echo case discussion teacher hub monthly'],
    ['My university: exam pattern and internal exams', 'planner.html#details', 'Tool', 'university deemed dnb nbems exam pattern internal assessment settings'],
    ['Facilitator guide for a session', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/teaching.html#teach', 'Tool', 'facilitator guide teach session chair teacher run'],
    ['Teaching roster with names', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/department.html#programme', 'Tool', 'roster rota timetable presenters names print'],
    ['First-time thesis guide', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/research.html#stages', 'Tool', 'first time guide supervisor new thesis'],
    ['Contribute and be credited', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/exchange.html#contribute', 'Tool', 'contribute review reviewer credit author case consultant'],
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
    ['For teachers', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/index.html', 'Tool', 'faculty teachers department'],
    ['Quarterly appraisal form', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/assessment.html#review', 'Tool', 'appraisal nmc formative assessment'],
    ['Thesis supervision checklist', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/research.html#stages', 'Tool', 'guide supervision thesis'],
    ['Mentoring', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/mentoring.html', 'Tool', 'mentor mentee meeting'],
    ['Feedback guide', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/assessment.html#feedback', 'Tool', 'feedback observed encounter mini-cex'],
    ['A resident who needs support', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/safe.html#distress', 'Tool', 'struggling difficulty burnout distress support'],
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

  /* The place the reader is in: the page, and the tab if the address names one. */
  function place(full) {
    var h = (location.hash || '').slice(1), id = h.split(':')[0], tab = null;
    [].forEach.call(document.querySelectorAll('#tabs a[href^="#"]'), function (a) { if (!tab && id && a.getAttribute('href') === '#' + id) tab = a; });
    var room = ((document.querySelector('h1') || {}).textContent || document.title || '').trim();
    return { u: file + (full ? (h ? '#' + h : '') : (tab ? '#' + id : '')), t: (room + (tab ? ': ' + tab.textContent.trim() : '')).slice(0, 120) };
  }
  function note() {
    var p = place(true);
    UI.last = { u: p.u, t: p.t, d: D.iso(D.today()) };
    var q = place(false);
    UI.recent = [q].concat((Array.isArray(UI.recent) ? UI.recent : []).filter(function (x) { return x && x.u !== q.u; })).slice(0, 6);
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
  /* ---- My shelf: places the reader has saved, kept with the display settings on this device. ---- */
  var FAVMAX = 12, OKU = /^[a-z0-9]+\.html(#[\w:.\-]*)?$/i;
  function favs() { if (!Array.isArray(UI.favs)) UI.favs = []; return UI.favs; }
  var anchor = document.getElementById('tabs') || document.querySelector('.pagehead');
  if (anchor && file !== 'index.html' && file !== 'start.html') {
    var row = document.createElement('p'); row.className = 'favrow noprint';
    row.innerHTML = '<button type="button" class="small" id="favBtn" aria-pressed="false">Save this place</button><button type="button" class="small" id="remBtn">Remind me</button><button type="button" class="small" id="clsBtn">Classroom view</button><span class="small muted" id="favMsg" role="status"></span>';
    anchor.parentNode.insertBefore(row, anchor.nextSibling);
    var favB = document.getElementById('favBtn'), favM = document.getElementById('favMsg');
    var paint = function () {
      var p = place(false), on = favs().some(function (x) { return x && x.u === p.u; });
      favB.setAttribute('aria-pressed', on ? 'true' : 'false'); favB.textContent = on ? 'Saved to my shelf' : 'Save this place';
    };
    favB.addEventListener('click', function () {
      var p = place(false), L = favs(), i = -1;
      L.forEach(function (x, k) { if (x && x.u === p.u) i = k; });
      if (i >= 0) { L.splice(i, 1); favM.textContent = 'Removed from your shelf.'; }
      else if (L.length >= FAVMAX) { favM.textContent = 'Your shelf holds ' + FAVMAX + ' places. Remove one on the home page first.'; return; }
      else { L.push(p); favM.textContent = 'Saved. Your shelf is on the home page.'; }
      D.store.set('ui', UI); paint();
    });
    window.addEventListener('hashchange', function () { favM.textContent = ''; paint(); });
    paint();
  }
  if (el) {
    var shelf = document.createElement('p'); shelf.className = 'resume myshelf'; shelf.id = 'myshelf'; shelf.hidden = true;
    el.parentNode.insertBefore(shelf, el.nextSibling);
    var drawShelf = function () {
      var L = favs().filter(function (x) { return x && typeof x.u === 'string' && OKU.test(x.u); });
      shelf.hidden = !L.length;
      shelf.innerHTML = L.length ? '<b>My shelf</b>' + L.map(function (x) {
        return '<span class="shelfi"><a href="' + D.esc(x.u) + '">' + D.esc(x.t || x.u) + '</a><button type="button" class="link" data-unfav="' + D.esc(x.u) + '" aria-label="Remove ' + D.esc(x.t || x.u) + ' from my shelf">Remove</button></span>';
      }).join('') : '';
    };
    shelf.addEventListener('click', function (e) {
      var b = e.target.closest('[data-unfav]'); if (!b) return;
      var u = b.getAttribute('data-unfav'); UI.favs = favs().filter(function (x) { return x && x.u !== u; });
      D.store.set('ui', UI); drawShelf();
    });
    drawShelf();
  }

  /* ---- Form only: on a section that has a form, hide the explanation around it. The review stamp and the form's own caution stay. ---- */
  var fforms = document.querySelectorAll('main section [data-form]');
  if (fforms.length) {
    var fsecs = [];
    [].forEach.call(fforms, function (f) { var s = f.closest('section'); if (s && fsecs.indexOf(s) < 0) fsecs.push(s); });
    fsecs.forEach(function (s) {
      [].forEach.call(s.children, function (c) {
        var keep = c.tagName === 'H2' || c.hasAttribute('data-form') || c.hasAttribute('data-stamp') || c.hasAttribute('data-held') || !!c.querySelector('[data-form]');
        if (!keep) c.classList.add('fo-x');
      });
      var bar = document.createElement('p'); bar.className = 'fo-bar noprint';
      bar.innerHTML = '<button type="button" class="small" data-fo aria-pressed="false">Form only</button><span class="small muted" data-fot></span>';
      var h2 = s.querySelector('h2');
      if (h2 && h2.parentNode === s) s.insertBefore(bar, h2.nextSibling); else s.insertBefore(bar, s.firstChild);
    });
    var setFO = function (on) {
      document.documentElement.classList.toggle('fo', !!on);
      [].forEach.call(document.querySelectorAll('[data-fo]'), function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      [].forEach.call(document.querySelectorAll('[data-fot]'), function (t) { t.textContent = on ? 'The explanation is hidden on every page that has a form. Press again to show it.' : 'Hides the explanation and leaves the form.'; });
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fo]'); if (!b) return;
      UI.formonly = !UI.formonly; D.store.set('ui', UI); setFO(UI.formonly);
    });
    setFO(!!UI.formonly);
  }
  /* ================= 0.20 and 0.12: getting around, and five small tools ================= */
  var HTML = document.documentElement;
  var FACED = /faculty/i.test(((document.querySelector('.edition') || {}).textContent) || '');
  var PUB = FACED ? 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/' : 'https://suhaschandran4.github.io/Department-without-walls/';
  var HOMEP = file === 'index.html';
  var VER = (D.CFG || {}).version || '';
  var IDS2 = /\b(\d{6,}|uhid|ip no|op no|mrd|aadhaar)\b/i;
  var closeM = function () { var m = document.querySelector('.modal.open'); if (m) m.classList.remove('open'); };
  var icon = function (d) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var okPlace = function (x) { return x && typeof x.u === 'string' && OKU.test(x.u); };

  /* The first visit is over. The script in the head reads ui.seen on the next page, and on a phone folds the top of the page. */
  if (!UI.seen) { UI.seen = 1; D.store.set('ui', UI); }
  var dbw = document.querySelector('.draftbar .wrap');
  if (dbw) [].slice.call(dbw.childNodes).forEach(function (n) {
    if (n.nodeType === 3 && n.nodeValue.trim()) { var sp = document.createElement('span'); sp.className = 'dbmore'; sp.textContent = n.nodeValue; dbw.replaceChild(sp, n); }
  });

  /* A colour for each wing, carried by the room header, the menu and the room cards. */
  var WING = FACED ? { 'tools.html': 'front', 'about.html': 'front', 'teaching.html': 'clin', 'supervision.html': 'clin', 'therapy.html': 'clin', 'assessment.html': 'assess', 'exams.html': 'assess', 'mentoring.html': 'res', 'development.html': 'res', 'research.html': 'res', 'fellows.html': 'res',
      'department.html': 'dept', 'safe.html': 'dept', 'commons.html': 'dept', 'exchange.html': 'dept', 'academy.html': 'grow', 'learning.html': 'grow', 'lab.html': 'grow', 'edresearch.html': 'grow' }
    : { 'planner.html': 'plan', 'record.html': 'plan', 'seen.html': 'clin', 'cases.html': 'clin', 'practice.html': 'clin', 'labs.html': 'clin', 'postings.html': 'clin', 'academics.html': 'acad', 'thesis.html': 'acad', 'atlas.html': 'acad', 'common.html': 'share', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/index.html': 'share' };
  if (WING[file]) document.body.setAttribute('data-wing', WING[file]);
  var tagWing = function (sel) { [].forEach.call(document.querySelectorAll(sel), function (a) { var w = WING[(a.getAttribute('href') || '').split('#')[0]]; if (w) a.setAttribute('data-wing', w); }); };
  tagWing('a.rcard[href], .plan a.room[href]');
  /* The key: each wing's shape and colour beside its name. Faculty home has a heading for each wing; the PG floor plan gets one line under it. */
  [].forEach.call(document.querySelectorAll('h3.wingh'), function (h) {
    var box = h.nextElementSibling, c = box && box.querySelector('a.rcard[data-wing]'); if (!c) return;
    var i = document.createElement('i'); i.className = 'wshape'; i.setAttribute('data-wing', c.getAttribute('data-wing')); i.setAttribute('aria-hidden', 'true'); h.insertBefore(i, h.firstChild);
  });
  var planEl = document.querySelector('.plan');
  if (planEl && !FACED && planEl.querySelector('a.room[data-wing]')) {
    var lg = document.createElement('p'); lg.className = 'winglegend';
    lg.innerHTML = [['plan', 'Planning and record'], ['clin', 'Clinical work'], ['acad', 'Academic work'], ['share', 'With your teachers']].map(function (x) { return '<span><i class="wshape" data-wing="' + x[0] + '" aria-hidden="true"></i>' + x[1] + '</span>'; }).join('');
    planEl.parentNode.insertBefore(lg, planEl.nextSibling);
  }
  /* the floor plan opens in a dialog from the room header and from the bar at the foot: colour its rooms once it is drawn */
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('button.minimap, [data-bb="rooms"]')) setTimeout(function () { tagWing('.modal.open .fplan a[href]'); }, 0); });

  /* All the sections of a room in one list, and the open one kept in view in the strip. */
  var tabsEl = document.getElementById('tabs'), tlinks = tabsEl ? [].slice.call(tabsEl.querySelectorAll('a[href^="#"]')) : [];
  var curTab = function () { var id = (location.hash || '').slice(1).split(':')[0], hit = null; tlinks.forEach(function (a) { if (a.getAttribute('href') === '#' + id) hit = a; }); return hit || tlinks[0] || null; };
  var secOf = function (a) { return a ? document.getElementById(a.getAttribute('href').slice(1)) : null; };
  if (tlinks.length > 3) {
    var asb = document.createElement('button'); asb.type = 'button'; asb.className = 'allsec noprint'; asb.id = 'allSec';
    asb.innerHTML = icon('<path d="M4 6h16M4 12h16M4 18h16"/>') + '<span>All ' + tlinks.length + ' sections</span>';
    tabsEl.parentNode.insertBefore(asb, tabsEl);
    asb.addEventListener('click', function () {
      var c = curTab();
      D.modal('Sections in this room', '<ol class="seclist">' + tlinks.map(function (a) { return '<li><a href="' + a.getAttribute('href') + '"' + (a === c ? ' aria-current="true"' : '') + '>' + D.esc(a.textContent.trim()) + '</a></li>'; }).join('') + '</ol>', [{ label: 'Close' }]);
    });
    var reveal = function () { var c = curTab(); if (!c) return; var r = c.getBoundingClientRect(), t = tabsEl.getBoundingClientRect(); if (r.left < t.left || r.right > t.right) tabsEl.scrollLeft += r.left - t.left - 12; };
    window.addEventListener('load', function () { setTimeout(reveal, 80); });
    window.addEventListener('hashchange', function () { setTimeout(reveal, 40); });
  }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.modal .seclist a, .modal .shelfsheet a'); if (a) closeM(); });

  /* Previous and next at the foot of each section. */
  if (tlinks.length > 1) {
    var addNav = function (i) {
      var s = secOf(tlinks[i]); if (!s || [].some.call(s.children, function (c) { return c.className === 'secnav noprint'; })) return;
      var pv = tlinks[i - 1], nx = tlinks[i + 1], n = document.createElement('nav'); n.className = 'secnav noprint'; n.setAttribute('aria-label', 'Other sections of this room');
      n.innerHTML = (pv ? '<a class="pv" href="' + pv.getAttribute('href') + '"><small>Previous</small>' + D.esc(pv.textContent.trim()) + '</a>' : '<span></span>') +
        (nx ? '<a class="nx" href="' + nx.getAttribute('href') + '"><small>Next</small>' + D.esc(nx.textContent.trim()) + '</a>' : '<span></span>');
      s.appendChild(n);
    };
    tlinks.forEach(function (a, i) { addNav(i); });
    var again = function () { var c = curTab(); if (c) addNav(tlinks.indexOf(c)); };
    window.addEventListener('load', function () { setTimeout(again, 120); }); window.addEventListener('hashchange', function () { setTimeout(again, 60); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.secnav a'); if (!a) return;
      setTimeout(function () { var el2 = document.getElementById('allSec') || tabsEl, y = el2.getBoundingClientRect().top + window.pageYOffset - 76; window.scrollTo(0, Math.max(0, y)); }, 50);
    });
  }

  /* "On this page" for a section with four or more parts of its own. */
  var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  [].forEach.call(document.querySelectorAll('main section[id]'), function (s) {
    var hs = [].filter.call(s.children, function (c) { return c.tagName === 'H3'; });
    if (hs.length < 4) return;
    var p = document.createElement('p'); p.className = 'onpage noprint fo-x';
    p.innerHTML = '<b>On this page</b>' + hs.map(function (h, i) { return '<button type="button" data-onp="' + i + '">' + D.esc(h.textContent.trim()) + '</button>'; }).join('');
    s.insertBefore(p, hs[0]);
    p.addEventListener('click', function (e) {
      var b = e.target.closest('[data-onp]'); if (!b) return; var h = hs[+b.getAttribute('data-onp')];
      window.scrollTo({ top: Math.max(0, h.getBoundingClientRect().top + window.pageYOffset - 80), behavior: calm ? 'auto' : 'smooth' });
      h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (err) {}
    });
  });

  /* One line under each section's title: how long it takes, how many sheets it has, and whether what is typed is kept. Worked out from the page itself. */
  var toolLine = function () {
    var s = secOf(curTab()); if (!s || s.hidden) return;
    var h2 = null; [].forEach.call(s.children, function (c) { if (!h2 && c.tagName === 'H2') h2 = c; if (c.className === 'toolline small') h2 = false; });
    if (!h2) return;
    var count = function (t) { return ((t || '').match(/\S+/g) || []).length; };
    var words = count(s.innerText), holders = [].slice.call(s.querySelectorAll('[data-form]'));
    holders.forEach(function (f) { words -= count(f.innerText); });
    var forms = holders.map(function (f) { return (window.DWWF_FORMS || {})[f.getAttribute('data-form')]; }).filter(Boolean);
    var mins = Math.max(1, Math.round(Math.max(0, words) / 180)), t = 'About ' + mins + (mins === 1 ? ' minute' : ' minutes') + ' to read.';
    if (forms.length) {
      var kept = forms.filter(function (f) { return f.keep && f.keep !== 'none'; }).length, one = forms.length === 1;
      t += ' ' + forms.length + (one ? ' sheet' : ' sheets') + ' to fill. ' + (kept === forms.length ? 'What you type in ' + (one ? 'it' : 'them') + ' is kept on this device.' : (kept === 0 ? 'What you type is not kept: download or copy it.' : 'Some sheets are kept on this device and some are not: each one says.'));
      if (forms.some(function (f) { return f.share; })) t += ' A resident and a teacher can pass a sheet to each other as a file.';
    }
    var p = document.createElement('p'); p.className = 'toolline small'; p.textContent = t;
    s.insertBefore(p, h2.nextSibling);
  };
  if (tlinks.length) { window.addEventListener('load', function () { setTimeout(toolLine, 200); }); window.addEventListener('hashchange', function () { setTimeout(toolLine, 120); }); }

  /* Home page: recent places, what is new, and an Install button where the browser offers one. */
  if (el) {
    var rec = (Array.isArray(UI.recent) ? UI.recent : []).filter(okPlace).slice(1, 6);
    if (rec.length) {
      var rp = document.createElement('p'); rp.className = 'resume recentp'; rp.id = 'recent';
      rp.innerHTML = '<b>Recent</b>' + rec.map(function (x) { return '<a href="' + D.esc(x.u) + '">' + D.esc(x.t || x.u) + '</a>'; }).join('');
      var after = document.getElementById('myshelf') || el; after.parentNode.insertBefore(rp, after.nextSibling);
    }
    var news = function () {
      var np = document.createElement('p'); np.className = 'resume whatsnew'; np.id = 'whatsnew';
      np.innerHTML = '<b>New in version ' + D.esc(VER) + '.</b> ' + D.esc((D.CFG || {}).news || '') + ' <a href="about.html#changes">What changed</a> <button type="button" class="link" id="newsOk">Got it</button>';
      el.parentNode.insertBefore(np, el);
      document.getElementById('newsOk').addEventListener('click', function () { UI.ver = VER; D.store.set('ui', UI); np.parentNode.removeChild(np); });
    };
    if (VER) { if (!UI.ver) { if (UI.last) news(); else { UI.ver = VER; D.store.set('ui', UI); } } else if (UI.ver !== VER) news(); }
    var ip = document.createElement('p'); ip.className = 'resume'; ip.id = 'installP'; ip.hidden = true;
    ip.innerHTML = '<button type="button" class="link" id="instBtn" style="margin-left:0">Install this toolkit on this device</button> <span class="small">It then opens like an app, and works without a connection.</span>';
    el.parentNode.insertBefore(ip, el.nextSibling);
    var inst = null;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); inst = e; ip.hidden = false; });
    window.addEventListener('appinstalled', function () { ip.hidden = true; inst = null; });
    document.getElementById('instBtn').addEventListener('click', function () { if (!inst) return; inst.prompt(); var done = function () { ip.hidden = true; inst = null; }; if (inst.userChoice && inst.userChoice.then) inst.userChoice.then(done, done); else done(); });
  }

  /* A mark in the header when the device is offline. */
  var tw = document.querySelector('.top .wrap');
  if (tw) {
    var om = document.createElement('span'); om.className = 'offmark'; om.setAttribute('role', 'status'); om.hidden = true;
    tw.insertBefore(om, tw.children[1] || null);
    var setOff = function () { var off = navigator.onLine === false; om.textContent = off ? 'Offline: your work is still here' : ''; om.hidden = !off; };
    window.addEventListener('online', setOff); window.addEventListener('offline', setOff); setOff();
  }

  /* The floating Home button has nothing to do on the home page itself. */
  if (HOMEP) { var hf = document.querySelector('.homefab'); if (hf) hf.style.display = 'none'; }

  /* A bar at the foot of a phone screen: home, search, my shelf, rooms. On a phone it takes the place of the menu and the floating Home button. */
  if (file !== 'start.html' && tw) {
    var bb = document.createElement('nav'); bb.className = 'botbar noprint'; bb.setAttribute('aria-label', 'Quick access');
    bb.innerHTML = '<a href="index.html"' + (HOMEP ? ' aria-current="page"' : '') + '>' + icon('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>') + '<span>Home</span></a>' +
      '<button type="button" data-bb="search">' + icon('<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>') + '<span>Search</span></button>' +
      '<button type="button" data-bb="shelf">' + icon('<path d="M6 3h12v18l-6-4-6 4z"/>') + '<span>My shelf</span></button>' +
      '<button type="button" data-bb="rooms">' + icon('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>') + '<span>Rooms</span></button>';
    document.body.appendChild(bb); HTML.classList.add('has-bot');
    bb.addEventListener('click', function (e) {
      var b = e.target.closest('[data-bb]'); if (!b) return; var k = b.getAttribute('data-bb');
      if (k === 'search' && D.openSearch) D.openSearch();
      if (k === 'rooms') { if (D.openPlan) D.openPlan(); else location.href = 'index.html'; }
      if (k === 'shelf') {
        var L = favs().filter(okPlace), R = (Array.isArray(UI.recent) ? UI.recent : []).filter(okPlace).slice(0, 5);
        var li = function (x) { return '<li><a href="' + D.esc(x.u) + '">' + D.esc(x.t || x.u) + '</a></li>'; };
        D.modal('My shelf', '<div class="shelfsheet"><h3>Saved</h3>' + (L.length ? '<ul>' + L.map(li).join('') + '</ul>' : '<p class="muted">Nothing saved yet. Open a section and press "Save this place".</p>') +
          '<h3>Recent</h3>' + (R.length ? '<ul>' + R.map(li).join('') + '</ul>' : '<p class="muted">Nothing yet.</p>') + '</div>', [{ label: 'Close' }]);
      }
    });
  }

  /* Remind me: a calendar file for this section. The file holds the section's name and public address, and a note if one is typed. */
  var remB = document.getElementById('remBtn');
  if (remB) remB.addEventListener('click', function () {
    var p = place(false), d0 = D.iso(D.addDays(D.today(), 7));
    D.modal('Remind me', '<p>This saves a calendar file for this section. Open the file to add it to the calendar on your phone or computer. Nothing is sent anywhere.</p>' +
      '<div class="field"><label for="remD">On</label><input type="date" id="remD" value="' + d0 + '"></div>' +
      '<div class="field"><label for="remR">Repeat</label><select id="remR"><option value="">Once</option><option value="WEEKLY">Every week</option><option value="MONTHLY">Every month</option></select></div>' +
      '<div class="field"><label for="remN">A note to yourself (optional)</label><input type="text" id="remN" maxlength="80" placeholder="No names or numbers"></div><p class="small" id="remMsg" role="status" style="min-height:1.3em"></p>',
      [{ label: 'Cancel' }, { label: 'Save the calendar file', primary: true, fn: function () {
        var d = D.parseD(document.getElementById('remD').value), note = document.getElementById('remN').value.trim(), rr = document.getElementById('remR').value, msg = document.getElementById('remMsg');
        if (!d) { msg.textContent = 'Choose a date.'; return true; }
        if (IDS2.test(note)) { msg.textContent = 'That looks like an ID number. Leave it out.'; return true; }
        var ymd = function (x) { return x.getFullYear() + ('0' + (x.getMonth() + 1)).slice(-2) + ('0' + x.getDate()).slice(-2); };
        var ie = function (t) { return String(t).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\r?\n/g, '\\n'); };
        var title = 'Department Without Walls: ' + (note ? note : p.t), url = PUB + p.u;
        var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IToP//Department Without Walls//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
          'UID:dww' + Date.now().toString(36) + '@department-without-walls', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
          'DTSTART;VALUE=DATE:' + ymd(d), 'DTEND;VALUE=DATE:' + ymd(D.addDays(d, 1)), 'SUMMARY:' + ie(title), 'DESCRIPTION:' + ie(p.t + '\n' + url), 'URL:' + url];
        if (rr) L.push('RRULE:FREQ=' + rr);
        L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + ie(title), 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR');
        (D.saveFile0 || D.saveFile)('Department Without Walls reminder.ics', L.join('\r\n'), 'text/calendar');
      } }]);
  });

  /* Classroom view: one section, large, with nothing else on the screen and a QR code for the room to scan. */
  var clsB = document.getElementById('clsBtn'), wasFull = false;
  var classOff = function () {
    if (!HTML.classList.contains('classroom')) return;
    HTML.classList.remove('classroom');
    ['clsBar', 'clsQr'].forEach(function (i) { var x = document.getElementById(i); if (x) x.parentNode.removeChild(x); });
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (e) {}
    wasFull = false; if (clsB) clsB.focus();
  };
  var classOn = function () {
    if (HTML.classList.contains('classroom')) return;
    var p = place(false), bar = document.createElement('div'); bar.className = 'clsbar'; bar.id = 'clsBar';
    bar.innerHTML = '<span class="clst"><b>Department Without Walls</b> ' + D.esc(p.t) + '</span><span class="clsd">Draft for review</span><span class="clsbtns"><button type="button" id="clsQrT" aria-pressed="true">Hide the QR code</button><button type="button" id="clsExit">Leave classroom view</button></span>';
    document.body.insertBefore(bar, document.body.firstChild);
    var q = document.createElement('div'); q.className = 'clsqr'; q.id = 'clsQr'; q.innerHTML = '<div id="clsQrPic"></div><p>Open this on your phone</p>';
    document.body.appendChild(q);
    HTML.classList.add('classroom');
    var draw = function () { try { var c = window.qrcode(0, 'M'); c.addData(PUB + p.u); c.make(); document.getElementById('clsQrPic').innerHTML = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true }).replace('<svg ', '<svg role="img" aria-label="QR code for this section" '); } catch (e) {} };
    if (window.qrcode) draw(); else { var sc = document.createElement('script'); sc.src = 'qr.js?v=' + encodeURIComponent(VER); sc.onload = draw; document.head.appendChild(sc); }
    try { if (HTML.requestFullscreen) { var fr = HTML.requestFullscreen(); if (fr && fr.catch) fr.catch(function () {}); } } catch (e) {}
    window.scrollTo(0, 0);
    document.getElementById('clsExit').addEventListener('click', classOff);
    document.getElementById('clsQrT').addEventListener('click', function () { q.hidden = !q.hidden; this.setAttribute('aria-pressed', q.hidden ? 'false' : 'true'); this.textContent = q.hidden ? 'Show the QR code' : 'Hide the QR code'; });
    document.getElementById('clsExit').focus();
  };
  if (clsB) {
    clsB.addEventListener('click', classOn);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !document.querySelector('.modal.open')) classOff(); });
    document.addEventListener('fullscreenchange', function () { if (document.fullscreenElement) wasFull = true; else if (wasFull) classOff(); });
  }
})();
