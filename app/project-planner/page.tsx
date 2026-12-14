import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectPlanner from '@/components/planning/ProjectPlanner';
import styles from '@/components/planning/Planning.module.css';
const url = 'https://dattasable.com/project-planner';
const title = 'Plan a Dashboard, Automation or Web Application Project';
const description = 'Build a practical project brief, explore a suitable service and review related engineering evidence. Free planning tool; no account or private data needed.';
export const metadata: Metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'website' }, twitter: { card: 'summary_large_image', title, description, images: ['/images/datta-sable-og.webp'] } };
export default function ProjectPlannerPage() {
  return <div data-typography-reference><Navbar /><main id="main-content" className={styles.page}><header className={styles.intro}><span className={styles.eyebrow}>FROM A BUSINESS QUESTION TO A USEFUL BRIEF</span><h1>Find a practical starting point.</h1><p>Choose the outcome you need, describe your current tools, and prepare for a focused conversation. Your brief connects the business problem to a service, relevant project evidence and a checklist of what to review next.</p><p>No account, uploads or automated AI assessment. Download an editable brief and add your own success measures.</p></header><ProjectPlanner />
      <section className={styles.section}><h2>How to turn a starting point into a project scope</h2><ol className={styles.flow}><li><span>01 / DEFINE</span><strong>Name the decision or task</strong><p>Describe what someone needs to do differently. A useful dashboard starts with a decision; a useful application starts with a user task.</p></li><li><span>02 / CHECK</span><strong>Understand the existing system</strong><p>Review sample exports, available APIs, licences and access constraints. Use anonymised examples before sharing sensitive records.</p></li><li><span>03 / AGREE</span><strong>Set an observable outcome</strong><p>Document the baseline, acceptance checks, owner and review date. Treat estimates as assumptions to validate.</p></li></ol></section>
      <section className={styles.section}><h2>What a useful discovery brief includes</h2><p>Explain who will use the solution, what slows them down today, and which systems already hold the information. Include the frequency of the task, the size of the audience and any dependencies on other teams. A screenshot with identifying information removed can often explain a workflow more clearly than a long feature list.</p><p>Choose one meaningful first release. For reporting, that might be three agreed KPIs with a reliable refresh. For automation, it could be one repeatable workflow with a review step and a recovery path. For a business application, start with one complete user journey rather than a collection of disconnected screens.</p><p>The downloaded brief has space for the current baseline and the result you want to observe. A baseline might be weekly preparation hours, report freshness or completion of a user task. These are examples of measures to agree, not claims about savings or outcomes.</p></section>
      <section className={styles.section}><h2>Questions before you begin</h2><h3>Does this provide a quotation?</h3><p>No. The recommendations are fixed, transparent starting points. Scope, integrations, content, licences, support and delivery expectations need a conversation before a quotation can be prepared. Budget selections describe your planning range and do not represent a price offer.</p><h3>What happens to my selections?</h3><p>The tool works in your browser without saving a profile. Downloading creates a local text file. Choosing “Discuss this plan” places the selected public options into the contact form, where you can edit them before sending. Optional analytics records only fixed event categories when you have given consent.</p><h3>What if I need several services?</h3><p>Pick the outcome that matters first. Describe the other needs in your enquiry so discovery can consider dependencies and delivery order. You can also use the <Link className={styles.link} href="/services#business-visibility">business visibility explorer</Link> to examine the wider context, or the <Link className={styles.link} href="/tools/bi-roi-calculator">reporting capacity calculator</Link> to model your assumptions.</p></section>
      <section className={styles.section}>
        <h2>Worked Example Briefs: What Strong Discovery Scope Looks Like</h2>
        <p>Many project briefs stall because they list desired technologies (&ldquo;we want Microsoft Fabric and AI dashboards&rdquo;) without naming the operational bottleneck, baseline effort, or acceptance checks. Compare your draft against these two practitioner examples before sending an enquiry.</p>
        <h3>Example A: Regional Operations &amp; Collections MIS Automation</h3>
        <ul className={styles.list}>
          <li><strong>Decision / Bottleneck:</strong> Branch supervisors spend 8 hours every Monday merging 14 regional CSV exports in Excel, and head-office recovery percentages disagree with branch trackers due to unweighted ratio averaging.</li>
          <li><strong>Existing Systems:</strong> Daily SFTP CSV drops from core ERP, SQL Server 2019 staging database, and Power BI Pro workspace for 25 viewers.</li>
          <li><strong>Phase 1 Acceptance Checks:</strong> Automated ingestion with schema validation (<Link className={styles.link} href="/knowledge/data-quality">data quality gates</Link>), weighted recovery KPIs verified against our <Link className={styles.link} href="/labs/weighted-kpi">Weighted KPI Lab</Link> formula, and daily 08:00 IST refresh completing in under 10 minutes.</li>
          <li><strong>Explicit Exclusions:</strong> Historical archive migration older than 36 months and custom mobile app notifications deferred to Phase 2.</li>
        </ul>
        <h3>Example B: Microsoft Fabric Lakehouse &amp; Semantic Model Consolidation</h3>
        <ul className={styles.list}>
          <li><strong>Decision / Bottleneck:</strong> Four separate Import-mode PBIX files duplicate customer and product dimensions, causing conflicting gross-margin numbers and frequent gateway timeouts.</li>
          <li><strong>Existing Systems:</strong> Azure SQL Database, REST billing API, and 18 Power BI Pro/PPU users.</li>
          <li><strong>Phase 1 Acceptance Checks:</strong> Bronze/Silver/Gold Medallion layout in <Link className={styles.link} href="/knowledge/microsoft-fabric">Microsoft Fabric</Link>, single Gold star schema with <Link className={styles.link} href="/knowledge/dax">DAX calculation groups</Link>, Row-Level Security validated under viewer accounts, and documented lineage in <Link className={styles.link} href="/tools/mermaid-forge">Mermaid Forge</Link>.</li>
        </ul>
        <h2>Common Scope Traps to Avoid During Planning</h2>
        <p>Before finalizing your brief, watch for three recurring traps that inflate timelines without improving business outcomes:</p>
        <ol className={styles.list}>
          <li><strong>Automating Broken Upstream Definitions:</strong> If two departments define &ldquo;active customer&rdquo; or &ldquo;net revenue&rdquo; differently, automating the pipeline only distributes the disagreement faster. Lock KPI definitions first using our <Link className={styles.link} href="/knowledge/standards">engineering standards</Link>.</li>
          <li><strong>Over-Building Before Validating Locally:</strong> Before commissioning custom cloud infrastructure, review KPI and threshold structures in <Link className={styles.link} href="/tools/open-mis">Nexdial OpenMIS</Link> and check payback assumptions in the <Link className={styles.link} href="/tools/bi-roi-calculator">BI ROI Calculator</Link>.</li>
          <li><strong>Skipping Licensing &amp; Governance Ownership:</strong> Confirm who owns the cloud tenant, Power BI/Fabric licenses, and post-launch schema maintenance. Review <Link className={styles.link} href="/pricing">transparent audit and consulting tiers</Link>, explore <Link className={styles.link} href="/solutions">problem-based solutions</Link>, inspect <Link className={styles.link} href="/portfolio">live case studies</Link>, or review our <Link className={styles.link} href="/trust/security">security practices</Link> before <Link className={styles.link} href="/contact">starting a conversation</Link>.</li>
        </ol>
      </section>
      <section className={styles.section}>
        <h2>Phase-One Scoping Checklist &amp; Post-Launch Governance</h2>
        <p>
          Before locking a Phase 1 delivery milestone, verify five operational details with your internal stakeholders so engineering work does not stall midway through implementation:
        </p>
        <ul className={styles.list}>
          <li><strong>Named Business Owner:</strong> Every dashboard, pipeline, or web tool needs one operational owner who can sign off on edge-case definitions—such as whether cancelled orders or credit notes count toward gross revenue.</li>
          <li><strong>Sample Extract &amp; Schema Access:</strong> Confirm whether engineering teams will work against anonymized CSV exports first or connect via a read-only database user, service principal, or on-premises data gateway.</li>
          <li><strong>Refresh SLA &amp; Failure Alerting:</strong> Decide what happens when an upstream ERP export arrives late or with a renamed column. A quiet failure that leaves yesterday&apos;s numbers on screen erodes trust faster than an explicit staleness banner.</li>
          <li><strong>Ratio &amp; Aggregation Sign-Off:</strong> Document every rate, margin, and percentage KPI at its exact numerator and denominator grain so <Link className={styles.link} href="/knowledge/power-bi">Power BI</Link> and <Link className={styles.link} href="/knowledge/sql">SQL</Link> outputs reconcile to the penny.</li>
          <li><strong>30-Day Handover &amp; Documentation Plan:</strong> Agree on where runbooks, <Link className={styles.link} href="/knowledge/power-query">Power Query</Link> folding notes, and <Link className={styles.link} href="/tools/mermaid-forge">architecture diagrams</Link> will live so internal analysts can maintain the system independently after launch.</li>
        </ul>
        <p>
          Treating planning as an engineering discipline rather than a wish list keeps budgets predictable and ensures your first release solves a real operational bottleneck. When your brief is ready, <Link className={styles.link} href="/contact">send it through the contact form</Link> or explore our <Link className={styles.link} href="/knowledge">technical knowledge base</Link> to inspect the underlying patterns.
        </p>
      </section>
    </main><Footer /></div>;
}
