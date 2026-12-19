const CAT_NB={sau:"Hilsener",pes:"Personer",pai:"Land og språk",ver:"Verb",per:"Spørsmål",mat:"Mat og drikke",com:"Handling",din:"Penger",out:"Nyttige ord",num:"Tall"};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const row=(w,s)=>`<li class="w"><div><span class="no">${esc(w.no)}</span>${w.g?`<i>${esc(w.g)}</i>`:""}<span class="pt">${esc(w.pt)}</span>${w.pron?`<small>${esc(w.pron)}</small>`:""}</div><div class="acts">${spk(w.no)}<button class="star" data-save="${w.id}" aria-pressed="${s}" aria-label="Lagre ordet">${s?"★":"☆"}</button></div></li>`;
Views.ord=()=>{
  const words=Data.vocab.words,st={q:"",cat:"alle"};
  const chips=[["alle","Alle"],["lagret","Lagrede"],...Object.entries(CAT_NB)];
  $("#app").innerHTML=`<h2>Ord</h2><p class="lede" id="count"></p>
  <input type="search" id="q" placeholder="Søk på norsk eller portugisisk" aria-label="Søk">
  <div class="chips" id="chips">${chips.map(([k,l])=>`<button class="chip" data-cat="${k}" aria-pressed="${k==="alle"}">${l}</button>`).join("")}</div>
  <ul class="words" id="list"></ul>`;
  const draw=()=>{const sv=Progress.get().saved,q=norm(st.q.trim());
    const rows=words.filter(w=>(st.cat==="alle"||(st.cat==="lagret"?sv.includes(w.id):w.cat===st.cat))&&(!q||norm(w.no).includes(q)||norm(w.pt).includes(q)));
    $("#list").innerHTML=rows.length?rows.map(w=>row(w,sv.includes(w.id))).join(""):'<li class="empty">Ingen treff.</li>';
    $("#count").textContent=rows.length+" ord og uttrykk"};
  $("#q").oninput=e=>{st.q=e.target.value;draw()};
  $("#chips").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;st.cat=b.dataset.cat;$$("#chips .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
  $("#list").onclick=e=>{const b=e.target.closest("[data-save]");if(b){Progress.toggleSaved(b.dataset.save);draw()}};
  draw();
};
