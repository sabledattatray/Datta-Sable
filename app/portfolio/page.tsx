import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import PortfolioClientPage from './PortfolioClientPage';
import { PortfolioHero, FeaturedProjectShowcase } from '@/components/portfolio/PortfolioShowcase';
import { flagshipProjects } from './data';
import styles from '@/components/portfolio/PortfolioV2.module.css';

const title = 'Datta Sable Portfolio | Microsoft Fabric, Power BI, Excel & AI Automation Projects';
const description = "Explore Datta Sable's engineering portfolio featuring Microsoft Fabric capacity tools, Excel dashboard automation, n8n workflows, SQL Server analytics and Power BI case studies.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: 'https://dattasable.com/portfolio' },
  openGraph: { title, description, type: 'website', url: 'https://dattasable.com/portfolio', images: [{ url: 'https://dattasable.com/images/portfolio/fabric-home.webp', width: 1440, height: 1000, alt: 'Fabric Master engineering platform, a featured Datta Sable project' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['https://dattasable.com/images/portfolio/fabric-home.webp'] },
};
const portfolioStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dattasable.com' }, { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://dattasable.com/portfolio' }] },
    { '@type': 'CollectionPage', '@id': 'https://dattasable.com/portfolio#collection', name: title, description, url: 'https://dattasable.com/portfolio', author: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com' }, mainEntity: { '@type': 'ItemList', itemListElement: flagshipProjects.map((project,index) => ({ '@type': 'ListItem', position: index+1, item: { '@type': 'CreativeWork', name: project.title, description: project.desc, url: `https://dattasable.com/portfolio/${project.flagship!.slug}` } })) } },
  ],
};
function PortfolioArchitectureHub() {
  return (
    <main className={styles.casePage} aria-labelledby="portfolio-engineering-standards" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
      <section className={styles.caseSection}>
        <span className={styles.eyebrow}>ENGINEERING STANDARDS &amp; VERIFICATION METHODOLOGY</span>
        <h2 id="portfolio-engineering-standards">How every portfolio system is architected and audited</h2>
        <p>
          Enterprise analytics and full-stack engineering portfolios often blur the boundary between static visual mockups and production-tested systems. Every case study documented on this hub—spanning{' '}
          <Link href="/portfolio/fabric-master">Microsoft Fabric capacity planning</Link>,{' '}
          <Link href="/portfolio/excel-dashboard-generator">OpenXML Excel generation</Link>,{' '}
          <Link href="/portfolio/enterprise-n8n-intelligence-automation">fault-tolerant n8n automation</Link>,{' '}
          <Link href="/portfolio/enterprise-global-business-analytics-3m">multi-million-row DuckDB modeling</Link>,{' '}
          <Link href="/portfolio/enterprise-power-bi-dashboard">66-measure Power BI semantic models</Link>, and{' '}
          <Link href="/portfolio/quick-world-logistics">logistics web platforms</Link>—follows an explicit evidence-first standard.
        </p>
        <p>
          Design mockups are labeled as design targets rather than live tenant screenshots; synthetic benchmark datasets are separated from client production telemetry; and every metric formula is traced back to its underlying table grain. Reviewers can inspect the exact scope boundaries, repository tests, and architectural trade-offs before engaging on a project.
        </p>
      </section>

      <section className={styles.caseSection}>
        <span className={styles.eyebrow}>ARCHITECTURAL TRADE-OFFS ACROSS DISCIPLINES</span>
        <h2>Core design decisions behind the flagship builds</h2>
        <div className={styles.premiumGrid}>
          <article className={styles.premiumCard}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>01 / SEMANTIC BI</span>
              <span className={styles.premiumPill}>STAR SCHEMA</span>
            </div>
            <h3>Single-Direction Star Schemas over Bidirectional Convenience</h3>
            <p>
              Across Power BI and Excel models, bidirectional cross-filtering is avoided in favor of strict one-to-many star schemas and explicit <code>USERELATIONSHIP</code> patterns. This prevents ambiguous filter propagation and keeps VertiPaq memory footprints predictable.
            </p>
            <ul className={styles.premiumSpecs}>
              <li>Base additive measures separated from ratio and time-intelligence logic</li>
              <li><code>DIVIDE()</code> zero-guards and explicit fiscal date dimensions</li>
              <li>Reconciliation against SQL control queries before publishing</li>
            </ul>
          </article>

          <article className={styles.premiumCard}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>02 / DATA SCALE</span>
              <span className={styles.premiumPill}>COLUMNAR</span>
            </div>
            <h3>Columnar Pre-Aggregation over Raw Browser Payloads</h3>
            <p>
              When analyzing 3,000,000 commercial transactions in the{' '}
              <Link href="/dashboards/world-business">World Business Intelligence</Link> cockpit, shipping raw gigabytes to the browser degrades usability. DuckDB columnar vectorization computes multi-dimensional slices upfront while keeping a 1,000-row audited ledger searchable.
            </p>
            <ul className={styles.premiumSpecs}>
              <li>Sub-100ms interactive cross-filtering across 6 continents and 50 markets</li>
              <li>Weighted ratio-of-sums margin aggregation at active filter grain</li>
              <li>12-point SQL parity suite verifying grand-total additivity</li>
            </ul>
          </article>

          <article className={styles.premiumCard}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>03 / AUTOMATION</span>
              <span className={styles.premiumPill}>IDEMPOTENT</span>
            </div>
            <h3>Modular Workflows &amp; Schema Quarantine over Monolithic Scripts</h3>
            <p>
              In the n8n automation suite, ingestion, enrichment, and notification are decoupled into modular sub-workflows. Composite hash keys guarantee idempotent writes when upstream webhooks retry, while malformed AI or API payloads route to quarantine rather than failing silently.
            </p>
            <ul className={styles.premiumSpecs}>
              <li>8 modular n8n workflows with exponential backoff on 429/500 errors</li>
              <li>51 repository-reported unit and integration checks</li>
              <li>Strict separation of local throughput benchmarks from cloud API SLAs</li>
            </ul>
          </article>

          <article className={styles.premiumCard}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>04 / FULL-STACK</span>
              <span className={styles.premiumPill}>SERVER-FIRST</span>
            </div>
            <h3>Server-Side Auth Boundaries &amp; Pure OpenXML Generation</h3>
            <p>
              Web platforms such as Fabric Master, Excel Dashboard Generator, and Quick World Logistics isolate sensitive mutations on the server while keeping spreadsheet parsing and capacity math deterministic, macro-free, and responsive in the browser.
            </p>
            <ul className={styles.premiumSpecs}>
              <li>Zero VBA macros (<code>.xlsm</code>) in exported enterprise Excel models</li>
              <li>Strict TypeScript and Zod schema validation on API boundaries</li>
              <li>Clear separation between public SEO routes and staff portals</li>
            </ul>
          </article>
        </div>
      </section>

      <section className={styles.caseSection}>
        <span className={styles.eyebrow}>VERIFICATION &amp; REPRODUCIBILITY CHECKLIST</span>
        <h2>Four-gate technical audit applied to every engagement</h2>
        <div className={styles.architecture}>
          <div>
            <small>01 / GRAIN &amp; RECONCILIATION</small>
            <p>
              Every KPI card and summary table is checked against its source table grain to prevent many-to-many fan-out. Ratio metrics (gross margin, conversion rate, SLA attainment) are evaluated as <code>SUM(numerator) / SUM(denominator)</code> rather than unweighted averages of percentages.
            </p>
          </div>
          <div>
            <small>02 / PROVENANCE &amp; CLASSIFICATION</small>
            <p>
              Portfolio assets explicitly distinguish live production interfaces, repository-documented code, synthetic demonstration models, and Power BI design targets. No synthetic or illustrative figures are presented as verified client financials.
            </p>
          </div>
          <div>
            <small>03 / SECURITY &amp; ACCESS HYGIENE</small>
            <p>
              Row-Level Security (RLS) roles, API credentials, and webhook signatures are verified against negative test cases. Exported Excel workbooks contain zero hidden macros or external network links.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.caseSection}>
        <span className={styles.eyebrow}>EXPLORE THE KNOWLEDGE &amp; SERVICE ECOSYSTEM</span>
        <h2>Continue into technical references, labs, and advisory</h2>
        <div className={styles.premiumGrid}>
          <Link href="/knowledge/dax" className={styles.premiumCard} style={{ textDecoration: 'none' }}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>KNOWLEDGE</span>
              <span className={styles.premiumPill}>DAX &amp; BI ↗</span>
            </div>
            <h3>DAX &amp; Semantic Modeling Reference</h3>
            <p>Evaluation context, CALCULATE modifiers, time intelligence, and VertiPaq optimization patterns.</p>
          </Link>
          <Link href="/knowledge/microsoft-fabric" className={styles.premiumCard} style={{ textDecoration: 'none' }}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>KNOWLEDGE</span>
              <span className={styles.premiumPill}>FABRIC ↗</span>
            </div>
            <h3>Microsoft Fabric &amp; OneLake Architecture</h3>
            <p>Medallion Delta tables, DirectLake framing guardrails, and F-SKU capacity smoothing.</p>
          </Link>
          <Link href="/research/weighted-kpi-aggregation" className={styles.premiumCard} style={{ textDecoration: 'none' }}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>RESEARCH</span>
              <span className={styles.premiumPill}>METHODOLOGY ↗</span>
            </div>
            <h3>Weighted KPI Aggregation Research</h3>
            <p>Why unweighted averages of ratios distort executive scorecards and how to enforce aggregate grain.</p>
          </Link>
          <Link href="/trust" className={styles.premiumCard} style={{ textDecoration: 'none' }}>
            <div className={styles.premiumCardTop}>
              <span className={styles.premiumIndex}>GOVERNANCE</span>
              <span className={styles.premiumPill}>TRUST ↗</span>
            </div>
            <h3>Engineering Trust &amp; Scope Transparency</h3>
            <p>Review verification standards, accessibility commitments, and security practices.</p>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioStructuredData).replace(/</g, '\\u003c') }}
      />
      <Suspense fallback={<><PortfolioHero /><FeaturedProjectShowcase /><PortfolioArchitectureHub /></>}>
        <PortfolioClientPage hero={<PortfolioHero />} showcase={<><FeaturedProjectShowcase /><PortfolioArchitectureHub /></>} />
      </Suspense>
    </>
  );
}
