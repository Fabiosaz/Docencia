/* Taules amples: el contenidor desplaçable ha de poder rebre el focus amb el teclat (WCAG 2.1.1) */
(function () {
  function marca() {
    document.querySelectorAll(".md-typeset__scrollwrap").forEach(function (el) {
      if (el.scrollWidth > el.clientWidth + 1 && !el.hasAttribute("tabindex")) {
        el.setAttribute("tabindex", "0"); el.setAttribute("role", "region"); el.setAttribute("aria-label", "Taula (es pot desplaçar)");
      }
    });
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(function () { setTimeout(marca, 0); });
  else window.addEventListener("load", marca);
  window.addEventListener("resize", function () { clearTimeout(marca.t); marca.t = setTimeout(marca, 200); });
})();
