import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { getPathMatch } = require('next/dist/shared/lib/router/utils/path-match');
const { NextRequest } = require('next/server');
function load(file, environment, overrides = {}) {
  const fixtureModule = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(source, { module: fixtureModule, exports: fixtureModule.exports, require, URL, Headers, Buffer,
    process: { env: { NODE_ENV: environment, ...overrides } } });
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

test('private pages retain no-store and noindex for ordinary and Markdown requests', async () => {
  const middleware = load('middleware.ts', 'production').middleware;
  const config = load('next.config.ts', 'production').default;
  const rules = (await config.headers()).filter(rule => rule.headers.some(header => header.key === 'X-LiteSpeed-Cache-Control'));
  for (const route of ['/admin','/admin/resumes','/account','/account/orders','/checkout','/sign-in','/sign-up','/ebooks/library','/ebooks/access?token=private','/ebooks/download/private-token','/ebooks/order/private-token','/ebooks/checkout']) {
    for (const accept of ['text/html','text/markdown']) {
      const request = new NextRequest('https://example.test'+route,{headers:{accept}});
      const response=middleware(request);
      assert.equal(response.headers.get('cache-control'),'private, no-store',route);
      assert.equal(response.headers.get('x-litespeed-cache-control'),null,route);
      assert.match(response.headers.get('x-robots-tag'),/noindex/,route);
      assert.equal(response.headers.get('x-middleware-rewrite'),null,route);
      assert.equal(rules.some(rule=>getPathMatch(rule.source)(request.nextUrl.pathname)),false,route);
    }
  }
  assert.match(middleware(new NextRequest('https://example.test/blog')).headers.get('cache-control'),/^public,/);
  assert.match(middleware(new NextRequest('https://example.test/blog',{headers:{accept:'text/markdown'}})).headers.get('x-middleware-rewrite'),/api\/markdown/);
});

test('portable local builds preserve standalone deployments and reject misspelled output modes', () => {
  assert.equal(load('next.config.ts','production').default.output,'standalone');
  assert.equal(load('next.config.ts','production',{NEXT_BUILD_OUTPUT:'server'}).default.output,undefined);
  assert.throws(()=>load('next.config.ts','production',{NEXT_BUILD_OUTPUT:'standalnoe'}),/NEXT_BUILD_OUTPUT/);
});
