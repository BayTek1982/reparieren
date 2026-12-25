"use strict";
/* ===== Speicher ===== */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const KEY="reparieren-v1";
const S=Object.assign({ges:[],ret:[],best:0,thema:"auto",e:{}},(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}})());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"']/g,z=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]));
const G=Object.fromEntries(GERAETE.map(g=>[g.id,g])),P=Object.fromEntries(PROBLEME.map(p=>[p.id,p]));
const eur=n=>n.toLocaleString("de-DE",{maximumFractionDigits:0})+" €",proz=n=>Math.round(n*100)+" %";
const datum=d=>d.toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"});
const SCHWER=["","Leicht","Mittel","Schwer"];

/* ===== Hell / Dunkel / Auto ===== */
const TH=[["dunkel","☾ Dunkel"],["hell","☀ Hell"],["auto","◐ Auto"]];
const mq=matchMedia("(prefers-color-scheme: dark)");
function thema(){const r=document.documentElement,v=r.dataset.theme;
 const t=S.thema==="auto"?(v==="light"?"hell":v==="dark"?"dunkel":mq.matches?"dunkel":"hell"):S.thema;
 if(r.dataset.thema!==t)r.dataset.thema=t;$("#thema").textContent=TH.find(x=>x[0]===S.thema)[1];
 $('meta[name="theme-color"]').content=t==="hell"?"#f3f5f8":"#05080d"}
$("#thema").onclick=()=>{S.thema=TH[(TH.findIndex(x=>x[0]===S.thema)+1)%3][0];save();thema()};
mq.addEventListener("change",thema);
new MutationObserver(thema).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});

/* ===== Fehlersuche: Weg merken ===== */
let weg={p:null,a:[]};
const knoten=()=>{let n=P[weg.p].f;for(const i of weg.a.slice(1))n=n.a[i][1];return n};
const notiz=(extra)=>{const p=P[weg.p];let t="Gerät: "+(p?G[p.g].n:"")+"\nProblem: "+(p?p.t:"");
 if(p){let n=p.f;for(const i of weg.a.slice(1)){t+="\n"+n.q+" "+n.a[i][0];n=n.a[i][1]}}
 return t+(extra?"\n"+extra:"")+"\nMarke und Modellnummer: "};

/* ===== Bausteine ===== */
const kopf=(zu,zt,f,meta,t,sub)=>`<div class="zeile1"><a class="zurueck" href="#${zu}">‹ ${zt}</a></div><header class="kopf" style="--acc:var(--${f})">${meta?`<div class="meta">${meta}</div>`:""}<h1 tabindex="-1">${t}</h1>${sub?`<p class="sub">${sub}</p>`:""}</header>`;
const quellen=a=>`<p class="quelle">Quelle: ${a.map(k=>`<a href="${Q[k][1]}" target="_blank" rel="noopener">${Q[k][0]}</a>`).join(" · ")}</p>`;
const bild=(id,s,ohne)=>`<svg class="bild${ohne?" ohne":""}" viewBox="0 0 320 200" role="img" aria-label="Zeichnung: ${esc(LOES[id].t)}, Schritt ${s}">${LOES[id].b.filter(b=>s>=b[0]&&(b[1]===0||s<=b[1])).map(b=>`<g class="${b[0]===s?"neu":""}">${b[2]}</g>`).join("")}</svg>`;
const punkte=n=>`<span class="pk" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?"an":""}"></i>`).join("")}</span>`;
const anl=g=>Object.keys(LOES).filter(k=>LOES[k].g===g);
const karte=k=>{const o=LOES[k];return `<a class="lk ${S.ges.includes(k)?"ges":""}" href="#l-${k}"><b>${o.t}</b><span class="d">${o.z} · ${SCHWER[o.s]} · ${o.k}</span><span class="ok" aria-label="${S.ges.includes(k)?"schon gelesen":""}">✓</span></a>`};

/* Produktfoto, wenn vorhanden, sonst Zeichnung */
const ding=(id,kl="")=>FOTO[id]?`<span class="foto ${kl}"><img src="${FOTO[id]}" alt=""></span>`:sym(id);
/* ===== Seiten ===== */
function start(){
 const n=S.ret.length;
 return `<div class="zeile1"><span class="meta">Kompass Schule</span></div>
 <header class="kopf"><h1 tabindex="-1">Reparieren statt Wegwerfen</h1><p class="sub">Was ist kaputt? Beantworte ein paar einfache Fragen. Dann siehst du die wahrscheinliche Ursache und jeden Schritt.</p></header>
 <div class="suche"><label class="weg" for="such">Problem suchen</label><input id="such" type="search" placeholder="Zum Beispiel: Wasser, klemmt, Akku" autocomplete="off"><div id="treffer"></div></div>
 <nav class="spr" aria-label="Zu einer Gruppe springen">${GRUPPEN.map((x,i)=>`<button data-spr="gp${i}">${x.n}</button>`).join("")}</nav>
 ${GRUPPEN.map((x,i)=>`<h2 id="gp${i}">${x.n}</h2><div class="bento ger n${x.g.length}">${x.g.map(id=>G[id]).map(g=>{const a=anl(g.id),z=a.filter(k=>S.ges.includes(k)).length;
  return `<a class="k" href="#g-${g.id}" style="--acc:var(--${g.f})">${ding(g.id)}<span class="kn">${g.n}</span><span class="kd">${g.d}</span><span class="fort"><span class="bal"><i style="width:${z/a.length*100}%"></i></span><span class="kz">${z}/${a.length}</span></span></a>`}).join("")}</div>`).join("")}
 <a class="warn" href="#sicher">${sym("stopp")}<span><b>Das darfst du nie selbst öffnen</b>Mikrowelle, Netzteil, Gas, Steckdose, aufgeblähter Akku. Hier steht, warum.</span></a>
 <h2>Gut zu wissen</h2>
 <div class="bento">
 ${[["entscheiden","waage","gold","Reparieren oder neu?","Rechne aus, was sich lohnt."],["rechte","recht","grn","Deine Rechte","Gewährleistung und Recht auf Reparatur, mit Quellen."],["cafe","cafe","orange","Repair-Café","Gemeinsam reparieren, meist kostenlos."],["werkzeug","kiste","blue","Werkzeugkiste",WERKZEUG.length+" Dinge reichen für fast alles."],["quiz","quiz","lila","Quiz","10 Fragen. "+(S.best?"Dein Bestwert: "+S.best+" von 10.":"Wie viel weißt du schon?")],["gerettet","herz","red","Gerettet: "+n,n?"Deine Reparaturen auf einen Blick.":"Noch nichts. Dein erstes Teil wartet."]]
  .map(k=>`<a class="k klein" href="#${k[0]}" style="--acc:var(--${k[2]})">${sym(k[1])}<span class="kn">${k[3]}</span><span class="kd">${k[4]}</span></a>`).join("")}</div>
 <p class="fuss">Diese App hilft bei einfachen Arbeiten. Sie ersetzt keine Fachleute. Preise und Zeiten sind grobe Schätzungen. Bei Unsicherheit: aufhören und fragen.</p>`}

/* andere Wörter, nach denen Leute suchen */
const WORT={waschmaschine:"wäsche",trockner:"wäschetrockner",spuelmaschine:"geschirrspüler spülmaschine",kuehlschrank:"gefrierschrank tiefkühler",backofen:"herd ofen kochfeld ceran induktion",kaffeemaschine:"kaffeevollautomat espresso",staubsauger:"sauger",wasserhahn:"armatur spüle waschbecken",toilette:"wc klo spülkasten",abfluss:"rohr verstopft bad badewanne duschkopf",moebel:"schrank stuhl tisch regal kommode",fenster:"tür haustür schloss",heizung:"heizung radiator thermostat",wand:"loch tapete laminat parkett schimmel decke",rollladen:"rollo jalousie",garten:"mäher rasen gartenschere",handy:"smartphone telefon iphone android",laptop:"computer notebook pc",fernseher:"tv fernsehen",wlan:"internet wifi netz",konsole:"controller gamepad playstation xbox switch",fahrrad:"rad bike e-bike",kleidung:"hose jacke hemd socke nähen",schuhe:"stiefel tasche leder",drucker:"scanner tinte toner"};
function suche(t){t=t.trim().toLowerCase();if(t.length<2)return "";const w=t.split(/\s+/);
 const a=[...PROBLEME.map(p=>["p-"+p.id,p.t,G[p.g].n,G[p.g].n+" "+WORT[p.g]+" "+p.t+" "+JSON.stringify(p.f)]),...Object.keys(LOES).map(k=>["l-"+k,LOES[k].t,"Anleitung · "+G[LOES[k].g].n,LOES[k].t+" "+LOES[k].u+" "+G[LOES[k].g].n+" "+WORT[LOES[k].g]])]
  .filter(x=>w.every(y=>x[3].toLowerCase().includes(y))).map(x=>[x,w.filter(y=>x[1].toLowerCase().includes(y)).length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,9);
 return a.length?a.map(x=>`<a href="#${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></a>`).join(""):`<p>Nichts gefunden. Wähle unten dein Gerät.</p>`}

