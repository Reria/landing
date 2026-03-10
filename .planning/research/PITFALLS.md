# Pitfalls Research

**Domain:** React landing page — private legal services (UAE, Russian-speaking audience)
**Researched:** 2026-03-11
**Confidence:** HIGH (critical pitfalls), MEDIUM (domain-specific UX)

---

## Critical Pitfalls

### Pitfall 1: Hero Copy That Talks About the Lawyer, Not the Client's Problem

**What goes wrong:**
The hero headline becomes a professional biography opener — "20 years of experience in international law" — instead of addressing the visitor's immediate concern. The visitor bounces within seconds because the page doesn't speak to them.

**Why it happens:**
The lawyer is the subject-matter expert and the brief naturally comes from their perspective. Developers write what they're given. Without deliberate copy strategy, "about us" framing fills the above-the-fold space.

**How to avoid:**
Write hero copy from the visitor's point of view. The headline should name the visitor's situation or problem ("Открываете бизнес в ОАЭ?"), and the subheadline should state the resolution ("Юрист с 20-летним опытом — консультация по налогам, корпоративному праву и миграции"). The lawyer's credentials are supporting evidence, not the lead.

**Warning signs:**
- Hero H1 begins with "Я" (I) or the lawyer's name
- Credentials ("20 лет опыта") appear before any mention of what the visitor gets
- Placeholder text fills the hero with no approved copy in a README or brief

**Phase to address:**
Content/copy phase (before or during UI implementation). Block implementation of hero section until approved copy exists — even approved Russian-language placeholder beats generic Lorem Ipsum.

---

### Pitfall 2: Contact Form With Too Many Fields

**What goes wrong:**
The contact form collects name, phone, email, company, message, and optionally a service dropdown. Each additional field reduces submission rate. Research from legal landing pages shows reducing from 7 to 3 fields increases submissions by 86%.

**Why it happens:**
Developers add fields "in case the lawyer needs this information." The assumption is more data = better qualified lead. The reality is most visitors abandon the form entirely.

**How to avoid:**
Limit to 3 fields maximum: name, contact method (phone or WhatsApp number), optional message. The lawyer gets the contact details; everything else is discovered in the consultation call. If a service dropdown is added, make it optional.

**Warning signs:**
- Form has more than 4 fields
- Any field marked required beyond name + contact
- "Company name" or "Country" fields added for qualification purposes

**Phase to address:**
UI implementation phase. Enforce the 3-field constraint in the form component spec before building.

---

### Pitfall 3: Multiple Competing CTAs Splitting Attention

**What goes wrong:**
The page has a form submission button, a WhatsApp floating button, a Telegram link in the header, another WhatsApp in the footer, and a "Book consultation" button in the services section. Visitors face decision paralysis and convert at lower rates than pages with one dominant CTA.

**Why it happens:**
Two contact channels (form + messengers) are a feature of this project. Without hierarchy, both channels get equal visual weight and fragment user attention.

**How to avoid:**
Establish a CTA hierarchy. One primary CTA dominates each section (typically the messenger buttons for this audience, since Russian-speaking expats prefer WhatsApp/Telegram over email forms). The contact form is secondary — visible but not competing. The floating messenger button should be the persistent fallback.

**Warning signs:**
- Three or more CTA buttons visible simultaneously without visual hierarchy
- Form and messenger button given equal size/color/prominence
- Footer repeats all CTAs at identical visual weight as the hero

**Phase to address:**
Design/component phase. Define CTA hierarchy in component spec: primary (WhatsApp/Telegram direct link), secondary (form), tertiary (footer contact info).

---

### Pitfall 4: Anchor Navigation Broken in React SPA

**What goes wrong:**
Header navigation links (`#услуги`, `#обо-мне`, `#контакт`) do not scroll smoothly to the target section, or they work on first click but break after the page state changes, or the fixed header obscures the section heading after scroll.

**Why it happens:**
React SPAs manage the DOM differently from static HTML. The browser's native anchor behavior fires before React has finished rendering. Additionally, a fixed sticky header (common on landing pages) takes up ~60–80px that the scroll offset doesn't account for, making the target heading disappear behind the nav.

