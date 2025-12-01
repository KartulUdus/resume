````md
# ARCHITECTURE & CLEANUP PLAN

> Goal: turn this repo into a small, well-structured, boringly-clean CV app that’s easy to extend (new sections, new language, new theme) without spaghetti.

This document describes the **intended architecture**, **project structure**, and a **cleanup checklist** you can follow step by step.

---

## 1. High-level architecture

This app is a **single-page React + TypeScript + Vite** site that renders your CV from JSON data in two languages.

We’ll organize it into three simple layers:

1. **App Shell / Routing**
   - Entry point, global providers (language/theme), and page-level components.
2. **Domain & Data**
   - Strongly-typed resume data models and JSON data for EN/ET.
   - Utility functions for i18n and transformations.
3. **UI / Presentation**
   - Reusable, mostly dumb components: Hero, Nav, Experience, Skills, Languages, Interests, Summary, Footer.
   - Pages (`HomePage`, `PrintPage`) composed from those components.

Keep this mental model:

> **Data (JSON + types) ➜ Context/Utils ➜ Pages ➜ Components ➜ CSS**

---

## 2. Target project structure

### 2.1. Root

Keep the root focused on project config and documentation:

```txt
.
├── ARCHITECTURE.md       # This file
├── README.md             # How to run, build, deploy
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── index.html            # Vite entry HTML
````

Optional later:

* `CONTRIBUTING.md` if others will work on it.
* `LICENSE` if you want to open-source it.

---

### 2.2. `public/` directory

Use `public/` only for **static assets** that are:

* Directly referenced by URLs (e.g. `<img src="/avatar.jpg" />`)
* Downloadables (e.g. PDF CVs)

**Keep:**

```txt
public/
├── avatar.jpg                       # (Rename image to something neutral)
├── Derek-Maekask-resume-ee.pdf
├── Derek-Maekask-resume-en.pdf
└── vite.svg                         # Optional; remove if not used
```

**Cleanup:**

* ✅ Move **resume JSON files out of `public/`** (they already exist under `src/data/` — that should be the single source of truth).
* ✅ Rename the photo to something simple like `avatar.jpg` or `profile.jpg`.
* ✅ Delete anything unused (check references before removing `vite.svg`).

---

### 2.3. `src/` structure

Target structure:

```txt
src/
├── app/
│   ├── App.tsx
│   ├── App.css
│   ├── routes/
│   │   ├── HomePage.tsx
│   │   ├── HomePage.css
│   │   ├── PrintPage.tsx
│   │   └── PrintPage.css
│   └── providers/
│       ├── LanguageContext.tsx
│       └── ThemeContext.tsx
│
├── components/
│   ├── layout/
│   │   ├── Nav.tsx
│   │   ├── Nav.css
│   │   ├── Footer.tsx
│   │   └── Footer.css
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Hero.css
│   │   ├── Summary.tsx
│   │   ├── Summary.css
│   │   ├── Experience.tsx
│   │   ├── Experience.css
│   │   ├── Skills.tsx
│   │   ├── Skills.css
│   │   ├── Languages.tsx
│   │   ├── Languages.css
│   │   ├── Interests.tsx
│   │   └── Interests.css
│   └── common/
│       └── (shared small components later, e.g. Badge, SectionTitle, Button)
│
├── data/
│   ├── resume_en.json
│   ├── resume_et.json
│   └── index.ts               # functions to load/normalize resume data
│
├── domain/
│   ├── resume.ts              # types and mapping logic
│
├── utils/
│   ├── i18n.ts
│   └── index.ts               # re-export utilities if needed
│
├── styles/
│   ├── index.css              # global styles (body, html, root)
│   └── variables.css          # CSS variables for colors, spacing, typography
│
├── main.tsx                   # React entry point
└── vite-env.d.ts
```

**Notes:**

* Move `context/` under `app/providers/` to group all global providers.
* Group page components under `app/routes/` to separate them from presentational components.
* Use `domain/` for your TypeScript types and any data-mapping logic that might grow.
* Use `styles/` for global CSS rather than mixing it with components.

---

## 3. Conventions & guidelines

### 3.1. Components

* **Naming**: `PascalCase.tsx` for components, `PascalCase.css` for their styles.
* **Exports**: default export the component (`export default Hero;`).
* **Responsibility**:

  * **Sections** (`Hero`, `Experience`, etc.) should be *pure presentational* and receive props from pages.
  * **Pages** (`HomePage`, `PrintPage`) orchestrate:

    * Loading data.
    * Choosing language.
    * Passing props down.

Example pattern:

```tsx
// HomePage.tsx
import { useLanguage } from "../providers/LanguageContext";
import { getResume } from "../../data";
import Hero from "../../components/sections/Hero";
// ...

export function HomePage() {
  const { language } = useLanguage();
  const resume = getResume(language);

  return (
    <>
      <Hero basics={resume.basics} />
      {/* other sections */}
    </>
  );
}
```

---

### 3.2. Data & domain model

* `src/data/resume_en.json` and `src/data/resume_et.json` are the **single source of truth** for CV content.
* `src/domain/resume.ts` defines the **TypeScript types** representing your resume shape, plus any mapping/helpers.

Example:

```ts
// domain/resume.ts
export interface ResumeBasics {
  name: string;
  label: string;
  // ...
}

export interface Resume {
  basics: ResumeBasics;
  work: WorkEntry[];
  education: EducationEntry[];
  skills: SkillGroup[];
  languages: LanguageSkill[];
  interests: Interest[];
}

