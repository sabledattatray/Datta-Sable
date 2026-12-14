# Initial indexability assessment

The CSV and JSON inventory discover filesystem routes, source-backed dynamic content and configured redirects. Every record has a classification; unresolved pages are MANUAL_REVIEW. Dynamic templates represent unresolved families rather than visited URLs. HTTP status, canonical, incoming links, sitemap inclusion and rendered robots remain null until verified. This inventory is incomplete for CMS-only records, arbitrary query parameters, pagination and live-discovered URLs.

Confirmed source behavior: blog metadata and the main sitemap gate articles at 550 words. This does not establish content usefulness or a Google requirement. No broad indexability changes made. Check actual affected articles, current noindex signals and Search Console before proposing an explicit editorial eligibility policy.

Private/API paths are inventoried for coverage; do not probe authenticated operations, grant tokens or execute state-changing API calls during public crawling. Robots exclusions are crawl directives and do not prove authorization controls.

## Verified checkpoint

The initial limitations above are retained as baseline history. The current merged inventory now contains 487 classified records: 353 dated production observations and 134 source-only records/templates. A read-only published CMS export contributed 131 article records. All route identifiers are unique and every inventory record has an explicit classification.

The production crawl found 239 sitemap entries, no non-200/noindex sitemap conflicts, no canonical path mismatches on successful pages, and no incoming broken internal links among visited public pages. There were 84 noindex responses and no noindex blog responses. Exact request scope and observation date are included in `01-production-inventory.json`; do not interpret source-only rows as production verified.

Do not treat raw HTML heading counts as browser DOM counts. Local Chromium confirmed a single portfolio H1 at both tested widths despite duplicated streaming markup in the response. Other dashboard heading warnings remain browser-review tasks. See technical SEO and IA reports for counts and exclusions.
