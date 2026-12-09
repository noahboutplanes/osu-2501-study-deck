# 2501 Study Deck

A study site for OSU AVN 2501 (Commercial Pilot Stage I) flown in the Cessna 172S. It's one HTML file, so it works on GitHub Pages without a build step.

- **Flashcards**: spaced repetition with Leitner boxes. Cards come back after 0, 1, 3, 7, 14 and 30 days. Keys: Space shows the answer, 1/2/3 rate it.
- **Quiz**: 10 mixed questions per round, in multiple-choice, fill-in-the-blank and free-response formats. Free responses are scored against a checklist of key points.
- **Maneuvers**: chair-fly each procedure one step at a time, with its speeds and Private ACS tolerances.
- **Checks**: what each progress check, block test and stage check evaluates.

Progress is saved in your browser's localStorage, so it doesn't follow you to other devices.

**Sources:** OSU Flight Education Procedures Manual (Rev. 40), the Commercial TCO, the 2501 block test study guides, the Cessna 172S POH, the Private Pilot ACS (FAA-S-ACS-6C), 14 CFR, the AIM, the PHAK and the AFH.

This is a study aid only. Your instructor, the current OSU documents, the airplane's POH and the FAA publications are the authority.

## Editing content

All content lives in four arrays near the bottom of `index.html`: `CARDS`, `QUIZ`, `MAN` and `EVENTS`. Add a row to an array and the site picks it up automatically.
