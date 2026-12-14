import fs from 'node:fs';
const directory = 'docs/audits/adsense';
const inventory = JSON.parse(fs.readFileSync(`${directory}/01-url-inventory.json`, 'utf8'));
const production = JSON.parse(fs.readFileSync(`${directory}/01-production-inventory.json`, 'utf8'));
const rows = new Map(inventory.rows.map(row => [row.route, row]));
for (const observed of production.rows) {
  const inferred = rows.get(observed.route) || { route: observed.route, pageType: 'production-discovered', completeness: 'MANUAL_REVIEW', duplicateIndicators: [], placeholderIndicators: [] };
  rows.set(observed.route, { ...inferred, url: observed.url, language: observed.language,
    httpStatus: observed.status, robots: observed.robots, canonical: observed.canonical,
    sitemapInclusion: observed.sitemapInclusion, title: observed.title, description: observed.description,
    h1: observed.h1, mainContentWords: observed.mainContentWords,
    incomingLinks: observed.incomingLinks, outgoingLinks: observed.outgoingLinks,
    publicationDate: observed.publicationDate, modificationDate: observed.modificationDate, author: observed.author,
    indexability: observed.indexability, classification: observed.classification,
    verification: observed.verification, observedAt: production.checkedAt,
    evidence: observed.evidence, renderedIssues: observed.issues, destination: observed.redirect || inferred.destination,
    recommendedAction: observed.status === 404 ? 'Missing route; no incoming broken links observed, preserve 404 unless a relevant replacement is established' :
      observed.status >= 300 && observed.status < 400 ? 'Verify relevant destination; preserve configured redirect' :
      observed.issues?.length ? 'Verify browser DOM before acting on raw HTML warnings' : 'Complete editorial assessment; HTTP success does not certify content quality',
  });
}
const records = [...rows.values()].sort((a,b) => a.route.localeCompare(b.route));
const keys = [...new Set(records.flatMap(Object.keys))];
const cell = value => '"' + (value == null ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value)).replaceAll('"', '""') + '"';
fs.writeFileSync(`${directory}/01-url-inventory.json`, JSON.stringify({ generatedAt: new Date().toISOString(), scope: 'Merged source inference and dated production observations. Dynamic templates are unresolved route families. Crawl does not cover authenticated routes, arbitrary queries or factual content quality.', productionObservedAt: production.checkedAt, rows: records }, null, 2) + '\n');
fs.writeFileSync(`${directory}/01-url-inventory.csv`, [keys.map(cell).join(','), ...records.map(row => keys.map(key => cell(row[key])).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ totalRecords: records.length, productionVerified: records.filter(row => row.verification === 'production-verified').length, inferredOrTemplates: records.filter(row => row.verification !== 'production-verified').length }));
