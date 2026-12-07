import EngineeringProducts from './EngineeringProducts';
import DeferredAnalytics from './DeferredAnalytics';
import CommunityContributions from '@/components/CommunityContributions';
import HomeGraphic from './HomeGraphic';
import Link from 'next/link';
import Image from 'next/image';
import { Check, ShieldCheck, LockKeyhole, ClipboardCheck, Code2, Database, Globe2, FileSpreadsheet, Workflow, BarChart3, ArrowRight, ArrowUpRight, BookOpen, Truck, Landmark, Rocket, UsersRound, Store, Handshake, Search, Map, PenTool, CircleCheck, Send } from 'lucide-react';
import { flagshipProjects, featuredProjects } from '@/app/portfolio/data';
import { businessSolutions, clientFaqs, consultingServices, deliverySteps, engagements } from '@/lib/consulting-content';
import type { PublicBlogPost } from '@/lib/blog-posts';
import BusinessLink from './BusinessLink';
import ProjectPreview from './ProjectPreview';
import Newsletter from './FinalCTA';
import styles from './ConsultingHome.module.css';

function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <header className={styles.heading}><span className={styles.eyebrow}>{label}</span><h2>{title}</h2>{description && <p>{description}</p>}</header>;
}

export default function ConsultingHome({ posts, articleCount, categoryCount, campaignActive }: { posts: PublicBlogPost[]; articleCount: number; categoryCount: number; campaignActive: boolean }) {
  const work = ['fabric-master', 'excel-dashboard-generator', 'quick-world-logistics'].map(slug => flagshipProjects.find(project => project.flagship?.slug === slug)).filter((project): project is (typeof flagshipProjects)[number] => Boolean(project));
  // Reuse the catalog's actual slug if the Excel platform's identifier changes.
  if (work.length < 3) {
    const excel = flagshipProjects.find(project => project.live === 'https://excel.dattasable.com/');
    if (excel && !work.includes(excel)) work.splice(1, 0, excel);
  }
  const standards = [
    { icon: ShieldCheck, title: 'Security-conscious development', text: 'Input validation, access controls and appropriate deployment practices.' },
    { icon: LockKeyhole, title: 'Confidentiality', text: 'Data access and NDA arrangements discussed before sensitive work begins.' },
    { icon: ClipboardCheck, title: 'Quality assurance', text: 'Functional checks, responsive reviews and data validation.' },
    { icon: Code2, title: 'Maintainable engineering', text: 'Readable code, documented decisions and structured handover.' },
  ];
  return <div className={styles.content}>
<section className={styles.credibility} aria-label="Professional background">
      <div><strong>10+ years</strong><span>In BI, MIS & analytics</span></div>
      <div><strong>{articleCount > 0 ? articleCount.toLocaleString('en-IN') : 'Technical'}</strong><span>{articleCount > 0 ? 'Published technical articles' : 'Publication & practical guides'}</span></div>
      <div><strong>Independent</strong><span>Work directly with the builder</span></div>
      <div><strong><Globe2 size={20} /> India → Global</strong><span>Remote project collaboration</span></div>
    </section>

<EngineeringProducts />

<section className={styles.section} aria-labelledby="engineering-discovery">
      <SectionHeading label="ENGINEERING / EVIDENCE" title="Explore the question behind the implementation." description="Research, practical experiments and source code, with their assumptions and limitations visible." />
      <div className={styles.evidenceGrid}>{[
        { icon: BarChart3, tag: '01 / RESEARCH', title: 'When averages hide the denominator', href: '/research/weighted-kpi-aggregation', text: 'A reproducible arithmetic investigation using two synthetic groups. Inspect the method and try the browser-local lab.', cta: 'Inspect method' },
        { icon: Code2, tag: '02 / OPEN SOURCE', title: 'Source code you can inspect', href: '/open-source', text: 'Explore reviewed repository snapshots, architecture decisions and known limitations.', cta: 'Explore snapshots' },
        { icon: BookOpen, tag: '03 / PUBLICATIONS', title: 'Publications and technical knowledge', href: '/publications', text: 'Community contributions linked to original sources, alongside practical engineering guides.', cta: 'Browse guides' },
      ].map(({ icon: Icon, tag, title, href, text, cta }) => (
        <article key={href} className={styles.evidenceCard}>
          <div className={styles.evidenceTop}>
            <span className={styles.evidenceIcon} aria-hidden="true"><Icon size={20} strokeWidth={1.6} /></span>
            <span className={styles.evidenceTag}>{tag}</span>
          </div>
          <h3><Link href={href}>{title}</Link></h3>
          <p>{text}</p>
          <Link href={href} className={styles.evidenceCta}><span>{cta}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
        </article>
      ))}</div>
      <nav className={styles.evidenceLinks} aria-label="Engineering discovery links">{[
        { label: 'Engineering products', href: '/products/engineering' },
        { label: 'Try an engineering lab', href: '/labs' },
        { label: 'Search the platform', href: '/search' },
        { label: 'Read the trust policies', href: '/trust' },
      ].map(link => (
        <Link key={link.href} href={link.href}><span>{link.label}</span><ArrowUpRight size={13} aria-hidden="true" /></Link>
      ))}</nav>
    </section>

<section id="selected-work" className={styles.section} aria-label="Selected work">
      <div className={styles.headingRow}><SectionHeading label="02 / SELECTED WORK" title="Real products. Practical engineering." description="A closer look at the systems I build, the problems behind them and the decisions that shape them." /><BusinessLink href="/portfolio" event="portfolio_project_view" location="home_work">Explore the portfolio</BusinessLink></div>
      <div className={styles.workGrid}>{work.map((project, index) => <article className={index === 0 ? styles.featuredProject : styles.project} key={project.id}>
        <ProjectPreview image={'/images/home/' + (index === 0 ? 'fabric-workbench' : project.live === 'https://excel.dattasable.com/' ? 'analytics-workspace' : 'web-applications') + '.webp'} alt={project.flagship?.gallery[0]?.alt || project.title} status={project.flagship?.slug === 'quick-world-logistics' ? 'Client project · Ongoing' : 'Independent project'} url={project.live || undefined} caption="Composition using actual application screens" />
        <div className={styles.projectBody}><span className={styles.eyebrow}>{project.category}</span><h3>{project.title.split(' — ')[0]}</h3><p>{project.desc}</p>{index === 0 && <details className={styles.projectProblem}><summary>Behind the build</summary><strong>The challenge</strong><p>{project.problem}</p><strong>The approach</strong><p>{project.solution}</p></details>}<small>{project.tools.slice(0, 4).join(' · ')}</small><div className={styles.projectLinks}>{project.live && <BusinessLink href={project.live} target="_blank" rel="noopener noreferrer" event="portfolio_project_view" location="home_work" category={project.category}>Explore project</BusinessLink>}<Link href={`/portfolio/${project.flagship?.slug}`}>Read case study</Link></div><span className={styles.projectStatus}>{project.statusBadge}</span></div>
      </article>)}</div>
      <div className={styles.relatedWork}><span>Also explore: portfolio demonstrations using synthetic data.</span>{featuredProjects.slice(0, 2).map(project => <Link href={project.liveUrl} key={project.id}>{project.title}</Link>)}</div>
    </section>

<section className={styles.section} aria-label="Interactive analytics demonstration"><SectionHeading label="LAB / ANALYTICS" title="Explore a synthetic reporting model." /><DeferredAnalytics /></section>

<section className={styles.section} aria-label="Technology ecosystem">
      <div className={styles.stackHeading}>
        <span className={styles.eyebrow}>THE ENGINEERING TOOLKIT</span>
        <h2>Practical tools. Purposeful choices.</h2>
      </div>
      <div className={styles.stackGrid}>{[
        { icon: Code2, tag: '01 / INTERFACE', title: 'Frontend', subtitle: 'Fast, accessible product UIs', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
        { icon: Database, tag: '02 / CORE', title: 'Backend & data', subtitle: 'Reliable schemas & pipelines', items: ['Node.js', 'PostgreSQL', 'SQL Server', 'Python'] },
        { icon: BarChart3, tag: '03 / INTELLIGENCE', title: 'Analytics', subtitle: 'Executive BI & semantic models', items: ['Power BI', 'Microsoft Fabric', 'Excel', 'Power Query'] },
        { icon: Workflow, tag: '04 / OPS', title: 'Automation', subtitle: 'Connected workflows & AI', items: ['n8n', 'APIs', 'Python', 'AI integrations'] },
      ].map(({ icon: Icon, tag, title, subtitle, items }) => (
        <article key={title} className={styles.stackCard}>
          <div className={styles.stackCardTop}>
            <span className={styles.stackIcon} aria-hidden="true"><Icon size={18} strokeWidth={1.6} /></span>
            <span className={styles.stackTag}>{tag}</span>
          </div>
          <h3>{title}</h3>
          <p className={styles.stackSubtitle}>{subtitle}</p>
          <ul className={styles.stackPills}>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
      ))}</div>
    </section>

<CommunityContributions compact />

<section className={styles.section} aria-label="Insights and resources"><div className={styles.headingRow}><SectionHeading label="08 / INSIGHTS & RESOURCES" title="Ideas worth building on." description={`Practical notes from the intersection of business, data and engineering.${categoryCount > 0 ? ` Explore ${categoryCount} article categories.` : ''}`} /><BusinessLink href="/blog" event="service_view" location="home_insights">Browse all articles</BusinessLink></div><div className={styles.articles}>{posts.slice(0, 3).map(post => <article key={post.slug}>{post.image && <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true"><Image src={post.image} alt="" width={640} height={360} sizes="(max-width: 760px) 90vw, 30vw" /></Link>}<div><span className={styles.eyebrow}>{post.category}</span><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><small>{post.date instanceof Date ? post.date.toLocaleDateString('en-IN', { timeZone: 'UTC' }) : post.date}{post.readTime ? ` · ${post.readTime} min read` : ''}</small></div></article>)}</div><div className={styles.resources}>{[['Start here', '/start-here', 'Curated technical learning paths'], ['Knowledge hub', '/knowledge', 'Collections, references & deep dives'], ['Workspace & tools', '/tools', 'Practical utilities for your next task']].map(([title, href, text]) => <Link href={href} key={href}><strong>{title}</strong><span>{text}</span></Link>)}</div></section>

<section id="services" className={styles.section} aria-label="Technology consulting services">
      <SectionHeading label="01 / SERVICES" title="Built to solve real business problems." description="From your first professional website to complex enterprise reporting systems, I build solutions around the way your business works." />
      <div className={styles.serviceColumns}>{[
        { image: 'web-applications', alt: 'QuickWorld logistics website, an actual application screen', title: 'Digital products', indices: [0, 5] },
        { image: 'analytics-workspace', alt: 'Excel Dashboard reporting workspace with demonstration data', title: 'Data & intelligence', indices: [1, 2] },
        { image: 'reporting-workflow', alt: 'Illustrative reporting architecture with validation and human review', title: 'Connected operations', indices: [3, 4] },
      ].map(group => <div className={styles.serviceColumn} key={group.title}>
        <HomeGraphic src={'/images/home/' + group.image + '.webp'} alt={group.alt} width={1200} height={760} sizes="(max-width: 760px) 90vw, 31vw" />
        <span className={styles.groupLabel}>{group.title}</span>
        {group.indices.map(index => { const { icon: Icon, ...service } = consultingServices[index]; return <article className={styles.service} key={service.title}>
          <h3><Icon size={18} strokeWidth={1.5} aria-hidden="true" />{service.title}</h3><p>{service.description}</p>
          <details><summary>Capabilities & tools</summary><ul>{service.capabilities.map(item => <li key={item}>{item}</li>)}</ul><small>{service.technology}</small></details>
          <BusinessLink href={service.href} event="service_view" location="home_services" category={service.title}>{service.cta} <span aria-hidden="true">↗</span></BusinessLink>
        </article>; })}
      </div>)}</div>
    </section>

<section className={`${styles.section} ${styles.about}`} aria-label="About the consultant"><div className={styles.identity}><Image src="/images/home/datta-sable.webp" alt="Datta Sable" width={480} height={560} sizes="(max-width: 760px) 70vw, 320px" /><div><strong>Datta Sable</strong><span>Independent technology consultant</span><span>Mumbai, India · Working globally</span></div></div><div><SectionHeading label="06 / INDEPENDENT BY DESIGN" title="Work directly with the person building your solution." /><p>I’m Datta Sable, an independent technology consultant with more than 10 years of professional experience in Business Intelligence, MIS reporting and business analytics.</p><p>I combine business understanding with hands-on software development, data engineering and automation. My focus is straightforward: understand the problem, design the right solution and deliver with clarity.</p><ul className={styles.highlights}>{['Business-first engineering', 'Direct communication', 'Transparent project scope', 'Documented implementation'].map(item => <li key={item}><Check size={16} />{item}</li>)}</ul><div className={styles.projectLinks}><Link href="/about">More about me</Link><a href="https://www.linkedin.com/in/dattasable/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div></div></section>

<section className={`${styles.section} ${styles.automation}`} aria-label="Reporting automation">
      <div className={styles.twoColumn}><SectionHeading label="03 / AUTOMATION IN PRACTICE" title="Less manual work. More meaningful decisions." description="Complex data. Clear decisions. A practical reporting workflow turns scattered files into a repeatable view of your business." /><p className={styles.sideNote}>Illustrative workflow · Implementation depends on your data sources, business rules and refresh requirements.</p></div>
      <div className={styles.reportingPanel}>
        <div className={styles.reportingTop}><span className={styles.eyebrow}>FROM SOURCE TO DECISION</span><span>One connected reporting flow</span></div>
        <ol className={styles.reportingSteps}>{[
          { icon: FileSpreadsheet, title: 'Bring your data together', label: '01 / CONNECT', text: 'Excel, CSV and business systems. Start with the information you already use.' },
          { icon: Workflow, title: 'Validate & model', label: '02 / TRANSFORM', text: 'Clean inputs, consistent definitions and repeatable business rules.' },
          { icon: BarChart3, title: 'See the whole picture', label: '03 / REPORT', text: 'Clear dashboards and reliable metrics, ready for your next decision.' },
        ].map(({ icon: Icon, title, label, text }, index) => <li key={title}><div className={styles.reportingIcon}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></div><span className={styles.eyebrow}>{label}</span><h3>{title}</h3><p>{text}</p>{index < 2 && <ArrowRight className={styles.reportingArrow} size={20} aria-hidden="true" />}</li>)}</ol>
        <div className={styles.reportingReview}><ShieldCheck size={19} aria-hidden="true" /><div><strong>Exceptions stay visible.</strong><span>Human review where it matters, before the numbers become a decision.</span></div><span className={styles.reviewBadge}>HUMAN IN THE LOOP</span></div>
      </div>
      <div className={styles.comparison}><div><span className={styles.eyebrow}>BEFORE / MANUAL REPORTING</span><p>Scattered workbooks. Repeated copy-paste. Inconsistent metrics. Reports that arrive after the decision.</p></div><div><span className={styles.eyebrow}>AFTER / A CONNECTED WORKFLOW</span><p>Standardized ingestion. Repeatable transformations. Centralized reporting. A consistent refresh process.</p></div></div>
      <BusinessLink className={styles.textLink} href="/contact?project=Excel%20Automation" event="project_cta_click" location="home_automation">Automate your reporting</BusinessLink>
    </section>



<section className={styles.section} aria-label="Business solution areas"><SectionHeading label="04 / BUSINESS SOLUTIONS" title="Different industries. Practical solutions." description="Solution areas we can explore together, shaped around your operations and priorities." /><div className={styles.industries}>{businessSolutions.map(([title, description], index) => {
        const Icon = [Truck, Landmark, Rocket, UsersRound, Store, Handshake][index];
        return <article key={title}><div className={styles.industryTop}><span className={styles.industryIcon}><Icon size={23} strokeWidth={1.5} aria-hidden="true" /></span><span className={styles.industryNumber}>0{index + 1}</span></div><h3>{title}</h3><p>{description}</p><span className={styles.industryDetail}>{['Visibility across operations', 'Clarity for financial decisions', 'From idea to working product', 'People and processes, connected', 'Everyday work, made simpler', 'Extra expertise for your team'][index]}</span></article>;
      })}</div><div className={styles.visibilityBar}>
        <Link href="/services#business-visibility" className={styles.visibilityAction}>
          <div>
            <strong>Explore ten perspectives on business visibility</strong>
            <span>Detailed industry &amp; reporting framework</span>
          </div>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link href="/project-planner" className={styles.visibilityAction}>
          <div>
            <strong>Build your project brief</strong>
            <span>Scope your goals, timeline &amp; deliverables</span>
          </div>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div></section>

<section className={styles.section} aria-label="Project delivery process"><SectionHeading label="05 / HOW I WORK" title="A clear process. No unnecessary complexity." description="A shared understanding at every stage, from the first conversation to the final handover." /><ol className={styles.timeline}>{deliverySteps.map(([title, text], index) => {
        const Icon = [Search, Map, PenTool, CircleCheck, Send][index];
        return <li key={title}><div className={styles.deliveryNode}><span className={styles.step}>STEP {String(index + 1).padStart(2, '0')}</span><span className={styles.deliveryIcon}><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></span></div><h3>{title}</h3><p>{text}</p><div className={styles.deliveryOutput}><span>HANDOFF</span><strong>{['A shared understanding', 'An agreed project scope', 'A clear solution direction', 'A reviewed working solution', 'A documented handover'][index]}</strong></div></li>;
      })}</ol></section>

{campaignActive && <aside className={styles.initiative}><div><span className={styles.eyebrow}>FOUNDER’S DEVELOPMENT INITIATIVE 2026</span><h2>Your next digital step starts here.</h2><p>Explore current starter website and project discovery opportunities. Availability, selection, scope and third-party costs are explained on the initiative page.</p></div><BusinessLink href="/blog/free-website-development-launch-offer" event="initiative_view" location="home_initiative">Explore the initiative</BusinessLink></aside>}

<section id="engagements" className={styles.section} aria-label="Engagement models"><SectionHeading label="07 / WORK TOGETHER" title="Flexible engagements, built around your needs." description="Start with a defined project, add engineering capacity or build a longer-term technology partnership." /><div className={styles.engagements}>{engagements.map((item, index) => {
        const Icon = [ClipboardCheck, Code2, Handshake][index];
        return <article key={item.title}><div className={styles.engagementTop}><span className={styles.engagementIcon}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span><span>{['A DEFINED OUTCOME', 'EXTRA ENGINEERING CAPACITY', 'ONGOING COLLABORATION'][index]}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className={styles.engagementScope}><span>IDEAL FOR</span><small>{item.examples}</small></div><strong>{item.price}</strong><BusinessLink href={`/contact?project=${encodeURIComponent(item.project)}`} event="project_cta_click" location="home_engagements" category={item.title}>{item.cta}<ArrowRight size={16} aria-hidden="true" /></BusinessLink></article>;
      })}</div><p className={styles.costNote}>Development, hosting, domains, third-party subscriptions, maintenance and additional scope are agreed separately. <BusinessLink href="/pricing" event="pricing_view" location="home_engagements">View existing pricing & engagements</BusinessLink>.</p></section>

<div id="newsletter" className={styles.newsletter}><Newsletter /></div>

<section className={`${styles.section} ${styles.standards}`} aria-label="Engineering standards"><SectionHeading label="BUILT WITH CARE" title="Good engineering goes beyond launch." /><div>{standards.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={23} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div></section>

<section className={`${styles.section} ${styles.faq}`} aria-label="Project questions"><div className={styles.faqIntro}><SectionHeading label="BEFORE WE BEGIN" title="A few things you might be wondering." /><aside className={styles.briefPanel} aria-label="Prepare your project brief"><div className={styles.briefTop}><span className={styles.eyebrow}>A GOOD PLACE TO START</span><span aria-hidden="true">↗</span></div><h3>Big idea.<br />Clear next step.</h3><p>You don’t need a technical specification to begin. A little context is enough for a useful first conversation.</p><ol><li><span>01</span><div><strong>The challenge</strong><p>What takes too much time, or needs to work better?</p></div></li><li><span>02</span><div><strong>The outcome</strong><p>What would a successful result look like?</p></div></li><li><span>03</span><div><strong>The practical details</strong><p>Your current tools, priorities and target timeline.</p></div></li></ol><BusinessLink href="/contact" event="project_cta_click" location="home_faq" className={styles.briefAction}>Let’s talk about your project <span aria-hidden="true">↗</span></BusinessLink><small>Direct conversation with Datta Sable.</small></aside></div><div>{clientFaqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}<Link className={styles.textLink} href="/faq">Explore the full FAQ</Link></div></section>

<section className={styles.finalCta} aria-label="Start a project"><span className={styles.eyebrow}>LET’S FIND A WAY FORWARD</span><h2>Have a business challenge<br />worth solving?</h2><p>Whether you need a professional website, a custom application, automated reporting or a modern data platform, let’s discuss what the right solution could look like.</p><div><BusinessLink href="/contact" event="project_cta_click" location="home_final" className={styles.primary}>Start a Project</BusinessLink><BusinessLink href="mailto:info@dattasable.com" event="email_click" location="home_final">Send an email</BusinessLink><BusinessLink href="https://wa.me/918010803756?text=Hello%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20business%20technology%20project." event="whatsapp_click" location="home_final" target="_blank" rel="noopener noreferrer">WhatsApp</BusinessLink></div></section>
</div>;
}
