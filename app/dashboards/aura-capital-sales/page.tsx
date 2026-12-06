import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { EXCEL_PROJECTS } from '@/data/excelProjects';
import ExcelProjectShowcase from '@/components/ExcelProjectShowcase';

export const metadata: Metadata = {
  title: { absolute: 'Aura Capital & FinTech Group — Executive Sales Dashboard | Advanced Excel BI Project | Datta Sable' },
  description:
    'Institutional FinTech commercial performance dashboard engineered in Microsoft Excel. Features dynamic multi-region slicers, gross profit analysis, and 1,036 sample transaction records. Available for direct .xlsx download.',
  keywords: [
    'Excel Dashboard',
    'FinTech BI Project',
    'Financial Modeling',
    'Aura Capital',
    'Advanced Excel',
    'Datta Sable',
    'Downloadable Excel Model',
    'Sales Analytics',
  ],
  openGraph: {
    title: 'Aura Capital & FinTech Group — Executive Sales Dashboard | Datta Sable',
    description:
      'Institutional FinTech commercial sales intelligence dashboard in Microsoft Excel with interactive regional slicers, run-rate tables, and sample transaction data. Download .xlsx file.',
    url: 'https://dattasable.com/dashboards/aura-capital-sales',
    siteName: 'Datta Sable — BI Expert & Enterprise Architect',
    type: 'article',
  },
};

