import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';
import { getPublicSearchDocuments } from '@/lib/public-search-catalog';
import { searchDocuments } from '@/lib/engineering-discovery';
export const metadata = { ...engineeringMetadata('Search the engineering platform', 'Find public articles, research, projects, products and services.', '/search'), robots: { index: false, follow: true } };
export default async function Search({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const text = (key: string) => typeof params[key] === 'string' ? (params[key] as string).slice(0, 160) : '';
  const query = text('q'), type = text('type'), topic = text('topic');
  const documents = await getPublicSearchDocuments();
  const results = searchDocuments(documents, query, type, topic);
  const pageCount = Math.max(1, Math.ceil(results.length / 24));
  const page = Math.min(pageCount, Math.max(1, Math.floor(Number(text('page'))) || 1));
  const pageUrl = (number: number) => '/search?' + new URLSearchParams({ q: query, type, topic, page: String(number) }).toString();
  const highlight = (value: string) => {
    const term = query.trim().split(/\s+/)[0];
    if (!term) return value;
    const index = value.toLowerCase().indexOf(term.toLowerCase());
    return index < 0 ? value : <>{value.slice(0, index)}<mark>{value.slice(index, index + term.length)}</mark>{value.slice(index + term.length)}</>;
  };
  return <EngineeringPage eyebrow="Search" title="Follow your engineering question." description="Search published article text, research summaries, case studies and services. Private records are excluded."><form action="/search" role="search"><div className="engineering-filters"><div><label htmlFor="search-query">Search terms</label><input id="search-query" type="search" name="q" maxLength={160} defaultValue={query} placeholder="Try Fabric, SQL or weighted KPI" /></div><div><label htmlFor="search-type">Content type</label><select id="search-type" name="type" defaultValue={type}><option value="">All types</option>{[...new Set(documents.map(d => d.type))].sort().map(t => <option key={t}>{t}</option>)}</select></div><div><label htmlFor="search-topic">Topic</label><select id="search-topic" name="topic" defaultValue={topic}><option value="">All topics</option>{[...new Set(documents.map(d => d.topic))].sort().map(t => <option key={t}>{t}</option>)}</select></div><button type="submit">Search</button></div></form><section aria-labelledby="results"><h2 id="results">{results.length} {results.length === 1 ? 'result' : 'results'}{query ? ` for “${query}”` : ''}</h2>{results.length ? <div className="engineering-grid">{results.slice((page - 1) * 24, page * 24).map(d => <article key={d.href}><small>{d.type} · {d.topic}</small><h3><Link href={d.href}>{highlight(d.title)}</Link></h3><p>{highlight(d.description)}</p></article>)}</div> : <p>No matching public content. Try fewer words, remove a filter, or <Link href="/contact">ask about your project</Link>.</p>}{pageCount > 1 && <nav aria-label="Search pagination"><p>Page {page} of {pageCount}</p>{page > 1 && <Link href={pageUrl(page - 1)}>Previous page</Link>} {page < pageCount && <Link href={pageUrl(page + 1)}>Next page</Link>}</nav>}</section></EngineeringPage>;
}
