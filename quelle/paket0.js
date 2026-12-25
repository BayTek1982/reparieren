/* ===== Erweiterung: 15 neue Themen. Gemeinsames: Gruppen, Zeichnungen, Gefahren, Stopp-Seiten ===== */
const GRUPPEN=[
 {n:"Küche und Wäsche",g:["waschmaschine","trockner","spuelmaschine","kuehlschrank","backofen","kaffeemaschine","staubsauger"]},
 {n:"Bad und Wasser",g:["wasserhahn","toilette","abfluss"]},
 {n:"Wohnung und Garten",g:["moebel","fenster","heizung","wand","rollladen","garten"]},
 {n:"Technik",g:["handy","laptop","fernseher","drucker","wlan","konsole"]},
 {n:"Unterwegs und Kleidung",g:["fahrrad","kleidung","schuhe"]}
];
const TRO=()=>r(90,14,140,172,8)+l("M90 48H230")+r(98,22,48,18,3)+c(206,31,7)+c(160,112,42)+c(160,112,31,"m");
const OFE=()=>r(80,14,160,172,6)+l("M80 46H240")+[100,124,196,220].map(x=>c(x,30,6)).join("")+r(94,62,132,96,5)+l("M104 72H216M94 176H226","m")+l("M110 54H210","g dick");
const KAF=()=>r(100,30,120,150,8)+r(108,40,30,70,3,"m")+l("M150 62h50v22h-14v12h-20v-12h-16z","g")+r(100,166,120,14,3)+l("M160 138h30l-4 24h-22z","g");
const WC=()=>r(120,14,80,66,6)+c(160,26,7)+l("M112 92h96l-10 44c-4 14-20 22-26 24v24h-24v-24c-8-2-22-10-26-24z","g")+r(108,84,104,10,5);
const KST=()=>r(60,20,200,160,8)+l("M60 74c14-6 26 6 40 0s26 6 40 0 26 6 40 0 26 6 40 0 26 6 40 0","w")+r(146,64,28,92,5)+c(160,162,16)+l("M84 180V60","g dick")+l("M84 70h34","g")+r(112,62,24,18,8);
const DKO=()=>l("M150 190V110","g rohr")+c(150,70,50)+[[150,70],[130,62],[170,62],[136,86],[164,86],[150,46],[118,78],[182,78]].map(p=>c(p[0],p[1],3.5,"m")).join("");
const FEN=()=>r(70,12,180,176,4)+r(84,26,152,148,3)+r(98,40,124,120,2,"m")+l("M228 92v26","k dick");
const TUR=()=>r(96,8,128,184,3)+r(106,16,108,176,3)+l("M116 106h22","g dick")+c(120,122,4)+r(208,34,10,20,2)+r(208,146,10,20,2);
const HEI=()=>r(50,40,200,120,6)+[70,90,110,130,150,170,190,210,230].map(x=>l(`M${x} 48V152`,"m")).join("")+l("M250 60h16","g dick")+r(266,48,30,24,6)+l("M281 72V190M70 160V190","g dick")+r(40,46,10,12,2);
const WAN=()=>r(20,16,280,130,3)+r(20,146,280,38,3)+l("M20 165H300M110 146v19M210 165v19","m");
const ROL=()=>r(80,10,160,24,4)+l("M80 34V188M240 34V188","g dick")+[0,1,2,3,4,5,6].map(i=>r(86,38+i*14,148,11,2)).join("")+l("M270 34V150","g")+r(260,150,20,34,3);
const MAE=()=>l("M70 120h130l20 34H56z","g")+r(104,88,58,32,6)+c(80,162,18)+c(200,162,16)+l("M196 122L280 40","g dick")+l("M262 40h30","g dick");
const TV=()=>r(50,16,220,132,6)+r(58,24,204,112,2,"m")+l("M100 148l-14 24M220 148l14 24","g dick");
const DRU=()=>r(60,70,200,80,8)+l("M90 70L104 22H216L230 70Z","g")+r(84,120,152,14,3,"m")+l("M92 134h136l16 44H76z","g")+c(238,86,4);
const ROU=()=>r(80,110,160,44,8)+l("M100 110V40M160 110V30M220 110V40","g dick")+[104,122,140].map(x=>c(x,132,4,"o f")).join("");
const PAD=()=>l("M90 60C60 60 40 120 48 150C54 172 78 170 92 146H228C242 170 266 172 272 150C280 120 260 60 230 60Z","g")+c(122,120,17)+c(198,120,17)+l("M86 88h22M97 77v22","g dick")+c(226,78,5)+c(240,92,5)+c(226,106,5)+c(212,92,5);
const SCH=()=>l("M90 30h60v66c30 8 80 16 88 48v14H90Z","g")+r(86,158,156,16,5)+l("M128 50h22M128 66h22M128 82h24M152 98l8-12M170 106l6-12","m");

