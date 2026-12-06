import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
const toolRoot = path.resolve('output/mission95-phase2-tools/node_modules');
const { default: lighthouse } = await import(pathToFileURL(path.resolve(process.env.LIGHTHOUSE_MODULE || 'output/mission95-phase2-lighthouse-stable/node_modules/lighthouse/core/index.js')));
const { launch } = await import(pathToFileURL(path.join(toolRoot, 'chrome-launcher/dist/index.js')));
const { chromium } = await import(pathToFileURL(path.join(toolRoot, 'playwright/index.mjs')));
const origin = process.env.QUALITY_BASE_URL || 'http://127.0.0.1:3014';
const directory = 'output/mission95-phase2/lighthouse';
await fs.mkdir(directory, { recursive: true });
const routes = ['/', '/research', '/blog/microsoft-fabric-real-time-intelligence-guide', '/knowledge/sql', '/products/engineering', '/research/sql-join-aggregation', '/services/dashboards', '/search?q=sql', '/dashboards/global-sales-intelligence', '/contact'];
const results = [];
for (let run = 1; run <= 3; run++) {
  for (const route of routes) {
    const chrome = await launch({ chromePath: process.env.LIGHTHOUSE_CHROME_PATH || chromium.executablePath(), port: 9224, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'], logLevel: 'silent' });
    try {
      const result = await lighthouse(origin + route, { port: chrome.port, output: ['json', 'html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], formFactor: 'mobile', screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 1, disabled: false }, throttlingMethod: 'simulate' });
      const slug = (route === '/' ? 'home' : route.split('?')[0].replaceAll('/', '-')) + '-' + run;
      await fs.writeFile(directory + '/' + slug + '.json', result.report[0]);
      await fs.writeFile(directory + '/' + slug + '.html', result.report[1]);
      const lhr = result.lhr, audit = name => lhr.audits[name]?.numericValue;
      const resources = lhr.audits['resource-summary']?.details?.items;
      const settings = lhr.configSettings;
      results.push({ route, run, fetchTime: lhr.fetchTime, lighthouseVersion: lhr.lighthouseVersion, environment: lhr.environment, runtimeError: lhr.runtimeError, resources, settings, scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, value]) => [key, value.score === null ? null : Math.round(value.score * 100)])), lcp: audit('largest-contentful-paint'), cls: audit('cumulative-layout-shift'), tbt: audit('total-blocking-time'), fcp: audit('first-contentful-paint'), transferBytes: audit('total-byte-weight'), mainThreadMs: audit('mainthread-work-breakdown'), failedSeo: Object.values(lhr.audits).filter(a => lhr.categories.seo.auditRefs.some(r => r.id === a.id) && a.score === 0).map(a => ({ id: a.id, title: a.title })) });
      console.log(route, run, results.at(-1).scores);
    } catch (error) { results.push({ route, run, error: error.message }); }
    finally { await chrome.kill(); }
    await fs.writeFile(directory + '/summary.json', JSON.stringify({ origin, node: process.version, platform: os.platform(), cpu: os.cpus()[0]?.model, methodology: 'Three mobile simulated-throttling laboratory runs per route; no field INP claim. Shared workstation, no pristine original-commit comparison.', results }, null, 2));
  }
}
