const fs = require('node:fs');
const path = require('node:path');

const checkPlanning = require('./check-planning.cjs');
const checkExecutiveDashboard = require('./check-executive-dashboard.cjs');
const checkActionContrast = require('./check-action-contrast.cjs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const AxeBuilder = require(process.env.AXE_MODULE || '@axe-core/playwright').default;
const origin = process.env.QUALITY_BASE_URL || 'http://127.0.0.1:3000';
const directory = process.env.QUALITY_REPORT_DIR || 'output/quality-browser';
const routes = process.env.QUALITY_ROUTES ? process.env.QUALITY_ROUTES.split(',') : ['/', '/solutions', '/project-planner', '/services/dashboards', '/services/fabric-architecture', '/services/automation', '/services/web-solutions', '/tools/bi-roi-calculator', '/contact', '/blog', '/dashboards', '/portfolio', '/portfolio/quick-world-logistics', '/blog/microsoft-fabric-real-time-intelligence-guide'];

(async () => {
  fs.mkdirSync(directory, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.QUALITY_BROWSER_CHANNEL ? { channel: process.env.QUALITY_BROWSER_CHANNEL } : {}) });
  const results = [];
  try {
    for (const width of [360, 768, 1440]) {
      for (const theme of ['light', 'dark']) {
        const context = await browser.newContext({ viewport: { width, height: 960 }, reducedMotion: 'reduce' });
        await context.addInitScript(({ theme }) => { localStorage.setItem('theme', theme); localStorage.setItem('analytics-consent-v2', 'declined'); }, { theme });
        await context.addInitScript(() => {
          window.__qualityVitals = { cls: 0, lcp: null };
          new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__qualityVitals.cls += entry.value; }).observe({ type: 'layout-shift', buffered: true });
          new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__qualityVitals.lcp = entry.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
        });
        const page = await context.newPage();
        page.setDefaultNavigationTimeout(90000);
        page.setDefaultTimeout(90000);
        for (const route of routes) {
          const errors = [];
          const listener = error => errors.push(error.message);
          page.on('pageerror', listener);
          const response = await page.goto(origin + route, { waitUntil: 'domcontentloaded', timeout: 90000 });
          await page.locator('[data-site-header]').waitFor();
          await page.evaluate(() => document.fonts.ready);
          // Wait for the client handler before exercising the first keyboard action.
          await page.waitForFunction(() => { const link = document.querySelector('.site-skip-link'); const marker = document.querySelector('[data-site-content-start]'); return link && marker && Object.keys(link).some(key => key.startsWith('__reactProps')) && Object.keys(marker).some(key => key.startsWith('__reactFiber')); });
          // The first keyboard action must bypass the shared navigation.
          await page.keyboard.press('Tab');
          await page.getByRole('link', { name: 'Skip to content', exact: true }).press('Enter');
          if (!await page.evaluate(() => document.activeElement?.hasAttribute('data-site-content-start'))) throw Error('Skip link did not focus page content: ' + JSON.stringify(await page.evaluate(() => ({ active: document.activeElement?.tagName, id: document.activeElement?.id, markers: document.querySelectorAll('[data-site-content-start]').length }))));
          await page.waitForTimeout(700);
          await checkActionContrast(page);
          const layout = await page.evaluate(() => ({ viewport: innerWidth, width: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length, title: document.title }));
          const performance = await page.evaluate(() => ({ ...window.__qualityVitals, transferBytes: performance.getEntriesByType('resource').reduce((sum, entry) => sum + entry.transferSize, 0), ttfb: performance.getEntriesByType('navigation')[0]?.responseStart }));
          const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
          const violations = axe.violations.filter(item => ['critical', 'serious'].includes(item.impact)).map(item => ({ id: item.id, impact: item.impact, help: item.help, nodes: item.nodes.map(node => ({ target: node.target, summary: node.failureSummary })) }));
          const name = `${route.replace(/[^a-z0-9]+/gi, '-') || 'home'}-${width}-${theme}`;
          await page.screenshot({ path: path.join(directory, name + '.png') });
          if (route === '/' && await page.locator('#data-lifecycle').count()) throw Error('The removed homepage lifecycle section must not render.');
          if (route === '/project-planner') await checkPlanning(page, origin);
          if (route === '/dashboards') await checkExecutiveDashboard(page, width);
          results.push({ route, width, theme, status: response.status(), layout, performance, errors, violations });
          fs.writeFileSync(path.join(directory, 'report.json'), JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2));
          page.off('pageerror', listener);
          console.log(`${width} ${theme} ${route}: ${response.status()}, overflow=${layout.width - width}, accessibility=${violations.length}`);
        }
        if (width === 360) {
          await page.goto(origin + '/contact', { waitUntil: 'domcontentloaded' });
          await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
          await page.getByRole('dialog').waitFor();
          await page.keyboard.press('Escape');
          await page.getByRole('button', { name: 'Open navigation', exact: true }).waitFor({ state: 'visible' });
          let submissions = 0;
          await page.route('**/api/contact', route => {
            submissions++;
            return route.fulfill({ status: submissions === 1 ? 503 : 200, contentType: 'application/json', body: JSON.stringify(submissions === 1 ? { message: 'Temporary failure. Please try again.' } : { success: true }) });
          });
          await page.locator('#contact-name').fill('Browser test');
          await page.locator('#contact-email').fill('browser@example.test');
          await page.locator('#contact-subject').selectOption('Website Development');
          await page.locator('#contact-message').fill('A fixture inquiry intercepted by the browser test.');
          await page.getByRole('button', { name: 'Send message', exact: true }).click();
          await page.getByRole('alert').filter({ hasText: 'Let’s try that again.' }).waitFor();
          if (await page.locator('#contact-message').inputValue() !== 'A fixture inquiry intercepted by the browser test.') throw Error('Failed inquiry lost its content');
          await page.getByRole('button', { name: 'Send message', exact: true }).click();
          await page.getByRole('status').filter({ hasText: 'Your message is in.' }).waitFor();
          if (submissions !== 2) throw Error('Unexpected inquiry request count');
          await page.unroute('**/api/contact');
        }
        const articleResponse = await page.goto(origin + '/blog/microsoft-fabric-real-time-intelligence-guide', { waitUntil: 'domcontentloaded' });
        if (articleResponse.status() !== 200) throw Error('Article recovery check returned HTTP ' + articleResponse.status());
        await page.locator('[data-site-header]').waitFor();
        await page.locator('[aria-label="Article table of contents"]').waitFor({ state: 'attached' });
        await page.evaluate(() => scrollTo(0, 1200));
        await page.waitForTimeout(200);
        const spacing = await page.evaluate(() => {
          const header = document.querySelector('[data-site-header]').getBoundingClientRect();
          const toc = document.querySelector('[aria-label="Article table of contents"]').getBoundingClientRect();
          const announcement = document.querySelector('[data-announcement-bar]')?.getBoundingClientRect();
          return { gap: toc.top - header.bottom, announcementBottom: announcement?.bottom ?? 0 };
        });
        if (spacing.gap < 14 || spacing.announcementBottom > 0) throw Error(`Sticky header spacing regressed: ${JSON.stringify(spacing)}`);
        await context.close();
      }
    }
  } finally { await browser.close(); }
  const failures = results.filter(row => row.status !== 200 || row.layout.width > row.width + 1 || row.layout.h1 !== 1 || row.errors.length || row.violations.length || (process.env.QUALITY_PERFORMANCE_BUDGETS === 'true' && row.performance.cls > 0.1));
  fs.writeFileSync(path.join(directory, 'report.json'), JSON.stringify({ generatedAt: new Date().toISOString(), results, failures: failures.length }, null, 2));
  if (failures.length) { console.error(`${failures.length} route/view combinations need attention.`); process.exitCode = 1; }
})().catch(error => { console.error(error); process.exitCode = 1; });
