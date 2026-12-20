const ROUTES=[["inicio","ᚺ","Início"],["licoes","ᛚ","Lições"],["palavras","ᚹ","Palavras"],["pronuncia","ᚢ","Pronúncia"],["exercicios","ᛉ","Exercícios"],["historias","ᛊ","Histórias"]];
const SOON={exercicios:["Exercícios","Completar lacunas, ditado, montar frases, ligar pares, conjugação de verbos e cartões de revisão.","Chega na parte 3"],historias:["Histórias","Lendas, contos e mitos noruegueses de A1 a B2, com tradução.","Chega na parte 4"]};
Views.snart=r=>{const [t,d,w]=SOON[r[0]];$("#app").innerHTML=`<article class="card soon"><div class="rune" aria-hidden="true">ᛟ</div><h2>${t}</h2><p class="pt">${d}</p><p class="note">${w}</p></article>`};
function route(){
  const raw=location.hash.slice(1)||"inicio",lic=raw.startsWith("licao-"),exr=raw.startsWith("ex-")||raw==="revisao",id=lic?"licoes":exr?"exercicios":raw,r=ROUTES.find(x=>x[0]===id)||ROUTES[0];
  $$("#tabs a").forEach(a=>a.dataset.r===r[0]?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  lic?Views.licao(raw):raw==="revisao"?Views.revisao():exr?Views.ex(raw):(Views[r[0]]||(()=>Views.snart(r)))();
  document.title=r[2]+" · Norsk · Artur";window.scrollTo(0,0);
}
async function boot(){
  $("#yr").textContent=new Date().getFullYear();
  $("#tabs").innerHTML=ROUTES.map(([k,ic,l])=>`<a href="#${k}" data-r="${k}"><span class="rune" aria-hidden="true">${ic}</span>${l}</a>`).join("");
  const sl=$("#slow");sl.setAttribute("aria-pressed",Tale.slow);
  sl.onclick=()=>{Tale.slow=!Tale.slow;store.set("slow",Tale.slow);sl.setAttribute("aria-pressed",Tale.slow)};
  try{
    const [v,p,l]=await Promise.all(["vocab","pronunciation","lessons"].map(f=>fetch(`data/${f}.json`).then(r=>r.json())));
    Data.vocab=v;Data.pron=p;Data.lessons=l;
  }catch(e){$("#app").innerHTML='<p class="card">Não foi possível carregar os dados. Abra o site por um servidor web, como o GitHub Pages.</p>';return}
  addEventListener("hashchange",route);route();
}
boot();
