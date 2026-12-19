const ROUTES=[["hjem","ᚺ","Hjem"],["ord","ᚹ","Ord"],["uttale","ᚢ","Uttale"],["ovelser","ᛉ","Øvelser"],["historier","ᛊ","Historier"],["notatbok","ᚾ","Notatbok"]];
const SOON={ovelser:["Øvelser","Hull i setninger, diktat, setningsbygging, par og verbbøying.","Kommer i del 3"],historier:["Historier","Norske sagn, eventyr og myter, fra A1 til B2, med oversettelse.","Kommer i del 4"],notatbok:["Notatbok","Dine lagrede ord og kort med gjentatt repetisjon.","Kommer i del 3"]};
Views.snart=r=>{const [t,d,w]=SOON[r[0]];$("#app").innerHTML=`<article class="card soon"><div class="rune" aria-hidden="true">ᛟ</div><h2>${t}</h2><p class="pt">${d}</p><p class="note">${w}</p></article>`};
function route(){
  const id=location.hash.slice(1)||"hjem",r=ROUTES.find(x=>x[0]===id)||ROUTES[0];
  $$("#tabs a").forEach(a=>a.dataset.r===r[0]?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  (Views[r[0]]||(()=>Views.snart(r)))();
  document.title=r[2]+" · Norsk · Artur";window.scrollTo(0,0);
}
async function boot(){
  $("#yr").textContent=new Date().getFullYear();
  $("#tabs").innerHTML=ROUTES.map(([k,ic,l])=>`<a href="#${k}" data-r="${k}"><span class="rune" aria-hidden="true">${ic}</span>${l}</a>`).join("");
  const sl=$("#slow");sl.setAttribute("aria-pressed",Tale.slow);
  sl.onclick=()=>{Tale.slow=!Tale.slow;store.set("slow",Tale.slow);sl.setAttribute("aria-pressed",Tale.slow)};
  try{
    const [v,p]=await Promise.all(["vocab","pronunciation"].map(f=>fetch(`data/${f}.json`).then(r=>r.json())));
    Data.vocab=v;Data.pron=p;
  }catch(e){$("#app").innerHTML='<p class="card">Kunne ikke laste dataene. Åpne siden via en nettserver, for eksempel GitHub Pages.</p>';return}
  addEventListener("hashchange",route);route();
}
boot();