function geraet(id){const g=G[id];
 const np=PROBLEME.filter(p=>p.g===id).length,na=anl(id).length;
 return (FOTO[id]?`<div class="zeile1"><a class="zurueck" href="#start">‹ Start</a></div><nav class="wahl" aria-label="Gerät wechseln">${GRUPPEN.find(x=>x.g.includes(id)).g.map(y=>G[y]).map(x=>`<a href="#g-${x.id}" ${x.id===id?'aria-current="page"':""} style="--acc:var(--${x.f})">${ding(x.id,"mini2")}${x.n}</a>`).join("")}</nav><header class="held" style="--acc:var(--${g.f})">${ding(id,"gross")}<div><h1 tabindex="-1">${g.n}</h1><p class="sub">${np} Probleme, ${na} Anleitungen. Was ist bei dir kaputt?</p></div></header>`:kopf("start","Start",g.f,"Gerät",g.n,"Was ist das Problem?"))+`<div class="schutz">${sym("recht")}<span><b>Zuerst:</b> ${g.schutz}</span></div>
 <div class="liste" style="--acc:var(--${g.f})">${PROBLEME.filter(p=>p.g===id).map(p=>`<a class="lk frage" href="#p-${p.id}"><b>${p.t}</b><span class="d">Fehlersuche starten</span><span class="pfeil" aria-hidden="true">›</span></a>`).join("")}</div>
 <h2>Alle Anleitungen zum Lernen</h2><div class="liste zwei" style="--acc:var(--${g.f})">${anl(id).map(karte).join("")}</div>`}

function suchlauf(id){const p=P[id],g=G[p.g];if(weg.p!==id)weg={p:id,a:[]};
 const gf=g.gef&&GEFAHR[g.gef];if(!gf&&!weg.a.length)weg.a=[-1];
 const nr=weg.a.length+(gf?1:0);let h;
 if(!weg.a.length)h=`<h2 class="q">${gf.q}</h2><ul class="gef">${gf.l.map(x=>`<li>${x}</li>`).join("")}</ul><button class="ant rot" data-z="stopp">Ja, mindestens eins davon</button><button class="ant gruen" data-z="ok">Nein, nichts davon</button>`;
 else{const n=knoten();h=`<h2 class="q">${n.q}</h2>${n.h?`<p class="hilfe">${n.h}</p>`:""}${n.a.map((a,i)=>`<button class="ant" data-a="${i}">${a[0]}</button>`).join("")}`}
 return kopf("g-"+g.id,g.n,g.f,"Fehlersuche · "+g.n,p.t,"")+`<section class="card qk" style="--acc:var(--${g.f})"><div class="nr">Frage ${nr}</div>${h}</section>
 ${weg.a.length>(gf?0:1)?'<button class="btn grau" id="frzurueck">‹ Eine Frage zurück</button>':""}`}

