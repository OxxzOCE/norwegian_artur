const rnd=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>[...a].sort(()=>Math.random()-.5);
const nz=s=>s.toLowerCase().replace(/[.,!?;:«»"“”]/g,"").replace(/\s+/g," ").trim();
const clean=w=>w.replace(/[.,!?]/g,"");
const lessonsAll=()=>Data.lessons.units.flatMap(u=>u.lessons);
const unlocked=()=>{const all=lessonsAll(),d=Progress.get().done;let i=all.findIndex(l=>!d.includes(l.id));i=i<0?all.length:i+1;return all.slice(0,Math.max(2,i))};
const sents=()=>[...unlocked().flatMap(l=>l.ex),...(Data.stories?Data.stories.stories.filter(s=>Progress.get().done.includes("historia-"+s.id)).flatMap(s=>s.s):[])];
const pairs=()=>{const s=new Set(),t=new Set();return unlocked().flatMap(l=>l.vocab).filter(([a,b])=>!s.has(a)&&!t.has(b)&&s.add(a)&&t.add(b))};
const MODES={
 lacunas:{t:"Completar lacunas",d:"Escolha a palavra que falta na frase.",
  make(){const W=[...new Set(sents().flatMap(([s])=>s.split(" ").map(clean)))];
   return shuf(sents()).slice(0,8).map(([s,pt])=>{const ws=s.split(" "),c=ws.map((w,i)=>[clean(w),i]).filter(([w])=>w.length>2),[a,i]=rnd(c.length?c:[[clean(ws[0]),0]]);
    return {s,pt,ws,i,a,o:shuf([a,...shuf(W.filter(w=>w.toLowerCase()!==a.toLowerCase())).slice(0,3)])}})},
  show(q,b,end){b.innerHTML=`<p class="pt">${esc(q.pt)}</p><p class="big2">${esc(q.ws.map((w,k)=>k===q.i?w.replace(q.a,"_____"):w).join(" "))}</p>${q.o.map(t=>`<button class="chip opt" data-t="${esc(t)}">${esc(t)}</button>`).join("")}`;
   b.onclick=e=>{const x=e.target.closest(".opt");if(!x||x.disabled)return;const ok=x.dataset.t===q.a;$$(".opt",b).forEach(o=>{o.disabled=true;if(o.dataset.t===q.a)o.classList.add("ok")});if(!ok)x.classList.add("bad");end(ok,q.s)}}},
 ditado:{t:"Ditado",d:"Ouça a frase e escreva em norueguês.",
  make(){return shuf(sents()).slice(0,6).map(([s,pt])=>({s,pt}))},
  show(q,b,end){b.innerHTML=`<p>Ouça e escreva a frase em norueguês.</p><p>${spk(q.s)}${spk(q.s,1)}</p><input type="search" id="ans" placeholder="Digite aqui" autocomplete="off" autocapitalize="off" aria-label="Sua resposta"><p><button class="btn" id="chk">Verificar</button></p>`;
   const go=()=>end(nz($("#ans").value)===nz(q.s),`${q.s} (${q.pt})`);$("#chk").onclick=go;$("#ans").onkeydown=e=>e.key==="Enter"&&go()}},
 frases:{t:"Montar frases",d:"Toque nas palavras na ordem certa.",
  make(){return shuf(sents().filter(([s])=>s.split(" ").length>=3)).slice(0,6).map(([s,pt])=>({s,pt,w:shuf(s.split(" "))}))},
  show(q,b,end){const used=[];const draw=()=>{b.innerHTML=`<p class="pt">${esc(q.pt)}</p><p class="slot">${esc(used.map(i=>q.w[i]).join(" "))||"…"}</p>${q.w.map((w,i)=>`<button class="chip opt" data-i="${i}" ${used.includes(i)?"disabled":""}>${esc(w)}</button>`).join("")}<p><button class="chip" id="clr">Limpar</button> <button class="btn" id="chk">Verificar</button></p>`;
    $("#clr").onclick=()=>{used.length=0;draw()};$("#chk").onclick=()=>end(nz(used.map(i=>q.w[i]).join(" "))===nz(q.s),`${q.s}`)};
   b.onclick=e=>{const x=e.target.closest(".opt");if(x&&!x.disabled){used.push(+x.dataset.i);draw()}};draw()}},
 pares:{t:"Ligar pares",d:"Una cada palavra norueguesa ao seu significado.",
  make(){const V=shuf(pairs()),r=[];for(let i=0;i+4<=V.length&&r.length<3;i+=4)r.push({p:V.slice(i,i+4)});return r},
  show(q,b,end){let sel=null,m=0,left=0;const col=(k,l)=>`<div>${shuf(q.p).map(x=>`<button class="chip opt" data-side="${k}" data-k="${esc(x[l])}">${esc(x[l])}</button>`).join("")}</div>`;
   b.innerHTML=`<div class="pairs">${col("a",0)}${col("b",1)}</div>`;
   b.onclick=e=>{const x=e.target.closest(".opt");if(!x||x.disabled)return;
    if(x.dataset.side==="a"){$$(".sel",b).forEach(y=>y.classList.remove("sel"));sel=x;x.classList.add("sel");Tale.say(x.dataset.k);return}
    if(!sel)return;const pr=q.p.find(([a])=>a===sel.dataset.k);
    if(pr[1]===x.dataset.k){sel.disabled=x.disabled=true;sel.classList.replace("sel","ok");x.classList.add("ok");sel=null;if(++left===q.p.length)end(m===0,m?m+" erro(s) nesta rodada":"Sem erros!")}
    else{m++;x.classList.add("bad");setTimeout(()=>x.classList.remove("bad"),500)}}}},
 verbos:{t:"Conjugação de verbos",d:"Escreva o verbo no presente.",
  make(){const bad=["å være","å ha"],get=L=>L.flatMap(l=>l.vocab).filter(([n])=>/^å /.test(n)&&!bad.includes(n));let V=get(unlocked());if(V.length<3)V=get(lessonsAll());
   return shuf(V).slice(0,6).map(([n,pt])=>({n,pt,P:rnd(["jeg","du","han","hun","vi","de"]),a:n.slice(2)+"r"}))},
  show(q,b,end){b.innerHTML=`<p class="pt">Presente de <b>${esc(q.n)}</b> (${esc(q.pt)})</p><p class="big2">${q.P} ______</p><input type="search" id="ans" placeholder="Digite o verbo" autocomplete="off" autocapitalize="off" aria-label="Sua resposta"><p><button class="btn" id="chk">Verificar</button></p>`;
   const go=()=>end(nz($("#ans").value)===q.a,`${q.P} ${q.a}`);$("#chk").onclick=go;$("#ans").onkeydown=e=>e.key==="Enter"&&go()}}
};
Views.exercicios=()=>{
  const due=SRS.due().length;
  $("#app").innerHTML=`<h2>Exercícios</h2><p class="lede">O conteúdo vem das lições que você já liberou. Cada acerto vale 2 pontos.</p>
  <a class="card" href="#revisao"><h3>Revisão com cartões</h3><span class="pt">${due?`${due} cartões para revisar hoje.`:"Palavras das lições concluídas e das salvas ficam aqui."}</span></a>`+
  Object.entries(MODES).map(([k,m])=>`<a class="card" href="#ex-${k}"><h3>${m.t}</h3><span class="pt">${m.d}</span></a>`).join("");
};
Views.ex=raw=>{
  const M=MODES[raw.slice(3)];if(!M){location.hash="#exercicios";return}
  const qs=M.make();let i=0,ok=0;
  const next=()=>{
    if(i>=qs.length){Progress.add(ok*2);$("#app").innerHTML=`<h2>Fim da rodada</h2><p class="lede">Você acertou ${ok} de ${qs.length} (+${ok*2} pontos).</p><button class="btn" id="again">Outra rodada</button> <a class="chip" href="#exercicios">Voltar</a>`;$("#again").onclick=()=>Views.ex(raw);return}
    let fin=false;
    $("#app").innerHTML=`<p><a href="#exercicios">← Exercícios</a></p><h2>${M.t}</h2><p class="note">Pergunta ${i+1} de ${qs.length}</p><div id="box" class="card"></div><p id="fb" class="note"></p><button class="btn" id="nx" hidden>Próxima</button>`;
    M.show(qs[i],$("#box"),(r,msg)=>{if(fin)return;fin=true;if(r)ok++;$("#fb").textContent=(r?"Correto! ":"Quase. ")+msg;$("#nx").hidden=false;$("#nx").focus()});
    $("#nx").onclick=()=>{i++;next()};
  };
  if(!qs.length){$("#app").innerHTML=`<p class="card">Ainda não há conteúdo suficiente para este exercício. Conclua mais lições.</p>`;return}
  next();
};
