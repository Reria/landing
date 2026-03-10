# Feature Research

**Domain:** Private lawyer landing page — UAE, Russian-speaking audience
**Researched:** 2026-03-11
**Confidence:** HIGH (core table stakes), MEDIUM (differentiators, UAE-specific patterns)

---

## Feature Landscape

### Table Stakes (Users Expect These)

Features every visitor assumes exist. Missing any of these causes immediate loss of trust or departure.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Hero section with headline + CTA | First 5 seconds must answer "what's in it for me?" — visitors scan, not read | LOW | Headline must name the client's problem, not the lawyer's credentials. "Защита ваших интересов в ОАЭ" > "Опытный юрист с 20-летним стажем" |
| Sticky navigation with anchor links | Single-page layout with no anchors feels broken; users need wayfinding | LOW | Minimal: 4–5 links max. Scroll-spy active state is a nice polish |
| Services section with clear categories | Visitors must verify the lawyer handles their specific issue before contacting | LOW–MEDIUM | Cards or grid format. 8 practice areas listed in PROJECT.md. Each card needs a title + 1-sentence description minimum |
| "About" / bio section | Personal trust is the core product for a solo practitioner — users need to know who they're hiring | LOW | Photo is mandatory. Credentialsa (jurisdictions: RF, Cyprus, UAE; years of experience) must be prominent |
| Contact form | Standard conversion mechanism; absence signals unprofessionalism | LOW–MEDIUM | Name + phone/email + optional message. Three fields max for highest completion rate. Backend is out of scope in v1 — stub with visual confirmation |
| Mobile-responsive layout | 60–70% of searches happen on mobile; non-responsive pages signal neglect | MEDIUM | Mobile-first CSS. Buttons must be tap-size (min 44px). Font sizes must be readable without zoom |
| Professional, restrained visual design | Legal services demand visual sobriety — flashy design erodes credibility | LOW–MEDIUM | Muted palette, serif or neutral sans-serif typography, no clip art or stock-photo-heavy layouts |
| Footer with contact info | Standard web convention; absence feels incomplete | LOW | Phone/WhatsApp, email, optionally LinkedIn or Telegram handle |

### Differentiators (Competitive Advantage)

Features that go beyond baseline and establish this lawyer above comparable competitors targeting the same Russian-speaking UAE audience.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| WhatsApp + Telegram direct-contact buttons | Russian-speaking expats default to messengers over forms; these CTAs reduce friction to near zero | LOW | Floating buttons or section-level CTAs. WhatsApp is universal in UAE. Telegram is preferred by Russian audience. Both can be `tel:` or deep links (`https://wa.me/`, `https://t.me/`) |
| Numerical trust indicators (years, cases, jurisdictions) | Concrete numbers ("20+ лет", "3 юрисдикции") are scannable proof; vague claims are ignored | LOW | Display in hero or dedicated "why me" section. E.g.: "20+ лет практики", "РФ · Кипр · ОАЭ", "200+ успешных дел" |
| "Why me" / differentiators section | Articulates unique positioning vs. large law firms — personal attention, cross-jurisdiction expertise, Russian language | LOW | 3–5 bullet points or icon cards. Addresses the specific anxieties of the target audience (language barrier, unfamiliar legal system) |
| Practice-area specificity in service cards | Generic service names ("Юридические услуги") provide no reassurance; specific labels ("Налоговое право ОАЭ", "Миграционное право") allow self-qualification | LOW | Each card should map exactly to a client problem, not legal taxonomy |
| Professional headshot (real photo, not stock) | Real attorney photos outperform stock imagery; solo practitioners sell personal trust, not a brand logo | LOW | A single high-quality photo in hero or about section. Stock face = credibility loss |
| Jurisdiction + language emphasis | Target audience is specifically Russian-speaking; prominently stating this eliminates doubt ("вы ли мне нужны?") | LOW | Visible in hero subheading or about section. "Консультирую на русском языке" is a direct differentiator in UAE market |

### Anti-Features (Commonly Requested, Often Problematic)

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Full navigation bar with many links | Feels like a "complete" website | Distracts from single conversion goal; visitors escape without contacting | 4–5 anchor links max, no external links in header nav |
| Blog / articles section | Content marketing for SEO | Out of scope for v1; adds complexity, placeholder content looks abandoned | Defer entirely to v2+ if SEO becomes a goal |
| Live chat widget (third-party) | Appears to reduce friction | Adds third-party JS weight, requires someone to staff it, creates expectation of instant response | WhatsApp/Telegram deep-link buttons achieve same goal without infrastructure |
| Case results / portfolio | Social proof | Can imply confidentiality breach; UAE legal clients are sensitive about exposure | Use testimonials without identifying details, or numerical stats ("80% успешных дел") |
| Social media feed embeds | Shows activity | Adds layout weight, feeds often look stale if not updated constantly | Link icons in footer are sufficient; no live feed |
| Multi-language toggle (v1) | Wider audience | Doubles content scope; Russian audience is the target; English placeholder content looks unprofessional | Defer EN version to v2; state scope in PROJECT.md (already done) |
| Cookie consent banner | GDPR compliance | UAE is not in GDPR jurisdiction; Russian audience does not expect it for a static page with no tracking | Omit unless analytics with EU data is added later |
| Complex animations / parallax | Looks premium | Increases perceived complexity, slows load, can feel gimmicky in legal context | Subtle fade-in on scroll (intersection observer) is sufficient polish |

---

## Feature Dependencies

