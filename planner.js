/* My 36 Months */
{
  const D = window.DWW;
  const DATA = window.DWW_DATA || null;
  const $ = (id) => document.getElementById(id);
  let saved = D.getProfile();
  let P = saved || D.exampleProfile();
  let isExample = !saved;

  /* 0.13: while the built-in example is showing, whatever is copied or downloaded from this page says so */
  {
    const sf = D.saveFile, cp = D.copy, dx = D.docx, ic = D.ics;
    D.saveFile0 = sf; D.docx0 = dx;   /* for tools on this page that have no example of their own */
    const EXNOTE = 'EXAMPLE. Made from the built-in example in Department Without Walls, not from a real plan.';
    D.saveFile = (n, d, m) => sf(isExample ? String(n).replace(/(\.[A-Za-z0-9]+)$/, ' EXAMPLE$1') : n, d, m);
    D.copy = (t) => cp(isExample && !/^Department Without Walls(: PG Edition)?, version/.test(String(t)) ? EXNOTE + '\n\n' + t : t);
    D.docx = (b) => dx(isExample ? [{ p: EXNOTE }].concat(b) : b);
    if (ic) D.ics = (ev, name) => ic(isExample ? ev.map((e) => Object.assign({}, e, { title: 'EXAMPLE: ' + e.title })) : ev, isExample ? (name || 'Residency') + ' (example)' : name);
  }
  let selK = null;
  let filter = 'all';
  let warnedExample = false;

  const KIND = {
    gen: ['General', '--c-gen'], cap: ['Child', '--c-cap'], add: ['Addiction', '--c-add'], cl: ['Liaison', '--c-cl'],
    neuro: ['Neurology', '--c-neuro'], comm: ['Community', '--c-comm'], elect: ['Elective', '--c-elect'], med: ['Medicine', '--c-med'],
    foren: ['Forensic', '--c-foren'], psy: ['Psychology', '--c-psy'], drp: ['District', '--c-drp'], other: ['Other', '--c-other']
  };
  const BADGE = { rule: '<span class="badge rule">Rule</span>', uni: '<span class="badge uni">Your university</span>', sug: '<span class="badge sug">Suggested</span>', con: '<span class="badge con">IPS-IToP</span>', own: '<span class="badge sug">Mine</span>' };

  function save() {
    if (isExample) { if (!warnedExample) { D.toast('This is the example. Save your details to keep changes.'); warnedExample = true; } return; }
    if (!D.store.set('profile', P)) D.toast('This browser is not saving data. Use Backup before you leave.');
  }
  function protoDefault(join, course) { return D.iso(D.protoFor(D.parseD(join), D.COURSES[course] ? course : 'md')); }
  function thesisDefault(p) { return D.iso(D.thesisFor(D.parseD(p.join), D.courseOf(p), D.examDate(p))); }
  function uniNote() {
    const c = $('dCourse').value, u = $('dUniType').value; let t = '';
    if (c === 'dnb' || c === 'dnb2') t = '<b>DNB.</b> The plan starts from the NBEMS timelines of November 2023: the protocol within ' + (c === 'dnb2' ? '90 days' : '180 days') + ' of joining and the thesis within ' + (c === 'dnb2' ? '15' : '26') + ' months. NBEMS revised its thesis provisions in 2026, and the dates that bind you depend on your admission session. This toolkit has not read the current notices. So these are early planning dates: when one passes it is marked "Confirm for your batch", never overdue. Confirm them with your institution or NBEMS and enter them above. The other required dates come from NMC rules for MD and are marked for you to check.';
    /* 0.35: the hint under the synopsis date says where that course's default comes from */
    const ph = $('dProtoHint'); if (ph) ph.textContent = c === 'dnb' ? 'Planning date: 180 days from joining (NBEMS, 2023). Confirm for your batch' : (c === 'dnb2' ? 'Planning date: 90 days from joining (NBEMS, 2023). Confirm for your batch' : (c === 'dpm' ? 'Set by your university or board. Until you enter it: end of month 6' : 'Default: end of month 6'));
    else if (u === 'deemed' || u === 'ini') t = '<b>Your institution sets its own pattern and dates.</b> Enter your exam month, your synopsis and thesis deadlines, your internal examinations and your theory paper above. The planner, the mock papers and the answer clock then follow them, not the defaults.';
    else if (u === 'state') t = 'State universities differ in synopsis dates and paper patterns. Ask your department office, and enter them above.';
    $('uniNote').hidden = !t; $('uniNote').innerHTML = t;
  }
  function syncDrp(p) {
    if (!p.rota) p.rota = [];
    if (D.courseMonths(p) === 24 && !p.drpSem && !p.drpStart) { p.rota = p.rota.filter((r) => r.k !== 'drp'); return; }   /* 0.31 */
    const w = D.drpWindow(p); const k = Math.max(1, Math.min(D.courseMonths(p) - 2, D.monthOf(p, w.start)));
    let row = p.rota.find((r) => r.k === 'drp');
    if (!row) { row = { n: 'District Residency Programme', k: 'drp', s: k, d: 3 }; p.rota.push(row); }
    row.s = k; row.d = 3;
  }

  /* ---------- status line ---------- */
  function renderStatus() {
    if (D.courseHead) D.courseHead(P);   /* 0.28: My 24 Months for a two-year course */
    const t = D.today(); const k = D.monthOf(P, t); const kEl = $('kNow');
    if (k < 1) kEl.textContent = 'Starts in ' + D.days(t, D.parseD(P.join)) + ' days';
    else if (k > D.courseMonths(P)) kEl.textContent = 'Residency complete';
    else kEl.innerHTML = 'Month ' + k + ' <small>of ' + D.courseMonths(P) + '</small>';
    const ms = D.milestones(P); const st = ms.map((m) => [m, D.msStatus(m, P, t)]);
    const lateHard = st.filter(([m, s]) => s === 'late' && !m.opt && (m.ty === 'rule' || m.ty === 'uni')).length;
    const late = st.filter(([, s]) => s === 'late').length;
    const soon = st.filter(([, s]) => s === 'soon').length;
    const done = st.filter(([, s]) => s === 'done').length;
    const L = $('light');
    if (lateHard) { L.className = 'light r'; L.textContent = lateHard + ' required date' + (lateHard > 1 ? 's have' : ' has') + ' passed'; }
    else if (late) { L.className = 'light a'; L.textContent = late + ' suggested date' + (late > 1 ? 's' : '') + ' passed'; }
    else if (soon) { L.className = 'light a'; L.textContent = soon + ' due in the next 30 days'; }
    else { L.className = 'light g'; L.textContent = 'Up to date'; }
    $('counts').innerHTML = '<span><b>' + done + '</b> done</span><span><b>' + late + '</b> passed</span><span><b>' + soon + '</b> due in 30 days</span><span><b>' + (ms.length - done - late - soon) + '</b> later</span>';
  }

  /* ---------- the 36-month ribbon ---------- */
  function renderRibbon() {
    const t = D.today(); const now = D.monthOf(P, t); const ms = D.milestones(P); const byK = {};
    ms.forEach((m) => { const k = D.monthOf(P, m.d); (byK[k] = byK[k] || []).push(m); });
    let html = '';
    for (let y = 0; y < D.courseMonths(P) / 12; y++) {
      html += '<div class="yr"><b>Year ' + (y + 1) + '</b>';
      for (let i = 1; i <= 12; i++) {
        const k = y * 12 + i; const s = D.monthStart(P, k); const post = D.postingAt(P, k);
        const kind = post ? (KIND[post.k] || KIND.other) : null; const list = byK[k] || [];
        const dots = list.slice(0, 4).map((m) => { const st = D.msStatus(m, P, t); const c = st === 'done' ? 'done' : (st === 'late' ? 'late' : m.ty); return '<i class="dia ' + c + '"></i>'; }).join('') + (list.length > 4 ? '<span class="more">+' + (list.length - 4) + '</span>' : '');
        const cls = 'cell' + (k < now ? ' past' : '') + (k === now ? ' now' : '');
        const label = 'Month ' + k + ', ' + D.fmtMY(s) + (post ? ', ' + post.n : '') + ', ' + list.length + ' deadline' + (list.length === 1 ? '' : 's');
        html += '<button type="button" class="' + cls + '" data-k="' + k + '" aria-pressed="' + (selK === k) + '"' + (kind ? ' style="--pc:var(' + kind[1] + ')"' : '') + ' title="' + D.esc(label) + '"><span class="ml">' + D.esc(D.fmtM(s)) + '</span><span class="mn">M' + k + '</span><span class="pn">' + (kind ? D.esc(kind[0]) : '') + '</span><span class="dots">' + dots + '</span></button>';
      }
      html += '</div>';
    }
    $('ribbon').innerHTML = html;
    const used = Array.from(new Set((P.rota || []).map((r) => r.k)));
    $('legend').innerHTML = used.map((k) => { const kd = KIND[k] || KIND.other; return '<span><i style="background:var(' + kd[1] + ')"></i>' + D.esc(kd[0]) + '</span>'; }).join('') +
      '<span><i class="dia rule" style="width:10px;height:10px"></i>Rule</span><span><i class="dia uni" style="width:10px;height:10px"></i>University</span><span><i class="dia con" style="width:10px;height:10px"></i>IPS-IToP consensus</span><span><i class="dia sug" style="width:10px;height:10px"></i>Suggested</span><span><i class="dia late" style="width:10px;height:10px"></i>Date passed</span><span><i class="dia done" style="width:10px;height:10px"></i>Done</span>';
  }

  /* ---------- what to focus on, by stage ---------- */
  const FOCUS = [
    [6, 'Year 1, foundations: psychopathology, history taking and the mental status examination; agree your thesis topic; start your first supervised psychotherapy case.'],
    [12, 'Year 1, foundations: the protocol through the ethics committee; the research methodology, ethics and life support certificates; present cases in the IPS and IToP formats.'],
    [18, 'Year 2, integration: steady data collection, specialty postings and your first conference poster.'],
    [24, 'Year 2, integration: half your sample recruited, a paper from a case or an audit, and supervised therapy cases with written formulations.'],
    [30, 'Year 3, consolidation: finish data collection, analyse and write; submit the thesis at least six months before the exam.'],
    [36, 'Year 3, consolidation: revision by paper, mock exams, and your psychotherapy formulations ready for the examiners.']
  ];
  const FOCUS2 = [   /* a two-year course (0.28) */
    [6, 'Year 1, foundations: psychopathology, history taking and the mental status examination; if your course has a thesis, agree the topic at once (a DNB protocol has an early NBEMS date: confirm it for your batch); start a supervised psychotherapy case.'],
    [12, 'Year 1, building: the certificates your course asks for, case presentations in the IPS and IToP formats, and data collection if you have a thesis.'],
    [18, 'Year 2, consolidation: the thesis written and submitted if your course has one (15 months for a two-year DNB), specialty postings, and supervised therapy cases with written formulations.'],
    [24, 'Year 2, the examination: revision by paper, mock exams, and your psychotherapy formulations ready for the examiners.']
  ];
  function focusFor(k) { const F = D.courseMonths(P) === 24 ? FOCUS2 : FOCUS; const f = F.find(([m]) => k <= m); return f ? f[1] : F[F.length - 1][1]; }

  /* ---------- selected month ---------- */
  function renderMonth() {
    const t = D.today(); const now = D.monthOf(P, t);
    const k = selK || Math.min(Math.max(now, 1), D.courseMonths(P));
    const s = D.monthStart(P, k), e = D.monthEnd(P, k), post = D.postingAt(P, k);
    const ms = D.milestones(P, true).filter((m) => D.monthOf(P, m.d) === k);
    const topics = DATA ? DATA.seminars.filter((x) => x.m === k) : [];
    const th = D.store.get('thesis', null);
    const tp = D.store.get('therapy', []) || [];
    const hrs = tp.filter((x) => D.tpCounts(x)).reduce((a, x) => a + (+x.min || 0), 0) / 60;
    let thesis = '<a href="thesis.html">Set your thesis stage</a>';
    if (th && th.stage !== undefined) {
      thesis = 'Stage: ' + D.esc(D.THESIS_STAGES[th.stage] || '');
      if (th.rec && +th.rec.target) { const got = (th.rec.log || []).reduce((a, x) => a + (+x.n || 0), 0); thesis += '. Recruited ' + got + ' of ' + th.rec.target; }
    }
    $('monthPanel').innerHTML =
      '<h3>' + (k === now ? 'This month' : 'Month ' + k) + ': ' + D.esc(D.fmt(s)) + ' to ' + D.esc(D.fmt(e)) + '</h3>' +
      '<dl class="kv"><dt>Focus</dt><dd>' + D.esc(focusFor(k)) + '</dd><dt>Posting</dt><dd>' + (post ? D.esc(post.n) + '. <a href="postings.html#' + ({ other: 'gen' }[post.k] || post.k) + '">Guide</a>' : 'Not set') + '</dd>' + (k % 3 === 0 ? '<dt>Appraisal</dt><dd>A quarterly appraisal is due about now. <a href="record.html">Take your summary</a></dd>' : '') + '<dt>Thesis</dt><dd>' + thesis + '</dd><dt>Psychotherapy</dt><dd>' + hrs.toFixed(1) + (D.courseOf(P) === 'md' ? ' of 100 supervised hours. ' : ' supervised hours (the NMC asks MD residents for 100). ') + '<a href="cases.html#therapy">Log</a></dd></dl>' +
      '<h4 style="margin:12px 0 4px">Deadlines in this month</h4>' + (ms.length ? '<ul class="dates">' + ms.map((m) => item(m)).join('') + '</ul>' : '<p class="muted">None.</p>') +
      (topics.length ? '<h4 style="margin:12px 0 4px">Seminars this month</h4><p class="small muted" style="margin:0 0 4px">This toolkit\'s suggested order. It is not your department\'s calendar, and not a requirement of your university.</p><ul>' + topics.map((x) => '<li><a href="academics.html#' + D.esc(x.id) + '">' + D.esc(x.t) + '</a></li>').join('') + '</ul>' : '') +
      (selK && selK !== now ? '<button type="button" class="small" id="backNow">Back to this month</button>' : '');
    const b = $('backNow'); if (b) b.addEventListener('click', () => { selK = null; renderRibbon(); renderMonth(); });
  }

  function item(m) {
    const t = D.today(); const st = D.msStatus(m, P, t);
    if (st === 'na') return '<li class="na"><time>' + D.esc(D.fmt(m.d)) + '</time><div><div class="t">' + D.esc(m.t) + '</div><div class="s"><span class="badge sug">Does not apply to me</span>' + (D.naLine ? D.naLine(P.na && P.na[m.id], m) : '') + '</div></div><button type="button" class="link small" data-na="' + D.esc(m.id) + '">It does apply</button></li>';
    const stb = st === 'late' ? '<span class="badge bad">Date passed</span>' : (st === 'confirm' ? '<span class="badge warn">Confirm for your batch</span>' : (st === 'soon' ? '<span class="badge warn">Soon</span>' : ''));
    return '<li class="' + st + '"><time>' + D.esc(D.fmt(m.d)) + '</time><div><div class="t">' + D.esc(m.t) + '</div><div class="s">' + (BADGE[m.ty] || '') + stb +
      (m.n ? D.esc(m.n) + ' ' : '') + (D.regLine ? D.regLine(m, P) : '') + '<a href="' + D.esc(D.gcal(m.t, m.d, m.n || '')) + '" target="_blank" rel="noopener">Google Calendar</a></div></div>' +
      '<label class="check" style="padding:2px 0"><input type="checkbox" data-done="' + D.esc(m.id) + '"' + (st === 'done' ? ' checked' : '') + ' aria-label="Done: ' + D.esc(m.t) + '"><span class="small">Done</span></label>' + (st === 'done' ? '' : '<button type="button" class="link small" data-na="' + D.esc(m.id) + '" title="For a requirement your university or course does not have">Does not apply</button>') + '</li>';
  }

  /* ---------- busy weeks ahead ---------- */
  function renderClash() {
    const el = $('clash'); if (!el) return;
    const t = D.today(); const mon = D.addDays(t, -((t.getDay() + 6) % 7));
    const ev = D.milestones(P).filter((m) => D.msStatus(m, P, t) !== 'done' && m.id !== 'elog' && m.d >= mon).map((m) => ({ d: m.d, t: m.t, w: m.ty === 'rule' || m.ty === 'uni' ? 2 : 1 }));
    (D.store.get('presentations', null) || []).forEach((p) => { const d = D.parseD(p.d); if (d && d >= mon && !(P.custom || []).some((c) => c.id === p.id + 'x')) ev.push({ d: d, t: ({ seminar: 'Seminar', journal: 'Journal club', case: 'Case conference', grand: 'Grand rounds' }[p.k] || 'Presentation') + ': ' + (p.title || 'untitled'), w: 2 }); });
    const drp = D.drpWindow(P);
    const busy = [];
    for (let i = 0; i < 8; i++) {
      const ws = D.addDays(mon, i * 7), we = D.addDays(ws, 6);
      const items = ev.filter((x) => x.d >= ws && x.d <= we);
      const inDrp = ws <= drp.end && we >= drp.start;
      const load = items.reduce((a, x) => a + x.w, 0) + (inDrp ? 1 : 0);
      if (items.length >= 2 && load >= 4) busy.push({ ws: ws, items: items, drp: inDrp });
    }
    el.innerHTML = busy.length ? '<div class="note warn" style="margin-top:12px"><p style="margin:0 0 6px"><b>Busy week' + (busy.length > 1 ? 's' : '') + ' ahead.</b> Start preparing a week early, drop optional work that week, and tell your guide.</p><ul style="margin:0;padding-left:20px">' +
      busy.slice(0, 3).map((b) => '<li>Week of ' + D.esc(D.fmt(b.ws)) + ': ' + D.esc(b.items.map((x) => x.t).join('; ')) + (b.drp ? '; during your district residency' : '') + '</li>').join('') + '</ul></div>' : '';
  }

  function renderNext() {
    renderClash();
    const t = D.today();
    const open = D.milestones(P).filter((m) => D.msStatus(m, P, t) !== 'done');
    const list = open.filter((m) => m.d < t).concat(open.filter((m) => m.d >= t)).slice(0, 6);
    $('nextList').innerHTML = list.length ? list.map((m) => item(m)).join('') : '<li><time>All done</time><div class="t">Nothing left. Well done.</div><span></span></li>';
  }

  function renderAll() {
    const t = D.today();
    let ms = D.milestones(P, true);
    if (filter === 'open') ms = ms.filter((m) => { const s = D.msStatus(m, P, t); return s !== 'done' && s !== 'na'; });
    else if (filter !== 'all') ms = ms.filter((m) => m.ty === filter);
    const groups = {};
    ms.forEach((m) => { const k = D.monthOf(P, m.d); const g = k < 1 ? 'Before you start' : (k > D.courseMonths(P) ? 'After month ' + D.courseMonths(P) : 'Year ' + Math.ceil(k / 12)); (groups[g] = groups[g] || []).push(m); });
    const order = ['Before you start', 'Year 1', 'Year 2', 'Year 3', 'After month ' + D.courseMonths(P)];
    $('allList').innerHTML = order.filter((g) => groups[g]).map((g) => '<h3 class="yearh">' + g + '</h3><ul class="dates">' + groups[g].map((m) => item(m)).join('') + '</ul>').join('') || '<p class="muted">Nothing here.</p>';
  }

  /* ---------- details form ---------- */
  function fillForm() {
    $('dName').value = isExample ? '' : (P.name || '');
    $('dUni').value = P.university || ''; $('dCollege').value = P.college || '';
    $('dCourse').value = D.courseOf(P); if ($('dNoThesis')) $('dNoThesis').checked = !!P.noThesis; $('dUniType').value = isExample ? '' : (P.uniType || ''); $('dInternal').value = isExample ? '' : (P.internal || '');
    const pt = (!isExample && P.pat) || {}; $('dLn').value = pt.ln || ''; $('dLm').value = pt.lm || ''; $('dSn').value = pt.sn || ''; $('dSm').value = pt.sm || '';
    uniNote(); BADGE.uni = '<span class="badge uni">' + (D.isNB(P) ? 'NBEMS: check' : D.courseOf(P) === 'dpm' ? 'University or board' : 'Your university') + '</span>';
    $('dJoin').value = isExample ? '' : P.join; $('dExam').value = isExample ? '' : (P.exam || '');
    $('dDrpSem').value = P.drpSem || ''; $('dDrpStart').value = P.drpStart || '';
    $('dProto').value = isExample ? '' : (P.protocolDue || ''); $('dThesis').value = isExample ? '' : (P.thesisDue || '');
    if (!isExample && P.examCustom === undefined) P.examCustom = !!P.exam && P.exam !== D.ym(D.addMonths(D.parseD(P.join), D.courseMonths(P) - 1));   /* a plan saved before 0.31: a month that differs from the usual one was set by hand */
    drpOpts(); originNote();
  }
  const TOUCH = {};   /* 0.31: a date the resident typed is the resident's; only a date that was worked out here follows the course and the joining date */
  function drpOpts() {   /* a two-year course has four semesters */
    const two = D.courseMonths({ course: $('dCourse').value }) === 24, o5 = $('dDrpSem').querySelector('option[value="5"]');
    if (o5) { o5.disabled = two; o5.hidden = two; }
    if (two && $('dDrpSem').value === '5') $('dDrpSem').value = '';
    const h = $('dExamHint'); if (h) h.textContent = 'Default: your ' + (two ? '24th' : '36th') + ' month';
    const dh = $('dDrpHint'); if (dh) dh.textContent = two ? 'Leave it at Not assigned unless your NBEMS notice or your university says that District Residency applies to your two-year course' : '';
  }
  function originNote() {   /* where each date in the form comes from */
    const el = $('dateOrigin'); if (!el) return;
    const fd = (!isExample && P.fromDept) || {}, src = (k, id, was) => !$(id).value ? 'will be worked out when you save' : TOUCH[k] ? 'typed by you' : (fd[k] && was) ? 'from your department\'s link' : (!isExample && was) ? 'set by you' : 'worked out from your course and joining date';
    const noTh = !!($('dNoThesis') && $('dNoThesis').checked);   /* 0.33: no word about dates that are not in use */
    el.textContent = 'Final exam month: ' + src('exam', 'dExam', P.examCustom) + (noTh ? '' : '. Synopsis: ' + src('proto', 'dProto', P.protoCustom) + '. Thesis: ' + src('thesis', 'dThesis', P.thesisCustom)) + '. A date that was worked out is a draft: confirm it with your department.';
  }
  $('dCourse').addEventListener('change', () => {
    const c = $('dCourse').value; if (c === 'dnb' || c === 'dnb2') $('dUniType').value = 'nbems'; else if ($('dUniType').value === 'nbems') $('dUniType').value = '';
    if (D.courseMonths({ course: c }) === 24 && !TOUCH.drp) { $('dDrpSem').value = ''; }
    uniNote(); drpOpts();
  });
  $('dUniType').addEventListener('change', uniNote);
  $('dProto').addEventListener('input', () => { P.protoCustom = true; TOUCH.proto = true; originNote(); });
  $('dThesis').addEventListener('input', () => { P.thesisCustom = true; TOUCH.thesis = true; originNote(); });
  $('dExam').addEventListener('input', () => { TOUCH.exam = true; originNote(); });
  ['dDrpSem', 'dDrpStart'].forEach((k) => $(k).addEventListener('change', () => { TOUCH.drp = true; }));
  $('resetDates').addEventListener('click', () => {
    const j = $('dJoin').value; if (!j) { $('formMsg').textContent = 'Enter your joining date first.'; return; }
    const tmp = { join: j, exam: D.ym(D.addMonths(D.parseD(j), D.courseMonths({ course: $('dCourse').value }) - 1)), course: $('dCourse').value };
    $('dExam').value = tmp.exam; $('dProto').value = protoDefault(j, tmp.course); $('dThesis').value = thesisDefault(tmp);
    P.protoCustom = false; P.thesisCustom = false; P.examCustom = false; TOUCH.exam = TOUCH.proto = TOUCH.thesis = false; TOUCH.reset = true; originNote();
    $('formMsg').className = 'small muted'; $('formMsg').textContent = 'The usual dates for this course are filled in, the exam month too. They are a draft: save to keep them, and confirm them with your department.';
  });
  $('fDetails').addEventListener('submit', (e) => {
    e.preventDefault();
    const join = $('dJoin').value;
    if (!join) { $('formMsg').textContent = 'Enter the date you joined. Everything is worked out from it.'; $('dJoin').focus(); return; }
    const base = isExample ? D.profileDefaults(D.parseD(join)) : P;
    const np = JSON.parse(JSON.stringify(base));
    /* 0.31: a date counts as the resident's own when it was typed now, or was theirs before; filling the usual dates makes none of them so */
    const mineNow = (k, id, was) => !!$(id).value && (!!TOUCH[k] || (isExample ? !TOUCH.reset : (!!was && !TOUCH.reset)));
    if (isExample) { np.done = {}; np.custom = []; }
    np.protoCustom = mineNow('proto', 'dProto', P.protoCustom); np.thesisCustom = mineNow('thesis', 'dThesis', P.thesisCustom); np.examCustom = mineNow('exam', 'dExam', P.examCustom);
    np.name = $('dName').value.trim(); np.university = $('dUni').value.trim(); np.college = $('dCollege').value.trim();
    const wasCourse = D.courseOf(base), willCourse = D.courseOf({ course: $('dCourse').value });
    np.join = join; np.exam = np.examCustom ? $('dExam').value : D.ym(D.addMonths(D.parseD(join), D.courseMonths({ course: willCourse }) - 1));   /* a typed month is kept, whatever the course */
    np.course = $('dCourse').value; np.uniType = $('dUniType').value; np.internal = $('dInternal').value;
    if ($('dNoThesis')) np.noThesis = $('dNoThesis').checked || undefined;
    if (D.courseMonths(np) !== D.courseMonths(base)) {   /* a course of another length: the usual posting order follows it, unless it was changed by hand (0.28) */
      const same = (A) => JSON.stringify((base.rota || []).map((r) => [r.n, r.k, +r.s, +r.d])) === JSON.stringify(A.map((r) => [r.n, r.k, r.s, r.d]));
      if (!base.rota || same(D.ROTA) || same(D.ROTA2)) np.rota = (D.courseMonths(np) === 24 ? D.ROTA2 : D.ROTA).map((r) => ({ n: r.n, k: r.k, s: r.s, d: r.d }));
    }
    const n4 = ['dLn', 'dLm', 'dSn', 'dSm'].map((k) => Math.max(0, Math.round(+$(k).value || 0)));
    np.pat = (n4[0] && n4[1]) || (n4[2] && n4[3]) ? { ln: n4[0] && n4[1] ? n4[0] : 0, lm: n4[0] && n4[1] ? n4[1] : 0, sn: n4[2] && n4[3] ? n4[2] : 0, sm: n4[2] && n4[3] ? n4[3] : 0 } : null;
    np.drpSem = $('dDrpSem').value; np.drpStart = $('dDrpStart').value;
    if (D.courseMonths(np) === 24 && np.drpSem === '5') np.drpSem = '';
    np.protocolDue = np.protoCustom && $('dProto').value ? $('dProto').value : protoDefault(join, np.course);
    np.thesisDue = np.thesisCustom && $('dThesis').value ? $('dThesis').value : thesisDefault(np);
    /* 0.31: dates in an order that cannot be right are refused, with the reason beside the form; nothing is saved until they are put right */
    const LEN = D.courseMonths(np), jd = D.parseD(np.join), ex = D.parseD(np.exam + '-01'), exEnd = ex ? D.addDays(D.addMonths(ex, 1), -1) : null, pd = D.parseD(np.protocolDue), td = D.parseD(np.thesisDue), bad = [];
    if (!ex || !(ex > jd)) bad.push(['dExam', 'The final exam month' + (ex ? ' (' + D.fmtMY(ex) + ')' : '') + ' is not after the date you joined (' + D.fmt(jd) + ').']);
    else if (ex > D.addMonths(jd, LEN + 24)) bad.push(['dExam', 'The final exam month (' + D.fmtMY(ex) + ') is more than two years after a ' + LEN + '-month course ends.']);
    if (!np.noThesis) {
      if (pd < jd) bad.push(['dProto', 'The synopsis deadline (' + D.fmt(pd) + ') is before the date you joined.']);
      if (td < pd) bad.push(['dThesis', 'The thesis deadline (' + D.fmt(td) + ') is before the synopsis deadline (' + D.fmt(pd) + ').']);
      else if (ex && ex > jd && td > exEnd) bad.push(['dThesis', 'The thesis deadline (' + D.fmt(td) + ') is after the final exam month (' + D.fmtMY(ex) + ').']);
    }
    if (np.drpStart) {
      const ds = D.parseD(np.drpStart), de = D.addDays(D.addMonths(ds, 3), -1), lastDay = D.addDays(D.addMonths(jd, LEN), -1);
      if (ds < jd || ds >= D.addMonths(jd, LEN)) bad.push(['dDrpStart', 'The District Residency start date (' + D.fmt(ds) + ') is outside your ' + LEN + ' months of training.']);
      else if (de > lastDay) bad.push(['dDrpStart', 'This posting would end on ' + D.fmt(de) + ', after your course ends on ' + D.fmt(lastDay) + '. Check the dates with your department.']);   /* 0.33 */
      else if (np.drpSem) { const s0 = D.addMonths(jd, (+np.drpSem - 1) * 6), s1 = D.addDays(D.addMonths(s0, 6), -1); if (ds < s0 || ds > s1) bad.push(['dDrpStart', 'The District Residency start date (' + D.fmt(ds) + ') is not in semester ' + np.drpSem + ', which runs from ' + D.fmt(s0) + ' to ' + D.fmt(s1) + '. Change the semester or the date.']); }
    }
    if (!np.noThesis && pd > D.addDays(D.addMonths(jd, LEN), -1)) bad.push(['dProto', 'The synopsis deadline (' + D.fmt(pd) + ') is after your course ends (' + D.fmt(D.addDays(D.addMonths(jd, LEN), -1)) + ').']);
    document.querySelectorAll('#fDetails .ferr').forEach((e) => e.remove()); document.querySelectorAll('#fDetails [aria-invalid]').forEach((e) => { e.removeAttribute('aria-invalid'); e.removeAttribute('aria-describedby'); });
    if (bad.length) {
      $('formMsg').className = 'note warn'; $('formMsg').innerHTML = '<b>Not saved.</b> ' + bad.map((b) => D.esc(b[1])).join(' ') + ' Correct ' + (bad.length === 1 ? 'it' : 'them') + ', or press Reset dates to defaults.';
      bad.forEach(([id, text]) => { const f = $(id); if (!f || $('err_' + id)) return; f.setAttribute('aria-invalid', 'true'); const e = document.createElement('span'); e.className = 'ferr badtext'; e.id = 'err_' + id; e.textContent = text; f.setAttribute('aria-describedby', e.id); f.parentNode.appendChild(e); });
      const f = $(bad[0][0]); if (f && f.focus) f.focus(); return;
    }
    const kept = [], drafted = [], fd = Object.assign({}, (!isExample && P.fromDept) || {});
    [['exam', np.examCustom, 'final exam ' + D.fmtMY(ex), false], ['proto', np.protoCustom, 'synopsis ' + D.fmt(pd), true], ['thesis', np.thesisCustom, 'thesis ' + D.fmt(td), true]].forEach(([k, mine, text, th]) => {
      if (th && np.noThesis) return; if (TOUCH[k] || !mine) delete fd[k]; (mine ? kept : drafted).push(text);
    });
    np.fromDept = fd;
    const early = ex < D.addMonths(jd, LEN - 7) ? ' Your exam month is ' + D.monthOf(np, ex) + ' months after joining, in a ' + LEN + '-month course: check it.' : '';
    delete np.example;
    syncDrp(np);
    P = np; isExample = false; save(); selK = null;
    TOUCH.exam = TOUCH.proto = TOUCH.thesis = TOUCH.drp = TOUCH.reset = false;
    renderAll2(); $('formMsg').className = 'small muted';
    $('formMsg').textContent = 'Saved. ' + (kept.length ? 'Kept as you set ' + (kept.length === 1 ? 'it' : 'them') + ': ' + kept.join('; ') + '. ' : '') + (drafted.length ? 'Worked out from your course and joining date, as a draft to confirm with your department: ' + drafted.join('; ') + '.' : '') + early; D.toast('Saved');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- postings ---------- */
  function renderRota() {
    const opts = D.POSTING_KINDS.map((k) => '<option value="' + k[0] + '">' + D.esc(k[1]) + '</option>').join('');
    const rows = (P.rota || []).map((r, i) => '<tr data-i="' + i + '"><td><input aria-label="Posting name" data-f="n" value="' + D.esc(r.n) + '"></td><td><select aria-label="Type" data-f="k">' + opts.replace('value="' + r.k + '"', 'value="' + r.k + '" selected') + '</select></td><td class="num n"><input aria-label="From month" data-f="s" type="number" min="1" max="36" value="' + (+r.s) + '"></td><td class="num n"><input aria-label="Months" data-f="d" type="number" min="1" max="36" value="' + (+r.d) + '"></td><td><button type="button" class="small" data-del="' + i + '" aria-label="Remove ' + D.esc(r.n) + ', posting ' + (i + 1) + '">Remove</button></td></tr>').join('');
    document.querySelector('#rota tbody').innerHTML = rows;
    checkRota();
  }
  function checkRota() {
    const LEN = D.courseMonths(P), cover = new Array(LEN + 1).fill(0);
    (P.rota || []).forEach((r) => { for (let k = +r.s; k < +r.s + +r.d && k <= LEN; k++) if (k >= 1) cover[k]++; });
    const twice = [], none = [];
    for (let k = 1; k <= LEN; k++) { if (cover[k] > 1) twice.push(k); if (!cover[k]) none.push(k); }
    const msg = [];
    if (twice.length) msg.push('Two postings overlap in month' + (twice.length > 1 ? 's ' : ' ') + twice.join(', ') + '.');
    if (none.length) msg.push('No posting in month' + (none.length > 1 ? 's ' : ' ') + none.join(', ') + '.');
    if ((P.rota || []).some((r) => +r.s + +r.d - 1 > LEN)) msg.push('A posting runs past month ' + LEN + ', the end of your course.');
    $('rotaMsg').textContent = msg.join(' ') || 'All ' + LEN + ' months have one posting.';
    $('rotaMsg').style.color = msg.length ? 'var(--warn)' : 'var(--ok)';
  }
  document.querySelector('#rota tbody').addEventListener('change', (e) => {
    const tr = e.target.closest('tr'); if (!tr) return; const r = P.rota[+tr.dataset.i]; const f = e.target.dataset.f; if (!r || !f) return;
    r[f] = (f === 's' || f === 'd') ? Math.max(1, Math.min(36, parseInt(e.target.value, 10) || 1)) : e.target.value;
    save(); renderRibbon(); renderMonth(); checkRota();
  });
  document.querySelector('#rota tbody').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del]'); if (!b) return; P.rota.splice(+b.dataset.del, 1); save(); renderRota(); renderRibbon(); renderMonth();
  });
  $('addRow').addEventListener('click', () => { P.rota = P.rota || []; P.rota.push({ n: 'New posting', k: 'other', s: 1, d: 1 }); save(); renderRota(); renderRibbon(); });
  $('exampleRota').addEventListener('click', async () => {
    if (await D.confirmBox('Replace your postings?', 'This replaces your posting list with the example rota based on NMC durations.', 'Replace')) {
      P.rota = D.ROTA.map((r) => Object.assign({}, r)); syncDrp(P); save(); renderRota(); renderRibbon(); renderMonth();
    }
  });

  /* ---------- custom deadlines ---------- */
  function renderCustom() {
    $('customList').innerHTML = (P.custom || []).map((c) => '<li><time>' + D.esc(D.fmt(D.parseD(c.d))) + '</time><div class="t">' + D.esc(c.t) + '</div><button type="button" class="small" data-cdel="' + D.esc(c.id) + '">Remove</button></li>').join('');
  }
  $('addCustom').addEventListener('click', () => {
    const t = $('cTitle').value.trim(), d = $('cDate').value;
    if (!t || !d) { D.toast('Add what and when'); return; }
    P.custom = P.custom || []; P.custom.push({ id: Date.now().toString(36), t: t, d: d });
    $('cTitle').value = ''; $('cDate').value = ''; save(); renderAll2();
  });
  $('customList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cdel]'); if (!b) return;
    P.custom = (P.custom || []).filter((c) => c.id !== b.dataset.cdel); save(); renderAll2();
  });

  /* ---------- events ---------- */
  $('ribbon').addEventListener('click', (e) => {
    const c = e.target.closest('.cell'); if (!c) return; const k = +c.dataset.k;
    selK = selK === k ? null : k; renderRibbon(); renderMonth();
    if (window.innerWidth < 820) $('monthPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-na]'); if (!b) return;
    const nid = b.dataset.na, fin = () => { save(); renderStatus(); renderRibbon(); renderMonth(); renderNext(); renderAll(); };
    P.na = P.na || {};
    if (b.hasAttribute('data-na-confirm') && P.na[nid] && D.naAsk) { D.naAsk(D.milestones(P, true).find((x) => x.id === nid), P.na[nid], (rec) => { P.na[nid] = rec; fin(); D.toast('Saved'); }); return; }   /* 0.28: where it was confirmed */
    if (P.na[nid]) { delete P.na[nid]; fin(); D.toast('Back in your plan'); return; }
    const mm = D.milestones(P, true).find((x) => x.id === nid);
    const put = (rec) => { P.na[nid] = rec; if (P.done) delete P.done[nid]; fin(); D.toast(rec.w ? 'Left out of your counts. You noted where it was confirmed.' : 'Left out of your counts. Not confirmed yet: check before you rely on it.'); };
    if (D.naAsk && mm && (mm.ty === 'rule' || mm.ty === 'uni')) { D.naAsk(mm, null, put); return; }   /* 0.28: a requirement needs a reason */
    put({ r: 'Not for me', w: '', d: D.iso(D.today()) });
  });
  document.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-done]'); if (!cb) return;
    P.done = P.done || {};
    if (cb.checked) P.done[cb.dataset.done] = D.iso(D.today()); else delete P.done[cb.dataset.done];
    save(); renderStatus(); renderRibbon(); renderMonth(); renderNext(); renderAll();
  });
  document.querySelector('.filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f;
    document.querySelectorAll('.filters [data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    renderAll();
  });
  $('makeMine').addEventListener('click', () => { if (location.hash && location.hash !== '#plan') location.hash = '#plan'; setTimeout(() => { $('details').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('dJoin').focus(), 400); }, 60); });

  /* ---------- exports ---------- */
  $('bIcs').addEventListener('click', () => {
    const t = D.today();
    const ev = D.milestones(P).filter((m) => D.msStatus(m, P, t) !== 'done').map((m) => ({ uid: m.id, date: m.d, title: m.t, desc: (m.n ? m.n + '\n' : '') + 'From My ' + D.courseMonths(P) + ' Months, Department Without Walls', alarm: 7 }));
    if ($('incTopics').checked && DATA) {
      const seen = {};
      DATA.seminars.filter((s) => s.m <= D.courseMonths(P)).forEach((s) => { const i = seen[s.m] = (seen[s.m] === undefined ? 0 : seen[s.m] + 1); ev.push({ uid: 'sem' + s.id, date: D.addDays(D.monthStart(P, s.m), i * 7), title: 'Seminar topic (suggested): ' + s.t, desc: 'Suggested by this toolkit, not set by your department or your university. Kit in Seminar in a Box' }); });
    }
    const nm = 'My ' + D.courseMonths(P) + ' Months'; D.saveFile(nm + '.ics', D.ics(ev, nm), 'text/calendar');   /* 0.31 */
    if ($('incTopics').checked && DATA && D.courseMonths(P) === 24) D.toast('The 72 seminars of your 24 months are in the file. The other 24 kits are in the Library, without dates.');
  });
  $('bSnap').addEventListener('click', () => {
    const t = D.today(); const k = D.monthOf(P, t); const post = D.postingAt(P, Math.min(Math.max(k, 1), D.courseMonths(P)));
    const ms = D.milestones(P); const late = ms.filter((m) => D.msStatus(m, P, t) === 'late'); const next = ms.filter((m) => D.msStatus(m, P, t) !== 'done' && m.d >= t).slice(0, 4);
    const done = ms.filter((m) => D.msStatus(m, P, t) === 'done').length;
    const th = D.store.get('thesis', null); const tp = D.store.get('therapy', []) || [];
    const hrs = tp.filter((x) => D.tpCounts(x)).reduce((a, x) => a + (+x.min || 0), 0) / 60;
    let thesis = 'not set';
    if (th && th.stage !== undefined) { thesis = D.THESIS_STAGES[th.stage]; if (th.rec && +th.rec.target) thesis += ', ' + (th.rec.log || []).reduce((a, x) => a + (+x.n || 0), 0) + ' of ' + th.rec.target + ' recruited'; }
    const lines = ['Residency snapshot, ' + D.fmt(t), (P.name ? P.name + (P.university ? ', ' + P.university : '') : (P.university || '')),
      (k >= 1 && k <= D.courseMonths(P) ? 'Month ' + k + ' of ' + D.courseMonths(P) : '') + (post ? '. Posting: ' + post.n : ''), '',
      'Dates passed: ' + (late.length ? '' : 'none')].concat(late.map((m) => '- ' + m.t + ' (due ' + D.fmt(m.d) + ')'))
      .concat(ms.filter((m) => D.msStatus(m, P, t) === 'confirm').map((m) => '- To confirm for my batch: ' + m.t + ' (planning date ' + D.fmt(m.d) + ')'))
      .concat(['', 'Next:']).concat(next.map((m) => '- ' + D.fmt(m.d) + ': ' + m.t))
      .concat(['', 'Thesis: ' + thesis, 'Psychotherapy: ' + hrs.toFixed(1) + ' supervised hours' + (D.courseOf(P) === 'md' ? ' of the 100 the NMC asks for' : ' (the NMC asks MD residents for 100)'), 'Deadlines done: ' + done + ' of ' + ms.length].concat(D.naSummary ? D.naSummary(P) : []).concat(['', 'Self-reported, from my own toolkit; not verified.']));
    D.copy(lines.filter((l, i) => l !== '' || i > 2).join('\n'));
  });
  $('bPrint').addEventListener('click', () => D.printPage());

  function renderAll2() { BADGE.uni = '<span class="badge uni">' + (D.isNB(P) ? 'NBEMS: check' : D.courseOf(P) === 'dpm' ? 'University or board' : 'Your university') + '</span>'; renderStatus(); renderRibbon(); renderMonth(); renderNext(); renderAll(); fillForm(); renderRota(); renderCustom(); $('exBar').hidden = !isExample; }
  if (isExample) { P.rota = P.rota || D.ROTA.map((r) => Object.assign({}, r)); }
  renderAll2();
}
/* ---- PLAN34 begin: 0.34. The line under Next deadlines is made from the facts register in config.js, the same record that each date's own line reads,
   so the page cannot say "checked" in one place and "not yet checked" in another. ---- */
(function () {
  var D = window.DWW, el = document.getElementById('plChecked'); if (!D || !el) return;
  var F = (D.CFG && D.CFG.facts || []).filter(function (f) { return /My 36 Months/.test(f.where || ''); }); if (!F.length) return;
  var done = F.filter(function (f) { return f.d; }), last = done.map(function (f) { return f.d; }).sort().pop(), left = F.length - done.length;
  el.innerHTML = 'Each date says who sets it and when the toolkit last checked it. Of the ' + F.length + ' sets of rules behind this page, ' + done.length + (done.length === 1 ? ' has' : ' have') + ' been checked against a source' + (last ? ' (the latest on ' + D.esc(D.fmt(D.parseD(last))) + ')' : '') +
    (left ? ' and ' + left + (left === 1 ? ' has' : ' have') + ' not yet: those dates say so' : '') + '. <a href="about.html#facts">What was checked, and how</a>. Watch your university\'s notices too.';
})();
/* ---- PLAN34 end ---- */
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['planner.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
