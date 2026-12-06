# Baseline audit — 6 December 2026

Scope: repository source, existing quality evidence and local regression tests. This is not a penetration test, a full content fact check or a production audit.

- Installed Next.js 15.5.29, React 19.2.4, TypeScript, Prisma 5.22 / PostgreSQL; App Router. CI uses pnpm 11 and Node 22. Both npm and pnpm lockfiles exist; no dependency changes made.
- Baseline tests: 281 passed, zero failures (output/mission95-baseline-tests.log).
- Existing detailed findings: docs/quality-improvements-2026-12-06.md. Those earlier measurements are historical evidence, not rerun results for this change.
- Route and model inventories: ROUTE-INVENTORY.md and CONTENT-INVENTORY.md. Auth uses NextAuth, role-aware administration, middleware and server authorization helpers. No schema migration is introduced.
- Existing consent, analytics, commerce, newsletter, careers, campaign and resume workflows retained. Existing services and knowledge reference routes retained.
- P0 correctness: legacy /api/upload reported PROCESSING without storage or a worker. It now rejects before body parsing with HTTP 503 and no-store; test verifies no body read.
- P1 architecture: no dedicated research, lab, publications or trust discovery sections at baseline. Added incrementally without URL migration.
- P1 authority: publication count is dynamic; product reviews have historical timestamps. Do not infer current maturity from a historical screenshot.
- P1 content: existing editorial audit flags need subject-matter review; new pages do not resolve the older article backlog.
- P2: global search previously available through narrower workflows; new /search indexes published article text and curated engineering destinations. Exhaustive product indexing and manual search relevance review remain outstanding.

Private configuration files were not printed. Database contents, production logs, Search Console, backups, DNS and hosting account settings were not accessed or changed. Initial dirty state included tsconfig.json and .pnpm-store files; those user changes must be preserved.

Historical screenshots are under docs/assets/readme and docs/portfolio. They are not new, controlled before captures. New local screenshots are under output/mission95-browser; no like-for-like before/after performance claim is made.

Rollback: revert only Mission 95 application changes to the recorded baseline commit, redeploy the previously verified artifact and rerun critical discovery/auth flows. Preserve database and user-owned changes; no destructive reset or migration is required.
