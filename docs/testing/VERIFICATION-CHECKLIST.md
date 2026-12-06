# Verified release checklist — 6 December 2026

- [x] Code and dependency patches committed and pushed.
- [x] 294 regression tests passed.
- [x] Types, lint and editorial structure checks passed; 11 documented non-fatal lint warnings remain.
- [x] Windows production build and private document guard passed.
- [x] 220 unique Chromium/Firefox/WebKit views verified, retaining the native external-SDK retry.
- [x] Three valid mobile Lighthouse measurements per route recorded, including documented trace retries/browser differences.
- [x] 324-URL crawl reconciled; 10 known CMS-only destinations documented as unavailable from the restricted local runtime.
- [x] Final-source Linux production browser, discovery, real synthetic CMS/authentication/contact/newsletter and separate restore checks passed.
- [x] pnpm and npm audits both report zero known vulnerabilities.
- [x] Known-vulnerable version guard is enforced in CI and the production build; daily audits and Dependabot configured.
- [x] Hostinger main-branch target/settings read back and release authorized by the site owner.

This checklist is the pre-deployment verification snapshot. The production release Git tag records the actual deployed commit/build after live verification. Manual screen-reader certification, field metrics, real provider payment/email delivery, broad technical editorial review and external authority/product validation remain separate program outcomes.
