import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { createRequire } from 'node:module';
const native=createRequire(import.meta.url);
const { NextRequest, NextResponse }=native('next/server');
function load(file,dependencies) {
  const exports={};
  const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  vm.runInNewContext(source,{exports,require:name=>dependencies[name]??native(name),SyntaxError,URL});return exports;
}
function fixture({allow=true,fail=false}={}) {
  const rows=[];
  const route=load('app/api/track/route.ts',{'next/server':{NextResponse},'@/lib/analytics-url':load('lib/analytics-url.ts',{}),'@/lib/security':{rateLimit:()=>allow},'@/lib/prisma':{prisma:{pageView:{async create({data}){if(fail)throw new Error('private database detail');rows.push(data);}}}}});
  return {rows,post(body,headers={}){return route.POST(new NextRequest('https://example.test/api/track',{method:'POST',headers:{'content-type':'application/json',...headers},body:typeof body==='string'?body:JSON.stringify(body)}));}};
}
test('analytics validates origin, rate limit and payload before creating records',async()=>{
  const app=fixture();assert.equal((await app.post({url:'/'},{origin:'https://other.test'})).status,403);
  for(const body of ['not-json',{}, {url:4},{url:'x'.repeat(1001)}])assert.equal((await app.post(body)).status,400);
  assert.equal(app.rows.length,0);assert.equal((await fixture({allow:false}).post({url:'/'})).status,429);
});
test('server analytics strips queries and referrer paths and bounds identifying metadata',async()=>{
  const app=fixture();const response=await app.post({url:'/services?email=person@example.test#secret',referrer:'https://search.test/private?token=secret'},{'x-forwarded-for':'192.0.2.1, 192.0.2.2','user-agent':'a'.repeat(800)});
  assert.equal(response.status,200);assert.equal(app.rows[0].url,'/services');assert.equal(app.rows[0].referrer,'https://search.test');assert.equal(app.rows[0].userAgent.length,500);
  assert.doesNotMatch(JSON.stringify(app.rows),/192\.0\.2|person@example|token=secret/);assert.match(response.headers.get('cache-control'),/no-store/);
});
test('private account and checkout visits cannot be recorded through a forged direct request',async()=>{
  const app=fixture();for(const url of ['/account/orders','/checkout','/sign-in','/sign-up','/admin','/ebooks/access?token=secret','https://other.test','//other.test']){
    const response=await app.post({url});assert.equal((await response.json()).recorded,false);
  }assert.equal(app.rows.length,0);
});
test('failed analytics persistence reports unavailability without leaking database details',async()=>{
  const response=await fixture({fail:true}).post({url:'/'});assert.equal(response.status,503);assert.doesNotMatch(await response.text(),/private|database|stack/);
});
