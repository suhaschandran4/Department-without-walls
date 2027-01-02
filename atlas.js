/* Past Paper Atlas */
{
  const D = window.DWW, X = window.DWW_DATA, $ = (id) => document.getElementById(id);
  const TOP = X.syllabus; // 53 NMC topics, index + 1 = topic number
  const UNIS = ['Rajiv Gandhi University of Health Sciences, Karnataka', 'Kerala University of Health Sciences', 'Maharashtra University of Health Sciences', 'The Tamil Nadu Dr. M.G.R. Medical University', 'Dr. NTR University of Health Sciences, Andhra Pradesh', 'Kaloji Narayana Rao University of Health Sciences, Telangana', 'West Bengal University of Health Sciences', 'Baba Farid University of Health Sciences, Punjab'];
  $('uniList').innerHTML = UNIS.map((u) => '<option value="' + D.esc(u) + '">').join('');

  /* keyword hints from question text to NMC topic numbers; first match wins */
  const KW = [
    [/postpartum|puerper|perinatal|pregnan|lactation/i, 35], [/catatoni|stupor/i, 48], [/suicid|self-harm|deliberate self/i, 50], [/electroconvulsive|\bECT\b/i, 19], [/rTMS|tDCS|transcranial|deep brain/i, 39],
    [/mental health ?care act|MHCA|NDPS|forensic|criminal|insanity|unsound|court|testament|legal|disabilit(y|ies) act|RPwD|guardianship|IPC|BNS/i, 24],
    [/ethic/i, 22], [/abuse|neglect|POCSO/i, 9], [/autis|ADHD|attention deficit|enuresis|encopresis|conduct disorder|oppositional|tic disorder|tourette|learning disorder|dyslexi|child/i, 13],
    [/intellectual|mental retardation/i, 28], [/eating|anorexia|bulimia|ARFID/i, 18], [/delirium|dementia|alzheimer|encephal|head injury|HIV|epilep|endocrin|thyroid|lupus|organic/i, 32],
    [/alcohol|opioid|cannabis|substance|nicotine|tobacco|addict|withdrawal|buprenorph|methadone/i, 49], [/schizophren|psychos|psychotic|delusion|hallucinat|clozapine/i, 40],
    [/depress|mania|manic|bipolar|mood|lithium/i, 30], [/obsess|OCD|compuls|panic|phobi|anxiety|GAD/i, 11], [/PTSD|post-traumatic|trauma|acute stress/i, 47], [/adjustment/i, 10],
    [/dissociat|conversion|hysteri|functional neuro/i, 17], [/somatoform|somatic symptom|hypochondr|bodily distress/i, 45], [/factitious|malinger|munchausen/i, 23],
    [/impulse|kleptomania|pyromania|gambling|gaming/i, 25], [/sexual|gender|paraphil|dhat/i, 43], [/sleep|insomnia|narcolep|parasomnia/i, 44], [/premenstrual|PMDD/i, 34],
    [/geriatric|elderly|old age|late life/i, 53], [/consultation|liaison/i, 15], [/psychosomatic|chronic pain|pain/i, 41],
    [/community|NMHP|DMHP|primary care|tele-?MANAS|national mental health/i, 14], [/rehabilit/i, 52], [/cultur|koro|culture-bound/i, 16],
    [/movement disorder|tardive|dystonia|akathisia|parkinson|extrapyramidal|neuroleptic malignant/i, 31], [/antipsychotic|antidepressant|mood stabili|pharmacokinet|pharmacodynam|drug interaction|benzodiaz|serotonin syndrome|psychopharm/i, 39],
    [/cognitive behaviou?r|CBT|psychotherap|behaviou?r therapy|family therapy|interpersonal therapy|supportive|motivational|group therapy|counsel/i, 42],
    [/defen[cs]e mechanism|freud|psychodynam|psychoanaly|ego|transference/i, 36], [/psychological test|psychometr|intelligence test|projective|rorschach|thematic apperception|MMPI|IQ/i, 38],
    [/neuropsycholog/i, 33], [/memory|amnesi/i, 27], [/learning theor|conditioning|reinforcement|operant|classical conditioning/i, 26], [/emotional intelligence/i, 21],
    [/personality/i, 8], [/classif|ICD|DSM/i, 7], [/genet|chromosom|heritab|twin|adoption/i, 6], [/HPA|cortisol|neuroendocrin|immun|cytokine/i, 5],
    [/EEG|evoked potential|chronobiolog|circadian|polysomno/i, 4], [/imaging|MRI|\bCT\b|PET|SPECT/i, 3], [/neurotransmit|dopamine|serotonin|GABA|glutamate|neurochem|receptor/i, 2],
    [/neuroanatom|frontal lobe|limbic|basal ganglia|temporal lobe|parietal/i, 1], [/statistic|research|study design|sample size|bias|p value|confidence interval|meta-analysis|randomi[sz]ed/i, 46],
    [/emergenc|violen|agitat|rapid tranquil/i, 20], [/history taking|mental status|case presentation/i, 12], [/transcultural/i, 51]
  ];
  function guess(t) { const hit = KW.find(([rx]) => rx.test(t)); return hit ? hit[1] : 0; }

  const SAMPLES = [
    ['A', 2019, 'II', 10, 'Discuss the aetiology and management of treatment-resistant schizophrenia.'], ['A', 2019, 'II', 10, 'Write short notes on neuroleptic malignant syndrome.'],
    ['A', 2020, 'I', 10, 'Discuss the dopamine hypothesis of schizophrenia.'], ['A', 2020, 'III', 10, 'Discuss the salient features of the Mental Healthcare Act, 2017.'],
    ['A', 2021, 'II', 10, 'Discuss the management of acute mania.'], ['A', 2021, 'IV', 10, 'Discuss the differential diagnosis of dementia.'],
    ['A', 2022, 'III', 10, 'Discuss the assessment and management of autism spectrum disorder.'], ['A', 2022, 'I', 10, 'Discuss study designs in psychiatric research.'],
    ['A', 2023, 'II', 10, 'Discuss the management of alcohol withdrawal syndrome.'], ['A', 2023, 'III', 10, 'Discuss family interventions in schizophrenia.'],
    ['B', 2019, 'I', 10, 'Discuss the functional anatomy of the frontal lobes.'], ['B', 2019, 'II', 10, 'Discuss lithium: pharmacology, indications and monitoring.'],
    ['B', 2020, 'III', 10, 'Discuss the role of the psychiatrist in assessing criminal responsibility.'], ['B', 2020, 'IV', 10, 'Discuss the aetiology and management of delirium.'],
    ['B', 2021, 'II', 10, 'Discuss the management of obsessive-compulsive disorder.'], ['B', 2021, 'II', 10, 'Write short notes on catatonia.'],
    ['B', 2022, 'III', 10, 'Discuss the National Mental Health Programme.'], ['B', 2022, 'IV', 10, 'Write short notes on anti-NMDA receptor encephalitis.'],
    ['B', 2023, 'II', 10, 'Discuss the assessment of a patient who has attempted suicide.'], ['B', 2024, 'I', 10, 'Discuss operant conditioning and its applications.'],
    ['C', 2020, 'II', 10, 'Discuss the clinical features and course of schizophrenia.'], ['C', 2021, 'II', 10, 'Classify antidepressants and discuss serotonin syndrome.'],
    ['C', 2022, 'II', 10, 'Discuss the medical complications of anorexia nervosa.'], ['C', 2022, 'III', 10, 'Discuss the management of ADHD in a school-age child.'],
    ['C', 2023, 'I', 10, 'Write short notes on confidence intervals.'], ['C', 2023, 'IV', 10, 'Discuss the psychiatric manifestations of endocrine disorders.'],
    ['C', 2024, 'II', 10, 'Discuss electroconvulsive therapy: indications and contraindications.'], ['C', 2024, 'III', 10, 'Discuss the Rights of Persons with Disabilities Act, 2016.'],
    ['C', 2025, 'II', 10, 'Discuss the management of postpartum psychosis.'], ['C', 2025, 'IV', 20, 'Discuss recent advances in the treatment of schizophrenia.']
  ].map((x, i) => ({ id: 'smp' + i, u: 'Sample University ' + x[0], y: x[1], s: i % 2 ? 'Main' : 'Supplementary', p: x[2], n: (i % 10) + 1, mk: x[3], ty: x[3] >= 15 ? 'Long essay' : 'Short essay', tg: guess(x[4]), sub: '', t: x[4], sample: true }));

  let bank = D.store.get('atlas', null);
  /* The charts show real papers only. Invented questions appear in the charts only in a demonstration the reader asks for,
     and it lasts until the page is left. Mock papers and answer writing may still practise on them, labelled as samples. */
  let showSamples = false;
  const own = () => (bank || []).length > 0;
  function Q() { return showSamples ? SAMPLES : (bank || []); }
  function P2() { return own() ? bank : SAMPLES; }   // practice pool
  function saveBank() { D.store.set('atlas', bank || []); }

  /* ---------- filters and atlas ---------- */
  let selTopic = null;
  function filtered() {
    const u = $('fUni').value, p = $('fPaper').value, fy = +$('fFrom').value || 0;
    return Q().filter((q) => (!u || q.u === u) && (!p || q.p === p) && (!fy || q.y >= fy));
  }
  function fillFilters() {
    const qs = Q(); const us = Array.from(new Set(qs.map((q) => q.u))).sort(); const ys = Array.from(new Set(qs.map((q) => q.y))).sort();
    const keepU = $('fUni').value, keepY = $('fFrom').value;
    $('fUni').innerHTML = '<option value="">All universities</option>' + us.map((u) => '<option>' + D.esc(u) + '</option>').join('');
    $('fFrom').innerHTML = '<option value="">All years</option>' + ys.map((y) => '<option>' + y + '</option>').join('');
    if (us.indexOf(keepU) >= 0) $('fUni').value = keepU; if (ys.map(String).indexOf(keepY) >= 0) $('fFrom').value = keepY;
    $('mUni').innerHTML = '<option value="">All universities in the bank</option>' + us.map((u) => '<option>' + D.esc(u) + '</option>').join('');
  }
  function render() {
    $('sampleBar').hidden = !showSamples; $('atlas').classList.toggle('demo', showSamples);
    const empty = !own() && !showSamples; $('emptyBox').hidden = !empty; $('atlasBody').hidden = empty; if (empty) return;
    const qs = filtered(), byMarks = $('fCount').value === 'm';
    const cnt = {}, last = {};
    qs.forEach((q) => { if (!q.tg) return; cnt[q.tg] = (cnt[q.tg] || 0) + (byMarks ? (+q.mk || 0) : 1); last[q.tg] = Math.max(last[q.tg] || 0, q.y); });
    const topics = Object.keys(cnt).map(Number).sort((a, b) => cnt[b] - cnt[a] || a - b);
    const us = new Set(qs.map((q) => q.u)), ys = qs.map((q) => q.y);
    $('stats').innerHTML = qs.length ? '<span><b>' + qs.length + '</b>question' + (qs.length === 1 ? '' : 's') + '</span><span><b>' + us.size + '</b>universit' + (us.size === 1 ? 'y' : 'ies') + '</span><span><b>' + Math.min(...ys) + (Math.max(...ys) !== Math.min(...ys) ? ' to ' + Math.max(...ys) : '') + '</b></span><span><b>' + topics.length + '</b>of 53 topics asked</span>' : '<span>No questions match. Change the filters, or add papers.</span>';
    if (!qs.length) { $('bars').innerHTML = '<div class="panel"><p style="margin:0">Nothing matches these filters. <a href="#add">Add your university\'s papers</a>, or change the filters.</p></div>'; $('topicBox').innerHTML = '<p class="muted" style="margin:0">Pick a topic to see its questions.</p>'; $('heat').innerHTML = ''; $('due').innerHTML = ''; return; }
    const max = Math.max(...topics.map((t) => cnt[t]));
    $('bars').innerHTML = topics.slice(0, 18).map((t) => '<button type="button" class="bar" data-t="' + t + '" aria-pressed="' + (selTopic === t) + '"><span class="lab">' + D.esc(TOP[t - 1]) + '</span><span class="trk"><i style="width:' + Math.round(cnt[t] / max * 100) + '%"></i></span><span class="n">' + cnt[t] + '</span></button>').join('') + (topics.length > 18 ? '<p class="small muted">And ' + (topics.length - 18) + ' more topics with fewer questions.</p>' : '');
    if (!selTopic || !cnt[selTopic]) selTopic = topics[0];
    renderTopic(selTopic, qs, last);
    const yrs = []; for (let y = Math.min(...ys); y <= Math.max(...ys); y++) yrs.push(y);
    const top8 = topics.slice(0, 8);
    const grid = {}; qs.forEach((q) => { if (top8.indexOf(q.tg) >= 0) { const k = q.tg + ':' + q.y; grid[k] = (grid[k] || 0) + 1; } });
    $('heat').style.gridTemplateColumns = 'minmax(9em,14em) repeat(' + yrs.length + ',minmax(2.4em,1fr))';
    $('heat').innerHTML = '<div></div>' + yrs.map((y) => '<div class="yr">' + String(y).slice(2) + '</div>').join('') + top8.map((t) => '<div class="lab">' + D.esc(TOP[t - 1]) + '</div>' + yrs.map((y) => { const v = grid[t + ':' + y] || 0; const bg = v === 0 ? 'var(--soft)' : 'color-mix(in srgb,var(--plan2) ' + Math.min(100, 35 + v * 25) + '%,var(--bg))'; return '<div class="c" style="background:' + bg + ';color:' + (v >= 2 ? '#fff' : 'var(--ink)') + '" aria-label="' + D.esc(TOP[t - 1]) + ', ' + y + ': ' + v + '">' + (v || '') + '</div>'; }).join('')).join('');
    const thisY = D.today().getFullYear();
    const due = topics.filter((t) => last[t] < thisY - 2).sort((a, b) => last[a] - last[b]);
    $('due').innerHTML = due.length ? '<ul style="margin:0;padding-left:20px">' + due.slice(0, 10).map((t) => '<li>' + D.esc(TOP[t - 1]) + ' <span class="small muted">(last ' + last[t] + ')</span></li>').join('') + '</ul>' : '<p class="muted" style="margin:0">None. Every topic in this bank was asked in the last three years.</p>';
  }
  function renderTopic(t, qs, last) {
    const list = qs.filter((q) => q.tg === t).sort((a, b) => b.y - a.y);
    const kits = X.seminars.filter((s) => (s.nmc || []).indexOf(t) >= 0);
    $('topicBox').innerHTML = '<div class="small muted">NMC topic ' + t + '</div><h3 style="margin:2px 0 6px">' + D.esc(TOP[t - 1]) + '</h3><p class="small">' + list.length + ' question' + (list.length === 1 ? '' : 's') + ', last asked in ' + (last[t] || '') + '.</p>' +
      '<div class="qlist"><ul>' + list.slice(0, 12).map((q) => '<li>' + D.esc(q.t) + '<div class="small muted">' + D.esc(q.u) + ', ' + q.y + ', Paper ' + D.esc(q.p) + (q.mk ? ', ' + q.mk + ' marks' : '') + '</div></li>').join('') + '</ul></div>' +
      (kits.length ? '<p style="margin:10px 0 0"><b>Kits for this topic:</b> ' + kits.map((s) => '<a href="academics.html#' + s.id + '">' + D.esc(s.t) + '</a>').join('; ') + '</p>' : '');
  }
  $('bars').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; selTopic = +b.dataset.t; render(); if (window.innerWidth < 820) $('topicBox').scrollIntoView({ behavior: 'smooth' }); });
  ['fUni', 'fPaper', 'fFrom', 'fCount'].forEach((id) => $(id).addEventListener('change', render));
  $('hideSamples').addEventListener('click', () => { showSamples = false; fillFilters(); render(); countMsg(); });
  $('showDemo').addEventListener('click', () => { showSamples = true; fillFilters(); render(); $('sampleBar').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });

  /* ---------- add questions ---------- */
  let pending = [];
  const topicOpts = (sel) => '<option value="0">Choose a topic</option>' + TOP.map((t, i) => '<option value="' + (i + 1) + '"' + (sel === i + 1 ? ' selected' : '') + '>' + (i + 1) + '. ' + D.esc(t) + '</option>').join('');
  $('aYear').value = D.today().getFullYear();
  $('aParse').addEventListener('click', () => {
    const lines = $('aBulk').value.split(/\n+/).map((l) => l.trim()).filter((l) => l.length > 3);
    if (!lines.length) { $('aMsg').textContent = 'Paste at least one question.'; return; }
    pending = lines.map((l) => {
      let mk = 0; const m = l.match(/[([]\s*(\d{1,2})\s*(marks?)?\s*[)\]]\s*$/i) || l.match(/(\d{1,2})\s*marks?\s*$/i);
      if (m) { mk = +m[1]; l = l.replace(m[0], '').trim(); }
      const nm = l.match(/^(Q\s*)?(\d{1,2})\s*[.)\]:-]\s*/i); let n = 0; if (nm) { n = +nm[2]; l = l.slice(nm[0].length); }
      return { t: l, mk: mk || 10, n: n, tg: guess(l), sub: '' };
    });
    $('aMsg').textContent = pending.length + ' question' + (pending.length === 1 ? '' : 's') + ' found. Check the topics, then save.';
    renderBulk();
  });
  function renderBulk() {
    if (!pending.length) { $('bulkBox').innerHTML = ''; return; }
    $('bulkBox').innerHTML = '<div class="scroll"><table class="bulk stack"><thead><tr><th>Question</th><th class="num">Marks</th><th>NMC topic</th><th>Subtopic</th><th></th></tr></thead><tbody>' +
      pending.map((q, i) => '<tr data-i="' + i + '"><td data-l="Question"><textarea data-f="t" aria-label="Question ' + (i + 1) + '">' + D.esc(q.t) + '</textarea></td><td data-l="Marks"><input data-f="mk" type="number" min="1" max="50" value="' + q.mk + '" style="width:5em" aria-label="Marks"></td><td data-l="Topic"><select data-f="tg" aria-label="Topic">' + topicOpts(q.tg) + '</select></td><td data-l="Subtopic"><input data-f="sub" aria-label="Subtopic" value="' + D.esc(q.sub) + '"></td><td><button type="button" class="small" data-pdel="' + i + '">Remove</button></td></tr>').join('') +
      '</tbody></table></div><div class="row" style="margin-top:10px"><button type="button" class="primary" id="aSave">Save ' + pending.length + ' to the bank</button></div>';
    $('aSave').addEventListener('click', savePending);
  }
  $('bulkBox').addEventListener('input', (e) => { const tr = e.target.closest('tr[data-i]'); if (!tr) return; const q = pending[+tr.dataset.i]; const f = e.target.dataset.f; if (!q || !f) return; q[f] = f === 'mk' || f === 'tg' ? +e.target.value : e.target.value; });
  $('bulkBox').addEventListener('click', (e) => { const b = e.target.closest('[data-pdel]'); if (!b) return; pending.splice(+b.dataset.pdel, 1); renderBulk(); });
  function savePending() {
    const u = $('aUni').value.trim(), y = +$('aYear').value;
    if (!u || !(y > 1990)) { $('aMsg').textContent = 'Add the university and the year first.'; $('aUni').focus(); return; }
    const untagged = pending.filter((q) => !q.tg).length;
    bank = bank || []; showSamples = false;
    const keys = new Set(bank.map(key));
    let added = 0;
    pending.forEach((q, i) => { const o = { id: 'q' + Date.now().toString(36) + i, u: u, y: y, s: $('aSess').value, p: $('aPaper').value, n: q.n || i + 1, mk: q.mk, ty: q.mk >= 15 ? 'Long essay' : 'Short essay', tg: q.tg || 0, sub: q.sub, t: q.t }; if (!keys.has(key(o))) { bank.push(o); keys.add(key(o)); added++; } });
    saveBank(); pending = []; renderBulk(); $('aBulk').value = '';
    $('aMsg').textContent = 'Saved ' + added + '.' + (untagged ? ' ' + untagged + ' had no topic; they are kept but left out of the charts until tagged.' : '');
    fillFilters(); render(); countMsg();
  }
  function key(q) { return [q.u, q.y, q.s || '', q.p, String(q.t).toLowerCase().replace(/[^a-z0-9]+/g, '')].join('|'); }

  /* ---------- mock paper ---------- */
  const PRF = D.getProfile() || {};
  if (PRF.pat && (PRF.pat.ln || PRF.pat.sn)) {
    const pp = PRF.pat, val = [pp.ln ? pp.ln + 'x' + pp.lm : '', pp.sn ? pp.sn + 'x' + pp.sm : ''].filter(Boolean).join('+');
    const o = document.createElement('option'); o.value = val; o.textContent = 'My paper: ' + [pp.ln ? pp.ln + ' long (' + pp.lm + ' marks)' : '', pp.sn ? pp.sn + ' short (' + pp.sm + ' marks)' : ''].filter(Boolean).join(' and ');
    $('mPattern').insertBefore(o, $('mPattern').firstChild); $('mPattern').value = val;
  }
  const COURSE = (D.COURSES && D.COURSES[PRF.course] ? D.COURSES[PRF.course].n : 'MD Psychiatry');   /* 0.50: DPM and DNB after a diploma are no longer printed as MD Psychiatry */
  /* 0.50: the headings built in are those of the NMC guideline for the MD in Psychiatry. The regulations of 2023 name Paper IV as recent advances and list three papers for a diploma (read on 1 January 2027), so the sheet says whose scheme decides. */
  const note50 = (p) => 'A practice paper made by this toolkit, not the paper of any university or board. The paper headings are those of the NMC guideline for the MD in Psychiatry' + (p === 'IV' ? '; the Post-Graduate Medical Education Regulations 2023 name Paper IV as recent advances' : '') + (PRF.course === 'dpm' ? '; for a diploma those regulations list three theory papers' : '') + '. The scheme of your own university or board decides what you sit.';
  $('mMake').addEventListener('click', makePaper);
  function makePaper() {
    const p = $('mPaper').value, u = $('mUni').value, pat = $('mPattern').value, w = $('mWeight').value;
    const parts = pat.split('+').map((s) => { const m = s.split('x'); return { n: +m[0], mk: +m[1] }; });
    const pool = P2().filter((q) => q.p === p && (!u || q.u === u) && q.t);
    const freq = {}, last = {}; pool.forEach((q) => { freq[q.tg] = (freq[q.tg] || 0) + 1; last[q.tg] = Math.max(last[q.tg] || 0, q.y); });
    const used = new Set(), usedText = new Set(); const out = [];
    const thisY = D.today().getFullYear();
    const syl = D.syl ? D.syl.all() : {}; const covered = {}; X.seminars.forEach((sm) => { if (syl[sm.id]) (sm.nmc || []).forEach((n) => { covered[n] = true; }); });
    function weight(q) { if (w === 'freq') return 1 + (freq[q.tg] || 0); if (w === 'due') return 1 + Math.max(0, thisY - (last[q.tg] || thisY)); if (w === 'weak') return covered[q.tg] ? 1 : 6; return 1; }
    function pick(cands) {
      cands = cands.filter((q) => !usedText.has(q.t) && !(q.tg && used.has(q.tg)));
      if (!cands.length) return null;
      const tot = cands.reduce((a, q) => a + weight(q), 0); let r = Math.random() * tot;
      for (const q of cands) { r -= weight(q); if (r <= 0) return q; } return cands[cands.length - 1];
    }
    const practice = X.seminars.filter((s) => s.p === p).map((s) => ({ t: s.e, tg: (s.nmc || [])[0] || 0, practice: true, src: 'Practice question, Seminar in a Box' }));
    parts.forEach((part) => {
      for (let i = 0; i < part.n; i++) {
        let q = pick(pool.filter((x) => part.mk >= 15 ? (+x.mk >= 15) : true)) || pick(pool) || pick(practice);
        if (!q) q = practice[Math.floor(Math.random() * practice.length)];
        if (!q) break;
        used.add(q.tg); usedText.add(q.t);
        out.push({ t: q.t, mk: part.mk, src: q.practice ? q.src : (q.u + ', ' + q.y + (q.sample ? ' (sample)' : '')) });
      }
    });
    const total = out.reduce((a, q) => a + q.mk, 0);
    const title = X.papers[p];
    $('mOut').innerHTML = '<div class="paper" id="paperSheet"><h3>' + COURSE + ': mock examination</h3><div class="sub">' + D.esc(title) + '<br>Time: 3 hours. Maximum marks: ' + total + '. Answer all questions.<br>' + D.esc(note50(p)) + '</div><ol>' + out.map((q) => '<li>' + D.esc(q.t) + ' <button type="button" class="small noprint" style="min-height:30px;padding:2px 8px;font-size:13px" data-wq="' + D.esc(q.t) + '" data-mk="' + q.mk + '">Practise</button> <b style="float:right;padding-left:10px">(' + q.mk + ')</b></li>').join('') + '</ol></div>' +
      '<div class="row noprint" style="margin-top:10px"><button type="button" class="primary small" id="pCopy">Copy</button><button type="button" class="small" id="pWord">Download Word file</button><button type="button" class="small" id="pAgain">Make another</button></div>' +
      '<details style="margin-top:12px"><summary>Where each question came from</summary><div><ol>' + out.map((q) => '<li class="small">' + D.esc(q.src) + '</li>').join('') + '</ol></div></details>';
    const text = [COURSE + ': mock examination', title, 'Time: 3 hours. Maximum marks: ' + total + '. Answer all questions.', note50(p), ''].concat(out.map((q, i) => (i + 1) + '. ' + q.t + ' (' + q.mk + ')')).join('\n');
    $('pCopy').addEventListener('click', () => D.copy(text));
    $('pWord').addEventListener('click', () => D.saveFile('Mock paper ' + p + '.docx', D.docx([{ h: 1, t: COURSE + ': mock examination' }, { p: title }, { p: 'Time: 3 hours. Maximum marks: ' + total + '. Answer all questions.' }, { p: note50(p) }].concat(out.map((q, i) => ({ p: (i + 1) + '. ' + q.t + ' (' + q.mk + ' marks)' }))))));
    $('pAgain').addEventListener('click', makePaper);
  }

  /* ---------- share and import ---------- */
  const COLS = ['university', 'year', 'session', 'paper', 'question_no', 'marks', 'type', 'topic_no', 'topic', 'subtopic', 'question'];
  function countMsg() { const n = (bank || []).length; $('cCount').textContent = n ? 'You have ' + n + ' question' + (n === 1 ? '' : 's') + ' of your own on this device.' : 'You have not added any questions yet. Sample questions are never exported.'; }
  $('cTemplate').addEventListener('click', () => D.saveFile('Past paper template.csv', D.toCSV([COLS]), 'text/csv'));
  $('cExport').addEventListener('click', () => {
    if (!(bank || []).length) { D.toast('No questions of your own to export yet'); return; }
    D.saveFile('Past papers ' + D.iso(D.today()) + '.csv', D.toCSV([COLS].concat(bank.map((q) => [q.u, q.y, q.s || '', q.p, q.n || '', q.mk || '', q.ty || '', q.tg || '', q.tg ? TOP[q.tg - 1] : '', q.sub || '', q.t]))), 'text/csv');
  });
  $('cCopy').addEventListener('click', () => {
    if (!(bank || []).length) { D.toast('No questions of your own yet'); return; }
    D.copy(bank.map((q) => q.u + ', ' + q.y + ', Paper ' + q.p + (q.n ? ', Q' + q.n : '') + (q.mk ? ' (' + q.mk + ' marks)' : '') + ': ' + q.t + (q.tg ? ' [' + TOP[q.tg - 1] + ']' : '')).join('\n'));
  });
  $('cFile').addEventListener('change', async (e) => {
    try {
      const rows = D.parseCSV(await D.readFile(e.target));
      const hi = rows.findIndex((r) => r.map((c) => c.trim().toLowerCase()).indexOf('question') >= 0);
      if (hi < 0) throw new Error('no header');
      const h = rows[hi].map((c) => c.trim().toLowerCase()); const col = (name) => h.indexOf(name);
      bank = bank || []; const keys = new Set(bank.map(key)); let added = 0, skipped = 0;
      rows.slice(hi + 1).forEach((r, i) => {
        const g = (name) => { const c = col(name); return c >= 0 ? String(r[c] || '').trim() : ''; };
        const t = g('question'), y = parseInt(g('year'), 10), p = g('paper').replace(/^paper\s*/i, '').toUpperCase();
        if (!t || !(y > 1990) || ['I', 'II', 'III', 'IV'].indexOf(p) < 0) { skipped++; return; }
        let tg = parseInt(g('topic_no'), 10); if (!(tg >= 1 && tg <= 53)) tg = guess(t);
        const mk = parseInt(g('marks'), 10) || 10;
        const o = { id: 'i' + Date.now().toString(36) + i, u: g('university') || 'Unknown university', y: y, s: g('session'), p: p, n: parseInt(g('question_no'), 10) || 0, mk: mk, ty: g('type') || (mk >= 15 ? 'Long essay' : 'Short essay'), tg: tg, sub: g('subtopic'), t: t };
        if (keys.has(key(o))) { skipped++; return; } bank.push(o); keys.add(key(o)); added++;
      });
      saveBank(); showSamples = false; fillFilters(); render(); countMsg();
      $('cMsg').textContent = 'Imported ' + added + ' question' + (added === 1 ? '' : 's') + (skipped ? '; skipped ' + skipped + ' duplicates or incomplete rows' : '') + '.';
    } catch (err) { $('cMsg').textContent = 'That file could not be read. Use the template\'s columns and save it as CSV.'; }
    e.target.value = '';
  });
  $('cClear').addEventListener('click', async () => {
    if (!(await D.confirmBox('Delete all questions?', 'This removes every question you added or imported on this device. Export them first if you need them.', 'Delete'))) return;
    bank = []; saveBank(); showSamples = false; D.store.set('atlasNoSamples', true); fillFilters(); render(); countMsg();
  });


  /* ---------- answer-writing practice ---------- */
  const CMDS = {
    critical: { n: 'Critically evaluate', re: /\bcritical(ly)?\b|\bappraise\b|\bevaluate\b|\banaly[sz]e\b/i, want: 'Judgement: how strong the evidence is, where it falls short, and whether it applies here.', sk: ['What it is, and what is claimed', 'Evidence for, with key studies', 'Evidence against and limitations: design, bias, generalisability', 'How far it applies in India', 'A balanced conclusion'] },
    compare: { n: 'Compare and contrast, or differentiate', re: /\bcompar|\bcontrast|\bdifferentiat|\bdistinguish|\bdifferences? between\b/i, want: 'Similarities and differences, side by side.', sk: ['One line on each', 'A table of six to ten features', 'The key similarities', 'Why the differences matter clinically'] },
    manage: { n: 'Management or approach', re: /\bmanag|\btreat|\bapproach to\b/i, want: 'A practical plan, from assessment to follow-up.', sk: ['Assessment: history, MSE, risk and investigations', 'Setting: OPD or admission; consent and the Mental Healthcare Act', 'Short term: biological, psychological and social', 'Long term: maintenance, relapse prevention and rehabilitation', 'Special groups: pregnancy, children, older adults, comorbidity', 'The guidelines you follow, named: IPS, NICE, Maudsley'] },
    recent: { n: 'Recent advances', re: /\brecent advances?\b|\badvances in\b|\bnewer\b|\bupdate\b/i, want: 'What has changed in the last five to ten years, with years and sources.', sk: ['Diagnosis and classification', 'Neurobiology', 'Treatment: drugs, neuromodulation and psychotherapies', 'Indian research, law or services', 'Where the field is heading'] },
    classify: { n: 'Classify', re: /\bclassif/i, want: 'A named classification, laid out clearly.', sk: ['The system used, and its source', 'A table or tree', 'The limits of the classification'] },
    aet: { n: 'Aetiology or causes', re: /\baetiolog|\betiolog|\bcauses?\b|\bpathogenesis\b/i, want: 'The causes, organised and weighed by evidence.', sk: ['Biological', 'Psychological', 'Social', 'Predisposing, precipitating and perpetuating factors', 'How strong the evidence is for each'] },
    discuss: { n: 'Discuss', re: /\bdiscuss\b/i, want: 'The topic from several sides, with evidence, ending in your own reasoned view.', sk: ['Introduction: definition, why it matters, Indian data', 'Aetiology', 'Clinical features and assessment', 'Management', 'Controversies: evidence for and against', 'Indian context: law, guidelines and services', 'Conclusion'] },
    describe: { n: 'Describe or explain', re: /\bdescribe\b|\bexplain\b|\belaborate\b|\belucidate\b/i, want: 'An orderly account of what something is and how it works, without arguing a case.', sk: ['Definition', 'Types or classification', 'Features, in a logical order', 'Course or mechanism', 'Significance or management, briefly', 'A diagram or table'] },
    define: { n: 'Define, or what is', re: /\bdefine\b|\bdefinition\b|\bwhat is\b|\bwhat are\b/i, want: 'A precise definition, then what makes it distinct.', sk: ['The definition, with its source: ICD-11 or DSM-5-TR', 'Key features', 'An example', 'Why it matters clinically'] },
    list: { n: 'Enumerate, list or outline', re: /\benumerate\b|\blist\b|\boutline\b/i, want: 'A numbered list, most important first.', sk: ['Numbered points, most important first', 'One line each', 'A closing line if the marks allow'] },
    short: { n: 'Short note', re: /\bshort notes?\b|\bwrite briefly\b|\bbrief note\b|\bnote on\b/i, want: 'The essentials, in compact headings.', sk: ['Definition', 'Four to six key points under subheadings', 'One diagram or table', 'A one-line conclusion'] }
  };
  const RUBW = ['Answered the question asked, in the form its command word needs', 'Clear structure: headings in a logical order', 'Covered the key points the marks call for', 'Used Indian data, law or guidelines where they apply', 'Used a diagram, table or flowchart', 'Accurate and up to date'];
  const ERRS = [
    ['know', 'Needed more content', 'Read the topic in one standard textbook, then answer the same question again within a week.'],
    ['org', 'Poorly organised', 'Spend the first two minutes on headings, using the skeleton for the command word.'],
    ['ex', 'Too few examples', 'Add one clinical example or Indian study to each main section.'],
    ['misread', 'Misread the question', 'Underline the command word and the scope before you plan.'],
    ['prio', 'Did not put the important points first', 'Lead with what carries the marks; save detail for questions that need it.'],
    ['crit', 'No critical analysis', 'For discuss and evaluate questions, give evidence for and against, then your view.'],
    ['time', 'Ran out of time', 'Keep to the clock. When time is up, move on and come back at the end.'],
    ['old', 'Out-of-date information', 'Check ICD-11, DSM-5-TR and recent Indian guidelines for the topic.'],
    ['irr', 'Irrelevant detail', 'Cut anything that does not answer the command word.'],
    ['untidy', 'Untidy or hard to read', 'Write short paragraphs under headings, and underline key terms.']
  ];
  let WN = D.store.get('writing', null) || [];
  let wScores = {}, wTimer = null, wEnd = 0;
  function detect(q) { const hits = Object.keys(CMDS).filter((k) => CMDS[k].re.test(q || '')); return hits; }
  function perMark() { const m = Math.max(60, Math.min(240, +$('wPaperMin').value || 180)); return (m - 10) / 100; }
  function wGuide() {
    const q = $('wQ').value.trim(), mk = +$('wMk').value;
    let hits = detect(q); if (!hits.length) hits = [mk <= 5 ? 'short' : 'discuss'];
    const c = CMDS[hits[0]], mins = Math.round(mk * perMark());
    $('wGuide').innerHTML = '<div class="wsk"><h4>' + (q ? 'This question asks you to: ' : 'If no command word is found: ') + D.esc(c.n.toLowerCase()) + '</h4><p style="margin:0">' + D.esc(c.want) + '</p><ol>' + c.sk.map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ol>' +
      (hits.length > 1 ? '<p class="small" style="margin:6px 0 0">It also asks: ' + hits.slice(1).map((h) => D.esc(CMDS[h].n.toLowerCase())).join('; ') + '. Give each part space in proportion.</p>' : '') +
      '<p class="small" style="margin:8px 0 0"><b>Time:</b> about ' + mins + ' minutes for ' + mk + ' marks, including two minutes to plan.</p></div>';
    return mins;
  }
  $('wRub').innerHTML = RUBW.map((r, i) => '<div class="wr"><span>' + D.esc(r) + '</span><span class="opts" role="group" aria-label="' + D.esc(r) + '">' + [0, 1, 2].map((v) => '<button type="button" class="small" data-wr="' + i + '" data-v="' + v + '" aria-pressed="false">' + v + '</button>').join('') + '</span></div>').join('');
  $('wErr').innerHTML = ERRS.map(([k, l]) => '<label class="check"><input type="checkbox" name="wE" value="' + k + '"><span>' + D.esc(l) + '</span></label>').join('');
  $('wCmds').innerHTML = Object.keys(CMDS).map((k) => '<div class="wcmd"><b>' + D.esc(CMDS[k].n) + '.</b> ' + D.esc(CMDS[k].want) + '<br><span class="small muted">' + D.esc(CMDS[k].sk.join('; ')) + '</span></div>').join('');
  function wScore() {
    const n = Object.keys(wScores).length, tot = Object.values(wScores).reduce((a, b) => a + b, 0);
    $('wScore').textContent = n ? tot + ' of ' + (n * 2) + (n < RUBW.length ? ' so far' : '') + '. ' + (n === RUBW.length ? (tot >= 10 ? 'A strong answer.' : tot >= 7 ? 'Adequate. Work on the lowest row next time.' : 'Rewrite it with the skeleton, then mark it again.') : '') : '';
  }
  $('wRub').addEventListener('click', (e) => {
    const b = e.target.closest('[data-wr]'); if (!b) return; const i = +b.dataset.wr, v = +b.dataset.v;
    wScores[i] = v; document.querySelectorAll('[data-wr="' + i + '"]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.v === v))); wScore();
  });
  function tick() {
    const left = Math.round((wEnd - Date.now()) / 1000), a = Math.abs(left);
    $('wClock').textContent = (left < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
    $('wClock').classList.toggle('over', left < 0);
    if (left === 0) { D.toast('Time is up. Finish your sentence and stop.'); if (navigator.vibrate) navigator.vibrate(300); }
  }
  $('wGo').addEventListener('click', () => {
    if (wTimer) { clearInterval(wTimer); wTimer = null; $('wGo').textContent = 'Start the clock'; return; }
    const mins = wGuide(); wEnd = Date.now() + mins * 60000; tick(); wTimer = setInterval(tick, 1000); $('wGo').textContent = 'Stop the clock';
  });
  ['wQ', 'wMk', 'wPaperMin'].forEach((id) => $(id).addEventListener('input', wGuide));
  $('wMk').addEventListener('change', wGuide);
  $('wPick').addEventListener('click', () => {
    const mk = +$('wMk').value;
    let pool = P2().filter((q) => q.t && (+q.mk || 10) === mk); if (!pool.length) pool = P2().filter((q) => q.t);
    const prac = X.seminars.map((s) => ({ t: s.e, mk: 10 })).filter((q) => q.t);
    const pick = (pool.length ? pool : prac)[Math.floor(Math.random() * (pool.length || prac.length))];
    if (pick) { $('wQ').value = pick.t; if (+pick.mk && [5, 10, 15, 20].indexOf(+pick.mk) >= 0) $('wMk').value = String(+pick.mk); wGuide(); }
  });
  function wClear() { $('wQ').value = ''; $('wPlan').value = ''; $('wNote').value = ''; wScores = {}; document.querySelectorAll('[data-wr]').forEach((x) => x.setAttribute('aria-pressed', 'false')); document.querySelectorAll('[name=wE]').forEach((x) => { x.checked = false; }); if (wTimer) { clearInterval(wTimer); wTimer = null; } $('wGo').textContent = 'Start the clock'; $('wClock').textContent = ''; wScore(); wGuide(); }
  $('wReset').addEventListener('click', wClear);
  $('wSave').addEventListener('click', () => {
    const q = $('wQ').value.trim(); if (!q) { D.toast('Add the question first'); $('wQ').focus(); return; }
    const errs = Array.from(document.querySelectorAll('[name=wE]:checked')).map((x) => x.value);
    const n = Object.keys(wScores).length;
    WN.push({ id: 'w' + Date.now().toString(36), d: D.iso(D.today()), q: q, mk: +$('wMk').value, cmd: (detect(q)[0] || ''), sc: n ? Object.values(wScores).reduce((a, b) => a + b, 0) : null, of: n * 2, err: errs, note: $('wNote').value.trim(), plan: $('wPlan').value.trim() });
    if (D.store.set('writing', WN) === false) { WN.pop(); return; }   /* 0.52: refused by the browser: the boxes keep what was written */
    wClear(); wBook(); D.toast('Saved to your error notebook');
  });
  function wBook() {
    if (!WN.length) { $('wNotebook').innerHTML = '<h3 style="margin-top:0">Your answer notebook</h3><p class="muted">Mark and save an answer, and your patterns show up here.</p>'; return; }
    const cnt = {}; WN.forEach((a) => (a.err || []).forEach((e) => { cnt[e] = (cnt[e] || 0) + 1; }));
    const top = ERRS.filter(([k]) => cnt[k]).sort((a, b) => cnt[b[0]] - cnt[a[0]]);
    const max = Math.max(1, ...Object.values(cnt));
    const scored = WN.filter((a) => a.of), avg = scored.length ? scored.reduce((x, a) => x + a.sc / a.of, 0) / scored.length : null;
    $('wNotebook').innerHTML = '<h3 style="margin-top:0">Your answer notebook</h3><p>' + WN.length + ' answer' + (WN.length === 1 ? '' : 's') + ' practised' + (avg !== null ? '; average ' + Math.round(avg * 100) + '% on the checklist' : '') + '.</p>' +
      (top.length ? '<h4 style="margin:10px 0 4px">Fix these first</h4>' + top.slice(0, 2).map(([k, l, fix]) => '<p style="margin:.3em 0"><b>' + D.esc(l) + '.</b> ' + D.esc(fix) + '</p>').join('') +
        '<div class="bars" style="margin-top:10px">' + top.map(([k, l]) => '<div class="rowb"><span>' + D.esc(l) + '</span><div class="meter"><i style="width:' + Math.round(cnt[k] / max * 100) + '%"></i></div><span class="num" style="text-align:right">' + cnt[k] + '</span></div>').join('') + '</div>' : '') +
      '<details style="margin-top:10px"><summary>All answers</summary><ul class="small">' + WN.slice().reverse().map((a) => '<li>' + D.esc(D.fmt(D.parseD(a.d))) + ': ' + D.esc(a.q.length > 90 ? a.q.slice(0, 90) + '...' : a.q) + ' (' + a.mk + ' marks' + (a.of ? ', ' + a.sc + ' of ' + a.of : '') + ')' + (a.note ? '. Next time: ' + D.esc(a.note) : '') + (a.plan ? '. Your headings: ' + D.esc(a.plan.replace(/\s*\n\s*/g, '; ')) : '') + ' <button type="button" class="small" data-wdel="' + a.id + '">Remove</button></li>').join('') + '</ul></details>' +
      '<div class="row" style="margin-top:10px"><button type="button" class="small" id="wCopy">Copy notebook</button></div>';
    $('wCopy').addEventListener('click', () => D.copy(['Answer notebook', ''].concat(top.map(([k, l, fix]) => l + ' (' + cnt[k] + '): ' + fix), [''], WN.map((a) => a.d + ' | ' + a.mk + ' marks | ' + (a.of ? a.sc + '/' + a.of + ' | ' : '') + a.q + (a.note ? ' | Next time: ' + a.note : ''))).join('\n')));
  }
  $('wNotebook').addEventListener('click', (e) => { const b = e.target.closest('[data-wdel]'); if (!b) return; WN = WN.filter((a) => a.id !== b.dataset.wdel); D.store.set('writing', WN); wBook(); });
  function practise(t, mk) { $('wQ').value = t; if ([5, 10, 15, 20].indexOf(+mk) >= 0) $('wMk').value = String(+mk); wGuide(); location.hash = '#writing'; }
  $('mOut').addEventListener('click', (e) => { const b = e.target.closest('[data-wq]'); if (!b) return; practise(b.dataset.wq, b.dataset.mk); });
  wGuide(); wBook();
  const wLink = () => { const qa = /^#writing:/.test(location.hash) ? D.hashArg() : ''; if (qa) { $('wQ').value = qa; $('wMk').value = '20'; wGuide(); } };
  wLink(); window.addEventListener('hashchange', wLink);

  fillFilters(); render(); countMsg();
  D.tabs($('tabs'));
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['atlas.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
