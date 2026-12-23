/* ===== Zeichen-Bausteine: jede Funktion gibt SVG-Text zurück. Fläche: 320 x 200 =====
   Klassen: g Gegenstand · m leise Linie · k Akzent · w Wasser · x Gefahr · o gut · f Fläche */
const r=(x,y,w,h,q=4,c="g")=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/>`;
const c=(x,y,q,k="g")=>`<circle class="${k}" cx="${x}" cy="${y}" r="${q}"/>`;
const l=(d,k="m")=>`<path class="${k}" d="${d}"/>`;
const pf=(x1,y1,x2,y2,k="k")=>{const w=Math.atan2(y2-y1,x2-x1),s=8,p=a=>`${(x2-s*Math.cos(w+a)).toFixed(1)},${(y2-s*Math.sin(w+a)).toFixed(1)}`;
 return `<path class="${k} pf" d="M${x1} ${y1}L${x2} ${y2}"/><polygon class="${k} sp" points="${x2},${y2} ${p(.5)} ${p(-.5)}"/>`};
const pi=(x,y,t,k="k")=>{const w=t.length*6.1+16;x=Math.max(w/2+3,Math.min(317-w/2,x));y=Math.max(12,Math.min(188,y));
 return `<g class="pille ${k}"><rect x="${(x-w/2).toFixed(1)}" y="${y-10}" width="${w.toFixed(1)}" height="20" rx="10"/><text x="${x.toFixed(1)}" y="${y+4}">${t}</text></g>`};
const nein=(x,y,s=9)=>l(`M${x-s} ${y-s}L${x+s} ${y+s}M${x+s} ${y-s}L${x-s} ${y+s}`,"x");
const ja=(x,y,s=1)=>l(`M${x-9*s} ${y}l${6*s} ${7*s}l${12*s} ${-14*s}`,"o");
const tropf=(x,y,s=1)=>l(`M${x} ${y}c${5*s} ${7*s} ${6*s} ${9*s} ${6*s} ${12*s}a${6*s} ${6*s} 0 0 1 ${-12*s} 0c0 ${-3*s} ${s} ${-5*s} ${6*s} ${-12*s}z`,"w f");
/* Stecker neben der Dose */
const stecker=(x,y)=>r(x,y,34,34,6)+c(x+17,y+17,12,"m")+c(x+12,y+17,1.6)+c(x+22,y+17,1.6)+r(x+52,y+9,20,16,4)+l(`M${x+52} ${y+13}h-7M${x+52} ${y+21}h-7M${x+72} ${y+17}h14`,"g")+nein(x+43,y+38,5);
/* Geräte */
const WM=()=>r(100,20,120,164,8)+l("M100 48H220M112 34H142")+c(200,34,6)+c(160,104,36)+c(160,104,26,"m")+r(108,156,28,18,3)+r(106,184,12,5,1)+r(202,184,12,5,1);
const SM=()=>r(60,16,200,156,8)+l("M60 60H260","m")+l("M84 60V44M104 60V44M124 60V44M144 60V44M164 60V44M184 60V44M204 60V44M224 60V44","m")+l("M80 118H240V98H80Z","m")+r(100,132,120,8,4)+c(160,136,7)+r(142,156,36,14,4);
const KS=()=>r(105,10,110,176,8)+l("M105 66H215")+l("M116 36V54M116 80V112","g")+r(112,186,12,5,1)+r(196,186,12,5,1);
const KI=()=>r(70,10,180,176,8)+r(82,20,156,156,4,"m")+l("M82 62H238M82 102H238M82 140H238");
const SS=()=>r(40,104,104,56,24)+c(62,164,14)+c(128,164,12)+l("M144 122C200 70 210 60 238 64","g dick")+l("M238 64L276 158","g dick")+r(246,156,62,14,6);
const RAD=(x=160,y=100,q=78)=>c(x,y,q)+c(x,y,q-11,"m")+c(x,y,7)+l([0,1,2,3,4,5].map(i=>{const w=i*Math.PI/6;return `M${(x-(q-11)*Math.cos(w)).toFixed(1)} ${(y-(q-11)*Math.sin(w)).toFixed(1)}L${(x+(q-11)*Math.cos(w)).toFixed(1)} ${(y+(q-11)*Math.sin(w)).toFixed(1)}`}).join(""),"m");
const KET=()=>c(220,96,40)+c(220,96,7)+l("M220 96L258 140","g dick")+c(84,104,20)+c(84,104,5)+l("M84 84L220 56M84 124L220 136","g strich");
const HA=(x=122,y=12)=>r(x,y,76,168,12)+r(x+6,y+14,64,138,4,"m")+c(x+38,y+160,3,"m")+r(x+28,y+5,20,3,1.5,"m");
const LA=()=>r(84,14,152,98,8)+r(92,22,136,82,3,"m")+l("M66 176L84 116H236L254 176Z","g")+l("M84 128H236M80 142H240M76 156H244","m");
const HN=()=>l("M96 184V98C96 62 190 56 194 100V112H172V102C168 84 124 86 122 104V184Z","g")+r(84,184,150,6,2)+l("M108 76V58M88 54H132","g dick");
const E1=()=>r(120,92,40,96,6)+l("M158 112L232 126V142L158 136Z","g")+l("M122 92C122 72 158 72 158 92Z","g")+l("M140 78L196 50","g dick")+r(84,186,130,5,2);
const nadel=(x,y,w=0)=>`<g transform="translate(${x} ${y}) rotate(${w})">`+l("M0 0L34 -34","k")+c(31,-31,2.4,"m")+"</g>";
const STOFF=()=>r(40,30,240,140,6)+l("M40 58H280M40 86H280M40 114H280M40 142H280M80 30V170M120 30V170M160 30V170M200 30V170M240 30V170","m zart");

/* ===== Gerätesymbole 48 x 48 ===== */
const SYM={
 waschmaschine:'<rect x="8" y="5" width="32" height="38" rx="4"/><path d="M8 14h32M13 9.5h7"/><circle cx="34" cy="9.5" r="1.5"/><circle cx="24" cy="28" r="10"/><path d="M15 29c3-3 6 2 9 0s6-3 9 0"/>',
 spuelmaschine:'<rect x="6" y="5" width="36" height="38" rx="4"/><path d="M6 13h36M12 9h8"/><circle cx="17" cy="28" r="7"/><circle cx="31" cy="28" r="7"/><path d="M10 39h28"/>',
 kuehlschrank:'<rect x="11" y="3" width="26" height="40" rx="4"/><path d="M11 17h26M16 8v5M16 22v9M15 43v3M33 43v3"/>',
 staubsauger:'<rect x="4" y="24" width="24" height="14" rx="7"/><circle cx="10" cy="39" r="4"/><circle cx="23" cy="39" r="3.5"/><path d="M26 27C32 10 36 8 38 12l4 26M34 42h12v-4H36z"/>',
 fahrrad:'<circle cx="11" cy="32" r="8.5"/><circle cx="37" cy="32" r="8.5"/><path d="M11 32l8-15h13l5 15M19 17l6 15h-14M25 32l8-15M31 10h5M32 17l-1-7M15 13h7"/>',
 handy:'<rect x="13" y="3" width="22" height="42" rx="5"/><path d="M21 8h6M27 15l-5 7 5 4-5 8"/><path d="M21 40h6"/>',
 laptop:'<rect x="9" y="8" width="30" height="21" rx="3"/><path d="M3 39l5-7h32l5 7zM20 36h8"/>',
 wasserhahn:'<path d="M6 40V22C6 10 34 8 34 22v4h-8v-3c-1-5-12-5-12 1v16zM10 12V7M5 6h11"/><path d="M30 32c3 4 3.500 5.500 3.500 7a3.500 3.500 0 0 1-7 0c0-1.500.500-3 3.500-7z"/>',
 moebel:'<path d="M14 4v22h20V4M14 10h20M14 16h20M12 26h24v5H12zM14 31v14M34 31v14M14 38h20"/>',
 kleidung:'<path d="M17 6L5 13l4 9 5-2v23h20V20l5 2 4-9-12-7c-2 5-12 5-14 0z"/><circle cx="24" cy="22" r="1.200"/><circle cx="24" cy="29" r="1.200"/><circle cx="24" cy="36" r="1.200"/>',
 waage:'<path d="M24 6v36M14 42h20M8 13h32M8 13L3 27h10zM40 13l-5 14h10z"/>',
 recht:'<path d="M24 4l17 6v12c0 11-7 18-17 22C14 40 7 33 7 22V10z"/><path d="M16 23l6 6 11-12"/>',
 cafe:'<path d="M8 18h26v13a9 9 0 0 1-9 9h-8a9 9 0 0 1-9-9zM34 22h4a5 5 0 0 1 0 11h-4M15 6c-3 4 3 4 0 8M24 6c-3 4 3 4 0 8"/>',
 stopp:'<path d="M16 4h16l12 12v16L32 44H16L4 32V16z"/><path d="M24 13v14M24 33v2"/>',
 kiste:'<rect x="4" y="17" width="40" height="24" rx="4"/><path d="M16 17v-6h16v6M4 27h40M20 24h8v7h-8z"/>',
 quiz:'<circle cx="24" cy="24" r="20"/><path d="M17 19c0-9 14-9 14 0 0 5-7 5-7 10M24 34v2"/>',
 buch:'<path d="M24 11C18 6 10 6 5 8v31c6-2 13-2 19 3 6-5 13-5 19-3V8c-5-2-13-2-19 3zM24 11v31"/>',
 herz:'<path d="M24 42C8 30 4 22 6 14c3-9 14-9 18 0 4-9 15-9 18 0 2 8-2 16-18 28z"/>'
};
const sym=(n)=>`<svg class="sym" viewBox="0 0 48 48" aria-hidden="true">${SYM[n]}</svg>`;
