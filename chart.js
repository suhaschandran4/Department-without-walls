/* Department Without Walls (PG Edition), added in 0.19: the fragmented chart.
   Two fictional records, each in six notes that do not agree. The resident sorts where each statement came from,
   lists what does not fit, writes a summary, and only then opens a draft synthesis.
   Unreviewed drafts written for faculty review. Nothing typed here is stored. */
(function () {
  var D = window.DWW, box = document.getElementById('chartBox'); if (!D || !box) return;
  var esc = D.esc;
  var SRC = [['p', 'The patient said it'], ['f', 'A relative said it'], ['r', 'An earlier record'], ['o', 'Seen or measured by staff'], ['i', 'Someone\'s interpretation']];
  var SRCN = {}; SRC.forEach(function (x) { SRCN[x[0]] = x[1]; });
  var CASES = [
    { id: 'high', t: 'A woman of 29, brought by her husband',
      intro: 'You are the resident on the ward. The consultant will ask you for the story in one minute tomorrow morning. These six notes are what the file holds.',
      notes: [
        ['Outpatient assessment, today', 'Written by a first-year resident',
         'Brought by her husband. For two weeks she has slept two to three hours a night, talks far more than usual, has been giving money away and is easily angered. Husband says there is no past psychiatric history. He adds that she stopped "some tablets" about a month ago and does not know what they were. On examination: speech hard to interrupt, mood elated and irritable, says she has been chosen to lead a national movement, no hallucinations reported. She says she is completely fine. Impression: first episode of mania. Plan: admit.'],
        ['Discharge summary, three years old, from another hospital', 'Found folded in her handbag by the nurse',
         'Admitted twelve days after the birth of her first child with sleeplessness, perplexity and the belief that the baby had been exchanged. In hospital for three weeks. Diagnosis written: acute and transient psychotic disorder, onset after childbirth. Treated with an antipsychotic. A mood stabiliser was discussed and not started because she was breastfeeding. Advised to attend for review in two weeks.'],
        ['Nursing note, first night', 'Night nurse',
         'Slept from 1 am to 3 am. Walked the corridor for the rest of the night, singing. Ate well. Refused the night medicine, saying "I am pregnant, I cannot take tablets." No aggression.'],
        ['Telephone call with her mother, day 2', 'Taken by the duty resident',
         'Mother says her daughter had a "depression" at 22, when she stayed in her room for several months and left college for a year. A local doctor gave sleeping tablets. Her husband\'s family have never been told about this, and the mother asks that they are not. She says her daughter stopped her tablets six weeks ago because the couple are trying for a second child. She does not know when the last period was.'],
        ['Reply from the medical registrar, day 2', 'Referral for a fast pulse',
         'Pulse 104, regular. Fine tremor of the hands. No goitre felt. No focal neurological signs. Thyroid function sent: result awaited. Urine pregnancy test requested: sample not yet sent to the laboratory.'],
        ['Review, day 3', 'Senior resident',
         'Calmer this morning. She says that for about three weeks before "the energy came" she was low, tearful and slept most of the day. She says she stopped the tablets because of weight gain and not because of any plan for a child. She says she is not pregnant. Her husband says she has spent the month\'s salary in ten days.']
      ],
      prov: [
        ['There is no past psychiatric history.', 'f', 'Her husband said this. The old discharge summary and her mother both say otherwise. A relative can only report what they know.'],
        ['She slept for two hours on the first night.', 'o', 'The night nurse watched and recorded it.'],
        ['She had a psychotic illness that began twelve days after childbirth.', 'r', 'It comes from the discharge summary of another hospital, three years old.'],
        ['She stopped her tablets because the couple want a second child.', 'f', 'Her mother said this by telephone. The patient gives a different reason.'],
        ['This is a first episode of mania.', 'i', 'It is the first-year resident\'s impression, formed before the old summary was found.'],
        ['She is pregnant.', 'p', 'She said it to the nurse on the first night and denied it on day 3. No test has been done.']
      ],
      disc: [
        ['Is there a past history? Her husband says none. The old summary records an admission three years ago, and her mother describes months of low mood at 22.', 'The record and a second informant outweigh one relative\'s "no". Ask the patient when she is calmer, and ask for the old hospital\'s file.'],
        ['Why did she stop her tablets, and when? Her mother says six weeks ago, to conceive. She says it was the weight gain. Her husband says about a month.', 'You do not need to decide who is right today. Record all three accounts as given. What she was taking matters more: ask the family to bring the strip or the last prescription.'],
        ['Is she pregnant? She said so on the first night and denies it on day 3. The test was requested and the sample was never sent.', 'This is not a matter of opinion and it cannot wait. Send the sample today. Until the result is back, the team should prescribe as if she might be.'],
        ['What is the diagnosis over time? The old label is an acute and transient psychotic disorder. Today\'s note says first episode of mania.', 'Neither label fits the whole story. A psychotic episode after childbirth, a possible depressive episode at 22 and now a manic syndrome make one course to be discussed with the consultant.'],
        ['Is the body involved? A fast pulse and a tremor, with thyroid results awaited.', 'Chase the result before the round. An overactive thyroid can look like this, and it changes the plan.'],
        ['Who knows what? Her mother asks that the husband\'s family are not told about the illness at 22.', 'This is the patient\'s information. Note the request, do not pass it on, and ask the patient herself what she wants shared.']
      ],
      synth: 'A 29-year-old woman, admitted three days ago with two weeks of a manic syndrome: little sleep, pressured speech, overspending, irritability and a grandiose belief. It followed about three weeks of low mood, and came four to six weeks after she stopped her medication. This is not her first illness. Three years ago she was admitted elsewhere for a psychotic episode that began twelve days after childbirth, and her mother describes several months of low mood at 22. Taken together this is an episodic illness with at least two, and possibly three, episodes of different polarity, and the earlier diagnosis needs to be reviewed with the consultant.',
      unknown: ['Whether she is pregnant. The test has not been done.', 'What she was taking, and at what dose. Nobody has seen the prescription.', 'Thyroid function. The result is awaited.', 'Her own account of the illness at 22.'],
      next: ['Pregnancy is not known. The test is to be done now. Which decisions wait for the result, and which cannot wait and need a senior\'s decision while it is pending, is settled with the senior today.', 'The old prescription and the other hospital\'s file.', 'That her mother has asked for part of the history to be kept from her husband\'s family, and that the patient has not yet been asked.'] },
    { id: 'old', t: 'A man of 71, brought at night by his son',
      intro: 'You are called to the emergency room at 2 am, and you review him again on the ward the next day. By then the file holds six notes.',
      notes: [
        ['Emergency room note, 2 am', 'Casualty medical officer',
         'Brought by his son. "Known case of dementia" for some years, according to the son. For two days he has been restless, not sleeping, shouting, and seeing people in the room who are not there. Tried to leave the house at night. Impression: behavioural symptoms of dementia. Plan: sedate, refer to psychiatry.'],
        ['Neurology outpatient card, eight months old', 'Brought by the daughter-in-law the next morning',
         'Complains of forgetting names and misplacing things for about a year. Manages his own money, medicines and travel. Examination unremarkable. Impression: mild cognitive complaints, to be watched. No medicine started. Review in six months. No later entry: he did not come back.'],
        ['Nursing chart, first day on the ward', 'Day and evening nurses',
         'Morning: sitting up, knows his son, asks for tea, answers sensibly. Evening: pulling at the drip, does not know where he is, picking at the bedclothes. Temperature 38.1 in the evening. Passed very little urine in twelve hours.'],
        ['Account from his daughter-in-law', 'She lives in the same house',
         'Two weeks ago he walked to the temple alone every morning and kept the household accounts. Five days ago a local practitioner gave him a new tablet for sleep. She does not know its name: the strip is at home. Three days ago he slipped in the bathroom. She did not see it and thinks he may have hit his head. He did not lose consciousness as far as she knows.'],
        ['Reply from the medical registrar', 'Day 1, afternoon',
         'No focal neurological deficit. Urine: many pus cells. Sodium 128. Chest clear. Impression: urinary infection and low sodium. Antibiotic started. Head scan: not done.'],
        ['Psychiatry review, day 2', 'You',
         'Cannot say the months backwards beyond October. Thinks it is evening when it is 10 am. Says "there are people standing by the bed, they have come for the wedding." Not distressed by them. His son, at the bedside, says: "He has been like this for years."']
      ],
      prov: [
        ['He is a known case of dementia.', 'f', 'His son said this in the emergency room. The only medical record is a card that says mild complaints, and that he was managing his own affairs.'],
        ['He is calm in the morning and confused by evening.', 'o', 'Two nurses recorded it across one day. Change over hours is one of the most useful things in this file.'],
        ['Eight months ago he was managing his own money and travel.', 'r', 'It is written on the neurology card.'],
        ['He started a new sleeping tablet five days ago.', 'f', 'His daughter-in-law said it. She lives with him, and nobody has seen the strip.'],
        ['These are behavioural symptoms of dementia.', 'i', 'It is the casualty officer\'s impression at 2 am, on the son\'s account alone.'],
        ['There are people standing by the bed.', 'p', 'He said it himself at the day 2 review.']
      ],
      disc: [
        ['What was he like before? His son says dementia for years. The neurology card and his daughter-in-law describe a man who was independent two weeks ago.', 'The person who lives with him and a dated record carry more weight than a general statement at 2 am. Ask both relatives for examples: what could he do last month that he cannot do now?'],
        ['Is this old or new? "Like this for years" against a change over two to five days that comes and goes within one day.', 'A sudden change that fluctuates, with poor attention, is delirium until shown otherwise. Dementia may or may not lie beneath it. That question is for later.'],
        ['Was there a head injury? The daughter-in-law reports a fall three days ago. The emergency note does not mention it, and no scan was done.', 'Tell the medical team today. Whether he needs a scan is their decision, and they cannot make it without the history of the fall.'],
        ['What is the new tablet? Started five days ago, name unknown.', 'Ask the family to bring the strip today. A new sedative in an older person is a common cause of exactly this picture.'],
        ['What is the working diagnosis? The emergency note says behavioural symptoms of dementia. The fever, the infection, the low sodium, the new tablet and the fall point elsewhere.', 'Say plainly in your note that the first impression was made before these facts were known, and what you now think. Do not leave two diagnoses standing side by side in the file.']
      ],
      synth: 'A 71-year-old man who, until two weeks ago, was independent: he kept the household accounts and walked out alone. Eight months ago a neurologist recorded mild memory complaints and no dementia. Over the past two to five days he has become restless and sleepless, with disorientation, poor attention and visual hallucinations that are worse in the evening and better in the morning. In the same week he started an unidentified sleeping tablet, had a fall and developed a fever. The medical team has found a urinary infection and low sodium. This is an acute, fluctuating confusional state with several possible causes, and it should be treated as delirium. Dementia has not been established.',
      unknown: ['Which tablet he was given. The strip is at home.', 'Whether he hit his head, and whether a scan is needed. This is for the medical team to decide.', 'His usual level of function in detail, from the person who lives with him.', 'Whether he drinks alcohol or takes any other medicine.'],
      next: ['That the first diagnosis in the file was made on one relative\'s account, and why it has been revised.', 'The fall, which is missing from the emergency note.', 'That his thinking should be tested again once he is well, before anyone writes "dementia".'] }
  ];

  var cur = CASES[0];
  function draw() {
    var c = cur;
    var h = '<div class="row chpick" role="group" aria-label="Choose a record">' + CASES.map(function (x) { return '<button type="button" data-chc="' + x.id + '" aria-pressed="' + (x === c) + '">' + esc(x.t) + '</button>'; }).join('') + '</div>';
    h += '<p class="fict">Fictional. Invented for teaching: no real patient is described.</p><p>' + esc(c.intro) + '</p>';
    h += '<h3>The record</h3>' + c.notes.map(function (n, i) { return '<details class="rvroom chn"' + (i === 0 ? ' open' : '') + '><summary><b>Note ' + (i + 1) + ': ' + esc(n[0]) + '</b><span>' + esc(n[1]) + '</span></summary><div class="chnb"><p>' + esc(n[2]) + '</p></div></details>'; }).join('');
    h += '<h3 style="margin-top:26px">1. Where did each statement come from?</h3><p class="muted">A file mixes what was said, what was seen, what was written long ago and what someone concluded. Sort these six.</p>';
    h += c.prov.map(function (p, i) { return '<div class="chrow"><label for="chp' + i + '">' + esc(p[0]) + '</label><select id="chp' + i + '"><option value="">Choose</option>' + SRC.map(function (s) { return '<option value="' + s[0] + '">' + esc(s[1]) + '</option>'; }).join('') + '</select><p class="small chfb" id="chf' + i + '" role="status"></p></div>'; }).join('');
    h += '<div class="row"><button type="button" class="primary" id="chCheck">Check my answers</button><span class="small muted" id="chScore" role="status"></span></div>';
    h += '<h3 style="margin-top:26px">2. What does not fit?</h3><div class="field"><label for="chDisc">List every place where two notes disagree, or where something is missing</label><textarea id="chDisc" rows="5"></textarea></div><div class="row"><button type="button" id="chDiscGo">Show what the notes disagree on</button><span class="small muted" id="chDiscMsg" role="status"></span></div><div id="chDiscOut"></div>';
    h += '<h3 style="margin-top:26px">3. The story in one paragraph</h3><div class="field"><label for="chSum">Write what you would say to the consultant. Aim for under 120 words.</label><textarea id="chSum" rows="7"></textarea><span class="hint" id="chCount">0 words</span></div><div class="row"><button type="button" id="chSumGo">Show a draft synthesis</button><span class="small muted" id="chSumMsg" role="status"></span></div><div id="chSumOut"></div>';
    box.innerHTML = h;
  }
  /* 0.50: an answer changed after checking loses its old feedback, and the total says so */
  box.addEventListener('change', function (e) {
    var t = e.target; if (!t || !/^chp\d+$/.test(t.id || '')) return;
    var f = document.getElementById('chf' + t.id.slice(3)), sc = document.getElementById('chScore');
    if (f && f.textContent) { f.textContent = ''; f.className = 'small chfb'; if (sc) sc.textContent = 'Answers changed. Check again.'; }
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-chc')) { cur = CASES.filter(function (x) { return x.id === b.getAttribute('data-chc'); })[0] || cur; draw(); return; }
    if (b.id === 'chCheck') {
      var right = 0, done = 0;
      cur.prov.forEach(function (p, i) {
        var v = document.getElementById('chp' + i).value, f = document.getElementById('chf' + i);
        if (!v) { f.textContent = ''; f.className = 'small chfb'; return; }
        done++;
        if (v === p[1]) { right++; f.textContent = 'Yes. ' + p[2]; f.className = 'small chfb ok'; }
        else { f.textContent = 'Look again: ' + SRCN[p[1]].toLowerCase() + '. ' + p[2]; f.className = 'small chfb no'; }
      });
      document.getElementById('chScore').textContent = done ? right + ' of ' + cur.prov.length + ' sorted as the draft has them.' : 'Choose a source for at least one statement.';
      return;
    }
    if (b.id === 'chDiscGo') {
      if (document.getElementById('chDisc').value.trim().length < 15) { document.getElementById('chDiscMsg').textContent = 'Write your own list first. Two lines are enough.'; return; }
      document.getElementById('chDiscMsg').textContent = '';
      document.getElementById('chDiscOut').innerHTML = '<div class="note" style="margin-top:12px"><p style="margin:0">Compare it with your list. If you found something that is not here, you may be right.</p></div><ol class="chdisc">' +
        cur.disc.map(function (d) { return '<li><b>' + esc(d[0]) + '</b><br><span>To settle it: ' + esc(d[1]) + '</span></li>'; }).join('') + '</ol>';
      return;
    }
    if (b.id === 'chSumGo') {
      if (document.getElementById('chSum').value.trim().split(/\s+/).filter(Boolean).length < 20) { document.getElementById('chSumMsg').textContent = 'Write your own paragraph first: at least twenty words.'; return; }
      document.getElementById('chSumMsg').textContent = '';
      document.getElementById('chSumOut').innerHTML = '<div class="note" style="margin-top:12px"><p style="margin:0"><b>One way to say it.</b> A good summary gives the time course, says what has changed in the understanding of the case, and separates what is known from what is not.</p></div>' +
        '<div class="panel"><p>' + esc(cur.synth) + '</p><h4>Not yet known</h4><ul>' + cur.unknown.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul><h4>What the next doctor needs from you</h4><ul>' + cur.next.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul></div>' +
        '<p class="small muted">Now read your own paragraph again. Did it say what is not known? Did it repeat a label that the file itself contradicts?</p>';
      return;
    }
  });
  box.addEventListener('input', function (e) {
    if (e.target.id === 'chSum') { var n = e.target.value.trim().split(/\s+/).filter(Boolean).length; document.getElementById('chCount').textContent = n + (n === 1 ? ' word' : ' words') + (n > 120 ? '. Over 120: what can go?' : ''); }
  });
  draw();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['chart.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
