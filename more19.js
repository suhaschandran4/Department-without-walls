/* Department Without Walls (PG Edition), added in 0.19:
   the one-line summary, a rehearsal for the thesis viva, a plan for a two-year course, and a directory of rating scales.
   Only the two-year plan is stored, on this device. Nothing here is sent anywhere. */
(function () {
  var D = window.DWW; if (!D) return;
  var esc = D.esc, $ = function (id) { return document.getElementById(id); };
  var IDS = /\b(\d{6,}|uhid|mrn|ip no|op no|cr no|mrd|aadhaar)\b/i;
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
       'A 68-year-old woman, five days into an admission for pneumonia, has been mute and almost motionless for two days, holds postures and is hardly drinking. She had depression in the past, and her usual medicines, which nobody has identified, were stopped on admission. I think this may be catatonia, and I am asking you to see her now because she is not taking fluids.',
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
      $('olo' + i).innerHTML = '<div class="note" style="margin-top:10px"><p><b>One way.</b> ' + esc(PR[i][2]) + '</p><p class="small" style="margin-bottom:0">' + esc(PR[i][3]) + '</p></div>';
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
    /* 0.35: one course profile. Until this tab is changed by hand it takes the course, the joining date and whether there is a thesis from My plan,
       and it says so; changed by hand, it says where it differs and offers My plan's details back */
    var MAIN = D.getProfile ? D.getProfile() : null, mainTwo = MAIN && !MAIN.example && (MAIN.course === 'dnb2' || MAIN.course === 'dpm') && MAIN.join ? MAIN : null;
    var mainThesis = function () { return mainTwo.course === 'dnb2' ? true : !mainTwo.noThesis; };
    var fromMain = function () { P.course = mainTwo.course; P.join = mainTwo.join; P.thesis = mainThesis(); P.mine = false; };
    if (mainTwo && !P.mine) fromMain();
    if (P.thesis === undefined) P.thesis = P.course === 'dnb2';
    var addM = function (d, k) { var x = new Date(d.getFullYear(), d.getMonth() + k, 1), last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), last)); return x; };
    var focusOf = function (q) {   /* 0.35: a course without a thesis is not told to finish one */
      var th = !!P.thesis;
      if (q === 0) return 'Settle in: the call rules, safety, your logbook and the wards.' + (th ? ' Agree the thesis topic and write the protocol.' : '');
      if (q === 2) return 'The postings your course lays down outside the main ward.' + (th ? ' Thesis: data collection is under way.' : '');
      if (q === 4) return 'Close the gaps on that list.' + (th ? ' Thesis: finish collecting, analyse and write.' : ' Ask to present a long case and to be observed doing it.');
      return FOCUS[q];
    };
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
      if ($('p24Thesis')) { $('p24Thesis').checked = !!P.thesis; $('p24Thesis').disabled = P.course === 'dnb2'; }
      if ($('p24Src')) {
        var nm = mainTwo ? COURSE[mainTwo.course] + ', joined ' + D.fmt(D.parseD(mainTwo.join)) + (mainThesis() ? '' : ', no thesis') : '';
        var same = mainTwo && P.course === mainTwo.course && P.join === mainTwo.join && !!P.thesis === mainThesis();
        $('p24Src').innerHTML = !mainTwo ? (MAIN && !MAIN.example && MAIN.join ? 'My plan is set for a three-year course, so this tab stands on its own.' : 'Nothing is set in My plan yet, so this tab stands on its own.')
          : (same ? 'Taken from <a href="#plan">My plan</a>: ' + esc(nm) + '. Change it there and this tab follows.' : 'This tab differs from <a href="#plan">My plan</a> (' + esc(nm) + '). It is kept apart, as a place to try another course or date. <button type="button" class="small" id="p24Sync">Use My plan\'s details</button>');
      }
      var j = P.join ? D.parseD(P.join) : null, out = $('p24Out');
      if (!j) { out.innerHTML = '<p class="muted">Enter the date you joined to see the two years laid out.</p>'; $('p24List').innerHTML = ''; return; }
      var t = D.today(), k = (t.getFullYear() - j.getFullYear()) * 12 + (t.getMonth() - j.getMonth()) + (t.getDate() >= j.getDate() ? 1 : 0);
      var where = k < 1 ? 'You have not started yet.' : (k > 24 ? 'The two years are complete.' : 'You are in month ' + k + ' of 24.');
      var h = '<p class="p24now"><b>' + where + '</b></p><ol class="p24q">';
      for (var q = 0; q < 8; q++) {
        var a = addM(j, q * 3), b = addM(j, q * 3 + 3); b = D.addDays ? D.addDays(b, -1) : b;
        var on = k >= q * 3 + 1 && k <= q * 3 + 3;
        h += '<li' + (on ? ' class="on"' : '') + '><b>Months ' + (q * 3 + 1) + ' to ' + (q * 3 + 3) + '</b> <span class="small muted">' + esc(D.fmt(a)) + ' to ' + esc(D.fmt(b)) + (on ? ' (now)' : '') + '</span><br>' + esc(focusOf(q)) + '</li>';
      }
      h += '</ol>';
      var fixed = [['Half-way review', addM(j, 12), 'Ask for it. Nobody may offer.'], ['Two years complete', addM(j, 24), '']];
      if (P.course === 'dnb2') fixed.unshift(['Thesis protocol: early planning date', D.addDays(j, 90), 'From the NBEMS notice of 2023: within 90 days of joining. NBEMS revised its provisions in 2026. Confirm for your batch.'], ['Thesis: early planning date', addM(j, 15), 'From the NBEMS notice of 2023: within 15 months of joining. Confirm for your batch.']);
      fixed.sort(function (x, y) { return x[1] - y[1]; });
      h += '<h4>Dates worked out from your joining date</h4><table class="stack"><thead><tr><th>What</th><th>Date</th><th>Note</th></tr></thead><tbody>' + fixed.map(function (f) { return '<tr><td data-l="What">' + esc(f[0]) + '</td><td data-l="Date">' + esc(D.fmt(f[1])) + '</td><td data-l="Note">' + esc(f[2]) + '</td></tr>'; }).join('') + '</tbody></table>';
      if (P.course !== 'dnb2') h += '<p class="small muted">No thesis or examination dates are filled in for this course, because this toolkit has not checked them. Add the dates your university or board gives you below.</p>';
      out.innerHTML = h;
      var L = P.items.slice().sort(function (x, y) { return (x.d || '') < (y.d || '') ? -1 : 1; });
      $('p24List').innerHTML = L.length ? '<ul class="loglist">' + L.map(function (it) {
        return '<li><label class="chk" style="padding:0"><input type="checkbox" data-p24done="' + esc(it.id) + '"' + (it.done ? ' checked' : '') + '><span' + (it.done ? ' style="text-decoration:line-through"' : '') + '>' + esc(it.t) + (it.d ? ' <span class="small muted">' + esc(D.fmt(D.parseD(it.d))) + '</span>' : '') + '</span></label><button type="button" class="small" data-p24del="' + esc(it.id) + '" aria-label="Remove ' + esc(it.t) + '">Remove</button></li>';
      }).join('') + '</ul>' : '<p class="muted">No dates of your own yet.</p>';
    };
    $('p24Course').addEventListener('change', function (e) { P.course = e.target.value; P.mine = true; if (P.course === 'dnb2') P.thesis = true; save(); draw24(); });
    $('p24Join').addEventListener('change', function (e) { P.join = e.target.value; P.mine = true; save(); draw24(); });
    if ($('p24Thesis')) $('p24Thesis').addEventListener('change', function (e) { P.thesis = e.target.checked; P.mine = true; save(); draw24(); });
    if ($('p24Src')) $('p24Src').addEventListener('click', function (e) { if (e.target.id !== 'p24Sync' || !mainTwo) return; fromMain(); save(); draw24(); $('p24Course').focus(); });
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
      b.push({ p: 'From Department Without Walls. The quarter-by-quarter suggestions are not from any regulation. Your board, your university and your department decide.' });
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
      ['CIWA-Ar', 'Alcohol and other substances', 'Severity of alcohol withdrawal', 'Clinician', '10 items', 'chk', 'It guides monitoring in a person who can answer its questions. It is not for a person with delirium. It does not replace your unit\'s protocol or a senior\'s review.'],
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

