# Department Without Walls

A psychiatry residency toolkit for MD, DNB and DPM residents: an initiative of the Department of Psychiatry, St. John's Medical College, Bengaluru, and the Indian Teachers of Psychiatry (IToP). The version is given in config.js and on the About page.

Case Studio, the psychotherapy log, the planner and the session formats follow the IPS and IToP consensus documents on the psychiatry history and diagnostic formulation, the mental state examination, psychotherapy training and faculty mentorship, and the IPS Task Force guidelines for PG training (2013). Sources are listed on the About page.

## What is in it

| File | Tool |
| --- | --- |
| index.html | Home: the front desk (What did you see today?), the Today dashboard, the nine-room floor plan, a quick start, the IToP programme and reading shelf |
| labs.html | Skills Lab: clinical judgment cases in parts, hard conversations, therapy micro-skills, a ward morning, one patient over a year, prescribing reasoning, research in miniature (a practice dataset with planted errors) and language and culture. All fictional |
| seen.html | Seen today: a five-minute learning loop for 62 common presentations with Support, Core and Challenge views; a two-question debrief; a log of what has and has not been seen; A focused week (nine one-week plans); Before your first (twelve rehearsals) |
| planner.html | My 36 Months: every residency deadline worked back from the exam, busy-week warnings, plans for the weeks ahead (first 90 days, from today, final 100 days, next sitting) and the training map |
| thesis.html | Thesis Navigator: stages, feasibility check, sample size, protocol builder with Word export, ethics checklist, recruitment tracker, test chooser, thesis to paper, Thesis Clinic form |
| academics.html | Seminar in a Box: a 36-month academic calendar with 96 seminar kits, 33 journal clubs, 30 case conference guides and 18 skills sessions; session plans including grand rounds; a presentation countdown |
| start.html | One address for both editions: "I am a resident" and "I am a teacher". Share this link when the reader could be either (0.17) |
| cases.html | Case Studio: case record, formulation, presentations and on-call, long-case timer, viva practice, mock exam rubric, psychotherapy log; A case that changes (0.16) |
| atlas.html | Past Paper Atlas: question bank tagged to the 53 NMC topics, charts, mock papers, answer-writing practice with an answer notebook, CSV import and export; My cards, question cards the resident writes, spaced over five boxes (0.13); Mistake notebook (0.16) |
| postings.html | Posting guides: what to see, do and finish in each of 13 postings, with tick lists and a plan B when a college lacks the posting |
| practice.html | Practice toolkit (the duty room): twelve note templates, one fictional case written four ways, describing what you saw, a call and a referral builder, a clinical timeline, letters, and a list of every template |
| record.html | My record: a quarterly summary sorted by the NMC appraisal areas, the syllabus map, an activity log and a residency portfolio in one Word file |
| common.html | Common room (0.13): routines that residents and teachers share. What good supervision looks like, being observed three times a year, a checklist for the first 30 days, after a serious event, presenting a case for review, what went well, a case group, a first audit, a handbook for the next batch, AI and messaging groups, an open shelf; a learning goal that a teacher can send as a file, and feedback to your department (0.14) |
| review.html | Reviewer's route (0.13): a verdict and a comment for each section, five questions, and one Word file to send back |
| teachers.html | A signpost to the Faculty Edition (0.19). The old Faculty room is gone, and teachers.js with it: you can delete teachers.js from the web server |
| about.html | Safeguards, data backup, questions and sources |
| config.js | The one file to edit between releases: version, where error reports go, Open Clinic dates, and who drafted and reviewed each part |
| styles.css, core.js | Shared design and helpers |
| clinical.js | Viva cards, reasoning cases, phenomenology pairs and the list of clinical presentations (edit clinical content here) |
| shell.js | Floor plan menu, search, light and dark switch, syllabus tracker, spaced review. Since 0.20 also the bar at the foot of a phone, the list of sections, previous and next, recent places, Classroom view, Remind me, the offline mark and the Install button. That last part is shared with the Faculty Edition |
| forms.js, pdata.js | The forms engine shared with the Faculty Edition, and the Common room forms. Forms can be saved as a file and opened in the same form in the Faculty Edition |
| cards.js | My question cards |
| pins.js | The pin board and this week's goals (0.18) |
| chart.js | The fragmented chart: two fictional files (edit this clinical content here) (0.19) |
| more19.js | The one-line summary, thesis viva questions, the two-year plan, and the directory of rating scales (edit the scales and their terms of use here) (0.19) |
| abscount.js | The abstract counter, shared with the Faculty Edition (0.19) |
| health.js | Written by the build: the editor's health report on the reviewer's route (0.19) |
| exercises.js | The list of resident exercises a teacher can send, and the card on start.html that shows a set of them. The same file is in the Faculty Edition: keep the two copies the same (0.20) |
| ipsawards.js | The awards of the Indian Psychiatric Society: the list, the zonal awards and the day they were read. The same file is in the Faculty Edition. Check it against the Society's pages every year, and change the date in the file and in config.js (0.21) |
| shell.js, last part | What the papers say (0.22): the 65 references shown on the About page, the short notes placed beside sections, and three added blocks. Made by build/ev22.py from a list checked on 14 December 2026; the same in the Faculty Edition. Unreviewed: 16 papers were read in full and the rest are marked |
| shell.js, last part again | The exercises and private notes of 0.23 (Find the fault, Five sources, The interrupted hour, the thesis decision log), Ctrl and K for search, and a stricter check when a backup is restored. From build/drills.js; the same file serves the Faculty Edition. Fictional, unreviewed |
| shell.js, inside the search code | The spelling fallback of 0.24: when a search finds nothing, a misspelt word is swapped for the nearest word in the index, and the search says so. From build/sp24.py; no outside library. |
| styles.css, last lines | The fade between pages of 0.24, through the browser's own @view-transition rule, off for reduced motion. From build/sp24.py. |
| shell.js, the list named REAL_WORDS | Real words the spelling fallback must leave alone (caste, death, fraud and about 400 more). Made by build/guard24.py from three sources: the toolkit's own text, a short hand-written list of sensitive words (build/sens24.txt), and the commonest English words (SCOWL sizes 10 and 20, by Kevin Atkinson). The SCOWL notice sits in the comment above the list and must stay there. After any change to the search entries, run build/guard24.py with both local servers up, then build again. |
| core.js, one attribute | Every dialogue box takes its heading as its name (aria-labelledby), so a screen reader announces it. From 0.24. |
| draw.js | Case Studio: the genogram and the life chart (0.25). Roles and ages only: no names, initials or dates. From build/draw25.js. |
| fulltext.js | The words of every section, for the search of every word (0.25). Made by build/ft25.py, which opens every tab in a browser and records the text seen when the section opens. Text inside tools is not in it. Remake it whenever the text changes: build/post25.sh. |
| shell.js, the last part (from build/more25.js) | Added in 0.25: the search of every word and the marks on arrival (?find=), the abbreviation meanings (edit the list AB here, in the build copy), the tour, the Skip to the content button, the focus kept inside a dialogue box, and the names given to regions and headings for screen readers. In this edition it also gives a review stamp to every section whose own script draws none. |
| shell.js, the very last part (from build/more26.js) | Added in PG 0.26 and Faculty 0.18: changed since you last read it (the readh store, on the reader's own device only), the soft change between tabs, the Search shortcut (?search=1), Listen (the device's own voices only), the pocket cards in Case Studio (PG), and the how-to films (HOW, with HOWON filled in by build/p26.py; ?how= opens one). The prefetch rule in each page's head and the app's shortcuts in manifest.json come from build/p26.py. |
| film.mp4, film.jpg | The 45-second film (0.25 in the PG Edition, 0.17 in the Faculty Edition) and its cover picture. Made by launch/teaser in the build source (teaser.html filmed by render.py, then a 720 by 1280 copy). The website copy ends "Free for every psychiatry department", not the launch date. A card on the front door and the home page opens it in a dialogue box (shell.js, from build/more25.js); the offline worker never handles it (sw.js), so it streams from the server in pieces and is never kept on the device. build/film25.py copies the files in and places the card. |
| shell.js, the part from build/more27.js | Added in PG 0.27 and Faculty 0.19: a save that fails is said at once, with a button to save a backup; on the reader's own device the browser is asked to keep the site's data; About, Your data says how much room the work takes and can send the backup through the share sheet; a note inside the browsers of Instagram, Facebook and LinkedIn; ?present=1 shows clicks and the pointer to an audience; Show of phones (With your teachers); Ask for a two-minute card (Be observed), whose card pastes into Seen today with its next step; the department link (start.html#dept:..., made in the Faculty Edition), read on the resident's own device and applied only to what the resident ticks. Listen now marks the part being read. |
| shell.js, the last part (from build/more28.js) | Added in PG 0.28 and Faculty 0.20: the reason asked when a date does not apply, and whether it was confirmed; who sets each date, for whom, and when it was last checked (from the facts register); the planner named after the course's length; the self-reported line on every Word file, CSV log and printed page; the risk class on every review stamp, and, with withhold on, sections of the higher class held back; Seen today in the phone bar and a line for the day on the home page; Fit it to your training (stored under fit); the activities map (stored under exposure), from Chauhan et al. 2022; the reasoning sheet (nothing stored); Check the claim. Nothing is fetched from another website. |
| shell.js, the last part (from build/more29.js), and library.js | Added in PG 0.29 and Faculty 0.21: the shared library that both editions read, written to library.js from build/lib29.py (the same file in both sites), and the views drawn from it: the missing question and Test this plan in another setting (Case Studio, Reasoning sheet), One case, three years, three accounts of the same story, the examiner's other question, the identical patient (a teacher's QR code opens labs.html#judgment:tw=<case>-<a or b>), the journey of a recommendation, Come back to this (stored under comeback), kinds of experience (stored under kinds) and the applicability note (nothing stored). The contradictions, When treatment is not working and the day after are written into the pages. Nothing is fetched from another website. |
| shell.js, the last part (from build/p30.py), styles.css and the fonts folder | Added in PG 0.30 and Faculty 0.22: the second review's fixes (the sample size refuses an impossible loss, calls a study infeasible when the population is too small, and shows the number with complete data apart from the number to approach; a negative correlation works; the front desk keeps to the topic asked about), the audit's corrections (one rule statement, Seen today in the menu, all four courses in the home quick start, the Seen today box no longer shares the search box's id), and the look of room and tool pages: Source Serif 4 for titles and Inter for text, the home page and the front door keeping Barlow. A section opened from a link lands with the room's section links in view. |
| planner.js, core.js, academics.js, thesis.js, practice.js, forms.js, sw.js and shell.js, the last part (from build/p31.py) | Added in PG 0.31 and Faculty 0.23, from the 71-page review of the live sites: a date typed into My 36 Months is kept on the first save, dates in an impossible order are refused with the reason beside the field, and each date says whether it was typed, came from the department's link or was worked out as a draft; a two-year course has a 24-month calendar file and seminar calendar and no District Residency unless one is set; a department's link is checked again when it is opened and carries the day it was made; a draft form never keeps what looks like an identifier, a fictional example marks everything made from it and an empty form makes no dated record; the sample size population is a whole number or blank and its paragraph in the protocol is replaced, not repeated; search has more of the words people type, help first when a search is about someone's safety, and a room's filter falls back to the whole edition; the offline worker writes down any file it could not keep. Tests: qa/v31.py. |
| index.html, about.html, start.html, config.js, shell.js, styles.css and the foot of every page (from build/p32.py) | Added in PG 0.32 and Faculty 0.24, on the author's decisions of 20 December 2026: the home page opens with six first tasks above the film and the tour; Report an error opens an email to the address in config.js and copies the report; About names the reviewers so far; and the line that called the toolkit a draft for review is off (draft: false), with the same words taken out of footers, prints and saved files. The foot of every page now says that the toolkit is for learning and planning, not for decisions about a patient. Notes on single pieces of content that said "an unreviewed draft" say "not yet checked by a teacher". The review stamps are unchanged. |
| core.js, shell.js, review.js, sw.js, planner.js, cases.js, labs.js, academics.js, record.js, curriculum.js, more19.js, practice.html, styles.css and the head of every page (from build/p33.py, build/q33.py and build/x33.py) | Added in PG 0.33 and Faculty 0.25, from the second and third outside reviews of 21 December 2026; each fault was reproduced on 0.32 first (qa/v33.py, run with OLD=1 against a copy of the old build). A box that holds what looks like a hospital or ID number keeps nothing of it: core.js watches every free-text box, takes back what was written since the cursor last stood after a non-digit, and stops Word, copy and print until the number is gone. While a box holds such a number, a line in the page's header (idBar in core.js) says that nothing on the page is being kept, names the tab that holds the box and goes to it; a refused copy or file says the same. Boxes that must take long numbers are exempt by id (IDOK in core.js) or by the attribute data-idok. The pattern itself is the same in every file that has one: change it in build/p33.py (IDS_NEW), never in one file. The answer to the device question is re-read before every write, and a marker (dww_asked) records that the question was answered, so old work alone cannot switch saving back on. A restore writes each part, reads it back, and undoes everything if one fails. The offline worker answers a missing script or style sheet with status 504, never with the home page, and a short script in the head of every page names a script that did not arrive. The support pages are one list (PRIVATE in shell.js) that Continue, recent pages and read-dates all obey. Answer choices are shuffled by D.mix; build/q33.py rewrote the options so that the keyed answer is the longest in at most 40 per cent of a set, and the build stops if that is no longer true. New teaching content, none of it checked by a teacher: The missing sentence (practice.html, One case, four notes; its four role sheets are built in more19.js and printed through D.printSheet), and nine ten-minute inserts kept with the seminar data at the end of curriculum.js (inserts: host seminar, the later seminar it draws on, what to do, what to listen for). The syllabus map never counts an insert. With withhold set to true in config.js the inserts are not shown. |
| CITATION.cff | Added in 0.27. The citation of this version, for the repository's Cite this repository box. Not in the offline copy. |
| sechash.js | Added in 0.26 (Faculty 0.18). A fingerprint of the text of each section, made by build/ft25.py when the site is built (each section opened on its own, with the clock stopped and the random numbers fixed). The same fingerprint is in each section's data-h attribute. A reader's own device keeps the fingerprint of each section when it is read; when a later version changes the text, the section, its tab and the home page say so. Nothing is sent anywhere. |
| howdates.mp4, howgeno.mp4, howbackup.mp4 and their .jpg covers | Added in 0.26. Short how-to films (16 to 20 seconds, silent): setting your dates, drawing a genogram, keeping a backup. Filmed again for 0.32, from the pages as they now look; the 45-second film (film.mp4) had its sixth scene made again for 0.32, without the words "It is a draft". Filmed from the toolkit itself on a phone-sized screen with made-up entries, by launch/howfilms/make.py in the build source. A link sits in the part of the page each one shows, and the tour offers two of them; each has a text version in its dialogue box. Like film.mp4, the offline worker never stores them. |
| Text fixes of 0.25 | After a fresh reading of every section on 18 December 2026, the corrections are kept as before-and-after blocks in build/fix25.txt and applied by build/fix25.py at the end of the build. The build stops if a block no longer matches. No teacher has checked these corrections. |
| every page, a small script in the head | Keeps an interrupted fade (a second tap while one page is giving way to the next) from being logged as an error by the browser. From build/sp24.py. |
| qr.js | Draws the QR code in Classroom view. qrcode-generator by Kazuhiko Arase, MIT licence: keep its notice with the file (0.20) |
| extras.js | The unit phrasebook, five questions for the batch group, reading aloud, Hear yourself, and Play the patient (edit the scripts here) (0.17) |
| mistakes.js | The mistake notebook: the reasons tapped after missed questions, shown back to the resident (0.16) |
| mutate.js | A case that changes: four fictional cases and the facts to change (edit this clinical content here) (0.16) |
| review.js, reviewmap.js | The reviewer's route and its list of rooms and sections |
| learn.js | Why a question was missed, Support and Challenge views, focused-week plans, a heavy week and the private early signals |
| catchup.js, thesis2.js, cases2.js, postings.js, record.js, teachers.js, seen.js | Plans and the college profile; design chooser and Troubleshooting; reasoning cases, phenomenology lab and therapy formulations; posting guides; My record; the teachers' page; Seen today, feedback and the meeting sheet; the practice toolkit (practice.js) |
| manifest.json, sw.js, icon-192.png, icon-512.png | Lets the site be added to a phone's home screen and used offline |
| stjohns.png, itop.png | The St. John's Medical College and IToP logos, shown on every page |
| fonts (a folder) | Three typefaces, each with its licence (all three under the SIL Open Font License 1.1): Barlow (six files, the home page and the front door), Source Serif 4 (two files, titles of room pages) and Inter (four files, text of room pages). Upload the folder as it is. The site then asks no other server for anything |
| curriculum.js | The calendar and all session kits (edit content here) |

New in 0.11: labs.js (the Skills Lab), guides.js (Teaching as a resident in the Seminar hall; Things nobody tells you and When the training is the hard part in Seen today; After residency in the Planning office) and passport.js (the competency passport in My record).

## Putting it online with GitHub Pages

1. Create a new public repository and upload every file in this folder, and the fonts folder inside it, keeping the names as they are.
2. In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick the main branch and the root folder, and save.
3. The site appears at https://your-user-name.github.io/repository-name/ after a minute or two.

## Data and privacy

There is no server and no login. Everything a resident types is stored in their own browser (localStorage) on that device. The About page has backup and restore.

No page loads anything from another website. Scripts, styles, the typeface and images all come from this folder, and this was checked page by page before release. Keep it that way: do not add analytics, web fonts from another server or embedded videos without saying so on the About page.

## Recording a review

Every kit, case and guide shows "Drafted by", "Reviewed by" and a date. Review is in two tiers. Parts that state clinical facts, rules or law, or that speak to a resident in difficulty, show "Not yet checked by a teacher" and are reviewed first. The rest, which is structure, shows "Awaiting faculty review". The 62 answer cards carry a "Draft key points" label wherever they appear, until a reviewer is recorded under the key cards. To record a reviewer, open config.js and add a line under credits, for example:

    's82': { a: 'Dr A. Author, College', r: 'Dr R. Reviewer, College', d: '2027-01-15' },

The keys are listed at the top of that file.

If the site is released more widely before the answer cards are reviewed, set withhold to true in config.js. The key points on the 62 cards then stay hidden, with a line saying why, until cards has a reviewer. Error reports open as an email to the address under feedback in the same file (the author's, since version 0.32) and are copied as well; change the address there when a shared one exists, or give an online form instead. To announce the Open Clinic, fill in clinic.

## Whose device

On a first visit the toolkit asks whether the device is the reader's own. If it is, their work is kept in that browser. If it is shared, or until they answer, their work lasts only until the tab closes. The setting can be changed under Your data on the About page.

## Editing content

Session kits live in curriculum.js. Each seminar has a month, a paper, NMC topic numbers, objectives, readings, discussion questions, viva questions and a practice question. Keep the structure and the tools will pick up changes.

## Using it as an app

On GitHub Pages the site can be installed: open it on a phone, open the browser menu and choose "Add to Home screen". It then works offline.

## Releasing a new version

GitHub Pages lets a browser keep each file for ten minutes. If the page and its scripts come from different releases in that window, some tools stop working. Each page therefore asks for its scripts and styles with the version in the link (for example core.js?v=0.10). For every release:

1. In config.js, change version and updated, and rewrite news: the one line shown on the home page to someone who used the earlier version.
2. In sw.js, change V on the second line to the same version.
3. In all twelve pages, replace ?v= and the old version with ?v= and the new one (a find and replace across the .html files).
4. Add a "What changed in version" entry on the About page, and list any corrected fact under Corrections there.
5. Upload every file. The two scripts that the search loads later take the version from config.js on their own.

## Before a wider release

- Remove the line `<meta name="robots" content="noindex">` from every page, so search engines can list the site.
- draft in config.js has been false since version 0.32 (20 December 2026, the author's decision while review continues), so no page carries the line that called the toolkit a draft. Each section's stamp still says whether a teacher has checked it: record reviewers under credits, and a section reads as reviewed only then. Setting draft to true brings the line back.
- If the answer cards are still unreviewed, set withhold to true in config.js.

## Who made this

Conceived, designed and built by Dr Suhas Chandran, Department of Psychiatry, St. John's Medical College, Bengaluru, with the help of Claude, an AI model made by Anthropic, which wrote the code and drafted much of the text under his direction. The toolkit itself contains no AI.
