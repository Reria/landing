# Architecture Research

**Domain:** React SPA landing page — single-page marketing site for a UAE lawyer
**Researched:** 2026-03-11
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        App Shell                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Header (sticky nav, anchor links)                    │   │
│  └──────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                      Page Sections                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  Hero    │  │  About   │  │ Services │  │  Why Me  │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│  ┌──────────┐  ┌──────────┐                                  │
│  │ Contact  │  │  Footer  │                                  │
│  └──────────┘  └──────────┘                                  │
├─────────────────────────────────────────────────────────────┤
│                      Shared UI Layer                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  Button  │  │   Card   │  │  Badge   │  │ SectionWrap│   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
├─────────────────────────────────────────────────────────────┤
│                      Data / Config Layer                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  content.ts  (all placeholder Russian-language copy)  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| `App` | Renders section sequence, provides scroll context | All sections |
| `Header` | Sticky nav bar, anchor scroll links, mobile hamburger | None (reads `content.ts`) |
| `Hero` | First-impression block: headline, sub-headline, primary CTA | `Button` (shared UI) |
| `About` | Lawyer bio, 20+ years experience, photo placeholder | `SectionWrapper` |
| `Services` | 8 practice-area cards (tax, corporate, IP, real estate, etc.) | `Card` (shared UI) |
| `WhyMe` | Key differentiator arguments (trust signals) | `SectionWrapper` |
| `Contact` | Contact form (name, phone/email, message) + messenger buttons | `Button`, form state |
| `Footer` | Contact info, social links, copyright | `content.ts` |
| `Button` | Reusable CTA button (variants: primary, outline, ghost) | — |
| `Card` | Service/feature card with icon, title, description | — |
| `SectionWrapper` | Consistent section padding, id anchor, optional heading | — |

## Recommended Project Structure

```
src/
├── components/
│   ├── sections/          # One file per page section
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── WhyMe.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── ui/                # Reusable primitive components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── SectionWrapper.tsx
│       └── MessengerButtons.tsx
├── content/
│   └── index.ts           # All Russian-language copy in one place
├── hooks/
│   └── useContactForm.ts  # Form state + validation logic
├── styles/
│   └── globals.css        # Global CSS variables, typography, reset
├── assets/
│   └── images/            # Placeholder images, icons
├── App.tsx                # Root component — section assembly
└── main.tsx               # React entry point (Vite)
```

### Structure Rationale

- **`components/sections/`:** Each section is a standalone module. One file per section makes it trivial to reorder, swap, or skip sections in `App.tsx` without hunting through a monolith.
- **`components/ui/`:** Primitive shared components (`Button`, `Card`, `SectionWrapper`) are separated from business-context sections. They receive only props — no content awareness.
- **`content/index.ts`:** All Russian-language placeholder copy lives in one file. When the client provides real copy, it is one file to update, not dozens of JSX strings to hunt down.
- **`hooks/useContactForm.ts`:** Form validation and state is isolated from the `Contact` component's render tree. Makes the component testable and the logic reusable.
- **No `pages/` directory:** A landing page has exactly one "page." Adding a `pages/` layer adds indirection with no benefit.

## Architectural Patterns

### Pattern 1: Content-Config Separation

**What:** All copy (headlines, body text, button labels, service names) lives in `content/index.ts` as a typed object, not inline in JSX.

**When to use:** Always on content-heavy marketing pages with placeholder text destined to be replaced.

**Trade-offs:** Tiny extra indirection on initial build; massive win when client delivers real copy.

**Example:**
```typescript
// content/index.ts
export const content = {
  hero: {
    headline: "Юридическая помощь в ОАЭ",
    subheadline: "20+ лет международного опыта — Россия, Кипр, ОАЭ",
    cta: "Получить консультацию",
  },
  services: [
    { id: "tax", title: "Налоговое право", description: "…" },
    { id: "corporate", title: "Корпоративное право", description: "…" },
    // ...
  ],
};
```

### Pattern 2: Section Composition in App.tsx

**What:** `App.tsx` is a flat list of section imports, assembled in reading order. No routing, no lazy loading needed for a single-page site this size.

