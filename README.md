# OSU Flight Study Deck

A study site for OSU Flight Education courses. It's plain HTML and CSS plus an `img/` folder, so it runs on GitHub Pages with no build step.

**How it works:** open the site, pick your course, then pick what you're studying for (a block test, progress check or stage check). Everything opens straight into practice. Courses that aren't built yet show "In progress". AVN 2501 (Commercial Pilot Stage I, C172S) is ready now.

- **Flashcards**: spaced repetition with Leitner boxes. Cards come back after 0, 1, 3, 7, 14 and 30 days. Keys: Space shows the answer, 1/2/3 rate it.
- **Quiz**: mixed multiple-choice, fill-in-the-blank and free-response questions. Free responses are scored against a checklist of key points.
- **Maneuvers**: chair-fly each procedure one step at a time, with its speeds and Private ACS tolerances.
- **What's tested**: what each progress check, block test and stage check evaluates.
- **Practice area guide** (all courses): sectional, satellite and KOSU departure/arrival maps from OSU's materials, landmark cards with Google Earth 3D links, rules and frequencies, and a decision drill.

Progress is saved in your browser's localStorage, so it doesn't follow you to other devices.

**Sources:** OSU Flight Education Procedures Manual (Rev. 40), the Commercial TCO, the 2501 block test study guides, the OSU Practice Area ground lesson, the Cessna 172S POH, the Private Pilot ACS (FAA-S-ACS-6C), 14 CFR, the AIM, the PHAK and the AFH.

This is a study aid only. Your instructor, the current OSU documents, current charts, the airplane's POH and the FAA publications are the authority. Landmark positions marked "taken from OSU's map" should be confirmed on a current chart.

## Editing the look

`app.css` styles both pages. Colours, type sizes and spacing are named in `tokens.css`, with the dark-mode values at the bottom; `base.css` holds the shared defaults.

## Editing content

All content lives in arrays near the bottom of `index.html`:

- `COURSES` (set `ready:1` to open a course) and `TARGETS` (the checks you can study for in each course)
- `CARDS`, `QUIZ`, `MAN`, `EVENTS` (study content). Append new cards to the end of `CARDS` so saved progress stays matched.
- `MAPS`, `LMS`, `FREQ`, `RULES`, `DRILL` (practice area guide)

## Rare Air

`rare-air.html` is an aviation rare-answer trivia game: 5 flights of 7 "name one" prompts, rarer correct answers score more, and every prompt shows the full answer list with its FAA reference. Edit the `FLIGHTS` array to add prompts.
