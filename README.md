# Frontend Interview Lab

A personal practice app for mid-level and senior front-end interviews, with TypeScript as the main focus. It has 200 authored questions and exercises in 16 areas, eight short TypeScript lessons and spaced review. UI and content are available in Serbian and English.

This repository holds only the published static build. The source code is maintained privately.

**Live app:** https://danilo3110.github.io/frontend-interview-lab-app/

## Features

- **Question bank:** 200 questions and exercises in 16 areas: TypeScript, JavaScript, React, web foundations, libraries and data, quality and tools, senior and team lead topics, AI coding tools, Vite, CRA and react-scripts, Node.js, Express.js, Sass/SCSS, Less, UI libraries and Figma, and charts and maps. Search and filter by area, level (Foundations, Mid-level, Senior), format and practice status, and bookmark questions.
- **Three formats:** quizzes are checked automatically. Open exercises and interview questions use a rubric-based self-assessment. There is no AI grading.
- **TypeScript path:** eight micro-lessons, each with a mental model, a common trap, a link to the official docs and its own practice set.
- **Daily training:** a 20–30 minute plan that mixes due reviews, recall, new questions and one coding exercise. There is also a baseline check, an unaided test (up to 15 shuffled quiz questions, with explanations at the end) and senior interview practice.
- **Explanations:** why the right answer is right, why each wrong option is wrong, an example solution and an optional hint. A hint marks the attempt as assisted.
- **Progress and review scheduling:** coverage by area and recent sessions. Weak answers come back the next day; independent answers come back after 1, 3, 7, 14 and 30 days.
- **Backup:** export and import progress as JSON (up to 1.5 MB), or clear local progress.
- **PWA:** installable, with offline support after the first online visit, and light, dark or system theme.

## Tech stack

- React 19 and TypeScript, built with Vite
- React Router (hash-based routes, so direct links work on static hosting)
- React Intl for UI messages; question content is loaded per language
- Zod for content and data validation
- SCSS, self-hosted DM Sans and IBM Plex Mono fonts
- Vite PWA / Workbox service worker

## Install on iPhone

1. Open https://danilo3110.github.io/frontend-interview-lab-app/ in Safari.
2. Tap **Share → Add to Home Screen**. Turn on **Open as Web App** if it is shown, then tap **Add**.
3. Open the app from the icon. Offline mode works once the app has been opened online and its files have been cached.

## Data and privacy

- Progress, written answers and settings stay in the browser's `localStorage` under the key `frontend-interview-lab.v1`. Nothing is sent to a server or an AI service.
- There is no sync between devices. The browser and the installed app may keep separate storage, so use the JSON export and import to move progress.
- Clearing browser data can remove progress. Export a backup first.

## Repository contents

```
.
├── index.html              # app entry
├── assets/                 # hashed JS/CSS bundles, per-language content, fonts
├── icons/                  # PWA and Apple touch icons
├── manifest.webmanifest    # PWA manifest (scope: /frontend-interview-lab-app/)
├── sw.js, workbox-*.js     # generated service worker
├── sw-compat.js            # keeps the update message from the earlier edition working
└── .nojekyll               # tells GitHub Pages to serve files as-is
```

## Deployment

GitHub Pages serves the root of the `main` branch. Each release replaces the contents of this repository with a fresh production build (`dist/`) from the private source. The service worker and manifest are scoped to `/frontend-interview-lab-app/`, so they do not affect other pages on the same domain.

## License

No license has been specified; all rights reserved by the author.
