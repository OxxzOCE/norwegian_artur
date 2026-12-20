const stat=(n,l)=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`;
function dailyWord(){const pool=Data.vocab.words.filter(w=>w.cat!=="num"&&!/\s/.test(w.no)&&w.pron);return pool[Math.floor(Date.now()/864e5)%pool.length]}
const known=()=>{const p=Progress.get();return new Set([...p.learned,...p.saved,...Object.keys(NB.get())]).size};
Views.inicio=()=>{
  const p=Progress.get(),w=dailyWord(),done=p.learned.includes(w.id),nl=Path.next(),ns=Path.nextStory(),due=SRS.due().length;
  const lv=Path.levels().map(x=>`<li class="lv-row"><span class="lvl">${x.lv}</span>${bar(x.n,x.t)}<span class="note">${x.t?`${x.n} de ${x.t}`:"em breve"}${x.t?` · ${x.ls?x.ls+" lições":"lições em breve"}, ${x.ss} histórias`:""}</span></li>`).join("");
  $("#app").innerHTML=`
  <section class="hero card"><div class="rune hero-rune" aria-hidden="true">ᚾᛟᚱᛊᚲ</div><h2>Velkommen!</h2>
    <p class="lede">Bem-vindo(a) ao seu cantinho de norueguês: lições, histórias, mitos e exercícios para aprender no seu ritmo.</p>
    ${nl?`<a class="btn" href="#${nl.id}">${p.done.some(x=>x.startsWith("licao-"))?"Continuar":"Começar"}: ${esc(nl.title)}</a>`:`<a class="btn" href="#historias">Ler uma história</a>`}</section>
  <div class="stats" id="stats">${stat(p.points,"pontos")}${stat(p.streak,"dias seguidos")}${stat(known(),"palavras suas")}</div>
  <article class="card"><h3>Palavra do dia</h3>
    <p class="big">${esc(w.no)} ${spk(w.no)} ${spk(w.no,1)}</p>
    <p class="pt">${esc(w.pt)}${w.g?` <i>(${esc(w.g)})</i>`:""}</p>${w.pron?`<p class="pron">${esc(w.pron)}</p>`:""}
    <button class="btn" id="learn" ${done?"disabled":""}>${done?"Aprendida ✓":"Já aprendi (+5)"}</button></article>
  <article class="card"><h3>Sua trilha</h3><ul class="levels">${lv}</ul></article>
  <div class="grid">
    ${ns?`<a class="card tile" href="#historia-${ns.id}"><span class="rune" aria-hidden="true">ᛊ</span><h3>Próxima história</h3><span class="pt">${esc(ns.title)} · ${ns.lv}</span></a>`:""}
    <a class="card tile" href="${due?"#revisao":"#exercicios"}"><span class="rune" aria-hidden="true">ᛉ</span><h3>${due?"Revisar cartões":"Exercícios"}</h3><span class="pt">${due?due+" para hoje":"Lacunas, ditado, frases e mais"}</span></a>
    <a class="card tile" href="#palavras"><span class="rune" aria-hidden="true">ᚹ</span><h3>Palavras</h3><span class="pt">Busque, ouça e salve</span></a>
    <a class="card tile" href="#ferramentas"><span class="rune" aria-hidden="true">ᚾ</span><h3>Números, horas e datas</h3><span class="pt">Escreva e ouça em norueguês</span></a>
  </div>`;
  $("#learn").onclick=()=>{const q=Progress.learn(w.id);$("#learn").disabled=true;$("#learn").textContent="Aprendida ✓";$("#stats").innerHTML=stat(q.points,"pontos")+stat(q.streak,"dias seguidos")+stat(known(),"palavras suas");toast("Muito bem! +5 pontos")};
};
