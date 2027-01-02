/* My 36 Months: catch-up plan and the training map */
{
  const D = window.DWW;
  const DATA = window.DWW_DATA || null;
  const $ = (id) => document.getElementById(id);
  const saved = D.getProfile();
  const P = saved || D.exampleProfile();
  const isEx = !saved;
  const H = (h) => (h >= 1 ? (Math.round(h * 4) / 4) + ' h' : Math.round(h * 60) + ' min');

  /* ====================== my training map ====================== */
  const GAPQ = [
    ['sem', 'Seminars or journal clubs every week'],
    ['cc', 'Case conferences where residents present'],
    ['fb', 'A teacher\'s feedback on your case presentations'],
    ['ment', 'A faculty mentor, besides your thesis guide'],
    ['psysup', 'Psychotherapy supervision from a trained therapist'],
    ['res', 'Research methods teaching, or a statistician to ask'],
    ['cap', 'A child and adolescent psychiatry posting'],
    ['add', 'An addiction posting'],
    ['neuro', 'A neurology posting'],
    ['cl', 'Consultation-liaison work on medical and surgical wards'],
    ['geri', 'Old age psychiatry'],
    ['foren', 'Forensic work: certificates, capacity and the Mental Healthcare Act'],
    ['comm', 'Community psychiatry or rehabilitation'],
    ['mock', 'Mock exams before the final'],
    ['time', 'Time in the week for study and thesis work']
  ];
  const GOPT = [['r', 'Regular'], ['s', 'Sometimes'], ['n', 'Never'], ['u', 'Not sure']];
  const GAP = {
    sem: { t: 'Few seminars or journal clubs', kit: [['academics.html', 'The Seminar in a Box calendar'], ['academics.html#circles', 'Start or join a Batch Circle'], ['academics.html#formats', 'Run a session without a teacher']], ask: 'Ask a senior resident or a teacher to chair one session a month. The kits do the preparation.', why: 'The IPS Task Force guidelines (2013) ask for a seminar list each semester, with a teacher moderating.' },
    cc: { t: 'Few case conferences', kit: [['cases.html#record', 'Write cases in Case Studio'], ['academics.html#library', 'Case conference guides'], ['academics.html#circles', 'Present in your Batch Circle']], ask: 'Offer to present the next case conference, written in the IPS and IToP history format.', why: 'The IPS guidelines (2013) ask for case conferences by rotation, and the long case is the centre of the final exam.' },
    fb: { t: 'Little feedback on your presentations', kit: [['academics.html#formats', 'Presenter feedback rubric'], ['cases.html#mock', 'Mock exam rubric'], ['thesis.html#clinic', 'Thesis Clinic form']], ask: 'Give your teacher the rubric before you present, and ask for two strengths and one change.', why: 'The NMC curriculum asks for continual formative assessment, with an appraisal every quarter.' },
    ment: { t: 'No faculty mentor', kit: [['planner.html#plan', 'The mentor snapshot, under Share and export'], ['academics.html#circles', 'A Batch Circle mentor']], ask: 'Ask your HOD for a faculty mentor. Where a department is short, the consensus allows a teacher from another college or a retired senior teacher.', why: 'The IPS and IToP consensus (2026) recommends a mentor within 8 to 12 weeks of joining, kept for three years.' },
    psysup: { t: 'No psychotherapy supervision', kit: [['cases.html#therapy', 'Psychotherapy log'], ['academics.html#formats', 'Psychotherapy tutorial format']], ask: 'Ask your HOD to arrange supervision with a teacher from another institution, as the consensus suggests, and join an IToP supervision circle when one starts.', why: 'The NMC curriculum asks for 100 supervised hours, and the IPS and IToP consensus (2025) for 6 to 10 cases with written formulations.', re: /psychotherap|cognitive behav|interpersonal|psychodynamic|family therap|motivational|group therap/i },
    res: { t: 'Little research teaching', kit: [['thesis.html#feasibility', 'Feasibility check'], ['thesis.html#sample-size', 'Sample size'], ['thesis.html#tests', 'Test chooser'], ['thesis.html#clinic', 'Thesis Clinic']], ask: 'Ask for a slot at your department\'s research forum, and ask your guide whom you can consult on statistics.', why: 'PGMER-2023 makes the research methodology course compulsory. Your thesis goes to the university by its date. Whether it must also be accepted before you sit the exam is set by your university.', re: /research|statist|epidemiolog|study design|critical appraisal/i },
    cap: { t: 'No child and adolescent psychiatry posting', kit: [], ask: 'Ask your HOD about a posting or an observership at a centre with a child psychiatry unit.', why: 'Child psychiatry is part of the NMC curriculum, and the IPS Task Force (2013) lists it as a mandatory posting.', re: /child|adolesc|autis|ADHD|intellectual/i },
    add: { t: 'No addiction posting', kit: [], ask: 'Ask for a posting, or regular visits, at a de-addiction centre.', why: 'Substance use disorders are a large part of the syllabus and of OPD work.', re: /alcohol|opioid|substance|addict|cannabis|tobacco|nicotine|gambling/i },
    neuro: { t: 'No neurology posting', kit: [['cases.html#viva', 'Neurology short case viva cards']], ask: 'Ask the neurology department if you can join their OPD and EEG reporting for a few weeks.', why: 'The final exam has a neurology case, and the IPS Task Force (2013) lists neurology, with EEG and neuroimaging, as a mandatory posting.', re: /neurolog|epilep|EEG|imaging|movement|head injury|headache/i },
    cl: { t: 'Little consultation-liaison work', kit: [], ask: 'Offer to see the department\'s referrals from medical wards, with a consultant reviewing each one.', why: 'Delirium, somatic symptoms and psychiatric illness in medical patients come up in the exam and in practice.', re: /delirium|liaison|somat|HIV|cancer|pain|perinatal|postpartum/i },
    geri: { t: 'Little old age psychiatry', kit: [], ask: 'Ask to see older adults in the memory clinic or the medicine OPD with a consultant.', why: 'Dementia, late-life depression and capacity questions are common in the exam and in practice.', re: /old age|older|geriat|dementia|late.life/i },
    foren: { t: 'Little forensic work', kit: [['cases.html#viva', 'Law viva cards']], ask: 'Ask to sit in when your consultant writes certificates, capacity assessments or court reports.', why: 'The Mental Healthcare Act, 2017 shapes everyday decisions on admission, consent and research.', re: /forensic|law|legal|Mental Healthcare|capacity|court|ethic/i },
    comm: { t: 'Little community or rehabilitation work', kit: [], ask: 'Use the district residency. Plan what you want to see in the District Mental Health Programme before you go.', why: 'PGMER-2023 places every resident in a district hospital for three months.', re: /community|rehabilit|district|stigma|public health|recovery|disabil/i },
    mock: { t: 'No mock exams', kit: [['cases.html#mock', 'Mock exam rubric'], ['atlas.html#mock', 'Mock theory paper'], ['atlas.html#writing', 'Answer-writing practice'], ['cases.html#timer', 'Long-case timer']], ask: 'Ask two teachers to run a mock long case three or four months before the exam, or join an IToP Mock Exam Day.', why: 'The IPS Task Force (2013) recommends a mock examination before the final.' },
    time: { t: 'No time set aside for study', kit: [['planner.html#catchup', 'A plan from today, which fits the hours you have']], ask: 'Agree one protected half-day a week for thesis work with your unit head.', why: 'Perspectives in Psychiatry Training advises protecting a few hours every week for research (Chandran, chapter 8).' }
  };
  let G = D.store.get('gaps', null) || {};
  function kitsFor(k) {
    const g = GAP[k]; const out = g.kit.slice();
    if (g.re && DATA) DATA.seminars.filter((s) => g.re.test(s.t)).slice(0, 5).forEach((s) => out.push(['academics.html#' + s.id, 'Seminar kit: ' + s.t]));
    return out;
  }
  function gRender() {
    $('gQs').innerHTML = '<h3 style="margin-top:0">Where you train</h3><p class="small muted" style="margin-top:0">Tap one answer for each line.</p>' +
      GAPQ.map(([k, t]) => '<div class="gq"><div>' + D.esc(t) + '</div><div class="opts" role="group" aria-label="' + D.esc(t) + '">' +
        GOPT.map(([v, l]) => '<button type="button" class="small" data-g="' + k + '" data-v="' + v + '" aria-pressed="' + (G[k] === v) + '">' + l + '</button>').join('') + '</div></div>').join('') +
      '<div class="row" style="margin-top:12px"><button type="button" class="small" id="gClear">Clear my answers</button></div>';
    gOut();
  }
  function gOut() {
    const n = GAPQ.filter(([k]) => G[k]).length;
    if (!n) { $('gOut').innerHTML = '<div class="panel"><h3 style="margin-top:0">Your training map</h3><p class="muted">Answer the questions and your map appears here, with what to use in the toolkit and what to ask for.</p></div>'; return; }
    const cnt = { r: 0, s: 0, n: 0, u: 0 }; GAPQ.forEach(([k]) => { if (G[k]) cnt[G[k]]++; });
    const order = GAPQ.filter(([k]) => G[k] === 'n').concat(GAPQ.filter(([k]) => G[k] === 's'), GAPQ.filter(([k]) => G[k] === 'u'));
    $('gOut').innerHTML = '<div class="panel"><h3 style="margin-top:0">Your training map</h3>' +
      '<div class="gmap" aria-hidden="true">' + GAPQ.map(([k]) => '<i class="' + (G[k] || '') + '" title=""></i>').join('') + '</div>' +
      '<div class="gkey"><span><i style="background:var(--ok)"></i>Regular ' + cnt.r + '</span><span><i style="background:var(--gold)"></i>Sometimes ' + cnt.s + '</span><span><i style="background:var(--accent)"></i>Never ' + cnt.n + '</span><span><i style="background:var(--line)"></i>Not sure ' + cnt.u + '</span><span><i style="background:var(--line)"></i>Not answered ' + (GAPQ.length - n) + '</span></div>' +
      (order.length ? '<p class="small muted" style="margin:0">Start with the red ones. The plan from today uses these answers too.</p>' : '<p style="margin:0">You can reach everything on the list. Use the toolkit to make the most of it.</p>') +
      '<div class="row" style="margin-top:12px"><button type="button" class="small primary" id="gCopy">Copy for my mentor</button><a class="btn small" href="#catchup">Make a plan from today</a></div></div>' +
      order.map(([k]) => {
        const g = GAP[k];
        return '<div class="gcard ' + G[k] + '"><h4>' + D.esc(G[k] === 'n' ? g.t : ((GAPQ.find(([x]) => x === k) || [])[1] || g.t)) + (G[k] === 's' ? ' <span class="badge sug">Sometimes</span>' : (G[k] === 'u' ? ' <span class="badge sug">Not sure</span>' : '')) + '</h4>' +
          (G[k] === 'u' ? '<p><b>Find out first:</b> whether this exists in your department, and how a resident gets a place. Ask a senior resident, your guide or whoever coordinates postgraduate teaching. Sometimes it exists and nobody has said how to reach it. Then come back and change this answer.</p>' : (G[k] === 's' ? '<p>You said this happens sometimes. Note when it happened and when it was cancelled: two dated examples are easier to act on than "not enough".</p>' : '')) + '<p><b>In this toolkit' + (G[k] === 'u' ? ', meanwhile' : '') + ':</b></p><ul>' + kitsFor(k).map(([h, t]) => '<li><a href="' + h + '">' + D.esc(t) + '</a></li>').join('') + '</ul>' +
          (G[k] === 'u' ? '' : '<p><b>Ask for:</b> ' + D.esc(g.ask) + '</p>') + '<p class="small muted">' + D.esc(g.why) + '</p></div>';
      }).join('');
    $('gCopy').addEventListener('click', () => {
      const grp = (v) => GAPQ.filter(([k]) => G[k] === v).map(([, t]) => '- ' + t);
      const lines = ['What I can get in my training (from Department Without Walls)', ''];
      if (cnt.r) lines.push('Regularly:', ...grp('r'), '');
      if (cnt.s) lines.push('Sometimes:', ...grp('s'), '');
      if (cnt.n) lines.push('Not available:', ...grp('n'), ''); if (cnt.u) lines.push('Not sure whether these exist here, or how a resident gets a place:', ...grp('u'), ''); if (n < GAPQ.length) lines.push('Not answered: ' + (GAPQ.length - n) + ' of ' + GAPQ.length + '.', '');
      const asks = GAPQ.filter(([k]) => G[k] === 'n' || G[k] === 's').map(([k]) => '- ' + GAP[k].ask);
      if (asks.length) lines.push('What I would like to ask for:', ...asks); if (cnt.u) lines.push('', 'What I would like to find out: whether the things I was not sure of are available here, and how a resident gets a place.');
      D.copy(lines.join('\n'));
    });
  }
  $('gQs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-g]');
    if (b) { const k = b.dataset.g, v = b.dataset.v; G[k] = G[k] === v ? undefined : v; if (!G[k]) delete G[k]; D.store.set('gaps', G); gRender(); const nb = document.querySelector('[data-g="' + k + '"][data-v="' + v + '"]'); if (nb) nb.focus(); return; }
    if (e.target.id === 'gClear') { G = {}; D.store.set('gaps', G); gRender(); }
  });

  /* ====================== catch-up plan ====================== */
  let CU = D.store.get('catchup', null);
  const THS = D.THESIS_STAGES;
  function context() {
    const done = (id) => !!(P.done && P.done[id]);
    const th = D.store.get('thesis', null);
    let stage = th && th.stage !== undefined ? +th.stage : null, inferred = false;
    if (stage === null) { inferred = true; stage = !done('topic') ? 0 : !done('protocol') ? 2 : !done('iec') ? 4 : !done('dcend') ? 6 : !done('analysis') ? 7 : !done('thesis') ? 8 : 10; }
    let got = null, target = null;
    if (th && th.rec && +th.rec.target) { target = +th.rec.target; got = (th.rec.log || []).reduce((a, x) => a + (+x.n || 0), 0); }
    const tp = D.store.get('therapy', null) || [];
    const isDel = (x) => !x.act || x.act === 'Delivered therapy';
    const hrs = tp.filter((x) => D.tpCounts(x)).reduce((a, x) => a + (+x.min || 0), 0) / 60;
    const cases = new Set(tp.filter(isDel).map((x) => (x.kase || '').trim().toLowerCase()).filter(Boolean)).size;
    const bank = D.store.get('atlas', null) || [];
    return { done: done, th: th, stage: stage, inferred: inferred, got: got, target: target, hrs: hrs, cases: cases, bank: bank, gaps: D.store.get('gaps', null) || {} };
  }
  function sources() {
    const c = context(); const t = D.today();
    const late = D.milestones(P).filter((m) => D.msStatus(m, P, t) === 'late').length;
    const nG = GAPQ.filter(([k]) => c.gaps[k]).length;
    $('cuSources').innerHTML = '<h3 style="margin-top:0">What the plan uses</h3><dl class="kv">' +
      '<dt>Your dates</dt><dd>' + (isEx ? 'The example resident. <a href="#plan">Save your details</a> first to make it yours.' : 'Month ' + Math.max(1, D.monthOf(P, t)) + ' of ' + D.courseMonths(P) + '. ' + late + ' date' + (late === 1 ? '' : 's') + ' passed.') + '</dd>' +
      '<dt>Thesis</dt><dd>' + D.esc(THS[c.stage] || 'Done') + (c.inferred ? ' (worked out from your ticked deadlines; <a href="thesis.html">set it</a> for a better plan)' : '') + (c.target ? '. Recruited ' + c.got + ' of ' + c.target : '') + '</dd>' +
      '<dt>Psychotherapy</dt><dd>' + c.hrs.toFixed(1) + (D.courseOf(P) === 'md' ? ' of 100 supervised hours; ' : ' supervised hours (the NMC asks MD residents for 100); ') + c.cases + ' case' + (c.cases === 1 ? '' : 's') + '</dd>' +
      '<dt>Your college</dt><dd>' + (nG ? nG + ' of ' + GAPQ.length + ' answered' : '<a href="#gaps">Not answered yet</a>') + '</dd>' +
      '<dt>Question bank</dt><dd>' + (c.bank.length ? c.bank.length + ' questions, used to rank topics' : 'Empty, so topics follow the calendar') + '</dd></dl>';
  }

  const MODES = { first: 'First 90 days', catch: 'Plan from today', final: 'Final 100 days', repeat: 'Next sitting plan' };
  function defaultMode() {
    const t = D.today(); const k = D.monthOf(P, t); const toExam = D.days(t, D.examDate(P));
    if (k <= 3) return 'first';
    if (toExam >= 0 && toExam <= 110) return 'final';
    return 'catch';
  }
  function pools(c, kNow) {
    const freq = {}; c.bank.forEach((q) => { if (q.tg) freq[q.tg] = (freq[q.tg] || 0) + 1; });
    const rank = (list) => list.map((x) => ({ x: x, w: (x.nmc || []).reduce((a, n) => a + (freq[n] || 0), 0) + (x.p === 'II' ? 2 : x.p === 'III' ? 1 : 0) }))
      .sort((a, b) => b.w - a.w || a.x.m - b.x.m).map((y) => y.x);
    if (!DATA) return { due: [], byPaper: { I: [], II: [], III: [], IV: [] }, recent: [], early: [] };
    const all = DATA.seminars; const syl = D.store.get('syllabus', null) || {};
    const weakFirst = (list) => list.filter((x) => !syl[x.id]).concat(list.filter((x) => syl[x.id] && syl[x.id].st !== 'rev'), list.filter((x) => syl[x.id] && syl[x.id].st === 'rev'));
    const byPaper = {}; ['I', 'II', 'III', 'IV'].forEach((pp) => { byPaper[pp] = weakFirst(rank(all.filter((x) => x.p === pp && !/recent advances/i.test(x.t)))); });
    return {
      due: rank(all.filter((x) => x.m <= Math.max(3, Math.min(kNow, 32)) && !syl[x.id])),
      byPaper: byPaper,
      recent: all.filter((x) => /recent advances/i.test(x.t)),
      early: all.filter((x) => x.m <= 3 && !syl[x.id]).sort((a, b) => a.m - b.m)
    };
  }

  function makePlan(o) {
    const t = D.today(); const c = context();
    const mode = o.mode || 'catch';
    let exam = D.examDate(P);
    if (mode === 'repeat' && D.parseD(o.exam)) exam = D.parseD(o.exam);
    let start = D.parseD(o.start) || t;
    if (mode === 'final') { const s100 = D.addDays(exam, -98); start = s100 > t ? s100 : t; }
    let L = 12;
    if (mode === 'final' || mode === 'repeat') L = Math.max(2, Math.min(mode === 'final' ? 14 : 16, Math.ceil(D.days(start, exam) / 7)));
    const end = D.addDays(start, L * 7 - 1);
    const ms = D.milestones(P);
    const weekOf = (d) => Math.min(L, Math.max(1, Math.floor(D.days(start, d) / 7) + 1));
    const worry = new Set(o.worries); const hours = +o.hours || 5;
    const tasks = []; const flags = [];
    const add = (w0, w1, tt, h, pr, link, every, flex) => { if (w0 <= L) tasks.push({ w0: w0, w1: Math.min(w1, L), t: tt, h: h, pr: pr, link: link || '', every: every || 1, flex: flex === undefined ? pr === 1 : !!flex }); };
    const wToExam = D.days(start, exam) / 7;
    const kNow = Math.max(1, Math.min(36, D.monthOf(P, start)));
    const pl = pools(c, kNow);
    const part = o.part || 'both';
    const exMode = mode === 'final' || mode === 'repeat';

    // 1. what must happen first
    const urgent = mode === 'repeat' ? [] : ms.filter((m) => !c.done(m.id) && m.d <= end && m.id !== 'exam' && (m.ty === 'rule' || m.ty === 'uni' || m.ty === 'con' || m.ty === 'own' || ['topic', 'rc', 'iec', 'dcend', 'draft'].indexOf(m.id) >= 0))
      .sort((a, b) => a.d - b.d);
    urgent.forEach((m) => {
      const w = m.d < start ? 1 : Math.max(1, weekOf(m.d) - 1);
      if (['rm', 'ethics'].indexOf(m.id) >= 0) add(w, w + 1, 'Finish: ' + m.t, 1.5, 1, 'planner.html#all', 1, true);
      else if (m.id === 'bcls') add(w, w, 'Book and attend the BCLS and ACLS course (a day of leave)', 0.5, 1, 'planner.html#all', 1, true);
      else if (m.id === 'cme') add(w, w, 'Register for a CME programme', 0.25, 1, 'planner.html#all', 1, true);
      else if (m.id === 'elog' && mode !== 'first') add(1, 1, 'Bring your e-logbook up to date', 2, 1, 'planner.html#all');
      else if (m.id === 'eligible' || m.id === 'poster') add(w, w, 'Send an abstract to the next state or zonal conference', 2, 1, 'thesis.html#paper', 1, true);
      else if (m.id === 'drp') add(Math.max(1, w - 1), Math.max(1, w - 1), 'Plan your district residency: what to see, and how the thesis keeps moving', 1, 1, 'planner.html#all', 1, true);
      else if (m.id === 'drpend') add(w, w, 'Collect your district residency completion certificate', 0.25, 1, 'planner.html#all', 1, true);
      else if (m.id === 'thesis' && m.d < start) flags.push('Your thesis submission date has passed. It must be submitted at least six months before the exam, and your university may require it to be accepted before you sit. Speak to your guide and HOD this week.');
      else if (m.ty === 'own') add(w, w, 'Your deadline: ' + m.t, 1, 1, 'planner.html#all');
    });
    if (ms.some((m) => m.id === 'elog')) add(1, L, 'Update your e-logbook', 0.25, 2, 'planner.html#all');

    // 2. mode-specific work
    if (mode === 'first') {
      add(1, 1, 'Meet your thesis guide and agree how often you will meet', 0.5, 1, 'thesis.html');
      add(1, 1, 'Ask your HOD who your faculty mentor will be (IPS and IToP consensus: within 8 to 12 weeks)', 0.25, 1);
      add(1, 1, 'Fill in your training map, so the toolkit can show what to use for the rest', 0.25, 2, 'planner.html#gaps');
      add(1, 1, 'Join or start a Batch Circle', 0.5, 2, 'academics.html#circles');
      add(1, 4, 'Write up one case a week in the IPS and IToP history format', 2, 2, 'cases.html#record');
      add(2, 6, 'Practise the consensus mental state examination on two patients a week, in three layers', 1, 2, 'cases.html#record');
      add(3, 3, 'Register for the online research methodology course (PGMER-2023: first year)', 0.5, 1, 'planner.html#all');
      add(4, 9, 'Work through the research methodology course', 1, 2, 'planner.html#all');
      add(4, 4, 'List three thesis ideas from your clinic and run each through the feasibility check', 1.5, 1, 'thesis.html#feasibility', 1, true);
      add(6, 6, 'Start your first supervised psychotherapy case (IPS and IToP consensus: in the first few months)', 0.5, 1, 'cases.html#therapy');
      add(7, 12, 'Supervised therapy: one session a week, logged', 0.75, 2, 'cases.html#therapy');
      add(8, 8, 'Agree your thesis topic with your guide', 0.5, 1, 'thesis.html');
      add(9, 12, 'Start the protocol: question, objectives and design', 2, 2, 'thesis.html#protocol');
      add(10, 10, 'Book your BCLS and ACLS course', 0.25, 2, 'planner.html#all');
    }
    if (mode === 'catch') {
      const s = c.stage; const dcEnd = (ms.find((m) => m.id === 'dcend') || {}).d;
      const thLink = 'thesis.html';
      if (s <= 1) {
        add(1, 1, 'List two possible topics from your own clinic and run each through the feasibility check', 2, 1, 'thesis.html#feasibility');
        add(2, 2, 'Agree the topic with your guide', 0.5, 1, thLink);
        add(3, 4, 'Write the protocol: question, objectives, design and sample size', 3, 1, 'thesis.html#protocol');
        add(5, 5, 'Finish the protocol draft and give it to your guide', 3, 1, 'thesis.html#protocol');
        add(6, 6, 'Make your guide\'s corrections; submit to the research committee', 2, 1, thLink);
        add(7, 9, 'Ethics committee: submit and answer queries the week they arrive', 1.5, 1, 'thesis.html#ethics');
      } else if (s === 2) {
        add(1, 3, 'Finish the protocol, three sections a week', 3, 1, 'thesis.html#protocol');
        add(4, 4, 'Protocol to your guide; make the corrections', 2, 1, 'thesis.html#protocol');
        add(5, 5, 'Submit to the research committee and the university', 1, 1, thLink);
        add(6, 8, 'Ethics committee: submit and answer queries the week they arrive', 1.5, 1, 'thesis.html#ethics');
        add(9, 9, 'Register on CTRI if your study is a clinical trial', 0.5, 1, 'thesis.html#ethics');
        add(10, 12, 'Pilot your forms on a few participants once approved', 2, 2, thLink);
      } else if (s === 3 || s === 4) {
        add(1, 1, 'Ask the committee for your review date, and answer any open queries', 1, 1, 'thesis.html#ethics');
        add(2, 4, 'Answer queries the week they arrive; prepare the forms in local languages', 1, 1, 'thesis.html#ethics');
        add(5, 6, 'Pilot your forms on a few participants once approved', 2, 2, thLink);
        add(7, 12, 'Recruit steadily and enter data every week', 3, 2, 'thesis.html#recruitment');
      } else if (s === 5 || s === 6) {
        if (c.target && c.got !== null) {
          const left = Math.max(0, c.target - c.got);
          const wd = dcEnd ? Math.max(1, Math.round(D.days(start, dcEnd) / 7)) : 12;
          const per = Math.ceil(left / wd);
          const log = (c.th && c.th.rec && c.th.rec.log) || [];
          const recent = log.filter((x) => D.days(D.parseD(x.d), t) <= 56).reduce((a, x) => a + (+x.n || 0), 0) / 8;
          if (left > 0) {
            add(1, 1, 'Find where recruitment leaks: how many you screen, how many qualify, how many agree', 1, 1, 'thesis.html#recruitment');
            add(1, Math.min(12, wd), 'Recruit ' + per + ' participant' + (per === 1 ? '' : 's') + ' and enter the data the same week', Math.min(4, 1 + per * 0.5), 2, 'thesis.html#recruitment');
            if (recent > 0 && per > recent * 1.5) flags.push('You are recruiting about ' + recent.toFixed(1) + ' a week but need ' + per + ' a week to finish by ' + D.fmt(dcEnd || end) + '. Talk to your guide this week about more sites or OPD days; any change to the protocol needs ethics approval first.');
            if (wd < 12) add(wd + 1, 12, 'Clean the data and run the descriptive tables', 3, 1, 'thesis.html#tests');
          } else add(1, 12, 'Recruitment done: clean the data, then analyse with the test chooser', 3, 1, 'thesis.html#tests');
        } else {
          add(1, 1, 'Set your sample target and log recruitment in the Thesis Navigator', 0.5, 1, 'thesis.html#recruitment');
          add(1, 12, 'Recruit to your weekly target and enter data the same week', 3, 2, 'thesis.html#recruitment');
        }
      } else if (s === 7) {
        add(1, 1, 'Clean the data: ranges, missing values and coding', 3, 1, 'thesis.html#tests');
        add(2, 2, 'Run the descriptive tables', 3, 1, 'thesis.html#tests');
        add(3, 4, 'Main analysis with the test chooser; show your guide the tables', 3, 1, 'thesis.html#tests');
        add(5, 5, 'Write the results', 3, 1, thLink); add(6, 6, 'Write the methods', 3, 1, thLink);
        add(7, 8, 'Write the discussion', 3, 1, thLink); add(9, 9, 'Introduction, abstract and references', 3, 1, thLink);
        add(10, 10, 'Full draft to your guide', 1, 1, thLink); add(11, 12, 'Corrections, formatting and a plagiarism check', 3, 1, thLink);
      } else if (s === 8) {
        add(1, 2, 'Write the results and methods', 3, 1, thLink); add(3, 4, 'Write the discussion', 3, 1, thLink);
        add(5, 5, 'Introduction, abstract and references', 3, 1, thLink); add(6, 6, 'Full draft to your guide', 1, 1, thLink);
        add(7, 9, 'Corrections from your guide', 2, 1, thLink); add(10, 10, 'Format to your university\'s rules; plagiarism check', 2, 1, thLink);
        add(11, 11, 'Get the certificates signed and submit', 1, 1, thLink);
      } else if (s === 9) {
        add(1, 2, 'Choose a journal and its reporting guideline', 1, 3, 'thesis.html#paper');
        add(3, 10, 'Turn the thesis into a paper, one section a week', 2, 3, 'thesis.html#paper');
      }
      if (wToExam <= 52 || worry.has('theory')) add(1, 12, 'One timed answer in answer-writing practice', 1, 3, 'atlas.html#writing');
      if (wToExam <= 40 || worry.has('cases')) {
        add(2, 12, 'Long case against the timer, then the formulation in two minutes', 1.5, 3, 'cases.html#timer', 2);
        add(3, 12, 'Write up one case in Case Studio and present it to a senior', 2, 3, 'cases.html#record', 2);
      }
      if (wToExam <= 26) { add(6, 6, 'Mock exam: long case and viva with a teacher or your circle', 2, 2, 'cases.html#mock'); add(12, 12, 'Mock exam: long case, short cases and viva', 2, 2, 'cases.html#mock'); }
      if (wToExam <= 20) add(1, 12, 'Ten viva cards', 0.5, 3, 'cases.html#viva');
    }
    if (exMode) {
      const th = mode === 'repeat' ? part !== 'clinical' : true, cl = mode === 'repeat' ? part !== 'theory' : true;
      if (mode === 'repeat') {
        add(1, 1, 'Write down, paper by paper and case by case, which parts scored lowest. Ask for your marks if your university gives them.', 1, 1, '', 1, false);
        add(1, 1, 'Talk it through with your guide or a mentor, and agree what to change', 0.5, 1, '', 1, false);
        if (th) add(1, 1, 'Start an answer notebook from your last attempt', 0.5, 2, 'atlas.html#writing');
      } else {
        add(1, 1, 'Get your e-logbook complete and signed off', 1, 1, 'planner.html#all');
        if (c.hrs < 100 || c.cases < 6) add(1, 2, 'Complete your psychotherapy file: hours and written case formulations for the examiners', 1.5, 1, 'cases.html#therapy');
      }
      const nAns = hours <= 3 ? 1 : hours <= 5 ? 2 : hours <= 8 ? 3 : 4;
      const ans = th ? nAns + (mode === 'repeat' && part === 'theory' ? 1 : 0) : 0;
      if (ans) add(1, L - 2, (ans === 1 ? 'One timed answer' : ['Two', 'Three', 'Four', 'Five'][ans - 2] + ' timed answers') + ' in answer-writing practice', ans * 0.5, 2, 'atlas.html#writing');
      if (cl) {
        const heavy = hours >= 7 || (mode === 'repeat' && part === 'clinical');
        add(1, L - 1, 'Long case against the timer, then the formulation in two minutes', 1.5, 2, 'cases.html#timer', heavy ? 1 : 2);
        if (heavy) add(2, L - 1, 'Short cases: two in forty minutes, with a neurology examination', 1, 3, 'cases.html#timer', 2);
        add(1, L, hours <= 5 ? 'Five viva cards a day' : 'Ten viva cards a day', hours <= 5 ? 0.5 : 1, 2, 'cases.html#viva');
      } else add(2, L - 1, 'Long case against the timer', 1.5, 3, 'cases.html#timer', 2);
      if (th) {
        const m1 = Math.max(2, Math.round(L * 0.45)), m2 = Math.max(m1 + 1, L - 3);
        add(m1, m1, 'Mock theory paper: one full paper in three hours', 3, 1, 'atlas.html#mock', 1, false);
        add(m2, m2, 'Second mock theory paper, a different paper', 3, 1, 'atlas.html#mock', 1, false);
      }
      if (cl) {
        const c1 = Math.max(2, Math.round(L * 0.55)), c2 = Math.max(c1 + 1, L - 2);
        add(c1, c1, 'Mock long case and viva with a teacher', 2, 1, 'cases.html#mock', 1, false);
        add(c2, c2, 'Second mock: long case, short cases and viva', 2, 1, 'cases.html#mock', 1, false);
      }
      if (th) add(1, L - 2, 'Recent advances: one area a week', 1, 3, '', hours >= 5 ? 1 : 2);
      add(L - 1, L, 'Light revision only: your own notes and the answer notebook', 1, 2, 'atlas.html#writing');
      add(L - 1, L - 1, 'Check your hall ticket, ID and travel; plan sleep and meals for the exam days', 0.25, 1);
    }

    // 3. psychotherapy, outside exam modes
    if (mode === 'catch') {
      const due100 = D.addMonths(exam, -3);
      const kDue = Math.max(4, D.monthOf(P, due100));
      const expected = Math.min(100, 100 * kNow / kDue);
      if (c.hrs < 100) {
        if (c.gaps.psysup === 'n') add(1, 1, 'Ask your HOD to arrange psychotherapy supervision from another college, or join an IToP supervision circle', 0.5, 1, 'cases.html#therapy');
        const weeksTo = Math.max(1, D.days(start, due100) / 7);
        const need = Math.max(0.75, Math.min(2, Math.ceil(((100 - c.hrs) / weeksTo) * 4) / 4));
        if (c.hrs < expected - 5 || worry.has('therapy')) add(1, 12, 'Deliver ' + H(need) + ' of supervised therapy and log it (' + Math.round(c.hrs) + ' of 100 hours so far)', need, 2, 'cases.html#therapy');
        else add(1, 12, 'Keep up your supervised therapy and log it', 0.75, 3, 'cases.html#therapy');
      }
      if (c.cases < 6 && kNow >= 3) add(2, 2, 'Take up a new therapy case with a supervisor, and write its formulation by week 6', 0.5, 2, 'cases.html#therapy');
    }

    // 4. people
    if (o.mentor === 'y') {
      add(1, 1, 'Show this plan to your guide or mentor, and agree what to drop', 0.5, 1, '', 1, false);
      add(Math.ceil(L / 2), Math.ceil(L / 2), 'Halfway check with your mentor', 0.5, 1);
    } else {
      if (mode !== 'first') add(1, 1, 'Ask your HOD for a faculty mentor (IPS and IToP consensus)', 0.25, 1, 'planner.html#gaps');
      add(1, 1, 'Find one peer to check in with each week, or join a Batch Circle', 0.25, 2, 'academics.html#circles');
    }
    if (!exMode) add(L, L, mode === 'first' ? 'Review your first 90 days with your mentor, and plan the next twelve weeks' : 'Review: what worked, and your next twelve weeks', 0.5, 1);
    if (c.gaps.sem === 'n' && mode !== 'first') add(1, 1, 'Join or start a Batch Circle for weekly seminars', 0.5, 2, 'academics.html#circles');
    if (c.gaps.res === 'n' && mode === 'catch' && c.stage <= 8) add(2, 2, 'Present at a research forum', 0.25, 2, 'thesis.html#clinic');
    if (c.gaps.mock === 'n' && (exMode || wToExam <= 30)) add(2, 2, 'Ask two teachers for a mock long case date', 0.25, 2, 'cases.html#mock');

    // 5. fill each week: reading, or paper-by-paper revision in exam modes
    const drp = D.drpWindow(P);
    const used = new Set(); const usedTopic = new Set();
    const weeks = []; let ri = 0, rai = 0; let carry = [];
    const PAPERS = ['II', 'III', 'I', 'IV'];
    for (let w = 1; w <= L; w++) {
      const ws = D.addDays(start, (w - 1) * 7), we = D.addDays(ws, 6);
      const inDrp = !exMode && ws <= drp.end && we >= drp.start;
      const cap = hours * (inDrp ? 0.6 : 1);
      let sum = 0; const items = [];
      const cand = carry.concat(tasks.filter((x) => w >= x.w0 && w <= x.w1 && ((w - x.w0) % x.every === 0))).sort((a, b) => a.pr - b.pr);
      carry = [];
      cand.forEach((x) => {
        const fits = sum + x.h <= cap + 0.01;
        if (!fits && x.pr === 1 && x.flex && w < L && items.length) { if (w === x.w1 || x.moved) { x.moved = true; carry.push(x); } return; }
        if (fits || x.pr === 1) {
          let tt = x.t, link = x.link;
          if (/^Recent advances/.test(tt) && pl.recent.length) { const r = pl.recent[rai++ % pl.recent.length]; tt = 'Recent advances: ' + r.t; link = 'academics.html#' + r.id; }
          items.push({ t: tt, h: x.h, link: link }); sum += x.h; used.add(x.t);
        }
      });
      let reads = 0;
      const lastWeeks = exMode && w >= L - 1;
      const chunk = exMode ? 1 : 1.5;
      while (!lastWeeks && reads < (exMode ? 4 : 3) && (sum + chunk <= cap + 0.01 || (worry.has('reading') && reads === 0 && sum + chunk <= cap + chunk))) {
        let x = null, label = 'Read, then answer the kit\'s questions: ';
        if (mode === 'repeat' && part === 'clinical') { while (ri < pl.due.length && usedTopic.has(pl.due[ri].id)) ri++; x = pl.due[ri] || null; label = 'Read for the viva: '; }
        else if (exMode) {
          const pp = PAPERS[(w - 1) % 4]; const list = pl.byPaper[pp] || [];
          x = list.find((y) => !usedTopic.has(y.id)) || null; label = 'Revise Paper ' + pp + ': ';
        } else if (mode === 'first') { x = pl.early.find((y) => !usedTopic.has(y.id)) || pl.due.find((y) => !usedTopic.has(y.id)) || null; }
        else { while (ri < pl.due.length && usedTopic.has(pl.due[ri].id)) ri++; x = pl.due[ri] || null; }
        if (!x) break;
        const ch = exMode ? 1 : 1.5; usedTopic.add(x.id); items.push({ t: label + x.t, h: ch, link: 'academics.html#' + x.id }); sum += ch; reads++;
      }
      weeks.push({ w: w, ws: D.iso(ws), we: D.iso(we), drp: inDrp, sum: sum, items: items });
    }
    const notnow = Array.from(new Set(tasks.filter((x) => !used.has(x.t)).map((x) => x.t)));
    if (mode === 'catch' && (c.done('eligible') || c.done('poster') || c.done('podium') || c.done('papersub'))) notnow.push('Extra posters, talks or papers beyond the one that meets the rule');
    if (exMode) { notnow.push('New topics in the last two weeks: revise what you know'); notnow.push('Conference work and new projects until after the exam'); }
    else { notnow.push('Seminars beyond your plan: attend them, but do not prepare extra'); notnow.push('Courses and certificates the rules do not ask for'); }
    notnow.push('Polishing slides: plain slides are fine');
    return { mode: mode, made: D.iso(t), start: D.iso(start), end: D.iso(end), exam: D.iso(exam), part: part, hours: hours, worries: o.worries, mentor: o.mentor, ex: isEx,
      urgent: urgent.map((m) => ({ t: m.t, d: D.iso(m.d), late: m.d < t, ty: m.ty })), flags: flags, weeks: weeks, notnow: notnow };
  }

  function cuRender() {
    sources();
    if (!CU) { $('cuOut').innerHTML = ''; return; }
    const st = D.parseD(CU.start), en = D.parseD(CU.end);
    const done = CU.weeks.reduce((a, w) => a + w.items.filter((i) => i.done).length, 0), all = CU.weeks.reduce((a, w) => a + w.items.length, 0);
    const BADGE = { rule: 'Rule', uni: 'Your university', con: 'IPS-IToP', sug: 'Thesis', own: 'Yours' };
    $('cuOut').innerHTML =
      '<div class="panel"><h3 style="margin-top:0">' + D.esc(MODES[CU.mode || 'catch']) + ': ' + D.esc(D.fmt(st)) + ' to ' + D.esc(D.fmt(en)) + '</h3>' +
      '<p style="margin:0 0 6px">' + CU.weeks.length + ' weeks, about ' + CU.hours + ' hours a week' + (CU.mode === 'final' || CU.mode === 'repeat' ? '. Exam: ' + D.esc(D.fmt(D.parseD(CU.exam))) : ', less during your district residency') + '. ' + done + ' of ' + all + ' tasks done.</p>' +
      '<div class="meter" style="margin:6px 0 4px"><i style="width:' + (all ? Math.round(done / all * 100) : 0) + '%"></i></div>' +
      (CU.ex ? '<p class="small muted" style="margin:6px 0 0">Made from the example resident. Save your details under My plan, then make the plan again.</p>' : '') + '</div>' +
      (CU.urgent.length ? '<div class="panel cu-urgent" style="margin-top:12px"><h3 style="margin-top:0">Do these first</h3><ul class="dates">' + CU.urgent.map((u) => '<li class="' + (u.late ? 'late' : 'soon') + '"><time>' + D.esc(D.fmt(D.parseD(u.d))) + '</time><div><div class="t">' + D.esc(u.t) + '</div><div class="s"><span class="badge ' + (u.ty === 'own' ? 'sug' : u.ty) + '">' + (BADGE[u.ty] || '') + '</span>' + (u.late ? ' <span class="badge bad">Date passed</span>' : '') + '</div></div></li>').join('') + '</ul></div>' : '') +
      CU.flags.map((f) => '<div class="note warn" style="margin-top:12px"><p style="margin:0">' + D.esc(f) + '</p></div>').join('') +
      '<h3 style="margin-top:20px">Week by week</h3>' +
      CU.weeks.map((w, wi) => '<div class="cu-week' + (w.drp ? ' drp' : '') + '"><h4><span>Week ' + w.w + '</span><small>' + D.esc(D.fmt(D.parseD(w.ws))) + ' to ' + D.esc(D.fmt(D.parseD(w.we))) + ' · about ' + H(w.sum) + (w.drp ? ' · district residency, lighter week' : '') + '</small></h4><ul>' +
        w.items.map((it, ii) => '<li class="' + (it.done ? 'done' : '') + '"><input type="checkbox" aria-label="Done: ' + D.esc(it.t) + '" data-cw="' + wi + '" data-ci="' + ii + '"' + (it.done ? ' checked' : '') + '><span class="tt">' + (it.link ? '<a href="' + it.link + '">' + D.esc(it.t) + '</a>' : D.esc(it.t)) + '</span><span class="hh">' + H(it.h) + '</span></li>').join('') + '</ul></div>').join('') +
      '<div class="grid2" style="margin-top:16px;align-items:start"><div class="panel"><h3 style="margin-top:0">Not now</h3><p class="small muted" style="margin-top:0">These can wait until the plan is done.</p><ul>' + CU.notnow.map((n) => '<li>' + D.esc(n) + '</li>').join('') + '</ul></div>' +
      '<div class="panel"><h3 style="margin-top:0">Look after yourself</h3>' + (CU.mode === 'repeat' ? '<p>One result does not decide your career. A changed plan and a teacher who checks it make the difference.</p>' : '') + '<p>Work goes faster when you sleep. Take your weekly day off, and keep at least one day a fortnight free of study as well.</p><p>If stress is affecting your sleep, mood or safety, talk to someone you trust or your college\'s counselling service, or call Tele MANAS on 14416. It is free and open at all hours.</p></div></div>' +
      '<div class="row" style="margin-top:14px"><button type="button" class="primary" id="cuCopy">Copy plan</button><button type="button" id="cuWord">Download Word file</button><button type="button" id="cuIcs">Add weekly reminders to my calendar</button><button type="button" id="cuAgain">Make a new plan</button></div>';
  }
  function planText() {
    const L = [MODES[CU.mode || 'catch'] + ': ' + D.fmt(D.parseD(CU.start)) + ' to ' + D.fmt(D.parseD(CU.end)), 'About ' + CU.hours + ' hours a week' + (CU.mode === 'final' || CU.mode === 'repeat' ? '. Exam: ' + D.fmt(D.parseD(CU.exam)) : ''), ''];
    if (CU.urgent.length) { L.push('Do these first:'); CU.urgent.forEach((u) => L.push('- ' + u.t + ' (' + D.fmt(D.parseD(u.d)) + (u.late ? ', date passed' : '') + ')')); L.push(''); }
    CU.flags.forEach((f) => L.push('Note: ' + f, ''));
    CU.weeks.forEach((w) => { L.push('Week ' + w.w + ' (' + D.fmt(D.parseD(w.ws)) + ')' + (w.drp ? ', district residency' : '')); w.items.forEach((i) => L.push('[' + (i.done ? 'x' : ' ') + '] ' + i.t + ' (' + H(i.h) + ')')); L.push(''); });
    L.push('Not now:'); CU.notnow.forEach((n) => L.push('- ' + n));
    return L.join('\n');
  }
  $('cuStart').value = D.iso(D.today());
  const modeVal = () => (document.querySelector('[name=cuMode]:checked') || {}).value || 'catch';
  function syncMode() {
    const m = modeVal();
    $('cuRepeat').hidden = m !== 'repeat';
    $('cuStartF').hidden = m === 'final';
    const note = $('cuFinalNote');
    if (m === 'final') {
      const ex = D.examDate(P), s100 = D.addDays(ex, -98), t = D.today();
      note.hidden = false;
      note.textContent = s100 > t ? 'Your final 100 days begin on ' + D.fmt(s100) + ', 14 weeks before your exam on ' + D.fmt(ex) + '. Until then, use the plan from today.' : 'From today to your exam on ' + D.fmt(ex) + '. Change the exam month under My plan if it has moved.';
    } else note.hidden = true;
  }
  { const m0 = (CU && CU.mode) || defaultMode(); const r = document.querySelector('[name=cuMode][value=' + m0 + ']'); if (r) r.checked = true; }
  if (CU) {
    $('cuHours').value = String(CU.hours); $('cuMentor').value = CU.mentor || 'y';
    document.querySelectorAll('[name=cuW]').forEach((x) => { x.checked = (CU.worries || []).indexOf(x.value) >= 0; });
    if (CU.mode === 'repeat') { $('cuExam').value = CU.exam || ''; $('cuPart').value = CU.part || 'both'; }
  }
  document.querySelectorAll('[name=cuMode]').forEach((x) => x.addEventListener('change', syncMode));
  syncMode();
  $('cuForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (CU && CU.weeks.some((w) => w.items.some((i) => i.done))) { if (!(await D.confirmBox('Make a new plan?', 'This replaces your current plan and its ticks.', 'Make a new plan'))) return; }
    const mode = modeVal();
    if (mode === 'repeat' && !(D.parseD($('cuExam').value) > D.today())) { D.toast('Enter the date of your next exam'); $('cuExam').focus(); return; }
    CU = makePlan({ mode: mode, exam: $('cuExam').value, part: $('cuPart').value, hours: $('cuHours').value, mentor: $('cuMentor').value, start: $('cuStart').value, worries: Array.from(document.querySelectorAll('[name=cuW]:checked')).map((x) => x.value) });
    D.store.set('catchup', CU); cuRender();
    $('cuOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); D.toast('Plan ready');
  });
  $('cuOut').addEventListener('change', (e) => {
    const x = e.target.closest('[data-cw]'); if (!x) return;
    const it = CU.weeks[+x.dataset.cw].items[+x.dataset.ci]; it.done = x.checked; D.store.set('catchup', CU);
    x.closest('li').classList.toggle('done', x.checked);
    const done = CU.weeks.reduce((a, w) => a + w.items.filter((i) => i.done).length, 0), all = CU.weeks.reduce((a, w) => a + w.items.length, 0);
    const m = document.querySelector('#cuOut .meter i'); if (m) m.style.width = Math.round(done / all * 100) + '%';
  });
  $('cuOut').addEventListener('click', async (e) => {
    const id = e.target.id;
    if (id === 'cuCopy') D.copy(planText());
    if (id === 'cuWord') {
      const b = [{ h: 1, t: MODES[CU.mode || 'catch'] }, { p: D.fmt(D.parseD(CU.start)) + ' to ' + D.fmt(D.parseD(CU.end)) + '. About ' + CU.hours + ' hours a week.' + (CU.mode === 'final' || CU.mode === 'repeat' ? ' Exam: ' + D.fmt(D.parseD(CU.exam)) + '.' : '') }];
      if (CU.urgent.length) { b.push({ h: 2, t: 'Do these first' }); CU.urgent.forEach((u) => b.push({ li: u.t + ' (' + D.fmt(D.parseD(u.d)) + (u.late ? ', date passed' : '') + ')' })); }
      CU.flags.forEach((f) => b.push({ p: f }));
      CU.weeks.forEach((w) => { b.push({ h: 2, t: 'Week ' + w.w + ', from ' + D.fmt(D.parseD(w.ws)) + (w.drp ? ' (district residency)' : '') }); w.items.forEach((i) => b.push({ li: i.t + ' (' + H(i.h) + ')' })); });
      b.push({ h: 2, t: 'Not now' }); CU.notnow.forEach((n) => b.push({ li: n }));
      D.saveFile({ first: 'First 90 days', catch: 'Plan from today', final: 'Final 100 days', repeat: 'Next sitting plan' }[CU.mode || 'catch'] + '.docx', D.docx(b));
    }
    if (id === 'cuIcs') {
      const ev = CU.weeks.map((w) => ({ uid: 'cu' + CU.start.replace(/-/g, '') + w.w, date: D.parseD(w.ws), title: MODES[CU.mode || 'catch'] + ', week ' + w.w, desc: w.items.map((i) => '- ' + i.t).join('\n') + '\nFrom My 36 Months, Department Without Walls' }));
      D.saveFile('Weekly plan.ics', D.ics(ev, MODES[CU.mode || 'catch']), 'text/calendar');
    }
    if (id === 'cuAgain') { if (!(await D.confirmBox('Make a new plan?', 'This clears your plan and its ticks.', 'Clear'))) return; CU = null; D.store.del('catchup'); cuRender(); }
  });

  D.tabs($('tabs'), (h) => { if (h === 'catchup') sources(); });
  gRender(); cuRender();
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['catchup.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
