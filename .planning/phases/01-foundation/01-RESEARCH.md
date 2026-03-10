# Phase 1: Foundation - Research

**Researched:** 2026-03-11
**Domain:** Vite 7 + React 19 + TypeScript + Tailwind CSS v4 project scaffold; CSS design tokens; typed content module
**Confidence:** HIGH

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| TEXT-01 | Весь контент на русском языке (placeholder-текст) | Content module pattern: all Russian copy in `content/index.ts` as typed object |
| TEXT-02 | Контент вынесен в отдельный файл для удобной замены на реальный | Explicit architecture decision: single `content/index.ts` as canonical copy source |
| LAYOUT-03 | Профессиональный сдержанный дизайн, подходящий юридической тематике | CSS custom properties (`@layer base`) for design tokens: navy/gold palette, serif headings |
</phase_requirements>

---

## Summary

Phase 1 builds the foundation that every subsequent phase depends on. The project directory is currently empty — no scaffold exists. The three work items are: (1) run `npm create vite` to generate a React + TypeScript skeleton, add Tailwind CSS v4 via its Vite plugin, and verify `npm run dev` produces a blank page; (2) create `src/content/index.ts` with a fully typed object covering every section's Russian placeholder copy — Hero, About, Services (8 cards), WhyMe, Contact, Footer; (3) replace the default `src/index.css` with project-level design tokens in CSS custom properties using Tailwind's `@layer base` block.

The stack is entirely decided: Vite 7, React 19, TypeScript 5, Tailwind CSS v4. No CONTEXT.md exists, so there are no locked user decisions to copy verbatim — all choices are from prior research already captured in `.planning/research/`. The architecture pattern of a single `content/index.ts` file is the core non-obvious design choice that makes future copy replacement a one-file operation.

Validation for this phase is limited to structural checks: `npm run dev` succeeds, the four target directories exist, `content/index.ts` compiles and exports a typed object with Russian strings for all seven sections, and the CSS variables are visible in the browser's computed styles.

**Primary recommendation:** Scaffold first (`npm create vite`), then install Tailwind, then write `content/index.ts`, then write global CSS tokens. Do not skip creating empty placeholder files for `hooks/` and `ui/` and `sections/` — Phase 2 and 3 depend on these directories existing.

---

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Vite | ^7.3.1 | Dev server + bundler | Fastest HMR for React SPA; replaces deprecated CRA |
| React | ^19.2.4 | UI rendering | Current stable; ref-as-prop, no forwardRef boilerplate |
| react-dom | ^19.2.4 | DOM renderer | Must match React version exactly |
| TypeScript | ^5.x | Type safety | Catches content shape mismatches at compile time; standard in 2026 |
| Tailwind CSS | ^4.2.1 | Utility-first styling | v4 uses CSS-native config; no `tailwind.config.js` needed |
| @tailwindcss/vite | ^4.2.1 | Vite plugin for Tailwind v4 | Required when using Vite; do NOT use PostCSS plugin with Vite |

### Supporting (Phase 1 only — dev tooling)
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Prettier | ^3.x | Code formatting | Add now; enforces consistent style before the codebase grows |
| @vitejs/plugin-react | ^4.x | React Fast Refresh | Included automatically by `npm create vite -- --template react-ts` |

### Not installed in Phase 1
`react-hook-form`, `zod`, `@hookform/resolvers` — deferred to Phase 3 (Contact section).

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Tailwind v4 CSS-native config | `tailwind.config.js` | v4 does NOT support a JS config file; `@theme` directive inside CSS replaces it |
| `@tailwindcss/vite` plugin | PostCSS plugin | PostCSS plugin is valid but slower; Vite plugin is the recommended path when using Vite |
| CSS custom properties in `@layer base` | Tailwind `@theme` directive | Both work in v4; `@theme` tokens are available as Tailwind utilities; CSS vars in `@layer base` are accessible in vanilla CSS too — use `@theme` for tokens consumed by Tailwind utilities, `@layer base` for raw CSS vars |

**Installation:**
```bash
# Step 1: Scaffold
npm create vite@latest . -- --template react-ts

# Step 2: Tailwind CSS v4
npm install tailwindcss @tailwindcss/vite

# Step 3: Dev tools
npm install -D prettier
```

---

## Architecture Patterns

### Recommended Project Structure (Phase 1 target state)

