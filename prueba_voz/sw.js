/* Service worker of the iPhone test kit (6-dic). Only shows notifications; it caches nothing and sends nothing anywhere. */
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

/* Real push (comes later from the server, after the Cloudflare account exists). */
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { cuerpo: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titulo || "Aviso", { body: d.cuerpo || "", tag: d.tag || "aviso" }));
});

self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(function (l) {
    if (l.length) { return l[0].focus(); }
    return self.clients.openWindow("./");
  }));
});
