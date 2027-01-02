/* Thesis Navigator */
{
  const D = window.DWW;
  const $ = (id) => document.getElementById(id);

  const STAGES = [
    { n: 'Topic', why: 'A good thesis question comes from patients you have seen, can be answered in about 18 months, and sits in an area your guide knows.', ms: 'topic', tools: ['feasibility'],
      tasks: ['Write down three questions that came from patients you have seen', 'Search PubMed and Indian journals for what is already known on each', 'Run each through the feasibility check', 'Agree one topic with your guide, and a co-guide if another department is involved'] },
    { n: 'Feasibility', why: 'Most theses that run late were never feasible. Check the numbers before you write a word of protocol.', ms: 'topic', tools: ['feasibility', 'sample-size'],
      tasks: ['Count from the OPD or ward registers how many patients you could screen in a week, and how many of them would be eligible', 'Calculate the sample size and get your guide to agree it', 'Confirm every tool exists in the local language, and get permission for copyrighted scales', 'Work out the costs and who pays for any investigations'] },
    { n: 'Protocol', why: 'A protocol is the thesis in the future tense. Every objective needs a matching measure and a matching analysis.', ms: 'rc', tools: ['protocol', 'sample-size', 'tests'],
      tasks: ['Draft every section in the protocol builder', 'Get your guide\'s corrections', 'Present it at the department research forum or a Thesis Clinic', 'Freeze version 1.0 with a date on every page'] },
    { n: 'Committee and university', why: 'Many colleges ask for a research or scientific committee review before ethics. Universities set a synopsis deadline.', ms: 'protocol', tools: [],
      tasks: ['Approval from the institutional research or scientific committee, if your college has one', 'Synopsis submitted to the university before its deadline', 'Acknowledgement and approval letters filed safely'] },
    { n: 'Ethics approval', why: 'No participant can be recruited before written approval from the ethics committee.', ms: 'iec', tools: ['ethics'],
      tasks: ['Complete the ethics checklist', 'Submit to the institutional ethics committee', 'Answer the committee\'s queries in writing', 'Approval letter received and filed', 'CTRI registration before the first participant, if your study is a clinical trial'] },
    { n: 'Pilot', why: 'Five to ten participants show you what the proforma forgot.', ms: 'dcstart', tools: [],
      tasks: ['Pilot the proforma and tools on five to ten participants', 'Fix the proforma, and agree with your guide whether pilot data count', 'Build the data sheet and codebook before real data arrive'] },
    { n: 'Data collection', why: 'This is where theses slip. Watch your weekly recruitment against the plan.', ms: 'dcend', tools: ['recruitment'],
      tasks: ['Log recruitment every week in the tracker', 'Enter data every week and keep two backups', 'Send your guide a short progress note every month'] },
    { n: 'Analysis', why: 'Analyse by objective, in the order of your protocol. Check every number twice.', ms: 'analysis', tools: ['tests'],
      tasks: ['Clean the data and check missing values', 'Run the analysis for each objective', 'Draft tables and figures, and check every number against the data sheet'] },
    { n: 'Writing', why: 'Write the methods and results first. The introduction is easier once you know what you found.', ms: 'draft', tools: [],
      tasks: ['Draft all chapters: introduction, aims, review, methods, results, discussion, summary, references, annexures', 'Make your guide\'s corrections', 'Run a similarity check if your university asks for a certificate'] },
    { n: 'Submission', why: 'The thesis must reach the university at least six months before the exam. Whether it must also be accepted before you sit is set by your university.', ms: 'thesis', tools: [],
      tasks: ['Format to your university\'s rules: margins, binding, number of copies and soft copy', 'Certificates signed by your guide, head of department and head of institution', 'Submitted on time, with a receipt'] },
    { n: 'Paper', why: 'A first-author paper, published or accepted, is one of the routes to exam eligibility under PGMER-2023.', ms: 'papersub', tools: ['paper'],
      tasks: ['Choose a journal and its reporting guideline', 'Cut the thesis into a paper with the converter', 'Submit as first author, and answer the reviewers point by point'] }
  ];
  const TOOLNAME = { feasibility: 'Feasibility check', 'sample-size': 'Sample size', protocol: 'Protocol builder', ethics: 'Ethics checklist', recruitment: 'Recruitment tracker', tests: 'Which test?', paper: 'Thesis to paper' };

  function blank() { return { stage: 0, checks: {}, feas: { agree: 70, follow: 0, finer: {}, flags: {} }, ss: { type: 'prop', v: {} }, proto: {}, iec: {}, rec: { log: [] }, paper: {} }; }
  function example() {
    const t = D.today(); const start = D.addDays(t, -7 * 14);
    const counts = [2, 3, 1, 3, 2, 4, 2, 3, 2, 3, 1, 3, 2, 3];
    const log = counts.map((n, i) => ({ d: D.iso(D.addDays(start, 7 * (i + 1))), n: n }));
    return {
      example: true, stage: 6,
      checks: { 0: [1, 1, 1, 1], 1: [1, 1, 1, 1], 2: [1, 1, 1, 1], 3: [1, 1, 1], 4: [1, 1, 1, 1, 1], 5: [1, 1, 1], 6: [1, 1, 0] },
      feas: { n: 97, per: 10, elig: 60, agree: 70, keep: 90, follow: 0, win: 60, finer: { i: 'y', n: 'u', e: 'y', r: 'y' }, flags: { copyright: true } },
      ss: { type: 'prop', v: { p: 50, d: 10, conf: 95, N: '', nr: 37 } },
      proto: {
        title: 'Medication adherence and its correlates in outpatients with bipolar disorder: a cross-sectional study at a tertiary hospital in South India',
        question: 'Among adult outpatients with bipolar disorder in remission, what proportion are not adherent to their mood stabiliser, and which clinical and social factors are associated with non-adherence?',
        aims: 'Aim: To study medication adherence and its correlates in outpatients with bipolar disorder.\n\nObjectives:\n1. To estimate the proportion of outpatients with bipolar disorder who are not adherent to their mood stabiliser.\n2. To compare clinical and sociodemographic factors between adherent and non-adherent patients.\n3. To study the association of insight and attitude to medication with adherence.'
      },
      iec: { protocol: 1, pis: 1, icf: 1, crf: 1, scales: 1, cv: 1, letters: 1, coi: 1, budget: 1, risk: 1, data: 1 },
      rec: { target: 97, kind: 'usable', start: D.iso(start), end: D.iso(D.addDays(start, 7 * 60)), log: log },
      paper: {}
    };
  }

  let saved = D.store.get('thesis', null);
  let T = saved || example();
  let isExample = !saved;

  /* 0.13: while the built-in example is showing, whatever is copied or downloaded from this page says so */
  {
    const sf = D.saveFile, cp = D.copy, dx = D.docx, ic = D.ics;
    D.saveFile0 = sf; D.docx0 = dx;   /* for tools on this page that have no example of their own */
    const EXNOTE = 'EXAMPLE. Made from the built-in example in Department Without Walls, not from a real thesis.';
    D.saveFile = (n, d, m) => sf(isExample ? String(n).replace(/(\.[A-Za-z0-9]+)$/, ' EXAMPLE$1') : n, d, m);
    D.copy = (t) => cp(isExample && !/^Department Without Walls(: PG Edition)?, version/.test(String(t)) ? EXNOTE + '\n\n' + t : t);
    D.docx = (b) => dx(isExample ? [{ p: EXNOTE }].concat(b) : b);
    if (ic) D.ics = (ev, name) => ic(isExample ? ev.map((e) => Object.assign({}, e, { title: 'EXAMPLE: ' + e.title })) : ev, isExample ? (name || 'Residency') + ' (example)' : name);
  }
  let sel = T.stage || 0;
  let warned = false;
  const P = D.getProfile();

  function save() {
    if (isExample) { if (!warned) { D.toast('This is the example. Start your own thesis to keep changes.'); warned = true; } return; }
    return D.kept50('thesis', T, { change: true, retry: () => save() });   /* 0.50: a refused write says so in a note that stays, with Try again; what is on the screen is untouched */
  }

  /* ---------- route and stage ---------- */
  function renderRoute() {
    const cur = T.stage || 0;
    let h = '<div class="prog" style="width:' + (cur / (STAGES.length - 1) * 91).toFixed(1) + '%"></div>';
    STAGES.forEach((s, i) => {
      const ch = (T.checks && T.checks[i]) || []; const done = ch.filter(Boolean).length;
      const cls = 'stn' + (i < cur ? ' past' : '') + (i === cur ? ' cur' : '');
      h += '<button type="button" class="' + cls + '" data-i="' + i + '" aria-pressed="' + (sel === i) + '"><span class="c">' + (i < cur ? '✓' : i + 1) + '</span><span><span class="lbl">' + D.esc(s.n) + '</span><br><span class="cnt">' + done + ' of ' + s.tasks.length + '</span></span></button>';
    });
    $('route').innerHTML = h;
  }
  function renderStage() {
    const cur = T.stage || 0; const s = STAGES[sel]; const ch = (T.checks && T.checks[sel]) || [];
    let target = '';
    if (P && P.join) { const m = D.milestones(P).find((x) => x.id === s.ms); if (m) target = '<p class="small">Target in My 36 Months: <b>' + D.esc(D.fmt(m.d)) + '</b>' + (m.d < D.today() && sel >= cur ? ' <span class="badge bad">Date passed</span>' : '') + '</p>'; }
    const head = sel === cur ? 'You are here' : (sel < cur ? 'Done' : 'Coming up');
    $('stagebox').innerHTML =
      '<div class="panel"><h3>Stage ' + (sel + 1) + ': ' + D.esc(s.n) + '</h3><p class="muted">' + D.esc(s.why) + '</p>' +
      s.tasks.map((t, j) => '<label class="check"><input type="checkbox" data-task="' + j + '"' + (ch[j] ? ' checked' : '') + '><span>' + D.esc(t) + '</span></label>').join('') + '</div>' +
      '<div class="panel"><h3>' + head + '</h3>' + target +
      (s.tools.length ? '<p style="margin-bottom:6px"><b>Tools for this stage</b></p><div class="tl">' + s.tools.map((id) => '<a class="btn small" href="#' + id + '">' + D.esc(TOOLNAME[id]) + '</a>').join('') + '</div>' : '<p class="muted">No tool for this stage. The checklist is the work.</p>') +
      '<div class="row" style="margin-top:16px">' + (sel !== cur ? '<button type="button" class="primary" id="setCur">Make this my current stage</button>' : (sel < STAGES.length - 1 ? '<button type="button" class="primary" id="nextStage">Stage done: move to ' + D.esc(STAGES[sel + 1].n) + '</button>' : '<span class="badge ok">Last stage</span>')) + '</div></div>';
    const a = $('setCur'); if (a) a.addEventListener('click', () => { T.stage = sel; save(); renderRoute(); renderStage(); });
    const b = $('nextStage'); if (b) b.addEventListener('click', () => { T.stage = sel + 1; sel = T.stage; save(); renderRoute(); renderStage(); D.toast('Moved to ' + STAGES[sel].n); });
  }
  $('route').addEventListener('click', (e) => { const b = e.target.closest('.stn'); if (!b) return; sel = +b.dataset.i; renderRoute(); renderStage(); });
  $('stagebox').addEventListener('change', (e) => {
    const c = e.target.closest('[data-task]'); if (!c) return;
    T.checks = T.checks || {}; const arr = T.checks[sel] = T.checks[sel] || [];
    arr[+c.dataset.task] = c.checked ? 1 : 0; save(); renderRoute();
  });

  /* ---------- feasibility ---------- */
  const FINER = [['i', 'Interesting to you and your guide?'], ['n', 'Novel: does it add something, even if only Indian data?'], ['e', 'Ethical: will a committee approve it as designed?'], ['r', 'Relevant: could the answer change practice or understanding?']];
  const FLAGS = [
    ['kids', 'It includes children or adolescents', 'Get assent from the child and consent from a parent or guardian, as the ICMR 2017 guidelines describe, and write child-friendly information sheets.'],
    ['capacity', 'It includes adults who may not be able to consent', 'Section 99 of the Mental Healthcare Act, 2017 needs free and informed consent from every person with mental illness for research that interviews them or involves a psychological, physical, chemical or medicinal intervention. For an intervention study that includes people who cannot consent but do not resist taking part, you also need permission from the State Mental Health Authority. It may let the study go ahead on the nominated representative\'s consent, only if, among other conditions, the research cannot be done with people who can consent and the ethics committee has approved it. Allow months for this, or include only people who can consent. A study of anonymised records involves neither interview nor intervention, but it still needs ethics committee approval, usually with a waiver of consent.'],
    ['trial', 'It tests a drug or another intervention', 'Register on the Clinical Trials Registry, India before the first participant. Drug trials also come under the New Drugs and Clinical Trials Rules, 2019. Talk to your ethics committee early.'],
    ['copyright', 'A scale needs permission or a licence', 'Write to the copyright holder now. If permission is slow or costly, choose a freely available validated alternative.'],
    ['language', 'A tool has no validated version in the local language', 'Use a translation validated in a published study, or budget time for formal translation and back-translation.'],
    ['dept', 'It needs another department or a lab', 'Get the other head of department to agree in writing, and consider a co-guide.'],
    ['cost', 'Patients would bear extra costs', 'The ethics committee will ask who pays. Find funding, or drop the costly test.'],
    ['tests', 'It needs investigations not done routinely', 'Confirm the lab can run them, how long results take and who pays.']
  ];
  function plannerWeeks() {
    if (!P || !P.join) return null;
    const ms = D.milestones(P); const a = ms.find((m) => m.id === 'dcstart'), b = ms.find((m) => m.id === 'dcend');
    return a && b ? Math.max(1, Math.round(D.days(a.d, b.d) / 7)) : null;
  }
  function initFeas() {
    const f = T.feas = T.feas || { agree: 70, follow: 0, finer: {}, flags: {} };
    const pw = plannerWeeks();
    if (!f.win && pw) f.win = pw;
    $('fWinHint').textContent = pw ? 'Recruitment and the last follow-up. My 36 Months gives you ' + pw + ' weeks' : 'Recruitment and the last follow-up. Set your dates in My 36 Months to fill this in';
    [['fN', 'n'], ['fPer', 'per'], ['fElig', 'elig'], ['fAgree', 'agree'], ['fKeep', 'keep'], ['fFollow', 'follow'], ['fWin', 'win']].forEach(([id, k]) => {
      const el = $(id); el.value = f[k] === undefined ? '' : f[k];
      el.addEventListener('input', () => { f[k] = el.value; save(); feasOut(); });
    });
    $('finer').innerHTML = FINER.map(([k, q]) => '<div><div style="font-weight:600;margin-bottom:6px">' + D.esc(q) + '</div><div class="choice" data-finer="' + k + '">' +
      [['y', 'Yes'], ['u', 'Not sure'], ['x', 'No']].map(([v, l]) => '<button type="button" class="small" data-v="' + v + '" aria-pressed="' + ((f.finer || {})[k] === v) + '">' + l + '</button>').join('') + '</div></div>').join('');
    $('finer').addEventListener('click', (e) => {
      const b = e.target.closest('[data-v]'); if (!b) return; const k = b.parentElement.dataset.finer;
      f.finer = f.finer || {}; f.finer[k] = b.dataset.v; b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); save(); feasOut();
    });
    $('flags').innerHTML = FLAGS.map(([k, l]) => '<label class="check"><input type="checkbox" data-flag="' + k + '"' + ((f.flags || {})[k] ? ' checked' : '') + '><span>' + D.esc(l) + '</span></label>').join('');
    $('flags').addEventListener('change', (e) => { const c = e.target.closest('[data-flag]'); if (!c) return; f.flags = f.flags || {}; f.flags[c.dataset.flag] = c.checked; save(); feasOut(); });
    feasOut();
  }
  function feasOut() {
    /* 0.35: a blank is not known, zero is zero, and a figure outside its range is refused beside its own field.
       A verdict is given only when every figure it rests on was typed in; with nobody giving usable data there is no forecast at all.
       The weeks available are for the whole of data collection, so recruitment and the last follow-up are shown apart. */
    const f = T.feas;
    const num = (v) => { const t = String(v === undefined || v === null ? '' : v).trim(); return t === '' ? null : Number(t); };
    const RULE = [
      ['fN', 'n', 1, 100000, 'The sample size is a whole number, 1 or more.', true],
      ['fPer', 'per', 0, 100000, 'Patients screened in a week is 0 or more.', false],
      ['fElig', 'elig', 0, 100, 'A percentage is between 0 and 100.', false],
      ['fAgree', 'agree', 0, 100, 'A percentage is between 0 and 100.', false],
      ['fKeep', 'keep', 0, 100, 'A percentage is between 0 and 100.', false],
      ['fFollow', 'follow', 0, 520, 'Follow-up is 0 weeks or more.', false],
      ['fWin', 'win', 1, 520, 'The weeks you have are 1 or more.', false]
    ];
    const F = {}, bad = [];
    RULE.forEach(([id, k, lo, hi, say, whole]) => {
      const v = num(f[k]); F[k] = v;
      const wrong = v !== null && (!isFinite(v) || v < lo || v > hi || (whole && !Number.isInteger(v)));
      const el = $(id); let m = $(id + 'Err');
      if (!m) { m = document.createElement('p'); m.id = id + 'Err'; m.className = 'small'; m.setAttribute('role', 'status'); m.style.cssText = 'margin:4px 0 0;color:var(--bad,#a3271f);font-weight:600'; el.insertAdjacentElement('afterend', m); }
      m.textContent = wrong ? say + ' "' + String(f[k]).trim() + '" is not used.' : ''; m.hidden = !wrong;
      if (wrong) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', id + 'Err'); bad.push(el.labels && el.labels[0] ? el.labels[0].firstChild.textContent.trim() : k); }
      else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    });
    let h = '';
    const need = [['n', 'the number of people with complete data you need'], ['per', 'the patients you can screen in a week'], ['agree', 'the share who agree'], ['win', 'the weeks you have']].filter(([k]) => F[k] === null).map((x) => x[1]);
    if (bad.length) {
      h += '<p class="verdict r">Check the ' + (bad.length === 1 ? 'figure' : 'figures') + ' marked</p><p>No forecast is worked out while a figure is outside its range: ' + D.esc(bad.join('; ')) + '. Correct it and the forecast appears.</p>';
    } else if (!need.length) {
      const n = F.n, per = F.per, win = F.win, fol = F.follow || 0;
      const el = F.elig === null ? 1 : F.elig / 100, ag = F.agree / 100, kp = F.keep === null ? 1 : F.keep / 100;
      const blank = [F.elig === null ? 'eligibility' : '', F.keep === null ? 'usable data' : ''].filter(Boolean);
      const rate = per * el * ag * kp;
      const each = 'Each week: ' + per + ' screened, about ' + (per * el).toFixed(1) + ' eligible, ' + (per * el * ag).toFixed(1) + ' agree, and ' + rate.toFixed(1) + ' give usable data.';
      if (!(rate > 0)) {
        const zero = [per === 0 ? 'nobody screened' : '', F.elig === 0 ? 'nobody eligible' : '', F.agree === 0 ? 'nobody agreeing' : '', F.keep === 0 ? 'nobody giving usable data' : ''].filter(Boolean);
        h += '<p class="verdict r">No forecast</p><p>With ' + D.esc(zero.join(' and ')) + ', no one gives usable data in a week, so no number of weeks completes the study. ' + each + '</p>' +
          '<p class="small">If the zero is a guess, find out the real figure first: count last month\'s clinic, or ask a resident who has finished a similar study. If it is real, the design has to change, and that is a decision for you and your guide.</p>';
      } else {
        const wRec = Math.ceil(n / rate - 1e-9), total = wRec + fol, share = total / win, slow = Math.ceil(n / (rate / 2) - 1e-9) + fol, lastIn = win - fol;
        const v = blank.length ? ['', 'No verdict yet: ' + blank.join(' and ') + (blank.length === 1 ? ' is' : ' are') + ' blank'] : (share <= 0.7 ? ['g', 'Comfortable'] : (share <= 1 ? ['a', 'Tight: little room for delays'] : ['r', 'Not feasible as planned']));
        h += '<div class="big">' + total + ' <small>weeks needed</small></div><div class="small muted">of ' + win + ' weeks for data collection (' + Math.round(share * 100) + '%)</div>' +
          '<div class="meter ' + (v[0] === 'g' ? '' : 'coral') + '" style="margin:10px 0"><i style="width:' + Math.min(100, Math.round(share * 100)) + '%"></i></div>' +
          '<p class="verdict ' + v[0] + '">' + D.esc(v[1]) + '</p>' +
          (blank.length ? '<p>This is what it would take if ' + (blank.length === 2 ? 'everyone screened were eligible and everyone who agreed gave usable data' : (F.elig === null ? 'everyone screened were eligible' : 'everyone who agreed gave usable data')) + '. That is rarely so. Put in your own figure and a verdict is given.</p>' : '') +
          '<p>' + each + ' Reaching ' + n + ' people with usable data takes about ' + wRec + ' weeks.' + (fol ? ' The last person\'s follow-up ends in week ' + total + '.' : '') + '</p>' +
          '<p id="feasWin">' + (fol ? (lastIn >= 1 ? 'For the last follow-up to fit in ' + win + ' weeks, the last person has to be recruited by week ' + lastIn + '.' : 'Follow-up alone (' + fol + ' weeks) is as long as the time you have, so no one can be recruited and followed up within it.') + ' ' : '') +
          (share <= 1 ? 'Recruitment fits' + (fol ? ', and follow-up ends ' + (win - total) + ' weeks before the end of data collection' : ' with ' + (win - total) + ' weeks to spare') + '.' : 'As planned it runs ' + (total - win) + ' weeks past the time you have.') + ' Agree the date the data are locked with your guide.</p>' +
          '<p class="small">If recruitment runs at half that pace, as it often does at the start, it takes about ' + slow + ' weeks' + (slow > win ? ', which is more than you have' : '') + '.</p>' +
          '<p class="small muted">A forecast of time, from your own estimates. It is not a sample size, and it does not include ethics approval, holidays or analysis.</p>' +
          (v[0] === 'a' || v[0] === 'r' ? '<p><b>Options to discuss with your guide:</b> widen the inclusion criteria, add an OPD day or a second site, shorten follow-up, or revisit the sample size. A change to an approved protocol needs your guide and, where it applies, the ethics committee.</p>' : '');
      }
    } else {
      h += '<p class="verdict">Fill in the numbers to see if it fits.</p><p class="muted">Still needed: ' + D.esc(need.join(', ')) + '.</p>';
    }
    const fin = f.finer || {}; const no = FINER.filter(([k]) => fin[k] === 'x'), unsure = FINER.filter(([k]) => fin[k] === 'u');
    if (no.length || unsure.length) h += '<p><b>FINER:</b> ' + (no.length ? no.length + ' no' : '') + (no.length && unsure.length ? ', ' : '') + (unsure.length ? unsure.length + ' not sure' : '') + '. Settle these with your guide before you write the protocol.</p>';
    const fl = FLAGS.filter(([k]) => (f.flags || {})[k]);
    if (fl.length) h += '<h4 style="margin:12px 0 6px">What to do about the flags</h4><ul>' + fl.map(([, l, a]) => '<li><b>' + D.esc(l) + '.</b> ' + D.esc(a) + '</li>').join('') + '</ul>';
    $('feasOut').innerHTML = h;
  }

  /* ---------- sample size ---------- */
  const ZC = { 90: 1.6449, 95: 1.96, 99: 2.5758 }, ZA = { '0.05': 1.96, '0.01': 2.5758 }, ZB = { 80: 0.8416, 90: 1.2816 };
  const SEL_CONF = [90, 95, 99], SEL_A = ['0.05', '0.01'], SEL_POW = [80, 90];
  const SS = {
    prop: { f: [['p', 'Expected proportion (%)', 'From a published study in a similar population', 30], ['d', 'Absolute precision (%)', '5 means plus or minus 5 percentage points', 5], ['conf', 'Confidence level (%)', '', 95, SEL_CONF], ['N', 'Population size (optional)', 'Only if the whole population is small and known', ''], ['nr', 'Expected non-response (%)', '', 10]] },
    mean: { f: [['sd', 'Expected standard deviation', 'From a published study, in the scale\'s units', 10], ['d', 'Precision (same units)', 'Half the width of the confidence interval you want', 2], ['conf', 'Confidence level (%)', '', 95, SEL_CONF], ['nr', 'Expected non-response (%)', '', 10]] },
    twoprop: { f: [['p1', 'Proportion in group 1 (%)', '', 50], ['p2', 'Proportion in group 2 (%)', 'The smallest difference worth detecting', 30], ['a', 'Significance level (two-sided)', '', '0.05', SEL_A], ['pw', 'Power (%)', '', 80, SEL_POW], ['nr', 'Expected loss (%)', '', 10]] },
    twomean: { f: [['sd', 'Common standard deviation', 'From a published study', 8], ['diff', 'Difference in means worth detecting', 'Same units', 5], ['a', 'Significance level (two-sided)', '', '0.05', SEL_A], ['pw', 'Power (%)', '', 80, SEL_POW], ['nr', 'Expected loss (%)', '', 10]] },
    corr: { f: [['r', 'Expected correlation (r)', 'For example 0.3 for a modest correlation', 0.3], ['a', 'Significance level (two-sided)', '', '0.05', SEL_A], ['pw', 'Power (%)', '', 80, SEL_POW], ['nr', 'Expected loss (%)', '', 10]] },
    diag: { f: [['se', 'Expected sensitivity (%)', '', 85], ['sp', 'Expected specificity (%)', '', 80], ['d', 'Precision (%)', 'Plus or minus, for both', 7], ['prev', 'Prevalence of the disorder in your sample (%)', '', 30], ['conf', 'Confidence level (%)', '', 95, SEL_CONF]] }
  };
  function ssInit() {
    T.ss = T.ss || { type: 'prop', v: {} };
    if (!T.ss.m10) {   // version 0.10: values left exactly at the old built-in examples are cleared, so no number appears that nobody chose
      const sp = SS[T.ss.type], v = T.ss.v || {}, own = sp ? sp.f.filter((x) => !x[4] && x[3] !== '') : [];
      if (own.length && own.every((x) => String(v[x[0]]) === String(x[3]))) own.forEach((x) => { v[x[0]] = ''; });
      T.ss.m10 = 1;
    }
    $('ssType').value = T.ss.type;
    $('ssType').addEventListener('change', () => { T.ss.type = $('ssType').value; T.ss.v = {}; save(); ssFields(); });
    $('ssFields').addEventListener('input', (e) => { const el = e.target.closest('[data-k]'); if (!el) return; T.ss.v[el.dataset.k] = el.value; save(); ssOut(); });
    ssFields();
  }
  function ssFields() {
    const spec = SS[T.ss.type]; const v = T.ss.v = T.ss.v || {};
    spec.f.forEach(([k, , , def, opts]) => { if (v[k] === undefined) v[k] = opts ? def : ''; });   // study values start empty; only the conventional choices (confidence, alpha, power) are preset
    $('ssFields').innerHTML = spec.f.map(([k, l, hint, def, opts]) => '<div class="field"><label for="ss_' + k + '">' + D.esc(l) + (hint ? '<span class="hint">' + D.esc(hint) + '</span>' : '') + '</label>' +
      (opts ? '<select id="ss_' + k + '" data-k="' + k + '">' + opts.map((o) => '<option value="' + o + '"' + (String(v[k]) === String(o) ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>' : '<input id="ss_' + k + '" data-k="' + k + '" type="number" step="any" inputmode="decimal" value="' + D.esc(v[k]) + '"' + (def !== '' ? ' placeholder="for example ' + D.esc(def) + '"' : '') + '>') + '</div>').join('');
    ssOut();
  }
  function ssCalc() {
    const t = T.ss.type, v = T.ss.v, num = (k) => parseFloat(v[k]);
    /* PG 0.30: an impossible loss is refused, not ignored */
    const nrRaw = v.nr === undefined || v.nr === null || String(v.nr).trim() === '' ? 0 : parseFloat(v.nr);
    if (!(nrRaw >= 0 && nrRaw < 100)) return { err: nrRaw >= 100 ? 'Expected non-response or loss must be less than 100%: at 100% nobody would take part.' : 'Expected non-response or loss must be a number from 0 up to, but not including, 100%.' };
    const nrf = (n) => { const nr = nrRaw / 100; return nr > 0 ? Math.ceil(n / (1 - nr)) : n; };
    if (t === 'prop') {
      const Z = ZC[v.conf] || 1.96, p = num('p') / 100, d = num('d') / 100, Nraw = v.N === undefined || v.N === null ? '' : String(v.N).trim(), N = Nraw === '' ? 0 : Number(Nraw);
      /* 0.31: the population is a count of people, or it is left blank */
      if (Nraw !== '' && !(N >= 1 && Math.floor(N) === N)) return { err: 'Population size must be a whole number of people, 1 or more. Leave it blank if the population is large or its size is not known.' };
      if (!(p > 0 && p < 1 && d > 0)) return null;
      /* 0.50: a precision wider than the room between the expected proportion and 0% or 100% describes no possible study: no number is given for it */
      if (d >= 1 || d > Math.min(p, 1 - p) + 1e-9) { const pc0 = (x) => +(x * 100).toFixed(1); return { err: 'A precision of ' + pc0(d) + ' points cannot be used with an expected ' + pc0(p) + '%: the interval would run ' + (p - d < 0 ? 'below 0%' : 'above 100%') + '. Use a precision of ' + pc0(Math.min(p, 1 - p)) + ' points or less, and agree it with your guide.' }; }
      const n0 = Z * Z * p * (1 - p) / (d * d); const n1 = N > 0 ? n0 / (1 + (n0 - 1) / N) : n0; const n = Math.ceil(n1), nf = nrf(n);
      const lim = Math.min(p, 1 - p) / 2, pc = (x) => +(x * 100).toFixed(1);
      const warn = d > lim + 1e-9 ? 'For an expected ' + pc(p) + '%, a precision of ' + pc(d) + ' points means the result could fall anywhere from ' + pc(Math.max(0, p - d)) + '% to ' + pc(Math.min(1, p + d)) + '%, which says little. Use a precision of at most ' + pc(lim) + ' points, ' + (p <= 0.5 ? 'half the expected proportion' : 'half the gap between it and 100%') + ', and agree it with your guide.' : '';
      if (N > 0 && nf > N) return { n: n, approach: nf, unit: 'participants with complete data', warn: warn, text: '',
        infeasible: 'With ' + N + ' eligible people, you would need to approach ' + nf + ' to obtain ' + n + ' with complete data at ' + nrRaw + '% non-response. That is not possible, so the study is not feasible under these assumptions. Widen the precision, reach a larger population, or plan with your guide to include all ' + N + ' and report the precision you can achieve.',
        sum: 'n = Z² × p × (1 − p) / d² = ' + n0.toFixed(2) + '\nFinite population correction: ' + n0.toFixed(2) + ' / (1 + (' + n0.toFixed(2) + ' − 1) / ' + N + ') = ' + n1.toFixed(2) + '\nRounded up: ' + n + ' with complete data\nWith ' + nrRaw + '% non-response: ' + n + ' / ' + (1 - nrRaw / 100).toFixed(2) + ' = ' + nf + ' to approach, more than the ' + N + ' who exist' };
      return { n: n, approach: nf, unit: 'participants with complete data', warn: warn, sum: 'n = Z² × p × (1 − p) / d²\n  = ' + Z + '² × ' + p + ' × ' + (1 - p).toFixed(2) + ' / ' + d + '²\n  = ' + n0.toFixed(2) + (N > 0 ? '\nFinite population correction: ' + n0.toFixed(2) + ' / (1 + (' + n0.toFixed(2) + ' − 1) / ' + N + ') = ' + n1.toFixed(2) : '') + '\nRounded up: ' + n + (nf !== n ? '\nWith ' + v.nr + '% non-response: ' + n + ' / ' + (1 - v.nr / 100).toFixed(2) + ' = ' + nf : ''),
        text: 'The sample size was calculated with the formula n = Z²p(1 − p)/d², using an expected proportion of ' + v.p + '% (cite the source study), an absolute precision of ' + v.d + '% and a confidence level of ' + v.conf + '% (Z = ' + Z + ')' + (N > 0 ? ', with a finite population correction for a population of ' + N : '') + '. This gives ' + n + '.' + (nf !== n ? ' Allowing for ' + v.nr + '% non-response, ' + nf + ' people will be approached to obtain ' + n + ' with complete data.' : '') };
    }
    if (t === 'mean') {
      const Z = ZC[v.conf] || 1.96, sd = num('sd'), d = num('d'); if (!(sd > 0 && d > 0)) return null;
      const n0 = Math.pow(Z * sd / d, 2), n = Math.ceil(n0), nf = nrf(n);
      return { n: n, approach: nf, unit: 'participants with complete data', sum: 'n = (Z × SD / d)²\n  = (' + Z + ' × ' + sd + ' / ' + d + ')²\n  = ' + n0.toFixed(2) + '\nRounded up: ' + n + (nf !== n ? '\nWith ' + v.nr + '% non-response: ' + nf : ''),
        text: 'The sample size was calculated with the formula n = (Z × SD/d)², using an expected standard deviation of ' + sd + ' (cite the source study), a precision of ' + d + ' and a confidence level of ' + v.conf + '%. This gives ' + n + '.' + (nf !== n ? ' Allowing for ' + v.nr + '% non-response, ' + nf + ' people will be approached to obtain ' + n + ' with complete data.' : '') };
    }
    if (t === 'twoprop') {
      const Za = ZA[v.a] || 1.96, Zb = ZB[v.pw] || 0.842, p1 = num('p1') / 100, p2 = num('p2') / 100;
      if (!(p1 > 0 && p1 < 1 && p2 > 0 && p2 < 1 && p1 !== p2)) return null;
      const pb = (p1 + p2) / 2; const top = Za * Math.sqrt(2 * pb * (1 - pb)) + Zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)); const n0 = top * top / Math.pow(p1 - p2, 2); const n = Math.ceil(n0), nf = nrf(n);
      return { n: n, approach: nf, aunit: ' in each group', unit: 'per group with complete data', sum: 'n per group = [Zα√(2p̄q̄) + Zβ√(p1q1 + p2q2)]² / (p1 − p2)², without continuity correction\n  p̄ = ' + pb.toFixed(3) + ', Zα = ' + Za + ', Zβ = ' + Zb + '\n  = ' + n0.toFixed(2) + '\nRounded up: ' + n + ' per group' + (nf !== n ? '\nWith ' + v.nr + '% loss: ' + nf + ' per group' : '') + '\nTotal: ' + nf * 2,
        text: 'To detect a difference between ' + v.p1 + '% and ' + v.p2 + '% (cite the source study) with ' + v.pw + '% power at a two-sided significance level of ' + v.a + ', ' + n + ' participants are needed in each group (formula without continuity correction).' + (nf !== n ? ' Allowing for ' + v.nr + '% loss, we will recruit ' + nf + ' per group, ' + nf * 2 + ' in all.' : ' The total is ' + n * 2 + '.') };
    }
    if (t === 'twomean') {
      const Za = ZA[v.a] || 1.96, Zb = ZB[v.pw] || 0.842, sd = num('sd'), df = num('diff'); if (!(sd > 0 && df > 0)) return null;
      const n0 = 2 * Math.pow(Za + Zb, 2) * sd * sd / (df * df), n = Math.ceil(n0), nf = nrf(n);
      return { n: n, approach: nf, aunit: ' in each group', unit: 'per group with complete data', sum: 'n per group = 2 × (Zα + Zβ)² × SD² / Δ²\n  = 2 × (' + Za + ' + ' + Zb + ')² × ' + sd + '² / ' + df + '²\n  = ' + n0.toFixed(2) + '\nRounded up: ' + n + ' per group' + (nf !== n ? '\nWith ' + v.nr + '% loss: ' + nf + ' per group' : '') + '\nTotal: ' + nf * 2,
        text: 'To detect a difference of ' + df + ' in mean scores (SD ' + sd + ', cite the source study) with ' + v.pw + '% power at a two-sided significance level of ' + v.a + ', ' + n + ' participants are needed in each group.' + (nf !== n ? ' Allowing for ' + v.nr + '% loss, we will recruit ' + nf + ' per group.' : '') };
    }
    if (t === 'corr') {
      const Za = ZA[v.a] || 1.96, Zb = ZB[v.pw] || 0.842, r = num('r'); if (isNaN(r)) return null; if (!(r > -1 && r < 1) || r === 0) return { err: 'Enter an expected correlation between −1 and 1, other than 0. A negative r is fine: the sample size depends on its size, not its sign.' }; const ra = Math.abs(r);
      const C = 0.5 * Math.log((1 + ra) / (1 - ra)); const n0 = Math.pow((Za + Zb) / C, 2) + 3, n = Math.ceil(n0), nf = nrf(n);
      return { n: n, approach: nf, unit: 'participants with complete data', sum: (r < 0 ? 'The sign of r does not change the sample size, so |r| = ' + ra + ' is used.\n' : '') + 'C = 0.5 × ln((1 + |r|) / (1 − |r|)) = ' + C.toFixed(4) + '\nn = ((Zα + Zβ) / C)² + 3\n  = ((' + Za + ' + ' + Zb + ') / ' + C.toFixed(4) + ')² + 3\n  = ' + n0.toFixed(2) + '\nRounded up: ' + n + (nf !== n ? '\nWith ' + v.nr + '% loss: ' + nf : ''),
        text: 'To detect a correlation of r = ' + r + ' (cite the source study) with ' + v.pw + '% power at a two-sided significance level of ' + v.a + ', ' + n + ' participants are needed (Fisher z method).' + (nf !== n ? ' Allowing for ' + v.nr + '% loss, we will recruit ' + nf + '.' : '') };
    }
    if (t === 'diag') {
      const Z = ZC[v.conf] || 1.96, se = num('se') / 100, sp = num('sp') / 100, d = num('d') / 100, pr = num('prev') / 100;
      /* 0.45: a figure of 0 or 100 per cent used to leave the result blank, with nothing to say which box was wrong */
      { const bad45 = [['se', 'Expected sensitivity'], ['sp', 'Expected specificity'], ['prev', 'Prevalence']].filter(([k]) => String(v[k] === undefined || v[k] === null ? '' : v[k]).trim() !== '' && !(num(k) > 0 && num(k) < 100)); if (bad45.length) return { err: bad45.map((x) => x[1]).join(' and ') + ' must be more than 0% and less than 100%. At exactly 0% or 100% this formula gives zero, which is not a sample size. Use the figure from your source study, and cite it.' }; }
      if (!(se > 0 && se < 1 && sp > 0 && sp < 1 && d > 0 && pr > 0 && pr < 1)) return null;
      const a = Z * Z * se * (1 - se) / (d * d), b = Z * Z * sp * (1 - sp) / (d * d); const nSe = Math.ceil(a / pr), nSp = Math.ceil(b / (1 - pr)); const n = Math.max(nSe, nSp);
      return { n: n, unit: 'participants', sum: 'Cases needed for sensitivity = Z² × Se(1 − Se) / d² = ' + a.toFixed(1) + '\nTotal for sensitivity = ' + a.toFixed(1) + ' / ' + pr + ' = ' + nSe + '\nNon-cases for specificity = Z² × Sp(1 − Sp) / d² = ' + b.toFixed(1) + '\nTotal for specificity = ' + b.toFixed(1) + ' / ' + (1 - pr).toFixed(2) + ' = ' + nSp + '\nSample size = the larger: ' + n,
        text: 'The sample size was calculated with the method of Buderer (1996), for an expected sensitivity of ' + v.se + '% and specificity of ' + v.sp + '% (cite the source study), a precision of ' + v.d + '%, a prevalence of ' + v.prev + '% and ' + v.conf + '% confidence. This gives ' + n + ' participants.' };
    }
    return null;
  }
  function ssOut() {
    const r = ssCalc();
    if (r && (r.err || r.infeasible)) {   /* PG 0.30: nothing to copy or insert until the plan is possible */
      T.ss.last = ''; ssStale();
      $('ssOut').innerHTML = r.err ? '<p class="note warn" style="margin:0"><b>Check the values.</b> ' + D.esc(r.err) + '</p>' : '<p class="note warn" style="margin:0 0 12px"><b>Not feasible as planned.</b> ' + D.esc(r.infeasible) + '</p><h4 style="margin:12px 0 6px">The worked sum</h4><div class="sum">' + D.esc(r.sum) + '</div><p class="small muted">There is no protocol text to copy until the plan is feasible.</p>';
      return;
    }
    T.ss.last = r ? r.text : ''; ssStale();
    $('ssOut').innerHTML = r ? (r.warn ? '<p class="note warn" style="margin:0 0 12px"><b>Check the precision.</b> ' + D.esc(r.warn) + '</p>' : '') + '<div class="big">' + r.n + ' <small>' + D.esc(r.unit) + '</small></div>' + (r.approach && r.approach !== r.n ? '<p style="margin:4px 0 0"><b>Plan to approach ' + r.approach + (r.aunit || '') + '</b> to allow for ' + D.esc(String(T.ss.v.nr)) + '% non-response or loss.</p>' : '') + '<h4 style="margin:12px 0 6px">The worked sum</h4><div class="sum">' + D.esc(r.sum) + '</div><h4 style="margin:12px 0 6px">For your protocol</h4><p>' + D.esc(r.text) + '</p><div class="row"><button type="button" class="primary" id="ssCopy">Copy protocol text</button><a class="btn" href="#protocol" id="ssIns">Insert into protocol</a></div>' : '<p class="verdict">Enter your study\'s values to see the result.</p><p class="muted">Take each expected value from a published study you can cite. The examples in the boxes are only examples.</p>';
    const c = $('ssCopy'); if (c) c.addEventListener('click', () => D.copy(r.text));
    const i = $('ssIns'); if (i) i.addEventListener('click', () => { insertSS(); });
  }

  /* ---------- protocol builder ---------- */
  const SECS = [
    ['title', 'Title', 'Name the design, population, setting and main variable, in under 25 words.'],
    ['intro', 'Introduction and rationale', 'Why the question matters: the burden, the gap in what is known, and why in India and in your setting now. About a page.'],
    ['rol', 'Review of literature', 'The key studies grouped by theme, what they found and their limits. End with the gap your study fills. Cite in Vancouver style.'],
    ['question', 'Research question', 'One sentence. Use PICO for intervention studies, or population, exposure and outcome for observational ones.'],
    ['aims', 'Aims and objectives', 'One aim. Two to four objectives, each measurable and each matched by an analysis. Primary objective first.'],
    ['hyp', 'Hypothesis', 'For analytical studies, state the null and alternative hypotheses. A purely descriptive study may not need one.'],
    ['design', 'Study design, setting and duration', 'For example: cross-sectional, in the psychiatry OPD of a tertiary hospital, over 18 months from ethics approval.'],
    ['pop', 'Participants: inclusion and exclusion criteria', 'How the diagnosis is made (for example ICD-11 CDDR or DSM-5-TR criteria confirmed by a consultant), age range, language and phase of illness. Give a reason for each exclusion.'],
    ['sampling', 'Sampling and sample size', 'How participants are picked (consecutive, random) and the sample size with its formula, values and the source of each assumption.'],
    ['tools', 'Tools and measures', 'For each scale: what it measures, its validity and reliability, the language version and its validation, and permission to use it.'],
    ['procedure', 'Procedure', 'Step by step from screening to the last assessment: who does what, where and when. Add a flow chart in the annexure.'],
    ['variables', 'Variables', 'Outcome, exposure and confounders, with how each is defined and measured.'],
    ['analysis', 'Statistical analysis plan', 'For each objective: the test, the software and the significance level. How you will handle missing data.'],
    ['ethics', 'Ethical considerations', 'Consent and assent, capacity (Mental Healthcare Act 2017, section 99), confidentiality and data storage, what you will do if a participant is at risk, and any compensation.'],
    ['timeline', 'Timeline', 'Month by month from approval to submission. The Insert timeline button fills this from My 36 Months.'],
    ['budget', 'Budget and funding', 'The costs, who pays, and a statement that participants will not bear extra costs.'],
    ['refs', 'References', 'Vancouver style, numbered in the order they are cited.'],
    ['annex', 'Annexures', 'Information sheets and consent forms in English and the local language, assent form, proforma, scales, permission letters, and the ethics approval when it comes.']
  ];
  let saveTimer = null;
  function protoInit() {
    T.proto = T.proto || {};
    $('pSecs').innerHTML = SECS.map(([k, t, g]) => '<div class="sec"><h3><label for="ps_' + k + '" style="font:inherit;margin:0">' + D.esc(t) + '</label></h3><p class="g">' + D.esc(g) + '</p><textarea id="ps_' + k + '" data-k="' + k + '"' + (k === 'title' ? ' style="min-height:70px"' : '') + '></textarea><div class="wc" id="wc_' + k + '"></div></div>').join('');
    SECS.forEach(([k]) => { $('ps_' + k).value = T.proto[k] || ''; wc(k); });
    ssStale();
    $('pSecs').addEventListener('input', (e) => {
      const ta = e.target.closest('[data-k]'); if (!ta) return; T.proto[ta.dataset.k] = ta.value; wc(ta.dataset.k);
      clearTimeout(saveTimer); saveTimer = setTimeout(save, 500);
    });
    const pg = D.autogrow($('pSecs'));
    D.tabs && window.addEventListener('hashchange', () => { if (location.hash === '#protocol' && pg) setTimeout(pg, 0); });
    if (pg) setTimeout(pg, 0);
    $('pWord').addEventListener('click', protoWord);
    $('pCopy').addEventListener('click', () => D.copy(protoText()));
    $('pSS').addEventListener('click', insertSS);
    $('pTime').addEventListener('click', insertTimeline);
    total();
  }
  function words(s) { return (String(s || '').trim().match(/\S+/g) || []).length; }
  function wc(k) { const n = words(T.proto[k]); $('wc_' + k).textContent = n ? n + ' words' : ''; total(); }
  function total() { const n = SECS.reduce((a, [k]) => a + words(T.proto[k]), 0); $('pCount').textContent = n + ' words in all'; }
  function insertSS() {
    const r = ssCalc(); if (!r || r.err || r.infeasible || !r.text) { D.toast(r && (r.err || r.infeasible) ? 'The sample size is not usable yet: fix it first' : 'Work out the sample size first'); location.hash = '#sample-size'; return; }
    const ta = $('ps_sampling'), was = T.ss.ins && ta.value.indexOf(T.ss.ins) >= 0;   /* 0.31: the paragraph added last time is replaced, not left beside the new one */
    ta.value = was ? ta.value.replace(T.ss.ins, r.text) : (ta.value ? ta.value.trim() + '\n\n' : '') + r.text; T.ss.ins = r.text; T.proto.sampling = ta.value; wc('sampling'); save(); setTimeout(() => D.grow(ta), 60); ssStale();
    if (location.hash !== '#protocol') location.hash = '#protocol';
    setTimeout(() => ta.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150); D.toast(was ? 'The earlier sample size paragraph was replaced' : 'Added to Sampling and sample size');
  }
  function ssStale() {   /* the protocol still holds a sample size paragraph that no longer matches the values in the calculator */
    const ta = $('ps_sampling'); if (!ta || !T.ss) return;
    let n = $('ssStale'); const r = ssCalc(), cur = r && !r.err && !r.infeasible ? r.text : '';
    const stale = !!(T.ss.ins && ta.value.indexOf(T.ss.ins) >= 0 && cur !== T.ss.ins);
    if (!stale) { if (n) n.remove(); return; }
    if (!n) { n = document.createElement('p'); n.id = 'ssStale'; n.className = 'note warn'; n.setAttribute('role', 'status'); ta.parentNode.insertBefore(n, ta.nextSibling); }
    n.innerHTML = '<b>The sample size paragraph here is out of date.</b> The values in the calculator have changed since it was added. ' + (cur ? '<button type="button" class="small" id="ssRepl">Replace it with the new paragraph</button>' : 'The calculator has no usable result at present: <a href="#sample-size">check its values</a>.');
    const b = $('ssRepl'); if (b) b.addEventListener('click', insertSS);
  }
  function insertTimeline() {
    if (!P || !P.join) { D.toast('Set your dates in My 36 Months first'); return; }
    const ms = D.milestones(P); const get = (id) => ms.find((m) => m.id === id);
    const rows = [['protocol', 'Synopsis submitted to the university'], ['iec', 'Ethics committee approval'], ['dcstart', 'Pilot and start of data collection'], ['dcend', 'Data collection complete'], ['analysis', 'Analysis complete'], ['draft', 'Draft to guide'], ['thesis', 'Thesis submitted']]
      .map(([id, l]) => { const m = get(id); return m ? D.fmtMY(m.d) + ' (month ' + D.monthOf(P, m.d) + '): ' + l : null; }).filter(Boolean);
    const ta = $('ps_timeline'); ta.value = (ta.value ? ta.value.trim() + '\n\n' : '') + rows.join('\n'); T.proto.timeline = ta.value; wc('timeline'); save(); D.grow(ta); D.toast('Timeline added');
  }
  function protoText() {
    return SECS.map(([k, t]) => t.toUpperCase() + '\n' + (T.proto[k] || '').trim()).join('\n\n');
  }
  function protoWord() {
    const name = (P && P.name) || '';
    const blocks = [{ h: 1, t: (T.proto.title || 'Thesis protocol').trim() }];
    if (name) blocks.push({ kv: ['Candidate', name] });
    if (P && P.university) blocks.push({ kv: ['University', P.university] });
    if (P && P.college) blocks.push({ kv: ['Institution', P.college] });
    blocks.push({ kv: ['Version', '1.0, ' + D.fmt(D.today())] });
    SECS.slice(1).forEach(([k, t]) => { blocks.push({ h: 2, t: t }); blocks.push({ p: (T.proto[k] || '').trim() }); });
    D.saveFile('Thesis protocol.docx', D.docx(blocks), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  }

  /* ---------- ethics checklist ---------- */
  const IEC = [
    ['protocol', 'Protocol with a version number and date on every page'],
    ['pis', 'Participant information sheet in English and the local language(s)'],
    ['icf', 'Informed consent form in English and the local language, with a translation and back-translation certificate if your committee asks for one'],
    ['assent', 'Assent form and parental consent, if you include children or adolescents'],
    ['capacity', 'Plan for participants who may lack capacity, under section 99 of the Mental Healthcare Act, 2017, if relevant'],
    ['crf', 'Proforma or case record form'],
    ['scales', 'Every scale, with permission letters for copyrighted ones'],
    ['cv', 'CVs of the investigators and the guide, with ethics or Good Clinical Practice course certificates'],
    ['letters', 'Forwarding letters from your guide and head of department'],
    ['coi', 'Conflict of interest declaration'],
    ['budget', 'Budget and funding statement, including who pays for investigations'],
    ['risk', 'What you will do if a participant is distressed or at risk, such as suicidal ideation during an interview, with a referral pathway'],
    ['data', 'Data protection plan: de-identification, where data are stored, who can see them, and how long they are kept'],
    ['ctri', 'CTRI registration before the first participant, for clinical trials'],
    ['insure', 'Compensation or insurance arrangements, for interventional studies'],
    ['adverts', 'Recruitment posters or messages, if any'],
    ['copies', 'The number of copies, soft copy and fee your committee asks for']
  ];
  function iecRender() {
    T.iec = T.iec || {};
    $('iecList').innerHTML = IEC.map(([k, l]) => '<label class="check"><input type="checkbox" data-iec="' + k + '"' + (T.iec[k] ? ' checked' : '') + '><span>' + D.esc(l) + '</span></label>').join('');
    iecCount();
  }
  function iecCount() { const n = IEC.filter(([k]) => T.iec[k]).length; $('iecCount').textContent = n + ' of ' + IEC.length + ' ready. Items that do not apply to your study can be ticked off.'; }
  $('iecList').addEventListener('change', (e) => { const c = e.target.closest('[data-iec]'); if (!c) return; T.iec[c.dataset.iec] = c.checked ? 1 : 0; save(); iecCount(); });

  /* ---------- recruitment ---------- */
  /* 0.53: the five things this tracker can count, in one place. Every sentence here takes its words from this table, and a code that is not in it stops the total (an older copy of this file named three, and wrote "undefined" for the other two) */
  const U53 = {
    approach: { pick: 'people approached', col: 'Approached', did: 'approached', enter: 'number approached in that week', zero: 'in which nobody was approached', none: 'No one was approached' },
    eligible: { pick: 'people found eligible', col: 'Found eligible', did: 'found eligible', enter: 'number found eligible in that week', zero: 'in which nobody was found eligible', none: 'No one was found eligible' },
    consent: { pick: 'people who consented', col: 'Consented', did: 'consented', enter: 'number who consented in that week', zero: 'in which nobody consented', none: 'No one consented' },
    retained: { pick: 'people retained to the last visit', col: 'Retained to the last visit', did: 'retained to the last visit', enter: 'number who reached the last visit in that week', zero: 'in which nobody reached the last visit', none: 'No one reached the last visit' },
    usable: { pick: 'people with complete, usable data', col: 'With usable data', did: 'with usable data', enter: 'number of new usable records in that week', zero: 'with no new usable records', none: 'There were no new usable records' }
  };
  const N53 = { pick: 'what is not yet named', col: 'Number', did: 'counted', enter: 'number for that week', zero: 'in which there was nobody to count', none: 'Nobody was counted' };
  const u53 = (k) => Object.prototype.hasOwnProperty.call(U53, k || '') ? U53[k] : N53;
  const kOk53 = (k) => !k || Object.prototype.hasOwnProperty.call(U53, k);
  const wk53 = (n) => n + (n === 1 ? ' week' : ' weeks');
  const gone53 = (days) => days === 0 ? 'on the day of your planned end' : days < 7 ? 'a few days ' : wk53(Math.round(days / 7)) + ' ';
  function recInit() {
    const r = T.rec = T.rec || { log: [] };
    if (!r.start && P && P.join) { const ms = D.milestones(P); const a = ms.find((m) => m.id === 'dcstart'), b = ms.find((m) => m.id === 'dcend'); if (a) r.start = D.iso(a.d); if (b) r.end = D.iso(b.d); }
    if (!r.target && T.feas && +T.feas.n) r.target = +T.feas.n;
    $('rTarget').value = r.target || ''; if ($('rKind')) { $('rKind').value = kOk53(r.kind) ? r.kind || '' : ''; $('rKind').addEventListener('change', () => kindCh49()); } $('rStart').value = r.start || ''; $('rEnd').value = r.end || ''; $('rDate').value = D.iso(D.today());
    [['rTarget', 'target'], ['rStart', 'start'], ['rEnd', 'end']].forEach(([id, k]) => $(id).addEventListener('input', () => { r[k] = $(id).value; save(); recOut(); }));
    if (!$('rMsg')) { const m = document.createElement('p'); m.id = 'rMsg'; m.className = 'small'; m.setAttribute('role', 'status'); m.setAttribute('aria-live', 'polite'); m.style.margin = '8px 0 0'; ($('rAdd').closest('.row') || $('rAdd')).insertAdjacentElement('afterend', m); }
    /* 0.34: what is logged is what has happened. A decimal, a week that has not ended, or a date before the start is refused aloud;
       a week that is already in the log asks whether the total is being corrected or more people are being added. One step can be undone. */
    let rPrev = null;
    /* 0.49: the button beside a message undoes the change that message describes, and every change to the log leaves one (removal included) */
    const rSay = (t, undo) => { $('rMsg').innerHTML = D.esc(t) + (undo ? ' <button type="button" class="small" id="rUndo" aria-label="Undo this change: ' + D.esc(t) + '">Undo this change</button>' : ''); };
    /* 0.49: a change of what is counted, with weeks already logged, changes nothing until the resident says which of three things is meant */
    function kindCh49() {
      const sel = $('rKind'), nv = sel.value, ov = r.kind || '', KN = Object.keys(U53).reduce((a, k) => { a[k] = U53[k].pick; return a; }, {});
      if (nv === ov) return;
      if (!ov || !kOk53(ov) || !(r.log || []).length) { r.kind = nv; delete r.agreed; save(); recOut(); return; }
      sel.value = ov;
      if (!nv) { rSay('What is counted stays as it was: the weeks in the log were entered under it.'); return; }   /* 0.50: a new series keeps the closed one's target with it, so that Bring it back returns both */
      const tot = r.log.reduce((a, x) => a + (+x.n || 0), 0);
      D.modal('The weeks already logged count something else', '<p>The log holds <b>' + r.log.length + '</b> ' + (r.log.length === 1 ? 'week' : 'weeks') + ' and <b>' + tot + '</b> in all, counted as <b>' + D.esc(KN[ov]) + '</b>. You chose <b>' + D.esc(KN[nv]) + '</b>.</p><p class="small muted">Under the new name the same numbers would mean something else, and the forecast would change. Choose what you mean. Nothing changes until you choose.</p>',
        [{ label: 'Cancel' },
         { label: 'Start a new series for ' + KN[nv], fn: () => { r.series = (r.series || []).concat([{ kind: ov, log: r.log, target: r.target, closed: D.iso(D.today()) }]); r.log = []; r.kind = nv; sel.value = nv; delete r.agreed; delete r.tNote; rPrev = null; save(); recOut(); rSay('A new series was started for ' + KN[nv] + '. The earlier weeks are kept with this tracker and are not counted in it.'); } },
         { label: 'The label was wrong: these weeks always counted ' + KN[nv], primary: true, fn: () => { r.kindWas = { from: ov, d: D.iso(D.today()) }; r.kind = nv; sel.value = nv; delete r.agreed; save(); recOut(); rSay('What is counted was corrected to ' + KN[nv] + '. The numbers were not changed, and the earlier label is noted under the total.'); } }]);
    }
    /* a target changed after weeks were logged is noted, and the forecast waits until the resident says which target stands */
    const okT49 = (v) => Number.isInteger(+v) && +v > 0 && String(v).trim() !== '';
    /* 0.50: the target last settled (tOk50) is kept apart from what is being typed. An empty box, or a number that cannot be a target, settles nothing and makes no note;
       the note is made from the next number that can be one, against the target that stood before the box was emptied. */
    let tOk50 = okT49(r.target) ? String(r.target).trim() : (r.tNote ? String(r.tNote.from) : null);
    $('rTarget').addEventListener('change', () => {
      const now = String(r.target === undefined || r.target === null ? '' : r.target).trim();
      if (!okT49(now)) return;
      const from = r.tNote ? String(r.tNote.from) : tOk50; tOk50 = now;
      if (!(r.log || []).length || from === null || from === now) { if (r.tNote) { delete r.tNote; save(); recOut(); } return; }
      if (r.tNote && String(r.tNote.to) === now) return;   /* the same change, already asked about */
      r.tNote = { from: from, to: now, d: D.iso(D.today()) }; save(); recOut();
    });
    $('rOut').addEventListener('click', (e) => {
      const id = e.target && e.target.id;
      if (id === 'rAgree') { r.agreed = { t: +r.target, k: r.kind || '' }; save(); recOut(); }
      else if (id === 'rTKeep') { delete r.tNote; tOk50 = String(r.target).trim(); save(); recOut(); }
      else if (id === 'rTPlan' && r.tNote) { r.tNote.plan = 1; save(); recOut(); }
      else if (id === 'rTDone' && r.tNote) { r.tWas = (r.tWas || []).concat([{ from: r.tNote.from, to: String(r.target).trim(), d: D.iso(D.today()) }]); delete r.tNote; tOk50 = String(r.target).trim(); save(); recOut(); }
      else if (id === 'rTBack' && r.tNote) { r.target = r.tNote.from; $('rTarget').value = r.target; tOk50 = String(r.target).trim(); delete r.tNote; save(); recOut(); }
      else if (id === 'rSeriesBack' && !(r.log || []).length) { const o = (r.series || []).pop(); if (o) { r.kind = o.kind; r.log = o.log; $('rKind').value = r.kind || ''; const had50 = o.target !== undefined && o.target !== null && String(o.target) !== ''; if (had50) { r.target = o.target; $('rTarget').value = r.target; tOk50 = String(r.target).trim(); } delete r.tNote; delete r.agreed; if (!r.series.length) delete r.series; save(); recOut(); rSay('The earlier series is back in the log' + (had50 ? ', with the target it had (' + r.target + ').' : '.')); } }
    });
    $('rMsg').addEventListener('click', (e) => { if (e.target.id !== 'rUndo' || rPrev === null) return; r.log = JSON.parse(rPrev); rPrev = null; save(); recOut(); rSay('Undone. The log is as it was.'); });
    $('rAdd').addEventListener('click', () => {
      const d = $('rDate').value, raw = $('rN').value.trim(), n = Number(raw);
      if (!d || raw === '') { rSay('Add the date the week ended and the ' + u53(r.kind).enter + '.'); return; }
      if (!Number.isInteger(n) || n < 0) { rSay('The number is a whole number, zero or more. "' + raw + '" was not added.'); return; }
      if (d > D.iso(D.today())) { rSay('That week has not ended. Only what has already happened is counted, so nothing was added. To see what a future pace would do, change the planned end date and read the pace you would need.'); return; }
      if (r.start && d < r.start) { rSay('That date is before recruitment started (' + D.fmt(D.parseD(r.start)) + '), so nothing was added. If the start date is wrong, correct it first.'); return; }
      r.log = r.log || []; const old = r.log.find((x) => x.d === d), wk = D.fmt(D.parseD(d));
      const put = (v, say) => { rPrev = JSON.stringify(r.log); if (old) old.n = v; else r.log.push({ d: d, n: v }); r.log.sort((a, b) => (a.d < b.d ? -1 : 1)); $('rN').value = ''; save(); recOut(); rSay(say, true); D.toast('Log changed'); };
      if (old && +old.n === n) { rSay('The week ending ' + wk + ' is already in the log with ' + n + '. Nothing was added.'); return; }
      if (old) {
        D.modal('This week is already in the log', '<p>The week ending <b>' + D.esc(wk) + '</b> has <b>' + (+old.n || 0) + '</b> ' + D.esc(u53(r.kind).did) + '. You entered <b>' + n + '</b>.</p><p class="small muted">Choose what you mean. The total and the forecast change only after you choose.</p>',
          [{ label: 'Cancel' }, { label: 'Add ' + n + ' more (makes ' + ((+old.n || 0) + n) + ')', fn: () => put((+old.n || 0) + n, 'Added ' + n + ' to the week ending ' + wk + ': it now has ' + ((+old.n || 0) + n) + '.') }, { label: 'Correct the week to ' + n, primary: true, fn: () => put(n, 'The week ending ' + wk + ' now has ' + n + '.') }]);
        return;
      }
      /* 0.35: a week here is the seven days up to the date entered. A week that shares days with one already logged would count the same days twice,
         so nothing is added until the resident says which is meant: more people in that week, or the week's date and number corrected */
      /* 0.49: the date is compared with every week in the log. Within seven days of two of them, moving one here would overlap the other,
         so no move is offered: the resident says which of the two weeks the people belong to. */
      const nears49 = r.log.filter((x) => x.d !== d && Math.abs(D.days(D.parseD(x.d), D.parseD(d))) < 7);
      if (nears49.length > 1) {
        const add49 = (x) => () => { rPrev = JSON.stringify(r.log); const was = +x.n || 0; x.n = was + n; $('rN').value = ''; save(); recOut(); rSay('Added ' + n + ' to the week ending ' + D.fmt(D.parseD(x.d)) + ': it now has ' + (was + n) + '.', true); D.toast('Log changed'); };
        D.modal('This week overlaps two already in the log', '<p>A week here is the seven days up to the date you enter. The week ending <b>' + D.esc(wk) + '</b> shares days with ' + nears49.length + ' weeks already logged: ' + nears49.map((x) => '<b>' + D.esc(D.fmt(D.parseD(x.d))) + '</b> (' + (+x.n || 0) + ')').join(' and ') + '. You entered <b>' + n + '</b>.</p><p class="small muted">Choose which week these people belong to. Neither week can be moved to this date, because it would then overlap the other. Nothing changes until you choose.</p>',
          [{ label: 'Cancel' }].concat(nears49.slice(0, 3).map((x) => ({ label: 'Add ' + n + ' more to the week ending ' + D.fmt(D.parseD(x.d)) + ' (makes ' + ((+x.n || 0) + n) + ')', fn: add49(x) }))));
        return;
      }
      const near = nears49[0];
      if (near) {
        const nwk = D.fmt(D.parseD(near.d)), was = +near.n || 0;
        const fix = (fn, say) => { rPrev = JSON.stringify(r.log); fn(); r.log.sort((a, b) => (a.d < b.d ? -1 : 1)); $('rN').value = ''; save(); recOut(); rSay(say, true); D.toast('Log changed'); };
        D.modal('This week overlaps one already in the log', '<p>A week here is the seven days up to the date you enter. The week ending <b>' + D.esc(wk) + '</b> shares days with the week ending <b>' + D.esc(nwk) + '</b>, which has <b>' + was + '</b> ' + D.esc(u53(r.kind).did) + '. You entered <b>' + n + '</b>.</p><p class="small muted">Choose what you mean. The total and the pace change only after you choose. Two weeks that overlap are not kept side by side, because the pace would count the same days twice.</p>',
          [{ label: 'Cancel' }, { label: 'Add ' + n + ' more to the week ending ' + nwk + ' (makes ' + (was + n) + ')', fn: () => fix(() => { near.n = was + n; }, 'Added ' + n + ' to the week ending ' + nwk + ': it now has ' + (was + n) + '.') },
           { label: 'Move that week to ' + wk + ', with ' + n, primary: true, fn: () => fix(() => { near.d = d; near.n = n; }, 'The week ending ' + nwk + ' is now the week ending ' + wk + ', with ' + n + '.') }]);
        return;
      }
      put(n, 'Added ' + n + ' for the week ending ' + wk + '.');
    });
    $('rLog').addEventListener('click', (e) => { const b = e.target.closest('[data-rdel]'); if (!b) return; const x49 = r.log[+b.dataset.rdel]; if (!x49) return; rPrev = JSON.stringify(r.log); r.log.splice(+b.dataset.rdel, 1); save(); recOut(); rSay('Removed the week ending ' + D.fmt(D.parseD(x49.d)) + ' (' + x49.n + ').', true); });
    const ro = new ResizeObserver(() => drawRec()); ro.observe($('rFig'));
    recOut();
  }
  function recStats() {
    const r = T.rec; const target = +r.target, s = D.parseD(r.start), e = D.parseD(r.end);
    const today = D.today(), iso = D.iso(today);
    /* 0.34: an entry saved by an earlier version that could not have happened (a week still to come, a date before the start, a part of a person)
       stays in the log, marked, and is left out of the count until it is corrected or removed */
    const why = (x) => (!Number.isInteger(+x.n) || +x.n < 0) ? 'not a whole number' : (x.d > iso ? 'a week that has not ended' : (r.start && x.d < r.start ? 'before the start date' : ''));
    const log = (r.log || []).slice().sort((a, b) => (a.d < b.d ? -1 : 1)).filter((x) => !why(x));
    const doubt = (r.log || []).filter((x) => why(x)).length;
    let cum = 0; const pts = log.map((x) => { cum += +x.n || 0; return { d: D.parseD(x.d), c: cum }; });
    /* 0.49: a target that is not a whole number of people (0.5, 34.5, 0, -3) gives no total, pace, verdict or chart */
    if (String(r.target === undefined || r.target === null ? '' : r.target).trim() !== '' && !(Number.isInteger(target) && target > 0 && target <= 100000)) return { badT: true, raw: String(r.target) };
    if (!kOk53(r.kind)) return { badK: true, raw: String(r.kind) };
    if (!(target > 0) || !s) return null;
    if (e && e < s) return { bad: true, target, s, e, pts, cum, doubt, why };
    const last = pts.length ? pts[pts.length - 1].d : s;
    const weeks = Math.max(1, D.days(s, last) / 7);
    let rate = cum / weeks, counted = cum, over = weeks;   // 0.35: the pace is shown with what it was worked out from
    const recent = pts.filter((p) => D.days(p.d, last) < 28);
    let basis = 'all the weeks since the start';
    /* 0.49: the last four weeks are used only when recruitment has run for four weeks, and the pace is taken over the weeks in them that have an entry.
       A week with no entry is left out; it is not counted as a week in which nobody was recruited. */
    let gap49 = 0;
    if (recent.length >= 2 && D.days(s, last) >= 28) { const before = pts.filter((p) => D.days(p.d, last) >= 28); const base = before.length ? before[before.length - 1].c : 0; const have = Math.min(4, recent.length); rate = (cum - base) / have; basis = have < 4 ? 'the ' + have + ' of the last four weeks that have an entry' : 'the last four weeks'; counted = cum - base; over = have; gap49 = 4 - have; }
    /* 0.50: a week with no entry is not counted as a week in which nobody was recruited, in either way of working out the pace.
       With gaps, the pace is taken over the weeks that have an entry; with more gaps than entries, no pace is worked out at all. */
    /* 0.52: a week is the seven days that end on the date entered. The weeks since the start are counted one by one, and each is asked whether it has an entry. An entry dated on the day recruitment
       began used to be taken for the first week, and the page then said "12 weeks have no entry" beside "13 weeks ago". */
    const slots52 = Math.max(0, Math.floor(D.days(s, today) / 7)); let has52 = 0;
    for (let w52 = 1; w52 <= slots52; w52++) if (pts.some((p) => { const k52 = D.days(s, p.d); return k52 > (w52 - 1) * 7 && k52 <= w52 * 7; })) has52++;
    const miss50 = slots52 - has52, thin50 = pts.length > 0 && miss50 > pts.length;
    if (basis === 'all the weeks since the start' && miss50 > 0 && pts.length) { rate = cum / pts.length; over = pts.length; basis = 'the ' + pts.length + (pts.length === 1 ? ' week that has' : ' weeks that have') + ' an entry'; }
    const left = Math.max(0, target - cum);
    const finish = rate > 0 && !thin50 ? D.addDays(last, Math.ceil(left / rate * 7)) : null;
    const past = !!(e && e < today && left > 0);   // the planned end has gone by with people still to recruit: no weekly target is worked out for a date in the past
    const wLeft = e && !past ? Math.max(0.1, D.days(today > last ? today : last, e) / 7) : null;
    const need = e && left > 0 && !past ? left / wLeft : 0;
    /* 0.49: no finish date from a log whose last entry is four weeks old or more, or while a change of target or of what is counted is unsettled */
    const stale49 = pts.length ? Math.floor(D.days(last, today) / 7) : 0, hold49v = (r.tNote && String(r.tNote.from) !== String(r.target).trim()) ? 't' : hold49(target);
    return { target, s, e, pts, cum, rate, finish: (hold49v || stale49 >= 4) ? null : finish, need, left, last, past, basis, doubt, why, n: pts.length, counted, over, gap: gap49, stale: stale49, hold: hold49v, miss: miss50, thin: thin50, slots: slots52, cut: D.addDays(s, slots52 * 7) };
  }
  /* 0.49: while the target looks like the other number of the sample-size calculation, the forecast is held back until the resident says the target has been agreed */
  function hold49(target) {
    const r = T.rec || {}, k = r.kind || ''; let sr = null; try { sr = ssCalc(); } catch (e) { sr = null; }
    if (!k || !(sr && sr.n && sr.approach && sr.approach !== sr.n)) return '';
    if (r.agreed && r.agreed.t === target && r.agreed.k === k) return '';
    const early52 = k === 'approach' || k === 'eligible';   /* counted before consent */
    if (!early52 && target === sr.approach) return 'a';
    if (early52 && target === sr.n) return 'n';
    return '';
  }
  function kind49(st) {
    const r = T.rec || {}, KN = Object.keys(U53).reduce((a, k) => { a[k] = U53[k].pick; return a; }, {}); let h = kind45(st);
    if (st.hold === 'a' || st.hold === 'n') h = h.replace('</p>', ' <button type="button" class="small" id="rAgree">We have agreed this target: keep ' + st.target + '</button></p>');
    else if (r.kind) h = '';
    const now50 = String(r.target === undefined || r.target === null ? '' : r.target).trim();
    if (r.tNote && String(r.tNote.from) !== now50) h += '<p class="note warn" id="rTNote" style="margin:0 0 10px"><b>The target was changed.</b> It was ' + D.esc(String(r.tNote.from)) + ' and is now ' + D.esc(now50) + ' (changed on ' + D.esc(D.fmt(D.parseD(r.tNote.d))) + '). The weeks already logged are as they were. No forecast is shown until this is settled. ' + (r.tNote.plan ? '</p><p class="note" id="rTPlanNote" style="margin:0 0 10px"><b>A change of the planned number is not made here.</b> Agree it with your guide. Where the protocol has been approved, it needs an amendment, approved by your ethics committee, before you act on it. This page cannot tell whether that has been done. <button type="button" class="small" id="rTDone">It is agreed, and approved where it must be: use ' + D.esc(now50) + '</button> <button type="button" class="small" id="rTBack">Not yet: put it back to ' + D.esc(String(r.tNote.from)) + '</button></p>'
      : 'Which is it? <button type="button" class="small" id="rTKeep">I had typed it wrongly: the plan was always ' + D.esc(now50) + '</button> <button type="button" class="small" id="rTPlan">The planned number itself is changing</button> <button type="button" class="small" id="rTBack">Put it back to ' + D.esc(String(r.tNote.from)) + '</button></p>');
    if (r.kindWas) h += '<p class="small muted" id="rKindWas" style="margin:0 0 8px">What is counted was corrected on ' + D.esc(D.fmt(D.parseD(r.kindWas.d))) + '. These weeks were first labelled "' + D.esc(KN[r.kindWas.from] || 'not stated') + '". The numbers were not changed.</p>';
    if (r.series && r.series.length) { const o = r.series[r.series.length - 1], tot = (o.log || []).reduce((a, x) => a + (+x.n || 0), 0); h += '<p class="small muted" id="rSeries" style="margin:0 0 8px">An earlier series is kept with this tracker and is not counted here: ' + wk53((o.log || []).length) + ', ' + tot + ' ' + D.esc(u53(o.kind).did) + ', closed on ' + D.esc(D.fmt(D.parseD(o.closed))) + '.' + ((r.log || []).length ? '' : ' <button type="button" class="small" id="rSeriesBack">Bring it back</button>') + '</p>'; }
    return h;
  }
  /* 0.45: the tracker says what it counts. A target copied from the sample-size tool can be the number with complete data or the number to approach, and they are not the same number. */
  /* 0.50: what a reached target means, what a zero means and what to enter for an empty week, by what the tracker counts. Nothing here clears a study for analysis. */
  function done50() {
    const k = (T.rec || {}).kind || '';
    if (k === 'approach') return 'You have approached the number you set out to approach. That says nothing yet about how many consented or how many records are usable: check both, and review the next step with your guide.';
    if (k === 'eligible') return 'The number found eligible has reached the target. That says nothing yet about how many consented, stayed or gave usable records: check each, and review the next step with your guide.';
    if (k === 'retained') return 'The number retained to the last visit has reached the target. Check how many of their records are complete and usable, and review the next step with your guide.';
    if (k === 'consent') return 'The number who consented has reached the target. Check how many of their records are complete and usable, and review the next step with your guide.';
    if (k === 'usable') return 'The number of usable records has reached the target. Check the count against your case record forms, and agree with your guide that recruitment can close before any analysis starts.';
    return 'The target is reached for what this tracker counts. Say what it counts, in the box beside the target, and agree with your guide what the number means before any analysis starts.';
  }
  function none50(n) { return u53((T.rec || {}).kind).none + ' ' + (n === 1 ? 'that week' : 'in those weeks') + '.'; }
  function zero50() { return u53((T.rec || {}).kind).zero; }
  function noun45() { return u53((T.rec || {}).kind).did; }
  function kind45(st) {
    const k = (T.rec || {}).kind || ''; let sr = null; try { sr = ssCalc(); } catch (e) { sr = null; }
    if (!k) return '<p class="note" id="rKindNote" style="margin:0 0 10px">Say what this tracker counts, in the box beside the target: people approached, found eligible, who consented, retained to the last visit, or with complete data. The same log means something different for each, and so does the target.</p>';
    if (sr && sr.n && sr.approach && sr.approach !== sr.n) {
      if (k !== 'approach' && k !== 'eligible' && st.target === sr.approach) return '<p class="note warn" id="rKindNote" style="margin:0 0 10px"><b>Check the target.</b> ' + st.target + ' is the number to approach in your sample-size calculation. This tracker counts people ' + noun45() + (k === 'usable' ? ', and for that the calculation gives ' + sr.n : '') + '. Agree with your guide which number your analysis needs.</p>';
      if ((k === 'approach' || k === 'eligible') && st.target === sr.n) return '<p class="note warn" id="rKindNote" style="margin:0 0 10px"><b>Check the target.</b> ' + st.target + ' is the number with complete data in your sample-size calculation. This tracker counts people ' + noun45() + ', and the calculation says to approach ' + sr.approach + '. Agree with your guide which number your analysis needs.</p>';
    }
    return '';
  }
  function recOut() {
    const r = T.rec; const st = recStats();
    const whyX = st && st.why ? st.why : () => '';
    $('rLog').innerHTML = (r.log || []).length ? '<table><thead><tr><th>Week ending</th><th class="num">' + D.esc(u53(r.kind).col) + '</th><th></th></tr></thead><tbody>' + r.log.map((x, i) => '<tr><td>' + D.esc(D.fmt(D.parseD(x.d))) + (whyX(x) ? ' <span class="badge warn">Not counted: ' + D.esc(whyX(x)) + '</span>' : '') + '</td><td class="num">' + D.esc(String(x.n)) + '</td><td><button type="button" class="small" data-rdel="' + i + '">Remove</button></td></tr>').join('') + '</tbody></table>' : '<p class="muted">No entries yet.</p>';
    if (st && st.badT) { $('rOut').innerHTML = '<p class="verdict r">Check the target</p><p style="margin:0">The target is a whole number of people, from 1 to 100,000. "' + D.esc(st.raw) + '" is not used, so no total, pace or finish date is worked out until it is corrected.</p>'; drawRec(); return; }
    if (st && st.badK) { $('rOut').innerHTML = '<p class="verdict r" id="rBadKind">Say again what this tracker counts</p><p style="margin:0">The saved record names something this version does not know, so no total, pace or finish date is worked out. Choose what is counted each week, beside the target. The weeks in the log are as they were.</p>'; drawRec(); return; }
    if (!st) { $('rOut').innerHTML = '<p class="verdict">Set the target and the start date.</p>'; drawRec(); return; }
    if (st.bad) { $('rOut').innerHTML = '<p class="verdict r">Check the dates</p><p style="margin:0">The planned end (' + D.esc(D.fmt(st.e)) + ') is before the start (' + D.esc(D.fmt(st.s)) + '), so no pace and no finish date are worked out. Correct one of the two dates.</p>'; drawRec(); return; }
    let v, msg;
    if (st.hold) { v = ['a', 'Forecast withheld']; msg = st.hold === 't' ? 'The target was changed after weeks had been logged. No verdict or finish date is shown until you say, in the note above, whether it was a slip or a change of the plan.' : 'The target and what is counted each week may not be the same kind of number. No verdict or finish date is shown until that is settled, in the note above.'; }
    else if (st.left === 0) { v = ['g', 'Target reached']; msg = done50(); }
    else if (st.stale >= 4 && st.n) { v = ['a', 'Log not up to date']; msg = 'The last entry is for the week ending ' + D.fmt(st.last) + ', ' + wk53(st.stale) + ' ago. No finish date is worked out from a log that stopped then. Enter the weeks since, with 0 for a week ' + zero50() + '.'; }
    else if (st.n && st.cum === 0) { v = ['a', st.n === 1 ? 'One week logged' : st.n + ' weeks logged']; msg = (st.n === 1 ? 'One week logged. ' : st.n + ' weeks logged. ') + none50(st.n) + ' A finish date cannot yet be estimated.'; }
    else if (st.thin) { v = st.past ? ['r', 'Past the planned end'] : ['a', 'Too few weeks logged']; msg = (st.past ? 'The planned end, ' + D.fmt(st.e) + ', has passed with ' + st.left + ' still to go. ' : '') + st.cum + ' ' + noun45() + ' so far, from ' + st.n + (st.n === 1 ? ' entry' : ' entries') + '. ' + st.miss + ' of the ' + wk53(st.slots) + ' since the start have no entry, so no pace and no finish date are worked out. Enter the missing weeks, with 0 for a week ' + zero50() + '.' + (st.past ? ' Then agree a new end date with your guide and enter it here. The date your committee approved stays as it is in your protocol.' : ''); }   /* a planned end that has gone by is said even when the log is too thin for a pace */
    else if (!st.finish) { v = ['a', 'Nothing logged yet']; msg = 'Log your first week to see a projection.'; }
    else if (st.past) { v = ['r', 'Past the planned end']; msg = 'The planned end, ' + D.fmt(st.e) + ', has passed with ' + st.left + ' still to go. At ' + st.rate.toFixed(1) + ' a week you would finish on ' + D.fmt(st.finish) + '. No weekly target is given for a date that has gone by: agree a new end date with your guide and enter it here. The date your committee approved stays as it is in your protocol.'; }
    else if (st.e && st.finish > st.e) { v = ['r', 'Behind plan']; msg = 'At ' + st.rate.toFixed(1) + ' a week you finish on ' + D.fmt(st.finish) + ', ' + gone53(D.days(st.e, st.finish)) + 'after your planned end. To finish by ' + D.fmt(st.e) + ' you need ' + st.need.toFixed(1) + ' a week.'; }
    else if (!st.e) { v = ['a', 'No planned end set']; msg = 'At ' + st.rate.toFixed(1) + ' a week you would reach the target on ' + D.fmt(st.finish) + '. No planned end is set, so this page cannot say whether that is in time: enter the date your protocol gives.'; }   /* 0.50: no verdict without a date to judge against */
    else { v = ['g', 'On track']; msg = 'At ' + st.rate.toFixed(1) + ' a week you finish on ' + D.fmt(st.finish) + (D.days(st.finish, st.e) === 0 ? ', ' + gone53(0) + '.' : ', ' + gone53(D.days(st.finish, st.e)) + 'before your planned end.'); }
    $('rOut').innerHTML = kind49(st) + '<div class="big">' + st.cum + ' <small>of ' + st.target + ' ' + noun45() + '</small></div><div class="meter" style="margin:10px 0"><i style="width:' + Math.min(100, Math.round(st.cum / st.target * 100)) + '%"></i></div><p class="verdict ' + v[0] + '">' + v[1] + '</p><p style="margin:0">' + D.esc(msg) + '</p>' +
      (r.tWas && r.tWas.length ? '<p class="small muted" id="rTWas" style="margin:8px 0 0">The planned number was changed from ' + D.esc(String(r.tWas[r.tWas.length - 1].from)) + ' to ' + D.esc(String(r.tWas[r.tWas.length - 1].to)) + ' on ' + D.esc(D.fmt(D.parseD(r.tWas[r.tWas.length - 1].d))) + ', marked here as agreed and approved. This page has not checked that.</p>' : '') +
      '<p class="small muted" style="margin:8px 0 0">A week here is the seven days that end on the date you enter. Worked out from ' + st.n + (st.n === 1 ? ' entry' : ' entries') + (st.n ? ', the last for the week ending ' + D.esc(D.fmt(st.last)) : '') + '.' + ((st.thin || !st.cum) ? ' No pace is worked out from this.' : ' The pace is ' + st.counted + ' ' + noun45() + ' over ' + (Math.round(st.over * 10) / 10) + (st.over === 1 ? ' week' : ' weeks') + ' (' + st.basis + ').') + (st.gap ? ' ' + st.gap + (st.gap === 1 ? ' of the last four weeks has no entry and is' : ' of the last four weeks have no entry and are') + ' left out of the pace, not counted as zero.' : '') + (st.slots ? ' <span id="rWeeks53">From ' + D.esc(D.fmt(st.s)) + ' to ' + D.esc(D.fmt(st.cut)) + (st.slots === 1 ? ' is one full week' : ' there are ' + st.slots + ' full weeks') + (st.miss ? ', and ' + st.miss + (st.slots === 1 ? ' has' : st.miss === 1 ? ' of them has' : ' of them have') + ' no entry' : ', and each has an entry') + '. The week now running is counted when it has ended.</span>' : ' The first week has not ended yet.') + ' A week with no entry is read as not recorded, not as zero: enter 0 for a week ' + D.esc(zero50()) + '.' + (st.doubt ? ' ' + st.doubt + (st.doubt === 1 ? ' entry is' : ' entries are') + ' not counted: see the log.' : '') + ' An estimate to take to your guide.</p>';
    drawRec();
  }
  function drawRec() {
    const s = $('rSvg'); const W = s.clientWidth, H = s.clientHeight; if (!W || !H) return;
    const st = recStats(); if (!st || st.bad || st.badT || st.badK) { s.innerHTML = '<text x="' + W / 2 + '" y="' + H / 2 + '" text-anchor="middle">' + (st ? (st.badK ? 'Say what is counted to draw the chart' : st.badT ? 'Correct the target to draw the chart' : 'Correct the dates to draw the chart') : 'Set a target and start date to draw the chart') + '</text>'; return; }
    const m = { l: 44, r: 18, t: 18, b: 34 };
    const x0 = st.s.getTime(); let x1 = Math.max((st.e || st.last).getTime(), st.last.getTime(), D.today().getTime());
    if (st.finish && st.finish.getTime() > x1) x1 = Math.min(st.finish.getTime(), x0 + (x1 - x0) * 2.2);
    x1 += (x1 - x0) * 0.03 + 86400000;
    const ymax = Math.max(st.target, st.cum) * 1.08;
    const X = (t) => m.l + (t - x0) / (x1 - x0) * (W - m.l - m.r), Y = (c) => H - m.b - c / ymax * (H - m.t - m.b);
    let g = '';
    [0, 0.25, 0.5, 0.75, 1].forEach((f) => { const c = Math.round(st.target * f); g += '<line x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(c) + '" y2="' + Y(c) + '" stroke="var(--line)" stroke-width="1"/><text x="' + (m.l - 8) + '" y="' + (Y(c) + 4) + '" text-anchor="end">' + c + '</text>'; });
    const months = []; let d = new Date(st.s.getFullYear(), st.s.getMonth() + 1, 1);
    while (d.getTime() < x1) { months.push(new Date(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); }
    const step = Math.max(1, Math.ceil(months.length / Math.max(2, Math.floor((W - 80) / (W < 520 ? 70 : 64)))));
    months.forEach((mm, i) => { if (i % step) return; const x = X(mm.getTime()); g += '<line x1="' + x + '" x2="' + x + '" y1="' + (H - m.b) + '" y2="' + (H - m.b + 5) + '" stroke="var(--muted)"/><text x="' + x + '" y="' + (H - m.b + 20) + '" text-anchor="middle">' + D.esc(D.fmtM(mm)) + '</text>'; });
    if (st.e) g += '<line x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(st.e.getTime()) + '" y2="' + Y(st.target) + '" stroke="var(--plan2)" stroke-width="2.5" stroke-dasharray="7 6"/><text x="' + Math.min(X(st.e.getTime()), W - m.r - 4) + '" y="' + (Y(st.target) - 8) + '" text-anchor="end" fill="var(--plan2)">Plan</text>';
    const tx = X(D.today().getTime()); if (tx > m.l && tx < W - m.r) g += '<line x1="' + tx + '" x2="' + tx + '" y1="' + m.t + '" y2="' + (H - m.b) + '" stroke="var(--muted)" stroke-dasharray="2 4"/><text x="' + (tx + 4) + '" y="' + (m.t + 12) + '">Today</text>';
    const pts = [{ d: st.s, c: 0 }].concat(st.pts);
    g += '<polyline fill="none" stroke="var(--accent)" stroke-width="3" points="' + pts.map((p) => X(p.d.getTime()).toFixed(1) + ',' + Y(p.c).toFixed(1)).join(' ') + '"/>';
    st.pts.forEach((p) => { g += '<circle cx="' + X(p.d.getTime()).toFixed(1) + '" cy="' + Y(p.c).toFixed(1) + '" r="3.5" fill="var(--accent)"/>'; });
    if (st.finish && st.left > 0) {
      const fx = Math.min(X(st.finish.getTime()), W - m.r), fy = st.finish.getTime() <= x1 ? Y(st.target) : Y(st.cum + (st.target - st.cum) * ((x1 - st.last.getTime()) / (st.finish.getTime() - st.last.getTime())));
      g += '<line x1="' + X(st.last.getTime()) + '" y1="' + Y(st.cum) + '" x2="' + fx + '" y2="' + fy + '" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 5" opacity=".8"/>';
      g += '<text x="' + Math.max(m.l + 4, X(st.last.getTime()) + 6) + '" y="' + (Y(st.cum) + 18) + '" fill="var(--accent)">At this pace</text>';
    }
    s.innerHTML = g;
  }

  /* ---------- which test ---------- */
  const TQ = {
    goal: ['What does this objective do?', [['compare', 'Compare groups'], ['relate', 'Relate two measures'], ['predict', 'Predict an outcome from several factors'], ['agree', 'Agreement between raters or methods'], ['accuracy', 'Accuracy of a screening tool'], ['alpha', 'Reliability of a scale'], ['describe', 'Describe one group']]],
    outcome: ['What kind of outcome?', [['normal', 'Numbers, roughly normal'], ['skewed', 'Numbers that are skewed, or ordinal scores'], ['cat', 'Categories, such as yes or no'], ['time', 'Time until an event']]],
    groups: ['How many groups?', [['two', 'Two'], ['more', 'Three or more']]],
    paired: ['Are the groups the same people measured again, or matched?', [['ind', 'No, different people'], ['pair', 'Yes, paired or repeated']]],
    rel: ['What are the two measures?', [['nn', 'Both numbers, roughly normal'], ['ss', 'Skewed numbers or ordinal scores'], ['cc', 'Both categories'], ['bc', 'One yes or no, one number']]],
    pred: ['What is the outcome?', [['cont', 'A number'], ['bin', 'Yes or no'], ['count', 'A count, such as number of admissions'], ['time', 'Time until an event']]],
    agr: ['What is being rated?', [['cat2', 'Categories, two raters'], ['catm', 'Categories, three or more raters'], ['cont', 'A number or score']]],
    /* 0.34: reliability is three different questions, and a screening study either tests a cut-off that was fixed beforehand or looks for one */
    rely: ['Which kind of reliability?', [['ic', 'Do the items of one scale hang together? (internal consistency)'], ['tr', 'Does the score stay the same when nothing has changed? (test-retest)'], ['ir', 'Do two raters give the same rating? (inter-rater)']]],
    acc: ['Is the cut-off fixed before you collect data?', [['fixed', 'Yes: a published or prespecified cut-off'], ['explore', 'No: I am looking for the best cut-off'], ['binary', 'The test only reads positive or negative']]]
  };
  const TR = {
    'compare-normal-two-ind': ['Independent samples t-test (Welch\'s version if the variances differ)', 'Mean (SD) for each group, the mean difference with its 95% CI, p value and Cohen\'s d.', 'Each group roughly normal: histogram or Q-Q plot.'],
    'compare-normal-two-pair': ['Paired t-test', 'Mean of the differences with its 95% CI and p value.', 'The differences roughly normal.'],
    'compare-normal-more-ind': ['One-way ANOVA, with post hoc tests such as Tukey\'s if significant', 'Means (SD), F, degrees of freedom, p and eta squared.', 'Roughly normal groups with similar variances (Levene\'s test).'],
    'compare-normal-more-pair': ['Repeated-measures ANOVA, or a mixed model if some data are missing', 'Means (SD) at each time, F, p and effect size.', 'Sphericity (Mauchly\'s test); use the Greenhouse-Geisser correction if violated.'],
    'compare-skewed-two-ind': ['Mann-Whitney U test', 'Median (IQR) for each group, U, p and effect size r.', 'Independent observations; similar shapes if you want to talk about medians.'],
    'compare-skewed-two-pair': ['Wilcoxon signed-rank test', 'Median (IQR) of the differences and p.', 'Paired observations.'],
    'compare-skewed-more-ind': ['Kruskal-Wallis test, with Dunn\'s post hoc test if significant', 'Medians (IQR), H, degrees of freedom and p.', 'Independent groups.'],
    'compare-skewed-more-pair': ['Friedman test', 'Medians (IQR) at each time, chi-square, p.', 'The same people at each time.'],
    'compare-cat-two-ind': ['Chi-square test; Fisher\'s exact test when expected counts are small', 'n (%), chi-square, df, p, and the odds ratio or risk ratio with 95% CI for a 2 by 2 table.', 'Expected counts: use Fisher\'s if more than 20% of cells are below 5 or any is below 1.'],
    'compare-cat-more-ind': ['Chi-square test of independence (Fisher-Freeman-Halton for small counts)', 'n (%), chi-square, df, p and Cramer\'s V.', 'Expected counts, as for the 2 by 2 case.'],
    'compare-cat-two-pair': ['McNemar\'s test', 'The discordant pairs and p.', 'Paired yes or no outcomes.'],
    'compare-cat-more-pair': ['Cochran\'s Q test', 'Proportions at each time and p.', 'Yes or no outcomes in the same people.'],
    'compare-time': ['Kaplan-Meier curves with the log-rank test; Cox regression to adjust', 'Median time to event and the hazard ratio with 95% CI.', 'Proportional hazards for Cox regression.'],
    'relate-nn': ['Pearson correlation', 'r with 95% CI and p, with a scatter plot.', 'A straight-line relationship and no extreme outliers.'],
    'relate-ss': ['Spearman rank correlation', 'Spearman\'s rho with p.', 'A relationship that goes one way (monotonic).'],
    'relate-cc': ['Chi-square test, or Fisher\'s exact test for small counts', 'n (%), p, and the odds ratio or Cramer\'s V.', 'Expected counts.'],
    'relate-bc': ['Compare the number between the two groups: t-test, or Mann-Whitney if skewed', 'As for comparing two groups.', 'Normality of the number in each group.'],
    'predict-cont': ['Multiple linear regression', 'B with 95% CI, standardised beta, p, and R squared.', 'Residuals roughly normal, no strong collinearity (VIF), and roughly 10 to 20 participants per predictor.'],
    'predict-bin': ['Binary logistic regression', 'Adjusted odds ratios with 95% CI, and a goodness-of-fit test.', 'Roughly 10 events per predictor; no strong collinearity.'],
    'predict-count': ['Poisson regression, or negative binomial regression if the counts are overdispersed', 'Incidence rate ratios with 95% CI.', 'Compare the variance with the mean to check overdispersion.'],
    'predict-time': ['Cox proportional hazards regression', 'Hazard ratios with 95% CI.', 'Proportional hazards.'],
    'agree-cat2': ['Cohen\'s kappa (weighted kappa for ordered categories)', 'Kappa with 95% CI and the observed agreement.', 'Kappa falls when one category is very common; report raw agreement too.'],
    'agree-catm': ['Fleiss\' kappa', 'Kappa with 95% CI.', 'The same subjects rated by every rater.'],
    'agree-cont': ['Intraclass correlation coefficient, with a Bland-Altman plot', 'ICC with 95% CI, stating the model (for example two-way, absolute agreement).', 'Choose the ICC model before you look at the data.'],
    'accuracy-fixed': ['Sensitivity, specificity and predictive values at the cut-off you named beforehand', 'Each with 95% CI, with likelihood ratios and the 2 by 2 table. The area under the ROC curve can be added.', 'Write the cut-off and where it comes from in the protocol. A sound reference standard applied to everyone, read without knowing the screening result. Report with STARD.'],
    'accuracy-explore': ['A ROC curve, with sensitivity and specificity at each candidate cut-off', 'The area under the curve with 95% CI, the cut-off you chose and how you chose it (Youden\'s index is one way; a minimum sensitivity is another when a missed case costs more than a false alarm). Say plainly that the cut-off was chosen from these data.', 'A cut-off chosen in the same sample that tests it looks better than it is. Decide what each kind of error would cost before you choose, call the result exploratory, and plan how it will be checked in a new sample. Report with STARD.'],
    'accuracy-binary': ['Sensitivity, specificity, predictive values and likelihood ratios from the 2 by 2 table', 'Each with 95% CI. There is no ROC curve for a test with one fixed reading.', 'A sound reference standard applied to everyone. Predictive values depend on how common the condition is where you tested. Report with STARD.'],
    'alpha-ic': ['Cronbach\'s alpha (or McDonald\'s omega), with item-total correlations', 'Alpha with 95% CI; factor analysis if you are testing the scale\'s structure.', 'Alpha assumes the items measure one thing. It says nothing about stability over time or agreement between raters.'],
    'alpha-tr': ['Intraclass correlation coefficient for a score; kappa for categories', 'The coefficient with 95% CI, the ICC model, and the interval between the two administrations.', 'Choose an interval short enough that the condition has not changed and long enough that answers are not remembered. Say how you checked that nothing changed.'],
    'alpha-ir': ['Cohen\'s kappa for categories (weighted if ordered); intraclass correlation coefficient for a score', 'The coefficient with 95% CI and the raw agreement; for an ICC, the model.', 'Raters rate the same people independently, without seeing each other\'s ratings. Say how the raters were trained.'],
    'describe': ['Descriptive statistics', 'Mean (SD) for normal numbers, median (IQR) for skewed ones, n (%) for categories, and proportions with 95% CI.', 'Look at the distribution before choosing mean or median.']
  };
  let tState = { goal: null };
  function tRender() {
    const s = tState; const ask = ['goal'];
    if (s.goal === 'compare') { ask.push('outcome'); if (s.outcome && s.outcome !== 'time') { ask.push('groups'); if (s.groups) ask.push('paired'); } }
    if (s.goal === 'relate') ask.push('rel');
    if (s.goal === 'predict') ask.push('pred');
    if (s.goal === 'agree') ask.push('agr');
    if (s.goal === 'alpha') ask.push('rely');
    if (s.goal === 'accuracy') ask.push('acc');
    $('tQs').innerHTML = ask.map((k) => '<div><div style="font-weight:700;margin-bottom:6px">' + D.esc(TQ[k][0]) + '</div><div class="choice" data-q="' + k + '">' + TQ[k][1].map(([v, l]) => '<button type="button" class="small" data-v="' + v + '" aria-pressed="' + (s[k] === v) + '">' + D.esc(l) + '</button>').join('') + '</div></div>').join('');
    let key = null;
    if (s.goal === 'compare') { if (s.outcome === 'time') key = 'compare-time'; else if (s.outcome && s.groups && s.paired) key = 'compare-' + s.outcome + '-' + s.groups + '-' + s.paired; }
    else if (s.goal === 'relate' && s.rel) key = 'relate-' + s.rel;
    else if (s.goal === 'predict' && s.pred) key = 'predict-' + s.pred;
    else if (s.goal === 'agree' && s.agr) key = 'agree-' + s.agr;
    else if (s.goal === 'alpha' && s.rely) key = 'alpha-' + s.rely;
    else if (s.goal === 'accuracy' && s.acc) key = 'accuracy-' + s.acc;
    else if (s.goal === 'describe') key = s.goal;
    if (key) {
      const r = TR[key];
      $('tOut').innerHTML = r ? '<p class="small muted" style="margin:0">Suggested test</p><h3 style="margin:4px 0 10px">' + D.esc(r[0]) + '</h3><p><b>Report:</b> ' + D.esc(r[1]) + '</p><p><b>Check first:</b> ' + D.esc(r[2]) + '</p><p class="small muted">A starting point to take to your guide or a statistician, not a ruling.</p><button type="button" class="small" id="tReset">Reset</button>' : '<p class="verdict">Answer the questions to see a suggestion.</p>';
    } else $('tOut').innerHTML = '<p class="verdict">Answer the questions to see a suggestion.</p><p class="muted">Most theses use two or three of these. Write the test against each objective in your protocol.</p>';
    const b = $('tReset'); if (b) b.addEventListener('click', () => { tState = { goal: null }; tRender(); });
  }
  $('tQs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return; const q = b.parentElement.dataset.q;
    if (q === 'goal') tState = { goal: b.dataset.v }; else if (q === 'outcome') tState = { goal: tState.goal, outcome: b.dataset.v }; else if (q === 'groups') { tState.groups = b.dataset.v; delete tState.paired; } else tState[q] = b.dataset.v;
    tRender();
  });

  /* ---------- thesis to paper ---------- */
  const PSTEPS = ['Write the one sentence the paper exists to say', 'Pick two or three journals and read their instructions for authors', 'Download the reporting guideline checklist for your design', 'Cut each chapter to the paper\'s sections and word limits', 'Redo tables in the journal\'s style, three to five at most', 'Write the structured abstract last', 'Agree the author order with your guide', 'Check that no participant can be identified anywhere', 'Submit with a cover letter and note the manuscript number', 'Answer every reviewer comment, point by point'];
  function paperRender() {
    T.paper = T.paper || {};
    $('paperSteps').innerHTML = '<h4 style="margin-top:0">Ten steps</h4>' + PSTEPS.map((s, i) => '<label class="check"><input type="checkbox" data-ps="' + i + '"' + (T.paper[i] ? ' checked' : '') + '><span>' + D.esc(s) + '</span></label>').join('');
  }
  $('paperSteps').addEventListener('change', (e) => { const c = e.target.closest('[data-ps]'); if (!c) return; T.paper[c.dataset.ps] = c.checked ? 1 : 0; save(); });
  $('coverCopy').addEventListener('click', () => D.copy('Dear Editor,\n\nPlease consider our manuscript, "[title]", for publication as an original article in [journal].\n\nThis [design] study of [number] [participants] at [setting] found that [main finding in one sentence]. It adds [what is new, for example the first Indian data on this question], which will interest your readers because [reason].\n\n[Keep each of the six statements below only if it is true of this study, and change it to what happened. Delete these square brackets, and this line, before you send.]\n\n[Ethics: The study was approved by the Institutional Ethics Committee of [institution] (reference [number], dated [date]).]\n[Consent: say what was done. For example: each participant gave written informed consent / assent was taken with a guardian\u2019s consent / the committee granted a waiver of consent for a review of records.]\n[Reporting: The manuscript follows the [STROBE/CONSORT/STARD] guideline, and the completed checklist is attached.]\n[Earlier versions: The work has not been published and is not under consideration elsewhere. Name any preprint, thesis copy in a repository or conference abstract.]\n[Authors: All authors meet the ICMJE criteria and have approved this version.]\n[Interests and funding: state each author\u2019s conflicts of interest and the source of funding, or say that there are none.]\n\nThank you for considering it.\n\nYours sincerely,\n[Name], [designation], [institution]\n[email]'));

  /* ---------- thesis clinic form ---------- */
  const AREAS = ['The research question is clear and answerable', 'The design fits the question', 'The sample size is justified and achievable in time', 'The tools are valid for this population and language', 'Consent, capacity and risk are addressed', 'The analysis plan matches each objective', 'The timeline meets the thesis deadline'];
  const CK = D.store.get('clinic', {}) || {};
  function ckInit() {
    $('ckRows').innerHTML = AREAS.map((a, i) => '<tr><td data-l="Area">' + D.esc(a) + '</td><td data-l="Rating"><select data-ck="r' + i + '" aria-label="Rating: ' + D.esc(a) + '"><option value=""></option><option>Ready</option><option>Needs work</option><option>Major problem</option></select></td><td data-l="Comment"><input data-ck="c' + i + '" aria-label="Comment: ' + D.esc(a) + '"></td></tr>').join('');
    ['ckRes', 'ckCol', 'ckRev', 'ckDate', 'ckTitle', 'ckAsk', 'ckGood', 'ckOne'].forEach((id) => { $(id).value = CK[id] || ''; });
    document.querySelectorAll('[data-ck]').forEach((el) => { el.value = CK[el.dataset.ck] || ''; });
    if (!$('ckDate').value) $('ckDate').value = D.iso(D.today());
    $('clinicForm').addEventListener('input', (e) => { const el = e.target; const k = el.dataset.ck || el.id; if (!k) return; CK[k] = el.value; D.store.set('clinic', CK); });
    $('ckCopy').addEventListener('click', () => D.copy(ckText()));
    $('ckWord').addEventListener('click', () => {
      const blocks = [{ h: 1, t: 'Thesis Clinic feedback' }, { kv: ['Resident', CK.ckRes || ''] }, { kv: ['College', CK.ckCol || ''] }, { kv: ['Reviewer', CK.ckRev || ''] }, { kv: ['Date', CK.ckDate ? D.fmt(D.parseD(CK.ckDate)) : ''] }, { kv: ['Thesis', CK.ckTitle || ''] }, { kv: ['Help asked for', CK.ckAsk || ''] }, { h: 2, t: 'Ratings' }];
      AREAS.forEach((a, i) => blocks.push({ li: a + ': ' + (CK['r' + i] || 'not rated') + (CK['c' + i] ? '. ' + CK['c' + i] : '') }));
      blocks.push({ h: 2, t: 'What is working well' }, { p: CK.ckGood || '' }, { h: 2, t: 'One change to make before next month' }, { p: CK.ckOne || '' });
      D.saveFile('Thesis Clinic feedback.docx', D.docx(blocks));
    });
    $('ckClear').addEventListener('click', async () => {
      if (!(await D.confirmBox('Clear the form?', 'This empties the feedback form on this device.', 'Clear'))) return;
      Object.keys(CK).forEach((k) => delete CK[k]); D.store.set('clinic', CK);
      $('clinicForm').querySelectorAll('input,select,textarea').forEach((el) => { el.value = ''; }); $('ckDate').value = D.iso(D.today());
    });
  }
  function ckText() {
    return ['Thesis Clinic feedback', 'Resident: ' + (CK.ckRes || ''), 'College: ' + (CK.ckCol || ''), 'Reviewer: ' + (CK.ckRev || ''), 'Date: ' + (CK.ckDate ? D.fmt(D.parseD(CK.ckDate)) : ''), 'Thesis: ' + (CK.ckTitle || ''), 'Help asked for: ' + (CK.ckAsk || ''), '']
      .concat(AREAS.map((a, i) => '- ' + a + ': ' + (CK['r' + i] || 'not rated') + (CK['c' + i] ? '. ' + CK['c' + i] : '')))
      .concat(['', 'Working well: ' + (CK.ckGood || ''), '', 'One change before next month: ' + (CK.ckOne || '')]).join('\n');
  }

  /* ---------- start ---------- */
  $('startOwn').addEventListener('click', async () => {
    if (!(await D.confirmBox('Start your own thesis?', 'This clears the example and gives you an empty navigator.', 'Start'))) return;
    T = blank(); isExample = false; sel = 0; save(); location.hash = ''; location.reload();
  });
  $('exBar').hidden = !isExample;
  renderRoute(); renderStage(); initFeas(); ssInit(); protoInit(); iecRender(); recInit(); tRender(); paperRender(); ckInit();
  D.tabs($('tabs'), (h) => { if (h === 'recruitment') setTimeout(drawRec, 30); });
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['thesis.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
