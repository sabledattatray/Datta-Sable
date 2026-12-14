# Owner Evidence Requirements (Phase 4)

Date: 2026-12-14 | Branch: `audit/mission-adsense-approval`  
No measurements, client outcomes, screenshots, or credentials were fabricated. The items below require real owner evidence or explicit owner approval to qualify/remove the claim.

---

## 1. Account, Consent & Search Console Evidence

1. **Google AdSense Dashboard (`ADS-005`)**:
   - Exact historical rejection reason and review eligibility confirmation (target: 23 December 2026).
   - Verification of `ads.txt` status (`google.com, pub-4242010382827250, DIRECT, f08c47fec0942fa0`).
   - Certified regional CMP configuration before setting `NEXT_PUBLIC_ADSENSE_ENABLED=true`.
2. **Google Search Console & Analytics Exports**:
   - Export clicks/impressions for the `5 MERGE` and `5 NOINDEX CANDIDATE` URLs before approving any 301 redirect or `noindex`.
   - Note: `dataverity.dattasable.com` had 6 trailing-slash `Page with redirect` URLs and 1 `/privacy/` canonical notice; `dattasable.com` itself had 0 new indexing blockers.

---

## 2. Article-Specific Evidence Requests (`HUMAN REVIEW REQUIRED`)

Articles still flagged after Phase 4 `lib/editorial-content.ts` templated-claim cleanup fall into four evidence groups:

| Group | Example Slugs | Flagged Claims | Exact Owner Action Needed |
|---|---|---|---|
| **A. Personal Experiments & Case Studies** | `chatgpt-for-developers-i-replaced-12-developer-tools-for-30-days`, `case-study-n8n-automated-authority-scaling`, `case-study-workflow-automation-roi`, `live-performance-benchmarking-2025`, `how-to-improve-website-performance-100-gtmetrix` | "replaced 12 dev tools for 30 days", "85% increase", "400+ hours", GTmetrix/live audit scores | Attach real logs/screenshots/timestamps from your actual runs, OR approve qualifying these as illustrative walkthroughs without unverified percentages. |
| **B. Compound AI / MCP / Fabric Savings** | `building-enterprise-mcp-servers`, `architecting-compound-ai-systems-microsoft-fabric`, `microsoft-fabric-pricing-guide-2026`, `microsoft-fabric-architectural-guide`, `cybersecurity-bi-data-vault-hardening`, `execution-chain-infrastructure-explained` | "79% reduction", "10x faster", "73% reduction", "90% reduction", "55% reduction", "99.9% uptime", "3x/8x faster" | Provide reproducible test methodology/cost model or approve replacing fixed percentages with qualitative architectural trade-offs. |
| **C. 10M-Row / Scale Guides** | `architecting-10m-record-fraud-sentinel`, `engineering-10m-row-ai-bi-agent`, `python-automation-data-reconciliation`, `feature-engineering-mastery-data-science`, `data-quality-frameworks` | "10M-record" / "10M+ rows" sub-second/scale claims | Confirm whether a 10M-row synthetic DuckDB/ClickHouse/Python benchmark script & output log exists; otherwise label as architectural capacity-planning targets. |
| **D. Product & Tool Multipliers** | `bi-scraper-python-playwright`, `tableau-lods-tutorial`, `nextjs-vercel-cloudflare-free-stack`, `bi-performance-tuning` | "5x speedups", "10x faster", "99.99% uptime", "8x faster" | Approve replacing fixed multipliers ("5x", "10x", "99.99%") with standard technical explanations (e.g., "substantially faster", "high availability"). |
