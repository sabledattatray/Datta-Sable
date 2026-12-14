import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, CalendarDays, Code2, FileCheck2, Fingerprint, Mail, PenLine, RefreshCw, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './EditorialPolicy.module.css';

export const metadata: Metadata = {
  title: 'Editorial Policy & Research Standards',
  description: 'Authorship, AI assistance, examples, evidence and corrections for Datta Sable technical articles.',
  alternates: { canonical: 'https://dattasable.com/editorial-policy' },

  openGraph: { title: 'Editorial Policy & Research Standards', description: 'Authorship, AI assistance, examples, evidence and corrections for Datta Sable technical articles.', url: 'https://dattasable.com/editorial-policy', type: 'website', images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Datta Sable technology consulting' }] },
  twitter: { card: 'summary_large_image', title: 'Editorial Policy & Research Standards', description: 'Authorship, AI assistance, examples, evidence and corrections for Datta Sable technical articles.', images: ['/images/datta-sable-og.webp'] },
};

const h3Style = { fontSize: '16px', fontWeight: 600, marginTop: '18px', marginBottom: '8px', color: 'var(--text)' } as const;

const standards = [
  {
    id: 'authorship',
    title: 'Authorship and AI assistance',
    label: 'Accountability',
    icon: PenLine,
    content: (
      <>
        <p>
          AI tools may assist with research, outlines, drafting, images or code. Their output can contain errors. The
          author remains responsible for accuracy, useful explanations and appropriate attribution. AI assistance does not
          establish first-hand experience or prove that an example was executed. Article-specific disclosures should
          describe material assistance where relevant.
        </p>
        <h3 style={h3Style}>How human review works in practice</h3>
        <p>
          In Business Intelligence and data engineering, subtle syntax hallucinations—such as an invented DAX iterator
          argument, a deprecated Microsoft Fabric REST parameter, or a non-existent T-SQL window frame—break production
          pipelines immediately. Every published guide on <Link href="/knowledge/dax">DAX</Link>,{' '}
          <Link href="/knowledge/sql">SQL</Link>, and{' '}
          <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> is owned by Datta Sable as the responsible
          author, regardless of whether drafting tools were used to structure an outline or format boilerplate.
        </p>
        <ul>
          <li>
            <strong>No fabricated experience:</strong> Using an assistant to summarize public release notes does not turn
            a summary into a production war story; implementation notes must state clearly what was observed versus what
            is documented by the vendor.
          </li>
          <li>
            <strong>Code verification:</strong> Non-trivial DAX, Power Query M, Python, and SQL blocks should be checked for
            syntactic validity and logical edge cases (such as <code>DIVIDE</code> zero-handling, <code>NULL</code>{' '}
            propagation, and filter-context transitions). An example is not evidence of an executed test. Check each
            article for its tested environment, reproducible inputs and stated limitations; where these are absent,
            treat the code as illustrative and validate it before use.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'original-material',
    title: 'Useful, original material',
    label: 'Originality',
    icon: Fingerprint,
    content: (
      <>
        <p>
          A technical article should answer a clear question and provide topic-specific reasoning, an example, a
          diagnostic method or a reproducible exercise. Repeating generic architecture advice across unrelated subjects
          does not add useful evidence. Stock passages identified during our content audit are being removed from public
          output while articles undergo further review.
        </p>
        <h3 style={h3Style}>What qualifies as practitioner-grade depth</h3>
        <p>
          Instead of publishing thin glossary summaries, articles across our{' '}
          <Link href="/knowledge/architecture">architecture library</Link> and{' '}
          <Link href="/knowledge/patterns">engineering patterns</Link> focus on decision criteria: why a star schema
          outperforms a wide flat table in VertiPaq, when Direct Lake fallback to DirectQuery triggers unexpected CU
          spikes, or how incremental refresh partitions behave when source timestamps arrive late.
        </p>
        <ul>
          <li>
            <strong>Diagnostic value:</strong> Guides should tell you how to verify a symptom (for example, inspecting
            DAX Studio server timings or SQL execution plans) rather than merely naming a feature.
          </li>
          <li>
            <strong>Active audit &amp; pruning:</strong> Legacy pages that rely on repetitive filler or unverified
            generalizations are either rewritten from scratch with concrete examples or retired.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'examples',
    title: 'Examples, demonstrations and client work',
    label: 'Transparency',
    icon: BookOpen,
    content: (
      <>
        <p>
          Practice datasets and illustrative scenarios should be labelled. A demonstration, invented organization name or
          sample workbook must not be presented as a verified client engagement. Confidential client information should
          not be published without authorization. Where the source of a dataset or an engagement is unclear, readers
          should request clarification before relying on a business claim.
        </p>
        <h3 style={h3Style}>Separating synthetic sandboxes from client case studies</h3>
        <p>
          Interactive tools such as the <Link href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link> and visual
          demos in <Link href="/portfolio">the portfolio showcase</Link> run on synthetic, algorithmically generated
          figures. By contrast, consulting engagements summarized under <Link href="/services">consulting services</Link>{' '}
          describe real architectural patterns (such as migrating legacy Excel MIS reporting to governed Power BI
          semantic models) without disclosing proprietary client schemas, customer PII, or unauthorized revenue figures.
        </p>
        <p>
          For full legal boundaries around demonstration data and brand independence, see our{' '}
          <Link href="/disclaimer">Legal Disclaimer</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'code-and-evidence',
    title: 'Code and performance evidence',
    label: 'Reproducibility',
    icon: Code2,
    content: (
      <>
        <p>
          Code examples may need adaptation for your software version, permissions and environment. Test them in an
          isolated environment before using them with production data. A measured benchmark should identify the workload,
          dataset, software versions, configuration, method and limitations. A percentage improvement without that
          context is not a reproducible result or a promise of your performance.
        </p>
        <h3 style={h3Style}>Standards for benchmarks &amp; research notes</h3>
        <p>
          In <Link href="/research">our research publications</Link>—including{' '}
          <Link href="/research/weighted-kpi-aggregation">Weighted KPI Aggregation</Link>—claims are scoped to explicit
          fixtures, row counts, and assumptions. If a query pattern reduces formula engine callbacks in a 10-million-row
          synthetic star schema on a specific Power BI Desktop build, we state that boundary rather than claiming a
          universal speedup across every tenant capacity tier.
        </p>
        <ul>
          <li>
            <strong>Environment parameters:</strong> Where latency or memory is measured, notes should specify engine
            mode (Import, DirectQuery, Direct Lake), cardinality assumptions, and hardware or capacity context.
          </li>
          <li>
            <strong>Safe defaults:</strong> SQL and Python snippets published under{' '}
            <Link href="/knowledge/data-engineering">data engineering</Link> and{' '}
            <Link href="/knowledge/data-quality">data quality</Link> avoid destructive DDL/DML shortcuts without
            explicit warnings.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'sources',
    title: 'Sources and changing products',
    label: 'Context',
    icon: RefreshCw,
    content: (
      <>
        <p>
          Product-specific claims should link to primary documentation. Vendor services, certifications, pricing and
          limits change, so check the linked official source before making a purchase or an exam booking. An update date
          should reflect a substantive revision; it should not refresh merely because a page was viewed or rebuilt.
        </p>
        <h3 style={h3Style}>Handling fast-moving cloud platforms</h3>
        <p>
          Platforms like Microsoft Fabric, Power BI Service, and Snowflake ship monthly feature updates, capacity SKU
          adjustments, and preview-to-GA transitions. When a guide references a preview feature, SKU limit, or
          certification blueprint, readers should treat the linked official Microsoft Learn or vendor documentation as
          the canonical source of truth for current pricing and exam objectives.
        </p>
        <p>
          Substantive technical revisions—such as updating a deprecated Power Query connector pattern or correcting a
          Fabric workspace permission requirement—warrant an updated revision timestamp; routine layout builds do not.
        </p>
      </>
    ),
  },
  {
    id: 'corrections',
    title: 'Corrections and commercial interests',
    label: 'Editorial independence',
    icon: FileCheck2,
    content: (
      <>
        <p>
          Report a factual error, broken example, missing attribution or unclear sponsorship to{' '}
          <a href="mailto:info@dattasable.com">info@dattasable.com</a>, including the article URL and the relevant
          passage. Corrections should address the underlying error and disclose material changes when appropriate.
          Sponsored placements or affiliate relationships should be identified where they appear. Advertising does not
          make a tutorial an official endorsement by the vendor discussed.
        </p>
        <h3 style={h3Style}>Independence from advertising &amp; digital products</h3>
        <p>
          This site participates in Google AdSense (governed by our <Link href="/cookies">Cookie Policy</Link> and{' '}
          <Link href="/privacy">Privacy Policy</Link>) and offers commercial templates and guides under{' '}
          <Link href="/ebooks">digital products</Link>. Neither ad networks nor affiliate links influence technical
          evaluations: if a tool has licensing friction, gateway limitations, or scaling cliffs, those trade-offs are
          stated plainly.
        </p>
        <p>
          For broader platform governance, visit the <Link href="/trust">Trust Center</Link>,{' '}
          <Link href="/trust/security">security reporting</Link>,{' '}
          <Link href="/trust/accessibility">accessibility commitments</Link>, or{' '}
          <Link href="/knowledge/standards">engineering standards</Link>.
        </p>
        <h3 style={h3Style}>Correction log &amp; material updates</h3>
        <p>
          When a reader flags a genuine technical error—such as an edge case in a DAX time-intelligence pattern, an
          outdated Microsoft Fabric capacity limit, or a broken internal reference—we verify the behavior against
          primary documentation or a live test environment, update the passage directly, and revise the article&apos;s
          substantive update timestamp. Minor typo fixes or CSS adjustments do not reset the editorial update date, so
          you can trust that a recent date reflects meaningful technical review.
        </p>
        <p>
          If you are evaluating our consulting methodology or want to see how these editorial principles carry into
          production deliverables, explore <Link href="/services">consulting services</Link>,{' '}
          <Link href="/portfolio">portfolio case studies</Link>, or{' '}
          <Link href="/knowledge/data-quality">data quality frameworks</Link>.
        </p>
        <h3 style={h3Style}>Reader verification checklist</h3>
        <p>
          Before applying any pattern from this site to a production warehouse or enterprise semantic model, confirm
          three things: (1) check the article&apos;s update date against current vendor release notes, (2) verify whether
          a dataset or chart is labeled as a synthetic demonstration versus a scoped benchmark, and (3) test every DAX,
          SQL, or Python snippet in an isolated staging workspace first. Sound engineering treats every published guide
          as a starting hypothesis to validate against your own schema, cardinality, and capacity tier.
        </p>
      </>
    ),
  },
];

export default function EditorialPolicyPage() {
  return <div className={styles.page}>
    <Navbar />
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.eyebrow}><ShieldCheck size={15} aria-hidden="true" /> Behind the articles</div>
        <h1>Editorial policy<br /><span>and research standards.</span></h1>
        <p className={styles.intro}>Datta Sable is responsible for the technical articles, research fixtures, and demonstrations on this website.</p>
        <div className={styles.updated}><CalendarDays size={15} aria-hidden="true" /><span>Updated <time dateTime="2026-10-20">October 20, 2026</time></span><span className={styles.divider} aria-hidden="true" /><span>Authorship. Evidence. Corrections.</span></div>
      </header>
      <div className={styles.contextNote}>
        <span className={styles.noteIcon}><ShieldCheck size={22} aria-hidden="true" /></span>
        <div><h2>Our standards, with context.</h2><p>These standards guide publication and corrections; they are not a certification that every historical article or code sample has been independently audited. Readers can inspect our <Link href="/trust">Trust Center</Link> or <Link href="/disclaimer">Legal Disclaimer</Link> for full platform boundaries.</p></div>
      </div>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <nav aria-label="Editorial policy sections">
            <span className={styles.navLabel}>On this page</span>
            <ol>{standards.map((standard, index) => <li key={standard.id}><a href={`#${standard.id}`}><span className={styles.navNumber}>{String(index + 1).padStart(2, '0')}</span><span>{standard.title}</span></a></li>)}</ol>
          </nav>
          <div className={styles.sidebarNote}><Mail size={18} aria-hidden="true" /><p>Something needs a closer look?</p><a href="#report-an-issue">Help us improve <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        </aside>
        <div className={styles.standards}>
          {standards.map(({ id, title, label, icon: Icon, content }, index) => <section key={id} id={id} aria-labelledby={`${id}-title`} className={styles.standard}>
            <div className={styles.cardTop}><span className={styles.icon}><Icon size={21} aria-hidden="true" /></span><span className={styles.cardLabel}>{label}</span><span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span></div>
            <h2 id={`${id}-title`}>{title}</h2>
            <div>{content}</div>
          </section>)}
          <section id="report-an-issue" className={styles.contact} aria-labelledby="report-title">
            <div><span className={styles.eyebrow}>Keep the conversation open</span><h2 id="report-title">Found something we should review?</h2><p>Send the article URL and the relevant passage so we can understand the issue, verify the technical behavior, and publish a correction if needed.</p></div>
            <a href="mailto:info@dattasable.com" className={styles.contactButton}>Contact the author <ArrowUpRight size={17} aria-hidden="true" /></a>
          </section>
        </div>
      </div>
    </div>
    <Footer />
  </div>;
}
