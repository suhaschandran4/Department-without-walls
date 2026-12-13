/* Department Without Walls (PG Edition), added in 0.19:
   the one-line summary, a rehearsal for the thesis viva, a plan for a two-year course, and a directory of rating scales.
   Only the two-year plan is stored, on this device. Nothing here is sent anywhere. */
(function () {
  var D = window.DWW; if (!D) return;
  var esc = D.esc, $ = function (id) { return document.getElementById(id); };
  var IDS = /\b(\d{6,}|uhid|ip no|op no|mrd|aadhaar)\b/i;
  var wc = function (t) { return (String(t).trim().match(/\S+/g) || []).length; };

  /* ====================== the one-line summary ====================== */
  if ($('olBox')) {
    var stop = function (s) { s = s.trim().replace(/\s+/g, ' '); if (!s) return ''; s = s.charAt(0).toUpperCase() + s.slice(1); return /[.?!]$/.test(s) ? s : s + '.'; };
    var build = function () {
      var who = $('olWho').value.trim(), what = $('olWhat').value.trim(), now = $('olNow').value.trim(), ask = $('olAsk').value.trim();
      var first = (who + ' ' + what).trim(), line = [stop(first), stop(now), stop(ask)].filter(Boolean).join(' ');
      var notes = [], all = [who, what, now, ask].join(' ');
      if (!who) notes.push('Say who: an age band, the sex, and one thing already known about them.');
      if (!what) notes.push('Say what is happening, in clinical words, and for how long.');
      if (!now) notes.push('Say what matters right now: the risk, the change, or the result you are waiting for.');
      if (!ask) notes.push('Say what you are asking for. A senior who is not told will have to guess.');
      var n = wc(line);
      if (n > 60) notes.push('At ' + n + ' words this is a paragraph. Keep the history for when you are asked.');
      if (IDS.test(all)) notes.push('This looks like a hospital or ID number. Leave it out.');
      if (/\b(mr|mrs|ms|shri|smt|kumari)\.?\s+[A-Z]/.test(all)) notes.push('Leave the name out here. On a real call, give it only when asked.');
      var vague = all.match(/\b(unwell|not well|not doing well|not okay|disturbed|abnormal behaviou?r|psychiatric complaints|behaving strangely|k\/c\/o|c\/o)\b/i);
      if (vague) notes.push('"' + vague[0] + '" could mean anything. Say what was seen or said.');
      $('olOut').innerHTML = line ? '<p class="olline" id="olLine">' + esc(line) + '</p><p class="small muted">' + n + (n === 1 ? ' word' : ' words') + '. Say it aloud once: it should fit in one or two breaths.</p>' + (notes.length ? '<ul class="absnotes">' + notes.map(function (x) { return '<li class="flag">' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="small">Nothing is missing. Now say it aloud.</p>') : '<p class="small muted">Fill in the four parts and build the line.</p>';
    };
    $('olGo').addEventListener('click', build);
    $('olCopy').addEventListener('click', function () { var l = $('olLine'); if (l) D.copy(l.textContent); else D.toast('Build the line first'); });
    $('olClear').addEventListener('click', function () { ['olWho', 'olWhat', 'olNow', 'olAsk'].forEach(function (i) { $(i).value = ''; }); $('olOut').innerHTML = ''; $('olWho').focus(); });
    var PR = [
      ['11 pm, the orthopaedic ward', 'A 45-year-old man was admitted two days ago after a road accident, with a fractured leg. Tonight the nurse says he is "behaving strangely". He is sweating, his hands shake, he picks at the sheet and says there are insects on the wall. His wife says he drinks about a quarter bottle of whisky every evening and has had none since the accident. Pulse 118. He does not know what day it is. The orthopaedic resident asks you for "something to make him sleep". You are about to telephone your senior.',
       'A 45-year-old man, two days after admission for a fractured leg, has become confused tonight, with tremor, sweating, visual hallucinations and a pulse of 118. He drinks every day and has had no alcohol for two days. I think this is alcohol withdrawal with delirium, and I am asking you to see him with me now.',
       'The time course comes first, because two days without alcohol is the clue. The vital sign is in the line, because it is what makes this urgent. The request is specific.'],
      ['Noon, the outpatient clinic', 'A 16-year-old girl is brought by her mother because she "is not studying". Seen alone, she says she has felt low for two months and has stopped eating with the family. Last week she swallowed about ten of her mother\'s tablets and told nobody. She was sleepy for a day. Asked whether she would do it again, she says she does not know. Her examinations begin in a week. Her mother is waiting outside and says she has to leave by one o\'clock.',
       'A 16-year-old girl with two months of low mood took an overdose of about ten tablets a week ago, which nobody knew about until today. She cannot say that she would not do it again, and her mother, who is waiting outside, has not been told. I need you to see her with me before they leave.',
       'The reason she was brought, poor studying, is left out: it is not why you are calling. What the family does not yet know is in the line, because the senior has to plan that conversation.'],
      ['The medical ward, a referral "for depression, not eating"', 'A 68-year-old woman was admitted five days ago with pneumonia. The nurse says she was chatty on admission and has hardly spoken for two days. She follows you with her eyes and does not answer. When you lift her arm, it stays in the air. She has taken only sips of water since yesterday. Her daughter says she was treated for depression years ago. Her usual tablets were not continued on admission, and nobody knows what they were.',
       'A 68-year-old woman, five days into an admission for pneumonia, has been mute and almost motionless for two days, holds postures and is hardly drinking. She had depression in the past, and her usual medicines, which nobody has identified, were stopped on admission. I think this may be catatonia, and I am asking you to see her today because she is not taking fluids.',
       'The referral said depression. The line says what you found, and names your own impression as an impression. The missing medicine list is included because finding it is the next job.']
    ];
    $('olPrac').innerHTML = PR.map(function (p, i) {
      return '<div class="panel" style="margin-bottom:14px"><h4 style="margin-top:0">' + esc(p[0]) + '</h4><p class="fict">Fictional.</p><p>' + esc(p[1]) + '</p><div class="field"><label for="olp' + i + '">Your line</label><textarea id="olp' + i + '" rows="3"></textarea></div>' +
        '<div class="row"><button type="button" data-olp="' + i + '">Show one way to say it</button><span class="small muted" role="status" id="olm' + i + '"></span></div><div id="olo' + i + '"></div></div>';
    }).join('');
    $('olPrac').addEventListener('click', function (e) {
      var b = e.target.closest('[data-olp]'); if (!b) return; var i = +b.getAttribute('data-olp');
      if (wc($('olp' + i).value) < 8) { $('olm' + i).textContent = 'Write your own line first.'; return; }
      $('olm' + i).textContent = '';
      $('olo' + i).innerHTML = '<div class="note" style="margin-top:10px"><p><b>One way, from an unreviewed draft.</b> ' + esc(PR[i][2]) + '</p><p class="small" style="margin-bottom:0">' + esc(PR[i][3]) + '</p></div>';
    });
  }

  /* ====================== thesis viva ====================== */
  if ($('tvBox')) {
    var TQ = [
      ['The question', ['Why did you choose this topic?', 'What was already known, and what does your study add?', 'State your research question in one sentence.', 'What was your hypothesis, and where is it written down?']],
      ['The design', ['Why this design and not another?', 'What would a stronger design have been, and why did you not use it?', 'What is the main source of bias in your study?']],
      ['The sample', ['How did you arrive at your sample size?', 'Who was left out by your inclusion and exclusion criteria?', 'How many people refused or dropped out, and how might they differ from those who stayed?', 'How were participants chosen? Is that a random sample?']],
      ['The measures', ['Why this scale? Has it been validated in your population and in the language you used?', 'Who made the ratings, and what did they know about the participant?', 'How did you check that your ratings were reliable?']],
      ['The analysis', ['Why this statistical test?', 'What does your main p value mean, in plain words?', 'What is the confidence interval of your main result, and what does it tell you?', 'How did you deal with missing data?', 'You made many comparisons. What does that do to your results?']],
      ['The results', ['What is your single most important finding?', 'Did anything in your results surprise you?', 'Is the difference you found large enough to matter to a patient?', 'Does your study show a cause, or an association?']],
      ['Ethics', ['What did participants consent to, and in what language?', 'What did you do when a participant was found to be at risk?', 'Where are the data kept, and who can see them?']],
      ['Limits, and what next', ['What are the three main limitations of your study?', 'To whom can your results be generalised?', 'If you had one more year, what would you do?', 'Will you publish it? Where, and what is stopping you?']]
    ];
    var FLAT = []; TQ.forEach(function (g) { g[1].forEach(function (q) { FLAT.push([g[0], q]); }); });
    var set = [], at = 0, tick = null, left = 0;
    var clock = function () { var m = Math.floor(left / 60), s = left % 60; $('tvClock').textContent = m + ':' + (s < 10 ? '0' : '') + s; };
    var stopClock = function () { if (tick) { clearInterval(tick); tick = null; } };
    var show = function () {
      stopClock(); left = 120;
      if (at >= set.length) {
        $('tvOut').innerHTML = '<div class="panel"><h4 style="margin-top:0">Five answered. Ask yourself</h4><ul><li>Did I answer the question that was asked, or the one I had prepared?</li><li>Did I give a number where a number was wanted?</li><li>Did I name a limitation before I was pushed to?</li><li>Where did I say "I think" when I could have said what I did?</li></ul><p class="small muted" style="margin-bottom:0">Take the question you answered worst to your guide.</p></div>';
        return;
      }
      $('tvOut').innerHTML = '<div class="panel"><p class="small muted" style="margin:0">Question ' + (at + 1) + ' of ' + set.length + ': ' + esc(set[at][0]) + '</p><p class="tvq">' + esc(set[at][1]) + '</p><p class="tvclock" id="tvClock" aria-live="off">2:00</p>' +
        '<div class="row"><button type="button" class="primary" id="tvStart">Start two minutes, and answer aloud</button><button type="button" id="tvNext">' + (at === set.length - 1 ? 'Finish' : 'Next question') + '</button></div><p class="small muted" role="status" id="tvMsg" style="margin-bottom:0"></p></div>';
    };
    $('tvGo').addEventListener('click', function () {
      var pool = FLAT.slice(), pick = [];
      while (pick.length < 5 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      set = pick; at = 0; show(); $('tvOut').scrollIntoView({ block: 'nearest' });
    });
    $('tvOut').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'tvNext') { at++; show(); return; }
      if (b.id === 'tvStart') {
        stopClock(); left = 120; clock(); $('tvMsg').textContent = '';
        tick = setInterval(function () { left--; if (!$('tvClock')) { stopClock(); return; } clock(); if (left <= 0) { stopClock(); $('tvMsg').textContent = 'Two minutes. An examiner would have moved on.'; } }, 1000);
      }
    });
    $('tvAll').innerHTML = TQ.map(function (g) { return '<details class="rvroom"><summary><b>' + esc(g[0]) + '</b><span>' + g[1].length + ' questions</span></summary><div class="chnb"><ul>' + g[1].map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div></details>'; }).join('');
  }

  /* ====================== a plan for a two-year course ====================== */
  if ($('p24Box')) {
    var P = D.store.get('plan24', null) || { course: 'dnb2', join: '', items: [] };
    P.items = P.items || [];
    var save = function () { D.store.set('plan24', P); };
    var addM = function (d, k) { var x = new Date(d.getFullYear(), d.getMonth() + k, 1), last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), last)); return x; };
    var FOCUS = ['Settle in: the call rules, safety, your logbook and the wards. If your course has a thesis, agree the topic and write the protocol.',
      'Core clinical work: assessments, case records and presentations. Ask to be observed once with a patient.',
      'The postings your course lays down outside the main ward. If you have a thesis, data collection is under way.',
      'The half-way mark. Ask a teacher to go through your logbook with you, and list what you have not yet seen.',
      'Close the gaps on that list. Thesis: finish collecting, analyse and write.',
      'Psychotherapy cases and the groups of patients you have seen least. Begin timed theory answers.',
      'Revision paper by paper. One timed answer a week, and long-case practice with a batchmate.',
      'Mock examinations, viva practice, and your case records in order.'];
    var COURSE = { dnb2: 'DNB after a diploma', dpm: 'DPM', other: 'Another two-year course' };
    var draw24 = function () {
      $('p24Course').value = P.course; $('p24Join').value = P.join || '';
      var j = P.join ? D.parseD(P.join) : null, out = $('p24Out');
      if (!j) { out.innerHTML = '<p class="muted">Enter the date you joined to see the two years laid out.</p>'; $('p24List').innerHTML = ''; return; }
      var t = D.today(), k = (t.getFullYear() - j.getFullYear()) * 12 + (t.getMonth() - j.getMonth()) + (t.getDate() >= j.getDate() ? 1 : 0);
      var where = k < 1 ? 'You have not started yet.' : (k > 24 ? 'The two years are complete.' : 'You are in month ' + k + ' of 24.');
      var h = '<p class="p24now"><b>' + where + '</b></p><ol class="p24q">';
      for (var q = 0; q < 8; q++) {
        var a = addM(j, q * 3), b = addM(j, q * 3 + 3); b = D.addDays ? D.addDays(b, -1) : b;
        var on = k >= q * 3 + 1 && k <= q * 3 + 3;
        h += '<li' + (on ? ' class="on"' : '') + '><b>Months ' + (q * 3 + 1) + ' to ' + (q * 3 + 3) + '</b> <span class="small muted">' + esc(D.fmt(a)) + ' to ' + esc(D.fmt(b)) + (on ? ' (now)' : '') + '</span><br>' + esc(FOCUS[q]) + '</li>';
      }
      h += '</ol>';
      var fixed = [['Half-way review', addM(j, 12), 'Ask for it. Nobody may offer.'], ['Two years complete', addM(j, 24), '']];
      if (P.course === 'dnb2') fixed.unshift(['Thesis protocol due', D.addDays(j, 90), 'From the NBEMS notice of 2023: within 90 days of joining. Check the current notice.'], ['Thesis due', addM(j, 15), 'From the NBEMS notice of 2023: within 15 months of joining. Check the current notice.']);
      fixed.sort(function (x, y) { return x[1] - y[1]; });
      h += '<h4>Dates worked out from your joining date</h4><table class="stack"><thead><tr><th>What</th><th>Date</th><th>Note</th></tr></thead><tbody>' + fixed.map(function (f) { return '<tr><td data-l="What">' + esc(f[0]) + '</td><td data-l="Date">' + esc(D.fmt(f[1])) + '</td><td data-l="Note">' + esc(f[2]) + '</td></tr>'; }).join('') + '</tbody></table>';
      if (P.course !== 'dnb2') h += '<p class="small muted">No thesis or examination dates are filled in for this course, because this toolkit has not checked them. Add the dates your university or board gives you below.</p>';
      out.innerHTML = h;
      var L = P.items.slice().sort(function (x, y) { return (x.d || '') < (y.d || '') ? -1 : 1; });
      $('p24List').innerHTML = L.length ? '<ul class="loglist">' + L.map(function (it) {
        return '<li><label class="chk" style="padding:0"><input type="checkbox" data-p24done="' + esc(it.id) + '"' + (it.done ? ' checked' : '') + '><span' + (it.done ? ' style="text-decoration:line-through"' : '') + '>' + esc(it.t) + (it.d ? ' <span class="small muted">' + esc(D.fmt(D.parseD(it.d))) + '</span>' : '') + '</span></label><button type="button" class="small" data-p24del="' + esc(it.id) + '" aria-label="Remove ' + esc(it.t) + '">Remove</button></li>';
      }).join('') + '</ul>' : '<p class="muted">No dates of your own yet.</p>';
    };
    $('p24Course').addEventListener('change', function (e) { P.course = e.target.value; save(); draw24(); });
    $('p24Join').addEventListener('change', function (e) { P.join = e.target.value; save(); draw24(); });
    $('p24Add').addEventListener('submit', function (e) {
      e.preventDefault(); var t = $('p24T').value.trim(), d = $('p24D').value, m = $('p24Msg');
      if (!t) { m.textContent = 'Write what the date is for.'; return; }
      if (IDS.test(t)) { m.textContent = 'That looks like an ID number. Leave it out.'; return; }
      P.items.push({ id: Date.now().toString(36), t: t.slice(0, 140), d: d, done: false }); save(); $('p24T').value = ''; $('p24D').value = ''; m.textContent = 'Added.'; draw24();
    });
    $('p24List').addEventListener('click', function (e) {
      var b = e.target.closest('[data-p24del]'); if (!b) return;
      P.items = P.items.filter(function (x) { return x.id !== b.getAttribute('data-p24del'); }); save(); draw24();
    });
    $('p24List').addEventListener('change', function (e) {
      var c = e.target.closest('[data-p24done]'); if (!c) return;
      P.items.forEach(function (x) { if (x.id === c.getAttribute('data-p24done')) x.done = c.checked; }); save(); draw24();
    });
    $('p24Word').addEventListener('click', function () {
      var j = P.join ? D.parseD(P.join) : null; if (!j) { D.toast('Enter your joining date first'); return; }
      var b = [{ h: 1, t: 'My 24 months' }, { kv: ['Course', COURSE[P.course] || ''] }, { kv: ['Joined', D.fmt(j)] }, { h: 2, t: 'Quarter by quarter' }];
      for (var q = 0; q < 8; q++) b.push({ li: 'Months ' + (q * 3 + 1) + ' to ' + (q * 3 + 3) + ' (from ' + D.fmt(addM(j, q * 3)) + '): ' + FOCUS[q] });
      if (P.course === 'dnb2') { b.push({ h: 2, t: 'Thesis dates (NBEMS notice of 2023: check the current notice)' }); b.push({ li: 'Protocol: ' + D.fmt(D.addDays(j, 90)) }); b.push({ li: 'Thesis: ' + D.fmt(addM(j, 15)) }); }
      b.push({ h: 2, t: 'My own dates' });
      if (P.items.length) P.items.forEach(function (it) { b.push({ li: (it.done ? '[done] ' : '') + it.t + (it.d ? ': ' + D.fmt(D.parseD(it.d)) : '') }); }); else b.push({ p: 'None entered.' });
      b.push({ p: 'From Department Without Walls, a draft for review. The quarter-by-quarter suggestions are not from any regulation. Your board, your university and your department decide.' });
      (D.saveFile0 || D.saveFile)('My 24 months.docx', (D.docx0 || D.docx)(b));
    });
    draw24();
  }

  /* ====================== rating scales ====================== */
  if ($('scBox')) {
    var AC = { free: 'No permission needed, by the owner\'s statement', lic: 'Permission or a licence is needed', chk: 'Check the owner\'s terms' };
    var S = [
      ['PHQ-9', 'Mood and anxiety', 'Depression: screening and severity', 'Self-report', '9 items', 'free', 'One item asks about thoughts of self-harm. Someone must read every completed form the same day.'],
      ['GAD-7', 'Mood and anxiety', 'Anxiety: screening and severity', 'Self-report', '7 items', 'free', ''],
      ['Hamilton Depression Rating Scale (HAM-D, HDRS)', 'Mood and anxiety', 'Severity of depression', 'Clinician', '17 items in the usual version', 'chk', 'Several versions exist. Say which one you used.'],
      ['Montgomery-Asberg Depression Rating Scale (MADRS)', 'Mood and anxiety', 'Severity of depression, and change with treatment', 'Clinician', '10 items', 'chk', ''],
      ['Hamilton Anxiety Rating Scale (HAM-A)', 'Mood and anxiety', 'Severity of anxiety', 'Clinician', '14 items', 'chk', ''],
      ['Beck Depression Inventory-II (BDI-II)', 'Mood and anxiety', 'Severity of depression', 'Self-report', '21 items', 'lic', 'Sold by a test publisher.'],
      ['Edinburgh Postnatal Depression Scale (EPDS)', 'Mood and anxiety', 'Screening for depression around childbirth', 'Self-report', '10 items', 'chk', 'It has an item on self-harm: read every form the same day.'],
      ['Geriatric Depression Scale (GDS)', 'Mood and anxiety', 'Depression in older adults', 'Self-report, or read aloud', '30 items; a short form has 15', 'chk', ''],
      ['DASS-21', 'Mood and anxiety', 'Depression, anxiety and stress', 'Self-report', '21 items', 'chk', ''],
      ['Young Mania Rating Scale (YMRS)', 'Mania and psychosis', 'Severity of mania', 'Clinician', '11 items', 'chk', ''],
      ['Brief Psychiatric Rating Scale (BPRS)', 'Mania and psychosis', 'General psychopathology', 'Clinician', '18 items in the usual version', 'chk', ''],
      ['Positive and Negative Syndrome Scale (PANSS)', 'Mania and psychosis', 'Positive, negative and general symptoms in schizophrenia', 'Clinician, after an interview', '30 items', 'lic', 'Since March 2025, permission is handled by Mapi Research Trust. Raters need training.'],
      ['SANS and SAPS', 'Mania and psychosis', 'Negative and positive symptoms', 'Clinician', '', 'chk', ''],
      ['Calgary Depression Scale for Schizophrenia (CDSS)', 'Mania and psychosis', 'Depression in people with schizophrenia', 'Clinician', '9 items', 'chk', ''],
      ['Clinical Global Impression (CGI)', 'Mania and psychosis', 'Overall severity, and overall improvement', 'Clinician', 'Two single ratings in common use', 'chk', 'Quick, and only as good as the rater\'s experience.'],
      ['Yale-Brown Obsessive Compulsive Scale (Y-BOCS)', 'Obsessive-compulsive disorder', 'Severity of obsessions and compulsions', 'Clinician', '10 severity items, with a symptom checklist', 'chk', 'A children\'s version exists.'],
      ['AUDIT', 'Alcohol and other substances', 'Hazardous and harmful drinking', 'Self-report or interview', '10 items', 'chk', 'Developed by the World Health Organization.'],
      ['CIWA-Ar', 'Alcohol and other substances', 'Severity of alcohol withdrawal', 'Clinician', '10 items', 'chk', 'It guides monitoring. It does not replace your unit\'s protocol or a senior\'s review.'],
      ['Clinical Opiate Withdrawal Scale (COWS)', 'Alcohol and other substances', 'Severity of opioid withdrawal', 'Clinician', '11 items', 'chk', ''],
      ['ASSIST', 'Alcohol and other substances', 'Screening for involvement with alcohol, tobacco and other substances', 'Interview', '8 questions', 'chk', 'Developed by the World Health Organization.'],
      ['Fagerstrom Test for Nicotine Dependence', 'Alcohol and other substances', 'Nicotine dependence in smokers', 'Self-report', '6 items', 'chk', ''],
      ['Hindi Mental State Examination (HMSE)', 'Cognition and old age', 'Cognitive screening, made for people with little schooling', 'Clinician', '', 'chk', ''],
      ['Mini-Mental State Examination (MMSE)', 'Cognition and old age', 'Cognitive screening', 'Clinician', 'Scored out of 30', 'lic', 'Under copyright, and published by Psychological Assessment Resources. Scores depend on schooling and language.'],
      ['Montreal Cognitive Assessment (MoCA)', 'Cognition and old age', 'Cognitive screening, including mild impairment', 'Clinician', 'Scored out of 30', 'moca', 'Scores depend on schooling and language.'],
      ['Addenbrooke\'s Cognitive Examination (ACE-III)', 'Cognition and old age', 'Five cognitive domains', 'Clinician', 'Scored out of 100', 'chk', ''],
      ['Neuropsychiatric Inventory (NPI)', 'Cognition and old age', 'Behavioural and psychological symptoms in dementia', 'Interview with a carer', '12 domains', 'chk', ''],
      ['Confusion Assessment Method (CAM)', 'Cognition and old age', 'Detecting delirium', 'Clinician', '4 features', 'chk', ''],
      ['Abnormal Involuntary Movement Scale (AIMS)', 'Movements and side effects', 'Tardive dyskinesia', 'Clinician, by examination', '12 items', 'chk', 'Learn the examination from someone who does it well.'],
      ['Barnes Akathisia Rating Scale', 'Movements and side effects', 'Akathisia', 'Clinician', '4 items', 'chk', ''],
      ['Simpson-Angus Scale', 'Movements and side effects', 'Drug-induced parkinsonism', 'Clinician, by examination', '10 items', 'chk', ''],
      ['Bush-Francis Catatonia Rating Scale', 'Movements and side effects', 'Catatonia: screening and severity', 'Clinician, by examination', '23 items; the first 14 are used as a screen', 'chk', ''],
      ['Strengths and Difficulties Questionnaire (SDQ)', 'Children and adolescents', 'Emotional and behavioural difficulties, and strengths', 'Parent, teacher or young person', '25 items', 'chk', ''],
      ['Vanderbilt ADHD rating scales', 'Children and adolescents', 'ADHD symptoms and impairment', 'Parent and teacher forms', '', 'chk', ''],
      ['SNAP-IV', 'Children and adolescents', 'ADHD and oppositional symptoms', 'Parent or teacher', '', 'chk', ''],
      ['Conners rating scales', 'Children and adolescents', 'ADHD and related problems', 'Parent, teacher or young person', '', 'lic', 'Sold by a test publisher.'],
      ['Child Behavior Checklist (CBCL)', 'Children and adolescents', 'A broad range of emotional and behavioural problems', 'Parent', '', 'lic', 'Sold by its publisher.'],
      ['M-CHAT-R/F', 'Children and adolescents', 'Screening toddlers for autism', 'Parent, with a follow-up interview', '20 items', 'chk', 'A screen, not a diagnosis.'],
      ['Indian Scale for Assessment of Autism (ISAA)', 'Children and adolescents', 'Assessment of autism, used in certification in India', 'Clinician', '40 items', 'chk', ''],
      ['INCLEN Diagnostic Tool for Autism Spectrum Disorder (INDT-ASD)', 'Children and adolescents', 'Diagnosis of autism, developed in India', 'Clinician', '', 'chk', ''],
      ['Childhood Autism Rating Scale (CARS-2)', 'Children and adolescents', 'Severity of autism', 'Clinician', '15 items', 'lic', 'Sold by a test publisher.'],
      ['Vineland Social Maturity Scale, Indian adaptation', 'Children and adolescents', 'Social and adaptive functioning', 'Interview with a carer', '', 'chk', 'It gives a social quotient. That is not an IQ.'],
      ['WHODAS 2.0', 'Functioning, disability and risk', 'Functioning and disability across conditions', 'Self-report, interview or proxy', '36 items; a short form has 12', 'chk', 'Developed by the World Health Organization.'],
      ['Indian Disability Evaluation and Assessment Scale (IDEAS)', 'Functioning, disability and risk', 'Disability due to mental illness, used in certification in India', 'Clinician', '4 areas, and duration of illness', 'chk', 'Certification follows the notified guidelines and is done by the authorised board, not by a resident alone.'],
      ['Global Assessment of Functioning (GAF)', 'Functioning, disability and risk', 'Overall functioning', 'Clinician', 'One rating', 'chk', 'From DSM-IV. DSM-5 no longer uses it.'],
      ['WHOQOL-BREF', 'Functioning, disability and risk', 'Quality of life', 'Self-report', '26 items', 'chk', 'Developed by the World Health Organization.'],
      ['Columbia Suicide Severity Rating Scale (C-SSRS)', 'Functioning, disability and risk', 'Suicidal thoughts and behaviour', 'Clinician interview', '', 'chk', 'No scale predicts suicide. A scale supports an assessment and never replaces one.'],
      ['Insomnia Severity Index (ISI)', 'Sleep', 'Severity of insomnia', 'Self-report', '7 items', 'chk', ''],
      ['Pittsburgh Sleep Quality Index (PSQI)', 'Sleep', 'Sleep quality over the past month', 'Self-report', '19 items', 'chk', ''],
      ['MINI International Neuropsychiatric Interview', 'Diagnostic interviews', 'A short structured diagnostic interview', 'Trained interviewer', '', 'chk', ''],
      ['Structured Clinical Interview for DSM-5 (SCID-5)', 'Diagnostic interviews', 'A structured diagnostic interview', 'Trained clinician', '', 'lic', 'Sold by its publisher.']
    ];
    var groups = []; S.forEach(function (s) { if (groups.indexOf(s[1]) < 0) groups.push(s[1]); });
    $('scG').innerHTML = '<option value="">All groups</option>' + groups.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('');
    var acc = function (s) { return s[5] === 'moca' ? 'Free for clinical use by health professionals and hospitals. The owner asks those who give the test to be trained and certified. Research needs permission.' : AC[s[5]]; };
    var drawS = function () {
      var q = $('scQ').value.trim().toLowerCase(), g = $('scG').value, a = $('scA').value;
      var L = S.filter(function (s) { return (!g || s[1] === g) && (!a || s[5] === a || (a === 'chk' && s[5] === 'moca')) && (!q || (s[0] + ' ' + s[2] + ' ' + s[1]).toLowerCase().indexOf(q) >= 0); });
      $('scCount').textContent = L.length + ' of ' + S.length + ' scales';
      $('scOut').innerHTML = L.length ? '<table class="stack sctab"><thead><tr><th>Scale</th><th>What it measures</th><th>Who rates</th><th>Size</th><th>Use and notes</th></tr></thead><tbody>' + L.map(function (s) {
        return '<tr><td data-l="Scale"><div><b>' + esc(s[0]) + '</b><br><span class="small muted">' + esc(s[1]) + '</span></div></td><td data-l="Measures">' + esc(s[2]) + '</td><td data-l="Who rates">' + esc(s[3]) + '</td><td data-l="Size">' + esc(s[4] || 'See the manual') + '</td><td data-l="Use and notes"><div><span class="sca sca-' + (s[5] === 'moca' ? 'chk' : s[5]) + '">' + esc(acc(s)) + '</span>' + (s[6] ? '<br>' + esc(s[6]) : '') + '</div></td></tr>';
      }).join('') + '</tbody></table>' : '<p class="muted">Nothing matches. Clear the search, or choose all groups.</p>';
    };
    ['scQ'].forEach(function (i) { $(i).addEventListener('input', drawS); });
    ['scG', 'scA'].forEach(function (i) { $(i).addEventListener('change', drawS); });
    drawS();
  }
})();
