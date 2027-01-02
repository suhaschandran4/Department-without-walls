/* Posting guides */
{
  const D = window.DWW, X = window.DWW_DATA, $ = (id) => document.getElementById(id);
  const G = [
    { k: 'gen', n: 'General adult psychiatry', sub: 'Ward and OPD',
      aims: ['Take a full history and mental status examination in the IPS and IToP format', 'Diagnose with ICD-11 and DSM-5-TR, and give differentials with reasons', 'Start, monitor and change the common drugs safely', 'Use the Mental Healthcare Act, 2017 for admission, consent and discharge'],
      see: ['First-episode psychosis', 'Schizophrenia with poor response, considered for clozapine', 'Mania', 'Bipolar depression', 'Severe depression with psychotic features or suicide risk', 'Catatonia', 'Obsessive-compulsive disorder', 'Panic disorder or generalised anxiety disorder', 'A somatic symptom or dissociative presentation', 'A personality disorder in crisis', 'A supported admission under section 89 of the Act', 'A patient receiving ECT'],
      doo: ['Present a patient on rounds in two minutes', 'Write an admission note and a discharge summary', 'Rate one patient each on a psychosis, a mania and a depression scale', 'Order and interpret monitoring for lithium and for clozapine', 'Assess capacity and document consent', 'Explain a diagnosis and its treatment to a family', 'Assist at ECT: the work-up, consent and the procedure'],
      make: 'Three full case records with formulations in Case Studio, one of them presented at a case conference.',
      traps: ['Listing symptoms without a timeline', 'Skipping the physical examination and baseline tests', 'Changing two drugs at once', 'Not writing down risk and capacity'],
      re: /schizophren|bipolar|mania|depress|anxiety|obsess|catatoni|electroconvulsive|personality|somat|dissociat|interview|mental status|classification/i, links: [['cases.html#record', 'Case record'], ['cases.html#present', 'Ward round card'], ['cases.html#reasoning', 'Reasoning cases']] },
    { k: 'emer', n: 'Emergency and on-call', sub: 'Casualty and night duty',
      aims: ['Assess and manage risk to self and to others', 'De-escalate first, and use restraint only as the law allows', 'Recognise medical emergencies that look psychiatric', 'Hand over safely'],
      see: ['A suicide attempt, after medical stabilisation', 'An acutely agitated or violent patient', 'Alcohol withdrawal, including delirium tremens', 'Delirium', 'Acute dystonia or another drug emergency', 'Neuroleptic malignant syndrome or serotonin syndrome (a case discussion if you see none)', 'Catatonia with poor oral intake', 'Intoxication or overdose', 'A panic attack presenting as chest pain', 'Emergency treatment under section 94 of the Act'],
      doo: ['A structured suicide risk assessment and a written safety plan', 'Verbal de-escalation', 'An SBAR call to your consultant', 'A brief medical screen: vital signs, glucose, oxygen saturation, hydration and a neurological check', 'Documentation of an emergency under the Act', 'An I-PASS handover'],
      make: 'A one-page reflection on one emergency: what happened, and what you would do differently.',
      traps: ['Seeing an agitated patient alone', 'Sedating before looking for a medical cause', 'Not telling the nominated representative about restraint within 24 hours', 'No written safety plan when the patient leaves'],
      re: /emergenc|agitat|violen|suicide|delirium|withdrawal|catatoni/i, links: [['cases.html#present', 'On-call cards'], ['cases.html#viva', 'Viva cards']] },
    { k: 'cap', n: 'Child and adolescent psychiatry', sub: 'Clinic, ward and school liaison',
      aims: ['Take a developmental history, and see the child with the parents and alone', 'Recognise autism, ADHD, intellectual disability and specific learning disorder', 'Assess emotional and behavioural disorders, self-harm and early psychosis in adolescents', 'Work with families and schools, and know POCSO and the Juvenile Justice Act'],
      see: ['Autism in a preschool child', 'Autism in an adolescent', 'ADHD', 'Intellectual disability with behaviour problems', 'Specific learning disorder', 'A tic disorder', 'Enuresis or encopresis', 'Separation anxiety or school refusal', 'Adolescent depression with self-harm', 'Oppositional or conduct problems', 'Early-onset psychosis or bipolar disorder', 'A child with suspected sexual abuse, and the report that section 19 of POCSO requires; other abuse or neglect, and what your unit\'s child protection procedure asks'],
      doo: ['A developmental history with milestones', 'Fifteen minutes of observed play and interaction, written up', 'A screening or rating tool your unit uses, for example INDT-ASD or ISAA for autism, and a Vanderbilt or Conners form for ADHD', 'An interview with an adolescent alone, including confidentiality and its limits', 'A feedback session with parents', 'A letter to a school', 'Observation of an IQ or learning assessment with the psychologist'],
      make: 'One child case in full, with a developmental formulation and a plan for school.',
      traps: ['Interviewing only the parent', 'Diagnosing ADHD without reports from two settings', 'Missing hearing, vision, thyroid or seizure problems', 'Forgetting mandatory reporting', 'Using adult doses'],
      re: /child|adolesc|autis|ADHD|intellectual disab|tic|enuresis|abuse/i, links: [['https://suhaschandran4.github.io/Professional-tools-for-ASD/', 'Autism Professional Toolkit, St. John\'s (opens another site)']] },
    { k: 'add', n: 'Addiction psychiatry', sub: 'De-addiction ward and clinic',
      aims: ['Take a substance history: first use, pattern, dependence, complications and past attempts to quit', 'Manage withdrawal from alcohol, opioids and benzodiazepines safely', 'Use motivational interviewing and relapse prevention', 'Know agonist treatment and the law: the NDPS Act and opioid substitution'],
      see: ['Alcohol dependence in withdrawal', 'Delirium tremens or withdrawal seizures', 'Wernicke encephalopathy or alcohol-related cognitive impairment', 'Opioid dependence starting buprenorphine', 'Cannabis use with psychosis', 'Tobacco dependence', 'Benzodiazepine or other prescription drug dependence', 'A dual diagnosis', 'A behavioural addiction such as gaming or gambling', 'A relapse after long abstinence'],
      doo: ['Rate withdrawal with the CIWA-Ar and the COWS', 'A motivational interview, with a written reflection', 'A relapse prevention plan made with the patient', 'A brief intervention for tobacco', 'A family session', 'Thiamine prescribed correctly in alcohol withdrawal, with your consultant'],
      make: 'One case with a stage-of-change formulation and a relapse prevention plan.',
      traps: ['Forgetting thiamine', 'Missing a co-occurring mood or anxiety disorder', 'Lecturing instead of listening', 'Discharge without a follow-up and family plan'],
      re: /alcohol|opioid|substance|addict|cannabis|tobacco|nicotine|gambling|benzodiazepine/i, links: [['cases.html#viva', 'Addiction viva cards']] },
    { k: 'cl', n: 'Consultation-liaison psychiatry', sub: 'Medical and surgical wards',
      aims: ['Answer the referring team\'s question clearly', 'Recognise delirium, depression and anxiety in medical illness', 'Prescribe with interactions, organ failure and pregnancy in mind', 'Assess capacity and consent in a medical setting'],
      see: ['Hyperactive delirium', 'Hypoactive delirium', 'Depression in medical illness', 'A suicide attempt on a medical ward', 'Somatic symptoms with normal investigations', 'Functional neurological symptoms', 'Postpartum depression or psychosis', 'Psychiatric side effects of a medical drug, such as steroids', 'Refusal of treatment needing a capacity assessment', 'A psychotropic dose change in renal or liver failure', 'Agitation in intensive care', 'Alcohol withdrawal in a surgical patient'],
      doo: ['A consultation note that answers the question asked', 'A delirium screen with the CAM or the 4AT', 'A documented capacity assessment', 'A drug chart review for interactions and anticholinergic load', 'Advice to nurses on non-drug care in delirium', 'A phone call to the referring team with your plan'],
      make: 'Five consultation notes in this order: question, findings, diagnosis, recommendations, follow-up.',
      traps: ['Accepting "psychosis" in a newly confused older patient', 'Not reading the drug chart', 'Advice without follow-up', 'Jargon in the notes'],
      re: /delirium|liaison|somat|HIV|cancer|pain|perinatal|postpartum|pregnan/i, links: [['cases.html#reasoning', 'Reasoning case: confused on the surgical ward'], ['cases.html#present', 'Presentation formats']] },
    { k: 'neuro', n: 'Neurology', sub: 'Ward, OPD, EEG and imaging',
      aims: ['Do a full neurological examination and localise the lesion', 'Recognise epilepsy, stroke, movement disorders, dementia and infections of the nervous system', 'Read EEG and CT or MRI reports sensibly', 'Know the psychiatric presentations of neurological disease'],
      see: ['Focal epilepsy with impaired awareness', 'Generalised epilepsy', 'Functional (dissociative) seizures', 'Stroke', 'Parkinson\'s disease', 'A drug-induced movement disorder', 'Dementia', 'Migraine or another headache disorder', 'Encephalitis, including autoimmune encephalitis', 'Demyelinating disease', 'The effects of a head injury', 'A short case with upper or lower motor neuron signs'],
      doo: ['A complete neurological examination in fifteen minutes', 'Higher mental functions and lobe testing', 'Fundoscopy', 'A sitting at EEG reporting', 'CT or MRI films read with a neurologist or radiologist', 'A neurology short case presented against the timer'],
      make: 'Ten neurology short cases written as findings, localisation and differentials.',
      traps: ['Describing signs without localising', 'Skipping gait and the fundus', 'Treating functional seizures as "not real"', 'Forgetting drug-induced causes'],
      re: /neurolog|epilep|EEG|neuroimaging|movement disorder|head injury|headache|dementia|neuroanatomy/i, links: [['cases.html#timer', 'Short case timer'], ['cases.html#viva', 'Neurology viva cards']] },
    { k: 'med', n: 'Internal medicine', sub: 'If your rota includes it',
      aims: ['Manage common medical emergencies', 'Interpret the ECG, electrolytes and thyroid, liver and renal tests that matter for psychotropics', 'Recognise medical causes of psychiatric symptoms', 'Monitor metabolic health in people on antipsychotics'],
      see: ['Hyponatraemia', 'Thyroid disease', 'A diabetic emergency', 'Hepatic encephalopathy', 'Fever with altered sensorium', 'Poisoning or overdose', 'A seizure', 'HIV infection', 'Vitamin B12 deficiency or severe anaemia', 'Chest pain worked up for a cardiac cause'],
      doo: ['Read an ECG, including the QTc', 'Correct fluids and electrolytes with the medical team', 'Practise basic and advanced life support', 'A metabolic screen for a patient on an antipsychotic'],
      make: 'A one-page table of medical causes of psychosis, depression and anxiety, with the test for each.',
      traps: ['Treating the posting as time off from psychiatry', 'Not asking about psychotropics in medical patients'],
      re: /general medicine|endocrin|thyroid|metabolic|HIV|cardio/i, links: [] },
    { k: 'geri', n: 'Old age psychiatry', sub: 'Memory clinic and wards',
      aims: ['Test cognition at the bedside and stage dementia', 'Tell delirium, dementia and depression apart', 'Prescribe safely in older adults', 'Assess capacity and support carers'],
      see: ['Alzheimer\'s dementia', 'Vascular or mixed dementia', 'Dementia with Lewy bodies or Parkinson\'s disease dementia', 'Behavioural and psychological symptoms of dementia', 'Late-life depression', 'Late-onset psychosis', 'Delirium in a person with dementia', 'Mild cognitive impairment', 'A carer in distress', 'A question of testamentary or other capacity'],
      doo: ['A bedside cognitive test suited to the person\'s education, such as the HMSE or the MoCA', 'An assessment of daily functioning', 'A medication review for anticholinergic burden and falls risk', 'A carer interview', 'An explanation of a dementia diagnosis to a family', 'A documented capacity assessment'],
      make: 'One case with a care plan for both the patient and the carer.',
      traps: ['Calling it dementia before excluding delirium, depression, B12 deficiency and thyroid disease', 'Benzodiazepines and anticholinergic drugs', 'Antipsychotics for behaviour before trying non-drug approaches', 'Ignoring the carer'],
      re: /old age|older|geriat|dementia|late.life/i, links: [] },
    { k: 'comm', n: 'Community psychiatry and rehabilitation', sub: 'Outreach, day care and disability',
      aims: ['Know the National Mental Health Programme, the District Mental Health Programme and Tele MANAS', 'Give good care with limited resources', 'Plan rehabilitation: disability certification, benefits and work', 'Work with ASHAs, primary care doctors and NGOs'],
      see: ['A community clinic follow-up of severe mental illness', 'A person assessed for a disability certificate', 'A homeless person with mental illness', 'Day care or vocational rehabilitation', 'A family carrying a heavy burden of care', 'A relapse after stopping drugs because of cost or distance', 'A school or college mental health programme', 'A suicide prevention activity', 'Substance use seen in the community'],
      doo: ['A disability assessment with the IDEAS, and a certificate under the RPwD Act with your consultant', 'A training talk for health workers', 'A camp or outreach clinic', 'A psychoeducation group for families', 'A referral letter to a primary care doctor with a clear plan'],
      make: 'A short report on one community service: what it does, its gaps and one improvement.',
      traps: ['Plans the family cannot afford or reach', 'No named person for follow-up', 'Forgetting benefits the patient is entitled to'],
      re: /community|rehabilit|stigma|public health|recovery|disabil|epidemiolog/i, links: [['academics.html#formats', 'Resource-limited rounds format'], ['labs.html#year', 'The day after: what it costs to stay at work']] },
    { k: 'drp', n: 'District Residency Programme', sub: 'Three months in a district hospital',
      aims: ['See how a district hospital runs its mental health service', 'Manage common disorders with supervision at a distance', 'Learn the DMHP, the essential drug list and the referral routes', 'Keep your thesis and reading moving'],
      see: ['The district psychiatrist\'s OPD', 'A DMHP outreach clinic', 'Emergency referrals and how they are transferred', 'Medico-legal and disability certification work', 'What drugs are in stock, and what happens when they run out'],
      doo: ['Before you go: confirm your dates, agree a thesis plan with your guide, and save emergency contacts', 'Log your work in the e-logbook every day', 'A weekly call with your guide', 'A training session for primary care staff', 'Before you leave: collect your signed completion certificate'],
      make: 'Your completion certificate, and a one-page reflection for My record.',
      traps: ['Leaving without the certificate: you need it to sit the exam', 'No plan for thesis recruitment during the three months', 'Not knowing the local referral route for emergencies'],
      re: /community|district|public health|epidemiolog/i, links: [['planner.html#all', 'Your district residency dates'], ['academics.html#formats', 'Resource-limited rounds format']] },
    { k: 'foren', n: 'Forensic psychiatry', sub: 'The Act, courts and certificates',
      aims: ['Apply the Mental Healthcare Act, 2017 every day: capacity, advance directives, nominated representatives, admissions and restraint', 'Know criminal responsibility under section 22 of the Bharatiya Nyaya Sanhita, and fitness to stand trial', 'Write certificates and reports that are accurate and keep to the question', 'Know POCSO, the NDPS Act, the RPwD Act and the limits of confidentiality'],
      see: ['A supported admission under section 89 and its review', 'An advance directive or a nominated representative in use', 'An assessment of fitness to stand trial or criminal responsibility', 'A person referred by a court or from prison', 'A question of testamentary or contractual capacity', 'A fitness-for-work or leave certificate', 'An evaluation in a POCSO case', 'Suspected malingering'],
      doo: ['A capacity assessment as section 4 of the Act sets out', 'Admission forms under the Act, filled with your consultant', 'A draft court report, reviewed by your consultant', 'A court or Mental Health Review Board hearing, if you can attend', 'Restraint documented as section 97 requires'],
      make: 'A draft report on one case that answers only the question asked.',
      traps: ['Giving an opinion beyond the question', 'No record of capacity', 'Mixing the treating and evaluating roles', 'Breaking confidentiality without a legal basis'],
      re: /forensic|legal|Mental Healthcare|capacity|ethic/i, links: [['cases.html#viva', 'Law viva cards']] },
    { k: 'psy', n: 'Clinical psychology', sub: 'Assessment and therapy',
      aims: ['Know what the common tests measure, and their limits', 'Refer with a clear question', 'Learn the basics of behaviour therapy and CBT', 'Read a psychological report critically'],
      see: ['An intelligence assessment', 'A learning disability assessment', 'A personality assessment', 'A neuropsychological assessment', 'Exposure and response prevention', 'A CBT session', 'Relaxation training', 'A family or couple session', 'A therapy group'],
      doo: ['A referral with a specific question', 'A simple rating scale given and scored yourself', 'A full assessment observed from start to finish', 'Co-therapy for one case under supervision', 'A therapy case presented with its formulation'],
      make: 'One supervised therapy case written up with its formulation. The IPS and IToP consensus on psychotherapy training (2025) asks for six to ten such cases during training. That is a consensus, not a regulation: ask what your own programme expects.',
      traps: ['"Please do psychometry" as a referral', 'Treating scores as diagnoses', 'Testing an acutely ill patient'],
      re: /psycholog|psychometr|intelligence|learning theor|psychotherap|behaviour therap|cognitive behav/i, links: [['cases.html#therapy', 'Psychotherapy log and case formulations']] },
    { k: 'elect', n: 'Elective', sub: 'Your choice',
      aims: ['Choose it to fill a gap in your training, not to repeat a strength', 'Set three aims in writing before you start', 'Arrange an observership through your HOD or IToP if your college lacks the service'],
      see: [], doo: ['Write your three aims and show them to your mentor', 'Keep a daily log', 'Present what you learnt to your batch'],
      make: 'A one-page summary of what you saw and what your department could adopt.', traps: ['Choosing by convenience'], re: null, links: [['planner.html#gaps', 'My training map']] }
  ];
  /* When a college cannot offer the posting in full */
  const ALT = {
    gen: ['If your unit has few beds or a small OPD', [
      'Follow the same ten patients at every visit for six months, and write what changed each time. Follow-up teaches course and outcome, which a single work-up cannot.',
      'Ask for one full work-up a week that a consultant hears from start to finish, even when the ward round is brief.',
      'Use the month in a psychiatric hospital for supported admissions, long-stay patients and ECT, if your own unit has none.',
      'Bring one case a month, without identifiers, to your Batch Circle or to a batchmate. The Open Clinic is proposed and is not running yet.']],
    emer: ['If psychiatry is rarely called to casualty', [
      'Ask the casualty medical officer to call you for every overdose, alcohol withdrawal, acute confusion and agitated patient in your duty hours, even when no formal referral is planned.',
      'Spend a week of evenings in medicine casualty. Delirium and withdrawal are seen there first.',
      'Work through the three reasoning cases and the first on-call card before your first night.',
      'After each call, log the topic in Seen today so that the reading follows the patient.']],
    cap: ['If your college has no child psychiatry unit', [
      'See every child and adolescent who comes to the general OPD, with a consultant, and aim for twenty full work-ups in the three months.',
      'Sit in the paediatric OPD or developmental clinic one day a week, and with the clinical psychologist for IQ and learning assessments.',
      'Visit a District Early Intervention Centre, a special school and a child care institution, each with a short list of questions to answer.',
      'Ask your HOD early about a two to four week external posting or observership at a centre with a child unit. It needs permission from both institutions, so start three months ahead.',
      'Use the child psychiatry kits (months 13 to 15) and the autism, ADHD and intellectual disability loops in Seen today.']],
    add: ['If there is no de-addiction ward', [
      'Manage alcohol withdrawal where it happens: on the medical and surgical wards, through liaison. Chart the CIWA-Ar yourself for five patients.',
      'Spend time at the nearest government Addiction Treatment Facility or opioid substitution centre, and at a tobacco cessation clinic.',
      'Attend an open meeting of Alcoholics Anonymous, and one family session.',
      'Take up two patients for motivational interviewing under supervision, and log them in your psychotherapy file.',
      'Look at the online courses in addiction run by the NIMHANS Digital Academy.']],
    cl: ['If there is no organised liaison service', [
      'Use the referral record your hospital already keeps, and go over a few referrals with a supervisor each week: who asked, what they asked, what you found and what you advised.', 'If you keep a list of your own to learn from, keep it without names or hospital numbers. Ask your programme how many referrals it expects: this guide sets no number.',
      'Join the medicine ICU round once a week for delirium, and one other unit (oncology, nephrology or obstetrics) for a month.',
      'Go back to each referred patient at least once. The second visit is where liaison is learnt.',
      'Present one referral at a joint meeting with the department that sent it.']],
    neuro: ['If your college has no neurology department', [
      'Do the posting with the physician who sees neurological patients, and ask to see the stroke, epilepsy and dementia patients.',
      'Learn the neurological examination from the medicine unit until you can do it in ten minutes.',
      'Sit with the radiologist for ten CT and MRI brain reports, and with whoever reports EEGs for ten records.',
      'If a neurology centre is nearby, ask for two weeks there for EEG, movement disorders and a neurology OPD.']],
    med: ['If the posting is only observation', [
      'Ask to clerk five patients fully: an endocrine, a hepatic, a renal and a cardiac illness, and an infection.',
      'For each, write what the illness and its drugs can do to mood, thinking and behaviour.',
      'Learn from a medicine resident how to read the QTc on an ECG and the common blood results.']],
    geri: ['If there is no old age or memory clinic', [
      'Follow every patient over sixty in the general OPD and ward. Do a cognitive screen, a medication review and a carer interview for each.',
      'Sit in the neurology or medicine clinic where dementia is followed up.',
      'Visit an old age home with the community medicine team, with a short screening plan agreed in advance.',
      'Use the dementia, delirium and late-onset loops in Seen today.']],
    comm: ['If your department runs no community programme', [
      'Join the District Mental Health Programme team on its clinic and camp days.',
      'Go to a primary health centre with the community medicine department, and see how mental health problems present there.',
      'Visit a Tele MANAS cell, a rehabilitation or day care centre, and a disability certification camp.',
      'Take part in one school or college mental health programme, and write a one-page report.']],
    drp: ['If the district hospital has no psychiatrist', [
      'Find out before you go who will supervise you. Ask your college to name a teacher you can call each week.',
      'Work with the District Mental Health Programme team and the physician, and keep a daily log of what you saw and did.',
      'Bring the hard cases, without identifiers, to your weekly call. The Open Clinic is proposed and is not running yet.',
      'Use the resource-limited rounds format in Seminar in a Box for your own case discussions.']],
    foren: ['If you see little forensic work', [
      'Ask for two weeks at the nearest state psychiatric hospital, where court-ordered admissions and certificates are routine.',
      'Go with a consultant who is summoned to court, and sit in on a medical board or a disability board.',
      'Read five reports with your consultant: fitness to stand trial, a disability certificate, a capacity assessment, a fitness certificate and a reply to a court. Use written examples, or real ones only as your department\'s rules allow and with every detail that could identify a person removed. A name is not the only such detail.',
      'Write one practice report of each kind and have it corrected.']],
    psy: ['If there is no clinical psychologist', [
      'Ask your HOD to arrange sessions with a psychology department or a nearby institution, in person or online.',
      'Learn to give and interpret the brief tests yourself: a cognitive screen, a depression scale, an anxiety scale and a developmental screen.',
      'Watch at least one full IQ assessment and one personality assessment, wherever you can find them.',
      'For psychotherapy, join a supervision circle with a therapist from another college. The IPS and IToP consensus (2025) supports supervision from outside when a department has none.']],
    elect: ['If you cannot go elsewhere for your elective', [
      'Use it for what you have not yet had. "My training map" in My 36 Months will show it.',
      'Arrange a block in another department of your own hospital: neurology, paediatrics, palliative care or community medicine.',
      'Or use the time to finish a paper from your thesis, or an audit of your own unit.']]
  };
  const ALIAS = { other: 'gen' };
  D.POSTING_GUIDES = G.map((g) => [g.k, g.n]);
  let ST = D.store.get('postings', null) || {};
  const P = D.getProfile();
  let now = null;
  if (P && P.join) { const k = D.monthOf(P, D.today()); const post = D.postingAt(P, Math.min(Math.max(k, 1), D.courseMonths(P))); if (post) now = ALIAS[post.k] || post.k; }
  let span = null;
  if (P && P.join) { const k0 = Math.min(Math.max(D.monthOf(P, D.today()), 1), D.courseMonths(P)); const post0 = D.postingAt(P, k0); if (post0) span = { s: D.monthStart(P, +post0.s), e: D.monthEnd(P, +post0.s + +post0.d - 1) }; }
  /* How far a resident has got with each "Do" item. An old tick, made before the ladder, reads as performed under supervision. */
  const LV = ['Not yet', 'Observed', 'Can explain it', 'Practised in simulation', 'Performed under supervision', 'Assessed by a supervisor'];
  /* 0.37: paperwork has steps of its own. Asking for a certificate is not practising a skill, and a logbook kept daily is not "assessed by a supervisor".
     A mark made on such an item with the skills ladder is shown as needing review until the resident says where the paperwork stands. */
  const PAPER = { drp: { 1: 'log', 4: 'doc' } };
  const PLV = { doc: ['Not yet', 'Asked for', 'Received', 'Received and checked'], log: ['Not started', 'Started', 'Up to date'] };
  const paperOf = (k, f, i) => (f === 'doo' && PAPER[k] && PAPER[k][i]) || '';
  const ppOf = (st, i) => (((st || {}).pp || {})[i] || {});
  const naOf = (st, f) => ((st || {}).na || {})[f] || {};
  const lvOf = (st, i) => { const l = ((st || {}).lv || {})[i]; return l ? +l : (((st || {}).doo || {})[i] ? 4 : 0); };
  const isDone = (st, f, i) => !naOf(st, f)[i] && (f === 'doo' ? lvOf(st, i) >= 4 : !!((st || {}).see || {})[i]);
  const count = (g, st, f) => g[f].filter((_, i) => paperOf(g.k, f, i) ? (!naOf(st, f)[i] && +(ppOf(st, i).v || 0) >= 2) : isDone(st, f, i)).length;
  const avail = (g, st, f) => g[f].filter((_, i) => !naOf(st, f)[i]).length;   // what the posting can offer here
  /* a nudge at the middle and at the end of the posting you are in */
  function midHTML(g, st) {
    if (g.k !== now || !span || st.done) return '';
    const t = D.today(), tot = D.days(span.s, span.e) + 1, gone = D.days(span.s, t), left = D.days(t, span.e);
    if (left < 0) return '';
    const all = avail(g, st, 'see') + avail(g, st, 'doo'), n = count(g, st, 'see') + count(g, st, 'doo');
    let msg;
    if (left <= 14) msg = '<b>' + (left <= 1 ? 'The last day or two here' : left + ' days left here') + '.</b> Before you leave, ask your consultant the one thing you still do not understand, finish the work under "Finish with", and mark the posting complete. Whatever is unticked is carried forward.';
    else if (gone * 2 >= tot) msg = '<b>You are past the middle of this posting.</b> ' + n + ' of ' + all + ' ticked, and it ends on ' + D.esc(D.fmt(span.e)) + '. Choose the three that matter most for the weeks left, and ask for the ones you cannot arrange yourself.';
    else return '';
    return '<div class="note" style="margin-top:12px"><p style="margin:0">' + msg + '</p></div>';
  }
  /* a posting ends; what you did not see or do there travels with you */
  function carryHTML(g) {
    if (now && g.k !== now) return '';
    const rows = G.filter((x) => x.k !== g.k && (ST[x.k] || {}).done).map((x) => [x, avail(x, ST[x.k], 'see') - count(x, ST[x.k], 'see'), avail(x, ST[x.k], 'doo') - count(x, ST[x.k], 'doo')]).filter((r) => r[1] + r[2] > 0);
    if (!rows.length) return '';
    return '<div class="panel carry" style="margin-top:14px"><h3 style="margin-top:0">Carried forward</h3><p class="small muted" style="margin:0 0 6px">From postings you marked complete, with something still unticked.</p><ul>' +
      rows.map(([x, a, b]) => '<li><a href="#' + x.k + '">' + D.esc(x.n) + '</a>: ' + [a ? a + ' to see' : '', b ? b + ' to do' : ''].filter(Boolean).join(', ') + '</li>').join('') +
      '</ul><p class="small" style="margin-bottom:0">Ask for them in the OPD, on call or at a case conference. Or work one through as a <a href="seen.html">Seen today</a> loop, and tell your next consultant what you are still looking for.</p></div>';
  }
  function curKey() { const h = (location.hash || '').slice(1); return G.some((g) => g.k === h) ? h : (now && G.some((g) => g.k === now) ? now : 'gen'); }
  function chips() {
    const c = curKey();
    $('pgChips').innerHTML = G.map((g) => '<button type="button" data-k="' + g.k + '" aria-pressed="' + (g.k === c) + '">' + D.esc(g.n) + (g.k === now ? ' · now' : '') + '</button>').join('');
  }
  function tickList(g, f, title) {
    const list = g[f]; if (!list.length) return '';
    const st = ST[g.k] || {}, na = naOf(st, f), n = count(g, st, f), m = avail(g, st, f), nNa = list.length - m;
    const way = f === 'doo' ? list.filter((_, i) => !na[i] && (paperOf(g.k, f, i) ? +(ppOf(st, i).v || 0) === 1 : (lvOf(st, i) > 0 && lvOf(st, i) < 4))).length : 0;
    const naBtn = (i) => '<button type="button" class="link small nab" data-na="' + f + ':' + i + '">Not available here</button>';
    return '<div class="panel"><h3 style="margin-top:0">' + title + ' <small class="muted" style="font-weight:500;font-size:.7em">' + n + ' of ' + m + (way ? ', ' + way + ' on the way' : '') + '</small></h3>' +
      (f === 'doo' ? '<p class="small muted" style="margin:0 0 4px">Say how far you have got with each. Watching, explaining and doing are different steps. Only a supervisor who has watched you can say you are competent.</p>' : '') +
      '<ul class="ticks">' + list.map((x, i) => {
        if (na[i]) return '<li class="na"><div class="lad"><span>' + D.esc(x) + '</span><div class="row"><span class="badge">Not available here</span><button type="button" class="link small" data-na="' + f + ':' + i + '">It is available</button></div></div></li>';
        if (f === 'see') return '<li class="' + (isDone(st, f, i) ? 'done' : '') + '"><input type="checkbox" id="pg_' + f + i + '" data-f="' + f + '" data-i="' + i + '"' + (isDone(st, f, i) ? ' checked' : '') + '><div class="lad"><label for="pg_' + f + i + '" style="font-weight:400;margin:0"><span>' + D.esc(x) + '</span></label>' + (isDone(st, f, i) ? '' : '<div class="row">' + naBtn(i) + '</div>') + '</div></li>';
        const pk = paperOf(g.k, f, i);
        if (pk) {
          const pv = +(ppOf(st, i).v || 0), old = lvOf(st, i), L2 = PLV[pk], when = ppOf(st, i).d;
          return '<li class="' + (pv >= 2 ? 'done' : '') + '"><div class="lad"><label for="pg_pp' + i + '" style="font-weight:400;margin:0"><span>' + D.esc(x) + '</span></label><div class="row"><select id="pg_pp' + i + '" data-pp="' + i + '">' + L2.map((l, v) => '<option value="' + v + '"' + (v === pv ? ' selected' : '') + '>' + l + '</option>').join('') + '</select>' + (pv && when ? '<span class="small muted">marked ' + D.esc(D.fmt(D.parseD(when))) + '</span>' : '') + (pv ? '' : naBtn(i)) + '</div>' +
            (!pv && old ? '<p class="small needs37"><b>Needs review.</b> This was marked "' + LV[old] + '" before paperwork had steps of its own. Choose where the paperwork stands now.</p>' : '') +
            '<p class="small muted paper37">Paperwork: these steps are about the document, not about a skill.</p></div></li>';
        }
        const lv = lvOf(st, i);
        return '<li class="' + (lv >= 4 ? 'done' : '') + '"><div class="lad"><label for="pg_lv' + i + '" style="font-weight:400;margin:0"><span>' + D.esc(x) + '</span></label><div class="row"><select id="pg_lv' + i + '" data-lv="' + i + '">' + LV.map((l, v) => '<option value="' + v + '"' + (v === lv ? ' selected' : '') + '>' + l + '</option>').join('') + '</select>' + (lv ? '' : naBtn(i)) + '</div></div></li>';
      }).join('') + '</ul>' +
      (nNa ? '<p class="small muted" style="margin:10px 0 0">' + nNa + ' marked "not available here" and left out of the count. This describes the posting, not you.' + (ALT[g.k] ? ' The box "' + D.esc(ALT[g.k][0]) + '" lists other ways to meet ' + (nNa === 1 ? 'it' : 'them') + '.' : '') + ' Tell your mentor or head of department, so that it can be arranged elsewhere.</p>' : '') + '</div>';
  }
  function render() {
    chips();
    const g = G.find((x) => x.k === curKey()); const st = ST[g.k] || {};
    const syl = D.syl.all();
    const kits = g.re && X ? X.seminars.filter((s) => g.re.test(s.t)).slice(0, 9) : [];
    $('pgOut').innerHTML =
      '<div class="pghead"><div><h2 style="margin:0">' + D.esc(g.n) + '</h2><p class="muted" style="margin:2px 0 0">' + D.esc(g.sub) + (g.k === now ? ' · your posting now' : '') + '</p></div>' +
      '<div class="row noprint"><button type="button" class="small" id="pgCopy">Copy as a card</button><button type="button" class="small" id="pgDone">' + (st.done ? 'Completed ' + D.esc(D.fmt(D.parseD(st.done))) : 'Mark posting complete') + '</button></div></div>' +
      midHTML(g, st) + carryHTML(g) +
      '<div class="grid2" style="align-items:start;margin-top:14px"><div class="stack">' +
      '<div class="panel"><h3 style="margin-top:0">By the end, you can</h3><ul>' + g.aims.map((a) => '<li>' + D.esc(a) + '</li>').join('') + '</ul></div>' +
      tickList(g, 'see', 'See') + '</div><div class="stack">' + tickList(g, 'doo', 'Do, under supervision') +
      '<div class="panel"><h3 style="margin-top:0">Finish with</h3><p>' + D.esc(g.make) + '</p><h4 style="margin:12px 0 4px">Common mistakes</h4><ul>' + g.traps.map((a) => '<li>' + D.esc(a) + '</li>').join('') + '</ul></div>' +
      (ALT[g.k] ? '<div class="panel planb"><h3 style="margin-top:0">' + D.esc(ALT[g.k][0]) + '</h3><ul>' + ALT[g.k][1].map((x) => '<li>' + D.esc(x) + '</li>').join('') + '</ul><p class="small" style="margin-bottom:0">The <a href="academics.html#openclinic">Open Clinic</a> is proposed and is not running yet. Until it is: <a href="cases.html#reasoning">work a reasoning case alone</a> · <a href="academics.html#circles">or with batchmates, in a circle you start yourselves</a> · <a href="planner.html#gaps">My training map</a> · <a href="seen.html">Seen today</a></p></div>' : '') +
      ((kits.length || g.links.length) ? '<div class="panel"><h3 style="margin-top:0">In this toolkit</h3><ul>' + g.links.map(([h, t]) => '<li><a href="' + h + '"' + (/^https:/.test(h) ? ' target="_blank" rel="noopener"' : '') + '>' + D.esc(t) + '</a></li>').join('') +
        kits.map((s) => '<li><a href="academics.html#' + s.id + '">' + D.esc(s.t) + '</a>' + (syl[s.id] ? ' <span class="badge ok">' + D.syl.LABEL[syl[s.id].st] + '</span>' : '') + '</li>').join('') + '</ul></div>' : '') +
      '</div></div>' + D.stamp('post.' + g.k, 'Posting guide: ' + g.n);
  }
  $('pgChips').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; location.hash = '#' + b.dataset.k; });
  window.addEventListener('hashchange', render);
  $('pgOut').addEventListener('change', (e) => {
    const pp = e.target.closest('select[data-pp]');
    if (pp) { const k3 = curKey(), i3 = pp.dataset.pp, v3 = +pp.value; ST[k3] = ST[k3] || {}; ST[k3].pp = ST[k3].pp || {};
      if (v3) ST[k3].pp[i3] = { v: v3, d: D.iso(D.today()) }; else delete ST[k3].pp[i3];
      if (ST[k3].lv) delete ST[k3].lv[i3]; if (ST[k3].doo) delete ST[k3].doo[i3];   // an old mark from the skills ladder goes once the paperwork step is chosen
      D.store.set('postings', ST); const y3 = window.scrollY; render(); window.scrollTo(0, y3); const a3 = document.getElementById(pp.id); if (a3) a3.focus(); return; }
    const s = e.target.closest('select[data-lv]');
    if (s) { const k2 = curKey(), i = s.dataset.lv, v = +s.value; ST[k2] = ST[k2] || {}; ST[k2].lv = ST[k2].lv || {}; ST[k2].doo = ST[k2].doo || {};
      if (v) ST[k2].lv[i] = v; else delete ST[k2].lv[i];
      if (v >= 4) { if (!ST[k2].doo[i]) ST[k2].doo[i] = D.iso(D.today()); } else delete ST[k2].doo[i];   // 'doo' keeps its old meaning: done under supervision, with the date
      D.store.set('postings', ST); const y2 = window.scrollY; render(); window.scrollTo(0, y2); const ag = document.getElementById(s.id); if (ag) ag.focus(); return; }
    const c = e.target.closest('[data-f]'); if (!c) return; const k = curKey();
    ST[k] = ST[k] || {}; ST[k][c.dataset.f] = ST[k][c.dataset.f] || {};
    if (c.checked) ST[k][c.dataset.f][c.dataset.i] = D.iso(D.today()); else delete ST[k][c.dataset.f][c.dataset.i];
    D.store.set('postings', ST); const y = window.scrollY; render(); window.scrollTo(0, y);
    const again = document.getElementById(c.id); if (again) again.focus();
  });
  $('pgOut').addEventListener('click', (e) => {
    const g = G.find((x) => x.k === curKey());
    const nb = e.target.closest('[data-na]');
    if (nb) { const pr = nb.dataset.na.split(':'), f = pr[0], i = pr[1]; ST[g.k] = ST[g.k] || {}; const na = ST[g.k].na = ST[g.k].na || {}; na[f] = na[f] || {};
      if (na[f][i]) delete na[f][i]; else na[f][i] = D.iso(D.today());
      D.store.set('postings', ST); const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    if (e.target.id === 'pgCopy') D.copy([g.n + ': posting card', '', 'By the end, you can:'].concat(g.aims.map((a) => '- ' + a), g.see.length ? ['', 'See:'].concat(g.see.map((a) => '[ ] ' + a)) : [], ['', 'Do, under supervision:'], g.doo.map((a) => '[ ] ' + a), ['', 'Finish with: ' + g.make, '', 'Common mistakes:'], g.traps.map((a) => '- ' + a), ALT[g.k] ? ['', ALT[g.k][0] + ':'].concat(ALT[g.k][1].map((a) => '- ' + a)) : []).join('\n'));
    if (e.target.id === 'pgDone') { ST[g.k] = ST[g.k] || {}; if (ST[g.k].done) delete ST[g.k].done; else ST[g.k].done = D.iso(D.today()); D.store.set('postings', ST); render(); }
  });
  render();
}
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['postings.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