```
src/
├── components/
│   ├── sections/          # Placeholder: empty dir — populated in Phase 3
│   └── ui/                # Placeholder: empty dir — populated in Phase 2
├── content/
│   └── index.ts           # ALL Russian placeholder copy (Phase 1 deliverable)
├── hooks/                 # Placeholder: empty dir — populated in Phase 3
├── styles/                # (optional alias for index.css location)
├── assets/
│   └── images/            # Placeholder dir for Phase 3
├── App.tsx                # Minimal — renders <h1> placeholder only in Phase 1
├── index.css              # Global CSS: Tailwind import + design tokens
└── main.tsx               # React entry point (generated by Vite)
```

**Phase 1 creates:** `content/index.ts`, `index.css` (with tokens), empty placeholder directories. `App.tsx` stays minimal.

### Pattern 1: Tailwind CSS v4 Setup (Vite Plugin)

**What:** Three-line Tailwind integration using the Vite plugin — no PostCSS config, no `tailwind.config.js`.
**When to use:** Always with Vite + Tailwind v4.
**Example:**
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

```css
/* src/index.css — full content */
@import "tailwindcss";
```

That is the complete setup. No other configuration files needed.

### Pattern 2: Design Tokens as Tailwind @theme + CSS Custom Properties

**What:** Define project colors, typography, and spacing in `index.css` using Tailwind v4's `@theme` directive. This makes tokens available as Tailwind utility classes (e.g., `bg-brand-navy`) AND as CSS custom properties.
**When to use:** Phase 1 — define once, consume everywhere in later phases.
**Example:**
```css
/* src/index.css */
@import "tailwindcss";

@theme {
  /* Color palette — professional legal / dark navy + gold */
  --color-brand-navy: #1a2744;
  --color-brand-gold: #b8962e;
  --color-brand-cream: #f9f6ef;
  --color-neutral-700: #374151;
  --color-neutral-500: #6b7280;
  --color-neutral-100: #f3f4f6;

  /* Typography */
  --font-family-heading: 'Georgia', 'Times New Roman', serif;
  --font-family-body: 'Inter', system-ui, sans-serif;
  --font-size-hero: 3rem;
  --font-size-section: 1.875rem;
  --font-size-card: 1.125rem;
  --font-size-body: 1rem;

  /* Spacing */
  --spacing-section: 5rem;
  --spacing-container: 1.5rem;
}

@layer base {
  html {
    scroll-behavior: smooth;
    font-family: var(--font-family-body);
    color: var(--color-neutral-700);
    background-color: #ffffff;
  }

  h1, h2, h3 {
    font-family: var(--font-family-heading);
    color: var(--color-brand-navy);
  }
}
```

### Pattern 3: Typed Content Module

