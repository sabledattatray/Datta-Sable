# Button visibility correction

Owner reported invisible blue contact-submit text and requested checking the same issue across the site, committing/pushing and production deployment.

## Audited cause and changes

Live computed styles confirmed the contact button's text and background were both `rgb(40, 98, 176)` in both themes. A global high-specificity `!important` rule recolored links and buttons, overriding component foregrounds and even the later submit rule. Remove that broad control recoloring; preserve component color pairs. Keep brand tokens and ordinary link styles unchanged.

Also correct black-on-blue Fabric hub actions/filter state, KPI lab reset, dark link-hub Share/primary actions, and legacy CMS article actions using the brand background shorthand or background-color. CMS originals are preserved; the correction is presentation only. Add a computed blue-action text contrast guard to the existing browser quality gate, including nested text, with browser color conversion supporting modern CSS colors.

Installed Next.js 15.5.31 documentation directory remains absent; the official version-15 CSS guide was consulted, including its production ordering warning.

## Verification checkpoint before release

- Local contact: white text on brand-blue background in both themes, with label present. Responsive local run checks 24 views over contact/home/Fabric hub/KPI/links/rider dashboard, including contact hover/focus. No blue-action guard failure. Twenty views have zero axe violations; the rider dashboard retains separate scroll-region/mobile and non-action table-text contrast findings. Do not claim a clean whole-site accessibility audit.
- A public catalog audit navigated 245 routes in both themes with candidate global CSS injected into isolated browser pages. It is **candidate simulation, not deployed verification**. It exposed additional component/CMS cases corrected above. Some early contrast records parsed modern colors incorrectly; subsequent regression guard uses browser canvas conversion. Preserve initial artifacts as diagnostic evidence, not passing certification.
- Local `npm run check`: 341 tests/type/lint pass, editorial audit zero errors and 81 advisory flags at the recorded checkpoint. Current release CI must verify the final committed revision.
- An additional local quality run stopped at a mobile-navigation dialog timeout; its four preceding route views passed. That run is not reported as a full pass. Fresh isolated Linux CI remains the release gate.

Deployment is explicitly authorized by the owner. Use audit branch and PR merge, existing Hostinger main auto-deployment, preserve current production build as rollback reference, then inspect actual deployed commit and live colors. No advertising/account/legal/indexability changes are part of this release. Overall editorial PRD remains incomplete as documented in report 30.

## Production result

PR #22 merged as d242b82d6cacea26d019473f1e6d47c74e820a66 after Linux Quality gates 50470878637 and Security Audit 50470878685 passed. Hostinger build 01a28daa-134b-72dd-a34b-93d7ff05d0c1 published that revision and restarted the application. The rollback reference captured before deployment was build 01a2874f-8653-756c-90ab-e70927b44fce / commit 6b9c96c.

Quick live Chromium check confirms Send message text is rgb(255,255,255) on rgb(40,98,176) in both themes. No real contact submission was sent. The owner asked to prioritize push/deploy over further expanded verification; no fresh all-route production scan is claimed for this release. Wider simulated/local audit limitations above remain applicable. Production configuration and editorial evidence are unchanged.
