# Project Research Summary

**Project:** Yurist v UAE — Private Lawyer Landing Page
**Domain:** React SPA marketing landing page — legal services, UAE, Russian-speaking audience
**Researched:** 2026-03-11
**Confidence:** HIGH

## Executive Summary

This is a single-page marketing site for a solo practitioner lawyer serving Russian-speaking expats in the UAE. The product is a trust-conversion tool, not an application: its sole job is to convince a skeptical, mobile-first visitor to make contact within the first 30 seconds. Expert consensus on legal landing pages is unambiguous — the page must address the visitor's problem in the hero, provide scannable proof of credibility (credentials, jurisdictions, real photo), and reduce friction to contact to near zero via WhatsApp and Telegram deep links. The Russian-speaking UAE audience specifically prefers messenger-first contact over email forms, making WhatsApp and Telegram the primary CTAs and the contact form secondary.

The recommended technical approach is a React 19 + Vite 7 SPA with Tailwind CSS v4, react-hook-form v7 + zod v4 for the contact form, and deployment to Cloudflare Pages. This is the minimal, well-matched stack: no router needed (native anchor links suffice), no state management library needed (one form = one custom hook), and no CSS-in-JS overhead. The total bundle should be well under 150 KB gzipped. The entire project can be scaffolded and deployed in a single focused session.

The main risks are not technical — they are content and UX. The hero copy must be problem-focused, not biography-focused. The contact form must stay at 3 fields maximum. All copy must be Russian-language throughout. The component structure must separate all text content into a single `content/index.ts` file from day one, because the lawyer will almost certainly supply real copy after initial build. Doing this wrong means touching every component file; doing it right means editing one file.

---

## Key Findings

### Recommended Stack

The stack is lean and justified. React 19 + Vite 7 is the standard scaffolding for a React SPA in 2026. Tailwind CSS v4 (stable since January 2025) replaces config files with a CSS-native setup and is the right choice for a bespoke professional design without heavy component library dependencies. React Hook Form v7 + Zod v4 is the minimal, high-performance solution for the single contact form.

**Core technologies:**
- **React 19.2.4:** UI rendering — current stable, ref-as-prop, no `forwardRef` boilerplate
- **Vite 7.3.1:** Build tool — sub-100ms HMR, fastest for React SPA; CRA is unmaintained and must not be used
- **TypeScript 5.x:** Type safety — standard in 2026; catches prop/form mismatches at compile time
- **Tailwind CSS 4.2.1:** Styling — CSS-native config, Lightning CSS engine, no `tailwind.config.js` needed
- **react-hook-form 7.71.1 + zod 4.3.6:** Form validation — uncontrolled inputs, zero dependencies, 14x faster parsing than zod v3
- **Cloudflare Pages (free):** Deployment — unlimited bandwidth, 300+ PoPs (fast in Russia, UAE, Europe simultaneously)

**Key version constraint:** `@hookform/resolvers` must be v5.2.2+ for zod v4 compatibility (v5.2.0 had a bug).

**Do not use:** Create React App, React Router, styled-components, Bootstrap/MUI, Formik, Redux/Zustand, or any third-party chat widget.

See `.planning/research/STACK.md` for full stack rationale and installation commands.

### Expected Features

The feature set is small and well-defined. Every section maps directly to a trust-building or conversion-facilitating purpose.

**Must have (table stakes) — v1 launch:**
- Hero section with problem-focused headline + CTA — first 5 seconds must answer "what's in it for me?"
- Sticky navigation with anchor links — wayfinding; 4–5 links max
- Services section — 8 practice area cards (title + 1-sentence description, scannable format)
- About/bio section — real photo placeholder + credentials (20+ years, RF/Cyprus/UAE jurisdictions)
- "Why me" differentiators section — 3–5 points addressing language barrier and cross-jurisdiction expertise
- Contact form — name + contact method + optional message (3 fields maximum; stub confirmation state)
- WhatsApp + Telegram direct-contact buttons — primary CTA for this audience
- Footer — phone, email, messenger links
- Mobile-responsive layout — mobile-first; 375px is the mandatory test viewport

