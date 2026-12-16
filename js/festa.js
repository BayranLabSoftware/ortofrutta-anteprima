// La scena dell'alba cambia con le feste. Si sceglie da sola in base alla data.
// Prova di una festa: ?festa=natale (capodanno, befana, carnevale, sanvalentino, pasqua,
// repubblica, sanpietro, ferragosto, halloween, nessuna). Pulsanti di prova: <html data-demo> oppure ?demo=1
{
// ---------- calendario ----------
const pasquaDi = a => { // algoritmo di Meeus
  const b=a%19,c=Math.floor(a/100),d=a%100,e=Math.floor(c/4),f=c%4,g=Math.floor((c+8)/25),h=Math.floor((c-g+1)/3),
        i=(19*b+c-e-h+15)%30,k=Math.floor(d/4),l=d%4,m=(32+2*f+2*k-i-l)%7,n=Math.floor((b+11*i+22*m)/451),
        mese=Math.floor((i+m-7*n+114)/31),giorno=((i+m-7*n+114)%31)+1;
  return new Date(a, mese-1, giorno);
};
const giorni = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n);
const tra = (d, da, a) => d >= da && d <= new Date(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59);
const fisso = (d, m1, g1, m2, g2) => tra(d, new Date(d.getFullYear(), m1-1, g1), new Date(d.getFullYear(), m2-1, g2));

const CIELO_BASE = ["#25263A","#4A475E","#9C7E86","#CFA88E","#E6CBAE"];
const FESTE = {
  natale:      { nome:"Natale",      augurio:"Buon Natale da Ylenia, Diego e tutto il C.I.O.", colore:"#C8202F",
                 cielo:["#16203F","#2E3D6E","#8E7AA6","#E3A6A0","#F6D6BE"], quando:d=>fisso(d,12,1,12,26) },
  capodanno:   { nome:"Capodanno",   augurio:"Buon anno da tutto il C.I.O.", colore:"#B8892B",
                 cielo:["#0B0D22","#1C1E4C","#463873","#A8638A","#E69C86"], quando:d=>fisso(d,12,27,12,31)||fisso(d,1,1,1,4) },
  befana:      { nome:"Befana",      augurio:"Buona Befana!", colore:"#6B3FA0",
                 cielo:["#141A3A","#2C3466","#7D6A9E","#DDA19C","#F4D2BA"], quando:d=>fisso(d,1,5,1,6) },
  carnevale:   { nome:"Carnevale",   augurio:"Buon Carnevale!", colore:"#D2337A",
                 cielo:CIELO_BASE, quando:d=>{const p=pasquaDi(d.getFullYear());return tra(d,giorni(p,-52),giorni(p,-46));} },
  sanvalentino:{ nome:"San Valentino", augurio:"Buon San Valentino", colore:"#D93A62",
                 cielo:["#2A2048","#5A3E78","#D47A98","#F5A9A9","#FAD1C4"], quando:d=>fisso(d,2,13,2,14) },
  pasqua:      { nome:"Pasqua",      augurio:"Buona Pasqua da Ylenia, Diego e tutto il C.I.O.", colore:"#7A5BB5",
                 cielo:["#4C6FB0","#86A9DC","#F2C3D2","#FBDCC6","#FFF0D8"], quando:d=>{const p=pasquaDi(d.getFullYear());return tra(d,giorni(p,-7),giorni(p,1));} },
  repubblica:  { nome:"2 giugno",    augurio:"Buona Festa della Repubblica", colore:"#2E7D4F",
                 cielo:["#2C5DA8","#5E93D3","#B9D2EE","#F5D5B5","#FBE6C8"], quando:d=>fisso(d,6,1,6,2) },
  sanpietro:   { nome:"Santi Pietro e Paolo", augurio:"Buona festa dei Santi Pietro e Paolo, patroni di Roma", colore:"#B8892B",
                 cielo:["#0E1230","#22285A","#5A3F7E","#C0708A","#EDA588"], quando:d=>fisso(d,6,28,6,29) },
  ferragosto:  { nome:"Ferragosto",  augurio:"Buon Ferragosto!", colore:"#E0452B",
                 cielo:["#2A6DB5","#5FA3DC","#AFD3EE","#FBD38D","#FFE6A8"], quando:d=>fisso(d,8,10,8,16) },
  halloween:   { nome:"Halloween",   augurio:"Buon Halloween", colore:"#E8761E",
                 cielo:["#120B24","#2D1745","#5E2A5C","#B0503E","#E88A45"], quando:d=>fisso(d,10,25,10,31) },
};

// ---------- utilità ----------
let seme = 7;
const caso = () => (seme = (seme*16807) % 2147483647) / 2147483647;
const rnd = (a, b) => a + caso()*(b-a);
const stretto = () => matchMedia("(max-width:900px)").matches;
const f1 = n => n.toFixed(1);

// gradienti usati dalle decorazioni (aggiunti una volta sola alle <defs> della scena)
const DEFS = `
<radialGradient id="fx-luce" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="fx-abete" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B4D2C"/><stop offset=".55" stop-color="#2C7041"/><stop offset="1" stop-color="#3F8C52"/></linearGradient>
<radialGradient id="fx-oro" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".5" stop-color="#F4C430"/><stop offset="1" stop-color="#A87410"/></radialGradient>
<radialGradient id="fx-rosso" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF9C9C"/><stop offset=".5" stop-color="#D2202F"/><stop offset="1" stop-color="#7A0E17"/></radialGradient>
<radialGradient id="fx-blu" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#C9E6FF"/><stop offset=".5" stop-color="#3E86D6"/><stop offset="1" stop-color="#1B3F7A"/></radialGradient>
<radialGradient id="fx-argento" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#C9D1E0"/><stop offset="1" stop-color="#6F7A92"/></radialGradient>
<linearGradient id="fx-neve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#E7ECF7"/><stop offset="1" stop-color="#B9C3DD"/></linearGradient>
<radialGradient id="fx-zucca" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#FFB25A"/><stop offset=".55" stop-color="#E8761E"/><stop offset="1" stop-color="#9C430B"/></radialGradient>
<radialGradient id="fx-fiamma" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".6" stop-color="#FFC04A"/><stop offset="1" stop-color="#FF8A1E"/></radialGradient>
<radialGradient id="fx-luna" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".7" stop-color="#F4E7B8"/><stop offset="1" stop-color="#D9C68A"/></radialGradient>
<radialGradient id="fx-alone-luna" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient>
<linearGradient id="fx-carta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7D3FF"/><stop offset=".5" stop-color="#B58BE0"/><stop offset="1" stop-color="#7C4FB8"/></linearGradient>
<linearGradient id="fx-anguria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B72"/><stop offset="1" stop-color="#D62E3C"/></linearGradient>
<filter id="fx-fumo" x="-5%" y="-50%" width="110%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="fx-blu-frecce"><feColorMatrix type="matrix" values="0.12 0 0 0 0.04  0 0.3 0 0 0.12  0 0 0.62 0 0.3  0 0 0 1 0"/></filter>
<radialGradient id="fx-oro-alone" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE38A" stop-opacity=".7"/><stop offset="1" stop-color="#FFE38A" stop-opacity="0"/></radialGradient>
<linearGradient id="fx-sabbia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E2B4"/><stop offset="1" stop-color="#E2B878"/></linearGradient>
<linearGradient id="fx-mare" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F8FB8"/><stop offset="1" stop-color="#5FD0DA"/></linearGradient>
<linearGradient id="fx-ghisa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A4262"/><stop offset=".45" stop-color="#2A2340"/><stop offset="1" stop-color="#15111F"/></linearGradient>
<linearGradient id="fx-vetro-caldo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6CF"/><stop offset="1" stop-color="#FFB347"/></linearGradient>
<radialGradient id="fx-lampione" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD98A" stop-opacity=".5"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
<clipPath id="fx-clip-tondo"><circle cx="0" cy="0" r="300"/></clipPath>
<linearGradient id="fx-scia-v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E8B57" stop-opacity="0"/><stop offset=".35" stop-color="#2E8B57" stop-opacity=".8"/><stop offset="1" stop-color="#2E8B57"/></linearGradient>
<linearGradient id="fx-scia-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity=".85"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
<linearGradient id="fx-scia-r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9342B" stop-opacity="0"/><stop offset=".35" stop-color="#D9342B" stop-opacity=".8"/><stop offset="1" stop-color="#D9342B"/></linearGradient>`;

