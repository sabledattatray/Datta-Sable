import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';
function load(file, stubs = {}) {
 const mod = { exports: {} };
 const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), { reportDiagnostics: true, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
 assert.equal((compiled.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error).length, 0, 'Syntax errors in ' + file);
 const source = compiled.outputText;
 vm.runInNewContext(source, { module: mod, exports: mod.exports, require: id => {
   if (id in stubs) return stubs[id]; throw Error('Unexpected dependency: ' + id);
 }, Date, URL, window: stubs.window, localStorage: stubs.localStorage });
 return mod.exports;
}
const response = { NextResponse: class { constructor(body) { this.body = body; } } };
const xml = load('lib/sitemap-xml.ts');
test('image sitemap publishes only the authoritative public catalog and escapes XML URLs', async () => {
 const route = load('app/image-sitemap.xml/route.ts', { 'next/server': response, '@/lib/sitemap-xml': xml,
  '@/lib/blog-posts': { getPublishedBlogPosts: async () => [
   { slug: 'published', image: '/cover.png?a=1&b=2' },
   { slug: 'unsafe', image: 'javascript:alert(1)' } ] } });
 assert.equal(route.dynamic, 'force-dynamic');
 const result = (await route.GET()).body;
 assert.match(result, /blog\/published/); assert.match(result, /a=1&amp;b=2/);
 assert.doesNotMatch(result, /javascript|blog\/unsafe/);
});
test('news sitemap uses original publication date, a two-day window and explicit news classification', async () => {
 const recent = new Date(Date.now() - 3600000).toISOString();
 const old = new Date(Date.now() - 5 * 86400000).toISOString();
 const route = load('app/news-sitemap.xml/route.ts', { 'next/server': response, '@/lib/sitemap-xml': xml,
 '@/lib/blog-posts': { getPublishedBlogPosts: async () => [
 { slug: 'valid', category: 'News', title: 'A & B', date: recent },
 { slug: 'old', category: 'News', title: 'Old', date: old, updatedAt: recent },
 { slug: 'tutorial', category: 'Fabric', title: 'Guide', date: recent },
 { slug: 'future', category: 'News', title: 'Future', date: new Date(Date.now()+86400000) },
 { slug: 'invalid', category: 'News', title: 'Invalid', date: 'bad' } ] } });
 assert.equal(route.dynamic, 'force-dynamic');
 const body = (await route.GET()).body;
 assert.match(body, /blog\/valid/); assert.match(body, /A &amp; B/);
 assert.doesNotMatch(body, /blog\/(old|tutorial|future|invalid)/);
});
test('main sitemap deduplicates real routes and omits invalid or future modification dates', async () => {
 const productDetails = load('lib/commerce/product-details.ts', { zod: createRequire(import.meta.url)('zod') });
 const ready = { id:'ready', slug:'real-product', status:'PUBLISHED', salesEnabled:true, deliveryReady:true, excerpt:'Original resource', resources:[{title:'Real guide'}], updatedAt:new Date() };
 const route = load('app/sitemap.ts', { '@/data/research/studies': load('data/research/studies.ts', { './verified-experiments.json': { default: JSON.parse(fs.readFileSync('data/research/verified-experiments.json', 'utf8')) } }), '@/lib/engineering-topics': load('lib/engineering-topics.ts'), '@/data/servicesData': load('data/servicesData.ts'), '@/app/portfolio/data': load('app/portfolio/data.ts'), '@/lib/commerce/product-details': productDetails, '@/lib/commerce/product-settings': { productDetailsMap: async () => new Map([['ready',productDetails.productDetailsSchema.parse({readiness:'READY_FOR_SALE'})]]) }, '@/lib/prisma': { prisma: { commerceProduct: { findMany: async () => [ready,{...ready,id:'test',slug:'dummy-product',excerpt:'TEST ONLY dummy'}] } } }, '@/data/excelProjects': { EXCEL_PROJECTS: [{ slug: 'world-business' }] },
 '@/lib/blog-posts': { getPublishedBlogPosts: async () => [
 { slug: 'bad-date', updatedAt: 'bad' }, { slug: 'future', updatedAt: new Date(Date.now()+86400000) },
 ...['self-healing-etl-pipelines', 'gartner-magic-quadrant-2026-bi'].map(slug => ({ slug, content: 'reviewed '.repeat(600) })),
 { slug: 'thin-draft', content: 'short content' }, { slug: 'video-sql-tuning-live', content: 'retired '.repeat(600) } ] } });
 assert.equal(route.dynamic, 'force-dynamic');
 const entries = await route.default();
 assert.equal(entries.length, new Set(entries.map(x => x.url)).size);
 assert.ok(entries.some(x => x.url.endsWith('/editorial-policy')));
 assert.ok(entries.some(x => x.url.endsWith('/research/weighted-kpi-aggregation')));
 assert.ok(entries.some(x => x.url.endsWith('/knowledge/sql')));
 assert.ok(entries.every(x => !x.url.includes('/search')));
 assert.ok(entries.some(x => x.url.endsWith('/products/real-product')));
 assert.ok(entries.every(x => !x.url.endsWith('/products/dummy-product')));
 assert.ok(entries.filter(x => /blog\/(bad-date|future)$/.test(x.url)).every(x => !('lastModified' in x)));
 assert.ok(entries.every(x => !/\/(p|category|lp)\//.test(x.url) && (!x.url.includes('/tools/') || ['/tools/open-mis', '/tools/bi-roi-calculator', '/tools/mermaid-forge'].some(t => x.url.endsWith(t)))));
 assert.ok(entries.some(x => x.url.endsWith('/tools/open-mis')));
 for (const slug of ['self-healing-etl-pipelines', 'gartner-magic-quadrant-2026-bi']) assert.ok(entries.some(x => x.url.endsWith('/blog/' + slug)));
 assert.ok(entries.every(x => !x.url.endsWith('/blog/thin-draft') && !x.url.endsWith('/blog/video-sql-tuning-live')));
});
test('analytics consent fails closed without affirmative current-version consent or accessible storage', () => {
 const denied = load('lib/analytics-consent.ts', { window: {}, localStorage: { getItem: () => 'declined' } });
 assert.equal(denied.hasAnalyticsConsent(), false);
 const missing = load('lib/analytics-consent.ts', { window: {}, localStorage: { getItem: () => null } });
 assert.equal(missing.hasAnalyticsConsent(), false);
 const accepted = load('lib/analytics-consent.ts', { window: {}, localStorage: { getItem: () => 'accepted' } });
 assert.equal(accepted.hasAnalyticsConsent(), true);
 const blocked = load('lib/analytics-consent.ts', { window: {}, localStorage: { getItem: () => { throw Error('Blocked'); } } });
 assert.equal(blocked.hasAnalyticsConsent(), false);
});

const companion = load('content/editorial/dp600-practice-companion.ts');

test('revoking analytics disables the loaded measurement tag without granting advertising consent', () => {
 const calls = [];
 const browser = { gtag: (...args) => calls.push(args) };
 const consent = load('lib/google-consent.ts', { window: browser });
 consent.applyAnalyticsChoice(false, 'G-TEST');
 assert.equal(browser['ga-disable-G-TEST'], true);
 assert.equal(calls[0][2].analytics_storage, 'denied');
 assert.deepEqual(Object.keys(calls[0][2]), ['analytics_storage']);
 consent.applyAnalyticsChoice(true, 'G-TEST');
 assert.equal(browser['ga-disable-G-TEST'], false);
 assert.equal(calls[1][2].analytics_storage, 'granted');
});
const revisionData = load('content/editorial/revisions.ts');
const revisionEngine = load('lib/editorial-revisions.ts', { 'node:crypto': { createHash }, '@/content/editorial/revisions': revisionData });
const notebook = load('app/blog/posts/dp600-study-companion-notebook.ts', { '@/content/editorial/dp600-practice-companion': companion });
const editorial = load('lib/editorial-content.ts', { '@/app/blog/posts/dp600-study-companion-notebook': notebook, './editorial-revisions': revisionEngine, './editorial-claim-corrections': load('lib/editorial-claim-corrections.ts') });
test('editorial correction removes only exact stock text and preserves useful neighboring sections', () => {
 const stock = 'Performance optimizations reduced page loading latency by 55% during high-concurrency testing. Database CPU utilization stabilized at 40%, and memory allocation followed a clean linear scale without garbage collection spikes.';
 const content = '<h2 id="architectural-deepdive">Architecture</h2><p>A useful architecture explanation.</p>' +
 '<ul><li><a href="#performance-benchmarks">Benchmarks</a></li></ul>' +
 '<h2 id="performance-benchmarks">Benchmarks</h2><p>' + stock + '</p><h2 id="next">Next</h2><p>Keep this.</p>';
 const result = editorial.correctEditorialContent({ slug: 'guide', content }).content;
 assert.match(result, /A useful architecture explanation/); assert.match(result, /Keep this/);
 assert.doesNotMatch(result, /55%|40%|id="performance-benchmarks"|href="#performance-benchmarks"/);
 const unique = { slug: 'other', content: '<p>A measured 55% change in our specific dataset.</p>' };
 assert.equal(editorial.correctEditorialContent(unique).content, unique.content);
});

test('repeated unsupported automation benchmark is removed from CMS and source HTML without deleting unique results', () => {
 const benchmark = 'Benchmarking <a href="/glossary/n8n-workflow-orchestration">n8n</a> in queue mode with 3 active worker nodes demonstrated an execution throughput of 250 workflows per second. Webhook response latency dropped from 450ms to 92ms when caching static API responses in Redis. Database lock contention was reduced by 60% after indexing execution log tables.';
 const result = editorial.correctEditorialContent({ slug: 'automation', content: '<p>Specific implementation details remain.</p><h2 id="performance-benchmarks">Benchmarks</h2><p>' + benchmark + '</p>' }).content;
 assert.match(result, /Specific implementation details remain/);
 assert.doesNotMatch(result, /250 workflows|450ms|60%|id="performance-benchmarks"/);
 const unique = '<p>In a documented experiment, 250 workflows completed over a ten-minute observation window.</p>';
 assert.equal(editorial.correctEditorialContent({ slug: 'measured-result', content: unique }).content, unique);
});

test('exact repeated filler is removed while a specific maintainability explanation remains', () => {
 const stock = 'Furthermore, standardizing on verified engineering protocols across enterprise technical teams ensures consistent delivery quality, simplified peer review workflows, and long-term architectural maintainability.';
 const unique = '<p>Version the input schema so a producer upgrade can be tested before deployment.</p>';
 const result = editorial.correctEditorialContent({ slug: 'fixture', content: '<p>' + stock + '</p>' + unique }).content;
 assert.equal(result, unique);
 assert.equal(editorial.correctEditorialContent({ slug: 'fixture', content: '<p>Our protocol uses schema version 2.</p>' }).content, '<p>Our protocol uses schema version 2.</p>');
});

test('repeated keyword introductions are removed without matching a substantive topic introduction', () => {
 const filler = '<p>Mastering Fabric Capacity Sizing empowers data engineering and analytics teams to design resilient, production-ready solutions that scale efficiently across enterprise cloud infrastructures.</p>';
 const specific = '<p>Fabric capacity sizing starts with the workload schedule, observed consumption and acceptable queueing.</p>';
 assert.equal(editorial.correctEditorialContent({ slug: 'sizing', content: filler + specific + filler }).content, specific);
 const guarantee = '<p>When building enterprise mcp servers, architects must enforce strict separation between Resources and Tools. Exposing database reads through Resources guarantees idempotent, read-only guarantees, whereas mutation queries must be restricted to authenticated, audited Tools.</p>';
 assert.match(editorial.correctEditorialContent({ slug: 'mcp', content: guarantee }).content, /do not enforce database privileges/);
});
test('mismatched DP-600 guide gets topic-correct practice content without overriding a future corrected CMS article', () => {
 const slug = 'dp-600-fabric-analytics-engineer-study-companion-notebook';
 const replaced = editorial.correctEditorialContent({ slug, content: '<h2 id="delta-store-mechanics">Old wrong topic</h2>' }).content;
 assert.match(replaced, /Total Revenue = SUMX/); assert.match(replaced, /830/);
 assert.doesNotMatch(replaced, /delta-store-mechanics/);
 const corrected = { slug, content: '<p>A new, reviewed Fabric article.</p>' };
 assert.equal(editorial.correctEditorialContent(corrected).content, corrected.content);
 const quantities = [2, 1, 3, 4, 1], prices = [50, 120, 120, 50, 50];
 assert.equal(quantities.reduce((sum, quantity, i) => sum + quantity * prices[i], 0), 830);
 assert.equal(quantities.reduce((a, b) => a + b, 0), 11);
});
test('individual article and public catalog apply the same editorial corrections to CMS content', async () => {
 const post = { slug: 'dp-600-fabric-analytics-engineer-study-companion-notebook', published: true,
  title: 'DP-600', content: '<h2 id="delta-store-mechanics">Wrong topic</h2>' };
 const catalog = load('lib/blog-catalog.ts');
 const route = load('lib/blog-posts.ts', { 'next/server': { connection: async () => {} }, react: { cache: fn => fn }, './blog-catalog': catalog, './editorial-content': editorial,
 '@/lib/prisma': { prisma: { post: { findUnique: async () => post, findMany: async () => [post] } } },
 '@/app/blog/data': { posts: [] } });
 const single = await route.getPublishedBlogPost(post.slug), all = await route.getPublishedBlogPosts();
 assert.equal(single.content, all[0].content); assert.match(single.content, /five-row fact table/);
});

test('broken article aliases and nonexistent calculator references receive accurate public destinations', () => {
 const content = '<a href="/blog/surgical-prompt-architecture-framework">Prompt architecture</a>' +
 '<a href="/tools/fabric-capacity-calculator">Fabric Capacity Calculator</a>' +
 '<a href="/blog/cloud-security">Cloud hub</a>';
 const result = editorial.correctEditorialContent({ slug: 'links', content }).content;
 assert.match(result, /href="\/blog\/precision-prompt-architecture-framework"/);
 assert.match(result, /Fabric capacity sizing guide/); assert.match(result, /All technical guides/);
 assert.doesNotMatch(result, /fabric-capacity-calculator|Cloud hub/);
});

test('reviewed replacements cover every generic-body article and have distinct topic-specific paragraphs', () => {
 const revisions = revisionData.editorialRevisions;
 assert.equal(revisions.length, 37); assert.equal(new Set(revisions.map(x => x.slug)).size, 37);
 const inventory = fs.readFileSync('docs/archive/2026/adsense-content-review-2026-10-20.md', 'utf8');
 const generic = inventory.split('\n').filter(x => x.includes(' | 15 | ')).map(x => x.match(/https:\/\/dattasable.com\/blog\/([^)]*)/)[1]);
 assert.equal(generic.length, 23);
 for (const slug of generic) assert.ok(revisions.some(x => x.slug === slug), slug);
 const paragraphs = new Set();
 for (const revision of revisions) {
  assert.doesNotMatch(revision.title, /\[Video\]|99\.8|42\.4|400\+/);
  assert.ok(revision.sourceHashes.length > 0); assert.equal(revision.image, null);
  assert.match(revision.content, /Primary references/); assert.doesNotMatch(revision.content, /<script|In the fast-moving landscape|we achieved|our client/i);
  for (const paragraph of revision.content.match(/<p>[\s\S]*?<\/p>/g) || []) {
   assert.ok(!paragraphs.has(paragraph), 'Repeated prose in ' + revision.slug); paragraphs.add(paragraph);
  }
 }
});
test('revision matching preserves a future CMS rewrite, new title and publication state', () => {
 const original = '<p>Known historical body.</p>';
 const revision = { slug: 'fixture', title: 'Reviewed guide', excerpt: 'New excerpt', content: '<p>A useful guide.</p>',
  sourceHashes: [createHash('sha256').update(original).digest('hex')], sourceTitles: ['Old title'], reviewedAt: '2026-10-20', readTime: 2 };
 const engine = load('lib/editorial-revisions.ts', { 'node:crypto': { createHash }, '@/content/editorial/revisions': { editorialRevisions: [revision] } });
 const post = { slug: 'fixture', title: 'Old title', content: original, published: false };
 const revised = engine.applyEditorialRevision(post);
 assert.equal(revised.title, 'Reviewed guide'); assert.equal(revised.published, false);
 assert.equal(engine.applyEditorialRevision({ ...post, content: '<p>New CMS review.</p>' }).content, '<p>New CMS review.</p>');
 assert.equal(engine.applyEditorialRevision({ ...post, title: 'New title' }).title, 'New title');
 const withBlocks = engine.applyEditorialRevision({ ...post, blocks: [{ type: 'paragraph', content: '<p>Known superseded block.</p>' }] });
 assert.equal(withBlocks.blocks, undefined, 'Superseded blocks cannot mask reviewed HTML');
});
test('worked example calculations reproduce their stated outcomes', () => {
 assert.equal((40-12)*25-300, 400); assert.equal(6000/400, 15);
 assert.equal(6000/((40-12)*25*0.5-300), 120);
 assert.equal((30*4+30*3+25*2+15*5)/100, 3.35);
 assert.equal((300-195)/300, 0.35); assert.equal((100+80-20)/200, 0.8);
 assert.equal(100+200+50, 350); assert.equal(100+50, 150);
 assert.ok(Math.abs([1,1.1,1.2,1.3,3].reduce((a,b)=>a+b,0)/5-1.52)<1e-10);
 assert.equal(new Set(['scan-1','scan-2','scan-3','scan-2']).size, 3);
});

test('public formatting repairs prose emphasis without modifying code or HTML attributes', () => {
 const content = '<p>A **clear definition**.</p><pre><code>x ** 2</code></pre><a title="**attribute**">Read</a>';
 const result = editorial.correctEditorialContent({ slug: 'formatting', content }).content;
 assert.match(result, /<strong>clear definition<\/strong>/);
 assert.match(result, /<pre><code>x \*\* 2<\/code><\/pre>/);
 assert.match(result, /title="\*\*attribute\*\*"/);
});

test('legacy AI eligibility wording is corrected without rewriting distinct future CMS guidance', () => {
 const old = 'Yes, advanced AI capabilities like Copilot, Fabric IQ routing, and Data Agents require a Fabric F64 capacity or higher in 2026.';
 const result = editorial.correctEditorialContent({ slug: 'eligibility', content: '<p>' + old + '</p>' }).content;
 assert.match(result, /paid F2 or higher/);
 assert.doesNotMatch(result, /require a Fabric F64/);
 const future = '<p>Feature eligibility was checked against the current vendor requirements.</p>';
 assert.equal(editorial.correctEditorialContent({ slug: 'eligibility', content: future }).content, future);
});
test('known missing portrait uses the existing author asset', () => {
 const result = editorial.correctEditorialContent({ slug: 'portrait', content: '<img src="/images/hero/datta-sable-portrait.webp" alt="Author">' }).content;
 assert.match(result, /src="\/images\/author.webp"/);
 assert.ok(fs.existsSync('public/images/author.webp'));
});

test('Google consent defaults deny advertising and analytics-only acceptance never grants advertising purposes', () => {
 const consent = load('lib/google-consent.ts');
 const window = {};
 vm.runInNewContext(consent.googleConsentBootstrap, { window });
 const defaults = Array.from(window.dataLayer[0]);
 assert.equal(defaults[0], 'consent'); assert.equal(defaults[1], 'default');
 for (const name of ['analytics_storage','ad_storage','ad_user_data','ad_personalization']) assert.equal(defaults[2][name], 'denied');
 vm.runInNewContext(consent.buildAnalyticsInitialization('G-FIXTURE'), { window, Date });
 const update = Array.from(window.dataLayer[1]);
 assert.equal(update[1], 'update'); assert.equal(update[2].analytics_storage, 'granted');
 assert.equal(update[2].ad_storage, undefined); assert.equal(update[2].ad_user_data, undefined); assert.equal(update[2].ad_personalization, undefined);
 const config = Array.from(window.dataLayer[3]);
 assert.equal(config[0], 'config'); assert.equal(config[2].allow_google_signals, false); assert.equal(config[2].allow_ad_personalization_signals, false);
 assert.equal(config[2].page_referrer, '');
});

test('analytics removes queries and fragments and excludes account paths', () => {
 const urls = load('lib/analytics-url.ts');
 assert.equal(urls.analyticsPath('/knowledge?email=reader@example.com#secret'), '/knowledge');
 for (const path of ['/admin/users','/api/auth','/profile','/unsubscribe?token=secret','/person%40example.com','//external.test']) assert.equal(urls.analyticsPath(path), null);
 assert.equal(urls.referrerOrigin('https://example.com/private?email=person@example.com#secret'), 'https://example.com');
 assert.equal(urls.referrerOrigin('javascript:alert(1)'), '');
});

test('next.config.ts does not shadow rewritten articles or redirect to missing destinations', async () => {
 const nextConfigSource = fs.readFileSync('next.config.ts', 'utf8');
 for (const restoredSlug of [
  '/blog/video-sql-tuning-live',
  '/blog/self-healing-etl-pipelines',
  '/blog/gartner-magic-quadrant-2026-bi',
  '/blog/video-fabric-end-to-end',
  '/blog/data-mesh-adoption-trends-2026',
  '/blog/global-data-privacy-regulations-2026',
  '/blog/cdo-playbook-2026-strategy',
  '/blog/video-building-c-suite-dashboard',
 ]) {
  assert.doesNotMatch(nextConfigSource, new RegExp(`"source"\\s*:\\s*"${restoredSlug}"`));
 }
 assert.doesNotMatch(nextConfigSource, /\/blog\/sql-query-optimization-guide/);
});

test('OpenMIS descriptions across app/ accurately describe synthetic preset demos rather than file-upload profiling', () => {
 const files = [
  'app/about/page.tsx',
  'app/blog/page.tsx',
  'app/contact/page.tsx',
  'app/glossary/GlossaryClient.tsx',
  'app/pricing/page.tsx',
  'app/products/page.tsx',
  'app/project-planner/page.tsx',
  'app/publications/page.tsx',
  'app/research/page.tsx',
  'app/solutions/page.tsx',
  'app/tools/page.tsx',
 ];
 for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  assert.doesNotMatch(src, /Web Worker profiling/i, `${file} still claims Web Worker profiling`);
  assert.doesNotMatch(src, /Zero-Upload MIS Profiling/i, `${file} still claims Zero-Upload MIS Profiling`);
  assert.doesNotMatch(src, /spreadsheet profiling/i, `${file} still claims spreadsheet profiling`);
  if (file === 'app/tools/page.tsx') {
   const openMisBlock = src.slice(src.indexOf("id: 'open-mis'"), src.indexOf("id: 'execution-chains'"));
   assert.doesNotMatch(openMisBlock, /Excel & CSV dashboard builder/i, `${file} OpenMIS block still claims Excel & CSV dashboard builder`);
  }
 }
});

