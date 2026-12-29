import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function fixture({ idle = true, consent = true } = {}) {
  let effect, pending, allowed = consent;
  const requests = [], cancellations = [];
  const window = idle ? { requestIdleCallback(callback) { pending = callback; return 7; }, cancelIdleCallback(id) { cancellations.push(id); } } : {};
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync('components/AnalyticsTracker.tsx', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(source, { exports, window, document: { referrer: '' }, console,
    process: { env: { NODE_ENV: 'production' } },
    setTimeout(callback) { pending = callback; return 8; }, clearTimeout(id) { cancellations.push(id); },
    fetch: async (...args) => { requests.push(args); },
    require(name) {
      if (name === 'react') return { useEffect(callback) { effect = callback; } };
      if (name === 'next/navigation') return { usePathname: () => '/blog/example' };
      if (name === '@/lib/analytics-url') return { analyticsPath: value => value, referrerOrigin: () => '' };
      if (name === '@/lib/analytics-consent') return { hasAnalyticsConsent: () => allowed };
      throw Error('Unexpected dependency: ' + name);
    },
  });
  exports.default();
  const cleanup = effect();
  return { cleanup, run: () => pending(), requests, cancellations, revoke: () => { allowed = false; } };
}

test('queued analytics work cannot record after consent is revoked or the component unmounts', async () => {
  for (const idle of [true, false]) {
    const revoked = fixture({ idle }); revoked.revoke(); await revoked.run();
    assert.equal(revoked.requests.length, 0);
    const unmounted = fixture({ idle }); unmounted.cleanup(); await unmounted.run();
    assert.equal(unmounted.requests.length, 0);
    assert.deepEqual(unmounted.cancellations, [idle ? 7 : 8]);
  }
});

test('consented active pages still record once through the existing endpoint', async () => {
  const active = fixture(); await active.run();
  assert.equal(active.requests.length, 1);
  assert.equal(active.requests[0][0], '/api/track');
  assert.equal(JSON.parse(active.requests[0][1].body).url, '/blog/example');
});

function loadTrackRoute() {
  const exports = {};
  const created = [];
  const source = ts.transpileModule(fs.readFileSync('app/api/track/route.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(source, {
    exports,
    module: { exports },
    require(name) {
      if (name === 'next/server') {
        return {
          NextResponse: {
            json(body, init = {}) {
              return { status: init.status ?? 200, body, headers: init.headers ?? {} };
            },
          },
        };
      }
      if (name === '@/lib/prisma') {
        return { prisma: { pageView: { async create(arg) { created.push(arg.data); } } } };
      }
      if (name === '@/lib/security') return { rateLimit: () => true };
      if (name === '@/lib/analytics-url') return { analyticsPath: (v) => v, referrerOrigin: (v) => v };
      if (name === 'zod') {
        return {
          z: {
            object: () => ({
              safeParse: (data) => ({ success: true, data }),
            }),
            string: () => ({ max: () => ({ nullish: () => ({}) }) }),
          },
        };
      }
      if (name === 'node:crypto') return { default: { createHash: () => ({ update: () => ({ digest: () => 'abcdef1234567890' }) }) } };
      throw Error('Unexpected dependency: ' + name);
    },
  });
  return { POST: exports.POST, created };
}

test('/api/track accepts reverse-proxy same-origin requests and rejects cross-origin requests', async () => {
  const { POST, created } = loadTrackRoute();
  const makeReq = (headerMap) => ({
    headers: { get: (k) => headerMap[k.toLowerCase()] ?? null },
    nextUrl: { origin: 'http://127.0.0.1:3000', protocol: 'http:' },
    async json() { return { url: '/blog/example', referrer: 'https://dattasable.com' }; },
  });

  const ok = await POST(makeReq({
    origin: 'https://dattasable.com',
    'x-forwarded-host': 'dattasable.com',
    'x-forwarded-proto': 'https',
    host: '127.0.0.1:3000',
  }));
  assert.equal(ok.status, 200);
  assert.equal(created.length, 1);

  const denied = await POST(makeReq({
    origin: 'https://evil.example',
    'x-forwarded-host': 'dattasable.com',
    'x-forwarded-proto': 'https',
    host: 'dattasable.com',
  }));
  assert.equal(denied.status, 403);
  assert.equal(created.length, 1);
});

test('/api/links/events accepts reverse-proxy same-origin requests and rejects cross-origin requests', async () => {
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync('app/api/links/events/route.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(source, {
    exports,
    module: { exports },
    require(name) {
      if (name === 'next/server') {
        return {
          NextResponse: {
            json(body, init = {}) {
              return { status: init.status ?? 200, body, headers: init.headers ?? {} };
            },
          },
        };
      }
      if (name === '@/lib/prisma') return { prisma: { linkHubEvent: { async create() {} } } };
      if (name === '@/lib/security') return { rateLimit: () => true };
      if (name === '@/lib/analytics-url') return { referrerOrigin: (v) => v };
      if (name === '@/lib/link-hub/validation') return { LinkHubEventSchema: { safeParse: (d) => ({ success: true, data: d }) } };
      throw Error('Unexpected dependency: ' + name);
    },
  });
  const makeReq = (headerMap) => ({
    headers: { get: (k) => headerMap[k.toLowerCase()] ?? null },
    nextUrl: { origin: 'http://127.0.0.1:3000', protocol: 'http:' },
    async json() { return { eventType: 'PAGE_VIEW', itemId: null, categorySlug: null }; },
  });
  const ok = await exports.POST(makeReq({
    origin: 'https://dattasable.com',
    'x-forwarded-host': 'dattasable.com',
    'x-forwarded-proto': 'https',
    host: '127.0.0.1:3000',
  }));
  assert.equal(ok.status, 200);
  const denied = await exports.POST(makeReq({
    origin: 'https://evil.example',
    'x-forwarded-host': 'dattasable.com',
    'x-forwarded-proto': 'https',
    host: 'dattasable.com',
  }));
  assert.equal(denied.status, 403);
});
