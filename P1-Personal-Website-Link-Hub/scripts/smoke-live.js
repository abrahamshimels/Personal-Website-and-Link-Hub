require('dotenv').config({quiet:true});
const assert=require('node:assert/strict');
const base=process.env.PUBLIC_BASE_URL||'http://127.0.0.1:3000';
const cookie=r=>(r.headers.get('set-cookie')||'').split(';')[0];
const token=s=>s.match(/name="_csrf" value="([^"]+)"/)[1];
async function main(){
  const home=await fetch(base);assert.equal(home.status,200);let c=cookie(home),body=await home.text();assert.match(body,/Projects on this site/);
  const adminGate=await fetch(base+'/admin',{headers:{cookie:c},redirect:'manual'});assert.equal(adminGate.status,302);assert.equal(adminGate.headers.get('location'),'/login');
  const link=await fetch(base+'/go/l1',{headers:{cookie:c},redirect:'manual'});assert.equal(link.status,302);assert.equal(link.headers.get('location'),base+'/#projects');
  const login=await fetch(base+'/login',{headers:{cookie:c}});c=cookie(login)||c;const loginToken=token(await login.text());
  const signed=await fetch(base+'/login',{method:'POST',headers:{cookie:c,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({_csrf:loginToken,username:'admin',password:process.env.ADMIN_PASSWORD}),redirect:'manual'});assert.equal(signed.status,302);c=cookie(signed)||c;
  const admin=await fetch(base+'/admin',{headers:{cookie:c}});assert.equal(admin.status,200);assert.match(await admin.text(),/Signed in as admin/);
  if(process.env.CONTACT_DELIVERY==='formspree'){
    console.log('PASS public page, admin redirect/login and local link; SKIP live contact submission because Formspree sends externally');
    return;
  }
  const contactPage=await fetch(base+'/',{headers:{cookie:c}});c=cookie(contactPage)||c;const contactToken=token(await contactPage.text());
  const sent=await fetch(base+'/contact',{method:'POST',headers:{cookie:c,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({_csrf:contactToken,name:'Local demo test',email:'demo@example.test',message:'Synthetic local capture check',website:''})});assert.equal(sent.status,200);
  const inbox=await fetch('http://127.0.0.1:8025/');assert.equal(inbox.status,200);assert.match(await inbox.text(),/Synthetic local capture check/);
  console.log('PASS public page, admin redirect/login, local link, SMTP contact and captured inbox');
}
main().catch(e=>{console.error(e.message);process.exit(1)});
