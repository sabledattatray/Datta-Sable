# 04 — Revised Implementation PRD (Post-Phase 0 Alignment)

Date: 2026-12-14 | Branch: `docs/relaunch-phase0` | Status: **Ready for Owner Approval**

## 1. Strategic Positioning (Aligned to Decisions 1–3)

- **Target Markets:** India (domestic INR reference) + remote global engagements (Gulf, UK, EU, US; international quotes in USD/GBP/EUR on request, no mandatory currency toggle).
- **Primary Offer Lines:**
  1. Business Intelligence & Analytics (`/services/dashboards` + `/services/consulting`)
  2. Microsoft Fabric & Data Engineering (`/services/fabric-architecture` — fixing current `/services/consulting` mislink in `lib/consulting-content.ts:6`)
  3. Automation & MIS (`/services/automation`)
- **Secondary Services (Preserved, Non-Dilutive):** Web development (`/services/web-solutions`, `/services/web-design`), Technical SEO Audits (`/services/technical-seo-audit`), Graphic Design (`/services/graphic-design`), and the SMB Starter Website Initiative remain accessible under dedicated secondary links without diluting the primary consulting homepage.
- **Credibility & Availability (Decisions 3 & 6):** Feature only verified evidence (`10+ years` in BI/MIS/analytics, published Microsoft Fabric Community articles, open-source repositories, Fabric Master, DataVerity). Use neutral availability wording: *"Available for selected consulting, automation and data engineering engagements. Contact me to discuss scope and availability."*

## 2. Preserved Platforms & Non-Regression Boundaries (Decision 4 & 5)

- **AdSense & Consent:** Preserve `<meta name="google-adsense-account">`, `/ads.txt`, consent-mode defaults, privacy/cookie policies, and `NEXT_PUBLIC_ADSENSE_ENABLED=false` until owner approval on/after 23 December 2026. Remove only the obsolete `keywords` array in `app/layout.tsx`.
- **URL & SEO Equity:** Preserve all `/blog/*`, `/knowledge/*`, `/research/*`, and `/services/*` URLs (HTTP `200`). Use `"Insights"` as a navigation label if desired without redirecting `/blog`.
- **Authentication & Products:** Preserve NextAuth, `middleware.ts`, `/account/purchases`, `/account/orders`, `/admin`, `/ebooks/*`, Topmate booking integrations, and 9-language support; relocate `Sign in` to utility/footer navigation.
