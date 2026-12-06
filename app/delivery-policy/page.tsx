import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, Download, FileCode, Globe, HelpCircle, Layers, Mail, Truck, UserCheck, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '@/components/LegalPage.module.css';

export const metadata: Metadata = {
  title: { absolute: 'Digital Product Delivery Policy | Datta Sable' },
  description: 'Electronic delivery timelines, download access, software formats, and fulfillment standards for digital products and consulting services by Datta Sable.',
  alternates: { canonical: 'https://dattasable.com/delivery-policy' },
  robots: { index: true, follow: true },

  openGraph: { title: 'Digital Product Delivery Policy | Datta Sable', description: 'Electronic delivery timelines, download access, software formats, and fulfillment standards for digital products and consulting services by Datta Sable.', url: 'https://dattasable.com/delivery-policy', type: 'website', images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Datta Sable technology consulting' }] },
  twitter: { card: 'summary_large_image', title: 'Digital Product Delivery Policy | Datta Sable', description: 'Electronic delivery timelines, download access, software formats, and fulfillment standards for digital products and consulting services by Datta Sable.', images: ['/images/datta-sable-og.webp'] },
};

const h3Style = { fontSize: '17px', fontWeight: 600, marginTop: '20px', marginBottom: '8px', color: 'var(--text)' } as const;

const standards = [
  {
    id: 'instant-access',
    title: 'Instant Electronic Delivery & Download Links',
    label: 'Immediate Fulfillment',
    icon: Download,
    content: (
      <>
        <p>All digital products offered on <strong>dattasable.com</strong>—including Power BI report templates, Microsoft Fabric study companion notebooks, Excel dashboards, SQL scripts, and automation workbooks—are fulfilled <strong>100% electronically</strong>.</p>
        <p>As soon as your payment is authorized and confirmed by our gateway partner (Razorpay):</p>
        <ul>
          <li>You are immediately presented with your digital order confirmation screen featuring direct, authenticated download links.</li>
          <li>An automated transaction receipt and electronic delivery confirmation email containing backup download access links is dispatched to your checkout email address within <strong>1 to 5 minutes</strong>.</li>
          <li>No physical media (such as USB drives, CDs, or paper manuals) is shipped to any physical address.</li>
        </ul>
        <h3 style={h3Style}>Payment verification &amp; entitlement binding</h3>
        <p>When you complete checkout on <Link href="/ebooks">digital products</Link> or <Link href="/templates">templates</Link>, Razorpay returns a cryptographically signed payment confirmation to our server-side order handler. Once that signature is verified, the entitlement is written to your account record immediately—meaning you do not have to wait for manual invoice approval to begin working with your files.</p>
      </>
    ),
  },
  {
    id: 'formats-compatibility',
    title: 'File Formats, Integrity & System Requirements',
    label: 'Technical Specifications',
    icon: FileCode,
    content: (
      <>
        <p>Digital products are packaged and distributed in industry-standard, unencrypted formats to ensure maximum flexibility and developer control:</p>
        <ul>
          <li><strong>Power BI Deliverables:</strong> Distributed as native <code>.pbix</code> report files (and where applicable, <code>.pbit</code> template packages) compatible with the current release of Microsoft Power BI Desktop.</li>
          <li><strong>Excel &amp; MIS Automation:</strong> Distributed as clean, macro-enabled (<code>.xlsm</code>) or standard (<code>.xlsx</code>) workbooks compatible with Microsoft 365, Excel 2019, and newer.</li>
          <li><strong>Code &amp; ETL Workflows:</strong> Distributed as Python scripts (<code>.py</code>, <code>.ipynb</code>), SQL statements (<code>.sql</code>), or ZIP archives containing modular configuration files and README instructions.</li>
          <li><strong>Study Guides &amp; Reference Books:</strong> Distributed as searchable, DRM-free PDFs or structured companion bundles designed for offline reading alongside <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> and <Link href="/knowledge/power-bi">Power BI</Link> documentation.</li>
        </ul>
        <p>System requirements, required software licenses, and technical prerequisites are clearly displayed on each individual product details page prior to purchase.</p>
        <h3 style={h3Style}>Validating templates in a sandbox first</h3>
        <p>Before connecting any downloaded <code>.pbix</code> model or SQL script to live enterprise data sources, review our <Link href="/disclaimer">Legal Disclaimer</Link> and test the package against sample or staging schemas. Corporate Excel macro policies or Power BI tenant settings (such as custom visual restrictions) may require IT allowlisting inside your organization.</p>
      </>
    ),
  },
  {
    id: 'account-storage',
    title: 'Account Library & Re-Download Rights',
    label: 'Persistent Access',
    icon: UserCheck,
    content: (
      <>
        <p>When you complete a purchase while signed in (or create an account using the same email address via <Link href="/sign-in">sign-in</Link>), your purchased assets are automatically bound to your account profile under <Link href="/account">My Account &amp; Purchases</Link>.</p>
        <ul>
          <li><strong>On-Demand Access:</strong> You can log in and re-download your files whenever you need them from any device without incurring additional fees.</li>
          <li><strong>Secure Signed Links:</strong> For digital security, download tokens generated by our cloud storage are short-lived, encrypted, and bound to authenticated user sessions to prevent unauthorized hotlinking.</li>
          <li><strong>Version Updates:</strong> Where indicated on the product page, buyers receive complimentary access to minor version updates and bug-fix patches released for that product.</li>
        </ul>
        <h3 style={h3Style}>Switching devices or migrating workstations</h3>
        <p>Because entitlements are tied to your verified account email rather than a hardware machine ID or proprietary license dongle, moving to a new workstation simply requires signing back in at <Link href="/account">your account dashboard</Link> and downloading the latest build. Remember that commercial redistribution or public hosting of raw source templates remains prohibited under our <Link href="/terms">Terms of Service</Link>.</p>
      </>
    ),
  },
  {
    id: 'consulting-deliverables',
    title: 'Delivery of Custom Consulting & Analytics Systems',
    label: 'Client Projects',
    icon: Layers,
    content: (
      <>
        <p>For custom business intelligence consulting, data architecture, and workflow automation engagements scoped via <Link href="/services">consulting services</Link> or <Link href="/project-planner">the project planner</Link>, delivery methods are tailored to client security protocols:</p>
        <ul>
          <li><strong>Code Repositories:</strong> Source code, DAGs, and dbt or SQL models are transferred directly via Git pull requests or merged into client-owned GitHub, GitLab, or Azure DevOps repositories.</li>
          <li><strong>Direct Tenant Deployment:</strong> BI workspaces, semantic models, data pipelines, and dashboards can be deployed directly into the client&apos;s Microsoft Fabric or Power BI Service tenant under governed Microsoft Entra ID access controls.</li>
          <li><strong>Documentation &amp; Handover:</strong> Every project deliverable includes comprehensive architectural diagrams, data dictionaries, schema documentation, and operational maintenance runbooks aligned with <Link href="/knowledge/standards">our engineering standards</Link>.</li>
        </ul>
        <h3 style={h3Style}>Milestone acceptance &amp; staging sign-off</h3>
        <p>Custom engagements follow milestone-based delivery: each sprint or phase is demonstrated in a staging workspace, reviewed with your internal stakeholders, and promoted to production only after explicit sign-off. For how milestone cancellations and retainers work, see our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.</p>
      </>
    ),
  },
  {
    id: 'troubleshooting-delivery',
    title: 'Troubleshooting Delivery Delays & Corrupted Downloads',
    label: 'Fulfillment Support',
    icon: HelpCircle,
    content: (
      <>
        <p>In rare situations where delivery communications are delayed or download links fail to execute:</p>
        <ul>
          <li><strong>Spam / Junk Check:</strong> Please check your spam, junk, or promotions folder for an automated email from <code>orders@dattasable.com</code>. Corporate firewalls occasionally quarantine automated transactional emails containing download attachments or external links.</li>
          <li><strong>Network Interruption:</strong> If a download terminates prematurely due to unstable connectivity, re-initiate the download through your account page or order email.</li>
          <li><strong>Corporate Proxy &amp; ZIP Blocks:</strong> Some enterprise VPNs or email gateways strip <code>.xlsm</code> or <code>.zip</code> attachments. Signing in directly over HTTPS at <Link href="/account">your account library</Link> bypasses email attachment filters.</li>
          <li><strong>Direct Fulfillment Assistance:</strong> If you do not receive your delivery confirmation within 15 minutes of payment, email our fulfillment team at <a href="mailto:orders@dattasable.com">orders@dattasable.com</a> with your Razorpay transaction ID, and a representative will manually dispatch fresh, direct access links within 12 hours.</li>
        </ul>
        <h3 style={h3Style}>Defective files &amp; replacement guarantee</h3>
        <p>If an archive fails checksum verification or a <code>.pbix</code>/<code>.xlsx</code> file arrives corrupted, contact <a href="mailto:orders@dattasable.com">orders@dattasable.com</a> within 7 days. Our engineering team will either deliver a clean verified build within 48 business hours or issue a full refund under the terms of our <Link href="/refund-policy">Refund Policy</Link>.</p>
      </>
    ),
  },
  {
    id: 'zero-shipping-fees',
    title: 'Zero Shipping Surcharges & Worldwide Availability',
    label: 'Global Delivery',
    icon: Globe,
    content: (
      <>
        <p>Because all deliverables are purely electronic, <strong>shipping charges are permanently ₹0.00 / $0.00 USD worldwide</strong>.</p>
        <p>Customers located in any country or geographic territory can purchase, receive, and access digital assets instantly without import duties, courier fees, postal handling charges, or physical delivery delays. The price displayed at checkout (inclusive of applicable statutory taxes such as GST where displayed) is the full and final price for delivery.</p>
        <h3 style={h3Style}>Related trust &amp; commercial documents</h3>
        <p>Before placing an order, you can also review our <Link href="/terms">Terms of Service</Link>, <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>, <Link href="/privacy">Privacy Policy</Link>, and <Link href="/trust">Trust Center overview</Link>. If you have pre-purchase questions about Power BI or Microsoft Fabric compatibility, reach out via <Link href="/contact">the contact page</Link>.</p>
        <h3 style={h3Style}>Pre-purchase compatibility checklist</h3>
        <p>To ensure smooth instant deployment after downloading a template from <Link href="/ebooks">digital products</Link> or <Link href="/templates">the template catalog</Link>, verify three items before checkout: (1) confirm you have the target desktop client (such as Power BI Desktop or Microsoft 365 Excel) installed, (2) confirm whether your corporate IT policy allows opening external <code>.pbix</code> or macro-enabled <code>.xlsm</code> files on managed workstations, and (3) use a reachable email address so backup Razorpay receipts and <Link href="/account">account library</Link> entitlements bind cleanly to your profile.</p>
        <p>For teams exploring custom enterprise rollouts rather than standalone templates, inspect <Link href="/services">consulting services</Link> or <Link href="/portfolio">portfolio case studies</Link>.</p>
        <h3 style={h3Style}>Post-delivery license &amp; usage scope</h3>
        <p>Instant electronic delivery grants you a perpetual, non-exclusive license to customize the downloaded files for your internal personal or organizational reporting under our <Link href="/terms">Terms of Service</Link>. You may connect your own SQL databases, Lakehouse tables, or Excel workbooks and share finished PDF or internal Power BI Service reports with colleagues, provided the raw source template files are not resold, redistributed, or uploaded to public template repositories.</p>
      </>
    ),
  },
];

export default function DeliveryPolicyPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.eyebrow}>
            <Truck size={15} aria-hidden="true" /> Digital fulfillment standards
          </div>
          <h1>
            Digital product delivery<br />
            <span>and fulfillment policy.</span>
          </h1>
          <p className={styles.intro}>
            Instant electronic fulfillment worldwide for Power BI templates, automated spreadsheets, code repositories, and custom consulting deliverables.
          </p>
          <div className={styles.updated}>
            <CalendarDays size={15} aria-hidden="true" />
            <span>Updated <time dateTime="2026-10-22">October 22, 2026</time></span>
            <span className={styles.divider} aria-hidden="true" />
            <span>100% electronic delivery. Zero shipping fees. Instant global access.</span>
          </div>
        </header>

        <div className={styles.contextNote}>
          <span className={styles.noteIcon}>
            <Zap size={22} aria-hidden="true" />
          </span>
          <div>
            <h2>Instant access anywhere in the world.</h2>
            <p>
              We operate a strictly digital catalog. Every template, dashboard, and custom engineering deliverable is transferred electronically over secure HTTPS protocols with authenticated download links.
            </p>
          </div>
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <nav aria-label="Delivery policy sections">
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
              <p>Experiencing download issues or missing confirmation emails?</p>
              <a href="#troubleshooting-delivery">
                Fulfillment support <ArrowUpRight size={14} aria-hidden="true" />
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

            <section id="delivery-help" className={styles.contact} aria-labelledby="delivery-help-title">
              <div>
                <span className={styles.eyebrow}>24/7 Digital Operations</span>
                <h2 id="delivery-help-title">Need help with an existing download?</h2>
                <p>Send your payment receipt and email address to our fulfillment team for an immediate download refresh.</p>
              </div>
              <a href="mailto:orders@dattasable.com" className={styles.contactButton}>
                Contact Fulfillment Desk <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