**What:** All Russian placeholder copy in `src/content/index.ts` as a single typed `export const content` object. Sections import from this file — no text strings inside JSX.
**When to use:** Always. This is TEXT-01 and TEXT-02.
**Example:**
```typescript
// src/content/index.ts

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ContentSchema {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  about: {
    heading: string;
    bio: string;
    experience: string;
    jurisdictions: string[];
  };
  services: {
    heading: string;
    items: ServiceItem[];
  };
  whyMe: {
    heading: string;
    points: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    fields: {
      name: string;
      contact: string;
      message: string;
      submit: string;
    };
    confirmation: string;
    whatsappLabel: string;
    telegramLabel: string;
  };
  footer: {
    phone: string;
    email: string;
    copyright: string;
  };
  nav: {
    links: Array<{ label: string; href: string }>;
  };
}

export const content: ContentSchema = {
  nav: {
    links: [
      { label: 'Об адвокате', href: '#about' },
      { label: 'Услуги', href: '#services' },
      { label: 'Почему я', href: '#why-me' },
      { label: 'Контакты', href: '#contact' },
    ],
  },
  hero: {
    headline: 'Юридическая помощь в ОАЭ для русскоязычных клиентов',
    subheadline:
      '20+ лет международного опыта — Россия, Кипр, ОАЭ. Сложные дела. Личный подход.',
    cta: 'Получить консультацию',
  },
  about: {
    heading: 'Об адвокате',
    bio: 'Профессиональный юрист с более чем 20-летним опытом работы в международном праве. Специализируюсь на вопросах ведения бизнеса, налогообложения и защиты активов в ОАЭ, России и на Кипре. Помогаю русскоязычным предпринимателям и экспатам разобраться в сложных правовых ситуациях на понятном языке.',
    experience: '20+ лет международной практики',
    jurisdictions: ['Россия', 'Кипр', 'ОАЭ'],
  },
  services: {
    heading: 'Услуги',
    items: [
      { id: 'tax', title: 'Налоговое право', description: 'Налоговое планирование, структурирование бизнеса, консультации по НДС и корпоративным налогам в ОАЭ.' },
      { id: 'corporate', title: 'Корпоративное право', description: 'Регистрация компаний, структурирование сделок, корпоративное управление и Due Diligence.' },
      { id: 'ip', title: 'Интеллектуальная собственность', description: 'Регистрация торговых марок, защита авторских прав, патентование изобретений в ОАЭ и международно.' },
      { id: 'realestate', title: 'Недвижимость', description: 'Сделки с недвижимостью в ОАЭ — покупка, аренда, проверка титула и юридическое сопровождение.' },
      { id: 'inheritance', title: 'Наследственное право', description: 'Составление завещаний, наследственное планирование и сопровождение наследственных споров с учётом законодательства ОАЭ.' },
      { id: 'migration', title: 'Миграционное право', description: 'Оформление виз, резидентства, Golden Visa ОАЭ и консультации по переезду для предпринимателей.' },
      { id: 'government', title: 'Взаимодействие с госорганами', description: 'Представление интересов в государственных органах ОАЭ, лицензирование и регуляторные вопросы.' },
      { id: 'benefits', title: 'Льготы и преференции', description: 'Консультации по свободным экономическим зонам, налоговым льготам и преференциям для бизнеса в ОАЭ.' },
    ],
  },
  whyMe: {
    heading: 'Почему я',
    points: [
      'Консультирую на русском языке — без языкового барьера и недопонимания',
      'Кросс-юрисдикционная экспертиза: Россия, Кипр, ОАЭ — одновременно',
      'Более 20 лет реальной практики в международном праве',
      'Персональный подход — работаю лично, не передаю дела младшим специалистам',
      'Понятные объяснения сложных правовых ситуаций без юридического жаргона',
    ],
  },
  contact: {
    heading: 'Связаться',
    subheading: 'Напишите нам — ответим в течение рабочего дня',
    fields: {
      name: 'Ваше имя',
      contact: 'Телефон или email',
      message: 'Опишите ваш вопрос',
      submit: 'Отправить заявку',
    },
    confirmation: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
    whatsappLabel: 'Написать в WhatsApp',
    telegramLabel: 'Написать в Telegram',
  },
  footer: {
    phone: '+971 XX XXX XXXX',
    email: 'info@example.com',
    copyright: '© 2026 Юридическая помощь в ОАЭ. Все права защищены.',
  },
};
```

### Anti-Patterns to Avoid

- **Russian strings inline in JSX:** If any string literal in Cyrillic appears inside a `.tsx` file other than `content/index.ts`, it is a violation of TEXT-02. The planner must not write tasks that put copy inside components.
- **`tailwind.config.js` file:** Tailwind v4 does not use a JS config file. Creating one is inert at best, confusing at worst. All customization lives in `index.css` via `@theme`.
- **PostCSS plugin with Vite:** Use `@tailwindcss/vite` plugin, not `@tailwindcss/postcss`. Both work, but the Vite plugin is faster and is the documented recommended approach for Vite projects.
- **Separate CSS files per section:** Tailwind utilities eliminate the need for per-component CSS. One `index.css` is sufficient for Phase 1.
- **Skipping directory scaffolding:** Phase 2 tasks will `import` from `components/ui/` and Phase 3 from `components/sections/`. Create empty `index.ts` placeholder or at minimum the directories now so no Phase-2 task fails on a missing path.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| CSS utility classes | Custom CSS utilities | Tailwind v4 `@theme` + utility classes | Tailwind's responsive modifiers, dark mode, hover states are battle-tested |
| TypeScript type for content shape | Ad-hoc inline types | `ContentSchema` interface in `content/index.ts` | Catches missing or misnamed fields at compile time across all phases |
| Smooth scroll polyfill | JavaScript scroll handler | CSS `scroll-behavior: smooth` on `html` element | Native browser support is universal; JS implementation conflicts with Tailwind |
| Font loading | `@font-face` declarations | System font stack with `Inter` as first preference | Avoids FOIT and avoids external font dependency (add Google Fonts only if client specifies) |

**Key insight:** Phase 1's "don't hand-roll" is primarily about NOT over-engineering. The scaffold is intentionally minimal — resist adding routing, state management, or animation libraries.

---

## Common Pitfalls

### Pitfall 1: Wrong Tailwind Plugin
**What goes wrong:** Developer installs `@tailwindcss/postcss` and creates a `postcss.config.js`, then wonders why styles are not applying.
**Why it happens:** Tailwind v4 documentation has two integration paths; the PostCSS path is listed first in some docs.
**How to avoid:** Use `@tailwindcss/vite` (the Vite plugin). Add it to `vite.config.ts` `plugins` array. No `postcss.config.js` needed.
**Warning signs:** Tailwind utility classes do nothing; `npm run dev` shows no CSS-related errors but styles are absent.

