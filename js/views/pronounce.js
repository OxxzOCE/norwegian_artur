Views.pronuncia=()=>{
  const {alpha,combos,practice}=Data.pron;
  $("#app").innerHTML=`<h2>Pronúncia</h2><p class="note" id="voiceNote">${Tale.note()}</p>
  <h3>O alfabeto</h3><ul class="letters">${alpha.map(([l,n,ex,tip])=>`<li class="card"><b>${esc(l)}</b><small>${esc(n)}</small><div>${esc(ex)} ${ex.startsWith("(")?"":spk(ex)}</div><p>${esc(tip)}</p></li>`).join("")}</ul>
  <h3 style="margin-top:1.4rem">Sons e combinações de letras</h3><ul class="words">${combos.map(([k,ex,tip])=>`<li class="w"><div><span class="no">${esc(k)}</span><span class="pt">${esc(ex)}</span><small>${esc(tip)}</small></div><div class="acts">${spk(ex.split(" · ")[0])}</div></li>`).join("")}</ul>
  <h3 style="margin-top:1.4rem">Fale em voz alta</h3><ul class="words">${practice.map(t=>`<li class="w"><span class="no">${esc(t)}</span><div class="acts">${spk(t)}${spk(t,1)}</div></li>`).join("")}</ul>`;
};
