/* الريان أركان الإسلام — مشاهد الخطوات (وضوء، صلاة، حج). */
(function (global) {
  "use strict";
  var P = global.ARTPRIM;
  var wrap = P.wrap, scene = P.scene, sun = P.sun, moon = P.moon, star = P.star, cloud = P.cloud,
    hill = P.hill, palm = P.palm, mountain = P.mountain, kaaba = P.kaaba, mosque = P.mosque,
    mat = P.mat, tent = P.tent, lantern = P.lantern, coins = P.coins, dates = P.dates, cup = P.cup,
    heart = P.heart, drops = P.drops, tap = P.tap, arch = P.arch, kid = P.kid, head = P.head;

  function ring(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffd76b" opacity=".22"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#e8a41c" stroke-width="2.5" stroke-dasharray="6 5"/>';
  }
  function tiles() {
    var o = '<g stroke="#ffffff" stroke-opacity=".7" stroke-width="1.5">';
    for (var i = 1; i < 7; i++) o += '<path d="M' + i * 60 + ' 0V190"/>';
    for (var j = 1; j < 4; j++) o += '<path d="M0 ' + j * 52 + 'H400"/>';
    return o + "</g>";
  }
  function bath(bg1, bg2) {
    return scene("", bg1 || "#e6f7fa", bg2 || "#f6fcfd", 190, "#d3ecf1", "#b9dfe6") + tiles();
  }
  function sparkles(x, y) {
    return star(x - 26, y - 10, .7) + star(x + 26, y - 16, .55) + star(x + 6, y - 30, .45);
  }

  /* ================= الوضوء ================= */
  function glow(x, y, r) {
    var i = "gl" + (P.nid ? P.nid("g") : Math.random().toString(36).slice(2));
    return '<radialGradient id="' + i + '"><stop offset="0" stop-color="#ffd76b" stop-opacity=".55"/><stop offset="1" stop-color="#ffd76b" stop-opacity="0"/></radialGradient>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + i + ')"/>';
  }
  function sink(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<rect x="-52" y="-10" width="104" height="20" rx="10" fill="#e6eff3"/>' +
      '<path d="M-46 10h92l-9 18h-74Z" fill="#d3e2e9"/>' +
      '<rect x="26" y="-58" width="13" height="30" rx="6" fill="#b8c7cf"/>' +
      '<path d="M32-34v8a7 7 0 0 1-7 7H14" fill="none" stroke="#b8c7cf" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M14-18v10" stroke="#8fd3e6" stroke-width="6" stroke-linecap="round" opacity=".9"/>' +
      '<ellipse cx="14" cy="1" rx="10" ry="4" fill="#bfe9f0"/></g>';
  }
  var W = {};
  W.nia = function () {
    return wrap(bath() + sink(62, 208, .78) +
      glow(224, 120, 52) +
      kid({ x: 224, y: 214, s: 1.5, pose: "dua", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      sparkles(300, 92) + heart(150, 88, .7, "#f4715a"));
  };
  W.kaf = function () {
    return wrap(bath() + sink(60, 206, .8) + glow(236, 158, 40) +
      kid({ x: 250, y: 214, s: 1.45, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      drops(146, 158, 1.15));
  };
  W.madmadha = function () {
    return wrap(bath() + sink(58, 208, .75) + glow(232, 100, 32) +
      kid({ x: 232, y: 214, s: 1.55, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      drops(256, 96, .7) + cup(150, 200, 1.1));
  };
  W.istinshaq = function () {
    return wrap(bath() + sink(58, 208, .75) + glow(232, 108, 28) +
      kid({ x: 232, y: 214, s: 1.55, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      drops(250, 104, .55) + cup(150, 200, 1.1));
  };
  W.wajh = function () {
    return wrap(bath() + sink(58, 208, .75) + glow(236, 98, 36) +
      kid({ x: 236, y: 214, s: 1.55, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      drops(268, 96, .8));
  };
  W.yad = function () {
    return wrap(bath() + sink(60, 206, .78) + glow(268, 150, 34) +
      kid({ x: 240, y: 214, s: 1.5, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      drops(286, 150, .75));
  };
  W.ras = function () {
    return wrap(bath() + sink(58, 208, .75) + glow(232, 84, 32) +
      kid({ x: 232, y: 214, s: 1.55, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      '<path d="M198 104q34-20 68 0" stroke="#e8a41c" stroke-width="3" fill="none" stroke-dasharray="6 5"/>');
  };
  W.ozn = function () {
    return wrap(bath() + sink(58, 208, .75) +
      kid({ x: 232, y: 214, s: 1.55, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      glow(204, 98, 22) + glow(262, 98, 22));
  };
  W.rijl = function () {
    return wrap(bath() + sink(58, 206, .8) + glow(226, 202, 34) +
      kid({ x: 250, y: 214, s: 1.4, pose: "julus", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      drops(150, 174, .9));
  };
  W.dua = function () {
    return wrap(bath("#dff4f8", "#f7fbfd") + sink(56, 208, .75) + glow(216, 118, 50) +
      kid({ x: 216, y: 214, s: 1.5, pose: "dua", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      sparkles(300, 88) + heart(150, 82, .8, "#f4715a") + star(268, 58, .8));
  };

  /* ================= الصلاة ================= */
  function masjid(bg1, bg2, g1, g2) {
    return scene("", bg1 || "#e7f6f9", bg2 || "#fbfdf8", 190, g1 || "#e3f0e2", g2 || "#cbe6cf") +
      arch("#ffffff") + lantern(58, 104, .9) + lantern(342, 110, .8);
  }
  function prayKid(pose, opts) {
    opts = opts || {};
    return P.kidSide({ x: opts.x || 190, y: opts.y || 214, s: opts.s || 1.55, pose: pose,
      cloth: "#2aa9c0", cloth2: "#17839a", cap: opts.cap });
  }
  var S = {};
  S.takbir = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + glow(196, 120, 48) + prayKid("takbir") + sparkles(300, 76));
  };
  S.istiftah = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("qiyam"));
  };
  S.fatiha = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("qiyam") +
      '<g transform="translate(302 92)"><rect x="-34" y="-26" width="68" height="52" rx="8" fill="#fff8e6" stroke="#e8b32c" stroke-width="2"/>' +
      '<path d="M-24-12H24M-24 0H24M-24 12H10" stroke="#b58a2a" stroke-width="2.5" stroke-linecap="round"/></g>');
  };
  S.surah = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("qiyam") +
      star(96, 96, .8) + star(300, 108, .7) + star(200, 64, .6));
  };
  S.ruku = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("ruku"));
  };
  S.itidal = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("stand") +
      '<path d="M132 176q64-18 128 0" stroke="#7fd3e6" stroke-width="3" fill="none" stroke-dasharray="7 6"/>');
  };
  S.sujud = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + glow(210, 206, 46) + prayKid("sujud", { x: 196 }));
  };
  S.julus = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("julus", { x: 200, y: 212 }));
  };
  S.tashahhud = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("julus", { x: 200, y: 212 }) +
      '<g transform="translate(304 96)"><rect x="-30" y="-24" width="60" height="46" rx="8" fill="#fff8e6" stroke="#e8b32c" stroke-width="2"/>' +
      '<path d="M-20-10H20M-20 2H20M-20 14H6" stroke="#b58a2a" stroke-width="2.5" stroke-linecap="round"/></g>');
  };
  S.salam = function () {
    return wrap(masjid() + mat(200, 218, 1.6) + prayKid("salam", { x: 200, y: 212 }) +
      '<path d="M232 128q26-8 40 8" stroke="#7fd3e6" stroke-width="3" fill="none" stroke-dasharray="6 5"/>' +
      '<circle cx="278" cy="140" r="9" fill="#bfe9f0"/>');
  };

  /* ================= الحج ================= */
  var H = {};
  H.ihram = function () {
    return wrap(scene("", "#fdf2dd", "#fdfaf0", 176, "#eedcb6", "#dbc38d") +
      sun(330, 44, 18) + cloud(70, 36, .6) +
      '<rect x="300" y="120" width="10" height="56" fill="#a9855a" rx="3"/>' +
      '<path d="M256 120h98v20h-98Z" fill="#fff8e6" stroke="#c9a45e" stroke-width="2"/>' +
      '<path d="M266 130h34" stroke="#b58a2a" stroke-width="3"/>' +
      kid({ x: 140, y: 214, s: 1.4, pose: "stand", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      kid({ x: 216, y: 214, s: 1.32, pose: "stand", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      star(120, 74, .7));
  };
  H.tawaf = function () {
    return wrap(scene("", "#fdf1d8", "#fdf9ee", 176, "#efdcb4", "#dcc38c") +
      kaaba(200, 170, 1.05) +
      '<ellipse cx="200" cy="196" rx="150" ry="42" fill="none" stroke="#0f7d8c" stroke-width="3" stroke-dasharray="10 9" opacity=".55"/>' +
      '<path d="M60 196l16-9v18Z" fill="#0f7d8c" opacity=".7"/>' +
      kid({ x: 96, y: 196, s: 1.02, pose: "walk", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      kid({ x: 306, y: 196, s: 1.02, pose: "walk", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      kid({ x: 200, y: 236, s: 1.02, pose: "walk", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }));
  };
  H.sai = function () {
    return wrap(scene("", "#fdf3e0", "#fdfaf1", 180, "#f0e2c0", "#dfcb9c") +
      hill(70, 182, 90, 54, "#d9c9a4", "#b9a075") + hill(330, 182, 90, 54, "#d9c9a4", "#b9a075") +
      '<path d="M110 200q90-18 180 0" stroke="#0f7d8c" stroke-width="4" fill="none" stroke-dasharray="10 8" opacity=".6"/>' +
      kid({ x: 200, y: 212, s: 1.15, pose: "walk", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      sun(200, 44, 16));
  };
  H.mina = function () {
    return wrap(scene("", "#fdf1d8", "#fdfaf0", 182, "#efdcb4", "#dcc38c") +
      mountain(60, 182, .45, "#d3c3a6", "#b6a382") +
      tent(130, 186, 1.1) + tent(196, 190, 1.25, "#fff9ec") + tent(266, 186, 1.1) + tent(322, 190, .9) +
      kid({ x: 196, y: 232, s: .95, pose: "walk", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      sun(330, 40, 16));
  };
  H.arafat = function () {
    return wrap(scene("", "#ffeecb", "#fdfaf0", 182, "#f0d9ac", "#ddc48c") +
      mountain(200, 186, 1.05, "#c9b191", "#a88f6c") +
      sun(310, 52, 22, "#ffb347") +
      kid({ x: 120, y: 214, s: 1.05, pose: "dua", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      kid({ x: 272, y: 216, s: 1.05, pose: "dua", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }));
  };
  H.muzdalifa = function () {
    return wrap(scene("", "#3b4a8f", "#5a6bc0", 182, "#2a3568", "#1b2247") +
      moon(322, 52, 22) + star(96, 46, .7, "#fff6c8") + star(160, 74, .55, "#fff6c8") +
      '<rect x="0" y="200" width="400" height="60" fill="#151a38"/>' +
      tent(140, 202, 1.05, "#e8ecf7") + tent(210, 206, 1.2, "#f4f6ff") + tent(280, 202, 1.05, "#e8ecf7") +
      star(200, 150, .6, "#ffd76b"));
  };
  H.jamarat = function () {
    return wrap(scene("", "#fdf1d8", "#fdfaf0", 182, "#eedcb6", "#dbc38d") +
      '<rect x="150" y="120" width="26" height="62" fill="#c9b191" rx="6"/>' +
      '<rect x="196" y="112" width="26" height="70" fill="#c9b191" rx="6"/>' +
      '<rect x="242" y="120" width="26" height="62" fill="#c9b191" rx="6"/>' +
      '<path d="M120 190q20-26 40-30" stroke="#0f7d8c" stroke-width="3" fill="none" stroke-dasharray="6 5"/>' +
      '<circle cx="163" cy="152" r="4" fill="#8a6a4a"/><circle cx="172" cy="140" r="4" fill="#8a6a4a"/>' +
      kid({ x: 92, y: 214, s: 1.1, pose: "give", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      sun(330, 44, 16));
  };
  /* مقص مفتوح ناحية الراس + شعر بيتحلق وبيقع */
  function halqScissors(x, y, s, rot) {
    return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ") scale(" + s + ')">' +
      '<path d="M0 0-26-11" stroke="#9fb0b8" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M0 0-26 11" stroke="#9fb0b8" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M0 0 12-12" stroke="#9fb0b8" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M0 0 12 12" stroke="#9fb0b8" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="16" cy="-16" r="6.5" fill="none" stroke="#9fb0b8" stroke-width="4"/>' +
      '<circle cx="16" cy="16" r="6.5" fill="none" stroke="#9fb0b8" stroke-width="4"/>' +
      '<circle cx="0" cy="0" r="3" fill="#8b9ca4"/></g>';
  }
  function hairLock(x, y, s, rot) {
    return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ") scale(" + s + ')" fill="#2a1a12">' +
      '<path d="M0 0q7-5 13 0q-6 6-13 0Z"/></g>';
  }
  H.halq = function () {
    return wrap(scene("", "#eaf7f0", "#fbfdf8", 182, "#d7ecdc", "#bfe0c6") +
      kid({ x: 178, y: 220, s: 1.5, pose: "julus", keep: 1, cloth: "#ffffff", cloth2: "#e6e6ee" }) +
      '<path d="M196 114q10-6 18 0" stroke="#2a1a12" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      halqScissors(224, 120, .9, -12) +
      hairLock(204, 148, 1.0, 20) + hairLock(212, 166, .9, -18) +
      hairLock(196, 176, 1.05, 10) + hairLock(206, 192, .8, 30) +
      hairLock(190, 142, .7, -8) +
      '<path d="M250 96q12 12 4 28" stroke="#8fd3a8" stroke-width="3" fill="none" stroke-dasharray="6 5"/>' +
      star(120, 84, .7));
  };
  H.wada = function () {
    return wrap(scene("", "#fdf1d8", "#fdf9ee", 176, "#efdcb4", "#dcc38c") +
      kaaba(200, 172, 1.05) +
      kid({ x: 300, y: 212, s: 1.1, pose: "wave", cloth: "#ffffff", cloth2: "#e6e6ee", cap: "#ffffff" }) +
      heart(268, 118, .7, "#f4715a") + sun(96, 44, 16));
  };

  /* ================= أيقونات صغيرة ================= */
  var I = {};
  I.wudu = function () { return wrap(bath() + tap(110, 150, 1.15) + drops(146, 158, 1.1) + kid({ x: 246, y: 214, s: 1.35, pose: "stand", cloth: "#2aa9c0", cloth2: "#17839a" })); };
  I.pray = function () { return wrap(masjid() + mat(200, 216, 1.4) + P.kidSide({ x: 200, y: 210, s: 1.45, pose: "julus", cloth: "#2aa9c0", cloth2: "#17839a" })); };
  I.kaaba = function () { return wrap(scene("", "#fdf1d8", "#fdf9ee", 180, "#efdcb4", "#dcc38c") + kaaba(200, 178, 1.15) + sun(320, 44, 16)); };

  var ART2 = {};
  ART2.wudu = W; ART2.salah = S; ART2.hajj = H; ART2.mini = I;
  ART2.get = function (group, name) {
    var g = ART2[group];
    return g && g[name] ? g[name]() : "";
  };
  global.ART2 = ART2;
})(window);
