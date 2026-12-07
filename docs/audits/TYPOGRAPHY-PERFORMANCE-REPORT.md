# Typography Performance & Production Hosting Report (Mission 95 v2.0.0)

**Branch:** `feat/mission-95-syne-kanit-typography`  
**Build Under Test:** `.next-m95-opt` (`NEXT_BUILD_OUTPUT=server`, `next start -p 3005`, `282/282` static pages, `105 kB` First Load JS)

## 1. Self-Hosted Font Network Audit (`output/mission95-final/browser-verify.json`)
- **Homepage (`/`):** `6` WOFF2 files (`Syne` variable `34.56 KB` + `5` `Kanit` weights `~10.5 KB` each = `~86.9 KB`).
- **Article (`/blog/dp-600-study-guide-2026`):** `7` WOFF2 files (`Syne` + `Kanit` + `JetBrains Mono` `400` `21.17 KB` & `600` `21.86 KB`).
- **Dashboard (`/dashboards/interactive`):** `5` WOFF2 files (`Syne` + `Kanit`).
- **Inter & Duplicate Syne Requests:** **`0`** (eliminated from `app/globals.css`).
- **External Google Fonts Runtime Requests:** **`0`**.

## 2. Final Laboratory Lighthouse 3× Medians (Standalone CLI, 6 Routes)
> **Note:** Laboratory Lighthouse TBT and LCP are synthetic mobile-emulated measurements and must not be equated with field CrUX INP/CWV telemetry.

| Route | Perf | A11y | BP | SEO | FCP (ms) | LCP (ms) | CLS | TBT (ms) | SI (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | `95` | `99` | `100` | `100` | `1684` | `1684` | `0.0549` | `195` | `1820` |
| `/blog` | `96` | `100` | `100` | `100` | `1661` | `1811` | `0.0549` | `181` | `1752` |
| `/blog/dp-600-study-guide-2026` | `86` | `98` | `100` | `100` | `1307` | `3530` | `0.0549` | `218` | `3409` |
| `/services` | `93` | `99` | `100` | `100` | `1360` | `1360` | `0.1552` | `106` | `1946` |
| `/portfolio` | `78` | `100` | `100` | `100` | `1660` | `4307` | `0.0549` | `288` | `1678` |
| `/dashboards/interactive` | `77` | `98` | `100` | `66`* | `1208` | `3983` | `0.0549` | `397` | `2656` |

*\*`/dashboards/interactive` intentionally sets `robots: { index: false, follow: true }` in `app/dashboards/interactive/layout.tsx`.*

## 3. Production Hosting & Deployment Verification (Repository Evidence)
- **Primary Hosting Provider:** **Hostinger Node.js** (`.hostinger/site.json`: `domain: "dattasable.com"`, `username: "u589680923"`, `type: "nodejs"`).
- **Vercel Disabled:** `vercel.json` explicitly sets `"git": { "deploymentEnabled": false }`.
- **Next.js Output Mode (`next.config.ts`):** `standalone` for Linux deployment/CI (`server` mode only when `NEXT_BUILD_OUTPUT=server` for local Windows testing); `compress: true`, `poweredByHeader: false`, `images.formats: ['image/avif', 'image/webp']`.
- **CI/CD (`.github/workflows/ci.yml`):** Automated Postgres-backed `typecheck`, `lint`, `test`, `audit:editorial`, `build`, `package-standalone.mjs`, Playwright + Axe browser suite, and connected staging checks.
