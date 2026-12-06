import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EXCEL_PROJECTS } from '@/data/excelProjects';
import ExcelProjectShowcase from '@/components/ExcelProjectShowcase';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EXCEL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = EXCEL_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Excel Dashboard Not Found | Datta Sable',
    };
  }

  return {
    title: `${project.title} | Advanced Excel BI Project`,
    alternates: { canonical: `https://dattasable.com/dashboards/${project.slug}` },
    description: `${project.subtitle} Download the master .xlsx spreadsheet workbook with ${project.totalRecordsCount.toLocaleString()} sample records and interactive slicer controls.`,
    keywords: [
      'Excel Dashboard',
      'Business Intelligence',
      project.category,
      project.clientOrOrg,
      'Advanced Excel Model',
      'Downloadable Excel File',
      'Datta Sable',
      'Financial Analytics',
    ],
    openGraph: {
      title: `${project.title} | Datta Sable`,
      description: project.subtitle,
      url: `https://dattasable.com/dashboards/${project.slug}`,
      siteName: 'Datta Sable — BI Expert & Enterprise Architect',
      type: 'article',
    },
  };
}

export default async function DynamicExcelProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = EXCEL_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <ExcelProjectShowcase project={project}>

      <section
        className="boxed-wrapper p-8 sm:p-12 space-y-8"
        style={{ marginBottom: '80px', background: 'var(--surface)', border: '1px solid var(--border)' }}
        aria-labelledby="excel-semantic-architecture"
      >
        <div className="border-b border-[var(--border)] pb-5">
          <div className="label-tech mb-2" style={{ letterSpacing: '0.2em' }}>
            SEMANTIC MODEL &amp; KPI SPECIFICATION // {project.industry.toUpperCase()}
          </div>
          <h2
            id="excel-semantic-architecture"
            style={{ fontFamily: 'var(--font-syne)', fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            {project.clientOrOrg}: Semantic-Model Grain, KPI Definitions &amp; DAX / SQL Design Notes
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed mt-3 max-w-4xl">
            This {project.sheetsCount}-sheet {project.category} workbook models {project.totalRecordsCount.toLocaleString()} sample transactions with zero VBA macros. Below is the architectural specification explaining how the ledger grain, weighted KPI formulas, and cross-tabulation pivots map cleanly to enterprise Power BI semantic models and SQL warehouse tables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[var(--muted)] leading-relaxed">
          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              01. Fact-Table Grain &amp; Dimension Isolation
            </h3>
            <p>
              The <strong>Sales Transactions</strong> sheet operates at an explicit <strong>one-row-per-commercial-transaction-line</strong> grain ({project.totalRecordsCount.toLocaleString()} sample rows). Rather than embedding managing director quotas or customer lifetime health attributes directly as repeated text columns that risk fan-out during aggregation, territory targets and strategic accounts live on dedicated <strong>Regional Performance</strong> and <strong>Customer Accounts</strong> sheets keyed by standardized Region and Account IDs.
            </p>
            <p>
              When migrating this model into Power BI or Microsoft Fabric, the transaction ledger becomes <code>fact_commercial_sales</code> while Product Catalog, Regional Performance, and Customer Accounts become conformed dimensions joined on single-direction one-to-many relationships.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              02. Canonical KPI Definitions &amp; Weighted Ratios
            </h3>
            <ul className="space-y-2 text-xs font-mono text-[var(--text)]">
              {project.keyKPIs.map((kpi) => (
                <li key={kpi.label}>
                  <strong>{kpi.label} ({kpi.value}):</strong> Computed dynamically from the transaction ledger at active slicer context ({kpi.subtext.replace('● ', '')}).
                </li>
              ))}
              <li>
                <strong>Blended Gross Margin %:</strong> Evaluated as <code>(SUM(Gross_Revenue) - SUM(COGS)) / SUM(Gross_Revenue)</code>—never an unweighted average of row-level margin percentages.
              </li>
              <li>
                <strong>Quota Attainment %:</strong> Evaluated as <code>SUMIFS(Actual_Revenue) / SUMIFS(Territory_Quota)</code> at Managing Director and fiscal quarter grain.
              </li>
            </ul>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              03. Zero-Macro Excel vs. DAX &amp; SQL Parity
            </h3>
            <p>
              Inside Excel, the <strong>Executive Dashboard</strong> binds interactive dropdown cells (<code>C4</code> Region and <code>G4</code> Channel) to non-volatile <code>SUMIFS</code> and <code>XLOOKUP</code> expressions, avoiding <code>OFFSET</code>/<code>INDIRECT</code> recalculation stalls.
            </p>
            <p>
              In a companion Power BI semantic model, these formulas translate directly to <code>CALCULATE([Total Revenue], KEEPFILTERS(...))</code> and <code>DIVIDE([Gross Profit], [Total Revenue], 0)</code>. In SQL warehouses (PostgreSQL, SQL Server, or Fabric Warehouse), the same slice-and-dice logic uses <code>SUM(profit) / NULLIF(SUM(revenue), 0)</code> grouped by indexed <code>(region_id, channel_id, fiscal_month)</code> keys.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              04. Reconciliation &amp; Audit Controls
            </h3>
            <p>
              Every summary scorecard and pivot matrix in the {project.clientOrOrg} workbook is designed to tie back row-for-row to the {project.totalRecordsCount.toLocaleString()}-row sample ledger. Before interpreting regional or channel spreads, analysts verify that slicer selections filter transaction rows without altering the underlying fact grain.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              {project.strategicFindings.map((finding) => (
                <li key={finding}>{finding}</li>
              ))}
            </ul>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              05. Dimensional Modeling Trade-Offs
            </h3>
            <p>
              In a multi-sheet {project.industry} model, flattening customer tier, product category, and regional quota into a single wide ledger simplifies ad-hoc filtering but introduces update anomalies and quota double-counting whenever multiple orders share one territory target. Separating quotas and account health into dedicated lookup sheets preserves clean one-to-many cardinality.
            </p>
            <p>
              When scaling this workbook into an enterprise semantic layer—documented in our{' '}
              <Link href="/knowledge/power-bi" className="text-[var(--accent)] underline">Power BI architecture guide</Link>—we intentionally reject bidirectional cross-filtering between fact and budget tables. Instead, both fact ledgers connect downward from conformed <code>dim_date</code>, <code>dim_region</code>, and <code>dim_channel</code> tables so slice totals remain deterministic.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              06. DAX Time-Intelligence &amp; Partial-Period Rules
            </h3>
            <p>
              Commercial reporting frequently breaks when month-to-date (MTD) or year-over-year (YoY) comparisons compare an incomplete current month against a full prior-year month. Inside a companion{' '}
              <Link href="/knowledge/dax" className="text-[var(--accent)] underline">DAX semantic model</Link>, all period-over-period measures anchor on a contiguous, marked <code>dim_date</code> table with Auto Date/Time disabled.
            </p>
            <p>
              Prior-period calculations bound the comparison window to the last available transaction date using <code>MAX(Sales[OrderDate])</code> inside <code>DATESMTD</code> and <code>SAMEPERIODLASTYEAR</code>, preventing artificial negative variances mid-month. Ratio metrics always wrap denominators in <code>DIVIDE(..., ..., 0)</code> and can be tested interactively in the{' '}
              <Link href="/labs/weighted-kpi" className="text-[var(--accent)] underline">Weighted KPI Lab</Link>.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              07. Automated Reconciliation Assertions
            </h3>
            <p>
              Before distributing any {project.category} pack to leadership, three reconciliation assertions must pass with zero variance: (1) grand-total revenue across all regional pivot summaries must equal <code>SUM(Sales_Transactions[Revenue])</code> to the cent; (2) distinct active account counts on the executive scorecard must match unique keys in <strong>Customer Accounts</strong>; and (3) unmapped SKU or region codes must return zero rows via <code>COUNTIF(..., &quot;Unmapped&quot;)</code>.
            </p>
            <p>
              In SQL or Fabric Warehouse pipelines, these same checks run as automated post-load assertions comparing staging row sums against Gold presentation views before Power BI dataset refresh triggers.
            </p>
          </div>

          <div className="p-6 border border-[var(--border)] bg-[var(--card)] space-y-3">
            <h3 className="text-base font-bold text-[var(--text)]">
              08. Stakeholder Drill-Through Workflow
            </h3>
            <p>
              Executives reviewing {project.clientOrOrg} start on the <strong>Executive Dashboard</strong> to scan headline KPIs, regional attainment, and margin spread. When a territory or channel flags below target, stakeholders filter by Region and Channel to isolate the variance, then inspect the corresponding account or product tab before auditing individual invoice lines in <strong>Sales Transactions</strong>.
            </p>
            <p>
              This top-down flow—KPI summary to dimensional breakdown to audited ledger—mirrors the drill-through hierarchy we implement in{' '}
              <Link href="/services/dashboards" className="text-[var(--accent)] underline">custom Power BI and Excel dashboard engagements</Link>, ensuring every boardroom number is traceable in seconds.
            </p>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--border)] flex flex-wrap gap-3">
          <Link href="/dashboards" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            ← Browse All Dashboards
          </Link>
          <Link href="/knowledge/power-bi" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Power BI Architecture →
          </Link>
          <Link href="/knowledge/excel" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Excel &amp; MIS Reference →
          </Link>
          <Link href="/knowledge/dax" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            DAX Engineering Guide →
          </Link>
          <Link href="/knowledge/sql" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            SQL Aggregation Patterns →
          </Link>
          <Link href="/research/weighted-kpi-aggregation" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Weighted KPI Research →
          </Link>
          <Link href="/labs/weighted-kpi" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Interactive KPI Lab →
          </Link>
          <Link href="/services/dashboards" className="btn-outline px-4 py-2 text-xs font-semibold" style={{ textDecoration: 'none' }}>
            Custom Dashboard Services →
          </Link>
        </div>
      </section>
    </ExcelProjectShowcase>
  );
}
