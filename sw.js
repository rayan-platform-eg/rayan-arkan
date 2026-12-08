var CACHE = "rayan-arkan-v85";
/* الأسطورة بتتخزن بس؛ الصور بتتحمّل وقت الحاجة وبتتخزن لوحدها (شوف fetch تحت) */
var SHELL = [
  "./", "index.html", "style.css?v=84", "theme.js?v=84", "art.js?v=84", "art2.js?v=84",
  "content.js?v=84", "extras.js?v=84", "app.js?v=84", "manifest.webmanifest",
  "assets/ray-kid.webp",
  "fonts/ui-arabic.woff2", "fonts/amiri-quran.woff2",
  /* أول خطوة في الوضوء والصلاة بس — الباقي بيتحمّل في الخلفية بأمر من الصفحة */
  "assets/illu/wudu-01.webp", "assets/illu/wudu-01-b.webp",
  "assets/illu/wudu-02.webp", "assets/illu/wudu-02-b.webp",
  "assets/illu/salah-01.webp", "assets/illu/salah-01-b.webp",
  "assets/illu/salah-02.webp", "assets/illu/salah-02-b.webp"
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

/* الصفحة بتطلب من الـworker يجهّز صور خطوات الركن في الكاش */
self.addEventListener("message", function (e) {
  var d = e.data || {};
  if (!d.warm || !d.warm.length) return;
  var urls = d.warm.slice();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    var i = 0, live = 0, MAX = 6;
    return new Promise(function (resolve) {
      var next = function () {
        if (i >= urls.length) { if (live === 0) resolve(); return; }
        var u = urls[i++];
        live++;
        var fin = function () { live--; next(); };
        c.match(u, { ignoreSearch: true }).then(function (hit) {
          if (hit) return fin();
          return fetch(u, { cache: "reload" }).then(function (res) {
            if (res && res.status === 200) return c.put(u, res.clone());
          }).catch(function () {}).then(fin);
        }).catch(fin);
      };
      for (var k = 0; k < MAX; k++) next();
    });
  }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;

  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req.url, copy).catch(function () {}); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match("index.html"); });
    }));
    return;
  }

  /* الصور والأصوات: من الكاش فورًا، والتحديث في الخلفية */
  if (req.destination === "image" || req.destination === "audio" || /\/assets\//.test(req.url)) {
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(req, { ignoreSearch: true }).then(function (hit) {
        var net = fetch(req).then(function (res) {
          if (res && res.status === 200 && res.type === "basic") c.put(req.url, res.clone()).catch(function () {});
          return res;
        });
        if (hit) { net.catch(function () {}); return hit; }
        return net.catch(function () { return hit; });
      });
    }));
    return;
  }

  e.respondWith(fetch(req).then(function (res) {
    if (res && res.status === 200 && res.type === "basic") {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req.url, copy).catch(function () {}); });
    }
    return res;
  }).catch(function () { return caches.match(req, { ignoreSearch: true }); }));
});
