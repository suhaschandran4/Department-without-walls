/* Department Without Walls: the one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.8',
  updated: '2026-12-03',

  /* Where error reports and suggestions go.
     email: an address that the toolkit team reads.
     form:  the link to an online form, if you prefer one.
     Leave both empty and the report opens as text to copy or share. */
  feedback: { email: '', form: '' },

  /* The monthly online clinic. Leave empty until IToP announces it.
     next: a date as YYYY-MM-DD. time: for example '7 pm to 8 pm'. link: the meeting link. contact: who to send a case to. */
  clinic: { next: '', time: '', link: '', contact: '' },

  /* Who drafted and who reviewed each part.
     Anything not listed shows the team as the drafter and "Awaiting faculty review".
     Keys: a kit (s1 to s96, j1 to j33, c1 to c30, k1 to k18), a posting guide (post.gen, post.cap ...),
     a reasoning case (rc.r1 ...), the phenomenology lab (ph), an encounter loop (enc), A focused week (restart),
     Before your first (first), or a page (page.thesis.html ...).
     cards: the 62 answer cards. Once 'cards' has a reviewer, the "Draft key points" label under every card goes.
     Example:
     's82': { a: 'Dr A. Author, College', r: 'Dr R. Reviewer, College', d: '2027-01-15' } */
  team: "Toolkit team, Department of Psychiatry, St. John's Medical College",
  credits: {
  }
};
