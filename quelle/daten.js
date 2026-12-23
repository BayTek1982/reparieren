/* ===== Inhalte. Einzige Quelle für App, Quiz und später Shorts. ===== */
const GERAETE=[
 {id:"waschmaschine",n:"Waschmaschine",f:"blue",d:"Pumpt nicht ab, läuft aus, wackelt oder riecht.",gef:"strom",schutz:"Stecker ziehen und Wasserhahn zudrehen."},
 {id:"spuelmaschine",n:"Spülmaschine",f:"tuerkis",d:"Geschirr bleibt schmutzig, Wasser steht, startet nicht.",gef:"strom",schutz:"Stecker ziehen und Wasserhahn zudrehen."},
 {id:"kuehlschrank",n:"Kühlschrank",f:"lila",d:"Kühlt schlecht, vereist oder hat eine Pfütze.",gef:"strom",schutz:"Stecker ziehen. Nie mit spitzen Dingen ans Eis."},
 {id:"staubsauger",n:"Staubsauger",f:"gold",d:"Saugt schwach, geht aus oder die Bürste steht.",gef:"strom",schutz:"Stecker ziehen oder Akku herausnehmen."},
 {id:"fahrrad",n:"Fahrrad",f:"grn",d:"Platter Reifen, Kette, Bremse, Schaltung.",gef:"rad",schutz:"Rad sicher hinstellen. Beim E-Bike den Akku herausnehmen."},
 {id:"handy",n:"Handy",f:"orange",d:"Lädt nicht, Akku schnell leer, nass oder langsam.",gef:"akku",schutz:"Ausschalten und Ladekabel abziehen."},
 {id:"laptop",n:"Laptop",f:"blue",d:"Geht nicht an, wird heiß und laut, ist langsam.",gef:"akku",schutz:"Ausschalten und Netzteil abziehen."},
 {id:"wasserhahn",n:"Wasserhahn",f:"tuerkis",d:"Tropft, spritzt oder läuft nur noch schwach.",gef:"wasser",schutz:"Wasser abdrehen, bevor du etwas löst."},
 {id:"moebel",n:"Möbel",f:"gold",d:"Tür hängt schief, Schublade klemmt, Stuhl wackelt.",gef:null,schutz:"Möbel leer räumen und gegen Kippen sichern."},
 {id:"kleidung",n:"Kleidung",f:"red",d:"Knopf ab, Naht offen, Loch oder Reißverschluss.",gef:null,schutz:"Nadeln zählen und danach wegräumen."}
];

/* Gefahrenfrage vor jeder Fehlersuche */
const GEFAHR={
 strom:{q:"Siehst oder merkst du eins davon?",l:["Rauch, Brandgeruch oder Funken","Kabel oder Stecker ist beschädigt oder verschmort","Es kribbelt beim Anfassen","Die Sicherung oder der FI-Schalter fliegt heraus","Wasser läuft an Stecker, Kabel oder Steckdose"],z:"!strom"},
 akku:{q:"Siehst oder merkst du eins davon?",l:["Gehäuse ist gewölbt oder das Display steht hoch","Der Akku ist dicker geworden","Es riecht süßlich, scharf oder verbrannt","Das Gerät wird sehr heiß, ohne dass du es benutzt","Es raucht oder zischt"],z:"!akku"},
 wasser:{q:"Siehst du eins davon?",l:["Wasser spritzt oder läuft stark","Wasser kommt aus der Wand oder aus einem festen Rohr","Wasser läuft an eine Steckdose oder Lampe","Das Absperrventil lässt sich nicht zudrehen oder tropft"],z:"!wasser"},
 rad:{q:"Siehst du eins davon?",l:["Riss oder Delle im Rahmen, in der Gabel oder am Lenker","Das Rad hatte einen Sturz und etwas ist verbogen","Der Akku vom E-Bike ist beschädigt, gewölbt oder sehr heiß"],z:"!rad"}
};

