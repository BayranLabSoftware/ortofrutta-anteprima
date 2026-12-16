// Pezzi comuni ai nuovi bozzetti: mappa delle consegne, listino, spia dell'ufficio
const ZONE = [["Aurelio – Boccea",41.903,12.418,"bottom"],["Primavalle",41.925,12.420,"left"],["Cassia",41.962,12.448,"top"],["Balduina",41.921,12.441,"top"],["Trionfale",41.912,12.450,"left"],["Prati",41.906,12.464,"bottom"],["Parioli",41.925,12.495,"right"],["Fleming",41.936,12.469,"top"],["Flaminio",41.921,12.474,"right"],["EUR",41.832,12.466,"bottom"]];
const MAGAZZINO = [41.9013,12.4037];

function montaMappa(id, colore, unica){
  if (!window.L) return;
  // sul telefono la mappa non "ruba" il dito: si scorre la pagina, si sposta la mappa con due dita
  const tocco = matchMedia("(pointer:coarse)").matches;
  const m = L.map(id,{scrollWheelZoom:false, dragging:!tocco, tap:false, touchZoom:true});
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles © Esri",maxZoom:16}).addTo(m);
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",{maxZoom:16,opacity:.7}).addTo(m);
  const off = d => d==="left"?[-8,0]:d==="right"?[8,0]:d==="top"?[0,-8]:[0,8];
  const stretto = document.getElementById(id).clientWidth < 560;
  const giro = unica ? {"Flaminio":"bottom","Parioli":"top","Aurelio – Boccea":"left"} : {};
  let area;
  if (unica){
    area = L.circle([41.929,12.452],{radius:4700,color:colore,weight:2,dashArray:"6 6",fillColor:colore,fillOpacity:.16}).addTo(m);
    L.circle([41.832,12.466],{radius:1900,color:colore,weight:2,dashArray:"6 6",fillColor:colore,fillOpacity:.16}).addTo(m);
    ZONE.map(([n,la,lo,d])=>[n,la,lo,giro[n]||d]).forEach(([n,la,lo,d])=>L.circleMarker([la,lo],{radius:4,color:"#fff",weight:1.5,fillColor:colore,fillOpacity:1}).addTo(m).bindTooltip(n,{permanent:true,direction:d,offset:off(d),className:"zona"}));
  } else {
    ZONE.forEach(([n,la,lo,d])=>L.circle([la,lo],{radius:650,color:colore,weight:1.5,fillColor:colore,fillOpacity:.28}).addTo(m).bindTooltip(n,{permanent:true,direction:d,offset:off(d),className:"zona"}));
  }
  L.circleMarker(MAGAZZINO,{radius:9,color:"#fff",weight:3,fillColor:colore,fillOpacity:1}).addTo(m).bindTooltip("Il nostro magazzino",{permanent:true,direction:"bottom",offset:[0,10],className:"zona"});
  if (unica && stretto) m.fitBounds([[41.814,12.383],[41.971,12.509]],{padding:[4,4]});
  else m.fitBounds(unica ? [[41.814,12.376],[41.972,12.51]] : [[41.82,12.378],[41.966,12.50]],{padding:[10,10]});
}

function montaListino(id){
  const ora = stagioneDiOggi();
  document.getElementById(id).innerHTML = ["inverno","primavera","estate","autunno"].map(s =>
    `<div class="stag${s===ora?' ora':''}"><h3>${NOMI_STAGIONI[s]}${s===ora?' <span>adesso</span>':''}</h3><ul>${
      PRODOTTI.filter(p=>p[2]===s).map(p=>`<li><img src="img/${p[0]}.jpg" alt="">${p[1]}</li>`).join("")
    }</ul></div>`).join("");
}

function spiaUfficio(id){
  const el = document.getElementById(id); if (!el) return;
  const d = new Date(), h = d.getHours(), g = d.getDay();
  const aperto = g>=1 && g<=6 && h>=7 && h<15;
  el.classList.toggle("aperto", aperto);
  el.textContent = aperto ? "Ufficio aperto adesso, fino alle 15:00" : "Ufficio aperto dal lunedì al sabato, 7:00 – 15:00";
}

const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>';
document.querySelectorAll("[data-wa]").forEach(e => e.insertAdjacentHTML("afterbegin", WA_SVG));

