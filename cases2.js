/* Case Studio, part 2: reasoning cases, phenomenology lab, case check, therapy case formulations */
{
  const D = window.DWW, $ = (id) => document.getElementById(id);

  /* ====================== reasoning cases ====================== */
  const RC = window.DWW_CLIN.RC;
  let RD = D.store.get('reasoning', null) || {};
  let rc = null, rs = 0, checked = false, tally = [0, 0];
  function rList() {
    $('rcOut').innerHTML = '<div class="grid3">' + RC.map((c) => '<div class="panel"><div class="small muted">' + (RD[c.id] ? 'Done ' + D.esc(D.fmt(D.parseD(RD[c.id]))) : c.stages.length + ' stages') + '</div><h3 style="margin:4px 0 6px">' + D.esc(c.t) + '</h3><p>' + D.esc(c.intro) + '</p><button type="button" class="' + (RD[c.id] ? '' : 'primary') + '" data-rc="' + c.id + '">' + (RD[c.id] ? 'Work through it again' : 'Start') + '</button></div>').join('') + '</div>';
  }
  function rStage() {
    const st = rc.stages[rs];
    $('rcOut').innerHTML = '<div class="panel rcase"><div class="small muted">' + D.esc(rc.t) + ' · stage ' + (rs + 1) + ' of ' + rc.stages.length + '</div>' +
      (rs === 0 ? '<p class="rinfo">' + D.esc(rc.intro) + '</p>' : '') + (st.info ? '<p class="rinfo">' + D.esc(st.info) + '</p>' : '') +
      '<h3 style="margin:12px 0 4px">' + D.esc(st.q) + '</h3><p class="small muted" style="margin:0 0 8px">Choose the ' + ['', 'one', 'two', 'three'][st.pick] + ' best.</p>' +
      '<div class="ropts">' + st.opts.map((o, i) => '<label class="ropt" id="ro' + i + '"><input type="checkbox" data-ro="' + i + '"><span><span class="rt">' + D.esc(o[0]) + '</span><span class="rfb" hidden></span></span></label>').join('') + '</div>' +
      '<p class="small" id="rMsg" aria-live="polite" style="min-height:1.4em;margin:10px 0 6px"></p>' +
      '<div class="row"><button type="button" class="primary" id="rCheck">Check my choices</button><button type="button" id="rQuit">Leave the case</button></div></div>';
    checked = false;
  }
  function rEnd() {
    RD[rc.id] = D.iso(D.today()); D.store.set('reasoning', RD);
    $('rcOut').innerHTML = '<div class="panel rcase"><div class="small muted">' + D.esc(rc.t) + '</div><h3 style="margin:6px 0">What this case teaches</h3><p>You chose ' + tally[0] + ' of the ' + tally[1] + ' best steps.</p><ul>' + rc.lesson.map((l) => '<li>' + D.esc(l) + '</li>').join('') + '</ul>' +
      '<p class="small muted">The thinking error here: ' + D.esc(rc.bias.toLowerCase()) + '. Check the clinical detail against a standard textbook and your unit\'s protocols.</p><div class="row"><button type="button" class="primary" id="rBack">Back to the cases</button></div>' + D.stamp('rc.' + rc.id, 'Reasoning case: ' + rc.t) + '</div>';
  }
  $('rcOut').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rc]'); if (b) { rc = RC.find((c) => c.id === b.dataset.rc); rs = 0; tally = [0, 0]; rStage(); $('rcOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (e.target.id === 'rQuit' || e.target.id === 'rBack') { rc = null; rList(); return; }
    if (e.target.id === 'rCheck') {
      const st = rc.stages[rs];
      if (checked) { rs++; if (rs >= rc.stages.length) rEnd(); else { rStage(); $('rcOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
      const picks = Array.from(document.querySelectorAll('[data-ro]:checked')).map((x) => +x.dataset.ro);
      if (picks.length !== st.pick) { $('rMsg').textContent = 'Choose ' + ['', 'one', 'two', 'three'][st.pick] + ' before you check.'; return; }
      let good = 0;
      st.opts.forEach((o, i) => { const el = $('ro' + i), on = picks.indexOf(i) >= 0; el.classList.add(o[1] ? 'good' : 'poor'); if (on) el.classList.add('picked'); if (on && o[1]) good++; const fb = el.querySelector('.rfb'); fb.hidden = false; fb.textContent = (o[1] ? 'A good step. ' : 'Not this. ') + o[2]; el.querySelector('input').disabled = true; });
      tally[0] += good; tally[1] += st.pick;
      $('rMsg').textContent = 'You chose ' + good + ' of the ' + st.pick + ' best. Read the notes on each option.';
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
    $('phOut').innerHTML = (D.rvLine ? D.rvLine('ph', 'These pairs are a draft. The definitions follow standard texts; the test items are fictional.') : '') + '<div class="grid2"><div class="panel phA"><h3 style="margin-top:0">' + D.esc(p.a) + '</h3><p style="margin:0">' + D.esc(p.da) + '</p></div><div class="panel phB"><h3 style="margin-top:0">' + D.esc(p.b) + '</h3><p style="margin:0">' + D.esc(p.db) + '</p></div></div>' +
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
    if (mse) {
      const heads = [['Consciousness', /conscious|alert|sensorium/i], ['Appearance and behaviour', /appearance|behaviour|rapport/i], ['Attention and orientation', /attention|orient/i], ['Memory', /memory/i], ['Speech', /speech/i], ['Thought', /thought/i], ['Mood', /mood/i], ['Affect', /affect/i], ['Perception', /percept|hallucinat/i], ['Insight', /insight/i]];
      const gone = heads.filter(([, rx]) => !rx.test(mse)).map(([n]) => n);
      need(!gone.length, 'The mental status examination has all the consensus headings.', 'Mental status examination: nothing found on ' + gone.join(', ').toLowerCase() + '.');
      need(/["“]/.test(mse), 'The MSE quotes the patient\'s own words.', 'MSE: add the patient\'s own words in quotation marks, then your interpretation.');
      need(/date|time|am\b|pm\b|language/i.test(mse), 'The MSE records when and in what language it was done.', 'MSE: record the date, time and language used.');
    }
    if (all.length > 200) {
      need(/suicid|self-harm|self harm|harm to/i.test(all), 'Risk of suicide or self-harm is mentioned.', 'No mention of suicide or self-harm. State the risk, even when there is none.');
      need(/alcohol|tobacco|cannabis|substance|cigarette/i.test(all), 'Substance use is covered.', 'No mention of substance use. Record it, even if absent.');
      need(/reliab|adequate/i.test(v('cs_inf')), 'Informant reliability is judged.', 'Informants: judge reliability and adequacy.');
      need(/\bno (history|period|fever|seizure|head injury)|negative history|denies|nil\b/i.test(hopi + v('cs_past')), 'Negative history is recorded.', 'Add the negative history that rules out your main differentials.');
      need(/onset|course/i.test(v('cs_cc') + hopi), 'Onset and course are stated.', 'State the onset and the course.');
      need(/dose|mg|adher|response|no (psychiatric )?treatment/i.test(v('cs_tx')), 'The treatment history has doses, adherence or response.', 'Treatment history: give the dose, duration, adherence and response for each drug, or say there was none.');
    }
    const f = { intro: v('f_intro'), dd: v('f_dd'), mgmt: v('f_mgmt'), prog: v('f_prog') };
    if (f.intro || f.dd || f.mgmt) {
      need(/for:|against|because|in favour/i.test(f.dd), 'Differentials come with points for and against.', 'Formulation: give points for and against each differential.');
      need(/we will/i.test(f.mgmt), 'The management plan is written as "We will...".', 'Management: write each step as "We will...".');
      need(/\([^)]*(guideline|CPG|NICE|Maudsley|IPS|MHCA|Act)[^)]*\)/i.test(f.mgmt), 'Guidelines are named in brackets.', 'Management: name the guideline for each step in brackets.');
      need(!!f.prog, 'Prognosis is given.', 'Formulation: add the prognosis, with good and poor factors.');
    } else tips.push('The formulation is empty. Write it after the diagnostic summary.');
    D.modal('Check my case', (miss.length ? '<h3 style="margin:0 0 4px">Empty sections</h3><p>' + D.esc(miss.join(', ')) + '.</p>' : '') +
      (tips.length ? '<h3 style="margin:10px 0 4px">To improve</h3><ul>' + tips.map((t) => '<li>' + D.esc(t) + '</li>').join('') + '</ul>' : '<p><b>Nothing obvious is missing.</b></p>') +
      (ok.length ? '<details><summary>' + ok.length + ' things in place</summary><ul>' + ok.map((t) => '<li>' + D.esc(t) + '</li>').join('') + '</ul></details>' : '') +
      '<p class="small muted" style="margin-top:10px">This check looks for words, not meaning. It cannot tell whether your findings or reasoning are right. Present the case to a teacher.</p>');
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
  $('tcAll').addEventListener('click', () => { if (!TC.length) { D.toast('Save a case first'); return; } D.saveFile('Psychotherapy file.docx', D.docx([{ h: 1, t: 'Psychotherapy case formulations' }, { p: TC.length + ' case' + (TC.length === 1 ? '' : 's') + '. De-identified. For the examiners, as the IPS and IToP consensus on psychotherapy training (2025) asks.' }].concat(...TC.map(tcBlocks)))); });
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
