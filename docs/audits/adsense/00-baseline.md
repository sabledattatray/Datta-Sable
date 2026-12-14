# Baseline — 13 December 2026

## Executive summary

NOT READY for a substantiated resubmission decision. The PRD's rejection classification and eligibility date are owner-supplied; the AdSense account has not been accessed. Prior Mission 95/100 scores use different engineering rubrics and cannot be reused as AdSense readiness scores.

Initial score: **not yet established / 100**. Awarding numerical points before route, content, consent and production verification would be unsupported. This is an explicit incomplete baseline, not a zero-quality judgment. All eight PRD scoring dimensions remain under review; none receive full credit from historical reports.

## Repository and routing

- Initial Git status: clean; starting branch `main`; working branch `audit/mission-adsense-approval` created without resetting changes.
- Installed Next.js 15.5.29, React 19, TypeScript, App Router. Routes in `app/`; dynamic routes include blog, services, portfolio, dashboards, knowledge, research, commerce, custom pages and administration.
- Content: `app/blog/data.ts` plus imported articles; `lib/blog-catalog.ts` merges authoritative CMS records; `lib/editorial-content.ts` applies existing corrections. Prisma/PostgreSQL supplies additional runtime content. Offline articles do not establish the full published catalog.
- SEO: `app/sitemap.ts`, image/news sitemap handlers, `public/robots.txt`, per-route metadata, `lib/site-structured-data.ts`, middleware and redirects in `next.config.ts`.
- Language evidence: root English metadata; no locale route or translation system identified in initial inspection. Full locale assessment remains pending; Marathi-topic articles alone do not establish a multilingual architecture.
- Quality: Node regression tests, TypeScript, ESLint, editorial audit, dependency floors, browser scripts, isolated PostgreSQL CI.
- Deployment: Hostinger main-branch integration; preserve standalone Linux packaging. Local Windows build uses a separate directory and server output as documented in README. No hosting, database, DNS or deployment changes.

## Known findings and limitations

1. Article metadata uses `< 550` words to assign noindex; sitemap applies the same threshold. This is project logic, not a Google word-count requirement. Impact and intentional exceptions require rendered verification before broad changes.
2. The installed `node_modules/next/dist/docs/` path required by AGENTS.md does not exist. No Next.js application code has been edited. Consult matching official documentation before framework changes.
3. Historical content audits identify unsupported outcome claims and source-attribution concerns. Current delivered content must be assessed after existing editorial corrections; historical raw findings alone do not prove a current violation.
4. Production sitemap retrieval through web tooling failed; this is a tool access limitation, not proof the production sitemap is broken.
5. Search Console, GA exports, AdSense account state, field Core Web Vitals, current consent applicability and complete CMS inventory are not yet verified. Do not infer traffic or legal compliance.

## Technical checks

Fresh results:

- TypeScript baseline passed; final type check after adding the inventory script also passed.
- Full lint completed with zero errors and existing warnings. The new script was also checked separately; its initial unused-variable warning was corrected.
- Regression suite: **308 tests, 304 passed, 4 failed**, approximately 46.7 seconds. Failures are in existing light-theme enforcement tests (`tests/public-experience.test.mjs`) and Kanit/Syne typography expectations (`tests/site-typography.test.mjs`). No application, theme, typography or test files were changed by this mission. Investigate current intended behavior before updating assertions or changing the visual identity.
- `npm run check` stops at those test failures, so its final editorial step was not reached.
- The editorial audit was then run independently: **100 articles, zero structural errors, 81 advisory review flags**. These are structural checks rather than factual certification. The final inventory command and focused lint both passed after script corrections.
- Production build failed after **180.6 seconds** because `next/font` could not fetch Syne from Google Fonts (`connect EACCES`). Dependency-floor check and Prisma client preflight passed. This is a restricted-network failure; a successful production compilation and generated-route count remain unverified.
- Inventory script executed successfully: **422 records**, including **29 unresolved route templates**, **100 repository articles**, **7 repeated paragraph groups**, **39 articles without HTTPS body links**. These counts do not establish production coverage or factual article quality.

Local output files are referenced in the mission README. No new Lighthouse or production performance measurements claimed.

## Remediation sequence

Complete fresh checks → inventory repository and CMS → verify public responses → evaluate article and tool usefulness → inspect consent and trust claims → implement narrow reversible fixes → regression checks → owner review of broad indexing/legal decisions → authorized deployment and live verification → owner-controlled resubmission.

Expected initial changes: preserved PRD, AGENTS.md mission pointer, audit scripts and `docs/audits/adsense/` evidence. Application changes will be named and justified in the tracker before implementation.
