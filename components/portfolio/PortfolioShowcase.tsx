import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Database, Workflow, Layers, Code2 } from 'lucide-react';
import { WorkImage } from '@/components/showcase/Showcase';
import { flagshipProjects, type ProjectData } from '@/app/portfolio/data';
import styles from './PortfolioV2.module.css';
import { repositoryProjects } from '@/lib/repository-projects';

function RepositoryProjects() {
  return <section id="open-source-work" className={styles.showcase} aria-labelledby="repository-title">
    <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>OPEN SOURCE / SELECTED REPOSITORIES</span><h2 id="repository-title">More of the engineering.</h2></div><p>Three source-reviewed projects that extend the portfolio into local AI, research and workforce applications. Development status and evidence are explicit.</p></div>
    <div className={styles.repositoryGrid}>{repositoryProjects.map(project => {
      const url = `https://github.com/sabledattatray/${project.repo}`;
      return <article key={project.repo} className={styles.repositoryCard}>
        {project.image ? <WorkImage src={project.image} alt={`${project.name} repository interface preview; not a verified live deployment`} sizes="(max-width:760px) 90vw, 30vw" /> : <div className={styles.repositoryDiagram} aria-label="Architecture diagram: web application connects to the API and database"><Code2 size={28} aria-hidden="true" /><span>Web application</span><span aria-hidden="true">↓</span><span>NestJS API</span><span aria-hidden="true">↓</span><span>PostgreSQL</span></div>}
        <div className={styles.repositoryBody}><span className={styles.eyebrow}>{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><details><summary>Read the implementation notes</summary><h4>The challenge</h4><p>{project.problem}</p><h4>The approach</h4><p>{project.approach}</p><h4>Source evidence</h4><ul>{project.evidence.map(file => <li key={file}><a href={`${url}/tree/${project.commit}/${file}`} target="_blank" rel="noopener noreferrer">{file}</a></li>)}</ul></details><p className={styles.repositoryScope}>{project.limitation}</p><ul className={styles.tags}>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul><a className={styles.repositorySource} href={url} target="_blank" rel="noopener noreferrer">Explore repository <ArrowUpRight size={15} aria-hidden="true" /></a><small>Source reviewed 4 Dec 2026 · {project.commit.slice(0, 7)}</small></div>
      </article>;
    })}</div>
  </section>;
}

export function PortfolioHero() {
  return <section className={styles.hero} aria-labelledby="portfolio-title">
    <div className={styles.heroCopy}>
      <span className={styles.eyebrow}>SELECTED WORK / ENGINEERING PORTFOLIO</span>
      <h1 id="portfolio-title">Engineering Intelligence.<br /><span>Designing Better Decisions.</span></h1>
      <p>Explore Microsoft Fabric engineering tools, intelligent automation systems, enterprise Power BI solutions, and modern analytics applications — built with technical depth, thoughtful design, and documented implementation evidence.</p>
      <div className={styles.actions}><Link className={styles.primary} href="#selected-work">Explore Featured Projects <ArrowDown size={15} /></Link><a className={styles.secondary} href="https://github.com/sabledattatray" target="_blank" rel="noopener noreferrer">View GitHub <ArrowUpRight size={15} /></a></div>
      <div className={styles.capabilities}><span><Database size={13} /> Fabric & SQL</span><span><Layers size={13} /> Power BI & Excel</span><span><Workflow size={13} /> AI & Automation</span><span><Code2 size={13} /> Web applications</span></div>
    </div>
    <aside className={styles.heroIndex} aria-label="Evidence and project scope"><span className={styles.eyebrow}>A PORTFOLIO YOU CAN INSPECT</span><h2>Built with intent.<br />Documented with care.</h2><p>Live applications, source-backed engineering and clearly labeled design studies.</p><div><Link href="#selected-work"><span>01 / LIVE PLATFORMS</span><strong>Fabric &amp; Excel engineering tools</strong><ArrowUpRight size={15} /></Link><Link href="/portfolio/enterprise-n8n-intelligence-automation"><span>02 / SYSTEMS ENGINEERING</span><strong>Automation, with recovery built in</strong><ArrowUpRight size={15} /></Link><Link href="/portfolio/enterprise-global-business-analytics-3m"><span>03 / ANALYTICS FOUNDATIONS</span><strong>Models, validation &amp; honest limits</strong><ArrowUpRight size={15} /></Link></div></aside>
  </section>;
}

export function FlagshipCard({ project, lead = false }: { project: ProjectData; lead?: boolean }) {
  const detail = project.flagship!;
  const visual = detail.gallery[0];
  const destination = project.live || project.github;
  return <article className={`${styles.card} ${lead ? styles.leadCard : ''}`} data-flagship={detail.slug}>
    <Link href={`/portfolio/${detail.slug}`} className={styles.mediaLink} aria-label={`View case study: ${project.title}`}>
      <WorkImage src={project.image} alt={visual.alt} priority={lead} sizes={lead ? '(max-width: 850px) 100vw, 60vw' : '(max-width: 700px) 100vw, 45vw'} />
      <span className={styles.mediaLabel}>{visual.classification}</span><span className={styles.mediaArrow}><ArrowUpRight size={18} /></span>
    </Link>
    <div className={styles.cardCopy}><div className={styles.cardTop}><span>{String(detail.order).padStart(2, '0')} / {project.category}</span><small>{project.statusBadge}</small></div><h3>{project.title}</h3><p>{project.desc}</p>
      <ul className={styles.tags}>{project.tools.slice(0, 4).map(tool => <li key={tool}>{tool}</li>)}</ul>
      <div className={styles.evidence}>{detail.evidence.slice(0, 2).map(item => <a href={item.source} target="_blank" rel="noopener noreferrer" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></a>)}</div>
      <div className={styles.cardActions}><Link href={`/portfolio/${detail.slug}`}>View Case Study <ArrowUpRight size={13} /></Link><a href={destination} target="_blank" rel="noopener noreferrer">{detail.cta}<ArrowUpRight size={13} /></a>{project.live && project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">View Source Code <ArrowUpRight size={13} /></a>}{detail.release && <a href={detail.release} target="_blank" rel="noopener noreferrer">View v1.0.0 Release <ArrowUpRight size={13} /></a>}</div>
    </div>
  </article>;
}

export function FeaturedProjectShowcase() {
  return <><section id="selected-work" className={styles.showcase} aria-labelledby="flagship-title"><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>01 / ENGINEERED TO BE EXPLORED</span><h2 id="flagship-title">The work. The thinking.<br /><span>The evidence.</span></h2></div><p>Six selected projects, including an ongoing logistics engagement, live engineering tools and documented analytics foundations. Open the case studies for implementation details, source material, and limitations.</p></div><div className={styles.featureGrid}>{flagshipProjects.map((project, index) => <FlagshipCard key={project.id} project={project} lead={index === 0} />)}</div><p className={styles.disclosure}>Evidence dates are recorded in each case study. QuickWorld is an ongoing client engagement; demonstration datasets are synthetic. Repository test results and local benchmarks are attributed to their sources; design mockups are labeled separately from captured interfaces.</p></section><RepositoryProjects /></>;
}
