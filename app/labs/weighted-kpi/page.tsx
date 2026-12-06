import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import WeightedKpiLab from '@/components/engineering/WeightedKpiLab';

export const metadata = engineeringMetadata(
  'Weighted KPI lab',
  'Interactive arithmetic demonstration comparing weighted aggregate KPI ratios against unweighted group averages.',
  '/labs/weighted-kpi'
);

export default function Lab() {
  return (
    <EngineeringPage
      eyebrow="Engineering labs"
      title="When averages hide the denominator."
      description="An interactive demonstration of two valid calculations answering fundamentally different business questions."
    >
      <WeightedKpiLab />

      <section>
        <h2>Expected behavior &amp; validation</h2>
        <p>
          With the initial synthetic inputs, Group A (9/10 = 90%) and Group B (10/100 = 10%) combine to an overall
          weighted completion rate of <strong>19 / 110 = 17.27%</strong>. By contrast, taking the equal-weight arithmetic
          mean of 90% and 10% yields <strong>50.00%</strong>—a 32.73 percentage-point divergence caused solely by the
          10× difference in group denominators.
        </p>
        <p>
          Empty, fractional, negative, zero-denominator, or impossible counts (where completed records exceed eligible
          records) trigger deterministic validation feedback rather than silently coercing invalid numbers.
        </p>
      </section>

      <section>
        <h2>Why this matters in real BI &amp; MIS systems</h2>
        <p>
          This discrepancy appears constantly in executive scorecards: averaging branch conversion rates without
          weighting by branch traffic, averaging SLA compliance across small and high-volume queues, or summarizing
          monthly percentages in a spreadsheet pivot table instead of recomputing the base ratio.
        </p>
        <ul>
          <li>
            <strong>Use the weighted ratio</strong> when you want the true portfolio-wide rate across every record,
            customer, or transaction in the organization.
          </li>
          <li>
            <strong>Use the unweighted group mean</strong> only when each group (for example, equal-priority regions or
            autonomous operating units) intentionally carries identical weight regardless of volume.
          </li>
        </ul>
      </section>

      <section>
        <h2>Three practical BI &amp; MIS scenarios to test above</h2>
        <p>
          Try typing the following synthetic datasets into the interactive calculator at the top of this page to observe
          how denominator imbalance behaves across common business domains.
        </p>

        <div className="engineering-table">
          <table>
            <caption>Scenario 1: E-commerce checkout conversion (Mobile vs. Desktop traffic)</caption>
            <thead>
              <tr>
                <th scope="col">Channel</th>
                <th scope="col">Completed orders</th>
                <th scope="col">Checkout sessions</th>
                <th scope="col">Channel conversion</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Desktop Web</th>
                <td>180</td>
                <td>3,000</td>
                <td>6.00%</td>
              </tr>
              <tr>
                <th scope="row">Mobile App</th>
                <td>210</td>
                <td>14,000</td>
                <td>1.50%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Here, the unweighted channel average is <strong>3.75%</strong>, while the true site-wide conversion rate is{' '}
          <strong>390 / 17,000 = 2.29%</strong>. If a marketing team budgets acquisition spend assuming a 3.75% blended
          conversion rate when 82% of sessions arrive on Mobile App at 1.50%, revenue projections will be overstated by
          more than 60%.
        </p>

        <div className="engineering-table">
          <table>
            <caption>Scenario 2: Collections &amp; recovery SLA (Pilot digital queue vs. Field queue)</caption>
            <thead>
              <tr>
                <th scope="col">Queue</th>
                <th scope="col">Resolved within SLA</th>
                <th scope="col">Total assigned accounts</th>
                <th scope="col">Queue SLA %</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Digital Self-Serve Pilot</th>
                <td>46</td>
                <td>50</td>
                <td>92.00%</td>
              </tr>
              <tr>
                <th scope="row">Field Recovery Tier</th>
                <td>520</td>
                <td>1,200</td>
                <td>43.33%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Averaging the two queue percentages reports <strong>67.67%</strong> SLA compliance. Yet across all 1,250
          accounts, only 566 were resolved on time—a true portfolio SLA of <strong>45.28%</strong>. Until the pilot
          queue scales in volume, unweighted averaging creates false confidence in aggregate operational readiness.
        </p>

        <div className="engineering-table">
          <table>
            <caption>Scenario 3: Simpson&apos;s reversal risk in period-over-period comparisons</caption>
            <thead>
              <tr>
                <th scope="col">Period &amp; Cohort</th>
                <th scope="col">Completed</th>
                <th scope="col">Eligible</th>
                <th scope="col">Cohort rate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Month 1 — Small Team / Large Team</th>
                <td>9 / 10 and 10 / 100</td>
                <td>110 total</td>
                <td>Mean: 50.00% · Weighted: 17.27%</td>
              </tr>
              <tr>
                <th scope="row">Month 2 — Small Team / Large Team</th>
                <td>8 / 10 and 30 / 100</td>
                <td>110 total</td>
                <td>Mean: 55.00% · Weighted: 34.55%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Notice how the large team tripled its completion rate from 10% to 30%, doubling the organization&apos;s true
          weighted completion rate from 17.27% to 34.55%. Meanwhile, the unweighted mean barely moved from 50.00% to
          55.00% because a 1-record dip in the tiny 10-person team cancelled out most of the 20-record gain in the
          100-person team.
        </p>
      </section>

      <section>
        <h2>Edge-case walkthroughs: what happens when inputs break?</h2>
        <ul>
          <li>
            <strong>Zero-denominator group (<code>Eligible = 0</code>):</strong> A new branch with zero eligible
            transactions has an undefined rate (<code>0 / 0</code>). In a weighted sum, <code>0</code> contributes cleanly
            to both numerator and denominator totals without breaking the portfolio ratio. In an unweighted mean,
            coercing <code>0 / 0</code> to <code>0%</code> artificially drags down the average, whereas excluding the
            group changes the group count dynamically.
          </li>
          <li>
            <strong>Numerator exceeds denominator (<code>Completed &gt; Eligible</code>):</strong> In real MIS tables,
            this usually signals a grain mismatch—for instance, counting multiple partial payments or re-opened tickets
            in the numerator against unique accounts in the denominator. Always verify that both counts share the exact
            same entity grain before computing a percentage.
          </li>
          <li>
            <strong>Pre-aggregated percentages in CSV exports:</strong> If an upstream vendor only sends a{' '}
            <code>CompletionRate</code> column without the underlying <code>EligibleCount</code> denominator, you
            cannot recover the true weighted portfolio KPI downstream. Require raw numerator and denominator columns in
            every <Link href="/knowledge/data-quality">data contract</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>Correct SQL, DAX &amp; Python implementation patterns</h2>
        <p>
          Never pre-aggregate percentages in an upstream ETL table and average them later in a BI layer. Store raw
          numerator and denominator counts at the grain and compute the ratio dynamically at query time:
        </p>
        <pre tabIndex={0}>
          <code>{`-- SQL: Weighted aggregate ratio (safe against divide-by-zero)
SELECT
  SUM(completed_count) * 1.0 / NULLIF(SUM(eligible_count), 0) AS weighted_completion_rate,
  AVG(completed_count * 1.0 / NULLIF(eligible_count, 0))      AS unweighted_group_mean
FROM reporting_groups;

-- Power BI DAX: Dynamic ratio measure (respects all slicers and matrix subtotals)
Weighted Completion % :=
DIVIDE( SUM(FactGroups[CompletedCount]), SUM(FactGroups[EligibleCount]) )

-- Power BI DAX: Explicit equal-weight group mean (when unit-level parity is intended)
Unweighted Group Mean % :=
AVERAGEX(
  VALUES(DimGroup[GroupName]),
  DIVIDE( CALCULATE(SUM(FactGroups[CompletedCount])), CALCULATE(SUM(FactGroups[EligibleCount])) )
)`}</code>
        </pre>
        <p>
          In Python data pipelines, avoid calling <code>df[&quot;rate&quot;].mean()</code> on pre-grouped summary tables:
        </p>
        <pre tabIndex={0}>
          <code>{`# Python: Always sum raw components before dividing
weighted_rate = df["completed"].sum() / df["eligible"].sum()
unweighted_mean = (df["completed"] / df["eligible"]).mean()`}</code>
        </pre>
      </section>

      <section>
        <h2>Executive scorecard audit checklist</h2>
        <p>
          Before signing off on any Power BI report, Excel MIS workbook, or SQL mart that surfaces completion rates,
          conversion percentages, SLA compliance, or recovery ratios, run through these four verification checks:
        </p>
        <ol>
          <li>
            <strong>Inspect the subtotal row in matrix visuals:</strong> Check whether the Grand Total row equals{' '}
            <code>SUM(Numerator) / SUM(Denominator)</code> or the simple average of the visible rows above it. In Excel
            PivotTables, calculated fields often sum correctly while calculated items or external{' '}
            <code>AVERAGE()</code> formulas silently produce unweighted means.
          </li>
          <li>
            <strong>Verify that numerator and denominator share one grain:</strong> A common cause of{' '}
            <code>Completed &gt; Eligible</code> anomalies is counting child events (such as partial deliveries or
            multiple payment attempts) in the numerator while counting distinct parent orders or accounts in the
            denominator.
          </li>
          <li>
            <strong>Check slicer behavior on small pilot cohorts:</strong> Filter the dashboard to exclude low-volume
            pilot branches or newly launched regions. If the overall headline percentage barely changes—or swings
            dramatically when a 10-record cohort is toggled—your visual may be computing an unweighted group mean.
          </li>
          <li>
            <strong>Document the intended question in the KPI glossary:</strong> If leadership genuinely wants an
            equal-weight average across autonomous operating units (treating each branch manager as one equal vote),
            name the measure explicitly as &ldquo;Average Branch Rate (Equal-Unit Mean)&rdquo; and display it alongside
            the volume-weighted portfolio rate so both perspectives remain transparent.
          </li>
        </ol>
        <p>
          In automated MIS pipelines, pairing this semantic-layer discipline with upstream{' '}
          <Link href="/knowledge/data-quality">completeness checks</Link> and{' '}
          <Link href="/knowledge/sql">grain-safe SQL transformations</Link> ensures that neither join fan-out nor
          unweighted averaging distorts executive decisions. When both the raw numerator and denominator are preserved
          from Bronze ingestion through Gold reporting tables, any stakeholder can audit a headline percentage back to
          its exact underlying records.
        </p>
      </section>

      <section>
        <h2>Model scope &amp; limitations</h2>
        <p>
          This is a deterministic count-based model with positive denominators. It does not model overlapping
          populations, hierarchical multi-level weighting, confidence intervals, or missing observations.
        </p>
        <p>
          <Link href="/research/weighted-kpi-aggregation">
            Read the full methodology, findings, and reproduction notes
          </Link>
          , inspect the <Link href="/research/sql-join-aggregation">SQL join grain inflation study</Link>, review{' '}
          <Link href="/knowledge/dax">DAX evaluation context patterns</Link> and{' '}
          <Link href="/knowledge/power-bi">Power BI semantic modeling</Link>, check our{' '}
          <Link href="/trust">trust &amp; verification standards</Link>, or return to{' '}
          <Link href="/labs">all engineering labs</Link>. Need help auditing an executive scorecard? Explore{' '}
          <Link href="/services">BI &amp; MIS advisory services</Link> or <Link href="/contact">get in touch</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
