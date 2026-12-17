# PROJECT_SPEC.md — CS Project Guide (Educational Website)

## 1. Overview
**Product name (working):** CS Project Guide  
**Type:** Frontend-only educational website (no backend)  
**Audience:** Computer Science students (beginners to early intermediate) who feel overwhelmed starting software projects.  
**Core promise:** Show that building a project is not overly difficult when you follow clear, small steps.

### Goal
Teach students how to **think through and build a software project from start to finish** using one concrete, relatable mini-project: **"Student Task & Study Tracker"** (a simple app to track study tasks, deadlines, and completion).

### Teaching approach
- Explain **"why"** before "how".
- Each lesson includes: goal, key concepts, pseudo-code (thinking), real code (TypeScript/React), and a plain-language breakdown of **"Why we write this"** and **"What happens when it runs"**.
- Focus on transferable thinking, not on teaching many languages.
- Friendly, encouraging, mentor-like tone (especially in Myanmar). Not overly academic.

### Non-goals (v1)
- No user accounts, no database, no server-side APIs.
- No full production-grade task app; code is illustrative and scoped to learning.
- No heavy gamification (keep it calm and focused).

## 2. Target Users & Personas
1. **First-time builder (Year 1-2 CS):** Knows basic programming but doesn't know how to start a project.
2. **Stuck student:** Has tried tutorials but can't connect pieces into a real project.
3. **Myanmar-speaking student:** Prefers learning in Myanmar with English terms available.

## 3. Tech Stack
- **Framework:** React 18 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS (v4) with CSS variables for theming
- **Icons:** Lucide React
- **Routing:** React Router (client-side)
- **State (lightweight):** React Context for language + theme; localStorage for persistence (theme, language, checklist progress)
- **Content:** Structured TypeScript/JSON data files under `src/data/` (easy to maintain and extend)
- **Deployment:** Static build (Vite) deployable to Vercel/Netlify/GitHub Pages

## 4. Information Architecture & Pages

### 4.1 Global Layout
- **Top navigation:** Logo/name, links (Home, Roadmap, Checklist, Glossary), Language toggle (EN/MY), Theme toggle (Light/Dark).
- **Responsive:** Mobile-first; collapsible nav on small screens.
- **Footer:** Short encouraging note + "Built for CS students".

### 4.2 Pages (Must-have)

#### A. Home (Overview & Mindset) — `/`
Purpose: welcome students, reduce fear, set the right mindset.
Sections:
- **Hero:** "Building a project is a skill you can learn, step by step." + CTA to start roadmap.
- **The mini-project:** Introduce "Student Task & Study Tracker" (what we'll build and why it's relatable).
- **How this guide works:** 5-stage roadmap preview cards.
- **Essential Mindset for CS Students:** 4-6 mindset cards (e.g., start small, read errors calmly, build-then-improve, ask "why").
- **"What you'll be able to do"** outcomes list.

#### B. Interactive Roadmap (Lessons) — `/roadmap` and `/roadmap/:stageId/:stepId`
Purpose: the core learning experience.
- **Roadmap overview (`/roadmap`):** vertical/stepped interactive timeline of 5 stages. Shows progress (based on visited/completed steps stored locally). Each stage expands to reveal sub-steps.
- **Lesson view (`/roadmap/:stageId/:stepId`):** 
  - Breadcrumb + stage/step indicator.
  - Lesson header (title, estimated read time, goal).
  - **"Why this matters"** block.
  - **Thinking first (Pseudo-code / Plan):** simple pseudo-code or structured thinking block.
  - **Code Explainer** section (see §5).
  - **"What to remember"** key takeaways (bulleted checklist).
  - **Common mistakes / mentor tip.**
  - Prev/Next navigation + "Mark step as done" button.

#### C. Project Checklist — `/checklist`
Purpose: an interactive tracker students can use while building their own project.
- Grouped by the 5 stages.
- Checkbox items (persisted in localStorage).
- Progress bar (overall %).
- Friendly micro-copy ("Small progress is still progress").
- Reset button (with confirm).

#### D. Essential Glossary — `/glossary`
Purpose: demystify key terms.
- Search/filter input.
- List of term cards: Term (EN) / Term (MY, where helpful), simple definition, "why it matters", small example.
- Terms referenced in lessons link here (anchor or filter).

