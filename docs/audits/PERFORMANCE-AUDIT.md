# Production laboratory performance audit

Executed 6 December 2026 against the Windows server artifact .next-phase2-linkfix at http://127.0.0.1:3018. Node v24.15.0; win32; AMD Ryzen 7 3700X 8-Core Processor             . Local laboratory results are not field Core Web Vitals.

| Route | Browser | Valid runs | Performance | Accessibility | SEO | LCP ms | CLS | TBT ms |
|---|---|---|---|---|---|---|---|---|
| / | Installed Edge | 3 | 94 | 100 | 100 | 2863 | 0.0000 | 126 |
| /research | Installed Edge | 3 | 90 | 100 | 100 | 3263 | 0.0000 | 153 |
| /blog/microsoft-fabric-real-time-intelligence-guide | Installed Edge | 3 | 76 | 100 | 100 | 4692 | 0.0995 | 173 |
| /knowledge/sql | Downloaded Chromium | 3 | 76 | 100 | 100 | 3568 | 0.0000 | 375 |
| /products/engineering | Installed Edge | 3 | 87 | 100 | 100 | 3710 | 0.0030 | 170 |
| /research/sql-join-aggregation | Downloaded Chromium | 3 | 71 | 100 | 100 | 3484 | 0.0000 | 1325 |
| /services/dashboards | Installed Edge | 3 | 88 | 98 | 100 | 3503 | 0.0000 | 140 |
| /search?q=sql | Installed Edge | 3 | 92 | 100 | 66 | 2880 | 0.0001 | 127 |
| /dashboards/global-sales-intelligence | Installed Edge | 3 | 89 | 100 | 66 | 3472 | 0.0000 | 142 |
| /contact | Installed Edge | 3 | 90 | 100 | 100 | 3326 | 0.0002 | 103 |

The first suite attempted three mobile Lighthouse audits per route. Lighthouse 13.7.0 produced NO_NAVSTART trace failures; 13.5.0 produced valid results but some installed-Edge traces still failed. All invalid attempts are retained. Additional installed-Edge attempts supplied missing valid runs; the two routes identified as Downloaded Chromium have their own three-run Chromium series. Browser series are not pooled. Do not treat this as a controlled cross-route or before/after benchmark.

Settings: mobile 390×844, DPR 1, simulated throttling. Raw reports contain exact browser/user-agent, configSettings, resource type/size counts, transferred bytes and main-thread timings. The workstation was shared; some runs overlapped cross-browser QA or development compilation, which limits performance comparisons. No failed trace is converted to a score or zero. Raw JSON/HTML and summary files are under output/mission95-phase2/lighthouse*, including retries.

Research SEO scored 100 in all three original runs; accessibility scored 100 and median performance was 90. Search and the synthetic sales dashboard intentionally use noindex and therefore do not score 100 for SEO. Best-practices scores reflect the local campaign API returning HTTP 500 without database connectivity. No successful campaign service response is fabricated.

Several mobile LCP results exceed 2.5 seconds; performance optimization remains an open program outcome. Field INP, real-user distributions and a pristine original-commit performance comparison are unavailable. The final ROI spacing and semantic-label fixes followed this local artifact; their final-source checks are recorded in Linux CI and focused browser review.
