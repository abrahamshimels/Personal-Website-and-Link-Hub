require('dotenv').config();
const path=require('node:path');
const {createStore}=require('./store');
const {createApp}=require('./app');
const file=path.resolve(process.env.DATA_FILE||'./data/store.json');
if(process.env.NODE_ENV==='production'&&(!process.env.SESSION_SECRET||process.env.SESSION_SECRET.length<32))throw new Error('SESSION_SECRET must be at least 32 characters in production');
const app=createApp(createStore(file));
const host=process.env.NODE_ENV==='production'?'0.0.0.0':'127.0.0.1';
app.listen(Number(process.env.PORT||3000),host,()=>console.log('P1 local server ready at http://'+host+':'+(process.env.PORT||3000)));
