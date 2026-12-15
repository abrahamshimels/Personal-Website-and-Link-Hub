const fs = require('node:fs');
const path = require('node:path');
const bcrypt = require('bcryptjs');

const baseUrl=env=>(env.PUBLIC_BASE_URL||`http://127.0.0.1:${env.PORT||3000}`).replace(/\/$/,'');
const demoProfile={title:'Mika Alemu | Software Engineer',name:'Mika Alemu',headline:'Good ideas, made useful.',location:'Addis Ababa, Ethiopia · fictional profile',availability:'Open to collaborative student projects',bio:'I am a fictional software engineering student focused on accessible interfaces, dependable components, and the small details that make products feel effortless. I enjoy moving from research and rough sketches to tested, working software.',cv:'Component design · Accessible frontend development · Practical testing · Technical writing',skills:'JavaScript & Node.js\nAccessible UI & CSS\nComponent architecture\nTesting & documentation',experience:'2026 · Student product builder — Designed and integrated fictional coursework tools with reusable authentication, reporting, and notification components.\n2025 · Community technology volunteer — Explored accessible information design in a synthetic university scenario.',education:'BSc Software Engineering · fictional university profile\nFocus: software component design, user experience, and reliable web systems.'};
const demoProjects=[
  {id:'p1',name:'Campus Planner',description:'A calmer way to see deadlines, organize tasks, and plan a study week. The fictional concept puts the next useful action first.',category:'Product design',year:'2026',stack:'Node.js · HTML · CSS',outcome:'Prototype with task views, accessible forms, and a reusable planning model.',image:'campus-planner'},
  {id:'p2',name:'Open Study Kit',description:'A lightweight collection of study resources organized around real questions students ask during a semester.',category:'Web application',year:'2026',stack:'JavaScript · Content design',outcome:'A searchable, readable resource concept with clear navigation and empty states.',image:'open-study-kit'},
  {id:'p3',name:'Neighbourhood Notes',description:'A fictional community information board designed for quick reading on low bandwidth connections.',category:'Community concept',year:'2025',stack:'Responsive UI · Accessibility',outcome:'A mobile-first interface concept with strong contrast and straightforward interaction.',image:'neighbourhood-notes'}
];
const demoLinks=env=>[
  {id:'l1',label:'Explore selected work',url:baseUrl(env)+'/#projects',position:1,visible:true},
  {id:'l2',label:'Start a conversation',url:baseUrl(env)+'/#contact',position:2,visible:true},
  {id:'l3',label:'About and approach',url:baseUrl(env)+'/#about',position:3,visible:true},
  {id:'l4',label:'Experience and skills',url:baseUrl(env)+'/#experience',position:4,visible:true}
];
const seed = (env) => ({schema:4, profile:{...demoProfile},projects:demoProjects.map(p=>({...p})),links:demoLinks(env),clicks:[],users:[{id:'u1',username:'admin',role:'Administrator',hash:bcrypt.hashSync(env.ADMIN_PASSWORD||'admin-demo-password',10)},{id:'u2',username:'editor',role:'Editor',hash:bcrypt.hashSync(env.EDITOR_PASSWORD||'editor-demo-password',10)}]});
function createStore(file,env=process.env){
  if(!fs.existsSync(file)){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(seed(env),null,2));}
  const current=JSON.parse(fs.readFileSync(file,'utf8'));
  if((current.schema||1)<2){
    const legacy=[['l1','https://example.org/code','Projects on this site','/#projects'],['l2','https://example.org/writing','Contact on this site','/#contact']];
    for(const [id,url,label,fragment] of legacy){const link=current.links.find(x=>x.id===id&&x.url===url);if(link){link.label=label;link.url=baseUrl(env)+fragment;}}
    current.schema=2;
  }
  if(current.schema<3){
    current.profile={...demoProfile,...current.profile};
    for(const project of demoProjects){
      const existing=current.projects.find(p=>p.id===project.id);
      if(existing){for(const key of ['category','year','stack','outcome','image'])if(existing[key]===undefined)existing[key]=project[key];}
      else current.projects.push({...project});
    }
    for(const link of demoLinks(env))if(!current.links.some(l=>l.id===link.id))current.links.push(link);
    current.schema=3;
  }
  if(current.schema<4){
    for(const project of current.projects){
      const image=demoProjects.find(example=>example.id===project.id)?.image;
      if(image&&project.image===undefined)project.image=image;
    }
    current.schema=4;
  }
  if(current.schema!==JSON.parse(fs.readFileSync(file,'utf8')).schema){const tmp=file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(current,null,2));fs.renameSync(tmp,file);}
  const read=()=>JSON.parse(fs.readFileSync(file,'utf8'));
  const change=(fn)=>{const state=read();const result=fn(state);const tmp=file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(state,null,2));fs.renameSync(tmp,file);return result;};
  return {read,change};
}
module.exports={createStore};
