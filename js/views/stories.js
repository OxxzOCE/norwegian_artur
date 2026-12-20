const NB={get:()=>store.get("nb",{}),add(w,v){const n=this.get();n[w.toLowerCase()]=v;store.set("nb",n)},has(w){return w.toLowerCase() in this.get()},remove(w){const n=this.get();delete n[w.toLowerCase()];store.set("nb",n)}};
const Look={m:null,
  build(){const m=new Map(),add=(k,pt,pr)=>{k=k.toLowerCase().replace(/^å /,"");if(!m.has(k))m.set(k,[pt,pr||""])};
    Data.vocab.words.forEach(w=>add(w.no,w.pt,w.pron));lessonsAll().forEach(l=>l.vocab.forEach(([n,p])=>add(n,p)));this.m=m},
  get(S,w){const k=w.toLowerCase();if(!this.m)this.build();return S.g[k]||(Data.common&&Data.common[k])||this.m.get(k)||null}};
function mountQuiz(box,items,onAll){const qs=items.map(([q,o,e])=>({q,e,a:o[0],o:shuf(o)}));let n=0;
  box.innerHTML=qs.map((x,i)=>`<div class="card q" data-i="${i}"><p><b>${esc(x.q)}</b></p>${x.o.map(t=>`<button class="chip opt" data-t="${esc(t)}">${esc(t)}</button>`).join("")}<p class="note fb"></p></div>`).join("");
  box.onclick=e=>{const b=e.target.closest(".opt"),c=b&&b.closest(".q");if(!b||c.dataset.done)return;c.dataset.done=1;const x=qs[c.dataset.i],ok=b.dataset.t===x.a;
    $$(".opt",c).forEach(o=>{o.disabled=true;if(o.dataset.t===x.a)o.classList.add("ok")});if(!ok)b.classList.add("bad");
    $(".fb",c).textContent=(ok?"Correto! ":"Quase. ")+x.e;if(++n===qs.length)onAll()}}
document.addEventListener("click",e=>{const c=$("#wc");if(c&&!c.hidden&&!e.target.closest("#wc,.wd"))c.hidden=true});
document.addEventListener("keydown",e=>{const c=$("#wc");if(e.key==="Escape"&&c)c.hidden=true});
Views.historias=()=>{
  const done=Progress.get().done,st={lv:"todas"};
  $("#app").innerHTML=`<h2>Histórias</h2><p class="lede">Lendas e contos noruegueses no seu nível. Toque em qualquer palavra para ver a tradução e ouvir a pronúncia.</p>
  <div class="chips" id="lv">${["todas",...LEVELS].map(l=>`<button class="chip" data-l="${l}" aria-pressed="${l==="todas"}">${l==="todas"?"Todas":l}</button>`).join("")}</div><div id="sl"></div>`;
  const draw=()=>{$("#sl").innerHTML=Data.stories.stories.filter(s=>st.lv==="todas"||s.lv===st.lv).map(s=>`<a class="card" href="#historia-${s.id}"><h3><span class="lvl">${s.lv}</span>${esc(s.title)} ${done.includes("historia-"+s.id)?"✓":""}</h3><span class="pt">${esc(s.sum)}</span><p class="note">${s.s.reduce((n,x)=>n+x[0].split(" ").length,0)} palavras · ${esc(s.tag)}</p></a>`).join("")||'<p class="empty">Nenhuma história neste nível ainda.</p>'};
  $("#lv").onclick=e=>{const b=e.target.closest("[data-l]");if(!b)return;st.lv=b.dataset.l;$$("#lv .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};draw();
};
Views.historia=raw=>{
  const S=Data.stories.stories.find(x=>"historia-"+x.id===raw);if(!S){location.hash="#historias";return}
  const was=Progress.get().done.includes(raw),tr=store.get("tr",true),lines=S.s.map(x=>x[0]);let cur=null,playing=false;
  const wrap=s=>s.split(/([\p{L}-]+)/u).map((t,i)=>i%2?`<span class="wd" data-w="${esc(t)}">${esc(t)}</span>`:esc(t)).join("");
  $("#app").innerHTML=`<p><a href="#historias">← Histórias</a></p><h2>${esc(S.title)}</h2><p class="lede"><span class="lvl">${S.lv}</span>${esc(S.tag)}</p>
  <div class="bar"><button class="chip" id="trb" aria-pressed="${tr}">Tradução</button><button class="chip" id="all">▶ Ouvir tudo</button></div>
  <article class="card story ${tr?"":"notr"}" id="tx">${S.s.map(([n,p],i)=>`<div class="sn"><div class="no-line">${spk(n)}<span class="nt">${wrap(n)}</span></div><p class="tr">${esc(p)}</p></div>`).join("")}</article>
  <p class="note">Fonte: ${esc(S.src)} Texto escrito para este site.</p>
  <h3>Teste de compreensão</h3><div id="quiz"></div>
  <button class="btn" id="fin" ${was?"":"disabled"}>${was?"História concluída ✓":"Concluir história (+15)"}</button><div class="wc" id="wc" hidden></div>`;
  $("#trb").onclick=()=>{const on=$("#trb").getAttribute("aria-pressed")!=="true";store.set("tr",on);$("#trb").setAttribute("aria-pressed",on);$("#tx").classList.toggle("notr",!on)};
  const reset=()=>{playing=false;const b=$("#all");if(b)b.textContent="▶ Ouvir tudo";$$(".sn").forEach(x=>x.classList.remove("now"))};
  $("#all").onclick=()=>{if(playing){Tale.stop();reset();return}if(!Tale.has){toast("Seu navegador não tem voz sintética.");return}playing=true;$("#all").textContent="■ Parar";
    Tale.queue(lines,i=>{$$(".sn").forEach(x=>x.classList.remove("now"));if(i<0){reset();return}const el=$$(".sn")[i];if(!el)return;el.classList.add("now");el.scrollIntoView({block:"center",behavior:"smooth"})})};
  $("#tx").onclick=e=>{const w=e.target.closest(".wd");if(!w)return;const k=w.dataset.w;cur=[k,Look.get(S,k)];Tale.say(k);const g=cur[1],c=$("#wc");c.hidden=false;
    c.innerHTML=`<button class="x" id="wx" aria-label="Fechar">✕</button><p class="big">${esc(k)}</p>${g?`<p class="pt">${esc(g[0])}</p>${g[1]?`<p class="pron">${esc(g[1])}</p>`:""}`:`<p class="note">Sem tradução no glossário desta história. Ative o botão Tradução para ver a frase.</p>`}<p>${spk(k)}${spk(k,1)} ${g?`<button class="chip" id="sv">${NB.has(k)?"Salvo ✓":"Salvar no caderno"}</button>`:""}</p>`};
  $("#wc").onclick=e=>{if(e.target.id==="wx")$("#wc").hidden=true;if(e.target.id==="sv"&&cur&&cur[1]){NB.add(cur[0],cur[1]);Progress.touch();e.target.textContent="Salvo ✓"}};
  const all=Data.stories.stories,nx=all[all.indexOf(S)+1];if(nx)$("#fin").insertAdjacentHTML("afterend",`<p><a class="chip" href="#historia-${nx.id}">Próxima história: ${esc(nx.title)} →</a></p>`);
  mountQuiz($("#quiz"),S.q,()=>$("#fin").disabled=false);
  $("#fin").onclick=()=>{if(Progress.complete(raw,15))toast("História concluída! +15 pontos");location.hash="#historias"};
};