/* Stopp-Seiten: hier gibt es bewusst KEINE Anleitung */
const STOPP={
 strom:{t:"Hier droht Stromschlag oder Brand",w:"Bei Rauch, Funken, Kribbeln oder einem kaputten Kabel ist Selbermachen lebensgefährlich.",so:["Das Gerät nicht mehr anfassen und nicht mehr einschalten.","Schalte die Sicherung für den Raum aus, wenn du sie gefahrlos erreichst.","Zieh den Stecker nur, wenn alles trocken und unbeschädigt ist.","Bei Feuer oder dichtem Rauch: raus, Tür zu, 112 anrufen."],wer:"Kundendienst des Herstellers oder ein Elektro-Fachbetrieb"},
 akku:{t:"Akku-Gefahr: nicht öffnen, nicht laden",w:"Ein aufgeblähter oder beschädigter Akku kann plötzlich brennen. Das ist keine Arbeit für zu Hause.",so:["Gerät ausschalten und sofort vom Ladekabel trennen.","Nicht drücken, nicht biegen, nicht aufstechen, nicht öffnen.","Auf eine Unterlage legen, die nicht brennt, zum Beispiel Fliesen oder Stein. Weg von Papier, Bett und Vorhang.","Nicht in den Hausmüll und nicht per Post verschicken. Ruf vor dem Transport beim Händler oder Wertstoffhof an.","Bei Rauch oder Zischen: raus aus dem Raum und 112 anrufen."],wer:"Fachwerkstatt, Händler oder Wertstoffhof (vorher anrufen)"},
 netzteil:{t:"Netzteil nie öffnen, sondern tauschen",w:"In Netzteilen und Ladegeräten bleibt Spannung gespeichert, auch wenn der Stecker gezogen ist.",so:["Netzteil aus der Steckdose ziehen und nicht mehr benutzen.","Nicht aufschrauben, nicht aufhebeln, nicht mit Klebeband flicken.","Ein passendes Netzteil besorgen: Stecker und Volt müssen stimmen, Watt mindestens so hoch wie beim alten.","Das alte Netzteil zum Elektroschrott bringen."],wer:"Hersteller oder Fachhandel für ein passendes Ersatz-Netzteil"},
 innen:{t:"Der Fehler sitzt im Inneren",w:"Pumpe, Motor, Heizung oder Elektronik liegen hinter der Verkleidung. Dort gibt es Teile mit Netzspannung.",so:["Stecker ziehen, bei Wasser-Geräten auch den Hahn zudrehen.","Gehäuse geschlossen lassen.","Modellnummer vom Typenschild und das Fehlerbild aufschreiben.","Einen Kostenvoranschlag holen und mit der Entscheidungshilfe vergleichen."],wer:"Kundendienst oder freie Fachwerkstatt"},
 dose:{t:"Steckdose, Sicherung, feste Leitung",w:"Arbeiten an der festen Elektroinstallation dürfen nur Fachleute machen.",so:["Die Steckdose nicht mehr benutzen und nicht aufschrauben.","Fliegt eine Sicherung immer wieder heraus: nicht ständig neu einschalten.","Zur Miete? Sag sofort der Vermietung Bescheid."],wer:"Elektro-Fachbetrieb"},
 kaelte:{t:"Der Kühlkreislauf braucht Fachleute",w:"Im Kühlkreislauf steckt Kältemittel unter Druck. Es kann brennbar sein.",so:["Nichts anbohren, nicht am Kompressor oder an den Rohren arbeiten.","Riecht oder zischt es: nichts ein- oder ausschalten, keine Flamme, Fenster auf und Raum verlassen.","Lebensmittel umräumen und das Alter des Geräts notieren.","Lass dir den Preis vorher nennen. Diese Reparatur ist oft teuer."],wer:"Kundendienst oder Kältetechnik-Fachbetrieb"},
 wasser:{t:"Das ist Arbeit für die Installation",w:"An festen Rohren und Eckventilen kann ein kleiner Fehler einen großen Wasserschaden machen.",so:["Haupthahn der Wohnung zudrehen.","Wasser aufwischen und Eimer unterstellen.","Läuft Wasser an Strom: Sicherung ausschalten und nichts anfassen.","Zur Miete? Sofort der Vermietung melden."],wer:"Sanitär-Fachbetrieb, bei Miete über die Vermietung"},
 rad:{t:"So nicht mehr fahren",w:"Risse und verbogene Teile können beim Fahren brechen. Ein beschädigter E-Bike-Akku kann brennen.",so:["Das Rad schieben und stehen lassen.","Rahmen, Gabel und Lenker nicht selbst biegen oder kleben.","E-Bike-Akku nicht laden und nicht öffnen.","Raucht oder zischt der Akku: Abstand halten und 112 anrufen."],wer:"Fahrradwerkstatt"},
 bremse:{t:"Diese Bremse gehört in die Werkstatt",w:"Eine Bremse mit Flüssigkeit (hydraulisch) muss dicht und ohne Luft sein. Fehler merkst du erst beim Bremsen.",so:["Mit dieser Bremse nicht mehr fahren.","Bremsscheibe nicht mit Öl oder den Fingern berühren.","Bremshebel nicht ziehen, wenn das Rad ausgebaut ist."],wer:"Fahrradwerkstatt"},
 display:{t:"Display oder Akku tauschen lassen",w:"Display und Akku sind oft verklebt. Beim Aufhebeln kann der Akku verletzt werden und brennen.",so:["Daten sichern, solange das Handy noch geht.","Bei gesplittertem Glas eine Folie aufkleben, damit du dich nicht schneidest.","Zwei Preise vergleichen: Hersteller und freie Werkstatt.","Fragen: Welches Ersatzteil? Wie lange Garantie auf die Arbeit?"],wer:"Hersteller-Service oder Handy-Werkstatt"},
 laptop:{t:"Laptop zur Werkstatt bringen",w:"Im Laptop sitzen Akku und empfindliche Elektronik dicht beieinander.",so:["Netzteil abziehen.","Nicht auf Verdacht Teile kaufen.","Sag gleich dazu, ob deine Daten gesichert sind.","Frag, ob die Festplatte notfalls ausgelesen werden kann."],wer:"Computer-Werkstatt oder Repair-Café"},
 schneider:{t:"Lieber zur Schneiderei",w:"Ein ganzer Reißverschluss, Leder, Futter oder feiner Strick brauchen Übung und eine passende Maschine.",so:["Kleidungsstück waschen, bevor du es abgibst.","Lose Teile und Ersatzknöpfe mitnehmen.","Preis vorher nennen lassen."],wer:"Änderungsschneiderei, Schuhmacher (bei Leder) oder Nähcafé"},
 holz:{t:"Hier hilft die Tischlerei",w:"Gebrochene tragende Teile halten mit einfachem Kleben oft nicht. Dann droht ein Sturz.",so:["Das Möbel nicht mehr belasten.","Alle Bruchstücke aufheben.","Foto machen und nach einem Preis fragen.","Fehlt nur ein Beschlag? Viele Möbelhäuser schicken Ersatzteile."],wer:"Tischlerei oder Repair-Café"}
};

