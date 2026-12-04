import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file, dependencies, globals = {}) {
  const fixture = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { module: fixture, exports: fixture.exports, require: name => {
    if (!(name in dependencies)) throw new Error('Unexpected import: ' + name);
    return dependencies[name];
  }, console, Date, setTimeout, clearTimeout, ...globals });
  return fixture.exports;
}
const next = { NextResponse: { json: (body, options = {}) => Response.json(body, options) } };

test('operational checks require an administrator and do not read any private sources for anonymous users', async () => {
  let reads = 0;
  for (const user of [null, { role: 'USER' }, { role: 'ADMIN' }]) {
    const route = load('app/api/admin/operations/route.ts', {
      'next/server': next, 'next-auth': { getServerSession: async () => user && ({ user }) },
      '@/lib/auth': { authOptions: {} }, '@/lib/admin/operations': { getOperationsHealth: async () => { reads++; return { checks: [] }; } },
    });
    const response = await route.GET();
    assert.equal(response.status, user?.role === 'ADMIN' ? 200 : 401);
    assert.match(response.headers.get('cache-control'), /private, no-store/);
  }
  assert.equal(reads, 1);
});

test('a failed operational source stays unavailable instead of reporting a healthy zero', async () => {
  const service = load('lib/admin/operations.ts', { '@/lib/prisma': { prisma: {
    contactMessage: { count: async () => 2 },
    commerceEmail: { count: async ({ where }) => { if (where.status.in.includes('UNCERTAIN')) throw new Error('Sensitive database detail'); return 3; } },
    commerceWebhook: { count: async () => 0 },
  } } });
  const result = await service.getOperationsHealth();
  assert.deepEqual(Array.from(result.checks, row => row.count), [2, null, 3, 0]);
  assert.doesNotMatch(JSON.stringify(result), /Sensitive database detail|recipient|password/);
});

test('readiness fails closed and is never publicly cached', async () => {
  for (const available of [true, false]) {
    const route = load('app/api/health/route.ts', { 'next/server': next, '@/lib/prisma': { prisma: { $queryRaw: async () => { if (!available) throw new Error('connection password=secret'); return []; } } } });
    const response = await route.GET();
    assert.equal(response.status, available ? 200 : 503);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.doesNotMatch(await response.text(), /password|secret/);
  }
});

test('web vitals respect consent and omit private routes and query parameters', () => {
  for (const consent of [false, true]) {
    const events = [];
    const browser = { location: { pathname: '/blog/sample?email=private@example.test' }, gtag: (...args) => events.push(args) };
    const metrics = load('lib/site-metrics.ts', { './analytics-consent': { hasAnalyticsConsent: () => consent } }, { window: browser });
    metrics.reportWebVital({ name: 'CLS', value: 0.05, rating: 'good', id: 'fixture' });
    browser.location.pathname = '/account/orders/private-order';
    metrics.reportWebVital({ name: 'LCP', value: 1500, rating: 'good', id: 'private' });
    assert.equal(events.length, consent ? 1 : 0);
    if (consent) { assert.equal(events[0][2].metric_value, 50); assert.equal(events[0][2].route_group, 'blog'); assert.doesNotMatch(JSON.stringify(events), /private@example|private-order/); }
  }
});
