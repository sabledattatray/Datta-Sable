import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import { calculateKpi, sampleKpiGroups } from '@/lib/weighted-kpi';

export const metadata = engineeringMetadata(
  'How group size changes an overall KPI',
  'A reproducible arithmetic investigation of mean group rates and denominator-weighted completion.',
  '/research/weighted-kpi-aggregation'
);

const regionalScorecard = [
  { unit: 'North Metro Hub', completed: 420, eligible: 500, rate: '84.00%' },
  { unit: 'West Industrial Zone', completed: 310, eligible: 450, rate: '68.89%' },
  { unit: 'Pilot Branch A', completed: 19, eligible: 20, rate: '95.00%' },
  { unit: 'Pilot Branch B', completed: 14, eligible: 15, rate: '93.33%' },
  { unit: 'South Rural Cluster', completed: 95, eligible: 215, rate: '44.19%' },
];

export default function Investigation() {
  const result = calculateKpi(sampleKpiGroups);
  const scorecardResult = calculateKpi(
    regionalScorecard.map(r => ({ label: r.unit, completed: r.completed, total: r.eligible }))
  );

  return (
    <EngineeringPage
      eyebrow="Research / Reporting correctness"
      title="How group size changes an overall completion KPI."
      description="A deterministic arithmetic investigation using synthetic populations. No client data, timing benchmark or peer-review claim."
    >
      <p>
        By <Link href="/about">Datta Sable</Link> · Published{' '}
        <time dateTime="2026-12-06">6 December 2026</time> · Version 1
      </p>

      <section>
        <h2>Abstract and question</h2>
        <p>
          What happens when an overall completion metric is calculated by averaging team percentages? If teams have
          different sizes, averaging their percentages gives each team equal weight rather than giving each eligible
          record equal weight. In executive reporting, this distinction is not a cosmetic rounding nuance: it changes
          the reported KPI by tens of percentage points and can reverse directional trends between periods.
        </p>
        <p>
          This investigation isolates the exact arithmetic difference between the{' '}
          <strong>unweighted mean of group rates</strong> and the <strong>denominator-weighted aggregate ratio</strong>,
          demonstrates why both formulas are mathematically valid answers to different questions, and provides
          production-ready SQL, Power BI DAX, and Python patterns to prevent silent metric drift in enterprise
          scorecards.
        </p>
      </section>

      <section>
        <h2>Environment, dataset and assumptions</h2>
        <p>
          The reference implementation in <code>lib/weighted-kpi.ts</code> uses JavaScript Number arithmetic and
          validates safe integer counts. Each denominator is strictly positive; completed counts are nonnegative and
          cannot exceed the denominator. Groups are assumed disjoint and their completion definitions identical.
        </p>
        <div className="engineering-table">
          <table>
            <caption>Complete synthetic input dataset (two-team minimal counterexample)</caption>
            <thead>
              <tr>
                <th scope="col">Group</th>
                <th scope="col">Completed</th>
                <th scope="col">Eligible</th>
                <th scope="col">Group rate</th>
                <th scope="col">Share of population</th>
              </tr>
            </thead>
            <tbody>
              {sampleKpiGroups.map(g => (
                <tr key={g.label}>
                  <th scope="row">{g.label}</th>
                  <td>{g.completed}</td>
                  <td>{g.total}</td>
                  <td>{((g.completed / g.total) * 100).toFixed(2)}%</td>
                  <td>{((g.total / result.total) * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Methodology and experiment</h2>
        <ol>
          <li>Divide each completed count by its eligible count to obtain individual group rates.</li>
          <li>Calculate the arithmetic mean of these group rates (equal weight per group).</li>
          <li>
            Independently divide the sum of completions by the sum of eligible counts (equal weight per eligible record).
          </li>
          <li>Compare the unrounded values; round only the displayed percentages at the presentation layer.</li>
        </ol>
        <pre tabIndex={0}>
          <code>{`overall_weighted_rate = sum(completed) / sum(eligible)
mean_group_rate       = sum(completed / eligible) / group_count`}</code>
        </pre>
        <p>
          Notice that the overall weighted rate is algebraically identical to a weighted average of group rates where
          each group&apos;s weight is its share of the total eligible denominator (<code>eligible_i / sum(eligible)</code>).
          When denominators are equal, both formulas collapse to the same number. When denominators vary, the
          unweighted mean systematically amplifies smaller groups and suppresses larger ones.
        </p>
      </section>

      <section>
        <h2>Results and interpretation</h2>
        <p>
          On the two-team fixture, the mean group rate is{' '}
          <strong>{(result.meanGroupRate * 100).toFixed(2)}%</strong>, whereas the overall weighted rate is{' '}
          <strong>{(result.weightedRate * 100).toFixed(2)}%</strong> ({result.completed} / {result.total}). The{' '}
          {((result.meanGroupRate - result.weightedRate) * 100).toFixed(2)} percentage-point gap occurs because Team B
          accounts for 90.91% of all eligible records (100 of 110) yet receives only 50.00% of the vote in an
          unweighted mean.
        </p>
        <p>
          Equal group sizes make the calculations equal. Equal group rates also make them equal. In general, unequal
          denominators produce different results; the reporting question determines which metric to use:
        </p>
        <ul>
          <li>
            <strong>Portfolio / record-level question:</strong> &ldquo;What fraction of all eligible records completed?&rdquo;
            — requires the denominator-weighted overall ratio (17.27%).
          </li>
          <li>
            <strong>Unit / manager-level question:</strong> &ldquo;What is the average completion rate across our
            operating teams, treating each team as an equal unit?&rdquo; — requires the unweighted group mean (50.00%).
          </li>
        </ul>
      </section>

      <section>
        <h2>Worked executive scorecard example: multi-branch SLA reporting</h2>
        <p>
          In real MIS and operations dashboards, the two-team distortion scales across regional hierarchies. Consider a
          synthetic five-unit fulfillment network where two small pilot branches handle 35 combined orders at over 93%
          SLA compliance, while three mature hubs handle 1,165 orders with lower compliance.
        </p>
        <div className="engineering-table">
          <table>
            <caption>Synthetic five-unit regional scorecard demonstrating pilot-branch bias</caption>
            <thead>
              <tr>
                <th scope="col">Operating unit</th>
                <th scope="col">On-time orders</th>
                <th scope="col">Total orders</th>
                <th scope="col">Unit SLA %</th>
              </tr>
            </thead>
            <tbody>
              {regionalScorecard.map(row => (
                <tr key={row.unit}>
                  <th scope="row">{row.unit}</th>
                  <td>{row.completed}</td>
                  <td>{row.eligible}</td>
                  <td>{row.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          If a spreadsheet summary or Power BI visual takes the simple average of the five unit percentages, the
          executive headline reads <strong>{(scorecardResult.meanGroupRate * 100).toFixed(2)}%</strong>. Yet across all{' '}
          {scorecardResult.total.toLocaleString()} orders shipped, only{' '}
          {scorecardResult.completed.toLocaleString()} arrived on time—an actual customer-experienced SLA of{' '}
          <strong>{(scorecardResult.weightedRate * 100).toFixed(2)}%</strong>. Two pilot branches representing less
          than 3% of order volume pulled the reported headline up by{' '}
          {((scorecardResult.meanGroupRate - scorecardResult.weightedRate) * 100).toFixed(2)} percentage points.
        </p>
      </section>

      <section>
        <h2>Production fixes in SQL, Power BI DAX, and Python</h2>
        <p>
          The most common engineering cause of unweighted KPI drift is storing a pre-computed percentage column (such as{' '}
          <code>completion_pct</code>) in an ETL summary table and then applying <code>AVG(completion_pct)</code> in a
          BI layer. Once the numerator and denominator are discarded, downstream slice-and-dice filters cannot recover
          the true weighted ratio. Always persist raw additive counts at the reporting grain and compute ratios at query
          time.
        </p>

        <h3>1. SQL (PostgreSQL / T-SQL / Fabric Warehouse)</h3>
        <pre tabIndex={0}>
          <code>{`-- Store raw numerators and denominators in the fact or aggregate table.
-- Compute the weighted ratio at query time with zero-denominator protection.
SELECT
  region_name,
  SUM(completed_count) AS total_completed,
  SUM(eligible_count)  AS total_eligible,
  CAST(SUM(completed_count) AS DECIMAL(18, 6))
    / NULLIF(SUM(eligible_count), 0) AS weighted_completion_rate,
  AVG(
    CAST(completed_count AS DECIMAL(18, 6))
      / NULLIF(eligible_count, 0)
  ) AS unweighted_unit_mean
FROM mart_unit_daily_kpi
GROUP BY region_name;`}</code>
        </pre>

        <h3>2. Power BI DAX (Semantic Model Measures)</h3>
        <pre tabIndex={0}>
          <code>{`-- Weighted portfolio KPI (default for executive scorecards)
Completion Rate % :=
DIVIDE(
    SUM( FactUnitKpi[CompletedCount] ),
    SUM( FactUnitKpi[EligibleCount] )
)

-- Unweighted unit mean (only when explicitly requested for equal-unit benchmarking)
Mean Unit Completion % :=
AVERAGEX(
    VALUES( DimUnit[UnitKey] ),
    [Completion Rate %]
)`}</code>
        </pre>
        <p>
          Notice how Power BI&apos;s implicit column aggregation (dragging a pre-calculated percentage column onto a card
          and setting summarization to &ldquo;Average&rdquo;) silently produces the unweighted mean. Defining explicit{' '}
          <code>DIVIDE(SUM(...), SUM(...))</code> measures in the semantic model guarantees that every slicer, drill-down,
          and matrix subtotal recomputes the true weighted ratio. See the{' '}
          <Link href="/knowledge/dax">DAX evaluation context guide</Link> and{' '}
          <Link href="/knowledge/power-bi">Power BI modeling standards</Link> for related patterns.
        </p>

        <h3>3. Python (pandas validation &amp; reporting script)</h3>
        <pre tabIndex={0}>
          <code>{`import pandas as pd

# Group-level rollup preserving additive components
summary = df.groupby("region", as_index=False)[["completed", "eligible"]].sum()
summary["weighted_rate"] = summary["completed"] / summary["eligible"]

# Portfolio totals must sum numerators and denominators independently
portfolio_weighted = df["completed"].sum() / df["eligible"].sum()
portfolio_unweighted = (df["completed"] / df["eligible"]).mean()`}</code>
        </pre>
      </section>

      <section>
        <h2>Governance rules for executive scorecards</h2>
        <ul>
          <li>
            <strong>Ban non-additive ratios from base fact tables:</strong> Treat percentages, averages, and rates as
            semantic-layer measures rather than stored fact columns whenever slice-and-dice aggregation is expected.
          </li>
          <li>
            <strong>Label the unit of analysis explicitly:</strong> Name measures &ldquo;Portfolio SLA % (Order-Weighted)&rdquo;
            or &ldquo;Average Branch SLA % (Equal-Unit Mean)&rdquo; so readers know whether a 50-order pilot carries the
            same weight as a 5,000-order hub.
          </li>
          <li>
            <strong>Audit subtotal rows in matrix visuals:</strong> If a dashboard table displays individual branch
            percentages alongside a Total row, verify that the Total row evaluates the ratio of sums rather than the
            average of visible rows.
          </li>
          <li>
            <strong>Guard against fan-out joins before summing counts:</strong> Even a correctly written{' '}
            <code>DIVIDE(SUM(...), SUM(...))</code> measure will fail if an upstream SQL join duplicates rows. Pair this
            pattern with the <Link href="/research/sql-join-aggregation">SQL join grain study</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>Limitations</h2>
        <p>
          This example does not estimate population behavior, causal effects, uncertainty, performance or financial
          impact. It assumes complete, disjoint counts and has no treatment for missing records or zero denominators.
          Floating-point arithmetic can introduce rounding error in extreme ratios.
        </p>
      </section>

      <section>
        <h2>Reproduction and evidence</h2>
        <p>
          Open the <Link href="/labs/weighted-kpi">interactive weighted KPI lab</Link> and use Reset sample to edit
          denominators in your browser. In the repository, run <code>node --test tests/mission95.test.mjs</code>. The
          calculation is in <code>lib/weighted-kpi.ts</code>.
        </p>
        <p>
          The input tables above are synthetic datasets. No external experimental dataset was used. The automated tests
          are correctness checks, not independent scientific review.
        </p>
      </section>

      <section>
        <h2>Related guides &amp; engineering resources</h2>
        <div className="engineering-grid">
          <article>
            <h3>
              <Link href="/labs/weighted-kpi">Interactive Weighted KPI Lab</Link>
            </h3>
            <p>Test denominator sensitivity and validation boundaries directly in your browser.</p>
          </article>
          <article>
            <h3>
              <Link href="/research/sql-join-aggregation">SQL Join Aggregation Study</Link>
            </h3>
            <p>See how 1-to-many joins inflate order-level sums in an embedded PostgreSQL engine.</p>
          </article>
          <article>
            <h3>
              <Link href="/knowledge/dax">DAX &amp; KPI Design Path</Link>
            </h3>
            <p>Learn row context, filter context, and safe ratio patterns in Power BI.</p>
          </article>
          <article>
            <h3>
              <Link href="/trust">Trust &amp; Evidence Standards</Link>
            </h3>
            <p>Review how synthetic demonstrations and verification boundaries are disclosed.</p>
          </article>
        </div>
      </section>

      <section>
        <h2>Citation and revision history</h2>
        <p>
          Sable, Datta (2026). How group size changes an overall completion KPI. Version 1.
          https://dattasable.com/research/weighted-kpi-aggregation
        </p>
        <p>
          6 December 2026: initial method, synthetic inputs, worked scorecard, SQL/DAX/Python patterns, and tests.{' '}
          <Link href="/contact">Report a calculation issue or suggest a correction</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
