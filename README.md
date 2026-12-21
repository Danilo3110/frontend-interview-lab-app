<div align="center">

<img src="./icons/icon-192.png" alt="Frontend Interview Lab icon" width="88" height="88">

# Frontend Interview Lab

**Learn. Explain. Apply.**

A practice app for mid-level and senior front-end and JavaScript full-stack interviews, with TypeScript as the main focus:
260 authored questions and exercises in 21 areas, eight short TypeScript lessons and spaced review,
in Serbian and English.

[**Open the app →**](https://danilo3110.github.io/frontend-interview-lab-app/)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?logo=pwa&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white)

</div>

![Today page with the daily plan](./.github/screenshots/today.png)

## Why it exists

Reading answers is easy; explaining them under pressure is not. The app asks first and explains after: you
answer without help, check yourself against a rubric, and the questions you got wrong come back until you can
answer them on your own. There is no account and no AI grading, and nothing leaves your browser.

## Features

- **Question bank** — 260 questions and exercises in 21 areas: TypeScript, JavaScript, React, web foundations,
  libraries and data, quality and tools, senior and team lead topics, AI coding tools, Vite, CRA and
  react-scripts, Node.js, Express.js, Sass/SCSS, Less, UI libraries and Figma, charts and maps, Next.js, SQL/PostgreSQL, Prisma ORM, Tailwind CSS and full-stack JavaScript. Search and
  filter by area, level (Foundations, Mid-level, Senior), format and practice status, and bookmark questions.
- **Three formats** — quizzes are checked automatically; open exercises and interview questions use a
  rubric-based self-assessment.
- **TypeScript path** — eight micro-lessons, each with a mental model, a common trap, a link to the official docs
  and its own practice set.
- **Daily training** — a 20–30 minute plan that mixes due reviews, recall, new questions and one coding exercise,
  plus a baseline check, an unaided test (up to 15 shuffled quiz questions) and senior interview practice.
- **Explanations** — why the right answer is right, why each wrong option is wrong, an example solution and an
  optional hint. A hint marks the attempt as assisted.
- **Progress and review** — coverage by area and recent sessions. Weak answers come back the next day; independent
  answers come back after 1, 3, 7, 14 and 30 days.
- **Backup** — export and import progress as JSON (up to 1.5 MB), or clear local progress.
- **PWA** — installable, works offline after the first visit, light, dark or system theme.

| A question with automatic checking | TypeScript path |
|---|---|
| ![Quiz question about React state](./.github/screenshots/question.png) | ![TypeScript micro-lessons](./.github/screenshots/typescript-path.png) |
| **Question bank in the dark theme** | **Progress** |
| ![Question bank with filters](./.github/screenshots/question-bank-dark.png) | ![Progress by area and recent sessions](./.github/screenshots/progress-dark.png) |

### On a phone

![Frontend Interview Lab on a phone: today, a question and the TypeScript path](./.github/screenshots/mobile.png)

## Install on iPhone

1. Open https://danilo3110.github.io/frontend-interview-lab-app/ in Safari.
2. Tap **Share → Add to Home Screen**. Turn on **Open as Web App** if it is shown, then tap **Add**.
3. Open the app from the icon. Offline mode works once the app has been opened online and its files have been
   cached.

## Data and privacy

- Progress, written answers and settings stay in the browser's `localStorage` under the key
  `frontend-interview-lab.v1`. Nothing is sent to a server or an AI service.
- There is no sync between devices. The browser and the installed app may keep separate storage, so use the JSON
  export and import to move progress.
- Clearing browser data can remove progress. Export a backup first.

## Built with

- React 19 and TypeScript, built with Vite
- React Router (hash-based routes, so direct links work on static hosting)
- React Intl for UI messages; question content is loaded per language
- Zod for content and data validation
- SCSS, self-hosted DM Sans and IBM Plex Mono fonts
- Vite PWA / Workbox service worker

## About this repository

This repository holds only the published static build that GitHub Pages serves. The source code is maintained
privately.

```
.
├── index.html              # app entry
├── assets/                 # hashed JS/CSS bundles, per-language content, fonts
├── icons/                  # PWA and Apple touch icons
├── manifest.webmanifest    # PWA manifest (scope: /frontend-interview-lab-app/)
├── sw.js, workbox-*.js     # generated service worker
├── sw-compat.js            # keeps the update message from the earlier edition working
├── .github/screenshots/    # images used in this README
└── .nojekyll               # tells GitHub Pages to serve files as-is
```

The service worker and manifest are scoped to `/frontend-interview-lab-app/`, so they do not affect other
pages on the same domain.

## License

No license has been specified; all rights reserved by the author.
