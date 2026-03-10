---
phase: 1
slug: foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-11
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | TypeScript compiler (tsc) + Vite build |
| **Config file** | tsconfig.json (created by Vite scaffold) |
| **Quick run command** | `npx tsc --noEmit` |
| **Full suite command** | `npm run build` |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx tsc --noEmit`
- **After every plan wave:** Run `npm run build`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | TEXT-01 | build | `npm run build` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | TEXT-02 | build | `npx tsc --noEmit` | ❌ W0 | ⬜ pending |
| 1-01-03 | 01 | 1 | LAYOUT-03 | build | `npm run build` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] Vite project scaffolded with `npm create vite -- --template react-ts`
- [ ] `npm install` completed successfully
- [ ] `npm run dev` starts without errors

*Wave 0 is the scaffold itself — no pre-existing test infrastructure to install.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Design tokens visually match professional legal style | LAYOUT-03 | Visual assessment | Open dev server, verify colors/typography feel professional and restrained |
| Russian placeholder text is readable and coherent | TEXT-01 | Language quality | Scan content/index.ts, verify text is meaningful Russian placeholder |
| Directory structure matches architecture | TEXT-02 | Structural check | Run `ls src/` and verify sections/, ui/, content/, hooks/ exist |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
