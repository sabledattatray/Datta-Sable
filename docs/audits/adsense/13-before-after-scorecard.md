# Evidence scorecard — 13 December 2026

**Historical checkpoint.** The current category-by-category evidence assessment and unresolved work are in [report 27](27-current-readiness-and-approvals.md). The original score below must not be presented as completed PRD acceptance or an official Google measure.

**Conservative provisional internal readiness: 61/100 — NOT READY.** This is an internal checkpoint, not a Google score or a completed editorial certification. Unverified work receives no credit. The initial numerical baseline was not established; no numerical improvement is invented retrospectively.

The PRD category weights are used below. Within each category, five equal evidence checkpoints divide the available points. Full credit for a checkpoint requires the narrow evidence stated here; unverified broader outcomes remain excluded. This scoring method measures verified acceptance coverage, not the probability of AdSense approval.

| Category | Points | Awarded evidence and method | Uncredited / unresolved |
|---|---:|---|---|
| Content originality/usefulness | 10/25 | 5: repository research includes reproducible synthetic fixtures (`data/research/`). 5: Open MIS now offers an honestly scoped interactive scenario demo, verified by browser interaction. | Individual originality, all technical correctness and every article's factual references remain incomplete; 131 article scores pending manual rubric review. |
| Indexable page quality | 12/15 | Four 3-point checks: sitemap URLs respond successfully; no sitemap/noindex conflict; successful canonicals match the production path; private/utility exclusions are observed or covered by existing regression tests. Production snapshot plus tests. | Every indexable body's completeness/usefulness not certified; five generic CMS articles remain priorities. |
| Editorial credibility/trust | 9/15 | Three 3-point checks: identifiable author metadata and profile destinations; About/contact/editorial resources present; editorial policy now distinguishes illustrative code from actual tests. Source/HTTP checks. | Professional credentials and all structured-data/visible-content assertions not independently verified. |
| Publisher policy readiness | 6/15 | Two 3-point checks: ads.txt identity preserved; site verification and deny-by-default Google consent purposes preserved, with regression coverage. | Certified CMP/regional behavior, actual account state, complete legal/privacy matching and full placement review unverified. |
| Multilingual quality | 8/10 | Four 2-point checks: English root metadata, English successful response language declarations, absence of configured locale routes in discovery, no fabricated hreflang/translation removal. Source and 317 successful production responses. | Complete human body-language review and potential CMS language conventions not certified. |
| Technical SEO/crawlability | 10/10 | Five 2-point checks: connected Windows production build succeeds; canonical path checks pass; no incoming broken links observed in the public crawl; valid live sitemap with no conflicts; source-discovered missing pages return 404. | Full points here apply only to these five narrow checks. Linux standalone, arbitrary parameters and post-deployment behavior remain separate release limitations. |
| UX/accessibility | 3/5 | Three 1-point checks: skip-link regression passes; six target views have no horizontal overflow; six target axe scans have no violations after inline-link fix. | Manual assistive technology and measured field performance unavailable. |
| Analytics/engagement integrity | 3/5 | Three 1-point checks: optional consent gating, private/query exclusion, and revocation/cancellation behavior verified by source and regression tests. | Actual GA duplicate/page-view behavior and real engagement/Search Console exports unavailable. |

Hard-stop assessment: unresolved material privacy disclosure mismatch and unverified advertising consent applicability prevent readiness regardless of the number. Current unpublished local fixes do not establish production remediation.

## Measurable before/after

| Check | Before | After | Evidence |
|---|---|---|---|
| Regression suite | 304/308 pass, four stale theme/font expectation failures | 312/312 pass, including four new privacy/editorial regressions | `output/adsense-baseline-tests.log`, `output/adsense-final-check.log` |
| Font/build | Google Fonts EACCES; build failed at 180.6 seconds | Local Syne; connected build passed at 232.0 seconds; latest-source rebuild passed at 286.1 seconds with one successful blog retry; 282 generated pages | baseline/connected/final build logs |
| Open MIS representation | Claims worker parsing, uploads, offline PWA, exports and measured latency unsupported by local code | Synthetic scenario demo; formulas explicitly illustrative; external app separate | page/layout diff and two-viewport scenario interaction |
| Inline link recognition | axe `link-in-text-block` findings in initial targeted views | zero axe findings in all six rechecked views | `output/adsense-browser.json` |
| Analytics withdrawal | Pending callback could outlive consent/unmount; loaded tag not explicitly revoked | Callback cancelled/rechecked; tag receives denial and disable flag | new analytics tests; `lib/google-consent.ts` |
| Route evidence | Repository inference only | 487 merged records: 353 production observations, 134 inferred/templates | merged inventory and dated production snapshot |

No performance improvement percentage, deployment improvement or approved-content count is claimed.
