# SEO release audit — 2 December 2026

## Scope

Reviewed route metadata, rendered headings, canonical URLs, Open Graph and Twitter cards, JSON-LD, robots directives, sitemap coverage, image references, public redirects and 404 handling. Validation uses the production build and `scripts/audit-seo.mjs`; this is a technical audit, not a ranking or Search Console coverage guarantee.

## Corrections

- Prevented Next.js title templates from appending the brand twice to already branded titles.
- Added page-specific social metadata where pages previously inherited the homepage preview, including FAQ, knowledge, dashboard, and policy routes.
- Removed the root homepage canonical fallback so unrelated routes do not silently canonicalize to the homepage; public pages declare their own canonical URLs.
- Added FAQ, pricing, and glossary to the canonical sitemap.
- Replaced global fixed-price offers and unverified street address, postal code, and coordinates with a consistent Organization, Person, WebSite and Service identity graph. Service detail pages no longer turn quotation strings into invented fixed prices.
- Kept a rendered portfolio hero and featured work in the Suspense fallback so the initial document contains meaningful content.
- Made CMS section headings subordinate to the dynamic page's single primary title.
- Confirmed that statically referenced metadata image files exist locally.

## Site-wide light theme

The shared brand palette now maps light mode to #0059B3, white CTA text and #00478F hover. Header project buttons use the theme accent directly instead of a lime fallback. Dark mode retains the lime palette. Chart category, success and warning colors are not brand accents and retain their distinct meanings.

## Public hosting checks

- `http://dattasable.com/`: 301 to the HTTPS main domain.
- `https://dattasable.com/`: 200 with the main-domain canonical.
- `https://dattasable.com/robots.txt`: 200.
- A nonexistent public URL: 404 with noindex.
- `https://www.dattasable.com/`: TLS verification fails with ERR_TLS_CERT_ALTNAME_INVALID. The certificate covers dattasable.com but not www.dattasable.com. Hosting must issue a certificate covering both names and redirect www to the main domain. This is outside the repository and is not repaired by this commit.

## References

- [Next.js 15 metadata API](https://nextjs.org/docs/15/app/api-reference/functions/generate-metadata): checked because the installed package does not include node_modules/next/dist/docs.
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- [Google organization structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/organization).

## Validation

Focused regression tests: 20 passed. TypeScript and scoped ESLint checks passed. Final production crawl results and build status are recorded below after release verification.

Search Console account data, field Core Web Vitals and Google-selected canonical/indexing decisions require the relevant external reports and are not inferred from a successful build.

## Resumed verification — 4 December 2026

- Completed the interrupted release verification. Fixed public static articles being treated as unpublished when their optional publication flag is absent; explicit drafts remain excluded by the public loader.
- Article Open Graph URLs now match their canonical URLs. Ebook catalog and category pages now declare their own social metadata instead of inheriting the homepage URL.
- Authored article H1 headings render as H2 beneath the article shell title, preserving anchors and stored content. The crawler excludes hidden React streaming copies when counting headings.
- Final Node 22 production build passed: 253 pages generated and resume packaging guard passed. Log: `output/consulting-redesign/resumed-build-network.log`.
- Final CMS-backed production crawl passed: 210 sitemap URLs, zero reported metadata/status/schema/alt issues, and exactly one visible H1 per page. Report: `output/consulting-redesign/seo-release-final.json`.
- Article-navigation regression tests: 13 passed. TypeScript passed; scoped ESLint passed with existing unused-variable/import warnings.
- The initial restricted-network crawl covered only the 129-route static fallback; the final crawl supersedes it. Neither crawl changes CMS records.
- Preview remains available at `http://127.0.0.1:3001`. All source changes remain local, uncommitted and unpushed. The previously identified public www certificate issue was not changed or reverified in this session.

## Final release — 4 December 2026

Additional local refinements include responsive navigation and mega menus, article TOC header clearance, editorial blog cards, a generated SQL window-functions cover, verified Fabric Community contribution highlights, circular personal portraits and homepage consulting sections.

Focused release tests: 30 passed. ESLint across 100 changed source/test files: zero errors, 13 existing unused-variable/import warnings.

Homepage agent discovery was checked directly on the live domain on 4 December 2026. HEAD / returned HTTP 200 and the existing RFC 8288 Link header advertising /llms.txt (alternate and describedby) and /llms-full.txt (alternate). HEAD /llms.txt returned 200. No additional header change was necessary; both next.config.ts and middleware.ts already declare discovery links.

Final release build passed with Node 22: all 253 pages generated and resume packaging guard passed. Source changes are ready for the requested Git release.