**Should have (competitive differentiators):**
- Numerical trust indicators ("20+ лет", "3 юрисдикции", "200+ дел") — scannable proof, not vague claims
- Jurisdiction + language emphasis in hero subheadline ("консультирую на русском языке")
- Practice-area specificity in service cards — client problem language, not legal taxonomy

**Defer to v1.x (after launch, with real content):**
- Real headshot photo — replace placeholder when available; critical for trust
- Client testimonials (2–3 anonymised) — increases conversion by ~34%
- Real numerical statistics confirmed with the lawyer

**Defer to v2+:**
- English-language version — only if non-Russian audience is targeted
- Blog/articles section — only if SEO strategy is adopted
- Analytics integration

**Anti-features to exclude from v1:** multi-language toggle, live chat widget, cookie banner, case results portfolio, social media feed embeds, complex animations.

See `.planning/research/FEATURES.md` for full feature matrix and dependency map.

### Architecture Approach

The architecture is a flat section-composition SPA with a strict content-config separation pattern. `App.tsx` is a linear assembly of 7 section components. All Russian-language copy lives in a single typed `content/index.ts` file — this is the most important structural decision, as the client will supply real copy after the initial build. Shared UI primitives (`Button`, `Card`, `SectionWrapper`, `MessengerButtons`) are separated from business-context sections. The contact form's state and validation logic lives in a `useContactForm` hook, not inside the `Contact` component.

**Major components:**
1. `content/index.ts` — all Russian-language copy as a typed object; single file to update when real copy arrives
2. `components/sections/` — Header, Hero, About, Services, WhyMe, Contact, Footer (one file per section)
3. `components/ui/` — Button, Card, SectionWrapper, MessengerButtons (stateless primitives, props-only)
4. `hooks/useContactForm.ts` — form state, validation, submission stub (isolated from render tree)
5. `App.tsx` — flat linear assembly of sections; no routing, no lazy loading needed at this scale

**Key patterns:**
- No React Router — native `id` anchors + CSS `scroll-behavior: smooth` handles all navigation
- No global state management — `useContactForm` local hook is the only stateful element
- Messenger links are plain `<a>` tags with deep-link URLs, not SDK components
- Sections import content directly from `content/index.ts`; no props bus through `App.tsx`

**Build order (bottom-up):** `content/index.ts` → `ui/` components → `globals.css` → Header → Hero → About → Services → WhyMe → Contact + `useContactForm` → Footer → `App.tsx` assembly.

See `.planning/research/ARCHITECTURE.md` for component diagram, data flow, and scaling path.

### Critical Pitfalls

1. **Hero copy is lawyer-centric, not visitor-centric** — H1 must name the visitor's problem or situation ("Открываете бизнес в ОАЭ?"), not the lawyer's credentials. Address in the content/copy phase before implementing the hero section. Approve Russian-language placeholder copy before coding hero JSX.

2. **Contact form with more than 3 fields** — Each additional field reduces submission rate. Limit strictly to: name, contact method (phone/WhatsApp), optional message. Enforce this constraint in the component spec before building. Remove company name, country, service dropdown, and any other qualification fields.

3. **Multiple competing CTAs without visual hierarchy** — With two contact channels (form + messengers), without hierarchy both compete and neither converts. Establish: primary = WhatsApp/Telegram direct link, secondary = form, tertiary = footer info. Define visual weight in component spec before building.

4. **Anchor scroll offset bug (fixed header obscures section heading)** — Native anchor scroll fires before accounting for the sticky header height (~80px). Add `scroll-margin-top: 80px` to every section. Test navigation from every section to every other section on both desktop and mobile.

5. **Mobile-first not followed** — 67% of legal service searches happen on mobile. Build every section at 375px first, then expand. Minimum touch target: 44x44px. Test floating messenger buttons for overlap with form submit on small screens.

6. **Monolithic component structure** — `App.tsx` with all sections inlined becomes unreviable and breaks all diffs. Split into section component files from day one, before any content is added. This is the highest-recovery-cost pitfall if caught late.

See `.planning/research/PITFALLS.md` for integration gotchas (WhatsApp URL format: no `+` prefix; Telegram URL: no `@` symbol), performance traps, and the "Looks Done But Isn't" checklist.

