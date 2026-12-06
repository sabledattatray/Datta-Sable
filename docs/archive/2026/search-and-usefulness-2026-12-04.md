# Search, usefulness and delivery improvements — 4 December 2026

This release implements the eight requested areas in the repository. Search engine indexing, rankings and external analytics account configuration are not inferred from a successful build or a metadata tag.

## 1. Search visibility

- Baseline live audit: 210 public sitemap URLs; no HTTP, canonical, metadata, JSON-LD or heading failures reported by `scripts/audit-seo.mjs`.
- Sitemap discovery now includes every canonical service, `/solutions` and `/project-planner`, without duplicating existing service entries.
- Service aliases permanently redirect to their canonical service route.
- Added `npm run audit:discovery`: checks critical discovery pages, canonical metadata, JSON-LD, headings, internal destinations, robots/sitemap availability, missing critical routes and duplicate sitemap entries.
- CI runs discovery auditing against its production server and preserves the report.
- This does not establish Google's indexing coverage. Use Search Console Page indexing, Sitemaps, URL inspection and Performance reports to verify that independently.

## 2. Service pages

- All service detail pages include a discovery checklist, bounded implementation process, a related engineering case study and relevant published implementation reading.
- Power BI reporting, Microsoft Fabric, automation and web applications have distinct starting questions and source requirements.
- Corrected service enquiry links to use canonical service IDs recognised by the contact form.
- Replaced unsupported savings, uptime, reconciliation guarantees and competitor generalisations on the Services overview with delivery principles and acceptance checks.
- Pricing/timelines remain scope-dependent. No new testimonials or outcome figures were invented.

## 3. Project evidence

- Case studies render a source-derived architecture reading map from their existing documented implementation steps.
- The existing role, stage, synthetic-data labels, source links and limitations remain visible.
- Added a direct path from case-study evidence to the planner, where visitors define their own baseline and acceptance needs.

## 4. Useful tools

- `/project-planner`: four outcome-led paths, current-system/timing/budget choices, fixed transparent guidance, relevant evidence links and a downloadable editable text brief. No account, upload, LLM call or profile storage.
- Contact handoff uses bounded public choices; unknown/prototype keys are rejected. Visitors can edit the brief before submission.
- Replaced the old ROI heuristic with explicit implementation and annual running costs. The calculation shows losses, undefined zero-cost ROI, and unavailable payback when appropriate.
- Displayed formula, INR units, working-year assumptions and a clear distinction between capacity value and actual cash savings. Removed an unsupported error-cost multiplier and assumed implementation price.

## 5. Mobile usability

- Planner and calculator have stacked layouts, labelled controls, keyboard focus, readable text and touch-friendly controls.
- Floating WhatsApp/back-to-top shortcuts are excluded from the contact and planner pages to reduce competition with the form.
- Floating shortcuts hide while the consent banner is visible. The banner's accept/decline options remain unchanged.
- Back-to-top uses a passive scroll listener and respects reduced motion.

## 6. Performance

- Reduced global above-the-fold font preloads from five to two (Syne 600 and Inter 400); remaining fonts load through their existing font faces.
- Lifecycle animation does not schedule frame work while offscreen or reduced motion is active. Highlight state updates only when the stage changes, rather than each animation frame.
- Consent-gated Web Vitals include the planner and tools route groups; no query strings or form contents enter those events.
- Real-user LCP/INP/CLS must be evaluated in GA4 or Search Console after deployment. Local laboratory results do not replace field data.

## 7. Focused content journeys

- `/solutions` connects four business problems to service scope, existing project evidence and relevant published technical articles.
- Knowledge hub, homepage, navigation and tools directory provide entry points to the new journeys.
- Articles are selected from the published catalog; no unverified project outcomes, publication dates or keyword-volume statistics were created.
- Existing editorial corrections and retired-route consolidation remain authoritative.

## 8. Enquiries and measurement

- Existing budget/timing/contact preferences remain optional; planner handoff prepopulates the editable requirements.
- Fixed consent-gated events added: `planner_goal_select`, `project_brief_download`, `calculator_use`. Existing form start/error/success events remain tied to actual form/delivery outcomes.
- Legacy search metrics now return explicit unavailable values rather than fabricated rankings and clicks. Admin overview explains the external measurement prerequisite and links to provider dashboards.
- In GA4, mark `inquiry_form_submit` as a key event and compare it with form starts. Downloads indicate interest, not qualified leads. External provider account changes require access to those accounts.

## Validation

- 262 automated tests passed, including new ROI edge cases, safe planner choices, editable contact handoff and invalid/prototype-key rejection.
- Full lint completed with no errors (352 existing warnings).
- Editorial audit: 99 source-catalog entries; zero structural errors and 79 review items. This is not a claim that all content has been independently fact-checked; the live site contains additional database entries.
- Final production build, discovery crawl and responsive browser results are recorded after completion in the release verification section below.

## Release verification

- Production application build completed with 254 prerendered pages; the resume packaging guard passed.
- Main production matrix: 78 route/viewport/theme combinations passed, including planner downloads, editable contact handoff, calculator losses/undefined ROI, mobile menu keyboard recovery, form failure recovery and article/header spacing.
- Main matrix laboratory results: maximum CLS 0.05563; largest recorded LCP 1,788 ms. These are local Edge results without mobile-network throttling, not real-user field measurements.
- Discovery audit: 14 critical pages plus 69 additional internal destinations; no broken internal destinations, metadata/JSON-LD syntax failures, duplicate sitemap entries or missing critical sitemap routes. Sitemap: 215 URLs.
- All 12 service aliases return permanent canonical redirects.
- Additional 320px checks: planner, calculator and Services overview pass in light/dark themes with no overflow or serious accessibility findings.
- The Services overview contrast audit found a selected-count badge just below 4.5:1. Its surface/text tokens were corrected; all six final production Services overview checks pass.

- Final total: 84 production views plus six additional 320px views passed, with zero overflow, browser errors or serious/critical accessibility findings in the tested journeys. Final build and packaging guard passed after the contrast fix.
- The final affected tests were rerun: 32 passed. Compact verification evidence is stored in `docs/audits/search-and-usefulness-2026-12-04.json`.
- Validation completed locally before commit/push. Public deployment and search-provider verification remain separate.