**How to avoid:**
Use `scrollIntoView()` with a `behavior: 'smooth'` option triggered from an onClick handler, or use the `react-scroll` library. Add a `scroll-margin-top` CSS property to each section equal to the header height (e.g., `scroll-margin-top: 80px`). Test navigation from every section to every other section, including on mobile.

**Warning signs:**
- Sections use `id` attributes and `<a href="#id">` without any JS scroll handler
- Header height is hardcoded in one place but not referenced by section CSS
- Navigation is tested only on desktop, not mobile (where header height may differ)

**Phase to address:**
UI implementation phase. Include scroll offset compensation in the header/nav component spec.

---

### Pitfall 5: Mobile Experience Treated as an Afterthought

**What goes wrong:**
Layout breaks or becomes unusable on screens under 400px. Text is too small to read. CTA buttons are too close together for touch targets. The services card grid overflows horizontally. WhatsApp/Telegram buttons overlap content.

**Why it happens:**
Development happens on a desktop browser. Mobile is checked once at the end. The Russian-speaking expat audience in UAE has high smartphone penetration; 67% of legal service searches happen on mobile.

**How to avoid:**
Build mobile-first: start with the 375px layout and expand to desktop. Test on actual device (or browser DevTools at 375px/390px) after every section is completed. Minimum touch target size: 44x44px (Apple HIG standard). Floating messenger buttons must not overlap the contact form submit button on small screens.

**Warning signs:**
- CSS uses fixed pixel widths for layout containers
- Media queries only exist for desktop breakpoints (`min-width`)
- Services section tested only as a grid, never as a single-column stack
- Floating button `z-index` or position not tested at 375px

**Phase to address:**
UI implementation phase. Enforce mobile-first CSS approach; include 375px viewport as a mandatory test checkpoint for each section.

---

### Pitfall 6: No Visual Trust Signals — Profile Photo and Credentials

**What goes wrong:**
The "About" section uses a generic icon or silhouette placeholder. The lawyer's credentials (bar admissions, jurisdictions, years of experience) are mentioned but not visually emphasized. The page looks like a template, not a professional's personal site. Legal services require high trust before any contact — a faceless page undermines conversion.

**Why it happens:**
The project starts with placeholder content by design. The risk is that the photo slot is coded as a decorative element (`<div class="avatar-placeholder">`) rather than a content slot with explicit dimensions and alt text, making it hard to swap in a real photo later without layout breakage.

**How to avoid:**
Design the photo slot with fixed or aspect-ratio dimensions (e.g., 300x300 circular crop) from the start. Use a professional-looking placeholder (a silhouette or initials avatar, not a broken image icon). Document in comments or a README that this slot must be replaced before launch. Credentials block should visually stand out: jurisdiction badges, years, practice areas as scannable items — not buried in paragraph text.

**Warning signs:**
- `<img src="" alt="">` with no dimensions in the About section
- Credentials written as a paragraph, not as a structured list or badge component
- "Photo coming soon" text label instead of a styled placeholder

**Phase to address:**
UI implementation phase (photo slot structure). Content handoff phase (real photo and credentials before any launch).

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Inline styles for one-off spacing | Fast to write | Impossible to maintain consistently; breaks responsive overrides | Never — use CSS classes or Tailwind utilities |
| Hardcoded Russian strings in JSX | Simple for single-language v1 | If EN is added later, every string must be found and extracted | Acceptable in v1; annotate with `// i18n: extract later` |
| Single monolithic `App.jsx` with all sections | Works for small page | Becomes unreadable past 3 sections; impossible to review diffs | Never — split into section components from day one |
| `<a href="tel:+971...">` without WhatsApp deep link | Phone dial works | Desktop users get a useless tel: link; WhatsApp link is better for this audience | Never for primary CTA — always use `wa.me` link |
| Placeholder `lorem ipsum` in Russian sections | Fast scaffolding | Placeholder may accidentally ship to production | Acceptable only with a visible dev-mode banner |