---

## Implications for Roadmap

Based on the combined research, a 4-phase structure maps cleanly to the dependency order and pitfall prevention strategy.

### Phase 1: Foundation and Content Structure
**Rationale:** Architecture research specifies building from the bottom of the dependency tree. `content/index.ts` has zero dependencies and everything else depends on it. Pitfalls research flags monolithic structure as the highest recovery-cost mistake — prevent it on day one. This phase establishes the project scaffold before any UI is written.
**Delivers:** Vite + React + TypeScript + Tailwind project scaffolded; directory structure (`sections/`, `ui/`, `content/`, `hooks/`); `content/index.ts` populated with Russian-language placeholder copy for all sections; `globals.css` with design tokens (colors, typography, spacing); no visible UI yet.
**Addresses:** All features (copy lives here before rendering)
**Avoids:** Monolithic `App.tsx` pitfall; inline-copy-in-JSX pitfall; content handoff pain

### Phase 2: Shared UI Primitives
**Rationale:** Sections cannot be built until the `Button`, `Card`, `SectionWrapper`, and `MessengerButtons` components exist. Building primitives first means every section can consume them immediately and consistently. Stack research confirms Tailwind v4 utility approach — no per-component CSS files.
**Delivers:** `Button` (primary/outline/ghost variants), `Card` (icon + title + description), `SectionWrapper` (consistent padding + `id` anchor + optional heading), `MessengerButtons` (`<a>` deep-link tags with correct WhatsApp/Telegram URL format)
**Uses:** Tailwind CSS v4 utilities exclusively; TypeScript props interfaces
**Avoids:** Competing CTA visual weight pitfall (define button variants here, not ad-hoc); messenger URL format gotcha (encode correctly once in `MessengerButtons`)

### Phase 3: Section Implementation
**Rationale:** With primitives and content ready, sections can be built independently in dependency order. Hero sets the visual tone; About and Services are static; WhyMe is similar to About; Contact is most complex and built last among sections.
**Delivers:** All 7 sections fully implemented (Header, Hero, About, Services, WhyMe, Contact, Footer); `useContactForm` hook with zod v4 validation; stub form confirmation state; anchor navigation with scroll offset fix; fully responsive mobile-first layout.
**Implements:** All P1 features from FEATURES.md (hero, navigation, services cards, about, why me, contact form, messenger buttons, footer)
**Avoids:** Hero-copy pitfall (copy sourced from `content/index.ts`, pre-approved in Phase 1); form field count pitfall (3 fields enforced in hook spec); anchor scroll offset bug (scroll-margin-top set per section); mobile-first pitfall (375px tested after each section)

### Phase 4: Assembly, Polish, and Deployment
**Rationale:** `App.tsx` assembly is the last step by design — sections are wired together after they are individually validated. Deployment to Cloudflare Pages is zero-config for a Vite SPA. This phase also covers the "Looks Done But Isn't" checklist items.
**Delivers:** `App.tsx` section assembly; anchor IDs verified to match Header nav links; page title and favicon set (not "React App"); external links have `rel="noopener noreferrer"`; Cloudflare Pages deployment configured and live.
**Uses:** Cloudflare Pages free tier; git-connected deployment
**Avoids:** "Looks Done But Isn't" failures (contact form confirmation state, messenger links tested on real device, mobile layout verified, favicon set)

### Phase Ordering Rationale

- Content-first order (Phase 1) directly prevents the most expensive pitfall (monolithic structure + copy scattered in JSX) and front-loads the client dependency (copy approval).
- Primitives-before-sections (Phase 2 before 3) ensures consistent design tokens and eliminates redundant styling decisions in each section.
- Contact form last within Phase 3 (most complex section) allows the simpler sections to validate the overall layout and content structure first.
- Assembly last (Phase 4) keeps `App.tsx` as an integration test, not a development surface.

### Research Flags

**Phases with well-documented patterns (skip research-phase):**
- **Phase 1 (Foundation):** Standard Vite + React + TypeScript + Tailwind v4 scaffolding; installation commands fully documented in STACK.md; no ambiguity.
- **Phase 2 (Primitives):** Standard Tailwind utility component patterns; no research needed.
- **Phase 3 (Sections — static sections):** Hero, About, WhyMe, Footer are static composition; standard patterns apply.
- **Phase 4 (Deployment):** Cloudflare Pages with Vite SPA is zero-config; documented in STACK.md.

