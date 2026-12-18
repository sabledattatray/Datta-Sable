# 18 December security and release continuation

The owner requested remediation of the new Hostinger vulnerability report and continuation of the authorized production deployment. No advertising enablement or AdSense review is authorized by this deployment instruction.

## Audited findings

- Previous PR head `dd03c7e` passed Linux Quality gates [49964498983](https://github.com/sabledattatray/Datta-Sable/actions/runs/49964498983); implementation `4394d02` also passed [49963856760](https://github.com/sabledattatray/Datta-Sable/actions/runs/49963856760). These results precede today's dependency changes.
- Production read on 18 December still reports completed build `01a274c6-4c03-7358-87cf-833ec5cdcaf3`, commit `d5507f158a3e72ef862da12b4a2d1ec125b7b620`. PR #18 is still draft and unmerged at this checkpoint.
- Maintainer advisory [GHSA-7v27-pfr2-q832](https://github.com/vercel/next.js/security/advisories/GHSA-7v27-pfr2-q832) identifies Next.js 15.5.31 as a patched 15.x release. Retain the existing major version.
- Maintainer advisories [GHSA-c66r-83j7-mw2j](https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-c66r-83j7-mw2j) and [GHSA-w6cg-jj4j-v96r](https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-w6cg-jj4j-v96r) identify sanitize-html 2.19.0 and launder 1.7.3 fixes.
- The installed Next.js documentation directory remains absent; the official Next.js 15 upgrade guide was consulted before changing dependencies.

## Remediation in progress

Updated npm resolution: Next.js 15.5.31, sanitize-html 2.19.0, transitive launder 1.7.3, with matching Next.js tooling. npm lockfile installation audit reports zero findings. Both package-manager lockfiles, installed dependencies and fresh release CI must be verified before merge. A zero registry result does not establish that Hostinger's separate scan is clear.

Production deployment, post-deployment HTTP/browser checks and a fresh Hostinger scan are pending at this checkpoint. The full PRD remains incomplete: 20 exact-body assessments and 111 pending, with nine assessed guides below 65. Preserve the earlier evidence rather than treating a successful technical deployment as editorial acceptance.

## Verified initial production release

PR [#18](https://github.com/sabledattatray/Datta-Sable/pull/18) merged as `8dd72c2868667a60df31a8aa8683b41781d80370`. Hostinger build `01a28741-3de6-7bce-8a27-838b6e2bae82` completed and restarted the application; logs confirm 282/282 pages and patched dependency floors. Fresh direct Hostinger vulnerability query returned **zero findings**, superseding the 16 old-version findings (eight Next.js, seven sanitize-html, one launder). Both registry audits also return zero.

Fresh Linux PR quality run [50218442377](https://github.com/sabledattatray/Datta-Sable/actions/runs/50218442377), push quality run 50218438386 and Security Audit 50218442375 passed. Local check passes 341 tests/type/lint and zero editorial errors (81 advisory flags). Dependency reinstall initially lacked the generated Prisma client; local generation restored it without a database migration, and the check was rerun successfully. Development server is restored on port 3012 and responds HTTP 200.

Production smoke passed health, ads.txt, root, contact and blog. Both expanded guides now return HTTP 200, index/follow, self-canonicals and omit unknown original dates. However, the targeted check caught both absent from the sitemap because of two stale explicit exclusions. This is a remaining release defect, not a passing metadata check. Remove only those two exclusions, retain all other retired URLs and the unchanged 550-word rule, and verify via the existing behavioral sitemap test and a follow-up PR/deployment. Thirty targeted tests pass for this correction. The Next.js 15 sitemap guide was consulted because installed guides remain absent.

The fresh 239-route production SEO audit passes with zero issues or heading flags. The 22-view production browser audit found one additional defect on both widths: the SEO tool's scrollable generated-code region was not keyboard focusable. Add a labelled tab stop on that region in the same follow-up; all other checked views have no axe violations, page errors, overflow or advertising requests. Initial metadata/browser failures are preserved in ignored output files, not relabeled as passes.

## Final deployed follow-up

PR [#19](https://github.com/sabledattatray/Datta-Sable/pull/19) merged as `6b9c96c3f7b492569cd03eae010284d2830aad16` after successful [Linux quality run 50220383138](https://github.com/sabledattatray/Datta-Sable/actions/runs/50220383138) and Security Audit 50220383239. Hostinger production build `01a2874f-8653-756c-90ab-e70927b44fce` completed, generated 282/282 pages, published and restarted the application. Production remains Node.js 22/pnpm/Next.js 15.5.31 with existing settings; no environment, DNS or database configuration changes were made.

- Final live smoke: health UP, root/contact/blog/ads.txt pass.
- Both expanded guides: HTTP 200, self-canonical, index/follow, unknown original publication date omitted, and **now included in sitemap**. DP-700 renders the qualified unofficial-practice title.
- Final production browser: **22/22 bounded views pass** (11 routes at 360/1440), zero axe WCAG A/AA violations, page errors, overflow or advertising requests. Local follow-up also passed all 22 views. This does not certify every route, manual assistive-technology behavior or field performance.
- Public robots returns 200 with sitemap discovery. Start-here returns 200 without unsupported VideoObject markup.
- Final direct Hostinger vulnerability read: **zero findings**. npm/pnpm registry audits: zero. All 16 reported old-version findings are remediated within the inspected deployment/scan scope; this is not a guarantee against future advisories.
- The email the owner supplied was the normal temporary PR preview notification. Its URL returned 200 with real application content. The bot's earlier commit label was not production deployment evidence; actual production build/commit was verified separately above.

The overall mission remains **NOT READY / incomplete**: 20 exact-body assessments, 111 pending and nine assessed guides below 65; no fabricated editorial dates, benchmarks or content-readiness scores. Technical production deployment is complete and needs no additional approval. Separate approval is still required for advertising enablement, material legal/CMP changes, optional destructive URL/content/indexability actions, and an AdSense review request. Review eligibility previously read from the account was 23 December; no review was requested. Authentic editorial evidence and clean analytics segmentation remain evidence work, not approval substitutes.

Final production SEO crawl after the two sitemap restorations checks **241 routes**, zero issues and zero heading flags (initial release crawl was 239). Ignored evidence: output/dec18-production-seo-final.json, dec18-production-browser.json, dec18-production-metadata.json, dec18-npm-audit.json and dec18-pnpm-audit.json.
