# Merge & Noindex Owner Decision Matrix (Phase 4)

Date: 2026-12-14 | Branch: `audit/mission-adsense-approval`  
No merges, redirects, deletions, or `noindex` directives were applied automatically. Owner approval is required for each row below.

---

## 1. Five `MERGE` Candidates (Topic & Keyword Overlap)

*Traffic / backlink limitation: Private Google Search Console click/impression exports and third-party backlink exports were not supplied in this session, so organic traffic and external backlink counts are marked **Unverified (Owner GSC Check Required)**.*

| # | Source URL | Proposed Destination URL | Overlap & Unique Content to Preserve | GSC Traffic / Backlinks | Recommended Decision & Risk |
|---|---|---|---|---|---|
| 1 | `/blog/dp-600-fabric-analytics-engineer-study-companion-notebook` | `/blog/dp-600-study-guide-2026` | High overlap on DP-600 exam prep; preserve unique Delta-store / notebook walkthrough sections before merging. | Unverified (Owner GSC check required) | **RETAIN OR MERGE ONLY AFTER GSC CHECK** — If `/dp-600-study-guide-2026` already captures the traffic, merge notebook walkthrough and 301-redirect; remove source from sitemap. Risk: medium if source ranks for "study companion notebook". |
| 2 | `/blog/pl-300-vs-dp-600-vs-dp-700-microsoft-certification-guide-2026` | `/blog/dp-600-vs-dp-700-vs-dp-800-microsoft-fabric-certification-comparison` | Overlaps heavily on DP-600 vs DP-700 role guidance; unique PL-300 BI Analyst vs Fabric bridge table should be preserved. | Unverified (High-view post: 441 admin views observed earlier) | **RETAIN SEPARATE (DO NOT MERGE)** — High observed admin views (`441`) and distinct PL-300 search intent; cross-link both guides instead of redirecting. |
| 3 | `/blog/microsoft-fabric-architectural-guide` | `/blog/microsoft-fabric-architecture-explained-2026` | Both cover OneLake + Direct Lake Fabric architecture; `explained-2026` is the deeper 19k-word pillar (884 admin views). | Unverified (294 admin views vs 884 on pillar) | **MERGE AFTER OWNER APPROVAL** — Fold any unique architectural diagrams from `architectural-guide` into `explained-2026`, 301-redirect, and update internal links. Risk: low-medium. |
| 4 | `/blog/why-microsoft-fabric-skills-will-dominate-the-data-industry-in-2026` | `/blog/microsoft-fabric-career-roadmap-2026` | Both cover 2026 Fabric career skills & salary outlook; preserve any distinct skill-demand tables. | Unverified (25 admin views vs 198 on roadmap) | **MERGE AFTER OWNER APPROVAL** — Consolidate into `microsoft-fabric-career-roadmap-2026` with 301 redirect and sitemap update. Risk: low. |
| 5 | `/blog/python-selenium-bi-scraper` | `/blog/bi-scraper-python-playwright` | Both cover headless Python BI dashboard scraping; preserve Selenium-specific driver/grid notes if retained. | Unverified (2 admin views vs 25 on Playwright) | **MERGE OR RETAIN AS LEGACY COMPARISON** — Either merge Selenium notes as a migration section into Playwright guide with 301 redirect, or keep distinct Selenium vs Playwright comparison. Risk: low. |

---

## 2. Five `NOINDEX CANDIDATE` Articles

*Policy note: Google AdSense guidance favors improving useful content over hiding low-quality pages. No `noindex` tags were applied.*

| # | Current URL | Reason for Proposed Noindex | Unique User Value | Traffic / Indexing Evidence | Recommended Action & Risk |
|---|---|---|---|---|---|
| 1 | `/blog/mastering-marathi-typing-windows` | Off-niche relative to BI / Microsoft Fabric / Data Engineering consulting positioning. | Practical Indic/Marathi Windows keyboard setup instructions (986 words). | Indexed (`13` admin views). | **RETAIN INDEXED OR NOINDEX ONLY IF NICHE-FOCUSED** — Useful to regional readers; not policy-violating. |
| 2 | `/blog/keyboard-mastery-ctrl-shortcuts` | General Windows productivity shortcuts; off-niche for enterprise data engineering. | Clean 26-shortcut reference table (`3` admin views). | Indexed (`3` admin views). | **IMPROVE OR NOINDEX WITH OWNER APPROVAL** — Low SEO risk either way. |
| 3 | `/blog/building-your-first-website-2025` | Outdated 2025 beginner HTML/CSS tutorial (`973` words). | Beginner walkthrough (`3` admin views). | Indexed (`3` admin views). | **REVISE TO 2026/2027 OR NOINDEX** — Updating date/stack or consolidating into web dev pillar is preferable to noindex. |
| 4 | `/blog/top-5-free-content-creator-tools-2025` | Outdated 2025 listicle; weak differentiation vs. core engineering guides. | Summary of 5 creator tools (`4` admin views). | Indexed (`4` admin views). | **REVISE OR NOINDEX WITH OWNER APPROVAL** — Refresh pricing/features or noindex if outside target positioning. |
| 5 | `/blog/7-best-seo-tools-2025` | Outdated 2025 listicle (`7 Best SEO Tools 2025`) with limited original testing evidence. | Tool overview (`4` admin views). | Indexed (`4` admin views). | **REVISE WITH REAL TOOL OUTPUTS OR NOINDEX** — Add real tool workflow screenshots or approve noindex. |