## 5. Core Feature: "Code Explainer" Component
Used inside lesson pages. For each concept/snippet:
- **Left/top:** code block (pseudo-code OR TypeScript/React) with language label.
- **Right/bottom (or stacked on mobile):** plain-language explanation panels:
  - **"Why we write this"** (intent)
  - **"What happens when it runs"** (behavior, step-by-step)
  - **"What to remember"** (1-3 key points)
- Supports toggling between **Pseudo-code** and **TypeScript/React** when both exist for a step.
- Clean styling (subtle syntax highlighting via simple CSS classes or a lightweight approach; no heavy dependency required).
- Copy-friendly, readable font, horizontal scroll on small screens.

## 6. Content Structure (Data Model)

Content lives in `src/data/` as typed TS modules (easy to maintain, no runtime fetch needed).

```ts
type Lang = 'en' | 'my';
type LocalizedString = { en: string; my: string };

interface CodeSnippet {
  id: string;
  language: 'pseudo' | 'tsx' | 'ts';
  label: LocalizedString;        // e.g., "Pseudo-code" / "React + TypeScript"
  code: string;
  why: LocalizedString;
  whatHappens: LocalizedString;
  remember: LocalizedString[];    // bullet points
}

interface LessonStep {
  id: string;
  title: LocalizedString;
  goal: LocalizedString;
  whyItMatters: LocalizedString;
  estimatedMinutes: number;
  thinking: LocalizedString;      // short intro to the thinking/pseudo step
  snippets: CodeSnippet[];        // pseudo first, then real code
  takeaways: LocalizedString[];
  mentorTip: LocalizedString;
}

interface Stage {
  id: string;                     // idea, planning, coding, testing, deployment
  order: number;
  title: LocalizedString;
  description: LocalizedString;
  icon: string;                   // lucide icon name key
  steps: LessonStep[];            // 2-3 per stage
}

interface ChecklistItem {
  id: string;
  stageId: string;
  text: LocalizedString;
}

interface GlossaryTerm {
  id: string;
  term: LocalizedString;
  definition: LocalizedString;
  whyItMatters: LocalizedString;
  example: LocalizedString;
}
```

## 7. Lesson Content Outline (Concrete Mini-Project: Student Task & Study Tracker)

The mini-project built across lessons: a small web app where a student can add study tasks, mark them done, and see progress. (Data stored in component state / localStorage in the example; no backend.)

### Stage 1 — Idea & Thinking (from "I want to build something" to a clear idea)
1. **Find a real problem** — Identify a personal pain (forgetting study tasks). Define the user (you) and the problem.
   - Pseudo: problem statement template. Code: a simple `types` definition showing how we describe a Task in words-to-data.
2. **Define the MVP** — What the smallest useful version does (add task, list tasks, mark done). What we will NOT build yet.
   - Pseudo: feature list (must-have vs later). Code: a `Task` TypeScript interface.
3. **Imagine the user flow** — Step-by-step what the user does.
   - Pseudo: user flow steps. Code: a tiny React component skeleton showing the screen sections.

### Stage 2 — Planning & Structure (before writing real code)
1. **Break the project into pieces** — UI pieces (input, list, item, progress). 
   - Pseudo: component tree. Code: folder/component structure + empty component shells.
2. **Plan the data** — What data we keep and where it lives (state).
   - Pseudo: state shape. Code: `useState` with typed `Task[]` initial state.
3. **Plan the steps (roadmap for yourself)** — small commits/tasks.
   - Pseudo: ordered task list. Code: a simple checklist data structure rendered in React.

### Stage 3 — Step-by-Step Coding (build the MVP)
1. **Show the list (read/display)** — Render tasks from state.
   - Pseudo: "for each task, show it". Code: `map()` rendering a task list.
2. **Add a task (create)** — Controlled input + add handler.
   - Pseudo: when user submits, add to list. Code: form + `useState` for input + handler (immutable update).
3. **Mark done & track progress (update)** — Toggle completion, show progress count.
   - Pseudo: find task, flip done. Code: `map` update + derived progress value.

### Stage 4 — Testing & Debugging (make it reliable)
1. **Test like a user** — manual test cases (happy path).
   - Pseudo: test checklist. Code: small example of a pure function (`toggleTask`) we can reason about/test.
2. **Handle common mistakes** — empty input, duplicate-ish behavior, basic validation.
   - Pseudo: if input empty, show message. Code: guard clause + friendly error message in UI.
3. **Debug with confidence** — read errors, use console, isolate the problem.
   - Pseudo: debug steps. Code: example of a bug + fixed version (e.g., wrong state update) with explanation.

