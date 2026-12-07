/* Department Without Walls: the one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.17',
  updated: '2026-12-07',
  /* When you change the version, change V at the top of sw.js and the ?v= on every page to match (see README). */

  /* Where error reports and suggestions go.
     email: an address that the toolkit team reads.
     form:  the link to an online form, if you prefer one.
     Leave both empty and the report opens as text to copy or share. */
  feedback: { email: '', form: '' },

  /* The monthly online clinic. Leave empty until IToP announces it.
     next: a date as YYYY-MM-DD. time: for example '7 pm to 8 pm'. link: the meeting link. contact: who to send a case to. */
  clinic: { next: '', time: '', link: '', contact: '' },

  /* Hold back what has not been reviewed.
     false: the 62 answer cards show their key points with a "Draft" label (use this while reviewers are reading them).
     true:  the key points stay hidden until 'cards' below has a reviewer. Set this to true before a public release
            if the cards have not been reviewed by then. */
  withhold: false,

  /* The line at the top of every page saying this is a draft for review.
     Set to false only for a release that reviewers have checked. */
  draft: true,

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
  /* Facts that go out of date, shown on the About page. d is the day each was last checked against its source (YYYY-MM-DD); leave it empty if it has not been checked since it was written. */
  facts: [
    {"t": "Leave, the weekly day off and working hours for postgraduate residents", "where": "Front desk: Leave and hours", "src": "NMC Post-Graduate Medical Education Regulations 2023, and the NMC answers to frequent questions (2024)", "d": "2026-12-07", "how": "Checked against published reports of the regulation and of the NMC answers, not against the Gazette text."},
    {"t": "The National Task Force recommendations on duty hours, and its survey figures", "where": "Front desk: Leave and hours; When the training is the hard part", "src": "Report of the National Task Force on Mental Health and Well-being of Medical Students, NMC, 2024", "d": "2026-12-07", "how": "Checked against published reports of the Task Force report."},
    {"t": "Two-year courses: the DNB that follows a diploma, and the DPM", "where": "My 36 Months: the note for two-year courses", "src": "NBEMS and NMC notices", "d": "2026-12-06", "how": ""},
    {"t": "Tele MANAS on 14416, and 112 for emergencies", "where": "Front desk; the reasons for a missed question", "src": "Tele MANAS, Ministry of Health and Family Welfare", "d": "", "how": ""},
    {"t": "The District Residency Programme: its length and timing", "where": "My 36 Months; Posting guides", "src": "PGMER-2023", "d": "", "how": ""},
    {"t": "Dates for the thesis protocol, thesis submission and eligibility for the examination", "where": "My 36 Months", "src": "PGMER-2023 and your university", "d": "", "how": ""},
    {"t": "Durations in ICD-11 and DSM-5 quoted in the draft cases", "where": "Case Studio: A case that changes", "src": "ICD-11 clinical descriptions; DSM-5-TR", "d": "", "how": ""},
    {"t": "Provisions of the Mental Healthcare Act 2017 used in the paperwork tools", "where": "Duty room: Paperwork", "src": "Mental Healthcare Act 2017 and its rules", "d": "", "how": ""}
  ],
  credits: {
    teach: { a: "Dr Suhas Chandran, from his talk Teaching postgraduates how to teach, with the toolkit team" }
  }
};
