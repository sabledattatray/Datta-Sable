# Deployment checklist — not authorized

Latest evidence (14 December): resumed build passed with 282 generated pages; 322 tests and 18 targeted browser views passed. See `17-resumed-verification-2026-12-14.md`. The checkboxes below retain the earlier release checkpoint; external/Linux/deployment gates remain open.

- [x] Work isolated on `audit/mission-adsense-approval`; no push/merge/deployment performed.
- [x] Type checking, lint and full regression suite passed in the current remediation run (312 tests; zero failures; 12 existing lint warnings).
- [x] Connected local Windows server-output build passed with 282 generated pages and packaging guard; final latest-source rebuild recorded separately.
- [x] Six targeted Chromium/axe views and preset scenario interaction passed.
- [x] Published CMS export obtained through a read-only transaction; no draft/customer/secret export in audit docs.
- [x] Final latest-source connected Windows build passed: exit 0, 286.1 seconds, 282 generated pages, packaging guard passed. One slow `/blog` prerender retried successfully. No Linux standalone or deployment result is implied.
- [ ] Remaining factual editorial review and article rubric scores complete.
- [ ] Material privacy wording approved and actual advertising CMP configuration verified.
- [ ] Search Console/GA evidence reviewed where available; no field-performance result invented.
- [ ] Linux standalone build/packaging and isolated integration verification completed.
- [ ] Owner approves the concrete release diff and deployment.
- [ ] Deploy through the existing Hostinger pipeline only after approval; no DNS/infrastructure change.
- [ ] Post-deployment crawl verifies updated tool copy, privacy/consent behavior, metadata, sitemap, authentication boundaries and existing tools.
- [ ] Confirm monitoring and rollback through existing release runbook; do not request AdSense review automatically.
