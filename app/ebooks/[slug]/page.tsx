import { notFound } from 'next/navigation';
import Link from 'next/link';
import { publishedBook } from '@/lib/ebooks/catalog';
import { ebookEnabled, ebookPaymentMode } from '@/lib/ebooks/validation';
import { ebookCheckoutReady } from '@/lib/ebooks/checkout';
import { money } from '@/lib/commerce/format';
import { safeJsonLd } from '@/lib/commerce/product-details';
import Shell from '@/components/ebooks/Shell';
import { BookAnalytics } from '@/components/ebooks/Analytics';
import { Cover } from '@/components/ebooks/BookCard';
import { BuyBook } from '@/components/ebooks/Reader';
import s from '@/components/ebooks/Books.module.css';

interface EbookGuide {
  overview: string;
  learningObjectives: { title: string; detail: string }[];
  practicalGuide: { scenario: string; workflow: string }[];
  prerequisitePath: { stage: string; focus: string }[];
  relatedLinks: { href: string; label: string; note: string }[];
}

const EBOOK_GUIDES_BY_SLUG: Record<string, EbookGuide> = {
  'power-bi-real-world-projects-2026': {
    overview:
      'Power BI Real-World Projects bridges the gap between syntax tutorials and production reporting across Sales, HR, Finance P&L, Customer Churn, and Supply Chain. Instead of isolated toy formulas, you practice structuring star schemas, isolating time-intelligence tables, and reconciling KPI totals.',
    learningObjectives: [
      { title: 'Star-Schema Fact & Dimension Modeling', detail: 'Separate transaction-line facts from conformed date, employee, account, and SKU dimensions to prevent many-to-many fan-out.' },
      { title: 'Time Intelligence & Financial Variance', detail: 'Author MTD, LMTD, YoY, and budget-vs-actual variance measures using explicit marked Date tables.' },
      { title: 'Churn, Retention & Funnel Diagnostics', detail: 'Model cohort retention, rolling 90-day attrition, and weighted conversion ratios using DIVIDE() zero-guards.' },
      { title: 'Troubleshooting & Performance Hygiene', detail: 'Diagnose blank cards, filter-context leaks, and slow iterators using structured debugging checklists.' },
    ],
    practicalGuide: [
      { scenario: 'Finance P&L & Budget Variance', workflow: 'Separate actuals and budget tables at month-cost-center grain, link both to conformed Date and Chart-of-Accounts dimensions, and compute weighted variance % at aggregate grain.' },
      { scenario: 'HR Headcount & Attrition Tracking', workflow: 'Handle snapshot vs. event-log employee tables without double-counting active headcount across monthly slicer selections.' },
      { scenario: 'Inventory & Stockout Monitoring', workflow: 'Pair daily stock-on-hand snapshots with trailing 30-day sales velocity to flag reorder thresholds cleanly.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: 'Review basic Power BI Desktop navigation, table relationships, and core aggregation functions (SUM, COUNTROWS).' },
      { stage: 'During Practice', focus: 'Work through one domain chapter at a time, replicating the measure logic on your own sample tables and checking edge cases.' },
      { stage: 'Next Step', focus: 'Advance to DAX evaluation context deep dives and DirectLake semantic models in Microsoft Fabric.' },
    ],
    relatedLinks: [
      { href: '/knowledge/dax', label: 'DAX Engineering Reference', note: 'Evaluation context, CALCULATE, and time intelligence.' },
      { href: '/knowledge/power-bi', label: 'Power BI Architecture Patterns', note: 'VertiPaq compression and star-schema rules.' },
      { href: '/labs/weighted-kpi', label: 'Weighted KPI Interactive Lab', note: 'Test ratio-of-sums behavior on sample cohorts.' },
      { href: '/portfolio/enterprise-power-bi-dashboard', label: 'Enterprise Power BI Case Study', note: 'Review 66 audited DAX measures.' },
    ],
  },
  'power-bi-mastery-2026': {
    overview:
      'Power BI Mastery goes deep into the VertiPaq storage engine, DAX filter-context transitions, Power Query folding, and enterprise Row-Level Security (RLS) governance for analysts moving into senior BI architect roles.',
    learningObjectives: [
      { title: 'VertiPaq Memory & Cardinality Tuning', detail: 'Reduce model footprint by pruning high-cardinality timestamps, splitting datetime columns, and disabling Auto Date/Time.' },
      { title: 'CALCULATE & Context Transition', detail: 'Master row-context-to-filter-context transitions, KEEPFILTERS, REMOVEFILTERS, and virtual table iterators.' },
      { title: 'Query Folding & Incremental Refresh', detail: 'Preserve native SQL pushdown in Power Query M and configure RangeStart/RangeEnd incremental partitions.' },
      { title: 'Enterprise RLS & Workspace Governance', detail: 'Design dynamic userprincipalname() security filters and Dev/Test/Prod deployment pipelines.' },
    ],
    practicalGuide: [
      { scenario: 'Rescuing a Slow 2GB PBIX Model', workflow: 'Profile column memory usage, replace calculated columns with Power Query or warehouse transforms, and eliminate bidirectional relationships.' },
      { scenario: 'Multi-Territory Dynamic RLS', workflow: 'Build a bridge security table mapping Entra ID emails to territory codes with single-direction filter propagation.' },
      { scenario: 'Complex Calendar & Fiscal Periods', workflow: 'Implement 4-4-5 retail calendars and custom fiscal year-to-date calculations without relying on standard Gregorian shortcuts.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: 'Comfortably write basic SUMX and CALCULATE measures and build multi-table Power BI reports.' },
      { stage: 'During Practice', focus: 'Audit an existing workbook using the cardinality and query-folding checklists covered in each module.' },
      { stage: 'Next Step', focus: 'Apply these semantic modeling principles to Microsoft Fabric DirectLake workspaces.' },
    ],
    relatedLinks: [
      { href: '/knowledge/dax', label: 'DAX Reference Guide', note: 'Deep dive on filter context and optimization.' },
      { href: '/knowledge/power-query', label: 'Power Query M & Folding', note: 'Push transformations back to SQL sources.' },
      { href: '/research/weighted-kpi-aggregation', label: 'Weighted KPI Research', note: 'Why naive averages fail in executive models.' },
      { href: '/services/dashboards', label: 'Production Power BI Services', note: 'Enterprise semantic models and RLS.' },
    ],
  },
  'sql-business-analytics-2026': {
    overview:
      'SQL for Business Analytics focuses on the analytical SQL patterns used daily in production warehouses: CTE pipelines, window functions for retention and running totals, SARGable date filtering, and ledger reconciliation.',
    learningObjectives: [
      { title: 'Window Functions & Cohort Analysis', detail: 'Use ROW_NUMBER, LAG/LEAD, and SUM() OVER() for customer retention, funnel drop-off, and rolling 7/30-day metrics.' },
      { title: 'Fan-Out Prevention in Multi-Table Joins', detail: 'Aggregate child tables inside CTEs before joining to avoid multiplying revenue or order counts.' },
      { title: 'SARGable Predicates & Index Awareness', detail: 'Write date-range filters that use indexes instead of wrapping columns in YEAR() or CAST() functions.' },
      { title: 'Data Quality & Reconciliation Queries', detail: 'Write EXCEPT, NULLIF, and duplicate-detection checks to validate pipeline outputs before reporting.' },
    ],
    practicalGuide: [
      { scenario: 'Monthly Cohort Retention Matrix', workflow: 'Assign each customer their first_order_month via MIN() OVER(), compute months_since_signup, and aggregate distinct active buyers.' },
      { scenario: 'Deduplicating Webhook Event Streams', workflow: 'Use ROW_NUMBER() OVER(PARTITION BY event_id ORDER BY ingested_at DESC) = 1 to isolate canonical records.' },
      { scenario: 'Order-to-Shipment SLA Reconciliation', workflow: 'Join order headers to aggregated shipment milestones so multi-parcel deliveries never double-count order GMV.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: 'Familiarity with SELECT, WHERE, GROUP BY, and basic INNER/LEFT JOIN syntax.' },
      { stage: 'During Practice', focus: 'Rewrite nested subqueries into readable, testable CTEs and verify row counts at every join step.' },
      { stage: 'Next Step', focus: 'Explore execution plans, composite indexing, and analytical warehouse partitioning.' },
    ],
    relatedLinks: [
      { href: '/knowledge/sql', label: 'SQL Engineering Reference', note: 'Window functions, CTEs, and query tuning.' },
      { href: '/knowledge/data-quality', label: 'Data Quality & Reconciliation', note: 'Grain checks and anomaly detection.' },
      { href: '/dashboards/world-business', label: '3M Record Analytics Cockpit', note: 'See DuckDB SQL aggregation at scale.' },
      { href: '/services/database-optimization', label: 'Database Optimization Service', note: 'Execution plan profiling and indexing.' },
    ],
  },
  'advanced-excel-mis-reporting-2026': {
    overview:
      'Advanced Excel & MIS Reporting teaches zero-macro, enterprise-safe spreadsheet engineering using dynamic arrays, XLOOKUP, SUMIFS, Power Query unpivoting, and executive scorecard layout discipline.',
    learningObjectives: [
      { title: 'Non-Volatile Formula Architecture', detail: 'Replace brittle VLOOKUP, OFFSET, and INDIRECT formulas with XLOOKUP, INDEX/MATCH, and structured SUMIFS.' },
      { title: 'Dynamic Arrays & Spill Ranges', detail: 'Use FILTER, UNIQUE, SORT, and SEQUENCE to build self-updating summary tables without manual copy-paste.' },
      { title: 'Power Query Cleanup Pipelines', detail: 'Unpivot multi-column ERP exports, standardize dates, and append monthly CSVs reproducibly.' },
      { title: 'Audit-Ready MIS Reconciliation', detail: 'Build control-total checks comparing dashboard KPIs against raw transaction ledgers.' },
    ],
    practicalGuide: [
      { scenario: 'Month-End Financial Variance Pack', workflow: 'Connect Power Query to trial-balance exports, map accounts via XLOOKUP, and drive interactive region/channel slicers.' },
      { scenario: 'Fleet & Operations Payout MIS', workflow: 'Use SUMPRODUCT and COUNTIFS thresholds to reconcile daily shift attendance, bonuses, and deductions.' },
      { scenario: 'Executive One-Page Scorecard', workflow: 'Pair in-cell Unicode sparklines with conditional variance indicators that print cleanly to PDF.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: 'Basic familiarity with Excel tables, cell referencing ($A$1), and simple SUM/IF formulas.' },
      { stage: 'During Practice', focus: 'Inspect the downloadable workbooks in the Dashboard Gallery alongside each formula chapter.' },
      { stage: 'Next Step', focus: 'Migrate recurring multi-megabyte Excel models into Power BI or SQL views.' },
    ],
    relatedLinks: [
      { href: '/knowledge/excel', label: 'Excel & MIS Engineering Guide', note: 'Zero-macro formulas and dynamic arrays.' },
      { href: '/dashboards/aura-capital-sales', label: 'Aura Capital Excel Model', note: 'Inspect a 6-sheet FinTech workbook.' },
      { href: '/dashboards/rider-ops', label: 'Rider Ops MIS Dashboard', note: 'Live fleet payroll & attendance reconciliation.' },
      { href: '/portfolio/excel-dashboard-generator', label: 'Excel Dashboard Generator', note: 'Automated OpenXML workbook architecture.' },
    ],
  },
  'microsoft-fabric-foundations-2026': {
    overview:
      'Microsoft Fabric Foundations demystifies OneLake, Medallion Lakehouse architecture, DirectLake semantic models, and F-SKU Capacity Unit (CU) governance so data teams avoid throttling and runaway cloud bills.',
    learningObjectives: [
      { title: 'OneLake & Medallion Lakehouse Design', detail: 'Structure Bronze, Silver, and Gold Delta-Parquet layers with shortcuts and zero-copy sharing.' },
      { title: 'DirectLake Mode & Framing Guardrails', detail: 'Understand how Power BI reads OneLake Delta files directly in memory and what triggers DirectQuery fallback.' },
      { title: 'Delta Table Maintenance (V-Order & OPTIMIZE)', detail: 'Prevent small-file proliferation in Spark and Dataflow Gen2 pipelines.' },
      { title: 'F-SKU Capacity Sizing & Smoothing', detail: 'Interpret interactive vs. background CU consumption, bursting, and throttling states.' },
    ],
    practicalGuide: [
      { scenario: 'Right-Sizing an F-SKU Workspace', workflow: 'Separate ingestion/engineering workspaces from business consumption and schedule heavy Spark jobs outside morning BI peaks.' },
      { scenario: 'Migrating Legacy Import Models to DirectLake', workflow: 'Materialize complex SQL joins into Gold star-schema Delta tables rather than relying on calculated columns.' },
      { scenario: 'Monitoring CU Spikes in Capacity Metrics App', workflow: 'Trace throttling events back to specific poorly folded Dataflows or runaway DAX queries.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: 'Foundational knowledge of Power BI datasets, SQL tables, or Azure Data Lake concepts.' },
      { stage: 'During Practice', focus: 'Model your own capacity scenarios using the interactive Fabric Master workspace.' },
      { stage: 'Next Step', focus: 'Implement CI/CD deployment pipelines and FinOps alerting for production workspaces.' },
    ],
    relatedLinks: [
      { href: '/knowledge/microsoft-fabric', label: 'Microsoft Fabric Knowledge Hub', note: 'OneLake, DirectLake, and CU smoothing.' },
      { href: '/portfolio/fabric-master', label: 'Fabric Master Platform', note: 'Interactive F-SKU capacity & architecture planner.' },
      { href: '/services/fabric-architecture', label: 'Fabric Architecture Services', note: 'Workspace governance and Medallion builds.' },
      { href: '/knowledge/data-engineering', label: 'Data Engineering Patterns', note: 'Incremental loads and Delta hygiene.' },
    ],
  },
  'python-automation-analysts-2026': {
    overview:
      'Python Automation for Analysts replaces repetitive manual CSV wrangling, API exports, and Excel formatting with clean, repeatable scripts using pandas, Polars, requests, and openpyxl.',
    learningObjectives: [
      { title: 'Automated Multi-File Ingestion', detail: 'Combine dozens of inconsistent regional CSV/XLSX exports with schema validation and quarantine logging.' },
      { title: 'Paginated REST API Extraction', detail: 'Handle OAuth/API tokens, cursor pagination, and exponential backoff on HTTP 429 rate limits.' },
      { title: 'Formatted Excel & Report Generation', detail: 'Write clean multi-sheet `.xlsx` deliverables with openpyxl styling and automated summary tabs.' },
      { title: 'Idempotent Scheduling & Error Alerts', detail: 'Structure CLI scripts with logging, dry-run flags, and deterministic output paths.' },
    ],
    practicalGuide: [
      { scenario: 'Daily ERP-to-Warehouse Sync', workflow: 'Extract paginated JSON records, validate required keys with Pydantic, and upsert into PostgreSQL without duplicates.' },
      { scenario: 'Automated Weekly MIS Pack', workflow: 'Aggregate 1M+ rows in Polars in seconds and export pre-formatted regional workbooks.' },
      { scenario: 'Data Anomaly Alerting', workflow: 'Run automated row-count and null-rate checks and dispatch concise Slack/email summaries on drift.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: 'Basic Python syntax (variables, loops, dictionaries, functions) and comfort using a terminal.' },
      { stage: 'During Practice', focus: 'Automate one recurring weekly spreadsheet task end-to-end with explicit input validation.' },
      { stage: 'Next Step', focus: 'Combine Python workers with n8n orchestration and warehouse transformations.' },
    ],
    relatedLinks: [
      { href: '/knowledge/python', label: 'Python Data Engineering Guide', note: 'Polars, pandas, and API automation.' },
      { href: '/knowledge/automation', label: 'Automation Architecture Patterns', note: 'Idempotency, retries, and dead-letter queues.' },
      { href: '/portfolio/enterprise-n8n-intelligence-automation', label: 'n8n Automation Case Study', note: 'Modular workflow orchestration.' },
      { href: '/services/automation', label: 'Business Automation Services', note: 'Production Python & n8n pipelines.' },
    ],
  },
};

function getEbookGuide(slug: string, category: string, title: string): EbookGuide {
  if (EBOOK_GUIDES_BY_SLUG[slug]) return EBOOK_GUIDES_BY_SLUG[slug];

  return {
    overview: `${title} is structured as a practitioner-first field manual for ${category}. Rather than abstract theory, every chapter connects architectural principles to concrete schemas, validation checks, and operational trade-offs you can apply directly in production environments.`,
    learningObjectives: [
      { title: `Core ${category} Architecture`, detail: `Understand the foundational data structures, execution boundaries, and design trade-offs specific to ${category}.` },
      { title: 'Reproducible Implementation Workflows', detail: 'Translate business requirements into clean, modular, and testable technical specifications.' },
      { title: 'Failure-Mode & Edge-Case Handling', detail: 'Identify common bottlenecks, schema drift risks, and silent calculation errors before they reach stakeholders.' },
      { title: 'Governance, FinOps & Maintainability', detail: 'Establish clear documentation, naming standards, and cost/performance guardrails for long-term team ownership.' },
    ],
    practicalGuide: [
      { scenario: 'Auditing an Existing Implementation', workflow: `Use the book's diagnostic checklists to baseline latency, data grain, and maintainability across your current ${category} stack.` },
      { scenario: 'Designing a New Production Module', workflow: 'Start from the canonical schema or workflow blueprint, implement deterministic validation gates, and verify outputs against control totals.' },
      { scenario: 'Team Standardization & Handover', workflow: 'Adopt the documented naming conventions and operational runbooks so new engineers can onboard cleanly.' },
    ],
    prerequisitePath: [
      { stage: 'Before You Start', focus: `Ensure you have working familiarity with core ${category} terminology and a local or sandbox environment for testing.` },
      { stage: 'During Practice', focus: 'Read sequentially through the architecture chapters and adapt each pattern to a small, representative dataset.' },
      { stage: 'Next Step', focus: 'Pair these patterns with our interactive labs, knowledge base references, and production case studies.' },
    ],
    relatedLinks: [
      { href: '/knowledge', label: 'Engineering Knowledge Base', note: 'Structured technical guides across BI, SQL, Fabric, and Python.' },
      { href: '/research/weighted-kpi-aggregation', label: 'Weighted KPI Aggregation Research', note: 'Foundational metric accuracy methodology.' },
      { href: '/labs/weighted-kpi', label: 'Interactive KPI Lab', note: 'Experiment with aggregation grain live.' },
      { href: '/trust', label: 'Verification & Trust Standards', note: 'How technical claims and scope are documented.' },
    ],
  };
}
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  if (!ebookEnabled()) return { robots: { index: false } };
  const book = await publishedBook((await params).slug); if (!book) return { title: 'Book not found', robots: { index: false } };
  const title = book.seoTitle || `${book.title} | ${book.ebook?.edition}`, description = book.seoDescription || book.excerpt, url = `https://dattasable.com/ebooks/${book.slug}`;
  const isIndexed = book.status === 'PUBLISHED';
  return {
    title,
    description,
    robots: isIndexed ? { index: true, follow: true } : { index: false, follow: false },
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', ...(book.image ? { images: [{ url: book.image, alt: `${book.title} cover` }] } : {}) },
    twitter: { card: 'summary_large_image' as const, title, description, ...(book.image ? { images: [book.image] } : {}) }
  };
}
export default async function Page({ params }: Props) {
  if (!ebookEnabled()) notFound();
  const book = await publishedBook((await params).slug); if (!book?.ebook) notFound(); const profile=book.ebook;
  const available = book.status === 'PUBLISHED' && book.salesEnabled && book.deliveryReady && profile.approved && ebookCheckoutReady();
  const guide = getEbookGuide(book.slug, book.category, book.title);
  const url=`https://dattasable.com/ebooks/${book.slug}`;
  const schema=[{
    '@context':'https://schema.org',
    '@type':['Book','Product'],
    name:`${book.title} | ${profile.edition}`,
    description:book.excerpt,
    author:{'@type':'Person',name:profile.author},
    bookEdition:profile.edition,
    bookFormat:'https://schema.org/EBook',
    numberOfPages:profile.pageCount,
    inLanguage:profile.language,
    sku:profile.sku,
    url,
    image: book.image || 'https://dattasable.com/images/og-main.webp',
    offers: {
      '@type': 'Offer',
      price: (book.priceMinor / 100).toFixed(2),
      priceCurrency: book.currency || 'INR',
      availability: available ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      url,
      priceValidUntil: '2027-12-31',
      seller: {
        '@type': 'Person',
        name: profile.author || 'Datta Sable',
        url: 'https://dattasable.com',
      },
    },
  },{
    '@context':'https://schema.org',
    '@type':'BreadcrumbList',
    itemListElement:[
      {'@type':'ListItem',position:1,name:'eBooks',item:'https://dattasable.com/ebooks'},
      {'@type':'ListItem',position:2,name:book.title,item:url}
    ]
  }];
  return <Shell><main>{book.status !== "PUBLISHED" && <p role="note" className={s.notice}>Coming soon · ₹99 · Browse the contents below. This book is not available for purchase yet.</p>}<BookAnalytics detail items={[{item_id:book.id,item_name:book.title,item_category:book.category,price:book.priceMinor/100,currency:book.currency}]}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(schema)}}/><section className={s.detail}><div><Cover image={book.image} title={book.title} priority/><div className={s.section}><h2>Inside the handbook</h2><ol>{profile.contents.map(t=><li key={t}>{t}</li>)}</ol></div></div><div className={s.purchase}><div className={s.eyebrow}>{book.category} / {profile.edition}</div><h1>{book.title}</h1><p>By {profile.author}</p><p>{book.excerpt}</p><div className={s.meta}><span>{profile.pageCount} pages</span><span>PDF</span><span>{profile.language}</span><span>Updated {book.updatedAt.toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'})}</span></div><span className={s.price}>{money(book.priceMinor,book.currency)}</span><BuyBook productId={book.id} title={book.title} amount={book.priceMinor} available={available} testMode={ebookPaymentMode() === 'test'}/><p className={s.note}>Independent educational resource. Not affiliated with or endorsed by Microsoft. <Link href="/contact">Contact the author</Link>.</p></div></section><section className={s.section}><h2>A practical handbook</h2><p style={{whiteSpace:'pre-line'}}>{book.description}</p></section><div className={s.columns}>{[['What you will practice',profile.outcomes],['Who it is for',profile.audience],['Before you start',profile.prerequisites],['Included files',book.includedResources],['Not included',profile.notIncluded]].map(([heading,items])=><section className={s.section} key={String(heading)}><h2>{String(heading)}</h2><ul>{(items as string[]).map(t=><li key={t}>{t}</li>)}</ul></section>)}</div>

  <section className={s.section}>
    <div className={s.eyebrow}>CURRICULUM &amp; LEARNING OBJECTIVES</div>
    <h2>Structured Learning Objectives &amp; Practical Application</h2>
    <p>{guide.overview}</p>
    <div className={s.columns} style={{ marginTop: '1.5rem' }}>
      {guide.learningObjectives.map((obj) => (
        <div key={obj.title} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px' }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{obj.title}</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.65 }}>{obj.detail}</p>
        </div>
      ))}
    </div>
  </section>

  <section className={s.section}>
    <div className={s.eyebrow}>APPLIED WORKFLOWS</div>
    <h2>Practical Application Guide</h2>
    <p>How to translate the chapters in {book.title} into production-ready analytical workflows:</p>
    <div className={s.columns} style={{ marginTop: '1.25rem' }}>
      {guide.practicalGuide.map((item) => (
        <div key={item.scenario} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px' }}>
          <h3 style={{ fontSize: '1.02rem', marginBottom: '0.45rem' }}>{item.scenario}</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.65 }}>{item.workflow}</p>
        </div>
      ))}
    </div>
  </section>

  <section className={s.section}>
    <div className={s.eyebrow}>STUDY ROADMAP</div>
    <h2>Prerequisite Path &amp; Next Steps</h2>
    <div className={s.steps}>
      {guide.prerequisitePath.map((step) => (
        <div key={step.stage}>
          <h3>{step.stage}</h3>
          <p>{step.focus}</p>
        </div>
      ))}
    </div>
    <h3 style={{ marginTop: '2rem', marginBottom: '1rem', fontSize: '1.1rem' }}>Continue Learning Across Knowledge Guides &amp; Interactive Labs</h3>
    <div className={s.columns}>
      {guide.relatedLinks.map((link) => (
        <Link key={link.href} href={link.href} style={{ padding: '1.1rem', border: '1px solid var(--border)', borderRadius: '6px', textDecoration: 'none', display: 'block' }}>
          <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--text)' }}>{link.label} →</strong>
          <span style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>{link.note}</span>
        </Link>
      ))}
    </div>
  </section>

  <section className={s.section}>
    <div className={s.eyebrow}>IMPLEMENTATION PLAYBOOK &amp; TEAM ADOPTION</div>
    <h2>From Handbook to Production: Rollout Playbook, Team Checklist &amp; Verification Exercises</h2>
    <p>
      Technical handbooks create lasting leverage only when their patterns survive the transition from a solo sandbox into shared team workflows. Use the three-stage rollout playbook, peer-review checklist, and verification exercises below to apply {book.title} across your {book.category} stack without introducing regressions.
    </p>

    <div className={s.columns} style={{ marginTop: '1.5rem' }}>
      <div style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px' }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>Stage 1–3 Implementation Playbook</h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.68, marginBottom: '0.6rem' }}>
          <strong>Week 1 — Baseline &amp; Grain Audit:</strong> Before rewriting formulas or queries, document the exact row grain of your top three stakeholder reports. Identify any flat tables mixing transaction lines with monthly targets, unguarded division denominators, or volatile lookup chains.
        </p>
        <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.68, marginBottom: '0.6rem' }}>
          <strong>Week 2 — Isolated Prototype &amp; Parity Check:</strong> Implement one canonical pattern from the {profile.pageCount}-page handbook on a single high-visibility domain (for example, commercial margin, cohort retention, or incremental refresh). Reconcile every summary card against raw warehouse or ledger control totals before presenting to stakeholders.
        </p>
        <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.68 }}>
          <strong>Week 3 — Hardening &amp; Documentation:</strong> Move hardcoded constants into explicit parameter tables, add boundary tests for partial periods and zero-denominator slices, and publish a one-page metric definition note alongside the deliverable.
        </p>
      </div>

      <div style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px' }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>Team Adoption &amp; Code-Review Checklist</h3>
        <ul style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.65, paddingLeft: '1.15rem', margin: 0 }}>
          <li style={{ marginBottom: '0.45rem' }}>
            <strong>Grain Declaration:</strong> Every fact table, SQL view, or worksheet tab states its primary key and uniqueness constraint in header comments or model metadata.
          </li>
          <li style={{ marginBottom: '0.45rem' }}>
            <strong>Zero-Guard Ratios:</strong> Margin, attainment, and conversion metrics always evaluate <code>SUM(Numerator) / SUM(Denominator)</code> using <code>DIVIDE()</code> or <code>NULLIF()</code>—never unweighted row averages.
          </li>
          <li style={{ marginBottom: '0.45rem' }}>
            <strong>Calendar Discipline:</strong> Time-intelligence logic references a single marked <code>dim_calendar</code> table with Auto Date/Time disabled and explicit partial-month cutoffs.
          </li>
          <li style={{ marginBottom: '0.45rem' }}>
            <strong>Source-Control &amp; Review Gate:</strong> Semantic model changes (TMDL/PBIP), SQL migrations, and automation scripts pass peer review against our{' '}
            <Link href="/knowledge/data-quality" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Data Quality &amp; Reconciliation</Link> standards before production deployment.
          </li>
          <li>
            <strong>Scope &amp; Evidence Hygiene:</strong> Synthetic benchmark datasets and demonstration workbooks remain clearly labeled apart from audited client telemetry per{' '}
            <Link href="/trust" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Trust &amp; Verification Standards</Link>.
          </li>
        </ul>
      </div>
    </div>

    <div style={{ marginTop: '1.5rem', padding: '1.35rem', border: '1px solid var(--border)', borderRadius: '6px' }}>
      <h3 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>Verification Exercises &amp; Companion Labs</h3>
      <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.68, marginBottom: '0.85rem' }}>
        Validate your mastery of {book.category} by completing these three diagnostic exercises alongside our free engineering references:
      </p>
      <ol style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.68, paddingLeft: '1.25rem', margin: 0 }}>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Exercise 01 — Ratio-of-Sums vs. Naive Average Audit:</strong> Take a multi-region sales table and compare an unweighted average of SKU margin percentages against the true weighted gross margin. Verify the divergence mathematically in the{' '}
          <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Weighted KPI Interactive Lab</Link> and review the formal proof in{' '}
          <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Weighted KPI Aggregation Research</Link>.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Exercise 02 — Fan-Out Join &amp; Filter-Context Stress Test:</strong> Join a one-to-many shipment or quota table to an order-header fact table and confirm whether total revenue inflates. Refactor the model using single-direction star-schema isolation from{' '}
          <Link href="/knowledge/power-bi" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Power BI Architecture Patterns</Link> or pre-aggregated CTEs from{' '}
          <Link href="/knowledge/sql" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>SQL Engineering Reference</Link>.
        </li>
        <li>
          <strong>Exercise 03 — Partial-Period &amp; Capacity Guardrail Check:</strong> Simulate a mid-month refresh on the 15th of the month and confirm MTD vs. LMTD variance excludes days 16–31 of the prior month, using patterns from{' '}
          <Link href="/knowledge/dax" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>DAX Engineering Reference</Link> and{' '}
          <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Microsoft Fabric Knowledge Hub</Link>.
        </li>
      </ol>
    </div>
  </section>

  <section className={`${s.section} ${s.faq}`}><h2>Delivery, licensing & updates</h2><details><summary>How do I receive this PDF?</summary><p>After a server-verified captured payment, access appears in your private library. Sign in or verify your purchase email. Download links expire and can be regenerated in the library. Payment receipts are queued separately; email failure does not remove access.</p></details><details><summary>Can I share the file?</summary><p>{profile.license}</p></details><details><summary>What updates are included?</summary><p>{profile.updatePolicy}</p></details><details><summary>Where can I get purchase support?</summary><p><Link href="/contact">Contact Datta Sable</Link> with your order number. Review the <Link href="/refund-policy">refund policy</Link> before purchase.</p></details></section></main></Shell>;
}




