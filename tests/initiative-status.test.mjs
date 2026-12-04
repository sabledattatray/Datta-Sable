import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

async function snapshot(changes={}) {
  const exports={};
  const campaign={id:'campaign',slug:'initiative',name:'Initiative',isActive:true,bannerEnabled:true,bannerText:'Initiative',bannerCta:'Explore',freeProjectCapacity:1,discoveryCapacity:3,discoveryPrice:199,currency:'INR',waitlistEnabled:true,pricingConfig:[],faqConfig:[],startsAt:null,expiresAt:null,...changes};
  const dependencies={
    'server-only':{},crypto:{},
    '@/lib/prisma':{prisma:{developmentCampaign:{findUnique:async()=>campaign},campaignAllocation:{groupBy:async()=>[]}}},
    '@/lib/email-delivery':{},'@/lib/campaigns/shared':{},
    '@/lib/commerce/config':{paymentConfig:()=>{throw Error('Payments not configured');}},
    './constants':{INITIATIVE_CAMPAIGN_SLUG:'initiative'},
  };
  const compiled=ts.transpileModule(fs.readFileSync('lib/development-initiative/service.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(compiled,{exports,Date,process:{env:{}},require:name=>{assert.ok(name in dependencies,`Unexpected dependency ${name}`);return dependencies[name];}});
  return exports.getCampaignSnapshot();
}
test('future, expired and paused campaigns do not advertise open applications',async()=>{
  for(const changes of [{startsAt:new Date(Date.now()+3600000)},{expiresAt:new Date(Date.now()-1000)},{isActive:false}]){
    const state=await snapshot(changes);assert.equal(state.isActive,false);assert.equal(state.bannerEnabled,false);
  }
});
test('campaigns within their configured window retain live capacity',async()=>{
  const state=await snapshot({startsAt:new Date(Date.now()-10000),expiresAt:new Date(Date.now()+3600000)});
  assert.equal(state.isActive,true);assert.equal(state.bannerEnabled,true);assert.equal(state.freeRemaining,1);assert.equal(state.discoveryRemaining,3);
});
