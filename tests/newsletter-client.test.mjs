import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const exports = {};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/newsletter-client.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports, Error });
test('newsletter reports success only after the server confirms a saved signup', async () => {
  const calls=[];
  await exports.subscribeToNewsletter(' reader@example.test ', async (...args) => { calls.push(args); return { ok:true, json:async()=>({success:true}) }; });
  assert.equal(calls.length,1); assert.equal(calls[0][0],'/api/newsletter/subscribe');
  assert.equal(JSON.parse(calls[0][1].body).email,'reader@example.test');
});
test('newsletter failures and malformed success payloads cannot masquerade as saved subscriptions', async () => {
  for (const response of [{ok:false,json:async()=>({success:false})},{ok:true,json:async()=>({success:false})},{ok:true,json:async()=>{throw Error('bad JSON')}}]) {
    await assert.rejects(exports.subscribeToNewsletter('reader@example.test',async()=>response),/could not be saved/);
  }
  await assert.rejects(exports.subscribeToNewsletter('reader@example.test',async()=>{throw Error('offline')}),/offline/);
});
