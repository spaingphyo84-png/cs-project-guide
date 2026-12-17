# CS Project Guide

A friendly, frontend-only educational website that teaches Computer Science students how to think through and build a software project from start to finish.

Instead of throwing students into code, this guide walks through one concrete mini-project — a **Student Task & Study Tracker** — and explains the "why" behind every step, from idea to deployment.

## Features

- **Interactive step-by-step roadmap** — 5 stages (Idea & Thinking → Planning & Structure → Step-by-Step Coding → Testing & Debugging → Deployment), each with 2–3 focused sub-steps.
- **Code Explainer** — each lesson pairs pseudo-code and TypeScript/React snippets with plain-language explanations: *Why we write this*, *What happens when it runs*, and *What to remember*.
- **Project Checklist** — an interactive, persistent checklist students can use while building their own project.
- **Essential Glossary** — searchable key terms explained simply, with practical examples.
- **Bilingual (EN / MY)** — full English and Myanmar content with a friendly, mentor-like tone. Language choice is saved locally.
- **Light / Dark mode** — theme toggle that respects system preference and persists across visits.
- **Progress tracking** — lesson completion and checklist progress are saved in `localStorage` (no account needed).
- **Clean, responsive UI** — distraction-free learning layout designed for desktop and mobile.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (build tool)
- [Tailwind CSS v4](https://tailwindcss.com/) (styling, via `@tailwindcss/vite`)
- [React Router](https://reactrouter.com/) (client-side routing)
- [Lucide React](https://lucide.dev/) (icons)

All lesson content lives in typed data files under `src/data/` — no backend, no API calls.

## Project Structure

```text
src/
  components/
    layout/      # Navbar, Footer, Layout
    lesson/      # CodeExplainer, MentorTip
    roadmap/     # StageIcon
    ui/          # ProgressBar
  contexts/      # ThemeContext, LanguageContext, ProgressContext
  data/          # stages, checklist, glossary, mindset, UI strings
  hooks/         # useLocalStorage
  pages/         # Home, Roadmap, Lesson, Checklist, Glossary
  types/         # Shared content types
  utils/         # i18n helpers
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Install & run

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build    # Type-check and build for production (outputs to dist/)
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Content & Customization

- **Lessons/roadmap:** `src/data/stages.ts`
- **Checklist items:** `src/data/checklist.ts`
- **Glossary terms:** `src/data/glossary.ts`
- **UI labels:** `src/data/uiStrings.ts`

Each piece of user-facing text uses a `{ en, my }` localized string shape, making it easy to extend or adjust content.

## Deployment

This is a static site. After `npm run build`, deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, etc.).

## License

This project is provided for educational use.
