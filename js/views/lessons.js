Views.licoes=()=>{
  const d=Progress.get().done,all=Path.lessons(),nx=Path.next();
  $("#app").innerHTML=`<h2>Lições</h2><p class="lede">Siga a ordem. Cada lição tem explicação, vocabulário, frases com áudio e um teste rápido. Ao concluir, a próxima se abre também nos exercícios.</p>`+
  Data.lessons.units.map(u=>{const n=u.lessons.filter(l=>d.includes(l.id)).length;
    return `<section class="unit"><h3><span class="lvl">${u.lv}</span>${esc(u.title)}</h3><div class="unit-bar">${bar(n,u.lessons.length)}<span class="note">${n}/${u.lessons.length}</span></div>`+
    u.lessons.map(l=>{const ok=d.includes(l.id);return `<a class="card lesson${ok?" done":""}${nx&&nx.id===l.id?" next":""}" href="#${l.id}"><span class="num">${ok?"✓":all.indexOf(l)+1}</span><div><h3>${esc(l.title)}</h3><span class="pt">${esc(l.goal)}</span></div></a>`}).join("")+`</section>`}).join("")+
  `<p class="note">Do A1 ao B2: 5 unidades e 21 lições. Para cada nível há também histórias na aba Histórias.</p>`;
};
Views.licao=id=>{
  const all=Path.lessons(),ix=all.findIndex(x=>x.id===id),L=all[ix];if(!L){location.hash="#licoes";return}
  const u=Path.unitOf(id),prev=all[ix-1],next=all[ix+1],was=Progress.get().done.includes(id),qs=L.quiz.map(([q,o,e])=>({q,e,a:o[0],o:shuf(o)}));let n=0;
  const li=(a,b,s)=>`<li class="w"><div><span class="no">${esc(a)}</span><span class="pt">${esc(b)}</span></div><div class="acts">${spk(a)}${s?spk(a,1):""}</div></li>`;
  $("#app").innerHTML=`<p><a href="#licoes">← Lições</a></p><h2>${esc(L.title)}</h2><p class="lede"><span class="lvl">${u.lv}</span>Lição ${ix+1} de ${all.length}. ${esc(L.goal)}</p>
  ${L.sections.map(s=>`<article class="card"><h3>${esc(s.h)}</h3>${s.p.map(t=>`<p>${t}</p>`).join("")}</article>`).join("")}
  <h3>Vocabulário</h3><ul class="words">${L.vocab.map(([a,b])=>li(a,b)).join("")}</ul>
  <h3 class="gap">Frases</h3><ul class="words">${L.ex.map(([a,b])=>li(a,b,1)).join("")}</ul>
  <h3 class="gap">Teste rápido</h3><div id="quiz">${qs.map((x,i)=>`<div class="card q" data-i="${i}"><p><b>${esc(x.q)}</b></p>${x.o.map(t=>`<button class="chip opt" data-t="${esc(t)}">${esc(t)}</button>`).join("")}<p class="note fb"></p></div>`).join("")}</div>
  <button class="btn" id="fin" ${was?"":"disabled"}>${was?"Lição concluída ✓":"Concluir lição (+20)"}</button>
  <nav class="pn">${prev?`<a href="#${prev.id}">← ${esc(prev.title)}</a>`:"<span></span>"}${next?`<a href="#${next.id}">${esc(next.title)} →</a>`:"<span></span>"}</nav>`;
  $("#quiz").onclick=e=>{const b=e.target.closest(".opt"),c=b&&b.closest(".q");if(!b||c.dataset.done)return;c.dataset.done=1;const x=qs[c.dataset.i],ok=b.dataset.t===x.a;
    $$(".opt",c).forEach(o=>{o.disabled=true;if(o.dataset.t===x.a)o.classList.add("ok")});if(!ok)b.classList.add("bad");
    $(".fb",c).textContent=(ok?"Correto! ":"Quase. ")+x.e;if(++n===qs.length)$("#fin").disabled=false};
  $("#fin").onclick=()=>{if(Progress.complete(id,20))toast("Lição concluída! +20 pontos");location.hash=next?"#"+next.id:"#licoes"};
};
