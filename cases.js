/* Case Studio */
{
  const D = window.DWW, $ = (id) => document.getElementById(id);

  /* ======================= case record ======================= */
  const SECS = [
    ['id', 'Socio-demographic details', 'Age, sex, education, occupation, religion, marital status, domicile and socioeconomic status; whether there is an advance directive or a nominated representative. No name, initials or address.'],
    ['inf', 'Informants', 'Relationship to the patient, whether they live together and for how long. Judge reliability by consistency, confirmability, credibility, constancy and adequacy.'],
    ['cc', 'Presenting complaints', 'In the patient\'s words and the informant\'s words separately, in the order they appeared, with the duration of each. Note the onset (abrupt, acute, subacute or chronic), the course (continuous, progressive, episodic, fluctuating or improving) and any precipitating factor.'],
    ['hopi', 'History of presenting illness', 'Each complaint in sequence. For each symptom: antecedents, behaviour, consequences, duration and episodic pattern. Use the patient\'s words where you can, and describe the impairment. Sleep, appetite and substance use. The negative history that rules out the main differentials. Beginners may write separate patient and informant accounts; aim for one combined account.'],
    ['tx', 'Treatment history', 'For each drug tried: the maximum dose, how long it was given, adherence, response and adverse effects. Non-drug treatment, neuromodulation, and traditional or faith-based help. The current episode goes here; earlier episodes go under past history.'],
    ['past', 'Past history', 'Earlier episodes (describe one in detail if they were alike), functioning between episodes and admissions. Medical and surgical illness, head injury and seizures. A life chart of episodes, treatment and response helps.'],
    ['fam', 'Family history', 'Family of origin: each parent and sibling\'s age, education, occupation, health, relationship with the patient and substance use. Family type and a three-generation genogram. Family of procreation. Social situation: home, income, who lives at home, attitudes to the illness and sources of support. Mental illness, epilepsy, intellectual disability or suicide in the family.'],
    ['pers', 'Personal history', 'Birth and early development; childhood behaviour and illness; family atmosphere, parenting and adverse childhood experiences; education; occupation; menstrual, sexual and marital history; substance use if not covered above; forensic history.'],
    ['pmp', 'Premorbid personality', 'A portrait of the person, with anecdotes rather than a list of adjectives: relationships, interests, usual mood, character, energy and initiative. Describe temperament if the illness began in childhood; use the ICD-11 framework if you suspect a personality disorder. In substance use, premorbid means before dependence.'],
    ['pe', 'General physical and neurological examination', 'General examination, vital signs, systemic and neurological findings, including extrapyramidal signs.'],
    ['mse', 'Mental status examination', 'Date, time and language used. Then, in order: consciousness; appearance and behaviour; cognitive status (attention, orientation, language, memory, calculation, information, abstraction, judgement); speech; thought (stream, form, possession, content); mood over the past week, rated by the patient; affect as observed; perception; other phenomena; insight (awareness, attribution, acceptance of help). Write each finding in three layers: the heading, the patient\'s own words, and your interpretation.'],
    ['ds', 'Diagnostic summary', 'A short restatement of the salient facts in plain language. Keep it separate from the formulation.'],
    ['inv', 'Investigations', 'What you would order, and why.']
  ];
  const PROWS = ['Predisposing', 'Precipitating', 'Perpetuating', 'Protective'], PCOLS = ['Biological', 'Psychological', 'Social'];

  function exampleCase() {
    return {
      id: 'ex1', example: true, v: 2, label: 'Example: 28M, first-episode psychosis',
      sec: {
        id: 'A 28-year-old unmarried Hindu man with a BCom degree, unemployed for the past year, from a semi-urban area, lower middle socioeconomic status, living with his parents. No advance directive and no nominated representative appointed.',
        inf: 'Mother, 52: has lived with him all his life. Her account was consistent, matched the brother\'s and our observations, and covered the whole illness. Reliable and adequate.\nElder brother, 31: lives separately and sees him every week. Consistent and credible, but not with him daily. Reliable, partly adequate.\nThe patient gave a partial history.',
        cc: 'According to the mother:\n1. Talking and smiling to himself for 8 months\n2. Suspicious that the neighbours plan to harm him for 6 months\n3. Not going out and poor self-care for 4 months\n4. Reduced sleep for 1 month\nAccording to the patient: "My thoughts go out to everyone, and the neighbours want to finish me," for 6 months.\nOnset insidious; course continuous and progressive. Possible precipitant: he lost his job four months before the illness began.',
        hopi: 'He lost his job when his company closed a year ago. About eight months ago he was first noticed muttering and smiling to himself. Over the next two months he began saying that the neighbours were planning to harm him and that people on the street could hear his thoughts as he thought them. He hears two male voices from outside his head, discussing him in the third person and commenting on what he is doing: "Two men talk about me all day." He stopped going out, has not looked for work or met friends for four months, bathes only when forced, and sleeps about four hours a night. Appetite has reduced, with about 3 kg weight loss.\nSubstance use: 5 cigarettes a day for 6 years; no alcohol, cannabis or other substances.\nNegative history: no period of sustained elevated or low mood, no fever, seizures, head injury or confusion.',
        tx: 'No psychiatric treatment so far. Taken to a faith healer twice in the past four months, with no change; the family stopped when he refused to go.',
        past: 'No earlier psychiatric illness. No significant medical or surgical illness, head injury or seizures.',
        fam: 'Family of origin: father, 58, retired clerk, drinks daily and has never been treated; mother, 52, homemaker and main caregiver; elder brother, 31, bank clerk, married, lives separately, well. Nuclear family. Three-generation genogram drawn in the case sheet.\nA paternal uncle was treated for a mental illness, details unknown; he died 10 years ago. No suicide, epilepsy or intellectual disability in the family.\nSocial situation: own two-room house; the father\'s pension is the main income. The mother is concerned but often calls him lazy; the brother is supportive.',
        pers: 'Birth and early development: full-term home delivery; milestones normal, as far as the mother recalls.\nChildhood: quiet; no behavioural problems or serious illness.\nFamily atmosphere: strict father; no abuse reported.\nEducation: BCom, average student, completed on time.\nOccupation: accounts assistant for three years; lost the job when the company closed.\nMarital: unmarried. Sexual history: he did not wish to discuss it.\nForensic: nil.',
        pmp: 'His brother describes him as the friend who kept score at every street cricket match and never missed a practice. At work he stayed late to finish the accounts rather than leave them half done. He was shy with new people but loyal to a few old friends, and his mood was usually even. There was no earlier suspiciousness, according to his mother and brother.',
        pe: 'Thin build, BMI 19. Vital signs normal. No pallor, icterus or lymphadenopathy. Systemic examination normal. No focal neurological deficit and no extrapyramidal signs.',
        mse: 'First assessment, 10 am. Language: Kannada, no translator; his words below are translated.\nConsciousness: alert.\nAppearance and behaviour: poorly groomed; guarded; looks around the room and smiles to himself at times; poor eye contact; psychomotor activity reduced; cooperative after a while; rapport established with difficulty.\nCognitive status: attention aroused and sustained (digits 6 forward, 4 backward); oriented to time, place and person; language normal; immediate, recent and remote memory intact; calculation intact; information adequate for his education; similarities and differences intact, proverbs interpreted partly concretely; personal judgement impaired (plans to move away to escape the neighbours), social judgement intact.\nSpeech: relevant and coherent; reduced in quantity; increased reaction time.\nThought: stream: occasional blocking. Form: no formal thought disorder in a five-minute open sample. Possession: "When I think something, people on the street hear it at once." Thought broadcasting. Content: "The neighbours want to finish me. They are waiting for a chance." Persecutory delusion.\nMood, past week, as he reports it: "Tense, all the time." He rates it 7 out of 10.\nAffect, observed: anxious; restricted in range; reactive; appropriate to his thought content.\nPerception: "Two men talk about me from outside. They say, now he is eating, now he is going to bathe." Third-person auditory hallucinations with running commentary.\nOther phenomena: no passivity of action or affect; no depersonalisation or derealisation.\nInsight: "There is nothing wrong with my mind. The neighbours are the problem." Not aware of illness, attributes his experiences to others, does not accept help. Absent (grade 1).',
        ds: 'A 28-year-old unmarried graduate man, unemployed for a year, brought by his mother with an eight-month illness of insidious onset and continuous, progressive course. He mutters and smiles to himself, hears voices talking about him and commenting on his actions, believes the neighbours mean to harm him and that others hear his thoughts, and has withdrawn socially with poor self-care, reduced sleep and appetite. There are no mood episodes, no substance use apart from tobacco and no organic features. A paternal uncle may have had a psychotic illness. He was well adjusted before the illness. On examination he is guarded, with hallucinatory behaviour, restricted affect, persecutory delusions, thought broadcasting, third-person auditory hallucinations with running commentary, intact cognition and no insight.',
        inv: 'Complete blood count, renal, liver and thyroid function, fasting glucose, lipids and electrolytes; HIV and syphilis serology; urine drug screen; ECG before starting an antipsychotic. Neuroimaging if there are neurological signs or atypical features, or as local first-episode protocol advises.'
      },
      f: {
        intro: 'A 28-year-old unmarried graduate man, unemployed for a year, presents with an eight-month illness of insidious onset and continuous, progressive course, with positive psychotic symptoms and social decline, without mood, substance or organic features.',
        dd: '1. Schizophrenia (ICD-11 6A20; ICD-10 F20.0). For: illness well over one month (ICD-11) and six months including the prodrome (DSM-5-TR); third-person auditory hallucinations with running commentary and thought broadcasting; persecutory delusions; decline in functioning; possible family history. Against: nothing significant.\n2. Delusional disorder. Against: prominent hallucinations and first-rank symptoms.\n3. Substance-induced psychotic disorder. Against: no use apart from tobacco; urine drug screen pending.\n4. Secondary psychotic syndrome due to a medical condition. Against: no medical history and a normal examination; investigations pending.\n5. Depressive episode with psychotic features. Against: no pervasive low mood; psychotic features are not mood-congruent.',
        p: { p_0_0: 'Possible family history of psychosis', p_0_1: 'Reserved premorbid personality', p_1_1: 'Job loss', p_1_2: 'Financial strain', p_2_0: 'No treatment; poor sleep', p_2_1: 'No insight', p_2_2: 'Critical comments at home; stigma; faith-healing route', p_3_0: 'No substance use; good physical health', p_3_1: 'Good premorbid functioning; completed education', p_3_2: 'Concerned mother and brother; follow-up possible' },
        mgmt: 'Short term\n- We will treat him as an outpatient if he accepts treatment and the family can supervise; if he refuses and lacks capacity, we will consider a supported admission (MHCA 2017, sections 86 and 89).\n- We will complete the baseline investigations before starting an antipsychotic (IPS CPG for schizophrenia).\n- We will start risperidone 2 mg a day and increase to 4 mg a day over a week, watching for extrapyramidal effects, weight gain and prolactin-related effects (Maudsley Prescribing Guidelines).\n- We will explain the illness, the treatment and early warning signs to the family.\nLong term\n- We will continue the antipsychotic for at least one to two years after remission and review then (NICE CG178).\n- We will offer family intervention and support his return to work (NICE CG178).\n- We will check weight, glucose and lipids at 12 weeks and then yearly (Maudsley Prescribing Guidelines).',
        prog: 'Good prognostic factors: no substance use, good premorbid functioning, family support, presentation within a year.\nPoor prognostic factors: insidious onset, male sex, possible family history, no insight, social withdrawal.\nShort term: likely to improve with an antipsychotic if he takes it.\nLong term: high risk of relapse if treatment stops; outcome depends on adherence, insight and return to work.',
        two: ''
      }
    };
  }

  let CS = D.store.get('cases', null);
  if (!CS || !CS.list) { CS = { list: [exampleCase()], cur: 'ex1' }; D.store.set('cases', CS); }
  else if (CS.list.some((c) => c.example && c.id === 'ex1' && c.v !== 2)) { CS.list = CS.list.map((c) => (c.example && c.id === 'ex1' && c.v !== 2 ? exampleCase() : c)); D.store.set('cases', CS); }
  function cur() { return CS.list.find((c) => c.id === CS.cur) || CS.list[0]; }
  let saveT = null;
  function saveCS() { clearTimeout(saveT); saveT = setTimeout(() => D.store.set('cases', CS), 400); }

  function renderList() {
    const c = cur();
    $('cList').innerHTML = CS.list.map((x) => '<li><button type="button" data-cid="' + D.esc(x.id) + '" aria-current="' + (c && x.id === c.id) + '">' + D.esc(x.label || 'Untitled case') + '</button></li>').join('');
    $('cNote').textContent = c && c.example ? 'The example shows a complete record and formulation. Delete it whenever you like.' : CS.list.length + ' case' + (CS.list.length === 1 ? '' : 's') + ' on this device.';
  }
  function renderCase() {
    const c = cur(); if (!c) return;
    $('cLabel').value = c.label || '';
    $('cSecs').innerHTML = SECS.map(([k, t, g]) => '<div class="sec"><h3><label for="cs_' + k + '">' + D.esc(t) + '</label></h3>' + (g ? '<p class="g">' + D.esc(g) + '</p>' : '') + '<textarea id="cs_' + k + '" data-k="' + k + '"' + (k === 'mse' || k === 'hopi' || k === 'ds' ? ' style="min-height:190px"' : '') + '></textarea></div>').join('');
    SECS.forEach(([k]) => { $('cs_' + k).value = (c.sec && c.sec[k]) || ''; });
    renderForm(); scanIds(); growAll();
  }
  $('cSecs').addEventListener('input', (e) => { const t = e.target.closest('[data-k]'); if (!t) return; const c = cur(); c.sec = c.sec || {}; c.sec[t.dataset.k] = t.value; saveCS(); scanIds(); });
  $('cLabel').addEventListener('input', () => { const c = cur(); c.label = $('cLabel').value; saveCS(); renderList(); scanIds(); });
  $('cList').addEventListener('click', (e) => { const b = e.target.closest('[data-cid]'); if (!b) return; CS.cur = b.dataset.cid; D.store.set('cases', CS); renderList(); renderCase(); });
  $('cNew').addEventListener('click', () => { const id = 'c' + Date.now().toString(36); CS.list.push({ id: id, label: 'New case', sec: {}, f: { p: {} } }); CS.cur = id; D.store.set('cases', CS); renderList(); renderCase(); $('cLabel').focus(); $('cLabel').select(); });
  $('cDel').addEventListener('click', async () => {
    const c = cur(); if (!c) return;
    if (!(await D.confirmBox('Delete this case?', '"' + (c.label || 'Untitled case') + '" will be removed from this device.', 'Delete'))) return;
    CS.list = CS.list.filter((x) => x.id !== c.id);
    if (!CS.list.length) CS.list.push({ id: 'c' + Date.now().toString(36), label: 'New case', sec: {}, f: { p: {} } });
    CS.cur = CS.list[0].id; D.store.set('cases', CS); renderList(); renderCase();
  });

  const IDRX = [
    [/\b[6-9]\d{9}\b/, 'a 10-digit number that looks like a phone number'],
    [/\b\d{6,}\b/, 'a long number, possibly a hospital, ID or PIN code number'],
    [/[\w.+-]+@[\w-]+\.[\w.]+/, 'an email address'],
    [/\b(Mr|Mrs|Ms|Smt|Shri|Sri|Kumari|Master|Baby|Dr)\.?\s+[A-Z][a-z]{2,}/, 'what looks like a name after a title'],
    [/\b(UHID|IP\s?No|OP\s?No|MRD|Aadhaar|Aadhar|PAN)\b/i, 'a hospital or identity record term']
  ];
  function scanIds() {
    const c = cur(); const hits = [];
    const fields = [['Case label', c.label || '']].concat(SECS.map(([k, t]) => [t, (c.sec && c.sec[k]) || '']));
    fields.forEach(([t, v]) => IDRX.forEach(([rx, what]) => { if (rx.test(v)) hits.push(what + ' in ' + t); }));
    $('idFlags').innerHTML = hits.length ? '<div class="flag"><b>Check for identifiers:</b> ' + D.esc(hits.slice(0, 4).join('; ')) + '. Remove anything that could identify the patient.</div>' : '';
  }

  function caseBlocks(c) {
    const b = [{ h: 1, t: c.label || 'Case record' }];
    SECS.forEach(([k, t]) => { if ((c.sec || {})[k]) { b.push({ h: 2, t: t }); b.push({ p: c.sec[k] }); } });
    const f = c.f || {};
    /* 0.33: every part of the formulation that has been filled in goes into the file, whichever parts were left empty */
    const p = f.p || {}; const rows = [];
    PROWS.forEach((r, i) => { const cells = PCOLS.map((col, j) => p['p_' + i + '_' + j] ? col.toLowerCase() + ': ' + p['p_' + i + '_' + j] : '').filter(Boolean); if (cells.length) rows.push(r + ': ' + cells.join('; ')); });
    if (f.intro || f.dd || f.mgmt || f.prog || rows.length || f.two) {
      b.push({ h: 2, t: 'Diagnostic formulation' });
      if (f.intro) b.push({ h: 3, t: 'Introduction' }, { p: f.intro });
      if (f.dd) b.push({ h: 3, t: 'Differential diagnoses' }, { p: f.dd });
      if (rows.length) { b.push({ h: 3, t: 'Aetiology' }); rows.forEach((r) => b.push({ li: r })); }
      if (f.mgmt) b.push({ h: 3, t: 'Management plan' }, { p: f.mgmt });
      if (f.prog) b.push({ h: 3, t: 'Prognosis' }, { p: f.prog });
      if (f.two) b.push({ h: 3, t: 'The two-minute version' }, { p: f.two });
    }
    return b;
  }
  function blocksText(b) { return b.map((x) => x.h ? (x.h === 1 ? x.t.toUpperCase() : '\n' + x.t.toUpperCase()) : (x.li !== undefined ? '- ' + x.li : x.p)).join('\n'); }
  $('cWord').addEventListener('click', () => { const c = cur(); D.saveFile((c.label || 'Case record').replace(/[^\w\s-]/g, '').replace(/[-_]+/g, ' ').trim() + '.docx', D.docx(caseBlocks(c))); });
  $('cCopy').addEventListener('click', () => D.copy(blocksText(caseBlocks(cur()))));
  $('cPrint').addEventListener('click', () => D.printPage());

  /* ======================= formulation ======================= */
  $('pGrid').innerHTML = '<div class="h"></div>' + PCOLS.map((c) => '<div class="h">' + c + '</div>').join('') +
    PROWS.map((r, i) => '<div class="r">' + r + '</div>' + PCOLS.map((col, j) => '<textarea data-p="p_' + i + '_' + j + '" aria-label="' + r + ', ' + col.toLowerCase() + '" placeholder="' + col + '"></textarea>').join('')).join('');
  function renderForm() {
    const c = cur(); c.f = c.f || { p: {} }; const f = c.f;
    $('fFor').innerHTML = 'Formulation for <b>' + D.esc(c.label || 'this case') + '</b>. Choose another case under Case record.';
    ['intro', 'dd', 'mgmt', 'prog', 'two'].forEach((k) => { $('f_' + k).value = f[k] || ''; });
    document.querySelectorAll('[data-p]').forEach((t) => { t.value = (f.p || {})[t.dataset.p] || ''; });
    wc2(); growAll();
  }
  document.getElementById('formulation').addEventListener('input', (e) => {
    const c = cur(); c.f = c.f || { p: {} };
    const t = e.target;
    if (t.dataset.f) c.f[t.dataset.f] = t.value;
    if (t.dataset.p) { c.f.p = c.f.p || {}; c.f.p[t.dataset.p] = t.value; }
    saveCS(); if (t.dataset.f === 'two') wc2();
  });
  function wc2() { const v = ($('f_two').value || '').trim(); const n = (v.match(/\S+/g) || []).length; const k = (v.match(/[^.!?]+[.!?]+(\s|$)/g) || []).length || (n ? 1 : 0); $('fWc').textContent = n ? n + ' words, about ' + Math.max(1, Math.round(n / 140 * 60)) + ' seconds aloud, ' + k + ' sentence' + (k === 1 ? '' : 's') + (k < 10 ? ' (the IPS and IToP consensus suggests 10 to 20)' : (k > 20 ? ' (the consensus suggests no more than 20)' : '')) : ''; }
  $('fBuild').addEventListener('click', () => {
    const f = cur().f || {}; const p = f.p || {};
    const firstPara = (s) => (s || '').split(/\n/).filter((x) => x.trim())[0] || '';
    const parts = [f.intro || ''];
    const dd = firstPara(f.dd); if (dd) parts.push('The most likely diagnosis is ' + dd.replace(/^\d+\.\s*/, ''));
    const aet = PROWS.map((r, i) => { const v = PCOLS.map((_, j) => p['p_' + i + '_' + j]).filter(Boolean).join(', '); return v ? r.toLowerCase() + ': ' + v : ''; }).filter(Boolean);
    if (aet.length) parts.push('Aetiological factors are ' + aet.join('; ') + '.');
    const m = (f.mgmt || '').split(/\n/).filter((x) => /^\s*-/.test(x)).slice(0, 3).map((x) => x.replace(/^\s*-\s*/, '').replace(/\s*\([^)]*\)\s*\.?$/, '.'));
    if (m.length) parts.push(m.join(' '));
    const pr = firstPara(f.prog); if (pr) parts.push(pr);
    $('f_two').value = parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
    cur().f.two = $('f_two').value; saveCS(); wc2(); D.grow($('f_two'));
    D.toast('Drafted. Now cut it to your own words.');
  });

  /* ======================= timer ======================= */
  const PRESETS = {
    long: ['Long case (typical format)', [['Work-up', 60, [[35, 'Move from history to physical examination'], [45, 'Start the mental status examination']]], ['Preparation', 15, [[10, 'Write the formulation now']]], ['Presentation and discussion', 20, [[10, 'Move to formulation and management']]]]],
    ips: ['Long case (IPS 2013 pattern)', [['History and examination', 45, [[25, 'Move from history to physical examination'], [32, 'Start the mental status examination']]], ['Preparation', 15, [[10, 'Write the formulation now']]], ['Presentation and viva', 35, [[15, 'Move to formulation and management']]]]],
    spsy: ['Short case, psychiatry', [['Work-up', 20, [[12, 'Move to the mental status examination']]], ['Presentation', 10, []]]],
    sneuro: ['Short case, neurology', [['Examination', 15, [[10, 'Sum up your findings']]], ['Presentation', 10, []]]],
    ward: ['Ward practice', [['Work-up', 45, [[25, 'Move to examination'], [32, 'Start the mental status examination']]], ['Preparation', 10, []], ['Presentation', 15, []]]],
    two: ['Formulation in two minutes', [['Formulation', 2, []]]],
    ladder: ['The ladder: one case in 1, 5 and 20 minutes', [['Sixty seconds', 1, []], ['Five minutes', 5, [[3, 'Move to the formulation']]], ['Twenty minutes', 20, [[12, 'Move to the mental status examination'], [16, 'Move to formulation and management']]]]],
    wardround: ['Ward round presentation', [['Two minutes', 2, [[1, 'Move to the plan and your question']]]]]
  };
  const TS = D.store.get('timer', null) || { preset: 'long', mins: {} };
  let phases = [], pi = 0, running = false, startMs = 0, before = 0, fired = {}, raf = null, wake = null, actx = null;
  function loadPreset() {
    const p = PRESETS[TS.preset] || PRESETS.long;
    phases = p[1].map(([n, m, cps], i) => ({ n: n, m: +(TS.mins[TS.preset + i] || m), cps: cps }));
    $('tEdit').innerHTML = '<div class="fields">' + phases.map((ph, i) => '<div class="field"><label for="tm' + i + '">' + D.esc(ph.n) + ' (minutes)</label><input id="tm' + i + '" type="number" min="1" max="180" data-i="' + i + '" value="' + ph.m + '" inputmode="numeric"></div>').join('') + '</div>';
    resetT();
  }
  $('tPreset').innerHTML = Object.keys(PRESETS).map((k) => '<option value="' + k + '">' + D.esc(PRESETS[k][0]) + '</option>').join('');
  $('tPreset').value = TS.preset;
  $('tPreset').addEventListener('change', () => { TS.preset = $('tPreset').value; D.store.set('timer', TS); loadPreset(); });
  $('tEdit').addEventListener('change', (e) => { const el = e.target.closest('[data-i]'); if (!el) return; const v = Math.max(1, Math.min(180, parseInt(el.value, 10) || 1)); TS.mins[TS.preset + el.dataset.i] = v; D.store.set('timer', TS); phases[+el.dataset.i].m = v; if (!running) resetT(); });
  function fmtT(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function elapsed() { return before + (running ? Date.now() - startMs : 0); }
  function draw() {
    const ph = phases[pi]; if (!ph) return; const dur = ph.m * 60000, el = Math.min(elapsed(), dur), left = dur - el;
    $('tPh').textContent = ph.n; $('tT').textContent = fmtT(left);
    $('tT').style.color = left <= 120000 ? 'var(--accent)' : '';
    $('arc').setAttribute('stroke-dashoffset', (326.7 * el / dur).toFixed(1));
    const nx = phases[pi + 1]; $('tNx').textContent = nx ? 'Then: ' + nx.n + ', ' + nx.m + ' min' : 'Last phase';
    $('tPhases').innerHTML = phases.map((p, i) => '<span class="' + (i === pi ? 'on' : (i < pi ? 'done' : '')) + '">' + D.esc(p.n) + ' ' + p.m + '</span>').join('');
  }
  function beep(n) {
    if (!$('tSound').checked) return;
    try { if (navigator.vibrate) navigator.vibrate(n > 1 ? [220, 120, 220] : 220); } catch (e) {}
    try { if (!actx) return; for (let i = 0; i < n; i++) { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(actx.destination); const t0 = actx.currentTime + i * 0.35; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25); o.start(t0); o.stop(t0 + 0.27); } } catch (e) {}
  }
  function loop() {
    if (!running) return;
    const ph = phases[pi], el = elapsed(), dur = ph.m * 60000;
    (ph.cps || []).forEach(([m, txt]) => { const key = pi + ':' + m; if (!fired[key] && m < ph.m && el >= m * 60000) { fired[key] = 1; $('tCue').textContent = txt; beep(1); } });
    if (el >= dur) {
      beep(2);
      if (pi < phases.length - 1) { pi++; before = 0; startMs = Date.now(); $('tCue').textContent = 'Now: ' + phases[pi].n; }
      else { running = false; before = dur; $('tGo').textContent = 'Start'; $('tCue').textContent = 'Time. Well done.'; releaseWake(); draw(); return; }
    }
    draw(); raf = setTimeout(loop, 250);
  }
  async function getWake() { try { if (navigator.wakeLock) wake = await navigator.wakeLock.request('screen'); } catch (e) { wake = null; } }
  function releaseWake() { try { if (wake) wake.release(); } catch (e) {} wake = null; }
  $('tGo').addEventListener('click', () => {
    try { if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } else if (actx.state === 'suspended') actx.resume(); } catch (e) {}
    if (running) { before = elapsed(); running = false; clearTimeout(raf); $('tGo').textContent = 'Resume'; releaseWake(); draw(); return; }
    if (pi >= phases.length - 1 && before >= phases[pi].m * 60000) resetT();
    running = true; startMs = Date.now(); $('tGo').textContent = 'Pause'; getWake(); loop();
  });
  $('tSkip').addEventListener('click', () => { if (pi < phases.length - 1) { pi++; before = 0; startMs = Date.now(); $('tCue').textContent = 'Now: ' + phases[pi].n; draw(); } });
  function resetT() { running = false; clearTimeout(raf); pi = 0; before = 0; fired = {}; $('tGo').textContent = 'Start'; $('tCue').textContent = ''; releaseWake(); draw(); }
  $('tReset').addEventListener('click', resetT);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && running) getWake(); });

  /* ======================= viva ======================= */
  const VIVA = window.DWW_CLIN.VIVA.map((x, i) => ({ id: 'v' + i, c: x[0], q: x[1], k: x[2] }));
  const VS = D.store.get('viva', null) || { known: [], again: [] };
  let vq = [], vcur = null, shown = false, daily = false, vcf = '';
  const CF = { s: 'Sure', h: 'Half sure', g: 'Guessing' };
  /* how often 'sure' turned out right: counted only when a resident chooses to say how sure they are */
  function calLine() {
    const c = VS.cal || {}, n = ['s', 'h', 'g'].reduce((a, k) => a + ((c[k] || [0])[0]), 0); if (n < 5) return '';
    return ' When you said how sure you were: ' + ['s', 'h', 'g'].filter((k) => c[k] && c[k][0]).map((k) => CF[k].toLowerCase() + ', and knew it ' + c[k][1] + ' of ' + c[k][0]).join('; ') + '.';
  }
  const cats = ['All topics'].concat(Array.from(new Set(VIVA.map((v) => v.c))));
  $('vCat').innerHTML = cats.map((c) => '<option>' + D.esc(c) + '</option>').join('');
  function buildQ() {
    const c = $('vCat').value; const pool = VIVA.filter((v) => c === 'All topics' || v.c === c);
    const again = pool.filter((v) => VS.again.indexOf(v.id) >= 0), rest = pool.filter((v) => VS.again.indexOf(v.id) < 0 && VS.known.indexOf(v.id) < 0), known = pool.filter((v) => VS.known.indexOf(v.id) >= 0);
    const sh = (a) => a.map((x) => [Math.random(), x]).sort((a2, b2) => a2[0] - b2[0]).map((x) => x[1]);
    vq = sh(again).concat(sh(rest), sh(known));
  }
  function showCard() {
    if (!vq.length && daily) { daily = false; vcur = null; $('vCard').innerHTML = '<div class="q">Done for today.</div><p class="muted">Each card comes back when it is due: sooner if you asked for it again, later if you knew it.</p>'; vDailyNote(); return; }
    if (!vq.length) buildQ(); vcur = vq.shift(); shown = false; vcf = ''; seen50 = false;
    $('vCard').innerHTML = '<div class="small muted">' + D.esc(vcur.c) + '</div><div class="q">' + D.esc(vcur.q) + '</div><div class="conf" id="vConf"><span class="small muted" id="vConfL">Before you look, how sure are you? (optional)</span><div class="chips" role="group" aria-labelledby="vConfL">' + Object.keys(CF).map((k) => '<button type="button" data-cf="' + k + '" aria-pressed="false">' + CF[k] + '</button>').join('') + '</div></div>' +
      '<div id="vKp" hidden>' + D.kp(vcur.k, true, '<div class="small muted" style="margin-top:6px">Check the detail in a standard textbook.</div>') + '</div>';
    $('vShow').textContent = 'Show key points';
    const c = $('vCat').value; const pool = VIVA.filter((v) => c === 'All topics' || v.c === c);
    $('vScore').textContent = 'Marked as known by you: ' + pool.filter((v) => VS.known.indexOf(v.id) >= 0).length + ' of ' + pool.length + ' here. ' + pool.filter((v) => VS.again.indexOf(v.id) >= 0).length + ' marked to ask again.' + calLine();
  }
  var seen50 = false;   /* 0.50: whether the key points of the card on the screen have been shown */
  $('vCard').addEventListener('click', (e) => { const b = e.target.closest('button[data-cf]'); if (!b) return; if (seen50) return; vcf = vcf === b.dataset.cf ? '' : b.dataset.cf; $('vCard').querySelectorAll('button[data-cf]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.cf === vcf ? 'true' : 'false')); });
  $('vShow').addEventListener('click', () => { if (!vcur || !$('vKp')) return; shown = !shown; if (shown) seen50 = true; $('vKp').hidden = !shown; $('vShow').textContent = shown ? 'Hide key points' : 'Show key points'; });
  function mark(list) {
    if (!vcur) { showCard(); return; } const was = vcur;
    if (list === 'known' && !seen50 && $('vKp')) { shown = true; seen50 = true; $('vKp').hidden = false; $('vShow').textContent = 'Hide key points'; $('vWhy').innerHTML = '<p class="note" id="vFirst50" style="margin-top:10px">Compare your answer with the key points first. If it holds, press \u201cI knew it\u201d again.</p>'; return; }
    if (vcf) { VS.cal = VS.cal || {}; const c = VS.cal[vcf] = VS.cal[vcf] || [0, 0]; c[0]++; if (list === 'known') c[1]++; }
    ['known', 'again'].forEach((l) => { VS[l] = VS[l].filter((x) => x !== vcur.id); }); VS[list].push(vcur.id); D.store.set('viva', VS); D.vsr.rate(vcur.id, list === 'known'); vDailyNote(); showCard();
    let why = '';
    if (list === 'again' && D.learn) { const vi = +was.id.slice(1), en = window.DWW_CLIN.ENC.find((e) => e.viva.indexOf(vi) >= 0); why = D.learn.whyHTML({ t: was.q, kit: en ? en.kits[0] : '', ph: en && en.ph.length ? en.ph[0] : '', rc: en ? en.rc : '', src: 'viva' }); }
    $('vWhy').innerHTML = why + (list === 'again' ? missHTML() : '');
  }
  /* error notebook: name the kind of miss, privately, and get a matching next step */
  const MISS = { never: ['I never learned this', 'Read the kit for this topic, then try the card again in two days.', 'academics.html#library'], recall: ['I knew it but could not bring it back', 'Spaced practice works for this. The Daily five brings the card back when it is due.', '#viva'], question: ['I misread the question', 'Before answering, say the question back in your own words and name what it asks for.', ''], organise: ['I knew it but could not organise it', 'Use a frame: definition, features, causes, assessment, management. Practise timed answers in the Past Paper Atlas.', 'atlas.html#mock'], confused: ['I mixed up two similar things', 'Write the pair side by side and test yourself on the differences.', ''], omitted: ['I left out something clinically important', 'End every answer with a quick check: risk, physical health, safeguarding, the law and the family.', ''], time: ['I ran out of time', 'Practise against the clock with a timed mock in the Past Paper Atlas.', 'atlas.html#mock'] };
  function missTop() { const m = D.store.get('vivamiss', null) || {}; const k = Object.keys(m).sort((a2, b2) => m[b2] - m[a2])[0]; return k && m[k] >= 3 ? k : ''; }
  function missHTML() {
    const top = missTop();
    return '<div class="panel" style="margin-top:10px" id="vMiss"><p class="small" style="margin:0 0 6px"><b>What kind of miss was it?</b> Optional. Kept on this device; it shows patterns in your misses, not a measure of you.</p><div class="chips" role="group" aria-label="Kind of miss">' + Object.keys(MISS).map((k) => '<button type="button" data-miss="' + k + '" aria-pressed="false">' + D.esc(MISS[k][0]) + '</button>').join('') + '</div>' +
      (top ? '<p class="small muted" style="margin:8px 0 0">Your most common kind of miss so far: ' + D.esc(MISS[top][0]) + '. ' + D.esc(MISS[top][1]) + '</p>' : '') + '<p class="small" id="vMissOut" style="margin:8px 0 0"></p></div>';
  }
  $('vWhy').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-miss]'); if (!b) return;
    const k = b.dataset.miss, m = D.store.get('vivamiss', null) || {}; m[k] = (m[k] || 0) + 1; D.store.set('vivamiss', m);
    $('vWhy').querySelectorAll('button[data-miss]').forEach((x) => { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); x.disabled = true; });
    const o = $('vMissOut'); if (o) o.innerHTML = '<b>Next step:</b> ' + D.esc(MISS[k][1]) + (MISS[k][2] ? ' <a href="' + MISS[k][2] + '">Go there</a>' : '');
  });
  function vDailyNote() { const due = VIVA.filter((v) => D.vsr.isDue(v.id)).length, n = D.vsr.doneToday(); $('vDailyNote').textContent = (n ? n + ' answer' + (n === 1 ? '' : 's') + ' marked today. ' : '') + due + ' due.'; }
  $('vDaily').addEventListener('click', () => { const due = VIVA.filter((v) => D.vsr.isDue(v.id)).map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, 5); if (!due.length) { D.toast('Nothing is due today'); return; } $('vCat').value = 'All topics'; vq = due; daily = true; showCard(); });
  $('vGot').addEventListener('click', () => mark('known'));
  $('vAgain').addEventListener('click', () => mark('again'));
  $('vNext').addEventListener('click', () => { if (!vcur) daily = false; showCard(); });
  $('vCat').addEventListener('change', () => { buildQ(); showCard(); });
  $('aiBuild').addEventListener('click', () => {
    const sum = $('aiSum').value.trim(); if (!sum) { D.toast('Write a short summary of a case you have invented'); return; }
    if (!$('aiInv').checked) { D.toast('Tick the box to confirm that the whole case is invented'); $('aiInv').focus(); return; }
    const hit = IDRX.find(([rx]) => rx.test(sum)); if (hit) { D.modal('Remove identifiers first', '<p>The summary seems to contain ' + D.esc(hit[1]) + '. Remove it before you paste anything into an AI tool.</p>'); return; }
    const p = 'Act as an external examiner for the MD Psychiatry practical examination in India. I am a ' + $('aiYr').value + ' resident. Here is an invented teaching case: "' + sum + '".' + ($('aiDx').value.trim() ? ' My diagnosis is ' + $('aiDx').value.trim() + '.' : '') + ' Focus on ' + $('aiFocus').value + '.\n\nAsk me ten questions, one at a time, starting easy and getting harder. Wait for my answer each time. After each answer, tell me briefly what was right, what was missing, and where I can check it in a standard source (Kaplan and Sadock, the New Oxford Textbook of Psychiatry, Fish, Lishman, the Maudsley Prescribing Guidelines, the Indian Psychiatric Society clinical practice guidelines, or the Mental Healthcare Act, 2017). If you are not sure of something, say so rather than guessing. At the end, give me three things to revise.';
    D.showText('Your examiner prompt', p, 'Try it aloud with a colleague first: the questions work without any AI. If your course allows AI, use only a tool that your college or hospital has approved, and invented material only. No patients, none of your own unpublished work, and nothing you are being assessed on. Check every answer against a source, and say that you used it.');
  });

  /* 0.53: the same practice without any AI */
  if ($('aiAloud')) $('aiAloud').addEventListener('click', () => D.showText('Ten questions for a colleague to ask', ['Present an invented case in five minutes. Your colleague asks these, one at a time, and waits.', ''].concat(["Give me the case in three sentences.", "What in the history made you think of your diagnosis? Which part did you see, and which were you told?", "What else did you consider, and what in this person speaks against it?", "Which medical cause must not be missed here, and how did you look for it?", "What did you ask about safety, and what did you find?", "Which finding in the mental state would you look at again tomorrow, and why?", "What would you do today, and what can wait?", "What did the person want, and what did the family want? Where did the two differ?", "What would make you change your mind about the diagnosis?", "What do you still not know, and who could tell you?"].map((q, i) => (i + 1) + '. ' + q)).join('\n'), 'No AI, and nothing to type. Afterwards, look up the two answers you were least sure of.'));

  /* ======================= mock rubric ======================= */
  const AREAS = [
    ['History taking', 'Complete and in sequence, with informants and their reliability'],
    ['Mental status examination', 'Accurate findings in correct terms; signs elicited, not assumed'],
    ['Physical and neurological examination', 'Relevant systems examined and reported correctly'],
    ['Diagnostic summary and formulation', 'Summary kept separate; formulation brief and technical'],
    ['Differential diagnosis', 'Ranked, with points for and against'],
    ['Investigations', 'Justified and prioritised'],
    ['Management plan', 'Short and long term, biopsychosocial, guideline-based and practical here'],
    ['Handling questions', 'Reasons aloud, admits uncertainty, links answers to the case'],
    ['Communication and professionalism', 'Respectful with the patient, clear with examiners, within time']
  ];
  $('mRows').innerHTML = AREAS.map(([a, d], i) => '<tr><td data-l="Area"><b>' + D.esc(a) + '</b><div class="small muted">' + D.esc(d) + '</div></td><td data-l="Score"><select id="ms' + i + '" data-ms="' + i + '" aria-label="Score for ' + D.esc(a) + '"><option value="">Score</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></td></tr>').join('');
  $('mDate').value = D.iso(D.today());
  let mocks = D.store.get('mocks', []) || [];
  function mScores() { return AREAS.map((_, i) => +($('ms' + i).value || 0)); }
  function band(p) { return p >= 80 ? ['g', 'Strong'] : p >= 65 ? ['g', 'Sound'] : p >= 50 ? ['a', 'Borderline'] : ['r', 'Needs substantial work']; }
  function mOut() {
    const s = mScores(), n = s.filter(Boolean).length, tot = s.reduce((a, b) => a + b, 0), pct = n ? Math.round(tot / (n * 5) * 100) : 0;
    if (!n) { $('mOut').innerHTML = '<p class="verdict">Score the areas to see the total.</p><p class="muted small">1 not yet, 2 developing, 3 adequate, 4 good, 5 excellent.</p>'; return; }
    const b = band(pct); const weak = AREAS.map((a, i) => [a[0], s[i]]).filter((x) => x[1] && x[1] <= 2).map((x) => x[0]);
    /* 0.50: one area scored 5 once gave "100%: Strong", and two areas scored 1 still gave "82%: Strong". A band needs every area, and is not given over an area scored 1 or 2. */
    const v50 = n < AREAS.length ? '<p class="verdict a" id="mBand">' + n + ' of ' + AREAS.length + ' areas scored: no overall band</p><p class="small">A band is given only when every area has been scored. What was scored is below.</p>'
      : (weak.length ? '<p class="verdict a" id="mBand">' + pct + '%: no overall band</p><p class="small">' + weak.length + (weak.length === 1 ? ' area is' : ' areas are') + ' scored 1 or 2, and a total does not make up for that. Work on ' + (weak.length === 1 ? 'it' : 'them') + ', and repeat the case with a teacher watching.</p>'
      : '<p class="verdict ' + b[0] + '" id="mBand">' + pct + '%: ' + b[1] + '</p>');
    $('mOut').innerHTML = '<div class="big" style="font-family:\'Barlow Condensed\',\'Arial Narrow\',sans-serif;font-weight:700;font-size:56px;line-height:1">' + tot + ' <small style="font-size:.4em;color:var(--muted)">of ' + n * 5 + (n < AREAS.length ? ', ' + (AREAS.length - n) + ' not scored' : '') + '</small></div><div class="meter" style="margin:10px 0"><i style="width:' + pct + '%"></i></div>' + v50 + (weak.length ? '<p><b>Work on:</b> ' + D.esc(weak.join(', ')) + '.</p>' : '<p>No area scored 2 or below.</p>');
  }
  $('mRows').addEventListener('change', mOut);
  function mText() {
    const s = mScores(), tot = s.reduce((a, b) => a + b, 0), n = s.filter(Boolean).length;
    return ['Mock long case feedback', 'Candidate: ' + $('mCand').value, 'Date: ' + ($('mDate').value ? D.fmt(D.parseD($('mDate').value)) : ''), 'Examiners: ' + $('mEx').value, 'Case: ' + $('mCase').value, '']
      .concat(AREAS.map((a, i) => '- ' + a[0] + ': ' + (s[i] || 'not scored') + (s[i] ? ' of 5' : '')))
      .concat(['Total: ' + tot + ' of ' + n * 5 + ' (' + (n ? Math.round(tot / (n * 5) * 100) : 0) + '%)', '', 'Strengths: ' + $('mGood').value, 'Priorities: ' + $('mFix').value, '', 'Bands are for feedback only and are not university pass marks.']).join('\n');
  }
  $('mCopy').addEventListener('click', () => D.copy(mText()));
  $('mWord').addEventListener('click', () => D.saveFile('Mock exam feedback.docx', D.docx(mText().split('\n').map((l, i) => i === 0 ? { h: 1, t: l } : (l.indexOf('- ') === 0 ? { li: l.slice(2) } : { p: l })))));
  $('mSave').addEventListener('click', () => {
    const s = mScores(); const n = s.filter(Boolean).length; if (!n) { D.toast('Score at least one area'); return; }
    const tot = s.reduce((a, b) => a + b, 0);
    mocks.push({ d: $('mDate').value || D.iso(D.today()), cand: $('mCand').value, kase: $('mCase').value, s: s, pct: Math.round(tot / (n * 5) * 100) });
    mocks.sort((a, b) => (a.d < b.d ? -1 : 1)); D.store.set('mocks', mocks); mHist(); D.toast('Attempt saved');
  });
  function mHist() {
    $('mHist').innerHTML = mocks.length ? '<div class="bars">' + mocks.map((m, i) => '<div class="rowb"><span>' + D.esc(D.fmt(D.parseD(m.d))) + (m.kase ? '<br><span class="small muted">' + D.esc(m.kase) + '</span>' : '') + '</span><div class="meter coral"><i style="width:' + m.pct + '%"></i></div><span class="num" style="text-align:right">' + m.pct + '% <button type="button" class="link small" data-mdel="' + i + '" aria-label="Remove attempt">Remove</button></span></div>').join('') + '</div>' : '<p class="muted">No attempts saved yet. Saved attempts show your progress here.</p>';
  }
  $('mHist').addEventListener('click', (e) => { const b = e.target.closest('[data-mdel]'); if (!b) return; mocks.splice(+b.dataset.mdel, 1); D.store.set('mocks', mocks); mHist(); });

  /* ======================= psychotherapy log ======================= */
  function exampleLog() {
    const t = D.today(); const d = (n) => D.iso(D.addDays(t, -n));
    return [
      { id: 'e0', d: d(66), act: 'Observed a session', mod: 'CBT', fmt: 'Individual', min: 45, kase: 'Consultant\'s case, social anxiety', sup: 'RK', note: 'Watched how the agenda was set and homework reviewed.' },
      { id: 'e1', d: d(60), act: 'Delivered therapy', mod: 'CBT', fmt: 'Individual', min: 45, kase: '24F, panic disorder', sup: 'RK', note: 'Introduced the cognitive model; she linked chest pain to catastrophic thoughts.' },
      { id: 'e2', d: d(53), act: 'Delivered therapy', mod: 'CBT', fmt: 'Individual', min: 45, kase: '24F, panic disorder', sup: 'RK', fx: true, note: 'Interoceptive exposure; homework set. Formulation written and signed.' },
      { id: 'e3', d: d(45), act: 'Delivered therapy', mod: 'Supportive', fmt: 'Individual', min: 40, kase: '52M, adjustment disorder', sup: 'SC', note: 'Problem list; he chose work stress first.' },
      { id: 'e4', d: d(38), act: 'Delivered therapy', mod: 'Family therapy or psychoeducation', fmt: 'Group', min: 60, kase: 'Families of inpatients with psychosis', sup: 'SC', note: 'Relapse signs; two families shared what helped.' },
      { id: 'e5', d: d(30), act: 'Delivered therapy', mod: 'Motivational interviewing', fmt: 'Individual', min: 30, kase: '35M, alcohol dependence', sup: '', note: 'Change talk about his daughter.' },
      { id: 'e7', d: d(24), act: 'Supervision meeting', mod: 'CBT', fmt: 'Individual', min: 30, kase: '24F, panic disorder', sup: 'RK', note: 'Went over the exposure hierarchy.' },
      { id: 'e6', d: d(21), act: 'Delivered therapy', mod: 'CBT', fmt: 'Individual', min: 45, kase: '24F, panic disorder', sup: 'RK', note: 'Panic diary shows fewer attacks.' }
    ];
  }
  let TP = D.store.get('therapy', null); let tpEx = !TP;
  if (!TP) TP = exampleLog();
  let tpWarned = false; let tpStats = null;
  function tpSave() { if (tpEx) { if (!tpWarned) { D.toast('These are examples. Start your own log to keep entries.'); tpWarned = true; } return; } D.store.set('therapy', TP); }
  function tpRender() {
    $('tpEx').hidden = !tpEx;
    /* 0.50: what is counted is defined once (D.tpValid, D.tpCounts). An entry dated in the future, an entry of more than D.TPMAX minutes and a supervisor that is not a name are left out and marked. */
    const isDel0 = (x) => !x.act || x.act === 'Delivered therapy', isDel = (x) => isDel0(x) && D.tpValid(x);
    const bad50 = TP.filter((x) => !D.tpValid(x)).length, noSup50 = TP.filter((x) => isDel(x) && x.sup && !D.tpNamed(x.sup)).length; let drafts50 = 0;
    const del = TP.filter(isDel), sup = del.filter((x) => D.tpCounts(x)), supH = sup.reduce((a, x) => a + (+x.min || 0), 0) / 60, allH = del.reduce((a, x) => a + (+x.min || 0), 0) / 60;
    const other = {}; TP.filter((x) => !isDel0(x) && D.tpValid(x)).forEach((x) => { other[x.act] = (other[x.act] || 0) + (+x.min || 0) / 60; });
    const cases = {}; del.forEach((x) => { const k = (x.kase || '').trim().toLowerCase(); if (!k) return; cases[k] = cases[k] || false; if (x.fx) cases[k] = true; });
    TP.filter((x) => !isDel0(x) && D.tpValid(x) && x.fx).forEach((x) => { const k = (x.kase || '').trim().toLowerCase(); if (k in cases) cases[k] = true; });
    (D.store.get('therapyCases', null) || []).forEach((w) => { const k = (w.label || '').trim().toLowerCase(); if (!k) return; if ((w.form || '').trim()) cases[k] = true; else drafts50++; });   /* a case file with no formulation written in it is a draft, not a case and not a formulation */
    const nCases = Object.keys(cases).length, nForm = Object.values(cases).filter(Boolean).length;
    tpStats = { supH: supH, nCases: nCases, nForm: nForm, other: other };
    const byMod = {}; sup.forEach((x) => { byMod[x.mod] = (byMod[x.mod] || 0) + (+x.min || 0) / 60; });
    const maxM = Math.max(1, ...Object.values(byMod));
    const grp = sup.filter((x) => x.fmt !== 'Individual').reduce((a, x) => a + (+x.min || 0), 0) / 60;
    $('tpSum').innerHTML = '<div style="font-family:\'Barlow Condensed\',\'Arial Narrow\',sans-serif;font-weight:700;font-size:56px;line-height:1">' + supH.toFixed(1) + ' <small style="font-size:.4em;color:var(--muted)">of 100 supervised hours</small></div><div class="meter coral" style="margin:10px 0"><i style="width:' + Math.min(100, supH) + '%"></i></div>' +
      '<p class="small muted">' + del.length + ' therapy session' + (del.length === 1 ? '' : 's') + ', ' + allH.toFixed(1) + ' hours delivered in all; ' + grp.toFixed(1) + ' supervised hours in group or family format.' + (Object.keys(other).length ? ' Logged separately, and not counted in the hours above: ' + Object.keys(other).map((k) => k.toLowerCase() + ' ' + other[k].toFixed(1) + ' h').join(', ') + '.' : '') + '</p>' +
      '<div style="font-family:\'Barlow Condensed\',\'Arial Narrow\',sans-serif;font-weight:700;font-size:34px;line-height:1;margin-top:14px">' + nCases + ' <small style="font-size:.5em;color:var(--muted)">case' + (nCases === 1 ? '' : 's') + ' taken up, ' + nForm + ' with a written formulation</small></div><div class="meter" style="margin:8px 0"><i style="width:' + Math.min(100, nForm / 6 * 100) + '%"></i></div><p class="small muted">The IPS and IToP consensus asks for 6 to 10 cases, each with a formulation the external examiners can see. These totals are your own record: nothing here is confirmed by a supervisor, and your official log book is the one that counts.</p>' +
      ((bad50 || noSup50 || drafts50) ? '<p class="note" id="tpNot50" style="margin:8px 0"><b>Not counted.</b> ' + [bad50 ? bad50 + (bad50 === 1 ? ' entry' : ' entries') + ' with a date that has not come or more than ' + D.TPMAX + ' minutes (marked in the list)' : '', noSup50 ? noSup50 + (noSup50 === 1 ? ' session' : ' sessions') + ' where the supervisor box holds no name' : '', drafts50 ? drafts50 + (drafts50 === 1 ? ' case file' : ' case files') + ' with no formulation written yet' : ''].filter(Boolean).join('; ') + '.</p>' : '') +
      (Object.keys(byMod).length ? '<h4 style="margin:12px 0 4px">Supervised hours by therapy</h4><div class="bars">' + Object.keys(byMod).sort((a, b) => byMod[b] - byMod[a]).map((m) => '<div class="rowb"><span>' + D.esc(m) + '</span><div class="meter"><i style="width:' + Math.round(byMod[m] / maxM * 100) + '%"></i></div><span class="num" style="text-align:right">' + byMod[m].toFixed(1) + ' h</span></div>').join('') + '</div>' : '');
    $('tpList').innerHTML = TP.slice().reverse().map((x) => '<tr><td data-l="Date">' + D.esc(D.fmt(D.parseD(x.d))) + '</td><td data-l="Activity">' + D.esc(x.act || 'Delivered therapy') + (x.fx ? ' <span class="badge ok">Formulation</span>' : '') + (D.tpWhy(x) ? ' <span class="badge warn">Not counted: ' + D.esc(D.tpWhy(x)) + '</span>' : '') + '</td><td data-l="Therapy">' + D.esc(x.mod) + '</td><td data-l="Format">' + D.esc(x.fmt) + '</td><td data-l="Minutes" class="num">' + (+x.min || 0) + '</td><td data-l="Case">' + D.esc(x.kase) + '</td><td data-l="Supervisor">' + D.esc(x.sup || 'Not supervised') + '</td><td><button type="button" class="small" data-tdel="' + D.esc(x.id) + '">Remove</button></td></tr>').join('') || '<tr><td colspan="8" class="muted">No sessions yet.</td></tr>';
  }
  $('tpDate').value = D.iso(D.today());
  $('tpAdd').addEventListener('click', () => {
    const d = $('tpDate').value, min = parseInt($('tpMin').value, 10);
    if (!d || !(min > 0)) { D.toast('Add a date and the minutes'); return; }
    if (d > D.iso(D.today())) { D.toast('That date has not come. Only sessions already delivered are logged.'); return; }
    if (min > D.TPMAX) { D.toast('One entry is one session, of ' + D.TPMAX + ' minutes at most. Enter each session on its own date.'); return; }
    if ($('tpSup').value.trim() && !D.tpNamed($('tpSup').value)) { D.toast('Write the supervisor\'s name or initials, or leave the box empty for a session that was not supervised.'); $('tpSup').focus(); return; }
    const kase = $('tpCase').value.trim(); const hit = IDRX.find(([rx]) => rx.test(kase)); if (hit) { D.toast('Remove identifiers from the case label'); return; }
    TP.push({ id: 't' + Date.now().toString(36), d: d, act: $('tpAct').value, mod: $('tpMod').value, fmt: $('tpFmt').value, min: min, kase: kase, sup: $('tpSup').value.trim(), fx: $('tpFx').checked, note: $('tpNote').value.trim() });
    TP.sort((a, b) => (a.d < b.d ? -1 : 1)); tpSave(); $('tpNote').value = ''; $('tpFx').checked = false; tpRender(); D.toast('Session added');
  });
  $('tpList').addEventListener('click', (e) => { const b = e.target.closest('[data-tdel]'); if (!b) return; TP = TP.filter((x) => x.id !== b.dataset.tdel); tpSave(); tpRender(); });
  $('tpStart').addEventListener('click', async () => { if (!(await D.confirmBox('Start your own log?', 'This clears the example entries.', 'Start'))) return; TP = []; tpEx = false; D.store.set('therapy', TP); tpRender(); });
  $('tpCsv').addEventListener('click', () => D.saveFile('Psychotherapy log.csv', D.toCSV([['Date', 'Activity', 'Therapy', 'Format', 'Minutes', 'Case', 'Supervisor', 'Formulation written', 'Reflection']].concat(TP.map((x) => [x.d, x.act || 'Delivered therapy', x.mod, x.fmt, x.min, x.kase, x.sup, x.fx ? 'Yes' : '', x.note]))), 'text/csv'));
  $('tpCopy').addEventListener('click', () => {
    const sup = TP.filter((x) => D.tpCounts(x)), supH = sup.reduce((a, x) => a + (+x.min || 0), 0) / 60; const byMod = {}; sup.forEach((x) => { byMod[x.mod] = (byMod[x.mod] || 0) + (+x.min || 0) / 60; });
    D.copy(['Psychotherapy log summary, ' + D.fmt(D.today()), 'Self-reported by the resident. Not confirmed by a supervisor.', 'Supervised hours of therapy delivered: ' + supH.toFixed(1) + ' of 100 (NMC minimum)', 'Cases taken up: ' + tpStats.nCases + ', with a written formulation: ' + tpStats.nForm + ' (IPS and IToP consensus: 6 to 10)', 'Entries logged: ' + TP.length].concat(Object.keys(tpStats.other).map((k) => k + ': ' + tpStats.other[k].toFixed(1) + ' h, not counted in the supervised hours'), [''], Object.keys(byMod).map((m) => '- ' + m + ': ' + byMod[m].toFixed(1) + ' h')).join('\n'));
  });

  /* ======================= start ======================= */
  const g1 = D.autogrow($('record')), g2 = D.autogrow($('formulation'));
  function growAll() { setTimeout(() => { if (g1) g1(); if (g2) g2(); }, 0); }
  function goTimer(k) { TS.preset = k; D.store.set('timer', TS); $('tPreset').value = k; loadPreset(); location.hash = '#timer'; }
  $('ladderGo').addEventListener('click', () => goTimer('ladder'));
  $('wardGo').addEventListener('click', () => goTimer('wardround'));
  $('wardCopy').addEventListener('click', () => D.copy(['Ward round, two minutes', '1. Day of admission, and the working diagnosis', '2. Events overnight', '3. Symptoms and mental state now, compared with the last review', '4. Risk: to self, to others, of absconding', '5. Response to treatment, and side effects', '6. New results', '7. Physical health', '8. Family, and the discharge plan', '9. Your question for the consultant'].join('\n')));
  D.tpRender = tpRender;
  renderList(); renderCase(); loadPreset(); buildQ(); showCard(); mOut(); mHist(); tpRender(); vDailyNote();
  D.tabs($('tabs'), (h) => { if (h === 'formulation') renderForm(); else growAll(); });
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['cases.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
