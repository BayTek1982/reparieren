#!/usr/bin/env python3
"""Baut aus quelle/ zwei Fassungen: ../index.html (Webseite) und artefakt.html (Claude-Artefakt, eine Datei)."""
import base64
from pathlib import Path
H=Path(__file__).parent
lies=lambda n:(H/n).read_text(encoding="utf-8")
T="Reparieren statt Wegwerfen"; D="Fehler finden und einfach selbst reparieren: 25 Themen vom Handy bis zum Heizkörper, einfache Fragen, Zeichnungen Schritt für Schritt, deine Rechte und Repair-Cafés."
foto=sorted((H.parent/"foto").glob("*.webp"))
fotos=lambda eingebettet:"const FOTO={"+",".join(f'{f.stem}:"'+("data:image/webp;base64,"+base64.b64encode(f.read_bytes()).decode() if eingebettet else "foto/"+f.name)+'"' for f in foto)+"};\n"
js="\n".join(lies(n) for n in("bilder.js","daten.js","anleitungen.js","wissen.js","paket0.js","paket1.js","paket2.js","paket3.js","app.js"))
def seite(kopf,stil,fuss,eingebettet=False):
    return f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>{T}</title>
<meta name="claude:search" content="Reparatur-Hilfe und Lern-App auf Deutsch. Man wählt ein Gerät und ein Problem, beantwortet einfache Fragen und bekommt eine Anleitung mit Zeichnungen, Werkzeug, Dauer und Sicherheits-Check. Dazu Entscheidungshilfe Reparieren oder neu kaufen, Rechte-Check, Repair-Café-Tipps und Quiz. Dunkles Kacheldesign mit hellem Modus. Auch bekannt als Fehlersuche, Troubleshooting oder Heimwerker-Ratgeber.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#05080d">
<meta name="description" content="{D}">
{kopf}<style>
{stil}{lies("stil.css")}</style>
</head>
<body>
<nav id="leiste" aria-label="Alle Anleitungen"></nav>
<div class="wrap">
<div class="oben"><button class="thema" id="thema" aria-label="Hell, Dunkel oder Auto"></button></div>
<main id="haupt"></main>
</div>
<script>
{{
{fotos(eingebettet)}{js}}}
</script>
{fuss}</body>
</html>
'''
gf='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@700;800&display=swap" rel="stylesheet">\n'
(H/"artefakt.html").write_text(seite(gf,"","",True),encoding="utf-8")
U="https://reparieren.kompassapps.de/"
kopf=f'''<link rel="canonical" href="{U}">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Reparieren">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="{T}">
<meta property="og:description" content="{D}">
<meta property="og:url" content="{U}">
<meta property="og:image" content="{U}vorschau.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
'''
ff='''@font-face{font-family:"Inter";src:url(schrift/inter.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"JetBrains Mono";src:url(schrift/jetbrains-mono.woff2) format("woff2");font-weight:100 800;font-display:swap}
'''
fuss='''<script>if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});</script>
<script src="kompass-start.js" data-ziel=".wrap"></script>
<script src="kompass-farben.js"></script>
'''
(H.parent/"index.html").write_text(seite(kopf,ff,fuss),encoding="utf-8")
print("fertig")
