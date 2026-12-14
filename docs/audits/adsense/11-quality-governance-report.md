# Automated governance

Implemented using existing dependencies:

- `npm run audit:adsense`: filesystem/dynamic-source inventory, required source article fields, duplicate-slug failure, placeholder/reference/date review signals and exact paragraph overlap. No arbitrary word-count failure is added.
- `npm run audit:adsense -- --cms-export output/mission95-phase2/published-content.json`: includes a transaction-enforced read-only published CMS export. The command does not query or modify the database itself.
- `npm run audit:links -- https://dattasable.com`: one-at-a-time public GET crawl of source routes, sitemap and discovered same-origin links; records rendered metadata, statuses, canonicals, language, incoming/outgoing links and sitemap conflicts. No credentials, ads or private/API/token routes.
- `npm run audit:adsense:merge`: combines the source inventory and explicitly dated production observations in CSV/JSON. Regenerate source, crawl, then merge; do not mistake an old snapshot for fresh verification.
- `npm run audit:content` aliases the existing editorial structural audit; `-- --include-cms` enables its existing read-only merged audit where authorized network access is available.
- `npm run audit:seo -- <base-url> <output-file>` exposes the existing sitemap/canonical/metadata/schema/image-alt checker.
- `node scripts/verify-adsense-browser.cjs`: local browser interaction and axe checks using existing local Playwright/axe installations; environment overrides support alternate installed module paths.
- CI runs the deterministic source audit after the editorial audit. Confirmed missing/duplicate source slugs or missing required source bodies/titles fail it; subjective scores and advisory warnings do not block builds.

No dependencies were added. CI itself was not run on GitHub in this task. No integration tests that contact payments/email or modify production databases were executed. Full browser, Linux packaging and privacy-account validation remain separate gates.
