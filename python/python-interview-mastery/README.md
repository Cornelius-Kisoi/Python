# 🐍 Python Interview Mastery

**Master the Top 100 Python Interview Questions** — a fully client-side, offline-capable SPA that teaches Python from beginner to advanced through detailed lessons, interactive coding, quizzes, and real-world projects.

![Status](https://img.shields.io/badge/status-production--ready-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Python](https://img.shields.io/badge/python-3.x-yellow)
![No backend required](https://img.shields.io/badge/backend-none-lightgrey)

---

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Usage Guide](#-usage-guide)
- [Quiz System](#-quiz-system)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Data Persistence](#-data-persistence)
- [Customization](#-customization)
- [Browser Support](#-browser-support)
- [Roadmap](#-roadmap)
- [License](#-license)

---

## ✨ Features

### Core Learning
- **100 comprehensive lessons** covering the full Python ecosystem:
  - **Fundamentals (1–20)** — variables, types, strings, operators, control flow
  - **Functions, OOP & Modules (21–40)** — functions, classes, inheritance, decorators
  - **Data Structures & File Handling (41–60)** — lists, dicts, sets, file I/O, JSON, exceptions
  - **Advanced Python & Libraries (61–80)** — async, threading, memory, regex, testing
  - **Interview, Performance & Modern Python (81–100)** — GIL, profiling, type hints, pattern matching
- Each lesson includes: definition, interview context, key points, deep explanation, syntax, interactive examples, expected output, visual diagrams, real project examples, interview answers, common mistakes, best practices, performance tips, practice questions, and coding challenges.

### Interactive Python Playground
- Write and execute real Python code **in the browser** using **Pyodide** (WebAssembly).
- Graceful fallback to a built-in simulator when offline.
- Run, reset, and copy buttons, plus tab-key support for indentation.
- Pre-loaded sample programs (Hello World, decorator demo, OOP demo).

### Quiz System (3 modes)
1. **Quick Quiz** — 10 random questions generated from lessons (multiple choice, true/false).
2. **Deep Quiz** — 60+ hand-crafted interview questions testing real understanding:
   - Filter **by topic** (gotchas, decorators, generators, OOP internals, GIL, async, etc.)
   - Filter **by difficulty** (easy / medium / hard)
   - **Review All** mode with 20 questions
3. **All-Visible Mode** — every question shown on one page; submit once and get instant grading with a full answer review.

### Progress Tracking
- Lesson completion status with animated progress bar
- **Study streaks** (day-to-day activity tracking)
- **Study time** tracking (session-based)
- Quiz score history and best scores
- Bookmarks & recently-viewed history
- **Export progress** as JSON

### Gamification
- **18 achievements/badges** — first lesson, 10/25/50/75/100 lessons, perfect quiz, streaks, bookmarks, study hours, daily challenges, and more.
- **Confetti celebration** when achievements unlock.
- **Daily Challenge** — 5 seeded questions that change each day (identical for all users on a given date).

### Study Tools
- **Statistics dashboard** — SVG ring progress, metric grid, quiz score trend chart.
- **Per-lesson notes** — save notes to any lesson (Ctrl+S), view all on a Notes page.
- **Search** with debounce, keyword highlighting, and Ctrl+K shortcut.
- **Dark/Light themes** — toggleable, persisted.

### UX / Styling
- Fully responsive — desktop sidebar, mobile bottom nav bar.
- Back-to-top button, scroll-reveal animations, toast notifications.
- Skeleton loading screen, smooth route transitions.
- Accessible — keyboard navigation, ARIA labels, focus-visible outlines.
- Print-friendly lesson pages.

---

## 📁 Project Structure

```
python-interview-mastery/
├── index.html                  # Single-page entry point
├── assets/
│   ├── css/
│   │   └── style.css           # All styles + design tokens (dark/light)
│   └── js/
│       ├── data.js             # All 100 lessons (generated dataset)
│       ├── progress.js         # Progress, streaks, quiz scores, sessions
│       ├── search.js           # Debounced search + highlighting
│       ├── questions.js        # 60+ hand-crafted deep interview questions
│       ├── quiz.js             # Quiz engine (3 modes + visible review)
│       ├── playground.js       # Pyodide Python runner + fallback simulator
│       ├── achievements.js     # Badge definitions + confetti celebration
│       ├── notes.js            # Per-lesson notes (localStorage)
│       ├── daily.js            # Seeded daily challenge generator
│       ├── stats.js            # Statistics dashboard rendering
│       └── app.js              # Router, rendering, navigation, init
├── components/                 # (reserved for reusable UI components)
├── content/                    # (reserved for additional content)
├── data/                       # (reserved for datasets)
└── pages/                      # (reserved for additional pages)
```

---

## 🚀 Quick Start

No build step, no dependencies to install — this is a **pure static site**.

### Option 1: Open directly
Double-click `index.html` or drag it into a browser.

### Option 2: Local server (recommended)
Some features (clipboard copy, service workers) work best over `http://`.

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

### Option 3: Deploy anywhere
Because everything is static, you can host it on any static host:
- **GitHub Pages**
- **Netlify / Vercel**
- **Azure Static Web Apps**
- S3, CloudFront, or any CDN

**External CDN dependencies** (fetched at runtime):
| Resource | Purpose |
|----------|---------|
| Font Awesome 6.5.1 | Icons |
| Prism.js 1.29.0 | Code syntax highlighting |
| Pyodide v0.26.2 | In-browser Python interpreter |

---

## 📖 Usage Guide

### Navigation
- **Sidebar** (desktop) — progress bar, category navigation, quick actions.
- **Bottom nav** (mobile) — Home, Daily, Stats, Quiz, Notes.
- **Top bar** — sidebar toggle, Deep Quiz, Quick Quiz, Playground.
- **Footer** — Home / About / Projects links.

### Learning Flow
1. Start at **Lesson 1** (or jump to any category in the sidebar).
2. Read the lesson; expand code examples; use the **playground** to experiment.
3. Click **Mark Complete** when done — progress bar updates instantly.
4. Take the lesson **Quiz** and the **Deep Quiz** to solidify knowledge.
5. Save important takeaways in the lesson **Notes** section.

---

## 🧠 Quiz System

### Quick Quiz (`Q`)
- 10 questions drawn randomly from all lessons.
- Types: multiple choice, true/false.
- Instant feedback with explanation; full answer review at the end.

### Deep Quiz (`Z`)
Opens the **Deep Quiz landing page** with 60+ real interview questions.

- **By Topic** — 13 topics: gotchas, decorators, functions, generators, iterators, OOP, data structures, advanced Python, modern Python, performance, concurrency, exceptions, built-ins, I/O, testing, modules, typing, internals, collections, regex, networking.
- **By Difficulty** — Easy / Medium / Hard.
- **Review All** — 20 random questions across every topic.

Deep quizzes use **All-Visible mode**: all questions are shown on one page, you pick answers, then click **Submit Answers**. You get an immediate score plus a color-coded review (green = correct, red = your wrong pick, explanations for missed questions).

### Daily Challenge (`D`)
- 5 seeded questions that are the **same for everyone on a given day**.
- Marked complete once finished; resets tomorrow.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Q` | Quick random quiz |
| `Z` | Deep Python quiz |
| `H` | Home |
| `B` | Bookmarks |
| `S` | Statistics |
| `A` | Achievements |
| `D` | Daily challenge |
| `N` | Notes |
| `Ctrl+K` | Focus search |
| `Esc` | Close sidebar |

*(Shortcuts are ignored while typing in inputs/textareas.)*

---

## 💾 Data Persistence

All data lives in **`localStorage`** under these keys:

| Key | Contents |
|-----|----------|
| `pim_progress` | Completed lessons, quiz scores, bookmarks, recently viewed, streak, study time, daily challenge count |
| `pim_notes` | Per-lesson notes |
| `pim_achievements` | Unlocked badge IDs |
| `pim_daily` | Daily challenge completion dates |
| `pim_theme` | `dark` / `light` |

**Backup / restore:** Use the **Export Progress** button in the sidebar (downloads a JSON file). Data can be re-imported by replacing the `pim_progress` entry in DevTools → Application → Local Storage.

---

## 🎨 Customization

### Theme
The design system uses CSS custom properties in `assets/css/style.css` (`:root` for dark, `[data-theme="light"]` for light). Change the accent color by editing `--accent`, `--accent-light`, and `--accent-dark`:

```css
:root {
    --accent: #f59e0b;        /* amber */
    --accent-light: #fbbf24;
    --accent-dark: #d97706;
}
```

### Content
- **Lessons** live in `assets/js/data.js` (`const defs = [...]`). Each entry maps to one lesson object with fields like `n` (number), `t` (title), `c` (category), `d` (definition), `sy` (syntax), `ex` (examples), `cc` (coding challenges), etc.
- **Deep quiz questions** live in `assets/js/questions.js` (`DeepQuestions._all`). Each question is `{ id, type, difficulty, topic, question, options, correct, explanation }`.
- **Achievements** live in `assets/js/achievements.js` (`Achievements._definitions`). Add a badge by adding an entry with a `check(d)` predicate.
- **Projects** are defined inline in `app.js` → `renderProjects()`.

### Categories
Each category maps to lesson ranges and an icon in `app.js` (`getCategoryTitle`) and `index.html` (sidebar nav).

---

## 🌐 Browser Support

- **Modern browsers** (Chrome, Edge, Firefox, Safari) — full features.
- **Python execution** requires WebAssembly support (Chrome 69+, Firefox 67+, Safari 12.1+, Edge 79+). Without it, the playground falls back to a limited simulator.
- Works offline after the first load for all core learning features (localStorage-backed); Pyodide needs network on first run.

---

## 🗺️ Roadmap

- [ ] Progress **import** (restore from exported JSON in-app)
- [ ] Flashcard / spaced-repetition review mode
- [ ] Custom note export (Markdown/PDF)
- [ ] Progress syncing via cloud storage
- [ ] Offline PWA with service worker caching
- [ ] Additional deep-question topics (e.g., data science, async internals)

---

## 📄 License

MIT — free to use, modify, and distribute for learning or commercial purposes.

---

<p align="center">Built with ❤️ for Python developers preparing for their next interview.</p>
