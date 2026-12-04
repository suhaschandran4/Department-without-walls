/* Department Without Walls: the one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.11',
  updated: '2026-12-04',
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
  credits: {
    teach: { a: "Dr Suhas Chandran, from his talk Teaching postgraduates how to teach, with the toolkit team" }
  }
};