### Pitfall 2: Vite Template Includes Unwanted Boilerplate
**What goes wrong:** `npm create vite -- --template react-ts` generates `App.css`, demo counter component, and SVG assets that contradict the project's architecture.
**Why it happens:** The Vite template is a demo scaffold, not a clean slate.
**How to avoid:** After scaffolding, immediately delete `src/App.css`, `src/assets/react.svg`, and replace `src/App.tsx` with a minimal placeholder. Replace `index.css` entirely with the Tailwind import + design tokens.
**Warning signs:** `App.css` still present after Phase 1; Vite logo visible at `npm run dev`.

### Pitfall 3: `content/index.ts` Missing Sections or Fields
**What goes wrong:** Phase 2 or 3 tasks start, developer discovers the content object is missing a section (e.g., no `nav` links, or `services.items` array is empty).
**Why it happens:** Phase 1 content was written hastily without checking the architecture diagram for all sections.
**How to avoid:** The content object MUST have keys for all seven sections: `nav`, `hero`, `about`, `services` (with all 8 cards), `whyMe`, `contact`, `footer`. Verify TypeScript compiles without errors.
**Warning signs:** Phase 3 tasks throw `Cannot read property 'heading' of undefined` at runtime.

### Pitfall 4: Design Tokens Not Visible to Tailwind Utilities
**What goes wrong:** Tokens defined as raw CSS custom properties in `@layer base` (e.g., `--color-brand-navy`) are not available as Tailwind class names (e.g., `bg-brand-navy`).
**Why it happens:** CSS custom properties in `@layer base` are for native CSS consumption. To make a token available as a Tailwind utility, it must be inside the `@theme` block.
**How to avoid:** Define colors, fonts, and spacing inside `@theme {}` in `index.css`. Raw CSS vars for document-level defaults (body font, html scroll-behavior) belong in `@layer base`.
**Warning signs:** `bg-brand-navy` class has no effect; DevTools shows the class exists but no CSS rule matches.

### Pitfall 5: `react-dom` Version Mismatch
**What goes wrong:** `npm create vite` may scaffold with mismatched `react` and `react-dom` versions, causing peer dependency warnings or runtime errors.
**Why it happens:** npm resolves versions independently unless explicitly constrained.
**How to avoid:** After scaffolding, verify `package.json` has identical versions for `react` and `react-dom`. Run `npm install react@19.2.4 react-dom@19.2.4` to pin if needed.
**Warning signs:** Console error: "You are importing createRoot from 'react-dom' but react-dom version does not match react version."

---

## Code Examples

Verified patterns from official sources and project architecture:

### Minimal App.tsx for Phase 1
```tsx
// src/App.tsx — Phase 1 placeholder, will be replaced in Phase 4
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <p className="text-brand-navy p-8 font-heading">
        Юрист в ОАЭ — Coming Soon
      </p>
    </div>
  );
}
```
This verifies that: (1) Tailwind utilities work (`min-h-screen`, `bg-white`), (2) design tokens are available as utilities (`text-brand-navy`), (3) the app renders without errors.

### main.tsx (generated by Vite — do not modify)
```tsx
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### vite.config.ts (Phase 1 final state)
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### Verifying design token availability in browser
After `npm run dev`, open DevTools → Elements → `<html>` → Computed. Search for `--color-brand-navy`. If visible, tokens are correctly defined. Then inspect the placeholder `<p>` in App — its `color` should resolve to `#1a2744`.

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `tailwind.config.js` for customization | `@theme {}` directive in CSS | Tailwind v4 (Jan 2025) | No JS config file needed; tokens are first-class CSS |
| PostCSS pipeline for Tailwind | `@tailwindcss/vite` Vite plugin | Tailwind v4 (Jan 2025) | 5x faster full builds; simpler config |
| `Create React App` scaffolding | `npm create vite` | CRA deprecated 2023 | Vite is the universal standard replacement |
| `React.forwardRef` boilerplate | Ref as prop (React 19) | React 19 (2024) | Simpler UI component authoring in Phases 2–3 |

**Deprecated/outdated:**
- `tailwind.config.js`: Does not apply to v4. Ignored if present.
- `@apply` directive: Still works in v4 but discouraged; use utility classes directly.
- `purge` configuration: Replaced by content scanning (automatic in v4 Vite plugin).

---

## Open Questions

1. **Google Fonts vs. system fonts**
   - What we know: Project context says "professional, restrained design." Inter is an excellent system font. Georgia is a standard serif.
   - What's unclear: Whether the client wants a specific font (e.g., Playfair Display, Montserrat).
   - Recommendation: Use system font stack in Phase 1 (zero latency, no external dependency). Note in design tokens that font family variables are easy to swap. Planner should not block Phase 1 on this.

