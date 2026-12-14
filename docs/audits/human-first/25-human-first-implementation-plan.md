# Mission Human-First — Phased Implementation Plan

Date: 2026-12-14 | Branch: `feat/mission-human-first`  
**Status: PLANNING COMPLETE — AWAITING OWNER APPROVAL BEFORE MAJOR VISUAL/CONTENT CHANGES.**

---

## 1. Proposed Design & Brand Direction

- **Identity**: Ground every page consistently around **Datta Sable — Independent BI, Microsoft Fabric, Data Engineering & Automation Consultant** (first-person `"I"` voice, verified 10+ years banking/MIS/analytics experience, real projects, transparent AI-assistance disclosure).
- **Visual Craft**: Preserve existing Syne + Kanit typography and light/dark themes while eliminating horizontal overflow/clipping at `390px`, `1024px`, and `1440px`, removing HUD/cyber-buzzword framing (`SURGICAL-WORKSPACE-V1.1`, `>_ MODERN_DATA_STACK_RADAR`), and deduplicating repetitive homepage project cards.

---

## 2. Phased Implementation Plan & Affected Files

### Phase 1 — Technical & Responsive Bug Fixes (Zero Visual Redesign Risk)
- **Fix `POST /api/track` 403 console error**: `components/AnalyticsTracker.tsx`, `app/api/track/route.ts`
- **Fix `1024px` Navbar dead-zone & `1440px`/`390px` horizontal overflow**: `components/Navbar.tsx`, `components/Navbar.module.css`, `app/about/AboutContent.tsx` (and CSS), `app/portfolio/`, `app/blog/`, `app/trust/TrustCenter.module.css`
- **Fix `/dashboards` mobile filter overlap**: `app/dashboards/` filter bar CSS
- **Fix `/tools` clipped spinner artifact**: `app/tools/page.tsx`

### Phase 2 — Authentic Copy, Factual Consistency & Trust Alignment (Requires Owner Go-Ahead)
- **Fix `/about` OpenMIS factual mismatch** (`app/about/page.tsx:73`)
- **Standardize stats & solo-consultant voice** across `/services` (`10+ years`), `/start-here` (dynamic count, natural headings), `/tools` (remove `"Surgical Execution Chains™"` / `"viral hooks"` hype), `/contact` & `/privacy` (replace `"we"` / `"DATA PROTECTION OFFICE"` with solo-consultant disclosure)
- **Homepage deduplication (`components/home/ConsultingHome.tsx`, `EngineeringProducts.tsx`)**: Merge duplicate `Fabric Master` + `Excel Dashboard Studio` showcase into one clear section alongside `DataVerity` and `Quick World Logistics`.

### Phase 3 — Project Evidence, Editorial Queue & Visual Asset Audit (Phases E–K)
- Document verified project evidence for `Fabric Master`, `DataVerity`, Power BI dashboards, and automation tools (`28-project-evidence-inventory.md`).
- Present `29-human-review-queue.md` for owner sign-off on the `28 HUMAN REVIEW REQUIRED`, `5 MERGE`, and `5 NOINDEX CANDIDATE` items.
- Complete before/after browser testing (`30-before-after-visual-report.md`), SEO regression (`31-seo-regression-report.md`), rubric (`32-human-first-quality-assessment.md`), and readiness report (`33-final-production-readiness.md`).

---

## 3. Risk Assessment

- **Low Risk**: Fixing `1024px`/`1440px`/`390px` overflow, `/dashboards` filter overlap, `/api/track` 403, and `/about` OpenMIS factual alignment.
- **Medium Risk (Owner Approval Required)**: Homepage section consolidation, `/tools` & `/start-here` tone rewrites, and any `MERGE` / `NOINDEX` editorial actions or `main` deployment.
- **Zero Unauthorized Changes**: No production deploy, no `main` merge, no AdSense script enablement, no URL deletions.
