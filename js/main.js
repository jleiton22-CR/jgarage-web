// Sitio de J Garage: menú en pantallas pequeñas, aparición de bloques, pestañas de funciones
// y subrayado de la sección visible. Sin este script todo el contenido se ve igual.
(function () {
  var nav = document.getElementById("nav");
  var toggle = document.querySelector(".nav-toggle");
  function setOpen(open) { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open ? "true" : "false"); }
  toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest(".nav-links a")) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); } });

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("in"); seen.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el) { seen.observe(el); });
})();

// Funciones: una pestaña a la vez. Un enlace como /#taller abre su pestaña.
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ftab"));
  if (!tabs.length) return;
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
  panels.forEach(function (p, i) { p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", tabs[i].id); });
  function show(i, focus) {
    tabs.forEach(function (t, k) {
      t.setAttribute("aria-selected", k === i ? "true" : "false");
      t.tabIndex = k === i ? 0 : -1;
      panels[k].hidden = k !== i;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function (e) { e.preventDefault(); show(i, false); });
    t.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) { e.preventDefault(); show((i + step + tabs.length) % tabs.length, true); }
      if (e.key === "Home") { e.preventDefault(); show(0, true); }
      if (e.key === "End") { e.preventDefault(); show(tabs.length - 1, true); }
    });
  });
  function fromHash() {
    var i = panels.findIndex(function (p) { return p.id === location.hash.slice(1); });
    if (i < 0) return false;
    show(i, false);
    document.getElementById("features").scrollIntoView();
    return true;
  }
  window.addEventListener("hashchange", fromHash);
  if (!fromHash()) show(0, false);
})();

// La navegación muestra dónde estás.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
  if (!links.length) return;
  var ticking = false;
  function update() {
    ticking = false;
    var line = window.innerHeight * 0.35;
    links.forEach(function (a) {
      var sec = document.getElementById(a.getAttribute("href").slice(1));
      var r = sec && sec.getBoundingClientRect();
      if (r && r.top <= line && r.bottom > line) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