---

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| WhatsApp link | Using `https://wa.me/+971XXXXXXXXX` with a `+` prefix | Use `https://wa.me/971XXXXXXXXX` — no `+`, no spaces, country code directly |
| Telegram link | Linking to `t.me/@username` | Use `https://t.me/username` — no `@` symbol in the URL |
| WhatsApp pre-filled message | Encoding the message manually with `%20` | Use `encodeURIComponent()` for the `text=` parameter, or test every special character manually |
| Contact form (stub) | Wiring up `onSubmit` to nothing; form silently does nothing | Show a confirmation state ("Спасибо, мы свяжемся с вами") even for a stub form so the UX is complete |
| Anchor deep links shared externally | `https://site.com/#услуги` works locally but fails when shared | Ensure the React router (if used) or the hosting config handles hash URLs correctly; test by pasting the URL in a new tab |

---

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Unoptimized hero/profile images | Page loads slowly on mobile; LCP > 3s | Use `webp` format, explicit `width`/`height`, `loading="eager"` for hero, `loading="lazy"` for below-fold | Immediately on 4G mobile; hero image > 200KB is a red line |
| Importing entire icon libraries | Bundle size 300KB+ for a page that uses 6 icons | Import individual icons (e.g., `lucide-react` tree-shakes well); never `import * from 'react-icons'` | Always — a landing page bundle > 150KB (gzipped) is a failure |
| No code splitting on a single-page landing | Entire React app loads before first paint | For a single-section SPA this is low risk, but heavy animation libraries loaded upfront will delay TTI | Noticeable when adding libraries like Framer Motion — lazy-load if used |
| Google Fonts loaded via `<link>` in `<head>` without `display=swap` | FOIT (flash of invisible text) on slow connections | Add `&display=swap` to the Google Fonts URL; or self-host fonts | Visible on first load on slower connections |

---

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Contact form submitting to a visible third-party endpoint in client code | API keys or form endpoints exposed in source; spam bots harvest the endpoint | For v1 stub form, submit to nothing; for real form, proxy through a backend or use a service like Formspree with rate limiting |
| Lawyer's personal phone number in plain text HTML | Phone number scraped and added to spam databases | Use a WhatsApp Business number rather than personal; acceptable for this scale but document the tradeoff |
| No `rel="noopener noreferrer"` on messenger links | Minor tab-napping risk when opening external links | Add `target="_blank" rel="noopener noreferrer"` to all external links (WhatsApp, Telegram) |

---

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| CTA button text is "Отправить" (Submit) | Tells the user nothing about what happens next; reduces click confidence | Use action-specific text: "Написать в WhatsApp", "Получить консультацию" |
| Services section as a flat text list | Visitors cannot scan; all services blur together | Use cards with an icon, a 2–3 word title, and one sentence description — scannable in under 10 seconds |
| "Why choose me" section with generic claims ("профессионализм", "ответственность") | Zero differentiation from any competitor; visitors skip it | Replace with specific proof: jurisdiction count, deal types closed, concrete outcomes — or remove the section entirely |
| Legal jargon in service descriptions | Russian-speaking entrepreneurs are not lawyers; jargon creates distance | Write service names and descriptions in plain business language ("Регистрация компании в фризоне" not "корпоративное структурирование") |
| No visible phone/messenger contact in the header or above fold | Users who want to call immediately must scroll to find contact info | Keep at least one direct contact method (WhatsApp button) visible above the fold at all times |

---

## "Looks Done But Isn't" Checklist

- [ ] **Contact form:** Has a success state — shows confirmation message after submission (even if form is a stub)
- [ ] **WhatsApp button:** Tested on actual mobile — opens WhatsApp app (not web), pre-fills correct number
- [ ] **Telegram button:** Tested — opens Telegram app on mobile, not a 404 URL
- [ ] **Anchor navigation:** Every nav link tested from every scroll position, header offset accounted for
- [ ] **Mobile layout:** Tested at 375px viewport; no horizontal scroll, no overlapping elements
- [ ] **Photo slot:** Has explicit dimensions; swapping in real photo does not break layout
- [ ] **Russian text:** All visible strings are Russian — no English fallbacks, no Lorem Ipsum in final build
- [ ] **External links:** All have `target="_blank" rel="noopener noreferrer"`
- [ ] **Floating button:** Does not overlap the contact form on small screens
- [ ] **Page title/favicon:** Set to something meaningful, not "React App" or Vite default

