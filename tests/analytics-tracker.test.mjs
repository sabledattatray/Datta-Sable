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
