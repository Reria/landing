# Phase 2: UI Primitives - Research

**Researched:** 2026-03-11
**Domain:** React component authoring, SCSS architecture, responsive navigation, accessibility
**Confidence:** HIGH

## Summary

Phase 2 builds the shared UI layer that every section in Phase 3 will consume. The phase has two distinct concerns: (1) a stateful Header component with sticky positioning and a hamburger-toggled mobile menu, and (2) several stateless display primitives (Button, Card, SectionWrapper, MessengerButtons). The project uses React 19, TypeScript, SCSS with `@use`, and no UI library — all patterns must be hand-authored.

The Header is the most complex piece. It requires sticky CSS positioning, anchor-link smooth-scroll with `scroll-padding-top` to compensate for the header height, hamburger toggle state with proper ARIA attributes, outside-click and Escape-key close handlers, and a body-scroll lock for the mobile overlay. The stateless primitives are straightforward prop-typed components with co-located SCSS partials.

No test infrastructure exists yet — Vitest + React Testing Library must be installed as part of a Wave 0 setup task before any component tests can run.

**Primary recommendation:** Author all components in `src/components/ui/` with co-located `.scss` partials imported via SCSS `@use '../../../styles/variables' as *`. Use a custom `useOutsideClick` hook in `src/hooks/` to close the mobile menu. Apply `scroll-padding-top` on `html` equal to the header height to fix anchor offset. Install Vitest + jsdom + React Testing Library in Wave 0.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| LAYOUT-01 | Sticky header с навигацией по секциям через anchor-ссылки | CSS `position: sticky`, `scroll-padding-top`, `content/index.ts` nav links already defined |
| LAYOUT-02 | Mobile-first адаптивная верстка (десктоп + мобильные устройства) | SCSS `$breakpoint-md: 768px` token already defined; test at 375px viewport |
| LAYOUT-04 | Бургер-меню на мобильных устройствах | React `useState` toggle, ARIA attributes, outside-click hook |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.2 (installed) | Component authoring | Project baseline |
| TypeScript | ~5.9 (installed) | Prop typing | Project baseline |
| sass | ^1.98 (installed) | SCSS compilation | Decided in Phase 1 — SASS over Tailwind |

### Testing (Wave 0 install)
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| vitest | ^3.x | Test runner, Vite-native | All unit/component tests |
| @vitest/ui | ^3.x | Test UI (optional) | Developer convenience |
| jsdom | ^26.x | DOM environment for tests | Required for RTL |
| @testing-library/react | ^16.x | Component render/query | All component isolation tests |
| @testing-library/user-event | ^14.x | User interaction simulation | Toggle, click-outside tests |
| @testing-library/jest-dom | ^6.x | DOM matchers (toBeVisible etc.) | All component assertions |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| hand-rolled hamburger | react-burger-menu | Library adds ~18 KB; overkill for a single toggle; less control over SCSS styling |
| useRef + addEventListener | react-outside-click-handler | Library is fine but unnecessary for one use-case; custom hook is < 15 lines |
| scroll-padding-top | scroll-margin-top per section | scroll-padding-top on html is one declaration; scroll-margin-top requires it on every section target — more maintenance |

**Installation (Wave 0):**
```bash
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── components/
│   ├── ui/                    # Phase 2 outputs
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   └── Header.scss
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.scss
│   │   ├── Card/
│   │   │   ├── Card.tsx
│   │   │   └── Card.scss
│   │   ├── SectionWrapper/
│   │   │   ├── SectionWrapper.tsx
│   │   │   └── SectionWrapper.scss
│   │   └── MessengerButtons/
│   │       ├── MessengerButtons.tsx
│   │       └── MessengerButtons.scss
│   └── sections/              # Phase 3 — empty now
├── hooks/
│   └── useOutsideClick.ts     # Close menu on outside click
├── styles/
│   ├── variables.scss         # Phase 1 tokens
│   ├── base.scss              # Phase 1 base reset
│   └── index.scss             # Phase 1 entry
├── content/
│   └── index.ts               # Phase 1 content
├── App.tsx
└── main.tsx
tests/
└── components/
    └── ui/
        ├── Header.test.tsx
        ├── Button.test.tsx
        ├── Card.test.tsx
        ├── SectionWrapper.test.tsx
        └── MessengerButtons.test.tsx
```

