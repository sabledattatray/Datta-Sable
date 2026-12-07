# Typography Performance, AdSense & Hosting Report (Mission 95 v2.0.0)

**Branch:** `feat/mission-95-syne-kanit-typography`  
**Build Under Test:** `.next-m95-release` (`NEXT_BUILD_OUTPUT=server`, `next start -p 3005`, `282/282` static pages, `105 kB` First Load JS)

## 1. Self-Hosted Font Network Audit
- **Homepage (`/`):** `6` WOFF2 files (`Syne` variable `34.56 KB` + `5` `Kanit` weights `~10.5 KB` each = `~86.9 KB`).
- **Article (`/blog/dp-600-study-guide-2026`):** `7` WOFF2 files (`Syne` + `Kanit` + `JetBrains Mono` `400`/`600`).
- **Dashboard (`/dashboards/interactive`):** `5` WOFF2 files (`Syne` + `Kanit`).
- **`Inter` & External Google Fonts Requests:** **`0`**.

## 2. Laboratory Lighthouse 3× Medians (`main` `621a67b` vs Final)
> Laboratory Lighthouse metrics are synthetic Slow 4G mobile-emulated measurements, distinct from field CrUX CWV/INP.

| Route | `main` (`621a67b`) Perf/A11y/BP/SEO | **Final** Perf/A11y/BP/SEO | Final LCP / CLS / TBT |
|---|---|---|---|
| `/` | `85 / 93 / 77 / 100` | **`95 / 99 / 100 / 100`** | `1684 ms` / `0.0549` / `195 ms` |
| `/blog` | `92 / 93 / 77 / 100` | **`96 / 100 / 100 / 100`** | `1811 ms` / `0.0549` / `181 ms` |
| `/blog/dp-600-study-guide-2026` | `93 / 95 / 77 / 100` | **`86 / 98 / 100 / 100`** | `3530 ms` / `0.0549` / `218 ms` |
| `/services` | `98 / 95 / 77 / 100` | **`93 / 99 / 100 / 100`** | `1360 ms` / `0.1552` / `106 ms` |
| `/portfolio` | `92 / 97 / 77 / 100` | **`77 / 100 / 100 / 100`** | `4315 ms` / `0.0549` / `309 ms` |
| `/dashboards/interactive` | `75 / 91 / 77 / 66` | **`77 / 98 / 100 / 66`** | `3983 ms` / `0.0549` / `397 ms` |

### Documented Root Causes for Remaining Performance Items
- **`/portfolio` LCP (`4315ms` vs `1661ms` on `main`):** Under simulated 1.6 Mbps Slow 4G, preloading `6` `next/font/google` files (`86.9 KB` vs `main`'s single `10 KB` `syne-latin-600`) alongside `PortfolioClientPage` hydration (`~382ms`) delays `h1#portfolio-title` paint. Resolution without redesign: trim `Kanit` `preload` weights in a future optimization pass.
- **`/services` CLS (`0.1552`):** `ServicesContent_heroActions` font-swap shift (`0.1552`) + `TopAnnouncementBar` client fetch shift (`0.0549`).
- **`/blog/dp-600-study-guide-2026` LCP (`3530ms`) & `/dashboards/interactive` (`Perf 77`, `SEO 66`):** Pre-existing ECharts hydration and intentional `robots: { index: false, follow: true }` in `app/dashboards/interactive/layout.tsx`.

## 3. AdSense & Consent Verification (`output/mission95-release/verify.json`)
- **No Consent:** `<meta name="google-adsense-account" content="ca-pub-4242010382827250" />` present; `0` third-party AdSense/Analytics requests; `0` runtime errors.
- **Consent Granted:** `adsbygoogle.js`, `gtag/js`, and `doubleclick.net` load after the 3.5s idle buffer (`1` script instance, `0` duplicates, `0` runtime errors).
- **Consent Withdrawal:** `PerformanceOptimizer` unmounts `SmartAdSense` so no new ad requests fire, and `gtag('consent', 'update', ...)` updates consent state.

## 4. Production Hosting & Rollback Readiness
- **Hosting:** **Hostinger Node.js** (`.hostinger/site.json`: `dattasable.com`, `u589680923`, `nodejs`); Vercel disabled (`vercel.json`: `deploymentEnabled: false`).
- **Build Mode & CI:** `standalone` Linux output (`next.config.ts`); `.github/workflows/ci.yml` runs Postgres-backed `typecheck`, `lint`, `test`, `audit:editorial`, `build`, `package-standalone.mjs`, and Playwright/Axe checks.
- **Rollback Procedure:** `git revert` on `main` must be followed by rebuilding standalone output and redeploying to Hostinger Node.js; Git revert alone does not roll back the live Hostinger process.
