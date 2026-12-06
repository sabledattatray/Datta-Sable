import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
function provider(context, navigatorContext) {
  const effects=[]; const exports={};
  const source=ts.transpileModule(fs.readFileSync('components/WebMcpProvider.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  const destinations=[];
  vm.runInNewContext(source,{exports,require:name=>{assert.equal(name,'react');return {useEffect:effect=>effects.push(effect)};},AbortController,Promise,encodeURIComponent,document:{modelContext:context},navigator:{modelContext:navigatorContext},window:{location:{assign:url=>destinations.push(url)}}});
  exports.default();
  return {mount:()=>effects[0](),destinations};
}
test('WebMCP releases native registrations before Strict Mode registers again',()=>{
  const tools=new Map(); let registrations=0;
  const context={registerTool(tool,{signal}){assert.equal(tools.has(tool.name),false);tools.set(tool.name,tool);registrations++;signal.addEventListener('abort',()=>tools.delete(tool.name));}};
  const app=provider(context),unmount=app.mount();assert.equal(tools.size,1);unmount();assert.equal(tools.size,0);
  app.mount()();assert.equal(registrations,2);assert.equal(tools.size,0);
});
test('WebMCP prefers document context and cleans up the older navigator API',()=>{
  let removed=0;
  const old={registerTool(){},unregisterTool(name){assert.equal(name,'search_knowledge_base');removed++;}};
  provider(undefined,old).mount()();assert.equal(removed,1);
  provider({registerTool(){}},{registerTool(){assert.fail('Document API should take precedence')}}).mount()();
});
test('unavailable and rejected browser tool registrations remain non-blocking',async()=>{
  assert.equal(provider(undefined).mount(),undefined);
  assert.doesNotThrow(()=>provider({registerTool(){throw new Error('Permission denied')}}).mount()?.());
  const unmount=provider({registerTool(){return Promise.reject(new Error('Unsupported'))}}).mount();
  await new Promise(resolve=>setImmediate(resolve));unmount();
});
test('knowledge search rejects invalid input and encodes valid navigation',async()=>{
  let tool;const app=provider({registerTool(value){tool=value;}});app.mount();
  for(const query of [undefined,{},'', ' ', 'x'.repeat(201)]) assert.equal((await tool.execute({query})).success,false);
  assert.equal(app.destinations.length,0);
  assert.equal((await tool.execute({query:' DAX & SQL '})).success,true);
  assert.deepEqual(app.destinations,['/blog?q=DAX%20%26%20SQL']);
});
