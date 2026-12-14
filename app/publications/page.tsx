import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import CommunityContributions from '@/components/CommunityContributions';

export const metadata = engineeringMetadata(
  'Publications and community',
  'Technical publications, community contributions, original publisher links, and editorial context.',
  '/publications'
);

export default function Publications() {
  return (
    <EngineeringPage
      eyebrow="Publications"
      title="Knowledge shared in public."
      description="External technical contributions linked to their original publishers, alongside clear context, authorship attribution, and practical engineering guides."
    >
      <CommunityContributions />

      <section>
        <h2>Core publishing focus areas</h2>
        <div className="engineering-grid">
          <article>
            <h3>Microsoft Fabric &amp; Lakehouse Systems</h3>
            <p>
              Architectural deep dives on Medallion Delta tables, DirectLake semantic models, capacity SKU sizing, and
              workload governance for analytics engineering teams.
            </p>
            <p>
              See also: <Link href="/knowledge/microsoft-fabric">Microsoft Fabric learning path</Link>.
            </p>
          </article>
          <article>
            <h3>Power BI &amp; Semantic Modeling</h3>
            <p>
              Practical guidance on DAX evaluation context, star-schema modeling, row-level security, and avoiding
              metric drift between SQL warehouses and executive dashboards.
            </p>
            <p>
              See also: <Link href="/knowledge/power-bi">Power BI modeling</Link> &amp;{' '}
              <Link href="/knowledge/dax">DAX design</Link>.
            </p>
          </article>
          <article>
            <h3>Automated MIS &amp; Data Quality</h3>
            <p>
              Repeatable workflows using Python, SQL, and structured validation checks to replace brittle manual
              spreadsheet reconciliation with auditable reporting pipelines.
            </p>
            <p>
              See also: <Link href="/knowledge/data-quality">Data quality engineering</Link> &amp;{' '}
              <Link href="/knowledge/sql">SQL fundamentals</Link>.
            </p>
          </article>
        </div>
      </section>

      <section>
        <h2>Technical review standards for published material</h2>
        <p>
          Enterprise BI and data-engineering writing often suffers from two extremes: vendor documentation that omits
          edge cases, or surface-level tutorials that paste untested SQL and DAX snippets over toy data without
          explaining table grain or failure modes. Every technical article, community contribution, and knowledge guide
          linked from this site is held to a practitioner review checklist:
        </p>

        <div className="engineering-table">
          <table>
            <caption>Editorial and technical verification criteria for publications</caption>
            <thead>
              <tr>
                <th scope="col">Review stage</th>
                <th scope="col">What is verified</th>
                <th scope="col">Disclosure requirement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">1. Scenario &amp; dataset origin</th>
                <td>Confirm whether examples use synthetic fixtures or documented public schemas</td>
                <td>Fictional scenarios (such as collections or retail demos) are labeled explicitly</td>
              </tr>
              <tr>
                <th scope="row">2. Grain &amp; semantic accuracy</th>
                <td>Verify that SQL joins, DAX measures, and KPI ratios preserve entity grain</td>
                <td>State assumptions such as disjoint cohorts, non-zero denominators, and null rules</td>
              </tr>
              <tr>
                <th scope="row">3. Platform version &amp; SKU scope</th>
                <td>Check whether features depend on specific Fabric capacities, DirectLake, or SQL engines</td>
                <td>Separate general relational principles from vendor-specific preview features</td>
              </tr>
              <tr>
                <th scope="row">4. Attribution &amp; canonical source</th>
                <td>Preserve original publication URL, date, and publisher context</td>
                <td>No implied employment, partnership, or platform endorsement</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Anatomy of a reproducible BI &amp; data-engineering article</h2>
        <p>
          When writing about Microsoft Fabric, Power BI, or SQL Server MIS pipelines, the goal is not merely to show
          that a query runs—it is to document why a naive implementation breaks under realistic operational conditions.
          A complete technical walkthrough addresses four layers:
        </p>
        <ul>
          <li>
            <strong>Problem framing at the reporting grain:</strong> State the exact entity being measured (for example,
            one row per invoice header vs. one row per payment installment) before writing a single line of SQL or DAX.
          </li>
          <li>
            <strong>Minimal counterexample:</strong> Show the smallest possible dataset where a common shortcut fails—such
            as a two-team KPI table where unweighted averages diverge from weighted totals, or a three-line order table
            where a 1-to-many join inflates revenue.
          </li>
          <li>
            <strong>Production-safe pattern:</strong> Provide the corrected SQL, DAX, or Python implementation with
            explicit zero-denominator guards (<code>NULLIF</code> / <code>DIVIDE</code>) and grain-preserving semi-joins (
            <code>WHERE EXISTS</code> or pre-aggregated CTEs).
          </li>
          <li>
            <strong>Operational trade-offs:</strong> Document memory, refresh-time, or capacity-unit (CU) trade-offs
            honestly, without claiming unmeasured performance speedups.
          </li>
        </ul>
        <pre tabIndex={0}>
          <code>{`-- Example verification check included before publishing SQL guidance:
-- Confirm that a semi-join filter preserves the parent table's primary-key grain.
SELECT
  COUNT(*)                   AS row_count,
  COUNT(DISTINCT order_id)   AS distinct_orders
FROM orders o
WHERE EXISTS (
  SELECT 1 FROM order_lines l WHERE l.order_id = o.id
);
-- Invariant: row_count MUST equal distinct_orders.`}</code>
        </pre>

        <h3>Common anti-patterns we actively flag in technical writing</h3>
        <p>
          When reviewing draft articles or community posts on Business Intelligence and analytics engineering, several
          recurring shortcuts tend to mislead practitioners in production environments:
        </p>
        <ul>
          <li>
            <strong>Using <code>SUM(DISTINCT amount)</code> to hide a fan-out join:</strong> While it may happen to
            produce the right answer on a tiny demo dataset where every order has a unique dollar total, it silently
            drops legitimate transactions whenever two separate orders share the same price. Published SQL guidance
            always demonstrates grain-preserving <code>EXISTS</code> or pre-aggregated CTEs instead.
          </li>
          <li>
            <strong>Publishing DAX measures without stating relationship cardinality:</strong> A DAX snippet that looks
            clean on a single flat table can produce unexpected totals when placed in a star schema with inactive
            relationships, many-to-many bridges, or bi-directional filters. We document the expected model topology
            alongside every <Link href="/knowledge/dax">DAX pattern</Link>.
          </li>
          <li>
            <strong>Presenting capacity estimates as measured benchmarks:</strong> Cloud capacity sizing (such as
            Microsoft Fabric F-SKU planning) depends heavily on concurrency, DirectLake framing frequency, and
            semantic-model memory footprint. Illustrative sizing walkthroughs are always separated from isolated,
            repeatable telemetry runs.
          </li>
        </ul>

        <h3>How community feedback shapes future revisions</h3>
        <p>
          Technical publishing is an iterative engineering process rather than a one-way broadcast. When practitioners
          highlight an edge case in a SQL Server window function, a subtle DAX context-transition nuance in{' '}
          <code>CALCULATE</code>, or a schema-evolution constraint in Microsoft Fabric Delta tables, those corrections
          are incorporated directly into the{' '}
          <Link href="/knowledge">structured learning paths</Link> and{' '}
          <Link href="/research">reproducible research fixtures</Link> on this site. Every revision preserves clear
          attribution, explicit scope boundaries, and working code that engineers can verify in their own environments.
        </p>
      </section>

      <section>
        <h2>Bridging community articles, labs, and formal studies</h2>
        <p>
          Community publications are most useful when readers can test the underlying concepts themselves. Across this
          site, long-form articles connect directly to deterministic experiments and interactive tools:
        </p>
        <div className="engineering-grid">
          <article>
            <h3>
              <Link href="/research">Reproducible Engineering Research</Link>
            </h3>
            <p>
              Inspect executed PostgreSQL (PGlite) and arithmetic studies with downloadable JSON fixtures and exact
              reproduction commands.
            </p>
          </article>
          <article>
            <h3>
              <Link href="/labs/weighted-kpi">Interactive Weighted KPI Lab</Link>
            </h3>
            <p>
              Test how unequal group denominators change executive completion rates in real time inside your browser.
            </p>
          </article>
          <article>
            <h3>
              <Link href="/open-source">Open-Source Repository Snapshots</Link>
            </h3>
            <p>
              Review commit-pinned source architectures, inspected module paths, and explicit verification limits.
            </p>
          </article>
        </div>
      </section>

      <section>
        <h2>Context, boundaries &amp; corrections</h2>
        <p>
          External community contributions are linked directly to their original publisher. Publication on a third-party
          community platform does not imply employment, formal partnership, or product endorsement.
        </p>
        <p>
          For example, the Fabric IQ community article explores data architecture through a fictional financial-services
          collections scenario. It is an illustrative technical walkthrough—not evidence of a deployed client system or
          a production benchmark.
        </p>
        <p>
          Original publication dates and authorship remain with the linked source. To report an attribution, canonical
          link, or factual issue, contact{' '}
          <a href="mailto:info@dattasable.com?subject=Publication%20correction">info@dattasable.com</a> or review our{' '}
          <Link href="/editorial-policy">editorial and evidence policy</Link> and{' '}
          <Link href="/trust">trust standards</Link>.
        </p>
      </section>

      <section>
        <h2>How to Apply These Publications in Team Reviews</h2>
        <p>
          Reading technical articles is most effective when teams convert key lessons into concrete pull-request
          checklists. Before adopting any SQL, DAX, or Microsoft Fabric pattern from a published guide, run three
          practical verification steps against your own environment:
        </p>
        <ul>
          <li>
            <strong>Test Against a Synthetic Edge-Case Fixture:</strong> Build a 15-row local table containing duplicate
            keys, null foreign keys, and zero denominators, then confirm your query or measure matches hand-calculated
            expected totals. Compare your behavior with our{' '}
            <Link href="/research/sql-join-aggregation">SQL join aggregation study</Link> and{' '}
            <Link href="/research/exact-versus-sampled-profiling">exact versus sampled profiling note</Link>.
          </li>
          <li>
            <strong>Verify Weighted Ratio Semantics:</strong> Confirm that every percentage or rate KPI divides total
            numerators by total denominators at reporting grain rather than averaging pre-computed group rates—using the{' '}
            <Link href="/labs/weighted-kpi">Weighted KPI Lab</Link> as a quick sanity check.
          </li>
          <li>
            <strong>Document Architecture &amp; Security Boundaries:</strong> Sketch data lineage and RLS boundaries in{' '}
            <Link href="/tools/mermaid-forge">Mermaid Forge</Link>, and inspect synthetic MIS KPI and threshold presets in{' '}
            <Link href="/tools/open-mis">Nexdial OpenMIS</Link> before writing production{' '}
            <Link href="/knowledge/power-query">Power Query</Link> or <Link href="/knowledge/automation">automation</Link>{' '}
            pipelines.
          </li>
        </ul>
      </section>

      <section>
        <h2>Continue exploring</h2>
        <p>
          Browse <Link href="/blog">in-house technical articles</Link>, explore{' '}
          <Link href="/knowledge">structured learning paths</Link>, inspect{' '}
          <Link href="/research">reproducible arithmetic and SQL studies</Link>, review{' '}
          <Link href="/portfolio">applied portfolio case studies</Link>, or learn about{' '}
          <Link href="/services">BI &amp; Data Engineering advisory engagements</Link>. If you would like to discuss a
          technical topic or suggest a correction, visit the <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
