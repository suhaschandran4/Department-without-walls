/* Case Studio, part 2: reasoning cases, phenomenology lab, case check, therapy case formulations */
{
  const D = window.DWW, $ = (id) => document.getElementById(id);

  /* ====================== reasoning cases ====================== */
  const RC = window.DWW_CLIN.RC;
  let RD = D.store.get('reasoning', null) || {};
  let rc = null, rs = 0, checked = false, tally = [0, 0];
  /* 0.50: a stage has essential steps (the fourth value of an option). A stage in which one was left out is not counted, says which and why,
     and can be tried again. The options are shown in a new order each time, so that position teaches nothing. */
  let stage50 = [], first50 = [];
  const shuffle50 = (n) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  function rList() {
    $('rcOut').innerHTML = '<div class="grid3">' + RC.map((c) => '<div class="panel"><div class="small muted">' + (RD[c.id] ? 'Done ' + D.esc(D.fmt(D.parseD(RD[c.id]))) : c.stages.length + ' stages') + '</div><h3 style="margin:4px 0 6px">' + D.esc(c.t) + '</h3><p>' + D.esc(c.intro) + '</p><button type="button" class="' + (RD[c.id] ? '' : 'primary') + '" data-rc="' + c.id + '">' + (RD[c.id] ? 'Work through it again' : 'Start') + '</button></div>').join('') + '</div>';
  }
  function rStage() {
    const st = rc.stages[rs];
    $('rcOut').innerHTML = '<div class="panel rcase"><div class="small muted">' + D.esc(rc.t) + ' · stage ' + (rs + 1) + ' of ' + rc.stages.length + '</div>' +
      (rs === 0 ? '<p class="rinfo">' + D.esc(rc.intro) + '</p>' : '') + (st.info ? '<p class="rinfo">' + D.esc(st.info) + '</p>' : '') +
      '<h3 style="margin:12px 0 4px">' + D.esc(st.q) + '</h3><p class="small muted" style="margin:0 0 8px">Choose the ' + ['', 'one', 'two', 'three'][st.pick] + ' best.</p>' +
      '<div class="ropts">' + shuffle50(st.opts.length).map((i) => { const o = st.opts[i]; return '<label class="ropt" id="ro' + i + '"><input type="checkbox" data-ro="' + i + '"><span><span class="rt">' + D.esc(o[0]) + '</span><span class="rfb" hidden></span></span></label>'; }).join('') + '</div>' +
      '<p class="small" id="rMsg" aria-live="polite" style="min-height:1.4em;margin:10px 0 6px"></p>' +
      '<div class="row"><button type="button" class="primary" id="rCheck">Check my choices</button><button type="button" id="rQuit">Leave the case</button></div></div>';
    checked = false;
  }
  function rEnd() {
    tally = [stage50.reduce((a, x) => a + (x && !x.miss.length ? x.good : 0), 0), rc.stages.reduce((a, x) => a + x.pick, 0)];
    const left50 = first50.reduce((a, x) => a.concat(x || []), []), now50 = stage50.reduce((a, x) => a.concat(x ? x.miss : []), []);
    const wrong50 = stage50.reduce((a, x) => a.concat(x && x.bad ? x.bad : []), []);
    if (!now50.length && !wrong50.length) { RD[rc.id] = D.iso(D.today()); D.store.set('reasoning', RD); }
    const miss50 = left50.length ? '<p class="note warn" id="rMissed" style="margin:8px 0"><b>' + (now50.length ? 'An essential step was left out.' : 'An essential step was left out at the first attempt.') + '</b> ' + left50.map((o) => '\u201c' + D.esc(o[0]) + '\u201d').join('; ') + '. ' + (now50.length ? 'A plan without it is not safe, however many other good steps it has. That stage is not counted, and this case is not marked as done.' : 'You put it right on the second try. It is the step to carry away from this case.') + '</p>' : '';
    $('rcOut').innerHTML = '<div class="panel rcase"><div class="small muted">' + D.esc(rc.t) + '</div><h3 style="margin:6px 0">What this case teaches</h3>' + miss50 + (wrong50.length ? '<p class="note warn" id="rWrong" style="margin:8px 0"><b>' + (wrong50.length === 1 ? 'One step you chose is marked \u201cNot this\u201d.' : wrong50.length + ' steps you chose are marked \u201cNot this\u201d.') + '</b> ' + wrong50.map((o) => '\u201c' + D.esc(o[0]) + '\u201d: ' + D.esc(o[2])).join(' ') + ' The score beside it does not cancel that, and this case is not marked as done. Work through it again.</p>' : '') + '<p>You chose ' + tally[0] + ' of the ' + tally[1] + ' best steps' + (now50.length ? ', with one stage not counted' : '') + '.</p><ul>' + rc.lesson.map((l) => '<li>' + D.esc(l) + '</li>').join('') + '</ul>' +
      '<p class="small muted">The thinking error here: ' + D.esc(rc.bias.toLowerCase()) + '. Check the clinical detail against a standard textbook and your unit\'s protocols.</p><div class="row"><button type="button" class="primary" id="rBack">Back to the cases</button></div>' + D.stamp('rc.' + rc.id, 'Reasoning case: ' + rc.t) + '</div>';
  }
  $('rcOut').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rc]'); if (b) { rc = RC.find((c) => c.id === b.dataset.rc); rs = 0; tally = [0, 0]; stage50 = []; first50 = []; rStage(); $('rcOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (e.target.id === 'rQuit' || e.target.id === 'rBack') { rc = null; rList(); return; }
    if (e.target.id === 'rRetry') { rStage(); $('rcOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (e.target.id === 'rCheck') {
      const st = rc.stages[rs];
      if (checked) { rs++; if (rs >= rc.stages.length) rEnd(); else { rStage(); $('rcOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
      const picks = Array.from(document.querySelectorAll('[data-ro]:checked')).map((x) => +x.dataset.ro);
      if (picks.length !== st.pick) { $('rMsg').textContent = 'Choose ' + ['', 'one', 'two', 'three'][st.pick] + ' before you check.'; return; }
      let good = 0; const miss = [];
      st.opts.forEach((o, i) => { const el = $('ro' + i), on = picks.indexOf(i) >= 0; el.classList.add(o[1] ? 'good' : 'poor'); if (on) el.classList.add('picked'); if (on && o[1]) good++; if (o[3] && !on) { miss.push(o); el.classList.add('missed50'); } const fb = el.querySelector('.rfb'); fb.hidden = false; fb.textContent = (o[1] ? (o[3] ? (on ? 'Essential, and you chose it. ' : 'Essential, and not chosen. ') : 'A good step. ') : 'Not this. ') + o[2]; el.querySelector('input').disabled = true; });
      const bad50 = picks.filter((i) => !st.opts[i][1]).map((i) => st.opts[i]);
      stage50[rs] = { good: good, miss: miss, bad: bad50 }; if (first50[rs] === undefined) first50[rs] = miss.slice();
      if (miss.length) { $('rMsg').innerHTML = '<b>An essential step is missing:</b> ' + miss.map((o) => '\u201c' + D.esc(o[0]) + '\u201d').join(' and ') + '. Whatever else is in it, the plan is not safe without ' + (miss.length > 1 ? 'them' : 'it') + ', so this stage is not counted. Read the notes, then try the stage again. <button type="button" class="small" id="rRetry">Try this stage again</button>'; }
      else if (bad50.length) { $('rMsg').innerHTML = 'You chose ' + good + ' of the ' + st.pick + ' best. <b>' + (bad50.length === 1 ? 'One step you chose is' : bad50.length + ' steps you chose are') + ' marked \u201cNot this\u201d:</b> read the note on ' + (bad50.length === 1 ? 'it' : 'each') + ' before you go on. <button type="button" class="small" id="rRetry">Try this stage again</button>'; }
      else $('rMsg').textContent = 'You chose ' + good + ' of the ' + st.pick + ' best. Read the notes on each option.';
      $('rCheck').textContent = rs + 1 < rc.stages.length ? 'Next stage' : 'What this case teaches'; checked = true;
    }
  });

  /* ====================== phenomenology lab ====================== */
  const PH = window.DWW_CLIN.PH;
  D.EXTRA_INDEX = (D.EXTRA_INDEX || []).concat(PH.map((p) => [p.a + ' or ' + p.b.toLowerCase() + '?', 'cases.html#phenomenology', 'Phenomenology', '']));
  let phI = 0, phQ = null;
  { const qp = /^#phenomenology:/.test(location.hash) ? D.hashArg() : ''; if (qp !== '' && PH[+qp]) phI = +qp; }
  function phRender() {
    $('phList').innerHTML = PH.map((p, i) => '<button type="button" data-ph="' + i + '" aria-pressed="' + (i === phI) + '">' + D.esc(p.a) + ' or ' + D.esc(p.b.toLowerCase()) + '</button>').join('');
    const p = PH[phI];
    $('phOut').innerHTML = (D.rvLine ? D.rvLine('ph', 'The definitions follow standard texts; the test items are fictional.') : '') + '<div class="grid2"><div class="panel phA"><h3 style="margin-top:0">' + D.esc(p.a) + '</h3><p style="margin:0">' + D.esc(p.da) + '</p></div><div class="panel phB"><h3 style="margin-top:0">' + D.esc(p.b) + '</h3><p style="margin:0">' + D.esc(p.db) + '</p></div></div>' +
      '<div class="grid2" style="margin-top:14px"><div class="panel"><h3 style="margin-top:0">How to tell them apart</h3><ul>' + p.tell.map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ul></div><div class="panel"><h3 style="margin-top:0">At the bedside</h3><ul>' + p.ask.map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ul></div></div>' +
      (p.lim ? '<div class="panel limits" style="margin-top:14px"><h3 style="margin-top:0">Where this distinction stops working</h3><ul>' + p.lim.map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ul><p class="small muted" style="margin-bottom:0">Source: ' + D.esc(p.limsrc) + '. Read in abstract only.</p></div>' : '') +
      '<div class="panel" style="margin-top:14px"><h3 style="margin-top:0">Which is it?</h3><div id="phTest"></div></div>' + D.stamp('ph', 'Phenomenology: ' + p.a + ' or ' + p.b.toLowerCase());
    phQ = 0; phItem();
  }
  function phItem() {
    const p = PH[phI]; const it = p.items[phQ];
    if (!it) { $('phTest').innerHTML = '<p>That is all for this pair. <button type="button" class="small" id="phNextPair">Next pair</button></p>'; return; }
    $('phTest').innerHTML = '<p class="phq">' + D.esc(it[0]) + '</p><div class="row"><button type="button" data-pa="a">' + D.esc(p.a) + '</button><button type="button" data-pa="b">' + D.esc(p.b) + '</button><button type="button" data-pa="n">Neither</button></div><p id="phFb" aria-live="polite" style="min-height:1.5em;margin:10px 0 0"></p>';
  }
  $('phList').addEventListener('click', (e) => { const b = e.target.closest('[data-ph]'); if (!b) return; phI = +b.dataset.ph; phRender(); });
  $('phOut').addEventListener('click', (e) => {
    if (e.target.id === 'phNextPair') { phI = (phI + 1) % PH.length; phRender(); $('phList').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
    if (e.target.id === 'phNext') { phQ++; phItem(); return; }
    const b = e.target.closest('[data-pa]'); if (!b) return;
    const p = PH[phI], it = p.items[phQ]; const right = b.dataset.pa === it[1];
    const name = it[1] === 'a' ? p.a : it[1] === 'b' ? p.b : 'Neither';
    $('phFb').innerHTML = '<b>' + (right ? 'Yes. ' : 'Not quite. ') + D.esc(name) + '.</b> ' + D.esc(it[2]) + ' <button type="button" class="small" id="phNext">Next</button>';
    document.querySelectorAll('[data-pa]').forEach((x) => { x.disabled = true; if (x.dataset.pa === it[1]) x.classList.add('primary'); });
  });

  /* ====================== check my case ====================== */
  $('cCheck').addEventListener('click', () => {
    const v = (id) => ((document.getElementById(id) || {}).value || '').trim();
    const NAMES = { id: 'Socio-demographic details', inf: 'Informants', cc: 'Presenting complaints', hopi: 'History of presenting illness', tx: 'Treatment history', past: 'Past history', fam: 'Family history', pers: 'Personal history', pmp: 'Premorbid personality', pe: 'Physical examination', mse: 'Mental status examination', ds: 'Diagnostic summary', inv: 'Investigations' };
    const miss = [], tips = [], ok = [];
    Object.keys(NAMES).forEach((k) => { if (!v('cs_' + k)) miss.push(NAMES[k]); });
    const all = Object.keys(NAMES).map((k) => v('cs_' + k)).join('\n'), mse = v('cs_mse'), hopi = v('cs_hopi');
    const need = (cond, good, tip) => { if (cond) ok.push(good); else tips.push(tip); };
    /* 0.50: "not assessed", "unknown" and "pending" are gaps, and a word found beside them is not a finding */
    const NEG50 = /\b(not (yet )?(assessed|examined|done|asked|elicited|tested|checked|known)|unknown|pending|to be (done|assessed|asked)|deferr?(ed)?|could not be (assessed|examined|elicited))\b/i;
    const FN50 = { f_intro: 'Formulation: opening', f_dd: 'Formulation: differential diagnosis', f_mgmt: 'Formulation: management', f_prog: 'Formulation: prognosis' };
    const gaps50 = Object.keys(NAMES).filter((k) => NEG50.test(v('cs_' + k))).map((k) => NAMES[k]).concat(Object.keys(FN50).filter((k) => NEG50.test(v(k))).map((k) => FN50[k]));
    const said50 = (rx) => all.split(/[\n.;]+/).some((s) => rx.test(s) && !NEG50.test(s));
    if (mse) {
      const heads = [['Consciousness', /conscious|alert|sensorium/i], ['Appearance and behaviour', /appearance|behaviour|rapport/i], ['Attention and orientation', /attention|orient/i], ['Memory', /memory/i], ['Speech', /speech/i], ['Thought', /thought/i], ['Mood', /mood/i], ['Affect', /affect/i], ['Perception', /percept|hallucinat/i], ['Insight', /insight/i]];
      const gone = heads.filter(([, rx]) => !rx.test(mse)).map(([n]) => n);
      need(!gone.length, 'The mental status examination has all the consensus headings.', 'Mental status examination: nothing found on ' + gone.join(', ').toLowerCase() + '.');
      need(/["“][^"”]{3,}["”]/.test(mse), 'The MSE has words in quotation marks.', 'MSE: add the patient\'s own words in quotation marks, then your interpretation.');
      need(/date|time|am\b|pm\b|language/i.test(mse), 'The MSE has a word for the date, the time or the language. Check that all three are there.', 'MSE: record the date, time and language used.');
    }
    if (all.length > 200) {
      need(said50(/suicid|self-harm|self harm|harm to/i), 'Risk of suicide or self-harm is mentioned.', /suicid|self-harm|self harm|harm to/i.test(all) ? 'Suicide or self-harm is mentioned only as not assessed. Assess it, or say why it could not be done and who will do it.' : 'No mention of suicide or self-harm. State the risk, even when there is none.');
      need(said50(/alcohol|tobacco|cannabis|substance|cigarette/i), 'Substance use is mentioned.', /alcohol|tobacco|cannabis|substance|cigarette/i.test(all) ? 'Substance use is mentioned only as not assessed. Ask, or say why it could not be asked.' : 'No mention of substance use. Record it, even if absent.');
      need(/reliab|adequate/i.test(v('cs_inf')), 'Informant reliability is judged.', 'Informants: judge reliability and adequacy.');
      need(/\bno (history|period|fever|seizure|head injury)|negative history|denies|nil\b/i.test(hopi + v('cs_past')), 'Negative history is recorded.', 'Add the negative history that rules out your main differentials.');
      need(/onset|course/i.test(v('cs_cc') + hopi), 'Onset and course are stated.', 'State the onset and the course.');
      need(/dose|mg|adher|response|no (psychiatric )?treatment/i.test(v('cs_tx')), 'The treatment history has doses, adherence or response.', 'Treatment history: give the dose, duration, adherence and response for each drug, or say there was none.');
    }
    const f = { intro: v('f_intro'), dd: v('f_dd'), mgmt: v('f_mgmt'), prog: v('f_prog') };
    if (f.intro || f.dd || f.mgmt) {
      need(/for:|against|because|in favour/i.test(f.dd), 'Differentials come with points for and against.', 'Formulation: give points for and against each differential.');
      need(/we will/i.test(f.mgmt), 'The management plan is written as "We will...".', 'Management: write each step as "We will...".');
      need(/\([^)]*(guideline|CPG|NICE|Maudsley|IPS|MHCA|Act)[^)]*\)/i.test(f.mgmt) && !/\((no|without)\b[^)]*\)/i.test(f.mgmt), 'A guideline or an Act is named in brackets.', 'Management: name the guideline for each step in brackets.');
      need(!!f.prog, 'Prognosis is given.', 'Formulation: add the prognosis, with good and poor factors.');
    } else tips.push('The formulation is empty. Write it after the diagnostic summary.');
    D.modal('Check my case', '<p class="small" id="ccLimit50" style="margin:0 0 10px"><b>This check looks for words, not meaning.</b> It cannot tell whether a finding is right, whether a risk was assessed or whether the reasoning holds. Present the case to a teacher.</p>' + (gaps50.length ? '<h3 style="margin:0 0 4px">Marked as not assessed, unknown or pending</h3><p id="ccGaps50">' + D.esc(gaps50.join(', ')) + '. These are gaps to close, or to explain.</p>' : '') + (miss.length ? '<h3 style="margin:0 0 4px">Empty sections</h3><p>' + D.esc(miss.join(', ')) + '.</p>' : '') +
      (tips.length ? '<h3 style="margin:10px 0 4px">To improve</h3><ul>' + tips.map((t) => '<li>' + D.esc(t) + '</li>').join('') + '</ul>' : (gaps50.length ? '' : '<p><b>No missing words were found.</b> That is all this check can say.</p>')) +
      (ok.length ? '<details><summary>' + ok.length + ' word patterns found</summary><ul>' + ok.map((t) => '<li>' + D.esc(t) + '</li>').join('') + '</ul></details>' : '') +
      '');
  });

  /* ====================== therapy case formulations ====================== */
  const MODEL = {
    'CBT': 'The trigger; the thoughts, feelings, body sensations and behaviour that follow; what keeps the cycle going; the beliefs underneath and where they came from.',
    'Behaviour therapy': 'Antecedents, behaviour and consequences; what maintains the behaviour; the hierarchy you will use for exposure.',
    'Supportive psychotherapy': 'Current stresses; the person\'s strengths and usual ways of coping; supports; what you aim to strengthen.',
    'Interpersonal therapy': 'The problem area: grief, a role dispute, a role transition or interpersonal deficits; the link between mood and the event.',
    'Family therapy': 'Who is in the family; patterns of communication, roles and boundaries; how the family responds to the symptom.',
    'Motivational enhancement': 'The stage of change; reasons to change in the person\'s own words; ambivalence; importance and confidence.',
    'Psychodynamic psychotherapy': 'The core conflict; defences; patterns in relationships, including with you; links to early experience.',
    'Other': 'How the problem developed, what keeps it going, and what the therapy targets.'
  };
  let TC = D.store.get('therapyCases', null) || []; let tcCur = null;
  const TF = ['label', 'model', 'prob', 'form', 'goals', 'work', 'out', 'refl', 'sup', 'seen'];
  $('tc_model').innerHTML = Object.keys(MODEL).map((m) => '<option>' + D.esc(m) + '</option>').join('');
  function tcHint() { $('tcHint').textContent = MODEL[$('tc_model').value] || ''; }
  $('tc_model').addEventListener('change', tcHint);
  function tcFill(w) { tcCur = w ? w.id : null; TF.forEach((k) => { const el = $('tc_' + k); if (el) el.value = (w && w[k]) || (k === 'model' ? 'CBT' : ''); }); tcHint(); document.querySelectorAll('#tcForm textarea').forEach((t) => D.grow(t)); }
  function tcRead() { const w = { id: tcCur || ('w' + Date.now().toString(36)) }; TF.forEach((k) => { const el = $('tc_' + k); w[k] = el ? el.value.trim() : ''; }); return w; }
  function tcBlocks(w) {
    return [{ h: 2, t: w.label || 'Therapy case' }, { kv: ['Therapy', w.model] }, { kv: ['Supervisor', (w.sup || '') + (w.seen ? ', seen on ' + D.fmt(D.parseD(w.seen)) : '')] },
      { h: 3, t: 'Presenting problems' }, { p: w.prob || '' }, { h: 3, t: 'Formulation' }, { p: w.form || '' }, { h: 3, t: 'Goals' }, { p: w.goals || '' }, { h: 3, t: 'Sessions and what was done' }, { p: w.work || '' }, { h: 3, t: 'Outcome' }, { p: w.out || '' }, { h: 3, t: 'Reflection' }, { p: w.refl || '' }];
  }
  function tcList() {
    $('tcList').innerHTML = TC.length ? TC.map((w) => '<li><button type="button" class="small" data-tcopen="' + w.id + '">' + D.esc((w.label || 'Untitled') + ' · ' + w.model) + '</button><button type="button" class="small" data-tcdel="' + w.id + '">Delete</button></li>').join('') : '<li class="muted">None written yet. The IPS and IToP consensus on psychotherapy training (2025) asks for six to ten by the final exam. Your programme may set its own number.</li>';
    $('tcCases').innerHTML = Array.from(new Set((D.store.get('therapy', null) || []).map((x) => (x.kase || '').trim()).filter(Boolean))).map((c) => '<option value="' + D.esc(c) + '">').join('');
  }
  $('tcSave').addEventListener('click', () => {
    const w = tcRead(); if (!w.label) { D.toast('Add the case label'); $('tc_label').focus(); return; }
    if (/\b[6-9]\d{9}\b|\b(Mr|Mrs|Ms|Smt|Shri|Sri)\.?\s+[A-Z][a-z]{2,}/.test(w.label + ' ' + w.prob)) { D.toast('Remove names and phone numbers'); return; }
    tcCur = w.id; TC = TC.filter((x) => x.id !== w.id).concat([w]); D.store.set('therapyCases', TC); tcList(); if (D.tpRender) D.tpRender(); D.toast('Saved on this device');
  });
  $('tcNew').addEventListener('click', () => tcFill(null));
  $('tcWord').addEventListener('click', () => { const w = tcRead(); D.saveFile('Therapy case ' + (w.label || 'formulation').replace(/[^\w\s]/g, '').replace(/_+/g, ' ').trim() + '.docx', D.docx([{ h: 1, t: 'Psychotherapy case formulation' }].concat(tcBlocks(w)))); });
  $('tcAll').addEventListener('click', () => { if (!TC.length) { D.toast('Save a case first'); return; } const done50 = TC.filter((w) => (w.form || '').trim()), draft50 = TC.filter((w) => !(w.form || '').trim());   /* 0.50: a case file with no formulation in it is listed as a draft, not counted as a case */
    D.saveFile('Psychotherapy file.docx', D.docx([{ h: 1, t: 'Psychotherapy case formulations' }, { p: done50.length + ' case' + (done50.length === 1 ? '' : 's') + ' with a written formulation. De-identified. Written by the resident: a supervisor is named only where the resident entered one, and nothing here is a supervisor\'s confirmation. For the examiners, as the IPS and IToP consensus on psychotherapy training (2025) asks.' }].concat(...done50.map(tcBlocks)).concat(draft50.length ? [{ h: 2, t: 'Drafts without a formulation' }, { p: 'Not evidence of completed work: ' + draft50.map((w) => w.label || 'Untitled').join('; ') + '.' }] : []))); });
  $('tcList').addEventListener('click', async (e) => {
    const o = e.target.closest('[data-tcopen]'); if (o) { tcFill(TC.find((w) => w.id === o.dataset.tcopen)); $('tcForm').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const x = e.target.closest('[data-tcdel]'); if (x && await D.confirmBox('Delete this formulation?', 'It will be removed from this device.', 'Delete')) { TC = TC.filter((w) => w.id !== x.dataset.tcdel); D.store.set('therapyCases', TC); if (tcCur === x.dataset.tcdel) tcFill(null); tcList(); if (D.tpRender) D.tpRender(); }
  });

  rList(); phRender(); tcFill(null); tcList();
  function deepLink(first) {
    const qr = /^#reasoning:/.test(location.hash) ? D.hashArg() : ''; const c0 = qr && RC.find((c) => c.id === qr); if (c0) { rc = c0; rs = 0; tally = [0, 0]; rStage(); }
    if (!first) { const qp = /^#phenomenology:/.test(location.hash) ? D.hashArg() : ''; if (qp !== '' && PH[+qp]) { phI = +qp; phRender(); } }
  }
  deepLink(true); window.addEventListener('hashchange', () => deepLink(false));
  window.addEventListener('hashchange', () => { if (location.hash === '#therapy') { tcList(); document.querySelectorAll('#tcForm textarea').forEach((t) => D.grow(t)); } });
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['cases2.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