export type SupportedLanguage = "en" | "et";
```

In `src/data/index.ts`:

```ts
import resumeEn from "./resume_en.json";
import resumeEt from "./resume_et.json";
import type { Resume, SupportedLanguage } from "../domain/resume";

const resumes: Record<SupportedLanguage, Resume> = {
  en: resumeEn as Resume,
  et: resumeEt as Resume,
};

export function getResume(lang: SupportedLanguage): Resume {
  return resumes[lang];
}
```

This keeps:

* Types centralized.
* Data loading simple.
* Pages clean.

---

### 3.3. Contexts (Language & Theme)

* `LanguageContext`:

  * Holds current language: `"en" | "et"`.
  * Provides `setLanguage` and persists in `localStorage`.
  * Only `App` and components that care about language should interact with it.

* `ThemeContext`:

  * Holds `theme: "light" | "dark"`.
  * Can toggle, and adds a class to `<body>` or CSS variables in `:root`.

App wiring:

```tsx
// App.tsx
import { LanguageProvider } from "./providers/LanguageContext";
import { ThemeProvider } from "./providers/ThemeContext";
import { HomePage } from "./routes/HomePage";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    </ThemeProvider>
  );
}
```

---

### 3.4. Styling guidelines

You already have per-component CSS files. Let’s make them consistent:

* **Global CSS** in `styles/index.css`:

  * Base font stack.
  * `body`, `html`, `#root` styles.
  * Utility classes if needed.
* **Variables** in `styles/variables.css`:

  * Colors (`--color-bg`, `--color-accent`, etc.).
  * Font sizes, spacing, radii, breakpoints.

Example:

```css
/* styles/variables.css */
:root {
  --color-bg: #0b1120;
  --color-bg-alt: #020617;
  --color-text: #e5e7eb;
  --color-accent: #0284c7;
  --radius-lg: 16px;
  --spacing-md: 1rem;
}
```

In component CSS, only refer to variables:

```css
/* Hero.css */
.hero {
  background: radial-gradient(circle at top, #1e293b 0, #020617 60%);
  color: var(--color-text);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
}
```

**Responsive:**

* Aim for simple breakpoints (`@media (min-width: 768px)`, `@media (min-width: 1024px)`).
* Test:

  * Desktop (main target).
  * Tablet.
  * Mobile.

---

### 3.5. Utilities (`utils/`)

* `i18n.ts`:

  * Holds helper types and functions for language handling.
  * Example: `SupportedLanguage`, `getDefaultLanguage()`, etc.
* Keep pure functions here (no React hooks).

---

## 4. Cleanup checklist (step-by-step)

You can follow this in order:

1. **Public folder**

   * [ ] Delete `public/resume_en.json` and `public/resume_et.json` (already duplicated under `src/data/`).
   * [ ] Rename `466860909_10230342011591372_2643138063965968186_n.jpg` → `avatar.jpg`.
   * [ ] Remove `vite.svg` if unused.

2. **Restructure `src/`**

   * [ ] Create `src/app/`, `src/app/routes/`, `src/app/providers/`.
   * [ ] Move `App.tsx` and `App.css` → `src/app/`.
   * [ ] Move `HomePage.tsx`/`.css`, `PrintPage.tsx`/`.css` → `src/app/routes/`.
   * [ ] Move `LanguageContext.tsx` and `ThemeContext.tsx` → `src/app/providers/`.

3. **Components**

   * [ ] Rename `src/components` subfolders to `layout/`, `sections/`, `common/` as outlined (or similar).
   * [ ] Ensure each component:

     * Uses `PascalCase` filenames.
     * Has its own CSS file with the same base name.
     * Receives data via props (no direct JSON imports).

4. **Domain & data**

   * [ ] Move/rename `src/types/resume.ts` → `src/domain/resume.ts`.
   * [ ] Adjust imports everywhere to use `../domain/resume`.
   * [ ] Create `src/data/index.ts` with `getResume(lang)` as the single entry point for resume data.
   * [ ] Update `HomePage` / `PrintPage` to use `getResume(language)`.

5. **Contexts & language**

   * [ ] Ensure `LanguageContext` exports:

     * `useLanguage()` hook.
     * `LanguageProvider` component.
   * [ ] Add `SupportedLanguage` type in a single place (e.g. `domain/resume.ts` or `utils/i18n.ts`).
   * [ ] Use `localStorage` (optional) to persist language selection.

6. **Styles**

   * [ ] Create `src/styles/index.css` and move global rules from `src/index.css` there.
   * [ ] Create `src/styles/variables.css` for theming.
   * [ ] Update `main.tsx` to import `styles/index.css` (and `variables.css` inside it).

7. **Imports & paths**

   * [ ] Update all imports to reflect the new folder structure.
   * [ ] Remove any unused imports and dead code.

8. **Sanity checks**

   * [ ] `npm run lint` (if ESLint is configured).
   * [ ] `npm run build` to make sure Vite compiles everything.
   * [ ] Manual visual test of:

     * Home page.
     * Print page.
     * EN/ET toggle.
     * Theme (if implemented).

---

## 5. How to add things in the future

When you add something new, follow this pattern:

* **New resume data field**
  → Update `resume_en.json` + `resume_et.json`
  → Update `domain/resume.ts` types
  → Pass via `getResume()` to whichever section needs it.

* **New section (e.g. “Projects”)**
  → Add data shape to `domain/resume.ts`
  → Add JSON to both resumes
  → Create `components/sections/Projects.tsx` + `.css`
  → Use it in `HomePage`.

* **New language**
  → Add `resume_xx.json`
  → Extend `SupportedLanguage` type
  → Update `getResume()` to know about it
  → Update `LanguageContext` toggle UI.

---

