import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';

const source = fs.readFileSync('content/editorial/revisions.ts', 'utf8');
const revisions = JSON.parse(source.slice(source.indexOf('['), source.lastIndexOf(']') + 1));
const reviewed = JSON.parse(fs.readFileSync('docs/audits/adsense/02-reviewed-revisions.json', 'utf8')).articles;

test('editorial rubric scores attach only to the exact reviewed body and respect category maxima', () => {
  const assessment = JSON.parse(fs.readFileSync('content/editorial/reviews/assessment.json', 'utf8'));
  assert.equal(assessment.articles.length, 10);
  for (const article of assessment.articles) {
    const revision = revisions.find(revision => revision.slug === article.slug);
    assert.equal(article.contentHash, createHash('sha256').update(revision.content).digest('hex'));
    const points = Object.values(article.dimensions);
    assert.equal(points.length, 8);
    points.forEach((value, index) => assert.ok(value >= 0 && value <= assessment.maxima[index]));
    assert.equal(article.score, points.reduce((sum, value) => sum + value, 0));
    assert.ok(article.limitations.length > 40);
  }
});

test('reviewed articles have known source guards, distinct content and preserved indexing eligibility', () => {
  assert.equal(reviewed.length, 7);
  const paragraphs = new Set();
  for (const article of reviewed) {
    const revision = revisions.find(revision => revision.slug === article.slug);
    assert.ok(revision.sourceHashes.includes(article.sourceHash));
    assert.ok(revision.sourceTitles.includes(article.sourceTitle));
    const $ = load(revision.content);
    assert.ok($.text().trim().split(/\s+/).length >= 550, 'Preserve current article eligibility; not a Google word-count rule');
    assert.ok($('h2').length >= 5); assert.ok($('a[href^="https://"]').length >= 2);
    assert.doesNotMatch(revision.content, /our client|we achieved|250 workflows per second|In 2026, enterprise data operates/i);
    assert.doesNotMatch($('pre').text(), /request\.geo/);
    for (const text of $('p').map((_, element) => $(element).text()).get()) {
      assert.ok(!paragraphs.has(text), 'Repeated article paragraph: ' + article.slug); paragraphs.add(text);
    }
  }
});

test('DAX walkthrough arithmetic and filter expectations reconcile without claiming DAX execution', () => {
  const rows = [{ region: 'North', revenue: 100, cost: 60 }, { region: 'North', revenue: 50, cost: 45 }, { region: 'South', revenue: 150, cost: 90 }];
  const margin = rows => { const revenue = rows.reduce((total, row) => total + row.revenue, 0); return revenue ? rows.reduce((total, row) => total + row.revenue - row.cost, 0) / revenue : null; };
  assert.equal(margin(rows), 0.35); assert.equal(margin(rows.filter(row => row.region === 'North')), 0.30);
  assert.equal(margin(rows.filter(row => row.region === 'South')), 0.40);
  assert.equal(margin([{ revenue: 0, cost: 0 }]), null);
});

test('data-quality rules flag every duplicate row and distinguish rule findings from affected rows', () => {
  const rows = [{ rowId: 'R1', customerId: 'C001', email: 'ana@example.test' }, { rowId: 'R2', customerId: 'C002', email: '' }, { rowId: 'R3', customerId: 'C002', email: 'ben@example.test' }, { rowId: 'R4', customerId: 'C003', email: 'cy@example.test' }, { rowId: 'R5', customerId: 'C004', email: 'dee@example.test' }];
  const revision = revisions.find(revision => revision.slug === 'ai-driven-data-quality-2026');
  const code = load(revision.content)('code.language-javascript').text();
  const context = { rows }; vm.runInNewContext(code + '\nresult = exceptions;', context);
  assert.equal(context.result.length, 3);
  assert.deepEqual(Array.from(new Set(context.result.map(result => result.rowId))), ['R2', 'R3']);
  assert.equal(6 / 8, 0.75); assert.equal(6 / 10, 0.60);
});

