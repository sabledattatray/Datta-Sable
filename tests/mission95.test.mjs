import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
function load(file, stubs = {}) {
  const mod = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { module: mod, exports: mod.exports, URL, require: id => { if (id in stubs) return stubs[id]; throw Error(id); } });
  return mod.exports;
}
const { calculateKpi, sampleKpiGroups } = load('lib/weighted-kpi.ts');
test('KPI investigation reproduces the disclosed unequal-denominator result', () => {
  const result = calculateKpi(sampleKpiGroups);
  assert.equal(result.completed, 19); assert.equal(result.total, 110);
  assert.equal((100 * result.weightedRate).toFixed(2), '17.27'); assert.equal(result.meanGroupRate, .5);
});
test('equal denominators agree, and splitting a population preserves overall rate', () => {
  const a = calculateKpi([{ completed: 2, total: 10 }, { completed: 8, total: 10 }]);
  assert.equal(a.weightedRate, a.meanGroupRate);
  const b = calculateKpi([{ completed: 1, total: 5 }, { completed: 1, total: 5 }, { completed: 8, total: 10 }]);
  assert.equal(a.weightedRate, b.weightedRate);
});
test('invalid, missing and unsafe KPI counts fail explicitly', () => {
  for (const groups of [[], [{ completed: 0, total: 0 }], [{ completed: -1, total: 10 }], [{ completed: 11, total: 10 }], [{ completed: .5, total: 10 }], [{ completed: NaN, total: 10 }], [{ completed: 1, total: Infinity }], [{ completed: 1, total: Number.MAX_SAFE_INTEGER }, { completed: 1, total: 1 }]]) assert.throws(() => calculateKpi(groups));
  assert.equal(calculateKpi([{ completed: 0, total: 1 }]).weightedRate, 0);
});
const { searchDocuments } = load('lib/engineering-discovery.ts');
test('search ranks title matches and applies conjunctive terms, type and topic filters', () => {
  const docs = [{ title: 'SQL guide', description: 'joins', href: '/blog/sql', type: 'Article', topic: 'SQL' }, { title: 'Data guide', description: 'SQL joins', href: '/research/sql', type: 'Research', topic: 'SQL' }];
  assert.equal(searchDocuments(docs, 'sql joins')[0].href, '/blog/sql');
  assert.equal(searchDocuments(docs, 'SQL', 'Research', 'SQL')[0].href, '/research/sql');
  assert.equal(searchDocuments(docs, 'missing').length, 0);
  assert.equal(searchDocuments([{ ...docs[0], content: 'denominator reliability' }], 'denominator')[0].href, '/blog/sql');
  assert.equal(searchDocuments(docs, '<script>alert(1)</script>').length, 0);
});
test('search excludes sensitive routes and external destinations', () => {
  const docs = ['/admin/users', '/api/posts', '/account', '/checkout/success', '/sign-in', '/preview', '/ebooks/library', '/ebooks/download/token', '//external.test', 'https://external.test', '/blog/public'].map(href => ({ title: 'Example', description: '', href, type: 'Article', topic: 'SQL' }));
  assert.equal(searchDocuments(docs, '').length, 1);
  assert.equal(searchDocuments(docs, '')[0].href, '/blog/public');
});
test('legacy upload reports unavailable without reading or accepting a file', async () => {
  const { POST } = load('app/api/upload/route.ts', { 'next/server': { NextResponse: { json: (body, init) => ({ body, ...init }) } } });
  const response = await POST({ formData() { throw Error('Body must not be read'); } });
  assert.equal(response.status, 503); assert.equal(response.body.code, 'UPLOAD_UNAVAILABLE');
  assert.equal(response.headers['Cache-Control'], 'no-store');
});
