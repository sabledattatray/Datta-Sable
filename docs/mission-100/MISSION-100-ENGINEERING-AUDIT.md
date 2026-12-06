# MISSION 100 — PHASE ZERO: INDEPENDENT ENGINEERING AUDIT

**Repository:** `D:\Datta Sable\dattasable`  
**Production Target:** `https://dattasable.com/` (inspected read-only; not modified)  
**Baseline Commit:** `b99f121` (`main` branch, with pre-existing uncommitted `M tsconfig.json`)  
**Audit Date:** 2026-12-07  
**Policy Precedence:** Bound by the **Mandatory UI/UX Preservation & Zero Visual Regression Policy** (internal engineering modernization only; zero unsolicited visual or functional redesign).

---

## 1. Executive Summary

`dattasable.com` is a feature-rich Next.js 15 / React 19 / TypeScript / Prisma / PostgreSQL platform combining a consulting storefront, technical knowledge base, interactive BI dashboard demos, eBook commerce (Razorpay + Vercel Blob), mentorship workflows, and an AI Studio + MCP automation backend.

Under **Mission 95**, substantial progress was made on security hardening (`upload` 503 fix, dependency floor guards, CI Postgres restore, 294 regression tests, and `68/100` verified acceptance points in [VERIFIED-ACCEPTANCE-SCORECARD.md](file:///d:/Datta%20Sable/dattasable/docs/audits/VERIFIED-ACCEPTANCE-SCORECARD.md)). However, an independent verification of the current working tree reveals **active regressions, structural debt, and targeted security/architecture gaps** that prevent claiming a 95+ engineering maturity score today.

### Current Evidence-Backed Maturity Score
- **Mission 95 Recorded Baseline:** `68/100` scoped acceptance points.
- **Current Mission 100 Phase Zero Engineering Baseline:** **62/100** (adjusted downward from 68 due to the live `tests/contact-page.test.mjs` failure regression and newly identified `app/api/admin/mfa/route.ts` unauthenticated admin endpoint). No 95+ claim is made.

---

## 2. Reconciled Repository Metrics

| Metric | Historical Baseline | Verified Current (`b99f121`) | Delta / Notes |
|---|---:|---:|---|
| Tracked files (`git ls-files`) | 1,649 | **1,649** | Exact match |
| Total lines (non-binary tracked) | 230,541 | **338,233** | Higher due to expanded `docs/` & content |
| Non-blank lines (all text) | 144,959 | **316,653** | Includes `docs/` & data |
| Engineering code lines (non-blank, excl. `docs/` & media) | 113,334 | **127,684** | Includes post-M95 content/layout expansions |
| Git commits (all refs / `main`) | 1,204 / 1,200 | **1,204 / 1,200** | Exact match |
| `git fsck --no-progress` | Exit 0 | **Exit 0** | Clean (dangling objects only) |
| Prisma models / `@@index` | 62 / — | **61 models / 28 indexes** | 10 relational models lack FK indexes |
| API route handler files | 63 | **63** | 47 GET, 30 POST, 8 PUT, 3 PATCH, 11 DELETE |
| Application `page.tsx` files | 161 | **161** | 60 marked `'use client'` |
| Admin `page.tsx` files | 36 | **36** | Under `app/admin/` |
| Automated test files / declarations | 38 / ~297 | **38 / 297** | **284 passed, 10 failed** (`EXIT: 1`) |
| TypeScript (`tsc --noEmit`) | Pass | **Exit 0** | 0 errors |
| ESLint (`eslint .`) | 0 errors / 11–347 warns | **0 errors / 11 warnings** | All 11 are `@typescript-eslint/no-unused-vars` |
| Dependency audit (`pnpm audit --audit-level=low`) | 0 vulns | **0 vulns (Exit 0)** | `check-dependency-floors.cjs` Exit 0 |
| Markdown files | 128 | **128** | Tracked `.md` files |
| GitHub Actions workflows | 3 | **3** | `ci.yml`, `security-audit.yml`, `availability.yml` |
| Oversized code files (`>= 500` lines) | — | **60** | Max: `app/blog/data.ts` (4,918 lines) |
| Root `.next-*` build directories | — | **32** | Machine-local build clutter |
| Lockfiles present | — | **2** (`pnpm-lock.yaml`, `package-lock.json`) | Dual-lockfile drift risk |

---

## 3. Verified Strengths

1. **Strong CI/CD & Supply-Chain Guardrails:** `.github/workflows/ci.yml` executes Postgres-backed isolated staging, `check-dependency-floors.cjs`, typecheck, lint, tests, editorial audit, standalone build, Playwright + axe-core checks, and non-destructive `pg_dump`/restore verification. `pnpm audit` currently reports `0` known vulnerabilities.
2. **Strict Commerce & Resume Private Boundaries:** `app/api/admin/resumes/[[...path]]/route.ts` and `app/api/ebooks/[...path]/route.ts` enforce `customer(true)` live DB role checks, `sameOrigin(req)`, `private, no-store` headers, and private Vercel Blob verification.
3. **Clean Secret History:** Git history scan for `.env`, `.env.local`, and `service-account.json` confirmed none were committed to version control (`historyHadEnvOrServiceAccount: false`).
4. **Resilient AI Studio Guardrails:** `lib/ai/config.ts` enforces `ASSISTED` mode as default, `maxDailyAutonomousPublishes: 0`, monthly budget caps (`$25` soft / `$50` hard), and `app/api/mcp/route.ts` uses `timingSafeEqual`, cross-credential `CRON_SECRET` rejection, and rate limiting.

---

## 4. Critical & High-Priority Weaknesses (Verified)

1. **`M100-SEC-001` (Critical) — Unauthenticated Admin MFA Endpoint (`app/api/admin/mfa/route.ts`):** Both `GET` and `POST` lack `getServerSession` / admin role checks and rate limiting.
2. **`M100-SEC-002` (High) — Publicly Accessible Applicant Resumes (`app/api/mentorship/route.ts`):** Applicant resumes are uploaded with `{ access: 'public' }` to Vercel Blob or written to `public/uploads/resumes/`, exposing applicant PII.
3. **`M100-SEC-003` (High) — Unused CSP Nonce & `'unsafe-inline'`/`'unsafe-eval'` (`middleware.ts`):** `x-nonce` is generated on every request but omitted from `Content-Security-Policy`, which falls back to `'unsafe-inline' 'unsafe-eval'`.
4. **`M100-TEST-001` (High) — Broken Test Suite Regression (`tests/contact-page.test.mjs`):** All 10 tests fail (`TypeError: Cannot destructure property 'children' of 'undefined'`) after `ContactPageClient` was refactored to accept `{ children }`.
5. **`M100-ARCH-001` (High) — Extreme File Monoliths:** `60` source files exceed 500 lines (`app/admin/blog/page.tsx` at 3,263 lines; `app/blog/data.ts` at 4,918 lines; `app/dashboards/rider-ops/page.tsx` at 1,784 lines).

---

## 5. Unscored or Unverified Areas

The following remain unverified in Phase Zero (per constraints against touching production or running destructive/external provider operations):
- Live production database index query plans (`EXPLAIN ANALYZE`) and table bloat.
- Real Razorpay live/sandbox end-to-end webhook delivery and email SMTP/provider deliverability.
- Manual screen-reader (NVDA/VoiceOver) and 200%/400% zoom WCAG certification.
- Real-user Core Web Vitals (CrUX / field INP, LCP, CLS) on `https://dattasable.com/`.
- Complete licensing provenance audit of all transitive dependencies and third-party embedded widgets.
