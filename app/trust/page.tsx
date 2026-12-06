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
            <div className={styles.matrixWrap}>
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
        </div>
      </main>
      <Footer />
    </>
  );
}
