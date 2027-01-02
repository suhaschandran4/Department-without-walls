/* Department Without Walls, PG Edition 0.38: three things a unit of the department asked for on 28 December 2026.
   1 the checklist of papers the unit uses on the day of an admission under the Mental Healthcare Act      (a sheet to print; nothing is typed)
   2 the unit's template for a daily progress note on a person admitted under the Act                       (a sheet to print; nothing is typed)
   3 seven moments in which a medical emergency sat behind a psychiatric label                               (an exercise; invented people, the unit's patterns)
   The two sheets are the unit's own, copied from its files with only the abbreviations written out. The seven people are invented: the unit sent patterns,
   and no detail of any patient is here. None of this has been checked by a teacher, a physician or the legal cell; with withhold: true in config.js none of it is shown.
   Nothing here is a record of care or a clinical tool, and nothing typed anywhere on these blocks is kept or sent, because nothing is typed. */
(function () {
  'use strict';
  var D = window.DWW; if (!D) return;
  var esc = D.esc, $ = function (id) { return document.getElementById(id); };
  var HELD = !!(D.CFG && D.CFG.withhold);
  var stopId = function (what) { return !!(D.idStop && D.idStop(what)); };
  function boxOf(id) {
    var b = $(id); if (!b) return null;
    if (HELD) { b.innerHTML = '<p class="note">This copy of the toolkit holds this part back.</p>'; return null; }
    b.classList.add('x36'); b.classList.add('x37'); b.classList.add('x38'); return b;
  }
  function printOnly(el) {
    if (stopId('printed')) return;
    var done = function () { document.body.classList.remove('pk'); el.classList.remove('pk-on'); el.hidden = true; window.removeEventListener('afterprint', done); };
    el.hidden = false; document.body.classList.add('pk'); el.classList.add('pk-on'); window.addEventListener('afterprint', done);
    try { window.print(); } catch (e) { done(); } setTimeout(done, 60000);
  }
  function wire(box, fn) { box.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('button[data-a]') : null; if (b && box.contains(b)) fn(b.getAttribute('data-a'), +b.getAttribute('data-n'), b); }); }
  var ord50 = {}, mix50 = function (n) { var a = [], j, k, t; for (j = 0; j < n; j++) a.push(j); for (j = n - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); t = a[j]; a[j] = a[k]; a[k] = t; } return a; };   /* 0.50 */
  var btn = function (a, n, label, cls, pressed) { return '<button type="button" data-a="' + a + '" data-n="' + n + '"' + (cls ? ' class="' + cls + '"' : '') + (pressed === undefined ? '' : ' aria-pressed="' + (pressed ? 'true' : 'false') + '"') + '>' + esc(label) + '</button>'; };
  var row = function () { return '<div class="row" style="margin:12px 0">' + [].slice.call(arguments).join('') + '</div>'; };
  var card = function (title, body, strong) { return '<div class="card36' + (strong ? ' b36' : '') + '">' + (title ? '<p class="tag36">' + esc(title) + '</p>' : '') + body + '</div>'; };
  var FROM = 'From Unit 3, Department of Psychiatry, St. John\'s Medical College. Adapted from the unit\'s own sheet: copied on 28 December 2026, and regrouped by kind of admission on 29 December 2026 after an outside review.';

  /* ---------------------------------------------------------------- 1. the papers on the day of admission
     0.40: the unit's ten lines stood as one list, and a reader could take all ten for what the Act asks at every admission. They are now grouped by the kind of
     admission, the page and the sheet open with the question of which kind this is, and the line about identity papers is left out until the legal cell has read it. */
  var ROUTE = 'First settle, with your senior, which kind of admission this is. This page does not say who qualifies for which kind: the conditions are in the Act (for an independent admission, section 86), they are more than whether the person can decide, and your consultant applies them. One point from that section is used here: at an independent admission the hospital shall not require the consent or the presence of a nominated representative, a relative or a care-giver. A minor, and an adult admitted with support, come in under other sections, each with its own papers.';
  var PAPERS = [['In this unit, at its admissions', ['Capacity assessment form', 'Signatures of the psychiatrists', 'Progress notes', 'Order sheet', 'Investigations written on the blue sheet']],
    ['Only at a supported admission (section 89)', ['Signature of the nominated representative', 'Form for the Mental Health Review Board (section 89)', 'Review Board form handed to the secretary']],
    ['Only if it applies', ['Consent form for ECT']]];
  var IDLINE = 'The unit\'s sheet also has a line about identity papers. It is left out here until the hospital\'s legal cell has said which papers may be asked for, from whom, and where copies are kept.';
  function adSheet() {
    var n = 0;
    return '<div class="sheet38"><h2>Documentation on admission: one unit\'s checklist</h2><p class="s38top"><b>' + esc(ROUTE) + '</b></p><p class="s38top">Patient\'s name ______________________ &nbsp; MRD number ____________ &nbsp; Date of admission ____________ &nbsp; Admitted under section ______</p>' +
      '<table class="t38"><thead><tr><th scope="col">No.</th><th scope="col">Documentation</th><th scope="col">Date of checking</th><th scope="col">Signature: consultant (Tuesday, Friday), senior resident (Monday, Thursday)</th></tr></thead><tbody>' +
      PAPERS.map(function (g) { return '<tr><th scope="rowgroup" colspan="4" style="text-align:left">' + esc(g[0]) + '</th></tr>' + g[1].map(function (t) { n++; return '<tr><td>' + n + '</td><td>' + esc(t) + '</td><td></td><td></td></tr>'; }).join(''); }).join('') + '</tbody></table>' +
      '<p class="s38foot">' + FROM + ' It is one unit\'s list of papers, and not a statement of what the Act requires. Not read by the legal cell. Use your own hospital\'s list. Fill this by hand, in the file; it is not kept on any device.</p></div>';
  }
  (function () {
    var box = boxOf('adBox38'); if (!box) return;
    box.innerHTML = card('Before any list: which admission is this?', '<p>' + esc(ROUTE) + '</p><p class="small muted">Read on 29 December 2026 in a summary of sections 86, 87, 89 and 90 of the Act, made by a tool that reads a page and reports back. Not checked by a lawyer. State rules, your Review Board\'s forms and your hospital\'s procedure add to it.</p>', true) +
      card('One unit\'s papers, by kind of admission', PAPERS.map(function (g) { return '<p style="margin:8px 0 2px"><b>' + esc(g[0]) + '</b></p><ul class="l38">' + g[1].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }).join('') +
        '<p class="small muted">On the unit\'s sheet each line has a date of checking and a signature: the consultant signs on Tuesdays and Fridays, the senior resident on Mondays and Thursdays. ' + esc(IDLINE) + '</p>') +
      card('Before you use it', '<p>Ask three things on your first day: which of these your own unit asks for, who signs each, and where the Review Board form goes. A list from another unit is a start. It is not your hospital\'s procedure, and it is not the law.</p>') +
      row(btn('print', 0, 'Print the checklist', 'small')) + '<div id="adSheet38" hidden></div>';
    wire(box, function (a) { if (a === 'print') { var s = $('adSheet38'); s.innerHTML = adSheet(); printOnly(s); } });
  })();

  /* ---------------------------------------------------------------- 2. the daily note */
  var NOTE = [['Date', ''], ['Day of admission', ''], ['Admitted under section', '86 / 89 / 90'], ['Diagnosis: psychiatric', ''], ['Diagnosis: medical', ''],
    ['Target symptoms', 'Risk of harm to self or others ______ &nbsp; Poor self-care, medically ill, catatonic ______ &nbsp; Others ______'],
    ['Current status', 'Improved / declined / the same'], ['On examination', 'Pulse ____ &nbsp; BP ____ &nbsp; Respiratory rate ____ &nbsp; Intake and output ____ &nbsp; Oxygen saturation ____'],
    ['Mental state examination', ''], ['Plan', 'Continue under section 86 / 89 / 90'], ['Supporting documents checked by the senior resident', 'Yes / No'],
    ['Mental Health Review Board to be informed by (date)', ''], ['Risk assessment and capacity assessment done on (date)', ''],
    ['Reason for continuing the admission: why the person cannot be in the community', ''], ['What was discussed with the nominated representative about the plan', 'Medical: ______ &nbsp; Psychosocial: ______'],
    ['Aftercare and discharge plan, in detail', ''], ['Signature and seal', '']];
  var TALL = { 8: 1, 13: 1, 14: 1, 15: 1 };
  function pnSheet() {
    return '<div class="sheet38"><h2>Progress note: a person admitted under the Mental Healthcare Act</h2><table class="t38 n38"><tbody>' +
      NOTE.map(function (r, i) { return '<tr' + (TALL[i] ? ' class="tall38"' : '') + '><th scope="row">' + esc(r[0]) + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<p class="s38foot">' + FROM + ' The unit drew it up to meet what the Act asks of the record; whether it does is for your legal cell to say. Fill this by hand, in the file; it is not kept on any device.</p></div>';
  }
  (function () {
    var box = boxOf('pnBox38'); if (!box) return;
    box.innerHTML = card('What the note has that an ordinary progress note may not', '<ul class="l38"><li><b>The section.</b> Each day\'s note names the section the person is admitted under, and the plan says whether the admission continues under it.</li>' +
      '<li><b>The reason for still being in hospital.</b> In so many words: why this person cannot be in the community today.</li>' +
      '<li><b>The dates.</b> When the Review Board is to be informed, and when risk and capacity were last assessed.</li>' +
      '<li><b>The nominated representative.</b> What was discussed with them about the plan, medical and psychosocial.</li>' +
      '<li><b>The body.</b> Pulse, blood pressure, respiratory rate, intake and output, and oxygen saturation, every day.</li>' +
      '<li><b>The way out.</b> The aftercare and discharge plan, written from the first days.</li></ul>') +
      card('The sections it names', '<p>Going by the Act\'s table of contents, section 86 is about independent admission, section 89 about supported admission for up to thirty days, and section 90 about supported admission beyond thirty days. That table of contents was read on 28 December 2026. For the admission list above, sections 86, 87, 89 and 90 were read on 29 December 2026 in a summary made by a tool that reads a page and reports back, not in the pages of the Act. No lawyer has read this page. For what each section requires, read the Act and ask your consultant.</p>') +
      row(btn('print', 0, 'Print the note', 'small')) + '<div id="pnSheet38" hidden></div>';
    wire(box, function (a) { if (a === 'print') { var s = $('pnSheet38'); s.innerHTML = pnSheet(); printOnly(s); } });
  })();

  /* ---------------------------------------------------------------- 3. seven moments */
  var R = 'r', T = 't', P = 'p';   /* the right first step, the trap, a part of the answer */
  var CASES = [
    { t: 'He says nothing hurts', who: 'Mr Raghavan is 68 and has lived with schizophrenia for thirty years. He is on the ward for a relapse. After lunch he vomits twice and sits bent forward with a hand on his upper belly. Asked if anything hurts, he says no. The nurse wonders about the tablet that was started on Monday.',
      o: [['Ask for something for the vomiting, and see him on the evening round', T], ['See him now. Take his pulse and blood pressure yourself, look at him, ask for an ECG, and tell your senior and the duty physician', R], ['Stop the new tablet and watch him', P, 'Watching is a delay. Stopping the tablet does not tell you what is happening to him now. He needs to be seen, examined and to have an ECG, and a senior and the duty physician need to know.', 'That would delay the first step']],
      was: 'An inferior wall myocardial infarction: a heart attack of the lower wall of the heart.', why: 'In an older person, and in someone with a long psychotic illness, a heart attack can come with no chest pain at all: vomiting, discomfort in the upper belly, sweating or breathlessness may be all there is. "Nothing hurts" is not reassurance from a man who reports pain poorly.' },
    { t: 'He sees two of everything', who: 'Imran is 24 and came in three days ago with an acute psychotic episode. This morning he says he sees two of everything. When he looks to the left, his left eye does not move outward.',
      o: [['Examine his eyes and the rest of his nervous system, look at his scalp, ask the family and the nurses about a fall or a blow, and tell your senior now', R], ['Note it with his other unusual experiences', T], ['Ask for an eye clinic appointment this week', P, 'This week is too late. A new sign in a cranial nerve is examined now and told to a senior now.', 'That would delay the first step']],
      was: 'A sixth nerve palsy from a head injury, which nobody had asked about.', why: 'A new sign in a cranial nerve is never explained by psychosis. A disturbed young man may have fallen or been struck before admission, or since, and may not say so. An eye that will not turn outward can be a sign of pressure inside the skull.' },
    { t: 'Pain at two in the night', who: 'Kiran is 34 and was started on valproate two weeks ago for mania. At two in the night he has severe pain in the upper belly that goes through to his back, and he has vomited. He is rolling on the bed.',
      o: [['Hold tonight\'s dose and look in again at six', P, 'Six o\'clock is a delay. Holding a dose does nothing for what is causing the pain. He needs to be seen now, and a physician told now.', 'That would delay the first step'], ['Ask for an antacid and see him in the morning', T], ['See him now, take his observations, examine his abdomen, and tell your senior and the duty physician now, saying that he is newly on valproate', R]],
      was: 'Pancreatitis, a rare and serious effect of valproate.', why: 'Belly pain on a psychiatry ward is easily called gastritis. Severe pain through to the back with vomiting, in the first weeks of this medicine, is for a physician now, whatever the hour. What happens to the medicine is the consultant\'s decision, made with the physician.' },
    { t: 'The chart says "not cooperative"', who: 'Mrs Lakshmi is 71. She has been mute and still for four days and has taken almost nothing by mouth. Her observation chart says "not cooperative" for three shifts. You press on her fingertip and the colour is slow to return. Her hands are cold.',
      o: [['Record that she remains catatonic and that observations were not possible', T], ['Ask the nurses to encourage fluids and review her tomorrow', P, 'Tomorrow is too late. A person who is mute and still cannot be encouraged to drink. She needs her observations taken now, and a senior and a physician told at once.', 'That would delay the first step'], ['Take her pulse and blood pressure yourself now, look at her mouth and ask about urine, and tell your senior and the physician at once that she may be dangerously short of fluid', R]],
      was: 'Hypovolaemic shock, after days of taking almost nothing.', why: '"Not cooperative" on a chart is a missing observation, not a normal one. A person who is mute and still cannot say she is thirsty, and an old person has little in reserve. A slow return of colour to the fingertip and cold hands are findings you can make in ten seconds.' },
    { t: 'He will not eat the food', who: 'Arjun is 19. For ten days he has eaten very little, because he believes the ward food is poisoned. Today he climbs the stairs slowly, says his legs cramp, and looks worn out.',
      o: [['Offer sealed food that he will accept, and go on working on the belief', P, 'Right to do as well. It does not tell you what ten days of poor intake have done to his body, and that is the question for today.', 'Worth doing as well, and not the first step'], ['Examine him, feel his pulse, ask today for his electrolytes and an ECG, and tell your senior', R], ['Put the weakness down to his illness', T]],
      was: 'Hypokalaemia: a low level of potassium in the blood.', why: 'Refusing food is recorded as behaviour, and its effect on the body goes unmeasured. Weakness and cramps after days of poor intake are a reason to measure, today. Bringing food he will accept is right as well. It does not answer the question.' },
    { t: 'A headache, a week in', who: 'Mr Joseph is 52 and was admitted a week ago for alcohol dependence. The withdrawal has settled. For two days he has had a headache and has slept more than before. His wife mentions that he fell in the bathroom last month.',
      o: [['Give something for the headache, since the withdrawal is over', T], ['Check his blood pressure and review him tomorrow', P, 'Tomorrow is too late. A new headache with more sleep than before, after a fall, needs his nervous system examined and a senior told now.', 'That would delay the first step'], ['Examine his nervous system, ask about the fall, and tell your senior now that he needs a physician\'s opinion and probably a scan', R]],
      was: 'A subdural haematoma: a slow bleed inside the skull, from the fall a month before.', why: 'People who drink heavily fall more and bleed more easily, and such a bleed can show itself weeks after a fall that seemed minor. A new headache with drowsiness is not the tail of withdrawal.' },
    { t: 'A week later he is no better', who: 'Mr Suresh is 48 and has drunk heavily for years. He came in quiet, drowsy and muddled, and his eyes did not move fully. The team treated this at once as the emergency it usually is in a man who drinks: a lack of a vitamin. That was right. A week later he is no better.',
      o: [['Give it more time', T], ['Ask for something to help him sleep', P, 'It treats a symptom and leaves the question unasked: why is he no better? That question goes to the consultant now.', 'That would delay the first step'], ['Tell your consultant that the expected explanation has not answered, and ask what else gives this picture and what should be looked for now', R]],
      was: 'Neurosyphilis, found when the team looked further.', why: 'The likely cause had to be treated first and fast, and it was. The error would have been to stop thinking once it had a name. When a person does not get better as expected, the first diagnosis goes back on the table.' }
  ];
  (function () {
    var box = boxOf('meBox38'); if (!box) return;
    var at = 0, pick = -1;
    function draw(focus) {
      var c = CASES[at], h = '<div class="row" role="group" aria-label="The seven moments" style="margin:10px 0">' + CASES.map(function (x, i) { return btn('go', i, String(i + 1), 'small', i === at); }).join('') + '</div>';
      h += card((at + 1) + ' of ' + CASES.length + ': ' + c.t, '<p>' + esc(c.who) + '</p><p><b>What do you do first?</b></p><div class="opts38">' + (ord50['me' + at] || (ord50['me' + at] = mix50(c.o.length))).map(function (i) { return btn('pick', i, c.o[i][0], 'opt38', pick < 0 ? undefined : i === pick); }).join('') + '</div>');
      if (pick >= 0) {
        var k = c.o[pick][1];
        /* 0.50: a partial answer has its own feedback and heading. "Reasonable" was the wrong word for a choice that waits until tomorrow. */
h += card(k === R ? 'That is the first step' : k === T ? 'That is how it is missed' : (c.o[pick][3] || 'Part of the answer, and not the first step'),
          (k === P && c.o[pick][2] ? '<p id="meWhy50"><b>' + esc(c.o[pick][2]) + '</b></p>' : '') + '<h4 tabindex="-1" style="margin:0 0 6px">' + esc('What it turned out to be, in this invented case: ' + c.was) + '</h4><p><b>Why it is missed.</b> ' + esc(c.why) + '</p>' +
          (k === R ? '' : '<p><b>The first step.</b> ' + esc(c.o.filter(function (o) { return o[1] === R; })[0][0]) + '.</p>'), true) +
          row(at < CASES.length - 1 ? btn('next', 0, 'The next one', 'primary small') : '', btn('again', 0, 'Choose again', 'small'));
        if (at === CASES.length - 1) h += card('What the seven have in common', '<p>In each, something small was easy to put down to the illness, the medicine or the person\'s behaviour. In each, the first step was the same: go to the person, look, take the observations yourself, and tell a senior and a physician what you found. What happens next is theirs to decide with you.</p>');
      }
      box.innerHTML = h;
      var f = focus === 'head' ? box.querySelector('h4') : focus === 'case' ? box.querySelector('button[data-a="go"][aria-pressed="true"]') : null; if (f) { try { f.focus(); } catch (e) {} }
    }
    wire(box, function (a, n) {
      if (a === 'go') { at = n; pick = -1; draw('case'); }
      else if (a === 'pick') { pick = n; draw('head'); }
      else if (a === 'next') { at = Math.min(CASES.length - 1, at + 1); pick = -1; draw('case'); }
      else if (a === 'again') { pick = -1; draw('case'); }
    });
    draw();
  })();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['sims38.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
