import { Metadata } from 'next';
import Link from 'next/link';
import AboutContent from '@/components/AboutContent';

export const revalidate = 3600;


export const metadata: Metadata = {
  title: { absolute: "About Datta Sable | BI & Data Strategy Expert" },
  description: "Meet Datta Sable, a Mumbai-based business intelligence and data strategy professional. Explore his approach, career journey, technical focus, and learning archive.",
  alternates: {
    canonical: 'https://dattasable.com/about',
  },
  openGraph: {
    title: "About Datta Sable | BI & Data Strategy Expert",
    description: "Business context, analytical thinking, and thoughtful design. Meet the person behind the data systems and technical guides.",
    url: 'https://dattasable.com/about',
    type: 'profile',
    images: [
      {
        url: "/images/og-main.webp",
        width: 1200,
        height: 630,
        alt: "Datta Sable | BI & Data Strategy Expert",
      },
    ],
  },

  twitter: { card: 'summary_large_image', title: "About Datta Sable | BI & Data Strategy Expert", description: "Meet Datta Sable, a Mumbai-based business intelligence and data strategy professional. Explore his approach, career journey, technical focus, and learning archive.", images: ['/images/datta-sable-og.webp'] },
};

export default function AboutPage() {
  return (
    <AboutContent>
      <section
        aria-labelledby="about-engineering-practice"
        style={{
          padding: '4rem 0',
          borderTop: '1px solid var(--border)',
          color: 'var(--muted)',
          lineHeight: 1.75,
          fontSize: '0.97rem',
        }}
      >
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          <header>
            <span style={{ fontFamily: 'var(--font-syne), sans-serif', fontSize: '0.78rem', letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase' }}>
              05 / PRACTICE &amp; ARCHITECTURE
            </span>
            <h2 id="about-engineering-practice" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, color: 'var(--text)', marginTop: '0.6rem', marginBottom: '0.75rem' }}>
              How Operations Experience Shapes Technical Architecture
            </h2>
            <p style={{ maxWidth: '78ch' }}>
              Working inside high-volume banking collections, PAN-India NBFC MIS, and logistics operations teaches a lesson that pure software tutorials rarely emphasize: an executive dashboard is only as trustworthy as the operational process that feeds it. Every architectural habit in my practice traces back to closing the gap between raw operational reality and decision-grade reporting.
            </p>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                Traceable Lineage Over Decorative Visuals
              </h3>
              <p>
                In credit-card delinquency, agency reconciliation, and fleet payout operations, a single unweighted ratio or stale lookup table immediately breaks stakeholder trust. That is why every semantic model I build prioritizes conformed star schemas, explicit grain boundaries, and weighted aggregation rules—documented in our <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)' }}>weighted KPI research</Link> and interactive <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)' }}>Weighted KPI Lab</Link>.
              </p>
            </article>

            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                Local-First Tooling &amp; Open Engineering
              </h3>
              <p>
                Analysts frequently need to inspect MIS KPI structures, threshold alerts, and formula-pattern examples without uploading company files to third-party SaaS clouds. That constraint led me to build <Link href="/tools/open-mis" style={{ color: 'var(--accent)' }}>Nexdial OpenMIS</Link> (an interactive client-side synthetic MIS KPI and threshold preset demonstration with zero server uploads) and <Link href="/tools/mermaid-forge" style={{ color: 'var(--accent)' }}>Mermaid Forge</Link>, both documented with dated evidence in the <Link href="/products/engineering" style={{ color: 'var(--accent)' }}>engineering ecosystem</Link>.
              </p>
            </article>

            <article style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
              <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                Governance, Standards, and Handover
              </h3>
              <p>
                Consulting work should never create permanent dependency on the consultant. Every <Link href="/services" style={{ color: 'var(--accent)' }}>Power BI, Microsoft Fabric, or automation engagement</Link> is delivered inside your own cloud tenant under mutual NDA, backed by Git-tracked definitions, <Link href="/knowledge/standards" style={{ color: 'var(--accent)' }}>engineering standards</Link>, and <Link href="/trust/security" style={{ color: 'var(--accent)' }}>transparent security practices</Link>.
              </p>
            </article>
          </div>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600, marginBottom: '0.6rem' }}>
              Where to Explore Next
            </h3>
            <p>
              If you are evaluating a collaboration, start by inspecting live deliverables in the <Link href="/portfolio" style={{ color: 'var(--accent)' }}>project portfolio</Link>, reviewing fixed-scope audits and mentorship rates on the <Link href="/pricing" style={{ color: 'var(--accent)' }}>pricing page</Link>, or scoping an initiative in the <Link href="/project-planner" style={{ color: 'var(--accent)' }}>Project Planner</Link>. If you are a practitioner sharpening your own craft, explore the <Link href="/knowledge" style={{ color: 'var(--accent)' }}>Knowledge Hub</Link>, <Link href="/certification" style={{ color: 'var(--accent)' }}>certification readiness guide</Link>, <Link href="/products" style={{ color: 'var(--accent)' }}>digital blueprints</Link>, and <Link href="/blog" style={{ color: 'var(--accent)' }}>technical articles</Link>.
            </p>
          </div>
        </div>
      </section>
    </AboutContent>
  );
}
