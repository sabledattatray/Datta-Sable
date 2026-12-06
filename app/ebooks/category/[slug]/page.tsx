import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ebookEnabled } from '@/lib/ebooks/validation';
import Catalog from '@/components/ebooks/Catalog';
import { localBooks } from '@/lib/ebooks/local-catalog';

interface CategoryCurriculum {
  overview: string;
  objectives: string[];
  practicalApplications: { title: string; detail: string }[];
  prerequisitePath: { stage: string; detail: string }[];
  links: { href: string; label: string; note: string }[];
}

const CATEGORY_CURRICULUM: Record<string, CategoryCurriculum> = {
  'power-bi-dax': {
    overview: 'Master semantic modeling, VertiPaq memory optimization, DAX evaluation context, and enterprise Row-Level Security (RLS) for production Power BI deployments.',
    objectives: [
      'Design single-direction star schemas that eliminate ambiguous bidirectional filtering.',
      'Write deterministic DAX measures for MTD/LMTD, YoY, and weighted ratio aggregations.',
      'Preserve Power Query query folding to SQL sources and configure incremental refresh.',
      'Implement dynamic Entra ID Row-Level Security and workspace deployment pipelines.',
    ],
    practicalApplications: [
      { title: 'Executive P&L & Variance Packs', detail: 'Model actuals vs. budget at distinct grains with clean time-intelligence slicing.' },
      { title: 'High-Volume Retail & Sales Analytics', detail: 'Reduce PBIX memory footprint by splitting datetime columns and pruning unused attributes.' },
    ],
    prerequisitePath: [
      { stage: 'Foundations', detail: 'Relational tables, primary/foreign keys, and basic Power BI Desktop visual authoring.' },
      { stage: 'Core Practice', detail: 'Filter context vs. row context, CALCULATE modifiers, and explicit Date dimensions.' },
      { stage: 'Advanced Mastery', detail: 'DirectLake framing in Microsoft Fabric, tabular editor workflows, and DAX Studio profiling.' },
    ],
    links: [
      { href: '/knowledge/dax', label: 'DAX Engineering Reference', note: 'Filter context, iterators, and time intelligence.' },
      { href: '/knowledge/power-bi', label: 'Power BI Architecture Hub', note: 'Star schema and VertiPaq compression.' },
      { href: '/labs/weighted-kpi', label: 'Weighted KPI Lab', note: 'Test ratio-of-sums aggregation live.' },
      { href: '/portfolio/enterprise-power-bi-dashboard', label: 'Enterprise Power BI Case Study', note: '66 audited DAX measures.' },
    ],
  },
  'microsoft-fabric': {
    overview: 'Build unified lakehouse and BI architectures in Microsoft Fabric—covering OneLake shortcuts, Medallion Delta-Parquet tables, DirectLake semantic models, and F-SKU capacity FinOps.',
    objectives: [
      'Structure Bronze, Silver, and Gold OneLake layers with V-Order and Z-Order optimization.',
      'Prevent DirectLake-to-DirectQuery fallback on high-concurrency executive reports.',
      'Right-size F-SKU capacities using Capacity Metrics App smoothing and burst telemetry.',
      'Isolate ingestion, engineering, and business consumption across Dev/Test/Prod workspaces.',
    ],
    practicalApplications: [
      { title: 'Lakehouse-to-Power BI DirectLake', detail: 'Serve multi-million-row Delta tables in-memory without scheduled import duplication.' },
      { title: 'Capacity Throttling Remediation', detail: 'Shift heavy Spark and Dataflow Gen2 refreshes away from morning interactive BI peaks.' },
    ],
    prerequisitePath: [
      { stage: 'Foundations', detail: 'Familiarity with Power BI datasets, SQL databases, or cloud object storage.' },
      { stage: 'Core Practice', detail: 'Delta-Parquet fundamentals, Lakehouse vs. Warehouse trade-offs, and OneLake shortcuts.' },
      { stage: 'Advanced Mastery', detail: 'TMDL semantic modeling, Fabric deployment pipelines, and automated CU alerting.' },
    ],
    links: [
      { href: '/knowledge/microsoft-fabric', label: 'Microsoft Fabric Knowledge Hub', note: 'OneLake, DirectLake, and capacity sizing.' },
      { href: '/portfolio/fabric-master', label: 'Fabric Master Platform', note: 'Interactive F-SKU capacity & architecture planner.' },
      { href: '/services/fabric-architecture', label: 'Fabric Architecture Services', note: 'Production OneLake & DirectLake builds.' },
      { href: '/knowledge/data-engineering', label: 'Data Engineering Patterns', note: 'Medallion pipelines and Delta maintenance.' },
    ],
  },
  'advanced-excel': {
    overview: 'Engineer zero-macro, audit-ready Excel MIS workbooks using XLOOKUP, SUMIFS, dynamic arrays, Power Query unpivoting, and interactive executive scorecards.',
    objectives: [
      'Replace volatile OFFSET/INDIRECT/VLOOKUP chains with fast, readable XLOOKUP and SUMIFS.',
      'Automate messy multi-column ERP export cleanup using reproducible Power Query steps.',
      'Build dynamic spill-range summary tables with FILTER, UNIQUE, and SORT.',
      'Implement ledger-to-dashboard control totals so every summary card ties back row-for-row.',
    ],
    practicalApplications: [
      { title: 'Institutional Sales & Quota Workbooks', detail: 'Bind regional and channel dropdown slicers to multi-thousand-row transaction ledgers.' },
      { title: 'Fleet & Operations Payroll MIS', detail: 'Reconcile shift attendance, productivity bonuses, and deductions with zero VBA macros.' },
    ],
    prerequisitePath: [
      { stage: 'Foundations', detail: 'Structured Excel Tables, absolute/relative references, and basic conditional formulas.' },
      { stage: 'Core Practice', detail: 'Multi-criteria SUMIFS, XLOOKUP, PivotTable caches, and Power Query unpivoting.' },
      { stage: 'Advanced Mastery', detail: 'Dynamic array modeling, OpenXML workbook hygiene, and migration paths to Power BI.' },
    ],
    links: [
      { href: '/knowledge/excel', label: 'Excel & MIS Reference', note: 'Zero-macro formulas and dynamic arrays.' },
      { href: '/dashboards/aura-capital-sales', label: 'Aura Capital Excel Model', note: 'Downloadable 6-sheet FinTech workbook.' },
      { href: '/dashboards/rider-ops', label: 'Rider Ops MIS Dashboard', note: 'Interactive payroll & shift reconciliation.' },
      { href: '/portfolio/excel-dashboard-generator', label: 'Excel Dashboard Generator', note: 'Automated OpenXML studio.' },
    ],
  },
  'sql-databases': {
    overview: 'Write analytical and transactional SQL that scales cleanly—mastering CTEs, window functions, composite indexing, SARGable predicates, and PostgreSQL/SQL Server performance tuning.',
    objectives: [
      'Compute cohorts, running totals, and deduplication with window functions (ROW_NUMBER, LAG, SUM OVER).',
      'Eliminate join fan-out by pre-aggregating child tables inside modular CTEs.',
      'Diagnose sequential scans, sort spills, and lock contention in execution plans.',
      'Write SARGable date and text predicates that leverage B-tree and covering indexes.',
    ],
    practicalApplications: [
      { title: 'Multi-Million-Row Analytical Cubes', detail: 'Pre-aggregate order and settlement metrics without blowing up BI refresh windows.' },
      { title: 'Production OLTP Tuning', detail: 'Deploy concurrent/online indexes and refactor correlated subqueries for sub-second API reads.' },
    ],
    prerequisitePath: [
      { stage: 'Foundations', detail: 'SELECT, WHERE, GROUP BY, HAVING, and standard INNER/LEFT JOIN semantics.' },
      { stage: 'Core Practice', detail: 'CTEs, window functions, NULLIF/COALESCE safety, and EXCEPT parity checks.' },
      { stage: 'Advanced Mastery', detail: 'Execution plan analysis, table partitioning, vacuum/stats hygiene, and columnar engines.' },
    ],
    links: [
      { href: '/knowledge/sql', label: 'SQL Engineering Reference', note: 'Window functions, CTEs, and SARGability.' },
      { href: '/dashboards/world-business', label: '3M Record Analytics Cockpit', note: 'DuckDB columnar SQL in action.' },
      { href: '/services/database-optimization', label: 'Database Optimization Service', note: 'Execution plan and index tuning.' },
      { href: '/knowledge/data-quality', label: 'Data Quality & Reconciliation', note: 'SQL parity and freshness gates.' },
    ],
  },
};