test('human-first Batch 2 copy, experience, privacy contact, and homepage showcase deduplication hold', () => {
 assert.doesNotMatch(fs.readFileSync('components/ServicesContent.tsx', 'utf8'), /8\+ years/i);
 const privacy = fs.readFileSync('app/privacy/page.tsx', 'utf8');
 assert.doesNotMatch(privacy, /Data Protection Office|Data Privacy Officer/i);
 const startHere = fs.readFileSync('app/start-here/page.tsx', 'utf8');
 assert.doesNotMatch(startHere, /KNOWLEDGE_BASE_2026|MODERN_DATA_STACK_RADAR|97\+/);
 const tools = fs.readFileSync('app/tools/page.tsx', 'utf8');
 assert.doesNotMatch(tools, /SURGICAL-WORKSPACE-V1\.1|Surgical Execution Chains|Surgical AI Workspace|surgical precision/i);
 const home = fs.readFileSync('components/home/ConsultingHome.tsx', 'utf8');
 const workMatch = home.match(/const work = \[([^\]]+)\]/);
 assert.ok(workMatch, 'ConsultingHome should define selected work list');
 assert.doesNotMatch(workMatch[1], /fabric-master|excel-dashboard-generator/);
});

test('correctEditorialContent neutralizes unverified percentages, multipliers, and absolute guarantees', () => {
 const sample = '<p>(25 tokens/tool) -79% reduction and 73% Reduction in recurring LLM API operational costs to guarantee 99.9% uptime and zero data leakage. Also 6.8x faster anomaly triage and enforces zero-leakage privacy.</p><table><tr><td>(25 tokens/tool)</td><td>-79% reduction</td></tr></table>';
 const out = editorial.correctEditorialContent({ slug: 'sample-hr', content: sample }).content;
 assert.doesNotMatch(out, /79% reduction|73% Reduction|99\.9% uptime|6\.8x faster|zero-leakage privacy/i);
});

