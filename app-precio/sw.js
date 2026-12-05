/* Service worker simple: guarda la app para que abra rápido y funcione sin conexión. */
var CACHE = "pre-v2";
var FILES = [
  "./", "index.html", "dados.js", "manifest.webmanifest",
  "fonts/bricolage-grotesque-600.woff2", "fonts/bricolage-grotesque-800.woff2",
  "fonts/inter-400.woff2", "fonts/inter-500.woff2", "fonts/inter-600.woff2", "fonts/inter-700.woff2",
  "img/icon-180.png", "img/icon-192.png", "img/icon-512.png",
  "img/01-calculadora.jpg", "img/02-detector.jpg", "img/03-ganancia.jpg", "img/04-simulador.jpg",
  "img/05-minimo.jpg", "img/06-checklist.jpg", "img/07-respuestas.jpg", "img/08-meta.jpg"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Red primero para el HTML y el contenido (así ves siempre la última versión); caché para el resto. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  var fresh = e.request.mode === "navigate" || /\/(index\.html|dados\.js)?$/.test(url.pathname) || url.pathname.endsWith("dados.js");
  if (fresh) {
    e.respondWith(fetch(e.request).then(function (r) {
      var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r;
    }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match("index.html"); }); }));
  } else {
    e.respondWith(caches.match(e.request).then(function (m) { return m || fetch(e.request); }));
  }
});
