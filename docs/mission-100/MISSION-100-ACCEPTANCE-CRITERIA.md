# MISSION 100 — ACCEPTANCE CRITERIA

Mission 100 will be evaluated strictly against objective, reproducible evidence rather than subjective claims.

## 1. Visual & Functional Preservation Gates (Mandatory)
- **AC-V1:** Playwright baseline screenshots captured for representative public and admin routes (`1440px`, `768px`, `375px` in light and dark themes) prior to code edits.
- **AC-V2:** Post-refactor Playwright comparisons show **0 unexplained visual regressions**, identical navigation hierarchy, and preserved `1440px` boxed layout.
- **AC-V3:** All public URLs, SEO metadata, and Schema.org JSON-LD outputs remain intact.

## 2. Security & Privacy Gates
- **AC-S1:** `0` unauthenticated `/api/admin/*` endpoints (`app/api/admin/mfa/route.ts` verified returning `401/403` for anonymous/non-admin callers).
- **AC-S2:** `0` PII resume uploads written to `public/` or `{ access: 'public' }` Blob storage.
- **AC-S3:** `0` known dependency vulnerabilities (`pnpm audit --audit-level=low` exit `0` + `check-dependency-floors.cjs` exit `0`).
- **AC-S4:** Nonce-based CSP verified active without console violations on commerce, blog, and analytics views.

## 3. Code Quality, Database & API Gates
- **AC-Q1:** `tsc --noEmit` exits `0`; `eslint .` exits `0` with `0` errors.
- **AC-Q2:** `pnpm test` exits `0` with `0` failures (`294+` passing tests).
- **AC-Q3:** `100%` of mutating API routes (`POST`/`PUT`/`PATCH`) validate inputs via Zod and return sanitized error envelopes without raw `error.message` leaks.
- **AC-Q4:** All relational Prisma models have explicit foreign-key indexes (`@@index` / `@@unique`) and pass isolated Postgres migration + restore verification.
- **AC-Q5:** Top targeted monoliths (`app/admin/blog/page.tsx`, `app/admin/[...catchall]/page.tsx`, `app/admin/ai-studio/page.tsx`, `app/dashboards/rider-ops/page.tsx`) decomposed into maintainable modules (`<= 350` lines each).

## 4. Release & Governance Gates
- **AC-R1:** Single lockfile (`pnpm-lock.yaml`), clean `tsconfig.json` `include`, and no stale `.next-*` build directories in root.
- **AC-R2:** Third-party SBOM and `THIRD-PARTY-NOTICES.md` generated and verified.
- **AC-R3:** No production mutation, push, or deployment executed without explicit owner approval.