test('tool hub and tool cards use natural human-first labels without cyber-HUD jargon', () => {
 const toolCard = fs.readFileSync('components/tools/ToolCard.tsx', 'utf8');
 assert.doesNotMatch(toolCard, /ACCESS_UTILITY|INITIALIZING_NODE/);
 const toolsPage = fs.readFileSync('app/tools/page.tsx', 'utf8');
 assert.doesNotMatch(toolsPage, /Meta-Force SEO Generator|Image-Blade Compressor|JSON-LD Schema Forge|Mermaid Diagram Forge/);
});

test('legacy claim corrections cover titles, excerpts, CMS-only guarantees and rich-text masking', () => {
 const out = editorial.correctEditorialContent({ slug: 'architecting-10m-record-fraud-sentinel', title: 'Fraud Sentinel: Complete Enterprise Guide to 10M-Record Detection 2026', content: '<p>Our Fraud Sentinel pipeline processes 10M+ transaction events using Kafka partitioning, ClickHouse MergeTree, and DuckDB.</p>', blocks: { content: 'old unsupported claim' } });
 assert.match(out.title, /Architecture Planning/);
 assert.match(out.content, /not a measured deployment result/);
 assert.equal(out.blocks, undefined);
 const sql = editorial.correctEditorialContent({ slug: 'sql-deadlock-prevention-strategies', content: '<p>Sorting rows via ORDER BY account_id ASC FOR UPDATE guarantees that two concurrent transfers between the same pair of accounts always acquire locks in identical sequence, making circular SQL Deadlock Prevention mathematically guaranteed.</p>' });
 assert.doesNotMatch(sql.content, /mathematically guaranteed/);
 assert.match(sql.content, /bounded deadlock retries/);
 const future = { slug: 'architecting-10m-record-fraud-sentinel', title: 'New measured study', content: '<p>New evidence and independent measurements.</p>', blocks: { version: 2 } };
 assert.deepEqual(JSON.parse(JSON.stringify(editorial.correctEditorialContent(future))), future);
});

