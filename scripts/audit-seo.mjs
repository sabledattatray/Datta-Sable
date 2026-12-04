import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';

const base = process.argv[2] || 'http://127.0.0.1:3001';
const output = process.argv[3] || 'output/consulting-redesign/seo-audit.json';
const origin = 'https://dattasable.com';
const headers = { 'user-agent': 'DattaSableSEOAudit/1.0', accept: 'text/html' };
async function request(route) {
  const response = await fetch(new URL(route, base), { headers, redirect: 'manual', signal: AbortSignal.timeout(60000) });
  return { response, body: await response.text() };
}
const sitemap = await request('/sitemap.xml');
if (sitemap.response.status !== 200) throw new Error(`Sitemap returned ${sitemap.response.status}`);
const xml = load(sitemap.body, { xmlMode: true });
const canonicalUrls = xml('url > loc').map((_, el) => xml(el).text()).get();
const routes = [...new Set([...canonicalUrls.map(url => new URL(url).pathname), '/pricing', '/faq', '/portfolio', '/contact'])];
const results = [];
let cursor = 0;
async function worker() {
  while (cursor < routes.length) {
    const route = routes[cursor++];
    try {
      const { response, body } = await request(route);
      const $ = load(body);
      // React streaming can place server-rendered content inside templates.
      $('template').each((_, el) => { $(el).replaceWith($(el).html() || ''); });
      const canonical = $('link[rel="canonical"]').attr('href') || '';
      const robots = `${$('meta[name="robots"]').attr('content') || ''} ${response.headers.get('x-robots-tag') || ''}`;
      const title = $('title').text();
      const description = $('meta[name="description"]').attr('content') || '';
      const ogUrl = $('meta[property="og:url"]').attr('content');
      const issues = [];
      if (response.status !== 200) issues.push(`HTTP ${response.status}`);
      if (!title) issues.push('Missing title');
      if ((title.match(/Datta Sable/g) || []).length > 1) issues.push('Repeated brand in title');
      if (!description) issues.push('Missing description');
      if (canonical !== origin + (route === '/' ? '' : route)) issues.push(`Canonical mismatch: ${canonical}`);
      if (/noindex/i.test(robots)) issues.push('Sitemap URL is noindex');
      if (ogUrl !== canonical) issues.push(`Open Graph URL mismatch: ${ogUrl}`);
      const invalidSchema = [];
      $('script[type="application/ld+json"]').each((_, el) => { try { JSON.parse($(el).text()); } catch { invalidSchema.push('Invalid JSON-LD'); } });
      issues.push(...invalidSchema);
      const missingAlt = $('img:not([alt])').length;
      if (missingAlt) issues.push(`${missingAlt} images missing alt attribute`);
      const h1 = $('h1').filter((_, el) => !$(el).parents('[hidden],template').length).length;
      results.push({ route, status: response.status, title, description, canonical, ogUrl, robots: robots.trim(), h1, issues });
    } catch (error) { results.push({ route, issues: [error.message] }); }
    if (results.length % 25 === 0) console.log(`Checked ${results.length}/${routes.length}`);
  }
}
await Promise.all(Array.from({ length: 3 }, worker));
results.sort((a, b) => a.route.localeCompare(b.route));
const report = { checkedAt: new Date().toISOString(), base, sitemapUrls: canonicalUrls.length, checked: results.length, issues: results.filter(row => row.issues.length), headingReview: results.filter(row => row.h1 !== 1), results };
await fs.mkdir(path.dirname(output), { recursive: true });
await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ checked: report.checked, issues: report.issues, headingReview: report.headingReview.map(row => ({ route: row.route, h1: row.h1 })) }, null, 2));
process.exitCode = report.issues.length ? 1 : 0;
