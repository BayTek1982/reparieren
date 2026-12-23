/* ===== Wissen: Rechte (geprüft per Websuche am 23.12.2026), Tabus, Quiz ===== */
const STAND_RECHT="23.12.2026";
const Q={
 vzr:["Verbraucherzentrale: Recht auf Reparatur","https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/recht-auf-reparatur-mehr-rechte-seit-31-juli-2026-124253"],
 vzg:["Verbraucherzentrale: Gewährleistung und Garantie","https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/alles-zu-gewaehrleistung-und-garantie-5057"],
 bgbl:["Bundesgesetzblatt 2026 I Nr. 212","https://www.recht.bund.de/bgbl/1/2026/212/regelungstext.pdf?__blob=publicationFile&v=1"],
 b475:["§ 475e BGB","https://dejure.org/gesetze/BGB/475e.html"],b476:["§ 476 BGB","https://www.gesetze-im-internet.de/bgb/__476.html"],b477:["§ 477 BGB","https://www.gesetze-im-internet.de/bgb/__477.html"],
 eu:["EU-Richtlinie 2024/1799, Anhang II","https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=OJ%3AL_202401799"],
 vzp:["Verbraucherzentrale: Gebraucht von privat","https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinehandel/secondhandverkauf-gebrauchtes-online-sicher-und-erfolgreich-verkaufen-110584"],
 vzhh:["Verbraucherzentrale Hamburg: Selbst reparieren","https://www.vzhh.de/themen/umwelt-nachhaltigkeit/elektrogeraete-muessen-einfacher-zu-reparieren-sein"],
 cafe:["Verbraucherzentrale: Repair-Cafés","https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/nachhaltigkeit/repaircafes-reparieren-statt-wegwerfen-8208"],
 sab:["SAB Sachsen: Reparaturbonus","https://sab.sachsen.de/en/reparaturbonus"],ber:["Berlin.de: ReparaturBONUS","https://www.berlin.de/sen/uvk/umwelt/kreislaufwirtschaft/projekte/reparaturbonus/"],
 thu:["Verbraucherzentrale Thüringen: Reparaturbonus","https://www.vzth.de/reparaturbonus"],tst:["Stiftung Warentest: Recht auf Reparatur","https://www.test.de/Recht-auf-Reparatur-EU-verpflichtet-Hersteller-zu-Reparatur-defekter-Geraete-6116340-0/"],
 uba:["Umweltbundesamt: Geräte länger nutzen (Englisch)","https://www.umweltbundesamt.de/en/press/pressinformation/using-household-appliances-for-longer-pays-off"],
 kwh:["Umweltbundesamt: Kühlschrank","https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/kuehlschrank-kleinen-tipps-unnoetigen"],
 safe:["Beobachter: Grenzwerte der Energieagentur SAFE (2013)","https://www.beobachter.ch/umwelt/okologie/adieu-alte-energieschleuder-5563"]
};
const RECHTE=[
 {f:"grn",t:"Gewährleistung: 2 Jahre",x:"Sie gilt gegenüber dem Händler, nicht gegenüber dem Hersteller. Du hast sie automatisch. War die Ware von Anfang an mangelhaft, darfst du Reparatur oder Ersatz verlangen. Das kostet dich nichts.",q:["vzg"]},
 {f:"blue",t:"Im 1. Jahr muss der Händler beweisen",x:"Zeigt sich der Fehler in den ersten 12 Monaten, wird vermutet, dass er schon beim Kauf da war. Danach musst du das im Streitfall beweisen.",q:["b477","vzg"]},
 {f:"gold",t:"Reparatur statt Ersatz: 12 Monate extra",x:"Wählst du bei einem Gewährleistungsfall die Reparatur, verlängert sich die Frist einmal um 12 Monate. Das gilt für Käufe ab dem 31. Juli 2026. Der Händler muss dich darauf hinweisen.",q:["vzr","b475","bgbl"]},
 {f:"tuerkis",t:"Recht auf Reparatur beim Hersteller",x:"Seit dem 31. Juli 2026 müssen Hersteller bestimmte Geräte auch nach der Gewährleistung reparieren. Das gilt auch für Geräte, die du vorher gekauft hast. Kostenlos ist es nicht: Der Hersteller darf einen angemessenen Preis verlangen.",q:["vzr","tst"]},
 {f:"lila",t:"Für welche Geräte?",x:"Auf der EU-Liste stehen unter anderem: Waschmaschinen, Wäschetrockner, Geschirrspüler, Kühlgeräte, Bildschirme und Fernseher, Staubsauger, Handys und Tablets sowie Fahrzeuge wie E-Bikes mit ihrem Akku. Laptops und Kopfhörer stehen nicht darauf. Bei Waschmaschinen gilt die Pflicht 10 Jahre, bei Smartphones 7 Jahre, nachdem das letzte Stück des Modells an den Handel ging. Bei Staubsaugern fehlt laut Verbraucherzentrale noch eine klare Pflicht, Ersatzteile vorzuhalten.",q:["eu","vzr"]},
 {f:"orange",t:"Garantie ist freiwillig",x:"Eine Garantie kommt meist vom Hersteller. Er bestimmt Dauer und Regeln. Deine Gewährleistung beim Händler bleibt immer daneben bestehen.",q:["vzg"]},
 {f:"red",t:"Erst zum Händler, dann schrauben",x:"Läuft die Gewährleistung noch, repariere nicht selbst. Geht dabei etwas schief, kannst du deinen Anspruch verlieren. Reinigen nach Bedienungsanleitung ist in Ordnung.",q:["vzhh"]},
 {f:"blue",t:"Gebraucht gekauft",x:"Beim Händler gelten auch hier grundsätzlich 2 Jahre. Er darf die Frist auf 1 Jahr verkürzen, muss dir das aber vorher extra sagen und es gesondert mit dir vereinbaren. Privatleute dürfen die Gewährleistung ganz ausschließen. Verschweigen sie einen bekannten Fehler absichtlich, hilft ihnen das nicht.",q:["b476","vzp"]}
];
const TABU=[
 ["Mikrowelle öffnen","Im Inneren bleibt Hochspannung gespeichert, auch ohne Stecker. Sie kann töten."],
 ["Netzteil oder Ladegerät öffnen","Auch hier bleibt Spannung im Bauteil. Netzteile werden getauscht, nicht repariert."],
 ["Arbeiten an Gas","Gasherd, Therme, Leitung: nur Fachbetrieb. Bei Gasgeruch: Fenster auf, kein Licht und kein Schalter, raus, von draußen den Gas-Notdienst oder 112 anrufen."],
 ["Feste Elektroinstallation","Steckdosen, Lichtschalter, Sicherungskasten, Herdanschluss: nur Elektro-Fachbetrieb."],
 ["Aufgeblähte Akkus","Nicht drücken, nicht laden, nicht öffnen. Auf nicht brennbaren Boden legen und Fachleute fragen."],
 ["Kühlkreislauf","Das Kältemittel steht unter Druck und kann brennbar sein."],
 ["Feste Wasserleitungen","Rohre in der Wand, Eckventile und Boiler gehören in die Hände der Installation."],
 ["Bildröhren, Blitzgeräte, Laserdrucker innen","Alte Röhrenfernseher und Blitzgeräte speichern Hochspannung. Nicht öffnen."]
];
const WERKZEUG=[
 ["Schraubendreher-Set","Kreuz und Schlitz in mehreren Größen. Passt er nicht genau, rutscht er ab und macht die Schraube kaputt.","Schraubendreher"],
 ["Zange","Eine Wasserpumpenzange reicht für fast alles. Mit einem Lappen gibt es keine Kratzer.","Zange"],
 ["Innensechskant-Schlüssel","Sechseckige Stifte, oft „Inbus“ genannt. Für Fahrrad, Möbel und Wasserhahn.","Innensechskant"],
 ["Taschenlampe","Sehen ist die halbe Reparatur.","Taschenlampe"],
 ["Eimer und flache Schale","Bei allem mit Wasser zuerst hinstellen.","Eimer|Schale"],
 ["Alte Zahnbürste","Das beste Werkzeug gegen Kalk, Krümel und Kettenschmutz.","Zahnbürste"],
 ["Holzleim","Für Stühle, Schubladen und ausgerissene Schraublöcher.","Holzleim"],
 ["Nadel, Faden, Schere","Damit rettest du die meiste Kleidung.","Nadel"],
 ["Flickzeug und Luftpumpe","Kleine Dose, große Wirkung.","Flickzeug|Luftpumpe"],
 ["Weicher Pinsel und Druckluft","Für Laptop, Tastatur und Ladebuchse.","Pinsel|Druckluft"]
];
/* Quiz: [Frage, richtige Antwort, falsch, falsch, falsch, Erklärung, Ziel] */
const FRAGEN=[
 ["Was machst du immer zuerst, bevor du an einem Elektrogerät arbeitest?","Stecker ziehen","Gerät schütteln","Schrauben lösen","Bedienungsanleitung kaufen","Ausschalten reicht nicht. Nur ohne Stecker ist das Gerät sicher vom Strom getrennt.","sicher"],
 ["Dein Handy-Akku ist aufgebläht. Was ist richtig?","Ausschalten, nicht laden, Fachleute fragen","Vorsichtig aufstechen","Flach drücken und weiter benutzen","In den Hausmüll werfen","Ein aufgeblähter Akku kann brennen. Nie drücken oder öffnen.","sicher"],
 ["Warum darfst du eine Mikrowelle nie öffnen?","Innen bleibt Hochspannung gespeichert","Man verliert die Uhrzeit","Die Schrauben sind zu klein","Das Licht geht kaputt","Die Spannung bleibt auch, wenn der Stecker gezogen ist.","sicher"],
 ["Es riecht nach Gas. Was machst du?","Fenster auf, keine Schalter, raus und draußen anrufen","Licht an und suchen","Mit dem Feuerzeug prüfen","Die Leitung selbst festziehen","Schon ein Funke am Lichtschalter kann das Gas entzünden.","sicher"],
 ["Das Netzteil vom Laptop ist kaputt. Was tun?","Ein passendes Netzteil kaufen","Aufschrauben und löten","Mit Klebeband umwickeln","In Wasser legen","Netzteile werden getauscht, nie geöffnet.","sicher"],
 ["Wie lange gilt die Gewährleistung bei neuer Ware?","2 Jahre","6 Monate","1 Jahr","5 Jahre","Sie gilt gegenüber dem Händler, zwei Jahre ab Übergabe.","rechte"],
 ["Wer muss im ersten Jahr beweisen, ob die Ware schon beim Kauf mangelhaft war?","Der Händler","Du","Der Paketdienst","Niemand","In den ersten 12 Monaten wird vermutet, dass der Mangel schon da war.","rechte"],
 ["Du wählst bei der Gewährleistung die Reparatur. Kauf war im August 2026. Was bekommst du?","12 Monate mehr Gewährleistung","Das Geld doppelt","Ein zweites Gerät","Nichts Besonderes","Bei Käufen ab dem 31. Juli 2026 verlängert eine Reparatur die Frist einmal um 12 Monate.","rechte"],
 ["Das Recht auf Reparatur beim Hersteller bedeutet:","Er muss reparieren, darf aber Geld verlangen","Alles ist kostenlos","Es gilt für jedes Produkt","Es gilt nur für Autos","Es gilt für bestimmte Geräte und zu einem angemessenen Preis.","rechte"],
 ["Welches Gerät steht auf der EU-Liste für das Recht auf Reparatur?","Waschmaschine","Kopfhörer","Laptop","Zahnbürste aus Holz","Waschmaschinen gehören dazu, Laptops und Kopfhörer bisher nicht.","rechte"],
 ["Eine Garantie ist …","freiwillig, meist vom Hersteller","gesetzlich vorgeschrieben","dasselbe wie Gewährleistung","immer 10 Jahre lang","Die Gewährleistung ist Pflicht, die Garantie ist ein Extra.","rechte"],
 ["Eine Reparatur kostet 60 €. Neu kostet das Gerät 400 €. Wie viel Prozent sind das?","15 %","60 %","25 %","6 %","60 geteilt durch 400 ist 0,15. Das sind 15 Prozent.","entscheiden"],
 ["Reparatur 90 €, das Gerät hält noch 3 Jahre. Was kostet ein Jahr?","30 €","90 €","270 €","3 €","90 geteilt durch 3 ergibt 30 Euro pro Jahr.","entscheiden"],
 ["Was kostet die Hilfe im Repair-Café meist?","Nichts, nur Ersatzteile, gern eine Spende","50 € pro Stunde","So viel wie ein Neugerät","Eine Jahresgebühr","Die Helfenden arbeiten ehrenamtlich. Du hilfst mit.","cafe"],
 ["Die Waschmaschine pumpt nicht ab. Wo schaust du zuerst?","Im Flusensieb","Im Motor","In der Steuerung","Im Trommellager","Das Flusensieb ist die häufigste Stelle und kostet nichts.","l-flusensieb"],
 ["Womit taust du einen Kühlschrank ab?","Mit einer Schüssel warmem Wasser","Mit dem Messer","Mit dem Föhn","Mit dem Schraubendreher","Messer verletzen den Kühlkreislauf, Föhn und Wasser vertragen sich nicht.","l-abtauen"],
 ["Womit reinigst du die Ladebuchse vom Handy?","Mit einem Zahnstocher aus Holz","Mit einer Nadel","Mit Wasser","Mit einer Büroklammer","Metall kann einen Kurzschluss machen.","l-buchse"],
 ["Dein Handy ist nass. Was hilft wirklich?","Ausschalten und 48 Stunden trocknen lassen","In Reis legen","Backofen bei 100 Grad","Gleich aufladen","Reis zieht kaum Wasser heraus und bringt Staub in die Buchse.","l-nass"],
 ["Wo darf beim Fahrrad nie Öl hinkommen?","Auf Bremse und Felge","Auf die Kette","Auf die Kettenglieder","Auf das Gelenk der Kette","Öl auf der Bremse nimmt dir die Bremskraft.","l-kette"],
 ["Der Wasserhahn spritzt und läuft schwach. Was ist es meist?","Kalk im Perlator","Ein Rohrbruch","Zu viel Druck","Falsches Wasser","Abschrauben, in Essig legen, fertig.","l-perlator"],
 ["Was darfst du nie mit Essig oder Zitronensäure mischen?","Chlorreiniger","Wasser","Salz","Spülmittel","Dabei entsteht giftiges Gas.","l-perlator"],
 ["Wie rettest du ein ausgerissenes Schraubloch?","Mit Holzleim und Hölzchen füllen","Mit Papier umwickeln","Mit Wasser aufquellen","Kürzere Schraube nehmen","Die Schraube greift dann wieder in Holz.","l-schraube"],
 ["Die Sicherung fliegt immer wieder heraus. Was tun?","Aus lassen und Fachleute rufen","So oft einschalten, bis sie hält","Eine stärkere einbauen","Mit Klebeband festhalten","Die Sicherung schützt dich. Sie zeigt einen echten Fehler.","l-start"],
 ["Der Laptop ist heiß und laut. Was prüfst du zuerst?","Ob die Luftschlitze frei sind","Ob der Bildschirm hell ist","Ob die Maus geht","Ob das WLAN an ist","Auf Bett und Sofa bekommt er oft keine Luft.","l-lluft"]
];
