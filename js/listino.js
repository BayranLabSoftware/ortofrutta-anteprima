// Listino ampliato (proposta Alba). [foto, nome, stagione]
// Foto: sito vecchio, pagina Facebook, Unsplash/Pexels/Commons (vedi materiale/CREDITI-FOTO.md). Stagioni indicative, da confermare.
const LISTINO = [
  // inverno
  ["carciofi-romani","Carciofi romani","inverno"],
  ["puntarelle","Puntarelle","inverno"],
  ["broccolo-romanesco","Broccolo romanesco","inverno"],
  ["cavolfiore","Cavolfiore","inverno"],
  ["cavolo-rosso","Cavolo rosso","inverno"],
  ["cime-di-rapa","Cime di rapa","inverno"],
  ["cicoria","Cicoria","inverno"],
  ["finocchi","Finocchi","inverno"],
  ["coste","Coste","inverno"],
  ["arance","Arance","inverno"],
  ["mandarini","Mandarini","inverno"],
  ["clementine","Clementine","inverno"],
  ["kiwi","Kiwi","inverno"],
  // primavera
  ["fragole-di-terracina","Fragole di Terracina","primavera"],
  ["fave","Fave","primavera"],
  ["piselli","Piselli","primavera"],
  ["asparagi","Asparagi","primavera"],
  ["agretti","Agretti","primavera"],
  ["nespole","Nespole","primavera"],
  ["ciliegie","Ciliegie","primavera"],
  ["albicocche","Albicocche","primavera"],
  // estate
  ["pomodoro-costoluto","Pomodoro costoluto","estate"],
  ["pomodoro-ciliegino","Pomodoro ciliegino","estate"],
  ["pomodoro-grappolo","Pomodoro a grappolo","estate"],
  ["friggitelli","Friggitelli","estate"],
  ["peperoni","Peperoni","estate"],
  ["zucchina-romanesche","Zucchine romanesche","estate"],
  ["fiori-di-zucca","Fiori di zucca","estate"],
  ["melanzana-striata","Melanzana striata","estate"],
  ["melanzana-violetta","Melanzana violetta","estate"],
  ["fagiolini","Fagiolini","estate"],
  ["pesche","Pesche","estate"],
  ["susine","Susine","estate"],
  ["anguria","Anguria","estate"],
  ["melone-rotary","Melone","estate"],
  ["fichi","Fichi","estate"],
  ["fichi-d-india","Fichi d'India","estate"],
  ["aglio-di-proceno","Aglio rosso di Proceno","estate"],
  // autunno
  ["uva-pizzutello","Uva pizzutello","autunno"],
  ["uva-fragola","Uva fragola","autunno"],
  ["castagne","Castagne","autunno"],
  ["cachi","Cachi","autunno"],
  ["melograno","Melograno","autunno"],
  ["porcini","Funghi porcini","autunno"],
  ["zucca-delica","Zucca delica","autunno"],
  ["zucca-butternut","Zucca butternut","autunno"],
  ["mela-annurca","Mela annurca","autunno"],
  ["mela-fuji","Mela Fuji","autunno"],
  ["pere","Pere","autunno"],
  // tutto l'anno
  ["limoni","Limoni","sempre"],
  ["lime","Lime","sempre"],
  ["banane","Banane","sempre"],
  ["ananas","Ananas","sempre"],
  ["patate","Patate","sempre"],
  ["cipolle","Cipolle","sempre"],
  ["carote","Carote","sempre"],
  ["insalate","Insalate","sempre"],
];
const NOMI_LISTINO = {inverno:"Inverno",primavera:"Primavera",estate:"Estate",autunno:"Autunno",sempre:"Tutto l'anno"};

function montaListinoGrande(id){
  const ora = stagioneDiOggi();
  const voce = p => p[0]
    ? `<li><img src="img/${p[0]}.jpg" alt="" loading="lazy">${p[1]}</li>`
    : `<li><i class="tondo" style="background-color:${p[3]}"></i>${p[1]}</li>`;
  const box = document.getElementById(id);
  const gruppi = ["inverno","primavera","estate","autunno","sempre"];
  box.innerHTML = gruppi.map(s => {
    const v = LISTINO.filter(p => p[2]===s);
    return `<div class="stag ${s}${s===ora?' ora vista':''}" data-gruppo="${s}"><h3>${NOMI_LISTINO[s]}${s===ora?' <span>adesso</span>':''}</h3><ul>${v.map(voce).join("")}</ul></div>`;
  }).join("");
  // schede per il telefono (sul computer sono nascoste dal CSS)
  const schede = document.createElement("div");
  schede.className = "schede";
  schede.innerHTML = gruppi.map(s => `<button type="button" data-gruppo="${s}" class="${s===ora?'on':''}">${NOMI_LISTINO[s]}${s===ora?' · adesso':''}</button>`).join("");
  box.before(schede);
  schede.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    schede.querySelectorAll("button").forEach(x => x.classList.toggle("on", x===b));
    box.querySelectorAll(".stag").forEach(x => x.classList.toggle("vista", x.dataset.gruppo===b.dataset.gruppo));
  });
}
