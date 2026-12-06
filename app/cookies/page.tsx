import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BarChart3, CalendarDays, Cookie, Mail, Megaphone, Settings, ShieldCheck, Sliders, Trash2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '@/components/LegalPage.module.css';

export const metadata: Metadata = {
  title: { absolute: 'Cookie Policy & Tracking Technologies | Datta Sable' },
  description: 'Cookie Policy for dattasable.com — explaining how we use cookies, local storage, analytics, and Google AdSense preferences with full user control.',
  openGraph: {
    title: 'Cookie Policy | Datta Sable',
    description: 'Cookie Policy for dattasable.com — user controls and tracking transparency.',
    url: 'https://dattasable.com/cookies',
    type: 'website',
    images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Datta Sable' }],
  },
  twitter: { card: 'summary', title: 'Cookie Policy | Datta Sable', description: 'Cookie Policy for dattasable.com.', images: ['/images/datta-sable-og.webp'] },
  alternates: { canonical: 'https://dattasable.com/cookies' },
  robots: { index: true, follow: true },
};

const h3Style = { fontSize: '17px', fontWeight: 600, marginTop: '20px', marginBottom: '8px', color: 'var(--text)' } as const;

const standards = [
  {
    id: 'what-are-cookies',
    title: 'What Are Cookies & Web Storage Technologies?',
    label: 'Overview',
    icon: Cookie,
    content: (
      <>
        <p>Cookies are small text data files placed onto your computer, smartphone, or tablet when you visit websites. They are widely used by modern web platforms to make sites function reliably, maintain signed-in sessions, remember aesthetic preferences, and provide analytical telemetry.</p>
        <p>In addition to standard HTTP cookies, modern web applications utilize client-side storage technologies such as <code>localStorage</code> and <code>sessionStorage</code> to store client-side parameters (such as your light/dark theme preference and consent choices) without transmitting them across the network with every asset request.</p>
        <h3 style={h3Style}>First-party vs. third-party storage</h3>
        <p>First-party cookies and <code>localStorage</code> entries are set directly by <strong>dattasable.com</strong> to keep authentication, theme selection, and consent records working cleanly across page transitions. Third-party cookies, by contrast, are set only by external service providers—such as Google Analytics or Google AdSense—when you have granted the corresponding consent or when a vendor Consent Management Platform (CMP) is active.</p>
      </>
    ),
  },
  {
    id: 'essential-cookies',
    title: 'Strictly Essential & Operational Storage',
    label: 'Essential Storage',
    icon: ShieldCheck,
    content: (
      <>
        <p>Essential storage mechanisms are required for the fundamental operation, security, and rendering of <strong>dattasable.com</strong>. Because the website cannot function properly without them, they cannot be switched off in our preference controls:</p>
        <ul>
          <li><strong>Theme Preferences (<code>localStorage.theme</code>):</strong> Retains your selected color mode (Dark mode or Light mode) to prevent visual flashes during page navigation.</li>
          <li><strong>Authentication &amp; Session Tokens:</strong> Secure HTTP-only cookies utilized by NextAuth to maintain authenticated sessions when accessing your purchased resources library or administration console.</li>
          <li><strong>Consent State Records:</strong> LocalStorage keys (<code>analytics_consent_choice</code>) that record your affirmative acceptance or rejection of optional analytics.</li>
          <li><strong>CSRF &amp; Checkout Integrity Tokens:</strong> Short-lived security tokens used during <Link href="/sign-in">sign-in</Link> and Razorpay order verification to protect against cross-site request forgery.</li>
        </ul>
        <h3 style={h3Style}>Local-first interactive labs</h3>
        <p>When you experiment with the <Link href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link> or browse <Link href="/portfolio">interactive portfolio demonstrations</Link>, calculations run in-memory inside your browser. Those interactive tools do not drop tracking cookies or transmit your slider inputs to analytics databases.</p>
      </>
    ),
  },
  {
    id: 'analytics-cookies',
    title: 'Analytics & Performance Telemetry (Google Analytics)',
    label: 'Analytics',
    icon: BarChart3,
    content: (
      <>
        <p>We utilize privacy-governed Google Analytics (GA4) with Google Consent Mode v2 to evaluate aggregate traffic patterns, monitor page loading speeds, and understand which technical guides resonate most with practitioners.</p>
        <p><strong>Consent-First Protection:</strong> On this website, optional analytics scripts and first-party visit tracking remain completely disabled until you grant affirmative consent via the cookie banner or footer preferences. If you decline, analytics scripts are never loaded into your browser session.</p>
        <h3 style={h3Style}>What aggregate analytics actually informs</h3>
        <p>When you opt in, aggregate metrics help identify whether readers spend time debugging <Link href="/knowledge/dax">DAX</Link> patterns, migrating <Link href="/knowledge/sql">SQL</Link> pipelines, or reviewing <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> architecture notes—allowing engineering updates to focus on the most useful technical gaps without building individual user profiles.</p>
      </>
    ),
  },
  {
    id: 'advertising-cookies',
    title: 'Advertising Cookies & Third-Party Vendors (Google AdSense)',
    label: 'Advertising',
    icon: Megaphone,
    content: (
      <>
        <p>This website has applied to and participates in the <strong>Google AdSense</strong> publisher programme. When advertising is active, Google and third-party advertising vendors may deploy cookies and identifiers to serve, personalize, and measure advertisements.</p>
        <div className={styles.highlightBox}>
          <p>
            <strong>Ad Controls:</strong> Advertising consent is managed independently from analytics. Where Google&apos;s certified Consent Management Platform (CMP) is displayed, you can review specific vendor permissions, adjust ad personalization settings, or revoke advertising consent at any time via the <em>Advertising Preferences</em> link in the site footer.
          </p>
        </div>
        <p>To opt out of personalized ad targeting globally across Google networks, visit <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">AboutAds.info</a>.</p>
        <h3 style={h3Style}>Non-personalized vs. personalized delivery</h3>
        <p>If you decline personalized advertising in regions where consent is required, Google&apos;s systems may still use limited technical signals (such as coarse geographic region or current page context) to serve non-personalized ads and prevent invalid click fraud, subject to Google&apos;s own <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Advertising Policies</a> and our <Link href="/privacy">Privacy Policy</Link>.</p>
      </>
    ),
  },
  {
    id: 'cookie-inventory',
    title: 'Detailed Storage & Cookie Inventory',
    label: 'Cookie Roster',
    icon: Settings,
    content: (
      <>
        <p>The following inventory details the primary cookies and local storage keys deployed on this platform:</p>
        <ul>
          <li><strong><code>theme</code> (localStorage):</strong> Functional preference. Persists your choice of Dark or Light theme. Duration: Persistent until cleared by user.</li>
          <li><strong><code>analytics_consent_choice</code> (localStorage):</strong> Consent record. Retains your acceptance or refusal of optional analytics. Duration: 12 months.</li>
          <li><strong><code>__Secure-next-auth.session-token</code> (Cookie):</strong> Essential security. Authenticates signed-in sessions over HTTPS for <Link href="/account">account</Link> and <Link href="/ebooks">digital product</Link> access. Duration: Session / 30 days.</li>
          <li><strong><code>__Host-next-auth.csrf-token</code> (Cookie):</strong> Essential security. Protects authentication POST requests against cross-site request forgery. Duration: Session.</li>
          <li><strong><code>_ga</code>, <code>_ga_*</code> (Cookie, Google):</strong> Optional analytics. Distinguishes unique users across sessions only when consent is granted. Duration: Up to 2 years.</li>
          <li><strong>Google AdSense / CMP identifiers (Cookies &amp; localStorage, Google):</strong> Advertising &amp; consent state when AdSense is active. Governed by Google&apos;s CMP vendor settings and regional consent requirements.</li>
        </ul>
        <h3 style={h3Style}>Payment checkout storage</h3>
        <p>When you initiate a purchase on <Link href="/ebooks">digital products</Link> or <Link href="/templates">templates</Link>, Razorpay&apos;s hosted checkout modal may set its own session or fraud-prevention cookies on Razorpay domains. Those cookies are governed by Razorpay&apos;s privacy notice and never expose card credentials to <strong>dattasable.com</strong>.</p>
      </>
    ),
  },
  {
    id: 'managing-cookies',
    title: 'How to Manage, Control & Delete Cookies',
    label: 'User Control',
    icon: Trash2,
    content: (
      <>
        <p>You have full authority to manage and remove cookies at any time through multiple channels:</p>
        <ul>
          <li><strong>On-Site Preferences:</strong> Click the <strong>Cookie Preferences</strong> button in our website footer at any time to reopen your consent dialog and switch analytics tracking on or off. Withdrawing consent reloads the session without tracking scripts.</li>
          <li><strong>Advertising Preferences:</strong> Where Google&apos;s CMP is active, use the <strong>Advertising Preferences</strong> link in the footer to update vendor permissions or withdraw ad-personalization consent.</li>
          <li><strong>Browser Controls:</strong> All major web browsers (Chrome, Edge, Firefox, Safari) allow you to review stored cookies, block third-party trackers, or clear your browsing cache entirely. Consult your browser&apos;s Help menu for step-by-step guidance.</li>
          <li><strong>Global Privacy Control (GPC):</strong> We respect browser-level Global Privacy Control signals where technologically supported.</li>
        </ul>
        <h3 style={h3Style}>Impact of disabling cookies</h3>
        <p>Blocking optional analytics or advertising cookies has zero impact on reading technical guides across <Link href="/knowledge/power-bi">Power BI</Link>, <Link href="/research">research publications</Link>, or <Link href="/trust">Trust Center</Link> pages. Blocking strictly essential HTTP-only session cookies, however, will prevent you from staying signed in to <Link href="/account">your account</Link> or downloading purchased files.</p>
        <h3 style={h3Style}>Consent Mode v2 &amp; regional compliance</h3>
        <p>For visitors from the European Economic Area (EEA), the United Kingdom, and jurisdictions with opt-in consent mandates, analytics storage and ad-related storage parameters remain set to denied by default until an affirmative selection is recorded. Where regional laws require vendor-level transparency for advertising, Google&apos;s Consent Management Platform (CMP) presents granular controls before personalized ad cookies are written. For full details on how personal data, GDPR rights, and CCPA rights are handled beyond browser storage, read our <Link href="/privacy">Privacy Policy</Link> or inspect <Link href="/trust/security">Security Reporting</Link>.</p>
        <p>If you notice any third-party script loading unexpectedly after declining optional consent, please report the URL and browser console details to <a href="mailto:info@dattasable.com">info@dattasable.com</a> or via <Link href="/contact">the contact page</Link> so we can investigate immediately.</p>
        <h3 style={h3Style}>Verifying your current browser storage state</h3>
        <p>Practitioners who want to verify exactly what is stored in their browser can open Developer Tools (Application → Storage → Cookies and Local Storage) on <strong>dattasable.com</strong>. When optional analytics are declined, you will see only functional keys such as <code>theme</code> and <code>analytics_consent_choice</code>—and zero <code>_ga</code> analytics identifiers—confirming that consent-first gating is enforced locally before any optional telemetry script executes.</p>
      </>
    ),
  },
];