### Pattern 1: Co-located SCSS partial with `@use` variables
**What:** Each component owns its `.scss` file beside the `.tsx`. Variables imported from the global SCSS token file using `@use`.
**When to use:** Always — this is the project convention established in Phase 1 with `@use 'variables' as *`.
**Example:**
```scss
// Header.scss
@use '../../../styles/variables' as *;

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: $white;
  border-bottom: 1px solid $neutral-100;
  height: 4rem;
}
```

### Pattern 2: Sticky header with anchor offset
**What:** `position: sticky; top: 0` on the header. `scroll-padding-top` on the `html` element equal to the header height prevents anchor targets from hiding behind the header.
**When to use:** Any page with a sticky header and anchor navigation.
**Example:**
```scss
// base.scss addition
html {
  scroll-behavior: smooth;       // already set in Phase 1
  scroll-padding-top: 4rem;      // match header height exactly
}

// Header.scss
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: 4rem;
}
```

### Pattern 3: Hamburger toggle with ARIA
**What:** React `useState` boolean drives open/closed state. Button has `aria-expanded` and `aria-label`. Nav overlay has `aria-hidden` inverse of open state.
**When to use:** Any mobile navigation drawer.
**Example:**
```tsx
// Header.tsx (simplified)
const [menuOpen, setMenuOpen] = useState(false);

<button
  className="header__hamburger"
  aria-expanded={menuOpen}
  aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
  onClick={() => setMenuOpen(prev => !prev)}
>
  <span />
  <span />
  <span />
</button>

<nav
  className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}
  aria-hidden={!menuOpen}
>
  {content.nav.links.map(link => (
    <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
      {link.label}
    </a>
  ))}
</nav>
```

### Pattern 4: Outside-click hook
**What:** Custom hook with `useRef` + `useEffect` to close the menu when user taps anywhere outside the header.
**When to use:** Any dismissible overlay/drawer.
**Example:**
```ts
// hooks/useOutsideClick.ts
import { useEffect, RefObject } from 'react';

export function useOutsideClick(
  ref: RefObject<HTMLElement | null>,
  handler: () => void,
  enabled: boolean
) {
  useEffect(() => {
    if (!enabled) return;
    const listener = (e: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return;
      handler();
    };
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler, enabled]);
}
```

### Pattern 5: Escape key close
**What:** `useEffect` that adds a `keydown` listener for Escape while the menu is open.
**When to use:** Any modal/drawer for accessibility — keyboard users must be able to close the menu.
**Example:**
```tsx
useEffect(() => {
  if (!menuOpen) return;
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') setMenuOpen(false);
  };
  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}, [menuOpen]);
```

### Pattern 6: Body scroll lock (simple, no library)
**What:** When mobile menu opens, apply `overflow: hidden` to `document.body`. Restore on close. A `useEffect` cleanup handles unmount.
**When to use:** Full-viewport mobile overlay menus.
**Example:**
```tsx
useEffect(() => {
  document.body.style.overflow = menuOpen ? 'hidden' : '';
  return () => { document.body.style.overflow = ''; };
}, [menuOpen]);
```
Note: iOS Safari ignores `overflow: hidden` on body in some scenarios. For a landing page (not an app), this simple approach is acceptable. A full `body-scroll-lock` library is out of scope for this project.

### Anti-Patterns to Avoid
- **`position: fixed` for the header:** Forces manual offset on every section and breaks normal flow. Use `position: sticky` instead.
- **Anchor href without `scroll-padding-top`:** Links scroll to the right element but the sticky header covers it. Always set `scroll-padding-top` on `html`.
- **Setting `menuOpen` directly on click from nav links without closing menu:** The overlay stays open after user selects a link. Always call `setMenuOpen(false)` on nav link click.
- **CSS modules for this project:** Phase 1 established global SCSS with `@use`. Using `.module.scss` would contradict that convention. Stick with BEM class names and co-located SCSS partials.
- **Desktop nav visible in DOM with `display: none` on mobile:** `display: none` removes elements from accessibility tree. Use `aria-hidden` + CSS transform/translate for the mobile overlay, or accept `display: none` with explicit `visibility: hidden` for AOM removal.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Smooth scroll to anchor | JS scrollIntoView logic | CSS `scroll-behavior: smooth` (already in base.scss) | Already configured in Phase 1; native browser handles it |
| Anchor offset under sticky header | JS offset calculations | CSS `scroll-padding-top: 4rem` on `html` | Single CSS declaration, browser-native, no JS required |
| Outside-click detection | Direct event listener in component | `useOutsideClick` custom hook | Reusable across any dismissible element; hook abstraction keeps Header clean |
| Test DOM environment | manual DOM setup | jsdom via vitest config | Built into the testing stack |

