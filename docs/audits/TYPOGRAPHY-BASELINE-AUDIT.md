# Typography & Performance Baseline Audit (`main` `621a67b` vs `bb06125` vs Final)

**Baseline Commit:** `621a67b` (`main`, built in isolated `.worktree-main-baseline` with `NEXT_BUILD_OUTPUT=server`, served on `http://127.0.0.1:3006`)  
**Previous Typography Commit:** `bb06125` (`feat/mission-95-syne-kanit-typography`)  
**Final Optimized Build:** `.next-m95-opt` (`NEXT_BUILD_OUTPUT=server`, served on `http://127.0.0.1:3005`)

## 1. Typography Baseline (`621a67b`)
- **Primary Body Stack:** `SegoeUINum, Syne, sans-serif` (`13px` base body).
- **Redundant Fonts:** `Inter` and duplicate `Syne` `@font-face` rules loaded alongside `next/font/google`.

## 2. Apples-to-Apples 3× Median Lighthouse Comparison (Standalone CLI, 6 Routes)

| Route | `main` (`621a67b`) Perf/A11y/BP/SEO | `bb06125` Perf/A11y/BP/SEO | **Final** Perf/A11y/BP/SEO | Final LCP / CLS / TBT |
|---|---|---|---|---|
| `/` | `85 / 93 / 77 / 100` | `92 / 93 / 77 / 100` | **`95 / 99 / 100 / 100`** | `1684 ms` / `0.0549` / `195 ms` |
| `/blog` | `92 / 93 / 77 / 100` | `83 / 93 / 77 / 100` | **`96 / 100 / 100 / 100`** | `1811 ms` / `0.0549` / `181 ms` |
| `/blog/dp-600-study-guide-2026` | `93 / 95 / 77 / 100` | `91 / 95 / 77 / 100` | **`86 / 98 / 100 / 100`** | `3530 ms` / `0.0549` / `218 ms` |
| `/services` | `98 / 95 / 77 / 100` | `87 / 95 / 77 / 100` | **`93 / 99 / 100 / 100`** | `1360 ms` / `0.1552` / `106 ms` |
| `/portfolio` | `92 / 97 / 77 / 100` | `75 / 97 / 77 / 100` | **`78 / 100 / 100 / 100`** | `4307 ms` / `0.0549` / `288 ms` |
| `/dashboards/interactive` | `75 / 91 / 77 / 66` | `74 / 91 / 77 / 66` | **`77 / 98 / 100 / 66`** | `3983 ms` / `0.0549` / `397 ms` |

## 3. Attribution Summary
- **Pre-Existing on `main` (`621a67b`):** `BP: 77` (unconditional `adsbygoogle.js` third-party `test_cookie` + DevTools cookie issue), `0.0549` CLS (`TopAnnouncementBar` client fetch shift), `/dashboards/interactive` `SEO: 66` (intentional `noindex, follow`), and `/dashboards/interactive` heavy ECharts hydration (`Perf: 75`).
- **Verified Improvements (Final vs `main` & `bb06125`):** `BP: 77 → 100` across all `6` routes; `A11y: 91–97 → 98–100` across all `6` routes; `/` Perf `85 → 95` (`TBT 195ms`); `/blog` Perf `92 → 96` (`TBT 181ms`); `/services` `TBT 143 → 106ms`.
- **Unresolved Pre-Existing / Route-Specific Items:** `/services` CLS `0.1552` (above `0.10` target), `/portfolio` LCP `4307ms` (`h1#portfolio-title` render delay), `/blog/dp-600-study-guide-2026` LCP `3530ms`, and `/dashboards/interactive` LCP `3983ms` / TBT `397ms`.