**When to use:** Any landing page with 5-10 sections and no dynamic routing.

**Trade-offs:** For a page this size, code-splitting adds complexity with no measurable gain. The entire bundle is tiny (<200 KB gzipped with Tailwind).

**Example:**
```tsx
// App.tsx
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import WhyMe from "./components/sections/WhyMe";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

### Pattern 3: Messenger Links as `<a>` Tags, Not SDK Components

**What:** WhatsApp and Telegram contact buttons are plain anchor tags pointing to deep-link URLs (`https://wa.me/...` and `https://t.me/...`). No third-party SDK, no iframe, no widget script.

**When to use:** Landing pages where messenger contact is a CTA, not a full chat UI.

**Trade-offs:** Zero JS overhead, no GDPR/privacy surface from third-party scripts, instant load. Downside: no read-receipt or chat widget — but that is fine for a consultation request flow.

**Example:**
```tsx
// components/ui/MessengerButtons.tsx
export function MessengerButtons({ whatsapp, telegram }: Props) {
  return (
    <div>
      <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a href={`https://t.me/${telegram}`} target="_blank" rel="noopener noreferrer">
        Telegram
      </a>
    </div>
  );
}
```

## Data Flow

### Page Render Flow

```
content/index.ts
    ↓ (imported as module)
App.tsx
    ↓ (passes as props or sections import directly)
Section Components (Hero, About, Services, etc.)
    ↓ (render static UI)
Browser DOM
```

No async data fetching. No API calls. No state management library needed. The entire page is static render from a local content object.

### Contact Form Flow

```
User fills form fields
    ↓
useContactForm hook (local state: name, contact, message, errors)
    ↓ (validates on submit)
Contact.tsx renders validation feedback
    ↓ (v1: no backend — shows "thank you" message or mailto: link)
User switches to WhatsApp/Telegram button for real contact
```

Backend form submission is explicitly out of scope for v1. The form is a placeholder; messenger buttons are the real CTA.

### Anchor Navigation Flow

```
User clicks Header nav link (e.g., "Услуги")
    ↓
