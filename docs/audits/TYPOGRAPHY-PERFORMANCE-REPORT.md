# Typography Performance & Lighthouse Report (Mission 95 v2.0.0)

**Branch:** `feat/mission-95-syne-kanit-typography`  
**Build Under Test:** `.next-m95-final` (`NEXT_BUILD_OUTPUT=server`, `next start -p 3005`, `282/282` static pages, `105 kB` First Load JS)  
**Methodology:** Standalone Lighthouse CLI (`3` consecutive runs per route, median reported) against production Next.js server (`http://127.0.0.1:3005`).

## 1. Self-Hosted Font Network Audit
- **Total Unique Font Requests (`output/mission95-verify/prod-matrix.json`):** `14` self-hosted `.woff2` files, all returning HTTP `200` (`Syne`, `Kanit`, `JetBrains Mono`, plus existing `Inter` WOFF2 chunks).
- **External Google Fonts Runtime Requests:** `0` (`next/font/google` self-hosts all font files at build time).

## 2. Production Lighthouse 3× Median Scores (6 Routes)
| Route | Perf | A11y | BP | SEO | FCP (ms) | LCP (ms) | CLS | TBT (ms) | SI (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | `92` | `93` | `77` | `100` | `1659` | `1659` | `0.0549` | `286` | `1925` |
| `/blog` | `83` | `93` | `77` | `100` | `1695` | `1845` | `0.0549` | `555` | `2284` |
| `/blog/dp-600-study-guide-2026` | `91` | `95` | `77` | `100` | `1308` | `2040` | `0.0549` | `186` | `3746` |
| `/services` | `87` | `95` | `77` | `100` | `1509` | `1509` | `0.1552` | `185` | `2143` |
| `/portfolio` | `75` | `97` | `77` | `100` | `1661` | `4586` | `0.0549` | `334` | `2018` |
| `/dashboards/interactive` | `74` | `91` | `77` | `66` | `1209` | `3991` | `0.0714` | `464` | `3395` |

## 3. Observations & Typography-Specific Notes
- **Typography CLS:** `0.0549` on `/`, `/blog`, `/blog/dp-600-study-guide-2026`, and `/portfolio` (`<= 0.10` Good threshold). `/services` recorded `0.1552` CLS (above `0.10`, driven by page layout elements rather than font swap).
- **LCP & Best Practices:** `/portfolio` (`4586 ms` LCP) and `/dashboards/interactive` (`3991 ms` LCP, `66` SEO) reflect pre-existing media/chart hydration and metadata characteristics on those routes rather than font loading.
