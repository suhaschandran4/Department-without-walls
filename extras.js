/* Department Without Walls (PG Edition), added in 0.17:
   the unit phrasebook, five questions for the batch group, reading a question aloud, hearing your own answer, and scripts for a batchmate to play the patient.
   Nothing here is sent anywhere by the toolkit. A recording stays in the open tab and is never stored. */
(function () {
  var D = window.DWW; if (!D) return;
  var esc = D.esc, $ = function (id) { return document.getElementById(id); };
  var IDS = /\b(\d{6,}|uhid|mrn|ip no|op no|cr no|mrd|aadhaar)\b/i;
  function send(text) {
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    D.copy(text); D.toast('Copied. Paste it into your group.');
  }

  /* Review stamps and held parts on sections added in 0.17, for pages that do not load the forms engine. */
  if (!D.heldFor) D.heldFor = function (id) { return !!D.CFG.withhold && !(D.CFG.credits[id] || {}).r; };
  [].forEach.call(document.querySelectorAll('[data-held]'), function (el) {
    if (D.heldFor(el.getAttribute('data-held'))) el.innerHTML = '<div class="note warn"><p><b>Held back.</b> This part states rules. It is switched off in this copy of the toolkit.</p></div>';
  });
  [].forEach.call(document.querySelectorAll('[data-stamp]'), function (el) { var id = el.getAttribute('data-stamp'); if (id) el.outerHTML = D.stamp(id, el.getAttribute('data-what')); });

  /* ====================== the unit phrasebook ====================== */
  if ($('phBox')) {
    var G = [
      ['Starting', ['My name is Dr ___. I am a doctor in the psychiatry department.', 'Is it all right if I ask you some questions? You can stop me at any time.', 'What brought you to the hospital today?', 'Please tell me in your own words what has been happening.', 'When did this start?']],
      ['Mood and daily life', ['How has your mood been in the past two weeks?', 'Do you still enjoy the things you used to enjoy?', 'How are you sleeping?', 'How is your appetite?', 'Are you able to do your work or your daily tasks?']],
      ['Worry and fear', ['Do you worry a lot, or feel afraid without a clear reason?', 'Do you get sudden attacks of fear, with a racing heart or breathlessness?']],
      ['Unusual experiences', ['Do you hear voices when nobody is there?', 'What do the voices say?', 'Do you feel that someone wants to harm you, or is watching you?', 'Do you feel that your thoughts are not your own, or that others can know them?']],
      ['Safety', ['Have you felt that life is not worth living?', 'Have you had thoughts of ending your life?', 'Have you thought about how you would do it?', 'Have you ever tried to harm yourself?', 'Do you have thoughts of harming anyone else?']],
      ['Alcohol and other substances', ['Do you drink alcohol? How much, and how often?', 'Do you use tobacco, cannabis or any other substance?', 'When did you last use it?']],
      ['Memory and orientation', ['What is today\'s date? What day of the week is it?', 'Where are we now?', 'I will say three words. Please repeat them, and remember them.']],
      ['With the family', ['What changes have you noticed in him or her?', 'Has anyone in the family had a similar illness?', 'Who lives at home, and who will stay with the patient?']],
      ['Explaining and closing', ['This is an illness, and it can be treated.', 'Please take this medicine every day, even when you feel better.', 'Come back on this date, or earlier if things get worse.', 'Do you have any questions for me?', 'Thank you for telling me this.']]
    ];
    var ROWS = []; G.forEach(function (g, gi) { g[1].forEach(function (e, i) { ROWS.push({ id: 'p' + gi + '_' + i, g: g[0], e: e }); }); });
    var P = D.store.get('phrases', null) || {}; P.rows = P.rows || {}; P.extra = P.extra || [];
    var savePh = function () { D.store.set('phrases', P); count(); };
    var val = function (id) { return P.rows[id] || { t: '', ok: false }; };
    var allRows = function () { return ROWS.concat(P.extra.map(function (x) { return { id: x.id, g: 'Lines your unit added', e: x.e, own: true }; })); };
    function count() {
      var A = allRows(), w = A.filter(function (r) { return val(r.id).t.trim(); }).length, c = A.filter(function (r) { return val(r.id).t.trim() && val(r.id).ok; }).length;
      $('phCount').textContent = w + ' of ' + A.length + ' lines written, ' + c + ' checked by a teacher.';
    }
    function line(r) {
      var v = val(r.id), risk = r.g === 'Safety';
      return '<div class="phrow" data-id="' + r.id + '"><p class="phe">' + esc(r.e) + (r.own ? ' <button type="button" class="link" data-phdel="' + r.id + '">Remove</button>' : '') + '</p>' +
        '<input type="text" aria-label="In your language: ' + esc(r.e) + '" value="' + esc(v.t) + '" maxlength="240" autocomplete="off">' +
        '<label class="chk"><input type="checkbox"' + (v.ok ? ' checked' : '') + '> <span>Checked by a teacher who speaks the language</span></label>' +
        (risk ? '<p class="small muted phrisk"' + (v.ok ? ' hidden' : '') + '>Until this line is checked, ask these questions through an interpreter or a colleague who speaks the language.</p>' : '') + '</div>';
    }
    function drawPh() {
      var groups = G.map(function (g) { return g[0]; }); if (P.extra.length) groups.push('Lines your unit added');
      $('phBox').innerHTML = groups.map(function (g) {
        return '<details class="rvroom"' + (g === 'Starting' ? ' open' : '') + '><summary><b>' + esc(g) + '</b></summary>' + allRows().filter(function (r) { return r.g === g; }).map(line).join('') + '</details>';
      }).join('');
      ['Lang', 'By', 'Chk'].forEach(function (k) { $('ph' + k).value = P[k.toLowerCase()] || ''; });
      count();
    }
    $('phBox').addEventListener('input', function (e) {
      var row = e.target.closest('.phrow'); if (!row || e.target.type !== 'text') return;
      var id = row.getAttribute('data-id'), v = val(id); v.t = e.target.value; P.rows[id] = v; savePh();
    });
    $('phBox').addEventListener('change', function (e) {
      var row = e.target.closest('.phrow'); if (!row || e.target.type !== 'checkbox') return;
      var id = row.getAttribute('data-id'), v = val(id); v.ok = e.target.checked; P.rows[id] = v; savePh();
      var rk = row.querySelector('.phrisk'); if (rk) rk.hidden = v.ok;
    });
    $('phBox').addEventListener('click', function (e) {
      var b = e.target.closest('[data-phdel]'); if (!b) return;
      var id = b.getAttribute('data-phdel'); P.extra = P.extra.filter(function (x) { return x.id !== id; }); delete P.rows[id]; savePh(); drawPh();
    });
    ['Lang', 'By', 'Chk'].forEach(function (k) { $('ph' + k).addEventListener('input', function () { P[k.toLowerCase()] = $('ph' + k).value; savePh(); }); });
    $('phAdd').addEventListener('submit', function (e) {
      e.preventDefault(); var t = $('phNew').value.trim(); if (!t) return;
      if (IDS.test(t)) { $('phMsg').textContent = 'That looks like a hospital or ID number. Remove it.'; return; }
      P.extra.push({ id: 'x' + Date.now().toString(36), e: t.slice(0, 200) }); $('phNew').value = ''; $('phMsg').textContent = 'Line added at the end.'; savePh(); drawPh();
    });
    var blocksPh = function () {
      var b = [{ h: 1, t: 'Unit phrasebook' + (P.lang ? ': ' + P.lang : '') }, { kv: ['Written by', P.by || ''] }, { kv: ['Checked by', P.chk || ''] }, { kv: ['Date', D.fmt(D.today())] },
        { p: 'Translate the meaning, not the words. A line marked "not yet checked" has not been read by a teacher who speaks the language. For questions about safety and for consent, use an interpreter or a colleague who speaks the language whenever you can.' }], g0 = '';
      allRows().forEach(function (r) { var v = val(r.id); if (!v.t.trim()) return; if (r.g !== g0) { b.push({ h: 2, t: r.g }); g0 = r.g; } b.push({ kv: [r.e, v.t.trim() + (v.ok ? '' : ' (not yet checked)')] }); });
      return b;
    };
    var any = function () { if (allRows().some(function (r) { return val(r.id).t.trim(); })) return true; $('phMsg').textContent = 'Write at least one line first.'; return false; };
    $('phWord').addEventListener('click', function () { if (any()) D.saveFile('Unit phrasebook' + (P.lang ? ' ' + P.lang.replace(/[^\w\s]/g, ' ').trim() : '') + '.docx', D.docx(blocksPh())); });
    $('phOut').addEventListener('click', function () {
      if (!any()) return;
      D.saveFile('Unit phrasebook' + (P.lang ? ' ' + P.lang.replace(/[^\w\s]/g, ' ').trim() : '') + '.json', JSON.stringify({ app: 'dww-phrases', v: 1, saved: D.iso(D.today()), lang: P.lang || '', by: P.by || '', chk: P.chk || '', rows: P.rows, extra: P.extra }, null, 1), 'application/json');
    });
    $('phIn').addEventListener('click', function () { $('phFile').click(); });
    $('phFile').addEventListener('change', function () {
      D.readFile($('phFile')).then(function (t) {
        var o = JSON.parse(t); if (!o || o.app !== 'dww-phrases' || !o.rows) throw new Error('not a phrasebook');
        var n = 0, known = {}; ROWS.forEach(function (r) { known[r.id] = 1; });
        (o.extra || []).forEach(function (x) { if (x && x.id && x.e && !P.extra.some(function (y) { return y.e === x.e; })) { P.extra.push({ id: String(x.id).slice(0, 20), e: String(x.e).slice(0, 200) }); known[x.id] = 1; } });
        P.extra.forEach(function (x) { known[x.id] = 1; });
        Object.keys(o.rows).forEach(function (id) { var r = o.rows[id]; if (!known[id] || !r || !String(r.t || '').trim()) return; if (!val(id).t.trim()) { P.rows[id] = { t: String(r.t).slice(0, 240), ok: !!r.ok }; n++; } });
        if (!P.lang && o.lang) P.lang = String(o.lang).slice(0, 60); if (!P.by && o.by) P.by = String(o.by).slice(0, 60); if (!P.chk && o.chk) P.chk = String(o.chk).slice(0, 60);
        savePh(); drawPh(); $('phMsg').textContent = n ? n + (n === 1 ? ' line' : ' lines') + ' added. Lines you had already written were kept.' : 'Nothing new in that file.';
      }).catch(function () { $('phMsg').textContent = 'That file is not a phrasebook from this toolkit.'; }).then(function () { $('phFile').value = ''; });
    });
    var stp = document.querySelector('#phrases [data-stamp]'); if (stp) stp.outerHTML = D.stamp('lab.phrases', 'Unit phrasebook');
    drawPh();
  }

  /* ====================== viva: five for the batch group, and the question read aloud ====================== */
  if ($('vShare') && window.DWW_CLIN && window.DWW_CLIN.VIVA) {
    $('vShare').addEventListener('click', function () {
      var c = ($('vCat') || {}).value || 'All topics';
      var pool = window.DWW_CLIN.VIVA.filter(function (v) { return c === 'All topics' || v[0] === c; }).map(function (v) { return [Math.random(), v[1]]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 5);
      if (!pool.length) { D.toast('No questions in this topic'); return; }
      send('Five viva questions for today' + (c === 'All topics' ? '' : ' (' + c + ')') + '\n' + pool.map(function (x, i) { return (i + 1) + '. ' + x[1]; }).join('\n') +
        '\n\nSay each answer aloud before you look it up. Tomorrow, one of us explains the hardest one.\nFrom Department Without Walls: ' + location.href.split(/[?#]/)[0] + '#viva');
    });
  }
  var say = $('vSay');
  if (say && window.speechSynthesis && window.SpeechSynthesisUtterance) {
    var voice = null;
    var pick = function () {
      var L = (speechSynthesis.getVoices() || []).filter(function (v) { return v.localService && /^en/i.test(v.lang); });   // voices on this device only: nothing is sent to a speech service
      voice = L.filter(function (v) { return /en[-_]IN/i.test(v.lang); })[0] || L[0] || null; say.hidden = !voice;
    };
    pick(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', pick);
    say.addEventListener('click', function () {
      var q = document.querySelector('#vCard .q'); if (!q || !voice) return;
      speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(q.textContent); u.voice = voice; u.lang = voice.lang; u.rate = 0.95; speechSynthesis.speak(u);
    });
  }

  /* ====================== hear yourself ====================== */
  if ($('hearGo')) {
    var rec = null, stream = null, tick = null, url = '', LIMIT = 120;
    var can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    var out = $('hearOut'), tEl = $('hearT');
    var clear = function () { if (url) { URL.revokeObjectURL(url); url = ''; } out.innerHTML = ''; };
    var stop = function () { if (tick) { clearInterval(tick); tick = null; } if (rec && rec.state !== 'inactive') rec.stop(); if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); $('hearStop').hidden = true; $('hearGo').hidden = false; tEl.textContent = ''; };
    if (!can) { $('hearGo').disabled = true; out.innerHTML = '<p class="small muted">This browser cannot record sound. Say your answer aloud to a colleague.</p>'; }
    $('hearGo').addEventListener('click', function () {
      clear();
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s; var chunks = [], left = LIMIT; rec = new MediaRecorder(s);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () {
          url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
          out.innerHTML = '<audio controls src="' + url + '" aria-label="Your recorded answer"></audio><p style="margin:10px 0 4px"><b>As you listen</b></p><ul><li>Did I answer the question that was asked?</li><li>Did the most important point come first?</li><li>Could I define each term I used?</li><li>Would an examiner have had to interrupt me?</li></ul>' +
            '<button type="button" id="hearDel">Delete the recording</button><p class="small muted" style="margin-bottom:0">It is in this tab only. It goes when you delete it, record again or close the page.</p>';
          $('hearDel').addEventListener('click', function () { clear(); D.toast('Deleted'); });
        };
        rec.start(); $('hearGo').hidden = true; $('hearStop').hidden = false; tEl.textContent = 'Recording. 2:00 left';
        tick = setInterval(function () { left--; tEl.textContent = 'Recording. ' + Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2) + ' left'; if (left <= 0) stop(); }, 1000);
      }).catch(function () { out.innerHTML = '<p class="small">The microphone could not be used. Check that this site is allowed to use it, then try again.</p>'; });
    });
    $('hearStop').addEventListener('click', stop);
    window.addEventListener('pagehide', function () { stop(); clear(); });
  }

  /* ====================== the interval reader (statistics in a paper) ====================== */
  if ($('ivGo')) {
    $('ivGo').addEventListener('click', function () {
      var e = parseFloat($('ivE').value), lo = parseFloat($('ivL').value), hi = parseFloat($('ivH').value), ratio = $('ivK').value === 'ratio', nul = ratio ? 1 : 0, out = $('ivOut');
      if (isNaN(e) || isNaN(lo) || isNaN(hi)) { out.innerHTML = '<p class="small">Enter the estimate and both ends of the interval, as numbers.</p>'; return; }
      if (lo > hi) { var t = lo; lo = hi; hi = t; }
      if (e < lo || e > hi) { out.innerHTML = '<p class="small">The estimate should lie inside its own interval. Check the three numbers against the table.</p>'; return; }
      if (ratio && lo <= 0) { out.innerHTML = '<p class="small">A ratio and its interval are above zero. Check the numbers.</p>'; return; }
      var inside = lo <= nul && hi >= nul, L = [];
      L.push('The study\'s best estimate is ' + e + '. Values from ' + lo + ' to ' + hi + ' fit the data reasonably well.');
      L.push(inside ? 'The interval includes ' + nul + ', which is "no difference" for a ' + (ratio ? 'ratio' : 'difference') + '. At the usual 5% level this result is not statistically significant. That is not proof of no effect: look at how wide the interval is.'
                    : 'The interval does not include ' + nul + ', which is "no difference" for a ' + (ratio ? 'ratio' : 'difference') + '. At the usual 5% level this result is statistically significant.');
      L.push('Now ask the clinical question. Would the effect matter to a patient if the truth were ' + lo + '? If it were ' + hi + '? If the answer differs at the two ends, the study has not settled it.');
      if (ratio) L.push('For a ratio, ' + e + ' means the outcome was ' + (e >= 1 ? ((e - 1) * 100).toFixed(0) + '% more' : ((1 - e) * 100).toFixed(0) + '% less') + ' frequent in relative terms. Find the absolute numbers as well: a large relative change in a rare outcome is still a small change.');
      out.innerHTML = '<ul>' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="small muted" style="margin-bottom:0">This reads a 95% interval only. It cannot judge the design, the measurements or who dropped out.</p>';
    });
  }

  /* ====================== a batchmate plays the patient ====================== */
  var pb = $('playOut');
  if (pb) {
    var SC = [
      { id: 'sleep', t: 'Ten nights without sleep', task: 'Take a history from Mr V, 26, a software engineer. His brother has brought him because he "has not slept for ten days". You have 15 minutes. Then present the case in three minutes.',
        you: 'You are Mr V, 26. You feel better than you have ever felt. For ten days you have slept two or three hours a night and you are not tired. You talk fast and jump from one idea to the next. You have started three business plans and spent two lakh rupees of your savings. You believe you have a special gift for fixing the economy and want to meet the finance minister.',
        ask: ['Voices: none.', 'Last year you had about two weeks of feeling low and slow. You call it burnout.', 'Two beers at weekends. Cannabis once, in college.', 'An uncle "had mood swings" and was once in hospital.', 'Yesterday you drove very fast, and enjoyed it.', 'Thoughts of ending your life: none.'],
        how: 'Friendly and amused at first. Irritable if interrupted or doubted. You do not think you are ill. You will agree to stay only if you feel the doctor has listened.',
        watch: ['When it began, and how it has changed over ten days', 'Sleep, energy, speech, spending and plans', 'The special gift: how firmly he holds it', 'Irritability, and any aggression', 'Voices and other psychotic symptoms', 'The low period last year', 'Alcohol and other substances', 'Mood disorder in the family', 'Risk: driving, spending, exhaustion, harm to others', 'What he thinks is happening, and whether he will accept help', 'Did the candidate ask to speak to the brother?', 'Did the candidate stay calm and avoid arguing?'] },
      { id: 'wash', t: 'Washing', task: 'Take a history from Ms A, 22, a college student, who has come alone. The referral says only "repeated washing". You have 15 minutes. Then present the case in three minutes.',
        you: 'You are Ms A, 22. For a year you have washed your hands again and again, two to three hours a day, because you fear dirt and germs. You know it is too much and you are ashamed of it. You avoid the kitchen. Your mother now washes things for you so that you will not be upset.',
        ask: ['Unwanted thoughts: insulting thoughts about God come into your mind. They horrify you, and you have told no one. Say this only if you are asked gently about thoughts you do not want.', 'Your mood has been low for two months, and you have missed classes.', 'Sometimes you wish you would not wake up. You have no plan and have never harmed yourself.', 'No voices. You know the thoughts are your own.', 'No alcohol or other substances.', 'An aunt checks locks many times.'],
        how: 'Quiet, embarrassed, slow to trust. You answer what is asked and offer little. You relax if the doctor is matter-of-fact and does not look shocked.',
        watch: ['The fear, and the washing that follows it', 'Time spent each day, distress, and what she can no longer do', 'Does she see it as excessive, and as her own thought?', 'Other unwanted thoughts, asked for gently', 'What she avoids', 'How the family has changed its routine around it', 'Mood, and thoughts of death, asked directly', 'How this differs from a psychotic belief', 'Onset and course', 'Was the candidate unshocked and unhurried?'] },
      { id: 'cert', t: 'A fitness certificate', task: 'Mr S, 41, a driver, has been sent by his employer for "a fitness certificate". Take a history. You have 15 minutes. Then say what you would write, and what you would not.',
        you: 'You are Mr S, 41, a driver. You want the certificate today, and you are in a hurry. You say you drink "a little, like everyone".',
        ask: ['How much: about half a bottle of whisky every day, for eight years.', 'A drink in the morning for the past two years, to steady your hands.', 'Six months ago you stopped for a day and had a fit. Say this only if asked about fits or about what happens when you stop.', 'Your last drink was this morning.', 'Your wife left three months ago. You sleep badly and feel low.', 'You have driven after drinking, many times.', 'Thoughts of ending your life: "sometimes, when I drink". No plan.'],
        how: 'Polite and impatient. You play it down. You become defensive if you feel judged, and more open if the doctor is respectful and plain.',
        watch: ['How much, how often, and for how long', 'Morning drinking, loss of control, craving, needing more', 'What happens when he stops: tremor, fits, confusion', 'When the last drink was, and the risk of withdrawal now', 'Physical complications and injuries', 'Mood, and thoughts of suicide, asked directly', 'Driving after drinking', 'What he himself wants', 'The certificate: honest about what can and cannot be written', 'Was the candidate respectful and direct?'] },
      { id: "after", t: "After the results", task: "Ms K, 22, a final-year student, has come to the emergency room with her room-mate, who says she \"has stopped talking and said she cannot go on\". You have 15 minutes. Assess how safe she is tonight, and say what you would tell your senior.", you: "You are Ms K, 22. You failed two papers three weeks ago. You have not told your parents, who took a loan for your course. You sleep four hours, eat little and have stopped going to class. You feel you have let everyone down and that there is no way to put it right. You speak little and look at the floor.", ask: ["Thoughts of ending your life: yes, most days for two weeks. You say so only if asked plainly.", "A plan: you have thought about how. You say \"I have thought about it\" and no more, unless the doctor asks gently whether the means are within reach. Then: \"Yes, at the hostel.\"", "Last night you wrote a message to your mother and did not send it.", "What has stopped you so far: your younger sister, who looks up to you.", "Alcohol and drugs: none.", "Anything like this before: no. Nobody in the family, as far as you know.", "Who knows: only your room-mate. You are afraid the college will be told.", "If the doctor asks what would help tonight: you do not want to be alone, and you do not want to go back to the hostel room."], how: "Quiet, ashamed, slow to answer. You answer honestly when asked directly and kindly. If the doctor hurries, lectures or sounds shocked, you say \"I am fine, I just want to go\". You relax a little when the doctor says the room-mate did the right thing.", watch: ["Privacy: seen alone first, then with the room-mate, with her consent", "Thoughts of suicide asked about directly, in plain words", "How often, for how long, and whether they are getting stronger", "A plan, and whether the means are within reach", "Anything done in preparation, such as the unsent message", "What has stopped her so far, and whom she can turn to", "Mood, sleep, appetite, hopelessness, alcohol and drugs", "Who will be with her tonight, and where", "A plan for tonight agreed with her and put to a senior: not a decision taken alone", "Her fear about the college and her parents, and what was said about confidentiality and its limits", "Was the candidate calm, slow and without judgement?"] },
      { id: "wait", t: "Three hours in the corridor", task: "Mr R, 38, brought his father to the emergency room three hours ago. He is now shouting at the nurses' desk that nobody has seen his father and that he will \"break something\". You have 8 minutes. Calm the situation and find out what he needs. Do not take a full history.", you: "You are Mr R, 38, a driver. Your father, 70, became confused and aggressive at home last night. You have not slept. You have waited in the corridor for three hours, nobody has told you anything, and you have lost a day of wages. You are frightened that your father is dying and angry that nobody seems to care. You stand, pace and speak loudly.", ask: ["What you want: someone to tell you what is wrong with your father, and how long this will take.", "You have not eaten since last night.", "Your father was treated badly in another hospital last year. You say this only if the doctor asks why you are so worried.", "You have never hit anyone and do not intend to. You say so if asked calmly.", "Alcohol: two drinks last night, none today.", "If you are offered a chair, water and a time when someone will come back to you, you accept."], how: "Loud at first, standing close. You get louder if the doctor argues, threatens at once to call security, tells you to calm down, or stands over you. You lower your voice when the doctor gives a name, listens without interrupting, says what can and cannot be done, and keeps one promise.", watch: ["Safety: distance kept, the way out clear, a colleague told, no crowd around him", "One person speaks, and gives a name and role", "Listened without interrupting, and said back what he is worried about", "Found out what he wants, in his words", "Short sentences, a calm voice, no arguing about who is right", "Said plainly what can be done now and what cannot", "Offered a choice: a chair, water, a time to come back", "Set a limit respectfully if one was needed, without a threat", "Asked about his father, and thanked him for bringing him", "Told the team and the senior what was promised", "Did not say \"calm down\""] }
    ];
    var cur = null, role = '';
    var ulp = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    var held = !!(D.CFG && D.CFG.withhold) && !((D.CFG.credits || {})['rc.play'] || {}).r;
    function prompt(c) {
      return 'You will play a fictional patient so that a psychiatry resident can practise an interview. No real person is described.\n\nRules:\n- Stay in the role until I type END.\n- Answer only what I ask. Keep answers short, in everyday words. Do not use medical terms.\n- Do not volunteer anything listed under ONLY IF ASKED.\n- Give no advice, no diagnosis and no medical facts.\n\nWHO YOU ARE: ' + c.you +
        '\n\nONLY IF ASKED:\n' + c.ask.map(function (x) { return '- ' + x; }).join('\n') + '\n\nHOW YOU BEHAVE: ' + c.how +
        '\n\nWhen I type END, leave the role. List which of these I did not ask about, and add nothing about diagnosis or treatment:\n' + c.watch.map(function (x) { return '- ' + x; }).join('\n') + '\n\nBegin by waiting for my first question.';
    }
    function listP() {
      pb.innerHTML = '<div class="grid3">' + SC.map(function (c) { return '<div class="panel"><div class="small muted">Three people, about 25 minutes</div><h3 style="margin:4px 0 6px">' + esc(c.t) + '</h3><p>' + esc(c.task.split('. ')[0]) + '.</p><button type="button" class="primary" data-pcase="' + c.id + '">Open</button></div>'; }).join('') + '</div>';
    }
    function viewP() {
      var c = cur, h = '<div class="panel rcase"><div class="small muted">' + esc(c.t) + ' <span class="fict">Fictional case</span></div>' +
        '<p style="margin:10px 0 6px"><b>Who are you in this practice?</b></p><div class="row mutch" role="group" aria-label="Your role">' +
        [['cand', 'I am the candidate'], ['pat', 'I play the patient'], ['obs', 'I am watching'], ['bot', 'No batchmate is free']].map(function (r) { return '<button type="button" class="small" data-prole="' + r[0] + '" aria-pressed="' + (role === r[0] ? 'true' : 'false') + '">' + r[1] + '</button>'; }).join('') + '</div>';
      if (role === 'cand') h += '<div class="mutbox"><p class="rinfo">' + esc(c.task) + '</p><p class="small muted" style="margin-bottom:0">Do not open the other two roles until you have finished.</p></div>';
      if (role === 'pat') h += '<div class="mutbox">' + (held ? '<div class="note warn"><p style="margin:0"><b>Held back.</b></p></div>' : '<h4>Who you are</h4><p>' + esc(c.you) + '</p><h4>Say these only if you are asked</h4>' + ulp(c.ask) + '<h4>How you behave</h4><p>' + esc(c.how) + '</p>') + '<p class="small muted" style="margin-bottom:0">Stay in the role. If you are asked something that is not here, give an ordinary answer and keep to the story.</p></div>';
      if (role === 'obs') h += '<div class="mutbox">' + (held ? '<div class="note warn"><p style="margin:0"><b>Held back.</b></p></div>' : '<h4>Did the candidate find out about</h4>' + ulp(c.watch)) + '<p class="small muted" style="margin-bottom:0">Afterwards: the candidate speaks first, then the patient says how it felt, then you. Use the <a href="#mock">mock exam rubric</a> for the presentation.</p></div>';
      if (role === 'bot') h += '<div class="mutbox"><p>A chatbot can play the patient from this script. It is a rough stand-in: a batchmate reacts like a person, and a chatbot does not. What you paste goes to that company. Never add anything about a real patient.</p>' +
        (held ? '<div class="note warn"><p style="margin:0"><b>Held back.</b></p></div>' : '<button type="button" class="primary" data-pcopy="1">Copy the prompt</button> <span class="small muted">Paste it only into a tool that your college or hospital has approved, then ask your first question. Type END when you finish.</span><p class="small" style="margin:10px 0 0"><b>Without any AI:</b> write down your first six questions, then open "I play the patient" and see what each of them would have found.</p>') + '</div>';
      pb.innerHTML = h + '<div class="row" style="margin-top:18px"><button type="button" data-pback="1">All scripts</button></div></div>';
    }
    pb.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-pcase')) { cur = SC.filter(function (c) { return c.id === b.getAttribute('data-pcase'); })[0]; role = ''; viewP(); }
      else if (b.hasAttribute('data-pback')) { cur = null; listP(); }
      else if (b.hasAttribute('data-prole')) { role = b.getAttribute('data-prole'); viewP(); }
      else if (b.hasAttribute('data-pcopy')) { D.copy(prompt(cur)); }
    });
    var st2 = document.querySelector('#play [data-stamp]'); if (st2) st2.outerHTML = D.stamp('rc.play', 'Play the patient');
    listP();
  }
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['extras.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