// Consenso ai servizi esterni (mappa). Si ricorda la scelta nel browser.
function avviaConsenso(caricaMappa){
  const chiave = "cio-consenso", banner = document.getElementById("cookie");
  let caricata = false;
  const applica = v => {
    try { localStorage.setItem(chiave, v); } catch(e) {}
    if (banner) banner.hidden = true;
    if (v === "si" && !caricata){ caricata = true; const m = document.getElementById("mappa"); if (m) m.innerHTML = ""; caricaMappa(); }
  };
  let scelta = null; try { scelta = localStorage.getItem(chiave); } catch(e) {}
  if (scelta === "si") applica("si");
  else if (!scelta && banner) banner.hidden = false;
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-consenso]"); if (b){ applica(b.dataset.consenso); return; }
    const p = e.target.closest("[data-preferenze]"); if (p){ e.preventDefault(); if (banner) banner.hidden = false; }
  });
}

// Modulo contatti, inviato con Web3Forms (gratuito, 250 messaggi al mese) alla casella dell'azienda.
// CHIAVE_MODULO = la chiave che Web3Forms manda per email a EMAIL_AZIENDA (è pubblica per natura:
// funziona solo per spedire a quella casella). Finché è vuota, il modulo apre il programma di posta
// di chi scrive con il messaggio già pronto.
const EMAIL_AZIENDA = "info@ortofruttaroma.it";
const CHIAVE_MODULO = "";
const INVIO_MODULO = "https://api.web3forms.com/submit";
function montaModulo(){
  const f = document.getElementById("modulo"); if (!f) return;
  const esito = document.getElementById("modulo-esito");
  const dici = (t, cls) => { esito.textContent = t; esito.className = "esito " + (cls || ""); };
  f.addEventListener("input", e => e.target.classList.remove("errato"));
  f.privacy.addEventListener("change", () => f.privacy.closest("label").classList.remove("errato"));
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (f.sito.value) return;                          // compilato solo dai programmi automatici
    let primo = null;
    const segna = (campo, sbagliato) => { campo.classList.toggle("errato", sbagliato); if (sbagliato && !primo) primo = campo; };
    segna(f.nome, !f.nome.value.trim());
    segna(f.email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()));
    segna(f.messaggio, f.messaggio.value.trim().length < 5);
    f.privacy.closest("label").classList.toggle("errato", !f.privacy.checked);
    if (primo){ dici("Controllate i campi segnati in rosso.", "no"); primo.focus(); return; }
    if (!f.privacy.checked){ dici("Serve il consenso per potervi rispondere.", "no"); return; }
    const d = {nome: f.nome.value.trim(), attivita: f.attivita.value.trim(), telefono: f.telefono.value.trim(),
               email: f.email.value.trim(), motivo: f.motivo.value, messaggio: f.messaggio.value.trim()};
    if (!CHIAVE_MODULO){
      const corpo = `${d.messaggio}\n\n—\nNome: ${d.nome}` + (d.attivita ? `\nAttività: ${d.attivita}` : "") +
                    (d.telefono ? `\nTelefono: ${d.telefono}` : "") + `\nEmail: ${d.email}`;
      location.href = `mailto:${EMAIL_AZIENDA}?subject=${encodeURIComponent(d.motivo + " – dal sito")}&body=${encodeURIComponent(corpo)}`;
      dici("Si è aperto il vostro programma di posta con il messaggio già scritto: premete Invia lì.", "ok");
      return;
    }
    const btn = f.querySelector("button[type=submit]"); btn.disabled = true; dici("Invio in corso…");
    try {
      const r = await fetch(INVIO_MODULO, {method: "POST", headers: {"Content-Type": "application/json", Accept: "application/json"},
                                          body: JSON.stringify({
        access_key: CHIAVE_MODULO, subject: `${d.motivo} – ${d.nome} dal sito`, from_name: "Sito C.I.O.",
        replyto: d.email, botcheck: false,
        "Nome": d.nome, "Attività": d.attivita || "—", "Telefono": d.telefono || "—", "Email": d.email,
        "Motivo": d.motivo, "Messaggio": d.messaggio})});
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) throw 0;
      f.reset(); dici("Grazie! Messaggio inviato, vi rispondiamo al più presto.", "ok");
    } catch { dici(`Invio non riuscito. Scriveteci a ${EMAIL_AZIENDA} o chiamate lo 06 6152 1522.`, "no"); }
    btn.disabled = false;
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montaModulo); else montaModulo();
