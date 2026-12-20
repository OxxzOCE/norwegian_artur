const N1=["null","en","to","tre","fire","fem","seks","sju","åtte","ni","ti","elleve","tolv","tretten","fjorten","femten","seksten","sytten","atten","nitten"];
const N10=["","","tjue","tretti","førti","femti","seksti","sytti","åtti","nitti"];
const ORD=["","første","andre","tredje","fjerde","femte","sjette","sjuende","åttende","niende","tiende","ellevte","tolvte","trettende","fjortende","femtende","sekstende","syttende","attende","nittende","tjuende","tjueførste","tjueandre","tjuetredje","tjuefjerde","tjuefemte","tjuesjette","tjuesjuende","tjueåttende","tjueniende","trettiende","trettiførste"];
const DAYS=["søndag","mandag","tirsdag","onsdag","torsdag","fredag","lørdag"];
const MONTHS=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"];
const u100=n=>n<20?N1[n]:N10[Math.floor(n/10)]+(n%10?N1[n%10]:"");
function g999(n,higher){const h=Math.floor(n/100),r=n%100,o=[];
  if(h)o.push(h===1&&!higher?"hundre":(h===1?"ett":N1[h])+" hundre");
  if(r)o.push((h||higher?"og ":"")+u100(r));return o.join(" ")}
function nor(n){if(n===0)return"null";const th=Math.floor(n/1000),r=n%1000,o=[];
  if(th)o.push(th===1?(r?"ett tusen":"tusen"):g999(th,false)+" tusen");
  if(r)o.push(g999(r,!!th));return o.join(" ")}
function norYear(y){if(y>=1100&&y<=1999){const a=Math.floor(y/100),b=y%100;return N1[a]+" "+(b===0?"hundre":b<10?"hundre og "+N1[b]:u100(b))}return nor(y)}
function klokka(H,M){const hh=x=>{x=(x%12)||12;return x===1?"ett":N1[x]},m=n=>n===1?"ett":nor(n);
  if(M===0)return hh(H);if(M===15)return"kvart over "+hh(H);if(M===45)return"kvart på "+hh(H+1);if(M===30)return"halv "+hh(H+1);
  if(M<15)return m(M)+" over "+hh(H);if(M<30)return m(30-M)+" på halv "+hh(H+1);if(M<45)return m(M-30)+" over halv "+hh(H+1);return m(60-M)+" på "+hh(H+1)}
const part=H=>H<6?"om natten":H<12?"om morgenen":H<18?"om ettermiddagen":"om kvelden";
const out=(t,extra)=>`<p class="big2">${esc(t)} ${spk(t)}${spk(t,1)}</p>${extra?`<p class="note">${extra}</p>`:""}`;
Views.ferramentas=()=>{
  const now=new Date(),pad=n=>String(n).padStart(2,"0"),iso=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`,hm=`${pad(now.getHours())}:${pad(now.getMinutes())}`;
  $("#app").innerHTML=`<p><a href="#mais">← Mais</a></p><h2>Números, horas e datas</h2><p class="lede">Digite e ouça como se diz em norueguês. Ótimo para treinar o que você vê no dia a dia.</p>
  <article class="card"><h3>Números</h3><label class="fl">Um número de 0 a 999 999<input type="number" id="nn" inputmode="numeric" min="0" max="999999" value="453"></label>
   <div class="chips" id="nq">${[7,12,21,100,453,1305,2026].map(n=>`<button class="chip" data-n="${n}">${n}</button>`).join("")}</div><div id="no"></div></article>
  <article class="card"><h3>Horas</h3><label class="fl">Que horas são?<input type="time" id="tt" value="${hm}"></label><p><button class="chip" id="tnow">Agora</button></p><div id="to"></div></article>
  <article class="card"><h3>Datas</h3><label class="fl">Escolha um dia<input type="date" id="dd" value="${iso}"></label><p><button class="chip" id="dnow">Hoje</button></p><div id="do"></div></article>`;
  const num=()=>{const v=Math.floor(+$("#nn").value);$("#no").innerHTML=Number.isFinite(v)&&v>=0&&v<=999999?out(nor(v),v===1?"Para contar coisas: <b>en</b> (en/ei-palavras) ou <b>ett</b> (et-palavras), como em <i>en bil</i> e <i>ett hus</i>.":"No fim do número, 1 vira <b>ett</b> com palavras neutras: <i>tjueett hus</i>."):'<p class="note">Digite um número inteiro entre 0 e 999 999.</p>'};
  const tm=()=>{const v=$("#tt").value;if(!v){$("#to").innerHTML="";return}const[H,M]=v.split(":").map(Number),t="Klokka er "+klokka(H,M);
    $("#to").innerHTML=out(t+" "+part(H),"No dia a dia usa-se o relógio de 12 horas.")+out(nor(H)+" "+(M===0?"null null":M<10?"null "+N1[M]:nor(M)),"Forma oficial, de 24 horas: usada em horários de trem e de avião.")};
  const dt=()=>{const v=$("#dd").value;if(!v){$("#do").innerHTML="";return}const[y,m,d]=v.split("-").map(Number),w=DAYS[new Date(y,m-1,d).getDay()];
    $("#do").innerHTML=out(`${w} den ${ORD[d]} ${MONTHS[m-1]} ${norYear(y)}`,"Datas em norueguês usam o número ordinal: <i>den tjuefjerde desember</i> (24 de dezembro).")};
  $("#nn").oninput=num;$("#nq").onclick=e=>{const b=e.target.closest("[data-n]");if(b){$("#nn").value=b.dataset.n;num()}};
  $("#tt").oninput=tm;$("#tnow").onclick=()=>{const n=new Date();$("#tt").value=pad(n.getHours())+":"+pad(n.getMinutes());tm()};
  $("#dd").oninput=dt;$("#dnow").onclick=()=>{$("#dd").value=iso;dt()};num();tm();dt();
};