// ---------- pezzi ----------
const lampadina = (x, y, c, r = 5, rit = 0) =>
  `<g class="lucina" style="animation-delay:${rit}s"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*3.2)}" fill="${c}" opacity=".28"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"/><circle cx="${f1(x-r*.3)}" cy="${f1(y-r*.35)}" r="${f1(r*.35)}" fill="#fff" opacity=".8"/></g>`;

const filo = (x0, x1, y, campate, abbassa, colori, r = 5) => { // filo di luci a festoni
  let p = `M${x0} ${y}`, b = "", w = (x1-x0)/campate, k = 0;
  for (let i = 0; i < campate; i++){
    const a = x0 + i*w;
    p += ` Q${f1(a+w/2)} ${y+abbassa*2} ${f1(a+w)} ${y}`;
    for (let t = .1; t < .95; t += .16){
      const bx = a + w*t, by = y + 2*(1-t)*t*abbassa*2 + r + 1;
      b += `<path d="M${f1(bx)} ${f1(by-r-1)} v3" stroke="#1A1529" stroke-width="2"/>` + lampadina(bx, by, colori[k % colori.length], r, (k%5)*.35);
      k++;
    }
  }
  return `<path d="${p}" stroke="#1A1529" stroke-width="2" fill="none"/>${b}`;
};

const neve = (n, rmin, rmax) => Array.from({length:n}, () => {
  const x = rnd(0,1440), y = rnd(0,860), r = rnd(rmin,rmax);
  return `<circle class="fiocco" cx="${x|0}" cy="${y|0}" r="${f1(r)}" fill="#fff" opacity="${rnd(.6,1).toFixed(2)}" style="animation-duration:${f1(rnd(9,17))}s;animation-delay:${f1(-rnd(0,17))}s"/>`;
}).join("");

// neve sui tetti del mercato, sulla cupola, sullo skyline; manto a terra
const neveSuiTetti = () => {
  let s = "";
  for (let x = 620; x <= 980; x += 60) s += `<path d="M${x-62} 703 L${x} 670 L${x+3} 674 Q${x-30} 694 ${x-62} 709Z" fill="#F4F7FF"/>`;
  s += `<path d="M366 548 Q378 502 410 490 Q442 502 454 548 Q432 528 410 526 Q388 528 366 548Z" fill="#F4F7FF" opacity=".9"/>`;
  s += `<path d="M0 690 H1440 V697 Q1080 702 720 697 T0 697Z" fill="#F4F7FF" opacity=".75"/>`;
  [[60,650,60],[120,630,50],[200,640,60],[600,640,60],[660,640,60],[760,660,70],[1260,630,120],[1320,630,60]].forEach(([x,y,w]) =>
    s += `<rect x="${x}" y="${y-3}" width="${w}" height="6" rx="3" fill="#F4F7FF" opacity=".85"/>`);
  return s;
};
const mantoNevoso = () => `<path d="M0 772 Q180 756 360 768 T720 764 T1080 770 T1440 760 V860 H0Z" fill="url(#fx-neve)"/>
  <path d="M0 800 Q240 790 480 800 T960 796 T1440 802" stroke="#C8D2EA" stroke-width="3" fill="none" opacity=".7"/>`;

// abete di Natale. x = centro, y = base, h = altezza
const abete = (x, y, h) => {
  const s = h/240, pal = [["#D2202F","fx-rosso"],["#F4C430","fx-oro"],["#3E86D6","fx-blu"],["#C9D1E0","fx-argento"]];
  const strati = [[-40,74],[-88,96],[-136,118],[-184,138]]; // [colmo, mezza larghezza alla base]
  let g = `<g transform="translate(${x} ${y}) scale(${s.toFixed(3)})">`;
  g += `<ellipse cx="18" cy="2" rx="120" ry="12" fill="#0E0A1C" opacity=".35"/>`;
  g += `<rect x="-11" y="-34" width="22" height="36" rx="3" fill="#6B4423"/><rect x="-11" y="-34" width="7" height="36" fill="#8A5A30"/>`;
  [...strati].reverse().forEach(([top, hw]) => {
    const base = top + 92;
    g += `<path d="M0 ${top-56} C${-hw*.35} ${top-14} ${-hw*.75} ${base-30} ${-hw} ${base} Q${-hw*.5} ${base+12} 0 ${base+4} Q${hw*.5} ${base+12} ${hw} ${base} C${hw*.75} ${base-30} ${hw*.35} ${top-14} 0 ${top-56}Z" fill="url(#fx-abete)"/>`;
    g += `<path d="M0 ${top-56} C${hw*.35} ${top-14} ${hw*.75} ${base-30} ${hw} ${base} Q${hw*.5} ${base+12} ${hw*.1} ${base+5} Q${hw*.3} ${top+20} 0 ${top-56}Z" fill="#12361F" opacity=".35"/>`;
    g += `<path d="M${-hw*.92} ${base-6} Q${-hw*.5} ${base+4} 0 ${base-2} Q${hw*.5} ${base+4} ${hw*.92} ${base-6} Q${hw*.5} ${base-2} 0 ${base-8} Q${-hw*.5} ${base-2} ${-hw*.92} ${base-6}Z" fill="#F4F7FF" opacity=".9"/>`;
  });
  let k = 0;
  strati.forEach(([top, hw]) => {
    const base = top + 92;
    for (let t = -.8; t <= .81; t += .4){
      const bx = hw*t*.92, by = base - 20 - Math.abs(t)*8 + (k%2)*6;
      const [c, gr] = pal[k % pal.length];
      g += k % 2 ? `<circle cx="${f1(bx)}" cy="${f1(by)}" r="7.5" fill="url(#${gr})"/><path d="M${f1(bx)} ${f1(by-7)} v-4" stroke="#B8892B" stroke-width="2"/>` : lampadina(bx, by, c, 4.5, (k%4)*.4);
      k++;
    }
  });
  g += `<circle cx="0" cy="${strati[3][0]-66}" r="40" fill="url(#fx-luce)" opacity=".8"/>`;
  g += `<path d="M0 ${strati[3][0]-92} l8 18 l20 2 l-15 13 l5 20 l-18 -11 l-18 11 l5 -20 l-15 -13 l20 -2Z" fill="url(#fx-oro)" stroke="#A87410" stroke-width="1.5"/>`;
  return g + `</g>`;
};