test('legacy ROI, focus and product guidance do not present assumptions as measured facts', () => {
 const roi = editorial.correctEditorialContent({ slug: 'case-study-workflow-automation-roi', title: 'Workflow Automation ROI: Complete Guide and Case Study Saving 400+ Hours in 2026', content: '<p>This real-world case study documents results.</p><p>A rigorous audit of this initiative confirmed savings.</p>' });
 assert.match(roi.title, /Illustrative/);
 assert.match(roi.content, /hypothetical assumptions/);
 assert.doesNotMatch(roi.content, /rigorous audit.*confirmed/i);
 const focus = editorial.correctEditorialContent({ slug: 'deep-work-protocol-technical-focus-2026', content: '<p>Deep concentration consumes glycogen and neurotransmitters rapidly.</p>' });
 assert.doesNotMatch(focus.content, /consumes glycogen/);
 const product = editorial.correctEditorialContent({ slug: 'data-driven-product-management-roi', content: '<p>Features utilized by less than 2% of accounts should be removed.</p>' });
 assert.match(product.content, /not an automatic deprecation threshold/);
 const revised = { slug: 'case-study-workflow-automation-roi', title: 'New independently documented study', excerpt: 'Preserve future author text', content: '<p>Different evidence.</p>' };
 assert.deepEqual(JSON.parse(JSON.stringify(editorial.correctEditorialContent(revised))), revised);
});

