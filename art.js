/* الريان أركان الإسلام — رسومات SVG مرسومة بالكود. كلها تشتغل أوفلاين. */
(function (global) {
  "use strict";
  var uid = 0;
  function nid(p) { uid++; return p + uid; }
  function grad(id, c1, c2, vert) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (vert === false ? 1 : 0) + '" y2="' + (vert === false ? 0 : 1) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }
  function rgrad(id, c1, c2) {
    return '<radialGradient id="' + id + '" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>';
  }
  function wrap(inner, bg) {
    return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet">' + (bg || "") + inner + "</svg>";
  }

  /* ---------- خلفيات ---------- */
  function scene(p, c1, c2, gy, g1, g2) {
    var i = nid("s");
    return '<defs>' + grad(i + "a", c1, c2) + grad(i + "b", g1, g2) + "</defs>" +
      '<rect width="400" height="260" fill="url(#' + i + 'a)"/>' +
      '<rect y="' + gy + '" width="400" height="' + (260 - gy) + '" fill="url(#' + i + 'b)"/>';
  }
  function sun(x, y, r, c) {
    c = c || "#ffd54a";
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 2) + '" fill="' + c + '" opacity=".16"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.4) + '" fill="' + c + '" opacity=".28"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  }
  function moon(x, y, r, c) {
    c = c || "#fff3b0";
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.9) + '" fill="' + c + '" opacity=".14"/>' +
      '<path d="M' + (x + r * .55) + " " + (y - r) + "a" + r + " " + r + " 0 1 0 0 " + (2 * r) + "a" + (r * .82) + " " + (r * .82) + " 0 1 1 0 " + (-2 * r) + 'Z" fill="' + c + '"/>';
  }
  function star(x, y, s, c) {
    return '<path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M0-6 1.7-1.8 6-1.5 2.7 1.4 3.7 5.8 0 3.4-3.7 5.8-2.7 1.4-6-1.5-1.7-1.8z" fill="' + (c || "#ffe27a") + '"/>';
  }
  function cloud(x, y, s, c) {
    c = c || "#ffffff";
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')" fill="' + c + '" opacity=".92"><ellipse cx="0" cy="0" rx="34" ry="13"/><circle cx="-14" cy="-9" r="13"/><circle cx="8" cy="-14" r="17"/><circle cx="24" cy="-4" r="10"/></g>';
  }
  function hill(x, y, w, h, c1, c2) {
    var i = nid("h");
    return '<defs>' + grad(i, c1, c2) + '</defs><path d="M' + (x - w) + " " + y + " Q" + x + " " + (y - h * 2) + " " + (x + w) + " " + y + 'Z" fill="url(#' + i + ')"/>';
  }
  function palm(x, y, s) {
    var o = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="0" cy="2" rx="16" ry="4" fill="#000" opacity=".12"/>' +
      '<path d="M0 0Q4-34 0-62" stroke="#a9743f" stroke-width="8" fill="none" stroke-linecap="round"/>';
    [-58, -28, 0, 28, 58].forEach(function (a) {
      o += '<path transform="translate(0 -62) rotate(' + a + ')" d="M0 0Q26-22 40 6Q18-10 0 0Z" fill="#2fa84f"/>';
    });
    return o + '<circle cx="0" cy="-60" r="4" fill="#7a4a1e"/></g>';
  }
  function mountain(x, y, s, c1, c2) {
    var i = nid("m");
    return '<defs>' + grad(i, c1 || "#c9b9a2", c2 || "#9c8a70") + '</defs><path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M-90 0 -30-84 10-44 34-70 92 0Z" fill="url(#' + i + ')"/>';
  }
  function kaaba(x, y, s) {
    var i = nid("kb");
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs>' + grad(i, "#3b3b46", "#17171d") + '</defs>' +
      '<ellipse cx="0" cy="2" rx="46" ry="7" fill="#000" opacity=".16"/>' +
      '<path d="M-38 0V-74H38V0Z" fill="url(#' + i + ')"/>' +
      '<path d="M-38-74 0-92 38-74Z" fill="#2a2a33"/>' +
      '<rect x="-38" y="-56" width="76" height="9" fill="#e8b32c"/><rect x="-38" y="-55" width="76" height="3" fill="#ffd76b" opacity=".8"/>' +
      '<rect x="-8" y="-40" width="18" height="40" fill="#c9962a" rx="2"/><rect x="-6" y="-38" width="14" height="36" fill="#f0c451" rx="2"/>' +
      '<rect x="-38" y="-16" width="76" height="4" fill="#e8b32c" opacity=".55"/></g>';
  }
  function mosque(x, y, s, c1, c2) {
    var i = nid("ms");
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs>' + grad(i, c1 || "#f4f9ff", c2 || "#cfe3f0") + '</defs>' +
      '<ellipse cx="0" cy="2" rx="72" ry="7" fill="#000" opacity=".10"/>' +
      '<rect x="-56" y="-46" width="112" height="46" fill="url(#' + i + ')" rx="4"/>' +
      '<path d="M-34-46a34 34 0 0 1 68 0Z" fill="url(#' + i + ')"/>' +
      '<path d="M-4-88a6 6 0 1 1 8 0c4 6 6 10 6 14H-10c0-4 2-8 6-14Z" fill="#e8b32c"/>' +
      '<rect x="-60" y="-78" width="11" height="78" fill="#e2eef7" rx="5"/><rect x="49" y="-78" width="11" height="78" fill="#e2eef7" rx="5"/>' +
      '<path d="M-60-78a5.5 5.5 0 0 1 11 0Z" fill="#e8b32c"/><path d="M49-78a5.5 5.5 0 0 1 11 0Z" fill="#e8b32c"/>' +
      '<path d="M-14 0v-26a14 14 0 0 1 28 0V0Z" fill="#0f7d8c" opacity=".8"/>' +
      '<rect x="-44" y="-36" width="10" height="14" fill="#0f7d8c" opacity=".35" rx="4"/><rect x="34" y="-36" width="10" height="14" fill="#0f7d8c" opacity=".35" rx="4"/></g>';
  }
  function mat(x, y, s, c1, c2) {
    var i = nid("mt");
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs>' + grad(i, c1 || "#3f9d7a", c2 || "#22795c") + '</defs>' +
      '<path d="M-64 0 64 0 58 8 -58 8Z" fill="#1d6b52" opacity=".35"/>' +
      '<path d="M-60 0Q-64-4-60-8H60Q64-4 60 0Z" fill="url(#' + i + ')"/>' +
      '<path d="M-50-4H50" stroke="#ffd76b" stroke-width="2" opacity=".7"/></g>';
  }
  function tent(x, y, s, c) {
    c = c || "#f5f0e0";
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="0" cy="1" rx="30" ry="4" fill="#000" opacity=".12"/>' +
      '<path d="M-30 0Q-22-30 0-40Q22-30 30 0Z" fill="' + c + '" stroke="#d8cdb4" stroke-width="1.5"/>' +
      '<path d="M-6 0V-26h12V0Z" fill="#c9bda1"/></g>';
  }
  function lantern(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><line x1="0" y1="-26" x2="0" y2="-16" stroke="#8a6a2a" stroke-width="2"/>' +
      '<path d="M-9-16H9L12-6 9 6H-9L-12-6Z" fill="#f7c948" opacity=".95"/><path d="M-9-16H9L12-6 9 6H-9L-12-6Z" fill="none" stroke="#c9962a" stroke-width="2"/>' +
      '<circle cx="0" cy="-5" r="6" fill="#fff3b0" opacity=".9"/><path d="M-6-16 0-22 6-16" fill="none" stroke="#c9962a" stroke-width="2"/></g>';
  }
  function coins(x, y, s) {
    var o = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">';
    [[0, 0], [-11, 4], [11, 4], [-5, -8], [6, -8]].forEach(function (p, i) {
      o += '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 3) + '" rx="11" ry="5" fill="#f7c948" stroke="#c9962a" stroke-width="1.5"/>' +
        '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="5" fill="#ffd76b" stroke="#c9962a" stroke-width="1.5"/>';
    });
    return o + "</g>";
  }
  function dates(x, y, s) {
    var o = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<ellipse cx="0" cy="0" rx="26" ry="7" fill="#e6d9c0"/>';
    [[-14, -3], [-4, -5], [7, -4], [-9, -10], [3, -11], [13, -9]].forEach(function (p) {
      o += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6" ry="8" fill="#8a4a24"/><ellipse cx="' + (p[0] - 1.6) + '" cy="' + (p[1] - 2) + '" rx="2" ry="3" fill="#b06a3a" opacity=".8"/>';
    });
    return o + "</g>";
  }
  function cup(x, y, s, c) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M-10-20H10L7 0H-7Z" fill="' + (c || "#dff3f7") + '" stroke="#9fd6dd" stroke-width="2"/><ellipse cx="0" cy="-20" rx="10" ry="3" fill="#bfe9f0"/><path d="M-7-14H7" stroke="#fff" stroke-width="2" opacity=".7"/></g>';
  }
  function heart(x, y, s, c) {
    return '<path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M0 6C-12-2-18-8-18-14a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 6-6 12-18 20Z" fill="' + (c || "#f4715a") + '"/>';
  }
  function drops(x, y, s, c) {
    var o = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')" fill="' + (c || "#7fd3e6") + '">';
    [[0, 0], [-10, 8], [10, 6], [-4, 16], [8, 18]].forEach(function (p) {
      o += '<path transform="translate(' + p[0] + " " + p[1] + ')" d="M0-7c4 5 6 7 6 10a6 6 0 0 1-12 0c0-3 2-5 6-10Z"/>';
    });
    return o + "</g>";
  }
  function tap(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<rect x="-6" y="-34" width="12" height="18" rx="4" fill="#b8c7cf"/>' +
      '<path d="M-6-18h20a6 6 0 0 1 6 6v6" fill="none" stroke="#b8c7cf" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="20" cy="-4" r="5" fill="#8fa4ad"/></g>';
  }
  function arch(bg) {
    return '<path d="M60 260V120a140 140 0 0 1 280 0v140Z" fill="' + (bg || "#ffffff") + '" opacity=".55"/>';
  }

  /* ---------- الطفل ---------- */
  function head(cx, cy, r, o) {
    o = o || {};
    var skin = o.skin || "#f3c39b", hair = o.hair || "#2a1a12";
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + skin + '"/>' +
      '<circle cx="' + (cx - r) + '" cy="' + cy + '" r="' + (r * .22) + '" fill="' + skin + '"/>' +
      '<circle cx="' + (cx + r) + '" cy="' + cy + '" r="' + (r * .22) + '" fill="' + skin + '"/>';
    if (o.cap) {
      s += '<path d="M' + (cx - r) + " " + (cy - r * .25) + "a" + r + " " + r + " 0 0 1 " + (2 * r) + ' 0Z" fill="' + o.cap + '"/>' +
        '<rect x="' + (cx - r) + '" y="' + (cy - r * .3) + '" width="' + (2 * r) + '" height="' + (r * .18) + '" fill="' + o.cap + '" opacity=".9"/>';
    } else {
      s += '<path d="M' + (cx - r * .96) + " " + (cy - r * .12) + "Q" + (cx - r * 1.05) + " " + (cy - r * 1.12) + " " + cx + " " + (cy - r * 1.06) +
        "Q" + (cx + r * 1.05) + " " + (cy - r * 1.12) + " " + (cx + r * .96) + " " + (cy - r * .12) +
        "Q" + (cx + r * .6) + " " + (cy - r * .62) + " " + cx + " " + (cy - r * .58) +
        "Q" + (cx - r * .6) + " " + (cy - r * .62) + " " + (cx - r * .96) + " " + (cy - r * .12) + 'Z" fill="' + hair + '"/>';
    }
    var ex = o.eyesShift || 0;
    if (o.closed) {
      s += '<path d="M' + (cx - r * .42 + ex) + " " + (cy + r * .04) + "q" + (r * .2) + " " + (r * .16) + " " + (r * .4) + ' 0" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M' + (cx + r * .02 + ex) + " " + (cy + r * .04) + "q" + (r * .2) + " " + (r * .16) + " " + (r * .4) + ' 0" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/>';
    } else {
      s += '<circle cx="' + (cx - r * .22 + ex) + '" cy="' + (cy + r * .04) + '" r="' + (r * .16) + '" fill="#2a1a12"/>' +
        '<circle cx="' + (cx + r * .22 + ex) + '" cy="' + (cy + r * .04) + '" r="' + (r * .16) + '" fill="#2a1a12"/>' +
        '<circle cx="' + (cx - r * .22 + ex + r * .05) + '" cy="' + (cy - r * .02) + '" r="' + (r * .06) + '" fill="#fff"/>' +
        '<circle cx="' + (cx + r * .22 + ex + r * .05) + '" cy="' + (cy - r * .02) + '" r="' + (r * .06) + '" fill="#fff"/>';
    }
    s += '<path d="M' + (cx - r * .26 + ex) + " " + (cy + r * .46) + "q" + (r * .26) + " " + (r * .26) + " " + (r * .52) + ' 0" stroke="#a8402c" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="' + (cx - r * .58 + ex) + '" cy="' + (cy + r * .3) + '" r="' + (r * .14) + '" fill="#ff9f8f" opacity=".5"/>' +
      '<circle cx="' + (cx + r * .58 + ex) + '" cy="' + (cy + r * .3) + '" r="' + (r * .14) + '" fill="#ff9f8f" opacity=".5"/>';
    return s;
  }

  function kid(o) { if (!o || o.keep !== 1) return "";
    o = o || {};
    var s = o.s || 1.5, x = o.x || 200, y = o.y || 232;
    var skin = o.skin || "#f3c39b", cloth = o.cloth || "#2aa9c0", cloth2 = o.cloth2 || "#17839a",
      pants = o.pants || "#3c4f8f", pose = o.pose || "stand";
    var gi = nid("kd");
    var out = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<defs>' + grad(gi, cloth, cloth2) + rgrad(gi + "s", "#ffe3c6", skin) + "</defs>";
    var body = "url(#" + gi + ")";
    var legs = '<rect x="-13" y="-32" width="10" height="32" rx="5" fill="' + pants + '"/>' +
      '<rect x="3" y="-32" width="10" height="32" rx="5" fill="' + pants + '"/>' +
      '<rect x="-14" y="-6" width="13" height="6" rx="3" fill="#2b2b33"/><rect x="2" y="-6" width="13" height="6" rx="3" fill="#2b2b33"/>';
    var arms = '<path d="M-16-58Q-26-46-24-34" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<path d="M16-58Q26-46 24-34" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-24" cy="-33" r="5" fill="' + skin + '"/><circle cx="24" cy="-33" r="5" fill="' + skin + '"/>';
    var torso = '<path d="M-17-30Q-19-58 0-60Q19-58 17-30Z" fill="' + body + '"/>' +
      '<path d="M0-58V-31" stroke="' + cloth2 + '" stroke-width="1.6" opacity=".45"/>';

    if (pose === "stand" || pose === "qiyam" || pose === "takbir" || pose === "walk") {
      out += '<ellipse cx="0" cy="1" rx="24" ry="5" fill="#000" opacity=".13"/>' + legs;
      if (pose === "takbir") {
        out += torso +
          '<path d="M-16-58Q-30-66-30-78" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
          '<path d="M16-58Q30-66 30-78" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
          '<circle cx="-31" cy="-81" r="5.6" fill="' + skin + '"/><circle cx="31" cy="-81" r="5.6" fill="' + skin + '"/>';
      } else if (pose === "qiyam") {
        out += torso +
          '<path d="M-15-56Q-4-46 2-50" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<path d="M15-56Q4-44-2-48" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<circle cx="2" cy="-50" r="5" fill="' + skin + '"/><circle cx="-2" cy="-47" r="5" fill="' + skin + '"/>';
      } else {
        out += torso + arms;
      }
      out += head(0, -78, 17, o);
    } else if (pose === "ruku") {
      out += '<ellipse cx="0" cy="1" rx="26" ry="5" fill="#000" opacity=".13"/>' + legs +
        '<path d="M-19-30Q-22-50 0-52Q22-50 19-30Z" fill="' + body + '"/>' +
        '<path d="M-15-52Q-2-58 15-52" stroke="' + body + '" stroke-width="11" fill="none" stroke-linecap="round"/>' +
        '<path d="M-17-48Q-24-38-20-30" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<path d="M17-48Q24-38 20-30" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<circle cx="-20" cy="-29" r="5" fill="' + skin + '"/><circle cx="20" cy="-29" r="5" fill="' + skin + '"/>' +
        head(0, -60, 16, o);
    } else if (pose === "sujud") {
      out += '<ellipse cx="4" cy="1" rx="38" ry="5" fill="#000" opacity=".13"/>' +
        '<ellipse cx="-9" cy="-5" rx="12" ry="5.5" fill="' + cloth2 + '"/>' +
        '<ellipse cx="-23" cy="-3" rx="4" ry="3" fill="' + skin + '"/>' +
        '<path d="M-22-8Q-26-26-8-28H10Q20-26 18-16L18-8Z" fill="' + body + '"/>' +
        '<path d="M14-24Q24-22 26-16" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="42" cy="-4" rx="7" ry="4" fill="' + skin + '"/>' +
        '<ellipse cx="18" cy="-4" rx="6" ry="3.5" fill="' + skin + '"/>' +
        headSide(30, -13, 11, 0);
    } else if (pose === "julus" || pose === "salam" || pose === "dua") {
      out += '<ellipse cx="0" cy="1" rx="28" ry="5" fill="#000" opacity=".13"/>' +
        '<path d="M-24-2Q-26-16-10-16H10Q24-16 22-2Z" fill="' + pants + '"/>' +
        '<path d="M-24-4Q-6-12 10-4" stroke="' + pants + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<path d="M-15-16Q-17-40 0-42Q17-40 15-16Z" fill="' + body + '"/>';
      if (pose === "dua") {
        out += '<path d="M-13-38Q-20-46-16-54" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<path d="M13-38Q20-46 16-54" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<circle cx="-16" cy="-56" r="5" fill="' + skin + '"/><circle cx="16" cy="-56" r="5" fill="' + skin + '"/>';
      } else {
        out += '<path d="M-13-38Q-18-30-12-26" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<path d="M13-38Q18-30 12-26" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<circle cx="-12" cy="-25" r="5" fill="' + skin + '"/><circle cx="12" cy="-25" r="5" fill="' + skin + '"/>';
      }
      out += head(0, -58, 16, o);
    } else if (pose === "give") {
      out += '<ellipse cx="0" cy="1" rx="24" ry="5" fill="#000" opacity=".13"/>' + legs + torso +
        '<path d="M-16-56Q-30-54-34-46" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        '<path d="M16-56Q24-44 22-32" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        '<circle cx="-36" cy="-45" r="5.4" fill="' + skin + '"/><circle cx="22" cy="-31" r="5.4" fill="' + skin + '"/>' +
        head(0, -78, 17, o);
    } else if (pose === "wave") {
      out += '<ellipse cx="0" cy="1" rx="24" ry="5" fill="#000" opacity=".13"/>' + legs + torso +
        '<path d="M-16-56Q-26-46-24-34" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        '<path d="M16-56Q28-68 30-80" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        '<circle cx="-24" cy="-33" r="5" fill="' + skin + '"/><circle cx="31" cy="-82" r="5.4" fill="' + skin + '"/>' +
        head(0, -78, 17, o);
    }
    return out + "</g>";
  }

  /* ---------- الطفل من الجنب (أوضاع الصلاة) ---------- */
  function kidSide(o) { if (!o || o.keep !== 1) return "";
    o = o || {};
    var s = o.s || 1.5, x = o.x || 200, y = o.y || 232;
    var skin = o.skin || "#f3c39b", cloth = o.cloth || "#2aa9c0", cloth2 = o.cloth2 || "#17839a",
      hair = o.hair || "#2a1a12", pose = o.pose || "stand";
    var gi = nid("ks");
    var out = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<defs>' + grad(gi, cloth, cloth2) + rgrad(gi + "s", "#ffe3c6", skin) + "</defs>";
    var body = "url(#" + gi + ")";
    var shadow = '<ellipse cx="4" cy="1" rx="30" ry="5" fill="#000" opacity=".13"/>';
    var feet = '<ellipse cx="-4" cy="-3" rx="9" ry="4" fill="#2b2b33"/><ellipse cx="10" cy="-3" rx="9" ry="4" fill="#2b2b33"/>';
    function headSide(cx, cy, r, turn) {
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + skin + '"/>';
      if (o.cap) {
        h += '<path d="M' + (cx - r) + " " + (cy - r * .2) + "a" + r + " " + r + " 0 0 1 " + (2 * r) + ' 0Z" fill="' + o.cap + '"/>' +
          '<rect x="' + (cx - r) + '" y="' + (cy - r * .26) + '" width="' + (2 * r) + '" height="' + (r * .16) + '" fill="' + o.cap + '"/>';
      } else {
        h += '<path d="M' + (cx - r * .98) + " " + (cy - r * .05) + "Q" + (cx - r * 1.02) + " " + (cy - r * 1.1) + " " + (cx + r * .3) + " " + (cy - r * 1.02) +
          "Q" + (cx + r * .98) + " " + (cy - r * .8) + " " + (cx + r * .9) + " " + (cy - r * .1) + "Q" + (cx + r * .3) + " " + (cy - r * .55) + " " + (cx - r * .98) + " " + (cy - r * .05) + 'Z" fill="' + hair + '"/>';
      }
      var ex = (turn || 0) * r * .3;
      h += '<circle cx="' + (cx + r * .3 + ex) + '" cy="' + (cy - r * .04) + '" r="' + (r * .15) + '" fill="#2a1a12"/>' +
        '<circle cx="' + (cx + r * .3 + ex + r * .04) + '" cy="' + (cy - r * .1) + '" r="' + (r * .055) + '" fill="#fff"/>' +
        '<path d="M' + (cx + r * .1) + " " + (cy + r * .48) + "q" + (r * .3) + " " + (r * .2) + " " + (r * .48) + ' 0" stroke="#a8402c" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="' + (cx + r * .18 + ex) + '" cy="' + (cy + r * .3) + '" r="' + (r * .13) + '" fill="#ff9f8f" opacity=".45"/>';
      return h;
    }
    if (pose === "stand" || pose === "qiyam" || pose === "takbir") {
      out += shadow + feet +
        '<path d="M-8-64Q-14-34-18-12H18Q12-34 6-64Z" fill="' + body + '"/>' +
        '<path d="M-8-64Q-14-34-18-12" stroke="' + cloth2 + '" stroke-width="2" fill="none" opacity=".35"/>';
      if (pose === "takbir") {
        out += '<path d="M0-62Q10-72 12-84" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
          '<path d="M-4-62Q-14-72-16-84" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
          '<circle cx="13" cy="-87" r="5.4" fill="' + skin + '"/><circle cx="-17" cy="-87" r="5.4" fill="' + skin + '"/>';
      } else {
        out += '<path d="M-2-58Q12-52 8-44" stroke="' + body + '" stroke-width="9.5" fill="none" stroke-linecap="round"/>' +
          '<circle cx="8" cy="-43" r="5" fill="' + skin + '"/>';
      }
      out += headSide(2, -78, 16, 0);
    } else if (pose === "ruku") {
      out += shadow + feet +
        '<path d="M-10-34Q-14-18-12-6H10Q8-20 6-34Z" fill="' + body + '"/>' +
        '<path d="M-8-36Q6-42 22-50" stroke="' + body + '" stroke-width="17" fill="none" stroke-linecap="round"/>' +
        '<path d="M18-48Q10-40 4-36" stroke="' + body + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="3" cy="-35" r="4.6" fill="' + skin + '"/>' +
        headSide(28, -54, 13, 0);
    } else if (pose === "sujud") {
      out += '<ellipse cx="4" cy="1" rx="38" ry="5" fill="#000" opacity=".13"/>' +
        '<ellipse cx="-9" cy="-5" rx="12" ry="5.5" fill="' + cloth2 + '"/>' +
        '<ellipse cx="-23" cy="-3" rx="4" ry="3" fill="' + skin + '"/>' +
        '<path d="M-22-8Q-26-26-8-28H10Q20-26 18-16L18-8Z" fill="' + body + '"/>' +
        '<path d="M14-24Q24-22 26-16" stroke="' + body + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="42" cy="-4" rx="7" ry="4" fill="' + skin + '"/>' +
        '<ellipse cx="18" cy="-4" rx="6" ry="3.5" fill="' + skin + '"/>' +
        headSide(30, -13, 11, 0);
    } else if (pose === "julus" || pose === "salam") {
      out += '<ellipse cx="0" cy="1" rx="32" ry="5" fill="#000" opacity=".13"/>' +
        '<path d="M-26-4Q-30-18-14-18H6Q18-18 18-6L16-2Z" fill="' + body + '"/>' +
        '<path d="M-8-16Q-12-40-2-48Q8-44 8-18Z" fill="' + body + '"/>' +
        '<path d="M4-34Q14-30 16-24" stroke="' + body + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="16" cy="-23" r="4.6" fill="' + skin + '"/>' +
        headSide(2, -58, 14, pose === "salam" ? 1 : 0);
    }
    return out + "</g>";
  }

  /* ---------- المشاهد ---------- */
  var ART = {};

  ART.home = function () {
    var P = [
      { n: "الشهادتان", e: "\u261D\uFE0F", c: "#7b5cd6", x: 212, y: 92 },
      { n: "الصلاة", e: "\uD83D\uDD4C", c: "#18a8b8", x: 300, y: 92 },
      { n: "الزكاة", e: "\uD83D\uDCB0", c: "#e2733f", x: 212, y: 162 },
      { n: "الصيام", e: "\uD83C\uDF19", c: "#4f6bd0", x: 300, y: 162 },
      { n: "الحج", e: "\uD83D\uDD4B", c: "#c08f1e", x: 256, y: 226 }
    ];
    var circles = P.map(function (p) {
      return '<circle cx="' + p.x + '" cy="' + p.y + '" r="35" fill="' + p.c + '" opacity=".15"/>' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="29" fill="#ffffff" stroke="' + p.c + '" stroke-width="4"/>' +
        '<text x="' + p.x + '" y="' + (p.y - 2) + '" text-anchor="middle" font-size="14" font-family="Noto Color Emoji,Apple Color Emoji,Segoe UI Emoji,sans-serif">' + p.e + '</text>' +
        '<text x="' + p.x + '" y="' + (p.y + 16) + '" text-anchor="middle" font-size="' + (p.n.length > 7 ? 8.2 : 10) + '" font-weight="800" fill="' + p.c + '">' + p.n + '</text>';
    }).join("");
    var skyDay = '<g class="h-day">' + scene("", "#e2f6fb", "#f8fdf4", 204, "#c8eccf", "#8fd3a8") +
      sun(352, 38, 15) + cloud(58, 34, .62) + star(160, 66, .7) + star(244, 62, .55) + "</g>";
    var skyNight = '<g class="h-night">' + scene("", "#0b1d2b", "#132f3a", 204, "#173a37", "#1d4a44") +
      moon(352, 40, 13) + cloud(58, 34, .62, "#7d94a6") +
      star(150, 58, .8) + star(246, 54, .6) + star(196, 40, .5) + star(300, 70, .45) + "</g>";
    return wrap(
      skyDay + skyNight +
      '<g class="h-scenery">' + hill(48, 206, 108, 24, "#a8ddb5", "#78c893") + hill(352, 206, 96, 20, "#a8ddb5", "#78c893") +
      palm(28, 208, .62) + palm(392, 212, .5) + '</g>' +
      '<text class="h-title" x="200" y="34" text-anchor="middle" font-size="18" font-weight="900" fill="#0c6270">هيا نتعلم أركان الإسلام</text>' +
      circles +
      "",
      "");
  };

  ART.shahada = function () {
    return wrap(
      scene("", "#efeaff", "#fbf7ff", 172, "#cfe9f7", "#a9d7ee") +
      sun(330, 44, 18, "#ffd76b") + cloud(80, 38, .7) +
      mosque(200, 172, .62) +
      '<circle cx="200" cy="120" r="66" fill="#fff" opacity=".35"/>' +
      kid({ x: 200, y: 214, s: 1.55, pose: "takbir", cloth: "#7a5cd6", cloth2: "#5a3fb0" }) +
      star(120, 92, .8) + star(282, 78, .7) + star(300, 128, .55),
      "");
  };

  ART.salah = function () {
    return wrap(
      scene("", "#e2f6f8", "#f7fbf7", 176, "#d9ecdc", "#b7ddc2") +
      arch("#ffffff") + sun(330, 40, 16, "#ffd76b") +
      mat(200, 208, 1.6) +
      kidSide({ x: 190, y: 206, s: 1.55, pose: "sujud", cloth: "#2aa9c0", cloth2: "#17839a" }) +
      lantern(64, 110, 1) + lantern(336, 118, .85) + star(120, 70, .7) + star(280, 60, .6),
      "");
  };

  ART.zakat = function () {
    return wrap(
      scene("", "#fff3e6", "#fdfbf2", 176, "#cfe8c9", "#a8d8a0") +
      sun(336, 42, 18) + cloud(70, 40, .7) +
      hill(70, 178, 110, 26, "#b5e2ae", "#8ecb87") + palm(40, 178, .7) +
      kid({ x: 132, y: 200, s: 1.3, pose: "give", cloth: "#f4715a", cloth2: "#d1513a" }) +
      kid({ x: 268, y: 200, s: 1.22, pose: "stand", cloth: "#1f9d63", cloth2: "#137a4a", cap: "#fff" }) +
      coins(180, 186, 1) + heart(200, 132, 1.1, "#f4715a") + star(310, 96, .7),
      "");
  };

  ART.sawm = function () {
    return wrap(
      scene("", "#3b4a8f", "#5a6bc0", 172, "#2a3568", "#1b2247") +
      moon(320, 56, 26) + star(90, 46, .8, "#fff6c8") + star(140, 80, .6, "#fff6c8") + star(240, 40, .55, "#fff6c8") +
      mosque(200, 172, .62, "#e8f0ff", "#b9c8ea") +
      lantern(60, 104, .9) + lantern(340, 110, .8) +
      '<rect x="0" y="196" width="400" height="64" fill="#151a38"/>' +
      '<path d="M120 196h160a10 10 0 0 1 0 8H120a10 10 0 0 1 0-8Z" fill="#2b3160"/>' +
      dates(160, 214, 1.05) + cup(238, 214, 1.05) +
      star(200, 172, .9, "#ffd76b"),
      "");
  };

  ART.hajj = function () {
    return wrap(
      scene("", "#fdf1d8", "#fdf8ec", 172, "#efdcb4", "#dcc38c") +
      sun(334, 42, 18) + cloud(64, 36, .6) +
      mountain(70, 172, .5, "#c9b9a2", "#a3906f") +
      kaaba(200, 176, 1.15) +
      kid({ x: 116, y: 210, s: 1.1, pose: "walk", cloth: "#ffffff", cloth2: "#e8e8ee", cap: "#ffffff" }) +
      kid({ x: 286, y: 208, s: 1.05, pose: "walk", cloth: "#ffffff", cloth2: "#e8e8ee" }) +
      star(150, 70, .7) + star(260, 60, .6),
      "");
  };

  ART.get = function (name) { return ART[name] ? ART[name]() : ""; };

  global.ART = ART;
  global.ARTKID = kid;
  global.ARTPRIM = {
    wrap: wrap, scene: scene, sun: sun, moon: moon, star: star, cloud: cloud, hill: hill,
    palm: palm, mountain: mountain, kaaba: kaaba, mosque: mosque, mat: mat, tent: tent,
    lantern: lantern, coins: coins, dates: dates, cup: cup, heart: heart, drops: drops,
    tap: tap, arch: arch, kid: kid, kidSide: kidSide, head: head, nid: nid
  };
})(window);
