# Stand: Reparieren statt Wegwerfen
Zuletzt bearbeitet: 23.12.2026

## Fertig
- App: 10 Geräte, 42 Probleme, 53 Anleitungen mit Zeichnungen, 15 Stopp-Seiten, Entscheidungshilfe, Rechte-Check, Repair-Café, Werkzeugkiste, Quiz, Merkliste „Gerettet“
- Test am Computer: alle 123 Wege der Fehlersuche, Handygröße, Dunkel und Hell, Offline-Betrieb
- Als Artefakt angelegt (privat)
- Hochgeladen auf GitHub (BayTek1982/reparieren, Zweig main): index.html, manifest.json, Symbole, sw.js, CNAME, Vorschaubild
## Entschieden (mit Grund)
- Vor jeder Anleitung kommt der Sicherheits-Check, vor jeder Fehlersuche bei Technik, Fahrrad und Wasserhahn die Gefahrenfrage
- Keine Anleitung für Mikrowelle, Netzteil, Gas, feste Elektrik, aufgeblähten Akku, Kühlkreislauf, hydraulische Bremse
- Display und Akku vom Handy: nur Verweis auf die Werkstatt (Brandgefahr)
- Schriften liegen bei der Webseite, es wird nichts von Google geladen
- Die „Reparatur-Schule“ (reparatur.kompassapps.de) bleibt daneben bestehen: dort Erklärvideos, hier Fehlersuche
## Offen / als Nächstes
1. Nach dem Einschalten von GitHub Pages: Adresse https://reparieren.kompassapps.de prüfen
2. App auf start.kompassapps.de eintragen (nur nach Rückfrage)
3. Shorts und Reels: noch nicht bauen. Vorlese-Stimme: nur auf Wunsch
4. Reparaturbonus Sachsen nach dem 11.01.2027 neu prüfen (Text in quelle/app.js, Funktion rechte)
## Warten auf Tekin
- GitHub Pages einschalten (Zweig main, Ordner / (root)) und später „Enforce HTTPS“ anhaken: https://github.com/BayTek1982/reparieren/settings/pages
## Ungeprüft
- DNS-Eintrag und Erreichbarkeit der Webseite (aus der Cloud nicht abrufbar)
- Quellen nur über die Websuche geprüft, die Seiten selbst waren aus der Cloud nicht abrufbar. Links bitte stichprobenweise antippen
- Zeiten und Preise der Anleitungen sind Schätzungen
- Test auf einem echten Handy steht aus
## Verbrauch bisher
- 23.12.2026 · App komplett · nicht gemessen
## Wo liegt was
- Inhalte: quelle/daten.js (Fragen, Stopp-Seiten), quelle/anleitungen.js (Schritte und Zeichnungen), quelle/wissen.js (Rechte, Quellen, Quiz)
- Bauen: python3 quelle/bauen.py (macht index.html und quelle/artefakt.html). Danach die Zahl in sw.js erhöhen
- Adresse: https://reparieren.kompassapps.de · Artefakt: https://claude.ai/artifact/4HnGbduQunQFJwEcyqDTj4
