# MISSION 100 — REQUIREMENTS TRACEABILITY MATRIX

| Requirement ID | Requirement Summary | Source Finding(s) | Roadmap Phase | Target Module(s) | Verification Method | Acceptance Criterion |
|---|---|---|---|---|---|---|
| **REQ-1.1** | Capture multi-viewport, dual-theme visual baseline | `M100-TEST-002` | Phase 1 | `scripts/`, `tests/` | Playwright screenshot capture | Baselines at 1440, 768, 375px (light + dark) |
| **REQ-1.2** | Zero unexplained visual regression across phases | `M100-ARCH-001`, `M100-PERF-001` | Phases 3, 5 | All refactored UI routes | Playwright pixel/layout diff | 0 unexpected visual diffs |
| **REQ-2.1** | Authenticate & rate-limit `/api/admin/mfa` | `M100-SEC-001` | Phase 2 | `app/api/admin/mfa/route.ts` | Integration test (`node --test`) | Anonymous requests return 401/403; 429 on burst |
| **REQ-2.2** | Private storage for mentorship resumes | `M100-SEC-002` | Phase 2 | `app/api/mentorship/route.ts` | Integration + storage check | No public blob/file URLs; admin-only access |
| **REQ-2.3** | Nonce-based CSP & CSPRNG (`node:crypto`) | `M100-SEC-003`, `M100-SEC-004` | Phase 2 | `middleware.ts`, `lib/`, `app/api/` | Playwright CSP console check + grep | 0 CSP errors; 0 `Math.random()` in server/security paths |
| **REQ-3.1** | Decompose `>= 500`-line monoliths | `M100-ARCH-001` | Phase 3 | `app/admin/blog/`, `app/blog/data.ts`, `app/dashboards/` | Line-count check + visual diff | Target modules `<= 350` lines; UI unchanged |
| **REQ-3.2** | Server-first `page.tsx` with client islands | `M100-PERF-001` | Phases 3, 6 | 60 `'use client'` `page.tsx` files | Static scan + `next build` bundle diff | Client `page.tsx` count reduced; bundle smaller |
| **REQ-4.1** | FK `@@index` additions & batch writes | `M100-DB-001` | Phase 4 | `prisma/schema.prisma`, `app/api/mentorship/route.ts` | `prisma validate` + isolated CI DB | 0 unindexed FK relations; `createMany` used |
| **REQ-4.2** | 100% Zod validation & safe error envelope | `M100-API-001` | Phase 4 | `app/api/**/route.ts`, `lib/api/` | Static scan + API contract tests | 0 unvalidated mutating routes; 0 `error.message` leaks |
| **REQ-5.1** | Fix broken tests & modernize UI test runner | `M100-TEST-001`, `M100-TEST-002` | Phases 1, 5 | `tests/contact-page.test.mjs`, `tests/` | `pnpm test` | 100% passing tests (`EXIT: 0`) |
| **REQ-5.2** | Workspace hygiene, unused deps, structured logging | `M100-DX-001`, `M100-DEP-001`, `M100-OBS-001` | Phases 1, 6, 7 | `tsconfig.json`, `package.json`, `lib/logger.ts` | `git status`, `depcheck`, `pnpm run check` | Clean root, 1 lockfile, structured JSON logs |
| **REQ-5.3** | SBOM & third-party IP attribution | `M100-LIC-001` | Phases 2, 8 | `THIRD-PARTY-NOTICES.md`, `vendor/` | License audit script | Complete SBOM & license notice verified |
