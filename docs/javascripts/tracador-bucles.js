/* Traçador de bucles · web de docència
   Reprodueix pas a pas traces generades amb Python (eines/tracador_bucles.py).
   JavaScript estàtic, sense dependències ni dades personals. */
(function () {
  "use strict";

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function ordreVariables(passos) {
    var ordre = [];
    passos.forEach(function (p) { Object.keys(p.v).forEach(function (n) { if (ordre.indexOf(n) < 0) ordre.push(n); }); });
    return ordre;
  }

  function inicia() {
    var arrel = document.getElementById("app-tracador");
    var DADES = window.TRACADOR_BUCLES;
    if (!arrel || arrel.dataset.iniciat || !DADES) return;
    arrel.dataset.iniciat = "1";

    var selProg = arrel.querySelector("#trac-programa");
    var params = arrel.querySelector(".app-trac__params");
    var codi = arrel.querySelector(".app-trac__codi");
    var idea = arrel.querySelector(".app-trac__idea");
    var comptador = arrel.querySelector(".app-trac__pas");
    var explicacio = arrel.querySelector(".app-trac__explicacio");
    var vars = arrel.querySelector(".app-trac__vars");
    var sortida = arrel.querySelector(".app-trac__sortida");
    var taula = arrel.querySelector(".app-trac__taula");
    var bInici = arrel.querySelector("[data-acc=inici]"), bEnrere = arrel.querySelector("[data-acc=enrere]");
    var bEndavant = arrel.querySelector("[data-acc=endavant]"), bFinal = arrel.querySelector("[data-acc=final]");

    var prog, traca, ordre, pas = 0;

    DADES.forEach(function (p, i) {
      var o = document.createElement("option");
      o.value = i; o.textContent = p.titol + " (" + p.unitat + ")";
      selProg.appendChild(o);
    });

    function triaPrograma() {
      prog = DADES[+selProg.value];
      params.innerHTML = prog.ordre.map(function (n) {
        return '<div><label class="app-camp" for="trac-p-' + n + '">Valor de <code>' + esc(n) + "</code></label>" +
          '<select id="trac-p-' + n + '" class="app-entrada" data-param="' + esc(n) + '">' +
          prog.params[n].map(function (v) {
            return '<option value="' + esc(v) + '"' + (String(v) === String(prog.defecte[n]) ? " selected" : "") + ">" +
              esc(n === "rang" ? "range(" + v + ")" : v) + "</option>";
          }).join("") + "</select></div>";
      }).join("");
      params.querySelectorAll("select").forEach(function (s) { s.addEventListener("change", carrega); });
      idea.innerHTML = '<strong>Idea clau:</strong> ' + esc(prog.idea) +
        ' <a href="../../ptd1/u5-iteratives/#' + prog.ancora + '">Apartat ' + esc(prog.unitat) + " de la unitat</a>";
      carrega();
    }

    function carrega() {
      var clau = prog.ordre.map(function (n) { return params.querySelector('[data-param="' + n + '"]').value; }).join("|");
      traca = prog.traces[clau];
      ordre = ordreVariables(traca.passos);
      codi.innerHTML = traca.codi.split("\n").map(function (l, i) {
        return '<li data-l="' + (i + 1) + '"><span class="app-trac__num" aria-hidden="true">' + (i + 1) + "</span><code>" + esc(l) + "</code></li>";
      }).join("");
      pas = 0;
      pinta();
    }

    function pinta() {
      var p = traca.passos[pas], ant = pas > 0 ? traca.passos[pas - 1] : null, total = traca.passos.length;
      codi.querySelectorAll("li").forEach(function (li) {
        var actual = +li.getAttribute("data-l") === p.l;
        li.classList.toggle("app-trac__actual", actual);
        if (actual) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      comptador.textContent = "Pas " + (pas + 1) + " de " + total + (p.l ? " · línia " + p.l : " · fi");
      explicacio.innerHTML = (p.l ? "<strong>Línia " + p.l + ":</strong> " : "<strong>Fi:</strong> ") + esc(p.e);

      vars.innerHTML = ordre.length ? ordre.map(function (n) {
        var hi = Object.prototype.hasOwnProperty.call(p.v, n);
        var canvi = hi && ant && ant.v[n] !== p.v[n];
        return '<div class="app-trac__var' + (canvi ? " app-trac__var--canvi" : "") + (hi ? "" : " app-trac__var--buida") + '" role="listitem">' +
          "<span>" + esc(n) + "</span><strong>" + (hi ? esc(p.v[n]) : "—") + "</strong>" +
          (canvi ? '<em class="app-trac__sr"> (acaba de canviar)</em>' : "") + "</div>";
      }).join("") : "";
      sortida.textContent = p.s || "";
      sortida.classList.toggle("app-trac__sortida--buida", !p.s);

      var cap = "<thead><tr><th scope=col>Pas</th><th scope=col>Línia</th>" +
        ordre.map(function (n) { return "<th scope=col><code>" + esc(n) + "</code></th>"; }).join("") + "</tr></thead>";
      var files = traca.passos.slice(0, pas + 1).map(function (q, i) {
        return "<tr" + (i === pas ? ' class="app-fila-actual"' : "") + "><td>" + (i + 1) + "</td><td>" + (q.l || "fi") + "</td>" +
          ordre.map(function (n) { return "<td>" + (Object.prototype.hasOwnProperty.call(q.v, n) ? esc(q.v[n]) : "—") + "</td>"; }).join("") + "</tr>";
      }).join("");
      taula.innerHTML = cap + "<tbody>" + files + "</tbody>";
      var scroll = taula.parentNode;
      scroll.scrollTop = scroll.scrollHeight;

      bInici.disabled = bEnrere.disabled = pas === 0;
      bEndavant.disabled = bFinal.disabled = pas === total - 1;
    }

    function ves(n) {
      var focus = document.activeElement;
      pas = Math.max(0, Math.min(traca.passos.length - 1, n));
      pinta();
      // Si el botó amb el focus queda desactivat, el focus passa al que queda actiu
      if (focus && focus.disabled) (focus === bInici || focus === bEnrere ? bEndavant : bEnrere).focus();
    }
    bInici.addEventListener("click", function () { ves(0); });
    bEnrere.addEventListener("click", function () { ves(pas - 1); });
    bEndavant.addEventListener("click", function () { ves(pas + 1); });
    bFinal.addEventListener("click", function () { ves(traca.passos.length - 1); });
    selProg.addEventListener("change", triaPrograma);
    triaPrograma();
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(inicia);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
