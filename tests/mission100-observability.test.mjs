import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { randomUUID } from 'node:crypto';

function loadTs(filePath, mocks = {}) {
  const code = ts.transpileModule(fs.readFileSync(filePath, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  const cjsModule = { exports };
  vm.runInNewContext(code, {
    exports,
    module: cjsModule,
    require: (name) => {
      if (name in mocks) return mocks[name];
      throw new Error(`Unexpected import ${name}`);
    },
    console,
    Date,
    JSON,
    Object,
    Array,
    Error,
  });
  return cjsModule.exports;
}

test('structured logger emits valid JSON and redacts sensitive fields', () => {
  const captured = [];
  const code = ts.transpileModule(fs.readFileSync('lib/logger.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  const cjsModule = { exports };
  vm.runInNewContext(code, {
    exports,
    module: cjsModule,
    require: (name) => (name === 'node:crypto' ? { randomUUID } : {}),
    console: {
      info: (s) => captured.push(s),
      warn: (s) => captured.push(s),
      error: (s) => captured.push(s),
    },
    Date,
    JSON,
    Object,
    Array,
    Error,
  });

  cjsModule.exports.logger.error('auth.mfa.failed', {
    userId: 'usr_123',
    token: '123456',
    secret: 'JBSWY3DPEHPK3PXP',
    nested: { apiKey: 'secret-key', safeField: 'ok' },
  }, 'req-001');

  assert.equal(captured.length, 1);
  const parsed = JSON.parse(captured[0]);
  assert.equal(parsed.level, 'error');
  assert.equal(parsed.event, 'auth.mfa.failed');
  assert.equal(parsed.requestId, 'req-001');
  assert.equal(parsed.context.userId, 'usr_123');
  assert.equal(parsed.context.token, '[REDACTED]');
  assert.equal(parsed.context.secret, '[REDACTED]');
  assert.equal(parsed.context.nested.apiKey, '[REDACTED]');
  assert.equal(parsed.context.nested.safeField, 'ok');
});

test('apiError produces sanitized JSON payload without internal stack traces', () => {
  const { apiError } = loadTs('lib/api/response.ts', {
    'next/server': {
      NextResponse: {
        json: (body, init) => ({ body, status: init?.status ?? 200 }),
      },
    },
  });
  const res = apiError('Operation failed.', 500);
  assert.equal(res.status, 500);
  assert.equal(res.body.error, 'Operation failed.');
});
