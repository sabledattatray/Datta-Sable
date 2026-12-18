import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const exports = {};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/article-publication-date.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports, Date });
test('publication metadata preserves known dates and omits unknown or impossible dates', () => {
  for (const value of [undefined, null, '', 'not a date', '2026-02-31', '2026-13-01', 0, {}]) assert.equal(exports.knownPublicationDate(value), undefined);
  assert.equal(exports.knownPublicationDate('2026-12-01'), '2026-12-01T00:00:00.000Z');
  assert.equal(exports.knownPublicationDate('May 03, 2026'), '2026-05-03T00:00:00.000Z');
  const route = fs.readFileSync('app/blog/[slug]/page.tsx', 'utf8');
  assert.match(route, /const publishDate = knownPublicationDate\(post.date\)/);
  assert.doesNotMatch(route, /publishDate\s*=\s*new Date\(\)|publishDate\s*=.*createdAt/);
  const article = fs.readFileSync('components/BlogPostContent.tsx', 'utf8');
  assert.doesNotMatch(article, /fallbackDate|parseSafeDate/);
  assert.match(article, /"datePublished": knownPublicationDate\(post.date\)/);
  assert.doesNotMatch(article, /"duration": "PT5M"|"userInteractionCount": 1250|"uploadDate": knownPublicationDate\(post.date\)/);
});
