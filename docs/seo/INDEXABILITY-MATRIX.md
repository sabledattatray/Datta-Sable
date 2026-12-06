# Route-level indexability reconciliation

Executed 2026-12-06T11:28:37.934Z against http://127.0.0.1:3018. Local candidate crawl; this is not a Search Console indexing result. Generated pages, source patterns and canonical sitemap entries are different populations. Dynamic patterns are instantiated through sitemap URLs; private pages are fetched anonymously. Duplicate streamed heading markup is reconciled against the visible browser DOM; raw heading counts are retained in JSON. No authenticated records or secrets are exported.

Sitemap: 156 URLs, 0 duplicates. Source page patterns: 162. Concrete requests: 324.

| Route | HTTP | Indexable | Sitemap | Canonical | Robots | H1 count | Language | Review |
|---|---:|---|---|---|---|---:|---|---|
| / | 200 | true | true | https://dattasable.com |  | 1 | en |  |
| /_not-found | 404 | false | false |  | noindex | 1 | en |  |
| /about | 200 | true | true | https://dattasable.com/about |  | 1 | en |  |
| /account/orders | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /account/purchases | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin-design-preview | 404 | false | false |  | noindex | 0 |  |  |
| /admin/ai-studio | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/analytics | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/analytics/reports | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/analytics/traffic | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/billing/invoices | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/blog | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/careers | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/development-leads | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/ebooks | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/editor | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/email-logs | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/fabric | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/knowledge | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/login | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/marketing | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/marketing/campaigns | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/mentorship | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/messages | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/orders | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/orders/transactions | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/pages | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/pages/editor | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/payments | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/products | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/projects | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/refunds | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/resumes | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/seo | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/services | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/settings | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/settings/typography | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/testimonials | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/topic-authority | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /admin/users | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /analytics-live | 200 | false | false | https://dattasable.com/analytics-live | noindex, follow | 0 | en |  |
| /article-design-preview | 404 | false | false |  | noindex | 0 |  |  |
| /blog | 200 | true | true | https://dattasable.com/blog | index, follow | 1 | en |  |
| /blog/7-best-seo-tools-2025 | 200 | false | false | https://dattasable.com/blog/7-best-seo-tools-2025 | noindex, follow | 1 | en |  |
| /blog/ai | 200 | false | false | https://dattasable.com/category/ai | noindex, follow | 1 | en |  |
| /blog/ai-bi-generative-intelligence-convergence | 200 | true | true | https://dattasable.com/blog/ai-bi-generative-intelligence-convergence | index, follow | 1 | en |  |
| /blog/ai-governance-bi | 200 | true | true | https://dattasable.com/blog/ai-governance-bi | index, follow | 1 | en |  |
| /blog/apache-iceberg-vs-delta-lake-uniform-guide-2026 | 200 | true | true | https://dattasable.com/blog/apache-iceberg-vs-delta-lake-uniform-guide-2026 | index, follow | 1 | en |  |
| /blog/architecting-10m-record-fraud-sentinel | 200 | true | true | https://dattasable.com/blog/architecting-10m-record-fraud-sentinel | index, follow | 1 | en |  |
| /blog/architecting-compound-ai-systems-microsoft-fabric | 200 | true | true | https://dattasable.com/blog/architecting-compound-ai-systems-microsoft-fabric | index, follow | 1 | en |  |
| /blog/architecting-mtd-lmtd-time-intelligence | 200 | false | false | https://dattasable.com/blog/architecting-mtd-lmtd-time-intelligence | noindex, follow | 1 | en |  |
| /blog/architecting-production-multi-agent-ai-systems | 200 | true | true | https://dattasable.com/blog/architecting-production-multi-agent-ai-systems | index, follow | 1 | en |  |
| /blog/architecting-q-commerce-dashboards | 200 | true | true | https://dattasable.com/blog/architecting-q-commerce-dashboards | index, follow | 1 | en |  |
| /blog/beyond-the-select-advanced-sql-for-bi | 200 | false | false | https://dattasable.com/blog/beyond-the-select-advanced-sql-for-bi | noindex, follow | 1 | en |  |
| /blog/bi-performance-tuning | 200 | false | false | https://dattasable.com/blog/bi-performance-tuning | noindex, follow | 1 | en |  |
| /blog/bi-scraper-python-playwright | 200 | false | false | https://dattasable.com/blog/bi-scraper-python-playwright | noindex, follow | 1 | en |  |
| /blog/building-analytics-war-room | 200 | true | true | https://dattasable.com/blog/building-analytics-war-room | index, follow | 1 | en |  |
| /blog/building-enterprise-mcp-servers | 200 | true | true | https://dattasable.com/blog/building-enterprise-mcp-servers | index, follow | 1 | en |  |
| /blog/building-enterprise-web-architectures | 200 | true | true | https://dattasable.com/blog/building-enterprise-web-architectures | index, follow | 1 | en |  |
| /blog/building-modular-ai-workflow-systems | 200 | true | true | https://dattasable.com/blog/building-modular-ai-workflow-systems | index, follow | 1 | en |  |
| /blog/building-your-first-website-2025 | 200 | true | true | https://dattasable.com/blog/building-your-first-website-2025 | index, follow | 1 | en |  |
| /blog/case-study-context-compression-token-waste | 200 | true | true | https://dattasable.com/blog/case-study-context-compression-token-waste | index, follow | 1 | en |  |
| /blog/case-study-n8n-automated-authority-scaling | 200 | true | true | https://dattasable.com/blog/case-study-n8n-automated-authority-scaling | index, follow | 1 | en |  |
| /blog/case-study-precision-prompt-architecture-consistency | 200 | true | true | https://dattasable.com/blog/case-study-precision-prompt-architecture-consistency | index, follow | 1 | en |  |
| /blog/case-study-workflow-automation-roi | 200 | true | true | https://dattasable.com/blog/case-study-workflow-automation-roi | index, follow | 1 | en |  |
| /blog/cdo-playbook-2026-strategy | 200 | false | false | https://dattasable.com/blog/strategic-bi-guide-india-2026 | index, follow | 1 | en |  |
| /blog/chatgpt-for-developers-i-replaced-12-developer-tools-for-30-days | 200 | true | true | https://dattasable.com/blog/chatgpt-for-developers-i-replaced-12-developer-tools-for-30-days | index, follow | 1 | en |  |
| /blog/context-compression-framework-benchmarks | 200 | true | true | https://dattasable.com/blog/context-compression-framework-benchmarks | index, follow | 1 | en |  |
| /blog/cybersecurity-bi-data-vault-hardening | 200 | true | true | https://dattasable.com/blog/cybersecurity-bi-data-vault-hardening | index, follow | 1 | en |  |
| /blog/cybersecurity-cloud-security-guide-2026 | 200 | true | true | https://dattasable.com/blog/cybersecurity-cloud-security-guide-2026 | index, follow | 1 | en |  |
| /blog/dashboard-ux-principles | 200 | true | true | https://dattasable.com/blog/dashboard-ux-principles | index, follow | 1 | en |  |
| /blog/data-democratization-risk | 200 | true | true | https://dattasable.com/blog/data-democratization-risk | index, follow | 1 | en |  |
| /blog/data-driven-finance-python-bi-alpha-2026 | 200 | false | false | https://dattasable.com/blog/data-driven-finance-python-bi-alpha-2026 | noindex, follow | 1 | en |  |
| /blog/data-driven-product-management-roi | 200 | true | true | https://dattasable.com/blog/data-driven-product-management-roi | index, follow | 1 | en |  |
| /blog/data-mesh-adoption-trends-2026 | 200 | false | false | https://dattasable.com/blog/microsoft-fabric-medallion-architecture-guide | index, follow | 1 | en |  |
| /blog/data-quality-frameworks | 200 | true | true | https://dattasable.com/blog/data-quality-frameworks | index, follow | 1 | en |  |
| /blog/deep-work-protocol-technical-focus-2026 | 200 | true | true | https://dattasable.com/blog/deep-work-protocol-technical-focus-2026 | index, follow | 1 | en |  |
| /blog/dp-600-exam-questions-and-scenarios | 200 | true | true | https://dattasable.com/blog/dp-600-exam-questions-and-scenarios | index, follow | 1 | en |  |
| /blog/dp-600-fabric-analytics-engineer-study-companion-notebook | 200 | true | true | https://dattasable.com/blog/dp-600-fabric-analytics-engineer-study-companion-notebook | index, follow | 1 | en |  |
| /blog/dp-600-study-guide-2026 | 200 | true | true | https://dattasable.com/blog/dp-600-study-guide-2026 | index, follow | 1 | en |  |
| /blog/dp-600-vs-dp-700-vs-dp-800-microsoft-fabric-certification-comparison | 200 | true | true | https://dattasable.com/blog/dp-600-vs-dp-700-vs-dp-800-microsoft-fabric-certification-comparison | index, follow | 1 | en |  |
| /blog/dp-700-study-guide-2026 | 200 | true | true | https://dattasable.com/blog/dp-700-study-guide-2026 | index, follow | 1 | en |  |
| /blog/dp-700-vs-dp-203-comparison | 200 | true | true | https://dattasable.com/blog/dp-700-vs-dp-203-comparison | index, follow | 1 | en |  |
| /blog/dp-800-career-path-opportunities | 200 | false | false | https://dattasable.com/blog/dp-800-career-path-opportunities | noindex, follow | 1 | en |  |
| /blog/dp-800-study-guide | 200 | true | true | https://dattasable.com/blog/dp-800-study-guide | index, follow | 1 | en |  |
| /blog/edge-first-era-web-performance-2026 | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/engineering-10m-row-ai-bi-agent | 200 | false | false | https://dattasable.com/blog/engineering-10m-row-ai-bi-agent | noindex, follow | 1 | en |  |
| /blog/execution-chain-infrastructure-explained | 200 | true | true | https://dattasable.com/blog/execution-chain-infrastructure-explained | index, follow | 1 | en |  |
| /blog/fabric-data-agents-vs-power-bi-copilot-vs-fabric-iq | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/feature-engineering-mastery-data-science | 200 | false | false | https://dattasable.com/blog/feature-engineering-mastery-data-science | noindex, follow | 1 | en |  |
| /blog/financial-bi-impact | 200 | true | true | https://dattasable.com/blog/financial-bi-impact | index, follow | 1 | en |  |
| /blog/first-party-data-strategy-privacy-marketing-2026 | 200 | false | false | https://dattasable.com/blog/first-party-data-strategy-privacy-marketing-2026 | noindex, follow | 1 | en |  |
| /blog/free-microsoft-certifications-fabric-data-days-2026 | 200 | true | true | https://dattasable.com/blog/free-microsoft-certifications-fabric-data-days-2026 | index, follow | 1 | en |  |
| /blog/future-of-web-development-2026 | 200 | true | true | https://dattasable.com/blog/future-of-web-development-2026 | index, follow | 1 | en |  |
| /blog/generative-ai-bi-dashboards | 200 | false | false | https://dattasable.com/blog/generative-ai-bi-dashboards | noindex, follow | 1 | en |  |
| /blog/how-ai-agents-are-replacing-apps-2026 | 200 | true | true | https://dattasable.com/blog/how-ai-agents-are-replacing-apps-2026 | index, follow | 1 | en |  |
| /blog/how-mis-reports-drive-business-decisions | 200 | true | true | https://dattasable.com/blog/how-mis-reports-drive-business-decisions | index, follow | 1 | en |  |
| /blog/how-to-improve-website-performance-100-gtmetrix | 200 | false | false | https://dattasable.com/blog/how-to-improve-website-performance-100-gtmetrix | noindex, follow | 1 | en |  |
| /blog/hr-analytics-workforce-intelligence | 200 | true | true | https://dattasable.com/blog/hr-analytics-workforce-intelligence | index, follow | 1 | en |  |
| /blog/importance-of-ms-access-2026 | 200 | true | true | https://dattasable.com/blog/importance-of-ms-access-2026 | index, follow | 1 | en |  |
| /blog/keyboard-mastery-ctrl-shortcuts | 200 | true | true | https://dattasable.com/blog/keyboard-mastery-ctrl-shortcuts | index, follow | 1 | en |  |
| /blog/live-performance-benchmarking-2025 | 200 | false | false | https://dattasable.com/blog/live-performance-benchmarking-2025 | noindex, follow | 1 | en |  |
| /blog/mastering-autonomous-ai-agents-workflows-2026 | 200 | true | true | https://dattasable.com/blog/mastering-autonomous-ai-agents-workflows-2026 | index, follow | 1 | en |  |
| /blog/mastering-marathi-typing-windows | 200 | true | true | https://dattasable.com/blog/mastering-marathi-typing-windows | index, follow | 1 | en |  |
| /blog/mastering-sql-joins-visual-guide | 200 | true | true | https://dattasable.com/blog/mastering-sql-joins-visual-guide | index, follow | 1 | en |  |
| /blog/mastering-surgical-ui-dashboard-engineering | 200 | true | true | https://dattasable.com/blog/mastering-surgical-ui-dashboard-engineering | index, follow | 1 | en |  |
| /blog/measuring-bi-roi-financial-framework | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/microsoft-fabric | 200 | true | true | https://dattasable.com/blog/microsoft-fabric | index, follow | 1 | en |  |
| /blog/microsoft-fabric-architectural-guide | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-architectural-guide | index, follow | 1 | en |  |
| /blog/microsoft-fabric-architecture-explained-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-architecture-explained-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-capacity-sizing-guide-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-capacity-sizing-guide-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-career-roadmap-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-career-roadmap-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-certification-roadmap-2026 | 200 | false | false | https://dattasable.com/blog/microsoft-fabric-certification-roadmap-2026 | noindex, follow | 1 | en |  |
| /blog/microsoft-fabric-data-agents-2026 | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/microsoft-fabric-free-certification-voucher-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-free-certification-voucher-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-governance-purview-guide-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-governance-purview-guide-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-medallion-architecture-guide | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-medallion-architecture-guide | index, follow | 1 | en |  |
| /blog/microsoft-fabric-onelake-architecture-guide | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-onelake-architecture-guide | index, follow | 1 | en |  |
| /blog/microsoft-fabric-pricing-guide-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-pricing-guide-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-real-time-intelligence-guide | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-real-time-intelligence-guide | index, follow | 1 | en |  |
| /blog/microsoft-fabric-security-guide-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-security-guide-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-vs-databricks-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-vs-databricks-2026 | index, follow | 1 | en |  |
| /blog/microsoft-fabric-warehouse-explained-2026 | 200 | true | true | https://dattasable.com/blog/microsoft-fabric-warehouse-explained-2026 | index, follow | 1 | en |  |
| /blog/modern-bi-stack-2026 | 200 | true | true | https://dattasable.com/blog/modern-bi-stack-2026 | index, follow | 1 | en |  |
| /blog/natural-language-query-engines | 200 | true | true | https://dattasable.com/blog/natural-language-query-engines | index, follow | 1 | en |  |
| /blog/nextjs-15-react-19-performance-manifesto-2026 | 200 | true | true | https://dattasable.com/blog/nextjs-15-react-19-performance-manifesto-2026 | index, follow | 1 | en |  |
| /blog/nextjs-vercel-cloudflare-free-stack | 200 | true | true | https://dattasable.com/blog/nextjs-vercel-cloudflare-free-stack | index, follow | 1 | en |  |
| /blog/operator-intent-mapping-framework | 200 | true | true | https://dattasable.com/blog/operator-intent-mapping-framework | index, follow | 1 | en |  |
| /blog/pl-300-vs-dp-600-vs-dp-700-microsoft-certification-guide-2026 | 200 | true | true | https://dattasable.com/blog/pl-300-vs-dp-600-vs-dp-700-microsoft-certification-guide-2026 | index, follow | 1 | en |  |
| /blog/postgres-vs-snowflake-speed | 200 | false | false | https://dattasable.com/blog/postgres-vs-snowflake-speed | noindex, follow | 1 | en |  |
| /blog/power-automate-financial-reporting-workflow | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/power-bi-calculation-groups-in-2026-enterprise-dax-architecture-dynamic-formatting-model-optimization | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/power-bi-direct-lake-performance-tuning-fabric | 200 | true | true | https://dattasable.com/blog/power-bi-direct-lake-performance-tuning-fabric | index, follow | 1 | en |  |
| /blog/precision-marketing-customer-data-platforms | 200 | false | false | https://dattasable.com/blog/precision-marketing-customer-data-platforms | noindex, follow | 1 | en |  |
| /blog/precision-prompt-architecture-framework | 200 | true | true | https://dattasable.com/blog/precision-prompt-architecture-framework | index, follow | 1 | en |  |
| /blog/psychology-of-high-fidelity-dashboard-design | 200 | true | true | https://dattasable.com/blog/psychology-of-high-fidelity-dashboard-design | index, follow | 1 | en |  |
| /blog/python-automation-data-reconciliation | 200 | false | false | https://dattasable.com/blog/python-automation-data-reconciliation | noindex, follow | 1 | en |  |
| /blog/python-automation-pipelines | 200 | false | false | https://dattasable.com/blog/python-automation-pipelines | noindex, follow | 1 | en |  |
| /blog/python-selenium-bi-scraper | 200 | false | false | https://dattasable.com/blog/python-selenium-bi-scraper | noindex, follow | 1 | en |  |
| /blog/real-time-streaming-analytics-power-bi | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/retail-analytics-trends-2026 | 200 | true | true | https://dattasable.com/blog/retail-analytics-trends-2026 | index, follow | 1 | en |  |
| /blog/saas-liquidity-trap-ai-strategy-2026 | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/sales-performance-ecosystem-2026 | 200 | true | true | https://dattasable.com/blog/sales-performance-ecosystem-2026 | index, follow | 1 | en |  |
| /blog/scaling-the-forge-python-data-engineering | 200 | false | false | https://dattasable.com/blog/scaling-the-forge-python-data-engineering | noindex, follow | 1 | en |  |
| /blog/sql-deadlock-prevention-strategies | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /blog/sql-server-columnstore-indexes-optimization-guide | 200 | true | true | https://dattasable.com/blog/sql-server-columnstore-indexes-optimization-guide | index, follow | 1 | en |  |
| /blog/sql-window-functions-explained-the-ultimate-guide-2026-rownumber-rank-denserank-over-deep-dive | 200 | true | true | https://dattasable.com/blog/sql-window-functions-explained-the-ultimate-guide-2026-rownumber-rank-denserank-over-deep-dive | index, follow | 1 | en |  |
| /blog/strategic-bi-guide-india-2026 | 200 | true | true | https://dattasable.com/blog/strategic-bi-guide-india-2026 | index, follow | 1 | en |  |
| /blog/tableau-lods-tutorial | 200 | true | true | https://dattasable.com/blog/tableau-lods-tutorial | index, follow | 1 | en |  |
| /blog/telecom-collection-optimization-strategies | 200 | true | true | https://dattasable.com/blog/telecom-collection-optimization-strategies | index, follow | 1 | en |  |
| /blog/the-surgical-cockpit-bi-ux-design | 200 | true | true | https://dattasable.com/blog/the-surgical-cockpit-bi-ux-design | index, follow | 1 | en |  |
| /blog/top-5-free-content-creator-tools-2025 | 200 | false | false | https://dattasable.com/blog/top-5-free-content-creator-tools-2025 | noindex, follow | 1 | en |  |
| /blog/what-is-seo-digital-marketing-guide | 200 | true | true | https://dattasable.com/blog/what-is-seo-digital-marketing-guide | index, follow | 1 | en |  |
| /blog/why-microsoft-fabric-skills-will-dominate-the-data-industry-in-2026 | 200 | true | true | https://dattasable.com/blog/why-microsoft-fabric-skills-will-dominate-the-data-industry-in-2026 | index, follow | 1 | en |  |
| /blog/wordpress-installation-masterclass | 200 | false | false | https://dattasable.com/blog/wordpress-installation-masterclass | noindex, follow | 1 | en |  |
| /blog/zero-trust-2-autonomous-cybersecurity | 404 | false | false |  | noindex | 0 |  | Published CMS destination unavailable in this local database environment |
| /campaign-design-preview | 404 | false | false |  | noindex | 0 |  |  |
| /careers | 404 | false | false |  | noindex | 0 |  |  |
| /careers/collection-officer-mumbai | 404 | false | false |  | noindex | 0 |  |  |
| /careers/collection-team-leader-mumbai | 404 | false | false |  | noindex | 0 |  |  |
| /category/ai | 200 | false | false | https://dattasable.com/category/ai | noindex, follow | 1 | en |  |
| /category/ai-automation | 200 | false | false | https://dattasable.com/category/ai-automation | noindex, follow | 1 | en |  |
| /category/microsoft-fabric | 200 | false | false | https://dattasable.com/category/microsoft-fabric | noindex, follow | 1 | en |  |
| /category/nextjs | 200 | false | false | https://dattasable.com/category/nextjs | noindex, follow | 1 | en |  |
| /category/power-bi | 200 | false | false | https://dattasable.com/category/power-bi | noindex, follow | 1 | en |  |
| /category/python | 200 | false | false | https://dattasable.com/category/python | noindex, follow | 1 | en |  |
| /category/seo | 200 | false | false | https://dattasable.com/category/seo | noindex, follow | 1 | en |  |
| /category/sql | 200 | false | false | https://dattasable.com/category/sql | noindex, follow | 1 | en |  |
| /certification | 200 | true | true | https://dattasable.com/certification |  | 1 | en |  |
| /certifications | 200 | false | false | https://dattasable.com/certification |  | 1 | en |  |
| /chains | 200 | false | false | https://dattasable.com/chains | noindex, follow | 1 | en |  |
| /chains/authority-content-launch | 200 | false | false |  | noindex, follow | 1 | en |  |
| /chains/social-to-search-bridge | 200 | false | false |  | noindex, follow | 1 | en |  |
| /chains/technical-research-deepdive | 200 | false | false |  | noindex, follow | 1 | en |  |
| /checkout/failed | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 1 | en |  |
| /checkout/success | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 0 | en |  |
| /contact | 200 | true | true | https://dattasable.com/contact |  | 1 | en |  |
| /cookies | 200 | true | true | https://dattasable.com/cookies | index, follow | 1 | en |  |
| /dashboard | 200 | false | false |  | noindex, follow | 0 | en |  |
| /dashboards | 200 | true | true | https://dattasable.com/dashboards | index, follow | 1 | en |  |
| /dashboards/aura-capital-sales | 200 | true | true | https://dattasable.com/dashboards/aura-capital-sales | index, follow | 1 | en |  |
| /dashboards/biosynex-healthcare | 200 | true | true | https://dattasable.com/dashboards/biosynex-healthcare | index, follow | 1 | en |  |
| /dashboards/blinkit-sales | 200 | false | false | https://dattasable.com/dashboards/blinkit-sales | noindex, follow | 1 | en |  |
| /dashboards/collection-intelligence | 200 | false | false | https://dattasable.com/dashboards/collection-intelligence | noindex, follow | 0 | en |  |
| /dashboards/global-sales-intelligence | 200 | false | false | https://dattasable.com/dashboards/global-sales-intelligence | noindex, follow | 1 | en |  |
| /dashboards/helios-cleanenergy | 200 | true | true | https://dattasable.com/dashboards/helios-cleanenergy | index, follow | 1 | en |  |
| /dashboards/interactive | 200 | false | false | https://dattasable.com/dashboards/interactive | noindex, follow | 0 | en |  |
| /dashboards/meridian-global-retail | 200 | true | true | https://dattasable.com/dashboards/meridian-global-retail | index, follow | 1 | en |  |
| /dashboards/nexus-cloud-technologies | 200 | true | true | https://dattasable.com/dashboards/nexus-cloud-technologies | index, follow | 1 | en |  |
| /dashboards/nexus-enterprise-operations | 200 | true | true | https://dattasable.com/dashboards/nexus-enterprise-operations | index, follow | 1 | en |  |
| /dashboards/omnimedia-marketing-network | 200 | true | true | https://dattasable.com/dashboards/omnimedia-marketing-network | index, follow | 1 | en |  |
| /dashboards/revenue-intelligence | 200 | false | false | https://dattasable.com/dashboards/revenue-intelligence | noindex, follow | 0 | en |  |
| /dashboards/rider-ops | 200 | true | true | https://dattasable.com/dashboards/rider-ops | index, follow | 1 | en |  |
| /dashboards/sales-pipeline | 200 | false | false | https://dattasable.com/dashboards/sales-pipeline | noindex, follow | 1 | en |  |
| /dashboards/sovereign-resorts-hospitality | 200 | true | true | https://dattasable.com/dashboards/sovereign-resorts-hospitality | index, follow | 1 | en |  |
| /dashboards/st-andrews-university | 200 | true | true | https://dattasable.com/dashboards/st-andrews-university | index, follow | 1 | en |  |
| /dashboards/surgical-ai | 200 | false | false | https://dattasable.com/dashboards/surgical-ai | noindex, follow | 1 | en |  |
| /dashboards/talentpulse-people-systems | 200 | true | true | https://dattasable.com/dashboards/talentpulse-people-systems | index, follow | 1 | en |  |
| /dashboards/titan-industrial-systems | 200 | true | true | https://dattasable.com/dashboards/titan-industrial-systems | index, follow | 1 | en |  |
| /dashboards/vanguard-realty-capital | 200 | true | true | https://dattasable.com/dashboards/vanguard-realty-capital | index, follow | 1 | en |  |
| /dashboards/world-business | 200 | true | true | https://dattasable.com/dashboards/world-business | index, follow | 1 | en |  |
| /data-forge | 200 | false | false |  | noindex, follow | 1 | en |  |
| /delivery-policy | 200 | true | true | https://dattasable.com/delivery-policy | index, follow | 1 | en |  |
| /disclaimer | 200 | true | true | https://dattasable.com/disclaimer | index, follow | 1 | en |  |
| /ebooks | 200 | true | false | https://dattasable.com/ebooks |  | 1 | en |  |
| /ebooks/access | 200 | false | false |  | noindex, nofollow; noindex, nofollow | 1 | en |  |
| /ebooks/library | 200 | false | false |  | noindex, nofollow; noindex, nofollow | 1 | en |  |
| /editorial-policy | 200 | true | true | https://dattasable.com/editorial-policy |  | 1 | en |  |
| /faq | 200 | true | true | https://dattasable.com/faq |  | 1 | en |  |
| /glossary | 200 | true | true | https://dattasable.com/glossary | index, follow | 1 | en |  |
| /glossary/agentic-workflow-engineering | 200 | false | false | https://dattasable.com/glossary/agentic-workflow-engineering | noindex, follow | 1 | en |  |
| /glossary/ai-hallucination-risks | 200 | false | false | https://dattasable.com/glossary/ai-hallucination-risks | noindex, follow | 1 | en |  |
| /glossary/data-fidelity-benchmarks | 200 | false | false | https://dattasable.com/glossary/data-fidelity-benchmarks | noindex, follow | 1 | en |  |
| /glossary/few-shot-prompting-strategies | 200 | false | false | https://dattasable.com/glossary/few-shot-prompting-strategies | noindex, follow | 1 | en |  |
| /glossary/llm-context-window-limits | 200 | false | false | https://dattasable.com/glossary/llm-context-window-limits | noindex, follow | 1 | en |  |
| /glossary/n8n-workflow-orchestration | 200 | false | false | https://dattasable.com/glossary/n8n-workflow-orchestration | noindex, follow | 1 | en |  |
| /glossary/operator-intent-mapping | 200 | false | false | https://dattasable.com/glossary/operator-intent-mapping | noindex, follow | 1 | en |  |
| /glossary/prompt-chaining-architecture | 200 | false | false | https://dattasable.com/glossary/prompt-chaining-architecture | noindex, follow | 1 | en |  |
| /glossary/semantic-compression | 200 | false | false | https://dattasable.com/glossary/semantic-compression | noindex, follow | 1 | en |  |
| /glossary/surgical-spacing-method | 200 | false | false | https://dattasable.com/glossary/surgical-spacing-method | noindex, follow | 1 | en |  |
| /glossary/technical-authority-signals | 200 | false | false | https://dattasable.com/glossary/technical-authority-signals | noindex, follow | 1 | en |  |
| /glossary/token-density-optimization | 200 | false | false | https://dattasable.com/glossary/token-density-optimization | noindex, follow | 1 | en |  |
| /glossary/workflow-orchestration-logic | 200 | false | false | https://dattasable.com/glossary/workflow-orchestration-logic | noindex, follow | 1 | en |  |
| /glossary/zero-shot-prompting-execution | 200 | false | false | https://dattasable.com/glossary/zero-shot-prompting-execution | noindex, follow | 1 | en |  |
| /hiring | 404 | false | false |  | noindex | 0 |  |  |
| /infrastructure | 200 | false | false | https://dattasable.com/infrastructure | noindex, follow | 1 | en |  |
| /knowledge | 200 | true | true | https://dattasable.com/knowledge | index, follow | 1 | en |  |
| /knowledge/architecture | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/automation | 200 | true | true | https://dattasable.com/knowledge/automation | index, follow | 1 | en |  |
| /knowledge/comparisons | 200 | false | false | https://dattasable.com/knowledge/comparisons | noindex, follow | 1 | en |  |
| /knowledge/data-engineering | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/data-quality | 200 | true | true | https://dattasable.com/knowledge/data-quality | index, follow | 1 | en |  |
| /knowledge/dax | 200 | true | true | https://dattasable.com/knowledge/dax | index, follow | 1 | en |  |
| /knowledge/excel | 200 | true | true | https://dattasable.com/knowledge/excel | index, follow | 1 | en |  |
| /knowledge/full-stack-engineering | 200 | true | true | https://dattasable.com/knowledge/full-stack-engineering | index, follow | 1 | en |  |
| /knowledge/microsoft-fabric | 200 | true | true | https://dattasable.com/knowledge/microsoft-fabric | index, follow | 1 | en |  |
| /knowledge/optimizing-ai-context-windows | 200 | false | false | https://dattasable.com/knowledge/optimizing-ai-context-windows | noindex, follow | 1 | en |  |
| /knowledge/patterns | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/power-bi | 200 | true | true | https://dattasable.com/knowledge/power-bi | index, follow | 1 | en |  |
| /knowledge/power-query | 200 | true | true | https://dattasable.com/knowledge/power-query | index, follow | 1 | en |  |
| /knowledge/protocols | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/python | 200 | true | true | https://dattasable.com/knowledge/python | index, follow | 1 | en |  |
| /knowledge/rfc | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/rfc/001-prompt-hardening | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/rfc/002-execution-chains | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/rfc/003-intent-mapping | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/sql | 200 | true | true | https://dattasable.com/knowledge/sql | index, follow | 1 | en |  |
| /knowledge/standards | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/taxonomy | 200 | false | false |  | noindex, follow | 1 | en |  |
| /knowledge/technical-storytelling-for-founders | 200 | false | false | https://dattasable.com/knowledge/technical-storytelling-for-founders | noindex, follow | 1 | en |  |
| /labs | 200 | true | true | https://dattasable.com/labs |  | 1 | en |  |
| /labs/weighted-kpi | 200 | true | true | https://dattasable.com/labs/weighted-kpi |  | 1 | en |  |
| /live-dashboard | 200 | false | false | https://dattasable.com/analytics-live | noindex, follow | 0 | en |  |
| /lp/gemini-seo-pipelines-for-marketers | 200 | false | false |  | noindex, follow | 1 | en |  |
| /mentorship | 200 | true | false | https://dattasable.com/mentorship | index, follow | 1 | en |  |
| /missing-phase2-route | 404 | false | false |  | noindex | 1 | en |  |
| /open-source | 200 | true | true | https://dattasable.com/open-source |  | 1 | en |  |
| /portfolio | 200 | true | true | https://dattasable.com/portfolio |  | 1 | en |  |
| /portfolio/enterprise-global-business-analytics-3m | 200 | true | true | https://dattasable.com/portfolio/enterprise-global-business-analytics-3m |  | 1 | en |  |
| /portfolio/enterprise-n8n-intelligence-automation | 200 | true | true | https://dattasable.com/portfolio/enterprise-n8n-intelligence-automation |  | 1 | en |  |
| /portfolio/enterprise-power-bi-dashboard | 200 | true | true | https://dattasable.com/portfolio/enterprise-power-bi-dashboard |  | 1 | en |  |
| /portfolio/excel-dashboard-generator | 200 | true | true | https://dattasable.com/portfolio/excel-dashboard-generator |  | 1 | en |  |
| /portfolio/fabric-master | 200 | true | true | https://dattasable.com/portfolio/fabric-master |  | 1 | en |  |
| /portfolio/quick-world-logistics | 200 | true | true | https://dattasable.com/portfolio/quick-world-logistics |  | 1 | en |  |
| /preview | 200 | false | false |  | noindex, follow | 1 | en |  |
| /pricing | 200 | true | true | https://dattasable.com/pricing |  | 1 | en |  |
| /privacy | 200 | true | true | https://dattasable.com/privacy | index, follow | 1 | en |  |
| /products | 200 | true | true | https://dattasable.com/products |  | 1 | en |  |
| /products/engineering | 200 | true | true | https://dattasable.com/products/engineering |  | 1 | en |  |
| /project-planner | 200 | true | true | https://dattasable.com/project-planner |  | 1 | en |  |
| /publications | 200 | true | true | https://dattasable.com/publications |  | 1 | en |  |
| /refund-policy | 200 | true | true | https://dattasable.com/refund-policy | index, follow | 1 | en |  |
| /research | 200 | true | true | https://dattasable.com/research | index, follow | 1 | en |  |
| /research/exact-versus-sampled-profiling | 200 | true | true | https://dattasable.com/research/exact-versus-sampled-profiling |  | 1 | en |  |
| /research/sql-join-aggregation | 200 | true | true | https://dattasable.com/research/sql-join-aggregation |  | 1 | en |  |
| /research/weighted-kpi-aggregation | 200 | true | true | https://dattasable.com/research/weighted-kpi-aggregation |  | 1 | en |  |
| /search | 200 | false | false | https://dattasable.com/search | noindex, follow | 1 | en |  |
| /search?q=sql | 200 | false | false | https://dattasable.com/search | noindex, follow | 1 | en |  |
| /services | 200 | true | true | https://dattasable.com/services |  | 1 | en |  |
| /services/automation | 200 | true | true | https://dattasable.com/services/automation |  | 1 | en |  |
| /services/bi-consulting | 200 | false | false | https://dattasable.com/services/consulting |  | 1 | en |  |
| /services/consulting | 200 | true | true | https://dattasable.com/services/consulting |  | 1 | en |  |
| /services/dashboards | 200 | true | true | https://dattasable.com/services/dashboards |  | 1 | en |  |
| /services/database-optimization | 200 | true | true | https://dattasable.com/services/database-optimization |  | 1 | en |  |
| /services/fabric-architecture | 200 | true | true | https://dattasable.com/services/fabric-architecture |  | 1 | en |  |
| /services/graphic-design | 200 | true | true | https://dattasable.com/services/graphic-design |  | 1 | en |  |
| /services/seo-optimization | 200 | true | true | https://dattasable.com/services/seo-optimization |  | 1 | en |  |
| /services/technical-seo-audit | 200 | true | true | https://dattasable.com/services/technical-seo-audit |  | 1 | en |  |
| /services/web-design | 200 | true | true | https://dattasable.com/services/web-design |  | 1 | en |  |
| /services/web-solutions | 200 | true | true | https://dattasable.com/services/web-solutions |  | 1 | en |  |
| /sign-in | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 1 | en |  |
| /sign-up | 200 | false | false |  | noindex, nofollow; noindex, nofollow, noarchive | 1 | en |  |
| /sitemap | 200 | false | false | https://dattasable.com/sitemap | noindex, follow | 1 | en |  |
| /solutions | 200 | true | true | https://dattasable.com/solutions |  | 1 | en |  |
| /start-here | 200 | true | true | https://dattasable.com/start-here |  | 1 | en |  |
| /templates | 200 | false | false |  | noindex, follow | 1 | en |  |
| /templates/ai-agent-chain-blueprint | 200 | false | false | https://dattasable.com/templates/ai-agent-chain-blueprint | noindex, follow | 1 | en |  |
| /templates/b2b-retention-post-blueprint | 200 | false | false | https://dattasable.com/templates/b2b-retention-post-blueprint | noindex, follow | 1 | en |  |
| /templates/founder-authority-system | 200 | false | false | https://dattasable.com/templates/founder-authority-system | noindex, follow | 1 | en |  |
| /templates/gemini-research-pipeline | 200 | false | false | https://dattasable.com/templates/gemini-research-pipeline | noindex, follow | 1 | en |  |
| /templates/high-ctr-meta-structures | 200 | false | false | https://dattasable.com/templates/high-ctr-meta-structures | noindex, follow | 1 | en |  |
| /templates/saas-product-schema-blueprint | 200 | false | false | https://dattasable.com/templates/saas-product-schema-blueprint | noindex, follow | 1 | en |  |
| /templates/token-saving-system-prompt | 200 | false | false | https://dattasable.com/templates/token-saving-system-prompt | noindex, follow | 1 | en |  |
| /templates/viral-linkedin-hooks-pack | 200 | false | false | https://dattasable.com/templates/viral-linkedin-hooks-pack | noindex, follow | 1 | en |  |
| /terms | 200 | true | true | https://dattasable.com/terms | index, follow | 1 | en |  |
| /tools | 200 | false | false | https://dattasable.com/tools | noindex, follow | 1 | en |  |
| /tools/ai-prompt-generator | 200 | false | false | https://dattasable.com/tools/ai-prompt-generator | noindex, follow | 1 | en |  |
| /tools/bi-roi-calculator | 200 | true | true | https://dattasable.com/tools/bi-roi-calculator | index, follow | 1 | en |  |
| /tools/context-optimizer | 200 | false | false | https://dattasable.com/tools/context-optimizer | noindex, follow | 1 | en |  |
| /tools/demo | 200 | false | false | https://dattasable.com/tools/demo | noindex, follow | 1 | en |  |
| /tools/image-blade | 200 | false | false | https://dattasable.com/tools/image-blade | noindex, follow | 1 | en |  |
| /tools/linkedin-formatter | 200 | false | false | https://dattasable.com/tools/linkedin-formatter | noindex, follow | 1 | en |  |
| /tools/mermaid-forge | 200 | true | true | https://dattasable.com/tools/mermaid-forge | index, follow | 1 | en |  |
| /tools/open-mis | 200 | true | true | https://dattasable.com/tools/open-mis | index, follow | 1 | en |  |
| /tools/prompt-auditor | 200 | false | false | https://dattasable.com/tools/prompt-auditor | noindex, follow | 1 | en |  |
| /tools/schema-generator | 200 | false | false | https://dattasable.com/tools/schema-generator | noindex, follow | 1 | en |  |
| /tools/seo-meta-generator | 200 | false | false | https://dattasable.com/tools/seo-meta-generator | noindex, follow | 1 | en |  |
| /tools/word-counter | 200 | false | false | https://dattasable.com/tools/word-counter | noindex, follow | 1 | en |  |
| /tools/workspace | 200 | false | false | https://dattasable.com/tools/workspace | noindex, follow | 1 | en |  |
| /trust | 200 | true | true | https://dattasable.com/trust |  | 1 | en |  |
| /trust/accessibility | 200 | true | true | https://dattasable.com/trust/accessibility |  | 1 | en |  |
| /trust/security | 200 | true | true | https://dattasable.com/trust/security |  | 1 | en |  |
| /unsubscribe | 200 | false | false |  | noindex, nofollow | 0 | en |  |

Full titles, descriptions, headings, hreflang, schema types, redirects and internal-link references are in output/mission95-phase2/indexability.json. Review any indexable page omitted from the sitemap in context; omission alone is not an indexing error.