function ziel(z){location.hash=z[0]==="!"?"s-"+z.slice(1):"l-"+z}

function stopp(id){const s=STOPP[id],p=P[weg.p],zu=p?"p-"+p.id:"start";
 return kopf(zu,p?"Fehlersuche":"Start","red","Stopp · hier nicht selbst weitermachen",s.t,s.w)+`
 <section class="card stopp"><div class="t">Das machst du jetzt</div><ol>${s.so.map(x=>`<li>${x}</li>`).join("")}</ol><div class="wer"><b>Hier bekommst du Hilfe:</b> ${s.wer}</div></section>
 ${notizfeld("Hinweis: "+s.t)}
 <div class="nav2"><a class="btn" href="#entscheiden">Lohnt sich das?</a><a class="btn grau" href="#rechte">Meine Rechte</a><a class="btn grau" href="#cafe">Repair-Café</a></div>`}
const notizfeld=x=>`<section class="card notiz"><label for="notiz"><b>Zettel für die Werkstatt</b><span>Ergänze Marke und Modellnummer. Dann kopieren und mitnehmen.</span></label><textarea id="notiz" rows="6">${esc(notiz(x))}</textarea><button class="btn" id="kopieren">Text kopieren</button></section>`;

/* ===== Anleitung ===== */
let L={id:null,s:1,auf:false,hak:[],lauf:null};
function anleitung(id){const o=LOES[id],p=P[weg.p],aus=p&&p.g,g=G[aus||o.g];
 if(L.id!==id)L={id,s:1,auf:!o.si.length,hak:o.si.map(()=>false),lauf:null};
 return kopf(p?"p-"+p.id:"g-"+o.g,p?"Fehlersuche":G[o.g].n,g.f,p?"Wahrscheinliche Ursache":"Anleitung · "+G[o.g].n,o.t,o.u)+`<div style="--acc:var(--${g.f})">
 ${o.gilt?`<p class="hilfe">${o.gilt}</p>`:""}
 <dl class="fakten"><div><dt>Dauer</dt><dd>${o.z}</dd></div><div><dt>Schwierigkeit</dt><dd>${punkte(o.s)} ${SCHWER[o.s]}</dd></div><div><dt>Kosten etwa</dt><dd>${o.k}</dd></div></dl>
 <section class="card wz"><div class="t">Das brauchst du</div><ul>${o.w.map(x=>`<li>${x}</li>`).join("")}</ul></section>
 <div id="arbeit"></div></div>`}
function arbeit(){const o=LOES[L.id],el=$("#arbeit");
 if(!L.auf){el.innerHTML=`<section class="card check"><div class="t">${sym("recht")} Sicherheits-Check</div><p>Hake alles ab. Dann öffnen sich die Schritte.</p>${o.si.map((x,i)=>`<label for="hk${i}"><input type="checkbox" id="hk${i}" ${L.hak[i]?"checked":""}><span>${SICHER[x]}</span></label>`).join("")}<button class="btn" id="los" ${L.hak.every(Boolean)?"":"disabled"}>Schritte zeigen</button><p class="mini">Kannst du einen Punkt nicht abhaken? Dann fang nicht an, sondern hol dir Hilfe.</p></section>`;
  $$("input",el).forEach((c,i)=>c.onchange=()=>{L.hak[i]=c.checked;$("#los").disabled=!L.hak.every(Boolean)});
  $("#los").onclick=()=>{L.auf=true;arbeit();$("#video").scrollIntoView({block:"start",behavior:"smooth"})};return}
 if(!S.ges.includes(L.id)){S.ges.push(L.id);save();seite()}
 el.innerHTML=`<section class="card" id="video"><div id="bild"></div><div class="schritt" id="text" aria-live="polite"></div>
 <div class="strg"><button class="b gross" id="play" aria-label="Abspielen">▶</button><input type="range" id="regler" min="1" max="${o.st.length}" step="1" value="${L.s}" aria-label="Schritt wählen"><button class="b" id="tempo" aria-label="Geschwindigkeit">1×</button><button class="b" id="neu" aria-label="Von vorne">↺</button><span class="trenner"></span><div class="gruppe">${o.st.map((_,i)=>`<button class="b" data-s="${i+1}" aria-label="Schritt ${i+1}">${i+1}</button>`).join("")}</div></div>
 <div class="nav2 innen"><button class="btn grau" id="vor">‹ Zurück</button><button class="btn" id="weiter">Weiter ›</button></div></section>
 <div class="infos"><div class="info" style="--acc:var(--blue)"><div class="t">Was ist das Problem?</div><p>${o.u}</p></div><div class="info" style="--acc:var(--grn)"><div class="t">So erkennst du Erfolg</div><p>${o.st[o.st.length-1][1]}</p></div><div class="info" style="--acc:var(--gold)"><div class="t">Tipp</div><p>${o.tipp}</p></div><div class="info" style="--acc:var(--red)"><div class="t">Aufhören, wenn …</div><p>etwas nur mit Gewalt geht, verbrannt riecht oder du unsicher bist. Dann ist Hilfe holen die richtige Entscheidung.</p></div></div>
 <section class="card erg" id="erg"><b>Hat es geholfen?</b><div class="nav2"><button class="btn gr" id="ja">Ja, gerettet!</button><button class="btn grau" id="nein">Nein, noch nicht</button></div><div id="ergt"></div></section>`;
 $("#play").onclick=()=>L.lauf?halt():spiel();$("#regler").oninput=e=>{halt();zeig(+e.target.value)};$("#neu").onclick=()=>{halt();zeig(1)};
 $("#tempo").onclick=()=>{S.tempo={1:2,2:.5}[S.tempo||1]||1;save();tempo();if(L.lauf){halt();spiel()}};tempo();
 $$("[data-s]",el).forEach(b=>b.onclick=()=>{halt();zeig(+b.dataset.s)});
 $("#vor").onclick=()=>{halt();zeig(L.s-1)};$("#weiter").onclick=()=>{halt();if(L.s<o.st.length)zeig(L.s+1);else $("#erg").scrollIntoView({block:"center",behavior:"smooth"})};
 $("#ja").onclick=()=>{if(!L.ok){L.ok=true;S.ret.push({l:L.id,g:P[weg.p]?P[weg.p].g:LOES[L.id].g,d:Date.now()});save()}$("#ergt").innerHTML=`<p class="gut">Stark! Das ist Reparatur Nummer ${S.ret.length}. <a href="#gerettet">Alle ansehen</a></p>`};
 $("#nein").onclick=()=>{$("#ergt").innerHTML=`<p>Kein Problem. Das ist als Nächstes wahrscheinlich:</p>${o.sonst.map(z=>{const f=z[0]==="!";return `<button class="ant${f?" rot":""}" data-ziel="${z}">${f?"Fachleute fragen: "+STOPP[z.slice(1)].t:LOES[z].t}</button>`}).join("")}`;$$("[data-ziel]").forEach(b=>b.onclick=()=>ziel(b.dataset.ziel))};
 zeig(L.s)}
