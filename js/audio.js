const Tale={
  has:"speechSynthesis" in window,voice:null,slow:store.get("slow",false),
  pick(){if(!this.has)return;const v=speechSynthesis.getVoices();this.voice=v.find(x=>/^nb/i.test(x.lang))||v.find(x=>/^no/i.test(x.lang))||v.find(x=>/^nn/i.test(x.lang))||null},
  say(t,slow){
    if(!this.has){toast("Nettleseren har ikke talesyntese.");return}
    const u=new SpeechSynthesisUtterance(String(t).replace(/\s*\((en|ei|et)[^)]*\)/g,""));
    u.lang="nb-NO";if(this.voice)u.voice=this.voice;u.rate=(slow??this.slow)?.55:.85;
    speechSynthesis.cancel();speechSynthesis.speak(u);Progress.touch()},
  note(){
    if(!this.has)return "Denne nettleseren har ikke talesyntese. <br><em>Este navegador não tem voz sintética.</em>";
    return this.voice?`Norsk stemme funnet: ${esc(this.voice.name)}.`:"Fant ingen norsk stemme på enheten. Installer «norsk (bokmål)» i språkinnstillingene.<br><em>Nenhuma voz norueguesa encontrada: instale “norsk (bokmål)” nas configurações de idioma do aparelho.</em>"}
};
if(Tale.has){Tale.pick();speechSynthesis.onvoiceschanged=()=>{Tale.pick();const n=$("#voiceNote");if(n)n.innerHTML=Tale.note()}}
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const spk=(t,slow)=>`<button class="spk" data-say="${esc(t)}" ${slow?'data-slow="1" aria-label="Lytt sakte">🐢':'aria-label="Lytt">'+ICON}</button>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)Tale.say(b.dataset.say,b.dataset.slow?true:undefined)});
