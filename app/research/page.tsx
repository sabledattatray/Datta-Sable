import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Database,
  Code2,
  FileCheck2,
  Terminal,
  Fingerprint,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { executedStudies } from '@/data/research/studies';
import { calculateKpi, sampleKpiGroups } from '@/lib/weighted-kpi';
import styles from './Research.module.css';

const title = 'Data Engineering Research & Reproducible Experiments';
const description =
  'Explore executed studies on KPI aggregation, SQL join correctness and data quality. Inspect synthetic datasets, methods, results, limitations and reproduction steps.';
const url = 'https://dattasable.com/research';

export const metadata: Metadata = {
  title: { absolute: `${title} | Datta Sable` },
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    siteName: 'Datta Sable',
    locale: 'en_US',
    images: [
      {
        url: '/images/datta-sable-og.webp',
        width: 1200,
        height: 630,
        alt: 'Datta Sable — independent engineering research',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/datta-sable-og.webp'],
  },
};

export default function Research() {
  const kpi = calculateKpi(sampleKpiGroups);
  const studies = [
    { title: 'How group size changes an overall completion KPI', path: '/research/weighted-kpi-aggregation' },
    ...executedStudies.map(s => ({ title: s.title, path: '/research/' + s.slug })),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': url + '#collection',
        url,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': 'https://dattasable.com/#website' },
        author: { '@id': 'https://dattasable.com/#person' },
        mainEntity: { '@id': url + '#studies' },
      },
      {
        '@type': 'ItemList',
        '@id': url + '#studies',
        numberOfItems: studies.length,
        itemListElement: studies.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.title,
          url: 'https://dattasable.com' + s.path,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dattasable.com/' },
          { '@type': 'ListItem', position: 2, name: 'Research', item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main className={styles.page} data-typography-reference data-research-center>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\u003c') }}
        />
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Research</span>
        </nav>

        <header className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>
              <FlaskConical size={16} aria-hidden="true" /> Independent engineering research
            </p>
            <h1>
              Small experiments.
              <br />
              <span>Clearer engineering decisions.</span>
            </h1>
            <p className={styles.lead}>
              Reproducible investigations into data quality, SQL correctness and business intelligence. Start with a
              question. Inspect the method. Check the result yourself.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="#studies">
                Explore the studies <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className={styles.secondary} href="/labs/weighted-kpi">
                Try an interactive lab <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className={styles.principle}>
            <Fingerprint size={26} strokeWidth={1.5} aria-hidden="true" />
            <h2>Evidence before confidence.</h2>
            <p>
              Every executed study publishes its inputs, assumptions, actual findings and limitations. Demonstrations
              use synthetic data. Unexecuted protocols are labeled separately.
            </p>
          </aside>
        </header>

        <ul className={styles.evidence} aria-label="Research evidence">
          <li>
            <FlaskConical size={23} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <strong>{studies.length} reproducible studies</strong>
              <span>Arithmetic, SQL and profiling</span>
            </div>
          </li>
          <li>
            <Database size={23} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <strong>Synthetic inputs, disclosed</strong>
              <span>No private client datasets</span>
            </div>
          </li>
          <li>
            <FileCheck2 size={23} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <strong>Methods and results included</strong>
              <span>Code, fixtures and scope limits</span>
            </div>
          </li>
        </ul>

        <section id="studies" className={styles.section} aria-labelledby="studies-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>01 / Executed investigations</p>
              <h2 id="studies-title">The details change the answer.</h2>
              <p>
                Small, inspectable experiments that expose practical reporting and data-engineering decisions.
              </p>
            </div>
            <Link href="/search?type=Research">Search research</Link>
          </div>

          <article className={styles.feature}>
            <div>
              <span className={styles.status}>Executed · Reporting correctness</span>
              <h3>
                <Link href="/research/weighted-kpi-aggregation">
                  How group size changes an overall completion KPI
                </Link>
              </h3>
              <p>
                Does averaging team percentages produce the same answer as dividing total completions by total eligible
                records? Two synthetic teams make the distinction visible.
              </p>
              <p>
                <strong>Method:</strong> compare the mean group rate with the ratio of totals, using validated
                whole-number counts and automated correctness checks.
              </p>
              <div className={styles.meta}>
                <span>Datta Sable</span>
                <span aria-hidden="true">·</span>
                <time dateTime="2026-12-06">6 December 2026</time>
                <span aria-hidden="true">·</span>
                <span>Version 1</span>
              </div>
              <Link className={styles.textLink} href="/research/weighted-kpi-aggregation">
                Read the complete investigation <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <figure className={styles.figure}>
              <span className={styles.figureTitle}>Same inputs. Two different questions.</span>
              {[
                { label: 'Mean team rate', rate: kpi.meanGroupRate, className: styles.mean },
                { label: 'Overall completion rate', rate: kpi.weightedRate, className: '' },
              ].map(row => (
                <div className={styles.barGroup} key={row.label}>
                  <div className={styles.barLabel}>
                    <span>{row.label}</span>
                    <strong>{(row.rate * 100).toFixed(2)}%</strong>
                  </div>
                  <div className={styles.track} aria-hidden="true">
                    <div className={`${styles.fill} ${row.className}`} style={{ width: `${row.rate * 100}%` }} />
                  </div>
                </div>
              ))}
              <figcaption>
                Team A: 9 of 10. Team B: 10 of 100. The overall rate is 19 / 110; the mean gives each team equal weight.
                This is a synthetic arithmetic example, not a client outcome.
              </figcaption>
            </figure>
          </article>

          <div className={styles.grid}>
            {executedStudies.map((study, index) => {
              const Icon = index === 0 ? Database : Code2;
              return (
                <article className={styles.card} key={study.slug}>
                  <div className={styles.cardTop}>
                    <Icon strokeWidth={1.5} aria-hidden="true" />
                    <span className={styles.status}>Executed · {study.topic}</span>
                  </div>
                  <h3>
                    <Link href={'/research/' + study.slug}>{study.title}</Link>
                  </h3>
                  <p>{study.question}</p>
                  <p>
                    <strong>Method:</strong> {study.method}
                  </p>
                  <div className={styles.finding}>
                    <strong>Observed result</strong>
                    {study.actual}
                  </div>
                  <div className={styles.meta}>
                    <time dateTime="2026-12-06">6 December 2026</time>
                    <span aria-hidden="true">·</span>
                    <span>Version 1 · Synthetic fixture</span>
                  </div>
                  <Link className={styles.textLink} href={'/research/' + study.slug}>
                    Inspect method and limitations <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="reproduction-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>02 / Reproducibility</p>
              <h2 id="reproduction-title">A result you can challenge.</h2>
              <p>
                Research is useful when another engineer can inspect the inputs and reproduce the calculation.
              </p>
            </div>
          </div>
          <ol className={styles.standards}>
            {[
              {
                title: 'Inspect the inputs',
                text: 'Read the complete synthetic fixture, population definition, environment and assumptions before interpreting the result.',
              },
              {
                title: 'Run the same method',
                text: 'Use the provided repository command. Expected answers are asserted, actual output is recorded and the ephemeral database is closed.',
              },
              {
                title: 'Test the boundary',
                text: 'Change the input or challenge the grain. Limitations explain what the result does not establish, including performance and production behavior.',
              },
            ].map((step, i) => (
              <li key={step.title}>
                <span>0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.reproduce}>
            <code>
              <Terminal size={14} aria-hidden="true" /> node scripts/run-engineering-experiments.mjs
            </code>
            <a href="/research/fixtures/verified-experiments.json" download>
              Download fixtures and recorded results
            </a>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="fixture-design-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>03 / Methodology &amp; synthetic fixture design</p>
              <h2 id="fixture-design-title">Why minimal adversarial fixtures beat anecdotal screenshots.</h2>
              <p>
                Production incidents in Business Intelligence rarely stem from exotic distributed-systems bugs. Most
                executive reporting errors trace back to three deterministic mechanics: grain multiplication in SQL
                joins, unweighted averaging of unequal cohorts, and partial-prefix data profiling.
              </p>
            </div>
          </div>

          <div className={styles.grid}>
            <article className={styles.card}>
              <h3>1. Minimal counterexamples over noisy big data</h3>
              <p>
                A two-order SQL table and a three-row line-item table are enough to prove why{' '}
                <code>SUM(o.amount)</code> after a 1-to-many join inflates revenue from 150 to 250. Stripping away
                millions of irrelevant rows makes the arithmetic auditable by any analyst in thirty seconds, without
                requiring access to confidential client databases.
              </p>
              <p>
                Once the minimal counterexample is understood, the same structural pattern applies directly to
                enterprise star schemas, Power BI semantic models, and Microsoft Fabric Lakehouse transformations.
              </p>
            </article>

            <article className={styles.card}>
              <h3>2. In-process PostgreSQL &amp; deterministic test runners</h3>
              <p>
                Rather than writing SQL snippets by hand in prose, the SQL and profiling experiments execute inside an
                ephemeral in-process PGlite PostgreSQL instance via <code>scripts/run-engineering-experiments.mjs</code>
                . Expected outputs are asserted programmatically, and the exact engine version, Node runtime, and UTC
                execution timestamp are serialized to <code>data/research/verified-experiments.json</code>.
              </p>
              <p>
                Arithmetic studies such as the weighted KPI investigation use pure functions in{' '}
                <code>lib/weighted-kpi.ts</code> guarded by integer-boundary assertions and automated unit tests in{' '}
                <code>tests/mission95.test.mjs</code>.
              </p>
            </article>

            <article className={styles.card}>
              <h3>3. Explicit scope &amp; non-claim boundaries</h3>
              <p>
                Every study separates what the fixture proves from what it intentionally omits. A 1,000-row profiling
                counterexample with an empty email at row 901 proves that a 100-row prefix check can miss a defect; it
                does not claim to measure random-sampling variance or production query latency.
              </p>
              <p>
                Likewise, an unexecuted architecture protocol is never presented as an empirical benchmark. Review our{' '}
                <Link href="/trust">trust &amp; verification standards</Link> and{' '}
                <Link href="/editorial-policy">editorial policy</Link> for full disclosure rules.
              </p>
            </article>

            <article className={styles.card}>
              <h3>4. Translating research into production MIS gates</h3>
              <p>
                Each research study pairs directly with actionable SQL, DAX, and Python safeguards. Whether you are
                auditing a <Link href="/knowledge/power-bi">Power BI semantic model</Link>, refactoring a{' '}
                <Link href="/knowledge/microsoft-fabric">Microsoft Fabric medallion pipeline</Link>, or building{' '}
                <Link href="/services">automated MIS reporting</Link>, these patterns serve as pre-deployment unit tests
                for metric integrity.
              </p>
              <p>
                You can test denominator sensitivity interactively in the{' '}
                <Link href="/labs/weighted-kpi">Weighted KPI lab</Link> or explore applied{' '}
                <Link href="/portfolio">engineering case studies</Link>.
              </p>
            </article>
          </div>

          <div className={styles.grid}>
            <article className={styles.card}>
              <h3>5. Verification commands &amp; local audit workflow</h3>
              <p>
                Engineers reviewing these studies can inspect the full fixture payload in{' '}
                <code>data/research/verified-experiments.json</code> and re-run both the PGlite SQL harness (
                <code>node scripts/run-engineering-experiments.mjs</code>) and the arithmetic unit suite (
                <code>node --test tests/mission95.test.mjs</code>) locally without provisioning external cloud
                warehouses or database credentials.
              </p>
              <p>
                Each run verifies three invariants: exact row-level grain preservation in semi-joins, deterministic
                completeness scanning across full populations rather than prefix slices, and safe-integer boundary
                validation for weighted versus unweighted KPI ratios.
              </p>
            </article>

            <article className={styles.card}>
              <h3>6. Applying these invariants to Power BI &amp; Fabric</h3>
              <p>
                In <Link href="/knowledge/power-bi">Power BI semantic models</Link> and{' '}
                <Link href="/knowledge/microsoft-fabric">Microsoft Fabric Lakehouses</Link>, the same three failure modes
                appear when teams rely on Power Query&apos;s default 1,000-row column profiling, enable bi-directional
                cross-filtering across multi-grain fact tables, or store pre-computed percentage columns instead of
                defining explicit <code>DIVIDE(SUM(...), SUM(...))</code>{' '}
                <Link href="/knowledge/dax">DAX measures</Link>. Auditing these three boundaries during code review
                eliminates the majority of silent executive scorecard discrepancies before deployment.
              </p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="protocol-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>04 / Research protocols</p>
              <h2 id="protocol-title">A plan is not a finding.</h2>
            </div>
          </div>
          <article className={styles.protocol}>
            <div>
              <span className={styles.status}>Protocol only · Not executed</span>
              <h3>Microsoft Fabric capacity evaluation</h3>
              <p>
                A controlled protocol for checking workload correctness and capacity behavior. Execution requires an
                authorized tenant, an isolated test capacity, workload telemetry and a fixed dataset. No Fabric
                performance findings are claimed here.
              </p>
              <details>
                <summary>Inspect the proposed evaluation method</summary>
                <ol>
                  <li>Record tenant permissions, capacity SKU, region, workload versions and competing jobs.</li>
                  <li>Fix the synthetic dataset and expected query results before measuring.</li>
                  <li>Warm up and repeat identical workloads, preserving correctness checks and raw telemetry.</li>
                  <li>
                    Report run-to-run variation, observed utilization, costs and limitations; separate estimates from
                    measured results.
                  </li>
                  <li>Retain reproduction assets and disclose access or configuration gaps before publishing findings.</li>
                </ol>
              </details>
            </div>
            <BookOpen size={30} strokeWidth={1.5} aria-hidden="true" />
          </article>
        </section>

        <section className={styles.section} aria-labelledby="fixture-guide-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>05 / Designing your own verification fixture</p>
              <h2 id="fixture-guide-title">How to test reporting logic before production deployment.</h2>
            </div>
          </div>
          <div className={styles.applyGrid}>
            <article className={styles.applyCard}>
              <h3>1. Isolate the Failure Mode in 10 Rows</h3>
              <p>
                Whenever a dashboard total disagrees with an ERP ledger, resist debugging against millions of production
                rows. Construct a 10-row synthetic fixture containing the exact suspect pattern—such as two branches of
                unequal size, one duplicate dimension key, or a null denominator—so you can compute the true answer by
                hand in seconds.
              </p>
            </article>
            <article className={styles.applyCard}>
              <h3>2. Assert Invariants in SQL or Browser Tools</h3>
              <p>
                Encode your hand-calculated expectation as an explicit assertion in{' '}
                <Link href="/knowledge/sql">SQL</Link> or inspect synthetic MIS KPI presets in{' '}
                <Link href="/tools/open-mis">Nexdial OpenMIS</Link>. If a{' '}
                <Link href="/knowledge/power-query">Power Query</Link> merge or{' '}
                <Link href="/knowledge/dax">DAX</Link> measure fails on 10 rows, it will silently corrupt 10 million rows.
                Document the check in <Link href="/tools/mermaid-forge">Mermaid Forge</Link> so future maintainers know
                which invariant the pipeline protects.
              </p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="topics-title">
          <div className={styles.sectionHeading}>
            <div>
              <h2 id="topics-title">Continue the investigation.</h2>
              <p>Build the foundations, try a practical exercise, or explore implementation evidence.</p>
            </div>
          </div>
          <div className={styles.topics}>
            {[
              ['SQL', '/knowledge/sql'],
              ['Data quality', '/knowledge/data-quality'],
              ['DAX and KPI design', '/knowledge/dax'],
              ['Power BI modeling', '/knowledge/power-bi'],
              ['Microsoft Fabric', '/knowledge/microsoft-fabric'],
              ['Python engineering', '/knowledge/python'],
              ['Engineering labs', '/labs'],
              ['Trust standards', '/trust'],
              ['Advisory services', '/services'],
              ['Portfolio work', '/portfolio'],
            ].map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className={styles.editorial}>
            <p>
              <CheckCircle2 size={14} aria-hidden="true" /> Authored by <Link href="/about">Datta Sable</Link>. No peer
              review, client impact or independent certification is implied.{' '}
              <Link href="/editorial-policy">Read the editorial policy</Link>.
            </p>
            <p>
              Found an error? <Link href="/contact">Suggest a correction</Link>.
              <br />
              External contributions: <Link href="/publications">publications and community</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
