import Link from 'next/link';
import {
  Accessibility,
  ArrowUpRight,
  BookCheck,
  Cookie,
  FileWarning,
  Lock,
  Mail,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import styles from './TrustCenter.module.css';

export const metadata = engineeringMetadata(
  'Trust Center',
  'Privacy choices, security reporting, accessibility commitments, data-handling boundaries, and editorial standards.',
  '/trust'
);

const policies = [
  {
    icon: Lock,
    tag: '01 / PRIVACY',
    title: 'Privacy and data handling',
    href: '/privacy',
    description: 'What is collected, why it is processed, retention boundaries, and how to exercise your data choices.',
    cta: 'Read privacy policy',
  },
  {
    icon: ShieldAlert,
    tag: '02 / SECURITY',
    title: 'Security reporting',
    href: '/trust/security',
    description: 'Private channel and responsible disclosure rules for reporting suspected vulnerabilities without exposing data.',
    cta: 'View reporting protocol',
  },
  {
    icon: Accessibility,
    tag: '03 / ACCESSIBILITY',
    title: 'Accessibility statement',
    href: '/trust/accessibility',
    description: 'WCAG 2.2 AA target, supported keyboard & theme controls, known limitations, and assistance channels.',
    cta: 'Read accessibility statement',
  },
  {
    icon: BookCheck,
    tag: '04 / EDITORIAL',
    title: 'Editorial & evidence policy',
    href: '/editorial-policy',
    description: 'How technical articles, synthetic fixtures, AI assistance, and factual corrections are handled.',
    cta: 'Inspect editorial standards',
  },
  {
    icon: Cookie,
    tag: '05 / CONSENT',
    title: 'Cookies and preferences',
    href: '/cookies',
    description: 'Breakdown of essential session cookies versus optional analytics and how to manage consent.',
    cta: 'Manage cookie choices',
  },
  {
    icon: Scale,
    tag: '06 / DISCLOSURES',
    title: 'Disclosures & independence',
    href: '/disclaimer',
    description: 'Professional scope, affiliate disclosures, and separation from external product terms.',
    cta: 'Review disclosures',
  },
];

const dataMatrix = [
  {
    surface: 'Interactive Labs & Sandbox',
    detail: '/labs/weighted-kpi & homepage analytics preview',
    handling: 'Local-first in browser',
    notes: 'Uses synthetic series and counts; calculations run locally without submitting inputs to a server.',
  },
  {
    surface: 'Project Inquiries & Planner',
    detail: '/contact & /project-planner',
    handling: 'Explicit submission',
    notes: 'Only stores the details you submit so inquiries can be scoped and answered directly.',
  },
  {
    surface: 'Accounts & Digital Products',
    detail: '/sign-in, /account & /ebooks',
    handling: 'Role-gated & verified',
    notes: 'Session-authenticated routes with Prisma-backed records and verified Razorpay order handlers.',
  },
  {
    surface: 'External Platforms',
    detail: 'fabric.dattasable.com & excel.dattasable.com',
    handling: 'Independent terms',
    notes: 'Operated under their own application boundaries; review their documentation before uploading business data.',
  },
  {
    surface: 'Research & Open Source',
    detail: '/research & /open-source',
    handling: 'Synthetic & reproducible',
    notes: 'Published fixtures make narrow, dated claims with explicit assumptions and known limitations.',
  },
];

export default function TrustCenterPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Trust Center</span>
          </nav>

          <header className={styles.hero}>
            <p className={styles.eyebrow}>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Trust Center · Governance &amp; Boundaries</span>
            </p>
            <h1>Clear boundaries. Accountable engineering.</h1>
            <p className={styles.heroLead}>
              Policies, data-handling practices, security reporting, and platform boundaries for{' '}
              <strong>dattasable.com</strong>—documented transparently with zero inflated certification claims.
            </p>
            <div className={styles.heroActions}>
              <Link href="/trust/security" className={styles.primaryBtn}>
                <ShieldAlert size={15} aria-hidden="true" />
                <span>Report a security concern</span>
              </Link>
              <Link href="/trust/accessibility" className={styles.secondaryBtn}>
                <Accessibility size={15} aria-hidden="true" />
                <span>Accessibility &amp; assistance</span>
              </Link>
              <Link href="/privacy" className={styles.secondaryBtn}>
                <Lock size={15} aria-hidden="true" />
                <span>Privacy &amp; data choices</span>
              </Link>
            </div>
          </header>

          <section className={styles.postureGrid} aria-label="Platform trust posture">
            <article className={styles.postureCard}>
              <span className={styles.postureLabel}><Lock size={13} aria-hidden="true" /> Data Minimization</span>
              <strong>Local-first labs</strong>
              <span>Interactive KPI &amp; analytics labs compute in-browser using synthetic data.</span>
            </article>
            <article className={styles.postureCard}>
              <span className={styles.postureLabel}><ShieldCheck size={13} aria-hidden="true" /> Access Control</span>
              <strong>Role-gated routes</strong>
              <span>Admin CMS, protected downloads, and account pages enforce server-side session checks.</span>
            </article>
            <article className={styles.postureCard}>
              <span className={styles.postureLabel}><BookCheck size={13} aria-hidden="true" /> Supply Chain</span>
              <strong>Dependency floor checks</strong>
              <span>Builds verify lockfile dependency floors and package boundaries before release.</span>
            </article>
            <article className={styles.postureCard}>
              <span className={styles.postureLabel}><Mail size={13} aria-hidden="true" /> Direct Contact</span>
              <strong>info@dattasable.com</strong>
              <span>Private channel for security reports, accessibility help, and data requests.</span>
            </article>
          </section>

          <section className={styles.section} aria-labelledby="trust-policies-heading">
            <div className={styles.sectionHead}>
              <h2 id="trust-policies-heading">Policies &amp; Governance</h2>
              <p>Inspect how privacy, security, accessibility, editorial standards, and disclosures are maintained.</p>
            </div>
            <div className={styles.policyGrid}>
              {policies.map(({ icon: Icon, tag, title, href, description, cta }) => (
                <article key={href} className={styles.policyCard}>
                  <div className={styles.policyTop}>
                    <span className={styles.policyIcon} aria-hidden="true"><Icon size={19} strokeWidth={1.6} /></span>
                    <span className={styles.policyTag}>{tag}</span>
                  </div>
                  <h3><Link href={href}>{title}</Link></h3>
                  <p>{description}</p>
                  <Link href={href} className={styles.policyCta}>
                    <span>{cta}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="data-boundaries-heading">
            <div className={styles.sectionHead}>
              <h2 id="data-boundaries-heading">Data Handling &amp; Product Boundaries</h2>
              <p>Clear separation between local-first tools, explicit consulting submissions, and external applications.</p>
            </div>
            <div
              className={styles.matrixWrap}
              tabIndex={0}
              role="region"
              aria-label="Data handling and product boundaries table"
            >
              <table className={styles.matrix}>
                <thead>
                  <tr>
                    <th>Platform Surface</th>
                    <th>Data Handling</th>
                    <th>Boundary &amp; Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {dataMatrix.map(row => (
                    <tr key={row.surface}>
                      <td>
                        <strong>{row.surface}</strong>
                        <br />
                        <span>{row.detail}</span>
                      </td>
                      <td>
                        <span className={styles.scopePill}>{row.handling}</span>
                      </td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={`${styles.section} ${styles.splitGrid}`} aria-label="Reporting and limitations">
            <article className={styles.infoPanel}>
              <h3><ShieldAlert size={19} aria-hidden="true" /> Responsible Disclosure</h3>
              <p>
                If you discover a suspected vulnerability or accessibility barrier, email{' '}
                <a className={styles.inlineLink} href="mailto:info@dattasable.com?subject=Security%20report">
                  info@dattasable.com
                </a>{' '}
                with the affected URL, expected vs. observed behavior, and minimal reproduction steps.
              </p>
              <ul>
                <li>Do not include passwords, tokens, customer records, or personal data.</li>
                <li>Do not disrupt availability or test linked external products under this channel.</li>
                <li>This is a private reporting channel, not a paid bug bounty program.</li>
              </ul>
            </article>

            <article className={styles.infoPanel}>
              <h3><FileWarning size={19} aria-hidden="true" /> Explicit Limitations</h3>
              <p>
                Accountability means stating what is <em>not</em> claimed alongside what is implemented:
              </p>
              <ul>
                <li>No third-party compliance certification (such as SOC 2, ISO 27001, or HIPAA) is claimed or implied.</li>
                <li>Point-in-time Lighthouse, security, and accessibility checks do not guarantee permanent conformance.</li>
                <li>External platforms such as Fabric Master and Excel Dashboard Studio govern their own data flows.</li>
              </ul>
            </article>
          </section>

          <section className={styles.section} aria-labelledby="architecture-boundaries-heading">
            <div className={styles.sectionHead}>
              <h2 id="architecture-boundaries-heading">How Platform Surfaces Handle Data in Practice</h2>
              <p>
                A practical breakdown of what runs locally in your browser, what touches server storage, and how consulting
                engagements remain strictly isolated from public web traffic.
              </p>
            </div>
            <div className={styles.splitGrid}>
              <article className={styles.infoPanel}>
                <h3>Local-First Interactive Labs &amp; Research Fixtures</h3>
                <p>
                  Interactive demonstrations on this site—such as the{' '}
                  <Link className={styles.inlineLink} href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link> and the
                  supporting methodology in{' '}
                  <Link className={styles.inlineLink} href="/research/weighted-kpi-aggregation">
                    Weighted KPI Aggregation Research
                  </Link>
                  —execute their arithmetic directly inside your browser&apos;s JavaScript runtime. When you adjust weights,
                  slice periods, or toggle aggregation modes, no payload is dispatched to a backend database.
                </p>
                <p>
                  All sample revenue figures, regional hierarchies, and operational counts shown in{' '}
                  <Link className={styles.inlineLink} href="/portfolio">portfolio showcases</Link> are synthetic fixtures.
                  They exist to demonstrate DAX modeling, semantic-layer design, and visual hierarchy without ever exposing
                  client production telemetry.
                </p>
              </article>

              <article className={styles.infoPanel}>
                <h3>Explicit Submissions, Accounts &amp; Digital Fulfillment</h3>
                <p>
                  Server-side persistence is limited to workflows where you explicitly initiate an action: submitting a
                  scope brief through <Link className={styles.inlineLink} href="/project-planner">the project planner</Link>{' '}
                  or <Link className={styles.inlineLink} href="/contact">contact form</Link>, signing in via NextAuth to
                  access <Link className={styles.inlineLink} href="/account">your account library</Link>, or purchasing
                  templates and guides via <Link className={styles.inlineLink} href="/ebooks">digital products</Link>.
                </p>
                <p>
                  Payment credentials are never collected or stored on application servers; checkout sessions route directly
                  through Razorpay&apos;s PCI-DSS compliant checkout, and this site retains only order references, entitlement
                  flags, and delivery timestamps as documented in the{' '}
                  <Link className={styles.inlineLink} href="/privacy">Privacy Policy</Link> and{' '}
                  <Link className={styles.inlineLink} href="/delivery-policy">Delivery Policy</Link>.
                </p>
              </article>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="engineering-hygiene-heading">
            <div className={styles.sectionHead}>
              <h2 id="engineering-hygiene-heading">Operational Hygiene, Consent &amp; Editorial Rigor</h2>
              <p>
                Governance across code dependencies, optional advertising/analytics consent, and technical publishing.
              </p>
            </div>
            <div className={styles.splitGrid}>
              <article className={styles.infoPanel}>
                <h3>Consent-First Analytics &amp; AdSense Separation</h3>
                <p>
                  Optional telemetry (Google Analytics 4 with Consent Mode v2) remains disabled by default until you make an
                  affirmative choice. Where Google AdSense is active, advertising cookies and vendor permissions are governed
                  independently through Google&apos;s certified Consent Management Platform (CMP) and our{' '}
                  <Link className={styles.inlineLink} href="/cookies">Cookie Policy</Link>.
                </p>
                <p>
                  Crucially, commercial placements or advertising never dictate technical recommendations. Whether an article
                  covers <Link className={styles.inlineLink} href="/knowledge/microsoft-fabric">Microsoft Fabric</Link>,{' '}
                  <Link className={styles.inlineLink} href="/knowledge/power-bi">Power BI</Link>, or{' '}
                  <Link className={styles.inlineLink} href="/knowledge/sql">SQL optimization</Link>, trade-offs and vendor
                  limitations are evaluated under our{' '}
                  <Link className={styles.inlineLink} href="/editorial-policy">Editorial Policy</Link>.
                </p>
              </article>

              <article className={styles.infoPanel}>
                <h3>Build Verification, Supply Chain &amp; Accessibility</h3>
                <p>
                  Production deployments run TypeScript type-checking, lockfile dependency floor verification, and automated
                  Playwright/axe-core checks across Light and Dark themes. While automated checks catch structural regressions
                  before release, they are paired with manual keyboard walkthroughs and honest limitation disclosures in our{' '}
                  <Link className={styles.inlineLink} href="/trust/accessibility">Accessibility Statement</Link>.
                </p>
                <p>
                  Client consulting engagements—whether{' '}
                  <Link className={styles.inlineLink} href="/services">BI architecture</Link> or{' '}
                  <Link className={styles.inlineLink} href="/knowledge/data-engineering">data engineering pipelines</Link>—are
                  governed by dedicated Statements of Work (SOW), mutual NDAs, and the client&apos;s own Microsoft Entra ID,
                  Fabric, or cloud tenant controls rather than public website infrastructure.
                </p>
              </article>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="verification-examples-heading">
            <div className={styles.sectionHead}>
              <h2 id="verification-examples-heading">Practical Verification Examples &amp; Boundary Checks</h2>
              <p>
                Concrete examples of how governance rules translate into day-to-day engineering and reader experience.
              </p>
            </div>
            <div className={styles.splitGrid}>
              <article className={styles.infoPanel}>
                <h3>How Synthetic Fixtures Stay Separated From Client Data</h3>
                <p>
                  When a technical guide in <Link className={styles.inlineLink} href="/knowledge/dax">the DAX hub</Link>{' '}
                  or <Link className={styles.inlineLink} href="/knowledge/power-bi">Power BI library</Link> illustrates
                  year-over-year margin variance or branch-level KPI weighting, the underlying model uses fabricated
                  region codes, randomized order volumes, and deterministic seed tables. No customer names, tax IDs,
                  or production warehouse schemas are ever copied into public tutorials or{' '}
                  <Link className={styles.inlineLink} href="/templates">downloadable templates</Link>.
                </p>
                <p>
                  Similarly, if you evaluate the{' '}
                  <Link className={styles.inlineLink} href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link>,
                  every calculation—from weighted harmonic ratios to category rollups—runs strictly in browser memory.
                  You can inspect network requests in browser DevTools to confirm that changing inputs triggers zero
                  API calls.
                </p>
              </article>

              <article className={styles.infoPanel}>
                <h3>How Digital Purchases &amp; Consulting Inquiries Are Isolated</h3>
                <p>
                  Commercial purchases on <Link className={styles.inlineLink} href="/ebooks">digital products</Link>{' '}
                  route card, UPI, and net-banking details exclusively through Razorpay&apos;s hosted checkout. Application
                  servers receive only order confirmation signatures, product IDs, and the buyer email needed to unlock{' '}
                  <Link className={styles.inlineLink} href="/account">account downloads</Link>.
                </p>
                <p>
                  When prospective clients submit project context via{' '}
                  <Link className={styles.inlineLink} href="/contact">the contact page</Link> or{' '}
                  <Link className={styles.inlineLink} href="/project-planner">project planner</Link>, submissions are
                  used strictly for scoping and direct follow-up—never sold to lead aggregators or injected into public
                  benchmarks. For full details, inspect our{' '}
                  <Link className={styles.inlineLink} href="/faq">FAQ</Link> and{' '}
                  <Link className={styles.inlineLink} href="/privacy">Privacy Policy</Link>.
                </p>
              </article>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="procurement-checklist-heading">
            <div className={styles.sectionHead}>
              <h2 id="procurement-checklist-heading">Procurement &amp; Technical Due-Diligence Summary</h2>
              <p>
                Quick answers for enterprise engineering leads, compliance reviewers, and template buyers evaluating this platform.
              </p>
            </div>
            <div className={styles.splitGrid}>
              <article className={styles.infoPanel}>
                <h3>What Is Audited vs. Self-Attested</h3>
                <p>
                  Every production build runs automated TypeScript type-checking, dependency floor checks, and Playwright
                  accessibility assertions. Those automated checks verify build health and structural semantics, not legal
                  or regulatory certification. When an organization requires formal vendor security questionnaires or
                  signed mutual NDAs for <Link className={styles.inlineLink} href="/services">consulting engagements</Link>,
                  those documents are executed directly per Statement of Work.
                </p>
              </article>
              <article className={styles.infoPanel}>
                <h3>How to Request Updates or Corrections</h3>
                <p>
                  If you spot an inaccurate technical statement, broken example, or outdated policy reference anywhere
                  across <Link className={styles.inlineLink} href="/knowledge/microsoft-fabric">Microsoft Fabric</Link>,{' '}
                  <Link className={styles.inlineLink} href="/knowledge/power-bi">Power BI</Link>, or{' '}
                  <Link className={styles.inlineLink} href="/research">research notes</Link>, email{' '}
                  <a className={styles.inlineLink} href="mailto:info@dattasable.com">info@dattasable.com</a> with the
                  exact URL and passage so it can be verified and corrected promptly.
                </p>
              </article>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="trust-navigation-heading">
            <div className={styles.sectionHead}>
              <h2 id="trust-navigation-heading">Commercial Terms &amp; Related Governance Documents</h2>
              <p>
                Full legal, commercial, and technical reference pages for buyers, enterprise procurement teams, and readers.
              </p>
            </div>
            <div className={styles.splitGrid}>
              <article className={styles.infoPanel}>
                <h3>Commercial &amp; Fulfillment Policies</h3>
                <ul>
                  <li>
                    <Link className={styles.inlineLink} href="/terms">Terms of Service</Link> — Digital template licensing,
                    prohibited redistribution, SOW ownership rules, and Mumbai, India governing jurisdiction.
                  </li>
                  <li>
                    <Link className={styles.inlineLink} href="/delivery-policy">Digital Product Delivery Policy</Link> —
                    Instant electronic fulfillment, file formats (<code>.pbix</code>, <code>.xlsx</code>, <code>.sql</code>,{' '}
                    <code>.ipynb</code>), and zero-shipping global availability.
                  </li>
                  <li>
                    <Link className={styles.inlineLink} href="/refund-policy">Refund &amp; Cancellation Policy</Link> —
                    7-day defect/duplicate review window, consulting milestone rules, and 5–7 business day gateway refunds.
                  </li>
                </ul>
              </article>

              <article className={styles.infoPanel}>
                <h3>Technical Standards &amp; Open Practices</h3>
                <ul>
                  <li>
                    <Link className={styles.inlineLink} href="/knowledge/standards">Engineering Standards Library</Link> —
                    Reference guides on naming conventions, semantic model governance, and schema contracts.
                  </li>
                  <li>
                    <Link className={styles.inlineLink} href="/knowledge/data-quality">Data Quality &amp; Testing</Link> —
                    Practical validation patterns for lakehouse pipelines and executive reporting.
                  </li>
                  <li>
                    <Link className={styles.inlineLink} href="/open-source">Open Source &amp; Utilities</Link> — Publicly
                    inspectable tooling and reproducible engineering artifacts.
                  </li>
                  <li>
                    <Link className={styles.inlineLink} href="/disclaimer">Legal Disclaimer</Link> — Non-affiliation notice
                    (independent from CodedThemes / AppSeed &quot;Datta Able&quot;) and sandbox testing requirements.
                  </li>
                </ul>
              </article>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
