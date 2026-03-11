# Roadmap: Landing Page — Юрист в ОАЭ

## Overview

A four-phase build that starts from the dependency tree bottom and works up: content before components, components before sections, sections before assembly. This order prevents the costliest mistakes (copy scattered in JSX, monolithic App.tsx) and matches how the code actually depends on itself. The site is complete and deployable after Phase 4.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Project scaffold, design tokens, and centralized Russian-language content
- [x] **Phase 2: UI Primitives** - Shared stateless components consumed by all sections
- [ ] **Phase 3: Sections** - All seven page sections with responsive mobile-first layout
- [ ] **Phase 4: Assembly and Deploy** - App.tsx wiring, final checks, Cloudflare Pages deployment

## Phase Details

### Phase 1: Foundation
**Goal**: The project compiles, is structured correctly, and all Russian-language placeholder copy exists in one place before any UI is written
**Depends on**: Nothing (first phase)
**Requirements**: TEXT-01, TEXT-02, LAYOUT-03
**Success Criteria** (what must be TRUE):
  1. `npm run dev` starts without errors and shows a blank React page
  2. All Russian-language placeholder text for every section exists in a single `content/index.ts` file
  3. Global CSS design tokens (colors, typography, spacing) are defined and applied to the base document
  4. Directory structure (`sections/`, `ui/`, `content/`, `hooks/`) exists and matches the intended architecture
**Plans:** 1 plan
Plans:
- [x] 01-01-PLAN.md — Scaffold Vite project, create typed content module, define design tokens

### Phase 2: UI Primitives
**Goal**: Shared UI components exist and are individually verifiable before any section consumes them
**Depends on**: Phase 1
**Requirements**: LAYOUT-01, LAYOUT-02, LAYOUT-04
**Success Criteria** (what must be TRUE):
  1. A sticky header renders with anchor navigation links that smooth-scroll to section IDs on desktop
  2. A hamburger menu appears on mobile and toggles open/closed showing the same navigation links
  3. Button, Card, SectionWrapper, and MessengerButtons components render correctly in isolation with their prop variants
  4. The layout is verifiably responsive: no horizontal overflow at 375px viewport width
**Plans:** 4/4 plans executed
Plans:
- [x] 02-01-PLAN.md — Install Vitest + RTL, configure SCSS loadPaths, add $header-height token
- [x] 02-02-PLAN.md — Header component with sticky nav, hamburger menu, and accessibility
- [x] 02-03-PLAN.md — Stateless UI primitives (Button, Card, SectionWrapper, MessengerButtons)
- [x] 02-04-PLAN.md — Wire test harness and visual verification checkpoint

### Phase 3: Sections
**Goal**: Every page section is fully implemented, displays correct placeholder content, and works on mobile and desktop
**Depends on**: Phase 2
**Requirements**: HERO-01, HERO-02, SERV-01, SERV-02, ABOUT-01, ABOUT-02, WHY-01, WHY-02, CONT-01, CONT-02, CONT-03, CONT-04, FOOT-01
**Success Criteria** (what must be TRUE):
  1. Hero section displays a problem-focused Russian headline, subheadline, and a CTA button that navigates to the contact section
  2. Services section shows 8 practice area cards each with a title and one-sentence description in Russian
  3. About section shows a photo placeholder, biography text, and the three jurisdictions (РФ, Кипр, ОАЭ) with 20+ years stated
  4. Why Me section lists 3-5 differentiators emphasising Russian-language service and cross-jurisdiction expertise
  5. Contact section has a 3-field form (name, contact method, message) that shows a stub confirmation after submission, with WhatsApp and Telegram deep-link buttons visible alongside it
**Plans**: TBD

### Phase 4: Assembly and Deploy
**Goal**: The full page is assembled, passes a "looks done but isn't" checklist, and is live on Cloudflare Pages
**Depends on**: Phase 3
**Requirements**: (integration phase — all v1 requirements delivered by Phases 1-3; this phase wires and ships them)
**Success Criteria** (what must be TRUE):
  1. All sections render in correct order and anchor navigation links from the header land on the correct sections with no sticky header overlap
  2. WhatsApp and Telegram deep-link buttons open the correct apps when tapped on a real mobile device
  3. The page title is set to the lawyer's name/service — not the default "React App"
  4. The site is live at a public Cloudflare Pages URL and loads without errors on mobile and desktop
**Plans**: TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 1/1 | Complete | 2026-03-11 |
| 2. UI Primitives | 4/4 | Complete | 2026-03-11 |
| 3. Sections | 0/TBD | Not started | - |
| 4. Assembly and Deploy | 0/TBD | Not started | - |