const SICHER={
 strom:"Der Stecker ist gezogen.",hahn:"Der Wasserhahn am Gerät ist zugedreht.",kalt:"Gerät und Wasser sind abgekühlt.",trocken:"Hände und Boden sind trocken.",
 haupt:"Das Wasser ist abgedreht (Eckventil oder Haupthahn) und der Hahn einmal geöffnet: Es kommt nichts mehr.",
 aus:"Das Gerät ist ganz aus und hängt nicht am Ladekabel.",akkuok:"Der Akku ist nicht gewölbt, nicht heiß und riecht nicht.",sakku:"Stecker gezogen oder Akku herausgenommen.",
 stand:"Das Rad steht fest und kann nicht umfallen.",ebike:"Beim E-Bike: ausgeschaltet und Akku herausgenommen.",kipp:"Das Möbel ist leer und kann nicht kippen.",
 nadel:"Gutes Licht, keine Kinder oder Tiere in der Nähe der Nadeln.",luft:"Fenster offen, keine Flamme in der Nähe.",daten:"Wichtige Daten sind gesichert.",stopfen:"Der Abfluss ist zu, damit nichts hineinfällt."
};

/* Fehlersuche: F(Frage, Hilfe, [[Antwort, Ziel]…]). Ziel = nächste Frage, Anleitung "id" oder Stopp "!id" */
const F=(q,h,a)=>({q,h,a});
const PROBLEME=[
 {id:"wm-pumpt",g:"waschmaschine",t:"Wasser bleibt in der Trommel",f:F("Hörst du beim Abpumpen ein Brummen?","Starte das Programm „Abpumpen“ und hör unten rechts oder links hin.",[["Ja, es brummt, aber das Wasser bleibt","flusensieb"],["Ja, und ein wenig Wasser läuft ab","ablauf"],["Nein, es ist ganz still",F("Wann hast du das Flusensieb zuletzt gereinigt?","Das Flusensieb sitzt meist unten vorne hinter einer Klappe.",[["Noch nie oder lange her","flusensieb"],["Erst vor Kurzem","!innen"]])]])},
 {id:"wm-aus",g:"waschmaschine",t:"Wasser läuft aus",f:F("Wo kommt das Wasser heraus?","Wisch alles trocken. Dann siehst du, wo es neu nass wird.",[["Vorne an der Tür","tuer"],["Oben an der Waschmittel-Schublade","fach"],["Unten vorne an der Klappe","flusensieb"],["Hinten an einem Schlauch","zulauf"],["Von unten, ich sehe die Stelle nicht","!innen"]])},
 {id:"wm-kein",g:"waschmaschine",t:"Es kommt kein Wasser",f:F("Ist der Wasserhahn an der Maschine ganz offen?","Dreh ihn gegen den Uhrzeigersinn auf. Ist der Schlauch geknickt?",[["Er war zu oder der Schlauch geknickt","zulauf"],["Er ist offen und der Schlauch liegt gut","zulauf"],["Der Hahn lässt sich nicht drehen","!wasser"]])},
 {id:"wm-wackelt",g:"waschmaschine",t:"Sie wackelt und ist laut",f:F("Wann ist es laut?","",[["Nur beim Schleudern","fuesse"],["Neue oder umgezogene Maschine wandert durchs Zimmer","fuesse"],["Es klappert metallisch, wie eine Münze","flusensieb"],["Es kreischt oder mahlt immer","!innen"]])},
 {id:"wm-riecht",g:"waschmaschine",t:"Sie riecht muffig",f:F("Woher kommt der Geruch?","Riecht es verbrannt? Dann geh zurück und wähle die Gefahrenseite.",[["Aus der Trommel oder Wäsche","geruch"],["Aus der Waschmittel-Schublade","fach"],["Unten aus der Klappe","flusensieb"]])},
 {id:"wm-start",g:"waschmaschine",t:"Sie startet nicht",f:F("Leuchtet etwas an der Maschine?","",[["Nein, alles ist dunkel","start"],["Ja, aber sie läuft nicht los",F("Rastet die Tür mit einem Klick ein?","Prüfe auch: Kindersicherung oder Startzeit eingestellt?",[["Nein","tuer"],["Ja, Kindersicherung und Startzeit sind aus","!innen"]])]])},

 {id:"sm-schmutz",g:"spuelmaschine",t:"Geschirr wird nicht sauber",f:F("Wie sieht das Geschirr aus?","",[["Essensreste kleben noch dran",F("Drehen sich die Sprüharme frei?","Bei ausgeschalteter Maschine mit dem Finger anstoßen.",[["Ja","smsieb"],["Nein oder nur schwer","arme"],["Weiß nicht","arme"]])],["Weiße Flecken oder Belag","salz"],["Sandige Krümel","smsieb"]])},
 {id:"sm-steht",g:"spuelmaschine",t:"Wasser steht unten drin",f:F("Läuft das Spülbecken in der Küche gut ab?","Oft hängen beide am selben Abfluss.",[["Ja","smsieb"],["Nein, auch dort staut es sich","siphon"]])},
 {id:"sm-start",g:"spuelmaschine",t:"Sie startet nicht",f:F("Leuchtet etwas am Bedienfeld?","",[["Nein, alles ist dunkel","start"],["Ja, aber es kommt kein Wasser","zulauf"],["Ja, die Tür schließt nicht richtig","smtuer"],["Ja, sonst ist alles normal","!innen"]])},

 {id:"ks-warm",g:"kuehlschrank",t:"Er kühlt schlecht",f:F("Geht das Licht innen an?","",[["Nein","start"],["Ja",F("Siehst du eine dicke Eisschicht?","Schau an die Rückwand und ins Gefrierfach.",[["Ja, dickes Eis","abtauen"],["Nein",F("Halte ein Blatt Papier in die Tür und schließ sie. Hält es fest?","Zieh vorsichtig am Papier. Mach das an mehreren Stellen.",[["Nein, es rutscht heraus","ksdicht"],["Ja, es hält","ksstaub"]])]])]])},
 {id:"ks-eis",g:"kuehlschrank",t:"Er vereist schnell",f:F("Schließt die Tür dicht?","Papier in die Tür klemmen und daran ziehen.",[["Nein, das Papier rutscht","ksdicht"],["Ja, alles dicht","abtauen"]])},
 {id:"ks-pfuetze",g:"kuehlschrank",t:"Wasser im oder unter dem Kühlschrank",f:F("Wo ist das Wasser?","",[["Innen, unten am Gemüsefach","rinne"],["Außen auf dem Boden",F("Hast du gerade abgetaut oder war der Strom weg?","",[["Ja","abtauen"],["Nein","rinne"]])]])},
 {id:"ks-laut",g:"kuehlschrank",t:"Er brummt laut",f:F("Wird es leiser, wenn du mit der Hand leicht gegen die Seite drückst?","Etwas Brummen und Gluckern ist normal.",[["Ja","kslaut"],["Nein, es brummt weiter","ksstaub"],["Es klackt immer wieder und kühlt nicht","!kaelte"]])},

 {id:"ss-schwach",g:"staubsauger",t:"Er saugt schwach",f:F("Nimm das Rohr ab. Saugt es direkt am Schlauch stark?","So findest du heraus, wo es klemmt.",[["Ja, dort saugt er stark","rohr"],["Nein, auch dort schwach","beutel"],["Weiß nicht","beutel"]])},
 {id:"ss-aus",g:"staubsauger",t:"Er geht nach kurzer Zeit aus",f:F("Was für ein Staubsauger ist es?","",[["Mit Kabel. Er wird warm und geht aus","filter"],["Mit Akku. Er ist frisch geladen und schnell leer","filter"],["Der Akku ist sehr heiß oder gewölbt","!akku"]])},
 {id:"ss-start",g:"staubsauger",t:"Er geht gar nicht an",f:F("Was für ein Staubsauger ist es?","",[["Mit Kabel","start"],["Mit Akku, das Ladegerät leuchtet nicht","!netzteil"],["Mit Akku, geladen, aber keine Reaktion","!innen"]])},
 {id:"ss-buerste",g:"staubsauger",t:"Die Bürste dreht sich nicht",f:F("Sind Haare oder Fäden um die Walze gewickelt?","Erst Stecker ziehen oder Akku herausnehmen, dann schauen.",[["Ja","buerste"],["Nein, sie ist sauber und steht trotzdem","!innen"]])},
 {id:"ss-riecht",g:"staubsauger",t:"Die Luft riecht schlecht",f:F("Wonach riecht es?","",[["Muffig oder nach Staub","filter"],["Verbrannt","!strom"]])},

 {id:"fa-platt",g:"fahrrad",t:"Der Reifen ist platt",f:F("Hält die Luft nach dem Aufpumpen?","",[["Nein, sie geht gleich wieder raus","flicken"],["Sie hält ein paar Tage","flicken"],["Der Mantel hat einen großen Riss","mantel"]])},
 {id:"fa-kette",g:"fahrrad",t:"Probleme mit der Kette",f:F("Was macht die Kette?","",[["Sie ist abgesprungen","ketteab"],["Sie quietscht oder ist rostig","kette"],["Sie springt beim Treten durch",F("Wie alt ist die Kette?","",[["Mehr als 3.000 km oder weiß nicht","!rad2"],["Ziemlich neu","schaltung"]])]])},
 {id:"fa-bremse",g:"fahrrad",t:"Die Bremse macht Probleme",f:F("Welche Bremse hast du?","Schau, wo gebremst wird: außen an der Felge oder an einer Scheibe in der Mitte. Führt ein dünner Draht hin oder ein dicker Schlauch?",[["Felgenbremse mit Draht (Bowdenzug)","bremse"],["Scheibenbremse oder Schlauch mit Flüssigkeit","!bremse"],["Rücktritt oder weiß nicht","!bremse2"]])},
 {id:"fa-schalt",g:"fahrrad",t:"Die Schaltung springt oder rattert",f:F("Ist dein Rad umgefallen und das Schaltwerk verbogen?","Schau von hinten: Kette und Schaltwerk sollen eine gerade Linie bilden.",[["Ja, es ist schief","!rad2"],["Nein, es ist gerade","schaltung"]])},

 {id:"ha-laedt",g:"handy",t:"Es lädt nicht",f:F("Lädt es mit einem anderen Kabel und einem anderen Netzteil?","Probier beides aus. Meist ist das Kabel schuld.",[["Ja",F("Woran lag es?","",[["Am Kabel","kabel"],["Am Netzteil","!netzteil"]])],["Nein, es lädt mit keinem","buchse"],["Nur, wenn ich am Stecker wackle","buchse"]])},
 {id:"ha-leer",g:"handy",t:"Der Akku ist schnell leer",f:F("Wie alt ist der Akku?","",[["Jünger als 2 Jahre","hakku"],["Älter als 2 Jahre",F("Hast du schon geschaut, welche App viel Strom braucht?","",[["Nein","hakku"],["Ja, hat nichts geholfen","!display"]])]])},
 {id:"ha-display",g:"handy",t:"Das Display ist kaputt",f:F("Was ist zu sehen?","",[["Risse im Glas","!display"],["Schwarz, aber das Handy klingelt noch","!display"],["Alles schwarz, keine Reaktion","hneu"],["Es reagiert nicht auf Berührung","hneu"]])},
 {id:"ha-nass",g:"handy",t:"Es ist ins Wasser gefallen",f:F("Wo hängt das Handy gerade?","",[["Es hängt am Ladekabel im Wasser","!strom"],["Es ist frei und hängt an keinem Kabel","nass"]])},
 {id:"ha-lahm",g:"handy",t:"Es ist langsam oder hängt",f:F("Kannst du es noch bedienen?","",[["Ja, aber langsam","hspeicher"],["Nein, es ist eingefroren","hneu"]])},

 {id:"la-an",g:"laptop",t:"Er geht nicht an",f:F("Leuchtet die Lade-Lampe, wenn das Netzteil steckt?","Prüfe zuerst mit einem anderen Gerät, ob die Steckdose geht.",[["Ja","lreset"],["Nein, auch mit einem anderen passenden Netzteil nicht","lreset"],["Nur mit einem anderen Netzteil","!netzteil"],["Er piept oder bleibt immer schwarz","!laptop"]])},
 {id:"la-heiss",g:"laptop",t:"Er wird heiß und laut",f:F("Wo steht der Laptop meistens?","",[["Auf Bett, Sofa oder Decke","lluft"],["Auf dem Tisch","lluft"],["Der Lüfter schleift oder rattert","!laptop"]])},
 {id:"la-lahm",g:"laptop",t:"Er ist sehr langsam",f:F("Seit wann ist er langsam?","",[["Schon länger, es wurde immer schlimmer","lschnell"],["Plötzlich, und er klackert","!laptop"],["Nur wenn er heiß ist","lluft"]])},
 {id:"la-taste",g:"laptop",t:"Tasten klemmen",f:F("Ist Flüssigkeit in die Tastatur gelaufen?","",[["Ja, gerade eben","lnass"],["Nein, eher Krümel","ltaste"]])},

 {id:"wh-tropft",g:"wasserhahn",t:"Er tropft vorne",f:F("Wie sieht dein Wasserhahn aus?","",[["Zwei Griffe: warm und kalt","dichtung"],["Ein Hebel","kartusche"]])},
 {id:"wh-schwach",g:"wasserhahn",t:"Er läuft schwach oder spritzt",f:F("Ist es nur an diesem Hahn so?","",[["Ja, nur hier","perlator"],["Nein, in der ganzen Wohnung","!wasser"]])},
 {id:"wh-unten",g:"wasserhahn",t:"Es ist nass unter dem Becken",f:F("Woher kommt das Wasser?","Trockne alles ab und halte Küchenpapier an die Stellen.",[["Aus dem Abflussrohr, nur wenn Wasser abläuft","siphon"],["Vom Schlauch oder Ventil, auch wenn der Hahn zu ist","!wasser"]])},

 {id:"mo-tuer",g:"moebel",t:"Schranktür hängt schief",f:F("Sitzen die Schrauben im Scharnier fest?","",[["Ja","scharnier"],["Nein, eine Schraube dreht durch","schraube"]])},
 {id:"mo-schub",g:"moebel",t:"Schublade klemmt",f:F("Wie läuft die Schublade?","",[["Holz auf Holz","schub"],["Auf Metallschienen","schub"],["Die Front ist abgerissen","leim"]])},
 {id:"mo-stuhl",g:"moebel",t:"Stuhl oder Tisch wackelt",f:F("Was ist lose?","",[["Eine geleimte Verbindung","leim"],["Eine Schraube","schraube"],["Ein Bein ist gebrochen","!holz"]])},
 {id:"mo-kratzer",g:"moebel",t:"Kratzer im Holz",f:F("Wie tief ist der Kratzer?","Fahr mit dem Fingernagel darüber.",[["Ich spüre ihn kaum","kratzer"],["Der Nagel bleibt hängen","kratzer"]])},

 {id:"kl-knopf",g:"kleidung",t:"Knopf ist ab",f:F("Ist der Stoff unter dem Knopf noch heil?","",[["Ja","knopf"],["Nein, dort ist ein Loch","loch"]])},
 {id:"kl-naht",g:"kleidung",t:"Eine Naht ist offen",f:F("Ist nur der Faden gerissen?","",[["Ja, der Stoff ist heil","naht"],["Nein, der Stoff ist eingerissen","loch"]])},
 {id:"kl-loch",g:"kleidung",t:"Loch im Stoff",f:F("Was für ein Stoff ist es?","",[["Jeans oder fester Stoff","loch"],["Socke oder Wollpullover","stopf"],["Leder oder sehr feiner Stoff","!schneider"]])},
 {id:"kl-zip",g:"kleidung",t:"Reißverschluss spinnt",f:F("Was macht er?","",[["Er klemmt","zipklemm"],["Er geht hinter dem Schieber wieder auf","zipauf"],["Zähne fehlen oder er ist ausgerissen","!schneider"]])}
];
STOPP.rad2={t:"Das macht besser die Werkstatt",w:"Eine verschlissene Kette hat meist auch die Zahnräder abgenutzt. Ein verbogenes Schaltwerk braucht Spezialwerkzeug.",so:["Vorsichtig fahren und nicht stark in die Pedale treten.","Schaltwerk nicht mit Kraft zurückbiegen.","Nach dem Preis für Kette und Zahnkranz zusammen fragen."],wer:"Fahrradwerkstatt oder Selbsthilfe-Werkstatt"};
STOPP.bremse2={t:"Bremse zeigen lassen",w:"Eine Rücktrittbremse sitzt in der Nabe. Wenn du nicht weißt, welche Bremse du hast, lass jemanden mit Erfahrung schauen.",so:["Mit einer unsicheren Bremse nicht fahren.","Prüfe, ob die zweite Bremse gut geht, und schiebe trotzdem."],wer:"Fahrradwerkstatt oder Selbsthilfe-Werkstatt"};
