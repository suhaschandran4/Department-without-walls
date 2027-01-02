/* Seminar in a Box */
{
  const D = window.DWW, X = window.DWW_DATA, $ = (id) => document.getElementById(id);
  const P = D.getProfile();
  const prof = P || D.exampleProfile();
  const st = D.store.get('acad', null) || { mode: 'batch', dept: '' };
  let mode = st.mode || 'batch';
  if (!st.dept) { const t = D.today(); st.dept = D.iso(new Date(t.getFullYear(), t.getMonth(), 1)); }
  let curM = null, sel = null, libSel = null, libF = 'all';

  const FMT = {
    seminar: ['Seminar', [['5 min', 'The chair opens with a short case that raises the topic'], ['25 min', 'The presenter covers the objectives, using Indian data, law and guidelines where they exist'], ['15 min', 'Discussion led by the chair, using the discussion questions'], ['10 min', 'Viva round: each resident answers one question aloud'], ['5 min', 'Feedback to the presenter: two strengths and one change']]],
    case: ['Case conference', [['15 min', 'Presentation: history, mental status examination, diagnostic summary and formulation'], ['10 min', 'Clarifying questions only'], ['25 min', 'Discussion: differentials, formulation and the management debate'], ['5 min', 'The scribe reads back the take-home points'], ['5 min', 'Feedback to the presenter']]],
    journal: ['Journal club', [['5 min', 'Why this paper matters'], ['15 min', 'Presentation: question, design, methods and results'], ['25 min', 'Appraisal with the checklist: is it valid, what are the results, do they apply here?'], ['10 min', 'Would it change what we do?'], ['5 min', 'Summary and feedback']]],
    forum: ['Research forum', [['10 min each', 'Two or three residents present a protocol or their progress'], ['10 min each', 'Structured feedback with the Thesis Clinic form'], ['5 min', 'Each resident names one change for next month']]],
    skills: ['Skills hour', [['10 min', 'Demonstration by the chair or a senior resident'], ['30 min', 'Practice in pairs or threes'], ['15 min', 'Debrief'], ['5 min', 'What each person will do differently']]],
    revision: ['Revision', [['20 min', 'Timed answers: two questions from the Past Paper Atlas, written by hand'], ['20 min', 'Swap scripts and mark them against a textbook'], ['20 min', 'A long case or a viva round with Case Studio']]],
    tutorial: ['Psychotherapy tutorial, weekly', [['10 min', 'Each resident gives a one-line update on every current therapy case'], ['30 min', 'One resident presents a session in detail: the formulation, what was said, what they did and why'], ['15 min', 'The supervisor and peers discuss the process and the plan for the next session'], ['5 min', 'Each resident writes one line of reflection in the psychotherapy log']]],
    joint: ['Joint conference with another department, once a semester', [['10 min', 'The case, and the question that needs both departments'], ['20 min', 'Each department gives its view of the problem'], ['20 min', 'Joint discussion: one plan, and who does what'], ['10 min', 'The agreed points, written down for both departments']]],
    dilemma: ['Diagnostic dilemma', [['10 min', 'The chair gives the case in stages; residents say what they would ask or test next'], ['20 min', 'Each resident commits to a working diagnosis and names what would change their mind'], ['20 min', 'New information arrives; the group revisits its reasoning'], ['10 min', 'Which errors nearly happened: anchoring, stopping too early, a missed medical cause']]],
    three: ['One case, three formulations', [['10 min', 'The case, presented once'], ['30 min', 'Three residents formulate it from the biological, psychological and social angles, ten minutes each'], ['15 min', 'The chair draws them into one formulation and one plan'], ['5 min', 'What each angle added']]],
    phenom: ['Phenomenology laboratory', [['10 min', 'Two symptoms that are often confused, such as an obsession and a delusion'], ['20 min', 'Residents write how they would tell them apart, then check against the textbook definitions'], ['20 min', 'Practice: written or role-played statements, each classified with reasons'], ['10 min', 'The questions that best separate the two at the bedside']]],
    grand: ['Grand rounds', [['5 min', 'The moderator sets out why this case matters'], ['15 min', 'The case: the timeline, the findings and the clinical questions'], ['15 min', 'The evidence on those questions, appraised'], ['15 min', 'Open discussion, led by the moderator'], ['10 min', 'What we would do differently, and feedback to the presenter']]],
    brief: ['Evidence brief journal club', [['5 min', 'An unanswered question from the ward, and why it matters here'], ['15 min', 'What is known: two or three landmark studies, one slide each'], ['15 min', 'Where they disagree, and the limits of their methods'], ['15 min', 'Does it apply to our patients and our setting? What would we need to know?'], ['10 min', 'One research question worth asking and one change to practice. The presenter writes the one-page brief within a week']]],
    limited: ['Resource-limited rounds', [['10 min', 'A case in a district hospital or small town, with its real limits: cost, drugs in stock, no psychologist, distance, language'], ['15 min', 'The ideal, evidence-based plan'], ['20 min', 'The realistic plan for this setting, and what it gives up'], ['10 min', 'Safety: what must not be missed, and when to refer or escalate'], ['5 min', 'Take-home points']]]
  };
  const APPRAISE = ['Is the research question clear?', 'Is the design right for the question?', 'Who was studied, and how were they recruited?', 'Were the groups comparable at the start?', 'Were outcomes measured validly, and blind where possible?', 'How large and how precise are the results (effect size and confidence interval)?', 'Were losses to follow-up small and handled properly?', 'Could bias, confounding or chance explain the result?', 'Do the results apply to our patients and our setting?', 'Would this change what we do?'];
  const RUB = ['Accuracy and depth', 'Structure and timing', 'Use of Indian data, law and guidelines', 'Clarity of slides and speech', 'Handling questions', 'References'];
  const PAPER_NAMES = ['I', 'II', 'III', 'IV'];

  function saveSt() { st.mode = mode; D.store.set('acad', st); }
  const LENB = () => (mode === 'batch' && D.courseMonths ? D.courseMonths(prof) : 36);   /* 0.31: a resident's own months stop where the course does; the department cycle keeps all 36 */
  function elapsedMonths(s, t) { return (t.getFullYear() - s.getFullYear()) * 12 + (t.getMonth() - s.getMonth()) - (t.getDate() < s.getDate() ? 1 : 0); }
  function nowMonth() {
    const t = D.today();
    if (mode === 'dept') { const s = D.parseD(st.dept); if (!s) return 1; const e = elapsedMonths(s, t); return e < 0 ? 1 : (e % 36) + 1; }
    return Math.min(Math.max(D.monthOf(prof, t), 1), LENB());
  }
  function weekStart(k, w) {
    if (mode === 'dept') {
      const s = D.parseD(st.dept); if (!s) return null;
      const e = Math.max(0, elapsedMonths(s, D.today())); const cycle = Math.floor(e / 36);
      return D.addDays(D.addMonths(s, cycle * 36 + k - 1), 7 * (w - 1));
    }
    return D.addDays(D.monthStart(prof, k), 7 * (w - 1));
  }
  function drpMonths() {
    if (mode !== 'batch' || !prof.join || (LENB() === 24 && !prof.drpSem && !prof.drpStart)) return [];
    const w = D.drpWindow(prof); const a = D.monthOf(prof, w.start), b = D.monthOf(prof, w.end); const out = [];
    for (let k = a; k <= b; k++) out.push(k); return out;
  }

  /* ---------- what happens in a month ---------- */
  function monthPlan(k) {
    const sems = X.seminars.filter((x) => x.m === k), jc = X.journals.find((x) => x.m === k), sk = X.skills.find((x) => x.m === k);
    return [1, 2, 3, 4].map((w) => {
      const ci = ((k - 1) * 4 + (w - 1)) % X.cases.length;
      let a;
      if (k <= 32) a = w <= 3 && sems[w - 1] ? { id: sems[w - 1].id } : { free: 'Open week: revision, or a recent paper or talk the group chooses' };
      else a = { id: 'r' + k + 'x' + w };
      let c = null;
      if (w === 2 && sk) c = { id: sk.id };
      if (w === 3 && k <= 33) c = { id: 'f' + k };
      if (w === 4 && jc) c = { id: jc.id };
      if (w === 4 && k >= 34) c = { id: 'm' + k };
      return { w: w, a: a, b: { id: X.cases[ci].id }, c: c };
    });
  }
  function find(id) {
    const t = id[0];
    if (t === 's') return { kind: 'seminar', x: X.seminars.find((z) => z.id === id) };
    if (t === 'j') return { kind: 'journal', x: X.journals.find((z) => z.id === id) };
    if (t === 'c') return { kind: 'case', x: X.cases.find((z) => z.id === id) };
    if (t === 'k') return { kind: 'skills', x: X.skills.find((z) => z.id === id) };
    if (t === 'f') return { kind: 'forum', x: { id: id, m: +id.slice(1), t: 'Research forum' } };
    if (t === 'r') { const m = id.match(/^r(\d+)x(\d)$/); return { kind: 'revision', x: { id: id, m: +m[1], w: +m[2], p: PAPER_NAMES[+m[2] - 1], t: 'Revision week: Paper ' + PAPER_NAMES[+m[2] - 1] } }; }
    if (t === 'm') return { kind: 'mock', x: { id: id, m: +id.slice(1), t: 'Mock exam practice' } };
    return null;
  }
  function slotLabel(id) {
    const f = find(id); if (!f || !f.x) return ['', ''];
    if (f.kind === 'seminar') return ['Seminar, <span class="p' + f.x.p + '">Paper ' + f.x.p + '</span>', f.x.t];
    if (f.kind === 'journal') return ['Journal club', f.x.t.split('.').slice(0, 2).join('.').replace(/\s+$/, '')];
    if (f.kind === 'case') return ['Case conference', f.x.t];
    if (f.kind === 'skills') return ['Skills hour', f.x.t];
    if (f.kind === 'forum') return ['Research forum', 'Protocols and progress'];
    if (f.kind === 'revision') return ['Revision', 'Paper ' + f.x.p + ': timed answers and marking'];
    if (f.kind === 'mock') return ['Mock exam', 'Long case, short cases and viva'];
    return ['', ''];
  }
  function slot(o, pressed) {
    if (!o) return '<div class="slot empty">Nothing scheduled</div>';
    if (o.free) return '<div class="slot empty">' + D.esc(o.free) + '</div>';
    const l = slotLabel(o.id);
    return '<button type="button" class="slot" data-id="' + D.esc(o.id) + '" aria-pressed="' + (pressed === o.id) + '"><span class="k">' + l[0] + '</span><span class="tt2">' + D.esc(l[1]) + '</span></button>';
  }

  /* ---------- the month sheet ---------- */
  function renderSheet() {
    const k = curM, now = nowMonth(), drp = drpMonths(), s1 = weekStart(k, 1), plan = monthPlan(k);
    const dateLine = s1 ? D.fmtMY(s1) : '';
    $('sheet').innerHTML = '<div class="hd"><b>Academic programme for month ' + k + '</b><span>' + D.esc(dateLine) + (k === now ? ', this month' : '') + (drp.indexOf(k) >= 0 ? '. District Residency: join online, or read the kit later' : '') + '</span></div>' +
      '<div class="scroll"><table class="tt"><thead><tr><th>Week</th><th>Seminar</th><th>Case conference</th><th>Journal club, forum or skills</th></tr></thead><tbody>' +
      plan.map((r) => { const ws = weekStart(k, r.w); return '<tr><td class="wk">Week ' + r.w + (ws ? '<small>from ' + D.esc(D.fmt(ws)) + '</small>' : '') + '</td><td>' + slot(r.a, sel) + '</td><td>' + slot(r.b, sel) + '</td><td>' + slot(r.c, sel) + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
    $('mLabel').textContent = 'Month ' + k;
    $('prevM').disabled = k <= 1; $('nextM').disabled = k >= LENB();
    $('strip').innerHTML = Array.from({ length: LENB() }, (_, i) => i + 1).map((m) => '<button type="button" data-m="' + m + '" class="' + (m === now ? 'now ' : '') + (drp.indexOf(m) >= 0 ? 'drp' : '') + '" aria-pressed="' + (m === k) + '" aria-label="Month ' + m + (m === now ? ', this month' : '') + '">' + m + '</button>').join('');
    let note = '';
    if (mode === 'batch') note = P ? 'Months follow your joining date in My ' + LENB() + ' Months.' + (LENB() === 24 ? ' Your course has 24 months, so the calendar stops there. The order was written for a three-year course: ' + twoLate().length + ' sessions fall after month 24 (' + X.seminars.filter((x) => x.m > 24).length + ' seminars, ' + X.journals.filter((x) => x.m > 24).length + ' journal clubs and ' + X.skills.filter((x) => x.m > 24).length + ' skills hours) and have no date here. They are all in the <a href="#library">Library</a>, and the list below this note records what happens to each.' : '') : 'Showing an example resident in month ' + now + '. <a href="planner.html#details">Set your joining date</a> to follow your own months.';
    else note = 'The department cycle runs all 36 months in order from the start date and then repeats, so residents of every year share one programme.';
    $('modeNote').innerHTML = note;
    twoDraw();
  }
  /* ---------- 0.35: a two-year course, and the sessions the three-year order places after month 24 ----------
     The order of seminars is each department's to decide. What this adds is a list, so that no session is left without a decision and no hour is added without
     being named: every session dated after month 24 is shown by type, and the resident or the department records what happens to it. Kept on this device only. */
  const TWO_D = [['', 'Not decided yet'], ['swap', 'Full session, brought forward in place of another'], ['fold', 'Integrated into a session we already hold'], ['else', 'Arranged elsewhere (a posting, a workshop, self-study)'], ['later', 'Deferred: read after the course'], ['out', 'Excluded here, with a reason']];
  const twoOf = (k) => (TWO_D.find((d) => d[0] === k) || TWO_D[0])[1];
  const twoEarly = (t) => /abuse|neglect|safeguard|catatoni|ethic|capacity|consent|mental healthcare act|emergenc/i.test(t);
  const twoLate = () => [].concat(
    X.seminars.filter((x) => x.m > 24).map((x) => ({ id: x.id, k: 'Seminar', t: x.t, m: x.m })),
    X.journals.filter((x) => x.m > 24).map((x) => ({ id: x.id, k: 'Journal club', t: x.t, m: x.m })),
    X.skills.filter((x) => x.m > 24).map((x) => ({ id: x.id, k: 'Skills hour', t: x.t, m: x.m })));
  const twoCourse = () => !!(prof && D.courseMonths && D.courseMonths(prof) === 24);
  let TWO = D.store.get('two35', {}) || {};
  function twoText() {
    const L = twoLate(), by = {}; L.forEach((x) => { (by[x.k] = by[x.k] || []).push(x); });
    return ['Sessions placed after month 24 in the three-year order: what happens to each in our two-year course', ''].concat(Object.keys(by).map((k) => k + '\n' + by[k].map((x) => '- ' + x.t + ' (month ' + x.m + '): ' + twoOf((TWO[x.id] || [])[0]) + ((TWO[x.id] || [])[1] ? '. ' + TWO[x.id][1] : '')).join('\n'))).join('\n\n');
  }
  function twoDraw() {
    let box = $('two35');
    if (!twoCourse() || mode !== 'batch') { if (box) box.hidden = true; return; }
    if (!box) { box = document.createElement('details'); box.id = 'two35'; box.className = 'two35 panel'; box.style.margin = '14px 0'; $('modeNote').insertAdjacentElement('afterend', box); }
    box.hidden = false;
    const L = twoLate(), done = L.filter((x) => (TWO[x.id] || [])[0]).length, types = ['Seminar', 'Journal club', 'Skills hour'], was = box.open;
    box.innerHTML = '<summary><b>After month 24: ' + L.length + ' sessions need a decision</b> <span class="small muted" id="twoCount">' + done + ' of ' + L.length + ' decided</span></summary>' +
      '<p class="small" style="margin:10px 0">The order here was written for a three-year course. In it, ' + types.map((k) => L.filter((x) => x.k === k).length + ' ' + k.toLowerCase() + (L.filter((x) => x.k === k).length === 1 ? '' : 's')).join(', ').replace(/, ([^,]*)$/, ' and $1') + ' fall after month 24, so your calendar gives them no date. The 30 case conferences carry no month and are not counted. This is a list for planning; it does not say that any of these is compulsory, and your department decides the order. Bringing a session forward takes the place of another, so the hours stay the same: name the one it replaces.</p>' +
      '<p class="small muted" style="margin:0 0 10px">Marked "consider early": subjects a resident may meet on the ward before month 24, such as safeguarding, catatonia, consent and ethics. The mark is a suggestion.</p>' +
      types.map((k) => { const R = L.filter((x) => x.k === k); if (!R.length) return ''; return '<h4 style="margin:12px 0 6px">' + k + (R.length === 1 ? '' : 's') + ' (' + R.length + ')</h4><div class="scroll"><table class="stack"><thead><tr><th>Session</th><th>What happens to it</th><th>In place of, into, where, or why</th></tr></thead><tbody>' +
        R.map((x) => { const v = TWO[x.id] || ['', '']; return '<tr><td data-l="Session"><a href="#' + x.id + '">' + D.esc(x.t) + '</a> <span class="small muted">month ' + x.m + '</span>' + (twoEarly(x.t) ? ' <span class="early35">consider early</span>' : '') + '</td><td data-l="What happens to it"><select data-two="' + x.id + '" aria-label="What happens to ' + D.esc(x.t) + '">' + TWO_D.map((d) => '<option value="' + d[0] + '"' + (d[0] === v[0] ? ' selected' : '') + '>' + d[1] + '</option>').join('') + '</select></td><td data-l="In place of, into, where, or why"><input type="text" maxlength="120" data-twon="' + x.id + '" value="' + D.esc(v[1] || '') + '" aria-label="Note for ' + D.esc(x.t) + '"></td></tr>'; }).join('') + '</tbody></table></div>'; }).join('') +
      '<div class="row noprint" style="margin-top:12px"><button type="button" class="small" id="twoCopy">Copy the list</button><button type="button" class="small" id="twoWord">Download Word</button></div>' +
      '<p class="small muted" id="twoSay" role="status" style="margin:8px 0 0">' + (D.device && D.device() !== 'own' ? 'This device is not keeping work, so the list will be gone when this tab closes. Copy it before you leave.' : 'Kept on this device only. Take the list to your PG coordinator; nothing is sent.') + '</p>';
    box.open = was;
  }
  document.addEventListener('change', (e) => {
    const s = e.target; if (!s || !s.dataset || !(s.dataset.two || s.dataset.twon)) return;
    const id = s.dataset.two || s.dataset.twon, v = TWO[id] || ['', ''];
    if (s.dataset.two) v[0] = s.value; else { if (D.idStop && D.idStop('kept')) { s.value = v[1] || ''; return; } v[1] = s.value.trim(); }
    TWO[id] = v; D.store.set('two35', TWO);
    const L = twoLate(); if ($('twoCount')) $('twoCount').textContent = L.filter((x) => (TWO[x.id] || [])[0]).length + ' of ' + L.length + ' decided';
    if (v[0] === 'out' && !v[1] && $('twoSay')) $('twoSay').textContent = 'Excluded: write the reason beside it, so that the next batch can see why.';
    if (v[0] === 'swap' && !v[1] && $('twoSay')) $('twoSay').textContent = 'Brought forward: name the session it takes the place of, so that no hour is added without being seen.';
    renderLib();
  });
  document.addEventListener('click', (e) => {
    if (e.target.id === 'twoCopy') D.copy(twoText());
    if (e.target.id === 'twoWord') { const L = twoLate(), b = [{ h: 1, t: 'A two-year course: sessions placed after month 24' }, { p: 'What happens to each session that the three-year order places after month 24. A planning list made by the resident or the department; it is not a regulation.' }];
      ['Seminar', 'Journal club', 'Skills hour'].forEach((k) => { const R = L.filter((x) => x.k === k); if (!R.length) return; b.push({ h: 2, t: k + 's' }); R.forEach((x) => b.push({ li: x.t + ' (month ' + x.m + '): ' + twoOf((TWO[x.id] || [])[0]) + ((TWO[x.id] || [])[1] ? '. ' + TWO[x.id][1] : '') })); });
      D.saveFile('Two year course sessions.docx', D.docx(b)); }
  });


  /* ---------- kits ---------- */
  function planRows(key, id) {
    const rows = FMT[key][1].map((r) => r.slice()), f = id ? find(id) : null, x = f && f.x;
    if (key === 'seminar' && x && X.sens && X.sens(x.t)) rows[0] = ['5 min', 'The chair opens with a short invented case that raises the topic'];
    if (key === 'seminar' && x && X.sens && X.sens(x.t)) rows[3] = ['10 min', 'Written round: each resident writes one answer for themselves. Volunteers read theirs. Anyone may pass, and no one is called on by name'];
    const kp = key === 'skills' && id && X.kplan ? X.kplan[id] : null;
    if (kp) { if (kp.pgdemo) rows[0] = ['10 min', kp.pgdemo]; if (kp.pgprac) rows[1] = ['30 min', kp.pgprac]; if (kp.priv) { rows[2] = ['15 min', 'Questions about where help is. Nobody is asked what they wrote']; rows[3] = ['5 min', 'One thing you decide for yourself. You need not say it']; } }
    return rows;
  }
  function planTable(key, id) { return '<h4>Session plan, 60 minutes</h4><table><tbody>' + planRows(key, id).map(([a, b]) => '<tr><td class="num" style="width:7.5em">' + D.esc(a) + '</td><td>' + D.esc(b) + '</td></tr>').join('') + '</tbody></table>'; }
  function list(arr, ordered) { return (ordered ? '<ol>' : '<ul>') + arr.map((x) => '<li>' + D.esc(x) + '</li>').join('') + (ordered ? '</ol>' : '</ul>'); }
  function actions(id, ai) { return '<div class="row noprint" style="margin-top:16px"><button type="button" class="small primary" data-act="copy" data-id="' + id + '">Copy kit</button><button type="button" class="small" data-act="print" data-id="' + id + '">Print</button>' + (ai ? '<button type="button" class="small" data-act="ai" data-id="' + id + '">Prepare with AI</button>' : '') + '<button type="button" class="small" data-act="rubric" data-id="' + id + '">Score the presenter</button>' + (/^[sjck]\d/.test(id) ? '<a class="btn small" target="_blank" rel="noopener" href="https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/teaching.html#teach:' + id + '">Facilitator guide (Faculty Edition)</a>' : '') + '</div>' + (id[0] === 's' ? sylRow(id) + lvlRow(id) : '') + (/^[sjck]\d/.test(id) ? D.stamp(id, 'Kit: ' + ((find(id) || {}).x || {}).t) : ''); }
  function lvlBody(id) {
    const lv = D.learn.level(id); if (lv === 'c') return '';
    const x = X.seminars.find((z) => z.id === id); if (!x) return ''; const k = D.learn.forKit(id);
    const o = { t: x.t, kits: [x], cards: k.cards, pairs: k.pairs, clinical: x.p !== 'I' };
    return lv === 's' ? '<h3 style="margin:14px 0 0">Support view</h3><p class="small muted" style="margin:2px 0 0">Smaller steps, one at a time. Go back to Core when this feels easy.</p>' + D.learn.support(o) : '<h3 style="margin:14px 0 0">Challenge view</h3><p class="small muted" style="margin:2px 0 0">For when the kit is too easy. None of these has an answer key.</p>' + D.learn.challenge(o);
  }
  function lvlRow(id) { return '<div class="lvlrow noprint"><span class="small" style="font-weight:600">Too hard, or too easy?</span>' + D.learn.levelBar(id) + '</div><div class="lvlbox" data-lvlbox="' + id + '">' + lvlBody(id) + '</div>'; }
  function sylRow(id) { const cur = D.syl.get(id); return '<div class="sylrow noprint"><span class="small" style="font-weight:600">Where are you with this topic?</span><div class="chips" role="group" aria-label="Your progress on this topic">' + [['', 'Not yet'], ['read', 'Read'], ['disc', 'Discussed'], ['rev', 'Revised']].map(([v, l]) => '<button type="button" data-sylset="' + v + '" data-id="' + id + '" aria-pressed="' + (cur === v) + '">' + l + '</button>').join('') + '</div><a class="small" href="record.html#syllabus">Syllabus map</a></div>'; }
  /* 0.33: nine seminars carry a ten-minute insert that draws on a seminar which a course of 24 months does not reach. Held back while unreviewed content is withheld. */
  function insertOf(id) { const I = (X.inserts || {})[id]; if (!I || (D.CFG && D.CFG.withhold)) return null; const z = X.seminars.find((s) => s.id === I[0]); return z ? { z: z, todo: I[1], listen: I[2] } : null; }
  function insertHTML(id) {
    const I = insertOf(id); if (!I) return '';
    return '<h4>A ten-minute insert</h4><div class="insert33"><p class="small muted">Draws on a later seminar, <button type="button" class="link" data-open="' + I.z.id + '">' + D.esc(I.z.t) + '</button>, which a course of 24 months does not reach. Give it eight to ten minutes of the recap.</p><p>' + D.esc(I.todo) + '</p><p><b>Listen for:</b> ' + D.esc(I.listen) + '</p><p class="small muted">' + D.esc(X.insertNote) + '</p></div>';
  }
  function insertText(id) { const I = insertOf(id); return I ? ['', 'A ten-minute insert (draws on the later seminar: ' + I.z.t + ')', I.todo, 'Listen for: ' + I.listen, X.insertNote] : []; }
  function kitHTML(id) {
    const f = find(id); if (!f || !f.x) return '';
    const x = f.x;
    if (f.kind === 'seminar') {
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Seminar, month ' + x.m + '</div><h2>' + D.esc(x.t) + '</h2><div class="meta"><span class="badge rule">' + D.esc(X.papers[x.p]) + '</span>' + (x.nmc || []).map((n) => '<span class="badge sug">NMC topic ' + n + ': ' + D.esc(X.syllabus[n - 1]) + '</span>').join('') + '</div>' +
        '<h4>By the end, residents can</h4>' + list(x.o) + '<h4>Read</h4><p>' + D.esc(x.r) + '</p><p class="small muted">' + D.esc(X.abbr) + '</p>' + planTable('seminar', id) + (X.sens && X.sens(x.t) ? '<p class="note" data-sens40>' + D.esc(X.sensLine) + '</p>' : '') +
        '<h4>Discussion questions</h4>' + list(x.q, true) + insertHTML(id) + '<h4>' + (X.sens && X.sens(x.t) ? 'Questions for the written round' : 'Viva round') + '</h4>' + list(x.v, true) + '<h4>Practice question</h4><p>' + D.esc(x.e) + '</p><p class="small muted">Written in university style for practice. It is not taken from a past paper.</p>' + actions(id, true) + '</div>';
    }
    if (f.kind === 'journal') {
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Journal club, month ' + x.m + '</div><h2 style="font-size:24px">' + D.esc(x.t) + '</h2><div class="meta"><span class="badge rule">' + D.esc(x.f) + '</span></div><p>' + D.esc(x.n) + '</p>' + planTable('journal') +
        '<h4>Appraisal checklist</h4>' + list(APPRAISE, true) + '<h4>Questions for this paper</h4>' + list(x.q, true) + actions(id, true) + '</div>';
    }
    if (f.kind === 'case') {
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Case conference</div><h2>' + D.esc(x.t) + '</h2><h4>Bring</h4><p>A de-identified case record with the mental status examination, a diagnostic summary, a diagnostic formulation and a management plan. Also: ' + D.esc(x.b) + '.</p>' + planTable('case') +
        '<h4>Discuss</h4>' + list(x.d, true) + '<h4>The formulation challenge</h4><p>' + D.esc(x.f) + '</p><h4>Exam angle</h4><p>' + D.esc(x.x) + '</p><p><a href="cases.html#record">Write the case up in Case Studio</a></p>' + actions(id, true) + '</div>';
    }
    if (f.kind === 'skills') {
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Skills hour, month ' + x.m + '</div><h2>' + D.esc(x.t) + '</h2><p>' + D.esc(x.w) + '</p><h4>What you will do</h4>' + list(x.d, true) + (x.r ? '<h4>Read</h4><p>' + D.esc(x.r) + '</p>' : '') + planTable('skills', id) + ((X.kplan || {})[id] && X.kplan[id].pg ? '<p class="note" data-kp40>' + D.esc(X.kplan[id].pg) + '</p>' : '') + actions(id, false) + '</div>';
    }
    if (f.kind === 'forum') {
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Research forum, month ' + x.m + '</div><h2>Research forum</h2><p>Two or three residents present a protocol, their recruitment or their results. Reviewers use the Thesis Clinic form so that feedback is specific, and each resident leaves with one change to make before next month.</p>' + planTable('forum') + '<p><a href="thesis.html#clinic">Open the Thesis Clinic form</a></p>' + actions(id, false) + '</div>';
    }
    if (f.kind === 'revision') {
      const ps = X.seminars.filter((z) => z.p === x.p);
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Revision, month ' + x.m + '</div><h2>' + D.esc(x.t) + '</h2><p>' + D.esc(X.papers[x.p]) + '. Write answers by hand against the clock, then mark them against a textbook. Use the Past Paper Atlas to draw questions in your university\'s format.</p>' + planTable('revision') +
        '<h4>Seminars to revisit for this paper (' + ps.length + ')</h4><ul>' + ps.map((z) => '<li><button type="button" class="link" data-open="' + z.id + '">' + D.esc(z.t) + '</button></li>').join('') + '</ul><p><a href="atlas.html#mock">Make a mock paper</a></p>' + actions(id, false) + '</div>';
    }
    if (f.kind === 'mock') {
      return '<div class="panel kit" data-kit="' + id + '"><div class="small muted">Month ' + x.m + '</div><h2>Mock exam practice</h2><p>Run a long case under exam timing with two examiners, at least one from another unit or college. Score it on the shared rubric and give written feedback within a week. Add two short cases and a viva round if time allows.</p><h4>Plan</h4><table><tbody><tr><td class="num">60 min</td><td>Long case work-up</td></tr><tr><td class="num">15 min</td><td>Preparation</td></tr><tr><td class="num">20 min</td><td>Presentation and discussion</td></tr><tr><td class="num">20 min each</td><td>Short cases, psychiatry and neurology</td></tr><tr><td class="num">20 min</td><td>Viva: drugs, instruments, scales and theory</td></tr></tbody></table><p><a href="cases.html#mock">Open the mock exam rubric</a> and <a href="cases.html#timer">the long-case timer</a></p>' + actions(id, false) + '</div>';
    }
    return '';
  }
  function kitText(id) {
    const f = find(id); if (!f || !f.x) return ''; const x = f.x; const L = [];
    const plan = (k) => ['', 'Session plan', ...planRows(k, id).map(([a, b]) => a + ': ' + b), ...(k === 'seminar' && X.sens && X.sens(x.t) ? [X.sensLine] : []), ...(k === 'skills' && (X.kplan || {})[id] && X.kplan[id].pg ? [X.kplan[id].pg] : [])];
    if (f.kind === 'seminar') L.push('Seminar, month ' + x.m + ': ' + x.t, X.papers[x.p], '', 'Objectives', ...x.o.map((o) => '- ' + o), '', 'Read: ' + x.r, ...plan('seminar'), '', 'Discussion questions', ...x.q.map((q, i) => (i + 1) + '. ' + q), ...insertText(id), '', (X.sens && X.sens(x.t) ? 'Questions for the written round' : 'Viva round'), ...x.v.map((q, i) => (i + 1) + '. ' + q), '', 'Practice question: ' + x.e);
    else if (f.kind === 'journal') L.push('Journal club, month ' + x.m, x.t, 'Focus: ' + x.f, x.n, ...plan('journal'), '', 'Appraisal checklist', ...APPRAISE.map((q, i) => (i + 1) + '. ' + q), '', 'Questions', ...x.q.map((q, i) => (i + 1) + '. ' + q));
    else if (f.kind === 'case') L.push('Case conference: ' + x.t, 'Bring: a de-identified case record with MSE, diagnostic summary, formulation and plan. Also: ' + x.b + '.', ...plan('case'), '', 'Discuss', ...x.d.map((q, i) => (i + 1) + '. ' + q), '', 'Formulation challenge: ' + x.f, 'Exam angle: ' + x.x);
    else if (f.kind === 'skills') L.push('Skills hour, month ' + x.m + ': ' + x.t, x.w, '', 'What you will do', ...x.d.map((q, i) => (i + 1) + '. ' + q), x.r ? 'Read: ' + x.r : '', ...plan('skills'));
    else L.push(x.t, ...plan(f.kind === 'forum' ? 'forum' : 'revision'));
    L.push('', 'From Seminar in a Box, Department Without Walls (IToP with St. John\'s Medical College)');
    return L.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
  }
  function aiPrompt(id) {
    const f = find(id); const x = f.x;
    if (f.kind === 'seminar') return 'I am an MD Psychiatry resident in India preparing a seminar on "' + x.t + '". Act as a senior psychiatry teacher.\n1. Ask me eight viva questions on this topic, one at a time. Wait for my answer each time, then tell me what I missed.\n2. Then suggest an outline for a 25-minute presentation that meets these objectives: ' + x.o.join('; ') + '.\nBase your answers on standard textbooks (Kaplan and Sadock, the New Oxford Textbook of Psychiatry, Fish, Lishman, Stahl) and the Indian Psychiatric Society clinical practice guidelines. Say clearly when you are unsure. Do not invent references; I will check every one. Use invented examples only: I will not give you any detail of a patient, a colleague or myself. For any point of Indian law, name the Act and the section, and remind me to read the section itself: a textbook is not the source for the law.';
    if (f.kind === 'journal') return 'I am presenting this paper at a journal club: ' + x.t + '. I have read it. Act as a critical appraisal tutor. Ask me, one at a time, the questions a good appraisal needs: the research question, design, participants, measurement, results, bias, and whether it applies to patients in India. After each answer, tell me what I missed. Do not summarise the paper for me and do not invent details about it. If you do not know something about the paper, say so.';
    return 'Act as an MD Psychiatry examiner in India. I will present an invented case of ' + x.t.toLowerCase() + ' that I have made up for practice. It is not a real patient, and I will not give you any detail of one. After my presentation, ask me ten viva questions one at a time, moving from the formulation to the differentials, investigations and management, and tell me what I missed after each answer. Base your feedback on standard textbooks and the Indian Psychiatric Society clinical practice guidelines, and say when you are unsure.';
  }
  function rubric(id) {
    const f = find(id); const topic = f && f.x ? f.x.t : '';
    const rows = RUB.map((r, i) => '<tr><td>' + D.esc(r) + '</td>' + [1, 2, 3, 4].map((v) => '<td><input type="radio" name="rb' + i + '" value="' + v + '" aria-label="' + D.esc(r) + ': ' + v + '"></td>').join('') + '</tr>').join('');
    D.modal('Score the presenter', '<div class="field"><label for="rbName">Presenter</label><input id="rbName"></div><p class="small muted">' + D.esc(topic) + '</p><div class="scroll"><table class="rub"><thead><tr><th>Area</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="small muted">1 needs much work, 2 developing, 3 good, 4 excellent.</p><div class="field"><label for="rbGood">Two strengths</label><textarea id="rbGood" style="min-height:70px"></textarea></div><div class="field"><label for="rbOne">One change</label><textarea id="rbOne" style="min-height:70px"></textarea></div>', [
      { label: 'Close' },
      { label: 'Copy feedback', primary: true, fn: () => {
        let tot = 0, n = 0; const lines = RUB.map((r, i) => { const c = document.querySelector('input[name=rb' + i + ']:checked'); if (c) { tot += +c.value; n++; } return '- ' + r + ': ' + (c ? c.value : 'not scored') + ' of 4'; });
        D.copy(['Presenter feedback' + ($('rbName').value ? ' for ' + $('rbName').value : ''), topic, '', ...lines, 'Total: ' + tot + ' of ' + RUB.length * 4 + (n < RUB.length ? ' (' + (RUB.length - n) + ' not scored)' : ''), '', 'Strengths: ' + $('rbGood').value, 'One change: ' + $('rbOne').value].join('\n'));
        return true; } }
    ]);
  }
  function printKit(el) {
    if (D.inClaude) { D.printPage(); return; }
    document.body.classList.add('pk'); el.classList.add('pk-on');
    const done = () => { document.body.classList.remove('pk'); el.classList.remove('pk-on'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    try { window.print(); } catch (e) { done(); }
    setTimeout(done, 1500);
  }
  function kitClick(e, box) {
    const o = e.target.closest('[data-open]'); if (o) { openItem(o.dataset.open, box === $('kitLib') ? 'lib' : 'cal'); return; }
    const lb = e.target.closest('[data-lvl]'); if (lb) { D.learn.setLevel(lb.dataset.id, lb.dataset.lvl); lb.parentNode.querySelectorAll('[data-lvl]').forEach((x) => x.setAttribute('aria-pressed', String(x === lb))); const bx = box.querySelector('[data-lvlbox="' + lb.dataset.id + '"]'); if (bx) bx.innerHTML = lvlBody(lb.dataset.id); return; }
    const sy = e.target.closest('[data-sylset]'); if (sy && sy.dataset.sylset === 'rev' && D.learn.level(sy.dataset.id) === 's') { D.learn.setLevel(sy.dataset.id, 'c'); box.querySelectorAll('[data-lvl][data-id="' + sy.dataset.id + '"]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.lvl === 'c'))); const bx0 = box.querySelector('[data-lvlbox="' + sy.dataset.id + '"]'); if (bx0) bx0.innerHTML = ''; }
    if (sy) { D.syl.set(sy.dataset.id, sy.dataset.sylset); sy.parentNode.querySelectorAll('[data-sylset]').forEach((x) => x.setAttribute('aria-pressed', String(x === sy))); D.toast(sy.dataset.sylset ? 'Saved. It will come back for revision in two weeks.' : 'Cleared'); return; }
    const b = e.target.closest('[data-act]'); if (!b) return; const id = b.dataset.id;
    if (b.dataset.act === 'copy') D.copy(kitText(id));
    if (b.dataset.act === 'print') printKit(b.closest('.kit'));
    if (b.dataset.act === 'ai') D.showText('Prepare with AI', aiPrompt(id), 'Try it aloud with a colleague first: the questions work without any AI. If your course allows AI, use only a tool that your college or hospital has approved, and invented material only. No patients, none of your own unpublished work, and nothing you are being assessed on. Check every answer against a source, and say that you used it.');
    if (b.dataset.act === 'rubric') rubric(id);
  }
  $('kitCal').addEventListener('click', (e) => kitClick(e, $('kitCal')));
  $('kitLib').addEventListener('click', (e) => kitClick(e, $('kitLib')));

  function openItem(id, where) {
    const f = find(id); if (!f || !f.x) return;
    if (where === 'lib') { libSel = id; $('kitLib').innerHTML = kitHTML(id); renderLib(); return; }
    if (f.x.m && f.x.m <= LENB()) curM = f.x.m;
    sel = id; renderSheet(); $('kitCal').innerHTML = kitHTML(id);
    setTimeout(() => $('kitCal').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  /* ---------- library ---------- */
  function libItems() {
    const q = $('q').value.trim().toLowerCase();
    /* 0.35: an abbreviation is matched as a whole word or by the term it stands for, never as letters inside another word ("dt" inside "width");
       a session whose title has the term comes first; in a two-year course a session after month 24 says so, with its decision if one is recorded */
    const G = D.GLOSS || {}, words = q.split(/\s+/).filter(Boolean);
    const terms = words.map((w) => G[w] ? { ab: new RegExp('(^|[^a-z0-9])' + w.replace(/[^a-z0-9]/g, '') + '([^a-z0-9]|$)'), alts: [].concat.apply([], G[w].map((g) => g[1])) } : { alts: [w] });
    const hit = (hay) => terms.every((t) => (t.ab && t.ab.test(hay)) || t.alts.some((a) => hay.indexOf(a) >= 0));
    const two = twoCourse(), mlab = (x) => two && x.m > 24 ? 'after month 24' + ((TWO[x.id] || [])[0] ? ': ' + twoOf(TWO[x.id][0]).toLowerCase() : ': not decided yet') : 'month ' + x.m;
    const all = [].concat(
      X.seminars.map((x) => ({ id: x.id, k: 's', p: x.p, t: x.t, sub: 'Seminar, ' + mlab(x) + ', Paper ' + x.p, hay: [x.t, x.r, x.e].concat(x.o, x.q, x.v).join(' ') })),
      X.journals.map((x) => ({ id: x.id, k: 'j', t: x.t, sub: 'Journal club, ' + mlab(x), hay: [x.t, x.f, x.n].concat(x.q).join(' ') })),
      X.cases.map((x) => ({ id: x.id, k: 'c', t: x.t, sub: 'Case conference', hay: [x.t, x.b, x.f, x.x].concat(x.d).join(' ') })),
      X.skills.map((x) => ({ id: x.id, k: 'k', t: x.t, sub: 'Skills hour, ' + mlab(x), hay: [x.t, x.w, x.r].concat(x.d).join(' ') })));
    const out = all.filter((it) => {
      if (libF !== 'all') { if (['s', 'j', 'c', 'k'].indexOf(libF) >= 0) { if (it.k !== libF) return false; } else if (it.p !== libF) return false; }
      if (!q) return true;
      const hay = it.hay.toLowerCase(); return (!terms.some((t) => t.ab) && hay.indexOf(q) >= 0) || hit(hay);
    });
    if (q) { const inT = (it) => hit(it.t.toLowerCase()) ? 0 : 1; out.forEach((it, i) => { it.o = i; }); out.sort((a, b) => inT(a) - inT(b) || a.o - b.o); }
    return out;
  }
  function renderLib() {
    const items = libItems();
    { let g = $('libGloss'); const line = D.glossLine ? D.glossLine($('q').value, 'small') : '';   /* 0.35: the abbreviation is spelt out under the box */
      if (!g) { g = document.createElement('p'); g.id = 'libGloss'; g.className = 'small'; g.setAttribute('aria-live', 'polite'); $('libF').insertAdjacentElement('beforebegin', g); }
      g.innerHTML = line; g.hidden = !line; }
    $('libList').innerHTML = '<p class="small muted">' + items.length + ' session' + (items.length === 1 ? '' : 's') + '</p><ul>' + items.map((it) => '<li><button type="button" class="link" data-lib="' + it.id + '"' + (libSel === it.id ? ' aria-current="true" style="color:var(--accent)"' : '') + '>' + D.esc(it.t) + '</button><div class="small muted">' + D.esc(it.sub) + '</div></li>').join('') + '</ul>';
    if (!libSel) $('kitLib').innerHTML = '<div class="panel"><p class="muted" style="margin:0">Choose a session to see its kit.</p></div>';
  }
  $('libList').addEventListener('click', (e) => { const b = e.target.closest('[data-lib]'); if (!b) return; openItem(b.dataset.lib, 'lib'); if (window.innerWidth < 600) $('kitLib').scrollIntoView({ behavior: 'smooth' }); });
  $('q').addEventListener('input', renderLib);
  $('libF').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b) return; libF = b.dataset.f; $('libF').querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); renderLib(); });

  /* ---------- formats tab ---------- */
  $('fmtBox').innerHTML = Object.keys(FMT).map((k) => '<div class="panel"><h3>' + D.esc(FMT[k][0]) + '</h3><table><tbody>' + FMT[k][1].map(([a, b]) => '<tr><td class="num" style="width:7.5em">' + D.esc(a) + '</td><td>' + D.esc(b) + '</td></tr>').join('') + '</tbody></table></div>').join('');
  $('appraise').innerHTML = APPRAISE.map((q) => '<li>' + D.esc(q) + '</li>').join('');
  $('rubStatic').innerHTML = RUB.map((r) => '<tr><td>' + D.esc(r) + '</td><td></td><td></td><td></td><td></td></tr>').join('');
  $('openRubric').addEventListener('click', () => rubric(''));

  /* ---------- circles attendance log ---------- */
  let att = D.store.get('circleLog', []) || [];
  function renderAtt() {
    $('aList').innerHTML = att.length ? att.map((a, i) => '<tr><td>' + D.esc(D.fmt(D.parseD(a.d))) + '</td><td>' + D.esc(a.w) + '</td><td>' + D.esc(a.r) + '</td><td><button type="button" class="small" data-adel="' + i + '">Remove</button></td></tr>').join('') : '<tr><td colspan="4" class="muted">No sessions logged yet.</td></tr>';
  }
  $('aDate').value = D.iso(D.today());
  $('aAdd').addEventListener('click', () => { const d = $('aDate').value, w = $('aWhat').value.trim(); if (!d || !w) { D.toast('Add a date and a session'); return; } att.push({ d: d, w: w, r: $('aRole').value }); att.sort((a, b) => (a.d < b.d ? -1 : 1)); D.store.set('circleLog', att); $('aWhat').value = ''; renderAtt(); });
  $('aList').addEventListener('click', (e) => { const b = e.target.closest('[data-adel]'); if (!b) return; att.splice(+b.dataset.adel, 1); D.store.set('circleLog', att); renderAtt(); });
  $('aCopy').addEventListener('click', () => D.copy(['Batch Circle attendance' + (P && P.name ? ', ' + P.name : ''), ...att.map((a) => D.fmt(D.parseD(a.d)) + ': ' + a.w + ' (' + a.r + ')'), 'Total sessions: ' + att.length].join('\n')));

  /* ---------- controls ---------- */
  document.querySelector('.seg').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mode]'); if (!b) return; mode = b.dataset.mode; saveSt();
    document.querySelectorAll('.seg [data-mode]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    $('deptBox').hidden = mode !== 'dept'; curM = nowMonth(); sel = null; $('kitCal').innerHTML = ''; renderSheet();
  });
  $('deptStart').value = st.dept;
  $('deptStart').addEventListener('change', () => { st.dept = $('deptStart').value; saveSt(); curM = nowMonth(); renderSheet(); });
  $('prevM').addEventListener('click', () => { if (curM > 1) { curM--; sel = null; $('kitCal').innerHTML = ''; renderSheet(); } });
  $('nextM').addEventListener('click', () => { if (curM < LENB()) { curM++; sel = null; $('kitCal').innerHTML = ''; renderSheet(); } });
  $('strip').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; curM = +b.dataset.m; sel = null; $('kitCal').innerHTML = ''; renderSheet(); });
  $('sheet').addEventListener('click', (e) => { const b = e.target.closest('.slot[data-id]'); if (!b) return; openItem(b.dataset.id, 'cal'); });

  document.querySelectorAll('.seg [data-mode]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.mode === mode ? 'true' : 'false'));
  $('deptBox').hidden = mode !== 'dept';
  curM = nowMonth();
  const first = monthPlan(curM)[0];
  sel = first.a && first.a.id ? first.a.id : null;
  renderSheet(); if (sel) $('kitCal').innerHTML = kitHTML(sel);
  renderLib(); renderAtt();
  const h = (location.hash || '').slice(1);
  if (/^[sjk]\d+$/.test(h)) { openItem(h, 'cal'); }
  /* 0.43: choosing another session from Search changed the address and left the earlier kit on the screen. The page now follows the address, Back and Forward included. If another tab is open, the calendar is shown first. */
  window.addEventListener('hashchange', () => { const x = (location.hash || '').slice(1); if (/^c\d+$/.test(x)) { try { history.replaceState(null, '', '#library'); window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} openItem(x, 'lib'); return; } if (!/^[sjk]\d+$/.test(x)) return; const cal43 = document.getElementById('calendar'); if (cal43 && cal43.hidden) { try { history.replaceState(null, '', '#calendar'); window.dispatchEvent(new HashChangeEvent('hashchange')); history.replaceState(null, '', '#' + x); } catch (e) {} } openItem(x, 'cal'); });

  /* ---------- prepare a presentation ---------- */
  const PREP = {
    seminar: ['Seminar', [[-21, 'Read the kit\'s objectives and core reading; list what the group must take away'], [-14, 'Read the textbook chapter and one Indian paper or guideline'], [-10, 'Draft the outline: objectives, Indian data, law and guidelines'], [-7, 'Make plain slides, one idea each'], [-4, 'Rehearse once, timed to 25 minutes'], [-2, 'Send the slides to the chair and the group'], [0, 'Present'], [1, 'Write three take-home points, and add the session to your e-logbook']]],
    journal: ['Journal club', [[-21, 'Choose the paper with the moderator: recent, relevant and well designed'], [-14, 'Read it twice and fill in the appraisal checklist'], [-10, 'Look up any method you are unsure of'], [-7, 'Make slides: question, design, results, appraisal'], [-4, 'Prepare your answer to: would it change what we do here?'], [-2, 'Send the paper and slides to the group'], [0, 'Present'], [1, 'Note the discussion, and add the session to your e-logbook']]],
    case: ['Case conference', [[-14, 'Choose a case that raises a real question; get consent and remove identifiers'], [-10, 'Write it up in Case Studio in the IPS and IToP format'], [-7, 'Write the formulation and differentials, with points for and against'], [-5, 'Read on the question the case raises'], [-3, 'Prepare the one question you want the group to answer'], [-1, 'Practise the 15-minute version against the timer'], [0, 'Present'], [1, 'Note the feedback, and add the session to your e-logbook']]],
    grand: ['Grand rounds', [[-21, 'Choose the case for what it teaches, not because it is rare; get consent and remove identifiers'], [-18, 'Define the clinical questions: diagnostic, therapeutic or ethical'], [-15, 'Build the timeline: findings, investigations, treatment and outcome'], [-12, 'Search the literature with a focused question; appraise the best two or three papers'], [-8, 'Build the presentation: the case, the questions, the evidence, the lessons'], [-5, 'List the questions the audience may ask, and your answers'], [-3, 'Rehearse with a peer, timed, and send the slides to the moderator'], [0, 'Present'], [1, 'Note the feedback, reflect, and add it to your e-logbook']]]
  };
  let PP = D.store.get('presentations', null) || [];
  $('ppTopics').innerHTML = X.seminars.map((x) => '<option value="' + D.esc(x.t) + '">').join('');
  $('ppDate').value = D.iso(D.addDays(D.today(), 21));
  function ppSave() { D.store.set('presentations', PP); }
  function ppList() {
    const t = D.today();
    const up = PP.slice().sort((a, b) => (a.d < b.d ? -1 : 1));
    $('ppList').innerHTML = up.length ? up.map((p) => '<li><button type="button" class="small" data-ppopen="' + p.id + '">' + D.esc(PREP[p.k][0] + ': ' + (p.title || 'untitled') + ', ' + D.fmt(D.parseD(p.d))) + (D.parseD(p.d) < t ? ' (done)' : '') + '</button><button type="button" class="small" data-ppdel="' + p.id + '">Delete</button></li>').join('') : '<li class="muted">Nothing planned yet.</li>';
  }
  let ppCur = null;
  function ppShow(p) {
    ppCur = p; const t = D.today(); const d0 = D.parseD(p.d);
    const steps = p.steps.map((s, i) => { const d = D.addDays(d0, s[0]); return '<li class="' + (p.done[i] ? 'done ' : '') + (d < t ? 'past' : '') + '"><input type="checkbox" data-pps="' + i + '" aria-label="Done: ' + D.esc(s[1]) + '"' + (p.done[i] ? ' checked' : '') + '><time>' + D.esc(D.fmt(d)) + '</time><span>' + D.esc(s[1]) + '</span></li>'; }).join('');
    const tip = p.k === 'grand' || p.k === 'seminar' ? '<p class="small muted">Use the <a href="#formats">session plans</a> for the hour itself' + (p.k === 'grand' ? ', including the grand rounds plan for the moderator' : '') + '.</p>' : (p.k === 'journal' ? '<p class="small muted">The appraisal checklist is under <a href="#formats">Running a session</a>.</p>' : '<p class="small muted">Write the case in <a href="cases.html#record">Case Studio</a> and time it with the <a href="cases.html#timer">timer</a>.</p>');
    $('ppOut').innerHTML = '<div class="panel"><h3 style="margin-top:0">' + D.esc(PREP[p.k][0] + ': ' + (p.title || 'untitled')) + '</h3><p style="margin:0 0 8px">' + D.esc(D.fmt(d0)) + (p.chair ? ', with ' + D.esc(p.chair) : '') + '</p><ul class="ppsteps">' + steps + '</ul>' + tip +
      '<div class="row" style="margin-top:10px"><button type="button" class="primary small" id="ppPlan">Add to My 36 Months</button><button type="button" class="small" id="ppIcs">Add to my calendar</button><button type="button" class="small" id="ppCopy">Copy plan</button><button type="button" class="small" id="ppLog">Copy logbook entry</button></div></div>';
  }
  $('ppForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const k = $('ppType').value, d = $('ppDate').value, title = $('ppTitle').value.trim();
    if (!D.parseD(d)) { D.toast('Choose the date'); $('ppDate').focus(); return; }
    const steps = PREP[k][1].filter((s) => D.addDays(D.parseD(d), s[0]) >= D.addDays(D.today(), -1) || s[0] >= 0);
    const p = { id: 'p' + Date.now().toString(36), k: k, title: title, d: d, chair: $('ppChair').value.trim(), steps: steps, done: {} };
    if (steps.length < PREP[k][1].length) D.toast('Short notice: the steps already past are left out');
    PP.push(p); ppSave(); ppList(); ppShow(p); $('ppOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('ppList').addEventListener('click', async (e) => {
    const o = e.target.closest('[data-ppopen]'); if (o) { ppShow(PP.find((p) => p.id === o.dataset.ppopen)); return; }
    const x = e.target.closest('[data-ppdel]'); if (x && await D.confirmBox('Delete this plan?', 'It will be removed from this device.', 'Delete')) { PP = PP.filter((p) => p.id !== x.dataset.ppdel); ppSave(); ppList(); if (ppCur && ppCur.id === x.dataset.ppdel) $('ppOut').innerHTML = ''; }
  });
  $('ppOut').addEventListener('change', (e) => { const c = e.target.closest('[data-pps]'); if (!c || !ppCur) return; ppCur.done[c.dataset.pps] = c.checked; ppSave(); c.closest('li').classList.toggle('done', c.checked); });
  $('ppOut').addEventListener('click', (e) => {
    if (!ppCur) return; const p = ppCur, d0 = D.parseD(p.d), name = PREP[p.k][0] + ': ' + (p.title || 'untitled');
    if (e.target.id === 'ppPlan') {
      const prof = D.getProfile();
      if (!prof) { D.toast('Save your details in My 36 Months first'); return; }
      prof.custom = prof.custom || [];
      const mk = (suffix, dd) => ({ id: p.id + suffix, t: suffix === 'x' ? name : 'Slides ready for ' + name, d: D.iso(dd) });
      [mk('s', D.addDays(d0, -3)), mk('x', d0)].forEach((c) => { if (!prof.custom.some((y) => y.id === c.id)) prof.custom.push(c); });
      D.store.set('profile', prof); D.toast('Added to My 36 Months');
    }
    if (e.target.id === 'ppIcs') D.saveFile('Presentation plan.ics', D.ics(p.steps.map((s, i) => ({ uid: p.id + 'x' + i, date: D.addDays(d0, s[0]), title: s[1] + ' (' + name + ')', desc: 'From Seminar in a Box, Department Without Walls', alarm: s[0] === 0 ? 1 : 0 })), name), 'text/calendar');
    if (e.target.id === 'ppCopy') D.copy([name + ', ' + D.fmt(d0) + (p.chair ? ', with ' + p.chair : ''), ''].concat(p.steps.map((s, i) => '[' + (p.done[i] ? 'x' : ' ') + '] ' + D.fmt(D.addDays(d0, s[0])) + ': ' + s[1])).join('\n'));
    if (e.target.id === 'ppLog') D.copy('Presented a ' + PREP[p.k][0].toLowerCase() + ' on "' + (p.title || '') + '" on ' + D.fmt(d0) + (p.chair ? ', moderated by ' + p.chair : '') + '.\nKey learning points:\n1.\n2.\n3.\nFeedback received:\nWhat I will do differently:');
  });
  ppList();


  /* ---------- Open Clinic: bring a case ---------- */
  {
    const F = ['ocYear', 'ocQ', 'ocWho', 'ocStory', 'ocMse', 'ocTried', 'ocTeam', 'ocWant'];
    const LAB = { ocYear: 'Year of residency', ocQ: 'My question', ocWho: 'The patient, in bands', ocStory: 'The story', ocMse: 'Key findings', ocTried: 'What has been tried', ocTeam: 'What my team thinks', ocWant: 'What I want from the panel' };
    const draft = D.store.get('clinicCase', null) || {};
    F.forEach((k) => { if (draft[k] !== undefined && $(k)) $(k).value = draft[k]; });
    const read = () => { const o = {}; F.forEach((k) => { o[k] = $(k).value.trim(); }); return o; };
    function idWarn(o) {
      const t = [o.ocQ, o.ocStory, o.ocMse, o.ocTried, o.ocTeam, o.ocWant].join(' \n ');
      const w = [];
      if (/\b\d{6,}\b/.test(t)) w.push('a long number that could be a phone or hospital number');
      if (/\b(Mr|Mrs|Ms|Miss|Shri|Smt|Master|Baby)\.?\s+[A-Z]/.test(t)) w.push('a title followed by a name');
      if (/\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/.test(t)) w.push('an exact date');
      if (/\b(village|ward no|door no|street|taluk|mandal)\b/i.test(t)) w.push('an address detail');
      return w;
    }
    function text(o) { return ['Open Clinic: case for discussion', 'No patient identifiers. For teaching only; the treating consultant decides the patient\'s care.', ''].concat(F.filter((k) => o[k]).map((k) => LAB[k] + ': ' + o[k])).join('\n'); }
    function ready() {
      const o = read();
      if (!o.ocQ) { $('ocMsg').textContent = 'Write your question first. One sentence is enough.'; $('ocQ').focus(); return null; }
      const w = idWarn(o);
      $('ocMsg').innerHTML = w.length ? '<b>Check before you send:</b> this may contain ' + D.esc(w.join(', ')) + '. Remove anything that could identify the patient.' : 'No obvious identifiers found. Read it once more yourself before you send it.';
      D.store.set('clinicCase', o); return o;
    }
    $('ocCopy').addEventListener('click', () => { const o = ready(); if (o) D.copy(text(o)); });
    $('ocWord').addEventListener('click', () => { const o = ready(); if (o) D.saveFile('Open Clinic case.docx', D.docx([{ h: 1, t: 'Open Clinic: case for discussion' }, { p: 'No patient identifiers. For teaching only. The treating consultant decides the patient\'s care.' }].concat(F.filter((k) => o[k]).map((k) => ({ kv: [LAB[k], o[k]] }))))); });
    $('ocClear').addEventListener('click', async () => { if (!(await D.confirmBox('Clear the form?', 'This empties the case sheet on this device.', 'Clear'))) return; F.forEach((k) => { $(k).value = $(k).tagName === 'SELECT' ? $(k).options[0].value : ''; }); D.store.del('clinicCase'); $('ocMsg').textContent = ''; });
    const c = (D.CFG || {}).clinic || {}; const nd = D.parseD(c.next);
    $('ocNext').innerHTML = nd ? '<b>Next clinic: ' + D.esc(D.fmt(nd)) + (c.time ? ', ' + D.esc(c.time) : '') + '.</b> ' + (c.link ? '<a href="' + D.esc(c.link) + '" target="_blank" rel="noopener">Join link</a>. ' : '') + (c.contact ? 'Send your case sheet to ' + D.esc(c.contact) + ' a week before.' : '') : '<b>Proposed: not running.</b> IToP has not announced dates yet. Until it does, use the case sheet below for your own case conference or Batch Circle.';
  }

  /* ---------- evidence brief ---------- */
  {
    const EB = [['The question', 'One sentence. Say which patient or ward problem raised it, with no identifiers.'], ['What is known', 'Three to five sentences, from a recent review or guideline.'], ['Landmark study 1', 'Design, who was studied, the main result with its confidence interval.'], ['Landmark study 2', ''], ['Landmark study 3', ''], ['Where the studies disagree', ''], ['Limits of the methods', 'Bias, confounding, small samples, short follow-up, outcomes that do not matter to patients.'], ['Does it apply in India, and in our setting?', 'Patients, cost, drugs in stock, services, culture.'], ['What we still do not know', 'One research question worth asking, in PICO form if it fits.'], ['What should change on Monday', 'One change to practice, or "nothing yet", with the reason.'], ['References', 'Vancouver style. Only papers you have read in full.']];
    const blocks = () => [{ h: 1, t: 'Evidence brief' }, { p: 'Prepared by: ____________________    Date: __________    Reviewed by (teacher): ____________________' }].concat(EB.map(([k, v]) => ({ kv: [k, v || ' '] })), [{ p: 'One page. A brief is a resident\'s reading of the evidence, checked by a teacher before it is shared. It is for learning, and it does not replace a guideline.' }]);
    $('ebWord').addEventListener('click', () => D.saveFile('Evidence brief template.docx', D.docx(blocks())));
    $('ebCopy').addEventListener('click', () => D.copy(['EVIDENCE BRIEF', 'Prepared by:        Date:        Reviewed by (teacher):', ''].concat(EB.map(([k, v]) => k.toUpperCase() + (v ? ' (' + v + ')' : '') + ':\n')).join('\n')));
  }
  D.tabs($('tabs'));
  if (/^c\d+$/.test(h)) { location.hash = '#library'; openItem(h, 'lib'); }
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['academics.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
