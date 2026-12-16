// Elenco prodotti comune alle varianti (foto dal sito attuale; stagioni da confermare)
const PRODOTTI = [
  ["carciofi-romani","Carciofi romani","inverno"],
  ["puntarelle","Puntarelle","inverno"],
  ["broccolo-romanesco","Broccolo romanesco","inverno"],
  ["clementine","Clementine","inverno"],
  ["limoni","Limoni","inverno"],
  ["fragole-di-terracina","Fragole di Terracina","primavera"],
  ["albicocche","Albicocche","primavera"],
  ["pomodoro-costoluto","Pomodoro costoluto","estate"],
  ["pomodoro-ciliegino","Pomodoro ciliegino","estate"],
  ["friggitelli","Friggitelli","estate"],
  ["zucchina-romanesche","Zucchine romanesche","estate"],
  ["melanzana-striata","Melanzana striata","estate"],
  ["melone-rotary","Melone","estate"],
  ["fichi-d-india","Fichi d'India","estate"],
  ["aglio-di-proceno","Aglio rosso di Proceno","estate"],
  ["castagne","Castagne","autunno"],
  ["zucca-delica","Zucca delica","autunno"],
  ["mela-annurca","Mela annurca","autunno"],
  ["mela-fuji","Mela Fuji","autunno"],
  ["uva-pizzutello","Uva pizzutello","autunno"],
  ["uva-fragola","Uva fragola","autunno"],
];
const NOMI_STAGIONI = {inverno:"Inverno",primavera:"Primavera",estate:"Estate",autunno:"Autunno"};
function stagioneDiOggi(){
  const m = new Date().getMonth(); // 0 = gennaio
  return m<2||m===11 ? "inverno" : m<5 ? "primavera" : m<8 ? "estate" : "autunno";
}
function figura(p){
  return `<figure data-s="${p[2]}"><img src="img/${p[0]}.jpg" alt="${p[1]}" loading="lazy"><figcaption><small>${NOMI_STAGIONI[p[2]]}</small>${p[1]}</figcaption></figure>`;
}
// Griglia con filtri: <div class="filtri" data-per="id-griglia"></div> + <div class="griglia" id="..."></div>
function montaCatalogo(idGriglia, idFiltri){
  const g = document.getElementById(idGriglia), f = document.getElementById(idFiltri);
  g.innerHTML = PRODOTTI.map(figura).join("");
  const voci = [["tutti","Tutti"],["inverno","Inverno"],["primavera","Primavera"],["estate","Estate"],["autunno","Autunno"]];
  f.innerHTML = voci.map(([k,t])=>`<button data-f="${k}" class="${k==='tutti'?'on':''}">${t}</button>`).join("");
  f.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
    g.querySelectorAll("figure").forEach(x=>x.classList.toggle("via", b.dataset.f!=="tutti" && x.dataset.s!==b.dataset.f));
  });
}
