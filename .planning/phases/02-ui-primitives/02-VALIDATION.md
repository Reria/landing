---
phase: 02
slug: ui-primitives
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-11
---

# Phase 02 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest ^3.x + React Testing Library ^16.x |
| **Config file** | `vitest.config.ts` (none — Wave 0 installs) |
| **Quick run command** | `npx vitest run --reporter=verbose` |
| **Full suite command** | `npx vitest run` |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run --reporter=verbose`
- **After every plan wave:** Run `npx vitest run`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 0 | — | infra | `npx vitest run` | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 1 | LAYOUT-01 | unit | `npx vitest run tests/components/ui/Header.test.tsx` | ❌ W0 | ⬜ pending |
| 02-02-02 | 02 | 1 | LAYOUT-04 | unit | `npx vitest run tests/components/ui/Header.test.tsx` | ❌ W0 | ⬜ pending |
| 02-03-01 | 03 | 1 | — | unit | `npx vitest run tests/components/ui/Button.test.tsx` | ❌ W0 | ⬜ pending |
| 02-03-02 | 03 | 1 | — | unit | `npx vitest run tests/components/ui/Card.test.tsx` | ❌ W0 | ⬜ pending |
| 02-03-03 | 03 | 1 | — | unit | `npx vitest run tests/components/ui/SectionWrapper.test.tsx` | ❌ W0 | ⬜ pending |
| 02-03-04 | 03 | 1 | — | unit | `npx vitest run tests/components/ui/MessengerButtons.test.tsx` | ❌ W0 | ⬜ pending |
| 02-04-01 | 04 | 2 | LAYOUT-02 | manual | Manual DevTools check at 375px | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `vitest.config.ts` — Vitest configuration with jsdom environment
- [ ] `tests/setup.ts` — `@testing-library/jest-dom` import
- [ ] `tests/components/ui/Header.test.tsx` — covers LAYOUT-01, LAYOUT-04
- [ ] `tests/components/ui/Button.test.tsx` — covers Button variants
- [ ] `tests/components/ui/Card.test.tsx` — covers Card render
- [ ] `tests/components/ui/SectionWrapper.test.tsx` — covers SectionWrapper
- [ ] `tests/components/ui/MessengerButtons.test.tsx` — covers deep-link hrefs
- [ ] Framework install: `npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom`
- [ ] Add `"test": "vitest run"` to `package.json` scripts

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| No horizontal overflow at 375px | LAYOUT-02 | Visual viewport check | Open DevTools → toggle device toolbar → set 375px width → verify no horizontal scrollbar |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