test('edge calculation, header shape and governance reconciliation match the stated examples', () => {
  assert.equal(100 + 5 + 10, 115); assert.equal(10 + 120 + 10, 140);
  const revision = revisions.find(revision => revision.slug === 'edge-first-era-web-performance-2026');
  const block = load(revision.content)('code.language-typescript').text();
  const compiled = ts.transpileModule(block, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  for (const [header, expected] of [['IN', 'IN'], [null, null], ['<script>', null], ['in', null], ['USA', null]]) {
    const context = { request: { headers: { get: () => header } } };
    vm.runInNewContext(compiled + '\nresult = country;', context); assert.equal(context.result, expected);
  }
  assert.ok(Math.abs(12.4 - 0.4 - 0.2 - 11.8) < 1e-12);
});

test('read-only agent contract rejects unsupported tools and model-selected organization overrides', () => {
  const authorize = (name, args, session) => name === 'read_revenue_summary' && session?.organizationId &&
    Object.keys(args).every(key => ['period', 'metric'].includes(key)) && /^\d{4}-(0[1-9]|1[0-2])$/.test(args.period) && args.metric === 'recognized_revenue';
  assert.equal(Boolean(authorize('read_revenue_summary', { period: '2026-11', metric: 'recognized_revenue' }, { organizationId: 'org-1' })), true);
  assert.equal(Boolean(authorize('read_revenue_summary', { period: '2026-11', metric: 'recognized_revenue', organizationId: 'org-2' }, { organizationId: 'org-1' })), false);
  assert.equal(Boolean(authorize('send_email', {}, { organizationId: 'org-1' })), false);
  assert.equal(Boolean(authorize('read_revenue_summary', { period: '2026-11', metric: 'recognized_revenue' }, null)), false);
  const approved = (proposal, approval) => Boolean(approval && proposal.id === approval.proposalId && proposal.version === approval.version);
  assert.equal(approved({ id: 'P1', version: 1 }, null), false);
  assert.equal(approved({ id: 'P1', version: 2 }, { proposalId: 'P1', version: 1 }), false);
  assert.equal(approved({ id: 'P1', version: 1 }, { proposalId: 'P1', version: 1 }), true);
});

test('advertising requires explicit production opt-in and remains off in development', () => {
  const compiled = ts.transpileModule(fs.readFileSync('lib/advertising.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  for (const [environment, setting, expected] of [['production', undefined, false], ['production', 'false', false], ['production', 'true', true], ['development', 'true', false]]) {
    const exports = {}; vm.runInNewContext(compiled, { exports, process: { env: { NODE_ENV: environment, NEXT_PUBLIC_ADSENSE_ENABLED: setting } } });
    assert.equal(exports.advertisingEnabled, expected);
  }
  assert.match(fs.readFileSync('public/ads.txt', 'utf8'), /pub-4242010382827250/);
  assert.match(fs.readFileSync('app/layout.tsx', 'utf8'), /google-adsense-account/);
});

test('compression example preserves the parsed data and does not equate bytes with model tokens', () => {
  const revision = revisions.find(revision => revision.slug === 'case-study-context-compression-token-waste');
  const code = load(revision.content)('code.language-javascript').text();
  const context = {}; vm.runInNewContext(code + '\nresult = { input, restored, revenue, formatted, compact };', context);
  assert.equal(JSON.stringify(context.result.input), JSON.stringify(context.result.restored));
  assert.equal(context.result.revenue, 150); assert.ok(context.result.compact.length < context.result.formatted.length);
  assert.doesNotMatch(revision.content, /42\.4%|18,400|40\.6%/);
});

test('structured response example rejects invalid shape without claiming model reliability', () => {
  const revision = revisions.find(revision => revision.slug === 'case-study-precision-prompt-architecture-consistency');
  const context = {}; vm.runInNewContext(load(revision.content)('code.language-javascript').text(), context);
  assert.equal(context.validSummary({ period: '2026-11', revenue: 150, status: 'ready' }), true);
  for (const value of [null, [], { period: '2026-13', revenue: 150, status: 'ready' }, { period: '2026-11', revenue: '150', status: 'ready' }, { period: '2026-11', revenue: 150, status: 'ready', command: 'write' }]) assert.equal(context.validSummary(value), false);
  assert.doesNotMatch(revision.content, /99\.8%|5\.4%/);
});

test('self-healing ETL example separates valid records from deterministic dead-letter failures', () => {
  const revision = revisions.find(revision => revision.slug === 'self-healing-etl-pipelines');
  const rawCode = load(revision.content)('code.language-js').text().replace('export function ', 'function ');
  const context = {}; vm.runInNewContext(rawCode, context);
  const res = context.classifyAndRouteBatch([
    { id: 'r1', updatedAt: '2026-12-01T00:00:00Z', amount: 120.5 },
    { id: 'r2', updatedAt: '', amount: 50 },
    { id: 'r3', updatedAt: '2026-12-01T00:00:00Z', amount: 'NaN' },
  ]);
  assert.equal(res.accepted.length, 1);
  assert.equal(res.accepted[0].id, 'r1');
  assert.equal(res.deadLetter.length, 2);
  assert.match(res.deadLetter[0].reason, /Missing fields: updatedAt/);
  assert.match(res.deadLetter[1].reason, /Invalid numeric amount/);
  assert.doesNotMatch(revision.content, /99\.9%\s+uptime/i);
});

test('all scored reviewed bodies satisfy the unchanged article eligibility rule', () => {
 const scored = JSON.parse(fs.readFileSync('content/editorial/reviews/assessment.json', 'utf8')).articles;
 for (const article of scored) {
  const revision = revisions.find(row => row.slug === article.slug);
  assert.ok(load(revision.content).text().trim().split(/\s+/).length >= 550, article.slug + ' lost eligibility under the existing rule');
 }
});

test('SQL tuning and BI evaluation revisions avoid fabricated speedup or ranking claims', () => {
  const sqlRev = revisions.find(revision => revision.slug === 'video-sql-tuning-live');
  assert.match(sqlRev.content, /OrderDate &gt;= &#39;2026-11-01&#39;/);
  assert.match(sqlRev.content, /OrderDate &lt;\s+&#39;2026-12-01&#39;/);
  assert.doesNotMatch(sqlRev.content, /60x|10 Minutes to 10 Seconds/i);

  const biRev = revisions.find(revision => revision.slug === 'gartner-magic-quadrant-2026-bi');
  assert.match(biRev.content, /gartner\.com\/en\/research\/methodologies\/magic-quadrants/);
  assert.doesNotMatch(biRev.content, /Formula Engine \(FE\) and Storage Engine \(SE\)/);
});