const fuochi = (colori, n) => [[300,170],[640,110],[930,200],[1200,130],[760,330],[470,350],[1080,330],[1320,300],[160,300]].slice(0,n).map(([x,y], i) => {
  const c = colori[i % colori.length]; let r = "";
  for (let a = 0; a < 360; a += 15){
    const r2 = 84 + (a % 30 ? 0 : 18), rad = a*Math.PI/180;
    r += `<line x1="${f1(x+18*Math.cos(rad))}" y1="${f1(y+18*Math.sin(rad))}" x2="${f1(x+r2*Math.cos(rad))}" y2="${f1(y+r2*Math.sin(rad))}"/><circle cx="${f1(x+(r2+7)*Math.cos(rad))}" cy="${f1(y+(r2+7)*Math.sin(rad))}" r="4" fill="${c}" stroke="none"/>`;
  }
  return `<g class="scoppio" style="transform-origin:${x}px ${y}px;animation-delay:${f1(i*.55)}s" stroke="${c}" stroke-width="3.4" stroke-linecap="round"><circle cx="${x}" cy="${y}" r="110" fill="${c}" opacity=".12" stroke="none"/>${r}<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="none"/></g>`;
}).join("");

const annoInCielo = () => {
  const d = new Date(), anno = d.getMonth() === 11 ? d.getFullYear()+1 : d.getFullYear();
  return `<g class="brilla-lento"><text x="1120" y="360" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-size="160" fill="#FFE7A0" opacity=".22">${anno}</text>
  <text x="1120" y="360" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-size="160" fill="none" stroke="#FFE7A0" stroke-width="2.5">${anno}</text></g>`;
};

const befana = s => `<g class="volo-befana"><g transform="translate(260 220) rotate(-10) scale(${s})">
  <path d="M-150 44 Q-170 30 -200 34 L-196 52 L-210 64 Q-172 66 -150 52Z" fill="#D7AE5E"/><path d="M-150 44 L-206 40 M-150 48 L-208 54 M-150 52 L-204 62" stroke="#A9813A" stroke-width="2"/>
  <path d="M-150 48 L150 14" stroke="#6B4423" stroke-width="7" stroke-linecap="round"/>
  <path d="M-20 40 Q-40 0 -4 -28 Q30 -46 60 -20 Q76 0 70 30 Z" fill="#3A2C4A"/>
  <path d="M-20 40 Q-6 18 20 22 Q46 24 70 30 Q40 46 -20 40Z" fill="#2A1F38"/>
  <path d="M-30 6 Q-60 -4 -70 18 Q-50 14 -34 22Z" fill="#7A2E3A"/>
  <circle cx="30" cy="-50" r="17" fill="#E8C4A0"/><path d="M40 -52 q10 2 8 8" stroke="#B88A66" stroke-width="3" fill="none"/>
  <path d="M10 -58 Q30 -78 52 -58 Q56 -40 46 -34 Q30 -44 14 -36 Q6 -46 10 -58Z" fill="#6A4C7A"/>
  <path d="M2 -60 L30 -122 L58 -60Z" fill="#2A2340"/><path d="M-6 -60 H66" stroke="#2A2340" stroke-width="7" stroke-linecap="round"/>
  <path d="M20 -36 Q30 -22 44 -36 L48 -26 Q30 -12 14 -26Z" fill="#B0303A"/>
  <path d="M80 2 L104 -12 L118 2 L106 28 L82 28Z" fill="#B0303A"/><path d="M80 2 L104 -12 L110 -6 L86 8Z" fill="#fff"/>
  <path d="M86 14 l8 0 M88 20 l10 0" stroke="#7A0E17" stroke-width="2"/>
</g></g>`;

const calze = () => { // festone di calze appese in alto
  let p = "M0 34", b = "", col = [["#C8202F","#fff"],["#2F7D3F","#fff"],["#6B3FA0","#F4C430"],["#F4C430","#C8202F"]];
  const w = 1440/6;
  for (let i = 0; i < 6; i++){ const a = i*w; p += ` Q${a+w/2} 104 ${a+w} 34`; }
  for (let i = 0; i < 18; i++){
    const x = 30 + i*78, t = (x % w) / w, y = 34 + 2*(1-t)*t*70*2;
    const [c, r] = col[i % col.length];
    b += `<g class="dondola" style="transform-origin:${x}px ${f1(y)}px;animation-delay:${(i%4)*.3}s"><path d="M${x} ${f1(y)} v8" stroke="#1A1529" stroke-width="2"/><path d="M${x-10} ${f1(y+8)} h22 v28 q0 12 -14 12 h-16 q-9 0 -9 -9 q0 -7 9 -7 h8Z" fill="${c}"/><rect x="${x-12}" y="${f1(y+6)}" width="26" height="9" rx="3" fill="${r}"/></g>`;
  }
  return `<path d="${p}" stroke="#1A1529" stroke-width="2" fill="none"/>${b}`;
};

