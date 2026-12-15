// Local development SMTP capture only. It never forwards messages.
const fs=require('node:fs');const path=require('node:path');
const express=require('express');const {SMTPServer}=require('smtp-server');const {simpleParser}=require('mailparser');
const file=path.resolve(process.env.MAILBOX_FILE||'./data/mailbox.json');
fs.mkdirSync(path.dirname(file),{recursive:true});
const messages=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[];
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const smtp=new SMTPServer({disabledCommands:['AUTH','STARTTLS'],size:30000,onData(stream,_session,callback){simpleParser(stream).then(mail=>{messages.unshift({date:new Date().toISOString(),from:mail.from?.text||'',to:mail.to?.text||'',subject:mail.subject||'',text:mail.text||''});messages.splice(50);fs.writeFileSync(file,JSON.stringify(messages,null,2));callback();}).catch(callback);}});
const web=express();web.get('/health',(_req,res)=>res.json({status:'ok'}));web.get('/',(_req,res)=>res.send(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Local mail inbox</title><style>body{font:17px system-ui;max-width:850px;margin:auto;padding:2rem;background:#f5f7fa;color:#182435}article{background:#fff;padding:1rem;margin:1rem 0;border-radius:10px}pre{white-space:pre-wrap;font:inherit}</style><h1>Local SMTP capture inbox</h1><p>Messages remain on this computer; nothing is delivered externally.</p>${messages.length?messages.map(m=>`<article><h2>${escape(m.subject)}</h2><p>${escape(m.date)} • From ${escape(m.from)} • To ${escape(m.to)}</p><pre>${escape(m.text)}</pre></article>`).join(''):'<p>No messages yet. Submit the website contact form, then refresh this page.</p>'}</html>`));
smtp.listen(1025,'127.0.0.1',()=>console.log('Local SMTP capture ready on 127.0.0.1:1025'));
web.listen(8025,'127.0.0.1',()=>console.log('Local inbox ready at http://127.0.0.1:8025'));
