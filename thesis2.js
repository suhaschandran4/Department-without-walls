/* Thesis Navigator, part 2: choose a design, six reviewers, stuck? */
{
  const D = window.DWW, $ = (id) => document.getElementById(id);

  /* ====================== choose a design ====================== */
  const DES = [
    { k: 'cross', q: 'How common something is, or what goes with it, at one point in time', n: 'Cross-sectional study', fit: ['ok', 'Fits a thesis well'],
      can: 'Prevalence, and associations between things measured at the same time.', cannot: 'Show which came first, or prove a cause.',
      need: 'A defined population, a stated sampling method and valid measures.', guide: 'STROBE', size: 'Estimate a proportion or a mean.',
      traps: ['A convenience sample reported as a prevalence', 'So many scales that participants tire and data go missing'] },
    { k: 'cc', q: 'Whether something in the past is commoner in people who have a condition', n: 'Case-control study', fit: ['ok', 'Fits a thesis well'],
      can: 'Compare past exposures in people with and without a condition. Good for uncommon conditions.', cannot: 'Give prevalence or incidence.',
      need: 'A clear case definition, controls from the same source population, and exposure measured the same way in both groups.', guide: 'STROBE', size: 'Compare a proportion between two groups.',
      traps: ['Controls who differ from cases in more than the condition', 'Recall bias'] },
    { k: 'cohort', q: 'What happens to people over time', n: 'Cohort (follow-up) study', fit: ['warn', 'Possible if follow-up is six months or less'],
      can: 'Incidence, course and predictors of outcome.', cannot: 'Rule out confounding.',
      need: 'Baseline and follow-up assessments, and a plan to keep participants in the study.', guide: 'STROBE', size: 'Compare two groups, then add for loss to follow-up.',
      traps: ['Follow-up longer than your recruitment window allows', 'High dropout with no plan for missing data'] },
    { k: 'trial', q: 'Whether a treatment works', n: 'Randomised controlled trial', fit: ['bad', 'Hard in a thesis; consider a pilot or feasibility trial'],
      can: 'Show that an intervention causes a change.', cannot: 'Tell you how it performs in routine care, unless designed for that.',
      need: 'Randomisation, concealed allocation, blinding where possible, ethics approval, and CTRI registration before the first participant.', guide: 'CONSORT', size: 'Compare a mean or a proportion between two groups.',
      traps: ['An underpowered trial presented as definitive', 'Registering after recruitment has begun'] },
    { k: 'diag', q: 'How good a screening tool or test is', n: 'Diagnostic accuracy study', fit: ['ok', 'Fits a thesis well'],
      can: 'Sensitivity, specificity and predictive values against a reference standard.', cannot: 'Show that using the tool improves outcomes.',
      need: 'A reference standard applied to everyone, by someone blind to the tool\'s result.', guide: 'STARD', size: 'Test the sensitivity and specificity of a screening tool.',
      traps: ['The reference standard applied only to those who screen positive', 'A cut-off chosen after seeing the data, without saying so'] },
    { k: 'qual', q: 'How people experience something, or why they act as they do', n: 'Qualitative study', fit: ['warn', 'Fits well with a co-guide who has done one'],
      can: 'Depth, meaning and process, in people\'s own words.', cannot: 'Give numbers that generalise.',
      need: 'Training in interviewing and analysis, audio recording with consent, and a co-guide with qualitative experience.', guide: 'COREQ or SRQR', size: 'No formula. Sample until no new themes appear, and say how you judged that.',
      traps: ['A set of quotations presented as an analysis', 'No reflection on how you, the interviewer, shaped what was said'] },
    { k: 'rec', q: 'What our own records already show', n: 'Retrospective record review', fit: ['ok', 'Fits a thesis very well'],
      can: 'Patterns of care and outcomes, quickly and cheaply.', cannot: 'Supply data that were never written down.',
      need: 'Ethics approval, usually with a waiver of consent; a data extraction form; a check of how complete the records are before you commit.', guide: 'STROBE, with the RECORD extension', size: 'Usually all eligible records in a stated period.',
      traps: ['Starting before checking how complete the records are', 'Collecting identifiers you do not need'] },
    { k: 'sr', q: 'What the published studies together show', n: 'Systematic review', fit: ['warn', 'Possible, if your university accepts it as a thesis'],
      can: 'A summary of all the evidence on one focused question.', cannot: 'Be better than the studies it includes.',
      need: 'A registered protocol (PROSPERO), two independent reviewers and help with the search.', guide: 'PRISMA', size: 'Not applicable.',
      traps: ['A narrative review called systematic', 'One reviewer doing all the screening'] },
    { k: 'val', q: 'Whether a scale works in our language or setting', n: 'Translation and validation study', fit: ['ok', 'Fits a thesis well'],
      can: 'The reliability and validity of a tool in a new language or group.', cannot: 'Show that the tool changes care.',
      need: 'Written permission from the copyright holder, forward and back translation, and a sample large enough for the analysis.', guide: 'COSMIN', size: 'Depends on the analysis; ask a statistician early.',
      traps: ['Translating without permission', 'Reporting only Cronbach\'s alpha'] }
  ];
  $('dQ').innerHTML = '<option value="">Choose what you want to find out</option>' + DES.map((d) => '<option value="' + d.k + '">' + D.esc(d.q) + '</option>').join('');
  function dRender() {
    const d = DES.find((x) => x.k === $('dQ').value);
    if (!d) { $('dOut').innerHTML = '<div class="grid3">' + DES.map((x) => '<button type="button" class="dcard" data-d="' + x.k + '"><span class="badge ' + x.fit[0] + '">' + D.esc(x.fit[1]) + '</span><b>' + D.esc(x.n) + '</b><span>' + D.esc(x.q) + '</span></button>').join('') + '</div>'; return; }
    $('dOut').innerHTML = '<div class="panel"><span class="badge ' + d.fit[0] + '">' + D.esc(d.fit[1]) + '</span><h3 style="margin:8px 0 6px">' + D.esc(d.n) + '</h3>' +
      '<dl class="kv"><dt>It can show</dt><dd>' + D.esc(d.can) + '</dd><dt>It cannot</dt><dd>' + D.esc(d.cannot) + '</dd><dt>You need</dt><dd>' + D.esc(d.need) + '</dd><dt>Sample size</dt><dd>' + D.esc(d.size) + (/proportion|mean|sensitivity/i.test(d.size) ? ' <a href="#sample-size">Open the calculator</a>' : '') + '</dd><dt>Report it with</dt><dd>' + D.esc(d.guide) + ' (equator-network.org)</dd></dl>' +
      '<h4 style="margin:12px 0 4px">Common mistakes</h4><ul>' + d.traps.map((t) => '<li>' + D.esc(t) + '</li>').join('') + '</ul>' +
      '<div class="row"><a class="btn primary small" href="#feasibility">Check feasibility</a><button type="button" class="small" id="dAll">See all designs</button></div></div>';
  }
  $('dQ').addEventListener('change', dRender);
  $('dOut').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) { $('dQ').value = b.dataset.d; dRender(); return; } if (e.target.id === 'dAll') { $('dQ').value = ''; dRender(); } });

  /* ====================== six reviewers ====================== */
  const REV = [
    ['The clinician', ['Why does this question matter to patients here?', 'Would the answer change what we do?']],
    ['The methodologist', ['Is there one primary objective and one primary outcome?', 'Does the design fit the question?', 'Who is excluded, and why?']],
    ['The statistician', ['Where do the sample size assumptions come from?', 'How will confounders and missing data be handled?', 'Was the analysis plan written before the data?']],
    ['The ethics reviewer', ['Is taking part truly voluntary for inpatients and students?', 'How is capacity to consent judged?', 'What happens when a participant is found to be at risk?']],
    ['The journal reviewer', ['What would make this unpublishable?', 'Which reporting guideline will you follow?', 'Is it registered, if it needs to be?']],
    ['A patient or family member', ['How much of my time will it take?', 'What do I gain or lose by taking part?', 'Will my treatment change if I say no?']]
  ];
  $('revOut').innerHTML = REV.map(([who, qs]) => '<div><h4 style="margin:0 0 4px">' + D.esc(who) + '</h4><ul style="margin:0 0 10px">' + qs.map((q) => '<li>' + D.esc(q) + '</li>').join('') + '</ul></div>').join('');
  $('revCopy').addEventListener('click', () => D.copy(['Six reviewers\' questions for my thesis protocol', ''].concat(...REV.map(([who, qs]) => [who + ':'].concat(qs.map((q) => '- ' + q), ['']))).join('\n')));
  $('revAI').addEventListener('click', () => {
    /* 0.53: the text is fixed and the study in it is invented. It used to be filled in from the protocol saved on this device; nothing of yours goes into it now */
    const txt = ['An invented study, for practice.', '', 'In a fictional college, we plan to compare two ways of teaching literature searches, using invented exercises.', '',
      'Ask me one question about the proposed outcome. Wait for my answer. Then ask how I would deal with missing responses. Do not write the protocol, and do not say that it is approved.'].join('\n');
    D.showText('Rehearse with an invented study', txt, 'Try it aloud with a colleague first: the questions work without any AI. If your course allows AI, use only a tool that your college or hospital has approved, and invented material only. No patients, none of your own unpublished work, and nothing you are being assessed on. Check every answer against a source, and say that you used it.');
  });

  /* ====================== stuck? ====================== */
  const ST = [
    ['Recruitment is far below the plan', ['A delay is not misconduct. Your guide\'s page in the Faculty Edition says the same.', 'Find where people are lost, and bring the five counts with their date: approached, eligible, consented, retained, usable. The recruitment tracker makes them, and your guide is told to expect them.', 'Add clinic days or sites, or widen the entry criteria, only with your guide and an approved amendment.', 'Ask a statistician whether a smaller sample still answers the main objective, and report what you achieved honestly.', 'Tell your guide now, not in month 30.'], 'Never invent participants or quietly relax the criteria.', 'recruitment'],
    ['The scale I planned is not available, or needs a licence', ['Write to the copyright holder. Many allow academic use without a fee.', 'Look for a validated tool that is free to use.', 'If you change the tool, amend the protocol and tell the ethics committee.'], 'Never use a photocopy of a paid scale.', ''],
    ['Participants are dropping out', ['Phone them and record why they left.', 'Shorten the visits, and tie follow-up to routine appointments.', 'Compare those who left with those who stayed, and plan for missing data with a statistician.'], 'Never drop them from the analysis without saying so.', 'recruitment'],
    ['My guide wants a major change', ['Ask for the reasons and write them down.', 'Work out what it does to your timeline and sample size.', 'Take the amended protocol through the committees that approved the first one.', 'If you still disagree, ask your co-guide or HOD for a joint meeting.'], 'Never make the change before it is approved.', 'protocol'],
    ['The ethics committee is taking months', ['Ask the member secretary for the next meeting date, and whether expedited review applies.', 'Answer queries within a week, point by point.', 'Use the wait: train on your tools, build the data sheet and rehearse the forms with colleagues.'], 'Never recruit before you hold the approval letter.', 'ethics'],
    ['Data collection is done. What now?', ['Clean the data: ranges, duplicates and missing values.', 'Freeze the dataset and keep a copy.', 'Make the descriptive tables first, then run the tests in your plan.', 'See the statistician with the tables in your hand.'], 'Never change the outcome after seeing the results.', 'tests'],
    ['My results are not significant', ['A null result is a result. Report it with confidence intervals.', 'Discuss the power you had, and what the confidence interval rules out.', 'It can still be published. Say so to your guide.'], 'Never hunt through subgroups until something turns up.', 'paper'],
    ['The thesis came back with corrections', ['Put every comment in a table: the comment, your response, the page changed.', 'Do exactly what was asked, then give the table to your guide.', 'Check the resubmission date, and ask your university (or NBEMS) in writing whether the thesis must be accepted before you can sit the exam.'], 'Never argue with an examiner in the response.', ''],
    ['The similarity report is high', ['Rewrite from your own notes, not by swapping words.', 'Quote sparingly, and cite what you quote.', 'Ask what your university excludes, such as references.'], 'Never use a paraphrasing tool to hide copying.', ''],
    ['My guide is hard to reach', ['Send a short weekly message: progress, the problem, and the one decision you need.', 'Ask for a fixed monthly slot.', 'Bring your co-guide in, and take the question to your department\'s research forum.', 'If nothing changes, speak to your HOD early.'], 'Never go silent in return.', 'clinic'],
    ['I have lost data', ['Stop, and tell your guide the same day.', 'Rebuild from the source documents.', 'Record what happened as a deviation.', 'From now on keep three copies, with no identifiers on a personal cloud drive.'], 'Never fill gaps from memory.', '']
  ];
  $('stOut').innerHTML = ST.map(([t, dos, dont, link]) => '<details class="stk"><summary>' + D.esc(t) + '</summary><div><ul>' + dos.map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ul><p class="stno">' + D.esc(dont) + '</p>' + (link ? '<a class="small" href="#' + link + '">Open the tool for this</a>' : '') + '</div></details>').join('');
  dRender();
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['thesis2.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
