import fs from 'node:fs/promises';
import { load } from 'cheerio';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let renderedBrowser;
async function renderedHeadings(route) {
  const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
  renderedBrowser ||= chromium.launch({ headless: true });
  const browser = await renderedBrowser, page = await browser.newPage();
  try { await page.goto(origin + route, { waitUntil: 'networkidle' }); return await page.locator('h1:visible').allTextContents(); } finally { await page.close(); }
}
const origin = process.env.QUALITY_BASE_URL || 'http://127.0.0.1:3014';
const build = process.env.NEXT_BUILD_DIR || '.next-phase2-final';
const output = 'output/mission95-phase2';
const publicOrigin = 'https://dattasable.com';
await fs.mkdir(output, { recursive: true });
const sitemapResponse = await fetch(origin + '/sitemap.xml');
const sitemapXml = await sitemapResponse.text();
const xml = load(sitemapXml, { xmlMode: true });
const sitemapUrls = xml('url > loc').map((_, node) => xml(node).text()).get();
const manifest = JSON.parse(await fs.readFile(build + '/server/app-paths-manifest.json', 'utf8'));
const sourcePatterns = Object.keys(manifest).filter(p => p.endsWith('/page')).map(p => p.slice(0, -5) || '/');
const paths = [...new Set([...sitemapUrls.map(u => new URL(u).pathname), ...sourcePatterns.filter(p => !p.includes('[')), '/search?q=sql', '/missing-phase2-route'])];
const rows = [], linked = new Set(), queued = new Set(paths);
const publishedSnapshot = JSON.parse(await fs.readFile(output + '/published-content.json', 'utf8').catch(() => '[]'));
const publishedCmsPaths = new Set(publishedSnapshot.map(post => '/blog/' + post.slug));
let cursor = 0;
async function check(route) {
  let target = new URL(route, origin), response, chain = [], seen = new Set();
  for (let i = 0; i < 8; i++) {
    if (seen.has(target.href)) return { route, issues: ['Redirect loop'], chain };
    seen.add(target.href);
    response = await fetch(target, { redirect: 'manual', signal: AbortSignal.timeout(45000) });
    if (![301, 302, 303, 307, 308].includes(response.status)) break;
    const location = response.headers.get('location');
    chain.push({ status: response.status, location });
    if (!location) break;
    target = new URL(location, target);
    if (target.origin !== new URL(origin).origin) return { route, status: response.status, chain, issues: ['External redirect requires manual review'] };
  }
  const html = await response.text(), $ = load(html);
  $('template').each((_, node) => $(node).replaceWith($(node).html() || ''));
  const schemas = [], schemaErrors = [];
  $('script[type="application/ld+json"]').each((_, node) => { try { const value = JSON.parse($(node).text()); schemas.push(...(value['@graph'] || [value]).map(v => v['@type'])); } catch { schemaErrors.push('Invalid JSON-LD'); } });
  $('a[href]').each((_, node) => { try { const url = new URL($(node).attr('href'), publicOrigin + target.pathname); if (url.origin === publicOrigin) { linked.add(url.pathname); if (!queued.has(url.pathname) && paths.length < 1000 && !/^\/(api|admin|account|checkout)(\/|$)/.test(url.pathname) && !/\.[a-z0-9]{2,5}$/i.test(url.pathname)) { queued.add(url.pathname); paths.push(url.pathname); } } } catch { /* Reported separately by the link audit. */ } });
  const robots = [$('meta[name="robots"]').attr('content'), response.headers.get('x-robots-tag')].filter(Boolean).join('; ');
  const canonical = $('link[rel="canonical"]').attr('href') || '';
  const title = $('title').text(), description = $('meta[name="description"]').attr('content') || '';
  let h1 = $('h1').map((_, n) => $(n).text()).get();
  const rawH1Count = h1.length;
  if (h1.length > 1) h1 = await renderedHeadings(route); // Resolve streamed Suspense fallbacks in the actual browser DOM.
  const indexable = response.status === 200 && !/noindex/i.test(robots) && !chain.length;
  const inSitemap = sitemapUrls.some(u => new URL(u).pathname === route.split('?')[0]);
  const issues = [...schemaErrors];
  if (response.status >= 400 && linked.has(route) && !['/_not-found', '/missing-phase2-route'].includes(route) && !/^\/(admin|account|checkout)(\/|$)/.test(route)) issues.push(publishedCmsPaths.has(route) ? 'Published CMS destination unavailable in this local database environment' : 'Broken internal destination');
  if (indexable && !canonical) issues.push('Missing canonical');
  if (indexable && (!title || !description || h1.length !== 1)) issues.push('Indexable metadata/heading review');
  if (inSitemap && !indexable) issues.push('Sitemap eligibility review');
  if (inSitemap && canonical && new URL(canonical).pathname !== target.pathname) issues.push('Sitemap/canonical mismatch');
  if (/^\/(admin|account|checkout|sign-in|sign-up)(\/|$)/.test(route) && indexable) issues.push('Private workflow indexability review');
  if (indexable && /not found|page unavailable/i.test(h1.join(' '))) issues.push('Possible soft 404');
  return { route, status: response.status, finalPath: target.pathname, chain, indexable, inSitemap, canonical, robots, title, description, h1, rawH1Count, language: $('html').attr('lang'), hreflang: $('link[hreflang]').map((_, n) => ({ lang: $(n).attr('hreflang'), href: $(n).attr('href') })).get(), schemas, issues };
}
async function worker() { while (cursor < paths.length) { const route = paths[cursor++]; try { rows.push(await check(route)); } catch (error) { rows.push({ route, issues: [error.message] }); } } }
await Promise.all([worker(), worker(), worker()]);
if (renderedBrowser) await (await renderedBrowser).close();
for (const row of rows) row.linkedFromCrawledPage = linked.has(row.route);
const result = { checkedAt: new Date().toISOString(), origin, build, sitemapStatus: sitemapResponse.status, sitemapCount: sitemapUrls.length, sitemapDuplicates: sitemapUrls.length - new Set(sitemapUrls).size, sourcePatterns, rows: rows.sort((a, b) => a.route.localeCompare(b.route)), issues: rows.filter(r => r.issues.length) };
await fs.writeFile(output + '/indexability.json', JSON.stringify(result, null, 2));
const cell = value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
await fs.writeFile('docs/seo/INDEXABILITY-MATRIX.md', '# Route-level indexability reconciliation\n\nExecuted ' + result.checkedAt + ' against ' + origin + '. Local candidate crawl; this is not a Search Console indexing result. Generated pages, source patterns and canonical sitemap entries are different populations. Dynamic patterns are instantiated through sitemap URLs; private pages are fetched anonymously. Duplicate streamed heading markup is reconciled against the visible browser DOM; raw heading counts are retained in JSON. No authenticated records or secrets are exported.\n\nSitemap: ' + result.sitemapCount + ' URLs, ' + result.sitemapDuplicates + ' duplicates. Source page patterns: ' + sourcePatterns.length + '. Concrete requests: ' + rows.length + '.\n\n| Route | HTTP | Indexable | Sitemap | Canonical | Robots | H1 count | Language | Review |\n|---|---:|---|---|---|---|---:|---|---|\n' + result.rows.map(r => [r.route, r.status, r.indexable, r.inSitemap, r.canonical, r.robots, r.h1?.length, r.language, r.issues.join('; ')].map(cell).join(' | ')).map(r => '| ' + r + ' |').join('\n') + '\n\nFull titles, descriptions, headings, hreflang, schema types, redirects and internal-link references are in output/mission95-phase2/indexability.json. Review any indexable page omitted from the sitemap in context; omission alone is not an indexing error.\n');
console.log(JSON.stringify({ requests: rows.length, sitemap: sitemapUrls.length, issues: result.issues.length }));
