# Analytics and genuine engagement

Verified source: `lib/analytics-url.ts` strips query/fragment data and rejects private paths; first-party tracking is disabled in development; telemetry is consent-gated. `lib/site-metrics.ts` checks consent and finite values and reports coarse public route groups.

Fixed two concrete defects: queued callbacks could outlive consent withdrawal/unmount, and removing the React component did not revoke an already loaded Google measurement tag. Regression tests now prove cancellation, immediate consent recheck, Google analytics-storage denial and measurement disable flag behavior. Advertising consent purposes are not granted by an analytics choice. `PerformanceOptimizer` now uses the shared private-route exclusion for all optional integrations.

Unknown: actual GA configuration, enhanced-measurement history behavior, duplicate GA page-view behavior, aggregate engagement, return visits, meaningful conversions, real search impressions and indexed-page trends. No engagement statistics or minimum traffic target were invented.

Owner evidence: aggregate GA and Search Console exports through a private channel; no credentials in Git. Sustainable growth should build on reproducible research, useful technical examples, community corrections, source repositories and relevant professional distribution. Do not buy traffic or clicks.
# 16 December private-account inspection addendum

Search Console and GA4 were inspected directly in the owner's authenticated browser with explicit authorization. The selected Search Console property was the main HTTPS root URL-prefix property. The three-month performance and indexing reports, plus GA4 90-day traffic acquisition and pages/screens reports, were read. Raw private values and downloaded exports are retained only under ignored local `output/` paths.

Historical admin-page traffic and other application titles are present in GA4. Therefore unfiltered property totals are not accepted as clean root-site public engagement. Current source exclusions and revocation tests remain verified; they do not establish that historical data was clean. Hostname/internal-traffic segmentation and current tag-navigation behavior require further analysis. No arbitrary traffic threshold or fabricated growth/conversion result is introduced. See `26-account-and-search-verification.md` and `27-current-readiness-and-approvals.md`; earlier unavailability descriptions below are historical.
