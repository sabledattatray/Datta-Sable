# Mission 95 test results

## Baseline

- npm test: 281 passed, zero failures. Log: output/mission95-baseline-tests.log.
- PRD copy hash matches the original attachment exactly.

## Focused regressions

- node --test tests/adsense-readiness.test.mjs tests/mission95.test.mjs: 23 passed, zero failures (prior to adding the final body-search assertion).
- Covers actual arithmetic and invalid counts, ranking/filtering, private routes, no-body upload rejection, sitemap canonical routes and exclusion of search.

## Initial verification and corrections

- First source check found a sitemap test loader missing the new real topic registry. Corrected loader and added new route assertions.
- A later lint pass found the reserved module variable in the test helper. Renamed it; no rule suppressed.
- First Windows server-output build passed: 261 pages; resume packaging guard passed. Final settled-source rebuild is recorded below when finished.
- Development browser passes exposed contrast and header crowding, both corrected. Concurrent file watching/builds also produced intermittent JSON-cache errors and hydration-test timeouts. These exploratory runs are not final passing evidence.

## Final evidence

| Check | Executed result | Evidence |
|---|---|---|
| Final npm run check | Passed: TypeScript, ESLint (0 errors, 347 warnings), 287 tests (0 failures), editorial structure (99 articles, 0 errors, 80 review flags) | output/mission95-check-final.log |
| Final Windows production build | Passed: 262 pages, resume guard passed (237 traces / 437 chunks); original documents unchanged | output/mission95-build-final.log |
| Production browser matrix | Passed: 48 views across 12 routes at 360/1440px in light/dark; HTTP 200, one H1, correct canonical, no overflow/runtime errors or serious/critical axe findings | output/mission95-browser-production/report.json |
| Lab interactions | Passed in four view/theme combinations: edit, 13.64% expected result, invalid denominator and reset to 17.27% | scripts/mission95-browser.cjs and production run log |
| Mobile navigation and search | Passed: menu opens, search is discoverable, Escape closes; empty search state and noindex verified | output/mission95-browser-production.log |
| Production discovery | Passed: 14 seed pages, 89 linked destinations, 0 broken links; sitemap 154 unique URLs with no missing seeds; robots passed | output/mission95-discovery.json |
| Dependency advisory audit | Passed: no known production vulnerabilities reported | output/mission95-dependency-audit-network.log |
| Production upload failure | HTTP 503, no-store, explicit UPLOAD_UNAVAILABLE; no body accepted | Manual localhost fetch plus regression test |
| Final browser script lint | Passed | node node_modules/eslint/bin/eslint.js scripts/mission95-browser.cjs |
| PRD preservation | Attachment and saved file SHA-256 identical | 23f6a03fdb8542a00bdcfd4a40f338faa62cd7c60568d78db06483ddcfd85bbc |

The production test initially treated the browser-normalized homepage canonical trailing slash as a mismatch. Its expected URL now uses URL normalization; the full 48-view rerun passed. No application canonical was altered to satisfy that assertion.

Local production origin was http://127.0.0.1:3013. Screenshots for every tested view are in output/mission95-browser-production. Historical screenshots are not controlled before captures. These passing checks establish the scoped increment, not the full PRD acceptance or deployment readiness.

## Scope limits

No production customer messages, newsletter subscriptions, purchases, CMS records, external repositories or data migrations were created. Configured database connectivity was unavailable; connected service success is unverified. Production field vitals, Lighthouse, manual screen-reader/zoom, Firefox/WebKit and comprehensive penetration testing were not performed.
