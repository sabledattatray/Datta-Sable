/** Public GET-only crawl. No cookies, credentials, API calls, or ad execution. */
import fs from 'node:fs/promises';
import { load } from 'cheerio';

const origin = new URL(process.argv[2] || 'https://dattasable.com').origin;
if (!['https://dattasable.com', 'http://localhost:3012', 'http://127.0.0.1:3013'].includes(origin)) throw Error('Unsupported audit origin');
const production = origin === 'https://dattasable.com';
const output = production ? 'docs/audits/adsense/01-production-inventory.json' : 'output/adsense-local-inventory.json';
const source = JSON.parse(await fs.readFile('docs/audits/adsense/01-url-inventory.json', 'utf8'));
const canonicalOrigin = 'https://dattasable.com';
const targets = new Set();
const sitemapUrls = new Set();
const results = [];
const unsafe = route => /\[|\]|^\/(?:api|admin|account|checkout|unsubscribe)(?:\/|$)|^\/ebooks\/(?:library|access|download|order|checkout)(?:\/|$)/.test(route);
function eligible(route) {
  return route.startsWith('/') && !unsafe(route) && !/\.[a-z0-9]{2,6}$/i.test(route) && !route.startsWith('//');
}
async function request(route) {
  const response = await fetch(origin + route, { redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'DattaSableReadOnlyAudit/1.0', accept: 'text/html,application/xml;q=0.9' } });
  return { response, body: await response.text() };
}
const sitemapFailures = [];
const sitemapSeen = new Set();
async function readSitemap(route) {
  if (sitemapSeen.has(route) || sitemapSeen.size >= 20) return;
  sitemapSeen.add(route);
  try {
    const { response, body } = await request(route);
    if (response.status !== 200) throw Error('HTTP ' + response.status);
    const $ = load(body, { xmlMode: true });
    for (const location of $('sitemap > loc').map((_, element) => $(element).text()).get()) {
      const url = new URL(location); if (url.origin === canonicalOrigin) await readSitemap(url.pathname);
    }
    for (const location of $('url > loc').map((_, element) => $(element).text()).get()) {
      const url = new URL(location); sitemapUrls.add(location);
      if (url.origin === canonicalOrigin && eligible(url.pathname)) targets.add(url.pathname);
    }
  } catch (error) { sitemapFailures.push({ route, error: error.message }); }
}
await readSitemap('/sitemap.xml');
for (const row of source.rows) if (eligible(row.route)) targets.add(row.route);
const checked = new Set();
while (checked.size < targets.size && checked.size < 1000) {
  const route = [...targets].find(route => !checked.has(route));
  if (!route) break;
  checked.add(route);
  try {
    const { response, body } = await request(route);
    const html = /text\/html/i.test(response.headers.get('content-type') || '');
    const $ = load(html ? body : '');
    $('template').each((_, element) => $(element).replaceWith($(element).html() || ''));
    const links = new Set();
    $('a[href]').each((_, element) => {
      try {
        const url = new URL($(element).attr('href'), canonicalOrigin + route);
        if (url.origin === canonicalOrigin && eligible(url.pathname)) { links.add(url.pathname); targets.add(url.pathname); }
      } catch { /* Report malformed anchors separately from known route targets. */ }
    });
    const canonical = $('link[rel="canonical"]').attr('href') || null;
    const robots = [$('meta[name="robots"]').attr('content'), response.headers.get('x-robots-tag')].filter(Boolean).join('; ');
    const main = $('main').first().clone(); main.find('script,style,nav').remove();
    const text = main.text().replace(/\s+/g, ' ').trim();
    const issues = [];
    if (sitemapUrls.has(canonicalOrigin + (route === '/' ? '' : route)) || sitemapUrls.has(canonicalOrigin + route)) {
      if (response.status !== 200) issues.push('Sitemap entry does not return 200');
      if (/noindex/i.test(robots)) issues.push('Sitemap entry is noindex');
    }
    if (response.status === 200 && html) {
      if (!$('title').text().trim()) issues.push('Missing title');
      if (!$('meta[name="description"]').attr('content')) issues.push('Missing description');
      if ($('h1').length !== 1) issues.push('Expected one H1');
      if (!canonical && !/noindex/i.test(robots)) issues.push('Missing canonical on indexable page');
      if (canonical && !canonical.startsWith(canonicalOrigin + '/') && canonical !== canonicalOrigin) issues.push('Canonical points outside production origin');
    }
    const structuredData = [];
    $('script[type="application/ld+json"]').each((_, element) => { try { const data = JSON.parse($(element).text()); structuredData.push(data['@type'] || data['@graph']?.map(node => node['@type'])); } catch { issues.push('Invalid JSON-LD'); } });
    results.push({ url: canonicalOrigin + (route === '/' ? '' : route), route, verification: production ? 'production-verified' : 'local-verified',
      status: response.status, redirect: response.headers.get('location'), language: $('html').attr('lang') || null,
      robots: robots || null, indexability: /noindex/i.test(robots) ? 'NOINDEX' : response.status === 200 ? 'potentially-indexable; robots.txt not evaluated per URL' : 'non-200',
      canonical, sitemapInclusion: sitemapUrls.has(canonicalOrigin + route) || sitemapUrls.has(canonicalOrigin + (route === '/' ? '' : route)),
      title: $('title').text(), description: $('meta[name="description"]').attr('content') || null,
      h1: $('h1').map((_, element) => $(element).text()).get(), mainContentWords: text ? text.split(' ').length : 0,
      outgoingLinks: [...links], incomingLinks: [], author: $('meta[name="author"]').attr('content') || null,
      publicationDate: $('meta[property="article:published_time"]').attr('content') || null,
      modificationDate: $('meta[property="article:modified_time"]').attr('content') || null,
      structuredData, issues, classification: response.status >= 300 && response.status < 400 ? 'REDIRECT' : /noindex/i.test(robots) ? 'NOINDEX' : 'MANUAL_REVIEW',
      evidence: 'HTTP GET and server-rendered HTML; no JavaScript execution or factual content certification', risk: issues.length ? 'P2' : 'UNASSESSED' });
  } catch (error) { results.push({ route, verification: 'request-failed', status: null, error: error.cause?.code || error.name, classification: 'MANUAL_REVIEW' }); }
  if (checked.size % 25 === 0) console.log(`Audited ${checked.size}; discovered ${targets.size}`);
}
const byRoute = new Map(results.map(row => [row.route, row]));
for (const row of results) for (const link of row.outgoingLinks || []) byRoute.get(link)?.incomingLinks?.push(row.route);
const brokenLinks = results.filter(row => row.status >= 400 && row.incomingLinks?.length).map(row => ({ route: row.route, status: row.status, from: row.incomingLinks }));
const report = { checkedAt: new Date().toISOString(), origin, scope: 'Public GET-only HTML crawl; private/API/token routes excluded; no search queries or arbitrary pagination generated; HTML fields are not browser or factual certification.',
  capped: checked.size >= 1000, sitemapUrls: sitemapUrls.size, sitemapFailures, total: results.length, brokenLinks, rows: results };
await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ output, total: report.total, sitemapUrls: report.sitemapUrls, sitemapFailures, brokenLinks: brokenLinks.length, pageIssues: results.filter(row => row.issues?.length).length }));
if (sitemapFailures.length || results.some(row => row.status == null)) process.exitCode = 1;
