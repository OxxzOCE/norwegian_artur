function dailyWord(){const pool=Data.vocab.words.filter(w=>w.cat!=="num"&&!/\s/.test(w.no));return pool[Math.floor(Date.now()/864e5)%pool.length]}
const stat=(n,l)=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`;
Views.inicio=()=>{
  const p=Progress.get(),w=dailyWord(),done=p.learned.includes(w.id);
  $("#app").innerHTML=`
  <h2>Boas-vindas</h2><p class="lede">Aprenda norueguês passo a passo. Toque no alto-falante para ouvir a pronúncia.</p>
  <div class="stats" id="stats">${stat(p.points,"pontos")}${stat(p.streak,"dias seguidos")}${stat(p.learned.length,"palavras aprendidas")}</div>
  <article class="card"><h3>Palavra do dia</h3>
    <p class="big">${esc(w.no)} ${spk(w.no)} ${spk(w.no,1)}</p>
    <p class="pt">${esc(w.pt)}${w.g?` <i>(${esc(w.g)})</i>`:""}</p>${w.pron?`<p class="pron">${esc(w.pron)}</p>`:""}
    <button class="btn" id="learn" ${done?"disabled":""}>${done?"Aprendida ✓":"Já aprendi (+5)"}</button></article>
  <a class="card" href="#licoes"><h3>Lições</h3><span class="pt">Comece do zero: gramática e frases úteis, passo a passo.</span></a>
  <a class="card" href="#palavras"><h3>Palavras</h3><span class="pt">Busque, ouça e salve palavras e expressões.</span></a>
  <a class="card" href="#pronuncia"><h3>Pronúncia</h3><span class="pt">O alfabeto, os sons e frases para praticar.</span></a>`;
  $("#learn").onclick=()=>{const q=Progress.learn(w.id);$("#learn").disabled=true;$("#learn").textContent="Aprendida ✓";$("#stats").innerHTML=stat(q.points,"pontos")+stat(q.streak,"dias seguidos")+stat(q.learned.length,"palavras aprendidas");toast("Muito bem! +5 pontos")};
};
