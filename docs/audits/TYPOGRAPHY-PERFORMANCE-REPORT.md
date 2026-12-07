# Typography Performance, AdSense, Hosting & Post-Release Backlog (Mission 95 v2.0.0)

**Live Production URL:** `https://dattasable.com/`  
**Deployed Commit:** `4cdbec7` (Hostinger Build UUID `01a24ff8-16ca-7159-9ed9-836b6c4fc921`, `2026-12-07T10:10:25Z`)

## 1. Live Production Lighthouse Results (`https://dattasable.com/`)
> Laboratory Lighthouse measurements are synthetic mobile-emulated runs, distinct from field CrUX CWV/INP.

| Route | Perf | A11y | BP | SEO | LCP (ms) | CLS | TBT (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | `97` | `99` | `100` | `100` | `1534` | `0` | `190` |
| `/services` | `98` | `99` | `100` | `100` | `1376` | `0` | `139` |
| `/portfolio` | `93` | `100` | `100` | `100` | `1512` | `0` | `315` |
| `/blog` | `92` | `100` | `100` | `100` | `1762` | `0` | `324` |
| `/dashboards/interactive` | `82` | `98` | `100` | `66`* | `2944` | `0` | `489` |

*\*`/dashboards/interactive` intentionally sets `robots: { index: false, follow: true }`.*

## 2. Production Hosting & Rollback Architecture
- **Hosting:** Hostinger Node.js (`.hostinger/site.json`: `dattasable.com`, `u589680923`, `nodejs`; Node 22, `pnpm run build`, standalone output). Vercel disabled (`vercel.json`).
- **Rollback Reference:** Previous production deployment `01a24f57-0176-73c3-be8c-76c726c1f8b4` (`621a67b`); rollback requires `git revert` plus Hostinger rebuild & restart.

## 3. Post-Release Maintenance Backlog (Tracked Separately — Open)
- [ ] **Portfolio & Blog TBT Optimization:** Reduce `315 ms` (`/portfolio`) and `324 ms` (`/blog`) client hydration TBT.
- [ ] **Technical Article LCP Verification & Tuning:** Monitor `/blog/dp-600-study-guide-2026` (`3530 ms` local build LCP).
- [ ] **Interactive Dashboard Performance & Contrast:** Optimize ECharts hydration (`Perf 82`, `LCP 2944 ms`, `TBT 489 ms`) and resolve the remaining `4` badge contrast nodes.
- [ ] **Manual Assistive-Technology Testing:** Execute manual NVDA (Windows) and VoiceOver (macOS) screen-reader pass and manual 200%/400% zoom pass.
- [ ] **Production Field Core Web Vitals Monitoring:** Track real-user CrUX LCP/INP/CLS post-release.
