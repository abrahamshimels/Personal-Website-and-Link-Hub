const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

test('theme switch follows system mode, persists choice and password visibility works',()=>{
  const handlers={};
  const toggle={textContent:'',attrs:{},addEventListener:(name,fn)=>handlers.theme=fn,setAttribute(name,value){this.attrs[name]=value;}};
  const show={textContent:'Show password',attrs:{},addEventListener:(name,fn)=>handlers.password=fn,setAttribute(name,value){this.attrs[name]=value;}};
  const password={type:'password'};
  const saved={};
  const root={dataset:{}};
  const media={matches:true,addEventListener:()=>{}};
  const context={document:{documentElement:root,querySelector:selector=>selector==='[data-theme-toggle]'?toggle:selector==='[data-password-toggle]'?show:selector==='input[name="password"]'?password:null},matchMedia:()=>media,localStorage:{getItem:key=>saved[key],setItem:(key,value)=>saved[key]=value}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/ui.js'),'utf8'),context);
  assert.equal(toggle.attrs['aria-label'],'Switch to light mode');
  handlers.theme();
  assert.equal(root.dataset.theme,'light');
  assert.equal(saved['p1-theme'],'light');
  handlers.password({currentTarget:show});
  assert.equal(password.type,'text');
  assert.equal(show.attrs['aria-pressed'],'true');
});
