# Stack Research

**Domain:** React SPA landing page — legal services provider, UAE market, Russian-speaking audience
**Researched:** 2026-03-11
**Confidence:** HIGH (versions verified against npm and official release pages)

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| React | ^19.2.4 | UI rendering | Current stable; introduces ref-as-prop, no `forwardRef` boilerplate. React 19 is the standard target as of Q1 2026. |
| Vite | ^7.3.1 | Dev server + bundler | Fastest build tool for React SPAs. Native ESM, sub-100ms HMR, far faster than CRA (deprecated) or webpack for this use case. |
| TypeScript | ^5.x | Type safety | Standard in 2026. Catches prop/form type mismatches at compile time. Minimal overhead for a landing page; `vite --template react-ts` sets it up in one command. |
| Tailwind CSS | ^4.2.1 | Utility-first styling | v4 (stable since Jan 2025) uses CSS-native config, Lightning CSS engine, and single-line import. 5x faster full builds. No `tailwind.config.js` needed. The default choice for new React projects in 2026. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| react-hook-form | ^7.71.1 | Form state management | Use for the contact form. Uncontrolled components, minimal re-renders, no dependencies. Best performance/bundle-size ratio among React form libraries. |
| zod | ^4.3.6 | Schema validation | Use alongside react-hook-form via `@hookform/resolvers`. v4 is 14x faster than v3 at string parsing, ~1.9 KB gzipped with `@zod/mini`. Validates name, phone/email, message fields. |
| @hookform/resolvers | ^5.2.2 | Bridges react-hook-form + zod | Required to plug a zod schema into react-hook-form. v5.2.2 fully supports zod v4. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| ESLint | Code quality | Comes preconfigured with `npm create vite` react-ts template. Use `eslint-plugin-react-hooks` included by default. |
| Prettier | Code formatting | Add alongside ESLint; zero config with `.prettierrc`. Prevents style diffs in git. |
| @vitejs/plugin-react | React Fast Refresh | Babel-based HMR plugin for Vite. Included in `npm create vite -- --template react-ts`. |

### Deployment

| Platform | Plan | Why |
|----------|------|-----|
| Cloudflare Pages | Free tier | Unlimited bandwidth (critical for a public landing page that may get shared in Russian expat communities). 300+ edge PoPs — fast in Russia, UAE, and Europe simultaneously. Git-connected, zero config for static SPAs. Better free tier than Vercel for pure static sites with no Next.js dependency. |

## Installation

```bash
# Scaffold project (react + TypeScript)
npm create vite@latest landing -- --template react-ts
cd landing

# Tailwind CSS v4
npm install tailwindcss @tailwindcss/vite

# Form handling
npm install react-hook-form zod @hookform/resolvers

# Dev tools
npm install -D prettier
```

Add to `vite.config.ts`:
```ts
import tailwindcss from '@tailwindcss/vite'

export default {
  plugins: [react(), tailwindcss()],
}
```

Add to `src/index.css`:
```css
@import "tailwindcss";
```