const coriandoli = n => Array.from({length:n}, () => {
  const x = rnd(0,1440), y = rnd(0,860), c = ["#FF5A7A","#FFD23F","#4DD2FF","#7CFF6B","#B07CFF","#FF9A3C"][Math.floor(rnd(0,6))];
  return `<rect class="fiocco" x="${x|0}" y="${y|0}" width="${f1(rnd(6,11))}" height="${f1(rnd(10,16))}" rx="2" fill="${c}" style="animation-duration:${f1(rnd(7,13))}s;animation-delay:${f1(-rnd(0,13))}s"/>`;
}).join("");
const stelleFilanti = () => ["#FF5A7A","#FFD23F","#4DD2FF","#7CFF6B","#B07CFF"].map((c, i) =>
  `<path d="M${-40+i*300} ${215+i*14} q60 50 120 10 t120 20 t120 -10 t120 30" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");
const maschera = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-70 -10 Q-40 -40 0 -18 Q40 -40 70 -10 Q60 30 20 26 Q0 10 -20 26 Q-60 30 -70 -10Z" fill="#7A2E8C"/>
  <path d="M-70 -10 Q-40 -40 0 -18 Q40 -40 70 -10 Q40 -24 0 -8 Q-40 -24 -70 -10Z" fill="#B05CC4"/>
  <ellipse cx="-30" cy="0" rx="16" ry="10" fill="#1A1529"/><ellipse cx="30" cy="0" rx="16" ry="10" fill="#1A1529"/>
  <path d="M-60 -8 Q-30 -26 0 -14 Q30 -26 60 -8" stroke="url(#fx-oro)" stroke-width="4" fill="none"/>
  <path d="M60 -16 Q90 -70 130 -60 Q96 -50 78 -12Z" fill="#F4C430"/><path d="M64 -14 Q100 -50 140 -30 Q100 -30 74 -6Z" fill="#E8434B"/></g>`;

const cuori = n => Array.from({length:n}, () => {
  const x = rnd(60,1380), y = rnd(380,760), s = rnd(.9,2.2);
  return `<path class="cuore" d="M0 6 C0 -2 12 -2 12 6 C12 -2 24 -2 24 6 C24 14 12 20 12 24 C12 20 0 14 0 6Z" fill="${["#FF6F8E","#E8435F","#FFB3C4"][Math.floor(rnd(0,3))]}" transform="translate(${x|0} ${y|0}) scale(${s.toFixed(2)})" style="animation-delay:${f1(-rnd(0,10))}s"/>`;
}).join("");

const pipistrello = (x, y, s, rit) => `<g class="svolazza" style="animation-delay:${rit}s"><path transform="translate(${x} ${y}) scale(${s})" d="M0 0 q10 -14 22 -3 q5 -10 9 -2 l3 -6 l3 6 q4 -8 9 2 q12 -11 22 3 q-14 -3 -19 8 q-6 -7 -12 -2 q-6 -5 -12 2 q-5 -11 -19 -8Z" fill="#120B1E"/></g>`;
const luna = () => `<circle cx="1140" cy="290" r="145" fill="url(#fx-alone-luna)"/><circle cx="1140" cy="290" r="82" fill="url(#fx-luna)"/>
  <circle cx="1112" cy="270" r="14" fill="#D9C68A" opacity=".55"/><circle cx="1160" cy="315" r="20" fill="#D9C68A" opacity=".45"/><circle cx="1170" cy="260" r="8" fill="#D9C68A" opacity=".5"/>`;
const ragnatela = () => { let s = `<g stroke="#F2E9FF" stroke-width="1.6" fill="none" opacity=".55" transform="translate(0 150) scale(.75) translate(480 0)">`;
  for (let a = 0; a <= 90; a += 18){ const r = a*Math.PI/180; s += `<path d="M1440 0 L${f1(1440-260*Math.cos(r))} ${f1(260*Math.sin(r))}"/>`; }
  for (let d = 50; d <= 250; d += 50){ let p = ""; for (let a = 0; a <= 90; a += 18){ const r = a*Math.PI/180; p += (a?" L":"M") + `${f1(1440-d*Math.cos(r))} ${f1(d*Math.sin(r))}`; } s += `<path d="${p}"/>`; }
  return s + `<path d="M1300 0 V130"/><circle cx="1300" cy="140" r="9" fill="#1A1529" stroke="none"/></g>`; };
const zucca = (x, y, s, faccia) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="6" cy="34" rx="46" ry="8" fill="#0E0A1C" opacity=".4"/>
  ${faccia ? `<circle cx="0" cy="0" r="80" fill="#FFB347" opacity=".22"/>` : ""}
  <ellipse cx="-22" cy="0" rx="24" ry="34" fill="url(#fx-zucca)"/><ellipse cx="22" cy="0" rx="24" ry="34" fill="url(#fx-zucca)"/><ellipse cx="0" cy="0" rx="26" ry="36" fill="url(#fx-zucca)"/>
  <path d="M-8 -34 q2 -16 14 -20 l4 6 q-8 4 -8 14Z" fill="#4E6B2A"/><path d="M8 -46 q14 -6 22 4" stroke="#4E6B2A" stroke-width="3" fill="none"/>
  ${faccia ? `<path d="M-22 -10 l10 -14 l10 14Z M4 -10 l10 -14 l10 14Z" fill="url(#fx-fiamma)"/><path d="M-26 8 q26 22 52 0 l-8 6 l-5 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6Z" fill="url(#fx-fiamma)"/>` : ""}
</g>`;
const fantasma = (x, y, s) => `<g class="fluttua"><circle cx="${x}" cy="${y-60*s}" r="${90*s}" fill="#E8E2FF" opacity=".16"/>${ill("fantasma", x, y+40*s, 110*s)}</g>`;

const uovoCioccolato = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="10" cy="4" rx="60" ry="10" fill="#0E0A1C" opacity=".3"/>
  <path d="M-48 0 Q-56 -60 -30 -96 Q0 -130 30 -96 Q56 -60 48 0 Q0 14 -48 0Z" fill="url(#fx-carta)"/>
  <path d="M-30 -96 Q-10 -70 -14 -10 M14 -104 Q30 -60 22 -4" stroke="#fff" stroke-width="3" opacity=".45" fill="none"/>
  <path d="M-40 -60 Q-34 -86 -18 -100" stroke="#fff" stroke-width="6" opacity=".55" fill="none" stroke-linecap="round"/>
  <path d="M0 -124 q-26 -22 -40 -6 q14 16 40 6 q26 -22 40 -6 q-14 16 -40 6Z" fill="#F4C430"/><path d="M0 -124 l-12 26 M0 -124 l12 26" stroke="#E0A810" stroke-width="5" stroke-linecap="round"/>
  <path d="M-48 0 Q0 14 48 0 L52 12 Q0 28 -52 12Z" fill="#7C4FB8"/></g>`;
const cestoUova = (x, y, s) => { let u = "";
  const col = [["#FFD6E0","#FF8FAE"],["#CDEBFF","#69B4F0"],["#FFF2B3","#F4C430"],["#D8F5C8","#7CC46A"],["#E8D6FF","#A57EDC"]];
  [[-44,-24],[-14,-32],[18,-30],[46,-22],[-28,-10],[30,-10],[2,-14]].forEach(([dx,dy], i) => { const [a,b] = col[i%5];
    u += `<g transform="translate(${dx} ${dy}) rotate(${(i%3-1)*14})"><ellipse rx="15" ry="20" fill="${a}"/><path d="M-14 -4 Q0 4 14 -4 M-14 6 Q0 14 14 6" stroke="${b}" stroke-width="3" fill="none"/><circle cx="-5" cy="-10" r="2.4" fill="${b}"/><circle cx="5" cy="-12" r="2.4" fill="${b}"/><ellipse cx="-6" cy="-10" rx="4" ry="6" fill="#fff" opacity=".45"/></g>`; });
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="34" rx="80" ry="9" fill="#0E0A1C" opacity=".3"/>${u}
  <path d="M-72 -8 H72 L60 32 H-60Z" fill="#C98B4E"/><path d="M-72 -8 H72 L70 0 H-70Z" fill="#E2A96B"/>${[-50,-25,0,25,50].map(v=>`<path d="M${v} -6 L${v*.85} 30" stroke="#9A5F2E" stroke-width="3"/>`).join("")}
  <path d="M-62 -8 Q0 -110 62 -8" stroke="#A86A35" stroke-width="7" fill="none"/></g>`; };
const fiori = (x0, x1, y, n) => Array.from({length:n}, (_, i) => {
  const x = x0 + (x1-x0)*i/(n-1), c = ["#FFD54A","#FF9AB0","#FFFFFF","#C9A0DC","#FF7A59"][i%5], s = .9 + (i%3)*.25;
  return `<g transform="translate(${x|0} ${y + (i%2)*8}) scale(${s})"><path d="M0 0 Q-2 -14 0 -26" stroke="#4E9A45" stroke-width="2.5" fill="none"/><path d="M0 -10 q-10 -4 -12 -12 q8 0 12 8Z" fill="#5BAE4F"/>${[0,72,144,216,288].map(a=>{const px=f1(6*Math.cos(a*Math.PI/180)), py=f1(-30+6*Math.sin(a*Math.PI/180)); return `<ellipse cx="${px}" cy="${py}" rx="5" ry="4" transform="rotate(${a} ${px} ${py})" fill="${c}"/>`;}).join("")}<circle cx="0" cy="-30" r="3.6" fill="#F4A21E"/></g>`;
}).join("");

const bandierine = colori => { let p = "M560 676", b = "", k = 0;
  for (let x = 560; x < 980; x += 60){ p += ` Q${x+30} 694 ${x+60} 676`;
    for (let t = .1; t < 1; t += .18){ const bx = x + 60*t, by = 676 + 2*(1-t)*t*18*2;
      b += `<path d="M${f1(bx-6)} ${f1(by)} L${f1(bx+6)} ${f1(by)} L${f1(bx)} ${f1(by+15)}Z" fill="${colori[k++%colori.length]}"/>`; } }
  return `<path d="${p}" stroke="#1A1529" stroke-width="1.5" fill="none"/>${b}`; };
const frecce = S => {
  // pattuglia a freccia, muso a destra; ogni jet lascia la sua scia (bianco al centro, verde sopra, rosso sotto)
  const l = S ? 64 : 118, h = l*201/621;
  const pos = S ? [[860,560,"#FFFFFF"],[815,538,"#2E8B57"],[815,582,"#D9342B"],[770,516,"#2E8B57"],[770,604,"#D9342B"]]
                : [[1240,250,"#FFFFFF"],[1170,212,"#2E8B57"],[1170,288,"#D9342B"],[1100,174,"#2E8B57"],[1100,326,"#D9342B"]];
  let scie = "", jet = "";
  pos.forEach(([x, y, c]) => {
    const coda = x - l*.46, ys = y + h*.05;
    const da = S ? 500 : -80;
    scie += `<path d="M${da} ${ys + (S ? 40 : 150)} C${f1(da + (coda-da)*.4)} ${ys + (S ? 30 : 110)} ${f1(da + (coda-da)*.75)} ${ys + 6} ${f1(coda)} ${f1(ys)}" stroke="${c}" stroke-width="${S ? 9 : 17}" stroke-linecap="round" fill="none" opacity=".8" filter="url(#fx-fumo)"/>`;
    jet += ill("frecce", x, y + h/2, l);
  });
  return scie + jet;
};
const ombrellone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="20" cy="4" rx="90" ry="10" fill="#0E0A1C" opacity=".3"/><path d="M0 0 V-150" stroke="#6B4423" stroke-width="5"/>
  <path d="M-96 -124 Q0 -210 96 -124Z" fill="#E0452B"/>
  <path d="M-48 -124 Q-30 -200 0 -170 Q30 -200 48 -124Z" fill="#FFF6EE"/>
  <path d="M-96 -124 Q-72 -112 -48 -124 Q-24 -112 0 -124 Q24 -112 48 -124 Q72 -112 96 -124" fill="#C8352A"/>
  <path d="M-40 0 L-10 -40 L50 -40 L70 0 M-10 -40 L-30 -80" stroke="#E8C48A" stroke-width="5" fill="none"/><path d="M-10 -40 L50 -40 L58 -24 L-4 -24Z" fill="#3E86D6"/></g>`;
const fettaAnguria = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
  <path d="M-44 0 A44 44 0 0 0 44 0Z" fill="#2F7D3F"/><path d="M-39 0 A39 39 0 0 0 39 0Z" fill="#EAF3D9"/><path d="M-35 0 A35 35 0 0 0 35 0Z" fill="url(#fx-anguria)"/>
  ${[-20,-8,6,18,-14,12].map((a,i)=>`<ellipse cx="${a}" cy="${8+(i>3?12:(i%2)*6)}" rx="2" ry="3.4" fill="#2A1F17"/>`).join("")}</g>`;
const mezzaAnguria = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-26" rx="58" ry="40" fill="#2F7D3F"/>${[-40,-20,0,20,40].map(a=>`<path d="M${a} -64 Q${a*1.2} -26 ${a} 12" stroke="#1F5A2C" stroke-width="7" fill="none" opacity=".6"/>`).join("")}<ellipse cx="-18" cy="-46" rx="16" ry="8" fill="#fff" opacity=".2"/></g>`;

// addobbi sul furgone (coordinate del furgone: cassone 0–236 × 0–134, cabina fino a 354)
const SUL_FURGONE = {
  natale: `<path d="M-4 -2 Q60 -14 118 -4 Q180 -14 240 -2 L240 6 Q180 -4 118 4 Q60 -4 -4 6Z" fill="#F4F7FF"/>
    <path d="M180 -18 Q206 -26 234 -18 L234 -12 Q206 -18 180 -12Z" fill="#F4F7FF"/>
    <path d="M240 24 Q270 16 302 22 L304 30 Q270 24 240 30Z" fill="#F4F7FF"/>
    <path d="M6 12 Q34 26 62 12 Q90 26 118 12 Q146 26 174 12 Q202 26 230 12" stroke="#2F7D3F" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${[20,48,76,104,132,160,188,216].map((x,i)=>lampadina(x, 22+(i%2)*2, ["#FF4D4D","#FFD54A","#4DD2FF","#7CFF6B"][i%4], 3.6, (i%4)*.4)).join("")}
    <image href="img/feste/ghirlanda.png" x="273" y="72" width="50" height="49.4"/>
    <path d="M268 26 q-6 -20 -18 -26 M262 12 q-12 -2 -16 -10 M282 26 q2 -22 16 -30 M288 10 q10 -4 14 -14" stroke="#7A4A24" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="356" cy="104" r="16" fill="#FF3B3B" opacity=".25"/><circle cx="356" cy="104" r="8" fill="url(#fx-rosso)"/>`,
  befana: `<path d="M332 82 v14" stroke="#2A2340" stroke-width="2"/><path d="M320 96 h24 v26 q0 12 -14 12 h-14 q-9 0 -9 -9 q0 -7 9 -7 h4Z" fill="#B0303A"/><rect x="318" y="93" width="28" height="9" rx="3" fill="#fff"/>
    <path d="M-4 -2 Q60 -10 118 -4 Q180 -10 240 -2 L240 5 Q180 -3 118 3 Q60 -3 -4 5Z" fill="#F4F7FF"/>`,
  carnevale: `<path d="M8 8 q20 -30 40 0 t40 0 t40 0 t40 0 t40 0" stroke="#FF5A7A" stroke-width="4" fill="none"/><path d="M18 4 q16 -24 32 0 t32 0 t32 0 t32 0 t32 0" stroke="#4DD2FF" stroke-width="4" fill="none"/><path d="M28 10 q16 -24 32 0 t32 0 t32 0 t32 0" stroke="#FFD23F" stroke-width="4" fill="none"/>`,
  sanvalentino: `<path d="M282 86 c0 -10 15 -10 15 0 c0 -10 15 -10 15 0 c0 10 -15 18 -15 22 c0 -4 -15 -12 -15 -22Z" fill="url(#fx-rosso)"/>`,
  repubblica: `<path d="M226 -16 V-62" stroke="#6B4423" stroke-width="3"/><rect x="226" y="-62" width="12" height="22" fill="#2E8B57"/><rect x="238" y="-62" width="12" height="22" fill="#fff"/><rect x="250" y="-62" width="12" height="22" fill="#D9342B"/>`,
};

// ---------- illustrazioni (Pixabay, licenza libera) ----------
const DIM = { // larghezza × altezza delle immagini pulite
  "albero":[640,700],"fantasma":[494,700],"chiavi":[550,700],"jet":[700,484],"frecce":[621,201],"infiorata":[700,700],"spiaggia":[700,525],"ghirlanda":[700,692],"calza":[368,700],"befana":[700,620],
  "fuochi-1":[700,700],"fuochi-2":[700,638],"fuochi-3":[700,692],"fuochi-4":[700,699],"fuochi-5":[658,700],
  "zucca-1":[700,670],"zucca-2":[700,617],"pasqua-1":[700,668],"pasqua-2":[574,700],"uovo-1":[526,699],"uovo-2":[700,403],
  "maschera-1":[662,350],"maschera-2":[662,350],"maschera-3":[700,333],"maschera-4":[631,700],
  "ombrellone-1":[501,700],"ombrellone-2":[700,486],"ombrellone-3":[700,640],
  "anguria-1":[700,643],"anguria-2":[700,669],"anguria-3":[700,695],"anguria-4":[700,556]};
// x = centro, y = base (piedi), l = larghezza in unità della scena
const ill = (nome, x, y, l, cls = "", extra = "") => {
  const [w, h] = DIM[nome], a = l*h/w;
  return `<image href="img/feste/${nome}.png" x="${f1(x-l/2)}" y="${f1(y-a)}" width="${l}" height="${f1(a)}" ${cls ? `class="${cls}"` : ""} ${extra}/>`;
};
const ombra = (x, y, l) => `<ellipse cx="${x+l*.08}" cy="${y}" rx="${l*.46}" ry="${Math.max(6, l*.06)}" fill="#0E0A1C" opacity=".35"/>`;
const petali = n => Array.from({length:n}, () => {
  const x = rnd(0,1440), y = rnd(0,860), c = ["#E8435F","#FFD23F","#FF8FAE","#FFFFFF","#F07A2E"][Math.floor(rnd(0,5))], r = rnd(5,9);
  return `<ellipse class="fiocco" cx="${x|0}" cy="${y|0}" rx="${f1(r)}" ry="${f1(r*.55)}" fill="${c}" opacity=".9" style="animation-duration:${f1(rnd(10,18))}s;animation-delay:${f1(-rnd(0,18))}s"/>`;
}).join("");
const infiorata = (x, y, rx) => `<g transform="translate(${x} ${y}) scale(${rx/300} ${rx/300*.26})"><g clip-path="url(#fx-clip-tondo)"><image href="img/feste/infiorata.png" x="-300" y="-300" width="600" height="600"/></g><circle r="300" fill="none" stroke="#FFF6D8" stroke-width="10" opacity=".8"/></g>`;
const chiaviInCielo = (x, y, l) => `<g class="brilla-lento"><circle cx="${x}" cy="${y - l*.62}" r="${l*.68}" fill="url(#fx-oro-alone)"/></g>${ill("chiavi", x, y, l)}`;
const fuochiImg = S => [["fuochi-1",300,420,240],["fuochi-2",680,370,200],["fuochi-3",1000,420,240],["fuochi-4",1260,400,220],["fuochi-5",120,480,170],["fuochi-1",860,560,160],["fuochi-3",470,590,150]]
  .filter((f, i) => !S || [1,2,5].includes(i))
  .map(([n, x, y, l], i) => `<g class="scoppio" style="transform-origin:${x}px ${y - l/2}px;animation-delay:${f1(i*.6)}s">${ill(n, x, y, l)}</g>`).join("");

// Fili di luci e festoni di calze: tesi tra due lampioni romani, come le luminarie in strada.
// Computer: ai lati del furgone, a destra del titolo. Telefono: ai bordi della scena, sopra il furgone.
// Mai nella fascia del logo e del menu.
// Posizione dei lampioni calcolata sullo spazio libero vero dello schermo (in coordinate della scena):
// a destra del titolo se c'è posto, altrimenti sotto i testi e sopra il furgone; se non c'è posto, niente.
const LAMPIONI = (S, pende) => {
  const svg = document.querySelector("svg.scena"); if (!svg || !svg.getScreenCTM()) return null;
  const inv = svg.getScreenCTM().inverse();
  const vb = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(inv); return p; };
  const top = sel => { const e = document.querySelector(sel); return e ? e.getBoundingClientRect() : null; };
  const testata = top(".testata"), h1 = top(".titolo h1"), sp = top(".titolo h1 + p"), spia = top("#spia"), fid = top(".titolo .fiducia");
  const visL = vb(0, 0).x + 26, visR = vb(innerWidth, 0).x - 26;
  const testoDestra = vb(Math.max(h1 ? h1.right : 0, sp ? sp.right : 0, spia ? spia.right : 0, fid ? fid.right : 0) + 36, 0).x;
  const sottoTesata = vb(0, testata.bottom + 34).y, sottoTesti = vb(0, (fid || spia || sp).bottom).y;
  const tettoFurgone = S ? 672 : 598, base = 766;
  // 1) a destra del titolo
  // i due lampioni stanno al centro dello spazio libero, non contro il bordo
  const centra = (l, r, quota, max) => { const w = Math.min((r - l)*quota, max), c = (l + r)/2; return [c - w/2, c + w/2]; };
  let [a, b] = centra(testoDestra, visR, .66, 340);
  if (b - a >= 240){ const t = Math.max(sottoTesata + 10, 150); const sag = Math.min(36, (b - a)*.09);
    if (t + 48 + sag + pende <= tettoFurgone) return {a, b, base, top: t, sag}; }
  // 2) sotto i testi, sopra il furgone
  [a, b] = centra(visL, visR, .86, 9999);
  const t = sottoTesti + 15, sag = 7;   // la pallina in cima al lampione sta 13 sopra "top"
  if (b - a >= (S ? 150 : 200) && t + 48 + sag + pende <= tettoFurgone) return {a, b, base, top: t, sag};
  return null;
};
const lampione = (x, base, top) => `<g>
  <circle cx="${x}" cy="${top+18}" r="78" fill="url(#fx-lampione)"/>
  <rect x="${x-4}" y="${top+40}" width="8" height="${base-top-70}" fill="url(#fx-ghisa)"/>
  <rect x="${x-7}" y="${top+38}" width="14" height="6" rx="2" fill="#2A2340"/><rect x="${x-6}" y="${top+90}" width="12" height="4" rx="2" fill="#2A2340"/>
  <rect x="${x-7}" y="${base-74}" width="14" height="8" rx="2" fill="#2A2340"/>
  <path d="M${x-17} ${base} L${x-11} ${base-38} Q${x} ${base-46} ${x+11} ${base-38} L${x+17} ${base}Z" fill="url(#fx-ghisa)"/>
  <path d="M${x-15} ${top+10} L${x+15} ${top+10} L${x+11} ${top+36} L${x-11} ${top+36}Z" fill="url(#fx-vetro-caldo)"/>
  <path d="M${x} ${top+10} V${top+36} M${x-8} ${top+10} L${x-6} ${top+36} M${x+8} ${top+10} L${x+6} ${top+36}" stroke="#2A2340" stroke-width="1.4"/>
  <path d="M${x-15} ${top+10} L${x+15} ${top+10} L${x+11} ${top+36} L${x-11} ${top+36}Z" fill="none" stroke="#2A2340" stroke-width="2.2"/>
  <path d="M${x-20} ${top+11} Q${x} ${top-16} ${x+20} ${top+11}Z" fill="#2A2340"/><path d="M${x-14} ${top+5} Q${x-4} ${top-6} ${x+2} ${top-6}" stroke="#5E5274" stroke-width="2" fill="none"/>
  <circle cx="${x}" cy="${top-9}" r="3.5" fill="#2A2340"/><rect x="${x-11}" y="${top+36}" width="22" height="5" rx="2" fill="#2A2340"/>
  <circle cx="${x}" cy="${top+48}" r="3" fill="none" stroke="#2A2340" stroke-width="2"/>
</g>`;
// punto del filo alla frazione t tra i due lampioni (curva quadratica)
const sulFilo = (L, t) => { const y0 = L.top + 48; return [L.a + (L.b - L.a)*t, y0 + 2*(1-t)*t*L.sag*2]; };
const filoTra = L => `<path d="M${L.a} ${L.top+48} Q${(L.a+L.b)/2} ${L.top+48+L.sag*2} ${L.b} ${L.top+48}" stroke="#1A1529" stroke-width="2" fill="none"/>`;
const filoZona = (S, colori, r) => {
  const L = LAMPIONI(S, (S ? r*.8 : r)*3 + 6); if (!L) return "";
  const quante = Math.max(6, Math.round((L.b - L.a)/26)); let b = "";
  for (let i = 1; i <= quante; i++){ const [x, y] = sulFilo(L, i/(quante+1)); const rr = S ? r*.8 : r;
    b += `<path d="M${f1(x)} ${f1(y)} v4" stroke="#1A1529" stroke-width="2"/>` + lampadina(x, y + 4 + rr, colori[i % colori.length], rr, (i%5)*.35); }
  return lampione(L.a, L.base, L.top) + lampione(L.b, L.base, L.top) + filoTra(L) + b;
};
const calzeImg = S => {
  const sz = S ? 17 : 34, L = LAMPIONI(S, 6 + sz*1.9); if (!L) return "";
  const quante = Math.max(4, Math.round((L.b - L.a)/(sz*1.6))); let b = "";
  for (let i = 1; i <= quante; i++){ const [x, y] = sulFilo(L, i/(quante+1));
    b += `<g class="dondola" style="transform-origin:${f1(x)}px ${f1(y)}px;animation-delay:${(i%4)*.3}s"><path d="M${f1(x)} ${f1(y)} v5" stroke="#1A1529" stroke-width="2"/>${ill("calza", x, y + 5 + sz*1.9, sz, "", `transform="rotate(${i%2?6:-6} ${f1(x)} ${f1(y)})"`)}</g>`; }
  return lampione(L.a, L.base, L.top) + lampione(L.b, L.base, L.top) + filoTra(L) + b;
};

// ---------- composizione ----------
function compone(id){
  const S = stretto();
  const d = {dietro:"", terra:"", davanti:"", furgone: SUL_FURGONE[id] || ""};
  const posto = S ? null : 522;          // spazio libero a sinistra delle cassette, solo su schermo largo
  const dietroX = S ? 612 : 704;         // dietro le cassette
  switch (id){
    case "natale":
      d.dietro = neveSuiTetti() + filoZona(S, ["#FF4D4D","#FFD54A","#4DD2FF","#7CFF6B","#FF9AE0"], 6) + neve(90, 2, 5);
      d.terra = mantoNevoso() + ill("albero", dietroX, 778, S ? 196 : 280);
      d.davanti = neve(40, 3, 6.5) + (posto ? ombra(posto, 808, 170) + ill("albero", posto, 812, 170) : ""); break;
    case "capodanno":
      d.dietro = fuochiImg(S) + (S ? "" : annoInCielo()) + filoZona(S, ["#FFD54A","#FFFFFF","#FFE7A0"], 5.5);
      d.davanti = coriandoli(30); break;
    case "sanpietro":
      d.dietro = bandierine(["#F4C430","#FFFFFF"]) + filoZona(S, ["#F4C430","#FFFFFF","#F4C430"], 5.5)
        + chiaviInCielo(S ? 836 : 1130, S ? 672 : 420, S ? 92 : 210) + petali(S ? 40 : 70);
      d.terra = infiorata(S ? 690 : 560, S ? 830 : 826, S ? 230 : 330); break;
    case "befana":
      d.dietro = neveSuiTetti() + calzeImg(S) + `<g class="volo-befana">${ill("befana", 260, S ? 690 : 640, S ? 210 : 320)}</g>` + neve(50, 2, 4.5);
      d.terra = mantoNevoso(); break;
    case "carnevale":
      d.dietro = stelleFilanti() + coriandoli(80)
        + `<g class="fluttua">${ill("maschera-1", 1180, 330, 220)}</g><g class="fluttua" style="animation-delay:-1.5s">${ill("maschera-3", 330, 370, 200)}</g>`
        + (S ? "" : `<g class="fluttua" style="animation-delay:-2.5s">${ill("maschera-2", 980, 470, 170)}</g>`);
      d.davanti = coriandoli(35) + (S ? ill("maschera-4", 880, 800, 90) : ombra(500, 806, 150) + ill("maschera-4", 500, 812, 150)); break;
    case "sanvalentino":
      d.dietro = cuori(26) + bandierine(["#FF6F8E","#FFFFFF","#E8435F"]); break;
    case "pasqua":
      d.dietro = bandierine(["#FFD6E0","#CDEBFF","#FFF2B3","#D8F5C8","#E8D6FF"]);
      d.terra = fiori(0, 1440, 790, 30);
      d.davanti = S ? ill("pasqua-2", 620, 712, 120) + ill("uovo-2", 884, 800, 90)
                    : ombra(470, 808, 160) + ill("pasqua-1", 470, 812, 170) + ill("uovo-1", 690, 712, 110) + ill("pasqua-2", 880, 704, 130) + ill("uovo-2", 575, 816, 110); break;
    case "repubblica":
      d.dietro = frecce(S) + bandierine(["#2E8B57","#FFFFFF","#D9342B"]); break;
    case "ferragosto":
      d.terra = `<path d="M0 756 H1440 V790 H0Z" fill="url(#fx-mare)"/>
        <path d="M0 784 Q60 774 120 784 T240 784 T360 784 T480 784 T600 784 T720 784 T840 784 T960 784 T1080 784 T1200 784 T1320 784 T1440 784 V796 H0Z" fill="#FFFFFF" opacity=".85" class="onda"/>
        <path d="M0 790 Q360 782 720 792 T1440 788 V860 H0Z" fill="url(#fx-sabbia)"/>
        ${[[80,818],[260,840],[640,836],[1000,846],[1320,826],[420,852]].map(([x,y],i)=>`<path d="M${x-18} ${y} q18 -6 36 0" stroke="#D9AE6E" stroke-width="2" fill="none" opacity=".7"/>`).join("")}
        <g transform="translate(${S ? 600 : 180} ${S ? 846 : 838})"><path d="M0 -11 L3 -3 L11 -3 L5 2 L7 10 L0 5 L-7 10 L-5 2 L-11 -3 L-3 -3Z" fill="#F07A4A"/></g>
        <g transform="translate(${S ? 860 : 1240} 842)"><path d="M-9 4 Q0 -14 9 4Z" fill="#F7E6D2" stroke="#D9AE6E" stroke-width="1.5"/></g>`
        + ill("ombrellone-3", dietroX, 776, S ? 210 : 260);
      d.davanti = S ? ill("anguria-3", 640, 712, 95) + ill("anguria-1", 884, 800, 90)
                    : ombra(480, 806, 190) + ill("ombrellone-1", 470, 812, 150) + ill("anguria-2", 600, 824, 110) + ill("anguria-3", 700, 708, 100) + ill("anguria-4", 890, 706, 110) + ill("anguria-1", 380, 826, 90); break;
    case "halloween":
      d.dietro = luna() + ragnatela() + [[200,250,1.6],[340,330,1.1],[520,220,1.3],[880,260,1.5],[1000,200,1.1],[1260,450,1.4],[700,380,1],[420,420,1.2]].map(([x,y,s],i)=>pipistrello(x,y,s,i*.3)).join("") + fantasma(1300, 470, 1.1) + (S ? fantasma(840, 520, .9) : "");
      d.davanti = S ? ill("zucca-1", 625, 712, 130) + ill("zucca-2", 884, 804, 90)
                    : `<circle cx="880" cy="640" r="120" fill="#FFB347" opacity=".18"/>` + ill("zucca-1", 880, 712, 190)
                      + ombra(500, 806, 170) + ill("zucca-2", 470, 812, 150) + ill("zucca-1", 580, 818, 110); break;
  }
  return d;
}

const STILE = `
.fiocco{animation:cade linear infinite}
@keyframes cade{from{transform:translate(0,-880px)}to{transform:translate(30px,0)}}
.lucina{animation:brillio 1.4s ease-in-out infinite alternate}
@keyframes brillio{to{opacity:.4}}
.scoppio{animation:scoppio 3.4s ease-out infinite;opacity:0}
@keyframes scoppio{0%{transform:scale(.1);opacity:0}10%{opacity:1}60%{transform:scale(1);opacity:.95}100%{transform:scale(1.12);opacity:0}}
.brilla-lento{animation:brillio 2.4s ease-in-out infinite alternate}
.cuore{animation:sale 11s linear infinite}
@keyframes sale{from{translate:0 100px;opacity:0}20%{opacity:.9}to{translate:0 -200px;opacity:0}}
.svolazza{animation:svolazza 2.2s ease-in-out infinite alternate}
@keyframes svolazza{to{translate:24px -14px}}
.fluttua{animation:fluttua 4s ease-in-out infinite alternate}
@keyframes fluttua{to{translate:0 -26px}}
.dondola{animation:dondola 3s ease-in-out infinite alternate}
@keyframes dondola{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
.volo-befana{animation:befana 24s linear infinite}
.onda{animation:onda 3.5s ease-in-out infinite alternate}
@keyframes onda{to{translate:-30px 3px}}
@keyframes befana{from{transform:translate(1500px,-70px)}to{transform:translate(-700px,50px)}}
.titolo .festa-pill{display:inline-flex;align-items:center;gap:10px;margin:0 0 18px;max-width:none;opacity:1;padding:9px 18px;border-radius:999px;background:var(--festa,#C8202F);font-weight:700;font-size:16px;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.titolo .festa-pill::before{content:"";width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.3)}
.festa-demo{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;z-index:90;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:min(96vw,920px);padding:8px;border-radius:18px;background:rgba(20,16,40,.85);backdrop-filter:blur(8px);box-shadow:0 10px 30px rgba(0,0,0,.35)}
.festa-demo b{color:#F8C99A;font:600 13px "Instrument Sans",sans-serif;align-self:center;padding:0 6px;white-space:nowrap;flex:none}
.festa-demo button{font:600 13px "Instrument Sans",sans-serif;border:0;border-radius:999px;padding:8px 12px;background:rgba(255,255,255,.12);color:#fff;cursor:pointer;min-height:36px}
.festa-demo button.on{background:#F8C99A;color:#2A2545}
.cookie:not([hidden]) ~ .festa-demo{bottom:130px}
@media (max-width:900px){.cookie:not([hidden]) ~ .festa-demo{bottom:300px}.festa-demo{bottom:84px;flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;max-width:94vw}.festa-demo button{flex:none}.titolo .festa-pill{font-size:14px;padding:8px 14px}}
@media (prefers-reduced-motion:reduce){.fiocco,.lucina,.scoppio,.cuore,.svolazza,.fluttua,.dondola,.volo-befana,.brilla-lento{animation:none!important}.scoppio{opacity:1}}
`;

// ---------- applicazione ----------
const svg = document.querySelector("svg.scena");
if (svg){
  document.head.insertAdjacentHTML("beforeend", `<style>${STILE}</style>`);
  svg.querySelector("defs").insertAdjacentHTML("beforeend", DEFS);
}
const fermate = svg ? [...svg.querySelectorAll("#cielo stop")] : [];

function applica(id){
  seme = 7;
  const f = id && FESTE[id];
  // i cieli delle feste restano, ma un po' smorzati per stare con i toni tenui dell'alba
  const smorza = h => { const n = parseInt(h.slice(1), 16), g = [0x7A, 0x72, 0x80];
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((c, i) => Math.round(c*.78 + g[i]*.22).toString(16).padStart(2, "0")).join(""); };
  fermate.forEach((st, i) => st.setAttribute("stop-color", f ? smorza(f.cielo[i]) : CIELO_BASE[i]));
  const sole = svg && svg.querySelector(".sole");
  if (sole) sole.style.display = id === "halloween" ? "none" : "";
  // prima l'augurio (cambia l'altezza dei testi), poi le decorazioni che si misurano sui testi
  const pill = document.getElementById("festa-pill");
  if (pill){ pill.hidden = !f; if (f){ pill.textContent = f.augurio; pill.style.setProperty("--festa", f.colore); } }
  const d = f ? compone(id) : {dietro:"", terra:"", davanti:"", furgone:""};
  [["festa-dietro","dietro"],["festa-terra","terra"],["festa-davanti","davanti"],["festa-furgone","furgone"]].forEach(([g, k]) => {
    const el = document.getElementById(g); if (el) el.innerHTML = d[k];
  });
}

const qs = new URLSearchParams(location.search);
const scelta = qs.get("festa");
const oggi = Object.keys(FESTE).find(k => FESTE[k].quando(new Date())) || null;
let attiva = scelta === "nessuna" ? null : (scelta && FESTE[scelta]) ? scelta : oggi;
if (svg){
  applica(attiva);
  // ricalcola le posizioni quando i caratteri sono caricati e quando cambia la misura dello schermo
  if (document.fonts) document.fonts.ready.then(() => applica(attiva));
  // ricalcola solo se cambia davvero qualcosa: la larghezza della finestra (non l'altezza, che sul
  // telefono cambia a ogni comparsa della barra degli indirizzi) o l'ingombro dei testi del titolo
  let attesa, largo = innerWidth;
  const ricalcola = () => { clearTimeout(attesa); attesa = setTimeout(() => applica(attiva), 200); };
  addEventListener("resize", () => { if (innerWidth !== largo){ largo = innerWidth; ricalcola(); } });
  const titolo = document.querySelector(".titolo");
  if (titolo && "ResizeObserver" in window){
    let alto = 0;
    new ResizeObserver(([e]) => { const h = Math.round(e.contentRect.height); if (alto && h !== alto) ricalcola(); alto = h; }).observe(titolo);
  }
}

// pulsanti di prova (solo nell'anteprima)
if (svg && (document.documentElement.hasAttribute("data-demo") || qs.has("demo"))){
  const barra = document.createElement("div");
  barra.className = "festa-demo";
  const voci = [["", "Normale"], ...Object.entries(FESTE).map(([k, f]) => [k, f.nome])];
  barra.innerHTML = `<b>Prova le feste</b>` + voci.map(([k, n]) => `<button type="button" data-f="${k}" class="${(k||null)===attiva?"on":""}">${n}</button>`).join("");
  document.body.appendChild(barra);
  barra.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    attiva = b.dataset.f || null;
    barra.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    applica(attiva);
    window.scrollTo({top:0, behavior:"smooth"});
  });
}
}