---

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Hero copy is lawyer-centric and not converting | LOW | Rewrite H1/H2 copy only; no layout changes needed if the copy slot was built as a component |
| Form has too many fields | LOW | Remove field components; no data migration needed since form is a stub |
| Anchor navigation broken | LOW-MEDIUM | Add `scroll-margin-top` to sections + onClick scroll handler to nav; 1–2 hours |
| Mobile layout broken | MEDIUM | Audit every section with DevTools at 375px; likely 2–4 hours of CSS fixes if mobile-first was not followed |
| Messenger links broken/wrong format | LOW | Update `href` values; 15 minutes |
| No trust signals (faceless About section) | MEDIUM | Requires real photo and credentials content from client; cannot be fixed by developer alone |
| Monolithic App.jsx making all changes risky | HIGH | Refactor into section components; significant time investment if done late |

---

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Lawyer-centric hero copy | Copy/content phase (before implementation) | Hero H1 reviewed against "visitor problem first" criterion |
| Overloaded contact form | UI implementation phase (form component) | Form has ≤ 3 fields; all beyond name+contact are optional |
| Competing CTAs without hierarchy | Design/component spec phase | Visual audit: one dominant CTA per section documented |
| Anchor scroll offset bug | UI implementation phase (nav component) | Click every nav link at 3 different scroll positions; header does not obscure target |
| Mobile-not-first layout | UI implementation phase (every section) | Each section reviewed in DevTools at 375px before moving on |
| Faceless About section | Asset/content handoff phase | Placeholder dimensions match final photo; alt text is set |
| Monolithic component structure | Project scaffolding phase (day one) | Each section is its own component file before any content is added |
| Broken messenger links | UI implementation + QA phase | Tested on real iPhone and Android; both WhatsApp and Telegram open correct contact |
| Generic "why choose me" claims | Copy/content phase | Section contains at least one specific, verifiable claim |
| Form submits to nothing silently | UI implementation phase | Submit action shows visible confirmation state in UI |

---

## Sources

- [Common Law Firm Landing Page Problems to Address — Best Lawyers](https://www.bestlawyers.com/article/common-law-firm-landing-page-problems/6603)
- [Law Firm Landing Page Conversion Framework — My Legal Academy](https://mylegalacademy.com/kb/law-firm-landing-page-conversion-framework)
- [A Lawyer's Guide To High Converting Landing Pages — WEBRIS](https://webris.org/landing-page-guide/)
- [How to Create a Lawyer Landing Page That Actually Converts — Clio](https://www.clio.com/blog/lawyer-landing-page/)
- [Attorney Landing Page Guide: 10 Conversion Tactics — Grow Law](https://growlaw.co/blog/lawyer-landing-page-guide)
- [7 Contact Form Pitfalls Killing Your Conversions — Weply](https://www.weply.chat/blog/contact-form-7-pitfalls-to-avoid)
- [Making the anchor links work in SPA applications — Medium](https://gajus.medium.com/making-the-anchor-links-work-in-spa-applications-618ba2c6954a)
- [Trust Signals That Increase Law Firm Conversions — Timpson Marketing](https://www.timpsonmarketing.com/trust-signals-that-increase-law-firm-conversions/)
- [10 Landing Page Mistakes You Should Avoid in 2026 — Moosend](https://moosend.com/blog/landing-page-mistakes/)
- [Improving SPA performance — DEV Community](https://dev.to/oltrenin/improving-spa-performance-2k2g)

---
*Pitfalls research for: React landing page — private legal services (UAE, Russian-speaking audience)*
*Researched: 2026-03-11*