**Key insight:** The sticky header + anchor offset problem is purely solved by one CSS line. Any JS-based offset calculation will be fragile when header height changes.

## Common Pitfalls

### Pitfall 1: Anchor links hidden behind sticky header
**What goes wrong:** User clicks nav link, page scrolls so the section heading sits behind the header.
**Why it happens:** `position: sticky` reserves its height but scroll targets land at the top of the viewport, not below the header.
**How to avoid:** Add `scroll-padding-top: 4rem` to `html` in `base.scss`. The `4rem` value must match the header's actual height — define both as a SCSS variable.
**Warning signs:** Section title invisible after clicking nav link; visible only after manual scroll-up.

### Pitfall 2: Mobile menu not closing on navigation
**What goes wrong:** User taps a nav link, page scrolls but the overlay stays open.
**Why it happens:** The anchor `href` triggers scroll but no state update closes the menu.
**How to avoid:** Add `onClick={() => setMenuOpen(false)}` to every nav `<a>` inside the mobile menu.
**Warning signs:** Menu is stuck open after visiting any section.

### Pitfall 3: Hamburger still visible on desktop
**What goes wrong:** Hamburger button renders on wide viewports.
**Why it happens:** Missing media query to hide it above `$breakpoint-md`.
**How to avoid:** `.header__hamburger { display: none; } @media (max-width: $breakpoint-md - 1px) { .header__hamburger { display: flex; } .header__nav { display: none; } .header__nav--open { display: flex; } }`
**Warning signs:** Both hamburger and desktop nav links visible simultaneously.

### Pitfall 4: SCSS `@use` path depth
**What goes wrong:** `@use '../styles/variables' as *` works in `src/App.scss` but fails in `src/components/ui/Header/Header.scss`.
**Why it happens:** Relative paths vary by depth. `Header.scss` is three levels deep: needs `../../../styles/variables`.
**How to avoid:** Use a consistent relative path from each component's location. Alternatively, configure Vite's `css.preprocessorOptions.scss.loadPaths` to allow `@use 'variables' as *` without relative paths.
**Warning signs:** Build error: `Can't find stylesheet to import`.

### Pitfall 5: ARIA state mismatch
**What goes wrong:** Screen reader announces wrong state (menu says "expanded" when closed).
**Why it happens:** `aria-expanded` set to string `"false"` instead of boolean `false`, or inverted logic.
**How to avoid:** Use `aria-expanded={menuOpen}` (boolean) directly. Verify: `aria-expanded={false}` when closed, `aria-expanded={true}` when open.
**Warning signs:** Accessibility audit flags stale ARIA.

### Pitfall 6: No horizontal overflow check at 375px
**What goes wrong:** Components look fine at 768px but overflow at 375px iPhone SE width.
**Why it happens:** Fixed-width values, long text without wrapping, negative margins.
**How to avoid:** Test every component at 375px using browser DevTools device emulation before marking task complete. Add `max-width: 100%; overflow-x: hidden` to `.section-wrapper` as a safety net.
**Warning signs:** Horizontal scrollbar appears on mobile.

## Code Examples

Verified patterns from official sources and Phase 1 conventions:

