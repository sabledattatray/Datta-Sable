import type { Metadata } from 'next';
import Link from 'next/link';
import ContactPageClient from './ContactPageClient';
export const metadata: Metadata = {
  title: { absolute: 'Start a Project | Datta Sable Technology Consulting' },
  description: 'Discuss web development, custom applications, Power BI, Microsoft Fabric, data engineering and automation with independent technology consultant Datta Sable.',
  keywords: ['contact Datta Sable', 'BI consulting', 'data analytics consultant', 'Power BI developer', 'hire data analyst India'],
  alternates: {
    canonical: 'https://dattasable.com/contact',
  },
  openGraph: {
    title: 'Contact Datta Sable | BI Consulting & Data Analytics',
    description: 'Reach out for dashboard development, data analytics consulting, SQL automation, and Power BI projects. Available for freelance and enterprise engagements.',
    url: 'https://dattasable.com/contact',
    type: 'website',
    images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Contact Datta Sable | BI Expert' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Datta Sable | BI Consulting',
    description: 'Available for freelance BI consulting. Dashboard development, SQL automation, Python ETL. Discuss your project scope and requirements.',
    images: ['/images/datta-sable-og.webp'],
  },
};

export default function ContactPage() {
  return (
    <ContactPageClient>
      <section
        aria-labelledby="consulting-guide-heading"
        style={{
          marginTop: '4rem',
          paddingTop: '3rem',
          borderTop: '1px solid var(--border)',
          display: 'grid',
          gap: '2.25rem',
          color: 'var(--muted)',
          lineHeight: 1.75,
          fontSize: '0.96rem',
        }}
      >
        <header>
          <span style={{ fontFamily: 'var(--font-syne), sans-serif', fontSize: '0.78rem', letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase' }}>
            ENGAGEMENT ARCHITECTURE &amp; DISCOVERY GUIDE
          </span>
          <h2 id="consulting-guide-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, color: 'var(--text)', marginTop: '0.6rem', marginBottom: '0.75rem' }}>
            How Technical Consulting, Audits, and Custom Builds Are Scoped
          </h2>
          <p style={{ maxWidth: '78ch' }}>
            Strong engineering engagements start with clear boundaries before a single line of DAX, SQL, Python, or TypeScript is written. Whether you need a 3-day Power BI semantic model audit, a Microsoft Fabric Medallion Lakehouse, an automated reporting workflow, or a custom Next.js business application, the sections below outline how work is evaluated, secured, and delivered.
          </p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
            <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              1. Fixed-Scope Power BI &amp; Fabric Audits
            </h3>
            <p style={{ marginBottom: '0.6rem' }}>
              Best for teams experiencing slow report visuals, unexplained KPI discrepancies across workspaces, or rising Fabric Capacity Unit consumption. Over three business days, we inspect VertiPaq memory footprints, query folding breaks in Power Query M, DAX storage-engine vs. formula-engine timings, and Direct Lake fallback behavior.
            </p>
            <p>
              Deliverables include a prioritized remediation matrix and concrete model refactoring steps. Review transparent rates on the <Link href="/pricing" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>pricing page</Link> or check our <Link href="/knowledge/power-bi" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Power BI engineering standards</Link>.
            </p>
          </div>

          <div style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
            <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              2. Data Engineering &amp; Lakehouse Pipelines
            </h3>
            <p style={{ marginBottom: '0.6rem' }}>
              Designed for organizations consolidating fragmented ERPs, logistics feeds, and spreadsheets into a single governed source of truth. We architect Bronze, Silver, and Gold Medallion layers using Microsoft Fabric, SQL Server, PostgreSQL, or Python, enforcing schema validation and idempotent upserts so upstream drift never corrupts executive KPIs.
            </p>
            <p>
              Explore <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Microsoft Fabric architecture</Link> and <Link href="/knowledge/data-quality" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>data quality patterns</Link>.
            </p>
          </div>

          <div style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
            <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              3. Workflow Automation &amp; Custom Web Apps
            </h3>
            <p style={{ marginBottom: '0.6rem' }}>
              When manual CSV reconciliation, invoice tracking, or operational portals slow down your team, we build deterministic automation via n8n, Python, and Next.js/TypeScript. Every workflow includes explicit retry paths, human-in-the-loop review gates, and audit logging.
            </p>
            <p>
              See <Link href="/services" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>all consulting services</Link> and inspect live work in the <Link href="/portfolio" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>project portfolio</Link>.
            </p>
          </div>
        </div>

        <div>
          <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600, marginBottom: '0.65rem' }}>
            What to Include in Your Initial Message for a Faster, More Accurate Response
          </h3>
          <p style={{ marginBottom: '0.75rem' }}>
            You do not need a 30-page RFP to start a conversation, but sharing four concrete details helps us move directly from introductions to architectural options on our first call:
          </p>
          <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.55rem' }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>Decision or Bottleneck:</strong> Describe the operational question that is currently blocked—for example, &ldquo;three regional managers see different collection totals&rdquo; or &ldquo;weekly Excel consolidation takes 12 analyst hours every Monday.&rdquo;
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Current Data Sources &amp; Stack:</strong> List where records live today (SQL Server, Tally/ERP exports, Postgres, Google Sheets, REST APIs, or OneLake) and where users consume outputs (Power BI Service, Excel, or a web portal).
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Data Volume &amp; Refresh Cadence:</strong> Approximate row counts, historical retention window, and whether decisions require daily batch updates or near-real-time telemetry.
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Constraints &amp; Timeline:</strong> Mention compliance boundaries, on-premises gateway restrictions, target launch dates, or whether you prefer a fixed-scope audit versus milestone delivery.
            </li>
          </ul>
          <p style={{ marginTop: '0.75rem' }}>
            If you would like help structuring these details before writing, use the <Link href="/project-planner" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>interactive Project Planner</Link> to generate an editable brief, or model manual reporting hours in the <Link href="/tools/bi-roi-calculator" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>BI ROI Calculator</Link>.
          </p>
        </div>

        <div>
          <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600, marginBottom: '0.65rem' }}>
            Typical Delivery Cadence &amp; Post-Handover Ownership
          </h3>
          <p style={{ marginBottom: '0.75rem' }}>
            Every custom build or advisory sprint is structured around short, inspectable milestones rather than multi-month black-box retainers. Following discovery, you receive a written architecture brief summarizing source mappings, measure definitions, acceptance checks, and explicit exclusions—so there are no surprises around licensing, gateway setup, or third-party API limits.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            During implementation, progress is demonstrated in your own staging workspace or Git repository so your internal analysts can validate edge cases early. At handover, you retain full ownership of all PBIX semantic models, SQL views, Python/n8n workflows, and documentation, with zero vendor lock-in. If you are preparing an internal business case first, test weighted KPI behavior in our <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Weighted KPI Lab</Link>, read our <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>aggregation research</Link>, or browse <Link href="/blog" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>technical field notes</Link>.
          </p>
        </div>

        <div>
          <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600, marginBottom: '0.65rem' }}>
            Confidentiality, NDAs, and Data-Handling Boundaries
          </h3>
          <p style={{ marginBottom: '0.75rem' }}>
            Never paste confidential customer records, API keys, or proprietary financial tables into a public contact form. During initial discovery, anonymized schema samples or redacted screenshots are sufficient. Before inspecting any production database, semantic model, or internal repository, we execute a mutual Non-Disclosure Agreement (NDA) and operate strictly inside your organization&apos;s least-privilege IAM roles or dedicated dev/test workspaces.
          </p>
          <p>
            To preview how synthetic MIS KPIs, threshold alerts, and formula-audit patterns are structured in-browser without any file upload, inspect <Link href="/tools/open-mis" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Nexdial OpenMIS</Link>. You can also review my <Link href="/trust/security" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>security documentation</Link>, <Link href="/knowledge/standards" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>engineering standards</Link>, and <Link href="/solutions" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>problem-based solution paths</Link>.
          </p>
        </div>

        <div>
          <h3 style={{ color: 'var(--text)', fontSize: '1.18rem', fontWeight: 600, marginBottom: '0.65rem' }}>
            What Happens After You Send an Enquiry
          </h3>
          <p style={{ marginBottom: '0.75rem' }}>
            Every technical enquiry is reviewed directly rather than routed through an automated sales script. Within one to two business days, you receive a practical response outlining either follow-up questions about your data grain and gateway constraints, or a recommendation on the smallest sensible starting point—whether that is a 60-minute <Link href="/mentorship" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>architecture review</Link>, a 3-day semantic model audit, or a scoped Phase 1 build.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            If a simpler local workflow or <Link href="/knowledge/excel" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Excel</Link>/<Link href="/knowledge/power-query" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Power Query</Link> refactor solves your problem without new cloud licensing or custom engineering, we will tell you that upfront. Our goal is durable, maintainable reporting and automation—not unnecessary infrastructure.
          </p>
          <p>
            Before our call, you may also find it helpful to inspect our <Link href="/research/sql-join-aggregation" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>SQL join aggregation research</Link>, compare <Link href="/knowledge/comparisons" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>workflow vs. agentic architectures</Link>, or sketch your current system handoffs in <Link href="/tools/mermaid-forge" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Mermaid Forge</Link> so we can focus immediately on bottlenecks and acceptance criteria.
          </p>
          <p>
            To protect client confidentiality during initial scoping, never attach unredacted customer tables, production connection strings, or private API keys to your first inquiry. Sharing anonymized column headers, target refresh cadences, approximate row volumes, and the decisions your leadership team needs to make each week gives us everything required to propose a clean architecture, timeline, and fixed milestone estimate. You can also review our <Link href="/pricing" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>transparent pricing tiers</Link> and <Link href="/trust" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Trust Center boundaries</Link> before booking.
          </p>
        </div>
      </section>
    </ContactPageClient>
  );
}
