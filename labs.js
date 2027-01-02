/* Skills Lab: fictional cases for clinical judgement, hard conversations, therapy micro-skills, a ward morning,
   one patient over a year, prescribing reasoning, a small research exercise, and interviewing across languages.
   Every discussion point here is a draft awaiting review by teachers. Nothing is sent anywhere. */
(function () {
  'use strict';
  const D = window.DWW; if (!D) return;
  const $ = (id) => document.getElementById(id), esc = D.esc;
  const S = D.store.get('labs', null) || {};
  const save = () => D.store.set('labs', S);
  const st = (id) => (S[id] = S[id] || {});
  const DRAFT = '<p class="small muted labdraft">Discussion points. Check them against your textbook and with your consultant.</p>';
  const FICT = 'A fictional case. Do not type details of real patients.';
  const ul = (a) => '<ul>' + a.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const dlg = (a) => '<ul class="dlg">' + a.map(([w, l]) => '<li><b>' + esc(w) + '</b><span>' + esc(l) + '</span></li>').join('') + '</ul>';
  let openId = '';

  /* ====================== clinical judgement ====================== */
  const CJ = [
    { id: 'cj1', t: 'Two accounts of the same young man', tag: 'Keeping a diagnosis open',
      lead: 'Conflicting histories, a substance, and a family that wants a final answer.',
      stages: [
        { h: 'Part 1. The OPD', txt: ["Mr K, 24, is brought by his father and elder brother. For two weeks he has slept three to four hours a night, prayed loudly through the night and become irritable when interrupted. He says God has chosen him for a special task.", "His father says it began two weeks ago, after a pilgrimage. His brother says Mr K has been different for six months: quieter, often alone, and he left his job in a mobile shop three months ago."],
          q: ['List at least three diagnoses that could explain this, from most to least likely.', 'Which parts of the history conflict, and how would you resolve each?', 'What single piece of information would most change your leading hypothesis?'] },
        { h: 'Part 2. The interview, same day', txt: ["He speaks quickly and is hard to interrupt. He plans to give his savings to the temple and says he can heal sick people by touch. When asked, he says he has not heard voices.", "He says he smoked cannabis sometimes with friends on the pilgrimage. His brother, seen alone, says he has used it most days for a year.", 'Pulse 104 a minute. The rest of the physical examination is unremarkable.'],
          q: ['How does this change your list? What weighs for and against a manic episode?', 'Whose account of cannabis use do you rely on, and why?', 'What would you do in the next 24 hours, and what would you leave undecided?'] },
        { h: 'Part 3. The first week', txt: ['The urine drug screen is positive for cannabinoids. Thyroid function and the blood count are normal.', 'He agrees to stay on the ward. After a week without cannabis his sleep is a little better, but he remains overactive and grandiose. The family asks for a final diagnosis, because a marriage proposal is being discussed.'],
          q: ['Does the lack of improvement after a week of abstinence settle the question? Why or why not?', 'What would you tell the family now, in two sentences, about what is known and what is not?', 'What will you write as the provisional diagnosis, and what as the differential diagnoses?'] }
      ],
      debrief: ['Conflicting accounts are information. See informants separately, and date events against fixed points such as a festival, the pilgrimage or leaving the job.',
        'A six-month change before an acute episode can mean a prodrome, a depressive phase, substance use, or an account shaped by hindsight. Keep each possibility open until the course tells you more.',
        'Cannabis can precipitate or worsen mania and psychosis. Symptoms that persist well beyond the expected period of intoxication or withdrawal argue for an independent disorder; your textbook gives the time frames used in ICD-11 and DSM-5-TR.',
        'Write the provisional diagnosis you can defend today and the differentials you are still testing. Revising a diagnosis as the course unfolds is good practice.',
        'Questions about marriage belong to the patient as much as to the family, and need a careful conversation with the consultant. Do not answer them from a diagnosis that is still provisional.'],
      senior: 'Whether he can make treatment decisions himself, how to respond to the family about marriage, and when to review the diagnosis.' },
    { id: 'cj2', t: 'Referred as psychosis', tag: 'A medical cause',
      lead: 'A liaison referral in which the label on the form is the first thing to question.',
      stages: [
        { h: 'Part 1. The referral', txt: ['Orthopaedics refers Mrs S, 72, on the third day after surgery for a fractured hip: psychotic since last night, seeing insects, pulling out her line, please take over care in psychiatry.', 'Her daughter says she was managing her own home and money until the fall.'],
          q: ['Before you see her, what are your leading hypotheses?', 'What will you check first at the bedside?', 'What would make you accept the transfer, and what would make you decline it?'] },
        { h: 'Part 2. At the bedside', txt: ['She is drowsy, then restless. She cannot hold her attention long enough to name the months backwards, and she thinks she is at home. The nurse says she was calm and chatting this morning.', 'Her chart shows tramadol for pain, an antihistamine at night for sleep, and no urine output recorded for eight hours. Her bladder is palpable. She has diabetes.'],
          q: ['What is the most likely diagnosis, and which findings support it?', 'Which items on her chart could be contributing?', 'What will you write in your reply to orthopaedics?'] },
        { h: 'Part 3. The next day', txt: ['After catheterisation, stopping the antihistamine and a review of her pain relief, she is calmer by day but still confused at night.', 'The orthopaedic team asks for something to keep her quiet at night.'],
          q: ['Which measures that do not involve medicines would you ask the ward and the family to use?', 'If a medicine is considered for her distress or safety, what would you check, and who decides?', 'How will you explain delirium to her daughter, including what may happen over the next few days?'] }
      ],
      debrief: ['New confusion with inattention and a fluctuating course in a medical setting is delirium until shown otherwise. Test attention at the bedside; do not take the word psychotic from the referral form on trust.',
        'Look for causes in parallel: medicines (opioids, and anticholinergic drugs such as some antihistamines), urinary retention, pain, infection, dehydration, electrolytes, blood glucose, low oxygen and alcohol withdrawal.',
        'Delirium is usually managed where the medical problem is being treated, with psychiatry advising. A transfer to a psychiatric ward can delay treatment of the cause.',
        'Start with measures that do not involve medicines: a family member present, reorientation, glasses and hearing aids, darkness and quiet at night, mobilisation and fluids.',
        'If a medicine is used for severe distress or danger, it is short term, at the lowest effective dose, with a named review, and agreed between the consultants of both teams. Your unit protocol and textbook give the details.',
        'Tell the family that the confusion may come and go and is often worse at night, that it usually improves but can last days or longer in older people, and that their presence helps.'],
      senior: 'The reply to the referring team, any medicine for agitation, and her capacity to consent to treatment.' },
    { id: 'cj3', t: 'Two consultants, two diagnoses', tag: 'Reasonable disagreement',
      lead: 'When experienced clinicians disagree, the useful question is what evidence would settle it.',
      stages: [
        { h: 'Part 1. The history', txt: ['Ms R, 21, a nursing student, is seen after cutting her forearm superficially following an argument with her partner. It is the fourth time in two years.', "She describes days when she feels on top of the world, talks fast and sleeps four hours without feeling tired. Asked how long these last, she says a day, sometimes two. Her low moods come quickly, often after conflict, and lift when things settle."],
          q: ['What cannot wait, whichever diagnosis is right: her wound, her safety now, and who is with her tonight?', 'What are the two leading formulations, and which details would each consultant point to?', 'What would you ask next to tell them apart?'] },
        { h: 'Part 2. The unit meeting', txt: ['Consultant A favours an emotionally unstable (borderline) pattern of personality: the moods shift within hours and follow interpersonal events.', 'Consultant B favours bipolar II disorder: there are periods of reduced need for sleep with increased energy, and her mother was treated for depression after childbirth.', 'Her roommate, seen with her consent, says that once last year Ms R hardly slept for almost a week, redecorated their room and spent a month\'s stipend.'],
          q: ["Does the roommate's account change the picture? How would you check it?", 'What do ICD-11 and DSM-5-TR require for a hypomanic episode? Look it up and compare it with what you have.', 'Can both be present? What would that change in the plan?'] },
        { h: 'Part 3. The plan', txt: ['The team agrees there is not yet enough information to settle the question. Ms R asks you directly: so what do I have?'],
          q: ['What will you say to her, in plain words?', 'Which parts of the plan do not depend on the diagnosis?', 'What will you track over the next three months to settle the question?'] }
      ],
      debrief: ['Brief mood shifts that follow interpersonal events point towards an emotionally unstable pattern. Distinct episodes of elevated mood with more energy and less need for sleep, lasting several days, point towards a bipolar disorder. Check the duration requirements in ICD-11 and DSM-5-TR.',
        'Collateral history changes formulations. Seek it with consent, and ask for specific episodes rather than general impressions.',
        'The two can coexist, and each label carries a risk if wrongly applied: an unnecessary mood stabiliser on one side, a missed bipolar disorder on the other.',
        'Some parts of the plan hold either way: a safety plan for self-harm, regular sleep, avoiding substances, a mood chart and life chart, and psychological help with regulating emotions.',
        'Tell her what is known, what is uncertain and how you will find out. A provisional diagnosis shared honestly builds more trust than a confident label that later changes.'],
      senior: 'Whether to start a mood stabiliser now, and the formulation of her self-harm risk.' },
    { id: 'cj4', t: 'The textbook plan that cannot happen here', tag: 'Working within limits',
      lead: 'The recommended plan is not available. What is the safest plan that is?',
      stages: [
        { h: 'Part 1. The OPD, late afternoon', txt: ['Mrs M, 30, has severe depression. She has thought about ending her life most days for two weeks, has not made a plan, and says her two children stop her from acting on it.', 'Your consultant would usually admit her. There are no free beds today, she lives 120 kilometres away, and no adult can stay with her in hospital because her husband works away from home.'],
          q: ['What would the ideal plan be, and which parts of it are possible today?', 'What do you need to know to judge how safe it is for her to go home?', 'Whom do you involve before she leaves, and how?'] },
        { h: 'Part 2. Making a plan', txt: ['Her sister lives in the same village and can stay with her for a week. Mrs M agrees to a review by phone in two days and a visit in a week. The nearest primary health centre has a doctor trained under the District Mental Health Programme.'],
          q: ['Write the safety plan you would agree with her and her sister, in their words.', 'What will you write in the record, and why does it matter?', 'What would make you change the plan before she leaves today? If the sister cannot be reached, or cannot come, what is the plan then, and who stays with Mrs M until it is settled?'] }
      ],
      debrief: ['When the recommended option is unavailable, make the safest plan that is available, decide it with your consultant, and do not pretend the textbook plan happened.',
        'A safety plan names her warning signs, what she will do, who she will call (a named person, the clinic, Tele MANAS on 14416, and 112 in an emergency), and how dangerous means at home will be put out of reach.',
        'Involve the people who will actually be with her, with her consent, and arrange the earliest contact you can keep: a phone call in days, not weeks.',
        'Record what was offered, what was not available and why, what was decided and who agreed it. The record protects her and you.',
        'If anything changes, for example a plan, an attempt, or no adult able to stay, the decision changes too: tell your consultant at once.'],
      senior: 'Every decision about admission or discharge for a patient at risk of suicide.' }
  ];

  /* ====================== one patient, one year ====================== */
  const YR = [
    { id: 'yr1', t: 'Mr P, from first visit to one year', tag: 'Six visits',
      lead: 'A first episode followed through side effects, family pressure, a relapse and new history.',
      stages: [
        { h: 'Visit 1. First consultation', txt: ['Mr P, 23, an engineering graduate preparing for a government examination, is brought by his parents with four months of withdrawal, muttering to himself and a belief that the neighbours are recording him through the walls. He does not use substances. The physical examination and routine tests are normal.', 'He accepts that he is stressed, but not that he is ill. He agrees to take a tablet for sleep and stress.'],
          q: ['What is your provisional diagnosis, and your differential?', 'What will you tell him and his parents today, and what will you leave for the next visit?', 'What are the two most important things to get right today so that he comes back?'] },
        { h: 'Visit 2. Two weeks', txt: ['He comes back. He has felt restless, cannot sit through a meal and paces at night. He stopped the tablet for three days because of this, then restarted when his mother insisted.'],
          q: ['What is the likely cause of the restlessness, and how would you check?', 'How would you talk about side effects so that he tells you about the next one rather than stopping?', 'How distressed is he, and has he had thoughts of harming himself since it began? Ask today, even though he is taking the tablet again.', 'What would you change, with your consultant?'] },
        { h: 'Visit 3. One month', txt: ['The restlessness settled after the change. The belief about the neighbours is weaker: maybe they do not care about me. He sleeps well but stays in bed until noon and has not opened his books.'],
          q: ['How do you tell apart negative symptoms, depression, sedation and discouragement?', 'What goal would you agree with him for the next month?', 'What would you ask the family to do, and to stop doing?'] },
        { h: 'Visit 4. Three months', txt: ['His father phones. Mr P stopped the medicine a month ago because a relative said it would spoil his marriage prospects. For two weeks he has been awake at night, accusing the neighbours again.', 'He will come in only if there are no injections and no admission.'],
          q: ['What is your priority at this visit?', 'How would you respond to the worry about marriage without dismissing it?', 'What goes into a relapse plan that he and his family can follow?'] },
        { h: 'Visit 5. Six months', txt: ['He is better again. At this visit his mother mentions, for the first time, that at 19 he had a strange month when he barely slept, spent his savings on a motorbike and talked of starting three companies. It passed without treatment.'],
          q: ['Does this change the formulation? How would you explore that month in detail?', 'What would a revised diagnosis change in treatment and in what you tell him?', 'Why might this have come out only now?'] },
        { h: 'Visit 6. One year', txt: ['Mr P has cleared the preliminary examination and works part time. He asks how long he must take medicine, and whether he can stop before his wedding next year.'],
          q: ['How would you answer, and what would he need to know to decide with you?', 'Looking back over the year, which decision mattered most, and which would you make differently?', 'What should the next year of his care include?'] }
      ],
      debrief: ['The first visits are about engagement: a plain explanation, a plan he can accept and an open door for side effects. A patient who is never asked about side effects reports them by stopping.',
        'Restlessness soon after starting an antipsychotic suggests akathisia, which is distressing and linked to stopping treatment. Ask about it by name and examine for it.',
        'Marriage, work and stigma shape whether people continue treatment. Address them directly with the patient, and with the family where he agrees.',
        'A relapse plan lists his early signs, what he and his family will do first and whom they will call. Write it with them, in their words.',
        'New history months later is common, because families share more as trust grows. A past episode of elevated mood would point to a bipolar disorder and change long-term treatment. Revise the formulation openly and tell him why.',
        'How long to continue treatment, and stopping around marriage or pregnancy, deserve a full and honest discussion with the consultant. Guidelines give a minimum duration after a first episode; the decision is shared.'],
      senior: 'Every change of medicine, the answer to his question about stopping, and the revised diagnosis.' }
  ];

  /* ====================== prescribing reasoning ====================== */
  const RX = [
    { id: 'rx1', t: 'Not better after six weeks', tag: 'Non-response or not taking it?',
      lead: 'Before calling a treatment a failure, check whether it was really tried.',
      stages: [
        { h: 'Part 1. The review', txt: ['Mrs D, 38, a schoolteacher, has had a depressive episode for four months. Six weeks ago she started an SSRI at the usual starting dose. She says she feels the same, maybe a little worse.', 'Her husband comes with her and answers most of the questions.'],
          q: ['Before changing anything, list at least five possible reasons for the lack of response.', 'How would you ask about adherence so that she can answer honestly?', 'Is there anything about this consultation itself that you would change?'] },
        { h: 'Part 2. Seen alone', txt: ['She says she takes the tablet most days. She stopped twice for a week, because of nausea and because her husband says she has become lazy and it is all in her mind. She also says, quietly, that he pushes her when he is angry.'],
          q: ['How does this change your view of the lack of response?', 'What will you do about what she told you alone? (See Hard conversations: violence at home.)', 'What would you discuss about the medicine itself: dose, duration and side effects?'] },
        { h: 'Part 3. Her wishes', txt: ['She wants to continue treatment but asks for something without nausea. She does not want her husband told what she said.'],
          q: ['What options would you discuss with your consultant?', 'How do you respect her confidentiality and still plan for her safety?', 'When would you review her, and what would count as improvement?'] }
      ],
      debrief: ['Before calling a treatment a failure, check the diagnosis, adherence, dose and duration, side effects, substance use, physical illness such as thyroid disease, and continuing stresses such as violence at home.',
        'Ask about adherence without blame: many people miss doses or stop for a while; how has it been for you?',
        'See the patient alone for part of every assessment. Some things will not be said in front of family.',
        'Side effects that are explained, expected and planned for are tolerated better. Discuss timing, dose and alternatives with your consultant rather than switching by default.',
        'Her disclosure is hers. Respect her wish about her husband, check her immediate safety, and give her information she can use safely: the Women Helpline on 181, and 112 in an emergency. Document it carefully.'],
      senior: 'Any change of medicine, and the plan for her safety at home.' },
    { id: 'rx2', t: 'Three antipsychotics have failed', tag: 'Was it an adequate trial?',
      lead: 'A referral letter that says treatment resistant. Is it?',
      stages: [
        { h: 'Part 1. The letter', txt: ['Mr V, 34, has had schizophrenia for ten years. He is referred as treatment resistant, having failed three antipsychotics. The letter lists three drug names, with no doses or dates.'],
          q: ['What do you need to know about each trial before agreeing that it failed?', 'Where will you find that information?', 'What else can make a treatment look like a failure?'] },
        { h: 'Part 2. The old prescriptions', txt: ['The first drug was taken for three weeks at a low dose and stopped because of weight gain. The second was taken for four months at a moderate dose, but his mother says he took it when he remembered. The third was taken at a standard dose for ten weeks, under supervision, with partial improvement.'],
          q: ['Which of these, if any, was an adequate trial? Use the definition in your textbook or guideline.', 'What would you do before calling his illness treatment resistant?', 'If clozapine is being considered, what needs discussing?'] }
      ],
      debrief: ['An adequate trial has three parts: an adequate dose, an adequate duration and adequate adherence. Check each one against your textbook or guideline before using the words treatment resistant.',
        'Many labels of resistance come apart on the details: short trials, low doses, irregular intake, substance use, or side effects that ended treatment early.',
        'Supervised doses, a long-acting injection, or a blood level where one is available, can establish whether the medicine was taken.',
        'If two adequate trials have truly failed, clozapine is the recognised next step. It needs consent, baseline tests and a monitoring plan that the patient can actually follow where he lives. Plan it with your consultant.'],
      senior: 'Calling his illness treatment resistant, and any plan for clozapine.' },
    { id: 'rx3', t: 'Lithium and a new prescription', tag: 'Monitoring and interactions',
      lead: 'A patient who has been well for years, and two new medicines from another doctor.',
      stages: [
        { h: 'Part 1. The visit', txt: ['Mr G, 52, has taken lithium for bipolar disorder for eight years and has been well. He comes to the OPD with knee pain. His family doctor started a painkiller for the knee last week and a water tablet for blood pressure a month ago.'],
          q: ['Why does this matter? Which groups of medicines can raise lithium levels?', 'What symptoms would you ask about today?', 'Which tests would you order, and how urgently?'] },
        { h: 'Part 2. The results', txt: ['He has had loose stools for three days, a coarse tremor of the hands, and feels slow. His lithium level, taken this morning about twelve hours after his last dose, is above his usual range.'],
          q: ['What is your immediate plan, and whom do you involve?', 'What will you tell him and his family about warning signs?', 'How would you stop this happening again?'] }
      ],
      debrief: ['Some painkillers (non-steroidal anti-inflammatory drugs), thiazide diuretics and some blood pressure medicines such as ACE inhibitors can raise lithium levels, as can dehydration, diarrhoea, vomiting and reduced kidney function.',
        'Diarrhoea, vomiting, a coarse tremor, unsteadiness and slowed thinking in someone taking lithium suggest toxicity. This needs medical assessment now, not at the next routine review: the next dose is withheld, and an urgent level, kidney function and electrolytes are asked for. Follow your hospital protocol and involve the medical team.',
        'Routine monitoring includes regular lithium levels, kidney and thyroid function, and calcium. Your guideline gives the intervals.',
        'Give patients and families a written list of warning signs, and ask them to tell every doctor who prescribes for them that they take lithium.'],
      senior: 'Whether to restart, reduce or stop lithium, and the medical plan for possible toxicity. Until a senior has reviewed the patient, the next dose is not given.' },
    { id: 'rx4', t: 'Seven medicines', tag: 'Reviewing a long list',
      lead: 'An older woman, two falls, and a prescription that has grown over the years.',
      stages: [
        { h: 'Part 1. The list', txt: ['Mrs A, 74, with recurrent depression, lives with her son. She takes two antidepressants, an antipsychotic added for sleep, a benzodiazepine at night, an anticholinergic tablet for side effects, and two medicines for blood pressure and diabetes.', 'She has fallen twice in three months, and her son says she has become forgetful.'],
          q: ['For each psychiatric medicine, what would you ask about why it was started?', 'Which of these could contribute to the falls and the forgetfulness?', 'What would you want to know from her family doctor?'] },
        { h: 'Part 2. The records', txt: ['The anticholinergic was started two years ago for tremor caused by a different antipsychotic, which she no longer takes. The benzodiazepine began three years ago, after her husband died, for a few weeks.'],
          q: ['Which change would you discuss first, and why that one?', 'How would you plan the change so that it is safe and she agrees to it?', 'What will you watch for after each change?'] }
      ],
      debrief: ['Review each medicine for its original reason, whether that reason still applies, and its risks now. Prescriptions for older people tend to accumulate.',
        'Anticholinergic medicines and benzodiazepines can worsen memory and increase falls in older people. An anticholinergic started for a drug she no longer takes is a candidate to stop.',
        'Change one thing at a time. Taper rather than stop suddenly where withdrawal is possible, as with benzodiazepines, and agree the plan with her and her son.',
        'Work with her family doctor, so that the whole list is reviewed and not only the psychiatric part.'],
      senior: 'The order of changes and the tapering plan.' }
  ];

  /* ====================== hard conversations ====================== */
  const TK = [
    { id: 'tk1', t: 'Please do not tell her the diagnosis', skill: 'Ethics and communication',
      setting: "Mrs N, 45, is recovering from a first episode of psychosis. Her husband and brother stop you in the corridor: please don't tell her it is schizophrenia. She will lose hope. Just say it was stress.",
      less: [['Resident', 'I have to tell her. It is the law.'], ['Brother', 'Then we will take her to another doctor.']],
      more: [['Resident', 'You want to protect her. What are you most afraid will happen if she hears the word?'], ['Husband', 'She will think her life is over. A cousin of ours had the same thing.'], ['Resident', 'That fear makes sense. She also has a right to know about her own illness, and people who understand what they have usually do better with treatment. What if we tell her together, in words you help me choose, and talk about what treatment can do?'], ['Brother', 'Will you tell her it is lifelong?'], ['Resident', 'I will tell her what we know and what we do not know yet, and answer her questions honestly. You can be there.']],
      feel: ['The first version wins the argument and loses the family. She may be taken out of care.', 'The second keeps the family with you while protecting her right to information.'],
      drill: 'Three people, five minutes: one plays the husband, one the resident, one observes. Swap once. The husband wants the diagnosis kept secret; the resident keeps him on side without giving that up.',
      check: ["Named the family's fear before stating the rule", 'Explained her right to information in plain words', 'Offered a joint conversation', 'Did not promise what cannot be known'],
      src: 'The Mental Healthcare Act, 2017 (section 22) gives a person with mental illness the right to information about the nature of the illness and the proposed treatment.' },
    { id: 'tk2', t: 'She tells you about violence at home', skill: 'Sensitive enquiry and safe referral',
      setting: 'Mrs D, seen alone, says her husband pushes her when he is angry, and asks you not to tell anyone.',
      less: [['Resident', 'You should leave him. Shall I call the police?'], ['Patient', 'No. Forget I said anything.']],
      more: [['Resident', 'Thank you for telling me. That takes courage. You are not to blame for how he treats you.'], ['Patient', 'I do not want any trouble.'], ['Resident', 'I will not do anything without talking to you first, unless I think your life is in danger. Can I ask a few questions about your safety?'], ['Patient', 'Okay.'], ['Resident', 'Has it got worse recently? Has he used a weapon, or threatened to kill you? Is there somewhere safe you could go if you needed to?'], ['Resident', 'There is a free women\'s helpline, 181, open day and night, and 112 in an emergency. Would it be safe for you to keep that number?']],
      feel: ['The first version takes control away from her, so she stops talking.', 'The second believes her, leaves her in charge and checks her safety.'],
      drill: 'Pairs, five minutes. The patient discloses and then backs off. The resident practises staying calm, asking the safety questions and offering one resource.',
      check: ['Saw her alone', 'Believed her and said so', 'Asked about immediate danger', 'Did not push a decision', 'Offered one resource she can use safely', 'Planned what to document, and where'] },
    { id: 'tk3', t: 'Distress about sexual side effects', skill: 'Sexual history and shared decisions',
      setting: 'Mr J, 29, has taken an antidepressant for two months. He says he wants to stop it, and does not say why.',
      less: [['Resident', 'You must continue for at least six months, or it will come back.'], ['Patient', 'Fine.']],
      more: [['Resident', 'Many people get side effects they find hard to mention. Some affect sleep, weight or sex. Has anything like that happened?'], ['Patient', 'Things are not working like before. My wife thinks I am not interested in her.'], ['Resident', 'Thank you for telling me. That is a known side effect of this medicine, not something wrong with you or your marriage, and there are things we can try. Would you like to hear the options?'], ['Resident', 'Would it help if your wife came for part of the next visit?']],
      feel: ['The first version answers a question he did not ask, and he will probably stop anyway.', 'The second makes the problem easy to name and turns a reason to stop into a plan.'],
      drill: 'Pairs, five minutes. Practise asking about sexual side effects in one plain sentence, in English and in the language you see patients in.',
      check: ['Asked directly and plainly', 'Described it as a side effect, not a failing', 'Offered options to decide with the consultant', "Left his wife's involvement to his choice"] },
    { id: 'tk4', t: 'The family believes it is possession', skill: 'Cultural humility',
      setting: "The parents of Mr B, 19, took him to a healer for three months before coming to you. His mother says: someone has done black magic on him, and your medicines cannot remove it.",
      less: [['Resident', 'There is no such thing as black magic. He has a mental illness.'], ['Mother', "Then why did the healer's thread work for a week?"]],
      more: [['Resident', 'You have tried hard to help him. What did the healer say was happening?'], ['Mother', 'Evil eye, from a relative.'], ['Resident', 'And what do you hope for from us?'], ['Father', 'That he sleeps and talks normally again.'], ['Resident', 'That is what we want too. The medicine helps the mind settle and sleep return. Many families continue their prayers as well. Does the healer do anything that worries you, such as making him fast, beating him or tying him?']],
      feel: ['The first version starts an argument that the doctor cannot win.', "The second finds the shared goal, respects the family's beliefs and asks about practices that could harm him."],
      drill: 'Pairs, five minutes. Use four questions: what do you call it, what caused it, what do you fear, what do you hope for?',
      check: ['Asked for their explanation before giving one', 'Found a shared goal', 'Did not ridicule', 'Asked about harmful practices'] },
    { id: 'tk5', t: 'A parent does not accept a diagnosis of autism', skill: 'Empathy and negotiation',
      setting: 'You have just told the parents of a three-year-old that the assessment fits autism. The father says: he is just a late talker. My brother also spoke late. We do not accept this.',
      less: [['Resident', 'The assessment is clear. If you delay therapy he will fall behind.'], ['Father', 'We will get a second opinion.']],
      more: [['Resident', 'This is a lot to hear in one meeting. What were you expecting today?'], ['Father', 'That he would grow out of it.'], ['Resident', 'Many children who speak late do catch up. What we saw today is more than late speech: how he plays, how he shares attention with you, how he responds to his name. The name matters less than what helps him. Can we talk about what he needs, whatever we call it?'], ['Mother', 'What would help?'], ['Resident', 'Speech and play therapy, and things you can do at home every day. A second opinion is your right, and I can write a summary for whoever you see.']],
      feel: ['The first version adds fear to grief and pushes them away.', "The second gives them time, separates the child's needs from the label and supports a second opinion."],
      drill: 'Pairs, five minutes. Practise pausing after giving the diagnosis and asking what the parents were expecting.',
      check: ['Paused, and asked what they expected', 'Explained findings in terms of what was seen', "Kept the focus on the child's needs", 'Supported a second opinion'] },
    { id: 'tk6', t: 'Angry after a long wait', skill: 'De-escalation',
      setting: 'It is 4 pm. Mr H has waited since 9 am with his elderly mother. As you call them in, he shouts: seven hours! Do you people think our time is worthless?',
      less: [['Resident', 'Everyone is waiting. There are 150 patients today. Please sit down.'], ['Son', "Don't tell me to sit down!"]],
      more: [['Resident', "You have been waiting since morning with your mother. I'm sorry. That is too long."], ['Son', 'Nobody told us anything.'], ['Resident', 'You are right, and I will make sure you know what happens next. I will see her now, properly. After that I will tell you exactly what comes next and how long it will take.']],
      feel: ['The first version defends the system and raises his anger.', 'The second names the wait, apologises without blaming colleagues and gives him something definite.'],
      note: 'If anger becomes threatening, keep the door on your side, step out and call for help. Your safety comes first.',
      drill: 'Pairs, two rounds of two minutes. Practise the first two sentences until they come out calmly, and notice your voice and where you stand.',
      check: ['Named the specific complaint', 'Apologised without blaming others', 'Gave a definite next step', 'Kept a safe position if anger rose'] },
    { id: 'tk7', t: 'He cannot afford the treatment', skill: 'Planning within means',
      setting: "Mr Q, 41, a daily wage worker with depression, says at follow-up that he stopped the medicine after ten days: it costs too much, and coming here means losing a day's wage.",
      less: [['Resident', 'Your health is more important than money. You must buy the medicine.']],
      more: [['Resident', 'Thank you for telling me. Cost stops many people, and we can plan around it. How much can you manage each month, and how often can you come?'], ['Patient', 'Maybe once in two months.'], ['Resident', 'Let me find out what our pharmacy or the district programme gives free, and whether a generic version costs less. We can space the visits, and some reviews can be done by phone.']],
      feel: ['The first version is true and of no use to him.', 'The second treats cost as a clinical fact to plan around.'],
      drill: 'Pairs, five minutes. Practise asking about cost and travel as routinely as you ask about sleep.',
      check: ['Asked about cost without embarrassment', 'Found out what is free or cheaper locally', 'Adjusted how often he comes', 'Agreed a plan he can keep'] },
    { id: 'tk8', t: 'Your consultant questions you on the round', skill: 'Taking criticism',
      setting: 'On the ward round, in front of the patient and two students, your consultant says: who wrote this plan? This makes no sense. Did you even examine her?',
      less: [['Resident', 'I did examine her! You told me yesterday to...'], ['Consultant', 'Do not argue with me here.']],
      more: [['Resident', 'I examined her this morning, sir. I may have missed something. Could I go through it with you after the round?'], ['Later, alone', 'Could you tell me what I should have done differently with the plan? I want to get it right next time.']],
      feel: ['Arguing in front of the patient makes everyone lose.', 'Staying calm, taking it out of the room and asking for specifics turns criticism into feedback.'],
      note: 'Feedback on your work can be useful even when it is badly delivered. Repeated humiliation is not feedback: see When the training is the hard part, on the Seen today page.',
      drill: 'Pairs, two minutes each. One plays a sharp consultant; the other practises one calm sentence and a request to talk later.',
      check: ['Stayed calm', 'Did not argue in front of the patient', 'Asked to talk later', 'Asked for one specific change'] }
  ];

  /* ====================== therapy micro-skills ====================== */
  /* 0.33: the options of each exercise are shown in a new order on every visit (and keep it while the page is open), so that position tells nothing */
  const ORD33 = {}, ord33 = (c) => ORD33[c.id] || (ORD33[c.id] = D.mix(c.opts.map((o, i) => i)));
  const MS = [
    { id: 'ms1', t: 'Using silence', what: 'A pause after something important gives the patient room to go on. Most beginners fill it too soon.',
      snip: 'After a long breath, she says: since my father died... I don\'t know.',
      opts: ['Say gently: it takes time, and I promise that it does get easier.', 'Stay quiet for a few seconds, keep your attention on her, and wait.', 'Ask softly: how did he die, and were you with him when it happened?'], best: 1,
      why: ['Reassurance closes the subject before she has opened it.', 'Silence with attention says: go on, I can hear this. If the pause grows uncomfortable for her, a gentle take your time helps.', 'A question about facts moves away from her feeling to the event.'],
      drill: 'In your next three interviews, count silently to five after an emotional statement before you speak.' },
    { id: 'ms2', t: 'Reflecting a feeling', what: 'Naming what the patient seems to feel, tentatively, shows that you heard and lets them correct you.',
      snip: 'My son never calls. I gave him everything.',
      opts: ['Children his age are so busy these days. I am sure he still thinks of you often.', 'You sound hurt, and maybe a little angry, that he does not call after all you gave him.', 'Have you tried calling him yourself, and telling him just how much his calls mean to you?'], best: 1,
      why: ['Explaining it away defends the son and misses her.', 'A tentative reflection of the feeling lets her feel heard, and she can correct you if you are wrong.', 'Problem-solving this early can feel like being told she has done it wrong.'],
      drill: 'With a colleague: they say one sentence about their week, and you reflect the feeling in under ten words.' },
    { id: 'ms3', t: 'Clarifying before interpreting', what: 'Gather a specific example before offering any explanation of a pattern.',
      snip: 'Whenever my mother-in-law visits, I get these headaches.',
      opts: ['Your headaches may be a way of expressing the anger that you cannot show her directly.', 'Tell me about the last time she visited. What happened, and when did the headache start?', 'Let us treat the headaches first. Take this tablet on the days when she is due to visit.'], best: 1,
      why: ['An interpretation this early may even be right, but she has no reason yet to accept it, and it can sound like an accusation.', 'A specific recent example gives you what you need before any formulation.', 'Treating the symptom may be needed, but it closes the door on the pattern she has noticed.'],
      drill: 'For one week, ask for a specific recent example before you offer any explanation to a patient.' },
    { id: 'ms4', t: 'Setting goals together', what: 'Goals that patients choose, in their own words, are the ones they work towards.',
      snip: 'I just want to be normal again.',
      opts: ['Let us set a clear target: your anxiety score down by half within the next eight weeks.', 'If things were a bit better in a month, what would you be doing that you are not doing now?', 'Normal is different for everyone, so it may help not to compare yourself with other people.'], best: 1,
      why: ['A goal set for her, in your language, is rarely hers.', 'Asking for a concrete change she could see turns normal into something you can both work towards and notice.', 'True, but it leaves her with nothing to aim at.'],
      drill: 'Turn three vague goals (feel better, be confident, be normal) into things a patient could be seen doing.' },
    { id: 'ms5', t: 'Catching an automatic thought', what: 'Between an event and a feeling there is usually a thought. Finding it is the starting point of cognitive work.',
      snip: 'My boss did not reply to my message. I felt terrible all evening.',
      opts: ['Try not to take it personally. He was probably busy.', 'When he did not reply, what went through your mind?', 'Why does it matter so much to you what he thinks?'], best: 1,
      why: ['Advice skips the thought that produced the feeling.', 'This finds the thought, for example he thinks I am useless, that links the event to the feeling.', 'This sounds dismissive and invites defensiveness.'],
      drill: 'Write down one event from your own week, the feeling, and the thought in between.' },
    { id: 'ms6', t: 'When the patient says it will not work', what: 'Doubt about change is normal. Arguing for change invites the patient to argue against it.',
      snip: "I have tried everything. Talking won't help.",
      opts: ['It will help if you give it a fair chance. Most people who keep coming do find that it works.', 'It sounds like you are tired of trying things that did not work. What made you come today anyway?', 'If you feel that talking cannot help, then perhaps this kind of therapy is not right for you.'], best: 1,
      why: ['Arguing for change invites him to defend not changing.', 'Acknowledging the doubt and asking what brought him anyway draws out his own reasons for change, a central move in motivational interviewing.', 'This gives up on him at the first sign of doubt.'],
      drill: 'In one consultation this week, ask a patient what makes change important to them, and only listen.' },
    { id: 'ms7', t: 'Noticing a rupture', what: 'Strains in the therapeutic relationship are common. Noticed and repaired, they often strengthen it.',
      snip: 'In the fourth session she arrives late, answers briefly, and says: whatever you think is best, doctor.',
      opts: ['Carry on with the exercise you had planned for today, so that the time is well used and the session is not lost to this.', 'I notice today feels a bit more distant. I wonder if something about our last session did not sit right with you?', 'You seem resistant today. It would help our work if you could tell me what you are holding back from me.'], best: 1,
      why: ['Carrying on ignores the signal, and the alliance weakens further.', 'Naming the change gently and owning your part invites repair.', 'Calling her resistant puts the whole problem in her.'],
      drill: 'Bring one session that felt strained to supervision, and ask what you might have missed.' },
    { id: 'ms8', t: 'Keeping boundaries', what: 'Clear boundaries keep therapy safe for the patient and for you.',
      snip: 'At the end of a session he offers you an expensive gift and asks for your personal phone number, in case he needs you.',
      opts: ['Accept the gift with thanks and give him the number: refusing would hurt him badly, and he may truly need to reach you quickly if there is a crisis.', 'Thank you, that is kind. I cannot accept a gift like this, and I do not give out my own number. Here is how to reach the clinic in an emergency.', 'Tell him plainly that gifts and personal numbers are not appropriate, and that he should not raise either of them with you again.'], best: 1,
      why: ['Accepting blurs the professional relationship that makes therapy safe.', 'Thank him, decline clearly and warmly, and give him a real way to get help. Discuss it in supervision.', 'True, but said like this it shames him.'],
      drill: 'Write your own one-sentence answers to a gift, a request for your number, and a request to meet outside the clinic.' },
    { id: 'ms9', t: 'Bringing a good question to supervision', what: 'Supervision is most useful when you bring a specific moment, what you did and what you felt.',
      snip: 'You are preparing for supervision after a difficult session.',
      opts: ['The session went reasonably well on the whole, I think. Could you give me some general tips on working with patients who say very little?', 'At about twenty minutes she went silent after I asked about her father, and I changed the subject. Here are my notes of that exchange. What else could I have done?', 'Nothing important happened this week, so I would like to skip supervision and use the hour to catch up on my case notes and discharge summaries.'], best: 1,
      why: ['A general question gets a general answer.', 'A specific moment, with what you did and felt, gives your supervisor something to work with.', 'Weeks when nothing seems to happen are often the ones worth bringing.'],
      drill: 'Before your next supervision, write down one moment, what you did and what you felt.' },
    { id: 'ms10', t: 'Knowing when it is beyond you', what: 'Matching the help to the problem is part of good care, and so is not leaving the patient abruptly.',
      snip: 'In the sixth session of supportive therapy for low mood, she tells you that she was sexually abused as a child, and that she has been cutting herself again.',
      opts: ['Carry on with supportive therapy exactly as before, since she trusts you and has chosen to tell you, and any change now, such as involving someone else, might feel to her like a punishment.', 'Thank you for telling me. I want to make sure you get the right help with this. I would like to talk with my supervisor and plan the next steps with you. Then check her safety today.', 'Tell her at the end of the session that you are referring her to another therapist from next week, without going into the reasons, so as not to upset her.'], best: 1,
      why: ['Her trust matters, and so does matching the help to what she now needs.', 'Acknowledge it, check her safety today, and take it to supervision. The plan may involve a more experienced therapist, with continuity she can rely on.', 'Ending abruptly can feel like rejection straight after a disclosure.'],
      drill: 'With your supervisor, list the situations in which you would ask for help before the next session.' }
  ];

  /* ====================== research integrity ====================== */
  const RI = [
    { id: 'ri1', t: 'Who is an author?', sc: 'Your head of department asks to be added as an author on your case report. He did not see the patient or read the draft.',
      q: ['Who qualifies as an author?', 'How could you raise this politely?'],
      pts: ['The ICMJE recommends four criteria, all of which an author must meet: a substantial contribution to the conception or design, or to the data; drafting or critically revising the work; approving the final version; and agreeing to be accountable for it.', 'People who helped but do not meet all four go in the acknowledgements.', 'A polite route: ask what part they would like to take. To be an author they would need to contribute to the work itself, for example the interpretation of the case, as well as revising the draft, approving the final version and accepting accountability. If not, offer an acknowledgement.'] },
    { id: 'ri2', t: 'A journal that accepts in seven days', sc: 'An email invites you to publish in an international journal of advanced psychiatry, with acceptance in seven days and a fee payable on acceptance.',
      q: ['What would you check before submitting?'],
      pts: ['Check for yourself whether the journal is indexed where it claims to be, who publishes it, who is on the editorial board, and whether its fees are stated openly before submission.', 'Very fast acceptance usually means little or no peer review.', 'Ask your guide, and check which journals your university counts.'] },
    { id: 'ri3', t: 'Using an AI tool to write', sc: 'You used a chatbot to improve the language of your discussion section.',
      q: ['What do you need to do?', 'What must you never put into a public chatbot?'],
      pts: ["Follow the target journal's policy and disclose the use. Under ICMJE recommendations, AI tools cannot be authors, and the human authors are responsible for every sentence.", 'Never paste patient details or unpublished study data into a public chatbot.', 'AI tools can invent references and facts. Check each one against the source.'] },
    { id: 'ri4', t: 'A reference that does not exist', sc: 'A reference in your draft, suggested by an AI tool, cannot be found on PubMed or by its DOI.',
      q: ['What do you do with it?'],
      pts: ['Delete any reference you cannot find and read.', 'Cite what you have read yourself, not what another paper says a paper said.', 'Check every reference: authors, title, journal, year, volume and pages.'] },
    { id: 'ri5', t: 'Twenty short of the target', sc: 'With two months left, your recruitment is twenty short of the planned sample size. A colleague suggests completing a few forms yourself.',
      q: ['What are your real options?'],
      pts: ['Never. Inventing or altering data is research misconduct, with serious consequences for you and your guide.', 'Report the number you actually recruited and discuss the loss of power as a limitation.', 'Ask your guide and the ethics committee about extending recruitment, or about an amended analysis plan.'] },
    { id: 'ri6', t: 'A change after approval', sc: 'You replaced a questionnaire after ethics approval because the approved one was too long.',
      q: ['What should you have done, and what do you do now?'],
      pts: ['Changes to an approved protocol need the ethics committee\'s approval before they are used.', 'If the change has already happened, report it as a protocol deviation, record it, and describe it in the thesis.'] },
    { id: 'ri7', t: 'The hypothesis was not supported', sc: 'Your main analysis shows no difference between the groups.',
      q: ['How do you write this up?'],
      pts: ['Report it honestly. A well-designed study with a negative result is still useful.', 'Do not search for significant subgroups after the fact. Label any extra analyses as exploratory.', 'Discuss power, precision (confidence intervals) and what a future study would need.'] },
    { id: 'ri8', t: 'Reviewer 2', sc: 'Reviewer 2 asks for a different analysis and says the writing is poor.',
      q: ['How do you respond?'],
      pts: ['Thank the reviewers, and answer every point in order.', 'Make the changes you can. Where you disagree, say so politely, with reasons and references.', 'Keep the tone neutral, and make the response letter easy to follow, with page and line numbers.'] }
  ];

  /* ====================== renderers ====================== */
  function sum(id, title, badges) { return '<details class="lab" data-id="' + id + '"' + (openId === id ? ' open' : '') + '><summary><span class="lt">' + esc(title) + '</span>' + badges + '</summary><div>'; }
  function noteBox(id, i, label) { const s = S[id] || {}; return '<label class="small" for="ln_' + id + '_' + i + '" style="display:block;margin:0 0 4px">' + esc(label) + '</label><textarea id="ln_' + id + '_' + i + '" data-note="' + id + '" data-i="' + i + '" placeholder="' + esc(FICT) + '">' + esc((s.n || {})[i] || '') + '</textarea>'; }

  function staged(c) {
    const s = S[c.id] || {}, last = c.stages.length - 1, upto = Math.min(s.s || 0, last), done = !!s.done;
    let h = sum(c.id, c.t, '<span class="badge">' + esc(c.tag) + '</span>' + (done ? '<span class="badge ok">Discussed</span>' : (s.s ? '<span class="badge sug">Part ' + (upto + 1) + ' of ' + c.stages.length + '</span>' : ''))) +
      '<p class="small muted" style="margin-top:0">' + esc(c.lead) + '</p>';
    for (let i = 0; i <= upto; i++) {
      const g = c.stages[i];
      h += '<div class="stage"><h4>' + esc(g.h) + '</h4>' + g.txt.map((p) => '<p>' + esc(p) + '</p>').join('') + '<ol class="qs">' + g.q.map((q) => '<li>' + esc(q) + '</li>').join('') + '</ol>' + noteBox(c.id, i, 'Your thinking') + '</div>';
    }
    if (upto < last) h += '<button type="button" class="primary small" data-act="next" data-id="' + c.id + '">Show the next part</button>';
    else if (!done) h += '<button type="button" class="primary small" data-act="done" data-id="' + c.id + '">Compare with the discussion points</button>';
    else h += '<div class="debrief"><h4>Discussion points</h4>' + DRAFT + ul(c.debrief) + (c.senior ? '<p class="askq"><b>Decide with a senior:</b> ' + esc(c.senior) + '</p>' : '') + '<p style="margin:10px 0 0"><button type="button" class="small" data-act="reset" data-id="' + c.id + '">Start again</button></p></div>';
    return h + D.stamp('lab.' + c.id, 'Skills Lab: ' + c.t) + '</div></details>';
  }

  function talk(c) {
    const s = S[c.id] || {};
    return sum(c.id, c.t, '<span class="badge">' + esc(c.skill) + '</span>' + (s.done ? '<span class="badge ok">Practised</span>' : '')) +
      '<div class="casebox"><p>' + esc(c.setting) + '</p></div>' +
      '<div class="versions"><div><h4>A version that goes less well</h4>' + dlg(c.less) + '<p class="small muted" style="margin:6px 0 0">' + esc(c.feel[0]) + '</p></div>' +
      (s.show ? '<div><h4>A version that helps</h4>' + dlg(c.more) + '<p class="small muted" style="margin:6px 0 0">' + esc(c.feel[1]) + '</p></div>'
        : '<div><h4>Your version</h4>' + noteBox(c.id, 0, 'What would you say first?') + '<p style="margin:8px 0 0"><button type="button" class="small" data-act="show" data-id="' + c.id + '">Show a version that helps</button></p></div>') + '</div>' +
      (c.note ? '<p class="note" style="margin-top:12px">' + esc(c.note) + '</p>' : '') +
      '<h4 style="margin:14px 0 4px">Five-minute practice</h4><p style="margin:0">' + esc(c.drill) + '</p>' +
      '<h4 style="margin:12px 0 4px">For the observer to watch</h4>' + ul(c.check) +
      (c.src ? '<p class="small muted" style="margin:8px 0 0">' + esc(c.src) + '</p>' : '') +
      (s.done ? '' : '<p style="margin:10px 0 0"><button type="button" class="small" data-act="done" data-id="' + c.id + '">Mark as practised</button></p>') +
      D.stamp('lab.' + c.id, 'Skills Lab: ' + c.t) + '</div></details>';
  }

  function skill(c) {
    const s = S[c.id] || {}, pick = s.pick, picked = pick !== undefined;
    return sum(c.id, c.t, picked ? '<span class="badge">Attempted</span>' : '') +
      '<p style="margin-top:0">' + esc(c.what) + '</p><div class="casebox"><p>' + esc(c.snip) + '</p></div>' +
      '<p style="margin:0"><b>What would you say or do?</b> <span class="small muted">Say your own line aloud first, then choose. The choices come in a new order each time.</span></p><ul class="opts">' + ord33(c).map((i) => [c.opts[i], i]).map(([o, i]) => '<li' + (picked && i === c.best ? ' class="best"' : '') + '><label><input type="radio" name="ms_' + c.id + '" value="' + i + '" data-pick="' + c.id + '"' + (pick === i ? ' checked' : '') + '><span>' + esc(o) +
        (picked ? '<span class="why">' + (i === c.best ? '<b>Most helpful. </b>' : '') + esc(c.why[i]) + '</span>' : '') + '</span></label></li>').join('') + '</ul>' +
      (picked ? DRAFT : '') + '<h4 style="margin:12px 0 4px">Practise it</h4><p style="margin:0">' + esc(c.drill) + '</p>' +
      D.stamp('lab.' + c.id, 'Skills Lab: ' + c.t) + '</div></details>';
  }

  function integrity(c) {
    const s = S[c.id] || {};
    return sum(c.id, c.t, s.done ? '<span class="badge ok">Discussed</span>' : '') +
      '<div class="casebox"><p>' + esc(c.sc) + '</p></div><ol class="qs">' + c.q.map((q) => '<li>' + esc(q) + '</li>').join('') + '</ol>' +
      (s.done ? '<div class="debrief"><h4>Discussion points</h4>' + DRAFT + ul(c.pts) + '</div>' : '<button type="button" class="small" data-act="done" data-id="' + c.id + '">Show the discussion points</button>') +
      D.stamp('lab.' + c.id, 'Skills Lab: ' + c.t) + '</div></details>';
  }

  /* ====================== a ward morning ====================== */
  const WB = ['Now', 'Before the 11 o\'clock round', 'Later today, at a time you give', 'Later this week', 'Delegate, then check', 'Ask a senior now'];
  const WT = [
    ['Bed 4: the nurse says Mr L\'s lithium level has come back high, and he has vomited twice this morning.', 0, 'Possible lithium toxicity. Assess him now, and hold the next dose of lithium until a senior has reviewed him. Send an urgent lithium level with kidney function and electrolytes, arrange an urgent medical review now by your hospital protocol, and tell your consultant.'],
    ['Bed 9: Ms F refused breakfast and is pacing near the door, saying she must leave.', 0, 'Risk of leaving and of harm. Ask the nurse to stay with her until you arrive, and say who comes if the nurse is called away. See her now, or send the senior if you are at bed 4.'],
    ['The medical ward has sent a referral: patient agitated, please see.', 0, 'Agitation on a medical ward may be delirium or withdrawal. Phone the team now: who is with the patient, what are the vital signs, and has their own senior seen him? If nobody answers, ring the ward again or send somebody: a call that was not taken is not a handover. Go as soon as beds 4 and 9 are safe; if you cannot, see the last item.'],
    ['Seven inpatients to review before the consultant\'s round at 11.', 1, 'Needed for the round. Start with the sickest, and keep each review short and focused.'],
    ['Mr T goes home at noon and his discharge summary is unfinished.', 1, 'He and his family are waiting, and the next doctor needs it. Write one that someone can use.'],
    ['A new admission is expected at 10.', 1, 'It is yours when the patient arrives. Ask the nurse to call you, and see the patient on arrival.'],
    ['Two families are waiting to speak to the doctor.', 2, 'Tell them now when you will meet them, and keep to it. Waiting without information is what upsets families most.'],
    ['Your seminar is tomorrow and the slides are not finished.', 3, 'Not during the ward morning. If you cannot finish, tell the chair today rather than tomorrow.'],
    ['The thesis committee meets on Friday.', 3, 'Plan time this week, away from the ward\'s busiest hours.'],
    ['Vital signs are due for all patients.', 4, 'The nursing team records them. Ask to be told of any abnormal reading, and check that you have been.']
  ];
  function ward() {
    const out = $('wdOut'); if (!out) return;
    const w = S.ward = S.ward || {}, p = w.p || {}, shown = !!w.shown;
    out.innerHTML = '<div class="casebox"><p>It is nine o\'clock. You are the only resident on the ward this morning; your senior is in the OPD and can be phoned. This is what lands on you.</p></div>' +
      '<ol class="wtasks">' + WT.map(([t, b, why], i) => '<li><span>' + esc(t) + '</span><select data-wd="' + i + '" aria-label="When: ' + esc(t) + '"><option value="">Choose</option>' + WB.map((x, k) => '<option value="' + k + '"' + (String(p[i]) === String(k) ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select>' +
        (shown ? '<span class="sg">' + (() => { const m = p[i] === undefined || p[i] === '' ? -1 : +p[i], late = b === 0 && m >= 1 && m <= 3; return '<span class="mine50' + (late ? ' late50' : '') + '">' + (m < 0 ? 'You made no choice here.' : 'You chose: ' + esc(WB[m]) + '.') + (late ? ' <b>The suggestion is now: this one does not wait.</b>' : '') + '</span> '; })() + '<b>Suggested: ' + esc(WB[b]) + '.</b> ' + esc(why) + '</span>' : '') + '</li>').join('') + '</ol>' +
      (shown ? '<div class="debrief"><h4>The eleventh decision</h4>' + DRAFT + '<p>Three items need you now: bed 4, bed 9 and the referral. One person cannot do all three at once, and that is the moment to call your senior. For example: I have a possible lithium toxicity in bed 4, a patient trying to leave in bed 9 and an agitated referral on the medical ward. Which do you want me to take first, and can someone help?</p>' +
        ul(['Sort by risk first, then by time.', 'Tell people when you will see them; do not leave them waiting without information.', 'Delegate with a closing check: ask to be told, and make sure you were.', 'Asking for help when two urgent tasks collide is a safe decision, not a weakness.', 'Learning time belongs later in the week, not in place of safety this morning.']) +
        '<p style="margin:10px 0 0"><button type="button" class="small" data-act="wreset" data-id="ward">Start again</button></p></div>'
        : '<button type="button" class="primary" data-act="wshow" data-id="ward" style="margin-top:12px">Compare with a suggested plan</button>') +
      D.stamp('lab.ward', 'Skills Lab: a ward morning');
  }

  /* ====================== research in miniature ====================== */
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const COLS = ['id', 'age_years', 'sex', 'education_years', 'sleep_hours', 'phq9', 'on_antidepressant', 'illness_months'];
  function dataset() {
    const r = rng(20261204), rows = [];
    for (let i = 1; i <= 60; i++) {
      const phq = Math.max(0, Math.min(27, Math.round(2 + r() * 13 + r() * 9)));
      const ad = r() < (phq >= 10 ? 0.6 : 0.2) ? 'yes' : 'no';
      let sl = 8.2 - 0.13 * phq + (r() - 0.5) * 2.4 + (ad === 'yes' ? 0.4 : 0); sl = Math.max(3, Math.min(10, Math.round(sl * 2) / 2));
      rows.push({ id: 'P' + String(i).padStart(3, '0'), age_years: 18 + Math.floor(r() * 50), sex: r() < 0.55 ? 'F' : 'M', education_years: Math.floor(r() * 17), sleep_hours: sl, phq9: phq, on_antidepressant: ad, illness_months: 1 + Math.floor(r() * 36) });
    }
    rows[6].age_years = 230; rows[11].phq9 = 31; rows[18].id = rows[17].id; rows[22].phq9 = ''; rows[40].sleep_hours = 999;
    rows[4].sex = 'female'; rows[32].sex = 'Female'; rows[49].sex = 'M '; rows[28].illness_months = 2.5;
    rows[43].sleep_hours = 0; rows[43].phq9 = 3; rows[55].education_years = 25; rows[55].age_years = 19;
    return rows;
  }
  const csvText = () => D.toCSV([COLS].concat(dataset().map((o) => COLS.map((k) => o[k]))));
  const RT = ['Write the research question this dataset could answer, and one hypothesis.',
    'Make a data dictionary: for each variable, its type, its unit and its allowed range.',
    'Using your dictionary, find every value that breaks it. There are at least eight problems.',
    'For each problem, decide whether to correct it from the source record, mark it as missing, or exclude the participant, and write down why.',
    'Choose a test for the relation between sleep hours and PHQ-9 score, and justify it. Look at the distributions first.',
    'Which association are you trying to estimate? Draw the order in time that you assume. Which adjustment would change the question, and can these data settle it?',
    'Suppose you find r = -0.27 with p = 0.04. Is that clinically important? What would you write?',
    'Make Table 1, describing the sample, and write three sentences of discussion, including one limitation of a cross-sectional design.'];
  const KEY = ['P007: an age of 230 cannot be right. Do not guess what it should have been: raise a query, check the source record, write down any change and who made it, and decide beforehand what happens to the row if the record cannot be found.', 'P012: PHQ-9 of 31, but the maximum possible score is 27.', 'Rows 18 and 19 share the id P018.', 'P023: PHQ-9 is blank.', 'P041: sleep hours of 999, a missing-value code that must not enter the analysis as a number.', 'Sex is coded F and M, but also female (P005), Female (P033) and M followed by a space (P050).', 'P029: illness duration of 2.5, where whole months are expected. Probably years entered in the wrong unit.', 'P044: zero hours of sleep with a PHQ-9 of 3. Implausible; check the source.', 'P056: 25 years of education at the age of 19. Implausible.'];
  const KEY2 = ['Task 5: check the distributions. If sleep or PHQ-9 is clearly skewed, a rank correlation (Spearman) is safer than Pearson.', 'Task 6: say first which association you want to estimate, and draw the order in time that you assume. In this invented file the medicine was given because of the score, and then changed sleep a little. It stands between the two and does not come before both, so it is not a confounder here: adjusting for it would answer a narrower question, the part of the relation that does not run through treatment. A confounder is a cause of both that comes before both. Data collected once cannot show which order is true, so write down what you assumed, and accept another order if it is argued for.', 'Task 7: r = -0.27 means sleep accounts for about 7% of the variation in PHQ-9 scores. That is statistically significant here but small; say so, and give the confidence interval.', 'Task 8: a cross-sectional study cannot show which came first, poor sleep or depressive symptoms.', 'A model dictionary: id (text, unique); age_years (whole number, 18 to 90); sex (F or M); education_years (whole number, 0 to 20); sleep_hours (number, hours a night, plausible 2 to 14); phq9 (whole number, 0 to 27); on_antidepressant (yes or no); illness_months (whole number, months).'];
  function research() {
    const out = $('rsOut'); if (!out) return;
    const r = S.research = S.research || {}, done = r.done || {};
    out.innerHTML = '<div class="casebox"><p>A fictional cross-sectional study of sleep and depressive symptoms in 60 adults attending a psychiatry OPD. Variables: age, sex, years of education, hours of sleep a night, PHQ-9 score, whether the person takes an antidepressant, and months of illness. The data are synthetic, made for practice, and describe no real person.</p></div>' +
      '<div class="row"><button type="button" class="primary" data-act="rsget" data-id="research">Download the practice dataset (CSV)</button><button type="button" data-act="rscopy" data-id="research">Copy it</button></div>' +
      '<h4 style="margin:16px 0 6px">Eight tasks</h4><ul class="ticks">' + RT.map((t, i) => '<li class="' + (done[i] ? 'done' : '') + '"><input type="checkbox" id="rs_' + i + '" data-rs="' + i + '"' + (done[i] ? ' checked' : '') + '><label for="rs_' + i + '" style="font-weight:400;margin:0"><span>' + esc(t) + '</span></label></li>').join('') + '</ul>' +
      (r.key ? '<div class="debrief"><h4>Notes for checking your work</h4>' + DRAFT + '<p style="margin:0 0 4px"><b>The planted problems</b></p>' + ul(KEY) + '<p style="margin:10px 0 4px"><b>The later tasks</b></p>' + ul(KEY2) + '</div>'
        : '<p style="margin:12px 0 0"><button type="button" class="small" data-act="rskey" data-id="research">Show the notes for checking your work</button> <span class="small muted">Try the tasks first.</span></p>') +
      D.stamp('lab.research', 'Skills Lab: research in miniature');
  }

  /* ====================== language and culture ====================== */
  const QS = ['What brings you here today, in your own words?', 'How have you been sleeping?', 'How has your mood been? Have you felt low, sad or empty?', 'Have you lost interest in things you used to enjoy?', 'Have you felt that life is not worth living?', 'Have you had thoughts of ending your life?', 'Do you hear voices or sounds that other people around you do not hear?', 'Do you feel that someone is trying to harm you?', 'Do you feel that your thoughts or actions are being controlled by someone or something outside you?', 'Have there been times when you felt unusually happy or energetic and needed less sleep?', 'Do thoughts come again and again that you cannot stop, even though you try?', 'Do you drink alcohol, or use tobacco, cannabis or other substances? How much?', 'What do you think is causing this problem?', 'What do your family members think it is?', 'What are you hoping we can do for you?'];
  function culture() {
    const out = $('ccOut'); if (!out) return;
    out.innerHTML = '<div class="grid2" style="align-items:start;margin-top:12px">' +
      '<div class="panel"><h3 style="margin-top:0">Interviewing through an interpreter</h3>' + ul(['Brief the interpreter first: the purpose of the interview, confidentiality, and that you need every word translated, even if it sounds odd or rude. In psychiatry, the odd words may be the finding.', 'Prefer a trained interpreter or a staff member to a relative, and never use a child, especially when abuse or private matters may come up.', 'Sit so that you face the patient. Speak to the patient, not to the interpreter.', 'Use short sentences and one question at a time.', 'Check understanding by asking the patient to put what you said in their own words.', 'Debrief afterwards: what the interpreter noticed, and how they are after a distressing interview.']) + '</div>' +
      '<div class="panel"><h3 style="margin-top:0">Words and what they mean</h3>' + ul(['Ask what the patient calls the experience, in their language, and write it down word for word with your translation.', 'One word can mean several things. Check with: can you give me an example?', 'Questions about hearing voices or being controlled are easily misunderstood. Ask about a specific recent occasion.', 'Record the patient\'s own words for the key symptoms in the case record, as the IPS and IToP history format asks.']) + '</div>' +
      '<div class="panel"><h3 style="margin-top:0">The patient\'s own explanation</h3><p style="margin-top:0">Questions adapted from Kleinman and colleagues (1978):</p>' + ul(['What do you call this problem?', 'What do you think caused it?', 'Why do you think it started when it did?', 'What does it do to you?', 'How severe is it? Will it last a short or a long time?', 'What treatment do you think would help? What are you hoping for?', 'What do you fear most about it?']) + '</div>' +
      '<div class="panel"><h3 style="margin-top:0">A shared belief, or a delusion?</h3>' + ul(['Do others in your family or community hold this belief?', 'Do they hold it as strongly, and in the same way?', 'Would your religious teacher or elders see it as you do?', 'Did it come with other changes, in sleep, mood or behaviour?', 'Is it distressing, or stopping you from living as you did?']) + '<p class="small" style="margin:8px 0 0">The definition of a delusion in DSM-5-TR excludes beliefs ordinarily accepted by other members of the person\'s culture or subculture. What marks a delusion is the conviction, the personal reference, and the departure from what the person\'s own group believes.</p></div>' +
      '</div>' +
      '<div class="panel" style="margin-top:16px"><h3 style="margin-top:0">Interview phrases in Indian languages</h3><p style="margin-top:0">None are published yet. Each phrase will be added only after a psychiatrist who is a native speaker has checked it in clinical use, and that psychiatrist will be credited by name. The toolkit does not use machine translation for clinical phrases.</p>' +
      '<p><b>The questions to translate.</b> If you can offer them in a language you work in, <a href="https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/exchange.html#contribute">send them through the Faculty room</a>.</p><ol class="phr">' + QS.map((q) => '<li>' + esc(q) + '</li>').join('') + '</ol></div>' +
      '<p class="small muted" style="margin-top:12px">Source: Kleinman A, Eisenberg L, Good B. Culture, illness, and care: clinical lessons from anthropologic and cross-cultural research. Ann Intern Med. 1978;88(2):251-8.</p>' +
      D.stamp('lab.culture', 'Skills Lab: language and culture');
  }

  /* ====================== wiring ====================== */
  const LISTS = [['cjList', CJ, staged], ['yrList', YR, staged], ['rxList', RX, staged], ['tkList', TK, talk], ['msList', MS, skill], ['riList', RI, integrity]];
  function render() {
    const y = window.scrollY;
    LISTS.forEach(([box, list, fn]) => { const el = $(box); if (el) el.innerHTML = list.map(fn).join(''); });
    ward(); research(); culture();
    window.scrollTo(0, y);
  }
  let tm = 0;
  document.addEventListener('input', (e) => {
    const t = e.target.closest('[data-note]'); if (!t) return;
    const s = st(t.dataset.note); s.n = s.n || {}; s.n[t.dataset.i] = t.value;
    clearTimeout(tm); tm = setTimeout(save, 300);
  });
  document.addEventListener('change', (e) => {
    const p = e.target.closest('[data-pick]');
    if (p) { st(p.dataset.pick).pick = +p.value; save(); openId = p.dataset.pick; render(); return; }
    const w = e.target.closest('[data-wd]');
    if (w) { const o = S.ward = S.ward || {}; o.p = o.p || {}; o.p[w.dataset.wd] = w.value; save(); return; }
    const r = e.target.closest('[data-rs]');
    if (r) { const o = S.research = S.research || {}; o.done = o.done || {}; if (r.checked) o.done[r.dataset.rs] = 1; else delete o.done[r.dataset.rs]; save(); r.closest('li').classList.toggle('done', r.checked); }
  });
  document.addEventListener('toggle', (e) => { const d = e.target; if (d.matches && d.matches('details.lab')) { if (d.open) openId = d.dataset.id; else if (openId === d.dataset.id) openId = ''; } }, true);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, id = b.dataset.id;
    if (a === 'rsget') { D.saveFile('Practice dataset sleep and depression.csv', csvText(), 'text/csv'); return; }
    if (a === 'rscopy') { D.copy(csvText()); return; }
    const s = st(id);
    if (a === 'next') s.s = (s.s || 0) + 1;
    else if (a === 'done') s.done = true;
    else if (a === 'show') s.show = true;
    else if (a === 'reset') delete S[id];
    else if (a === 'wshow') s.shown = true;
    else if (a === 'wreset') delete S.ward;
    else if (a === 'rskey') s.key = true;
    else return;
    save(); openId = id; render();
  });

  render();
  D.tabs($('tabs'));
  /* open a case from a link such as labs.html#judgment:cj2 */
  const deep = () => { const m = (location.hash || '').match(/^#[a-z]+:([a-z0-9]+)$/); if (m) { openId = m[1]; render(); const el = document.querySelector('details.lab[data-id="' + m[1] + '"]'); if (el) el.scrollIntoView({ block: 'start' }); } };
  window.addEventListener('hashchange', deep); deep();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['labs.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
