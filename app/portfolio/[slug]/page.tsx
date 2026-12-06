import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WorkImage } from '@/components/showcase/Showcase';
import { flagshipProjects } from '../data';
import styles from '@/components/portfolio/PortfolioV2.module.css';
import planningStyles from '@/components/planning/Planning.module.css';

interface ArchitecturalTradeoff {
  decision: string;
  chosenOption: string;
  rejectedAlternative: string;
  rationale: string;
}

interface VerificationStep {
  check: string;
  method: string;
  scopeBoundary: string;
}

interface CaseStudyEnrichment {
  tradeoffIntro: string;
  tradeoffs: ArchitecturalTradeoff[];
  verificationIntro: string;
  verificationSteps: VerificationStep[];
  failureModes: string[];
  relatedLinks: { href: string; label: string; note: string }[];
}

const CASE_STUDY_DEPTH: Record<string, CaseStudyEnrichment> = {
  'fabric-master': {
    tradeoffIntro:
      'Building an interactive Microsoft Fabric capacity and architecture planner required balancing deterministic client-side responsiveness with transparent, auditable F-SKU cost formulas.',
    tradeoffs: [
      {
        decision: 'Capacity Modeling Engine',
        chosenOption: 'Deterministic TypeScript formula engine with explicit F-SKU lookup tables',
        rejectedAlternative: 'Opaque LLM-generated sizing recommendations',
        rationale:
          'Capacity Unit (CU) smoothing, burndown, and regional pricing require reproducible arithmetic so architects can audit every assumption against Microsoft licensing documentation.',
      },
      {
        decision: 'Workspace Persistence & Scenarios',
        chosenOption: 'URL-sharable and local-scenario state serialization with printable blueprints',
        rejectedAlternative: 'Mandatory account login before trying the wizard',
        rationale:
          'Data architects evaluating F2–F2048 tiers need immediate access to the sizing calculator without onboarding friction; saved scenarios remain portable.',
      },
      {
        decision: 'Storage vs. Compute Separation',
        chosenOption: 'Explicit separation of OneLake storage GB/month from Spark/Warehouse CU-seconds',
        rejectedAlternative: 'Blended single-line-item cost estimate',
        rationale:
          'OneLake storage scales linearly at low cost while interactive DirectLake and Spark bursts drive throttling; separating them prevents misleading budget forecasts.',
      },
    ],
    verificationIntro:
      'All F-SKU tiers, smoothing windows, and architectural patterns are cross-checked against public Microsoft Fabric documentation and real-world workspace governance constraints.',
    verificationSteps: [
      {
        check: 'F-SKU Tier & CU Limit Parity',
        method: 'Cross-referenced all 11 F-SKU tiers (F2 through F2048) against official Microsoft Fabric capacity tables.',
        scopeBoundary: 'Regional currency rates and Enterprise Agreement (EA) discounts vary by tenant and are surfaced as configurable inputs.',
      },
      {
        check: 'DirectLake Guardrail Validation',
        method: 'Verified row-group, column-count, and fallback rules encoded in the architecture planner.',
        scopeBoundary: 'Actual fallback behavior depends on live tenant semantic model complexity and must be profiled in DAX Studio.',
      },
      {
        check: 'Route & Interactive State Testing',
        method: 'Inspected live production routes (/workspace, /wizard, /cost-calculator, /architecture/planner) for deterministic calculation updates.',
        scopeBoundary: 'Represents an independent planning tool, not an official Microsoft billing calculator.',
      },
    ],
    failureModes: [
      'Under-sizing background Spark/Dataflow Gen2 bursts that share the same F-SKU capacity as morning executive Power BI refreshes.',
      'Treating DirectLake as zero-maintenance without scheduling Delta OPTIMIZE/VACUUM jobs to prevent small-file fragmentation.',
      'Placing development, testing, and production workloads inside a single unthrottled capacity.',
    ],
    relatedLinks: [
      { href: '/services/fabric-architecture', label: 'Microsoft Fabric Architecture Service', context: 'Implementation and F-SKU governance', note: 'OneLake, DirectLake, and CU FinOps.' },
      { href: '/knowledge/microsoft-fabric', label: 'Microsoft Fabric Knowledge Hub', note: 'Technical reference on capacity smoothing and Delta tables.' },
      { href: '/knowledge/data-engineering', label: 'Data Engineering & Medallion Patterns', note: 'Bronze/Silver/Gold lakehouse design.' },
      { href: '/trust', label: 'Verification & Evidence Standards', note: 'How portfolio claims and boundaries are documented.' },
    ] as { href: string; label: string; note: string }[],
  },
  'excel-dashboard-generator': {
    tradeoffIntro:
      'Generating downloadable, macro-free `.xlsx` executive workbooks in a web studio required strict choices around XML spreadsheet construction, formula compatibility, and browser memory.',
    tradeoffs: [
      {
        decision: 'Workbook Generation Format',
        chosenOption: 'Pure OpenXML `.xlsx` generation with native Excel formulas (SUMIFS, XLOOKUP)',
        rejectedAlternative: 'VBA macro-enabled `.xlsm` templates',
        rationale:
          'Enterprise IT policies routinely block `.xlsm` attachments and macros; native OpenXML formulas run safely in Excel 2016–365 and Excel for the Web.',
      },
      {
        decision: 'Data Ingestion Boundary',
        chosenOption: 'Client-side CSV/XLSX parsing with schema mapping preview before export',
        rejectedAlternative: 'Uploading sensitive corporate spreadsheets to a persistent server database',
        rationale:
          'Keeping spreadsheet parsing local in the browser protects confidential financial figures and avoids unnecessary server storage liability.',
      },
      {
        decision: 'Template Standardization',
        chosenOption: '32 structured domain templates with fixed named ranges and slicer anchor cells',
        rejectedAlternative: 'Free-form canvas drag-and-drop layout builder',
        rationale:
          'Structured templates guarantee that generated KPI cards, pivot caches, and print areas align cleanly when opened in desktop Microsoft Excel.',
      },
    ],
    verificationIntro:
      'Every template and exported workbook is validated for formula syntax, cross-version Excel compatibility, and synthetic dataset consistency.',
    verificationSteps: [
      {
        check: 'Zero-Macro Security Hygiene',
        method: 'Verified exported `.xlsx` archives contain no `vbaProject.bin` payloads or external workbook links.',
        scopeBoundary: 'Complex custom user workflows requiring event-driven VBA remain outside this tool’s scope.',
      },
      {
        check: 'Formula & Slicer Recalculation',
        method: 'Tested generated workbooks in Microsoft Excel 365 to confirm `SUMIFS` and slicer cell bindings recalculate cleanly.',
        scopeBoundary: 'Built-in studio previews use synthetic enterprise datasets for demonstration.',
      },
      {
        check: 'Schema Mapping Edge Cases',
        method: 'Tested CSV imports with missing numeric cells, mixed date formats, and currency symbols.',
        scopeBoundary: 'Heavily nested multi-header ERP exports still require unpivoting prior to import.',
      },
    ],
    failureModes: [
      'Importing text-formatted currency columns that cause `SUMIFS` formulas to evaluate to zero until coerced to numeric types.',
      'Overwriting formula anchor cells (such as slicer dropdowns) when users paste raw values directly over dashboard sheets.',
      'Mixing transaction-level rows with pre-aggregated subtotal rows in the same source sheet.',
    ],
    relatedLinks: [
      { href: '/dashboards', label: 'Downloadable Excel Dashboard Gallery', note: 'Inspect 12+ multi-sheet .xlsx workbooks.' },
      { href: '/knowledge/excel', label: 'Advanced Excel & MIS Reference', note: 'SUMIFS, XLOOKUP, and dynamic array patterns.' },
      { href: '/services/dashboards', label: 'Custom Dashboard Development', note: 'Tailored Excel and Power BI reporting builds.' },
      { href: '/research/weighted-kpi-aggregation', label: 'Weighted KPI Aggregation Research', note: 'Avoiding ratio distortion in summary tables.' },
    ],
  },
  'enterprise-n8n-intelligence-automation': {
    tradeoffIntro:
      'Designing an open-source n8n intelligence automation suite meant choosing reliability, testability, and schema discipline over fragile "no-code" shortcuts.',
    tradeoffs: [
      {
        decision: 'Workflow Orchestration Granularity',
        chosenOption: '8 modular, single-responsibility workflows linked via sub-workflow execution',
        rejectedAlternative: 'One monolithic 80-node canvas handling ingestion, enrichment, and alerting',
        rationale:
          'Modular workflows isolate failures, simplify Git code reviews, and allow independent retry policies per external API.',
      },
      {
        decision: 'Deduplication & Idempotency',
        chosenOption: 'Deterministic composite hash keys checked before warehouse/target writes',
        rejectedAlternative: 'Assuming webhook triggers fire exactly once',
        rationale:
          'Upstream SaaS webhooks routinely retry on transient timeouts; idempotent writes prevent duplicate ledger entries and double alerts.',
      },
      {
        decision: 'AI Enrichment Guardrails',
        chosenOption: 'Strict JSON schema parsing and deterministic fallback routing after LLM nodes',
        rejectedAlternative: 'Passing raw unstructured LLM text directly into SQL or Slack payloads',
        rationale:
          'Unvalidated model output breaks downstream parsers; schema enforcement routes low-confidence or malformed payloads to quarantine.',
      },
    ],
    verificationIntro:
      'Repository claims are backed by documented workflow JSON definitions, automated test suites, and explicitly scoped local throughput benchmarks.',
    verificationSteps: [
      {
        check: 'Workflow Catalog & Node Inspection',
        method: 'Audited all 8 workflow JSON files and `WORKFLOW_CATALOG.md` to confirm implemented triggers, branches, and error handlers.',
        scopeBoundary: 'Architecture diagram reflects actual repository nodes rather than a live production n8n instance.',
      },
      {
        check: 'Automated Test Suite Verification',
        method: 'Reviewed the 51 repository-reported unit and integration tests covering payload validation and transformation logic.',
        scopeBoundary: 'Tests were documented in the repository; external third-party SaaS credentials are mocked.',
      },
      {
        check: 'Local Throughput Benchmark Context',
        method: 'Reviewed `PERFORMANCE.md` reporting 1,792 rows/s on local ingestion benchmarks.',
        scopeBoundary: 'Local benchmark figures exclude external cloud API rate limits and network latency.',
      },
    ],
    failureModes: [
      'Silent partial failures when paginated API endpoints return HTTP 200 with truncated result arrays.',
      'API 429 rate-limit cascades when parallel split-in-batches nodes lack exponential backoff.',
      'Credential expiration or schema drift in upstream webhook payloads breaking unguarded property lookups.',
    ],
    relatedLinks: [
      { href: '/services/automation', label: 'Business Process Automation Service', note: 'Production n8n, Python, and API workflows.' },
      { href: '/knowledge/automation', label: 'Automation Architecture Patterns', note: 'Idempotency, retries, and dead-letter queues.' },
      { href: '/knowledge/rfc/001-prompt-hardening', label: 'RFC-001: Prompt Hardening', note: 'Structured output and injection guards.' },
      { href: '/knowledge/rfc/002-execution-chains', label: 'RFC-002: Execution Chains', note: 'Deterministic multi-step orchestration.' },
    ],
  },
  'enterprise-global-business-analytics-3m': {
    tradeoffIntro:
      'Modeling 3,000,000 commercial transactions across 50 markets required balancing granular transaction auditability against sub-second browser and BI responsiveness.',
    tradeoffs: [
      {
        decision: 'Aggregation & Storage Architecture',
        chosenOption: 'DuckDB columnar pre-aggregation feeding compact dimensional slices plus a 1,000-row audited ledger sample',
        rejectedAlternative: 'Streaming 1.3 GB of raw CSV/JSON directly into the browser client',
        rationale:
          'Shipping raw 3M-row payloads over HTTP crashes mobile browsers; columnar aggregation preserves exact slice totals while keeping client latency under 100ms.',
      },
      {
        decision: 'Currency Normalization',
        chosenOption: 'Base USD ledger amounts paired with deterministic FX parity multipliers (USD, EUR, INR)',
        rejectedAlternative: 'Mixing unnormalized local currencies inside a single SUM(revenue) measure',
        rationale:
          'Aggregating across 50 sovereign markets without a base-currency grain produces mathematically meaningless GMV totals.',
      },
      {
        decision: 'Margin & AOV Calculation Grain',
        chosenOption: 'Ratio-of-sums (`SUM(profit) / SUM(gmv)`) evaluated dynamically at filter context',
        rejectedAlternative: 'Pre-averaging row-level margin percentages across markets',
        rationale:
          'Weighted ratio aggregation ensures high-volume enterprise orders carry accurate weight in continental and category margin rollups.',
      },
    ],
    verificationIntro:
      'Data integrity is verified through SQL reconciliation checks comparing raw 3M-row DuckDB aggregations against dashboard slice outputs.',
    verificationSteps: [
      {
        check: '12-Point SQL Reconciliation Suite',
        method: 'Verified total GMV ($18.72B), Net Profit ($6.55B), order counts (3,000,000), and continental subtotals across SQL scripts.',
        scopeBoundary: 'Dataset is synthetic commercial data generated to test multi-million-row modeling patterns.',
      },
      {
        check: 'Cross-Filter Additive Consistency',
        method: 'Checked that filtering by Year × Continent × Category sums cleanly back to the unfiltered grand total.',
        scopeBoundary: 'UI mockups in the repository represent Power BI design targets alongside the live DuckDB web cockpit.',
      },
      {
        check: 'Payment Settlement Integrity',
        method: 'Validated payment status buckets (96.01% success vs. failed/pending) sum to 100% of transaction volume.',
        scopeBoundary: 'FX rates and settlement rates reflect modeled benchmark parameters, not live processor telemetry.',
      },
    ],
    failureModes: [
      'Double-counting GMV when joining order-header tables to multi-line shipment or payment-attempt tables without deduplication.',
      'Skewed Average Order Value (AOV) caused by unweighted averaging of daily summaries instead of dividing total GMV by distinct order count.',
      'Browser memory exhaustion when rendering unpaginated 10,000+ row transaction tables in the DOM.',
    ],
    relatedLinks: [
      { href: '/dashboards/world-business', label: 'Open Live 3M World Business Dashboard', note: 'Inspect the interactive DuckDB-backed cockpit.' },
      { href: '/knowledge/sql', label: 'SQL & Columnar Aggregation Guide', note: 'Window functions, CTEs, and query optimization.' },
      { href: '/research/weighted-kpi-aggregation', label: 'Weighted KPI Aggregation Research', note: 'Mathematical proof for ratio-of-sums.' },
      { href: '/services/database-optimization', label: 'SQL & Database Optimization Service', note: 'Execution plan tuning and indexing.' },
    ],
  },
  'enterprise-power-bi-dashboard': {
    tradeoffIntro:
      'Authoring a 66-measure Power BI semantic model over 178,200 orders required disciplined star-schema modeling to avoid DAX context ambiguity and visual lag.',
    tradeoffs: [
      {
        decision: 'Relationship Directionality',
        chosenOption: 'Strict single-direction one-to-many star schema with bridge/inactive dates via `USERELATIONSHIP`',
        rejectedAlternative: 'Bidirectional cross-filtering enabled across all dimension tables',
        rationale:
          'Bidirectional filters introduce ambiguous filter paths and degrade VertiPaq engine performance; explicit `USERELATIONSHIP` keeps intent unambiguous.',
      },
      {
        decision: 'Time Intelligence Implementation',
        chosenOption: 'Dedicated marked Date dimension supporting MTD, LMTD, YoY, and rolling 90-day windows',
        rejectedAlternative: 'Auto Date/Time hidden local date tables per date column',
        rationale:
          'Disabling Auto Date/Time cuts model memory footprint and ensures consistent fiscal calendar alignment across all 9 report pages.',
      },
      {
        decision: 'Measure Modularity',
        chosenOption: 'Base additive measures composed into ratio and variance measures',
        rejectedAlternative: 'Repeating `SUMX` table scans inside every KPI card',
        rationale:
          'Reusable base measures simplify auditing in the DAX validation matrix and maximize formula-engine caching.',
      },
    ],
    verificationIntro:
      'Every measure in the repository is cataloged in `dax-validation-matrix.md` and paired with explicit scope notes distinguishing design references from live tenant telemetry.',
    verificationSteps: [
      {
        check: 'DAX Validation Matrix Audit',
        method: 'Reviewed all 66 documented DAX measures for `DIVIDE()` zero-guards, filter context safety, and time-intelligence boundaries.',
        scopeBoundary: 'Gallery assets are documented design mockups using 178,200 synthetic retail orders.',
      },
      {
        check: 'Forecast Scenario Framing',
        method: 'Verified that forecast visuals are labeled as deterministic scenario projections rather than statistical confidence intervals.',
        scopeBoundary: 'Requires live historical seasonality calibration before production financial planning.',
      },
      {
        check: 'Grain & Cardinality Review',
        method: 'Confirmed order-line fact grain aligns cleanly with customer, product, and geography dimensions.',
        scopeBoundary: 'Row-Level Security (RLS) roles are specified as patterns and must be bound to tenant Entra ID groups.',
      },
    ],
    failureModes: [
      'Partial-month YoY distortion when comparing a mid-month MTD total against a full prior-year month without `SAMEPERIODLASTYEAR` day-bounding.',
      'Blank or `Infinity` KPI cards when `DIVIDE(numerator, denominator, 0)` is omitted on sparse category slices.',
      'Slow matrix visuals caused by high-cardinality `DISTINCTCOUNT` nested inside `FILTER(ALL(...))` iterators.',
    ],
    relatedLinks: [
      { href: '/knowledge/dax', label: 'DAX Engineering Reference', note: 'Filter context, CALCULATE, and time intelligence.' },
      { href: '/knowledge/power-bi', label: 'Power BI Semantic Model Patterns', note: 'Star schema and VertiPaq optimization.' },
      { href: '/services/dashboards', label: 'Custom Power BI Development', note: 'Production semantic models and RLS.' },
      { href: '/labs/weighted-kpi', label: 'Weighted KPI Lab', note: 'Interactive testbed for ratio-of-sums vs. naive averages.' },
    ],
  },
  'quick-world-logistics': {
    tradeoffIntro:
      'Building a logistics operator’s public web presence alongside internal shipment-tracking and staff reporting tools required clean isolation between public SEO pages and authenticated operational workflows.',
    tradeoffs: [
      {
        decision: 'Public Portal vs. Staff Operations Separation',
        chosenOption: 'Unified Next.js platform with strict route-level auth boundaries separating public marketing from staff reporting',
        rejectedAlternative: 'Two disconnected legacy stacks with duplicated branding and manual CSV exports',
        rationale:
          'Sharing design tokens and domain types reduces maintenance overhead while server-side session checks keep operational data strictly private.',
      },
      {
        decision: 'Shipment Status & MIS Reporting',
        chosenOption: 'Structured milestone states with timestamped audit logs for staff operational reports',
        rejectedAlternative: 'Free-text status fields updated ad hoc in spreadsheets',
        rationale:
          'Standardized milestone enums enable accurate SLA exception reporting and eliminate ambiguous handoff states.',
      },
      {
        decision: 'Public Performance & SEO',
        chosenOption: 'Server-rendered service and lane pages with lightweight assets',
        rejectedAlternative: 'Heavy client-side SPA delaying first contentful paint for B2B buyers',
        rationale:
          'Logistics procurement teams often check carrier credibility on mobile networks; fast SSR ensures immediate legibility.',
      },
    ],
    verificationIntro:
      'Scope and verification distinguish clearly between the live public website, repository commit history, and demo-data staff reporting screens.',
    verificationSteps: [
      {
        check: 'Public Site & Commit Verification',
        method: 'Verified live public routes and repository README / commit history (`3ff9f16`) on 4 December 2026.',
        scopeBoundary: 'Internal staff reporting screenshots use demonstration data; final client sign-off on operational modules is tracked separately.',
      },
      {
        check: 'Auth & Operational Data Isolation',
        method: 'Confirmed public routes expose zero internal shipment PII or staff operational tables.',
        scopeBoundary: 'Production operational metrics remain private to the client organization.',
      },
      {
        check: 'Responsive & Form Validation Checks',
        method: 'Tested quote/contact intake forms and mobile navigation across standard viewport breakpoints.',
        scopeBoundary: 'Ongoing client engagement continues to iterate on internal workflow features.',
      },
    ],
    failureModes: [
      'Exposure of internal tracking endpoints or unpaginated shipment lists if role guards are only enforced in client UI.',
      'Inconsistent transit-time SLA reporting when timezone offsets between origin and destination hubs are not normalized to UTC.',
      'Broken quote-intake leads when SMTP/notification failures block database persistence.',
    ],
    relatedLinks: [
      { href: '/services/web-solutions', label: 'Enterprise Web Solutions Service', note: 'Next.js full-stack portals and auth boundaries.' },
      { href: '/knowledge/full-stack-engineering', label: 'Full-Stack Engineering Guide', note: 'Server components, validation, and security.' },
      { href: '/trust/security', label: 'Security & Data Handling', note: 'Access control and intake form protection.' },
      { href: '/contact', label: 'Discuss a Custom Operations Portal', note: 'Scope your public site and internal tools.' },
    ],
  },
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return flagshipProjects.map(project => ({ slug: project.flagship!.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = flagshipProjects.find(item => item.flagship!.slug === slug);
  if (!project) return {};
  const title = `${project.title} | Datta Sable`;
  const url = `https://dattasable.com/portfolio/${slug}`;
  return { title: { absolute: title }, description: project.desc, alternates: { canonical: url }, openGraph: { title, description: project.desc, url, type: 'article', images: [{ url: `https://dattasable.com${project.image}`, alt: project.flagship!.gallery[0].alt }] }, twitter: { card: 'summary_large_image', title, description: project.desc, images: [`https://dattasable.com${project.image}`] } };
}
export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = flagshipProjects.find(item => item.flagship!.slug === slug);
  if (!project) notFound();
  const detail = project.flagship!;
  const enrichment = CASE_STUDY_DEPTH[slug];
  const url = `https://dattasable.com/portfolio/${slug}`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CreativeWork', '@id': `${url}#project`, name: project.title, description: project.desc, url, image: `https://dattasable.com${project.image}`, author: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com' }, keywords: project.tools.join(', '), isBasedOn: detail.sources.map(source => source.url) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dattasable.com' }, { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://dattasable.com/portfolio' }, { '@type': 'ListItem', position: 3, name: project.title, item: url }] },
  ] };
  return <div data-typography-reference><Navbar /><main className={styles.casePage}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/portfolio">Portfolio</Link><span>/</span><span>{project.category}</span></nav>
    <header className={styles.caseHeader}><span className={styles.eyebrow}>ENGINEERING CASE STUDY / {String(detail.order).padStart(2, '0')}</span><h1>{project.title}</h1><p>{project.desc}</p><div className={styles.caseStatus}>{project.statusBadge} · Evidence reviewed {detail.verifiedAt}</div><div className={styles.actions}><a className={styles.primary} href={project.live || project.github} target="_blank" rel="noopener noreferrer">{detail.cta}<ArrowUpRight size={14} /></a>{project.live && project.github && <a className={styles.secondary} href={project.github} target="_blank" rel="noopener noreferrer">View Source Code <ArrowUpRight size={14} /></a>}{detail.release && <a className={styles.secondary} href={detail.release} target="_blank" rel="noopener noreferrer">View v1.0.0 Release <ArrowUpRight size={14} /></a>}</div></header>
    <nav className={styles.caseNav} aria-label="Case study sections"><a href="#challenge">The challenge</a><a href="#approach">The approach</a><a href="#evidence">The evidence</a><a href="#scope">Scope & limitations</a></nav>
    <dl className={styles.caseBrief}><div><dt>Project context</dt><dd>{project.client}</dd></div><div><dt>Role & engagement</dt><dd>{detail.engagement?.role || 'Independent developer · Engineering portfolio'}</dd></div><div><dt>Current stage</dt><dd>{detail.engagement?.stage || project.statusBadge}</dd></div></dl>
    <section className={styles.caseSection}><h2>Project overview</h2><p>{project.client}. {project.desc} The scope is documented below so reviewers can distinguish delivered capabilities from design targets.</p></section>
    <section id="challenge" className={styles.caseSection}><h2>The engineering challenge</h2><p>{project.problem}</p></section>
    <section id="approach" className={styles.caseSection}><h2>Solution architecture</h2><p>{project.solution}</p><div className={styles.architecture}>{detail.architecture.map((step,index) => <div key={step}><small>0{index+1} / ARCHITECTURE</small><p>{step}</p></div>)}</div></section>
    <section className={styles.caseSection}><h2>Implementation</h2><ul>{detail.implementation.map(item => <li key={item}>{item}</li>)}</ul></section>
    {detail.premiumCards && detail.premiumCards.length > 0 && (
      <section className={styles.caseSection}>
        <span className={styles.eyebrow}>PLATFORM ARCHITECTURE &amp; DELIVERED MODULES</span>
        <h2>Core engineering capabilities</h2>
        <div className={styles.premiumGrid}>
          {detail.premiumCards.map((card) => (
            <article key={card.title} className={styles.premiumCard}>
              <div className={styles.premiumCardTop}>
                <span className={styles.premiumIndex}>{card.badge}</span>
                <span className={styles.premiumPill}>{card.pill}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
              <ul className={styles.premiumSpecs}>
                {card.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    )}
    {detail.deepDive?.map(sec => (
      <section key={sec.heading} className={styles.caseSection}>
        <h2>{sec.heading}</h2>
        {sec.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
      </section>
    ))}
    <section className={styles.caseSection}><h2>Visual gallery</h2><p>Each asset is classified and linked to its source. Design references are not presented as completed application screens.</p><div className={styles.caseGallery}>{detail.gallery.map((item,index) => <figure key={item.src}><WorkImage src={item.src} alt={item.alt} sizes={index === 0 ? '(max-width: 1120px) 100vw, 1064px' : '(max-width: 650px) 100vw, 520px'} /><figcaption><strong>{item.classification}</strong>{item.alt}<br /><a href={item.source} target="_blank" rel="noopener noreferrer">View original source ↗</a></figcaption></figure>)}</div></section>
    <section className={styles.caseSection} aria-labelledby="implementation-flow-heading"><h2 id="implementation-flow-heading">Follow the implementation</h2><p>A simplified reading map derived from the documented architecture. Review the source links below for implementation details and limitations.</p><ol className={planningStyles.flow}>{detail.architecture.map((step, index) => <li key={step}><span>STEP {String(index + 1).padStart(2, '0')}</span><strong>{['Inputs & entry point', 'Processing & controls', 'Delivery & use'][index] || 'Implementation detail'}</strong><p>{step}</p></li>)}</ol><p><Link href="/project-planner" className={planningStyles.link}>Plan a similar project with your own goals and constraints →</Link></p></section>
    <section id="evidence" className={styles.caseSection}><h2>Technical evidence</h2><p>{project.impact}</p><div className={styles.evidence}>{detail.evidence.map(item => <a key={item.label} href={item.source} target="_blank" rel="noopener noreferrer"><strong>{item.value}</strong><span>{item.label} ↗</span></a>)}</div><p>{detail.engagement?.proof || `Reviewed from public interfaces and repository documentation on ${detail.verifiedAt}. Upstream tests and benchmarks were not rerun as part of this website implementation.`}</p></section>
    <section id="scope" className={`${styles.caseSection} ${styles.limitation}`}><h2>Limitations &amp; scope</h2><ul>{detail.limitations.map(item => <li key={item}>{item}</li>)}</ul></section>
    {enrichment && (
      <>
        <section className={styles.caseSection}>
          <span className={styles.eyebrow}>ENGINEERING DECISIONS</span>
          <h2>Architectural trade-offs &amp; design rationale</h2>
          <p>{enrichment.tradeoffIntro}</p>
          <div className={styles.premiumGrid}>
            {enrichment.tradeoffs.map((item) => (
              <article key={item.decision} className={styles.premiumCard}>
                <div className={styles.premiumCardTop}>
                  <span className={styles.premiumIndex}>TRADE-OFF</span>
                  <span className={styles.premiumPill}>SELECTED</span>
                </div>
                <h3>{item.decision}</h3>
                <p><strong>Chosen:</strong> {item.chosenOption}</p>
                <p><strong>Alternative rejected:</strong> {item.rejectedAlternative}</p>
                <p>{item.rationale}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.caseSection}>
          <span className={styles.eyebrow}>AUDIT &amp; REPRODUCIBILITY</span>
          <h2>Verification methodology &amp; failure-mode controls</h2>
          <p>{enrichment.verificationIntro}</p>
          <div className={styles.architecture}>
            {enrichment.verificationSteps.map((step, idx) => (
              <div key={step.check}>
                <small>0{idx + 1} / VERIFICATION</small>
                <p><strong>{step.check}:</strong> {step.method} <em>Scope boundary:</em> {step.scopeBoundary}</p>
              </div>
            ))}
          </div>
          <h3>Operational failure modes mitigated</h3>
          <ul>
            {enrichment.failureModes.map((mode) => (
              <li key={mode}>{mode}</li>
            ))}
          </ul>
        </section>

        <section className={styles.caseSection}>
          <span className={styles.eyebrow}>CONNECTED ARCHITECTURE</span>
          <h2>Related knowledge guides &amp; services</h2>
          <div className={styles.premiumGrid}>
            {enrichment.relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className={styles.premiumCard} style={{ textDecoration: 'none' }}>
                <div className={styles.premiumCardTop}>
                  <span className={styles.premiumIndex}>INTERNAL GUIDE</span>
                  <span className={styles.premiumPill}>READ ↗</span>
                </div>
                <h3>{link.label}</h3>
                <p>{link.note}</p>
              </Link>
            ))}
          </div>
        </section>
      </>
    )}
    <section className={styles.caseSection}>
      <span className={styles.eyebrow}>OPERATIONAL CONTINUITY</span>
      <h2>Post-Delivery Operational Handoff &amp; Regression Verification</h2>
      <p>
        Shipping a {project.category} system is only half the lifecycle; sustaining accuracy after launch depends on clean ownership transfer, explicit environment boundaries, and repeatable regression checks whenever upstream schemas or business rules evolve.
      </p>
      <div className={styles.premiumGrid}>
        <article className={styles.premiumCard}>
          <div className={styles.premiumCardTop}>
            <span className={styles.premiumIndex}>HANDOFF</span>
            <span className={styles.premiumPill}>RUNBOOK</span>
          </div>
          <h3>Operational Handoff &amp; Ownership Boundaries</h3>
          <p>
            Every engagement concludes with a structured operational runbook documenting data-source credentials, refresh schedules, role-based access boundaries, and failure-escalation paths. Rather than leaving critical logic locked inside undocumented personal workspaces, semantic definitions, SQL transformations, and workflow JSONs are organized in versioned repositories with clear owner sign-off.
          </p>
          <p>
            Where client-specific telemetry remains private, demonstration environments use synthetic datasets clearly separated from production systems in accordance with our{' '}
            <Link href="/trust" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Trust &amp; Evidence Standards</Link>.
          </p>
        </article>

        <article className={styles.premiumCard}>
          <div className={styles.premiumCardTop}>
            <span className={styles.premiumIndex}>REGRESSION</span>
            <span className={styles.premiumPill}>VERIFICATION</span>
          </div>
          <h3>Regression Verification &amp; Drift Monitoring</h3>
          <p>
            Before any post-launch schema update, measure refactor, or dependency upgrade is promoted, outputs are verified against baseline control totals—checking row-count parity, weighted ratio consistency, null-rate thresholds, and route/build health. This prevents silent metric drift when new product categories, currencies, or API fields appear upstream.
          </p>
          <p>
            Explore the underlying validation methodology in our{' '}
            <Link href="/knowledge/data-quality" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Data Quality &amp; Reconciliation Guide</Link>,{' '}
            <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Weighted KPI Research</Link>, or{' '}
            <Link href="/services" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Engineering Services</Link>.
          </p>
        </article>
      </div>
    </section>

    <section className={styles.caseSection}><h2>Technology stack</h2><ul className={styles.tags}>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></section>
    <section className={styles.caseSection}><h2>Explore the evidence &amp; next steps</h2><ul className={styles.sourceList}>{detail.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></li>)}</ul><div className={styles.actions}><Link className={styles.primary} href={`/contact?project=${encodeURIComponent(project.category === 'Microsoft Fabric' ? 'Microsoft Fabric' : project.category === 'Web Applications' ? 'Custom Business Application' : 'Technical Consulting')}` }>Discuss a similar project <ArrowUpRight size={14} /></Link><Link className={styles.secondary} href="/portfolio#selected-work">Back to selected work</Link></div></section>
  </main><Footer /></div>;
}
