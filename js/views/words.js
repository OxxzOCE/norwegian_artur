const CAT_NB={sau:"Saudações",pes:"Pessoas",fam:"Família",pai:"Países e línguas",ver:"Verbos",per:"Perguntas",mat:"Comida e bebida",com:"Compras",din:"Dinheiro",num:"Números",cor:"Cores",nat:"Natureza",mit:"Mitos e lendas",out:"Palavras úteis"};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const wordInfo=w=>`<div><span class="no">${esc(w.no)}</span>${w.g?`<i>${esc(w.g)}</i>`:""}<span class="pt">${esc(w.pt)}</span>${w.pron?`<small>${esc(w.pron)}</small>`:""}</div>`;
const row=(w,s)=>`<li class="w">${wordInfo(w)}<div class="acts">${spk(w.no)}<button class="star" data-save="${w.id}" aria-pressed="${s}" aria-label="${s?"Remover do caderno":"Salvar no caderno"}">${s?"★":"☆"}</button></div></li>`;
const rowNb=([no,[pt,pr]])=>`<li class="w">${wordInfo({no,pt,pron:pr})}<div class="acts">${spk(no)}<button class="star" data-unsave="${esc(no)}" aria-label="Remover do caderno">✕</button></div></li>`;
Views.palavras=()=>{
  const words=Data.vocab.words,st={q:"",cat:"alle"};
  const chips=[["alle","Todas"],["lagret","Meu caderno"],...Object.entries(CAT_NB)];
  $("#app").innerHTML=`<h2>Palavras</h2><p class="lede" id="count"></p>
  <input type="search" id="q" placeholder="Buscar em norueguês ou português" aria-label="Buscar">
  <div class="chips" id="chips">${chips.map(([k,l])=>`<button class="chip" data-cat="${k}" aria-pressed="${k==="alle"}">${l}</button>`).join("")}</div>
  <ul class="words" id="list"></ul>`;
  const draw=()=>{const sv=Progress.get().saved,q=norm(st.q.trim()),nb=Object.entries(NB.get());
    const hit=(a,b)=>!q||norm(a).includes(q)||norm(b).includes(q);
    const rows=words.filter(w=>(st.cat==="alle"||(st.cat==="lagret"?sv.includes(w.id):w.cat===st.cat))&&hit(w.no,w.pt));
    let html=rows.map(w=>row(w,sv.includes(w.id))).join(""),n=rows.length;
    if(st.cat==="lagret"){const r2=nb.filter(([a,[b]])=>hit(a,b));html+=r2.map(rowNb).join("");n+=r2.length;
      if(!n&&!q)html='<li class="empty">Seu caderno está vazio. Toque na estrela ☆ de uma palavra, ou salve palavras enquanto lê as histórias. Elas também entram na revisão com cartões.</li>'}
    $("#list").innerHTML=html||'<li class="empty">Nenhum resultado.</li>';
    $("#count").textContent=n+(n===1?" palavra ou expressão":" palavras e expressões")};
  $("#q").oninput=e=>{st.q=e.target.value;draw()};
  $("#chips").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;st.cat=b.dataset.cat;$$("#chips .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
  $("#list").onclick=e=>{const b=e.target.closest("[data-save]"),u=e.target.closest("[data-unsave]");if(b){Progress.toggleSaved(b.dataset.save);draw()}if(u){NB.remove(u.dataset.unsave);draw()}};
  draw();
};
