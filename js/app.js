const TABS=[["inicio","ᚺ","Início"],["licoes","ᛚ","Lições"],["historias","ᛊ","Histórias"],["exercicios","ᛉ","Exercícios"],["palavras","ᚹ","Palavras"],["mais","ᛟ","Mais"]];
const TITLES={inicio:"Início",licoes:"Lições",historias:"Histórias",exercicios:"Exercícios",palavras:"Palavras",mais:"Mais",pronuncia:"Pronúncia",ferramentas:"Números, horas e datas",sobre:"Sobre"};
const PARENT={pronuncia:"mais",ferramentas:"mais",sobre:"mais"};
function resolve(raw){
  if(raw.startsWith("licao-"))return["licao","licoes"];
  if(raw.startsWith("historia-"))return["historia","historias"];
  if(raw.startsWith("ex-"))return["ex","exercicios"];
  if(raw==="revisao")return["revisao","exercicios"];
  return[raw,PARENT[raw]||raw];
}
function route(){
  Tale.stop();
  const raw=decodeURIComponent(location.hash.slice(1))||"inicio";let[view,tab]=resolve(raw);
  if(!Views[view]){view=tab="inicio"}
  $$("#tabs a").forEach(a=>a.dataset.r===tab?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  Views[view](raw);
  document.title=(TITLES[raw]||TITLES[tab]||"Norsk")+" · Norsk · Artur";window.scrollTo(0,0);
}
async function boot(){
  $("#yr").textContent=new Date().getFullYear();
  $("#tabs").innerHTML=TABS.map(([k,ic,l])=>`<a href="#${k}" data-r="${k}"><span class="rune" aria-hidden="true">${ic}</span>${l}</a>`).join("");
  const sl=$("#slow");sl.setAttribute("aria-pressed",Tale.slow);
  sl.onclick=()=>{Tale.slow=!Tale.slow;store.set("slow",Tale.slow);sl.setAttribute("aria-pressed",Tale.slow)};
  try{
    const f=["vocab","pronunciation","lessons","stories","common"],r=await Promise.all(f.map(n=>fetch(`data/${n}.json`).then(x=>{if(!x.ok)throw new Error(n);return x.json()})));
    Data.vocab=r[0];Data.pron=r[1];Data.lessons=r[2];Data.stories=r[3];Data.common=r[4];
  }catch(e){$("#app").innerHTML='<p class="card">Não foi possível carregar os dados. Abra o site por um servidor web, como o GitHub Pages, e recarregue a página.</p>';return}
  addEventListener("hashchange",route);route();
}
boot();
