const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const request=require('supertest');
const {createStore}=require('../src/store');
const {createApp}=require('../src/app');
const {notification}=require('../src/components');

const endpoint='https://formspree.io/f/mqpbbbwb';
const env={CONTACT_DELIVERY:'formspree',FORMSPREE_ENDPOINT:endpoint,SESSION_SECRET:'a-test-secret-that-is-long-enough'};
const csrf=page=>page.text.match(/name="_csrf" value="([^"]+)"/)[1];

test('Formspree transport sends only validated contact fields and rejects failed acceptance',async()=>{
  const calls=[];
  const notify=notification(env,async(url,options)=>{calls.push({url,options});return {ok:true};});
  assert.equal(notify.provider,'formspree');
  await notify.sendContact({name:'Demo User',email:'demo@example.test',message:'Synthetic note',website:''});
  assert.equal(calls.length,1);
  assert.equal(calls[0].url,endpoint);
  assert.equal(calls[0].options.method,'POST');
  assert.equal(calls[0].options.headers.Accept,'application/json');
  assert.deepEqual(Object.fromEntries(calls[0].options.body),{name:'Demo User',email:'demo@example.test',message:'Synthetic note'});
  assert.throws(()=>notification({...env,FORMSPREE_ENDPOINT:'http://127.0.0.1:9999'}),/FORMSPREE_ENDPOINT/);
  await assert.rejects(notification(env,async()=>({ok:false,status:429})).sendContact({name:'Demo',email:'demo@example.test',message:'Note'}),/did not accept/);
});

test('contact route validates before Formspree and reports acceptance without claiming email delivery',async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'p1-formspree-'));
  try{
    const store=createStore(path.join(dir,'store.json'),{ADMIN_PASSWORD:'admin-pass',EDITOR_PASSWORD:'editor-pass'});
    let submitted=0;
    const notify=notification(env,async()=>{submitted++;return {ok:true};});
    const app=createApp(store,env,notify);
    const agent=request.agent(app);
    let page=await agent.get('/');
    assert.match(page.text,/processed by that service/);
    let result=await agent.post('/contact').type('form').send({_csrf:csrf(page),name:'Demo',email:'invalid',message:'Synthetic note'});
    assert.equal(result.status,400);
    assert.equal(submitted,0);
    page=await agent.get('/');
    result=await agent.post('/contact').type('form').send({_csrf:csrf(page),name:'Demo User',email:'demo@example.test',message:'Synthetic note'});
    assert.equal(result.status,200);
    assert.match(result.text,/Formspree accepted your message for processing/);
    assert.equal(submitted,1);
    const rejectedApp=createApp(store,env,notification(env,async()=>({ok:false,status:429})));
    const rejectedAgent=request.agent(rejectedApp);
    page=await rejectedAgent.get('/');
    result=await rejectedAgent.post('/contact').type('form').send({_csrf:csrf(page),name:'Demo User',email:'demo@example.test',message:'Synthetic note'});
    assert.equal(result.status,503);
    assert.doesNotMatch(result.text,/Formspree accepted your message/);
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
