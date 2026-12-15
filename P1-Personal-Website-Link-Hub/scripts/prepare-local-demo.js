// Creates ignored local credentials and preserves a copy of existing demo data.
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');const bcrypt=require('bcryptjs');
const root=path.resolve(__dirname,'..'),envFile=path.join(root,'.env'),dataFile=path.join(root,'data','store.json');
if(fs.existsSync(envFile)){console.log('Existing .env preserved.');process.exit(0);}
const admin=crypto.randomBytes(12).toString('base64url'),editor=crypto.randomBytes(12).toString('base64url'),secret=crypto.randomBytes(32).toString('hex');
const lines=[`PORT=3000`,`PUBLIC_BASE_URL=http://127.0.0.1:3000`,`SESSION_SECRET=${secret}`,`DATA_FILE=./data/store.json`,`CONTACT_DELIVERY=smtp`,`FORMSPREE_ENDPOINT=https://formspree.io/f/mqpbbbwb`,`SMTP_HOST=127.0.0.1`,`SMTP_PORT=1025`,`CONTACT_TO=owner@example.test`,`CONTACT_FROM=site@example.test`,`ADMIN_PASSWORD=${admin}`,`EDITOR_PASSWORD=${editor}`];
if(fs.existsSync(dataFile)){const d=JSON.parse(fs.readFileSync(dataFile,'utf8'));const users=d.users||[];if(users.some(u=>u.username==='admin')&&users.some(u=>u.username==='editor')){fs.copyFileSync(dataFile,path.join(root,'data','store.before-demo-credentials.json'));users.find(u=>u.username==='admin').hash=bcrypt.hashSync(admin,10);users.find(u=>u.username==='editor').hash=bcrypt.hashSync(editor,10);fs.writeFileSync(dataFile,JSON.stringify(d,null,2));}}
fs.writeFileSync(envFile,lines.join('\n')+'\n',{flag:'wx'});
console.log('Created ignored .env with local demo credentials. Open that file on this computer to sign in.');