### Button component with variants
```tsx
// Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export function Button({ children, variant = 'primary', href, onClick, type = 'button' }: ButtonProps) {
  if (href) {
    return <a href={href} className={`btn btn--${variant}`}>{children}</a>;
  }
  return (
    <button type={type} className={`btn btn--${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
```

### Card component
```tsx
// Card.tsx
interface CardProps {
  title: string;
  description: string;
}

export function Card({ title, description }: CardProps) {
  return (
    <article className="card">
      <h3 className="card__title">{title}</h3>
      <p className="card__description">{description}</p>
    </article>
  );
}
```

### SectionWrapper component
```tsx
// SectionWrapper.tsx
interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  return (
    <section id={id} className={`section-wrapper ${className}`.trim()}>
      <div className="section-wrapper__container">
        {children}
      </div>
    </section>
  );
}
```

### MessengerButtons component
```tsx
// MessengerButtons.tsx
interface MessengerButtonsProps {
  whatsappNumber: string;   // e.g. "79001234567"
  telegramHandle: string;   // e.g. "lawyeruae"
  whatsappLabel: string;    // from content module
  telegramLabel: string;    // from content module
}

export function MessengerButtons({ whatsappNumber, telegramHandle, whatsappLabel, telegramLabel }: MessengerButtonsProps) {
  return (
    <div className="messenger-buttons">
      <a
        href={`https://wa.me/${whatsappNumber}`}
        className="messenger-buttons__btn messenger-buttons__btn--whatsapp"
        target="_blank"
        rel="noopener noreferrer"
      >
        {whatsappLabel}
      </a>
      <a
        href={`https://t.me/${telegramHandle}`}
        className="messenger-buttons__btn messenger-buttons__btn--telegram"
        target="_blank"
        rel="noopener noreferrer"
      >
        {telegramLabel}
      </a>
    </div>
  );
}
```

### Vitest config
```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
  },
});
```

### Test setup file
```ts
// tests/setup.ts
import '@testing-library/jest-dom';
```

### Example component test
```tsx
// tests/components/ui/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from '../../../src/components/ui/Button/Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Получить консультацию</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Получить консультацию');
  });

  it('renders as anchor when href provided', () => {
    render(<Button href="#contact">Перейти</Button>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#contact');
  });
});
```

### Header hamburger toggle test
```tsx
// tests/components/ui/Header.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from '../../../src/components/ui/Header/Header';

describe('Header', () => {
  it('shows hamburger button on render', () => {
    render(<Header />);
    expect(screen.getByRole('button', { name: /открыть меню/i })).toBeInTheDocument();
  });

  it('toggles nav open when hamburger clicked', async () => {
    render(<Header />);
    const hamburger = screen.getByRole('button', { name: /открыть меню/i });
    await userEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');
  });
});
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `scroll-margin-top` per target element | `scroll-padding-top` on `html` | CSS Scroll Snap L3 — 2018, widely supported 2020 | One declaration instead of one per section |
| `@import` in SCSS | `@use` / `@forward` | Dart Sass 1.23+ (2019); `@import` deprecated 2021 | Phase 1 already uses `@use` — must continue |
| `position: fixed` header + body `padding-top` | `position: sticky` | CSS Positioned Layout Level 3 | Sticky doesn't break normal flow; no body padding needed |
| Jest + Babel for Vite projects | Vitest with jsdom | Vitest 1.0 (2023), 2.0 (2024) | Vite-native transforms; no Babel config |

**Deprecated/outdated:**
- SCSS `@import`: Must not be used — use `@use` as established in Phase 1.
- `position: fixed` for navigation: `position: sticky` is the current standard for sticky nav.

## Open Questions

1. **SCSS load path configuration**
   - What we know: Vite supports `css.preprocessorOptions.scss.additionalData` and `loadPaths`
   - What's unclear: Whether it's worth configuring to avoid relative `../../../styles/variables` paths
   - Recommendation: Configure `vite.config.ts` to add `src/styles` as a load path so components can `@use 'variables' as *` without relative traversal. This is a Wave 0 task.

2. **Header height as shared SCSS variable**
   - What we know: Header height (`4rem`) must match `scroll-padding-top` exactly
   - What's unclear: Whether to define `$header-height: 4rem` in `variables.scss` or inline it
   - Recommendation: Add `$header-height: 4rem` to `src/styles/variables.scss` and reference it in both `base.scss` (scroll-padding-top) and `Header.scss`.

