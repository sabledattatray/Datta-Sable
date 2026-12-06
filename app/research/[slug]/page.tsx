import Link from 'next/link';
import { notFound } from 'next/navigation';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import { executedStudies, results } from '@/data/research/studies';

export function generateStaticParams() {
  return executedStudies.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = executedStudies.find(s => s.slug === slug);
  return study ? engineeringMetadata(study.title, study.question, '/research/' + slug) : {};
}

export default async function Study({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = executedStudies.find(s => s.slug === slug);
  if (!study) notFound();

  return (
    <EngineeringPage
      eyebrow={'Executed experiment / ' + study.topic}
      title={study.title}
      description={study.question}
    >
      <p>
        By <Link href="/about">Datta Sable</Link> · Published{' '}
        <time dateTime="2026-12-06">6 December 2026</time> · Version 1 · Synthetic data · No peer review claimed
      </p>

      <section>
        <h2>Why this failure mode matters in production BI</h2>
        {study.domainContext.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2>Dataset and assumptions</h2>
        <p>{study.dataset}</p>
        <p>
          <a href="/research/fixtures/verified-experiments.json" download>
            Download complete fixtures and recorded results (JSON)
          </a>
        </p>
      </section>

      <section>
        <h2>Environment</h2>
        <p>
          Executed at <time dateTime={results.executedAt}>{results.executedAt}</time> using {results.node} and the
          installed PGlite PostgreSQL engine. This is an in-process SQL experiment, not connected production database
          verification.
        </p>
        <p>
          <code>{results.engine}</code>
        </p>
      </section>

      <section>
        <h2>Method and executable examples</h2>
        <p>{study.method}</p>
        {study.codeExamples.map(example => (
          <div key={example.label}>
            <h3>{example.label}</h3>
            <pre tabIndex={0}>
              <code>{example.code}</code>
            </pre>
            <p>{example.note}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>{study.workedExample.heading}</h2>
        <p>{study.workedExample.intro}</p>
        <div className="engineering-table">
          <table>
            <caption>{study.workedExample.tableCaption}</caption>
            <thead>
              <tr>
                {study.workedExample.tableHeaders.map(header => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {study.workedExample.tableRows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {study.workedExample.analysis.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2>Expected and actual results</h2>
        <p>
          <strong>Expected:</strong> {study.expected}
        </p>
        <p>
          <strong>Actual:</strong> {study.actual}
        </p>
      </section>

      <section>
        <h2>Interpretation</h2>
        <p>{study.interpretation}</p>
      </section>

      <section>
        <h2>Production prevention checklist</h2>
        <ul>
          {study.preventionChecklist.map(item => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.detail}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Limitations</h2>
        <p>{study.limitations}</p>
      </section>

      <section>
        <h2>Reproduce</h2>
        <p>
          From the repository, run <code>node scripts/run-engineering-experiments.mjs</code>. The command creates its
          own ephemeral SQL database, asserts the expected answers, writes{' '}
          <code>data/research/verified-experiments.json</code> and closes the database. It does not read{' '}
          <code>DATABASE_URL</code> or connect to external services.
        </p>
      </section>

      <section>
        <h2>Applying this experiment to CI/CD &amp; team code reviews</h2>
        <p>
          Isolated SQL and data-quality experiments only pay dividends when teams turn them into repeatable review
          gates. When you review a pull request that modifies a warehouse view, a{' '}
          <Link href="/knowledge/power-query">Power Query</Link> transformation, or a{' '}
          <Link href="/knowledge/dax">DAX semantic measure</Link>, ask three concrete verification questions modeled
          after this study:
        </p>
        <ul>
          <li>
            <strong>What is the invariant key before and after each join?</strong> Confirm that row counts and distinct
            primary-key counts match expectations before aggregating downstream totals, avoiding silent 1-to-many fan-outs.
          </li>
          <li>
            <strong>Were edge-case rows tested beyond the first 100 records?</strong> Verify that null foreign keys,
            zero denominators, and unexpected string formats trigger explicit{' '}
            <Link href="/knowledge/data-quality">data quality</Link> quarantine alerts rather than being dropped
            silently by sampled profiling.
          </li>
          <li>
            <strong>Do ratio metrics aggregate from raw numerators and denominators?</strong> Cross-check any rate,
            margin, or completion percentage in the <Link href="/labs/weighted-kpi">Weighted KPI Lab</Link> so
            executive totals in <Link href="/knowledge/power-bi">Power BI</Link> and{' '}
            <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> never average unweighted group rates.
          </li>
        </ul>
        <p>
          To explore how these verification habits carry into full-scale delivery, inspect our{' '}
          <Link href="/knowledge/standards">engineering standards</Link>, check live system architectures in the{' '}
          <Link href="/portfolio">project portfolio</Link>, or review our{' '}
          <Link href="/trust">trust and verification commitments</Link>.
        </p>
      </section>

      <section>
        <h2>Related knowledge paths &amp; engineering labs</h2>
        <div className="engineering-grid">
          {study.crossLinks.map(link => (
            <article key={link.href}>
              <h3>
                <Link href={link.href}>{link.label}</Link>
              </h3>
              <p>{link.context}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>References and revision</h2>
        <p>
          <a href="https://www.postgresql.org/docs/current/queries-table-expressions.html">
            PostgreSQL table expressions and joins
          </a>{' '}
          · <a href="https://pglite.dev/docs/">PGlite documentation</a> ·{' '}
          <Link href={study.related}>Related learning path</Link> ·{' '}
          <Link href="/research">All reproducible studies</Link>
        </p>
        <p>
          Sable, Datta (2026). {study.title}. Version 1. https://dattasable.com/research/{study.slug}
        </p>
        <p>
          6 December 2026: initial fixture, executed results, worked BI examples, and prevention checklist.{' '}
          <Link href="/contact">Report a correction</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
