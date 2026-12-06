# Project quality review — 6 December 2026

## Scope

Reviewed the shared application shell, configuration and CI, public discovery and article loading, analytics, dashboard interactions, and the existing regression suites. The source inventory has 139 page files and 64 API files. This review combines repository-wide static checks with selected user journeys; it is not a manual review of every API or an independent security certification.

## Implemented improvements

### Blog reliability

A database outage caused `generateStaticParams` to reach `connection()`, which requires a request scope. This broke article requests and production route collection. Build-time slug discovery now uses the published local catalog. CMS-only articles still render on demand, and normal article reads continue to respect database publication status. Regression coverage verifies that slug discovery works without a database or request scope.

The real-time intelligence article was retested during the local database outage: HTTP 200, one H1, the shared header and the article table of contents were present.

### Private caching and analytics

- Private account, administration, authentication, checkout and protected ebook paths retain `private, no-store` and `noindex` responses. Later public caching cannot overwrite that policy.
- Private pages are excluded from the public Markdown rewrite. Configuration and middleware cache rules are covered together by tests.
- The analytics endpoint validates origin, rate limits, input shape and lengths; it strips query strings and referrer paths at the server boundary.
- Direct requests cannot record account, checkout, sign-in, administration or protected ebook paths. User-agent metadata is bounded and raw IP values are not stored.
- Failed analytics storage now returns a safe unavailable response rather than a successful write indication or a database error message.

### Keyboard access and presentation

- A shared, visible-on-focus skip link moves keyboard focus after the public header. The former homepage-only duplicate was removed; pages without the shared header have a main-content fallback.
- The executive report's interactive SVG uses group semantics so its keyboard controls are not nested inside an atomic image.
- Dashboard focus view is an accessible dialog. It confines Tab navigation, makes the background content inert, supports Escape, and restores focus to the trigger.
- Saved theme values are validated. Invalid or cleared storage selects a usable light theme, and theme changes synchronize across browser tabs.

### Public resource discovery

The local production discovery scan checked 14 seed pages and 69 linked destinations. It found one CMS-only homepage reference unavailable during the database outage. The homepage now links to the locally available sales-performance DAX and star-schema guide. The final production crawl passed all 14 seed-page checks and 68 deduplicated linked destinations, with no broken links. Robots and the 134-URL source-fallback sitemap passed; the sitemap had no duplicates or missing seed pages.

### Browser integration and maintenance

- WebMCP registration prefers the current document API, unregisters through its AbortSignal, and supports cleanup on older browser implementations. Async registration failures remain non-blocking.
- Browser-tool search input is validated before navigation. Strict Mode remount, unsupported API, input and rejection behavior have regression coverage.
- The browser quality workflow now includes the dashboard, checks keyboard bypass, and verifies distinct QTD/MTD values, slicers, Reset and focus view.
- The security-audit workflow explicitly uses read-only repository permissions.
- README setup matches the pnpm lockfile and CI environment. Stale test counts, an incorrect route-tree entry and an unsupported advertising-compliance claim were corrected. Dashboard studies are explicitly described as illustrative.

### Local production verification on Windows

`NEXT_BUILD_OUTPUT=server` provides the normal Next.js server output for local verification without standalone symlink creation. The default remains `standalone` for deployment and Linux CI. Unsupported mode values fail explicitly. This option does not certify that Windows can create a standalone deployment bundle.

The default standalone build compiled, type-checked and generated 241 pages, then encountered Windows `EPERM` errors while creating deployment symlinks. The local server-output build is checked separately below.

## Verification

| Check | Result |
| --- | --- |
| Unit/integration regression suites | 281 passed, zero failures |
| Repository ESLint | 760 files; zero errors, 348 warnings |
| Production dependencies | `pnpm audit --prod --audit-level=high`: no known vulnerabilities reported |
| Offline editorial structure | 99 repository articles; zero structural errors |
| Production discovery | 14 seed pages + 68 linked destinations; zero broken links; robots and sitemap checks passed |
| Public article during database outage | HTTP 200, H1 and article navigation present |
| Standard server-output production build | Passed; 241 pages generated; TypeScript and resume packaging guard passed |
| Production browser matrix | 48 views across eight pages, plus six final homepage views; HTTP 200, no overflow, browser errors or serious/critical axe findings |

## Remaining priorities

1. Review the 348 lint warnings in manageable modules. Most are unused declarations; they are retained as visible debt rather than suppressed.
2. Review 80 source articles flagged by the structural/editorial audit: 63 have age-sensitive flags, 35 need source-attribution review, and four are short. These categories overlap. The audit does not establish whether a technical claim is correct.
3. Repeat connected CMS, storage, email and payment verification in an isolated staging environment with working services and test credentials. The configured database was unreachable in this sandbox; source fallback behavior was verified, but CMS-only availability was not.
4. Replace or explicitly retire the unreferenced `/api/upload` placeholder before exposing it as a supported processing API. It currently reports a processing state without a real processing pipeline; no public component was found calling it.
5. Confirm the default standalone package and required branch checks on Linux CI before deployment. The Windows server-output verification does not exercise that packaging step.
6. Use approved client measurements and actual production field performance to substantiate outcome claims. Local automated checks do not establish conversion lift or real-user speed.

## Evidence and reproduction

Generated evidence is local and excluded from Git:

- `output/quality-project-tests.log`
- `output/quality-project-lint.json`
- `output/quality-project-dependencies.log`
- `output/quality-editorial/report.json`
- `output/quality-project-build.log` (default standalone attempt)
- `output/quality-project-build-server.log` (Windows server-output verification)
- `output/quality-project-browser-production/report.json`
- `output/quality-project-home-final/report.json`
- `output/quality-project-discovery.json`

Run `npm run check` for source checks. The browser tooling environment and isolated production-database setup are in `.github/workflows/ci.yml`. The local Windows build procedure is in the README.

Implementation references: [Next.js 15 output tracing](https://nextjs.org/docs/15/app/api-reference/config/next-config-js/output), [request-scoped connection](https://nextjs.org/docs/app/api-reference/functions/connection), and [WebMCP registration lifecycle](https://developer.chrome.com/docs/ai/webmcp/updates). The installed Next.js package did not contain the `node_modules/next/dist/docs/` directory named in AGENTS.md; the installed runtime implementation and official documentation were consulted instead.

## Follow-up: complete local blog catalog restored

A read-only connection test outside the network-restricted process reached the existing database and confirmed 130 articles, all published. Restarting the localhost-only development server with authorized database connectivity restored all 130 records in the blog UI. The CMS-only DAX article returned HTTP 200, and the health endpoint returned database UP. No catalog records were created, copied or changed to adjust the count. The earlier 99-article result describes source fallback under the restricted verification environment, not the complete published catalog.