const tempo=()=>{$("#tempo").textContent={1:"1×",2:"2×",.5:"½×"}[S.tempo||1]};
function zeig(s){const o=LOES[L.id],n=o.st.length;L.s=Math.max(1,Math.min(n,s));$("#bild").innerHTML=bild(L.id,L.s);
 $("#text").innerHTML=`<div class="nr">Schritt ${L.s} / ${n}</div><b>${o.st[L.s-1][0]}</b><p>${o.st[L.s-1][1]}</p>`;$("#regler").value=L.s;
 $$("[data-s]").forEach(b=>{const an=+b.dataset.s===L.s;b.classList.toggle("an",an);b.setAttribute("aria-current",an?"step":"false")});$("#vor").disabled=L.s===1;$("#weiter").textContent=L.s===n?"Fertig ›":"Weiter ›"}
function spiel(){const o=LOES[L.id];if(L.s===o.st.length)zeig(1);$("#play").textContent="❚❚";$("#play").setAttribute("aria-label","Pause");
 const tick=()=>{const z=(2200+o.st[L.s-1].join(" ").length*55)/(S.tempo||1);L.lauf=setTimeout(()=>{if(L.s>=o.st.length)return halt();zeig(L.s+1);tick()},z)};tick()}
function halt(){clearTimeout(L.lauf);L.lauf=null;const p=$("#play");if(p){p.textContent="▶";p.setAttribute("aria-label","Abspielen")}}

/* ===== Reparieren oder neu? ===== */
const ARTEN=[["waschmaschine","Waschmaschine"],["spuelmaschine","Spülmaschine"],["kuehl","Kühlschrank"],["kuehlkombi","Kühl-Gefrier-Kombination"],["gefrier","Gefrierschrank"],["staubsauger","Staubsauger"],["trockner","Trockner"],["backofen","Backofen oder Herd"],["kaffee","Kaffeemaschine"],["fernseher","Fernseher"],["drucker","Drucker"],["handy","Handy"],["laptop","Laptop"],["fahrrad","Fahrrad"],["anderes","Etwas anderes"]];
const KWH={kuehl:240,kuehlkombi:340,gefrier:430};
const EV={art:"waschmaschine",alter:6,neu:500,rep:120,mehr:4,leben:10,gew:"nein",kwh:""};
function entscheiden(){const v=Object.assign({},EV,S.e);
 const f=(id,t,e,h)=>`<label for="e-${id}"><span>${t}</span><span class="feld"><input id="e-${id}" type="number" inputmode="decimal" min="0" value="${esc(v[id])}"><i>${e}</i></span>${h?`<small>${h}</small>`:""}</label>`;
 return kopf("start","Start","gold","Entscheidungshilfe","Reparieren oder neu kaufen?","Trag deine Zahlen ein. Das Ergebnis ändert sich sofort.")+`<div style="--acc:var(--gold)">
 <section class="card form"><label for="e-art"><span>Was ist kaputt?</span><select id="e-art">${ARTEN.map(a=>`<option value="${a[0]}" ${v.art===a[0]?"selected":""}>${a[1]}</option>`).join("")}</select></label>
 <label for="e-gew"><span>Vor weniger als 2 Jahren beim Händler gekauft?</span><select id="e-gew"><option value="nein" ${v.gew==="nein"?"selected":""}>Nein</option><option value="ja" ${v.gew==="ja"?"selected":""}>Ja</option></select></label>
 ${f("alter","Wie alt ist es?","Jahre")}${f("rep","Was kostet die Reparatur?","€","Frag nach einem Kostenvoranschlag.")}${f("neu","Was kostet ein ähnliches neues?","€")}${f("mehr","Wie lange hält es danach wohl noch?","Jahre","Nur eine Schätzung.")}${f("leben","Wie lange hält ein neues?","Jahre","Nur eine Schätzung.")}
 <div id="kwhf">${f("kwh","Stromverbrauch pro Jahr, falls bekannt","kWh","Messbar mit einem Strommessgerät.")}</div></section>
 <div id="urteil" aria-live="polite"></div>
 <section class="card text"><div class="t">So rechnet die App</div><p>1. Sie teilt die Kosten durch die Jahre. So siehst du, was ein Jahr Nutzung kostet.</p><p>2. Sie vergleicht die Reparatur mit dem Neupreis. Je älter das Gerät, desto weniger Prozent lohnen sich. Bis 4 Jahre gelten 65 bis 80 %, bei 5 bis 7 Jahren 35 bis 70 %, bei 8 bis 10 Jahren 30 bis 50 %. Diese Werte sind von 2013 und für Haushaltsgeräte gemacht. Für ältere Geräte nimmt die App 20 bis 30 % an. Das ist eine eigene, vorsichtige Annahme.</p><p>3. Fürs Klima lohnt sich Weiternutzen und Reparieren laut Umweltbundesamt in den meisten Fällen.</p>${quellen(["safe","uba","kwh"])}</section></div>`}
