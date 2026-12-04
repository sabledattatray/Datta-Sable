import Link from 'next/link';
import { flagshipProjects } from '@/app/portfolio/data';
import { getPublishedBlogPostSummaries } from '@/lib/blog-posts';
import { planningGoals, type PlanningGoal } from '@/lib/project-planning';
import styles from './Planning.module.css';

const goals: Record<string, PlanningGoal> = { consulting: 'reporting', dashboards: 'reporting', 'fabric-architecture': 'platform', 'database-optimization': 'platform', automation: 'automation', 'web-solutions': 'application', 'web-design': 'application', 'graphic-design': 'application', 'seo-optimization': 'application', 'technical-seo-audit': 'application' };
const terms: Record<PlanningGoal, string[]> = { reporting: ['power bi', 'dax', 'dashboard'], platform: ['fabric', 'sql', 'data engineering'], automation: ['automation', 'n8n', 'etl'], application: ['web', 'next.js', 'seo'] };
export default async function ServiceGuidance({ serviceId }: { serviceId: string }) {
  const goal = goals[serviceId] || 'application';
  const plan = planningGoals[goal];
  const project = flagshipProjects.find(item => item.flagship?.slug === plan.caseStudy);
  const posts = (await getPublishedBlogPostSummaries()).filter(post => terms[goal].some(term => `${post.title} ${post.category}`.toLowerCase().includes(term))).slice(0, 3);
  return <section className="container" style={{ paddingBlock: 48 }} data-typography-reference aria-labelledby="service-discovery-heading">
    <span className={styles.eyebrow}>START WITH THE WORK, THEN THE TOOLS</span><h2 id="service-discovery-heading" style={{ fontSize: 'clamp(25px,3vw,34px)', marginBlock: 18 }}>What a useful first engagement looks like</h2>
    <div className={styles.grid}><article className={styles.card}><h3>Prepare for discovery</h3><p>{plan.next}</p><ul className={styles.list}>{plan.checklist.map(item => <li key={item}>{item}</li>)}</ul><p>Agree the baseline, acceptance checks, access boundaries and handover before implementation. Timelines and costs depend on the reviewed scope; third-party subscriptions and support are discussed separately.</p><div className={styles.actions}><Link href={`/project-planner?goal=${goal}`}>Prepare a project brief →</Link></div></article>
      {project && <article className={styles.card}><span className={styles.eyebrow}>RELATED ENGINEERING EVIDENCE</span><h3>{project.title}</h3><p>{project.problem}</p><p><strong>Approach:</strong> {project.solution}</p><p>{project.flagship?.engagement?.stage || project.statusBadge}. The case study separates implementation evidence, illustrative data and limitations.</p><Link className={styles.link} href={`/portfolio/${project.flagship!.slug}`}>Inspect the implementation and its sources →</Link></article>}
    </div>
    <ol className={styles.flow}><li><span>01 / DISCOVER</span><strong>Business context & baseline</strong><p>Agree the user, decision, current workflow and available evidence.</p></li><li><span>02 / IMPLEMENT</span><strong>A bounded first release</strong><p>Build the agreed slice, test exceptions and review the result together.</p></li><li><span>03 / HAND OVER</span><strong>Checks & ownership</strong><p>Document access, acceptance results and the next maintenance responsibilities.</p></li></ol>
    {posts.length > 0 && <div className={styles.card}><h3>Read before choosing an approach</h3><ul className={styles.list}>{posts.map(post => <li key={post.slug}><Link className={styles.link} href={`/blog/${post.slug}`}>{post.title}</Link></li>)}</ul><p>These implementation articles provide context; they are not a substitute for reviewing your own systems.</p></div>}
  </section>;
}