test('performance guide corrections distinguish provider limits, illustrative results and lab scores', () => {
 const hosting = editorial.correctEditorialContent({ slug: 'nextjs-vercel-cloudflare-free-stack', title: 'Vercel Cloudflare Free Stack: Complete Guide to Zero-Dollar Hosting in 2026', content: '<p>Deploy with zero monthly hosting fees.</p><p>Configure rules to cache static assets, next/image outputs, and public JSON endpoints.</p>' });
 assert.match(hosting.content, /personal, non-commercial/);
 assert.match(hosting.content, /Do not apply Cache Everything/);
 assert.doesNotMatch(hosting.title, /Zero-Dollar/);
 const study = editorial.correctEditorialContent({ slug: 'live-performance-benchmarking-2025', content: '<p>This is an empirical study evaluating throughput.</p><table><tr><td>85ms</td></tr></table>' });
 assert.match(study.content, /illustrative, not observed platform rankings/);
 assert.match(study.content, /85ms/);
 const audit = editorial.correctEditorialContent({ slug: 'how-to-improve-website-performance-100-gtmetrix', content: '<p>A flawless audit grade proves performance.</p>' });
 assert.match(audit.content, /laboratory observation/);
 assert.match(audit.content, /does not prove/);
});

test('desktop and beginner guides keep application, assessment and hosting scope explicit', () => {
 const keys = editorial.correctEditorialContent({ slug: 'keyboard-mastery-ctrl-shortcuts', title: 'Keyboard Mastery Ctrl Shortcuts: Complete Guide to 26 Essential Productivity Keys in 2026', content: '<p>This covers all twenty-six CTRL key combinations.</p><p>In VS Code and SSMS, CTRL + F opens search.</p>' });
 assert.doesNotMatch(keys.title, /26/);
 assert.match(keys.content, /application-specific/);
 assert.match(keys.content, /SSMS has its own shortcut scheme/);
 const marathi = editorial.correctEditorialContent({ slug: 'mastering-marathi-typing-windows', content: '<p>The InScript keyboard is mandatory for all examinations.</p><p>This layout can achieve speeds exceeding 65 words per minute.</p>' });
 assert.match(marathi.content, /actual current notice/);
 assert.doesNotMatch(marathi.content, /speeds exceeding 65/);
 const web = editorial.correctEditorialContent({ slug: 'building-your-first-website-2025', content: '<p>Publish from a public or private GitHub repository for free.</p><p>Ensure all interactive buttons contain descriptive aria-labels.</p>' });
 assert.match(web.content, /depends on the account plan/);
 assert.match(web.content, /not a required attribute on every button/);
 const future = { slug: 'keyboard-mastery-ctrl-shortcuts', title: 'A newly measured keyboard study', content: '<p>Different original observations.</p>' };
 assert.deepEqual(JSON.parse(JSON.stringify(editorial.correctEditorialContent(future))), future);
});

test('DP-700 practice does not predict exam items or universal security/fallback behavior', () => {
 const out = editorial.correctEditorialContent({ slug: 'dp-700-exam-questions-and-scenarios', title: 'DP-700 Exam Questions: 15 Microsoft Fabric Scenarios', content: '<p>This covers the exact decision patterns tested on DP-700 with exam-calibrated scenarios.</p><p>Correct Answer: B. Exceeding Direct Lake guardrails always forces fallback.</p><ul><li>A. Create a OneLake Shortcut inside Sales_WH\'s SQL endpoint.</li></ul>' });
 assert.match(out.title, /Unofficial/);
 assert.match(out.content, /not Microsoft exam questions/);
 assert.match(out.content, /Direct Lake on OneLake does not support that fallback/);
 assert.match(out.content, /shortcut to the remote table in a lakehouse/);
 assert.doesNotMatch(out.content, /Correct Answer:|inside Sales_WH/);
});