export default function CookiesPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.eyebrow}>
            <Cookie size={15} aria-hidden="true" /> Transparency &amp; privacy controls
          </div>
          <h1>
            Cookie policy<br />
            <span>and tracking technologies.</span>
          </h1>
          <p className={styles.intro}>
            Understand how cookies, local storage, analytics, and advertising preferences operate across dattasable.com with complete user control.
          </p>
          <div className={styles.updated}>
            <CalendarDays size={15} aria-hidden="true" />
            <span>Updated <time dateTime="2026-10-22">October 22, 2026</time></span>
            <span className={styles.divider} aria-hidden="true" />
            <span>Consent-first analytics. Self-service controls. Transparent storage.</span>
          </div>
        </header>

        <div className={styles.contextNote}>
          <span className={styles.noteIcon}>
            <Sliders size={22} aria-hidden="true" />
          </span>
          <div>
            <h2>You are in full control of your tracking settings.</h2>
            <p>
              Optional analytics and advertising cookies remain disabled by default until you affirmatively grant consent. You can modify or withdraw your preferences at any time through our self-service controls in the footer.
            </p>
          </div>
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <nav aria-label="Cookie policy sections">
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
              <p>Questions about tracking technologies or consent controls?</p>
              <a href="#cookie-help">
                Get in touch <ArrowUpRight size={14} aria-hidden="true" />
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

            <section id="cookie-help" className={styles.contact} aria-labelledby="cookie-help-title">
              <div>
                <span className={styles.eyebrow}>Privacy &amp; Compliance</span>
                <h2 id="cookie-help-title">Have questions regarding cookies or data tracking?</h2>
                <p>Reach out to our privacy officer with any questions or click Cookie Preferences in the footer to modify your settings.</p>
              </div>
              <a href="mailto:info@dattasable.com" className={styles.contactButton}>
                Contact Privacy Desk <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