export default function AuraCapitalSalesDashboardPage() {
  const project = EXCEL_PROJECTS.find((p) => p.slug === 'aura-capital-sales') || EXCEL_PROJECTS[0];
  return (
    <ExcelProjectShowcase project={project}>

      <section
        className="boxed-wrapper p-8 sm:p-12 space-y-8"
        style={{ marginBottom: '80px', background: 'var(--surface)', border: '1px solid var(--border)' }}
        aria-labelledby="aura-semantic-architecture"
      >
        <div className="border-b border-[var(--border)] pb-5">
          <div className="label-tech mb-2" style={{ letterSpacing: '0.2em' }}>
            FLAGSHIP FINTECH SEMANTIC ARCHITECTURE // {project.industry.toUpperCase()}
          </div>
          <h2
            id="aura-semantic-architecture"
            style={{ fontFamily: 'var(--font-syne)', fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            Aura Capital &amp; FinTech Group: KPI Definitions, Grain &amp; DAX / SQL Design Notes
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed mt-3 max-w-4xl">
            Institutional FinTech commercial reporting requires reconciling gross revenue, unit COGS, and managing director quota attainment across North America, EMEA, APAC, and LATAM without macro security risks. Below is the complete semantic specification for this {project.sheetsCount}-sheet, {project.totalRecordsCount.toLocaleString()}-row demonstration workbook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[var(--muted)] leading-relaxed">
          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              01. Transaction Ledger Grain &amp; Territory Isolation
            </h3>
            <p>
              The <strong>Sales Transactions</strong> ledger is modeled at <strong>one row per institutional contract transaction</strong> (1,036 sample rows), capturing contract date, SKU, sales representative, list price, COGS, and city/country coordinates.
            </p>
            <p>
              Territory quotas and sovereign client renewal schedules are isolated on the <strong>Regional Performance</strong> and <strong>Customer Accounts</strong> sheets so that multi-line deals never inflate territory quota denominators during pivot or slicer cross-filtering.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              02. Canonical KPI Definitions ($3.88M / 65.3% Margin)
            </h3>
            <ul className="space-y-2 text-xs font-mono text-[var(--text)]">
              <li>
                <strong>Gross Revenue ($3.88M):</strong> <code>SUMIFS(Sales_Transactions[Revenue], ...)</code> filtered by active Region (<code>C4</code>) and Channel (<code>G4</code>).
              </li>
              <li>
                <strong>Gross Profit ($2.53M):</strong> <code>SUMIFS(Revenue) - SUMIFS(COGS)</code> reconciled against the Product Catalog unit cost schedule.
              </li>
              <li>
                <strong>Blended Operating Spread (65.3%):</strong> Ratio-of-sums <code>Gross_Profit / Gross_Revenue</code>—preserving institutional deal weighting.
              </li>
              <li>
                <strong>Quota Attainment %:</strong> <code>Actual_Territory_Revenue / Director_Quota</code> paired with dollar variance and YoY commercial growth.
              </li>
            </ul>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              03. Excel Formula Hygiene &amp; Power BI DAX Migration
            </h3>
            <p>
              All executive KPI cards and the 12-month financial run-rate table use non-volatile <code>SUMIFS</code>, <code>XLOOKUP</code>, and in-cell Unicode sparklines—requiring zero VBA macros and zero third-party add-ins.
            </p>
            <p>
              When promoted to a Power BI or Microsoft Fabric semantic model, the exact same business rules map to base additive measures (<code>[Total Revenue]</code>, <code>[Total COGS]</code>), safe ratio division (<code>DIVIDE([Gross Profit], [Total Revenue], 0)</code>), and an explicit marked fiscal Date table for YoY and quarterly run-rate comparisons.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              04. SQL Warehouse Parity &amp; Audit Checks
            </h3>
            <p>
              In SQL Server or PostgreSQL, the equivalent executive summary view groups <code>fact_sales_transactions</code> by <code>(theater, channel, fiscal_quarter)</code> using <code>NULLIF(SUM(revenue), 0)</code> denominators and joins territory quotas via a CTE at <code>(theater, fiscal_year)</code> grain before dividing—eliminating fan-out distortion.
            </p>
            <p>
              All figures in this workbook represent synthetic demonstration data for architectural evaluation, not audited client financials.
            </p>
          </div>
          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3 md:col-span-2">
            <h3 className="text-base font-bold text-[var(--text)]">
              05. Institutional Revenue Cut-Off, Quota Attribution &amp; Pre-Release Audit
            </h3>
            <p>
              In institutional capital-markets sales reporting, end-of-quarter territory disputes almost always trace back to ambiguous revenue cut-off timestamps or split-rep credit rules. Assigning each signed contract to a single normalized <code>close_date</code> and explicit managing-director owner inside the transaction ledger guarantees that regional subtotals across North America, EMEA, APAC, and LATAM sum cleanly to the headline <strong>$3.88M</strong> gross revenue figure with zero double counting.
            </p>
            <p>
              Before publishing weekly executive packs, analysts should run a three-step reconciliation check: confirm total gross margin dollars divided by total recognized revenue matches the <strong>65.3%</strong> portfolio margin (rather than averaging individual deal margin percentages), verify zero orphan product SKUs or unmapped country codes remain in PivotTable slices, and confirm prior-period comparative figures lock against the closed ledger snapshot. Pairs directly with our{' '}
              <Link href="/labs/weighted-kpi" className="text-[var(--accent)] underline">Weighted KPI Calculator Lab</Link>{' '}
              and{' '}
              <Link href="/knowledge/data-quality" className="text-[var(--accent)] underline">Data Quality Validation Guide</Link>. For multi-entity finance teams transitioning from manual Excel workbooks to governed enterprise BI, this separation of ledger grain, explicit FX/quota attribution, and deterministic pre-release reconciliation checks provides a repeatable migration blueprint without breaking stakeholder trust.
            </p>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--border)] flex flex-wrap gap-3">
          <Link href="/dashboards" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            ← All Dashboards
          </Link>
          <Link href="/knowledge/excel" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Excel &amp; MIS Reference →
          </Link>
          <Link href="/knowledge/dax" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            DAX Engineering Guide →
          </Link>
          <Link href="/research/weighted-kpi-aggregation" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Weighted KPI Research →
          </Link>
          <Link href="/portfolio/excel-dashboard-generator" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Excel Dashboard Generator Case Study →
          </Link>
          <Link href="/services/dashboards" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Custom BI &amp; Excel Modeling →
          </Link>
        </div>
      </section>
    </ExcelProjectShowcase>
  );
}
