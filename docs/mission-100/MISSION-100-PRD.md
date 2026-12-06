# MISSION 100 — PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Version:** 1.0 (Phase Zero)  
**Initiative:** DattaSable.com Engineering Excellence & Internal Modernization  
**Predecessor:** `docs/MISSION-95-PRD.md` & `docs/MISSION-95-PHASE-II.md`  
**Governing Policy:** **Mandatory UI/UX Preservation & Zero Visual Regression Policy**

---

## 1. Purpose & Non-Goals

Mission 100 elevates `dattasable.com` from a feature-complete Mission 95 platform (`62/100` current verified baseline) to an **evidence-backed 95+ engineering quality standard** through internal architecture, security, database, testing, observability, and governance improvements.

**Explicit Non-Goals:**
- No visual redesign, color/font/layout changes, or public URL restructuring.
- No modification of external product repositories (`fabric.dattasable.com`, `dataverity.dattasable.com`, etc.).
- No production database mutations or deployments without explicit owner approval.

---

## 2. Core Requirements

### REQ-1: Visual Regression Baseline & Preservation Gate
- **REQ-1.1:** Capture Playwright visual baselines before any application code change across representative public & admin routes at desktop (`1440px`), tablet (`768px`), and mobile (`375px`) in both light and dark themes.
- **REQ-1.2:** Every implementation phase must pass pixel/layout diff verification with zero unexplained visual regressions.

### REQ-2: Security & Privacy Hardening
- **REQ-2.1:** Require authenticated admin session + rate limiting on `app/api/admin/mfa/route.ts`.
- **REQ-2.2:** Migrate mentorship applicant resume uploads (`app/api/mentorship/route.ts`) from public storage to private storage with authenticated admin access.
- **REQ-2.3:** Wire the generated `x-nonce` in `middleware.ts` into CSP directives and replace `Math.random()` in server modules with `node:crypto`.

### REQ-3: Modular Architecture & Server/Client Boundaries
- **REQ-3.1:** Decompose oversized files (`>= 500` lines, starting with `app/admin/blog/page.tsx`, `app/admin/[...catchall]/page.tsx`, `app/admin/ai-studio/page.tsx`, `app/dashboards/rider-ops/page.tsx`, `app/blog/data.ts`) into modular units `<= 350` lines without altering rendered DOM/CSS.
- **REQ-3.2:** Convert eligible `'use client'` `page.tsx` routes (60 currently) into Server Component wrappers with minimal client islands.

### REQ-4: Database & API Modernization
- **REQ-4.1:** Add missing foreign-key `@@index` definitions on the 10 unindexed relational Prisma models and eliminate N+1 loops (e.g., `mentorshipProgress.create`).
- **REQ-4.2:** Enforce Zod schema validation and a standardized safe error envelope across all 63 API route handlers (eliminating raw `error.message` leaks).

### REQ-5: Testing, Observability & DX
- **REQ-5.1:** Repair `tests/contact-page.test.mjs` immediately (`294/294` passing) and modernize UI testing away from brittle `vm.runInNewContext` hook mocks.
- **REQ-5.2:** Clean workspace clutter (32 `.next-*` dirs, dual lockfiles, dirty `tsconfig.json`), prune verified unused dependencies, and introduce structured JSON logging (`lib/logger.ts`).
- **REQ-5.3:** Deliver complete SBOM / third-party license attribution (`THIRD-PARTY-NOTICES.md`) and commercial readiness documentation.
