# Stand: Reparieren statt Wegwerfen
Zuletzt bearbeitet: 25.12.2026

## Fertig
- App, erste Fassung: 10 Geräte, 42 Probleme, 53 Anleitungen mit Zeichnungen, 15 Stopp-Seiten, Entscheidungshilfe, Rechte-Check, Repair-Café, Werkzeugkiste, Quiz, Merkliste „Gerettet“
- Test am Computer: alle 123 Wege der Fehlersuche, Handygröße, Dunkel und Hell, Offline-Betrieb
- Als Artefakt angelegt (privat)
- Hochgeladen auf GitHub (BayTek1982/reparieren, Zweig main): index.html, manifest.json, Symbole, sw.js, CNAME, Vorschaubild
- Online unter https://reparieren.kompassapps.de (von Tekin am 23.12.2026 bestätigt)
- Seitenleiste am PC: Geräte aufklappbar (live)
## 15 neue Themen (live seit 25.12.2026)
- Jetzt 25 Themen in 5 Gruppen, 105 Probleme, 136 Anleitungen, 31 Stopp-Seiten, 34 Quizfragen, 25 Fotos
- Neu: Trockner, Backofen/Herd, Kaffeemaschine, Toilette, Dusche/Abfluss, Fenster/Türen, Heizkörper, Wand/Boden, Rollladen, Rasenmäher/Garten, Fernseher, Drucker, WLAN, Spielkonsole, Schuhe/Taschen
- Dateien: quelle/paket0.js (Gruppen, Gefahren, Stopp-Seiten), paket1.js bis paket3.js (Inhalte)
- Test: alle 288 Wege, alle Zeichnungen, Handy und PC, Offline
## Entschieden (mit Grund)
- Vor jeder Anleitung kommt der Sicherheits-Check, vor jeder Fehlersuche bei Technik, Fahrrad und Wasserhahn die Gefahrenfrage
- Keine Anleitung für Mikrowelle, Netzteil, Gas, feste Elektrik, aufgeblähten Akku, Kühlkreislauf, hydraulische Bremse
- Display und Akku vom Handy: nur Verweis auf die Werkstatt (Brandgefahr)
- Schriften liegen bei der Webseite, es wird nichts von Google geladen
- Die „Reparatur-Schule“ (reparatur.kompassapps.de) bleibt daneben bestehen: dort Erklärvideos, hier Fehlersuche
## Offen / als Nächstes
1. App auf start.kompassapps.de eintragen (nur nach Rückfrage)
2. Shorts und Reels: noch nicht bauen. Vorlese-Stimme: nur auf Wunsch
3. Reparaturbonus Sachsen nach dem 11.01.2027 neu prüfen (Text in quelle/app.js, Funktion rechte)
## Fotos statt Zeichnungen auf den Kacheln (live seit 23.12.2026)
- 10 Produktfotos in foto/ (600 Pixel), mit Canva KI-erzeugt, zeigen keine echten Modelle. Große Originale im Canva-Design „Waschmaschine Produktfoto“ (DAHek4rPmow)
- Die Schritt-Zeichnungen in den Anleitungen bleiben
## Warten auf Tekin
- „Enforce HTTPS“ anhaken, falls noch nicht geschehen: https://github.com/BayTek1982/reparieren/settings/pages
- Entscheiden, ob die App auf die Startseite start.kompassapps.de soll
## Ungeprüft
- Quellen nur über die Websuche geprüft, die Seiten selbst waren aus der Cloud nicht abrufbar. Links bitte stichprobenweise antippen
- Zeiten und Preise der Anleitungen sind Schätzungen
- Anleitungen sind allgemeines Wissen, nicht von Fachleuten geprüft. Gurtwickler und Mähmesser sind am heikelsten
- Test auf einem echten Handy steht aus
## Verbrauch bisher
- 23.12.2026 · App komplett · nicht gemessen
- 25.12.2026 · 15 neue Themen, 15 Canva-Bilder · nicht gemessen
## Wo liegt was
- Inhalte: quelle/daten.js (Fragen, Stopp-Seiten), quelle/anleitungen.js (Schritte und Zeichnungen), quelle/wissen.js (Rechte, Quellen, Quiz)
- Bauen: python3 quelle/bauen.py (macht index.html und quelle/artefakt.html). Danach die Zahl in sw.js erhöhen
- Adresse: https://reparieren.kompassapps.de · Artefakt: https://claude.ai/artifact/4HnGbduQunQFJwEcyqDTj4