function urteil(){const v={};["art","gew","alter","rep","neu","mehr","leben","kwh"].forEach(k=>v[k]=$("#e-"+k).value);S.e=v;save();
 $("#kwhf").hidden=!KWH[v.art];
 const n=k=>parseFloat(String(v[k]).replace(",",".")),al=n("alter"),re=n("rep"),ne=n("neu"),me=n("mehr"),le=n("leben"),kw=n("kwh"),el=$("#urteil");
 if(v.gew==="ja"){el.innerHTML=`<section class="card urt" style="--acc:var(--blue)"><h2>Erst zum Händler!</h2><p>Du hast wahrscheinlich noch Gewährleistung. War das Gerät von Anfang an mangelhaft, ist die Reparatur kostenlos. Schraub nichts selbst auf.</p><a class="btn" href="#rechte">Meine Rechte prüfen</a></section>`;return}
 if(!(re>=0&&ne>0&&me>0&&le>0&&al>=0)){el.innerHTML=`<section class="card urt"><p>Bitte fülle alle Felder mit Zahlen über 0 aus.</p></section>`;return}
 const [lo,hi]=al<=4?[.65,.8]:al<=7?[.35,.7]:al<=10?[.3,.5]:[.2,.3],p=re/ne,jr=re/me,jn=ne/le,fress=KWH[v.art]&&kw>KWH[v.art];
 let t,f,x;
 if(fress){t="Eher austauschen";f="orange";x=`Das Gerät braucht mehr als ${KWH[v.art]} kWh im Jahr. Ab dieser Grenze lohnt sich laut Umweltbundesamt ein sparsames neues.`}
 else if(p<=lo&&jr<=jn*1.2){t="Reparieren lohnt sich";f="grn";x="Die Reparatur ist günstig im Vergleich zum neuen Gerät."}
 else if(p>hi&&jr>jn){t="Eher neu oder gebraucht kaufen";f="orange";x="Die Reparatur ist für dieses Alter teuer. Schau auch nach einem geprüften gebrauchten Gerät."}
 else if(jr<=jn){t="Eher reparieren";f="grn";x="Pro Jahr ist die Reparatur günstiger. Hol zur Sicherheit einen zweiten Preis."}
 else{t="Knapp. Hol einen zweiten Preis";f="gold";x="Beides ist vertretbar. Frag im Repair-Café oder in einer freien Werkstatt nach."}
 const m=Math.max(jr,jn);
 el.innerHTML=`<section class="card urt" style="--acc:var(--${f})"><h2>${t}</h2><p>${x}</p><div class="vgl"><div><span>Reparatur</span><span class="bal gr"><i style="width:${jr/m*100}%"></i></span><b>${eur(jr)} pro Jahr</b></div><div><span>Neu</span><span class="bal gr neu2"><i style="width:${jn/m*100}%"></i></span><b>${eur(jn)} pro Jahr</b></div></div><p class="mini">Die Reparatur kostet ${proz(p)} vom Neupreis. Bei ${al.toLocaleString("de-DE")} Jahren lohnen sich nach der Faustregel ${proz(lo)} bis ${proz(hi)}.${["handy","laptop","fahrrad","anderes","kaffee","fernseher","drucker"].includes(v.art)?" Für diese Sache ist die Regel nur ein grober Anhalt.":""}</p></section>`}

/* ===== Rechte ===== */
function rechte(){const v=S.r||{};
 return kopf("start","Start","grn","Stand "+STAND_RECHT+" · Deutschland","Deine Rechte","Kaputt heißt nicht immer selbst zahlen. Prüfe zuerst, was dir zusteht.")+`<div style="--acc:var(--grn)">
 <section class="card form"><div class="t">Rechte-Check</div><label for="r-tag"><span>Wann hast du es bekommen?</span><input id="r-tag" type="date" value="${esc(v.tag||"")}"></label><label for="r-von"><span>Von wem?</span><select id="r-von">${[["neu","Neu vom Händler"],["alt","Gebraucht vom Händler"],["priv","Von einer Privatperson"]].map(a=>`<option value="${a[0]}" ${v.von===a[0]?"selected":""}>${a[1]}</option>`).join("")}</select></label><div id="rerg" aria-live="polite"></div></section>
 <div class="infos">${RECHTE.map(r=>`<div class="info" style="--acc:var(--${r.f})"><div class="t">${r.t}</div><p>${r.x}</p>${quellen(r.q)}</div>`).join("")}</div>
 <h2>Gibt es Geld für Reparaturen?</h2>
 <div class="infos"><div class="info" style="--acc:var(--gold)"><div class="t">Sachsen</div><p>50 % der Kosten, höchstens 200 € pro Reparatur. Die Rechnung muss mindestens 115 € betragen. Seit dem 2. Dezember 2026 ist Pause: Anträge sind gerade nicht möglich. Ab 11. Januar 2027 soll es weitergehen, wenn genug Geld da ist.</p>${quellen(["sab"])}</div>
 <div class="info" style="--acc:var(--red)"><div class="t">Berlin und Thüringen</div><p>In Berlin ist das Geld aufgebraucht. In Thüringen endete der Bonus am 31. Dezember 2025. Neue Anträge sind nicht möglich.</p>${quellen(["ber","thu"])}</div>
 <div class="info" style="--acc:var(--blue)"><div class="t">Rest von Deutschland</div><p>Einen Bonus vom Bund gibt es nicht. Manche Städte haben eigene Programme. Frag bei deiner Stadt nach „Reparaturbonus“.</p>${quellen(["tst"])}</div></div>
 <p class="fuss">Das ist eine einfache Erklärung und keine Rechtsberatung. Die Angaben wurden am ${STAND_RECHT} per Websuche geprüft. Gesetze können sich ändern. Im Streit hilft die Verbraucherzentrale.</p></div>`}
