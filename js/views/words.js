const CAT_NB={sau:"Saudações",pes:"Pessoas",pai:"Países e línguas",ver:"Verbos",per:"Perguntas",mat:"Comida e bebida",com:"Compras",din:"Dinheiro",out:"Palavras úteis",num:"Números"};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const row=(w,s)=>`<li class="w"><div><span class="no">${esc(w.no)}</span>${w.g?`<i>${esc(w.g)}</i>`:""}<span class="pt">${esc(w.pt)}</span>${w.pron?`<small>${esc(w.pron)}</small>`:""}</div><div class="acts">${spk(w.no)}<button class="star" data-save="${w.id}" aria-pressed="${s}" aria-label="Salvar palavra">${s?"★":"☆"}</button></div></li>`;
Views.palavras=()=>{
  const words=Data.vocab.words,st={q:"",cat:"alle"};
  const chips=[["alle","Todas"],["lagret","Salvas"],...Object.entries(CAT_NB)];
  $("#app").innerHTML=`<h2>Palavras</h2><p class="lede" id="count"></p>
  <input type="search" id="q" placeholder="Buscar em norueguês ou português" aria-label="Buscar">
  <div class="chips" id="chips">${chips.map(([k,l])=>`<button class="chip" data-cat="${k}" aria-pressed="${k==="alle"}">${l}</button>`).join("")}</div>
  <ul class="words" id="list"></ul>`;
  const draw=()=>{const sv=Progress.get().saved,q=norm(st.q.trim());
    const rows=words.filter(w=>(st.cat==="alle"||(st.cat==="lagret"?sv.includes(w.id):w.cat===st.cat))&&(!q||norm(w.no).includes(q)||norm(w.pt).includes(q)));
    $("#list").innerHTML=rows.length?rows.map(w=>row(w,sv.includes(w.id))).join(""):'<li class="empty">Nenhum resultado.</li>';
    $("#count").textContent=rows.length+" palavras e expressões"};
  $("#q").oninput=e=>{st.q=e.target.value;draw()};
  $("#chips").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;st.cat=b.dataset.cat;$$("#chips .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
  $("#list").onclick=e=>{const b=e.target.closest("[data-save]");if(b){Progress.toggleSaved(b.dataset.save);draw()}};
  draw();
};
