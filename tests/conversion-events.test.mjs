import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

test('business conversion events respect consent and contain only fixed UI metadata',()=>{
  for(const consent of [false,true]){
    const events=[];const exports={};
    const compiled=ts.transpileModule(fs.readFileSync('lib/conversion-events.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
    vm.runInNewContext(compiled,{exports,require:()=>({hasAnalyticsConsent:()=>consent}),window:{gtag:(...args)=>events.push(args)}});
    exports.trackBusinessEvent('project_cta_click','home_hero','Web development');
    assert.equal(events.length,consent?1:0);
    if(consent){assert.equal(events[0][0],'event');assert.deepEqual(Object.keys(events[0][2]).sort(),['cta_location','service_category']);}
  }
});
