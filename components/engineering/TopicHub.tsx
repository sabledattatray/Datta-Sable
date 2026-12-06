import LearningPath from './LearningPath';
import Link from 'next/link';
import EngineeringPage from './EngineeringPage';
import { engineeringTopics } from '@/lib/engineering-topics';
import { getPublishedBlogPostSummaries } from '@/lib/blog-posts';
export default async function TopicHub({ slug }: { slug: string }) {
  const topic = engineeringTopics.find(t => t.slug === slug)!;
  const posts = await getPublishedBlogPostSummaries().catch(() => []);
  const related = posts.filter(p => topic.keywords.some(k => (p.title + ' ' + p.excerpt + ' ' + p.category).toLowerCase().includes(k)));
  return <EngineeringPage eyebrow="Knowledge / Topic guide" title={topic.name + ': a practical learning path.'} description={'Start with the foundations, work through a verifiable exercise, then explore published guides on ' + topic.name + '.'}><section><h2>Before you start</h2><p>{topic.prerequisite}</p></section><LearningPath slug={slug} /><section><h2>Published guides</h2><p>These links are selected from published article titles, summaries and categories. Article depth varies; the list is not a certification curriculum.</p><div className="engineering-grid">{related.slice(0, 12).map(p => <article key={p.slug}><small>{p.category}</small><h3><Link href={'/blog/' + p.slug}>{p.title}</Link></h3><p>{p.excerpt}</p></article>)}</div>{!related.length && <p>No matching published guide is available from the current content source. <Link href="/search">Search other topics</Link>.</p>}</section><section><h2>Apply and verify</h2><p><Link href="/labs/weighted-kpi">Try the weighted KPI lab</Link> to practice checking a result against explicit inputs. Explore <Link href="/portfolio">project implementation evidence</Link> or <Link href="/services">discuss an engineering engagement</Link>.</p></section><p><Link href="/knowledge">All knowledge resources</Link> · <Link href="/editorial-policy">Editorial standards</Link></p></EngineeringPage>;
}
