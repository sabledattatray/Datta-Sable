# Mission 95 final verification results

Updated 2026-12-06T12:25:42.176Z. Historical Phase I evidence remains in ignored output/mission95-* files. The original pre-implementation suite had 281 tests; Phase I ended with 287; the current suite has 294. Counts refer to different source snapshots.

| Check | Executed result | Evidence |
|---|---|---|
| Regression suite | 294 passed; 0 failed | output/mission95-phase2/release-regressions.log |
| Complete source check | TypeScript passed; ESLint 0 errors / 11 warnings; editorial structure 99 articles / 0 errors / 80 review flags | output/mission95-phase2/complete-check.* |
| Windows server build | Passed; 264 generated pages; private resume guard 238 traces / 441 chunks; original documents unchanged | output/mission95-phase2/linkfix-build.* |
| Cross-browser matrix | 220 unique views; 0 unresolved failures; Chromium 140, Firefox 40, WebKit 40 | output/mission95-phase2/browser/combined-report.json |
| Keyboard and interactive checks | Mobile navigation and Escape in both themes; synthetic analytics load, totals, table reconciliation and reset passed | Browser interaction records |
| ROI layout regression | Focused final-source dev review: six size/theme combinations; maximum CLS 0.0051, below 0.1 | output/mission95-phase2/planning-spacing-review.json |
| Route reconciliation | 324 requests; 156 sitemap URLs; 0 duplicates; 0 remaining non-CMS issues | docs/seo/INDEXABILITY-MATRIX.md |
| CMS-dependent destinations | 10 HTTP 404s correspond to independently read-only-verified published CMS slugs; local runtime database unavailable | output/mission95-phase2/published-content.json (public articles only) |
| Linux / standalone / connected workflows / restore | completed; overall success. Individual steps below. | https://github.com/sabledattatray/Datta-Sable/actions/runs/47648238717 |
| Private asset packaging | Synthetic package regression excludes resumes and paid ebook import sources while retaining public favicon | tests/phase2.test.mjs |
| Dependency advisory audit | Fresh patched pnpm and npm audits: zero known vulnerabilities across all severities; time-bound, not a penetration test. | output/mission95-phase2/pnpm-audit-final.json and npm-audit-final.json |
| Security guardrails | Known-vulnerable versions rejected by CI and production build; daily audits for both lockfiles and Dependabot update PRs configured | docs/audits/DEPENDENCY-AUDIT.md |
| PRD preservation | Original and Phase II requests copied byte-for-byte; original SHA-256 unchanged | docs/MISSION-95-PRD.md; docs/MISSION-95-PHASE-II.md |

## Linux execution

[Public CI run](https://github.com/sabledattatray/Datta-Sable/actions/runs/47648238717), source 3d5cb441e2741abb9627ce98bf2977b46fbcd50f.

| Step | Observed conclusion |
|---|---|
| Set up job | success |
| Initialize containers | success |
| Run actions/checkout@v4 | success |
| Run pnpm/action-setup@v4 | success |
| Run actions/setup-node@v4 | success |
| Run pnpm install --frozen-lockfile | success |
| Run node scripts/check-dependency-floors.cjs | success |
| Run pnpm exec prisma generate | success |
| Run pnpm exec prisma db push --skip-generate | success |
| Run node scripts/seed-isolated-staging.cjs | success |
| Run pnpm run typecheck | success |
| Run pnpm run lint | success |
| Run pnpm test | success |
| Run pnpm run audit:editorial | success |
| Run pnpm run build | success |
| Run node scripts/package-standalone.mjs | success |
| Install isolated browser quality tools | success |
| Production browser and accessibility checks | success |
| Connected isolated HTTP and database checks | success |
| Non-destructive isolated database restore exercise | success |
| Publish bounded verification failure annotations | skipped |
| Preserve review artifacts | success |
| Stop containers | success |
| Complete job | success |

## Browser scope and retained failures

Chromium covered 320, 375, 390, 768, 1024, 1440 and 1920px in both themes across ten representative routes. Firefox and WebKit covered 375/1440px in both themes. Browser versions and per-view results are in the combined report. Firefox required execution outside the restricted sandbox with an isolated profile. WebKit required local HTTPS because the production CSP upgrades HTTP asset requests; the temporary self-signed certificate was accepted only by the isolated loopback test context, without installing trust in the operating system.

The first WebKit HTTPS run recorded one external Google ad-service CORS error. A native, unintercepted recheck of that exact research view passed with no errors or serious/critical axe violations. The initial error and retry remain in evidence. This does not certify advertising delivery. No optional provider is reported as verified by a mocked response.

Original exploratory failures are retained: missing inline link underlines, insufficient light accent contrast, inaccessible code scrolling, absent dashboard H1, incorrect template ID link, Firefox startup/crash, plain-HTTP WebKit asset upgrades, truncated CI diagnostics and ROI CLS above 0.1. Fixes and environment corrections were checked separately; failed runs are not passing evidence.

The ten known CMS article requests could not render from the restricted local server. Their published status was checked through a separate read-only database transaction; no redirect or fake successful page was introduced. Connected synthetic CMS publishing was tested in isolated Linux CI.

## Limits

Automated axe coverage is not manual WCAG certification. Screen-reader/zoom review, real provider email/payment delivery, production restore, live Search Console indexing, field INP, DataVerity verification and full technical review of 130 published CMS articles remain unverified or separate program work. No production database mutation, deployment, DNS change, purchase or campaign send was performed.