Object.assign(SYM,{
 trockner:'<rect x="8" y="5" width="32" height="38" rx="4"/><path d="M8 14h32M12 9.500h9"/><circle cx="24" cy="28" r="10"/><path d="M20 32c-3-4 3-4 0-8M25 32c-3-4 3-4 0-8"/>',
 kaffeemaschine:'<path d="M10 5h28v8H26v6h-6v-6H10zM10 13v30h28v-6H18V13M23 25h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/>',
 backofen:'<rect x="7" y="5" width="34" height="38" rx="3"/><path d="M7 15h34M13 10h1M20 10h1M27 10h1M34 10h1"/><rect x="13" y="21" width="22" height="16" rx="2"/>',
 toilette:'<path d="M12 5h12v17H12zM9 24h28c0 8-5 12-11 14v6H15v-6c-4-3-6-8-6-14z"/>',
 abfluss:'<path d="M10 44V14a8 8 0 0 1 16 0v4M18 18h16a8 8 0 0 0-16 0zM20 25v3M26 25v3M32 25v3M20 33v3M26 33v3M32 33v3"/>',
 fenster:'<rect x="7" y="5" width="34" height="38" rx="2"/><path d="M24 5v38M7 24h17M28 22v6"/>',
 heizung:'<rect x="6" y="13" width="32" height="25" rx="3"/><path d="M13 13v25M20 13v25M27 13v25M33 13v25M38 18h6v6M12 38v5M32 38v5"/>',
 wand:'<rect x="6" y="6" width="28" height="12" rx="2"/><path d="M34 12h7v11H24v6M21 29h6v15h-6z"/>',
 rollladen:'<path d="M7 5h34v7H7zM9 12v32M39 12v32M9 18h30M9 24h30M9 30h30M24 30v6"/>',
 garten:'<path d="M6 30h26l4 7H4z"/><circle cx="11" cy="39" r="4.500"/><circle cx="31" cy="39" r="4.500"/><path d="M13 30v-7h12v7M31 30L42 8M38 8h7"/>',
 fernseher:'<rect x="4" y="8" width="40" height="27" rx="3"/><path d="M15 35l-3 7M33 35l3 7"/>',
 drucker:'<path d="M13 17V5h22v12"/><rect x="5" y="17" width="38" height="17" rx="3"/><path d="M12 28h24v15H12zM17 34h14"/>',
 wlan:'<path d="M5 19c11-11 27-11 38 0M12 26c7-7 17-7 24 0M18 32c4-3 8-3 12 0"/><circle cx="24" cy="38" r="2"/>',
 konsole:'<path d="M14 13C6 13 3 26 4 33c1 6 7 5 10-1h20c3 6 9 7 10 1 1-7-2-20-10-20zM12 22h8M16 18v8"/><circle cx="32" cy="22" r="2.500"/>',
 schuhe:'<path d="M12 6h13v16c6 2 16 4 18 12v3H12zM12 41h31M20 11h5M20 16h5"/>'
});
Object.assign(SICHER,{
 sich:"Die Sicherung für den Herd ist aus. Ich habe geprüft: Er geht nicht mehr an.",
 eck:"Das Eckventil am Spülkasten ist zugedreht.",
 zuend:"Der Motor ist aus und kalt. Zündkerzen-Stecker abgezogen, bei Elektro der Stecker oder Akku.",
 hand:"Ich trage feste Handschuhe.",brille:"Ich trage eine Schutzbrille.",
 heiz:"Der Heizkörper ist abgedreht und nur noch lauwarm.",
 leiter:"Die Leiter steht fest, und jemand ist in der Nähe.",
 netz:"Der Netzstecker ist gezogen. Das Gehäuse bleibt zu.",
 mittel:"Es ist kein anderes Putz- oder Rohrmittel im Abfluss."
});
Object.assign(GEFAHR,{
 herd:{q:"Siehst oder merkst du eins davon?",l:["Es riecht nach Gas","Rauch, Funken oder Schmorgeruch","Es kribbelt beim Anfassen","Das Kochfeld aus Glas hat einen Riss","Die Sicherung fliegt heraus"],z:"!herd"},
 heizung:{q:"Siehst oder merkst du eins davon?",l:["Es riecht nach Gas oder Abgas","Der CO-Melder piept, oder mehreren Menschen ist übel oder schwindlig","Wasser läuft aus Heizkörper oder Rohr","Die Therme oder der Kessel zeigt eine Störung"],z:"!heizung"},
 garten:{q:"Siehst oder merkst du eins davon?",l:["Benzin läuft aus oder riecht stark","Kabel oder Akku ist beschädigt","Das Messer ist verbogen oder hat einen Riss","Der Mäher ist gegen einen Stein geknallt und rüttelt jetzt stark"],z:"!garten"},
 rollo:{q:"Siehst du eins davon?",l:["Der Rollladen hängt lose und kann herunterfallen","Er hat einen Motor und reagiert nicht","Lamellen sind aus der Schiene gesprungen","Der Kasten oder die Wand ist nass"],z:"!rollo"},
 fenster:{q:"Siehst du eins davon?",l:["Das Glas hat einen Sprung","Der Flügel hängt nur noch an einem Punkt","Der Rahmen ist morsch oder lose in der Wand"],z:"!glas"},
 wand:{q:"Siehst du eins davon?",l:["Die Stelle ist nass oder wird größer","Schimmel auf einer größeren Fläche als ein kleines Kissen","Der Riss ist breiter als 2 Millimeter oder wächst","An der Stelle liegt ein Kabel frei"],z:"!wand"}
});
Object.assign(STOPP,{
 herd:{t:"Herd aus und Hilfe holen",w:"Gas kann explodieren. Der Herd hängt außerdem an einer starken festen Stromleitung. Ein gesprungenes Kochfeld kann unter Strom stehen.",so:["Gasgeruch: keine Schalter, keine Flamme, nicht klingeln. Fenster auf, Gashahn zu, alle raus. Von draußen den Gas-Notdienst oder 112 anrufen.","Sonst: Schalte die Herd-Sicherung aus.","Ein gesprungenes Kochfeld nicht mehr benutzen und nicht nass wischen.","Den Herd nicht selbst ausbauen oder anschließen."],wer:"Bei Gas der Notdienst des Netzbetreibers, sonst Elektro-Fachbetrieb oder Kundendienst"},
 heizung:{t:"Heizung: Das ist Arbeit für Fachleute",w:"Abgase sind giftig und oft nicht zu riechen. An Gas, Therme, Kessel und Rohren darf nur ein Fachbetrieb arbeiten.",so:["CO-Melder oder Übelkeit: sofort alle raus an die frische Luft, 112 anrufen.","Gasgeruch: keine Schalter, keine Flamme, Fenster auf, raus. Von draußen den Notdienst anrufen.","Läuft Wasser aus: Eimer unterstellen und die Ventile am Heizkörper zudrehen.","Zur Miete? Melde es sofort der Vermietung. Eine kalte Wohnung im Winter ist ein Notfall."],wer:"Heizungs-Fachbetrieb, bei Miete über die Vermietung"},
 garten:{t:"So nicht mehr einschalten",w:"Ein verbogenes Messer kann wegfliegen. Benzin-Dampf brennt schon bei einem Funken.",so:["Motor aus lassen und abkühlen lassen.","Zündkerzen-Stecker abziehen, bei Elektro Stecker oder Akku.","Ausgelaufenes Benzin: draußen lüften, keine Flamme, nichts einschalten.","Verbogene Messer nie gerade biegen."],wer:"Gartengeräte-Werkstatt"},
 rollo:{t:"Rollladen nicht weiter bewegen",w:"Der Panzer ist schwer und kann herunterstürzen. Ein Motor hängt an der festen Elektrik.",so:["Nicht mehr ziehen und nicht darunter stehen.","Kinder fernhalten.","Bei einem Motor: Sicherung ausschalten und nichts öffnen.","Zur Miete? Der Vermietung melden."],wer:"Rollladen-Fachbetrieb, beim Motor auch Elektro-Fachbetrieb"},
 glas:{t:"Fenster sichern und Hilfe holen",w:"Ein Fensterflügel ist schwer. Gesprungenes Glas kann plötzlich herausfallen.",so:["Fenster schließen, wenn es ohne Kraft geht, und nicht mehr öffnen.","Sprung im Glas mit breitem Klebeband sichern. Handschuhe tragen.","Bereich darunter frei halten.","Zur Miete? Der Vermietung melden."],wer:"Glaserei oder Fensterbau-Betrieb"},
 wand:{t:"Erst die Ursache finden lassen",w:"Nasse Wände, viel Schimmel und wachsende Risse kommen oft von einem größeren Schaden. Überstreichen versteckt ihn nur.",so:["Fotos mit Datum machen und Risse mit Bleistift markieren.","Schimmel nicht trocken abbürsten, die Sporen fliegen sonst durch den Raum.","Freie Kabel nicht anfassen. Sicherung ausschalten.","Zur Miete? Schriftlich der Vermietung melden."],wer:"Fachbetrieb für Bau oder Schimmel, bei Kabeln ein Elektro-Fachbetrieb"},
 kaffee:{t:"Das Innere bleibt zu",w:"In der Maschine sind Netzspannung, heißes Wasser und Druck. Auch nach dem Ausschalten bleibt manches heiß.",so:["Stecker ziehen und abkühlen lassen.","Gehäuse nicht aufschrauben.","Fehlerbild und Modellnummer notieren.","Viele Werkstätten machen einen Festpreis für Vollautomaten. Vergleiche."],wer:"Kundendienst, Kaffeemaschinen-Werkstatt oder Repair-Café"},
 tv:{t:"Fernseher nie öffnen",w:"Im Fernseher sitzt ein Netzteil. Dort bleibt Spannung gespeichert, auch ohne Stecker.",so:["Stecker ziehen.","Rückwand geschlossen lassen.","Streifen, Flecken oder ein Sprung heißen meist: Das Display ist kaputt. Das lohnt sich oft nicht.","Leuchtet das Lämpchen, aber das Bild bleibt schwarz? Die Reparatur kann sich lohnen. Preis erfragen."],wer:"Fernseh-Werkstatt oder Kundendienst"},
 anbieter:{t:"Störung beim Anbieter",w:"Wenn die Leitung ins Haus gestört ist, kannst du selbst nichts reparieren.",so:["Mit dem Handy ohne WLAN nachsehen, ob es eine Störung in deinem Ort gibt.","Beim Anbieter anrufen und dir eine Störungsnummer geben lassen.","Datum und Uhrzeit aufschreiben.","Die Telefondose an der Wand nicht öffnen."],wer:"Störungsstelle deines Internet-Anbieters"},
 schuster:{t:"Ab zum Schuhmacher",w:"Absätze, durchgelaufene Sohlen und dickes Leder brauchen eine Presse und eine starke Maschine.",so:["Schuhe putzen, bevor du sie abgibst.","Lose Teile mitbringen.","Preis vorher nennen lassen. Bei guten Schuhen lohnt sich das fast immer."],wer:"Schuhmacher"},
 konsole:{t:"Konsole zur Werkstatt",w:"In der Konsole sitzt oft ein Netzteil mit Netzspannung. Im Controller ist ein Akku.",so:["Stecker ziehen.","Gehäuse geschlossen lassen.","Spielstände in der Cloud oder auf USB sichern, wenn es noch geht.","Prüfe zuerst die Gewährleistung."],wer:"Hersteller-Service oder Konsolen-Werkstatt"},
 drucker:{t:"Drucker prüfen lassen",w:"Bei einem defekten Druckkopf oder Netzteil lohnt sich die Reparatur nur bei besseren Geräten.",so:["Stecker ziehen und nichts aufschrauben.","Preis für einen neuen Druckkopf erfragen.","Volle Patronen aufheben, vielleicht passen sie in ein gebrauchtes Gerät."],wer:"Drucker-Werkstatt oder Repair-Café"},
 garten2:{t:"Ab in die Gartengeräte-Werkstatt",w:"Vergaser, Motor und Messerwelle brauchen Spezialwerkzeug.",so:["Zündkerzen-Stecker abziehen.","Tank nicht in der Wohnung oder im Keller leeren.","Bring das Gerät im Herbst oder Winter. Dann geht es schneller."],wer:"Gartengeräte-Werkstatt"}
});
LOES.start.gilt="Gilt für alle Geräte mit Stecker.";
