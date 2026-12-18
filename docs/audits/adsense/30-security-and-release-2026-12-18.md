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
