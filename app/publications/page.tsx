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
          </article>
          <article>
            <h3>Power BI &amp; Semantic Modeling</h3>
            <p>
              Practical guidance on DAX evaluation context, star-schema modeling, row-level security, and avoiding
              metric drift between SQL warehouses and executive dashboards.
            </p>
          </article>
          <article>
            <h3>Automated MIS &amp; Data Quality</h3>
            <p>
              Repeatable workflows using Python, SQL, and structured validation checks to replace brittle manual
              spreadsheet reconciliation with auditable reporting pipelines.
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
          <Link href="/editorial-policy">editorial and evidence policy</Link>.
        </p>
      </section>

      <section>
        <h2>Continue exploring</h2>
        <p>
          Browse <Link href="/blog">in-house technical articles</Link>, explore{' '}
          <Link href="/knowledge">structured learning paths</Link>, or inspect{' '}
          <Link href="/research">reproducible arithmetic and SQL studies</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
