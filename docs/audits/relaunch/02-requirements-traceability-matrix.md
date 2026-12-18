# 02 — Requirements Traceability Matrix (`R-01` through `R-56`)

Date: 2026-12-14 | Branch: `docs/relaunch-phase0` | Baseline: `main` (`1607a6f`)

Classifications used: `ALREADY IMPLEMENTED` | `PARTIALLY IMPLEMENTED` | `VALID — IMPLEMENTATION REQUIRED` | `OUTDATED FINDING` | `CONFLICTS WITH EXISTING STRATEGY` | `OWNER DECISION REQUIRED` | `NOT APPLICABLE`

| ID | Requirement Summary | Classification | Evidence / Observation | Regression Risk |
|---|---|---|---|---|
| **R-01** | Primary positioning statement across H1, subhead, title, meta, LinkedIn | **VALID — IMPLEMENTATION REQUIRED** | `app/page.tsx` & `lib/consulting-profile.ts` use tagline `"Engineering Data. Building Intelligence."` | Low (copy alignment; preserve SEO equity) |
| **R-02** | Focus homepage on 3 core services; move web dev to separate group | **VALID — IMPLEMENTATION REQUIRED** | `lib/consulting-content.ts` lists 5 services including Web dev on `/` | Medium (preserve `/services/web-solutions` & `/services/web-design` URLs) |
| **R-03** | Relocate free-website initiative off homepage & primary nav | **VALID — IMPLEMENTATION REQUIRED** | `ConsultingHome.tsx` shows campaign banner when active (`campaignActive`) | Low (keep landing URL live for SMB traffic) |
| **R-04** | Secondary group for graphic design & SEO audits (do not delete) | **VALID — IMPLEMENTATION REQUIRED** | Decision 2: keep `/services/graphic-design` & `/services/technical-seo-audit` live under secondary group | Low (no 404s/redirects) |
| **R-05** | 4 productized offer pages from one template | **VALID — IMPLEMENTATION REQUIRED** | `app/pricing/page.tsx` has tiers; dedicated offer pages not yet unified | Medium (additive routes; no URL removals) |
| **R-06** | Outcome-led hero H1, subhead, 2 CTAs ("Book a 20-minute call", "See the work") | **VALID — IMPLEMENTATION REQUIRED** | `Hero.tsx` uses `"Explore My Work"` & `"Discuss a project"` | Low |
| **R-07** | Verified trust strip under hero (no unverified certs) | **PARTIALLY IMPLEMENTED** | `Hero.tsx` proofRow exists; Decision 3 restricts to verified facts (10+ yrs, Fabric Community, Fabric Master, DataVerity) | Low (must avoid unverified certs) |
| **R-08** | Replace volume metrics (`131 articles`) with verifiable proof | **VALID — IMPLEMENTATION REQUIRED** | `ConsultingHome.tsx` & `/start-here` highlight article counts | Low |
| **R-09** | Restructure homepage to 7 sections; trim length >= 40% | **VALID — IMPLEMENTATION REQUIRED** | `ConsultingHome.tsx` has 12+ sections (industries, FAQ-12, etc.) | Medium (preserve `EngineeringProducts` & `#selected-work`) |
| **R-10** | Max 3 projects on `/` with unique imagery per project | **PARTIALLY IMPLEMENTED** | Batch 2 deduplicated `#selected-work` from `EngineeringProducts`; `ConsultingHome.tsx` still shares 3 graphic themes | Low |
| **R-11** | Keep 5 FAQs on `/` and link to `/faq` | **VALID — IMPLEMENTATION REQUIRED** | `lib/consulting-content.ts` `clientFaqs` renders 12 FAQs on `/` | Low |
| **R-12** | QuickWorld testimonial (owner-dependent P1) | **OWNER DECISION REQUIRED** | Decision 6: P1 owner-dependent; do not fabricate | N/A |
| **R-13** | Results block on every case study | **VALID — IMPLEMENTATION REQUIRED** | `app/portfolio/data.ts` varies by project | Low (qualitative where metrics absent) |
| **R-14** | Standardized case study template | **VALID — IMPLEMENTATION REQUIRED** | `app/portfolio/[slug]/page.tsx` | Low |
| **R-15** | Visually separate Client work vs Demonstrations | **PARTIALLY IMPLEMENTED** | `ConsultingHome.tsx` & `EngineeringProducts` partly distinguish them; make explicit | Low |
| **R-16** | Replace hedging status labels with defined label set + Limitations section | **VALID — IMPLEMENTATION REQUIRED** | `lib/product-evidence.ts` uses `"stable-release certification not established"` etc. | Low (preserve factual accuracy) |
| **R-17** | Move last-reviewed dates off homepage cards | **VALID — IMPLEMENTATION REQUIRED** | `EngineeringProducts.tsx:72` renders `Reviewed ... Screenshot ...` on `/` | Low |
| **R-18** | Single pricing source of truth (`servicesData`, `pricing`, schema) | **VALID — IMPLEMENTATION REQUIRED** | Currently split across `consulting-content.ts`, `servicesData.ts`, `app/pricing/page.tsx` | Medium (reconcile JSON-LD) |
| **R-19** | Show "from" prices or ranges on `/` service cards | **VALID — IMPLEMENTATION REQUIRED** | `lib/consulting-content.ts` has no prices on service cards | Low |
| **R-20** | Currency toggle (INR, USD, GBP, EUR) | **NOT APPLICABLE** | Decision 1: INR domestic reference; quote USD/GBP/EUR separately; no mandatory toggle | N/A |
| **R-21** | Review Fabric/BI/automation price points & assumptions | **OWNER DECISION REQUIRED** | `servicesData.ts` (`₹15k–₹35k`) vs `pricing` (`₹14,999–₹49,999+`) | Low |
| **R-22** | "What affects price" & exclusions block | **PARTIALLY IMPLEMENTED** | `app/pricing/page.tsx` covers scopes; add explicit exclusions block | Low |
| **R-23** | Correct JSON-LD `priceRange` / currency per Offer | **VALID — IMPLEMENTATION REQUIRED** | `app/pricing/page.tsx` & service schemas need unified currency/range check | Low |
| **R-24** | Dedicated URLs (`/services/bi-analytics`, `/services/fabric-data-engineering`, `/services/automation-mis`) | **PARTIALLY IMPLEMENTED** | Currently `/services/dashboards`, `/services/fabric-architecture`, `/services/automation` (`lib/consulting-content.ts:6` mislinks Fabric to `/services/consulting`) | High (preserve existing URLs via 301s if canonicalized, or keep existing URLs + fix homepage link) |
| **R-25** | Simplify primary nav to 5 items + CTA; move Sign in to utility/account | **VALID — IMPLEMENTATION REQUIRED** | `Navbar.tsx` has 7 items + Search + Sign in; Decision 5 approves moving Sign in to utility/footer while preserving `/account/*` & `/admin` | Medium (keep `/account/*`, `/admin`, `/ebooks/*` auth intact) |
| **R-26** | Simplify footer (<= 24 links + legal bar) | **VALID — IMPLEMENTATION REQUIRED** | `components/Footer.tsx` | Low |
| **R-27** | Breadcrumbs + related service/case study block on templates | **PARTIALLY IMPLEMENTED** | Blog has breadcrumbs; service/case study templates need consistent block | Low |
| **R-28** | Replace `"NDA Protected & Audited"` / `"sub-second DirectLake"` | **PARTIALLY IMPLEMENTED** | `app/contact/page.tsx` & `servicesData.ts` already largely qualified in Human-First; verify all service pages | Low |
| **R-29** | 20-minute booking link in hero, nav CTA, services, footer | **OWNER DECISION REQUIRED** | Topmate / scheduling link integration requires owner confirmation of active booking URL | Low |
| **R-30** | Streamlined contact form + consent + spam protection | **ALREADY IMPLEMENTED** | `app/contact/ContactPageClient.tsx` & `/api/contact` already validate + rate-limit | Low |
| **R-31** | Auto-reply email on contact submission | **VALID — IMPLEMENTATION REQUIRED** | Check `/api/contact` mail flow in Phase 1 | Low |
| **R-32** | Timezone & overlap statement (India, UK/Gulf mornings, US evenings) | **VALID — IMPLEMENTATION REQUIRED** | Neutral availability per Decision 6 | Low |
| **R-33** | Clear newsletter cadence & double opt-in | **PARTIALLY IMPLEMENTED** | `Newsletter.tsx` + `/api/newsletter` exist; clarify cadence & copy | Low |
| **R-34** | Single professional business email across profiles | **PARTIALLY IMPLEMENTED** | Site uses `info@dattasable.com`; external profiles (DEV/GitHub/LinkedIn) are owner-managed | N/A |
| **R-35** | Merge `/blog`, `/knowledge`, `/research` into `/insights` | **CONFLICTS WITH EXISTING STRATEGY** | Mandatory Non-Regression: do NOT auto-redirect `/blog` to `/insights`; keep existing indexed URLs; an `"Insights"` nav label may link cleanly without changing article URLs | High (redirecting `/blog` risks SEO equity) |
| **R-36** | Content quality gate across all 131 articles | **ALREADY IMPLEMENTED** | `131` articles audited (`83 PASS`, `29 REVISE`, `5 MERGE`, `5 NOINDEX`, `9 HR`); `editorial-audit` runs in CI | Low |
| **R-37** | Shorten keyword-style titles (< 60 chars) | **OWNER DECISION REQUIRED** | High SEO risk on existing ranking posts; requires GSC review per post before changing H1/title | High |
| **R-38** | 90-day Segment A editorial plan | **VALID — IMPLEMENTATION REQUIRED** | Content strategy doc (no code change) | N/A |
| **R-39** | Align title tags, H1s, meta descriptions to R-01 | **VALID — IMPLEMENTATION REQUIRED** | Homepage & service pages | Low |
| **R-40** | Remove meta keywords & AdSense tag | **CONFLICTS WITH EXISTING STRATEGY** | Decision 4: **preserve** `<meta name="google-adsense-account">` & AdSense infra; removing obsolete `keywords` array in `app/layout.tsx:42` is safe | High (do NOT remove AdSense tag) |
| **R-41** | JSON-LD (`Person`, `ProfessionalService`, `Service`, `Article`, `BreadcrumbList`, `sameAs`) | **PARTIALLY IMPLEMENTED** | `app/layout.tsx`, `app/page.tsx`, `app/blog/[slug]/page.tsx` already emit JSON-LD; audit `Service` parity | Low |
| **R-42** | Unique OG images per service & case study | **VALID — IMPLEMENTATION REQUIRED** | Many routes currently share `/images/datta-sable-og.webp` | Low |
| **R-43** | Submit sitemap & monitor GSC for 90 days | **PARTIALLY IMPLEMENTED** | `/sitemap.xml`, `/image-sitemap.xml`, `/news-sitemap.xml` live (`239/239` `audit-seo.mjs` pass) | Low |
| **R-44** | Image sizing (`sizes`, responsive variants, lazy-load, priority on hero only) | **PARTIALLY IMPLEMENTED** | `Hero.tsx` & `ConsultingHome.tsx` already pass `sizes` & `priority` on hero; audit `ProjectPreview` (`1440x900`) | Low |
| **R-45** | `<picture>` + `prefers-color-scheme` for light/dark images | **CONFLICTS WITH EXISTING STRATEGY** | Site uses manual `ThemeToggle` (`.light` / `.dark` class), so `prefers-color-scheme` alone breaks manual theme switching | Medium |
| **R-46** | JS performance budget (< 170 KB gzipped/route) in CI | **VALID — IMPLEMENTATION REQUIRED** | Current shared JS is `104 kB` (`pnpm run build`); add CI budget check if desired | Low |
| **R-47** | Throttled mid-range Android test (Mumbai profile) | **ALREADY IMPLEMENTED** | PageSpeed Insights Mobile `99` Performance / `100` A11y / `100` BP / `100` SEO already captured | N/A |
| **R-48** | Mark decorative elements `aria-hidden`; hide `↗` glyphs from SR | **PARTIALLY IMPLEMENTED** | `Navbar.tsx` & `EngineeringProducts.tsx` already use `aria-hidden="true"` on `↗`; audit `Hero.tsx:25` (`<span>↗</span>` already `aria-hidden="true"`) | Low |
| **R-49** | Contrast, focus states, keyboard nav, `prefers-reduced-motion` | **ALREADY IMPLEMENTED** | Verified across `app/accessible-brand.css`, `Navbar.module.css`, and Lighthouse `100` Accessibility | Low |
| **R-50** | Declare `color-scheme: light dark` & test both modes | **ALREADY IMPLEMENTED** | Light & dark themes both implemented via `ThemeProvider` | Low |
| **R-51** | Publish WCAG 2.2 AA accessibility statement matching tests | **ALREADY IMPLEMENTED** | `/trust/accessibility` live (`200`) | Low |
| **R-52** | Privacy-respecting analytics & conversion events | **ALREADY IMPLEMENTED** | `/api/track` (`200`), `lib/conversion-events.ts`, `lib/google-consent.ts` | Low |
| **R-53** | Define "qualified enquiry" & CRM lead tagging | **OWNER DECISION REQUIRED** | Operational process (not code) | N/A |
| **R-54** | Post-launch A/B tests (hero headline, CTA label) | **VALID — IMPLEMENTATION REQUIRED** | Deferred to Phase 3 (post-launch) | Low |
| **R-55** | First-person `"I"` voice; remove filler copy | **PARTIALLY IMPLEMENTED** | Completed on `/contact`, `/blog`, `/privacy`, `/tools` in Mission Human-First; verify remaining service pages | Low |
| **R-56** | Legal/privacy DPDP & GDPR sign-off | **PARTIALLY IMPLEMENTED** | `/privacy`, `/cookies`, `/terms`, `/disclaimer`, `/trust` updated; formal legal sign-off is owner-gated | N/A |
