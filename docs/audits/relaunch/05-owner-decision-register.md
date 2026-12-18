# 05 — Owner Decision Register (Relaunch PRD)

Date: 2026-12-14 | Branch: `docs/relaunch-phase0`

## 1. Confirmed Owner Decisions (Locked)

| Decision | Scope | Status |
|---|---|---|
| **Decision 1** | Dual India (INR reference) + international (Gulf/UK/EU/US) positioning; no mandatory currency toggle | **Locked** |
| **Decision 2** | Keep legacy services live; focus `/` on BI, Fabric, Automation | **Locked** |
| **Decision 3** | No unverified certifications; use 10+ yrs, Fabric Community, Fabric Master, DataVerity | **Locked** |
| **Decision 4** | Preserve AdSense ownership/consent infra (`NEXT_PUBLIC_ADSENSE_ENABLED=false`) | **Locked** |
| **Decision 5** | Preserve all auth/account routes; move `Sign in` to utility/footer | **Locked** |
| **Decision 6** | Neutral availability copy; QuickWorld testimonial is P1 owner-dependent | **Locked** |

## 2. Open Owner Decisions Required Before Phase 1/2 Implementation

| ID | Decision Needed | Blocking Phase |
|---|---|---|
| **OD-01** | Confirm exact "Starting at" INR price points across `servicesData.ts` (`₹15k–₹35k`) vs `app/pricing/page.tsx` (`₹14,999–₹49,999+`) for the single pricing source of truth (`R-18`, `R-21`) | Phase 1 |
| **OD-02** | Confirm the exact 20-minute booking URL (Topmate / scheduling link) for hero/CTA/footer (`R-29`) | Phase 1 |
| **OD-03** | Approve Phase 1 implementation branch creation & execution of homepage/nav/service-routing changes (`R-01`–`R-11`, `R-24`–`R-26`) | Phase 1 |
| **OD-04** | Supply QuickWorld Logistics written testimonial & permission (`R-12`) | Phase 2 (P1) |
| **OD-05** | Review Search Console traffic before approving any `5 MERGE`, `5 NOINDEX`, or title-shortening (`R-37`) changes | Phase 2 / AdSense |
| **OD-06** | Resolve remaining `9 HUMAN REVIEW REQUIRED` items & `12` CMS post dates in `/admin/blog` | AdSense Resubmission |
