// Reparieren statt Wegwerfen – Service Worker: zuerst Netz, ohne Netz aus dem Zwischenspeicher.
// Bei jeder neuen Fassung die Zahl erhöhen.
const CACHE = "reparieren-v4";
const DATEIEN = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "schrift/inter.woff2", "schrift/jetbrains-mono.woff2", "kompass-start.js", "kompass-farben.js",
  "foto/waschmaschine.webp", "foto/kuehlschrank.webp", "foto/staubsauger.webp", "foto/spuelmaschine.webp", "foto/fahrrad.webp", "foto/handy.webp", "foto/laptop.webp", "foto/wasserhahn.webp", "foto/moebel.webp", "foto/kleidung.webp",
  "foto/trockner.webp", "foto/kaffeemaschine.webp", "foto/backofen.webp", "foto/toilette.webp", "foto/abfluss.webp", "foto/fenster.webp", "foto/heizung.webp", "foto/wand.webp", "foto/rollladen.webp", "foto/garten.webp", "foto/fernseher.webp", "foto/drucker.webp", "foto/wlan.webp", "foto/konsole.webp", "foto/schuhe.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("reparieren-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const kopie = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, kopie))); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
