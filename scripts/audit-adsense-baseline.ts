/** Read-only repository inventory. Never connects to CMS or changes indexability. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';
import { posts } from '../app/blog/data';
import { mergePublishedPosts, type CatalogPost } from '../lib/blog-catalog';
import { correctEditorialContent } from '../lib/editorial-content';
import { EXCEL_PROJECTS } from '../data/excelProjects';
import { KNOWLEDGE_ARTICLES } from '../data/knowledge';
import { TEMPLATES } from '../data/templates';
import { GLOSSARY_TERMS } from '../data/glossary';
import { LANDING_PAGES } from '../data/landing-pages';
import { CHAINS } from '../data/chains';
import { engineeringTopics } from '../lib/engineering-topics';
import { executedStudies } from '../data/research/studies';
import { servicesData } from '../data/servicesData';
import { flagshipProjects } from '../app/portfolio/data';

const destination = 'docs/audits/adsense';
const origin = 'https://dattasable.com';
const reviewedAssessments = ['assessment.json', 'catalog-assessment.json'].flatMap(file => JSON.parse(fs.readFileSync('content/editorial/reviews/' + file, 'utf8')).articles) as {
  slug: string; contentHash: string; score: number; dimensions: Record<string, number>; limitations: string;
}[];
const sourceSlugs = new Set<string>();
for (const post of posts) {
  if (!post.slug || sourceSlugs.has(post.slug)) throw Error('Missing or duplicate repository article slug: ' + post.slug);
  if (!post.title?.trim() || !post.content?.trim()) throw Error('Missing required repository article title/body: ' + post.slug);
  sourceSlugs.add(post.slug);
}
const inventory = new Map<string, Record<string, unknown>>();
function add(route: string, source: string, type = 'page', details: Record<string, unknown> = {}) {
  const previous = inventory.get(route);
  inventory.set(route, { url: origin + (route === '/' ? '' : route), route,
    language: null, httpStatus: null, indexability: 'UNVERIFIED', robots: null, canonical: null,
    sitemapInclusion: null, title: null, description: null, h1: null, mainContentWords: null,
    incomingLinks: null, outgoingLinks: null, publicationDate: null, modificationDate: null,
    author: null, completeness: 'MANUAL_REVIEW', duplicateIndicators: [], placeholderIndicators: [],
    classification: 'MANUAL_REVIEW', recommendedAction: 'Verify rendered response and editorial usefulness',
    risk: 'UNASSESSED', verification: 'repository-inferred', source, ...previous, pageType: type, ...details });
}
function walk(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
const files = walk('app');
for (const file of files.filter(file => /(?:page|route)\.[jt]sx?$/.test(path.basename(file)))) {
  const route = '/' + path.relative('app', path.dirname(file)).split(path.sep)
    .filter(part => part && !/^\(.*\)$/.test(part) && !part.startsWith('@')).join('/');
  const type = route.startsWith('/api/') ? 'API' : route.includes('[') ? 'dynamic-template' : 'page';
  add(route, file.replaceAll('\\', '/'), type);
}
for (const [prefix, entries] of [
  ['/dashboards', EXCEL_PROJECTS], ['/knowledge', KNOWLEDGE_ARTICLES], ['/templates', TEMPLATES],
  ['/glossary', GLOSSARY_TERMS], ['/lp', LANDING_PAGES], ['/chains', CHAINS],
  ['/knowledge', engineeringTopics], ['/research', executedStudies], ['/services', servicesData],
] as const) for (const entry of entries) add(`${prefix}/${entry.slug}`, `source catalog: ${prefix}`);
for (const project of flagshipProjects) add('/portfolio/' + project.flagship!.slug, 'app/portfolio/data.ts');
const config = fs.readFileSync('next.config.ts', 'utf8');
for (const match of config.matchAll(/source:\s*['"]([^'"]+)['"]\s*,\s*destination:\s*['"]([^'"]+)['"]|"source":"([^"]+)","destination":"([^"]+)"/g)) {
  add(match[1] || match[3], 'next.config.ts', 'redirect', { classification: 'REDIRECT', destination: match[2] || match[4], recommendedAction: 'Verify destination and absence of redirect chains' });
}
const cmsIndex = process.argv.indexOf('--cms-export');
const cmsFile = cmsIndex >= 0 ? process.argv[cmsIndex + 1] : null;
if (cmsIndex >= 0 && !cmsFile) throw Error('--cms-export requires a local published-content export');
const cmsRecords: CatalogPost[] = cmsFile ? JSON.parse(fs.readFileSync(cmsFile, 'utf8')).map((post: CatalogPost) => ({ ...post, published: true })) : [];
const catalogScope = cmsFile ? 'Repository plus read-only published CMS export; draft overrides and production rendering must be checked separately' : 'Repository only; CMS-only articles are not included';
const articles = mergePublishedPosts<CatalogPost>(posts, cmsRecords).map(correctEditorialContent).map(post => {
  const assessment = reviewedAssessments.find(review => review.slug === post.slug && review.contentHash === createHash('sha256').update(post.content || '').digest('hex'));
  const $ = load(post.content || '');
  $('script,style').remove();
  const text = $.text().replace(/\s+/g, ' ').trim();
  const references = $('a[href^="https://"]').map((_, el) => $(el).attr('href')).get();
  const placeholders = [...text.matchAll(/\b(?:TODO|TBD|lorem ipsum|coming soon)\b/gi)].map(match => match[0]);
  const paragraphs = $('p').map((_, el) => $(el).text().replace(/\s+/g, ' ').trim()).get().filter(text => text.length > 160);
  const findings = [assessment ? assessment.limitations : 'Technical accuracy, originality and actual testing require editorial verification'];
  if (!references.length) findings.push('No HTTPS references in article body; verify source attribution');
  if (placeholders.length) findings.push('Possible placeholder text; inspect context');
  if (!post.date || !Number.isFinite(Date.parse(String(post.date)))) findings.push('Publication date missing or invalid');
  add('/blog/' + post.slug, 'app/blog/data.ts; lib/editorial-content.ts', 'article', {
    title: post.title, mainContentWords: text ? text.split(' ').length : 0,
    h1: $('h1').first().text() || null, publicationDate: post.date || null, modificationDate: post.updatedAt || null,
    outgoingLinks: $('a[href]').length, placeholderIndicators: placeholders,
    classification: inventory.get('/blog/' + post.slug)?.classification === 'REDIRECT' ? 'REDIRECT' : 'IMPROVE',
    recommendedAction: findings.join('; '), language: 'en (source inference)', risk: 'P2',
  });
  return { slug: post.slug, title: post.title, words: text ? text.split(' ').length : 0, references: [...new Set(references)],
    paragraphs, findings, score: assessment?.score ?? null,
    dimensions: assessment?.dimensions ?? null,
    classification: !assessment ? 'UNASSESSED' : assessment.score >= 90 ? 'Excellent' : assessment.score >= 80 ? 'Strong' : assessment.score >= 65 ? 'Needs improvement' : 'Priority editorial review',
    scoreStatus: assessment ? 'REVIEWED_WITH_EXECUTION_LIMITS' : 'PENDING_MANUAL_RUBRIC_REVIEW', priority: (assessment && assessment.score < 65) || /dp-600|dp-700|dp-800|fabric|sql|power-bi|data-quality|semantic|medallion/i.test(post.slug) ? 'P1' : 'P2' };
});
const repeated = new Map<string, Set<string>>();
for (const article of articles) for (const paragraph of article.paragraphs) {
  const slugs = repeated.get(paragraph) || new Set<string>(); slugs.add(article.slug); repeated.set(paragraph, slugs);
}
const similarities = [...repeated].filter(([, slugs]) => slugs.size > 1).map(([paragraph, slugs]) => ({ excerpt: paragraph.slice(0, 180), slugs: [...slugs] }));
const rows = [...inventory.values()].sort((a, b) => String(a.route).localeCompare(String(b.route)));
function csv(records: Record<string, unknown>[]) {
  const keys = Object.keys(records[0] || {});
  const cell = (value: unknown) => '"' + (value == null ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value)).replaceAll('"', '""') + '"';
  return [keys.map(cell).join(','), ...records.map(row => keys.map(key => cell(row[key])).join(','))].join('\n') + '\n';
}
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(`${destination}/01-url-inventory.json`, JSON.stringify({ generatedAt: new Date().toISOString(), scope: catalogScope + '; templates are not concrete URLs. Runtime parameters, live sitemap and production responses remain unverified in this source inventory.', rows }, null, 2) + '\n');
fs.writeFileSync(`${destination}/01-url-inventory.csv`, csv(rows));
fs.writeFileSync(`${destination}/02-article-scores.csv`, csv(articles.map(article => ({
  slug: article.slug, title: article.title, words: article.words, references: article.references,
  findings: article.findings, score: article.score, dimensions: article.dimensions, classification: article.classification, scoreStatus: article.scoreStatus, priority: article.priority,
}))));
fs.writeFileSync(`${destination}/02-editorial-backlog.md`, '# Preliminary editorial backlog\n\nRepository articles only, after existing editorial corrections. Scores are awarded only for exact bodies with a recorded rubric review; automated signals do not establish factual accuracy or originality. CMS-only articles remain unassessed.\n\n' + articles.map(article => `## ${article.slug}\n\n- Priority: ${article.priority}; status: ${article.score == null ? "OPEN" : "REVIEWED_WITH_EXECUTION_LIMITS"}; score: ${article.score == null ? "pending manual assessment" : article.score + "/100 (subjective project rubric)"}.\n- Evidence: ${article.words} source-body words; ${article.references.length} HTTPS body links.\n- Review: ${article.findings.join('; ')}.\n- Owner assets: actual test environment, original screenshots or benchmark methodology if claimed; verify need article by article.\n- Changes: check primary references, reproduce examples, remove or qualify unsupported claims after review.\n- Effort: not estimated until factual review; benefit: more reliable practical guidance.\n`).join('\n'));
fs.writeFileSync(`${destination}/02-content-quality-report.md`, '# Preliminary content assessment\n\n' + `Assessed structural signals for ${articles.length} repository-published articles after existing corrections. CMS-only articles are not included. ${articles.filter(article => !article.references.length).length} articles have no HTTPS links in their body. ${similarities.length} exact paragraphs occur across multiple articles. Similarity is an investigation signal, not proof of low quality. No numerical article scores have been invented.\n\n` + '## Repeated paragraphs\n\n' + similarities.map(item => `- ${item.slugs.join(', ')}: ${item.excerpt.replaceAll('\n', ' ')}`).join('\n') + '\n');
for (const file of ['02-editorial-backlog.md', '02-content-quality-report.md']) {
  const target = `${destination}/${file}`;
  const generated = fs.readFileSync(target, 'utf8').replace('repository-published articles', 'catalog articles').replace('Repository articles only, after existing editorial corrections.', catalogScope + ', after existing editorial corrections.').replace('CMS-only articles remain unassessed.', 'Full factual review remains pending.').replace('CMS-only articles are not included.', catalogScope + '.');
  fs.writeFileSync(target, generated);
}
console.log(JSON.stringify({ inventoryRecords: rows.length, dynamicTemplates: rows.filter(row => row.pageType === 'dynamic-template' || String(row.route).includes('[')).length, assessedArticles: articles.length, cmsExportRecords: cmsRecords.length, repeatedParagraphs: similarities.length }));
