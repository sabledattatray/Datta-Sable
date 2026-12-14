/** Compile individually reviewed source documents; no database or publishing. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { marked } from 'marked';
import { load } from 'cheerio';

const sourceFile = process.argv[2] || 'output/mission95-phase2/published-content.json';
const published = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));
const target = 'content/editorial/revisions.ts';
const original = fs.readFileSync(target, 'utf8');
const revisions = JSON.parse(original.slice(original.indexOf('['), original.lastIndexOf(']') + 1));
const reviews = [
  ['mastering-dax-patterns-2026', 'DAX Measures: Validate Margin, Filter Context and Safe Ratios', 'A three-line synthetic sales fixture explains weighted margin, reusable measures, filter context, zero denominators and honest performance testing.'],
  ['ai-driven-data-quality-2026', 'AI-Assisted Data Quality: Rules, Review Queues and Measurable Errors', 'Use a five-row synthetic import to separate deterministic defects, uncertain model suggestions, human authority and precision/recall evaluation.'],
  ['edge-first-era-web-performance-2026', 'Edge or Regional Rendering? Follow the Data Before Moving Compute', 'Compare an explicit latency model, database/runtime constraints, Next.js 15 header handling and a reproducible deployment experiment.'],
  ['agentic-shift-autonomous-intelligence-2026', 'Enterprise AI Agents: Read-Only Tools and Reviewable Mutation Boundaries', 'Design a bounded reporting assistant with server-enforced authorization, untrusted-data boundaries, explicit approval and failure-case tests.'],
  ['scaling-data-culture-enterprise', 'A Data Champions Pilot: Reconcile One Metric Before Scaling', 'A four-week illustrative pilot turns a disputed revenue figure into a metric contract, known-answer fixture, endorsement request and correction process.'],
  ['case-study-context-compression-token-waste', 'Context Compression: Verify the Information Before Claiming Savings', 'A reversible JSON exercise separates payload size, model tokens, factual correctness and reproducible cost evaluation without unsupported client results.'],
  ['case-study-precision-prompt-architecture-consistency', 'Structured AI Responses: Validate Shape, Meaning and Failure Paths', 'An executed JavaScript fixture demonstrates output validation, arithmetic reconciliation, bounded retries and separate authorization boundaries.'],
];
const report = [];
for (const [slug, title, excerpt] of reviews) {
  const post = published.find(post => post.slug === slug);
  const revision = revisions.find(revision => revision.slug === slug);
  if (!post?.content || !post.title || !revision) throw Error('Required reviewed source version missing: ' + slug);
  const markdown = fs.readFileSync(`content/editorial/reviews/${slug}.md`, 'utf8');
  const content = await marked.parse(markdown, { gfm: true, breaks: false });
  const $ = load(content); const words = $.text().trim().split(/\s+/).length;
  if (!$('h2').length || !$('a[href^="https://"]').length || $('script').length) throw Error('Incomplete or unsafe reviewed source: ' + slug);
  Object.assign(revision, { title, excerpt, content, reviewedAt: '2026-12-13', readTime: Math.max(1, Math.ceil(words / 220)), wordCount: words,
    sourceHashes: [...new Set([...revision.sourceHashes, createHash('sha256').update(post.content).digest('hex')])],
    sourceTitles: [...new Set([...revision.sourceTitles, post.title])],
  });
  report.push({ slug, title, words, sourceTitle: post.title, sourceHash: createHash('sha256').update(post.content).digest('hex'), reviewedAt: revision.reviewedAt });
}
fs.writeFileSync(target, '// Reviewed public revisions of known duplicate or unsupported source/CMS versions.\n// Content hashes ensure that a future CMS rewrite is not silently overwritten.\nexport const editorialRevisions = ' + JSON.stringify(revisions, null, 2) + ';\n');
fs.writeFileSync('docs/audits/adsense/02-reviewed-revisions.json', JSON.stringify({ scope: 'Individually reviewed existing articles; original CMS records untouched. Markdown is canonical authoring source for these revisions.', articles: report }, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
