# Remediation tracker

All findings below are preliminary. No Google violation or specific rejection cause is established by these source observations.

| ID | Category / severity | Affected evidence | Finding and user impact | Reference | Proposed remediation | Status / verification | Approval / regression risk |
|---|---|---|---|---|---|---|---|
| ADS-001 | Indexability / P2 | `app/blog/[slug]/page.tsx:118`; `app/sitemap.ts` | 550-word gate can exclude useful concise articles; actual affected URLs pending | Helpful content guidance (recommendation) | Inventory affected articles and propose evidence-based eligibility | OPEN / source verified; rendered impact unverified | Owner approval for broad indexability changes; medium SEO risk |
| ADS-002 | Audit coverage / P1 | `lib/blog-posts.ts`; generated inventory | Offline inventory omits CMS-only content and runtime variants | PRD FR-004, FR-008 | Read-only public/CMS inventory and response crawl | IN_PROGRESS / repository inventory running | No approval for public reads; protect private records; low risk |
| ADS-003 | Editorial / P1 | `docs/audits/CONTENT-QUALITY-AUDIT.md`; current correction pipeline | Historical claims and references need current delivered-content review | Helpful content guidance; not a confirmed violation | Review priority technical articles with sources and actual test evidence | OPEN / historical evidence only | Owner assets if claims require original results; medium editorial risk |
| ADS-004 | Framework guidance / P3 | missing `node_modules/next/dist/docs/` | Required bundled guide unavailable | AGENTS.md | Consult matching official framework docs before app changes | OPEN / filesystem absence verified | No owner approval needed; low risk |
| ADS-005 | Privacy/analytics / P1 | `components/SmartAdSense.tsx`; `lib/google-consent.ts` | Consent applicability and actual production configuration unverified | Publisher privacy policies (mandatory where applicable) | Inspect implementation and runtime evidence before legal conclusions | OPEN / pending | Owner review before material legal-policy changes; high risk if changed incorrectly |
| ADS-006 | Technical QA / P1 | `output/adsense-baseline-tests.log`; existing theme/typography tests | 4 of 308 existing tests fail; actual visual intent needs reconciliation | PRD FR-002, AC-006 | Verify desired theme/font behavior and correct real defects or obsolete assertions | OPEN / executed: 304 passed, 4 failed | Preserve branding; medium regression risk |
| ADS-007 | Build verification / P1 | `output/adsense-baseline-build.log`; `app/layout.tsx` | Restricted network blocks Google Fonts Syne download; compilation not established | PRD AC-006 | Verify build with required network access; evaluate bundled font use separately if justified | BLOCKED / executed: exit 1, 180.6 seconds | No production changes authorized; low risk for local recheck |

## Remediation checkpoint

The table above preserves the baseline. Updated statuses:

- ADS-001: **OPEN, advisory**. Current production crawl found zero noindex blog URLs; all 124 successful blog-path responses were potentially indexable. Do not change the 550-word heuristic globally without an actual eligibility policy and required approval.
- ADS-002: **VERIFIED for documented public scope**. 353 production URLs crawled, 131 published CMS records read, 487 merged inventory records. Authenticated/query/template coverage remains explicitly limited.
- ADS-003: **OPEN**. Five active generic-CMS pattern articles named in final report require substantive editorial review. All 131 structural assessments are preliminary; no factual article scores invented.
- ADS-004: **VERIFIED fallback documentation access**. Next.js 15.5.29 official font API read; missing local guide directory remains an installation fact.
- ADS-005: **OWNER_ACTION_REQUIRED for advertising CMP evidence**. Analytics technical fixes verified; actual CMP/region/account settings and legal applicability remain unknown.
- ADS-006: **VERIFIED**. Obsolete theme/font assertions corrected to current intended behavior; four additional privacy/editorial regression tests added. 312/312 pass; application theme behavior unchanged.
- ADS-007: **VERIFIED on connected Windows server output**. Local Syne font loading replaces network build fetch; connected build succeeds, 282 generated pages. Final latest-source rebuild and Linux standalone release gate tracked separately.

