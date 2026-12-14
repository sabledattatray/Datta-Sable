const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve('output/mission95-phase2-tools/node_modules/playwright'));
const AxeBuilder = require(process.env.AXE_MODULE || path.resolve('output/mission95-phase2-tools/node_modules/@axe-core/playwright')).default;
const origin = process.env.ADSENSE_BROWSER_ORIGIN || 'http://localhost:3012';
const routes = process.env.ADSENSE_BROWSER_ROUTES?.split(',') || ['/tools/open-mis', '/portfolio', '/editorial-policy'];
const reviewed = JSON.parse(fs.readFileSync('docs/audits/adsense/02-reviewed-revisions.json', 'utf8')).articles;
const reportFile = process.env.ADSENSE_BROWSER_REPORT || 'output/adsense-browser.json';
if (!/^http:\/\/(?:localhost:3012|127\.0\.0\.1:3013)$/.test(origin)) throw Error('Local verification only');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];
  try {
    for (const width of [360, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 960 }, reducedMotion: 'reduce' });
      await context.addInitScript(() => localStorage.setItem('analytics-consent-v2', 'declined'));
      const page = await context.newPage();
      const adRequests = [];
      await page.route('**/*googlesyndication*', request => { adRequests.push(request.request().url()); return request.abort(); });
      const errors = [];
      page.on('pageerror', error => errors.push(error.stack || error.message));
      for (const route of routes) {
        const before = errors.length;
        const response = await page.goto(origin + route, { waitUntil: 'domcontentloaded', timeout: 120000 });
        await page.locator('h1').first().waitFor({ timeout: 90000 });
        await page.evaluate(() => document.fonts.ready);
        if (route === '/tools/open-mis') {
          await page.waitForFunction(() => {
            const button = document.querySelector('[aria-label="Reporting scenario"] button');
            return button && Object.keys(button).some(key => key.startsWith('__reactProps'));
          }, undefined, { timeout: 90000 });
          await page.getByRole('button', { name: 'HR Headcount & Payroll MIS', exact: true }).click();
          await page.getByRole('heading', { name: 'HR Headcount & Payroll MIS', exact: true }).waitFor();
          if (await page.getByRole('button', { name: 'HR Headcount & Payroll MIS', exact: true }).getAttribute('aria-pressed') !== 'true') throw Error('Scenario selection does not update');
        }
        const article = reviewed.find(article => route === '/blog/' + article.slug);
        if (article) {
          await page.getByRole('heading', { name: article.title, exact: true }).waitFor({ timeout: 90000 });
          const robots = await page.locator('meta[name="robots"]').getAttribute('content');
          if (/noindex/i.test(robots || '')) throw Error('Reviewed article lost existing indexability: ' + route);
          if (await page.locator('link[rel="canonical"]').getAttribute('href') !== 'https://dattasable.com' + route) throw Error('Reviewed article canonical mismatch');
        }
        if (route === '/privacy') {
          const text = await page.locator('main').innerText();
          if (!text.includes('Hostinger (application hosting)') || !text.includes('has applied to use')) throw Error('Privacy correction not rendered');
        }
        const layout = await page.evaluate(() => ({ h1: document.querySelectorAll('h1').length, width: innerWidth, scrollWidth: document.documentElement.scrollWidth, font: getComputedStyle(document.body).fontFamily }));
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        const row = { route, width, status: response.status(), ...layout, pageErrors: errors.slice(before), advertisingRequests: adRequests.length, violations: axe.violations.map(issue => ({ id: issue.id, impact: issue.impact, nodes: issue.nodes.map(node => ({ target: node.target, summary: node.failureSummary })) })) };
        results.push(row);
        if (route === '/tools/open-mis') await page.screenshot({ path: `output/adsense-openmis-${width}.png`, fullPage: true });
        console.log(JSON.stringify({ route, width, status: row.status, h1: row.h1, overflow: row.scrollWidth > row.width, violations: row.violations.map(issue => issue.id) }));
      }
      await context.close();
    }
  } finally { await browser.close(); }
  fs.writeFileSync(reportFile, JSON.stringify({ checkedAt: new Date().toISOString(), origin, scope: 'Local Chromium, two viewport sizes, scenario interaction and axe WCAG A/AA scan. Not a manual assistive-technology or field-performance certification.', results }, null, 2));
  if (results.some(row => row.status !== 200 || row.h1 !== 1 || row.scrollWidth > row.width || row.violations.length || row.pageErrors.length || row.advertisingRequests)) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
