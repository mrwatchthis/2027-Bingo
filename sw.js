// 2027 Bingo service worker: lets the app install and open like a phone app,
// keeps a copy of the app's own files for when the signal drops, and shows pings.
const CACHE = "bingo-v2";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
// The app's own files: always try the network first so updates show at once, and fall back to the saved copy offline.
// Everything else (sign-in, the database, fonts) goes straight to the network.
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === "navigate" ? "./" : req, copy)); }
    return res;
  }).catch(() => caches.match(req.mode === "navigate" ? "./" : req, {ignoreSearch: req.mode === "navigate"}).then(r => r || caches.match("./"))));
});
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {body: e.data ? e.data.text() : ""}; }
  e.waitUntil(self.registration.showNotification(d.title || "2027 Bingo", {
    body: d.body || "Someone in your game finished a square.",
    icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "bingo-" + Date.now()
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = self.registration.scope; // always open the copy of the app that this phone installed
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(list => {
    for (const c of list) if (c.url.startsWith(self.registration.scope)) return c.focus();
    return self.clients.openWindow(url);
  }));
});