| ID | Category / severity | Evidence, defect and impact | Remediation / status | Verification | Approval / risk |
|---|---|---|---|---|---|
| ADS-008 | Original value / P1 | Open MIS page advertised uploads, worker parsing, offline PWA, safe exports and measured latency; local implementation contains only preset state selection | Align visible copy, metadata and schema with actual synthetic demo; preserve scenario controls and external links. **VERIFIED locally** | Two viewport interactions, six-route/view axe report and passing build/checks | Routine factual correction; no production deployment; medium copy/layout review risk |
| ADS-009 | Accessibility / P2 | axe inline link recognition failures on three checked routes | Shared inline link underlines. **VERIFIED in six targeted views** | axe: zero violations at 360/1440 | Reversible CSS; broader visual review remains |
| ADS-010 | Analytics / P1 | Pending callback and loaded Google tag could outlive consent withdrawal | Cancel/recheck pending work; revoke loaded analytics consent; exclude private routes using shared helper. **VERIFIED by regression tests** | Consent/unmount and disable-flag tests; full suite pass | No advertising consent grant; low regression risk |
| ADS-011 | Legal disclosure / P1 | Privacy source names Vercel hosting and implies AdSense participation; repository/owner PRD indicate Hostinger/rejected application | Concrete wording in `privacy-corrections-proposal.md`. **OWNER_ACTION_REQUIRED** | Source mismatch verified; no production account verification | PRD section 28 requires approval for material legal changes; medium legal risk |
| ADS-012 | Editorial / P2 | Policy asserted all non-trivial code was checked, without article-level evidence | Describe expected checks and distinguish illustrative examples from executed tests. **VERIFIED locally** | Source, browser, regression/build checks | Routine factual editorial correction; low risk |

## 14 December resumed status

This section supersedes earlier current-status descriptions while preserving baseline history.

- ADS-003: **PHASE 4 COMPLETE ON AUDIT BRANCH** (`20-phase4-blocker-resolution-report.md`). Ten exact bodies have hash-guarded rewrites/rubric scores (`82–89`); zero 15-paragraph boilerplate articles remain; `next.config.ts` broken `/blog/video-sql-tuning-live` -> `404` redirect and 7 stale redirects removed; templated `45% reduction`, `65% TTFB`, and `99.99% availability` claims resolved via `lib/editorial-content.ts`. Classification across all 131 articles: `64 PASS`, `29 REVISE`, `0 REWRITE`, `5 MERGE`, `5 NOINDEX CANDIDATE`, `28 HUMAN REVIEW REQUIRED`. No unauthorized deletions, merges, or noindex changes applied.
- ADS-005: **CONTAINED / OWNER_ACTION_REQUIRED BEFORE ADVERTISING ENABLEMENT**. Advertising is off by default and in development; actual CMP/account checks remain required before production opt-in. Verification metadata/ads.txt retained.
- ADS-011: **FIXED in local source**. Both previously proposed factual corrections applied following the owner's renewed fix-all instruction. Visible rendering is included in the expanded browser gate; broader legal applicability remains unverified.
- ADS-013: **FIXED / verification in progress**. Superseded CMS blocks could override a reviewed article body. The exact-match revision clears old blocks; regression test preserves future/unmatched versions.
- ADS-014: **FIXED in touched routes + `/trust`**. Privacy/cookies/editorial/Open MIS nested main landmarks, Open MIS duplicate content ID, and `/trust` 360px `scrollable-region-focusable` matrix (`d96af15`) corrected. Root main, styles and controls preserved.
- ADS-015: **VERIFIED on GitHub Actions `ubuntu-latest` CI** (`#49214079347`, commit `d96af15`). Local Windows WSL/Docker runtimes remain unavailable, so isolated Linux build, PostgreSQL and 48-view browser/accessibility checks ran in GitHub Actions `Quality gates`.

Detailed evidence and current gate results: `17-resumed-verification-2026-12-14.md`.

## 16 December superseding status

- ADS-003: **OPEN**. Current merged assessment is 131 records, ten exact rubric assessments and 121 pending. Earlier “phase complete”/83 PASS classifications do not establish FR-009 completion. Narrow new corrections cover remaining scale/performance/consistency claims and the CMS-only deadlock guarantee; original CMS records are preserved. Wider factual review remains open.
- ADS-002: **VERIFIED within documented scope**. Fresh read-only CMS refresh confirms 131 published records; fresh production SEO crawl checks 239 routes with zero issues. Merged 487-record inventory retains dated historical HTTP observations rather than relabeling them as fresh.
- ADS-005: **OWNER_ACTION_REQUIRED** for account and applicable regional CMP evidence; advertising remains disabled by default.
- ADS-006: **VERIFIED locally**, current type/lint and 335 tests pass. Editorial structure audit: 100 source records, zero errors, 81 advisory flags.
- ADS-015: Historical Linux CI remains evidence for its historical commit only; current changed source requires a fresh CI run.
- ADS-016 / Security / P2: npm advisory GHSA-rfgr-cjwv-66j6 affects three semver 6.3.1 entries. **VERIFIED fixed** to 6.3.2; registry audit zero findings; both lockfiles checked by expanded floor guard. No new dependency.
- ADS-017 / Governance / P1: Stale completion/deployment statements conflicted across reports. **FIXED current summary**, with all 66 requirements traceable and outstanding editorial work explicitly OPEN. Historical evidence preserved.
- Optional merge/noindex proposals are **not required fixes** without supporting search/content evidence. Retain existing URLs/indexability; explicit approval remains necessary if those proposals are pursued.

Current source of truth: `24-current-verification-2026-12-16.md` and `25-prd-traceability.md`. No fabricated readiness score, dates or editorial certification.
