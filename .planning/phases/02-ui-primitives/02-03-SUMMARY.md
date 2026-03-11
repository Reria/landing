---
phase: 02-ui-primitives
plan: 03
subsystem: ui
tags: [react, typescript, scss, vitest, testing-library, bem, mobile-first]

# Dependency graph
requires:
  - phase: 02-01
    provides: vitest config, jsdom setup, SCSS loadPaths for @use 'variables' as *
  - phase: 01-foundation
    provides: SCSS design tokens in variables.scss (colors, spacing, breakpoints)
provides:
  - Button component with primary/secondary variants and href anchor support
  - Card component for service item display
  - SectionWrapper component for anchor-navigable page sections
  - MessengerButtons component with WhatsApp/Telegram deep-link buttons
  - 4 test files with 18 unit tests covering all component behaviors
affects: [03-sections, all Phase 3 section components consume these primitives]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - TDD with vitest + React Testing Library
    - BEM class names with co-located SCSS partials
    - SCSS @use 'variables' as * (via configured loadPaths)
    - Named exports from component files
    - Mobile-first responsive SCSS with $breakpoint-md

key-files:
  created:
    - src/components/ui/Button/Button.tsx
    - src/components/ui/Button/Button.scss
    - src/components/ui/Card/Card.tsx
    - src/components/ui/Card/Card.scss
    - src/components/ui/SectionWrapper/SectionWrapper.tsx
    - src/components/ui/SectionWrapper/SectionWrapper.scss
    - src/components/ui/MessengerButtons/MessengerButtons.tsx
    - src/components/ui/MessengerButtons/MessengerButtons.scss
    - tests/components/ui/Button.test.tsx
    - tests/components/ui/Card.test.tsx
    - tests/components/ui/SectionWrapper.test.tsx
    - tests/components/ui/MessengerButtons.test.tsx
  modified:
    - src/hooks/useOutsideClick.ts

key-decisions:
  - "Button renders as <a> when href provided, <button> otherwise — single component for both link and action use-cases"
  - "SectionWrapper uses overflow-x: hidden as mobile safety net per research Pitfall 6"
  - "MessengerButtons accepts number/handle as props — placeholders from content module, real values pending client"

patterns-established:
  - "Named export from co-located .tsx file — no default exports"
  - "SCSS: @use 'variables' as * (not relative path) — loadPaths configured in vite.config.ts"
  - "BEM naming: .component, .component__element, .component--modifier"
  - "Mobile-first: base styles for mobile, @media (min-width) for desktop"

requirements-completed: [LAYOUT-02]

# Metrics
duration: 3min
completed: 2026-03-11
---

# Phase 02 Plan 03: UI Primitives Summary

**Four stateless React primitives (Button, Card, SectionWrapper, MessengerButtons) with BEM SCSS and 23 passing unit tests, delivering LAYOUT-02 mobile-first responsive foundation**

## Performance

- **Duration:** 3 min
- **Started:** 2026-03-11T20:31:55Z
- **Completed:** 2026-03-11T20:35:26Z
- **Tasks:** 2
- **Files modified:** 13

## Accomplishments

- Button component: renders as `<button>` or `<a href>` based on prop, primary/secondary variants, full-width on mobile
- Card component: renders article with h3 title and description, hover shadow effect
- SectionWrapper: section with id for anchor navigation, container div, overflow-x hidden mobile safety net
- MessengerButtons: WhatsApp (wa.me) and Telegram (t.me) deep-link buttons, stacked full-width on mobile
- 23 unit tests across 5 test files — all passing (includes Header tests from plan 02-02)

## Task Commits

Each task was committed atomically:

1. **Task 1: Button and Card components with tests** - `43d838b` (feat)
2. **Task 2: SectionWrapper and MessengerButtons components with tests** - `731e579` (feat)

_Note: TDD tasks — tests written first (RED), then implementation (GREEN), committed together per task._

## Files Created/Modified

- `src/components/ui/Button/Button.tsx` - Button with primary/secondary variant, href anchor support
- `src/components/ui/Button/Button.scss` - BEM styles, mobile full-width, darken hover
- `src/components/ui/Card/Card.tsx` - Article element with h3 title and p description
- `src/components/ui/Card/Card.scss` - White card with border, hover shadow
- `src/components/ui/SectionWrapper/SectionWrapper.tsx` - Section container with id prop and inner container div
- `src/components/ui/SectionWrapper/SectionWrapper.scss` - Section padding, container max-width, alternate backgrounds
- `src/components/ui/MessengerButtons/MessengerButtons.tsx` - WhatsApp and Telegram deep-link buttons
- `src/components/ui/MessengerButtons/MessengerButtons.scss` - Brand-colored buttons, mobile stacked layout
- `tests/components/ui/Button.test.tsx` - 6 tests: render, href, variants, onClick, type
- `tests/components/ui/Card.test.tsx` - 3 tests: h3 title, description, article element
- `tests/components/ui/SectionWrapper.test.tsx` - 4 tests: id attribute, children, className, container div
- `tests/components/ui/MessengerButtons.test.tsx` - 5 tests: hrefs, target/rel, label text
- `src/hooks/useOutsideClick.ts` - Fixed type-only import for verbatimModuleSyntax compliance

## Decisions Made

- Button uses single component for both link and action contexts — `href` prop switches rendering to `<a>`. This avoids separate `ButtonLink` component duplication.
- SectionWrapper applies `overflow-x: hidden` as defensive mobile safety net per research Pitfall 6 (375px overflow risk).
- MessengerButtons takes number/handle as props consumed from content module — real credentials are a blocker documented in STATE.md.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed type-only import in useOutsideClick.ts**
- **Found during:** Task 2 verification (`npm run build`)
- **Issue:** `RefObject` imported as value but TypeScript `verbatimModuleSyntax` requires type-only imports for type-only symbols
- **Fix:** Changed `import { useEffect, RefObject }` to `import { useEffect, type RefObject }`
- **Files modified:** `src/hooks/useOutsideClick.ts`
- **Verification:** `npm run build` succeeds after fix
- **Committed in:** `731e579` (Task 2 commit)

---

**Total deviations:** 1 auto-fixed (Rule 1 - Bug)
**Impact on plan:** Fix was necessary for build to pass. No scope creep — pre-existing file, caused by TypeScript strictness setting established in Phase 1.

## Issues Encountered

None — both components implemented cleanly following the research code examples.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- All 4 UI primitives are ready for Phase 3 section components to consume
- Button, Card, SectionWrapper, MessengerButtons are named exports importable by path
- Real WhatsApp number and Telegram handle still needed from client before launch (existing blocker in STATE.md)
- Phase 3 can begin immediately — no blockers from this plan

---
*Phase: 02-ui-primitives*
*Completed: 2026-03-11*
