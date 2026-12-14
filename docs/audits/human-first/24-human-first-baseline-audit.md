# Mission Human-First — Phase A Baseline Authenticity & UX Audit

Date: 2026-12-14 | Branch: `feat/mission-human-first` (from `audit/mission-adsense-approval` `73ff911`) | Live Site Audited: `https://dattasable.com`

---

## 1. Baseline & Reconciled Editorial State

- **Git Baseline**: `feat/mission-human-first` branched cleanly from `audit/mission-adsense-approval` (`73ff911`), preserving all AdSense Phases 1–4 remediations.
- **Reconciled Editorial Classification (131 Articles, Phase 4)**: `64 PASS`, `29 REVISE`, `0 REWRITE`, `5 MERGE`, `5 NOINDEX CANDIDATE`, `28 HUMAN REVIEW REQUIRED`.
- **Visual Assets Inventory (`public/images/`, 342 files)**: `blog` (138), `portfolio` (86), `projects/*` (63 across 13 project folders), `dashboards` (30), `home` (23), `ebooks` (18), root `images` (7), `about` (5), `readme` (3), `brands` (1), `showcase` (1).

---

## 2. Critical & High-Severity Live Findings (Browser-Observed)

| ID | Route(s) & Viewport | Severity | Directly Observed Evidence | Proposed Remediation |
|---|---|---|---|---|
| HF-01 | All routes (network/console) | **P0 / High** | `POST https://dattasable.com/api/track` returns **HTTP 403**, logging a console error on every page navigation. | Inspect `/api/track` origin/CSRF/consent handling and fail cleanly without firing disallowed 403 requests on normal navigation. |
| HF-02 | `/` at `1024x768` (laptop) | **P0 / High** | Center navigation links disappear without a mobile hamburger button, while `"Discuss a Project"` is clipped (`"Discuss a Pr..."`) and the account avatar is pushed off-screen right. | Adjust `Navbar` breakpoint so hamburger/drawer and desktop nav never hit a dead zone at `1024px`. |
| HF-03 | `/about`, `/portfolio`, `/blog` at `1440x900` | **P0 / High** | Horizontal overflow / right-edge clipping at `1440px`: navbar buttons (`Discuss a Project`, `Sign in`) and right-column cards/portraits clip off-screen. | Fix overflowing container widths (`minmax`, `100vw`, negative margins, or uncontained flex/grid tracks) and enforce `overflow-x: clip` safely. |
| HF-04 | `/blog`, `/trust`, `/dashboards` at `390x844` (mobile) | **P0 / High** | `/blog` clips `"Show fi..."` and hero text; `/trust` clips `"GOVERNANCE & BOUNDARI..."` and pushes hamburger off-screen right; `/dashboards` `"Market"` and `"Channel"` filter labels & `<select>` overlap on mobile. | Fix mobile grid/flex wrapping on `/blog`, `/trust`, and `/dashboards` filter bar. |
| HF-05 | `/about` (`app/about/page.tsx:73`) | **P0 / High** | Advertises Nexdial OpenMIS as `"client-side Web Worker profiling with zero server uploads"`, contradicting Phase 1 (`ADS-008`) where `/tools/open-mis` was corrected to reflect synthetic preset demo behavior. | Align `/about` OpenMIS description with actual implemented behavior. |
| HF-06 | `/tools` (`1440x900` & copy) | **P1 / Medium** | Heavy AI-hype HUD jargon (`"SURGICAL-WORKSPACE-V1.1"`, `"Surgical Execution Chains™"`, `"viral LinkedIn hooks with surgical precision"`) plus a half-clipped green circle/spinner artifact top-left. | Rewrite `/tools` copy in grounded Datta Sable practitioner voice; remove/fix top-left clipped spinner artifact. |
| HF-07 | `/start-here`, `/services`, `/blog`, `/contact`, `/privacy` | **P1 / Medium** | Experience/count mismatches (`"8+ years"` vs `"10+ Yrs"` on `/services`; `"97+ DEEP GUIDES"` on `/start-here` vs `131` on `/` & `/blog`; DP-700 `(2027)` cover vs `Dec 8, 2026` date); HUD jargon on `/start-here`; corporate `"DATA PROTECTION OFFICE"` on `/privacy`; `"we/our"` agency phrasing on `/contact` & `/blog`; `32` fragmented category pills on `/blog`. | Standardize experience (`10+ years`), dynamic guide count, first-person solo-consultant voice (`I` instead of `we/DATA PROTECTION OFFICE`), and clean category grouping. |
| HF-08 | `/` (Homepage density) | **P1 / Medium** | `12+` dense sections; `Fabric Master` and `Excel Dashboard Studio` are showcased twice in quick succession (`Working tools` and `Selected Work`). Lazy-loaded below-fold images appear grey until scrolled. | Consolidate duplicate project showcase into one stronger section featuring `Fabric Master`, `DataVerity`, `Excel Dashboard Studio`, and `Quick World Logistics` with real evidence. |

---

## 3. Screenshot Evidence Paths (Phase A Browser Audit)

- `/` (`1440x900`, `1024x768`, `390x844`, `360x800`, `768x1024`, `1920x1080`): `bef086db-43eb-44db-b7d0-453a2ce48aa8\.system_generated\steps\{20,42,44,51,60,62}\media_0.png`
- `/about` (`1440x900`, `390x844`): `steps\{74,79}\media_0.png`
- `/start-here` (`1440x900`, `390x844`): `steps\{89,94}\media_0.png`
- `/services` (`1440x900`, `390x844`): `steps\{104,109}\media_0.png`
- `/portfolio` (`1440x900`, `390x844`): `steps\{117,122}\media_0.png`
- `/dashboards` (`1440x900`, `390x844`): `steps\{130,135}\media_0.png`
- `/blog` (`1440x900`, `390x844`): `steps\{143,148}\media_0.png`
- `/tools` (`1440x900`, `390x844`): `steps\{156,161}\media_0.png`
- `/contact` (`1440x900`, `390x844`): `steps\{169,174}\media_0.png`
- `/privacy` & `/trust` (`1440x900`, `390x844`): `steps\{182,189,194}\media_0.png`
