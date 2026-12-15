const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function runScene(reduced){
  const listeners={};
  const sun={style:{}},dusk={style:{}};
  const scene={offsetHeight:420,ready:false,classList:{add(name){scene.ready=name==='motion-ready';}},querySelector:selector=>selector==='.sunset-sun'?sun:selector==='.sunset-dusk'?dusk:null};
  const root={dataset:{},scrollHeight:2600};
  const win={innerHeight:800,scrollY:0,addEventListener:(name,fn)=>listeners[name]=fn,requestAnimationFrame:fn=>{listeners.paint=fn;return 1;}};
  const media=query=>({matches:query==='(prefers-reduced-motion: reduce)'?reduced:false,addEventListener:()=>{}});
  const context={document:{documentElement:root,querySelector:selector=>selector==='[data-sunset-scene]'?scene:null},matchMedia:media,navigator:{hardwareConcurrency:8,connection:{saveData:false}},window:win};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/ui.js'),'utf8'),context);
  return {root,win,scene,sun,dusk,listeners};
}

test('sunset scene uses one scroll frame and reaches night while reduced motion stays still',()=>{
  const active=runScene(false);
  assert.equal(active.scene.ready,true);
  assert.equal(active.root.dataset.sunset,'day');
  active.win.scrollY=1100;
  active.listeners.scroll();
  active.listeners.paint();
  assert.equal(active.root.dataset.sunset,'night');
  assert.match(active.sun.style.transform,/translate3d\(0, 165px, 0\)/);
  assert.equal(active.dusk.style.opacity,'0.72');
  const still=runScene(true);
  assert.equal(still.scene.ready,false);
  assert.equal(still.listeners.scroll,undefined);
  assert.equal(still.sun.style.transform,undefined);
});
