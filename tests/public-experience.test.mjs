import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
function compile(file, dependencies, globals={}) {
  const exports={};
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  vm.runInNewContext(code,{exports,require:name=>{assert.ok(name in dependencies,`Unexpected dependency: ${name}`);return dependencies[name];},...globals});
  return exports;
}
const jsx=(type,props)=>({type,props});
test('skip link focuses content after the header, scrolls it into view, and falls back safely',()=>{
  for(const marker of [true,false]) {
    const calls=[];
    const target={focus:()=>calls.push('focus'),scrollIntoView:()=>calls.push('scroll')};
    const component=compile('components/SkipToContent.tsx',{'react/jsx-runtime':{jsx,jsxs:jsx}},{document:{querySelector:()=>marker?target:null,getElementById:()=>target}}).default;
    const link=component();let prevented=false;
    link.props.onClick({preventDefault(){prevented=true;}});
    assert.equal(prevented,true);assert.deepEqual(calls,['focus','scroll']);
  }
});
function themeEnvironment(initial) {
  let stored=initial,cursor=0,first=true;const values=[],effects=[],listeners=new Map(),classes=new Set();
  const react={__esModule:true,createContext:()=>({Provider:'provider'}),useState(value){const i=cursor++;if(!(i in values))values[i]=value;return [values[i],next=>{values[i]=next}];},useEffect(effect){if(first)effects.push(effect);},useMemo:fn=>fn(),useCallback:fn=>fn};
  const component=compile('components/ThemeProvider.tsx',{react,'react/jsx-runtime':{jsx,jsxs:jsx},'@/lib/browser-storage':{readLocalStorage:()=>stored,writeLocalStorage:(_key,value)=>{stored=value}}},{document:{documentElement:{classList:{toggle(name,enabled){if(enabled)classes.add(name);else classes.delete(name);}}}},window:{addEventListener:(name,fn)=>listeners.set(name,fn),removeEventListener:name=>listeners.delete(name)},console}).ThemeProvider;
  const render=()=>{cursor=0;return component({children:null}).props.value;};
  render();first=false;const cleanup=effects[0]();
  return {render,classes,cleanup,listeners,setStorage(value){stored=value;},stored:()=>stored};
}
test('invalid saved themes never remove light scheme, and single light theme stays enforced',()=>{
  for(const saved of [null,'invalid','LIGHT','dark']) {
    const app=themeEnvironment(saved);
    assert.equal(app.render().theme,'light');assert.deepEqual([...app.classes],['light']);
    app.render().setTheme('dark');assert.equal(app.stored(),'light');assert.deepEqual([...app.classes],['light']);
    app.cleanup();assert.equal(app.listeners.size,0);
  }
});
test('theme stays locked to light across storage events from another browser tab',()=>{
  const app=themeEnvironment('dark');assert.equal(app.render().theme,'light');
  app.setStorage('light');app.listeners.get('storage')({key:'theme'});assert.equal(app.render().theme,'light');
  app.setStorage('dark');app.listeners.get('storage')({key:'other'});assert.equal(app.render().theme,'light');
  app.listeners.get('storage')({key:'theme'});assert.equal(app.render().theme,'light');
  app.setStorage(null);app.listeners.get('storage')({key:null});assert.equal(app.render().theme,'light');
});