function rcheck(){const t=$("#r-tag").value,v=$("#r-von").value,el=$("#rerg");S.r={tag:t,von:v};save();
 if(v==="priv"){el.innerHTML=`<div class="erkl"><b>Von privat</b><p>Schau in den Kaufvertrag oder die Anzeige. Steht dort „keine Gewährleistung“, hast du meist keinen Anspruch. Ein Recht auf Reparatur beim Hersteller kann trotzdem bestehen.</p></div>`;return}
 if(!/^\d{4}-\d\d-\d\d$/.test(t)){el.innerHTML='<p class="mini">Trag das Datum ein. Dann siehst du, was für dich gilt.</p>';return}
 const [y,m,d]=t.split("-").map(Number),k=new Date(y,m-1,d),j=a=>new Date(y+a,m-1,d),h=new Date();h.setHours(0,0,0,0);let a;
 if(k>h)a=["Datum prüfen","Dieser Tag liegt in der Zukunft."];
 else if(h<=j(1))a=["Beste Lage: Geh zum Händler",`Bis ${datum(j(1))} wird vermutet, dass der Fehler schon beim Kauf da war. Deine Gewährleistung läuft grundsätzlich bis ${datum(j(2))}.`];
 else if(h<=j(2))a=["Gewährleistung läuft noch",`Sie gilt grundsätzlich bis ${datum(j(2))}. Du musst jetzt aber beweisen, dass der Fehler von Anfang an da war. Frag trotzdem nach. Viele Händler sind kulant.`];
 else a=["Gewährleistung ist wohl vorbei",`Sie endete grundsätzlich am ${datum(j(2))}. Prüfe eine Hersteller-Garantie. Steht dein Gerät auf der EU-Liste, muss der Hersteller es gegen Bezahlung reparieren.`];
 const plus=k>=new Date(2026,6,31)&&k<=h&&h<=j(2)?" Lässt du reparieren statt tauschen, bekommst du einmal 12 Monate dazu.":"",alt=v==="alt"&&k<=h&&h<=j(2)?" Bei gebrauchter Ware kann die Frist auf 1 Jahr verkürzt sein. Schau in den Vertrag.":"";
 el.innerHTML=`<div class="erkl"><b>${a[0]}</b><p>${a[1]}${plus}${alt}</p></div>`}

/* ===== Weitere Seiten ===== */
const cafe=()=>kopf("start","Start","orange","Gemeinsam statt allein","Repair-Café finden","Dort reparierst du zusammen mit Menschen, die sich auskennen. In Deutschland gibt es rund 1.900 davon.")+`<div style="--acc:var(--orange)">
 <div class="bento zwei2"><a class="k klein" href="https://www.reparatur-initiativen.de/" target="_blank" rel="noopener">${sym("cafe")}<span class="kn">reparatur-initiativen.de</span><span class="kd">Karte und Termine für Deutschland. Dort steht auch, was repariert wird.</span></a><a class="k klein" href="https://www.repaircafe.org/de/" target="_blank" rel="noopener">${sym("cafe")}<span class="kn">repaircafe.org</span><span class="kd">Suche nach Ort oder Postleitzahl, auch außerhalb von Deutschland.</span></a></div>
 <div class="infos"><div class="info" style="--acc:var(--blue)"><div class="t">Was kostet das?</div><p>Die Hilfe ist meist kostenlos. Ersatzteile zahlst du selbst. Eine kleine Spende ist gern gesehen.</p></div><div class="info" style="--acc:var(--grn)"><div class="t">So bereitest du dich vor</div><p>Melde dich möglichst vorher an, oft ist viel los. Mach das Gerät sauber. Bring Kabel, Zubehör und Anleitung mit und schreib den Fehler auf.</p></div><div class="info" style="--acc:var(--gold)"><div class="t">Was du wissen solltest</div><p>Niemand kann versprechen, dass es klappt. Eine Garantie gibt es nicht. Läuft die Gewährleistung noch, geh zuerst zum Händler.</p></div><div class="info" style="--acc:var(--red)"><div class="t">Frag vorher nach</div><p>Große Geräte wie Waschmaschinen, Mikrowellen und Sachen mit beschädigtem Akku nehmen viele nicht an.</p></div></div>
 ${quellen(["cafe"])}<p class="mini">Kein Repair-Café in der Nähe? Such auch nach „Offene Werkstatt“, „Nähcafé“ oder „Fahrrad-Selbsthilfe“.</p></div>`;
const sicher=()=>kopf("start","Start","red","Sicherheit geht vor","Das darfst du nie selbst öffnen","Hier gibt es keine Anleitung. Diese Arbeiten sind lebensgefährlich oder nur Fachleuten erlaubt.")+`<div class="infos">${TABU.map(t=>`<div class="info" style="--acc:var(--red)"><div class="t">${t[0]}</div><p>${t[1]}</p></div>`).join("")}</div>
 <h2>Vor jeder Reparatur</h2><section class="card text" style="--acc:var(--grn)"><ol><li><b>Strom weg.</b> Stecker ziehen. Ausschalten allein reicht nicht.</li><li><b>Wasser weg.</b> Hahn oder Eckventil zudrehen. Weißt du, wo dein Haupthahn ist? Schau heute nach.</li><li><b>Abkühlen lassen.</b> Heißes Wasser und heiße Teile verletzen.</li><li><b>Platz und Licht.</b> Handtuch unterlegen, Schrauben in eine Schale.</li><li><b>Fotos machen.</b> Vor jedem Schritt eins. So weißt du, wie es zusammengehört.</li></ol></section>
 <section class="card stopp"><div class="t">Notfall</div><p><b>112</b> Feuerwehr und Rettungsdienst. Bei Stromschlag: erst Strom abschalten, dann helfen. Auch wenn es dir danach gut geht, lass dich untersuchen.</p></section>`;
