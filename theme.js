/* الوضع الليلي */
(function () {
  var KEY = "rayan-arkan.theme";
  var root = document.documentElement;
  function saved() {
    try {
      var q = location.search.indexOf("theme=") !== -1 ? location.search : "";
      if (q) { if (/theme=dark/.test(q)) return "dark"; if (/theme=light/.test(q)) return "light"; }
      return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
    } catch (e) { return "light"; }
  }
  function paint(mode) {
    root.setAttribute("data-theme", mode);
    var b = document.getElementById("theme-btn");
    if (b) {
      b.textContent = mode === "dark" ? "\u2600\uFE0F" : "\uD83C\uDF19";
      b.setAttribute("aria-label", mode === "dark" ? "الوضع النهاري" : "الوضع الليلي");
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", mode === "dark" ? "#0c1a24" : "#0f7d8c");
  }
  paint(saved());
  window.BM_THEME = {
    mode: saved,
    toggle: function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paint(next);
      return next;
    },
    set: function (m) { try { localStorage.setItem(KEY, m); } catch (e) {} paint(m); }
  };
  function build() {
    if (document.getElementById("theme-btn")) return;
    var b = document.createElement("button");
    b.id = "theme-btn"; b.type = "button"; b.className = "theme-btn";
    b.onclick = function () { window.BM_THEME.toggle(); };
    document.body.appendChild(b);
    paint(saved());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();