/* Conversor de bases pas a pas · web de docència
   JavaScript estàtic, sense dependències ni dades personals. */
(function () {
  "use strict";

  var MAX = 65535;
  var XIFRES = "0123456789ABCDEF";

  function llegeix(text, base) {
    var t = String(text).trim().toUpperCase().replace(/\s+/g, "");
    if (!t) throw new Error("Escriu un nombre.");
    var valides = XIFRES.slice(0, base), valor = 0, i;
    for (i = 0; i < t.length; i++) {
      if (valides.indexOf(t[i]) < 0) {
        throw new Error("«" + t[i] + "» no és una xifra vàlida en base " + base + ". Xifres permeses: " + valides.split("").join(", ") + ".");
      }
      valor = valor * base + valides.indexOf(t[i]);
      if (valor > MAX) throw new Error("El nombre és massa gran: aquesta aplicació treballa fins a 65 535 (16 bits).");
    }
    return valor;
  }

  function aBase(n, base) { return n.toString(base).toUpperCase(); }

  // Divisions successives (de decimal a base 2 o 16)
  function divisions(n, base) {
    var passos = [];
    if (n === 0) return [{ div: 0, q: 0, r: 0 }];
    while (n > 0) { passos.push({ div: n, q: Math.floor(n / base), r: n % base }); n = Math.floor(n / base); }
    return passos;
  }

  // Pesos de posició (de base 2 o 16 a decimal)
  function pesos(text, base) {
    var t = String(text).trim().toUpperCase().replace(/\s+/g, "").replace(/^0+(?=.)/, "");
    return t.split("").map(function (x, i) {
      var pos = t.length - 1 - i, v = XIFRES.indexOf(x);
      return { xifra: x, valor: v, pos: pos, pes: Math.pow(base, pos), producte: v * Math.pow(base, pos) };
    });
  }

  // Grups de 4 bits (binari ↔ hexadecimal)
  function grups(n) {
    var b = aBase(n, 2), falta = (4 - b.length % 4) % 4, i, out = [];
    b = "0000".slice(0, falta) + b;
    for (i = 0; i < b.length; i += 4) out.push({ bits: b.slice(i, i + 4), hex: aBase(parseInt(b.slice(i, i + 4), 2), 16) });
    return out;
  }

  function bitsNecessaris(n) { return n === 0 ? 1 : Math.floor(Math.log2(n)) + 1; }

  var API = { llegeix: llegeix, aBase: aBase, divisions: divisions, pesos: pesos, grups: grups, bitsNecessaris: bitsNecessaris };
  if (typeof module !== "undefined" && module.exports) { module.exports = API; return; }

  /* ---------- Interfície ---------- */
  var SUB = { 2: "₂", 10: "₁₀", 16: "₁₆" };
  function fmt(n) { return n.toLocaleString("ca-ES"); }

  function inicia() {
    var arrel = document.getElementById("app-bases");
    if (!arrel || arrel.dataset.iniciat) return;
    arrel.dataset.iniciat = "1";
    var ent = arrel.querySelector("#app-bases-n"), sort = arrel.querySelector(".app-bases__sortida");
    function base() { return +arrel.querySelector("input[name=base]:checked").value; }

    function calcula() {
      var b = base(), n;
      try { n = llegeix(ent.value, b); }
      catch (err) { sort.innerHTML = '<p class="app-error" role="alert">' + err.message.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }) + "</p>"; return; }
      var html = '<div class="app-resultats">' +
        '<div class="app-resultat"><span>Decimal</span><strong>' + n + SUB[10] + "</strong></div>" +
        '<div class="app-resultat"><span>Binari</span><strong>' + aBase(n, 2) + SUB[2] + "</strong></div>" +
        '<div class="app-resultat"><span>Hexadecimal</span><strong>' + aBase(n, 16) + SUB[16] + "</strong></div>" +
        '<div class="app-resultat"><span>Bits necessaris</span><strong>' + bitsNecessaris(n) + "</strong></div></div>";

      if (b === 10) {
        var d = divisions(n, 2);
        html += "<h3>Com es fa: de decimal a binari</h3><p>Es divideix successivament per 2 i es llegeixen els residus <strong>de baix a dalt</strong>.</p>" +
          '<div class="app-taula-scroll" tabindex="0" role="region" aria-label="Taula (es pot desplaçar)"><table class="app-taula"><caption>Divisions successives de ' + n + " entre 2</caption><thead><tr><th scope=col>Divisió</th><th scope=col>Quocient</th><th scope=col>Residu</th></tr></thead><tbody>" +
          d.map(function (p) { return "<tr><td>" + p.div + " / 2</td><td>" + p.q + "</td><td><strong>" + p.r + "</strong></td></tr>"; }).join("") +
          "</tbody></table></div><p>Llegint els residus de baix a dalt: " + n + " = <strong>" + aBase(n, 2) + SUB[2] + "</strong>.</p>";
      } else {
        var p = pesos(ent.value, b);
        html += "<h3>Com es fa: de base " + b + " a decimal</h3><p>Cada xifra es multiplica pel pes de la seva posició (" + (b === 2 ? "1, 2, 4, 8, 16…" : "1, 16, 256, 4096") + ") i se sumen els resultats.</p>" +
          '<div class="app-taula-scroll" tabindex="0" role="region" aria-label="Taula (es pot desplaçar)"><table class="app-taula"><caption>Pesos de posició</caption><thead><tr><th scope=col>Xifra</th><th scope=col>Valor</th><th scope=col>Pes (' + b + "<sup>posició</sup>)</th><th scope=col>Producte</th></tr></thead><tbody>" +
          p.map(function (x) { return "<tr" + (x.valor ? "" : ' class="app-fila-zero"') + "><td>" + x.xifra + "</td><td>" + x.valor + "</td><td>" + b + "<sup>" + x.pos + "</sup> = " + fmt(x.pes) + "</td><td><strong>" + fmt(x.producte) + "</strong></td></tr>"; }).join("") +
          "</tbody></table></div><p>Suma: " + p.filter(function (x) { return x.producte; }).map(function (x) { return fmt(x.producte); }).join(" + ") + (p.some(function (x) { return x.producte; }) ? "" : "0") + " = <strong>" + n + "</strong>.</p>";
      }
      var g = grups(n);
      html += "<h3>Binari ↔ hexadecimal</h3><p>Cada xifra hexadecimal equival a <strong>4 bits</strong>. S'agrupen els bits de quatre en quatre començant per la dreta.</p>" +
        '<div class="app-grups" role="list">' + g.map(function (x) { return '<div class="app-grup" role="listitem"><code>' + x.bits + "</code><span aria-hidden=\"true\">↓</span><strong>" + x.hex + "</strong></div>"; }).join("") + "</div>";
      sort.innerHTML = html;
    }
    ent.addEventListener("input", calcula);
    arrel.querySelectorAll("input[name=base]").forEach(function (r) { r.addEventListener("change", calcula); });
    arrel.querySelectorAll("[data-exemple]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = b.getAttribute("data-exemple").split("|");
        arrel.querySelector("input[name=base][value='" + parts[0] + "']").checked = true;
        ent.value = parts[1]; calcula();
      });
    });
    calcula();
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(inicia);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