2. **Exact color palette**
   - What we know: "Professional, restrained, legal" suggests dark navy + muted gold or similar. No explicit hex values from client.
   - What's unclear: Whether the client has brand colors.
   - Recommendation: Planner should use the navy/gold palette from the code example above as a reasonable default. These are locked in `@theme` and trivially changed later.

3. **Russian font rendering on non-Cyrillic systems**
   - What we know: Cyrillic text renders correctly with system fonts (Inter, Arial, system-ui all support Cyrillic). Georgia does not include Cyrillic — fallback to sans-serif for headings containing Cyrillic is acceptable.
   - What's unclear: Whether serif headings with Cyrillic are desired.
   - Recommendation: For Phase 1, use `system-ui` for both heading and body. Switch to Georgia/serif only for latin headings if client approves.

---

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None installed — Phase 1 is a scaffold/structure phase |
| Config file | None — see Wave 0 gaps |
| Quick run command | `npm run build` (TypeScript compile check) |
| Full suite command | `npm run build && npm run dev` (verify dev server starts) |

**Note:** Phase 1 has no behavior under test that warrants a unit test framework. The success criteria are structural and visual. The appropriate validation is: TypeScript compiles (`npm run build` exits 0), `npm run dev` starts without errors, and the directory structure matches the spec. A testing framework (Vitest) should be introduced in Phase 2 when the first testable components appear.

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| TEXT-01 | Russian placeholder text exists for all sections | Compile-time | `npm run build` — TypeScript will error if content object is missing required fields | ❌ Wave 0: `src/content/index.ts` must export `ContentSchema`-typed object |
| TEXT-02 | Content in single external file | Code review / structural | `grep -r "[\u0400-\u04FF]" src/components` returns no matches | ❌ Wave 0: no components exist yet — verified by absence |
| LAYOUT-03 | Design tokens defined | Compile-time + visual | `npm run build` succeeds + manual DevTools check | ❌ Wave 0: `src/index.css` must contain `@theme` block |

### Sampling Rate
- **Per task commit:** `npm run build`
- **Per wave merge:** `npm run build` (no test suite yet)
- **Phase gate:** `npm run build` exits 0 AND `npm run dev` serves without console errors

### Wave 0 Gaps
- [ ] `src/content/index.ts` — typed `ContentSchema` interface + `content` export covering all 7 sections
- [ ] `src/index.css` — `@import "tailwindcss"` + `@theme {}` design tokens + `@layer base` document defaults
- [ ] `src/components/sections/` — empty directory (placeholder for Phase 3)
- [ ] `src/components/ui/` — empty directory (placeholder for Phase 2)
- [ ] `src/hooks/` — empty directory (placeholder for Phase 3)
- [ ] Vite scaffold: `npm create vite@latest . -- --template react-ts`
- [ ] Tailwind install: `npm install tailwindcss @tailwindcss/vite`
- [ ] `vite.config.ts` updated with `tailwindcss()` plugin

---

## Sources

### Primary (HIGH confidence)
- `.planning/research/STACK.md` — full stack with verified versions (Vite 7.3.1, React 19.2.4, Tailwind 4.2.1)
- `.planning/research/ARCHITECTURE.md` — directory structure, `content/index.ts` pattern, build order
- `.planning/REQUIREMENTS.md` — TEXT-01, TEXT-02, LAYOUT-03 definitions
- `.planning/ROADMAP.md` — Phase 1 success criteria verbatim
- Tailwind CSS v4 docs (via STACK.md): `@theme` directive, `@tailwindcss/vite` plugin setup

### Secondary (MEDIUM confidence)
- `.planning/PROJECT.md` — context: female lawyer, 20+ years, 8 practice areas, Russian-speaking audience
- `.planning/STATE.md` — confirms "content-first architecture: all Russian copy in `content/index.ts` before any section JSX"

### Tertiary (LOW confidence)
- Font rendering for Cyrillic with Georgia: based on training knowledge, not independently verified for v1 use case

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all versions verified in STACK.md against official sources
- Architecture: HIGH — directory structure and content module pattern documented in ARCHITECTURE.md
- CSS token patterns: HIGH — Tailwind v4 `@theme` directive is the documented approach
- Pitfalls: MEDIUM — Vite template cleanup and wrong plugin are well-known issues; font rendering is LOW

**Research date:** 2026-03-11
**Valid until:** 2026-06-11 (Tailwind v4 and React 19 are stable; 90 days is conservative)