/* ---- MORE33 begin: added in PG 0.33 and Faculty 0.25. Four teaching exercises from the outside reviews of 21 December 2026:
   the missing sentence (role sheets to print), a bad performance that passes a checklist, a replay without the supervisor's voice,
   and the last teaching slot. All fictional. Nothing chosen or typed in them is kept, and none of them marks anybody. ---- */
(function () {
  'use strict';
  var D = window.DWW; if (!D) return;
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return D.esc ? D.esc(s) : String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* print one piece of the page by itself: it is copied into a holder that is the only thing a print shows */
  D.printSheet = function (html) {
    if (D.idStop && D.idStop('printed')) return;
    var h = $('printHost'); if (!h) { h = document.createElement('div'); h.id = 'printHost'; document.body.appendChild(h); }
    h.innerHTML = html; document.documentElement.classList.add('printhost');
    var done = function () { document.documentElement.classList.remove('printhost'); h.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    if (D.inClaude) { done(); if (D.printPage) D.printPage(); return; }
    try { window.print(); } catch (e) { done(); }
  };

  /* ================= 1. The missing sentence: four role sheets ================= */
  var LINES = function (n) { var s = ''; for (var i = 0; i < n; i++) s += '<div class="rs-line"></div>'; return s; };
  var SHEETS = [
    ['Resident', 'Give the next person one useful sentence',
      '<p>This is a fictional exercise. Use this page alone. Your colleague will be out of earshot and will receive only one sentence. Speak and write in the language that works best for the group.</p>' +
      '<h3>What you know</h3><p>Asha, a 20-year-old apprentice, has missed two follow-up visits. The register says: did not attend twice. A colleague will arrange the next contact. Your task today is to find out what Asha would like them to do.</p>' +
      '<p>The training clinic offers a morning or a late appointment. It can reach a person by a word at the desk, a call or a short message, each only with permission. Your colleague can ask for clarification. You cannot promise a particular appointment.</p>' +
      '<h3>Your three minutes</h3><p>Speak with Asha for up to two minutes. Take up to one minute to write a single sentence on a separate slip. Use no name. Hand only the slip to the colleague. Listen to what they plan to do without explaining what you meant.</p>' +
      '<p>After Asha has heard the plan, invite one change. Ask her permission before you share the revised line. It is fine to keep the first wording if it worked.</p>' +
      '<h3>My first sentence, if I want to rehearse it here</h3>' + LINES(3) + '<h3>What I would now say differently</h3>' + LINES(3)],
    ['The person', 'Asha: a private role sheet',
      '<p>Keep this page to yourself. Play the part in your own words. You never have to act an illness or tell anything from your own life. You may stop, or change roles, at any time.</p>' +
      '<h3>Your opening line</h3><p>"I do want to come back. The last two times just did not work."</p>' +
      '<h3>What matters to you</h3><p>Your workshop has moved you to a morning shift. You want to keep the apprenticeship and to attend the clinic. You can get here after 4 pm on Tuesdays. If that cannot be arranged, you want someone to talk through the options with you before anything is booked.</p>' +
      '<p>The number on file is a phone your family shares. You do not want the clinic to call or message it. You are at the desk today, and you want to talk about a late appointment before you leave. You do not want your employer contacted or told why you attend.</p>' +
      '<p>Offer these details naturally as the resident asks about the plan. If they have not asked, say "One thing about contacting me" before the conversation ends. This is not a memory trap.</p>' +
      '<h3>When you hear the colleague\'s plan</h3><p>Think of tomorrow. What would the colleague actually do? Could you come back? Is anything about the way they would reach you uncomfortable? You decide whether your private reasons need to travel with the request.</p>' +
      '<p>You may confirm the sentence, change it, or ask the resident to take something out. If it helps, begin with "I would like you to keep" or "Please change the part about".</p>' +
      '<h3>One thing I want the colleague to understand</h3>' + LINES(3) + '<p>"That works for me" is a good outcome too.</p>'],
    ['Receiving colleague', 'Read only the slip you are given',
      '<p>Stay out of earshot during the first conversation. Your job is to arrange a next contact in a fictional clinic. Act only in words: contact nobody and book nothing.</p>' +
      '<h3>What the clinic can do</h3><p>Offer a morning or a late appointment, speak at the desk, or reach someone by telephone or a short message, each only with permission. A time that is asked for may not be free. You may stop and ask a question before you act.</p>' +
      '<p>When the first slip arrives, read it silently. Then say exactly what you would do next: who you would speak to, by what means, and what you still need to confirm. Do not ask the resident to explain the case before your first answer.</p>' +
      '<h3>My first action</h3>' + LINES(3) + '<h3>What I assumed, or still need to check</h3>' + LINES(3) +
      '<h3>After the person has reviewed the plan</h3><p>Wait for a second slip, or for word that the first one stands. Say what you will do now. If a detail changed your action, name it. If the first sentence already worked, say which words made that possible.</p>' +
      '<h3>My action after the review</h3>' + LINES(3) + '<p>A question you could not settle is a useful finding. You do not need to finish the booking to have done this well.</p>'],
    ['Facilitator', 'Twelve minutes, then a different case next week',
      '<p>Print on one side. Give each person only their own page, with two blank slips and a pen. The colleague waits outside for the first conversation. Choose a language everyone shares. Agree that anyone may pause or decline. No clinical decision is being made.</p>' +
      '<table><thead><tr><th>Minutes</th><th>What you say</th></tr></thead><tbody>' +
      '<tr><td>0 to 3</td><td>"Asha and the resident have two minutes together. Then the resident sends one line to our colleague."</td></tr>' +
      '<tr><td>3 to 5</td><td>Bring the colleague back. "From this line alone, what will you do next? What is still unclear?" Ask the resident to listen without correcting.</td></tr>' +
      '<tr><td>5 to 8</td><td>"Asha, does that work for you? You can change one sentence, or keep it." Let the resident agree the wording with her before it is sent.</td></tr>' +
      '<tr><td>8 to 10</td><td>"What will happen now? What changed your mind?" If a second reader is free, give them only the revised slip.</td></tr>' +
      '<tr><td>10 to 12</td><td>"Which detail changed the action? Which personal detail could we have left out?" Agree one question to try next week. Destroy the slips.</td></tr></tbody></table>' +
      '<h3>What to listen for</h3><p>A way of making contact that the person agreed to, a time that can work, nothing disclosed without need, and a clear next question if the time is not free. One line that would work, to be read out only afterwards: "Discuss Tuesday after 4 pm with her at the desk today, agree alternatives if needed, and do not call or message."</p>' +
      '<h3>Seven days later: change what the person wants</h3><p>Keep the same opening line and the two missed visits. Tell the role player, in private, that mornings now work, that the desk is too public, and that she wants a call to her own number at an agreed time. These replace the old instructions, and she offers them openly. Does the resident ask again, or copy last week\'s answer?</p>' +
      '<h3>If the group wants to count</h3><p>Count, without names, the attempts in which the action matched what the person wanted, before and after her change. Count requests for clarification separately. A reader who does better the second time may only have heard the discussion.</p>']
  ];
  function sheet(i) {
    var s = SHEETS[i];
    return '<article class="rolesheet"><p class="rs-top">The missing sentence. Department Without Walls: a psychiatry teaching exercise. Sheet ' + (i + 1) + ' of 4: ' + esc(s[0]) + '</p><h2>' + esc(s[1]) + '</h2>' + s[2] +
      '<p class="rs-foot">Fictional. No real cases, no recording, no mark. Give the slips to the facilitator to destroy after the discussion.</p></article>';
  }
  D.missingSheets = function (which) { return (which === 'all' ? [0, 1, 2, 3] : [+which]).map(sheet).join(''); };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-msprint]'); if (!b) return;
    D.printSheet(D.missingSheets(b.getAttribute('data-msprint')));
  });
})();
/* ---- MORE33 end ---- */
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['more19.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