Browser native scroll-to-anchor (#services)
    ↓ (section has id="services")
Viewport scrolls to Services section
```

No React Router needed. Native HTML anchor links (`href="#services"`) plus CSS `scroll-behavior: smooth` handles all navigation. This keeps the bundle minimal and the implementation obvious.

### Key Data Flows

1. **Content to DOM:** `content/index.ts` → imported into each section → rendered as static JSX. One-directional, no state involved.
2. **Form interaction:** User input → `useContactForm` local state → validation → feedback UI (all local, no network).
3. **Messenger CTA:** Click → browser opens WhatsApp/Telegram deep link in new tab (no React involvement after click).
4. **Section navigation:** Click anchor link → browser native scroll (no JavaScript needed).

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| v1 (launch) | Static content object, placeholder copy, form is a stub — works perfectly as-is |
| v2 (real content) | Swap placeholder strings in `content/index.ts` — no structural changes needed |
| v3 (form backend) | Add EmailJS or Formspree call in `useContactForm.ts` — isolated change, no component refactor |
| v4 (multilingual EN) | Replace `content/index.ts` with `content/ru.ts` + `content/en.ts`, add lang toggle to `App.tsx` — one hour of work |
| v5 (SEO / multi-page) | Migrate to Next.js or Astro — sections are already self-contained, migration is mechanical |

### Scaling Priorities

1. **First bottleneck:** Real content delivery — solved by `content/index.ts` isolation.
2. **Second bottleneck:** Form backend — solved by isolating form logic in `useContactForm.ts` from day one.

## Anti-Patterns

### Anti-Pattern 1: Inline copy in JSX

**What people do:** Write Russian text strings directly inside every component's JSX.

**Why it's wrong:** When the client provides real copy (guaranteed to happen), every component file must be edited. Risk of missed strings, accidental JSX corruption, and merge conflicts.

**Do this instead:** All copy in `content/index.ts`. Components only render; they do not own text.

### Anti-Pattern 2: React Router for anchor navigation

**What people do:** Install React Router and create `<Route>` entries for each section.

**Why it's wrong:** A single-page landing site with scroll sections is not a multi-page app. React Router adds bundle weight, complicates the scroll behavior, and breaks the browser's native anchor-link + back-button behavior.

**Do this instead:** Native HTML `id` anchors on sections + CSS `scroll-behavior: smooth` on `html`. Zero dependencies, zero complexity.

### Anti-Pattern 3: Global state management (Redux/Zustand)

**What people do:** Add Redux or Zustand because "we might need it later."

**Why it's wrong:** This page has one piece of stateful UI: the contact form. Local `useState` in a custom hook is the correct scope. Global state management is pure overhead.

**Do this instead:** `useContactForm` hook with local `useState`. If a second form ever appears, share the hook pattern — not a global store.

### Anti-Pattern 4: Separate CSS files per component

**What people do:** Create `Hero.css`, `Services.css`, `Header.css` alongside every component.

**Why it's wrong:** For a ~7-section page, per-component CSS files create fragmentation with no benefit. Global class name collisions are trivial at this scale.

**Do this instead:** Tailwind CSS utility classes (or a single global stylesheet with BEM-like naming). One `globals.css` for tokens (colors, fonts, spacing) is sufficient.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| WhatsApp | `<a href="https://wa.me/[phone]">` deep link | No SDK, no cookie, no privacy issues |
| Telegram | `<a href="https://t.me/[handle]">` deep link | Same pattern as WhatsApp |
| Email (mailto) | `<a href="mailto:[email]">` in footer | Fallback contact method |
| Form backend (v2+) | EmailJS or Formspree called from `useContactForm.ts` | Only when real submission is needed |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| `App.tsx` ↔ sections | Direct import, no props bus | Sections read from `content/` directly |
| Sections ↔ `ui/` | Props only | UI components are stateless primitives |
| `Contact.tsx` ↔ `useContactForm` | Hook return value | Form state is fully encapsulated in the hook |
| Sections ↔ `content/index.ts` | Module import | Sections import the content object they need |

## Suggested Build Order

Dependencies determine order. Build from the bottom of the dependency tree upward:

1. **`content/index.ts`** — No dependencies. All other components depend on it. Write placeholder copy here first.
2. **`components/ui/`** — `Button`, `Card`, `SectionWrapper`, `MessengerButtons`. No dependencies. Used by every section.
3. **`styles/globals.css`** — Design tokens (colors, fonts). Sections and UI components consume these.
4. **`Header`** — Navigation depends on knowing which sections exist (their anchor IDs). Build after section IDs are decided.
5. **`Hero`** — First visible section, simplest composition. Sets the visual tone for the rest.
6. **`About`** — Static copy + image placeholder. No dependencies beyond `SectionWrapper`.
7. **`Services`** — Iterates over `content.services[]`, renders `Card` per service. Requires `Card` to be built first.
8. **`WhyMe`** — Differentiator list, similar complexity to `About`.
9. **`useContactForm` + `Contact`** — Most complex section (form state, validation, two CTA modes). Build last among sections.
10. **`Footer`** — Static contact info. Trivial to build.
11. **`App.tsx`** — Final assembly. Wire sections in order, confirm scroll anchors match Header links.

## Sources

- React component structure patterns: https://ramonprata.medium.com/how-to-structure-a-react-app-in-2025-spa-ssr-or-native-10d8de7a245a
- React folder structure 2025: https://www.robinwieruch.de/react-folder-structure/
- React architecture patterns 2026: https://www.bacancytechnology.com/blog/react-architecture-patterns-and-best-practices
- WhatsApp deep link integration in React: https://www.linkedin.com/pulse/adding-whatsapp-contact-us-option-reactjs-prashant-shukla
- Component-based SPA architecture: https://blog.pixelfreestudio.com/best-practices-for-component-based-architecture-in-single-page-applications-spas/

---
*Architecture research for: React SPA landing page — UAE lawyer, Russian language*
*Researched: 2026-03-11*
