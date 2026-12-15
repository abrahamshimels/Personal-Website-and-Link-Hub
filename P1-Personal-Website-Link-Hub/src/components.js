const {z}=require('zod');
const nodemailer=require('nodemailer');
const ExcelJS=require('exceljs');
const crypto=require('node:crypto');

const text=(max)=>z.string().trim().min(1).max(max);
const safeUrl=z.url().refine(v=>['https:','http:'].includes(new URL(v).protocol),'Use an http or https URL');
const optionalText=max=>z.string().trim().max(max).optional();
const profileSchema=z.object({title:text(100),name:text(80),bio:text(1000),cv:text(3000),headline:optionalText(180),location:optionalText(100),availability:optionalText(100),skills:optionalText(700),experience:optionalText(1600),education:optionalText(1000)});
const projectSchema=z.object({name:text(100),description:text(1000),category:optionalText(60),year:optionalText(20),stack:optionalText(180),outcome:optionalText(300),image:z.enum(['campus-planner','open-study-kit','neighbourhood-notes','ecommerce-concept','none']).optional()});
const linkSchema=z.object({label:text(80),url:safeUrl,position:z.coerce.number().int().min(0).max(9999),visible:z.union([z.boolean(),z.literal('on'),z.literal('true'),z.literal('false')]).transform(v=>v===true||v==='on'||v==='true')});
const contactSchema=z.object({name:text(80),email:z.email().max(254),message:text(2000),website:z.string().max(0).optional().default('')});
const publicLinks=(db)=>db.links.filter(x=>x.visible).sort((a,b)=>a.position-b.position||a.id.localeCompare(b.id));
const filteredClicks=(db,q)=>db.clicks.filter(c=>(!q.from||c.day>=q.from)&&(!q.to||c.day<=q.to)&&(!q.linkId||c.linkId===q.linkId));
function notification(env,fetchImpl=globalThis.fetch){
  if(env.CONTACT_DELIVERY==='formspree'){
    const endpoint=env.FORMSPREE_ENDPOINT;
    if(!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint||''))throw new Error('FORMSPREE_ENDPOINT must be a Formspree form URL');
    return {provider:'formspree',sendContact:async c=>{
      const response=await fetchImpl(endpoint,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({name:c.name,email:c.email,message:c.message}),signal:AbortSignal.timeout(8000)});
      if(!response.ok)throw new Error('Formspree did not accept the contact message');
      return {accepted:true};
    }};
  }
  if(env.CONTACT_DELIVERY&&env.CONTACT_DELIVERY!=='smtp')throw new Error('CONTACT_DELIVERY must be smtp or formspree');
  const transport=nodemailer.createTransport({host:env.SMTP_HOST||'localhost',port:Number(env.SMTP_PORT||1025),secure:false});
  return {provider:'smtp',sendContact:async c=>transport.sendMail({from:env.CONTACT_FROM||'site@example.test',to:env.CONTACT_TO||'owner@example.test',replyTo:c.email,subject:'Website contact from '+c.name,text:c.message})};
}
async function reportWorkbook(rows){const wb=new ExcelJS.Workbook();const ws=wb.addWorksheet('Link clicks');ws.columns=[{header:'Date',key:'day',width:16},{header:'Link',key:'label',width:30},{header:'Device',key:'device',width:18}];rows.forEach(r=>ws.addRow(r));return wb.xlsx.writeBuffer();}
const id=()=>crypto.randomUUID();
module.exports={profileSchema,projectSchema,linkSchema,contactSchema,publicLinks,filteredClicks,notification,reportWorkbook,id};
