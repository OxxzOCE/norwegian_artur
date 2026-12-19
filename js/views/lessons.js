Views.licoes=()=>{
  const done=Progress.get().done;
  $("#app").innerHTML=`<h2>Lições</h2><p class="lede">Nível A1, do zero. Faça na ordem: cada lição tem explicação, vocabulário, frases com áudio e um teste rápido.</p>`+
  Data.lessons.units.map(u=>`<h3>${esc(u.title)}</h3>`+u.lessons.map((l,i)=>`<a class="card" href="#${l.id}"><h3>${i+1}. ${esc(l.title)} ${done.includes(l.id)?"✓":""}</h3><span class="pt">${esc(l.goal)}</span></a>`).join("")).join("");
};
Views.licao=id=>{
  const L=Data.lessons.units.flatMap(u=>u.lessons).find(x=>x.id===id);if(!L){location.hash="#licoes";return}
  const was=Progress.get().done.includes(id),qs=L.quiz.map(([q,o,e])=>({q,e,a:o[0],o:[...o].sort(()=>Math.random()-.5)}));let n=0;
  const li=(a,b,s)=>`<li class="w"><div><span class="no">${esc(a)}</span><span class="pt">${esc(b)}</span></div><div class="acts">${spk(a)}${s?spk(a,1):""}</div></li>`;
  $("#app").innerHTML=`<p><a href="#licoes">← Lições</a></p><h2>${esc(L.title)}</h2><p class="lede">${esc(L.goal)}</p>
  ${L.sections.map(s=>`<article class="card"><h3>${esc(s.h)}</h3>${s.p.map(t=>`<p>${t}</p>`).join("")}</article>`).join("")}
  <h3>Vocabulário</h3><ul class="words">${L.vocab.map(([a,b])=>li(a,b)).join("")}</ul>
  <h3 style="margin-top:1.4rem">Frases</h3><ul class="words">${L.ex.map(([a,b])=>li(a,b,1)).join("")}</ul>
  <h3 style="margin-top:1.4rem">Teste rápido</h3><div id="quiz">${qs.map((x,i)=>`<div class="card q" data-i="${i}"><p><b>${esc(x.q)}</b></p>${x.o.map(t=>`<button class="chip opt" data-t="${esc(t)}">${esc(t)}</button>`).join("")}<p class="note fb"></p></div>`).join("")}</div>
  <button class="btn" id="fin" ${was?"":"disabled"}>${was?"Lição concluída ✓":"Concluir lição (+20)"}</button>`;
  $("#quiz").onclick=e=>{const b=e.target.closest(".opt"),c=b&&b.closest(".q");if(!b||c.dataset.done)return;c.dataset.done=1;const x=qs[c.dataset.i],ok=b.dataset.t===x.a;
    $$(".opt",c).forEach(o=>{o.disabled=true;if(o.dataset.t===x.a)o.classList.add("ok")});if(!ok)b.classList.add("bad");
    $(".fb",c).textContent=(ok?"Correto! ":"Quase. ")+x.e;if(++n===qs.length)$("#fin").disabled=false};
  $("#fin").onclick=()=>{if(Progress.complete(id,20))toast("Lição concluída! +20 pontos");location.hash="#licoes"};
};
