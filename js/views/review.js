const SRS={
  get(){return store.get("srs",{})},
  deck(){const p=Progress.get(),m=new Map();
    lessonsAll().filter(l=>p.done.includes(l.id)).flatMap(l=>l.vocab).forEach(([a,b])=>m.set(a,b));
    Object.entries(NB.get()).forEach(([a,v])=>m.set(a,v[0]));
    Data.vocab.words.filter(w=>p.saved.includes(w.id)||p.learned.includes(w.id)).forEach(w=>m.set(w.no,w.pt));return [...m]},
  due(){const s=this.get(),t=Progress.day();return this.deck().filter(([a])=>!s[a]||s[a].due<=t)},
  grade(k,ok){const s=this.get(),c=s[k]||{box:0},IV=[1,2,4,8,16,32],d=new Date();c.box=ok?Math.min(c.box+1,6):0;d.setDate(d.getDate()+(ok?IV[c.box-1]:0));c.due=Progress.day(d);s[k]=c;store.set("srs",s)}
};
Views.revisao=()=>{
  const q=shuf(SRS.due()).slice(0,20);let n=0,ok=0;
  if(!SRS.deck().length){$("#app").innerHTML=`<p><a href="#exercicios">← Exercícios</a></p><article class="card"><h3>Nenhum cartão ainda</h3><p>Conclua uma lição ou salve palavras com a estrela em Palavras, e elas aparecem aqui.</p></article>`;return}
  if(!q.length){$("#app").innerHTML=`<p><a href="#exercicios">← Exercícios</a></p><article class="card"><h3>Tudo em dia!</h3><p>Não há cartões para hoje. Volte amanhã.</p></article>`;return}
  const show=()=>{
    if(!q.length){Progress.add(ok);$("#app").innerHTML=`<h2>Revisão concluída</h2><p class="lede">${n} cartões revistos, ${ok} acertos (+${ok} pontos).</p><a class="btn" href="#exercicios">Voltar</a>`;return}
    const [a,b]=q[0];
    $("#app").innerHTML=`<p><a href="#exercicios">← Exercícios</a></p><h2>Revisão</h2><p class="note">${q.length} restantes</p><article class="card" style="text-align:center"><p class="big">${esc(a)}</p><p>${spk(a)}${spk(a,1)}</p><p class="pt" id="ans" hidden>${esc(b)}</p><button class="btn" id="rev">Mostrar tradução</button><p id="gr" hidden><button class="btn" id="no">Errei</button> <button class="btn" id="yes">Acertei</button></p></article>`;
    $("#rev").onclick=()=>{$("#ans").hidden=false;$("#gr").hidden=false;$("#rev").hidden=true};
    const go=r=>{SRS.grade(a,r);n++;q.shift();if(r)ok++;else q.push([a,b]);show()};
    $("#yes").onclick=()=>go(true);$("#no").onclick=()=>go(false);
  };
  show();
};
