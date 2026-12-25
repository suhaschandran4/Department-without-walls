/* Department Without Walls: the one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.36',
  updated: '2026-12-25',
  /* When you change the version, change V at the top of sw.js and the ?v= on every page to match (see README). */

  /* Where error reports and suggestions go.
     email: an address that the toolkit team reads.
     form:  the link to an online form, if you prefer one.
     Leave both empty and the report opens as text to copy or share. */
  feedback: { email: 'suhas.c@stjohns.in', form: '' },

  /* The monthly online clinic. Leave empty until IToP announces it.
     next: a date as YYYY-MM-DD. time: for example '7 pm to 8 pm'. link: the meeting link. contact: who to send a case to. */
  clinic: { next: '', time: '', link: '', contact: '' },

  /* Hold back what has not been reviewed.
     false: the 62 answer cards show their key points with a "Draft" label (use this while reviewers are reading them).
     true:  the key points stay hidden until 'cards' below has a reviewer. Set this to true before a public release
            if the cards have not been reviewed by then. */
  withhold: false,

  /* The line at the top of every page that called the toolkit a draft for review. Off since version 0.32, 20 December 2026, on the
     author's decision, while review continues: each section's stamp still says whether a teacher has checked it.
     true brings the line back. */
  draft: false,

  /* Who drafted and who reviewed each part.
     Anything not listed shows the team as the drafter and "Awaiting faculty review".
     Keys: a kit (s1 to s96, j1 to j33, c1 to c30, k1 to k18), a posting guide (post.gen, post.cap ...),
     a reasoning case (rc.r1 ...), the phenomenology lab (ph), an encounter loop (enc), A focused week (restart),
     Before your first (first), the Skills Lab (lab.cj1 to lab.cj4, lab.yr1, lab.rx1 to lab.rx4, lab.tk1 to lab.tk8, lab.ms1 to lab.ms10,
     lab.ri1 to lab.ri8, lab.ward, lab.research, lab.culture), Teaching as a resident (teach), When the training is the hard part (hard),
     Things nobody tells you (unwritten), After residency (after), the competency passport (passport), or a page (page.thesis.html ...).
     cards: the 62 answer cards. Once 'cards' has a reviewer, the "Draft key points" label under every card goes.
     Example:
     's82': { a: 'Dr A. Author, College', r: 'Dr R. Reviewer, College', d: '2027-01-15' } */
  team: "Toolkit team, Department of Psychiatry, St. John's Medical College",
  /* One line shown on the home page to someone who used an earlier version. Rewrite it at each release. */
  news: 'Sixteen faults from two outside reviews are fixed. Classroom view no longer shows forms, and search keeps your words out of the address. New: Two interviews, Your first junior and Learning in progress.',
  /* Facts that go out of date, shown on the About page. d is the day each was last checked against its source (YYYY-MM-DD); leave it empty if it has not been checked since it was written. */
  facts: [
    {"t": "The awards of the Indian Psychiatric Society: who may enter, what is sent, and the zonal awards", "where": "Planning office: IPS awards", "src": "Indian Psychiatric Society, Awards page and notices; the ANCIPS 2027 website; the awards pages of the five zonal branches", "d": "2026-12-13", "how": "Read through a web reader on that day and reworded. The national page was read twice. Zonal rules were read for the South, North and Central zones; for the East and West zones the names alone. State branches were not read. Nothing was checked with the Society."},
    {"t": "Leave, the weekly day off and working hours for postgraduate residents", "where": "Front desk: Leave and hours", "src": "NMC Post-Graduate Medical Education Regulations 2023, and the NMC answers to frequent questions (2024)", "d": "2026-12-07", "how": "Checked against published reports of the regulation and of the NMC answers, not against the Gazette text."},
    {"t": "What the NMC guideline for the MD in Psychiatry asks: thesis, log book, 100 hours, postings, quarterly assessment, papers and practicals", "where": "My 36 Months: What the NMC asks", "src": "NMC, Guidelines for Competency Based Postgraduate Training Programme for M.D. in Psychiatry, 5 August 2022", "d": "2026-12-13", "how": "Read from the guideline document. Not yet compared with PGMER-2023 or with any university's rules."},
    {"t": "The National Task Force recommendations on duty hours, and its survey figures", "where": "Front desk: Leave and hours; When the training is the hard part", "src": "Report of the National Task Force on Mental Health and Well-being of Medical Students, NMC, 2024", "d": "2026-12-07", "how": "Checked against published reports of the Task Force report."},
    {"t": "Two-year courses: the DNB that follows a diploma, and the DPM", "where": "My 36 Months: the note for two-year courses, and A two-year course", "src": "NBEMS and NMC notices", "d": "2026-12-18", "how": "The planner now lays out 24 months for the DNB after a diploma and the DPM. Their thesis dates come from published reports of the NBEMS notice of November 2023, found by web search, not from the notice itself. The posting order and the quarter-by-quarter suggestions are the toolkit's own and come from no regulation."},
    {"t": "The e-log book: updated every week by the resident and authenticated every month by the guide", "where": "My 36 Months: What the NMC asks, and the first-week date in the plan", "src": "NMC Post-Graduate Medical Education Regulations 2023", "d": "2026-12-13", "how": "Checked against the text of the regulation as quoted in a published commentary, not against the Gazette."},
    {"t": "Whether a rating scale may be used without permission", "where": "Duty room: Rating scales", "src": "The owners' own pages", "d": "2026-12-13", "how": "Read for the PHQ-9, GAD-7, MoCA, PANSS and MMSE only. Scales sold by test publishers are marked as licensed from general knowledge. Every other entry says \"Check the owner's terms\"."},
    {"t": "The duty to report a sexual offence against a person under 18", "where": "Skills Lab: Sensitive interviewing, and Ethics in ten situations", "src": "Protection of Children from Sexual Offences Act, 2012, sections 19 and 21", "d": "2026-12-23", "how": "Sections 19(1) and 21 were read on 23 December 2026 in a scanned copy of the Act on India Code. The scan is partly garbled, so the exact wording is still to be checked against the Gazette. Before that, the text here had been checked against published legal commentary only."},
    {"t": "Confidentiality, admission without consent and restraint under the Mental Healthcare Act, 2017", "where": "Skills Lab: Sensitive interviewing, and Ethics in ten situations", "src": "Mental Healthcare Act 2017", "d": "2026-12-18", "how": "Read against the text of the Act (a copy published by the NHSRC) for sections 4, 5, 14(4), 15(1), 22(1), 89(1)(a), 94(4), 95, 97, 99 and 115. One citation is left for a reviewer: the Case Studio cites sections 86 and 89 together for a supported admission."},
    {"t": "Tele MANAS on 14416, and 112 for emergencies", "where": "Front desk; the reasons for a missed question", "src": "Tele MANAS, Ministry of Health and Family Welfare", "d": "", "how": ""},
    {"t": "The District Residency Programme: its length and timing", "where": "My 36 Months; Posting guides", "src": "PGMER-2023", "d": "", "how": ""},
    {"t": "Dates for the thesis protocol, thesis submission and eligibility for the examination", "where": "My 36 Months", "src": "PGMER-2023 and your university", "d": "", "how": ""},
    {"t": "Durations in ICD-11 and DSM-5 quoted in the draft cases", "where": "Case Studio: A case that changes", "src": "ICD-11 clinical descriptions; DSM-5-TR", "d": "", "how": ""},
    {"t": "Provisions of the Mental Healthcare Act 2017 used in the paperwork tools", "where": "Duty room: Paperwork", "src": "Mental Healthcare Act 2017 and its rules", "d": "2026-12-18", "how": "Read against the text of the Act (a copy published by the NHSRC) for sections 4, 5, 14(4), 15(1), 22(1), 89(1)(a), 94(4), 95, 97, 99 and 115. One citation is left for a reviewer: the Case Studio cites sections 86 and 89 together for a supported admission."},
    {"t": "DNB protocol and thesis dates, for the three-year course and the two-year course after a diploma", "where": "My 36 Months: the plan, for DNB courses", "src": "NBEMS notices of November 2023, and of 2026", "d": "2026-12-23", "how": "Read in published reports of the notices found by web search, not in the notices themselves. The protocol date kept is the earlier one, from 2023, so that nothing is missed. On 23 December 2026 the NBEMS notice board listed a notice dated 2 July 2026 on timelines for thesis submission, thesis acceptance, eligibility and the maximum duration of the course; the notice itself could not be opened from here and has not been read. The notice board could not be opened again later that day. A reviewer reports a further NBEMS notice of 23 October 2026 on penalties for a late protocol or thesis; it has not been read here. From this version a worked-out DNB date that has passed is marked \"Confirm for your batch\" and never as overdue."},
    {"t": "The activities in Activities and exposure", "where": "My record: Activities", "src": "Chauhan VS and colleagues, Industrial Psychiatry Journal, 2022", "d": "2026-12-18", "how": "Read in full from PubMed Central on that day. 44 of the activities the paper calls vital, reworded and grouped by its sections."},
    {"t": "The CIWA-Ar scale, and why it is not used for a person with delirium", "where": "Seen today: alcohol withdrawal; the answer cards; Duty room: Rating scales", "src": "American Society of Addiction Medicine. Clinical practice guideline on alcohol withdrawal management. 2020", "d": "2026-12-23", "how": "Recommendations II.12 and VI.9 were read on the guideline's own pages. Recommendation I.6 (the scale measures severity and is not a diagnostic tool) was read on 23 December 2026 through an automated summary of the first part of the guideline, not on the page itself."},
    {"t": "Thiamine and glucose in alcohol withdrawal: which comes first", "where": "Seminar kit on alcohol use disorders and its answer card", "src": "American Society of Addiction Medicine. Clinical practice guideline on alcohol withdrawal management. 2020. Recommendation V.7", "d": "2026-12-23", "how": "Read on 23 December 2026 through an automated summary of the first part of the guideline, not on the page itself: thiamine and glucose may be given in either order or together. A teacher should check the page before relying on it."},
    {"t": "Confidentiality and discharge planning under the Mental Healthcare Act, 2017 (sections 23 and 98)", "where": "Practice toolkit: transfer, discharge, emergency and family meeting notes", "src": "Mental Healthcare Act, 2017, sections 23 and 98", "d": "2026-12-23", "how": "The section headings and the opening words of sections 23(1), 23(2)(a) and 98(3) were read in search-result extracts on 23 December 2026; India Code could not be opened that day. The pages name the sections and do not quote them. The full text is still to be read."},
    {"t": "A night on duty: what each call needs", "where": "Skills Lab: A night on duty", "src": "Standard teaching; no source was read for this exercise", "d": "2026-12-23", "how": "Written from standard teaching for a fictional night. It gives no doses. It has not been checked against a source or by a teacher."},
    {"t": "Searching only for what confirms a first diagnosis: the study behind Two interviews", "where": "Case Studio: Two interviews", "src": "Mendel R, Traut-Mattausch E, Jonas E, Leucht S, Kane JM, Maino K, Kissling W, Hamann J. Confirmation bias: why psychiatrists stick to wrong preliminary diagnoses. Psychol Med. 2011;41(12):2651-9. doi:10.1017/S0033291711000808", "d": "2026-12-24", "how": "The abstract was read in PubMed on 24 December 2026: an experimental task given to 75 psychiatrists and 75 medical students, in which a confirmatory search went with fewer correct diagnoses. The full paper was not read."},
    {"t": "The two papers named in Your first junior", "where": "Academics: Your first junior", "src": "Baroni A, Lunsford JR, Luckenbaugh DA, Towbin KE, Leibenluft E. Practitioner review: the assessment of bipolar disorder in children and adolescents. J Child Psychol Psychiatry. 2009;50(3):203-15. doi:10.1111/j.1469-7610.2008.01953.x. Bland JM, Altman DG. Comparisons against baseline within randomised groups are often used and can be highly misleading. Trials. 2011;12:264. doi:10.1186/1745-6215-12-264", "d": "2026-12-24", "how": "Named by the outside reviewer as background to two of the four exercises. Each record was found in PubMed on 24 December 2026 and its title, authors and journal match. Neither paper was read for this page."}
  ],
  credits: {
    teach: { a: "Dr Suhas Chandran, from his talk Teaching postgraduates how to teach, with the toolkit team" }
  }
};