That is the full Tailwind v4 setup — no `tailwind.config.js`, no PostCSS config file.

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Vite 7 | Create React App | Never. CRA is unmaintained since 2023. No reason to use it. |
| Vite 7 | Next.js | Only if SSR or SSG is needed. This project is client-only; Next.js adds deployment complexity and build overhead for no benefit. |
| Tailwind CSS v4 | CSS Modules | If the team has strong CSS-Modules habits. Tailwind v4 is faster to prototype with and better for one-off landing pages. |
| Tailwind CSS v4 | shadcn/ui | shadcn/ui is excellent for app dashboards but adds CLI setup overhead, copied component files, and Radix dependencies. For a landing page with no interactive UI components beyond a contact form, pure Tailwind is lighter and faster to build. |
| react-hook-form | Formik | Formik is larger (9 dependencies vs 0), relies on controlled inputs causing more re-renders, and is less actively maintained. Use Formik only on legacy codebases that already use it. |
| zod v4 | yup | Zod v4 has better TypeScript inference, a smaller footprint, and tighter react-hook-form integration. Yup is a reasonable alternative if yup is already in use elsewhere. |
| Cloudflare Pages | Vercel | Vercel if the project later migrates to Next.js. For a pure Vite SPA, Vercel's free tier bandwidth limit (100 GB) is a unnecessary constraint compared to Cloudflare's unlimited bandwidth. |
| Cloudflare Pages | Netlify | Netlify is a solid second choice. Slightly more generous form/function features, but Cloudflare has a larger edge network. Either works. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Create React App (CRA) | Unmaintained since 2023, slow webpack-based dev server, no native ESM | Vite |
| Formik | Larger bundle, 9 dependencies, controlled inputs cause full form re-renders | react-hook-form |
| styled-components / Emotion | CSS-in-JS adds runtime overhead, poor caching, requires SSR workarounds | Tailwind CSS |
| Bootstrap / MUI | Heavy component library dependencies with JavaScript overhead; design clashes with a bespoke professional legal aesthetic | Tailwind CSS utilities only |
| React Router (for this project) | A single-page landing with anchor links does not need a router. `<a href="#section">` native anchor navigation is sufficient and has zero JS overhead. | Native anchor links |
| next/image or similar | No Next.js in this project; plain `<img>` with `loading="lazy"` suffices for a landing page | `<img loading="lazy">` |

## Stack Patterns by Variant

**If multilingual support (EN) is added later:**
- Add `react-i18next` and `i18next`
- Keep all text strings in `src/locales/{ru,en}.json` from day one
- Tailwind and react-hook-form have no language coupling

**If form submission must actually send data (Phase 2):**
- Use Cloudflare Workers (same platform) or a Telegram Bot API webhook
- `fetch()` POST from react-hook-form `handleSubmit` — no additional library needed
- WhatsApp deep links (`https://wa.me/{number}?text=...`) work with zero backend

**If animations are added later:**
- Add `framer-motion` (current: v11.x) for section reveals
- Keep it out of v1 per project constraints

## Version Compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| react@19.2.4 | react-dom@19.2.4 | Always match react and react-dom versions |
| vite@7.x | @vitejs/plugin-react@4.x | plugin-react v4 supports React 17–19 |
| tailwindcss@4.x | @tailwindcss/vite@4.x | Use the Vite plugin, NOT the PostCSS plugin, when using Vite |
| react-hook-form@7.71.1 | @hookform/resolvers@5.2.2 | RHF v7 + resolvers v5 required for zod v4 |
| zod@4.3.6 | @hookform/resolvers@5.2.2 | v5.2.1+ required for zod v4 (5.2.0 had a bug) |

## Sources

- https://vite.dev/releases — Vite v7.3.1 confirmed current stable (HIGH confidence)
- https://tailwindcss.com/blog/tailwindcss-v4 — v4.0 stable release Jan 22, 2025 (HIGH confidence)
- https://react.dev/blog/2025/10/01/react-19-2 — React 19.2 release (HIGH confidence)
- https://zod.dev/v4 — Zod v4 release notes; v4.3.6 current as of March 2026 (HIGH confidence)
- https://github.com/react-hook-form/resolvers — resolvers v5.2.2 supports zod v4 (HIGH confidence)
- https://www.digitalapplied.com/blog/vercel-vs-netlify-vs-cloudflare-pages-comparison — Platform comparison (MEDIUM confidence, corroborated by multiple sources)
- https://blog.croct.com/post/best-react-form-libraries — react-hook-form vs Formik 2026 (MEDIUM confidence)
- https://tecktol.com/zod-react-hook-form/ — Zod v4 + RHF v7 integration guide (MEDIUM confidence)

---
*Stack research for: React SPA landing page — Yurist v UAE*
*Researched: 2026-03-11*
