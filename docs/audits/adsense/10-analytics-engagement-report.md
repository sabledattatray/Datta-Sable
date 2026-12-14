# Analytics and genuine engagement

Verified source: `lib/analytics-url.ts` strips query/fragment data and rejects private paths; first-party tracking is disabled in development; telemetry is consent-gated. `lib/site-metrics.ts` checks consent and finite values and reports coarse public route groups.

Fixed two concrete defects: queued callbacks could outlive consent withdrawal/unmount, and removing the React component did not revoke an already loaded Google measurement tag. Regression tests now prove cancellation, immediate consent recheck, Google analytics-storage denial and measurement disable flag behavior. Advertising consent purposes are not granted by an analytics choice. `PerformanceOptimizer` now uses the shared private-route exclusion for all optional integrations.

Unknown: actual GA configuration, enhanced-measurement history behavior, duplicate GA page-view behavior, aggregate engagement, return visits, meaningful conversions, real search impressions and indexed-page trends. No engagement statistics or minimum traffic target were invented.

Owner evidence: aggregate GA and Search Console exports through a private channel; no credentials in Git. Sustainable growth should build on reproducible research, useful technical examples, community corrections, source repositories and relevant professional distribution. Do not buy traffic or clicks.
