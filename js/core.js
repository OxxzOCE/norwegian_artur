const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("norsk.artur."+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("norsk.artur."+k,JSON.stringify(v))}catch(e){}}};
function toast(t){const el=$("#toast");el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2600)}
const Data={};
const Views={};
const Progress={
  get(){return {points:0,streak:0,last:"",learned:[],saved:[],done:[],...store.get("progress",{})}},
  put(p){store.set("progress",p)},
  day(d=new Date()){return d.toLocaleDateString("sv-SE")},
  touch(p){p=p||this.get();const t=this.day();if(p.last!==t){const y=new Date();y.setDate(y.getDate()-1);p.streak=p.last===this.day(y)?p.streak+1:1;p.last=t}this.put(p);return p},
  learn(id){const p=this.touch();if(!p.learned.includes(id)){p.learned.push(id);p.points+=5;this.put(p)}return p},
  complete(id,pts){const p=this.touch();if(!p.done.includes(id)){p.done.push(id);p.points+=pts;this.put(p);return true}return false},
  add(n){const p=this.touch();p.points+=n;this.put(p);return p},
  toggleSaved(id){const p=this.touch(),i=p.saved.indexOf(id);i<0?p.saved.push(id):p.saved.splice(i,1);this.put(p);return i<0}
};