```
Hero CTA button
    └──requires──> Contact form OR messenger deep-link (at least one must exist)

Contact form
    └──requires──> Visual submission confirmation (even if stub)

Services section
    └──enhances──> "Why me" section (services show WHAT, "why me" shows WHY THIS LAWYER)

WhatsApp/Telegram buttons
    └──independent──> Contact form (parallel conversion paths, not sequential)

Navigation anchor links
    └──requires──> Section IDs on each section

Numerical trust indicators
    └──enhances──> About/bio section (numbers get context from the bio narrative)

Professional headshot
    └──required by──> About section (section is incomplete without it)
```

### Dependency Notes

- **Contact form requires visual confirmation:** Even a stub form must show feedback (e.g., "Спасибо, мы свяжемся с вами") — a form that silently resets feels broken. Backend send is out of scope; state in UI is not.
- **Services section enhances "why me":** Services prove scope; "why me" proves fit. Both sections together answer the visitor's decision loop.
- **Navigation requires section IDs:** Anchor links (`href="#services"`) only work if every section has the matching `id`. This is implementation-critical and easy to miss.

---

## MVP Definition

### Launch With (v1)

These are the minimum features to make the landing page credible and functional for the target audience.

- [ ] Hero section — headline (problem-focused), subheadline (jurisdiction + language), primary CTA button
- [ ] Navigation with anchor links to all sections
- [ ] Services section — 8 practice area cards with title + brief description
- [ ] About/bio section — photo placeholder + 20+ years experience narrative + jurisdictions
- [ ] "Why me" section — 3–5 differentiating points (language, cross-jurisdiction, personal attention)
- [ ] Contact form — name, phone/email, optional message; stub confirmation state
- [ ] WhatsApp + Telegram CTA buttons — visible near form and/or floating on mobile
- [ ] Footer — phone, email, messenger links
- [ ] Fully responsive layout (desktop + mobile)
- [ ] Placeholder Russian-language content throughout

### Add After Validation (v1.x)

Add once the page is live and real content is available.

- [ ] Real headshot photo — replace placeholder when available; critical for trust
- [ ] Numerical statistics — "20+ лет", "200+ дел" when real numbers are confirmed
- [ ] Client testimonials — 2–3 anonymised quotes once gathered; increases conversion by up to 34%
- [ ] Real content replacing all placeholder text — ideally supplied by the lawyer

### Future Consideration (v2+)

Defer until there is traffic and a reason to expand.

- [ ] English-language version — only if non-Russian-speaking audience is targeted
- [ ] Blog/articles section — only if organic SEO strategy is adopted
- [ ] Analytics integration (Yandex.Metrica / Google Analytics) — only if traffic measurement is needed

---

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Hero + CTA | HIGH | LOW | P1 |
| Services section (8 cards) | HIGH | LOW | P1 |
| Contact form (stub) | HIGH | LOW | P1 |
| WhatsApp / Telegram buttons | HIGH | LOW | P1 |
| About / bio section | HIGH | LOW | P1 |
| Mobile-responsive layout | HIGH | MEDIUM | P1 |
| Navigation + anchor links | MEDIUM | LOW | P1 |
| "Why me" section | MEDIUM | LOW | P1 |
| Footer | LOW | LOW | P1 |
| Numerical trust indicators | MEDIUM | LOW | P2 |
| Client testimonials | HIGH | LOW | P2 |
| Real headshot photo | HIGH | LOW (content dependency) | P2 |
| English version | MEDIUM | HIGH | P3 |
| Blog/articles | LOW | HIGH | P3 |

---

## Competitor Feature Analysis

Based on observed Russian-speaking UAE lawyer sites (aimanyes.org, legaladviceus.com, dubailawyers.com):

| Feature | Typical Competitor | Our Approach |
|---------|-------------------|--------------|
| Navigation | Full multi-page site nav | Single-page anchor links only — less distraction |
| Hero CTA | "Get consultation" (generic) | "Написать в WhatsApp / Telegram" — lower friction for target audience |
| Services listing | Long text paragraphs | Cards with icon + title + one-line description — scannable |
| About section | Dense biography text | Key stats (years, jurisdictions) + brief narrative + photo |
| Trust signals | Clustered in one section | Distributed across page (stats in hero, bio in about, testimonials near form) |
| Contact | Form only | Form + messenger buttons (parallel paths) |
| Language | Often English primary, Russian secondary | Russian primary throughout — explicit differentiator |

---

## Sources

- [How to Create a Lawyer Landing Page That Actually Converts — Clio](https://www.clio.com/blog/lawyer-landing-page/) — HIGH confidence (authoritative legal tech company)
- [10 Killer Lawyer Landing Page Tricks — Grow Law](https://growlaw.co/blog/lawyer-landing-page-guide) — MEDIUM confidence (legal marketing specialist)
- [Common Law Firm Landing Page Problems — Best Lawyers](https://www.bestlawyers.com/article/common-law-firm-landing-page-problems/6603) — MEDIUM confidence
- [Ayman Yeskaraeva Legal (Russian UAE lawyer site)](https://aimanyes.org/en) — MEDIUM confidence (direct competitor observation)
- [Law Firm Landing Pages Best Practices — Lawlytics](https://www.lawlytics.com/blog/law-firm-landing-pages-best-practices/) — MEDIUM confidence
- [Lawyer Landing Pages: 8 Tips — National Law Review](https://natlawreview.com/article/lawyer-landing-pages-8-tips-crafting-high-converting-web-pages) — MEDIUM confidence

---

*Feature research for: Private lawyer landing page, UAE, Russian-speaking audience*
*Researched: 2026-03-11*
