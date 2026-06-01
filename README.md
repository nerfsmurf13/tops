# TOPS — Texas Private Security Practice Exam

A self-contained study app for the **Texas Private Security exam**, built with plain HTML, CSS, and vanilla JavaScript. Questions are drawn directly from the *Texas Private Security Statutes & Rules (2023–2024 Edition)*.

No build step, no dependencies, no backend. Open `index.html` and study.

## Features

- **215+ practice questions** (True/False and multiple choice) covering statutes (Chapter 1702) and administrative rules (37 TAC Chapter 35): timelines, fees, insurance limits, renewals, penalties, disqualifying offenses, continuing education, training, firearms, exemptions, and more.
- **Spaced-repetition weighting** — questions you miss appear more often; ones you master appear less. Progress is saved per device via `localStorage`.
- **Four study modes:**
  - **50-Question Mode** — a weighted set of 50, scored at the end with a missed-question review.
  - **Endless Mode** — keep going with a running score; stop anytime.
  - **Drill Weak Only** — only questions you've missed or haven't mastered.
  - **Exam Simulator** — timed, real-test feel. Configurable length (25–100) and time limit (up to 90 min). No answers shown until the end, skipped questions count against you, **PASS/FAIL at 70%**, plus a full answer review.
- **Per-topic mastery dashboard** and keyboard shortcuts (T/F, A–D or 1–4 to answer; Enter/→ for next).

## Run locally

Just open the file:

```
start index.html
```

Or serve it (any static server works):

```
npx serve .
```

## Deploy to Netlify

This repo is Netlify-ready (see `netlify.toml`). It's a static site — **no build command**, publish directory is the repo root.

- **Drag-and-drop:** zip the folder (or drag it) onto <https://app.netlify.com/drop>.
- **Git-based:** connect the GitHub repo in Netlify. Settings are auto-detected from `netlify.toml`:
  - Build command: *(none)*
  - Publish directory: `.`

## Project structure

```
index.html        # markup + screens (home / quiz / results)
style.css         # dark, exam-style UI
app.js            # quiz engine, spaced-repetition, exam simulator
questions.js      # the question bank
netlify.toml      # deploy config
```

Questions are sourced from the *Texas Private Security Statutes & Rules (2023–2024 Edition)*, a public DPS publication (not included in this repo).

## Disclaimer

Unofficial study aid. Not affiliated with or endorsed by the Texas Department of Public Safety. Always verify against the current official statutes and rules. The included PDF is a public DPS publication provided for reference.
