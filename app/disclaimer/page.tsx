import type { Metadata } from 'next';
import Link from 'next/link';
import { Activity, AlertTriangle, ArrowUpRight, CalendarDays, ExternalLink, Info, Layers, Mail, RefreshCw, ShieldAlert, TrendingUp } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '@/components/LegalPage.module.css';

export const metadata: Metadata = {
  title: { absolute: 'Disclaimer & Legal Disclosures | Datta Sable' },
  description: 'Legal disclaimer for dattasable.com — technical advice, simulated demonstration metrics, benchmarks, brand disclosures, and external links.',
  openGraph: {
    title: 'Disclaimer | Datta Sable',
    description: 'Legal disclaimer for dattasable.com.',
    url: 'https://dattasable.com/disclaimer',
    type: 'website',
    images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Datta Sable' }],
  },
  twitter: { card: 'summary', title: 'Disclaimer | Datta Sable', description: 'Legal disclaimer for dattasable.com.', images: ['/images/datta-sable-og.webp'] },
  alternates: { canonical: 'https://dattasable.com/disclaimer' },
  robots: { index: true, follow: true },
};

const h3Style = { fontSize: '17px', fontWeight: 600, marginTop: '20px', marginBottom: '8px', color: 'var(--text)' } as const;

const standards = [
  {
    id: 'technical-advice',
    title: 'Professional Technical & Architectural Disclaimer',
    label: 'Technical Context',
    icon: AlertTriangle,
    content: (
      <>
        <p>The technical articles, tutorials, sample DAX calculations, SQL scripts, and architectural patterns published on <strong>dattasable.com</strong> (&quot;the Site&quot;) are created for general educational, illustrative, and professional reference purposes only.</p>
        <p>Every enterprise database environment, cloud tenant, network configuration, and data schema possesses unique security constraints and workload characteristics. <strong>You should thoroughly test all code snippets and templates in an isolated sandbox or staging environment before deploying them to production systems.</strong></p>
        <p>Datta Sable accepts no liability for data loss, service degradation, unexpected cloud consumption billing, or system outages resulting from the implementation of technical examples found on this Site.</p>
        <h3 style={h3Style}>Why staging validation is non-negotiable</h3>
        <p>A DAX measure in <Link href="/knowledge/dax">our DAX library</Link> or a Spark notebook pattern in <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> that runs in milliseconds on a 100,000-row sample can behave very differently against a 500-million-row DirectQuery or Direct Lake table with row-level security (RLS) enabled. Always profile memory, Capacity Unit (CU) consumption, and SQL query plans in a non-production workspace first.</p>
        <ul>
          <li><strong>No client-consultant relationship:</strong> Reading public articles or downloading free utilities does not establish a formal consulting engagement; bespoke architectural guidance requires a signed Statement of Work under <Link href="/services">consulting services</Link>.</li>
          <li><strong>Version drift:</strong> Cloud engines, Power BI Desktop builds, and Python packages deprecate parameters over time. Verify syntax against your target runtime before scheduling automated jobs.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'synthetic-demonstrations',
    title: 'Interactive Demonstrations & Synthetic Data',
    label: 'Demonstrations',
    icon: Layers,
    content: (
      <>
        <p>The interactive dashboards, portfolio showcases, and embedded reporting interfaces presented on this Site are powered by <strong>synthetic, anonymized, or mock datasets</strong> developed strictly to exhibit data modeling, UI/UX aesthetics, and interactive analytical capabilities.</p>
        <ul>
          <li>Fictitious company names, customer personas, transactional numbers, and revenue metrics are generated algorithmically for illustrative realism.</li>
          <li>They do not reflect confidential client records or proprietary enterprise data of any current or previous client engagements.</li>
          <li>Mock figures should never be cited as actual corporate financial benchmarks.</li>
        </ul>
        <h3 style={h3Style}>Examples across labs and portfolio views</h3>
        <p>When you interact with the <Link href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link> or inspect visual layouts in <Link href="/portfolio">the portfolio gallery</Link>, every series, branch count, and margin percentage is computed from synthetic fixtures. Calculations execute locally in your browser without touching any production warehouse or client tenant. Read more about how surface boundaries are enforced in the <Link href="/trust">Trust Center</Link>.</p>
      </>
    ),
  },
  {
    id: 'benchmarks-evidence',
    title: 'Performance Benchmarks & Measured Outcomes',
    label: 'Reproducibility',
    icon: Activity,
    content: (
      <>
        <p>Where performance figures, execution latencies, or query speedup percentages are discussed in technical articles, those outcomes reflect specific observed runs on designated hardware configurations, dataset sizes, and software builds.</p>
        <p>A percentage improvement or latency reduction achieved in a specific laboratory benchmark does not constitute a contractual warranty or guarantee of identical gains in your production environment. Workload concurrency, cloud capacity tiers, network topology, and schema design dictate real-world outcomes.</p>
        <h3 style={h3Style}>Interpreting research &amp; optimization notes</h3>
        <p>In <Link href="/research">published research notes</Link>—such as <Link href="/research/weighted-kpi-aggregation">Weighted KPI Aggregation</Link>—and performance guides across <Link href="/knowledge/power-bi">Power BI</Link> and <Link href="/knowledge/sql">SQL</Link>, timings depend heavily on storage engine compression, cardinalities, and cold- versus warm-cache states. Treat published figures as directional engineering hypotheses to validate against your own telemetry, not universal SLA promises.</p>
      </>
    ),
  },
  {
    id: 'external-links',
    title: 'External Links & Third-Party Platforms',
    label: 'External Sources',
    icon: ExternalLink,
    content: (
      <>
        <p>This Site contains links to external documentation, cloud vendor consoles (such as Microsoft Learn, Power BI, GitHub, Snowflake, and PostgreSQL), and third-party developer utilities. These external resources are provided solely for reader convenience and technical context.</p>
        <p>We do not operate, control, monitor, or endorse third-party websites or their content, terms, or privacy standards. Clicking external hyperlinks is entirely at your own discretion and risk.</p>
        <h3 style={h3Style}>Companion subdomains &amp; payment portals</h3>
        <p>External companion tools such as <code>fabric.dattasable.com</code> and <code>excel.dattasable.com</code>, as well as payment checkout screens hosted by Razorpay, operate under their own application boundaries and terms. Review each platform&apos;s own documentation before uploading business data or entering payment credentials. See our <Link href="/privacy">Privacy Policy</Link> and <Link href="/cookies">Cookie Policy</Link> for how third-party scripts and consent controls are separated.</p>
      </>
    ),
  },
  {
    id: 'brand-disclosures',
    title: 'Brand Distinctions & Non-Affiliation Disclosures',
    label: 'Independence',
    icon: ShieldAlert,
    content: (
      <>
        <div className={styles.highlightBox}>
          <p>
            <strong>Independence Notice:</strong> <strong>Datta Sable</strong> is an independent Business Intelligence consultant, Data Engineer, and technical author. This practice is entirely independent and is <strong>not affiliated with, sponsored by, authorized by, or associated with</strong> the CodedThemes / AppSeed &quot;Datta Able&quot; admin dashboard software template.
          </p>
        </div>
        <p>Microsoft Fabric, Power BI, Azure, SQL Server, Excel, and related trademarks referenced in technical guides belong to Microsoft Corporation. Mentions of vendor products, frameworks, and tools are made under nominative fair use for technical educational and comparative evaluation purposes.</p>
        <h3 style={h3Style}>Commercial independence &amp; advertising</h3>
        <p>Participation in Google AdSense or the sale of standalone templates under <Link href="/ebooks">digital products</Link> does not create an agency, reseller, or official partner endorsement with Microsoft, Snowflake, Databricks, or any other vendor discussed in <Link href="/knowledge/standards">our engineering standards</Link> and <Link href="/editorial-policy">Editorial Policy</Link>.</p>
      </>
    ),
  },
  {
    id: 'outcomes-testimonials',
    title: 'Client Results, Testimonials & Case Studies',
    label: 'Real Outcomes',
    icon: TrendingUp,
    content: (
      <>
        <p>Case studies, testimonials, and consulting impact summaries documented across this Site reflect authentic client experiences and measurable outcomes achieved on individual enterprise engagements.</p>
        <p>However, past engineering successes are unique to the specific scope, technical debt, organizational alignment, and team execution of those particular projects. We do not claim, warrant, or guarantee that every organization will achieve identical financial or efficiency results.</p>
        <h3 style={h3Style}>Scoping realistic project expectations</h3>
        <p>When organizations use <Link href="/project-planner">the project planner</Link> or <Link href="/contact">contact form</Link> to scope a migration, semantic-model rebuild, or data-quality initiative, realistic timelines depend on source-system cleanliness, stakeholder availability, and governance maturity—factors we assess explicitly before committing to milestones under our <Link href="/terms">Terms of Service</Link>.</p>
      </>
    ),
  },
  {
    id: 'errors-updates',
    title: 'Errors, Omissions & Continuous Improvements',
    label: 'Accountability',
    icon: RefreshCw,
    content: (
      <>
        <p>While we make every conscientious effort to maintain accuracy, verify technical documentation, and update guides against changing software versions, technical products and cloud APIs evolve rapidly. Information on this Site may occasionally contain unintentional typographical errors, deprecations, or outdated syntax.</p>
        <p>We encourage readers and practitioners to submit factual corrections or outdated references directly to <a href="mailto:info@dattasable.com">info@dattasable.com</a>. Verified corrections are incorporated promptly into the public knowledge base.</p>
        <h3 style={h3Style}>Related governance &amp; policy pages</h3>
        <p>Review our <Link href="/editorial-policy">Editorial Policy</Link> for how corrections and AI assistance are governed, visit <Link href="/trust/security">Security Reporting</Link> to report a technical vulnerability, or inspect <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link> and <Link href="/delivery-policy">Digital Product Delivery Policy</Link> for commercial purchases.</p>
        <h3 style={h3Style}>Jurisdiction &amp; contractual precedence</h3>
        <p>This Legal Disclaimer is read together with our <Link href="/terms">Terms of Service</Link>, which establish Mumbai, Maharashtra, India as the governing legal jurisdiction for disputes arising from website use or digital product purchases. Where an enterprise client executes a formal Master Services Agreement (MSA) or Statement of Work (SOW) for <Link href="/services">consulting services</Link>, the signed commercial agreement supersedes general informational disclaimers on this page.</p>
        <p>If you require written clarification about whether a specific template in <Link href="/ebooks">digital products</Link> or <Link href="/templates">the template library</Link> fits your organization&apos;s security or licensing posture before purchasing, reach out via <Link href="/contact">the contact page</Link> prior to checkout.</p>
        <h3 style={h3Style}>Practical validation before production adoption</h3>
        <p>Before promoting any DAX pattern, SQL view, or Power Query transformation from <Link href="/knowledge/dax">our DAX library</Link> or <Link href="/knowledge/data-engineering">data engineering guides</Link>, run a row-count reconciliation against your source of truth, inspect query folding or storage-engine behavior, and confirm that row-level security (RLS) roles filter sensitive dimensions as expected. Treating public tutorials as verified starting points rather than drop-in production guarantees protects both data integrity and cloud capacity budgets.</p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.eyebrow}>
            <AlertTriangle size={15} aria-hidden="true" /> Legal &amp; technical disclosures
          </div>
          <h1>
            Legal disclaimer<br />
            <span>and professional disclosures.</span>
          </h1>
          <p className={styles.intro}>
            Important context regarding technical tutorials, synthetic demonstration data, measured benchmarks, and independent professional standing.
          </p>
          <div className={styles.updated}>
            <CalendarDays size={15} aria-hidden="true" />
            <span>Updated <time dateTime="2026-10-22">October 22, 2026</time></span>
            <span className={styles.divider} aria-hidden="true" />
            <span>Educational intent. Measured evidence. Independent practice.</span>
          </div>
        </header>

        <div className={styles.contextNote}>
          <span className={styles.noteIcon}>
            <Info size={22} aria-hidden="true" />
          </span>
          <div>
            <h2>Independent practice, grounded in context.</h2>
            <p>
              Our guides, templates, and interactive dashboards reflect real engineering practice. However, enterprise systems demand independent validation. Use our materials as high-quality accelerators, tested in your own staging environments.
            </p>
          </div>
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <nav aria-label="Disclaimer sections">
              <span className={styles.navLabel}>On this page</span>
              <ol>
                {standards.map((standard, index) => (
                  <li key={standard.id}>
                    <a href={`#${standard.id}`}>
                      <span className={styles.navNumber}>{String(index + 1).padStart(2, '0')}</span>
                      <span>{standard.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.sidebarNote}>
              <Mail size={18} aria-hidden="true" />
              <p>Found a broken reference or outdated code snippet?</p>
              <a href="#disclaimer-contact">
                Submit a correction <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>

          <div className={styles.standards}>
            {standards.map(({ id, title, label, icon: Icon, content }, index) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className={styles.standard}>
                <div className={styles.cardTop}>
                  <span className={styles.icon}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className={styles.cardLabel}>{label}</span>
                  <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h2 id={`${id}-title`}>{title}</h2>
                <div>{content}</div>
              </section>
            ))}

            <section id="disclaimer-contact" className={styles.contact} aria-labelledby="disclaimer-contact-title">
              <div>
                <span className={styles.eyebrow}>Editorial &amp; Verification Desk</span>
                <h2 id="disclaimer-contact-title">Have feedback or spotted an inaccuracy?</h2>
                <p>We welcome technical peer review. Share the specific article passage and link so our team can investigate and update.</p>
              </div>
              <a href="mailto:info@dattasable.com" className={styles.contactButton}>
                Submit Technical Feedback <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
