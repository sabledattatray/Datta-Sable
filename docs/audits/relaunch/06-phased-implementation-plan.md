# 06 — Phased Implementation Plan (Pending Owner Approval)

Date: 2026-12-14 | Branch: `docs/relaunch-phase0` | Production Implementation: **NOT STARTED (Awaiting Approval)**

## Phase 1 — Core Positioning, Navigation, Service Routing & Pricing Truth (P0)

- **Scope:**
  - `R-01`, `R-06`, `R-07`, `R-08`, `R-09`, `R-11`: Outcome-led hero, verified trust strip, streamlined 7-section homepage, 5 core FAQs linking to `/faq`, neutral availability statement.
  - `R-02`, `R-03`, `R-04`, `R-24`: Focus primary `/` cards on BI, Fabric (`/services/fabric-architecture`), and Automation (`/services/automation`); relocate SMB/free-website initiative and secondary services cleanly without deleting/redirecting existing URLs.
  - `R-16`, `R-17`: Replace hedging status labels with defined badge set + Limitations section on product pages; remove review dates from `/` cards.
  - `R-18`, `R-19`, `R-23`: Single pricing source of truth consumed by `/`, `/services/*`, `/pricing`, and JSON-LD.
  - `R-25`, `R-26`: Streamlined 5-item primary nav (`Work`, `Services`, `Insights` -> `/blog`, `About`, `Contact` + booking CTA), moving `Sign in` to utility/footer while preserving `/account/*`, `/admin`, `/ebooks/*` auth.
  - `R-40` (safe part only): Remove obsolete `keywords` array in `app/layout.tsx`; **retain** AdSense meta tag and `/ads.txt`.
- **Acceptance & Regression Gates:** `pnpm run check`, `pnpm run build`, `scripts/audit-seo.mjs` (`0` issues), `0` broken links, Lighthouse Accessibility `>= 95`, mobile/desktop browser QA (`320px`–`1920px`).
- **Rollback Plan:** Dedicated feature branch (`feat/relaunch-phase1`); rollback via `git revert` on `main` and Hostinger redeploy of `1607a6f`.

## Phase 2 — Proof, Case Studies, Offer Templates & Structured Data (P1)

- **Scope:** `R-05` (4 productized offer pages), `R-12`–`R-15` (QuickWorld testimonial if supplied, Results blocks, Client Work vs Demonstrations separation), `R-27` (breadcrumbs + related links), `R-31`/`R-33` (contact auto-reply & newsletter clarity), `R-41`/`R-42` (JSON-LD parity & unique OG images), `R-44`/`R-46` (`ProjectPreview` image sizing & CI JS budget).

## Phase 3 — Post-Launch Optimization (P2)

- **Scope:** `R-38` (90-day Segment A editorial plan), `R-43` (90-day GSC monitoring), `R-53`/`R-54` (CRM lead tagging & hero/CTA A/B tests).
