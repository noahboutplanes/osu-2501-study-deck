# OSU Flight Study Deck

A study site for OSU Flight Education courses. It's plain HTML and CSS plus an `img/` folder, so it runs on GitHub Pages with no build step.

**How it works:** open the site, pick your course, then pick what you're studying for (a block test, progress check or stage check). Everything opens straight into practice. Courses are listed by code and short name (2101 Private Stage I, 2102 Private Stage II, 2501 Commercial Stage I, 3101 Instrument Rating, 4101 Commercial Stage II, 4102 Commercial Stage III, 4301 Commercial Multi-Engine) and all of those are ready. The CFI courses (5101, 5200, 5201) show "In progress".

- **Flashcards**: spaced repetition with Leitner boxes. Cards come back after 0, 1, 3, 7, 14 and 30 days. Keys: Space shows the answer, 1/2/3 rate it.
- **Quiz**: mixed multiple-choice, fill-in-the-blank and free-response questions. Free responses are scored against a checklist of key points.
- **Maneuvers**: chair-fly each procedure one step at a time, with its speeds and the ACS tolerances for that course (Private, Instrument or Commercial).
- **What's tested**: what each progress check, block test and stage check evaluates.
- **Practice area guide** (all courses): sectional, satellite and KOSU departure/arrival maps from OSU's materials, landmark cards with Google Earth 3D links, rules and frequencies, and a decision drill.

Progress is saved in your browser's localStorage, so it doesn't follow you to other devices.

**Sources:** OSU Flight Education Procedures Manual (Rev. 40), the AU26 course syllabi, the Commercial TCO, the block test study guides and ground lessons for each course, the OSU Multi Procedures sheet, the C172S and PA-44-180 POHs, the G1000NXi Pilot's Guide, the Private, Instrument and Commercial ACS, the OSU Practice Area ground lesson, the Cessna 172S POH, the Private Pilot ACS (FAA-S-ACS-6C), 14 CFR, the AIM, the PHAK and the AFH.

This is a study aid only. Your instructor, the current OSU documents, current charts, the airplane's POH and the FAA publications are the authority. Landmark positions marked "taken from OSU's map" should be confirmed on a current chart.

## Editing the look

`app.css` styles both pages. Colours, type sizes and spacing are named in `tokens.css`, with the dark-mode values at the bottom; `base.css` holds the shared defaults.

## Editing content

- **2501** content lives in arrays near the bottom of `index.html`: `TARGETS`, `CARDS`, `QUIZ`, `MAN`, `EVENTS`.
- **Every other course** has its own file in `courses/` (for example `courses/3101.js`) with `events`, `targets`, `cards`, `quiz` and `man`. `useMan` borrows maneuvers from the 2501 `MAN` list by name (same C172S procedures) and `manPatch` changes their tolerances, for example to Commercial ACS standards.
- `COURSES` in `index.html` holds each course's code, short name and official title. A course is "Ready" once a file for it is loaded.
- Append new cards to the end of a course's card list so saved progress stays matched.
- `MAPS`, `LMS`, `FREQ`, `RULES`, `DRILL` (practice area guide)

## Rare Air

`rare-air.html` is an aviation rare-answer trivia game: 5 flights of 7 "name one" prompts, rarer correct answers score more, and every prompt shows the full answer list with its FAA reference. Edit the `FLIGHTS` array to add prompts.
