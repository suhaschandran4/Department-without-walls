/* Department Without Walls: a case that changes.
   One fictional case, and a set of single facts to change. The resident writes what changes in the reasoning and what stays, then opens the notes.
   The cases and notes are drafts written for faculty review. They teach reasoning, not treatment protocols. Nothing typed here is kept. */
(function () {
  var D = window.DWW, out = document.getElementById('mutOut'); if (!D || !out) return;
  var esc = D.esc;
  var CASES = [
    { id: 'voices', t: 'Three weeks of voices',
      base: 'Mr K, 24, a graduate looking for work, is brought to the OPD by his parents. For three weeks he has heard two voices that talk about him and comment on what he does. He believes the neighbours have fitted a device to watch him. He sleeps little and has stopped going out. The family know of no past psychiatric or medical illness. He takes no medicines, and they say he does not drink or use drugs. He is alert and oriented. He has not yet been examined physically.',
      start: ['This is a first episode of psychosis, and at three weeks the diagnosis stays open. An acute and transient psychotic disorder, the beginning of schizophrenia, a mood disorder with psychotic symptoms, a substance and a medical cause are all still possible.',
              'Every first episode needs a physical examination and the investigations your unit uses, a substance history from more than one person, and an assessment of risk to himself, to others and from neglect.',
              'Your senior hears about him the same day.'],
      ch: [
        { l: 'He is 68, not 24', f: 'Everything else is the same, but Mr K is 68 and has never had a psychiatric illness.',
          same: ['The experiences still need to be described with care.', 'Risk still needs to be assessed.'],
          diff: ['A first psychosis at this age calls for a harder look for other causes before a primary psychotic illness is accepted.', 'Delirium, dementia, a stroke or other brain disease, medicines started recently, alcohol, and poor hearing or sight all move up the list.', 'A psychotic illness beginning late in life remains possible once these have been looked for.'],
          ask: ['How it began, and whether it changes over the day.', 'Attention and orientation, tested and not assumed.', 'Memory and daily functioning over the past year, from the family.', 'Every medicine, including those bought without a prescription.', 'Hearing and vision.', 'A full physical and neurological examination, and the investigations your unit uses for a first episode in later life.'],
          senior: 'Before an antipsychotic is started. Older people are more sensitive to side effects, and the choice and the dose differ.' },
        { l: 'Eight months, not three weeks', f: 'The voices and the belief about the neighbours began eight months ago. Over the year before that he slowly withdrew from friends and stopped looking for work.',
          same: ['Medical causes and substances still have to be looked for.', 'Risk still needs to be assessed.'],
          diff: ['Duration now carries weight. An acute and transient psychotic disorder no longer fits: in ICD-11 it lasts no more than three months.', 'Schizophrenia becomes the leading possibility. ICD-11 asks for symptoms for at least one month, and DSM-5 for six months of disturbance.', 'A long time without treatment is linked with a harder recovery, so follow-up and what the family understands matter more.'],
          ask: ['What changed first, and when: functioning, odd ideas, or the voices.', 'Loss of drive, interest and self-care.', 'What the family thought was happening, and whom they consulted.', 'Mood across the eight months.'],
          senior: 'How the diagnosis is worded to the family is your consultant\'s decision. Ask before you name it.' },
        { l: 'He smokes cannabis every day', f: 'A friend tells you, away from the parents, that Mr K has smoked cannabis daily for a year, and more heavily in the last two months.',
          same: ['The psychosis still needs treatment and follow-up.', 'The parents told you what they knew.'],
          diff: ['A psychosis brought on by a substance joins the list. So does a primary psychosis that cannabis has brought forward or made worse. One interview cannot separate them.', 'What happens after he stops will tell you more than his state today.', 'The account of substance use was incomplete, so other substances are possible too.'],
          ask: ['What, how much, how often, and when he last used.', 'Whether the symptoms began during heavy use, and whether they have ever continued through a period without it.', 'Alcohol and other substances.', 'A urine drug screen if your unit has one, knowing what it can and cannot show.', 'What he himself thinks about the cannabis.'],
          senior: 'What you may tell the parents about the cannabis, and what he needs to agree to first.' },
        { l: 'Fever, a seizure and confusion at night', f: 'A week before the voices began he had fever and headache. Four days ago he had a seizure. His mother says that in the evenings he does not know where he is.',
          same: ['Very little. He is still frightened, and still needs a calm place and his family near him.'],
          diff: ['This is a medical emergency until shown otherwise. Fever, a seizure and orientation that comes and goes point to delirium, and an infection or inflammation of the brain has to be excluded, along with other medical causes.', 'The psychiatric diagnosis waits.'],
          ask: ['Temperature, pulse, blood pressure and a neurological examination, now.', 'Attention and orientation now, and again later in the day.', 'A medical or neurological review today.'],
          senior: 'Now, before anything else. Do not let the word psychosis decide where he goes.' },
        { l: 'Two weeks of little sleep and big plans', f: 'For two weeks before the voices began he slept two hours a night, talked fast, spent his savings on a business idea and told relatives he had been chosen for a special task. The voices praise him and tell him he is chosen.',
          same: ['Medical causes and substances still have to be looked for.', 'Risk still needs to be assessed, and it now includes spending, driving, exhaustion and acting without restraint.'],
          diff: ['A manic episode with psychotic symptoms becomes the leading explanation. The change in mood came first, and what the voices say fits the mood.', 'This changes the treatment discussion, what the family is told about the course, and what to watch for later, including depression.'],
          ask: ['Earlier periods of high or low mood, even short ones.', 'Mood disorder in the family.', 'Sleep, energy, spending and plans, as the family saw them.', 'Any antidepressant or steroid taken recently.'],
          senior: 'The same day. The choice of medicine is different from that for a first episode without a change in mood.' },
        { l: 'The parents and a friend disagree', f: 'The parents say he has always been like this: a loner since school who kept odd ideas to himself. A college friend who has come with them says he was sociable and doing well until a month ago.',
          same: ['His mental state today is what you observe.', 'Both accounts were given honestly.'],
          diff: ['You no longer know what he is usually like, and that matters for the diagnosis and for what recovery will mean.', 'Each person saw a different part of his life. The task is to find out what each one saw, and not to choose whom to believe.'],
          ask: ['Examples and dates, not opinions: school, jobs, friendships, the last ordinary day.', 'His own account.', 'A third person, if he agrees.', 'Write in the record who said what.'],
          senior: 'When the accounts differ on something that changes what you do, such as substance use or risk.' },
        { l: 'The voice is his grandfather\'s', f: 'The only voice is that of his grandfather, who died five weeks ago. He hears it at the evening prayers, as others in the family say they have after a death. He has no belief about the neighbours. He sleeps and eats as usual and is going to interviews.',
          same: ['You still listen with care and take a full history.', 'Grief may still need support.'],
          diff: ['An experience that the family shares and recognises, during mourning, without distress or loss of functioning, is not by that fact a symptom of psychosis.', 'The task moves from diagnosis to understanding: why have they come now, and what are they worried about?', 'Stay open. Culture explains some experiences, and it can also hide an illness.'],
          ask: ['What the family and their community make of the experience.', 'Whether anything about it differs from what others in the family have had.', 'Any change in functioning, sleep or behaviour.', 'Who asked for the consultation, and why.'],
          senior: 'If you cannot tell whether the experience is within what his community expects, say so and ask. Someone who knows the community may help.' }
      ] },
    { id: 'low', t: 'Six weeks of low mood',
      base: 'Mrs R, 34, a schoolteacher, comes with her sister. For six weeks she has felt low for most of the day. She has lost interest in teaching and in her children, wakes at four in the morning, eats little, and has missed two weeks of work. She says she is a burden. She knows of no past psychiatric illness and takes no medicines. She is alert and tearful, and answers slowly.',
      start: ['A depressive episode is the leading explanation, and it is still a hypothesis.',
              'With every such presentation: ask directly about thoughts of death and suicide, ask about earlier periods of high mood, ask about alcohol and other substances, think of medical causes and medicines, and ask what has happened in her life.',
              'She says she is a burden. That calls for a calm, direct question about suicidal thoughts today.'],
      ch: [
        { l: 'Two weeks of high energy, four years ago', f: 'Her sister remembers that four years ago, for about two weeks, Mrs R slept three hours a night, was full of plans, spent heavily and talked far more than usual. It passed without treatment.',
          same: ['She is depressed now, and needs treatment and a risk assessment now.'],
          diff: ['This may be the depression of a bipolar disorder.', 'That changes the choice of treatment. In some people an antidepressant given alone is followed by a swing into mania, so the decision goes to your consultant.', 'It also changes what she and the family are asked to watch for.'],
          ask: ['That period in detail: how long, how she functioned, any hospital visit, any psychotic symptoms.', 'Other such periods, even milder ones.', 'Mood disorder in the family.', 'How earlier low periods ended.'],
          senior: 'Before any medicine is started.' },
        { l: 'She gave birth five weeks ago', f: 'Her second child was born five weeks ago, and she is on leave from school. The low mood began in the first week after the birth.',
          same: ['The symptoms are still those of a depressive episode.', 'Risk still comes first.'],
          diff: ['This is depression after childbirth, and two questions become urgent. Is there any sign of psychosis or confusion? Are there thoughts of harming herself or the baby?', 'The choice of treatment now has to take breastfeeding into account.', 'The care of the baby and the help of the family become part of the plan.'],
          ask: ['How it began, and whether her mood has swung.', 'Odd beliefs, voices or perplexity.', 'Thoughts about the baby, asked gently and directly.', 'Sleep, beyond what the baby causes.', 'Earlier mood episodes: a past bipolar illness raises the risk of psychosis after childbirth.', 'Who is at home, and how the baby is fed.'],
          senior: 'Today. Any psychotic symptom, confusion, or thought of harm to herself or the baby is an emergency.' },
        { l: 'Weight gain, feeling cold, heavy periods', f: 'Over six months she has gained six kilograms, feels cold when others do not, is constipated and has heavy periods. Her voice is hoarse.',
          same: ['Her distress, and the risk assessment. A medical cause does not make the low mood less real.'],
          diff: ['An underactive thyroid moves high on the list, as a cause of the depression or a contributor to it.', 'Examination and thyroid function tests come before a settled psychiatric diagnosis.', 'Both conditions may need treatment.'],
          ask: ['Examine her: pulse, skin, neck and reflexes.', 'Thyroid function tests, and the other investigations your unit uses.', 'Anaemia, given the heavy periods.', 'Menstrual history and any medicines.'],
          senior: 'When the results are back, or sooner if she is at risk. Ask whether a physician should see her.' },
        { l: 'She is 72 and worried about her memory', f: 'Mrs R is 72, a retired teacher. Her main complaint is that she forgets things. Her sister says that over two months she has become quiet and has stopped reading the newspaper.',
          same: ['Low mood, loss of interest and early waking are still there, and still count.'],
          diff: ['Depression and an early dementia can look alike, and they can occur together.', 'A change over weeks, with distress about the forgetting, leans towards depression. A slow decline over years that the family noticed first leans towards dementia. Neither sign is safe to rely on alone.', 'Medicines and medical illness matter more at this age, and risk in older people is easy to underestimate.'],
          ask: ['The timeline, from the family.', 'What she could do a year ago, and what she can do now.', 'A brief test of cognition now, repeated after the mood has been treated.', 'Every medicine.', 'Physical examination and investigations, hearing and vision.'],
          senior: 'Before the family is told that it is dementia, or that it is only depression.' },
        { l: 'Her husband died seven weeks ago', f: 'Her husband died suddenly seven weeks ago. The low mood began then. She thinks about him for most of the day, and sometimes wishes she could be with him.',
          same: ['You listen first.', 'You still ask about suicidal thoughts directly.'],
          diff: ['Grief is now the setting, and much of what she describes is expected in grief.', 'A depressive episode can still be present in someone who is bereaved. Features that point to one: low mood that is constant and not tied to reminders of him, a sense of worthlessness, marked slowing, suicidal thoughts beyond a wish to be with him again, and being unable to function week after week.', 'Prolonged grief disorder in ICD-11 is not yet in question: it requires at least six months.'],
          ask: ['How the seven weeks have gone, and what her days are like.', 'The family and community rituals so far, and who is with her.', 'What she means by wishing to be with him, and whether she has thought of acting on it.'],
          senior: 'The same day if there are suicidal thoughts. Whether to treat now or to follow her closely is a judgement to share.' },
        { l: 'She drinks every evening', f: 'When you ask, she says she has had three or four drinks every evening for a year, more in the last three months, and on some mornings a drink to steady herself.',
          same: ['The low mood is real.', 'Risk still needs to be assessed, and alcohol raises it.'],
          diff: ['Alcohol can cause and keep up low mood, poor sleep and early waking.', 'A drink in the morning suggests dependence, and that raises the question of withdrawal if she stops suddenly.', 'Her mood may lift over some weeks without alcohol, so the diagnosis of a separate depressive episode may have to wait. Attention to risk does not wait.'],
          ask: ['How much, in what pattern, and when the last drink was.', 'Withdrawal in the past, including seizures or confusion.', 'Which came first, the drinking or the low mood.', 'Her mood during any period without alcohol.', 'Physical examination.'],
          senior: 'Before she is advised to stop. In dependence, stopping suddenly can be dangerous and may need supervision.' },
        { l: 'She has thought about how she would end her life', f: 'When you ask directly, she says that for a week she has felt that life is not worth living, and has thought about how she might end it.',
          same: ['The diagnosis and the history still matter. They can be completed later.'],
          diff: ['The order of everything. Her safety comes before the rest of the assessment.', 'This is not a conversation for a junior resident to manage alone.'],
          ask: ['Stay with her, calm and unhurried.', 'Ask what she intends, whether there is a plan, and what has held her back so far, in the way your unit teaches.', 'Involve her sister, with her knowledge.', 'Follow your unit\'s protocol.'],
          senior: 'Now, before she leaves the room.' }
      ] },
    { id: 'drink', t: 'A man who wants to stop drinking',
      base: 'Mr S, 38, a shopkeeper, comes alone and asks for help to stop drinking. He has drunk about 300 ml of spirits on most evenings for six years. His last drink was last night. He has no tremor now, is alert and oriented, and says he has never had a fit. He wants medicine, and he wants to go home.',
      start: ['The first question is his safety in withdrawal, before the diagnosis: how much, for how long, when the last drink was, and what happened the last time he stopped.',
              'Then dependence, physical complications, mood and risk, and what he himself wants.',
              'Whether he can stop safely at home is a decision for your senior and your unit\'s protocol.'],
      ch: [
        { l: 'He had a fit the last time he stopped', f: 'Two years ago he stopped suddenly for a festival. On the second day he had a seizure, and he was confused for two nights.',
          same: ['He wants to stop, and that is worth supporting.', 'Dependence still has to be assessed.'],
          diff: ['A past withdrawal seizure and a probable delirium mean a high risk of severe withdrawal this time.', 'Stopping at home is unlikely to be safe. Supervised withdrawal becomes the plan to discuss.'],
          ask: ['That episode in detail, and any hospital record.', 'Other seizures, and head injury.', 'When exactly the last drink was.', 'Who is at home.', 'Confusion, unsteady gait or eye signs (Wernicke encephalopathy). Thiamine follows your unit\'s protocol.'],
          senior: 'Now, before he leaves.' },
        { l: 'His last drink was three days ago', f: 'His last drink was three days ago. He is sweating and tremulous, has slept little, and last night saw insects on the wall.',
          same: ['He still wants help, and still needs a full assessment later.'],
          diff: ['He may be in severe withdrawal now, and delirium may be starting. This is a medical emergency.', 'Assessment and treatment follow your unit\'s protocol at once. The history can wait.'],
          ask: ['Orientation and attention, now.', 'Pulse, blood pressure, temperature and hydration.', 'Any fit in the past three days.', 'What else he has taken.', 'Eye movements and gait: suspect Wernicke encephalopathy early. Thiamine by injection follows your unit\'s protocol and is not delayed.'],
          senior: 'Now. He does not go home.' },
        { l: 'He drinks only on Saturday nights', f: 'He drinks only on Saturday nights, about 500 ml each time, and has done so for six years. Twice a month he misses work on Monday.',
          same: ['Drinking is harming him, and he wants to change it.'],
          diff: ['This is heavy drinking in episodes. Dependence is less certain, and the risk in withdrawal is lower.', 'The harms to look for are different: injuries, fights, driving, money and missed work.', 'What he is aiming for, and how to get there, is a different conversation.'],
          ask: ['What happens on the days he drinks.', 'Injuries, driving and trouble with the police.', 'Whether he can stop once he has started.', 'Craving on the days between.'],
          senior: 'In the usual way, at the end of the assessment.' },
        { l: 'His eyes are yellow and his abdomen is swollen', f: 'His eyes are yellow and his abdomen is distended. His wife says he has been drowsy in the afternoons.',
          same: ['Dependence still has to be assessed and treated.'],
          diff: ['He probably has serious liver disease.', 'The drowsiness may come from the liver, and not from drink or from withdrawal.', 'Medicines used in withdrawal carry special risks here, so the choice is not yours to make alone.'],
          ask: ['Examine him, including for a flapping tremor.', 'Vomiting of blood or black stools.', 'The blood tests your unit uses.'],
          senior: 'Now, and he needs a physician today.' },
        { l: 'His wife says he has spoken of ending his life', f: 'His wife, who has now arrived, says that after drinking he has twice said the family would be better off without him.',
          same: ['The assessment of drinking still has to be done.'],
          diff: ['Alcohol raises the risk of suicide, and what a person says when drunk still counts.', 'Risk is assessed now, and again when he is sober.', 'He is not sent home with medicine and no plan.'],
          ask: ['Ask him directly, with his wife out of the room and then with her.', 'Low mood on the days he does not drink.', 'What has held him back so far.', 'Follow your unit\'s protocol.'],
          senior: 'The same day, before he leaves.' },
        { l: 'His employer has sent him', f: 'He has not come by choice. His employer has told him to bring a letter saying he is under treatment, or lose his job.',
          same: ['The clinical assessment is the same.'],
          diff: ['The push comes from outside, so his own reasons need finding.', 'A letter can say only what is true, and what goes to an employer needs his consent.', 'How you speak to him in the first five minutes decides whether he returns.'],
          ask: ['What he himself wants to be different.', 'What exactly the employer has asked for.', 'What he is willing for the employer to know.'],
          senior: 'Before you write any letter.' },
        { l: 'He also takes sleeping tablets', f: 'For a year he has also taken two or three sleeping tablets every night, bought without a prescription.',
          same: ['He still wants to stop drinking.'],
          diff: ['He may be dependent on two sedating substances. Withdrawal is then more complicated, and the risk of fits is higher.', 'The plan changes, and it is a senior\'s decision.'],
          ask: ['Which tablet, what dose, from where, and the last dose.', 'Other substances.', 'What happened when he missed the tablets.'],
          senior: 'Before anything is prescribed.' }
      ] },
    { id: 'child', t: 'A restless nine-year-old',
      base: 'R, a boy of 9, is brought by his mother because his teacher says he does not sit still, does not finish his work and disturbs others. This has been so since he started school. At home he is "always on the go". He was born at term, walked and talked on time, and has no medical illness. In the room he is friendly and explores everything.',
      start: ['Attention-deficit/hyperactivity disorder is the leading hypothesis. It needs the same picture in two settings, usually home and school, and an onset in childhood.',
              'With every such child, ask about learning, sleep, hearing and vision, seizures, mood and worry, and what is happening at home and at school.',
              'Talk to the child. Watch him, and remember that one room on one day is not his life.'],
      ch: [
        { l: 'He is four, not nine', f: 'Everything else is the same, but R is four and goes to a preschool.',
          same: ['His mother\'s worry is real and needs an answer.'],
          diff: ['At four, high activity and short attention are common and vary a great deal, so a diagnosis needs more caution.', 'Development matters more: language, play and how he relates to others.', 'Guidance for the parents comes first. Medicine at this age is a senior\'s decision.'],
          ask: ['Milestones in detail, especially language.', 'How he plays, alone and with other children.', 'Hearing.', 'Sleep, and the pattern of his day.', 'What the preschool says.'],
          senior: 'Before the family is given a diagnosis.' },
        { l: 'It began two months ago', f: 'He was settled and doing well at school until two months ago.',
          same: ['The behaviour is still a problem for him and for his class.'],
          diff: ['A change over two months is not the lifelong pattern of ADHD.', 'Look for what changed: a move, a loss, a new teacher, bullying, an illness, poor sleep, a medicine, or something that frightened him.', 'Low mood and anxiety in children often show as restlessness.'],
          ask: ['What happened around that time, at home and at school.', 'Time with him alone, at his pace.', 'Sleep and appetite.', 'What his teacher has noticed.'],
          senior: 'The same day if anything suggests that he is being harmed.' },
        { l: 'Only at school', f: 'At home and at his grandparents\' house he sits through meals, plays board games for an hour and finishes homework with little help. The trouble is only in class.',
          same: ['School is still going badly, and that matters.'],
          diff: ['Trouble in one setting points away from ADHD and towards something about that setting.', 'Think of a difficulty with learning, the fit with the teacher or the class, bullying, and sight or hearing.'],
          ask: ['Reading, writing and arithmetic, compared with his class.', 'A note from the teacher, in her own words.', 'Where he sits, and whether he can see the board.', 'Friends, and break time.'],
          senior: 'In the usual way. Ask whether a learning assessment is needed.' },
        { l: 'He reads far below his class', f: 'He reads far below the level of his class and avoids any task with reading or writing. In games, drawing and mental arithmetic he attends well.',
          same: ['He is restless in class, and his teacher is right to be concerned.'],
          diff: ['A specific learning disorder may explain restlessness that appears when the task is reading or writing.', 'It can also occur together with ADHD, so one does not rule out the other.', 'The plan now includes the school.'],
          ask: ['A formal assessment of learning and of general ability.', 'Sight and hearing.', 'How he feels about school, and whether he is teased.'],
          senior: 'When you plan the assessments and the letter to the school.' },
        { l: 'He stops and stares', f: 'His teacher has noticed that several times a day he stops and stares for a few seconds, does not respond, and then carries on.',
          same: ['His activity level still needs to be understood.'],
          diff: ['Brief spells like these may be seizures. What looks like inattention may be something else.', 'He needs a paediatric or neurological opinion, and decisions about ADHD wait for it.'],
          ask: ['An exact description from someone who has seen a spell.', 'How long, how often, and what he does afterwards.', 'Any fits, fever fits or family history.'],
          senior: 'Soon, to arrange the referral.' },
        { l: 'He snores and sleeps badly', f: 'He snores loudly, breathes through his mouth, sleeps restlessly and is hard to wake. His tonsils are large.',
          same: ['The daytime behaviour is as described.'],
          diff: ['Poor sleep from obstructed breathing can make a child inattentive and overactive.', 'It should be assessed and treated first, and his behaviour looked at again afterwards.'],
          ask: ['Pauses in breathing at night, as seen by a parent.', 'Bedtime, waking time and screens.', 'Sleepiness or headaches in the morning.'],
          senior: 'To arrange an ear, nose and throat or paediatric opinion.' },
        { l: 'He takes a medicine for seizures', f: 'He was started on a medicine for seizures eight months ago. His mother thinks he has been more restless since then.',
          same: ['The seizures need treating, and the behaviour needs understanding.'],
          diff: ['Some medicines for seizures can change behaviour and attention, and the timing here fits.', 'The answer is a conversation with the doctor who prescribed it. Nobody stops it without that.'],
          ask: ['Which medicine, the dose, and when it was changed.', 'What he was like before it.', 'How well the seizures are controlled.'],
          senior: 'Before anything is said to the family about the medicine.' }
      ] }
  ];

  var held = !!(D.CFG && D.CFG.withhold) && !((D.CFG.credits || {})['rc.change'] || {}).r;
  var HELD = '<div class="note warn"><p style="margin:0"><b>Held back.</b> The notes for this case state clinical facts. Write your own answer, then discuss it with a senior or check a standard textbook.</p></div>';
  var cur = null, open = -1, shown = false, base = false;
  var ul = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };

  function list() {
    out.innerHTML = '<div class="grid2">' + CASES.map(function (c) {
      return '<div class="panel"><div class="small muted">' + c.ch.length + ' facts to change</div><h3 style="margin:4px 0 6px">' + esc(c.t) + '</h3><p>' + esc(c.base.split('. ').slice(0, 2).join('. ')) + '.</p><button type="button" class="primary" data-mcase="' + c.id + '">Open the case</button></div>';
    }).join('') + '</div>';
  }
  function view() {
    var c = cur, h = '<div class="panel rcase"><div class="small muted">' + esc(c.t) + ' <span class="fict">Fictional case</span></div><p class="rinfo">' + esc(c.base) + '</p>';
    h += '<div class="field" style="margin-top:12px"><label for="mutFirst">Before you change anything<span class="hint">Your three most likely explanations, the three things you most need to find out, and what you would tell your senior today. Nothing you write here is kept.</span></label><textarea id="mutFirst" style="min-height:90px"></textarea></div>';
    h += base ? '<div class="note"><p style="margin:0 0 6px"><b>Where many teachers would start</b></p>' + (held ? HELD : ul(c.start)) + '</div>' : '<button type="button" data-mbase="1">Show where many teachers would start</button>';
    h += '<h3 style="margin:22px 0 4px">Now change one fact</h3><p class="small muted" style="margin:0 0 10px">Take them in any order. Each one starts again from the case above.</p><div class="row mutch" role="group" aria-label="Facts to change">' +
      c.ch.map(function (x, i) { return '<button type="button" class="small" data-mch="' + i + '" aria-pressed="' + (i === open ? 'true' : 'false') + '">' + esc(x.l) + '</button>'; }).join('') + '</div>';
    if (open >= 0) {
      var x = c.ch[open];
      h += '<div class="mutbox" id="mutBox" tabindex="-1"><p class="rinfo"><b>Changed:</b> ' + esc(x.f) + '</p>' +
        '<div class="field"><label for="mutNow">What changes in your reasoning, and what stays the same?<span class="hint">Write it before you open the notes.</span></label><textarea id="mutNow" style="min-height:90px"></textarea></div>';
      if (!shown) h += '<button type="button" class="primary" data-mshow="1">Show the notes</button>';
      else if (held) h += HELD;
      else h += '<div class="grid2 mutnotes" style="align-items:start"><div><h4>What stays the same</h4>' + ul(x.same) + '<h4>What changes</h4>' + ul(x.diff) + '</div><div><h4>Ask or check</h4>' + ul(x.ask) + '<h4>Tell a senior</h4><p>' + esc(x.senior) + '</p></div></div>' +
        '<p class="small muted" style="margin-bottom:0">Where your answer and these notes differ, take the difference to a teacher. Your unit\'s practice comes first.</p>';
      h += '</div>';
    }
    h += '<div class="row" style="margin-top:18px"><button type="button" data-mback="1">All cases</button></div></div>';
    var keep = { a: (document.getElementById('mutFirst') || {}).value, b: (document.getElementById('mutNow') || {}).value };
    out.innerHTML = h;
    if (keep.a) document.getElementById('mutFirst').value = keep.a;
    if (keep.b && document.getElementById('mutNow') && view.same) document.getElementById('mutNow').value = keep.b;
  }
  out.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-mcase')) { cur = CASES.filter(function (c) { return c.id === b.getAttribute('data-mcase'); })[0]; open = -1; shown = false; base = false; view.same = false; view(); return; }
    if (b.hasAttribute('data-mback')) { cur = null; list(); return; }
    if (b.hasAttribute('data-mbase')) { base = true; view.same = true; view(); return; }
    if (b.hasAttribute('data-mch')) { open = +b.getAttribute('data-mch'); shown = false; view.same = false; view(); var bx = document.getElementById('mutBox'); if (bx) bx.focus(); return; }
    if (b.hasAttribute('data-mshow')) { shown = true; view.same = true; view(); }
  });
  var st = document.querySelector('#change [data-stamp]'); if (st) st.outerHTML = D.stamp('rc.change', 'A case that changes');
  list();
})();
;(function(w){var V='0.53',c=document.currentScript,m=/[?&]v=([\w.]+)/.exec(c&&c.src||'');(w.DWW_V53=w.DWW_V53||[]).push(['mutate.js','0.53']);if(!m||m[1]===V||w.DWW_M53)return;w.DWW_M53=1;document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){if(document.querySelector('.mix53'))return;var K='dww.mix53.old',t='1';try{t=sessionStorage.getItem(K);var n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='reload')t='1'}catch(e){t='1'}if(!t&&navigator.onLine!==false){try{sessionStorage.setItem(K,'1');location.reload();return}catch(e){}}var d=document.createElement('div');d.className='mix53 noprint';d.setAttribute('role','status');d.style.cssText='padding:10px 16px;border-bottom:2px solid #8a6a00;background:#fff;color:#1c1c1c;font:16px/1.5 sans-serif';d.textContent='This page was saved from version '+m[1]+', and a part of it is from version '+V+'. Open it again with a connection before you rely on it. What you have kept on this device is not affected.';document.body.insertBefore(d,document.body.firstChild)},50)})})(window);
