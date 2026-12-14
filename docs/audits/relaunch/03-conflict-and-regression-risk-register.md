# 03 — Conflict and Regression Risk Register

Date: 2026-12-14 | Branch: `docs/relaunch-phase0`

| Risk ID | PRD Item | Conflict / Regression Risk | Mitigation |
|---|---|---|---|
| **CR-01** | `R-40` (Remove AdSense tag) | **Conflicts with Decision 4:** Removing `<meta name="google-adsense-account">` or `/ads.txt` would break AdSense publisher ownership verification. | **Retain** AdSense meta tag, `/ads.txt`, and consent defaults (`NEXT_PUBLIC_ADSENSE_ENABLED=false`). Only remove obsolete `keywords` array in `app/layout.tsx`. |
| **CR-02** | `R-35` (Merge `/blog`, `/knowledge`, `/research` into `/insights`) | **Conflicts with Non-Regression Boundary:** Redirecting `/blog/*` to `/insights/*` risks breaking 131 indexed URLs and backlinks. | **Keep** all `/blog/*`, `/knowledge/*`, `/research/*` URLs intact. Optionally use `"Insights"` as a top-level nav label pointing to `/blog`. |
| **CR-03** | `R-25` (Move Sign in out of primary nav) | **Auth Dependency:** `/account/purchases`, `/account/orders`, `/admin`, and `/ebooks/download` require active login entry points. | Move Sign in to header utility / footer / account menu without disabling NextAuth, `middleware.ts`, or protected API routes. |
| **CR-04** | `R-45` (`prefers-color-scheme` `<picture>`) | **ThemeToggle Conflict:** Site supports manual light/dark switching via `.light` / `.dark` classes; `prefers-color-scheme` alone ignores user toggle. | Keep theme-aware rendering tied to `ThemeProvider` or use lazy-loaded theme assets without breaking manual toggle. |
| **CR-05** | `R-02`, `R-04`, `R-24` (Service consolidation) | **Broken Links / 404s:** Retiring `/services/web-design`, `/services/graphic-design`, `/services/technical-seo-audit` would break existing indexed routes. | Preserve all 10 existing `/services/[slug]` URLs (`200`); fix `lib/consulting-content.ts:6` to point to `/services/fabric-architecture`, and group secondary offers cleanly. |
| **CR-06** | `R-07`, `R-12` (Trust strip & testimonials) | **Fabrication Risk:** Displaying unverified certifications (`PL-300`/`DP-600`/`DP-700`) or unapproved QuickWorld testimonials violates `AGENTS.md` and Decision 3/6. | Show only verified facts (`10+ years`, Fabric Community, Fabric Master, DataVerity); keep testimonial as P1 owner-gated. |
