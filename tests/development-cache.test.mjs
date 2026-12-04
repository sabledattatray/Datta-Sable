import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { getPathMatch } = require('next/dist/shared/lib/router/utils/path-match');
const { NextRequest } = require('next/server');
function load(file, environment) {
  const fixtureModule = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(source, { module: fixtureModule, exports: fixtureModule.exports, require, URL, Headers, Buffer,
    process: { env: { NODE_ENV: environment } } });
  return fixtureModule.exports;
}

test('development page and script requests never receive public shared-cache headers', async () => {
  const config = load('next.config.ts', 'development').default;
  const rules = await config.headers();
  for (const path of ['/blog', '/_next/static/chunks/app/blog/[slug]/page.js', '/__dev-assets/_next/static/chunks/app/blog/[slug]/page.js']) {
    const cacheHeaders = rules.filter(rule => getPathMatch(rule.source)(path))
      .flatMap(rule => rule.headers).filter(header => /cache-control/i.test(header.key));
    assert.equal(cacheHeaders.length, 0, path);
  }
  const middleware = load('middleware.ts', 'development').middleware;
  assert.equal(middleware(new NextRequest('http://localhost:3000/blog')).headers.get('cache-control'), null);
});

test('production page caching excludes Next.js scripts and private routes', async () => {
  const config = load('next.config.ts', 'production').default;
  assert.equal(config.assetPrefix, undefined);
  const rules = (await config.headers()).filter(rule => rule.headers.some(header => header.key === 'X-LiteSpeed-Cache-Control'));
  assert.ok(rules.some(rule => getPathMatch(rule.source)('/blog')));
  for (const path of ['/_next/static/chunks/app/blog/[slug]/page.js', '/api/admin/blog', '/admin/blog', '/account', '/ebooks/library']) {
    assert.equal(rules.some(rule => getPathMatch(rule.source)(path)), false, path);
  }
});
