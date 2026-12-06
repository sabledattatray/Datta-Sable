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
            are never transmitted to external analytics or third-party AI APIs.
          </li>
        </ul>
      </section>

      <section>
        <h2>Explore related studies &amp; workspaces</h2>
        <p>
          Pair these experiments with the{' '}
          <Link href="/research">reproducible research studies</Link>, inspect{' '}
          <Link href="/dashboards">synthetic BI dashboard demonstrations</Link>, or explore full external engineering
          workbenches such as{' '}
          <a href="https://fabric.dattasable.com/" target="_blank" rel="noopener noreferrer">
            Fabric Master
          </a>{' '}
          for Microsoft Fabric capacity sizing.
        </p>
      </section>
    </EngineeringPage>
  );
}
