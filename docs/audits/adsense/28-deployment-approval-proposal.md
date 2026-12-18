# Concrete deployment proposal — owner approval required

Prepared 16 December 2026. **Not executed.** This supersedes the old Phase 4 direct-push/rollback instructions in report 23.

**17 December authorization/update:** Owner explicitly approved committing/pushing completed work and deploying it to Hostinger production. Include the subsequent reviewed implementation through `4394d02` and the current documentation update after its CI gate passes. Current pre-deployment Hostinger build is `01a274c6-4c03-7358-87cf-833ec5cdcaf3`, completed on `d5507f1`; capture the actual merged/deployed revision and outcome separately. No direct push to main, advertising enablement or AdSense submission is authorized by this deployment scope.

## Proposed change

Deploy the reviewed implementation through commit **419e043517d8e5ca65451138e503d84c99e6088b** on `audit/mission-adsense-approval`, plus subsequent documentation-only evidence updates. The branch also preserves the pre-existing `34f69a3` relaunch Phase 0 documentation; no relaunch design implementation is proposed here.

Scope: semver security patch, scoped editorial claim corrections, two substantive reviewed guide expansions, truthful publication metadata, omission of unsupported video metrics/markup, accessible schema/meta tools, and contrast fixes. No CMS mutation, URL deletion, bulk noindex, DNS change, advertising enablement or AdSense resubmission is included.

Current status is **NOT READY for AdSense resubmission**. A technical remediation deployment can be reviewed separately from the remaining editorial mission. Check report 27 and the exact CI result before authorizing it.

## Authorized process if the owner approves

1. Capture the actual current production commit and Hostinger build ID before merging; do not infer them from an older report. Record the rollback target privately where needed.
2. Open/review a pull request from the audit branch to main. Require the current implementation's Linux quality gates and security checks; inspect any later changes. **Never push directly to main.**
3. Merge only after the owner's explicit approval of that PR/revision and production deployment. Use the existing Hostinger pipeline without changing DNS, infrastructure or stored secrets.
4. Confirm deployment completion and actual deployed revision, then execute public read-only checks below. No AdSense review request or indexing validation request is part of deployment approval.

## Required post-deployment checks

- Root, blog, tools, privacy/trust, robots, sitemap and ads.txt return expected responses.
- Both expanded guides return HTTP 200, self-canonical, `index, follow`, and appear appropriately in sitemap output.
- Unknown original publication dates remain omitted; no invented January/current-date fallback.
- Article media still renders; unverified watch counts, durations and upload dates are absent from JSON-LD.
- Six corrected guides show qualified titles, summaries and body claims consistently.
- Schema generator retains entered dates and generates a breadcrumb draft; SEO tool controls remain keyboard-labelled and readable at mobile/desktop widths.
- No advertising scripts are injected while advertising is disabled. Verify current analytics consent and private-route exclusions without generating traffic or conversions artificially.
- Compare current ads.txt HTTP response and later AdSense account recognition. A successful deployment cannot guarantee account refresh or acceptance.

## Rollback scope

If the approved deployment produces a material regression, use the actual captured prior Hostinger build through its normal rollback mechanism, if available and covered by the deployment approval. Otherwise prepare a reviewed revert PR from an appropriate branch and use the existing approved deployment process. For a merge commit, verify parent order before choosing a revert mainline; do not blindly use an old hard-coded commit or build ID. No direct main push, forced history rewrite or production database rollback is proposed.
