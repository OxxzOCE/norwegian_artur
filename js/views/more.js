Views.mais=()=>{
  $("#app").innerHTML=`<h2>Mais</h2><p class="lede">Ferramentas e informações para completar seus estudos.</p><div class="grid">
  <a class="card tile" href="#pronuncia"><span class="rune" aria-hidden="true">ᚢ</span><h3>Pronúncia</h3><span class="pt">Alfabeto, sons e frases para treinar</span></a>
  <a class="card tile" href="#ferramentas"><span class="rune" aria-hidden="true">ᚾ</span><h3>Números, horas e datas</h3><span class="pt">Digite e ouça em norueguês</span></a>
  <a class="card tile" href="#sobre"><span class="rune" aria-hidden="true">ᛟ</span><h3>Sobre e meus dados</h3><span class="pt">Como estudar, fontes, backup do progresso</span></a></div>`;
};
const keys=()=>{try{return Object.keys(localStorage).filter(k=>k.startsWith("norsk.artur."))}catch(e){return[]}};
Views.sobre=()=>{
  $("#app").innerHTML=`<p><a href="#mais">← Mais</a></p><h2>Sobre este espaço</h2>
  <article class="card"><h3>Para quem é</h3><p>Para quem gosta de norueguês, de histórias e de mitologia nórdica e quer aprender sem pressa. O caminho vai do zero ao B2. São 21 lições passo a passo, 12 histórias com tradução (três por nível), exercícios e cartões de revisão.</p></article>
  <article class="card"><h3>Uma rotina simples</h3><p><b>15 minutos por dia</b> bastam: uma lição ou uma história, uma rodada de exercícios e a revisão com cartões. Ouça tudo em voz alta e repita. Voltar todo dia vale mais do que estudar muito um dia só.</p></article>
  <article class="card"><h3>Sobre o áudio</h3><p>As vozes vêm do seu aparelho. Se o som sair com sotaque estranho, instale uma voz norueguesa (<i>norsk bokmål</i>) nas configurações de texto para fala. O botão 🐢 e “Fala lenta” reduzem a velocidade.</p></article>
  <article class="card"><h3>Fontes</h3><p>As lições foram escritas para este site, conferidas com gramáticas de referência (Kirsti MacDonald, <i>Norsk grammatikk</i>; Strandskogen, <i>Norwegian: A Practical Grammar</i>; <i>Norwegian: A Comprehensive Grammar</i>). As histórias são recontos em norueguês atual de obras antigas: <i>Norske Folkeeventyr</i> e <i>Huldre-Eventyr</i> (Asbjørnsen e Moe), a <i>Edda</i> de Snorri Sturluson e <i>Peer Gynt</i> (Ibsen). Os textos originais são do século XIX ou mais antigos.</p>
  <p class="note">O conteúdo foi produzido com ajuda de inteligência artificial e pode ter erros. Se achar algo estranho, confirme com falantes nativos e avise o autor.</p></article>
  <article class="card"><h3>Seus dados</h3><p>Seu progresso fica salvo só neste aparelho. Para levar para outro, copie o código abaixo e cole lá em “Importar”.</p>
   <p><button class="btn" id="exp">Copiar código do progresso</button></p><textarea id="imp" rows="3" placeholder="Cole aqui um código para importar" aria-label="Código para importar"></textarea>
   <p><button class="chip" id="doimp">Importar</button> <button class="chip" id="wipe">Apagar meu progresso</button></p></article>
  <p class="note">Feito com carinho por Artur.</p>`;
  $("#exp").onclick=async()=>{const c=JSON.stringify(Object.fromEntries(keys().map(k=>[k,localStorage.getItem(k)])));try{await navigator.clipboard.writeText(c);toast("Código copiado.")}catch(e){$("#imp").value=c;toast("Copie o código da caixa abaixo.")}};
  $("#doimp").onclick=()=>{try{const o=JSON.parse($("#imp").value);const ks=Object.keys(o).filter(k=>k.startsWith("norsk.artur."));if(!ks.length)throw 0;ks.forEach(k=>localStorage.setItem(k,o[k]));toast("Progresso importado.");location.hash="#inicio"}catch(e){toast("Código inválido.")}};
  $("#wipe").onclick=()=>{if(confirm("Apagar todo o seu progresso neste aparelho? Isso não pode ser desfeito.")){keys().forEach(k=>localStorage.removeItem(k));toast("Progresso apagado.");location.hash="#inicio"}};
};
