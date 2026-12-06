import LearningPath from './LearningPath';
import Link from 'next/link';
import EngineeringPage from './EngineeringPage';
import { engineeringTopics } from '@/lib/engineering-topics';
import { getPublishedBlogPostSummaries } from '@/lib/blog-posts';

export default async function TopicHub({ slug }: { slug: string }) {
  const topic = engineeringTopics.find(t => t.slug === slug)!;
  const posts = await getPublishedBlogPostSummaries().catch(() => []);
  const related = posts.filter(p =>
    topic.keywords.some(k => (p.title + ' ' + p.excerpt + ' ' + p.category).toLowerCase().includes(k))
  );

  return (
    <EngineeringPage
      eyebrow="Knowledge / Topic guide"
      title={topic.name + ': a practical learning path.'}
      description={
        'Foundations, architectural concepts, production failure modes, and verifiable exercises for ' +
        topic.name +
        '.'
      }
    >
      <section>
        <h2>Overview &amp; engineering perspective</h2>
        {topic.overview.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2>Before you start</h2>
        <p>{topic.prerequisite}</p>
      </section>

      <LearningPath slug={slug} />

      <section>
        <h2>Core concepts to master</h2>
        <div className="engineering-grid">
          {topic.coreConcepts.map(concept => (
            <article key={concept.title}>
              <h3>{concept.title}</h3>
              <p>{concept.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Common production pitfalls &amp; fixes</h2>
        <div className="engineering-grid">
          {topic.productionPitfalls.map(pitfall => (
            <article key={pitfall.symptom}>
              <h3>{pitfall.symptom}</h3>
              <p>
                <strong>Root cause:</strong> {pitfall.cause}
              </p>
              <p>
                <strong>Practical fix:</strong> {pitfall.fix}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Production readiness checklist</h2>
        <ul>
          {topic.checklist.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>How {topic.name} connects to an end-to-end data platform</h2>
        <p>
          In production environments, {topic.name} never operates in isolation. Reliable reporting depends on aligning
          upstream ingestion contracts, transformation grain, semantic-model definitions, and automated validation
          gates across the entire stack. When teams debug slow dashboards or conflicting KPIs, the root cause usually
          crosses two layers—such as an unindexed SQL lookup feeding an unfolded Power Query step, or an unweighted
          percentage column averaged inside a DAX matrix.
        </p>
        <p>
          To build durable skills, pair this learning path with three complementary practices: first, test every new
          rule or measure against a small deterministic fixture whose expected output you can verify by hand; second,
          document every assumption about nulls, unknown dimension keys, and timezone boundaries directly beside the
          code; and third, schedule automated reconciliation checks comparing row counts and financial totals before
          stakeholders open morning reports.
        </p>
        <div className="engineering-grid">
          <article>
            <h3>1. Define Grain &amp; Keys First</h3>
            <p>
              Before writing queries or visuals, write down the exact entity each row represents and verify that join
              keys are unique on the lookup side. Reviewing our{' '}
              <Link href="/research/sql-join-aggregation">SQL join aggregation study</Link> shows how quickly a
              1-to-many detail join inflates header totals when grain is ignored.
            </p>
          </article>
          <article>
            <h3>2. Validate Full Populations</h3>
            <p>
              Never rely on previewing the top 100 rows to certify dataset completeness. As demonstrated in the{' '}
              <Link href="/research/exact-versus-sampled-profiling">exact versus sampled profiling experiment</Link>,
              rare null keys or schema drift beyond row 100 require full-population rules and quarantine queues.
            </p>
          </article>
          <article>
            <h3>3. Preserve Weighted Ratios</h3>
            <p>
              Compute percentages and rates from raw numerator and denominator sums at reporting grain rather than
              averaging pre-calculated percentages. Test this behavior interactively in the{' '}
              <Link href="/labs/weighted-kpi">weighted KPI calculator lab</Link>.
            </p>
          </article>
        </div>
      </section>

      <section>
        <h2>Practitioner study workflow &amp; cross-verification protocol</h2>
        <p>
          Reading documentation passively rarely sticks when you face a broken refresh or a mismatched board metric on a
          Monday morning. To turn {topic.name} into reliable muscle memory, treat each concept in this track as a
          reproducible lab exercise. Start by creating a 20-row synthetic fixture with known edge cases—duplicate lookup
          keys, null timestamps, zero denominators, and mixed-case text—so you can calculate the expected output on
          paper before writing a single line of transformation logic.
        </p>
        <p>
          Once your local test passes, cross-verify the behavior against an adjacent layer in the stack. If you are
          working in <Link href="/knowledge/excel">Excel</Link> or <Link href="/knowledge/power-query">Power Query</Link>,
          confirm that your aggregation grain matches the downstream <Link href="/knowledge/power-bi">Power BI</Link>{' '}
          star schema and that <Link href="/knowledge/sql">SQL</Link> source queries push filters back to the engine
          rather than pulling raw tables into memory. Whenever a ratio or percentage metric appears, verify that the
          numerator and denominator are summed independently before division using the{' '}
          <Link href="/labs/weighted-kpi">Weighted KPI Lab</Link>.
        </p>
        <p>
          Finally, document the exact failure mode you prevented alongside the query or formula. Recording why a{' '}
          <code>LEFT JOIN</code> required deduplication, or why a <Link href="/knowledge/data-quality">data quality</Link>{' '}
          gate quarantines unexpected nulls, turns ad-hoc debugging into team-wide institutional knowledge. Cross-check
          unfamiliar terminology in the <Link href="/glossary">technical glossary</Link> and review our{' '}
          <Link href="/trust">trust &amp; verification commitments</Link> for how examples on this site are scoped.
        </p>
      </section>

      <section>
        <h2>Published guides</h2>
        <p>
          These links are selected from published article titles, summaries, and categories. Article depth varies; the
          list is a curated reference rather than a formal certification curriculum.
        </p>
        <div className="engineering-grid">
          {related.slice(0, 12).map(p => (
            <article key={p.slug}>
              <small>{p.category}</small>
              <h3>
                <Link href={'/blog/' + p.slug}>{p.title}</Link>
              </h3>
              <p>{p.excerpt}</p>
            </article>
          ))}
        </div>
        {!related.length && (
          <p>
            No matching published guide is available from the current content source.{' '}
            <Link href="/search">Search other topics</Link>.
          </p>
        )}
      </section>

      <section>
        <h2>Apply, verify &amp; continue learning</h2>
        <p>
          <Link href="/labs/weighted-kpi">Try the weighted KPI lab</Link> to practice checking a result against
          explicit inputs, explore <Link href="/portfolio">project implementation evidence</Link>, or{' '}
          <Link href="/services">discuss an engineering engagement</Link>.
        </p>
        <ul>
          {topic.nextSteps.map(step => (
            <li key={step.href}>
              <Link href={step.href}>{step.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <p>
        <Link href="/knowledge">All knowledge resources</Link> ·{' '}
        <Link href="/glossary">Technical glossary</Link> ·{' '}
        <Link href="/editorial-policy">Editorial standards</Link>
      </p>
    </EngineeringPage>
  );
}
