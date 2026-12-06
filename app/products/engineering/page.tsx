import Image from 'next/image';
import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import { productEvidence } from '@/lib/product-evidence';
export const metadata = engineeringMetadata('Engineering product ecosystem', 'Dated product evidence, architecture context, screenshots and known limitations.', '/products/engineering');
export default function Products() {
return <EngineeringPage eyebrow="Products / Engineering" title="Tools built around real engineering questions." description="Public observations are dated. A displayed version does not establish release maturity, and publisher privacy statements are distinguished from independent verification.">
  <div className="engineering-grid">{productEvidence.map(p => <article id={p.slug} key={p.slug}><Image src={p.image} alt={p.name + ' application screen captured ' + p.screenshotDate} width={1200} height={760} sizes="(max-width: 700px) 90vw, 45vw" style={{width:'100%',height:'auto'}} /><h2>{p.name}</h2><p>{p.description}</p><dl><dt>Public version</dt><dd>{p.version}</dd><dt>Maturity</dt><dd>{p.maturity}</dd><dt>Release date</dt><dd>{p.releaseDate || 'Not verified'}</dd><dt>License</dt><dd>{p.license}</dd><dt>Technology</dt><dd>{p.technology}</dd><dt>Evidence date</dt><dd><time dateTime={p.checkedAt}>{p.checkedAt}</time> · screenshot {p.screenshotDate}</dd></dl><h3>Observed capabilities</h3><ul>{p.capabilities.map(c=><li key={c}>{c}</li>)}</ul><h3>Data handling and limitations</h3><p>{p.privacy}</p><p>{p.limitation}</p><p><a href={p.live} target="_blank" rel="noopener noreferrer">Open application</a> · <Link href={p.caseStudy}>Architecture and case study</Link>{p.repository && <> · <a href={p.repository} target="_blank" rel="noopener noreferrer">Repository and license</a></>}{p.documentation && <> · <a href={p.documentation} target="_blank" rel="noopener noreferrer">Documentation</a></>}</p>{!p.documentation && <p>Current standalone documentation and repository links are unavailable.</p>}</article>)}</div>

  <section>
    <h2>DataVerity: verification unavailable</h2>
    <p>The product owner identifies DataVerity as part of this ecosystem. Public text retrieval failed and the browser returned HTTP 403 on 6 December 2026. Capabilities, version, maturity, release date, license, repository, current screenshots and privacy behavior remain unverified. No feature or stable-release claim is made.</p>
    <a href="https://dataverity.dattasable.com/" target="_blank" rel="noopener noreferrer">Review DataVerity at the product site</a>
  </section>

  <section>
    <h2>Architecture Comparison Across the Engineering Ecosystem</h2>
    <p>Engineering utilities in this ecosystem are intentionally scoped to narrow, inspectable problems rather than monolithic SaaS suites. Each tool separates presentation, computation, and storage so teams can adopt a single utility without migrating their existing warehouse or identity provider.</p>
    <h3>Runtime and Data-Boundary Comparison</h3>
    <ul>
      <li><strong>Browser-Native Local Execution (OpenMIS / Excel Dashboard Studio):</strong> Spreadsheet parsing, statistical profiling (Q1/Q3/IQR outlier checks), and chart rendering execute inside client-side Web Workers. No workbook bytes are transmitted to an API server, making the workflow suitable for preliminary inspection of sensitive finance, HR, and logistics extracts where cloud BI uploads are restricted.</li>
      <li><strong>Stateless Client Compilation (Mermaid Forge):</strong> Diagram definitions are compiled directly to SVG in the browser DOM using strict security settings and HTML-label sanitization. Persistence is confined to browser storage so architecture drafts remain on the practitioner&apos;s machine.</li>
      <li><strong>Reference &amp; Simulation Sandboxes (Fabric Master &amp; Weighted KPI Lab):</strong> Designed for architectural validation rather than production ETL hosting. Teams use <Link href="/labs/weighted-kpi">the Weighted KPI Lab</Link> and <Link href="/research/weighted-kpi-aggregation">supporting aggregation research</Link> to verify ratio behavior before writing DAX or SQL measures in production Lakehouses.</li>
      <li><strong>Digital Resource Store (<Link href="/products">dattasable.com/products</Link>):</strong> Separate commercial delivery pipeline for downloadable PBIX, SQL, Python, and study packages, backed by authenticated account entitlements rather than browser-only state.</li>
    </ul>
    <h3>Why We Separate Publisher Claims from Verified Observations</h3>
    <p>In enterprise software evaluation, marketing pages routinely conflate planned roadmap items with shipped capabilities, or cite generic compliance acronyms without specifying what actually executes locally versus remotely. On this page, every product card records a dated observation timestamp, the exact screenshot capture date, the visible version string, and explicit unknowns—such as unavailable documentation or unverified endpoints. When a live endpoint returns an HTTP error or blocks automated inspection (as documented for DataVerity above), that gap is reported verbatim rather than filled with assumptions.</p>
  </section>

  <section>
    <h2>Local-First Privacy and Independent Verification Protocol</h2>
    <p>Practitioners evaluating browser-based analytics tools should never rely solely on a privacy policy paragraph. Because local-first tools execute inside your own browser runtime, you can verify their network and storage boundaries directly in under two minutes:</p>
    <ol>
      <li><strong>Inspect Network Payloads:</strong> Open browser Developer Tools (F12), switch to the Network tab, enable &ldquo;Preserve log&rdquo;, and load a synthetic CSV or XLSX file into <Link href="/tools/open-mis">Nexdial OpenMIS</Link>. Confirm that zero XHR or Fetch requests carry file bytes, column headers, or row aggregates to external hosts.</li>
      <li><strong>Test Air-Gapped / Offline Execution:</strong> After loading the application bundle, toggle &ldquo;Offline&rdquo; in the DevTools Network panel and re-run profiling and chart generation. Client-side Web Worker tools continue operating without network connectivity.</li>
      <li><strong>Audit Export Sanitization:</strong> When exporting derived CSVs from any reporting utility, inspect cells beginning with <code>=</code>, <code>+</code>, <code>-</code>, or <code>@</code> to confirm Dynamic Data Exchange (DDE) neutralization is active before opening the file in Microsoft Excel.</li>
      <li><strong>Review Source &amp; License Terms:</strong> Where an open-source repository is linked (for example, MIT-licensed components), inspect <code>package.json</code> dependencies and build scripts directly rather than trusting compiled bundle claims.</li>
    </ol>
    <p>For broader platform security practices, session handling, and disclosure procedures across dattasable.com, review our <Link href="/trust/security">security documentation</Link> and <Link href="/trust">trust center</Link>.</p>
  </section>

  <section>
    <h2>Practical Integration Workflows for BI and Data Engineering Teams</h2>
    <p>These tools are most effective when combined with disciplined warehouse modeling and documented engineering standards:</p>
    <ul>
      <li><strong>Rapid Discovery Before Power BI Modeling:</strong> Before spending hours writing Power Query M transformations for an unfamiliar operational export, profile the raw workbook locally in <Link href="/tools/open-mis">OpenMIS</Link> to identify mixed date formats, skewed outliers, and candidate dimension keys. Then apply our <Link href="/knowledge/power-query">Power Query</Link> and <Link href="/knowledge/data-quality">data quality standards</Link> when building the repeatable pipeline.</li>
      <li><strong>Version-Controlled Architecture Reviews:</strong> Draft system boundaries, Medallion Lakehouse flows, and API sequence diagrams in <Link href="/tools/mermaid-forge">Mermaid Forge</Link>, commit the plain-text definitions alongside your SQL or Terraform code, and review diffs in pull requests rather than maintaining stale binary PNGs.</li>
      <li><strong>KPI &amp; Capacity Modeling:</strong> Validate weighted versus unweighted metric rollups in <Link href="/labs/weighted-kpi">the Weighted KPI Lab</Link>, then model manual reporting hours and automation payback transparently using the <Link href="/tools/bi-roi-calculator">BI ROI Calculator</Link> before requesting engineering budget.</li>
      <li><strong>From Prototype to Production:</strong> When a local prototype proves valuable and needs automated scheduled refreshes, Row-Level Security (RLS), and Fabric Lakehouse storage, explore our <Link href="/services">consulting services</Link>, <Link href="/portfolio">case study portfolio</Link>, and <Link href="/knowledge/standards">engineering standards</Link>.</li>
    </ul>
  </section>

  <section>
    <h2>Evaluating Tool Fit: Local Browser Utilities vs. Governed Warehouses</h2>
    <p>Choosing the right layer for a reporting problem prevents both over-engineering and spreadsheet sprawl. Use the decision criteria below when deciding whether a task belongs in a local browser utility or a scheduled cloud platform:</p>
    <ul>
      <li><strong>Keep Work in Local-First Tools When:</strong> You are inspecting an ad-hoc CSV or Excel export under strict confidentiality, validating column distributions and IQR outliers before writing ingestion code, or drafting <Link href="/tools/mermaid-forge">Mermaid architecture diagrams</Link> for a pull request. Browser-native Web Worker execution in <Link href="/tools/open-mis">Nexdial OpenMIS</Link> avoids provisioning cloud storage or exposing sensitive financial rows to third-party servers.</li>
      <li><strong>Graduate to Power BI or Microsoft Fabric When:</strong> Multiple departments need governed, daily-refreshed KPIs, Row-Level Security (RLS) by region or role, multi-year historical retention, or automated <Link href="/knowledge/data-quality">data quality</Link> pipelines joining ERP, CRM, and logistics tables. At that stage, pair <Link href="/knowledge/sql">SQL</Link> and <Link href="/knowledge/dax">DAX</Link> engineering with explicit <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> capacity planning.</li>
      <li><strong>Quantify the Transition Honestly:</strong> Before migrating a manual workbook into a cloud pipeline, log actual weekly preparation hours and run conservative sensitivity checks in the <Link href="/tools/bi-roi-calculator">BI ROI Calculator</Link>. Only automate workflows where recurring manual effort or decision latency justifies ongoing maintenance.</li>
    </ul>
  </section>

  <section>
    <h2>Support and product boundaries</h2>
    <p>Use the relevant repository&apos;s issue tracker when available, or <Link href="/contact">contact Datta Sable</Link>. Review each application&apos;s own terms before providing business data. The <Link href="/products">digital resource store</Link> has separate purchase, delivery and entitlement workflows. If you are evaluating a custom deployment, <Link href="/project-planner">build a project brief</Link> or review <Link href="/pricing">transparent audit and consulting rates</Link>.</p>
  </section>
</EngineeringPage>;
}
