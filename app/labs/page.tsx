import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';

export const metadata = engineeringMetadata(
  'Engineering labs',
  'Browser-local experiments and reproducible models for understanding BI metrics, aggregation pitfalls, and reporting decisions.',
  '/labs'
);

export default function Labs() {
  return (
    <EngineeringPage
      eyebrow="Engineering labs"
      title="Test the idea. Inspect the result."
      description="Browser-local experiments built with synthetic datasets. Every lab states its inputs, exact formulas, edge-case validation, and explicit limitations."
    >
      <section>
        <h2>Why interactive labs exist</h2>
        <p>
          In enterprise Business Intelligence and MIS reporting, subtle mathematical mistakes rarely look broken on a
          dashboard. Charts render cleanly, totals look plausible, and percentages format with two decimal places—yet
          executive decisions can still be misled by unweighted averages, fan-out SQL joins, or mismatched time grains.
        </p>
        <p>
          These engineering labs isolate one reporting or architecture concept at a time. Instead of asking you to
          trust a static screenshot or a marketing claim, each lab runs deterministically in your browser so you can
          edit the inputs, inspect the underlying arithmetic, and observe where naive formulas diverge from domain
          reality.
        </p>
      </section>

      <section>
        <h2>Available experiments</h2>
        <div className="engineering-grid">
          <article>
            <h3>
              <Link href="/labs/weighted-kpi">Weighted KPI calculator</Link>
            </h3>
            <p>
              Demonstrates why averaging group percentages (unweighted mean) produces a dramatically different answer
              from dividing total completions by total eligible records (weighted ratio) when group denominators differ.
            </p>
            <p>
              Includes editable group counts, boundary validation for negative or impossible ratios, and side-by-side
              comparison of both valid calculations answering different business questions.
            </p>
            <small>Browser-local · Synthetic counts · No server upload</small>
          </article>

          <article>
            <h3>
              <Link href="/tools/bi-roi-calculator">BI &amp; MIS Automation ROI Calculator</Link>
            </h3>
            <p>
              Models the weekly engineering and analyst hours recovered when recurring manual spreadsheet reconciliation
              is replaced by automated ingestion, validation rules, and governed semantic models.
            </p>
            <p>
              Helps teams quantify operational payback before scoping a Power BI, Microsoft Fabric, or Python workflow.
            </p>
            <small>Interactive model · Client-side calculation · Planning estimate</small>
          </article>

          <article>
            <h3>
              <Link href="/tools/mermaid-forge">Mermaid Forge Architecture Studio</Link>
            </h3>
            <p>
              A strict-sandbox diagramming workbench for drafting data pipelines, medallion lakehouse flows, ERDs, and
              system sequence diagrams directly in the browser with light/dark theme support.
            </p>
            <p>
              Designed for rapid technical documentation without external SaaS lock-in or telemetry overhead.
            </p>
            <small>Strict SVG sandbox · Local persistence · Zero server storage</small>
          </article>
        </div>
      </section>

      <section>
        <h2>Practical BI &amp; MIS scenarios you can test here</h2>
        <p>
          Each lab maps directly to a recurring operational bottleneck observed in finance, logistics, collections, and
          SaaS analytics teams. Use the scenarios below to stress-test your own reporting assumptions before deploying a
          dashboard or SQL model to production.
        </p>

        <h3>1. Executive scorecard denominator drift (Weighted KPI Lab)</h3>
        <p>
          Suppose a regional operations manager tracks on-time delivery across five hubs. Four smaller hubs each process
          20 shipments per week at 95% on-time performance, while one central distribution hub processes 1,000
          shipments per week at 72% on-time performance. A spreadsheet that averages the five hub percentages reports{' '}
          <strong>90.40%</strong>, creating the illusion that SLA targets are comfortably met. In reality, only 796 of
          1,080 total shipments arrived on time—an actual portfolio SLA of <strong>73.70%</strong>. Opening the{' '}
          <Link href="/labs/weighted-kpi">Weighted KPI calculator</Link> and entering those exact counts lets analysts
          and stakeholders see the 16.70 percentage-point divergence immediately.
        </p>

        <h3>2. Manual spreadsheet consolidation vs. automated MIS pipelines</h3>
        <p>
          Many mid-market finance and operations teams spend Monday mornings exporting CSVs from an ERP, merging them
          with VLOOKUP or XLOOKUP in Excel, and manually pasting summary tables into slide decks. Beyond the direct
          labor hours, manual reconciliation introduces silent copy-paste drift, broken formula ranges, and inconsistent
          cutoff timestamps. Using the <Link href="/tools/bi-roi-calculator">BI &amp; MIS Automation ROI Calculator</Link>
          , teams can model conservative time-recovery baselines before deciding whether to invest in{' '}
          <Link href="/knowledge/power-query">Power Query automation</Link>,{' '}
          <Link href="/knowledge/python">Python ingestion scripts</Link>, or a{' '}
          <Link href="/knowledge/microsoft-fabric">Microsoft Fabric lakehouse</Link>.
        </p>

        <h3>3. Documenting data contracts &amp; medallion boundaries</h3>
        <p>
          Before writing ETL code, engineering teams need shared clarity on table grain, Bronze-to-Silver cleansing
          rules, and Gold semantic-model relationships. <Link href="/tools/mermaid-forge">Mermaid Forge</Link> lets
          architects draft entity-relationship diagrams (ERDs) and pipeline sequence flows inside a strict SVG sandbox
          with zero external telemetry, keeping architectural specifications close to the codebase.
        </p>
      </section>

      <section>
        <h2>Edge-case walkthroughs &amp; deterministic validation rules</h2>
        <p>
          Production BI tools often hide invalid inputs through silent coercion—converting empty cells to zero, rounding
          fractions without warning, or returning blank cards when a denominator is zero. In contrast, our labs enforce
          strict input contracts so edge cases surface explicitly:
        </p>
        <div className="engineering-table">
          <table>
            <caption>Deterministic boundary checks enforced in the Weighted KPI model</caption>
            <thead>
              <tr>
                <th scope="col">Edge case</th>
                <th scope="col">Naive spreadsheet behavior</th>
                <th scope="col">Lab validation behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Zero denominator (eligible = 0)</th>
                <td>Throws <code>#DIV/0!</code> or silently coerces to 0%</td>
                <td>Rejects non-positive total with explicit boundary error</td>
              </tr>
              <tr>
                <th scope="row">Completed &gt; Eligible (e.g., 12 / 10)</th>
                <td>Displays 120.00% without flagging grain mismatch</td>
                <td>Blocks calculation and flags impossible cohort ratio</td>
              </tr>
              <tr>
                <th scope="row">Fractional or negative counts</th>
                <td>Accepts decimals or negative adjustments silently</td>
                <td>Requires safe non-negative integers via <code>Number.isSafeInteger</code></td>
              </tr>
              <tr>
                <th scope="row">Empty group list</th>
                <td>Returns 0 or NaN depending on formula wrapper</td>
                <td>Requires at least one valid cohort before computing</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          You can apply the same defensive mindset in SQL and Power BI semantic models. For example, wrapping division
          in <code>NULLIF(denominator, 0)</code> in SQL or <code>DIVIDE(num, den)</code> in{' '}
          <Link href="/knowledge/dax">DAX</Link> prevents runtime query failures, while upstream{' '}
          <Link href="/knowledge/data-quality">data quality gates</Link> catch impossible ratios (like{' '}
          <code>completed &gt; eligible</code>) before data ever reaches a Gold table.
        </p>
        <pre tabIndex={0}>
          <code>{`-- Defensive SQL validation gate for cohort KPI tables
SELECT
  group_label,
  completed_count,
  eligible_count
FROM staging_group_kpi
WHERE eligible_count <= 0
   OR completed_count < 0
   OR completed_count > eligible_count;`}</code>
        </pre>
      </section>

      <section>
        <h2>How these labs connect to production BI architecture</h2>
        <p>
          Interactive browser experiments are most valuable when they inform how you design production data pipelines.
          Across <Link href="/knowledge/power-bi">Power BI</Link>,{' '}
          <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link>, and{' '}
          <Link href="/knowledge/sql">SQL Server / PostgreSQL warehouses</Link>, the same three architectural principles
          prevent silent metric drift:
        </p>
        <ul>
          <li>
            <strong>Keep ratios out of Gold fact tables:</strong> Store additive numerators and denominators at the
            lowest reporting grain so every slicer, drill-down, and subtotal recomputes the weighted KPI dynamically.
            Never average pre-computed percentages across unequal cohorts.
          </li>
          <li>
            <strong>Separate data-previewing from data-quality gates:</strong> Interactive previews (such as{' '}
            <code>LIMIT 100</code> or Power Query&apos;s 1,000-row profile) only inspect a prefix. Automated pipeline
            assertions must scan the full partition or batch before promoting tables to Gold. See the{' '}
            <Link href="/research/exact-versus-sampled-profiling">exact vs. sampled profiling study</Link>.
          </li>
          <li>
            <strong>Enforce single-direction star-schema relationships:</strong> Joining a header table to a detail
            table multiplies header-level measures by child cardinality. Use <code>WHERE EXISTS</code> or pre-aggregated
            CTEs in SQL, and avoid bi-directional fact-to-fact filtering in semantic models. See the{' '}
            <Link href="/research/sql-join-aggregation">SQL join aggregation study</Link>.
          </li>
          <li>
            <strong>Measure automation ROI against governed baselines:</strong> When scoping a reporting automation
            engagement with the <Link href="/tools/bi-roi-calculator">BI ROI Calculator</Link>, count not only the
            weekly hours spent copying CSVs into Excel, but also the engineering hours lost reconciling conflicting
            numbers across departments.
          </li>
        </ul>

        <h3>Why browser-local execution matters for engineering evaluation</h3>
        <p>
          Many analytics calculators and diagramming tools on the web require account creation, upload your inputs to a
          remote server, or obscure their formulas behind proprietary APIs. By executing every calculation deterministically
          in client-side TypeScript, these labs let analysts test edge cases with sensitive internal numbers without
          sending data over the network. You can inspect the exact arithmetic in the accompanying research notes, copy
          the SQL or DAX patterns directly into your warehouse repository, and verify that every boundary condition
          behaves identically in your own environment.
        </p>
      </section>

      <section>
        <h2>How to read lab outputs responsibly</h2>
        <ul>
          <li>
            <strong>Synthetic inputs only:</strong> Default values are constructed to illustrate mathematical behavior
            clearly and do not represent live client financials, customer counts, or production SLAs.
          </li>
          <li>
            <strong>Explicit scope:</strong> Each model documents what it measures and what it intentionally omits
            (such as sampling variance, overlapping cohorts, or seasonal capacity spikes).
          </li>
          <li>
            <strong>Client-side execution:</strong> Values entered into these labs remain in your browser session and
            are never transmitted to external analytics or third-party AI APIs. Review our{' '}
            <Link href="/trust">trust &amp; verification standards</Link> for full details.
          </li>
        </ul>
      </section>

      <section>
        <h2>Explore related studies &amp; workspaces</h2>
        <p>
          Pair these experiments with the{' '}
          <Link href="/research">reproducible research studies</Link> (including{' '}
          <Link href="/research/weighted-kpi-aggregation">KPI aggregation</Link>,{' '}
          <Link href="/research/sql-join-aggregation">SQL join grain inflation</Link>, and{' '}
          <Link href="/research/exact-versus-sampled-profiling">exact vs. sampled profiling</Link>), inspect{' '}
          <Link href="/dashboards">synthetic BI dashboard demonstrations</Link>, review{' '}
          <Link href="/portfolio">applied engineering case studies</Link>, or explore{' '}
          <Link href="/services">BI &amp; Data Engineering advisory services</Link>. For Microsoft Fabric capacity
          sizing, you can also open{' '}
          <a href="https://fabric.dattasable.com/" target="_blank" rel="noopener noreferrer">
            Fabric Master
          </a>
          .
        </p>
      </section>
    </EngineeringPage>
  );
}