function getCategoryCurriculum(slug: string, name: string): CategoryCurriculum {
  if (CATEGORY_CURRICULUM[slug]) return CATEGORY_CURRICULUM[slug];

  return {
    overview: `This ${name} track brings together practitioner-grade handbooks, architectural blueprints, and verification checklists designed for engineers, analysts, and technical leads working with production data systems.`,
    objectives: [
      `Build a rigorous mental model of ${name} architecture, grain boundaries, and operational trade-offs.`,
      'Translate business and reliability requirements into modular, testable technical implementations.',
      'Prevent silent data corruption, schema drift, and runaway compute or maintenance costs.',
      'Connect foundational theory directly to reproducible dashboards, SQL models, and automation pipelines.',
    ],
    practicalApplications: [
      { title: 'Architecture & Design Reviews', detail: `Apply structured governance checklists before shipping new ${name} workflows to production.` },
      { title: 'Performance & Cost Optimization', detail: 'Identify bottlenecks, redundant processing, and brittle manual handoffs across your stack.' },
    ],
    prerequisitePath: [
      { stage: 'Foundations', detail: `Establish core vocabulary, data structures, and tooling setup for ${name}.` },
      { stage: 'Core Practice', detail: 'Implement guided end-to-end workflows with explicit validation and reconciliation checks.' },
      { stage: 'Advanced Mastery', detail: 'Combine patterns across BI, data engineering, and automation using our Knowledge Hub and Labs.' },
    ],
    links: [
      { href: '/knowledge', label: 'Engineering Knowledge Base', note: 'Deep technical guides across BI, SQL, Fabric, and Python.' },
      { href: '/research/weighted-kpi-aggregation', label: 'Weighted KPI Research', note: 'Preventing metric distortion in executive reporting.' },
      { href: '/labs/weighted-kpi', label: 'Interactive KPI Lab', note: 'Test aggregation math on sample cohorts.' },
      { href: '/trust', label: 'Verification & Trust Standards', note: 'How evidence, benchmarks, and scope are documented.' },
    ],
  };
}

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };
async function categoryBySlug(slug: string) {
  const dbCategory = await prisma.ebookCategory.findFirst({
    where: { slug, published: true },
    include: {
      books: {
        where: { ebook: { product: { status: 'PUBLISHED' } } },
        select: { productId: true },
      },
    },
  });
  if (dbCategory) return dbCategory;

  if (process.env.NODE_ENV === 'development') {
    const local = (await localBooks()).flatMap(b => b.ebook!.categories).find(c => c.category.slug === slug);
    if (local) return { ...local.category, books: [] };
  }
  return null;
}
export async function generateMetadata({ params }: Props) {
  if (!ebookEnabled()) return { robots: { index: false } };
  const { slug } = await params;
  const category = await categoryBySlug(slug);
  const hasPublishedBooks = (category?.books?.length ?? 0) > 0;
  const title = category?.seoTitle || category?.name || 'eBook category';
  const description = category?.seoDescription || category?.description;
  const url = `https://dattasable.com/ebooks/category/${slug}`;
  return {
    title,
    description,
    openGraph: { title, description, url, type: 'website' as const },
    twitter: { card: 'summary_large_image' as const, title, description },
    robots: hasPublishedBooks ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: url },
  };
}
export default async function Page({ params }: Props) {
  if (!ebookEnabled()) notFound();
  const { slug } = await params;
  const category = await categoryBySlug(slug);
  if (!category) notFound();
  const curriculum = getCategoryCurriculum(slug, category.name);

  return (
    <>
      <Catalog params={{ category: slug }} categoryName={category.name} />
      <main
        style={{
          maxWidth: '1120px',
          margin: '0 auto 64px',
          padding: '2.5rem 24px',
          borderTop: '1px solid var(--border)',
        }}
        aria-labelledby="category-curriculum-heading"
      >
        <section style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>
            SUBJECT CURRICULUM &amp; PREREQUISITE PATH
          </div>
          <h2 id="category-curriculum-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, marginBottom: '0.75rem' }}>
            {category.name}: Learning Objectives &amp; Practical Application Guide
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.75, maxWidth: '820px' }}>
            {curriculum.overview}
          </p>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>Core Learning Objectives</h3>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', listStyle: 'none', padding: 0 }}>
            {curriculum.objectives.map((obj, idx) => (
              <li key={obj} style={{ padding: '1.15rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--surface)' }}>
                <strong style={{ display: 'block', fontSize: '0.75rem', color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  OBJECTIVE 0{idx + 1}
                </strong>
                <span style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>Practical Application Scenarios</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {curriculum.practicalApplications.map((app) => (
              <div key={app.title} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--surface)' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.4rem' }}>{app.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.65 }}>{app.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>Recommended Prerequisite Progression</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {curriculum.prerequisitePath.map((step, idx) => (
              <div key={step.stage} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--surface)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  STEP 0{idx + 1} // {step.stage.toUpperCase()}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.65 }}>{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem', padding: '1.5rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--surface)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.4rem' }}>
            APPLIED ARCHITECTURE NOTES
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.85rem' }}>
            Study Progression &amp; Production Transfer for {category.name}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            <div>
              <strong style={{ display: 'block', color: 'var(--text)', marginBottom: '0.35rem' }}>01. Pair Reading with Live Audits</strong>
              <p>
                Rather than reading {category.name} chapters passively from cover to cover, pair each module with an active audit of a real workbook, SQL pipeline, or semantic model in your organization. After completing a chapter on table grain or ratio aggregation, inspect one production KPI to verify whether denominators are weighted correctly—using our{' '}
                <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Weighted KPI Lab</Link>{' '}
                to benchmark expected vs. naive outputs.
              </p>
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--text)', marginBottom: '0.35rem' }}>02. Respect Cross-Layer Boundaries</strong>
              <p>
                Most recurring BI and data-engineering failures happen at layer boundaries: upstream schema drift breaking downstream visuals, or business logic duplicated inconsistently across SQL views and report measures. Every handbook in this track reinforces clean separation between raw ingestion, conformed dimensional modeling, and presentation formatting—aligning with the patterns in our{' '}
                <Link href="/knowledge" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Engineering Knowledge Base</Link>{' '}
                and{' '}
                <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>KPI Aggregation Research</Link>.
              </p>
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--text)', marginBottom: '0.35rem' }}>03. Establish Peer-Review &amp; Reconciliation Gates</strong>
              <p>
                Before promoting any new {category.name} pattern to stakeholders, validate row counts, null-rate thresholds, and control-total parity against source systems. Teams adopting these standards across multiple analysts can also review our{' '}
                <Link href="/services/dashboards" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>custom architecture and BI advisory services</Link>{' '}
                for structured model reviews. Documenting grain assumptions, exception quarantine rules, and rollback steps alongside each deliverable keeps analytics codebases maintainable even as team members and business requirements evolve.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem' }}>Related Technical Guides, Labs &amp; Research</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {curriculum.links.map((link) => (
              <Link key={link.href} href={link.href} style={{ padding: '1.1rem', border: '1px solid var(--border)', borderRadius: '6px', textDecoration: 'none', display: 'block', background: 'var(--surface)' }}>
                <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--text)' }}>{link.label} →</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>{link.note}</span>
              </Link>
            ))}
            <Link href="/ebooks" style={{ padding: '1.1rem', border: '1px solid var(--border)', borderRadius: '6px', textDecoration: 'none', display: 'block', background: 'var(--surface)' }}>
              <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--text)' }}>All eBooks &amp; Categories →</strong>
              <span style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>Return to the full digital learning catalog.</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
