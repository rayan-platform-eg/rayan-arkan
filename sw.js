var CACHE = "rayan-arkan-v83";
var SHELL = [
  "./", "index.html", "style.css?v=83", "theme.js?v=83", "art.js?v=83", "art2.js?v=83",
  "content.js?v=83", "extras.js?v=83", "app.js?v=83",
  "assets/ray-kid.webp", "manifest.webmanifest",
  "fonts/ui-arabic.woff2", "fonts/amiri-quran.woff2",
  "assets/sfx/applause.mp3", "assets/sfx/praise-1.mp3", "assets/sfx/praise-2.mp3", "assets/sfx/praise-3.mp3",
  "assets/illu/hajj-01.webp",
  "assets/illu/hajj-02-b.webp",
  "assets/illu/hajj-02-c.webp",
  "assets/illu/hajj-02.webp",
  "assets/illu/hajj-03.webp",
  "assets/illu/hajj-04.webp",
  "assets/illu/hajj-05-b.webp",
  "assets/illu/hajj-05-c.webp",
  "assets/illu/hajj-05.webp",
  "assets/illu/hajj-06.webp",
  "assets/illu/hajj-07.webp",
  "assets/illu/hajj-08.webp",
  "assets/illu/hajj-09.webp",
  "assets/illu/hajj-10.webp",
  "assets/illu/prayer-asr.webp",
  "assets/illu/prayer-dhuhr.webp",
  "assets/illu/prayer-fajr.webp",
  "assets/illu/prayer-isha.webp",
  "assets/illu/prayer-maghrib.webp",
  "assets/illu/rukn-hajj.webp",
  "assets/illu/rukn-salah.webp",
  "assets/illu/rukn-sawm.webp",
  "assets/illu/rukn-shahada.webp",
  "assets/illu/rukn-zakat.webp",
  "assets/illu/salah-01-b.webp",
  "assets/illu/salah-01.webp",
  "assets/illu/salah-02-b.webp",
  "assets/illu/salah-02.webp",
  "assets/illu/salah-03-b.webp",
  "assets/illu/salah-03.webp",
  "assets/illu/salah-04-b.webp",
  "assets/illu/salah-04.webp",
  "assets/illu/salah-05-b.webp",
  "assets/illu/salah-05.webp",
  "assets/illu/salah-06-b.webp",
  "assets/illu/salah-06.webp",
  "assets/illu/salah-07.webp",
  "assets/illu/salah-08-b.webp",
  "assets/illu/salah-08.webp",
  "assets/illu/salah-09-b.webp",
  "assets/illu/salah-09.webp",
  "assets/illu/salah-10-b.webp",
  "assets/illu/salah-10.webp",
  "assets/illu/salah-11-b.webp",
  "assets/illu/salah-11-c.webp",
  "assets/illu/salah-11.webp",
  "assets/illu/umrah-01.webp",
  "assets/illu/umrah-02.webp",
  "assets/illu/umrah-03.webp",
  "assets/illu/umrah-04.webp",
  "assets/illu/umrah-05.webp",
  "assets/illu/wudu-01-b.webp",
  "assets/illu/wudu-01.webp",
  "assets/illu/wudu-02-b.webp",
  "assets/illu/wudu-02.webp",
  "assets/illu/wudu-03-b.webp",
  "assets/illu/wudu-03.webp",
  "assets/illu/wudu-04-b.webp",
  "assets/illu/wudu-04.webp",
  "assets/illu/wudu-05-b.webp",
  "assets/illu/wudu-05.webp",
  "assets/illu/wudu-06-b.webp",
  "assets/illu/wudu-06.webp",
  "assets/illu/wudu-07-b.webp",
  "assets/illu/wudu-07.webp",
  "assets/illu/wudu-08-b.webp",
  "assets/illu/wudu-08.webp",
  "assets/illu/wudu-09-b.webp",
  "assets/illu/wudu-09.webp",
  "assets/illu/wudu-10-b.webp",
  "assets/illu/wudu-10.webp",

];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: "reload" })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy).catch(function () {}); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match("index.html"); });
    }));
    return;
  }
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.status === 200 && res.type === "basic") {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy).catch(function () {}); });
    }
    return res;
  }).catch(function () { return caches.match(req, { ignoreSearch: true }); }));
});
