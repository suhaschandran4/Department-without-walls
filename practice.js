/* Duty room: the everyday work that residents are expected to do and are rarely shown.
   Blank templates and one fictional case. Nothing typed into a practice box is saved. */
{
  const D = window.DWW, $ = (id) => document.getElementById(id), esc = D.esc;
  const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const words = (s) => (String(s).trim().match(/\S+/g) || []).length;
  /* something that looks like a name, a date or a number that could identify a patient */
  const idHit = (s) => /\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b|\b\d{10}\b|\b(Mr|Mrs|Ms|Shri|Smt|Kumari)\.? [A-Z]|\b(UHID|MRD|IP|OP) ?(no\.?|number)?:? ?\d/.test(String(s));

  /* ====================== notes ====================== */
  const NOTES = [
    { k: 'opd1', n: 'First OPD assessment', why: 'A colleague who has never met the patient should know who came, why now, what you found and what happens next.',
      put: [['Who gave the history', 'The patient, an informant or both, and how far each account can be relied on'], ['Reason for coming', 'In the patient\'s own words, with how long'], ['Present illness', 'A timeline: onset, course, what made it better or worse, and the effect on work, study and self-care'], ['Risk', 'What you asked, what was reported and what you saw. If you could not assess it, say so, and say when it will be done'], ['Substances and medicines', 'What is used or taken now, how much, and since when'], ['Past and medical history', 'Earlier episodes and treatment, with the response; medical illness that matters'], ['Family and personal history', 'The parts that bear on today\'s problem'], ['Mental state examination', 'What you saw, the patient\'s words and your interpretation, kept apart'], ['Physical findings and tests', 'What you examined, and what you ordered'], ['Summary', 'Three or four lines that carry the whole case'], ['Diagnosis and differentials', 'With a reason for and against each'], ['Plan', 'What was decided, and by whom'], ['Follow-up', 'The date, and what the family should do if things get worse']],
      out: ['Lists of negatives that you did not actually ask about', 'The full personal history where it changes nothing today'],
      sign: ['The consultant who saw or discussed the patient is named', 'Risk is written as assessed, or as not yet assessed. A blank is not a finding', 'The date, the time and your name are on it'],
      more: [['cases.html#record', 'The full IPS and IToP history format']] },
    { k: 'opdf', n: 'OPD follow-up note', why: 'It answers one question: what has changed since last time, and what follows from that?',
      put: [['Since the last visit', 'What has changed, with a comparison: "sleeps six hours, up from four"'], ['Functioning', 'Sleep, food, self-care, and work or study'], ['Medicines', 'What is actually taken, missed doses and the reason'], ['Side effects', 'What you asked about and what you looked for'], ['Risk today', 'What you asked and what you found today. If you did not assess it, write that, with the reason and what happens next'], ['Mental state today', 'Only what bears on the decision'], ['Results and tests due', 'What came back, and what is due'], ['Assessment', 'Better, the same or worse, and why you think so'], ['Plan', 'What changes, what stays, and who decided'], ['Next visit', 'When, and what should bring them back sooner']],
      out: ['The whole history again: it is in the first note', 'Last visit\'s note copied forward', '"No risk" written without asking'],
      sign: ['Today\'s note could not be mistaken for last month\'s', 'Every change of medicine has a reason beside it'], more: [['#compress', 'Practise it on the fictional case']] },
    { k: 'adm', n: 'Ward admission note', why: 'It tells the night team and tomorrow\'s round why this person is in hospital, how safe they are and what the first day holds.',
      put: [['Why admitted now', 'The reason in one or two lines, and what admission is meant to achieve'], ['Legal basis', 'Independent or supported admission, on your hospital\'s forms, with the nominated representative if there is one'], ['History', 'As in a first assessment, or a pointer to it if one was written today'], ['Risk and observation', 'What was asked, reported and seen about risk to self and to others; what is still unknown; and the level of observation ordered'], ['Physical examination', 'Vital signs, hydration, injuries and a neurological check'], ['Mental state examination', 'On admission, with the time'], ['Capacity and consent', 'As assessed with your senior, and what the patient agreed to'], ['Tests sent', 'And the ones still to send'], ['Diagnosis and differentials', 'Provisional'], ['Plan for the first 24 hours', 'Medicines, observation, food and fluids, and whom to call for what'], ['What was explained', 'To the patient and to the family, and their questions']],
      out: ['Legal wording of your own: use the hospital\'s forms'],
      sign: ['The admitting consultant is named', 'The observation level is written where nurses will see it', 'Allergies and current medicines are recorded'], more: [] },
    { k: 'prog', n: 'Daily ward progress note', why: 'It records what is different today and what will be done about it.',
      put: [['Last 24 hours', 'From the nursing report: sleep, food, medicines taken, any incident'], ['What the patient says', 'A line or two, in their words'], ['Mental state', 'What has changed since yesterday'], ['Physical', 'Vital signs, side effects, and intake and output where it matters'], ['Risk and observation', 'What you assessed today and found, today\'s level, and why it stays or changes'], ['Results', 'What came back, and what you did about it'], ['Plan for today', 'Each task with a name beside it']],
      out: ['Yesterday\'s note pasted in', 'Findings you did not check today'],
      sign: ['Someone reading only today\'s note would know what changed', 'The time is written'], more: [] },
    { k: 'round', n: 'Ward round note', why: 'It turns a discussion into decisions that somebody will carry out.',
      put: [['Present', 'Who was on the round'], ['One-line summary', 'Who the patient is and where things stand'], ['Points discussed', 'Briefly'], ['Decisions', 'Numbered, each with who will do it and by when'], ['To tell the patient and family', 'And who will tell them'], ['To read or find out', 'The question the round left you with']],
      out: ['A transcript of the discussion'],
      sign: ['The consultant is named', 'Every decision is written as an action', 'Yesterday\'s decisions are marked done or carried forward'], more: [['cases.html#present', 'Ward round card']] },
    { k: 'emer', n: 'Emergency assessment note', why: 'It shows that a medical cause was looked for, that risk was assessed, what was done and when, and who was told.',
      put: [['Time and source', 'When you saw the patient, who referred, and who came with them'], ['The emergency', 'In one line'], ['Medical screen', 'Vital signs, glucose, oxygen saturation, hydration and a neurological check; intoxication or withdrawal'], ['Risk to self', 'What was asked and what was found'], ['Risk to others', 'What was asked and what was found'], ['Mental state', 'Briefly, with the time'], ['Substances and medicines taken', 'What, how much and when, as far as is known'], ['What was done', 'Each step with its time. Restraint or emergency treatment only as the law and your hospital\'s forms allow'], ['Senior informed', 'Who, at what time, and what they advised'], ['Outcome', 'Admitted, observed, referred, or sent home with a written safety plan'], ['Family or others', 'Who was contacted, on whose agreement or on what basis in the emergency; what they were told and agreed to do; and anyone the patient asked not to be contacted'], ['Handed over to', 'Name and time']],
      out: ['A full life history: it can wait until the patient is safe'],
      sign: ['Times are written against actions', 'The senior you called is named', 'If the patient went home, a safety plan went with them'], more: [['postings.html#emer', 'Emergency and on-call posting guide'], ['cases.html#present', 'First on-call card']] },
    { k: 'disc', n: 'Discharge summary', why: 'It is written for the next doctor and for the family, and it may be the only record they ever see.',
      put: [['Dates and legal basis', 'Admission, discharge, and the kind of admission'], ['Diagnosis', 'With the code if your hospital uses one'], ['Why admitted', 'Two lines'], ['Course in hospital', 'What was tried, in order, and what happened'], ['Tests that matter', 'With results and dates'], ['Condition at discharge', 'Mental state and risk on the day of leaving'], ['Medicines at discharge', 'Name, dose, timing and for how long; what was stopped, and why'], ['Advice given', 'To the patient, and to family or others the patient agreed to involve, with early warning signs'], ['Sharing', 'Who was told or given a copy, and on whose agreement; what was not shared; any concern about a relative\'s safety for the patient, and who knows of it'], ['Follow-up', 'When, where and with whom'], ['Pending', 'Results awaited, and who will act on them'], ['In a crisis', 'Whom to contact']],
      out: ['Day-by-day detail', 'Abbreviations that the family or another doctor cannot read'],
      sign: ['The medicines match the drug chart', 'There is a follow-up date', 'The consultant has seen it', 'The patient has a copy', 'What was shared with family, and on whose agreement, is written down'], more: [] },
    { k: 'cl', n: 'Reply to a referral', why: 'It answers the question the other team asked, in words they use, and tells them what to do next.',
      put: [['The question', 'As asked, in one line'], ['Seen', 'When, where, and who was present'], ['History', 'Only what bears on the question'], ['Medical facts relied on', 'The diagnosis, current medicines and results that you used'], ['Mental state', 'In plain words'], ['Impression', 'What you think is going on, without jargon'], ['Answer', 'To the question that was asked'], ['Suggestions', 'Numbered and specific, as agreed with your senior: what to do, what to watch, when to call'], ['Risk and observation', 'What the ward should do'], ['Review', 'When you will come back, and how to reach you']],
      out: ['Psychiatric shorthand', 'A long psychosocial history that the other team will not use'],
      sign: ['A nurse on that ward could act on it', 'It was discussed with your senior, who is named', 'You have also told the referring doctor in person or by phone'], more: [['postings.html#cl', 'Consultation-liaison posting guide']] },
    { k: 'psy', n: 'Psychotherapy session note', why: 'It lets you and your supervisor see what happened in the session and what you did.',
      put: [['Session', 'Number, date, length and who was present'], ['What the patient brought', 'In their words'], ['Themes', 'Two or three'], ['What I did', 'And how the patient responded'], ['My own reactions', 'What I felt, and what I made of it'], ['Risk', 'Any change'], ['Task agreed', 'If any'], ['For supervision', 'The question I am taking'], ['Next session', 'Date and focus']],
      out: ['Identifiers in anything you take to supervision outside your unit'],
      sign: ['Written the same day', 'Kept where your unit keeps therapy notes'], more: [['cases.html#therapy', 'Psychotherapy log and formulations']] },
    { k: 'fam', n: 'Family meeting note', why: 'It records what was agreed, who will do it, and what was not shared.',
      put: [['Present', 'Who attended, and what the patient agreed could be shared'], ['Purpose', 'As agreed with your consultant beforehand'], ['What the family understands', 'And what worries them most'], ['What was explained', 'In brief'], ['Disagreements', 'Between family members, or between the patient and the family'], ['Decisions', 'Each with who will do it'], ['Not shared', 'What was kept confidential, and why'], ['Next contact', 'When, and whom they can call']],
      out: ['Your opinion of the family'],
      sign: ['The patient\'s consent to share is written down', 'The consultant knows what was said'], more: [['seen.html#first:family', 'Rehearse a family meeting']] },
    { k: 'hand', n: 'Handover note', why: 'It passes on what is unfinished, what might go wrong tonight and what to do if it does.',
      put: [['How unwell', 'Stable, to watch, or unstable'], ['Summary', 'Two lines: who, why here, where things stand'], ['To do this shift', 'Each task with a time'], ['If this, then that', 'What might happen, and what to do'], ['Whom to call', 'Name and number, and for what'], ['Read back', 'The receiver repeats the tasks']],
      out: ['The history', 'Anything already done and finished'],
      sign: ['The receiver has read it back', 'The observation level is stated'], more: [['cases.html#present', 'SBAR and I-PASS cards'], ['#compress', 'Practise it on the fictional case']] },
    { k: 'trans', n: 'Transfer summary', why: 'It lets the receiving team carry on without telephoning you.',
      put: [['Why transferred', 'And to whom'], ['Diagnosis and current problems', 'Psychiatric and medical'], ['Course so far', 'In brief'], ['Current medicines', 'With the time of the last dose given'], ['Risk and observation', 'Current level'], ['Legal basis', 'And which forms go with the patient'], ['Pending', 'Results and referrals outstanding'], ['What was explained', 'To the patient'], ['Who may be told', 'Who the patient agreed can know about the transfer and in what role; anyone who must not be contacted; and, if the patient cannot decide, the nominated representative or the basis for telling someone'], ['Contact', 'A named person and a number']],
      out: [], sign: ['The receiving team has agreed to take the patient', 'Those the patient agreed could be told know where the patient is going. If no one was told, the note says why'], more: [] }
  ];
  /* 0.40: a prescription as a kind of note. New, so it is held back with the other unreviewed parts. It names what a prescription carries; it gives no medicine and no dose. */
  if (!(D.CFG && D.CFG.withhold)) NOTES.push({ k: 'rx', n: 'Prescription', fresh: 1, why: 'It is read by a pharmacist who has never met the patient, and by a family at home with nobody to ask.',
    put: [['Date, and who it is for', 'Name, age and sex, and weight for a child. On the paper itself, never in this toolkit'], ['Each medicine', 'The generic name written out in full, with its form and strength'],
      ['How much, and when', 'The amount at each time, and the times in words: "one tablet after breakfast and one at bedtime"'], ['For how long', 'The number of days or weeks, and the total quantity to dispense'],
      ['What changed today', 'What was started, stopped or changed, in a line the family can read'], ['As-needed medicines', 'What it is for, the amount each time, the shortest gap between two doses and the most in a day'],
      ['What to come back for', 'The two or three effects that should bring them back early, in the family\'s own language'], ['Next visit', 'A date, and where'], ['Who wrote it', 'Your name, qualification and registration number, written so that they can be read, with your signature']],
    out: ['Abbreviations that a family cannot read, unless the words are written beside them', 'A decimal point that can be misread: write "0.5", never ".5", and "5", never "5.0"', 'A medicine with no duration', 'A brand name with no generic name'],
    sign: ['You read it to the patient or the family, and they said it back to you', 'It matches the medicines in the notes, and in the discharge summary if there is one', 'Allergies and the other medicines being taken were asked about, and are in the notes', 'Your consultant has seen any medicine you have not prescribed before', 'Where your hospital or the law asks for a special form or a second copy for this medicine, that form was used'],
    more: [['academics.html#k10', 'Skills hour: prescribing safely']] });
  /* 0.40: the admission note and the emergency note each ask who depends on the person. See practice.html#dependants. */
  if (!(D.CFG && D.CFG.withhold)) NOTES.forEach((n) => { if (n.k === 'adm' || n.k === 'emer') n.put.push(['Who depends on them', 'Children, an elderly or disabled relative, anyone they look after: who is with them now, and until when']); });

  let nk = 'opdf';
  const note = () => NOTES.find((x) => x.k === nk) || NOTES[0];
  const blank = (n) => [n.n.toUpperCase(), ''].concat(n.put.map((p) => p[0] + ' (' + p[1].charAt(0).toLowerCase() + p[1].slice(1) + '):\n'), n.sign.length ? ['Before I sign:'].concat(n.sign.map((s) => '[ ] ' + s)) : []).join('\n');
  /* 0.35: involving family is usual, and it is never automatic. The four templates that record contact with family carry the same safeguard as the family meeting note. */
  const SHARE = '<div class="note" id="ntShare" style="margin:14px 0 0"><p style="margin:0"><b>Before family is told.</b> Involving family is usual and often helps, but it is not automatic. Write down who may be involved and in what role, what the person agreed could be shared and its limits, who was told, and any concern for the person\'s safety. If a relative may be unsafe for the person, or sharing is not authorised, do not tell them: ask your consultant first and follow your hospital\'s procedure. A person who cannot decide may have a nominated representative. The Mental Healthcare Act, 2017 gives the person a right to confidentiality (section 23), with exceptions set out there, and asks for discharge planning (section 98).</p></div>';
  function ntRender() {
    const n = note();
    $('ntChips').innerHTML = NOTES.map((x) => '<button type="button" data-nt="' + x.k + '" aria-pressed="' + (x.k === n.k) + '">' + esc(x.n) + '</button>').join('');
    $('ntOut').innerHTML = '<div class="panel kit"><h2 style="margin:0 0 4px">' + esc(n.n) + '</h2><p class="muted" style="margin:0 0 12px">' + esc(n.why) + '</p>' + (n.k === 'disc' ? '<p class="note" id="disc53"><b>Invented examples only.</b> Nothing about a real patient goes into this toolkit, or into an AI service that your hospital has not approved. Even an approved draft is checked against the original record, the gaps are settled with the team, and your hospital\'s rule on who signs comes first. <a class="noprint" href="sheets.html#b4">What did the AI invent?</a></p>' : '') + (n.fresh ? '' : '') +
      /* 0.36: the three actions sit under the title, so that they are on the first screen */
      '<div class="row noprint" style="margin:0 0 14px"><button type="button" class="primary small" id="ntCopy">Copy the blank template</button><button type="button" class="small" id="ntWord">Download Word</button><button type="button" class="small" id="ntPrint">Print</button></div>' +
      '<h3 style="margin:0 0 4px">Put in</h3><dl class="putin">' + n.put.map((p) => '<dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd>').join('') + '</dl>' +
      (n.out.length ? '<h3 style="margin:16px 0 4px">Leave out</h3><ul>' + n.out.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      '<h3 style="margin:16px 0 4px">Before you sign</h3><ul>' + n.sign.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      (/^(trans|disc|emer|fam)$/.test(n.k) ? SHARE : '') +
      (n.more.length ? '<p class="small" style="margin:10px 0 0"><b>See also:</b> ' + n.more.map(([h, l]) => '<a href="' + h + '">' + esc(l) + '</a>').join(' · ') + '</p>' : '') +
      '<p class="small muted" style="margin:10px 0 0">A framework to learn from. Where your hospital has its own form, use that. Write real notes only in your hospital\'s record.</p></div>';
  }
  $('ntChips').addEventListener('click', (e) => { const b = e.target.closest('[data-nt]'); if (!b) return; nk = b.dataset.nt; ntRender(); { const o36 = $('ntOut').getBoundingClientRect(); if (o36.top > window.innerHeight * 0.4 || o36.top < 0) window.scrollTo({ top: Math.max(0, o36.top + window.scrollY - 96), behavior: 'auto' }); }   /* 0.36: the chosen note comes to the top of the screen, with its three buttons */
    try { history.replaceState(null, '', '#notes:' + nk); } catch (er) {}   /* 0.35: the address names the template on the screen, so a reload, a saved place or a copied link opens the same one */
  });
  $('ntOut').addEventListener('click', (e) => {
    const n = note();
    if (e.target.id === 'ntCopy') D.copy(blank(n));
    /* 0.49: Print gives the note that is on the screen (one sheet), not the whole page with its exercises */
    if (e.target.id === 'ntPrint') { if (D.printBlocks49) D.printBlocks49([{ h: 1, t: n.n }, { p: n.why }].concat(n.k === 'disc' ? [{ p: 'Invented examples only. Nothing about a real patient goes into this toolkit, or into an AI service that your hospital has not approved. Even an approved draft is checked against the original record, the gaps are settled with the team, and your hospital\'s rule on who signs comes first.' }] : [], [], [{ h: 2, t: 'Put in' }], n.put.map((p) => ({ kv: [p[0], p[1]] })), n.out.length ? [{ h: 2, t: 'Leave out' }].concat(n.out.map((s) => ({ li: s }))) : [], [{ h: 2, t: 'Before you sign' }], n.sign.map((s) => ({ li: s })), [{ p: 'A framework to learn from. Where your hospital has its own form, use that. Write real notes only in your hospital\'s record.' }]), $('ntOut'), 'note template'); else D.printPage(); }
    if (e.target.id === 'ntWord') D.saveFile(n.n + ' template.docx', D.docx([{ h: 1, t: n.n }, { p: n.why }].concat(n.put.map((p) => ({ kv: [p[0], '(' + p[1] + ')'] })), [{ h: 2, t: 'Before I sign' }], n.sign.map((s) => ({ li: s })), [{ p: 'A blank framework from the Department Without Walls toolkit, for learning. Adapt it to your hospital\'s format.' }])), DOCX);
  });

  /* ====================== what the words give away ====================== */
  const FLAGS = [
    [/\buncooperative\b/i, 'Say what was asked, and what the patient did or said.'],
    [/\bnon-?complian(t|ce)\b|\bdefaulter\b/i, 'Say what was taken, what was missed, and the reason given.'],
    [/\bmanipulati(ve|ng)\b|\battention[- ]seeking\b/i, 'Describe the behaviour and when it happened. The motive is your interpretation.'],
    [/\bpoor historian\b/i, 'Say why the history is limited: distress, memory, language, or no informant.'],
    [/\brefus(ed|es|ing)\b/i, 'For everyday choices consider "declined". Keep "refused" where treatment was refused after a capacity assessment, and record the reason the patient gave.'],
    [/\bdenie[sd]\b/i, 'Write that you asked: "When asked, said she had not...". "Denies" can read as disbelief, and "did not report" can mean nobody asked.'],
    [/\bno (risk|SI|HI|DSH|suicidal (ideas?|ideation|thoughts?))\b|\bnil (risk|SI|HI|DSH)\b/i, 'Say what you asked, when, and what was said: "When asked today, said she has no thoughts of ending her life." "No risk" is a conclusion, not a finding.'],
    [/\bclaim(s|ed)\b/i, 'Consider "said" or "reported". "Claims" can read as disbelief.'],
    [/\baddict\b|\balcoholic\b|\b(drug|substance) abuser\b/i, 'Name the pattern of use instead of labelling the person.'],
    [/\b(a|the) (schizophrenic|psychotic|bipolar|borderline|hysteric)\b|\b(schizophrenic|psychotic|borderline) (patient|man|woman|boy|girl)\b/i, 'Put the person first: "a man with schizophrenia".'],
    [/\bfrequent flyer\b|\bdifficult (patient|family|relatives)\b|\bover-?involved\b/i, 'Describe what happened. A label tells the next reader what to think before they meet the person.'],
    [/\bnormal\b|\bNAD\b|\bunremarkable\b|\bwithin normal limits\b|\bWNL\b/i, 'Say what you checked and what you found. "Normal" hides both.'],
    [/\bimproved\b|\bbetter\b|\bworse\b|\bdeteriorat/i, 'Compared with what, and by how much? Give the before and the after.'],
    [/\bseems?\b|\bappears?\b|\bprobably\b/i, 'Did you see this, or conclude it? Say which.'],
    [/\bas above\b|\bsame as (before|yesterday|above)\b|\bno change\b|\bcontinue same\b|\bCST\b/i, 'Is this copied forward? Write what you found today.'],
    [/\bfine\b|\bstable\b|\bok\b|\bokay\b/i, 'What did you observe that tells you so?']
  ];
  function check(text, max) {
    const out = [], n = words(text);
    FLAGS.forEach(([re, tip]) => { const m = String(text).match(re); if (m) out.push(['"' + m[0] + '"', tip]); });
    if (idHit(text)) out.push(['An identifier?', 'Something here looks like a name, a date or a number. Practice notes are about the fictional case only.']);
    if (max && n > max * 1.25) out.push([n + ' words', 'The purpose of this note fits in about ' + max + '. What could the reader do without?']);
    return out;
  }
  const flagsHTML = (list, n) => (n < 8 ? '<p class="small muted" style="margin:8px 0 0">Write a few lines first.</p>' : (list.length ? '<ul class="flags">' + list.map(([w, t]) => '<li><b>' + esc(w) + '</b> ' + esc(t) + '</li>').join('') + '</ul>' : '<p class="small" style="margin:8px 0 0"><span class="badge ok">No flagged words</span> Now read it as the person who will act on it.</p>') +
    '<p class="small muted" style="margin:6px 0 0">This reads only the words. It cannot tell whether a note is true or complete, and a word it flags may be the right one.</p>');

  /* ====================== one case, four notes ====================== */
  const TASKS = [
    { k: 'fu', n: 'OPD follow-up note', max: 120, focus: 'What has changed since the last visit, functioning, response to treatment, side effects, your assessment and the plan.',
      ck: ['It gives a before and an after for at least one thing', 'It says what he actually takes, and how regularly', 'Side effects are written as seen or reported', 'Risk is written as asked and found, not assumed', 'It does not repeat the history', 'The plan says who decided, and when he comes next', 'Each account has its owner: what he says, what his mother says, what you saw'] },
    { k: 'wr', n: 'Presenting him to your consultant', max: 150, focus: 'One line on who he is and why he came, what has changed, the mental state in three findings, what you propose, and one question.',
      ck: ['The first sentence says who he is and why he is here', 'What changed comes before what stayed the same', 'The mental state is three findings, not a list of headings', 'It ends with a proposal and one question', 'It can be said aloud in two minutes', 'Where his account and his mother\'s differ, both are there, with who said which'] },
    { k: 'ho', n: 'Handover to the colleague who sees him next', max: 60, focus: 'What is unfinished, what to look for, what to do if it is found, and whom to ask.',
      ck: ['It can be read in twenty seconds', 'Each unfinished thing is written as an action', 'It says what should make the colleague call a senior', 'It leaves out history the colleague does not need', 'What is still not known is written as not known, with who will find out'] },
    { k: 'ac', n: 'Opening summary for a case conference', max: 100, focus: 'One paragraph that carries the whole case: who he is, how long, onset and course, the main symptoms, the negatives that matter, and the mental state.',
      ck: ['A listener could give a differential from this paragraph alone', 'Onset, duration and course are stated', 'The negatives that matter are in', 'No diagnosis yet: that comes after the summary', 'It says who gave the history, and what nobody could tell you'] }
  ];
  $('cmTasks').innerHTML = TASKS.map((t, i) => '<div class="panel task" data-task="' + t.k + '"><h3 style="margin-top:0">' + (i + 1) + '. ' + esc(t.n) + ' <small class="muted" style="font-weight:500;font-size:.7em">about ' + t.max + ' words</small></h3><p class="small muted" style="margin:0 0 8px"><b>What it is for:</b> ' + esc(t.focus) + '</p>' +
    '<label class="sr" for="cm_' + t.k + '">' + esc(t.n) + '</label><textarea id="cm_' + t.k + '" data-max="' + t.max + '" style="min-height:120px" placeholder="Write it here. Nothing in this box is saved."></textarea>' +
    '<div class="row" style="margin-top:8px"><button type="button" class="small" data-chk="' + t.k + '">Check the words</button><span class="small muted" data-wc="' + t.k + '">0 words</span></div><div data-out="' + t.k + '"></div>' +
    '<h4 style="margin:14px 0 4px">Then ask yourself</h4><ul class="ticks">' + t.ck.map((c, j) => '<li><input type="checkbox" id="ck_' + t.k + j + '"><label for="ck_' + t.k + j + '" style="font-weight:400;margin:0"><span>' + esc(c) + '</span></label></li>').join('') + '</ul></div>').join('');
  $('cmTasks').addEventListener('input', (e) => { const ta = e.target.closest('textarea'); if (!ta) return; const k = ta.id.slice(3), n = words(ta.value), max = +ta.dataset.max; const w = $('cmTasks').querySelector('[data-wc="' + k + '"]'); w.textContent = n + ' word' + (n === 1 ? '' : 's') + (n > max * 1.25 ? ', over the purpose of this note' : ''); });
  $('cmTasks').addEventListener('click', (e) => { const b = e.target.closest('[data-chk]'); if (!b) return; const ta = $('cm_' + b.dataset.chk); $('cmTasks').querySelector('[data-out="' + b.dataset.chk + '"]').innerHTML = flagsHTML(check(ta.value, +ta.dataset.max), words(ta.value)); });
  $('cmTasks').addEventListener('change', (e) => { const c = e.target.closest('input[type=checkbox]'); if (c) c.closest('li').classList.toggle('done', c.checked); });

  /* ====================== say what you saw ====================== */
  const SORT = [
    ['Sat with his arms folded and looked at the floor for most of the interview.', 'o', 'Anyone in the room would have seen it.'],
    ['Guarded.', 'i', 'A conclusion. Write what you saw that made you think so.'],
    ['"Two men talk about me all day."', 'w', 'His own words. Keep them in quotation marks.'],
    ['Third-person auditory hallucinations.', 'i', 'A technical name for what he reported. It belongs after his words, not instead of them.'],
    ['Answered each question after a pause of several seconds.', 'o', 'Something you can time.'],
    ['Poor insight.', 'i', 'A judgement. What did he say about being ill and about treatment?'],
    ['"Nothing is wrong with me. My mother brought me."', 'w', 'His words, and the best evidence for whatever you conclude about insight.'],
    ['Smiled to himself twice when nobody was speaking.', 'o', 'Seen, counted and described.'],
    ['Responding to internal stimuli.', 'i', 'An inference from behaviour. Describe the behaviour first.'],
    ['Hair uncombed, shirt buttoned unevenly.', 'o', 'Description, with no opinion in it.'],
    ['Uncooperative.', 'i', 'A conclusion, and a judgement of the person as well.'],
    ['"I have not slept for a month."', 'w', 'A report. What the family or the ward saw may differ, and both are worth recording.']
  ];
  const KIND = { o: 'What I saw', w: 'The patient\'s words', i: 'My interpretation' };
  $('swList').innerHTML = SORT.map(([t], i) => '<li data-si="' + i + '"><div class="qq">' + esc(t) + '</div><div class="chips">' + Object.keys(KIND).map((k) => '<button type="button" data-sk="' + k + '">' + KIND[k] + '</button>').join('') + '</div><div class="small" data-sf role="status"></div></li>').join('');
  let swRight = {};
  $('swList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sk]'); if (!b) return; const li = b.closest('li'), i = +li.dataset.si, ok = b.dataset.sk === SORT[i][1];
    li.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    li.querySelector('[data-sf]').innerHTML = (ok ? '<span class="badge ok">Yes</span> ' : '<span class="badge warn">' + esc(KIND[SORT[i][1]]) + '</span> ') + esc(SORT[i][2]);
    if (swRight[i] === undefined) swRight[i] = ok;
    const done = Object.keys(swRight).length; $('swScore').textContent = done + ' of ' + SORT.length + ' sorted' + (done === SORT.length ? ': ' + Object.keys(swRight).filter((k) => swRight[k]).length + ' right at the first try.' : '.');
  });
  const REWRITE = [
    ['The patient is uncooperative.', 'What did you ask? What did the patient do or say? At what point did the interview stop?', 'The patient answered several initial questions briefly, declined to discuss certain experiences and requested that the interview be concluded.'],
    ['Poor historian.', 'What could the patient tell you, and what not? Why: distress, memory, language? Who else could give the history?'],
    ['Non-compliant with medication.', 'What is taken, how often, and who gives it? What was missed, and what reason was given?'],
    ['Mood normal.', 'What did the patient say about their mood, in their words? What did you see in face, voice and movement?'],
    ['Aggressive on the ward.', 'What happened, to whom, and when? What came just before it? What happened afterwards?'],
    ['Attention-seeking behaviour.', 'What was the behaviour? When does it happen, and when does it not? What does the patient say about it?'],
    ['Family is over-involved.', 'What did the family do or say? How did the patient respond? What did they ask of you?'],
    ['Insight poor.', 'What does the patient think is wrong? What do they think caused it? What do they want done?']
  ];
  $('rwList').innerHTML = REWRITE.map(([t, q, ex], i) => '<details><summary>' + esc(t) + '</summary><div><p class="small" style="margin:0 0 8px"><b>Answer these instead:</b> ' + esc(q) + '</p><label class="sr" for="rw' + i + '">Your version</label><textarea id="rw' + i + '" style="min-height:70px" placeholder="Your version, for an invented patient. Not saved."></textarea>' + (ex ? '<p class="small muted" style="margin:8px 0 0"><b>One way to put it:</b> ' + esc(ex) + '</p>' : '') + '</div></details>').join('');
  $('lcGo').addEventListener('click', () => { const v = $('lcText').value; $('lcOut').innerHTML = flagsHTML(check(v, 0), words(v)); });

  /* ====================== calls and referrals ====================== */
  const say = (id) => $(id).value.trim().replace(/[.\s]+$/, '');
  function callText() {
    const p = [];
    if (say('cWho')) p.push('This is ' + say('cWho') + '.');
    if (say('c1')) p.push('I am calling about ' + say('c1') + '.');
    if (say('c6')) p.push('I need ' + say('c6') + '.');
    if (say('c2')) p.push('What has changed: ' + say('c2') + '.');
    if (say('c3')) p.push('Findings: ' + say('c3') + '.');
    if (say('c4')) p.push('So far I have ' + say('c4') + '.');
    if (say('c5')) p.push('My concern is ' + say('c5') + '.');
    if (say('c6')) p.push('So, to repeat, I need ' + say('c6') + '.');
    return p.join('\n');
  }
  function callShow() {
    const t = callText(), n = words(t);
    $('cOut').hidden = !t; $('cOut').textContent = t;
    $('cMeta').textContent = t ? n + ' words: about ' + Math.max(5, Math.round(n / 2.5 / 5) * 5) + ' seconds aloud.' + (idHit(t) ? ' Something here looks like a name or a number. Say those on the call; do not type them.' : '') : 'Fill the six lines. Nothing here is saved.';
  }
  $('callForm').addEventListener('input', callShow);
  $('cCopy').addEventListener('click', () => { const t = callText(); if (!t) { $('c1').focus(); return; } D.copy(t); });
  $('cClear').addEventListener('click', () => { ['cWho', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'].forEach((i) => { $(i).value = ''; }); callShow(); $('c1').focus(); });
  function refText() {
    const L = [], g = (i) => $(i).value.trim();
    if (!g('rQ')) return '';
    L.push('Referral to ' + (g('rTo') || '________') + ' from psychiatry', 'Urgency: ' + $('rUrg').value, '', 'Our question: ' + g('rQ'));
    if (g('rWhy')) L.push('Why now: ' + g('rWhy'));
    if (g('rPsy')) L.push('Psychiatric diagnosis and present state: ' + g('rPsy'));
    if (g('rMed')) L.push('Medicines that matter: ' + g('rMed'));
    if (g('rDone')) L.push('Done so far: ' + g('rDone'));
    L.push('', 'Reach us: ' + (g('rReach') || '________'), 'Discussed with (consultant): ________');
    return L.join('\n');
  }
  function refShow() { const t = refText(); $('rOut').hidden = !t; $('rOut').textContent = t; $('rMeta').textContent = t ? (idHit(t) ? 'Something here looks like a name or a number. Add those on the hospital\'s referral form, not here.' : 'Copy it into your hospital\'s referral form, and telephone if it is urgent.') : 'Start with the question. Nothing here is saved.'; }
  $('refForm').addEventListener('input', refShow);
  $('rCopy').addEventListener('click', () => { const t = refText(); if (!t) { $('rQ').focus(); return; } D.copy(t); });

  /* ====================== timeline ====================== */
  const TYPES = [['sym', 'Symptoms or an episode'], ['fun', 'Functioning'], ['life', 'Life event'], ['med', 'Medicine or treatment'], ['adm', 'Admission'], ['imp', 'Improvement'], ['dx', 'Change of diagnosis']];
  const UNIT = { d: ['day', 1], w: ['week', 7], m: ['month', 30.4], y: ['year', 365] };
  let TL = D.store.get('timeline', null) || { t: '', ev: [] };
  const tlSave = () => D.store.set('timeline', TL);
  const ago = (e) => (+e.n ? e.n + ' ' + UNIT[e.u][0] + (+e.n === 1 ? '' : 's') + ' before' : 'Today');
  const sorted = () => TL.ev.slice().sort((a, b) => b.n * UNIT[b.u][1] - a.n * UNIT[a.u][1]);
  $('tlType').innerHTML = TYPES.map(([k, l]) => '<option value="' + k + '">' + l + '</option>').join('');
  function tlRender() {
    $('tlTitle').value = TL.t || '';
    const ev = sorted();
    $('tlOut').innerHTML = ev.length ? '<ol class="tline">' + ev.map((e) => '<li class="t-' + e.ty + '"><time>' + esc(ago(e)) + '</time><div><span class="tk">' + esc((TYPES.find((t) => t[0] === e.ty) || ['', ''])[1]) + '</span>' + esc(e.x) + '</div><button type="button" class="link noprint" data-tdel="' + e.id + '" aria-label="Remove: ' + esc(e.x) + '">Remove</button></li>').join('') + '</ol>' : '<p class="muted" style="margin:0">Nothing yet. Add the first event, or load the fictional example to see how a timeline reads.</p>';
    $('tlLegend').innerHTML = TYPES.map(([k, l]) => '<span class="t-' + k + '"><i></i>' + l + '</span>').join('');
  }
  const tlLines = () => [TL.t || 'Clinical timeline', ''].concat(sorted().map((e) => ago(e) + ' | ' + (TYPES.find((t) => t[0] === e.ty) || ['', ''])[1] + ' | ' + e.x));
  $('tlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const x = $('tlWhat').value.trim(), n = Math.max(0, +$('tlN').value || 0);
    if (!x) { $('tlMsg').textContent = 'Say what happened.'; $('tlWhat').focus(); return; }
    if (idHit(x)) { $('tlMsg').textContent = 'That looks like a name, a date or a number. Use time before today, and no names.'; $('tlWhat').focus(); return; }
    TL.ev.push({ id: 't' + Date.now().toString(36), n: n, u: $('tlU').value, ty: $('tlType').value, x: x }); tlSave();
    $('tlWhat').value = ''; $('tlMsg').textContent = 'Added. Time before today, never a date.'; tlRender(); $('tlN').focus();
  });
  $('tlTitle').addEventListener('change', () => { TL.t = $('tlTitle').value.trim(); tlSave(); });
  $('timeline').addEventListener('click', async (e) => {
    const t = e.target, del = t.closest('[data-tdel]');
    if (del) { TL.ev = TL.ev.filter((x) => x.id !== del.dataset.tdel); tlSave(); tlRender(); return; }
    if (t.id === 'tlEx') {
      if (TL.ev.length && !(await D.confirmBox('Load the example?', 'This replaces the timeline on the page with the fictional example.', 'Load'))) return;
      const E = [[12, 'm', 'life', 'Lost his job when the company closed'], [8, 'm', 'sym', 'Muttering and smiling to himself'], [6, 'm', 'sym', 'Says the neighbours plan to harm him, and that people hear his thoughts'], [4, 'm', 'fun', 'Stops going out, meeting friends and looking for work; bathes only when told'], [4, 'm', 'med', 'Taken to a faith healer twice, with no change'], [1, 'm', 'sym', 'Sleeps about four hours a night'], [3, 'w', 'med', 'First assessment; tests sent; an antipsychotic started'], [0, 'd', 'imp', 'Sleeps six hours; voices mostly at night; morning stiffness and tremor']];
      TL = { t: 'Fictional example: a man of 28 with a first episode of psychosis', ev: E.map((x, i) => ({ id: 'ex' + i, n: x[0], u: x[1], ty: x[2], x: x[3] })) }; tlSave(); tlRender(); return;
    }
    if (t.id === 'tlCopy') { if (!TL.ev.length) { D.toast('Nothing to copy yet'); return; } D.copy(tlLines().join('\n')); return; }
    if (t.id === 'tlWord') { if (!TL.ev.length) { D.toast('Nothing to save yet'); return; } D.saveFile('Clinical timeline.docx', D.docx([{ h: 1, t: TL.t || 'Clinical timeline' }].concat(sorted().map((x) => ({ kv: [ago(x), (TYPES.find((y) => y[0] === x.ty) || ['', ''])[1] + ': ' + x.x] })), [{ p: 'Made with the Department Without Walls toolkit. No identifiers: times are given as time before the day of writing.' }])), DOCX); return; }
    if (t.id === 'tlPrint') { D.printPage(); return; }
    if (t.id === 'tlClear') { if (!TL.ev.length) return; if (await D.confirmBox('Clear the timeline?', 'This removes every event on it.', 'Clear')) { TL = { t: '', ev: [] }; tlSave(); tlRender(); } }
  });

  /* ====================== paperwork ====================== */
  /* 0.53: what it is for, the subject, the message, a reply you may get, and what to do with it. Nothing typed here is kept, and nothing is sent from here */
  const MSG = [
    ["Academic leave for a conference or a course", "Academic leave request: [event], [dates]", "Dear Dr [name],\n\nI request academic leave from [date] to [date] to attend [event] in [place], where I am [presenting a poster titled \"...\" / attending as a delegate].\n\nMy duties on those days are [duties]. I have requested cover from [role]. I will confirm it before I make any arrangements.\n\nI attach [the acceptance letter and the programme]. When I am back I will present what I learnt at [the next academic meeting].\n\nCould you tell me by [date] whether I may go?\n\nThank you,\n[Name], MD Psychiatry, Year [1, 2 or 3], Unit [ ]", "Who is covering the Tuesday clinic?", "Answer with one name and one date, after that person has agreed. Book nothing until you have a yes."],
    ["Asking your guide for a thesis meeting", "Thesis meeting: [the decision], [two possible dates]", "Dear Dr [name],\n\nCould we spend 15 minutes choosing between the two outcomes on page 2? I am free on [day, time] or [day, time], and can work around your schedule.\n\nDone since we last met: [one line]\nWaiting for: [one line]\nThe date that matters: [the committee needs the proposal by ...]\n\nI have attached [file name, version, date].\n\nThank you,\n[Name], MD Psychiatry, Year [1, 2 or 3], Unit [ ]", "Send me a summary first.", "Half a page: the two options, one reason for each, and which you would choose. Ask for the 15 minutes again in the same thread."],
    ["Telling your guide that a date will be missed", "Revised submission request: [task], [new date]", "Dear Dr [name],\n\n[The task] is due on [date], and I will not have all of it ready. The reason is [one line].\n\nI have completed [part]. What is left is [part]. May I send the checked revision by [date]? I can send the finished part today.\n\nIf the new date makes a difficulty for anybody else, please tell me and I will come and see you.\n\nThank you,\n[Name], MD Psychiatry, Year [1, 2 or 3], Unit [ ]", "This is the second time.", "Do not defend the first delay. Say what you will do differently, give one date you can keep, and ask whether ten minutes each week would help."],
    ["Asking for an observership or an outside posting", "Observership enquiry: [department], [dates]", "Dear Dr [name],\n\nI am a [year] MD Psychiatry resident at [college]. Our department does not have [a child psychiatry unit], and Dr [name], my head of department, [knows that I am writing to you].\n\nCould you advise whether a placement of [two weeks] between [dates] is possible, and which approvals I should obtain? I hope to learn [one or two things].\n\nI would follow your unit's rules on attendance, confidentiality and records, and arrange my own stay. My head of department can send a letter.\n\nThank you for considering this.\n\n[Name, year, college, phone, email]", "Please apply through the Dean's office.", "Thank them, and ask for the name of the office and the form. Tell your own head of department before anything goes out in your college's name."],
    ["Asking for feedback after a presentation", "Feedback on [seminar], [date]", "Dear Dr [name],\n\nThank you for chairing my seminar on [topic] on [date].\n\nWas the evidence slide clear? Which one point should I explain differently?\n\nTwo lines are enough. If it is easier to say than to write, I can come to your room for five minutes on [day].\n\nThank you,\n[Name], MD Psychiatry, Year [1, 2 or 3], Unit [ ]", "It was good.", "Thank them, and ask one smaller question: \"At which slide did the room stop following me?\""],
    ["Inviting a teacher to chair your seminar", "Invitation to chair [topic], [date and time]", "Dear Dr [name],\n\nWould you be available to chair this [45-minute] session at [venue]? It is a seminar on [topic], on [date] at [time], for [audience].\n\nThe objectives and the reading list are attached. I will send the slides by [date], and would welcome your comments before the day.\n\nIf you cannot, could you suggest somebody I might ask? It would help me to know by [date].\n\nThank you,\n[Name], MD Psychiatry, Year [1, 2 or 3], Unit [ ]", "What do you want me to do?", "Three lines: open on time, hold the speaker to [30] minutes, keep [10] minutes for questions."],
    ["Asking for a letter of recommendation", "Reference request: [programme], due [date]", "Dear Dr [name],\n\nWould you feel comfortable providing a reference for my application to [programme] at [institution]? It is due on [date]. I understand if the timeframe is too short.\n\nI worked with you on [posting or project] from [date] to [date]. I attach my CV, the advertisement, and a short note on that work.\n\nThe letter is to be [uploaded at ... / sent to ...]. I can remind you a week before, if that would help.\n\nThank you for considering this.\n\n[Name], MD Psychiatry, Year [1, 2 or 3], Unit [ ]", "Draft it yourself, and I will sign.", "Offer facts and no praise: dates, the work you did, what came of it. What the letter says about you is theirs to write."]
  ];
  $('pmPick').innerHTML = MSG.map((m, i) => '<option value="' + i + '">' + esc(m[0]) + '</option>').join('');
  const pmShow = () => { const m = MSG[+$('pmPick').value]; $('pmSubj').value = m[1]; $('pmText').value = m[2]; D.grow($('pmText')); $('pmNext').innerHTML = '<p><b>A reply you may get:</b> "' + esc(m[3]) + '"</p><p style="margin-bottom:0"><b>What to do with it:</b> ' + esc(m[4]) + '</p>'; };
  $('pmPick').addEventListener('change', pmShow);
  $('pmCopyS').addEventListener('click', () => D.copy($('pmSubj').value));
  $('pmCopy').addEventListener('click', () => D.copy($('pmText').value));
  const LIB = [
    ['Clinical', [['#notes', 'Twelve note templates: OPD, ward, emergency, discharge, referral, handover'], ['cases.html#record', 'Case record in the IPS and IToP format'], ['cases.html#formulation', 'Diagnostic formulation'], ['cases.html#present', 'Ward round, SBAR, I-PASS and first on-call cards'], ['#timeline', 'Clinical timeline']]],
    ['Academic', [['academics.html#formats', 'Session plans, appraisal sheet and presenter rubric'], ['academics.html#prepare', 'Preparation countdown for a presentation'], ['academics.html#formats', 'Evidence brief'], ['https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/department.html#programme', 'Teaching roster with names']]],
    ['Research', [['thesis.html#protocol', 'Protocol builder'], ['thesis.html#ethics', 'Ethics committee checklist'], ['thesis.html#clinic', 'Thesis Clinic form'], ['https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/research.html#stages', 'Thesis guide and resident agreement']]],
    ['Professional', [['record.html', 'Quarterly summary for your appraisal'], ['record.html#portfolio', 'Residency portfolio'], ['seen.html#feedback:meet', 'Meeting sheet for your guide or mentor'], ['seen.html#feedback', 'Feedback record'], ['seen.html#log', 'Clinical learning log'], ['https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/assessment.html#review', 'NMC quarterly appraisal form'], ['#paperwork', 'Seven letters and messages']]]
  ];
  $('libOut').innerHTML = LIB.map(([g, items]) => '<div class="panel"><h3 style="margin-top:0">' + g + '</h3><ul>' + items.map(([h, l]) => '<li><a href="' + h + '">' + esc(l) + '</a></li>').join('') + '</ul></div>').join('');

  /* ====================== what are you trying to do? ====================== */
  const JOBS = [
    ['Write a useful OPD follow-up note', '#notes:opdf', 'follow up followup review'], ['Write a discharge summary', '#notes:disc', 'discharge'], ...((D.CFG && D.CFG.withhold) ? [] : [['Write a prescription a family can follow', '#notes:rx', 'prescribe prescription medicine tablets']]), ['Write an admission note', '#notes:adm', 'admit ward'],
    ['Write a daily progress note', '#notes:prog', 'ward progress'], ['Write up a ward round', '#notes:round', 'rounds decisions'], ['Write an emergency assessment', '#notes:emer', 'casualty on call night'],
    ['Reply to a referral from another department', '#notes:cl', 'liaison consultation cl'], ['Give a short, safe handover', '#notes:hand', 'handover shift duty i-pass'], ['Write a transfer summary', '#notes:trans', 'transfer'],
    ['Write up a family meeting', '#notes:fam', 'family'], ['Write a psychotherapy session note', '#notes:psy', 'therapy process'],
    ['Tell one kind of note from another', '#compress', 'compress short concise long'], ['Describe what I saw, without labels', '#words', 'mse mental state observation interpretation judgemental'], ['Check the wording of a practice note', '#words:check', 'checker language quality'],
    ['Ask a consultant for help', '#calls', 'call senior phone sbar'], ['Refer a patient to another department', '#calls:refer', 'referral interdepartmental'],
    ['Put a complicated history in order', '#timeline', 'timeline chronology'], ['Present a patient on a ward round', 'cases.html#present', 'rounds presentation'],
    ['Prepare for a difficult family meeting', 'seen.html#first:family', 'family meeting'], ['Prepare for psychotherapy supervision', 'seen.html#first:therapy', 'supervision therapy'],
    ['Answer when I do not know the answer', 'seen.html#debrief', 'do not know viva question'], ['Keep my logbook up to date', 'seen.html#log', 'logbook log'],
    ['Prepare for a thesis committee meeting', 'seen.html#first:thesis', 'thesis committee'], ['Appraise a research paper', 'academics.html#formats', 'journal club critical appraisal paper'],
    ['Give feedback to an undergraduate', 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/assessment.html#feedback', 'teach student feedback'], ['Organise a grand rounds presentation', 'seen.html#first:grand', 'grand rounds'],
    ['Learn from a presentation that went badly', 'seen.html#feedback', 'feedback bad presentation'], ['Write to my guide, my HOD or another centre', '#paperwork', 'letter leave recommendation observership email'],
    ['Find a blank template', '#paperwork:library', 'template format library download']
  ];
  function jobs() {
    const q = $('jq').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hits = JOBS.filter((j) => q.every((w) => (D.searchAlts ? D.searchAlts(w) : [w]).some((t) => (j[0] + ' ' + j[2]).toLowerCase().indexOf(t) >= 0)));   /* 0.31: the same other words as the search at the top */
    $('jobList').innerHTML = hits.length ? hits.map((j) => '<li><a href="' + j[1] + '">' + esc(j[0]) + '</a></li>').join('') : '<li class="muted">Nothing here by that name. <button type="button" class="link" data-all50="jq">Search the whole toolkit for these words</button></li>';
  }
  $('jq').addEventListener('input', jobs);

  /* ====================== start ====================== */
  const jump = (id) => { const el = $(id); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
  D.tabs($('tabs'), (h) => {
    const a = D.hashArg();
    if (h === 'notes') { const dl50 = !!(a && NOTES.some((x) => x.k === a)); if (dl50) nk = a; ntRender();
      /* 0.50: a link to one note template opens with that note on the screen, not a screen and a half above it */
      if (dl50) setTimeout(() => { const o = $('ntOut'); if (o) window.scrollTo({ top: Math.max(0, o.getBoundingClientRect().top + window.scrollY - 96), behavior: 'auto' }); }, 150); }
    else if (h === 'words') { if (a === 'check') jump('lcBox'); }
    else if (h === 'calls') { callShow(); refShow(); if (a === 'refer') jump('refForm'); }
    else if (h === 'timeline') tlRender();
    else if (h === 'paperwork') { pmShow(); if (a === 'library') jump('libOut'); }
    else if (h === 'start') jobs();
  });
  D.autogrow(document.querySelector('main'));
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['practice.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
