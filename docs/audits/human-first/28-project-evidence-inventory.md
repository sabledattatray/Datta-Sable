# Project Evidence Inventory — Mission Human-First

Date: 2026-12-14 | Branch: `feat/mission-human-first`

## 1. Verified Engineering Products (`lib/product-evidence.ts`)

Featured in the **Products / Engineering** section (`components/home/EngineeringProducts.tsx`) on the homepage and `/products/engineering`:

| Project | Stack | Live URL | Case Study | Evidence & Known Limitations |
|---|---|---|---|---|
| **Fabric Master** | TypeScript, React, Vite | `https://fabric.dattasable.com/` | `/portfolio/fabric-master` | Public repo (`sabledattatray/fabric-master`, MIT); planning outputs documented as estimates; historical screenshot (`2026-10-29`) retained due to HTTP 403 on automated capture. |
| **Excel Dashboard Studio** | Browser-based spreadsheet analytics | `https://excel.dattasable.com/` | `/portfolio/excel-dashboard-generator` | Public CSV/XLSX/XLS import interface & synthetic model demo; source stack and export data flows noted as not independently audited; historical screenshot (`2026-10-29`) retained. |

## 2. Selected Portfolio Work (`components/home/ConsultingHome.tsx`)

Deduplicated from **Products / Engineering** so the homepage **Selected Work** section (`#selected-work`) showcases three distinct projects without repeating `Fabric Master` or `Excel Dashboard Studio`:

1. **QuickWorld Logistics (`quick-world-logistics`)**
   - Category: Client Web Application (Ongoing)
   - Case Study: `/portfolio/quick-world-logistics`
2. **Enterprise n8n Intelligence Automation (`enterprise-n8n-intelligence-automation`)**
   - Category: Workflow & Reporting Automation (with public GitHub repository release `v1.0.0`)
   - Case Study: `/portfolio/enterprise-n8n-intelligence-automation`
3. **Enterprise Power BI Dashboard (`enterprise-power-bi-dashboard`)**
   - Category: Business Intelligence & Executive Reporting Architecture
   - Case Study: `/portfolio/enterprise-power-bi-dashboard`

## 3. Synthetic & Interactive Demonstrations

- **Nexdial OpenMIS (`/tools/open-mis`):** Explicitly documented across all 11 linking pages and `/tools` as an interactive client-side synthetic MIS KPI and threshold preset demonstration (not a file-upload spreadsheet profiler).
- **Weighted KPI Lab (`/labs/weighted-kpi`):** Reproducible synthetic arithmetic demonstration (`SUM(numerator) / SUM(denominator)`) paired with `/research/weighted-kpi-aggregation`.
- **Executive Commercial Overview (`/dashboards`):** Interactive synthetic commercial dashboard with Market & Channel slicers.
