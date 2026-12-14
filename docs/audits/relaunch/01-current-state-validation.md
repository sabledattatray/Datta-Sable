# 01 — Current State Validation (Relaunch PRD Phase 0)

Date: 2026-12-14 | Branch: `docs/relaunch-phase0` | Production Baseline: `main` (`1607a6f`, Hostinger `01a274bf-cc11-7b0a-a508-34015fe5e97b`)

## 1. Service Routes & Live Production Check

All service pages flagged as "search-index snapshots" in the draft PRD are live HTTP `200` routes backed by `data/servicesData.ts`:

| Route | HTTP | Live H1 | Pricing in `data/servicesData.ts` |
|---|---:|---|---|
| `/services/consulting` | 200 | `Data Analytics & BI Consulting` | `Starting at ₹25,000` |
| `/services/dashboards` | 200 | `Dashboard Development` | `Starting at ₹15,000` |
| `/services/fabric-architecture` | 200 | `Microsoft Fabric & Lakehouse Architecture` | `Starting at ₹35,000` |
| `/services/automation` | 200 | `Automation Solutions` | `Starting at ₹20,000` |
| `/services/web-design` | 200 | `Custom Web Design` | `Starting at ₹25,000` |
| `/services/web-solutions` | 200 | `Web Solutions` | `Starting at ₹30,000` |
| `/services/technical-seo-audit` | 200 | `Technical SEO & Crawl Audits` | `Starting at ₹15,000` |
| `/services/graphic-design` | 200 | `Professional Graphic Design` | `Starting at ₹5,000` |

## 2. Confirmed Audit Findings (`F-01`–`F-18`)

- **`F-01` & `F-03` (Split Positioning & Pricing Contradictions):** Confirmed. `lib/consulting-content.ts` states `"Custom quotation based on approved scope"` on `/`, `data/servicesData.ts` lists `Starting at ₹5,000` to `Starting at ₹35,000`, and `app/pricing/page.tsx` lists `₹499`, `₹1,499`, `₹14,999`, and `₹49,999+`.
- **`F-04` (Service Routing Mismatch):** Confirmed in `lib/consulting-content.ts:6` — `"Microsoft Fabric & data engineering"` links to `/services/consulting` instead of `/services/fabric-architecture`.
- **`F-07` (Navigation):** `components/Navbar.tsx` has 7 primary sections (`Services`, `Portfolio`, `Dashboards`, `Products`, `Resources`, `Blog`, `About`) plus Search, Sign in, and `Discuss a Project`.
- **`F-11` (`app/layout.tsx:42, 94`):** `keywords` meta array exists (obsolete), and `<meta name="google-adsense-account" content="ca-pub-4242010382827250" />` is present (must be preserved per Decision 4).
- **`F-12` (`components/home/HomeGraphic.tsx`, `Hero.tsx`):** `Hero.tsx:25` sets `sizes="(max-width: 900px) 40vw, 22vw"` on `-640.webp` teasers; `HomeGraphic` renders light and dark variants via CSS theme classes (`.light` / `.dark`) rather than `prefers-color-scheme` because the site has a manual `ThemeToggle`.
- **`F-15` (Analytics & Conversion Events):** Partially outdated — `/api/track` (`200` with `analytics-consent-v2=accepted`) and `lib/conversion-events.ts` (`trackBusinessEvent`) already exist in the repository.

## 3. Authentication & Monetization Dependencies

- **Protected Routes (`middleware.ts:16`):** `/admin`, `/account/orders`, `/account/orders/[id]`, `/account/purchases`, `/checkout`, `/sign-in`, `/sign-up`, and `/ebooks/(library|access|download|order|checkout)` depend on NextAuth session authentication and must remain intact (Decision 5).
- **Editorial Inventory (`131` Articles):** `83 PASS`, `29 REVISE` (`12` missing CMS dates recoverable only from PostgreSQL `Post.createdAt`/`updatedAt`, `10` benign contextual cross-link callouts, `7` useful `918–999`-word articles), `0 REWRITE`, `5 MERGE` (owner-gated), `5 NOINDEX CANDIDATE` (owner-gated), `9 HUMAN REVIEW REQUIRED` ([`35-production-deployment-and-adsense-readiness.md`](../human-first/35-production-deployment-and-adsense-readiness.md)).
