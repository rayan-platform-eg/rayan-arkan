/* الريان أركان الإسلام — التطبيق */
(function () {
  "use strict";
  var KEY = "rayan-arkan.v1";
  var C = window.CONTENT;
  var state = { stars: 0, done: {}, sound: true, fs: 1 };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var AR_D = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR_D[+d]; }); }

  /* ---------- تخزين ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (typeof o.stars === "number") state.stars = o.stars;
        if (o.done) state.done = o.done;
        if (typeof o.sound === "boolean") state.sound = o.sound;
        if (o.fs === 2) state.fs = 2;
      }
    } catch (e) {}
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ stars: state.stars, done: state.done, sound: state.sound, fs: state.fs })); } catch (e) {} }
  function applyFs() { document.documentElement.setAttribute("data-fs", String(state.fs)); }
  function paintStars() { var el = $("#stars-count"); if (el) el.textContent = ar(state.stars); }

  /* ---------- صوت بسيط ---------- */
  var actx = null;
  function tone(freq, dur, type) {
    if (!state.sound) return;
    try {
      if (!window.AudioContext && !window.webkitAudioContext) return;
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.045, actx.currentTime + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + Math.min(dur, 0.11));
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + dur + 0.02);
    } catch (e) {}
  }
  function ok() { tone(660, .12); setTimeout(function () { tone(880, .16); }, 110); }
  function no() { tone(220, .18, "triangle"); }
  function win() { tone(660, .1); setTimeout(function () { tone(880, .1); }, 100); setTimeout(function () { tone(1180, .18); }, 200); }

  /* ---------- تشجيع الإجابة الصح (تصفيق + كلمة) ---------- */
  var SFX = { applause: null, praise: [], armed: false, last: -1 };
  function sfxInit() {
    if (SFX.applause) return;
    try {
      SFX.applause = new Audio("assets/sfx/applause.mp3");
      SFX.applause.preload = "auto";
      SFX.applause.volume = 0.95;
      SFX.praise = ["assets/sfx/praise-1.mp3", "assets/sfx/praise-2.mp3", "assets/sfx/praise-3.mp3"].map(function (s) {
        var a = new Audio(s); a.preload = "auto"; a.volume = 1; return a;
      });
      SFX.applause.load();
      SFX.praise.forEach(function (a) { try { a.load(); } catch (e) {} });
    } catch (e) {}
  }
  function sfxAll() { return SFX.applause ? [SFX.applause].concat(SFX.praise) : []; }
  function sfxUnlock() {
    sfxInit();
    try { if (actx && actx.state === "suspended" && actx.resume) actx.resume(); } catch (e) {}
    if (SFX.armed) return;
    SFX.armed = true;
    sfxAll().forEach(function (a) {
      try {
        a.muted = true;
        var pr = a.play();
        var done = function () { a.muted = false; if (a.__busy) return; try { a.pause(); a.currentTime = 0; } catch (e) {} };
        if (pr && pr.then) pr.then(function () { setTimeout(done, 40); }).catch(function () { a.muted = false; });
        else done();
      } catch (e) { try { a.muted = false; } catch (e2) {} }
    });
  }
  ["touchstart", "pointerdown", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, sfxUnlock, { passive: true });
  });
  function pickPraise() {
    var n = SFX.praise.length;
    if (!n) return null;
    var i = Math.floor(Math.random() * n);
    if (n > 1 && i === SFX.last) i = (i + 1) % n;
    SFX.last = i;
    return SFX.praise[i];
  }
  function celebrate() {
    if (!state.sound) return;
    sfxInit();
    var all = sfxAll();
    all.forEach(function (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} });
    var p = pickPraise();
    [SFX.applause, p].forEach(function (a) {
      if (!a) return;
      try {
        a.muted = false;
        a.__busy = 1;
        a.onended = function () { a.__busy = 0; };
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function () {
          a.muted = false;
          var retry = function () {
            document.removeEventListener("pointerdown", retry);
            document.removeEventListener("touchstart", retry);
            try { a.play(); } catch (e) {}
          };
          document.addEventListener("pointerdown", retry);
          document.addEventListener("touchstart", retry);
        });
      } catch (e) {}
    });
  }
  var fxC = null, fxT = null, fxB = null;
  function fxClear() {
    if (fxB && fxB.parentNode) fxB.parentNode.removeChild(fxB);
    fxB = null;
    if (fxC) { fxC.classList.remove("is-on"); fxC.innerHTML = ""; }
  }
  function fxCorrect(card) {
    var fx = fxC || (fxC = document.getElementById("fx-correct"));
    if (!fx) { fx = document.createElement("div"); fx.id = "fx-correct"; fx.setAttribute("aria-hidden", "true"); document.body.appendChild(fx); fxC = fx; }
    clearTimeout(fxT);
    fxClear();
    var cols = ["#ff8fb1", "#ffd166", "#7ad3b0", "#8ab6ff", "#ffa94d", "#c9a7ff"];
    var i, el, lefts = ["1.2%", "2.6%", "1.8%"], rights = ["94.2%", "93.2%", "95%"];
    for (i = 0; i < 6; i++) {
      el = document.createElement("i");
      el.className = "fx-balloon";
      el.style.left = i % 2 === 0 ? lefts[i % 3] : rights[i % 3];
      el.style.background = cols[i % cols.length];
      el.style.animationDelay = (i * 0.08).toFixed(2) + "s";
      el.style.animationDuration = (1.5 + (i % 3) * 0.22).toFixed(2) + "s";
      fx.appendChild(el);
    }
    for (i = 0; i < 8; i++) {
      el = document.createElement("i");
      el.className = "fx-star";
      el.textContent = "\u2605";
      var band = i % 2 === 0 ? "left" : "right";
      el.style.left = band === "left" ? (1.2 + (i % 3) * 1.4) + "%" : (94.6 + (i % 3) * 1.2) + "%";
      el.style.top = (6 + ((i * 13) % 58)) + "%";
      el.style.fontSize = (10 + (i % 3) * 2) + "px";
      el.style.color = cols[(i + 2) % cols.length];
      el.style.animationDelay = (0.04 + i * 0.05).toFixed(2) + "s";
      fx.appendChild(el);
    }
    if (card) {
      fxB = document.createElement("div");
      fxB.className = "fx-word";
      fxB.textContent = "أحسنت";
      card.insertBefore(fxB, card.firstChild);
    }
    fx.classList.add("is-on");
    fxT = setTimeout(fxClear, 2100);
  }

  var toastT = null;
  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2100);
  }

  /* ---------- تنقل ---------- */
  var backStack = [];
  function show(id, push) {
    var cur = $(".screen.is-on");
    if (cur && cur.id !== id && push !== false) {
      backStack.push(cur.id);
      try { history.pushState({ bm: 1 }, ""); } catch (e) {}
    }
    $$(".screen").forEach(function (s) { s.classList.toggle("is-on", s.id === id); });
    window.scrollTo(0, 0);
  }
  function back() {
    if (backStack.length) { try { history.back(); return; } catch (e) {} }
    applyPrev(backStack.pop() || "screen-home");
  }
  function applyPrev(prev) {
    $$(".screen").forEach(function (s) { s.classList.toggle("is-on", s.id === prev); });
    window.scrollTo(0, 0);
  }
  window.addEventListener("popstate", function () {
    var prev = backStack.pop();
    if (prev) applyPrev(prev);
  });

  /* ---------- الصفحة الرئيسية ---------- */
  function renderHome() {
    var hero = $("#home-hero");
    if (hero && !hero.dataset.ready) { hero.innerHTML = window.ART.get("home") + '<img class="hero-kid" src="assets/ray-kid.webp" alt="">'; hero.dataset.ready = "1"; }
    var box = $("#pillar-list");
    if (!box) return;
    box.innerHTML = "";
    C.pillars.forEach(function (p, i) {
      var b = document.createElement("button");
      b.className = "pcard";
      b.style.setProperty("--c1", p.c1);
      b.style.setProperty("--c2", p.c2);
      b.style.setProperty("--c3", p.c3);
      b.innerHTML = '<span class="pc-num">الركن ' + p.num + "</span>" +
        '<span class="pc-ico" aria-hidden="true" style="font-size:30px;line-height:1">' + p.emo + "</span>" +
        '<span class="pc-txt"><span class="pc-name">' + p.name + '</span><span class="pc-sub">' + p.sub + "</span></span>" +
        '<span class="pc-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 L8 12 L15 19"/></svg></span>';
      b.onclick = function () { openPillar(i); };
      box.appendChild(b);
    });
  }

  /* ---------- صفحة الركن ---------- */
  var curPillar = null, curTab = 0;
  var deferred = null;
  function openPillar(i) {
    curPillar = i; curTab = 0;
    var p = C.pillars[i];
    $("#pillar-title").textContent = p.name;
    $("#pillar-count").textContent = "الركن " + p.num + " من ٥";
    renderPillar();
    show("screen-pillar");
  }
  function renderPillar() {
    var p = C.pillars[curPillar];
    var root = $("#pillar-root");
    var html = '<div class="hero-card"><div class="h-art">' + window.ART.get(p.hero) +
      '<img class="h-cover" src="assets/illu/rukn-' + p.id + '.webp" alt="" decoding="async" onload="this.parentNode.classList.add(\'covered\')" onerror="this.remove()">' +
      '<img class="h-kid" src="assets/ray-kid.webp" alt="">' + "</div>" +
      "<h3>" + p.name + "</h3><p>" + (p.intro || p.sub) + "</p></div>";
    html += '<div id="pillar-body"></div>';
    root.innerHTML = html;
    renderBody();
  }
  function appendExtras(host, pillarId, tabId, key) {
    var X = window.EXTRAS;
    if (!X || !X.pillars || !X.pillars[pillarId]) return;
    var ex = X.pillars[pillarId];
    var d = (tabId && ex.sections && ex.sections[tabId]) ? ex.sections[tabId] : null;
    if (!d) {
      d = { images: (ex.images || []).slice(), videos: (ex.videos || []).slice(), note: ex.note || "", sources: (ex.sources || []).slice() };
      var secs = ex.sections || {};
      Object.keys(secs).forEach(function (k) {
        var s = secs[k];
        (s.images || []).forEach(function (im) { if (!d.images.some(function (x) { return x.src === im.src; })) d.images.push(im); });
        (s.videos || []).forEach(function (v) { if (!d.videos.some(function (x) { return x.id === v.id; })) d.videos.push(v); });
        (s.sources || []).forEach(function (so) { if (!d.sources.some(function (x) { return x.url === so.url; })) d.sources.push(so); });
      });
    }
    d.images = (d.images || []).slice();
    d.videos = (d.videos || []).slice();
    (ex.images || []).forEach(function (im) { if (!d.images.some(function (x) { return x.src === im.src; })) d.images.push(im); });
    (ex.videos || []).forEach(function (v) { if (!d.videos.some(function (x) { return x.id === v.id; })) d.videos.push(v); });
    var blocks = [];
    if (d.images && d.images.length) blocks.push({ type: "gallery", title: "صور", emo: "🖼️", items: d.images });
    if (d.videos && d.videos.length) blocks.push({ type: "videos", title: "فيديوهات", emo: "🎬",
      items: d.videos.map(function (v) { return { yt: v.id, title: v.t, note: [v.ch, v.d].filter(Boolean).join(" · ") }; }) });
    if (d.note) blocks.push({ type: "info", title: "ملاحظة", emo: "📌", body: [d.note] });
    if (d.sources && d.sources.length) blocks.push({ type: "sources", title: "المصادر", emo: "📚", items: d.sources });
    if (blocks.length) renderBlocks(blocks, host, key + ".extra");
  }

  var wantTab = null;
  function tabList(p) {
    var order = ["wudu", "arkan", "how", "five"];
    return p.tabs.slice().sort(function (a, b) {
      var ia = order.indexOf(a.id), ib = order.indexOf(b.id);
      if (ia < 0) ia = 90 + p.tabs.indexOf(a);
      if (ib < 0) ib = 90 + p.tabs.indexOf(b);
      return ia - ib;
    });
  }
  function renderBody() {
    var p = C.pillars[curPillar];
    var host = $("#pillar-body");
    host.innerHTML = "";
    if (p.tabs) {
      var tabs = tabList(p);
      if (wantTab) {
        tabs.forEach(function (t, i) { if (t.id === wantTab) curTab = i; });
        wantTab = null;
      }
      if (!(curTab >= 0 && curTab < tabs.length)) curTab = 0;
      var lbl = { how: "إزاي نصلي", five: "خطوات الصلوات الخمس" };
      var nav = document.createElement("div");
      nav.className = "tab-grid";
      nav.id = "tabbar";
      tabs.forEach(function (t, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tab-btn" + (i === curTab ? " on" : "");
        if (i === curTab) b.setAttribute("aria-current", "page");
        b.innerHTML = '<span class="tb-emo" aria-hidden="true">' + (t.emo || "📖") + '</span><span class="tb-name">' + (lbl[t.id] || t.name) + "</span>";
        b.onclick = function () {
          if (i === curTab) return;
          curTab = i; tone(560, .06); renderBody();
          var bar = $("#tabbar");
          if (bar) {
            var top = bar.getBoundingClientRect().top + window.pageYOffset - 64;
            window.scrollTo({ top: top < 0 ? 0 : top, behavior: "smooth" });
          }
        };
        nav.appendChild(b);
      });
      host.appendChild(nav);
      var tab = tabs[curTab];
      var key = p.id + "." + tab.id;
      renderBlocks((tab.blocks || []).filter(function (b) { return b.type !== "videos"; }), host, key);
      appendExtras(host, p.id, tab.id, key);
      return;
    }
    var blocks = (p.blocks || []).filter(function (b) { return b.type !== "videos"; });
    var key = p.id;
    renderBlocks(blocks, host, key);
    appendExtras(host, p.id, "", key);
  }

  /* ---------- البلوكات ---------- */
  function renderBlocks(blocks, host, keyBase) {
    blocks.forEach(function (b, i) {
      var key = keyBase + "." + (b.type) + i;
      var el = document.createElement("div");
      el.className = "blk";
      el.innerHTML = blockHTML(b);
      host.appendChild(el);
      bindBlock(el, b, key);
    });
  }

  function blockHTML(b) {
    if (b.type === "info") {
      return '<div class="sec-title"><span class="st-emo">' + (b.emo || "💡") + "</span>" + b.title + "</div>" +
        '<div class="info-card">' + b.body.map(function (x) { return "<p>" + x + "</p>"; }).join("") + "</div>";
    }
    if (b.type === "quote") {
      return '<div class="quote-card"><div class="quote-ar">' + b.ar + "</div>" + (b.tr ? '<div class="quote-tr">' + b.tr + "</div>" : "") + "</div>";
    }
    if (b.type === "list") {
      var items = b.items.map(function (it, i) {
        return '<li><span class="num-i">' + ar(i + 1) + "</span><span><b>" + it.t + "</b>" + (it.d ? '<span class="d">' + it.d + "</span>" : "") + "</span></li>";
      }).join("");
      return (b.title ? '<div class="sec-title"><span class="st-emo">' + (b.emo || "📋") + "</span>" + b.title + "</div>" : "") +
        '<ul class="num-list">' + items + "</ul>";
    }
    if (b.type === "cards") {
      var cs = b.items.map(function (it) {
        var body = (it.img ? "" : '<span class="mc-emo">' + it.emo + "</span>") + '<span class="mc-t">' + it.t + "</span>" +
          (it.s ? '<span class="mc-s">' + it.s + "</span>" : "") + (it.b ? '<span class="mc-b">' + it.b + "</span>" : "");
        if (it.img) {
          return '<div class="mini-card has-img"><img class="mc-img" src="assets/illu/' + it.img +
            '.webp" alt="" loading="lazy" decoding="async"><div class="mc-body">' + body + "</div></div>";
        }
        return '<div class="mini-card">' + body + "</div>";
      }).join("");
      return (b.title ? '<div class="sec-title"><span class="st-emo">' + (b.emo || "📌") + "</span>" + b.title + "</div>" : "") +
        '<div class="grid2">' + cs + "</div>";
    }
    if (b.type === "steps") {
      return (b.title ? '<div class="sec-title"><span class="st-emo">' + (b.emo || "🧎") + "</span>" + b.title + "</div>" : "") +
        '<div class="wizard" data-wz="1"><div class="wz-stage"></div><div class="wz-dots"></div>' +
        '<div class="wz-card"></div><div class="wz-nav"></div></div>';
    }
    if (b.type === "quiz") {
      return '<div class="sec-title"><span class="st-emo">' + (b.emo || "🎯") + "</span>" + (b.title || "جرّب نفسك") + "</div>" +
        '<div class="quiz" data-qz="1"></div>';
    }
    if (b.type === "gallery") {
      return '<div class="sec-title"><span class="st-emo">' + (b.emo || "🖼️") + "</span>" + (b.title || "صور") + "</div>" +
        '<div class="gallery">' + b.items.map(function (im) {
          return '<figure class="g-card"><img src="' + im.src + '" alt="' + (im.what || "") + '" loading="lazy" decoding="async">' +
            (im.what ? '<figcaption>' + im.what + "</figcaption>" : "") +
            (im.attr ? '<div class="g-credit">' + (im.credit || "") + (im.lic ? " · " + im.lic : "") + "</div>" : "") + "</figure>";
        }).join("") + "</div>";
    }
    if (b.type === "sources") {
      return '<div class="sec-title"><span class="st-emo">' + (b.emo || "📚") + "</span>" + (b.title || "المصادر") + "</div>" +
        '<ul class="src-list">' + b.items.map(function (s) {
          return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.title + " ↗</a></li>";
        }).join("") + "</ul>";
    }
    if (b.type === "videos") {
      return '<div class="sec-title"><span class="st-emo">' + (b.emo || "🎬") + "</span>" + (b.title || "فيديوهات") + "</div>" +
        b.items.map(function (v, i) {
          return '<div class="video-card" data-yt="' + v.yt + '">' +
            '<div class="video-t">' + v.title + "</div>" +
            '<div class="video-offline" hidden>📶 الفيديو ده محتاج إنترنت. باقي التطبيق كله شغال من غير نت.</div>' +
            '<button class="video-play" data-play="' + i + '">▶ شغّل الفيديو</button>' +
            (v.note ? '<div class="video-note">' + v.note + "</div>" : "") +
            '<a class="video-link" href="https://www.youtube.com/watch?v=' + v.yt + '" target="_blank" rel="noopener">لو مشتغلش، افتحه على يوتيوب ↗</a></div>';
        }).join("");
    }
    return "";
  }

  function syncOfflineVideos() {
    var off = !navigator.onLine;
    $$(".video-card").forEach(function (c) {
      var n = $(".video-offline", c);
      var b = $(".video-play", c);
      var l = $(".video-link", c);
      if (n) n.hidden = !off;
      if (b) b.hidden = off;
      if (l) l.hidden = off;
    });
  }
  window.addEventListener("online", syncOfflineVideos);
  window.addEventListener("offline", syncOfflineVideos);
  function bindBlock(el, b, key) {
    if (b.type === "steps") {
      var w = $(".wizard", el);
      initWizard(w, b.items, b.group, key);
    }
    if (b.type === "quiz") {
      initQuiz($(".quiz", el), b.items, key);
    }
    if (b.type === "videos") {
      syncOfflineVideos();
      $$(".video-card", el).forEach(function (card) {
        var btn = $(".video-play", card);
        btn.onclick = function () {
          var id = card.getAttribute("data-yt");
          var fr = document.createElement("div");
          fr.className = "video-frame";
          fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
            '?rel=0&modestbranding=1&playsinline=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
          card.insertBefore(fr, btn);
          btn.remove();
        };
      });
    }
  }

  /* ---------- الخطوات ---------- */
  /* ملفات -c موجودة لثلاث خطوات بس؛ الباقي كان بيتبعت 404 مع كل خطوة */
  var HAS_C = { "salah-11": 1, "hajj-02": 1, "hajj-05": 1 };
  var PF = [], PFQ = [], PFLIVE = 0, PFSTART = false, PFDONE = 0, PFFAIL = 0;
  function slotUrls(items, group, n) {
    var id = group + "-" + (n + 1 < 10 ? "0" : "") + (n + 1);
    var urls = ["assets/illu/" + id + ".webp"];
    if (!items[n].still) urls.push("assets/illu/" + id + "-b.webp");
    return urls;
  }
  /* صور خطوات الركن بتتحمّل في الخلفية أول ما الركن يفتح، واحدة ورا التانية بهدوء،
     عشان لما الطفل يدوس على أي خطوة الصورة تكون جاهزة وتظهر في نفس اللحظة */
  function urlsOf(items, group) {
    var out = [];
    for (var n = 0; n < items.length; n++) {
      var us = slotUrls(items, group, n);
      for (var k = 0; k < us.length; k++) out.push(us[k]);
    }
    return out;
  }
  function warmViaSW(urls) {
    if (!("serviceWorker" in navigator)) { PFQ = PFQ.concat(urls); schedulePump(); return; }
    navigator.serviceWorker.ready.then(function (reg) {
      var w = reg.active || navigator.serviceWorker.controller;
      if (w) { w.postMessage({ warm: urls }); return; }
      PFQ = PFQ.concat(urls); schedulePump();
    }).catch(function () {});
  }
  function prefetchGroup(items, group) {
    for (var n = 0; n < items.length; n++) {
      var us = slotUrls(items, group, n);
      for (var k = 0; k < us.length; k++) if (PFQ.indexOf(us[k]) < 0) PFQ.push(us[k]);
    }
    warmViaSW(urlsOf(items, group));
  }
  function prefetchStep(items, group, n) {
    if (n >= items.length) return;
    slotUrls(items, group, n).forEach(function (u) { if (PFQ.indexOf(u) < 0) PFQ.unshift(u); });
    pump();
  }
  function pump() {
    window.__pf = { q: PFQ.length, live: PFLIVE, done: PFDONE, fail: PFFAIL };
    while (PFLIVE < 8 && PFQ.length) {
      (function (u) {
        PFLIVE++;
        var fin = false;
        var t0 = (window.performance || Date).now();
        var done = function (okb) {
          if (fin) return;
          fin = true;
          if (okb) PFDONE++; else PFFAIL++;
          window.__pfLast = u.split("/").pop() + " " + Math.round(((window.performance || Date).now()) - t0) + "ms";
          PFLIVE--;
          setTimeout(pump, 10);
        };
        fetch(u, { cache: "force-cache" }).then(function (r) { return r.ok ? r.blob() : null; })
          .then(function (b) { if (b) { var im = new Image(); im.decoding = "async"; im.src = u; PF.push(im); done(true); } else { done(false); } })
          .catch(function () { done(false); });
      })(PFQ.shift());
    }
  }
  function schedulePump() {
    if (PFSTART) return;
    PFSTART = true;
    setTimeout(pump, 120);
  }
  var STEP_SHORT = {
    "تكبيرة الإحرام": "الإحرام",
    "دعاء الاستفتاح": "الاستفتاح",
    "سورة الفاتحة": "الفاتحة",
    "الاعتدال بعد الركوع": "الاعتدال",
    "الجلوس بين السجدتين": "بين السجدتين",
    "السجدة التانية": "السجدة ٢",
    "اغسل إيديك للمرفقين": "للمرفقين",
    "اغسل رجليك للكعبين": "للكعبين",
    "ادعي بعد الوضوء": "الدعاء",
    "الطواف حول الكعبة": "الطواف",
    "السعي بين الصفا والمروة": "السعي",
    "يوم التروية في منى": "يوم التروية",
    "رمي جمرة العقبة": "جمرة العقبة"
  };
  function initWizard(w, items, group, key) {
    if (!w) return;
    prefetchGroup(items, group);
    var i = 0, iv = null, pv = null, poseIdx = 0;
    var stage = $(".wz-stage", w), dots = $(".wz-dots", w), card = $(".wz-card", w), nav = $(".wz-nav", w);
    function paint() {
      var it = items[i];
      var slotId = group + "-" + (i + 1 < 10 ? "0" : "") + (i + 1);
      var drops = "";
      if (group === "wudu" && i >= 1 && i <= 8) {
        for (var d = 0; d < 11; d++) {
          var x = 8 + d * 8 + ((d * 37) % 5);
          var delay = ((d * 0.23) % 1.5).toFixed(2);
          var dur = (1.1 + ((d * 0.31) % 0.7)).toFixed(2);
          drops += '<i style="--x:' + x + '%;animation-delay:' + delay + 's;animation-duration:' + dur + 's"></i>';
        }
      }
      stage.innerHTML = '<div class="wz-illu' + (drops ? " wet" : "") + '">' +
        '<span class="wz-illu-no">' + ar(i + 1) + '</span>' +
        '<img class="ill-a" src="assets/illu/' + slotId + '.webp" alt="" loading="lazy" decoding="async" onload="this.parentNode.classList.add(\'has-img\')" onerror="this.remove()">' +
        (it.still ? "" : '<img class="ill-b" src="assets/illu/' + slotId + '-b.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()">' +
        (HAS_C[slotId] ? '<img class="ill-c" src="assets/illu/' + slotId + '-c.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()">' : "")) +
        (drops ? '<div class="drops" aria-hidden="true">' + drops + '</div>' : '') +
        "</div>";
      prefetchStep(items, group, i + 1);
      dots.innerHTML = items.map(function (it, k) {
        var lb = (it && (it.title || it.t)) || "";
        lb = STEP_SHORT[lb] || lb;
        return '<button type="button" class="wz-dot' + (k === i ? " on" : k < i ? " done" : "") +
          '" data-i="' + k + '" aria-label="' + "خطوة " + ar(k + 1) + (lb ? " — " + lb : "") + '"' +
          (k === i ? ' aria-current="step"' : "") + ">" +
          '<span class="d-n">' + ar(k + 1) + "</span>" +
          (lb ? '<span class="d-lb">' + lb + "</span>" : "") + "</button>";
      }).join("");
      Array.prototype.forEach.call(dots.querySelectorAll(".wz-dot"), function (b) {
        b.onclick = function (e) { e.preventDefault(); go(parseInt(b.getAttribute("data-i"), 10)); };
      });
      if (iv) { clearInterval(iv); iv = null; }
      if (pv) { clearInterval(pv); pv = null; }
      (function () {
        var box = stage.querySelector(".wz-illu");
        var b = stage.querySelector(".ill-b"), c = stage.querySelector(".ill-c");
        if (!box || !b) return;
        var tries = 0, done = false;
        var tick = function () {
          tries++;
          var bOk = b.parentNode && b.complete && b.naturalWidth > 0;
          if (!bOk) { if (tries > 40) { clearInterval(iv); iv = null; } return; }
          done = true;
          clearInterval(iv); iv = null;
          box.classList.add("two");
          var hasC = !!(c && c.parentNode && c.complete && c.naturalWidth > 0);
          if (hasC) box.classList.add("three");
          var isSalam = slotId === "salah-11";
          var seq = hasC ? (isSalam ? ["", "pose-c", "pose-b"] : ["", "pose-b", "pose-c", "pose-b"]) : ["", "pose-b"];
          var paint = function () {
            box.classList.remove("pose-b", "pose-c");
            var k = seq[poseIdx % seq.length];
            if (k) box.classList.add(k);
          };
          paint();
          pv = setInterval(function () { poseIdx++; paint(); }, isSalam ? 1800 : 1400);
        };
        tick();
        if (!done) iv = setInterval(tick, 120);
      })();
      var badge = "";
      if (it.badge) {
        var cls = it.badge === "فرض" ? "fard" : it.badge === "شرط" ? "shart" : "sunnah";
        badge = '<span class="wz-badge ' + cls + '">' + it.badge + "</span>";
      }
      card.innerHTML = '<div class="wz-head"><span class="wz-no">خطوة ' + ar(i + 1) + " من " + ar(items.length) + "</span>" + badge + "</div>" +
        '<h3 class="wz-title">' + it.title + "</h3>" +
        '<p class="wz-text">' + it.text + "</p>" +
        (it.say ? '<div class="wz-say"><div class="say-ar">' + it.say.ar + "</div>" + (it.say.tr ? '<div class="say-tr">' + it.say.tr + "</div>" : "") + "</div>" : "") +
        (it.tip ? '<div class="wz-tip">💡 ' + it.tip + "</div>" : "");
      nav.innerHTML = '<button class="prev"' + (i === 0 ? ' disabled aria-disabled="true" title="دي أول خطوة"' : "") + ">\u2039 اللي فات</button>" +
        '<button class="next">' + (i === items.length - 1 ? "خلصت \u2713" : "اللي بعده \u203a") + "</button>";
      $(".prev", nav).onclick = function () { if (i > 0) { i--; tone(520, .07); paint(); reveal(); } };
      $(".next", nav).onclick = function () {
        if (i < items.length - 1) { i++; tone(620, .08); paint(); reveal(); }
        else {
          if (!state.done[key]) { state.done[key] = 1; state.stars += 3; save(); paintStars(); }
          win();
          toast("برافو! خلّصت الخطوات ⭐ +٣");
        }
      };
    }
    function go(n) {
      if (isNaN(n) || n < 0 || n >= items.length) return;
      if (n === i) { reveal(); return; }
            i = n; tone(560, .06); paint(); reveal();
    }
    function reveal() {
      var r = w.getBoundingClientRect();
      if (r.top < 8 || r.bottom > window.innerHeight - 8) {
        var y = window.pageYOffset + r.top - 12;
        window.scrollTo({ top: y < 0 ? 0 : y, behavior: "smooth" });
      }
    }
    var tx = null, ty = null;
    stage.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      tx = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? i + 1 : i - 1);
    }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (!w.offsetParent) return;
      if (e.key === "ArrowLeft") go(i + 1);
      if (e.key === "ArrowRight") go(i - 1);
    });
    paint();
  }

  /* ---------- الاختبار ---------- */
  function initQuiz(q, items, key) {
    if (!q) return;
    q.innerHTML = items.map(function (it, qi) {
      return '<div class="q-card" data-q="' + qi + '"><p class="q-text">' + ar(qi + 1) + ". " + it.q + "</p>" +
        '<div class="q-opts">' + it.opts.map(function (o, oi) {
          return '<button class="q-opt" data-o="' + oi + '">' + o + "</button>";
        }).join("") + "</div><div class='q-feed'></div></div>";
    }).join("");
    $$(".q-card", q).forEach(function (card) {
      var qi = +card.getAttribute("data-q");
      var it = items[qi];
      var feed = $(".q-feed", card);
      $$(".q-opt", card).forEach(function (btn) {
        btn.onclick = function () {
          if (card.dataset.answered) return;
          var oi = +btn.getAttribute("data-o");
          if (oi === it.a) {
            card.dataset.answered = "1";
            btn.classList.add("ok");
            btn.classList.remove("try");
            feed.textContent = "صح! " + String(it.why || "").replace(/^\s*صح[!،,\s]*/, "");
            celebrate();
            fxCorrect(card);
            if (!state.done[key + "." + qi]) { state.done[key + "." + qi] = 1; state.stars += 1; save(); paintStars(); }
          } else {
            btn.classList.add("try");
            feed.textContent = "جرّب تاني، إنت قريب 🙂";
            setTimeout(function () { btn.classList.remove("try"); }, 1200);
          }
        };
      });
    });
  }

  /* ---------- الإعدادات ---------- */
  function swRow(id, ico, label, sub, on) {
    return '<div class="set-row"><span class="sr-ico">' + ico + '</span><span class="sr-lbl">' + label +
      (sub ? '<span class="sr-sub">' + sub + "</span>" : "") + "</span>" +
      '<button class="switch' + (on ? " on" : "") + '" id="' + id + '" aria-label="' + label + '"></button></div>';
  }
  function btnRow(ico, label, sub, btns) {
    return '<div class="set-row"><span class="sr-ico">' + ico + '</span><span class="sr-lbl">' + label +
      (sub ? '<span class="sr-sub">' + sub + "</span>" : "") + '</span><span class="set-btns">' + btns + "</span></div>";
  }
  function renderSettings() {
    var root = $("#settings-root");
    if (!root) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    root.innerHTML =
      '<div class="set-card">' +
      swRow("sw-dark", "🌙", "الوضع الليلي", "ريّح عينك بالليل", dark) +
      swRow("sw-sound", "🔊", "الأصوات والمؤثرات", "كليكات وأصوات التشجيع", state.sound) +
      btnRow("🔤", "حجم الخط", "كبّر الكلام لو طفلك محتاج", '<button class="mini-btn' + (state.fs === 1 ? " on" : "") + '" data-fs="1">عادي</button><button class="mini-btn' + (state.fs === 2 ? " on" : "") + '" data-fs="2">كبير</button>') +
      btnRow("📲", "ثبّت التطبيق", "على الموبايل أو الكمبيوتر", '<button class="mini-btn" id="set-install">تثبيت</button>') +
      "</div>" +
      '<div class="set-card">' +
      btnRow("🧹", "مسح التقدّم", "هيمسح النجوم والخطوات المحفوظة", '<button class="mini-btn danger-row" id="set-reset" style="border-color:#f3c6b9">مسح</button>') +
      "</div>" +
      '<div class="set-card">' +
      '<div class="set-row"><span class="sr-ico">ℹ️</span><span class="sr-lbl">الريان أركان الإسلام<span class="sr-sub">الإصدار الأول · بدون إعلانات · يشتغل أوفلاين</span></span></div>' +
      "</div>";

    var swD = $("#sw-dark", root);
    function syncDark() {
      if (swD) swD.classList.toggle("on", document.documentElement.getAttribute("data-theme") === "dark");
    }
    syncDark();
    if (swD) requestAnimationFrame(syncDark);
    if (swD) swD.onclick = function () {
      var m = window.BM_THEME ? window.BM_THEME.toggle() : null;
      swD.classList.toggle("on", m === "dark");
      tone(720, .06);
    };
    var swS = $("#sw-sound", root);
    if (swS) swS.onclick = function () {
      state.sound = !state.sound; save();
      swS.classList.toggle("on", state.sound);
      if (state.sound) tone(760, .08);
    };
    $$("[data-fs]", root).forEach(function (b) {
      b.onclick = function () {
        state.fs = +b.getAttribute("data-fs"); save(); applyFs();
        $$("[data-fs]", root).forEach(function (x) { x.classList.toggle("on", x === b); });
        tone(700, .06);
      };
    });
    var ins = $("#set-install", root);
    if (ins) ins.onclick = function () {
      if (deferred) { deferred.prompt(); deferred = null; }
      else toast("من قائمة المتصفح: «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»");
    };
    var rst = $("#set-reset", root);
    if (rst) rst.onclick = function () {
      if (confirm("هنمسح النجوم والتقدّم من الجهاز ده. متأكد؟")) {
        state.stars = 0; state.done = {}; save(); paintStars();
        toast("اتمسح التقدّم");
      }
    };
  }

  /* ---------- صفحة ولي الأمر ---------- */
  function renderParents() {
    var root = $("#parents-root");
    if (!root) return;
    root.innerHTML = "";
    var blocks = C.parents.blocks.slice();
    blocks.unshift({ type: "info", title: "أهلاً بيك", emo: "👋", body: ["التطبيق ده هدية لطفلك يتعلم أركان الإسلام بالحب. اقعد معاه وشجّعه، والنجوم هتجمع لوحده."] });
    blocks.push({ type: "info", title: "الفيديوهات والصور", emo: "🎬", body: [
      "الفيديوهات مختارة من قنوات أطفال عربية، ومحتاجة عين الأهل أول مرة. راجعها قبل ما تسيب طفلك لوحده.",
      "كل الرسومات اللي في التطبيق اتعملت مخصوص ليه. مفيش صور من النت، ومفيش صورة عليها حقوق حد تاني، عشان كده مش هتلاقي اسم أو ترخيص تحت أي صورة.",
      "الصوت: تصفيق وكلمة تشجيع قصيرة لما الطفل يجاوب صح في «اختبر نفسك» بس. الدرس نفسه من غير أي كلام مسموع، وتقدر تقفل كل الأصوات من الإعدادات."
    ] });
    var seen = {}, srcs = [];
    var X = window.EXTRAS || { pillars: {} };
    Object.keys(X.pillars).forEach(function (k) {
      var p = X.pillars[k], lists = [p.sources || []];
      Object.keys(p.sections || {}).forEach(function (sk) { lists.push(p.sections[sk].sources || []); });
      lists.forEach(function (ls) { ls.forEach(function (so) { if (so && so.url && !seen[so.url]) { seen[so.url] = 1; srcs.push(so); } }); });
    });
    if (srcs.length) blocks.push({ type: "sources", title: "مصادر المحتوى الديني", emo: "📚", items: srcs.slice(0, 16) });
    renderBlocks(blocks, root, "parents");
  }

  /* ---------- شريط التثبيت ---------- */
  var deferred = null;
  var IB_KEY = "rayan-arkan.ib.off";
  function ibDismissed() {
    try { return !!localStorage.getItem(IB_KEY); } catch (e) { return false; }
  }
  function ibStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function ibIOS() {
    var ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  }
  function ibMeasure() {
    var b = $("#install-bar");
    var h = b && !b.hidden ? Math.round(b.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--ib-h", h + "px");
  }
  function ibHide() {
    var b = $("#install-bar");
    if (b) b.hidden = true;
    document.body.classList.remove("has-ib");
    document.documentElement.style.setProperty("--ib-h", "0px");
  }
  function ibShow() {
    if (ibStandalone() || ibDismissed()) return;
    var b = $("#install-bar");
    if (!b) {
      b = document.createElement("div");
      b.id = "install-bar";
      b.setAttribute("role", "region");
      b.innerHTML = '<span class="ib-txt"></span>' +
        '<button type="button" class="ib-go">تثبيت</button>' +
        '<button type="button" class="ib-x" aria-label="إغلاق">\u00d7</button>';
      document.body.appendChild(b);
      $(".ib-x", b).onclick = function () {
        try { localStorage.setItem(IB_KEY, String(Date.now())); } catch (e) {}
        ibHide();
      };
      $(".ib-go", b).onclick = function () {
        if (!deferred) return;
        var d = deferred; deferred = null;
        try { d.prompt(); } catch (e) {}
        try {
          if (d.userChoice && d.userChoice.then) d.userChoice.then(function (r) {
            if (r && r.outcome === "accepted") {
              try { localStorage.setItem(IB_KEY, String(Date.now())); } catch (e) {}
              ibHide();
            }
          }).catch(function () {});
        } catch (e) {}
      };
    }
    var txt = $(".ib-txt", b), go = $(".ib-go", b);
    if (ibIOS()) {
      txt.textContent = "من زر المشاركة ⬆️ ← إضافة إلى الشاشة الرئيسية";
      go.hidden = true;
    } else {
      txt.textContent = "ثبّت التطبيق على الموبايل";
      go.hidden = false;
    }
    b.hidden = false;
    document.body.classList.add("has-ib");
    ibMeasure();
  }
  window.addEventListener("resize", ibMeasure);
  window.addEventListener("orientationchange", function () { setTimeout(ibMeasure, 250); });

  /* ---------- تشغيل ---------- */
  function boot() {
    load(); paintStars(); renderHome(); renderParents();
    $$("[data-back]").forEach(function (b) { b.onclick = back; });
    applyFs();
    sfxInit();
    renderSettings();
    var bp = $("#btn-parents"); if (bp) bp.onclick = function () { show("screen-parents"); };
    var bs = $("#btn-settings"); if (bs) bs.onclick = function () { show("screen-settings"); };
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("button") : null;
      if (t && state.sound && t.className && String(t.className).indexOf("switch") === -1) tone(680, .045, "square");
    }, true);
    /* روابط مباشرة: ?p=salah&tab=wudu&step=3&theme=dark */
    try {
      var qs = new URLSearchParams(location.search);
      var th = qs.get("theme");
      if (th && window.BM_THEME) window.BM_THEME.set(th === "dark" ? "dark" : "light");
      var sc0 = qs.get("s");
      if (sc0 === "parents") show("screen-parents");
      else if (sc0 === "settings") show("screen-settings");
      var pid = qs.get("p");
      if (pid) {
        var idx = -1;
        C.pillars.forEach(function (p, i) { if (p.id === pid) idx = i; });
        if (idx >= 0) {
          openPillar(idx);
          var tb = qs.get("tab");
          if (tb && C.pillars[idx].tabs) {
            wantTab = tb;
            renderPillar();
          }
          var st = parseInt(qs.get("step") || "0", 10);
          if (st > 0) {
            for (var k = 0; k < st; k++) {
              var wz = document.querySelector("#pillar-body .wizard");
              var nx = wz && wz.querySelector(".wz-nav .next");
              if (nx) nx.click();
            }
          }
          var sc = parseInt(qs.get("scroll") || "0", 10);
          if (sc) setTimeout(function () { window.scrollTo(0, sc); }, 80);
        }
      }
    } catch (e) {}
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").then(function (r) { try { r.update(); } catch (e) {} }).catch(function () {});
      });
    }
    if (!ibStandalone() && !ibDismissed() && ibIOS()) ibShow();
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault(); deferred = e; ibShow();
    });
    window.addEventListener("appinstalled", function () {
      try { localStorage.removeItem(IB_KEY); } catch (e) {}
      ibHide();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
