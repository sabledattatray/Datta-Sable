const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const Axe = require(process.env.AXE_MODULE || '@axe-core/playwright').default;
const origin = process.env.QUALITY_BASE_URL || 'http://127.0.0.1:3000';
const directory = process.env.QUALITY_REPORT_DIR || 'output/mission95-browser';
const routes = ['/', '/research', '/research/weighted-kpi-aggregation', '/labs/weighted-kpi', '/search?q=Fabric', '/trust', '/trust/security', '/trust/accessibility', '/knowledge/sql', '/publications', '/open-source', '/products/engineering'];

(async () => {
  fs.mkdirSync(directory, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.QUALITY_BROWSER_CHANNEL ? { channel: process.env.QUALITY_BROWSER_CHANNEL } : {}) });
  const report = [];
  try {
    for (const width of [360, 1440]) {
      for (const theme of ['light', 'dark']) {
        const context = await browser.newContext({ viewport: { width, height: 960 }, reducedMotion: 'reduce' });
        await context.addInitScript(theme => { localStorage.setItem('theme', theme); localStorage.setItem('analytics-consent-v2', 'declined'); }, theme);
        const page = await context.newPage();
        page.setDefaultTimeout(30000);
        for (const route of routes) {
          const errors = [];
          const listener = error => errors.push(error.message);
          page.on('pageerror', listener);
          const response = await page.goto(origin + route, { waitUntil: 'domcontentloaded', timeout: 120000 });
          await page.locator('[data-site-header]').waitFor();
          await page.evaluate(() => document.fonts.ready);
          // Wait for client handlers before exercising native controls.
          await page.waitForFunction(() => {
            const button = document.querySelector('button[aria-label="Open navigation"]');
            return button && Object.keys(button).some(key => key.startsWith('__reactFiber'));
          });
          if (route === '/labs/weighted-kpi') {
            await page.locator('#completed-0').fill('5');
            await page.waitForFunction(() => document.querySelector('output')?.textContent.includes('13.64%'));
            await page.getByRole('button', { name: 'Reset sample' }).click();
            await page.waitForFunction(() => document.querySelector('output')?.textContent.includes('17.27%'));
            await page.locator('#total-0').fill('0');
            await page.locator('#kpi-error').waitFor();
            await page.getByRole('button', { name: 'Reset sample' }).click();
          }
          if (route === '/' && width === 360) {
            await page.getByRole('button', { name: 'Open navigation' }).click();
            await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Search articles, products and research' }).waitFor();
            await page.keyboard.press('Escape');
          }
          const layout = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length, canonical: document.querySelector('link[rel=canonical]')?.href }));
          const accessibility = await new Axe({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
          const violations = accessibility.violations.filter(v => ['serious', 'critical'].includes(v.impact)).map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) }));
          await page.screenshot({ path: path.join(directory, `${route === '/' ? 'home' : route.split('?')[0].replaceAll('/', '-')}-${width}-${theme}.png`), fullPage: true });
          report.push({ route, width, theme, status: response.status(), layout, errors, violations });
          page.off('pageerror', listener);
          console.log(route, width, theme, response.status());
        }
        await context.close();
      }
    }
    const search = await browser.newPage();
    await search.goto(origin + '/search?q=no-matching-phrase-019248');
    await search.getByText('No matching public content.', { exact: false }).waitFor();
    if (!(await search.locator('meta[name=robots]').getAttribute('content')).includes('noindex')) throw Error('Search must be noindex');
    await search.close();
  } finally {
    await browser.close();
    fs.writeFileSync(path.join(directory, 'report.json'), JSON.stringify({ checkedAt: new Date().toISOString(), origin, results: report }, null, 2));
  }
  const failures = report.filter(r => r.status !== 200 || r.layout.width > r.width + 1 || r.layout.h1 !== 1 || r.errors.length || r.violations.length || r.layout.canonical !== new URL(r.route.split('?')[0], 'https://dattasable.com').href);
  console.log(`${report.length} views; ${failures.length} failed.`);
  if (failures.length || report.length !== routes.length * 4) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