const werkzeug=()=>kopf("start","Start","blue","Lernen","Deine Werkzeugkiste","Mit diesen "+WERKZEUG.length+" Dingen schaffst du die meisten Anleitungen in dieser App.")+`<div class="liste" style="--acc:var(--blue)">${WERKZEUG.map(w=>{const r=new RegExp(w[2]),a=Object.keys(LOES).filter(k=>LOES[k].w.some(x=>r.test(x)));return `<details class="card wzg"><summary><b>${w[0]}</b><span>${a.length} ${a.length===1?"Anleitung":"Anleitungen"}</span></summary><p>${w[1]}</p><p class="links">${a.map(k=>`<a href="#l-${k}">${LOES[k].t}</a>`).join("")}</p></details>`}).join("")}</div>`;
const gerettet=()=>kopf("start","Start","red","Dein Erfolg","Gerettet: "+S.ret.length,S.ret.length?"Jedes davon liegt nicht im Müll.":"Tippe nach einer Reparatur auf „Ja, gerettet!“. Dann erscheint sie hier.")+`<div class="liste" style="--acc:var(--red)">${S.ret.map((r,i)=>[r,i]).reverse().filter(([r])=>LOES[r.l]&&G[r.g]).map(([r,i])=>`<div class="lk ges">${sym(r.g)}<b>${LOES[r.l].t}</b><span class="d">${G[r.g].n} · ${datum(new Date(r.d))}</span><button class="b weg2" data-weg="${i}" aria-label="Eintrag löschen">✕</button></div>`).join("")||`<a class="btn" href="#start">Gerät wählen</a>`}</div>`;

/* ===== Quiz ===== */
let qz=null;const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function qneu(){const ks=misch(Object.keys(LOES).filter(k=>k!=="start")).slice(0,3);
 const b=ks.map(k=>{const f=misch(Object.keys(LOES).filter(x=>x!==k&&LOES[x].g!==LOES[k].g)).slice(0,3).map(x=>LOES[x].t);return {q:"Welche Reparatur zeigt das Bild?",b:k,r:LOES[k].t,a:misch([LOES[k].t,...f]),e:LOES[k].u,z:"l-"+k}});
 qz={i:0,p:0,f:[],l:misch([...b,...misch(FRAGEN).slice(0,7).map(f=>({q:f[0],r:f[1],a:misch(f.slice(1,5)),e:f[5],z:f[6]}))])}}
const zname=z=>z.startsWith("l-")?LOES[z.slice(2)].t:{sicher:"Das darfst du nie selbst öffnen",rechte:"Deine Rechte",entscheiden:"Reparieren oder neu?",cafe:"Repair-Café"}[z];
function quiz(){if(!qz)qneu();
 if(qz.i>=10){const p=qz.p,neu=p>S.best;if(neu){S.best=p;save()}const f=[...new Set(qz.f)];qz.ende=1;
  return kopf("start","Start","lila","Quiz","Geschafft!","")+`<section class="card qk" style="--acc:var(--lila)"><div class="punkte">${p} / 10</div><p>${p>=9?"Du bist ein Reparatur-Profi.":p>=6?"Gut gemacht. Da geht noch mehr.":"Guter Anfang. Schau dir die Themen unten an."} ${neu?"Neuer Bestwert!":"Bestwert: "+S.best+" von 10."}</p>${f.length?`<h2>Zum Wiederholen</h2><div class="liste">${f.map(z=>`<a class="lk" href="#${z}"><b>${zname(z)}</b></a>`).join("")}</div>`:""}<button class="btn" id="qnoch">Neue Runde</button></section>`}
 const q=qz.l[qz.i];
 return kopf("start","Start","lila","Frage "+(qz.i+1)+" von 10 · "+qz.p+" richtig","Quiz","")+`<section class="card qk" style="--acc:var(--lila)">${q.b?bild(q.b,LOES[q.b].st.length>3?3:2,true):""}<div class="frage">${q.q}</div>${q.a.map((a,i)=>`<button class="ant" data-q="${i}">${a}</button>`).join("")}<div id="qe" aria-live="polite"></div></section>`}
function qbind(){const n=$("#qnoch");if(n){n.onclick=()=>{qz=null;zeichne()};return}
 const q=qz.l[qz.i];$$("[data-q]").forEach(b=>b.onclick=()=>{const w=q.a[b.dataset.q],ok=w===q.r;if(ok)qz.p++;else qz.f.push(q.z);
  $$("[data-q]").forEach(x=>{x.disabled=true;if(q.a[x.dataset.q]===q.r)x.classList.add("ri");else if(x===b)x.classList.add("fa")});
  const letzt=qz.i===9;qz.i++;
  $("#qe").innerHTML=`<div class="erkl"><b>${ok?"Richtig":"Leider falsch"}</b><p>${q.e}</p><a href="#${q.z}">Mehr dazu: ${zname(q.z)}</a></div><button class="btn" id="qw">${letzt?"Ergebnis zeigen":"Nächste Frage"}</button>`;$("#qw").onclick=()=>zeichne();$("#qw").scrollIntoView({block:"nearest"})})}