3. **WhatsApp/Telegram real credentials**
   - What we know: Placeholder values exist; real phone/handle needed for deep links to work
   - What's unclear: When client will provide these
   - Recommendation: MessengerButtons component accepts props for the numbers/handles; the App wires in placeholder values from content module. No blocker for Phase 2.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest ^3.x + React Testing Library ^16.x |
| Config file | `vitest.config.ts` (does not exist — Wave 0 task) |
| Quick run command | `npx vitest run --reporter=verbose` |
| Full suite command | `npx vitest run` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| LAYOUT-01 | Sticky header renders with nav links | unit | `npx vitest run tests/components/ui/Header.test.tsx` | Wave 0 |
| LAYOUT-02 | No horizontal overflow at 375px | smoke/manual | Manual DevTools check at 375px | N/A — manual |
| LAYOUT-04 | Hamburger toggles open/closed with correct ARIA | unit | `npx vitest run tests/components/ui/Header.test.tsx` | Wave 0 |
| — | Button renders variants correctly | unit | `npx vitest run tests/components/ui/Button.test.tsx` | Wave 0 |
| — | Card renders title + description | unit | `npx vitest run tests/components/ui/Card.test.tsx` | Wave 0 |
| — | SectionWrapper renders with id and children | unit | `npx vitest run tests/components/ui/SectionWrapper.test.tsx` | Wave 0 |
| — | MessengerButtons render correct href deep links | unit | `npx vitest run tests/components/ui/MessengerButtons.test.tsx` | Wave 0 |

### Sampling Rate
- **Per task commit:** `npx vitest run` (all tests, fast)
- **Per wave merge:** `npx vitest run`
- **Phase gate:** All tests green + manual 375px overflow check before `/gsd:verify-work`

### Wave 0 Gaps
- [ ] `vitest.config.ts` — Vitest configuration with jsdom environment
- [ ] `tests/setup.ts` — `@testing-library/jest-dom` import
- [ ] `tests/components/ui/Header.test.tsx` — covers LAYOUT-01, LAYOUT-04
- [ ] `tests/components/ui/Button.test.tsx` — covers Button variants
- [ ] `tests/components/ui/Card.test.tsx` — covers Card render
- [ ] `tests/components/ui/SectionWrapper.test.tsx` — covers SectionWrapper
- [ ] `tests/components/ui/MessengerButtons.test.tsx` — covers deep-link hrefs
- [ ] Framework install: `npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom`
- [ ] Add `"test": "vitest run"` to `package.json` scripts

## Sources

### Primary (HIGH confidence)
- MDN Web Docs — `scroll-padding-top`: https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top
- MDN Web Docs — `position: sticky`: https://developer.mozilla.org/en-US/docs/Web/CSS/position
- WAI-ARIA 1.2 — button role, `aria-expanded`: https://www.w3.org/TR/wai-aria-1.2/#aria-expanded
- Phase 1 codebase — variables.scss, base.scss (verified by direct file read)
- Vitest official docs — https://vitest.dev/guide/

### Secondary (MEDIUM confidence)
- gomakethings.com — `scroll-padding-top` one-line fix: https://gomakethings.com/how-to-prevent-anchor-links-from-scrolling-behind-a-sticky-header-with-one-line-of-css/ (verified against MDN)
- DEV Community — hamburger SASS BEM pattern in React: https://medium.com/nerd-for-tech/sass-burger-menu-in-react-6c6af7ded570
- Hex Shift / Medium — custom `useOutsideClick` hook pattern (Aug 2025): https://hexshift.medium.com/how-to-handle-clicks-outside-a-component-in-react-with-a-custom-hook-fb4f0c23e0f0

### Tertiary (LOW confidence)
- CSS-Tricks — body scroll prevention: https://css-tricks.com/prevent-page-scrolling-when-a-modal-is-open/ (iOS caveat noted; acceptable for landing page)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — React 19 / SCSS / TypeScript already installed and in use; Vitest is the standard for Vite projects
- Architecture: HIGH — BEM + co-located SCSS is what Phase 1 established; sticky + scroll-padding-top is CSS-standard
- Pitfalls: HIGH — anchor offset and menu-close-on-link-click are well-documented and directly verifiable

**Research date:** 2026-03-11
**Valid until:** 2026-06-11 (stable CSS features; React 19 API is stable)
