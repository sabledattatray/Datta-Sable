import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogList from '@/components/BlogList';
import type { PublicBlogPost } from '@/lib/blog-posts';
import { getPublishedBlogPosts } from '@/lib/blog-posts';

export const metadata: Metadata = {
  title: 'Blog — Power BI, SQL, AI & Data Engineering Articles',
  description: 'In-depth articles on Power BI, Tableau, SQL, Microsoft Fabric, Python data engineering, and AI workflows. Technical breakdowns for data professionals.',
  openGraph: {
    title: 'Blog — Power BI, SQL, AI & Data Engineering Articles | Datta Sable',
    description: 'In-depth articles on Power BI, Tableau, SQL, Microsoft Fabric, Python data engineering, and AI workflows.',
    url: 'https://dattasable.com/blog',
    type: 'website',
    images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Datta Sable Blog — BI & Data Engineering' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Power BI, SQL, AI & Data Engineering | Datta Sable',
    description: 'Technical articles on Power BI, Tableau, SQL, Microsoft Fabric, Python & AI.',
    images: ['/images/datta-sable-og.webp'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://dattasable.com/blog' },
};

export const revalidate = 3600; // Revalidate every hour

export default async function BlogPage() {
  let posts: PublicBlogPost[] = [];
  try {
    posts = await getPublishedBlogPosts();
  } catch (error) {
    console.error('Failed to retrieve blog posts:', error);
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <main className="boxed-wrapper" style={{ overflow: 'clip', minHeight: '80vh' }}>
        <BlogList initialPosts={posts.map(post => ({
          slug: post.slug, title: post.title, category: post.category, excerpt: post.excerpt,
          image: post.image, tags: post.tags, date: post.date,
          readTime: typeof post.readTime === 'number' || typeof post.readTime === 'string' ? post.readTime : null,
        }))} />

        <section
          aria-labelledby="editorial-reading-paths"
          style={{
            maxWidth: '1120px',
            margin: '3rem auto 4rem',
            padding: '3rem 1.5rem 0',
            borderTop: '1px solid var(--border)',
            color: 'var(--muted)',
            lineHeight: 1.75,
            fontSize: '0.96rem',
          }}
        >
          <header style={{ marginBottom: '2rem' }}>
            <span style={{ fontFamily: 'var(--font-syne), sans-serif', fontSize: '0.78rem', letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase' }}>
              CURATED ENGINEERING TRACKS
            </span>
            <h2 id="editorial-reading-paths" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, color: 'var(--text)', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
              Structured Reading Paths Across BI, Microsoft Fabric, and Automation
            </h2>
            <p style={{ maxWidth: '78ch' }}>
              Individual articles solve specific debugging questions—a slow DAX measure, a broken Power Query folding step, or a Delta Parquet compaction bottleneck. To build end-to-end architectural fluency, combine the articles above with the structured tracks, interactive labs, and engineering standards below.
            </p>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                1. Power BI Semantic Modeling &amp; DAX
              </h3>
              <p style={{ marginBottom: '0.75rem' }}>
                Focuses on star-schema grain discipline, VertiPaq dictionary compression, calculation groups, and eliminating context-transition bugs. Pair your reading with the <Link href="/knowledge/power-bi" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Power BI track</Link>, <Link href="/knowledge/dax" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>DAX reference</Link>, and <Link href="/knowledge/power-query" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Power Query folding standards</Link>.
              </p>
              <p>
                Verify ratio behavior interactively in the <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Weighted KPI Lab</Link> and <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>aggregation research</Link>.
              </p>
            </article>

            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                2. Microsoft Fabric &amp; Data Engineering
              </h3>
              <p style={{ marginBottom: '0.75rem' }}>
                Covers Medallion Lakehouse boundaries (Bronze/Silver/Gold), OneLake shortcuts, Direct Lake vs. DirectQuery fallback, and T-SQL Warehouse trade-offs. Explore <Link href="/blog/microsoft-fabric" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Fabric articles</Link>, the <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Fabric knowledge base</Link>, and <Link href="/knowledge/data-engineering" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>data engineering patterns</Link>.
              </p>
              <p>
                Preparing for certification? Review <Link href="/certification" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>DP-600/DP-700 readiness</Link> and the <Link href="/products/dp-700-study-package" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>DP-700 Study Package</Link>.
              </p>
            </article>

            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                3. Automation, SQL, Python &amp; Data Quality
              </h3>
              <p style={{ marginBottom: '0.75rem' }}>
                Addresses idempotent ETL pipelines, schema-drift quarantine gates, n8n/Python orchestration, and deterministic Excel MIS replacement. Read <Link href="/knowledge/sql" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>SQL optimization</Link>, <Link href="/knowledge/python" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Python engineering</Link>, <Link href="/knowledge/automation" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>automation guides</Link>, and <Link href="/knowledge/data-quality" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>data quality checks</Link>.
              </p>
              <p>
                Model automation payback in the <Link href="/tools/bi-roi-calculator" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>BI ROI Calculator</Link>.
              </p>
            </article>

            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                4. AI Workflows &amp; Full-Stack Systems
              </h3>
              <p style={{ marginBottom: '0.75rem' }}>
                Documents how to separate probabilistic LLM generation from deterministic schema validation, Next.js/TypeScript portals, and local-first browser tooling. Explore <Link href="/knowledge/full-stack-engineering" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>full-stack engineering</Link>, <Link href="/knowledge/rfc/001-prompt-hardening" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>engineering RFCs</Link>, and <Link href="/glossary" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>technical glossary</Link>.
              </p>
              <p>
                Try <Link href="/tools/open-mis" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Nexdial OpenMIS</Link> or <Link href="/tools/mermaid-forge" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Mermaid Forge</Link>.
              </p>
            </article>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600 }}>
              Editorial Standards: How Articles Are Researched and Verified
            </h3>
            <p>
              Every technical guide published here is written from production engineering constraints—banking collections MIS, logistics operations, enterprise Power BI semantic models, and Microsoft Fabric Lakehouse migrations—rather than generic vendor documentation rewrites. Where a recommendation involves a trade-off (such as Import mode memory overhead versus Direct Lake capacity framing, or Excel VBA speed versus Power Query maintainability), both sides of the boundary are stated explicitly.
            </p>
            <p>
              We avoid fabricated benchmark claims and unverified savings percentages. When mathematical behavior matters—such as weighted KPI aggregation across unequal cohorts or Tukey IQR outlier detection—we publish the exact equations alongside interactive sandboxes so you can verify the behavior yourself before deploying to production. Review our <Link href="/editorial-policy" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>editorial policy</Link>, <Link href="/knowledge/standards" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>engineering standards</Link>, and <Link href="/trust" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>trust center</Link>.
            </p>
            <p>
              Looking to turn an article pattern into an active project? Explore <Link href="/solutions" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>problem-based solutions</Link>, inspect live deliverables in the <Link href="/portfolio" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>portfolio</Link>, browse <Link href="/products" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>digital blueprints</Link>, review <Link href="/services" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>consulting services</Link> and <Link href="/pricing" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>pricing</Link>, or <Link href="/contact" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>start a conversation</Link>.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
            <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600 }}>
              Six Recurring Production Bottlenecks Explored Across the Archive
            </h3>
            <p>
              If you are navigating a live analytics or data engineering issue today, most articles in this library address one of six high-leverage failure modes encountered in real enterprise environments:
            </p>
            <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.65rem' }}>
              <li>
                <strong style={{ color: 'var(--text)' }}>DAX Context Transition &amp; Iterator Overhead:</strong> Calling row-by-row iterators (<code>SUMX</code>, <code>AVERAGEX</code>) over multi-million-row fact tables with nested <code>FILTER</code> predicates forces expensive Formula Engine callbacks. Our guides show how to push predicates into Storage Engine scans and centralize time-intelligence logic inside calculation groups (<Link href="/knowledge/dax" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>DAX track</Link>).
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Silent Direct Lake Fallback to DirectQuery:</strong> Microsoft Fabric Direct Lake models deliver in-memory speed only while queries remain within Delta Parquet framing limits and avoid unsupported SQL views or row-level security constructs. Articles in our <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Fabric track</Link> explain how to monitor and prevent silent fallback.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Broken Query Folding in Power Query M:</strong> Reordering transformation steps—such as applying custom M functions or index columns before filtering dates—disables native SQL pushdown and forces Power BI to pull entire unindexed tables across the network (<Link href="/knowledge/power-query" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Power Query track</Link>).
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Unweighted Ratio Averaging (Simpson&apos;s Paradox):</strong> Averaging pre-calculated percentages across branches, SKUs, or cohorts of unequal volume distorts executive reporting. We document exact numerator/denominator patterns in the <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Weighted KPI Lab</Link> and <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>research note</Link>.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Schema Drift &amp; Non-Idempotent Pipelines:</strong> Upstream ERP exports frequently rename columns, shift date formats, or re-send partial batches. Our <Link href="/knowledge/data-quality" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>data quality</Link> and <Link href="/knowledge/automation" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>automation</Link> articles detail schema gates and atomic swap patterns.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Local-First Privacy vs. Cloud Ingestion:</strong> Not every operational review needs a cloud warehouse. I examine synthetic MIS KPI and threshold presets in <Link href="/tools/open-mis" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Nexdial OpenMIS</Link>, DDE formula sanitization, and strict client-side diagramming in <Link href="/tools/mermaid-forge" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Mermaid Forge</Link>.
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
