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
        <h2>Correct SQL &amp; DAX implementation patterns</h2>
        <p>
          Never pre-aggregate percentages in an upstream ETL table and average them later in a BI layer. Store raw
          numerator and denominator counts at the grain and compute the ratio dynamically at query time:
        </p>
        <pre>{`-- SQL: Weighted aggregate ratio (safe against divide-by-zero)
SELECT
  SUM(completed_count) * 1.0 / NULLIF(SUM(eligible_count), 0) AS weighted_completion_rate,
  AVG(completed_count * 1.0 / NULLIF(eligible_count, 0))      AS unweighted_group_mean
FROM reporting_groups;

-- Power BI DAX: Dynamic ratio measure
Weighted Completion % :=
DIVIDE( SUM(FactGroups[CompletedCount]), SUM(FactGroups[EligibleCount]) )`}</pre>
      </section>

      <section>
        <h2>Model scope &amp; limitations</h2>
        <p>
          This is a deterministic count-based model with positive denominators. It does not model overlapping
          populations, hierarchical multi-level weighting, confidence intervals, or missing observations.
        </p>
        <p>
          <Link href="/research/weighted-kpi-aggregation">Read the full methodology, findings, and reproduction notes</Link>{' '}
          or return to <Link href="/labs">all engineering labs</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
