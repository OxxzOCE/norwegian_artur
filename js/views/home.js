function dailyWord(){const pool=Data.vocab.words.filter(w=>w.cat!=="num"&&!/\s/.test(w.no));return pool[Math.floor(Date.now()/864e5)%pool.length]}
const stat=(n,l)=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`;
Views.hjem=()=>{
  const p=Progress.get(),w=dailyWord(),done=p.learned.includes(w.id);
  $("#app").innerHTML=`
  <h2>Velkommen</h2><p class="lede">Lær norsk steg for steg. Trykk på høyttaleren for å høre uttalen.</p>
  <div class="stats" id="stats">${stat(p.points,"poeng")}${stat(p.streak,"dager på rad")}${stat(p.learned.length,"ord lært")}</div>
  <article class="card"><h3>Dagens ord</h3>
    <p class="big">${esc(w.no)} ${spk(w.no)} ${spk(w.no,1)}</p>
    <p class="pt">${esc(w.pt)}${w.g?` <i>(${esc(w.g)})</i>`:""}</p>${w.pron?`<p class="pron">${esc(w.pron)}</p>`:""}
    <button class="btn" id="learn" ${done?"disabled":""}>${done?"Lært ✓":"Jeg har lært det (+5)"}</button></article>
  <a class="card" href="#ord"><h3>Ord</h3><span class="pt">Søk, lytt og lagre ord og uttrykk.</span></a>
  <a class="card" href="#uttale"><h3>Uttale</h3><span class="pt">Alfabetet, lydene og setninger å øve på.</span></a>`;
  $("#learn").onclick=()=>{const q=Progress.learn(w.id);$("#learn").disabled=true;$("#learn").textContent="Lært ✓";$("#stats").innerHTML=stat(q.points,"poeng")+stat(q.streak,"dager på rad")+stat(q.learned.length,"ord lært");toast("Bra jobba! +5 poeng")};
};
