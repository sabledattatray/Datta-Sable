# Account and search verification — 16 December 2026

Read-only account inspection was explicitly requested by the owner and performed in the owner's already authenticated Chrome session. No credentials were requested or exported. Raw account notes, GA totals and the downloaded Search Console report remain in ignored `output/` files, not this public repository.

## Verified account facts

- AdSense site status: **Needs attention / Low-value content**. Account UI confirms review attempts throttled until **23 December 2026**. No review request submitted.
- AdSense account table reports **ads.txt Not found**, with a historical last-updated date. Fresh public GET returns **200**, `text/plain`, with the exact publisher entry corresponding to the account. This discrepancy remains **OPEN**; a working file does not prove Google's account status has refreshed.
- European regulations message for dattasable.com: English, **Published**, one active message. Account-side publication is established; regional display, tag integration and applicable legal settings are not certified. No CMP settings changed.
- Search Console property explicitly selected: **https://dattasable.com/**, rather than DataVerity or the domain-wide property. Three-month performance, Pages/Queries and Indexing reports were read. Search interest exists; no minimum traffic requirement is invented.
- The indexing report contains historical noindex, robots, redirect, error, duplicate and Google-selected exclusions. These are not all defects. A downloaded crawled-not-indexed report contains 75 examples, including assets and legacy URLs.
- Current read-only recheck of 63 non-download/non-build-asset examples: **54 HTTP 200, six 308 redirects, three 404s**. The three 404s are careers URLs; no relevant replacement or current incoming link was established, so proper 404s were retained. Hashed fonts, icon/download URLs and XML are not pages to force into search indexing.
- Two successful article URLs currently return noindex: `/blog/gartner-magic-quadrant-2026-bi` and `/blog/self-healing-etl-pipelines`. Individually reviewed expansions restore local eligibility under the unchanged 550-word repository rule; production remains unchanged pending deployment. This rule is not Google policy.
- GA4 property and 90-day Pages and screens/Traffic acquisition reports were read. Historical admin traffic and other application titles contaminate unfiltered property totals. No clean public-root engagement rate, traffic-growth result or conversion quality is claimed. Current source excludes private routes; historical data does not prove a current tracking defect.

## Safe corrections triggered by this review

1. Two guide expansions add recovery/reconciliation drills and reproducible BI evaluation criteria, rather than changing indexability globally or padding generic text.
2. Shared publication-date parsing omits unknown/impossible dates. Database creation and today's date are not substituted for publication. English calendar dates normalize consistently across Windows/Linux timezones.
3. Unsupported video structured data with hard-coded duration, counts and inferred upload dates is omitted. Visible video embeds remain. Verified per-video metadata is needed before restoring that markup.
4. Schema generator now exposes original publication/upload date, page URL and author inputs; unknown dates remain unset, breadcrumb selection generates an actual BreadcrumbList draft. SEO meta draft no longer invents today's publication date. Touched tool landmarks and labels are corrected.

## Still requiring owner evidence or approval

- Authentic original publication dates and any original experimental/client evidence unavailable in the repository. The owner has not supplied these facts; “fix all” does not create them.
- Approval to merge/deploy the exact tested audit-branch commit. Follow deployment with a fresh sitemap/HTTP/browser check and the two article robots checks.
- Material CMP/privacy/account configuration changes, if required after regional integration verification. Published message status alone does not authorize changing privacy settings.
- Optional per-URL consolidation, removal or broad noindex changes, only if supported and explicitly approved. Current recommendation remains retain the URLs.
- Separate owner-controlled AdSense review after technical/editorial readiness and confirmed eligibility. Do not submit merely because 23 December arrives.

Further factual/rubric assessment of 121 articles remains implementation work, not an owner-approval checkbox. See `25-prd-traceability.md`.