### Stage 5 — Deployment & Next Steps (share it)
1. **Prepare for sharing** — clean up, README, build.
   - Pseudo: release checklist. Code: `package.json` scripts (`build`, `preview`) explained.
2. **Deploy the frontend** — how static hosting works.
   - Pseudo: build -> upload -> URL. Code: mention of Vite build output (`dist`) + simple config note.
3. **Reflect & grow** — what to improve next (save to localStorage, filter, accessibility).
   - Pseudo: next-features list. Code: small `useEffect` + localStorage snippet (as a next step).

> Note: All lesson text, titles, explanations, takeaways, tips, UI labels, and glossary entries are provided in **both English (`en`) and Myanmar (`my`)**.

## 8. UI/UX Design Direction

### Vibe
Clean, modern, distraction-free learning platform (inspired by Linear/Notion docs) — but **warmer and more encouraging** for students. Not a plain template.

### Visual principles
- **Typography:** clear sans-serif (system/Inter), generous line-height for readability; comfortable max-width for lesson content (~720-800px).
- **Color:** calm neutral base + one friendly accent (e.g., teal/indigo) for progress/CTAs; soft surfaces. Distinct but gentle light/dark palettes.
- **Spacing:** airy, consistent scale.
- **Components:** rounded corners, subtle borders/shadows, clear focus states.
- **Progress & encouragement:** visible step progress, gentle completion states, supportive micro-copy.
- **Code blocks:** high-contrast, readable, labeled, with copy affordance.

### Light/Dark mode
- Implemented via `class` strategy on `<html>` (`dark` class).
- Tailwind theme tokens using CSS variables.
- Persisted in localStorage; respects system preference on first visit.
- Toggle in navbar (sun/moon icon).

### Language toggle (EN/MY)
- Global toggle in navbar (`EN | MY`).
- All UI labels and all lesson/glossary/checklist content switch language.
- Persisted in localStorage.
- Myanmar font stack: include a readable Myanmar-capable fallback (e.g., `Noto Sans Myanmar`, system fallback) applied when lang is `my` or globally safe.

### Accessibility & UX
- Semantic HTML, keyboard-navigable controls, visible focus rings.
- Sufficient color contrast in both themes.
- Buttons/checkboxes have labels.
- Responsive across mobile/tablet/desktop.

## 9. State & Persistence (localStorage keys)
- `cpg_theme`: `"light" | "dark"`
- `cpg_lang`: `"en" | "my"`
- `cpg_completed_steps`: string[] of step ids
- `cpg_checklist`: record of checklist item id -> boolean

## 10. Suggested Project Structure
```
src/
  components/
    layout/ (Navbar, Footer, Layout)
    ui/ (Button, Card, Badge, Toggle, ProgressBar, CodeBlock)
    lesson/ (CodeExplainer, StepNav, Takeaways, MentorTip)
    roadmap/ (StageCard, RoadmapTimeline)
  contexts/ (ThemeContext, LanguageContext)
  data/ (stages.ts, checklist.ts, glossary.ts, uiStrings.ts)
  hooks/ (useLocalStorage)
  pages/ (HomePage, RoadmapPage, LessonPage, ChecklistPage, GlossaryPage)
  types/ (content.ts)
  utils/ (i18n helpers)
  App.tsx, main.tsx, index.css
```

## 11. Acceptance Criteria
- [ ] Vite + React + TypeScript + Tailwind + Lucide set up and runs (`npm run dev`).
- [ ] All 4 pages exist and are routed.
- [ ] Roadmap shows 5 stages × 2-3 sub-steps for "Student Task & Study Tracker".
- [ ] Lesson view includes Code Explainer with pseudo-code + TS/React snippets and "Why / What happens / Remember".
- [ ] EN/MY toggle switches all UI and lesson content; friendly mentor tone in Myanmar.
- [ ] Light/Dark toggle works and persists.
- [ ] Checklist is interactive and persists progress.
- [ ] Glossary is searchable and readable.
- [ ] Responsive, clean, modern, encouraging UI (not a plain template).
- [ ] No console errors; production build succeeds.

## 12. Future Enhancements (out of scope for v1)
- More mini-project tracks (e.g., habit tracker, notes app).
- Quiz/knowledge checks per step.
- Shareable progress link/export.
- Code playground/sandbox.
- Additional languages.
- Bookmarking and notes per lesson.
