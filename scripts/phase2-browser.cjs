const fs = require('node:fs');
const { chromium, firefox, webkit } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const Axe = require(process.env.AXE_MODULE || '@axe-core/playwright').default;
const origin = process.env.QUALITY_BASE_URL || 'http://127.0.0.1:3014';
const directory = process.env.QUALITY_REPORT_DIR || 'output/mission95-phase2/browser';
const selectedBrowsers = (process.env.QUALITY_BROWSERS || 'chromium,firefox,webkit').split(',');
const routes = ['/', '/research', '/research/sql-join-aggregation', '/knowledge/sql', '/products/engineering', '/contact', '/search?q=sql', '/blog/microsoft-fabric-real-time-intelligence-guide', '/services/dashboards', '/dashboards/global-sales-intelligence'];
(async () => {
  fs.mkdirSync(directory, { recursive: true });
  const results = [], interactions = [], unavailable = [];
  try {
    for (const [name, engine] of Object.entries({ chromium, firefox, webkit }).filter(([name]) => selectedBrowsers.includes(name))) {
      let browser;
      try { browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { firefoxUserPrefs: { 'browser.installerprefs.firstRun': false } } : {}) }); } catch (error) { unavailable.push({ browser: name, error: error.message }); continue; }
      try {
        const widths = name === 'chromium' ? [320, 375, 390, 768, 1024, 1440, 1920] : [375, 1440];
        for (const width of widths) for (const theme of ['light', 'dark']) {
          const context = await browser.newContext({ viewport: { width, height: 960 }, reducedMotion: 'reduce', ignoreHTTPSErrors: new URL(origin).protocol === 'https:' && ['127.0.0.1', 'localhost'].includes(new URL(origin).hostname) });
          await context.addInitScript(theme => { localStorage.setItem('theme', theme); localStorage.setItem('analytics-consent-v2', 'declined'); }, theme);
          const page = await context.newPage();
          page.setDefaultTimeout(30000);
          for (const route of routes) {
            const errors = []; const listener = error => errors.push(error.message);
            page.on('pageerror', listener);
            try {
              const response = await page.goto(origin + route, { waitUntil: 'networkidle', timeout: 90000 });
              await page.locator('[data-site-header]').waitFor();
              await page.evaluate(() => document.fonts.ready);
              await page.waitForTimeout(180);
              const layout = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length, lang: document.documentElement.lang, frameBorder: getComputedStyle(document.getElementById('main-content')).borderWidth }));
              const accessibility = await new Axe({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
              const violations = accessibility.violations.filter(v => ['serious', 'critical'].includes(v.impact)).map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }));
              results.push({ browser: name, browserVersion: browser.version(), route, width, theme, status: response.status(), layout, errors, violations });
              if (['/', '/research', '/contact'].includes(route) && [375, 768, 1440].includes(width)) await page.screenshot({ path: `${directory}/${name}-${route === '/' ? 'home' : route.slice(1)}-${width}-${theme}.png`, fullPage: true });
              if (route === '/research' && width === 375) {
                await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
                const navigation = page.getByRole('navigation', { name: 'Mobile navigation', exact: true });
                await navigation.locator('a[href="/research"]:not([aria-hidden="true"])').waitFor();
                await page.screenshot({ path: `${directory}/${name}-mobile-menu-${theme}.png` });
                await page.keyboard.press('Escape');
                if (await navigation.isVisible()) throw Error('Escape did not close navigation');
                interactions.push({ browser: name, theme, check: 'mobile navigation, compact labels and Escape', passed: true });
              }
              if (route === '/' && name === 'chromium' && width === 375 && theme === 'light') {
                if (await page.locator('#data-lifecycle').count()) throw Error('Removed lifecycle section still present');
                await page.getByRole('button', { name: 'Load interactive analytics' }).click();
                const dashboard = page.locator('[data-tone]');
                await dashboard.getByText('$460,000', { exact: true }).waitFor();
                await dashboard.locator('details > summary').filter({ hasText: 'Explore & personalize' }).click();
                await dashboard.getByText('View the displayed sample data').click();
                await dashboard.getByRole('button', { name: 'Pipeline', exact: true }).click();
                const counts = await dashboard.locator('tbody tr td:first-of-type').allTextContents();
                if (counts.reduce((sum, value) => sum + Number(value), 0) !== 64) throw Error('Pipeline allocations do not reconcile');
                await dashboard.getByRole('button', { name: 'Reset demonstration', exact: true }).click();
                await dashboard.getByText('$460,000', { exact: true }).waitFor();
                interactions.push({ check: 'lazy analytics, derived totals, table reconciliation and reset', passed: true });
              }
            } catch (error) { results.push({ browser: name, route, width, theme, failure: error.message }); }
            page.off('pageerror', listener);
            fs.writeFileSync(directory + '/progress.json', JSON.stringify({ results, interactions, unavailable }, null, 2));
          }
          await context.close();
        }
      } catch (error) { unavailable.push({ browser: name, error: error.message }); } finally { await browser.close(); }
    }
  } finally {
    const failures = results.filter(r => r.failure || r.status !== 200 || r.layout?.width > r.width + 1 || r.layout?.h1 !== 1 || r.errors?.length || r.violations?.length);
    fs.writeFileSync(directory + '/report.json', JSON.stringify({ checkedAt: new Date().toISOString(), origin, results, interactions, unavailable, failures }, null, 2));
    console.log(JSON.stringify({ views: results.length, failures: failures.length, unavailable }));
    if (failures.length || unavailable.length) process.exitCode = 1;
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
