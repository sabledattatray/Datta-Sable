import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Check, ArrowRight, ShieldCheck, Zap, BookOpen, UserCheck, Layers, HelpCircle } from 'lucide-react';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: 'Pricing & Plans — Transparent Rates for BI, Mentorship & eBooks | Datta Sable' },
  description: 'Transparent pricing for Power BI architecture audits, Microsoft Fabric consulting, 1:1 technical mentorship, and practical engineering eBooks by Datta Sable.',
  alternates: {
    canonical: 'https://dattasable.com/pricing',
  },
  openGraph: {
    title: 'Pricing & Plans | Datta Sable',
    description: 'Clear, transparent pricing for independent BI consulting, technical mentorship, and digital engineering resources.',
    url: 'https://dattasable.com/pricing',
    type: 'website',
    images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Datta Sable Pricing & Plans' }],
  },

  twitter: { card: 'summary_large_image', title: 'Pricing & Plans — Transparent Rates for BI, Mentorship & eBooks | Datta Sable', description: 'Transparent pricing for Power BI architecture audits, Microsoft Fabric consulting, 1:1 technical mentorship, and practical engineering eBooks by Datta Sable.', images: ['/images/datta-sable-og.webp'] },
};

const PRICING_PLANS = [
  {
    id: 'ebooks',
    name: 'Digital Learning eBooks',
    category: 'Self-Paced Guides',
    price: 499,
    priceDisplay: '₹499',
    usdEquivalent: '~$6 USD',
    billing: 'One-time payment · Instant PDF download',
    description: 'Comprehensive, battle-tested practical guides covering Power BI calculation groups, DAX patterns, and modern data modeling.',
    badge: 'Popular Resource',
    icon: BookOpen,
    features: [
      'Full unabridged PDF delivery to private library',
      'Downloadable DAX code samples and model templates',
      'Production-tested calculation group architectures',
      'Free lifetime updates for minor editions',
      'Verified Razorpay checkout with instant invoice',
    ],
    ctaLabel: 'Browse eBook Library',
    ctaHref: '/ebooks',
    primary: false,
  },
  {
    id: 'mentorship',
    name: '1:1 Technical Mentorship',
    category: 'Direct Coaching',
    price: 1499,
    priceDisplay: '₹1,499',
    usdEquivalent: '~$18 USD',
    billing: 'Per 60-minute session · Scheduled directly',
    description: 'One-on-one session with Datta Sable covering Power BI architecture, SQL query performance, DP-600 roadmap, or portfolio reviews.',
    badge: 'Most Booked',
    icon: UserCheck,
    features: [
      '60-minute private video session (Google Meet)',
      'Live code review and architecture troubleshooting',
      'Portfolio, resume, or technical interview guidance',
      'Actionable written summary and resource links after call',
      'Direct WhatsApp follow-up for 7 days post-session',
    ],
    ctaLabel: 'Book 1:1 Mentorship',
    ctaHref: '/mentorship',
    primary: true,
  },
  {
    id: 'architecture-audit',
    name: 'Power BI & Fabric Audit',
    category: 'Fixed-Scope Consulting',
    price: 14999,
    priceDisplay: '₹14,999',
    usdEquivalent: '~$180 USD',
    billing: 'Fixed-scope engagement · 3 business days',
    description: 'In-depth diagnostic review of your enterprise Power BI semantic models, Direct Lake partition strategy, and DAX execution plans.',
    badge: 'Enterprise Quality',
    icon: Layers,
    features: [
      'Complete VertiPaq memory analyzer and footprint audit',
      'DAX query plan bottleneck identification',
      'Direct Lake vs Import mode trade-off assessment',
      'Row-Level Security (RLS) and governance validation',
      'Detailed PDF audit report with step-by-step remediation plan',
    ],
    ctaLabel: 'Request Model Audit',
    ctaHref: '/contact?service=audit',
    primary: false,
  },
  {
    id: 'enterprise-consulting',
    name: 'Enterprise BI Consulting',
    category: 'Custom Engineering',
    price: 49999,
    priceDisplay: '₹49,999+',
    usdEquivalent: '~$600+ USD',
    billing: 'Per milestone / Retainer engagement',
    description: 'Full-cycle analytics delivery: Microsoft Fabric Lakehouse setup, Medallion ETL pipeline architecture, and executive dashboard design.',
    badge: 'Custom Scope',
    icon: Zap,
    features: [
      'End-to-end Medallion architecture (Bronze/Silver/Gold)',
      'Automated data ingestion via Fabric pipelines and n8n',
      'High-fidelity executive dashboard design',
      'CI/CD deployment pipelines with Git integration',
      'Strict enterprise NDA and confidentiality guarantee',
    ],
    ctaLabel: 'Enquire for Consulting',
    ctaHref: '/contact?service=consulting',
    primary: false,
  },
];