**Phases that may benefit from targeted research during planning:**
- **Phase 3 (Contact form):** react-hook-form v7 + zod v4 + `@hookform/resolvers` v5 integration has specific version constraints (resolvers v5.2.2+, not 5.2.0). Worth confirming exact resolver config pattern before implementation.
- **Phase 3 (Anchor navigation with sticky header):** The `scroll-margin-top` CSS approach is correct per PITFALLS.md, but the exact pixel value depends on the rendered header height. May need a CSS custom property tied to a header height token.

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All versions verified against official release pages. Version compatibility table in STACK.md is explicit and cross-referenced. One known version constraint: resolvers v5.2.2 (not 5.2.0). |
| Features | HIGH (table stakes), MEDIUM (differentiators) | Table stakes are consensus across multiple authoritative legal marketing sources. UAE/Russian-specific differentiators (messenger-first CTA) are MEDIUM — inferred from competitor observation and audience behaviour patterns rather than A/B test data. |
| Architecture | HIGH | Patterns are standard and well-documented for React SPA at this scale. No novel integration points. Content-config separation is a proven practice. |
| Pitfalls | HIGH (technical), MEDIUM (UX/conversion) | Technical pitfalls (anchor scroll offset, messenger URL format) are verified implementation facts. UX conversion figures (86% form completion increase with 3 vs 7 fields) are from legal marketing sources — MEDIUM confidence but directionally consistent across multiple sources. |

**Overall confidence:** HIGH

### Gaps to Address

- **Real copy approval:** All placeholder text must be reviewed and approved by the client before any section goes live. The architecture isolates this to `content/index.ts`, but the dependency on the client is real. Flag in project brief.
- **Real headshot photo:** The About section is structurally incomplete without a real photo. The photo slot must be dimensioned correctly from day one (see PITFALLS.md pitfall 6), but the content gap remains until the client provides it.
- **Exact WhatsApp/Telegram numbers:** Messenger deep links require the actual phone number and Telegram handle. Placeholders work for development; these must be confirmed before any sharing of preview links.
- **Actual statistics:** Numerical trust indicators ("200+ дел", specific years) must be confirmed with the lawyer before publishing. Do not invent numbers.
- **Form backend (post-v1):** v1 contact form is a stub. If real form submission is needed, EmailJS or Formspree via `useContactForm.ts` is the planned path (see ARCHITECTURE.md scaling table). No research gap — path is documented.

---

## Sources

### Primary (HIGH confidence)
- https://vite.dev/releases — Vite v7.3.1 current stable
- https://tailwindcss.com/blog/tailwindcss-v4 — Tailwind v4 stable release Jan 2025
- https://react.dev/blog/2025/10/01/react-19-2 — React 19.2 release
- https://zod.dev/v4 — Zod v4 release notes and API
- https://github.com/react-hook-form/resolvers — resolvers v5.2.2 zod v4 support
- https://www.clio.com/blog/lawyer-landing-page/ — legal landing page conversion best practices

### Secondary (MEDIUM confidence)
- https://www.digitalapplied.com/blog/vercel-vs-netlify-vs-cloudflare-pages-comparison — platform comparison
- https://growlaw.co/blog/lawyer-landing-page-guide — legal marketing conversion tactics
- https://www.bestlawyers.com/article/common-law-firm-landing-page-problems/6603 — common landing page failures
- https://aimanyes.org/en — direct competitor observation (Russian-speaking UAE lawyer)
- https://webris.org/landing-page-guide/ — lawyer landing page conversion framework
- https://www.weply.chat/blog/contact-form-7-pitfalls-to-avoid — contact form conversion research
- https://gajus.medium.com/making-the-anchor-links-work-in-spa-applications — SPA anchor navigation patterns
- https://blog.croct.com/post/best-react-form-libraries — react-hook-form vs Formik 2026

---
*Research completed: 2026-03-11*
*Ready for roadmap: yes*