/* ===== Seitenleiste am PC ===== */
const offen=new Set();
function seite(){const el=$("#leiste"),h=location.hash.slice(1),alt=$("#ssuch")?$("#ssuch").value:"";
 el.innerHTML=`<a class="marke" href="#start">Reparieren statt Wegwerfen</a><label class="weg" for="ssuch">Suchen</label><input id="ssuch" type="search" placeholder="Suchen …" value="${esc(alt)}" autocomplete="off"><div id="sl"></div>`;
 /* aufklappen: von Hand geöffnete Geräte merken, das aktuelle Gerät öffnet sich von selbst, bei der Suche ist alles offen */
 const jetzt=h.startsWith("g-")?h.slice(2):h.startsWith("p-")&&P[h.slice(2)]?P[h.slice(2)].g:h.startsWith("l-")&&LOES[h.slice(2)]?LOES[h.slice(2)].g:null;
 if(jetzt&&seite.h!==h)offen.add(jetzt);seite.h=h;
 const f=()=>{const t=$("#ssuch").value.trim().toLowerCase();$("#sl").innerHTML=GRUPPEN.map(x=>{const y=x.g.map(id=>G[id]).map(g=>{const a=anl(g.id).filter(k=>!t||(LOES[k].t+" "+LOES[k].u+" "+g.n+" "+WORT[g.id]).toLowerCase().includes(t));if(!a.length)return "";const o=!!t||offen.has(g.id);
  return `<div class="grp ${o?"auf":""}" style="--acc:var(--${g.f})"><button class="bh" data-auf="${g.id}" aria-expanded="${o}" aria-controls="gr-${g.id}">${FOTO[g.id]?ding(g.id,"mini2"):""}<span>${g.n}</span><i class="anz">${a.length}</i><i class="pf2" aria-hidden="true">›</i></button><div id="gr-${g.id}" ${o?"":"hidden"}><a class="sl start ${h==="g-"+g.id?"an":""}" href="#g-${g.id}"><span>Fehlersuche starten</span></a>${a.map(k=>`<a class="sl ${h==="l-"+k?"an":""}" href="#l-${k}"><span>${LOES[k].t}</span>${S.ges.includes(k)?"<i>✓</i>":""}</a>`).join("")}</div></div>`}).join("");return y?`<div class="gt">${x.n}</div>`+y:""}).join("")||'<p class="mini">Nichts gefunden.</p>';
  $$("[data-auf]",el).forEach(b=>b.onclick=()=>{const z=b.nextElementSibling,o=z.hidden;z.hidden=!o;b.setAttribute("aria-expanded",o);b.parentNode.classList.toggle("auf",o);if(!t){o?offen.add(b.dataset.auf):offen.delete(b.dataset.auf)}})};
 $("#ssuch").oninput=f;f()}

/* ===== Navigation ===== */
function zeichne(){halt();const h=location.hash.slice(1)||"start",[a,...r]=h.split("-"),id=r.join("-"),m=$("#haupt");let html,nach;
 if(a==="g"&&G[id]){weg={p:null,a:[]};html=geraet(id);nach=()=>{const w=$(".wahl"),x=w&&$("[aria-current]",w);if(x)w.scrollLeft=x.offsetLeft-w.offsetLeft-16}}
 else if(a==="p"&&P[id]){html=suchlauf(id);nach=()=>{$$("[data-a]").forEach(b=>b.onclick=()=>{const n=knoten().a[b.dataset.a][1];if(typeof n==="string"){L.id=null;ziel(n)}else{weg.a.push(+b.dataset.a);zeichne()}});
   $$("[data-z]").forEach(b=>b.onclick=()=>{if(b.dataset.z==="stopp")ziel(GEFAHR[G[P[id].g].gef].z);else{weg.a=[-1];zeichne()}});const z=$("#frzurueck");if(z)z.onclick=()=>{weg.a.pop();zeichne()}}}
 else if(a==="l"&&LOES[id]){html=anleitung(id);nach=arbeit}
 else if(a==="s"&&STOPP[id]){html=stopp(id);nach=()=>{$("#kopieren").onclick=async e=>{const t=$("#notiz");let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch(x){t.select();try{ok=document.execCommand("copy")}catch(y){}}e.target.textContent=ok?"Kopiert ✓":"Text ist markiert. Bitte selbst kopieren."}}}
 else if(h==="entscheiden"){html=entscheiden();nach=()=>{$$(".form input,.form select").forEach(x=>x.oninput=urteil);urteil()}}
 else if(h==="rechte"){html=rechte();nach=()=>{$$(".form input,.form select").forEach(x=>x.oninput=rcheck);rcheck()}}
 else if(h==="cafe")html=cafe();else if(h==="sicher")html=sicher();else if(h==="werkzeug")html=werkzeug();
 else if(h==="gerettet"){html=gerettet();nach=()=>$$("[data-weg]").forEach(b=>b.onclick=()=>{S.ret.splice(+b.dataset.weg,1);save();zeichne()})}
 else if(h==="quiz"){if(qz&&qz.ende)qz=null;html=quiz();nach=qbind}
 else{weg={p:null,a:[]};html=start();nach=()=>{$$("[data-spr]").forEach(b=>b.onclick=()=>$("#"+b.dataset.spr).scrollIntoView({block:"start",behavior:"smooth"}));$("#such").oninput=e=>$("#treffer").innerHTML=suche(e.target.value)}}
 m.innerHTML=html;if(nach)nach();seite();scrollTo(0,0);const t=$("h1",m);if(t&&zeichne.n)t.focus({preventScroll:true});zeichne.n=1}
addEventListener("hashchange",zeichne);
addEventListener("keydown",e=>{if(!$("#video")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==="ArrowRight"){halt();zeig(L.s+1)}if(e.key==="ArrowLeft"){halt();zeig(L.s-1)}});
thema();zeichne();