const PRICING_FAQS = [
  {
    q: 'What payment methods are supported?',
    a: 'We accept all major credit/debit cards, UPI (Google Pay, PhonePe, Paytm), NetBanking, and international cards securely processed via Razorpay. International clients can also pay via PayPal or Wire Transfer.',
  },
  {
    q: 'Do you offer refunds on digital eBooks or mentorship sessions?',
    a: 'Mentorship sessions can be rescheduled up to 12 hours before the scheduled time with zero fee. Digital eBooks are non-refundable once downloaded, but we are committed to your complete satisfaction—please reach out if you experience any issue.',
  },
  {
    q: 'Can enterprise engagements be billed against a corporate GST invoice?',
    a: 'Yes, full tax invoices with corporate GST details are provided for Indian entities. International enterprise clients receive standard commercial invoices with bank wiring details.',
  },
  {
    q: 'Is an NDA signed before accessing our proprietary data or models?',
    a: 'Absolutely. A mutual Non-Disclosure Agreement (NDA) is signed prior to inspecting any proprietary semantic models, database structures, or analytical pipelines.',
  },
];

export default function PricingPage() {
  const schemaOffers = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Datta Sable Services and Digital Products Pricing',
    description: 'Transparent pricing catalog for digital eBooks, 1:1 technical mentorship, and enterprise BI architecture consulting.',
    url: 'https://dattasable.com/pricing',
    itemListElement: PRICING_PLANS.map((plan, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: plan.name,
        description: plan.description,
        url: `https://dattasable.com${plan.ctaHref}`,
      },
      price: plan.price.toString(),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `https://dattasable.com${plan.ctaHref}`,
      seller: {
        '@type': 'Person',
        name: 'Datta Sable',
        url: 'https://dattasable.com',
      },
    })),
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOffers) }}
      />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 1.5rem 6rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.35rem 0.85rem',
            borderRadius: '9999px',
            background: 'var(--surface2)',
            border: '1px solid var(--border)',
            fontSize: '0.8125rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--accent)',
            marginBottom: '1rem',
          }}>
            <ShieldCheck size={14} /> Transparent &amp; Direct Pricing
          </div>
          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: '1.25rem',
            letterSpacing: '-0.02em',
          }}>
            Clear value.<br /><span style={{ color: 'var(--accent)' }}>No hidden surprises.</span>
          </h1>
          <p style={{
            maxWidth: '680px',
            margin: '0 auto',
            fontSize: '1.125rem',
            lineHeight: 1.6,
            color: 'var(--muted)',
          }}>
            Whether you are looking for practical eBooks, personalized 1:1 technical mentorship, or high-impact enterprise BI architecture audits, find the exact package that fits your goals.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '1.5rem',
          marginBottom: '5rem',
          alignItems: 'stretch',
        }}>
          {PRICING_PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'var(--surface)',
                  border: plan.primary ? '2px solid var(--accent)' : '1px solid var(--border)',
                  borderRadius: '16px',
                  padding: '2rem 1.5rem',
                  position: 'relative',
                  boxShadow: plan.primary ? '0 12px 30px rgba(0, 0, 0, 0.2)' : 'none',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                }}
              >
                {plan.badge && (
                  <span style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '1.5rem',
                    background: plan.primary ? 'var(--accent)' : 'var(--surface2)',
                    color: plan.primary ? '#000' : 'var(--text)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '9999px',
                    border: '1px solid var(--border)',
                  }}>
                    {plan.badge}
                  </span>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'var(--surface2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)',
                  }}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 600 }}>
                      {plan.category}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>{plan.name}</h3>
                  </div>
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.5, minHeight: '3.5rem', marginBottom: '1.5rem' }}>
                  {plan.description}
                </p>

                {/* Price Display */}
                <div style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)' }}>
                      {plan.priceDisplay}
                    </span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                      INR ({plan.usdEquivalent})
                    </span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginTop: '0.25rem' }}>
                    {plan.billing}
                  </span>
                </div>

                {/* Features List */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {plan.features.map((feature) => (
                    <li key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', lineHeight: 1.4 }}>
                      <Check size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Link */}
                <Link
                  href={plan.ctaHref}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    width: '100%',
                    padding: '0.85rem 1.25rem',
                    borderRadius: '10px',
                    background: plan.primary ? 'var(--btn-primary-bg)' : 'var(--surface2)',
                    color: plan.primary ? 'var(--btn-primary-text)' : 'var(--text)',
                    border: '1px solid var(--border)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {plan.ctaLabel} <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* FAQs */}
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '0.5rem' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9375rem' }}>Clear answers on payment security, delivery, and corporate engagements.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {PRICING_FAQS.map((faq) => (
              <div key={faq.q} style={{ padding: '1.25rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <HelpCircle size={16} style={{ color: 'var(--accent)' }} /> {faq.q}
                </h4>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Practitioner Buying & Scope Guide */}
        <section
          aria-labelledby="pricing-scope-guide"
          style={{
            marginTop: '4.5rem',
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
            <h2 id="pricing-scope-guide" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.6rem' }}>
              How to Choose the Right Engagement Tier
            </h2>
            <p style={{ maxWidth: '78ch' }}>
              Pricing is structured around clear engineering outcomes rather than vague hourly buckets. Use the breakdown below to decide whether self-paced documentation, a focused 60-minute review, a fixed-scope diagnostic audit, or a milestone-based build fits your current bottleneck.
            </p>
          </header>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              1. Self-Paced eBooks vs. 1:1 Technical Mentorship
            </h3>
            <p style={{ marginBottom: '0.75rem' }}>
              If your immediate need is mastering repeatable <Link href="/knowledge/dax" style={{ color: 'var(--accent)' }}>DAX calculation groups</Link>, star-schema modeling, or time-intelligence patterns on your own schedule, start with the <Link href="/ebooks" style={{ color: 'var(--accent)' }}>digital eBook library</Link> (₹499 one-time) or free <Link href="/knowledge" style={{ color: 'var(--accent)' }}>knowledge base guides</Link>. You keep full PDF and code samples locally with zero recurring fees.
            </p>
            <p>
              Choose <Link href="/mentorship" style={{ color: 'var(--accent)' }}>1:1 Technical Mentorship</Link> (₹1,499 / 60 minutes) when you have a specific, live roadblock—such as debugging a slow <code>CALCULATE</code> measure, reviewing a portfolio project before a BI interview, or mapping your <Link href="/certification" style={{ color: 'var(--accent)' }}>PL-300, DP-600, or DP-700</Link> preparation plan against real engineering tasks.
            </p>
          </div>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              2. Inside the 3-Day Power BI &amp; Fabric Architecture Audit (₹14,999)
            </h3>
            <p style={{ marginBottom: '0.75rem' }}>
              Enterprise teams often jump straight to buying higher Power BI Premium or Fabric capacity SKUs when a semantic model slows down—even though 80% of latency and memory bloat stems from avoidable modeling mistakes. Over three business days, the fixed-scope audit performs four concrete diagnostics:
            </p>
            <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.5rem' }}>
              <li>
                <strong style={{ color: 'var(--text)' }}>VertiPaq Footprint &amp; Cardinality Profiling:</strong> Identifies high-cardinality text columns, unsplit datetime stamps, and auto-date/time tables inflating RAM usage.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>DAX Formula Engine vs. Storage Engine Analysis:</strong> Isolates callback-heavy iterators (<code>SUMX</code>/<code>FILTER</code> over large fact tables) and recommends <Link href="/knowledge/power-bi" style={{ color: 'var(--accent)' }}>star-schema</Link> or calculation-group refactors.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Direct Lake &amp; Query Folding Verification:</strong> Checks whether <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)' }}>Microsoft Fabric Direct Lake</Link> models are silently falling back to DirectQuery, and verifies where Power Query M steps break native SQL folding.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>RLS &amp; Governance Validation:</strong> Audits Row-Level Security filters, workspace role separation, and <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)' }}>weighted KPI aggregation</Link> accuracy so executive totals match source ledgers.
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              3. Custom Enterprise BI &amp; Automation Milestones (₹49,999+)
            </h3>
            <p style={{ marginBottom: '0.75rem' }}>
              Full-cycle consulting is scoped per milestone—never open-ended time-and-materials without deliverables. A typical Phase 1 milestone covers Bronze/Silver/Gold Medallion ingestion, automated schema validation (<Link href="/knowledge/data-quality" style={{ color: 'var(--accent)' }}>data quality standards</Link>), a governed semantic model, and a core executive dashboard.
            </p>
            <p>
              Before commissioning custom engineering, model your manual reporting hours and payback window transparently in our <Link href="/tools/bi-roi-calculator" style={{ color: 'var(--accent)' }}>BI ROI Calculator</Link>, or assemble a structured scope in the <Link href="/project-planner" style={{ color: 'var(--accent)' }}>Project Planner</Link>. Inspect completed systems in the <Link href="/portfolio" style={{ color: 'var(--accent)' }}>project portfolio</Link> and review <Link href="/services" style={{ color: 'var(--accent)' }}>service deliverables</Link>.
            </p>
          </div>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              4. Commercial Exclusions, Licensing, and Security Boundaries
            </h3>
            <p style={{ marginBottom: '0.75rem' }}>
              Published rates cover engineering, architecture, and documentation deliverables. Third-party cloud infrastructure and software licenses—such as Microsoft Fabric Capacity Units (F-SKUs), Power BI Pro/PPU user seats, database hosting, or external SaaS APIs—are billed directly to your organization&apos;s own cloud tenant so you retain 100% ownership and administrative control. All consulting work is governed by mutual NDA, least-privilege access, and our <Link href="/trust/security" style={{ color: 'var(--accent)' }}>security standards</Link>, <Link href="/refund-policy" style={{ color: 'var(--accent)' }}>refund policy</Link>, and <Link href="/terms" style={{ color: 'var(--accent)' }}>terms of service</Link>. Ready to scope your project? <Link href="/contact" style={{ color: 'var(--accent)' }}>Start a conversation</Link>.
            </p>
          </div>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              5. Pre-Engagement Checklist: Getting Maximum Value From Day One
            </h3>
            <p style={{ marginBottom: '0.75rem' }}>
              Regardless of which tier you select, teams get substantially faster results when they prepare three lightweight artifacts before the kickoff call: (1) a list of the three to five executive KPIs that currently trigger reconciliation debates; (2) an export or schema diagram of the upstream tables (built easily with <Link href="/tools/mermaid-forge" style={{ color: 'var(--accent)' }}>Mermaid Forge</Link>); and (3) a shared KPI and threshold reference patterned after the synthetic presets in <Link href="/tools/open-mis" style={{ color: 'var(--accent)' }}>Nexdial OpenMIS</Link>.
            </p>
            <p>
              If you are still comparing options, explore our problem-oriented <Link href="/solutions" style={{ color: 'var(--accent)' }}>business solutions</Link>, review <Link href="/knowledge/standards" style={{ color: 'var(--accent)' }}>engineering standards</Link> and <Link href="/knowledge/comparisons" style={{ color: 'var(--accent)' }}>architecture comparisons</Link>, or inspect our <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)' }}>weighted KPI research</Link> to see how analytical rigor is applied in practice.
            </p>
          </div>

          <div>
            <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              6. Evaluating Audit Value Against Capacity Upgrades &amp; Manual Rework
            </h3>
            <p style={{ marginBottom: '0.75rem' }}>
              A common trigger for an architecture audit is a warning from finance or IT that Power BI Pro refreshes are timing out or Microsoft Fabric Capacity Units (CUs) are spiking during morning executive check-ins. Upgrading from an F2/F4 capacity to a higher SKU often costs significantly more per year than a one-time ₹14,999 semantic model refactor. Removing unnecessary high-cardinality columns, fixing broken <Link href="/knowledge/power-query" style={{ color: 'var(--accent)' }}>Power Query</Link> folding, and replacing row-by-row DAX iterators with star-schema aggregations routinely cuts memory pressure and refresh duration without touching hardware tiers.
            </p>
            <p>
              Similarly, if your team is debating whether to automate a recurring Excel MIS pack, start by reviewing KPI threshold structures in <Link href="/tools/open-mis" style={{ color: 'var(--accent)' }}>Nexdial OpenMIS</Link> or checking whether a <Link href="/knowledge/sql" style={{ color: 'var(--accent)' }}>SQL</Link> view refactor resolves the bottleneck before committing to a full milestone build. Transparent pricing means matching the smallest effective intervention to the actual engineering bottleneck. Every engagement concludes with clean source handoff, documented runbooks, and explicit verification assertions so your internal team can operate independently without ongoing vendor lock-in.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
