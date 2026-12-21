/* Laboratori de portes lògiques · web de docència
   JavaScript estàtic, sense dependències ni dades personals. */
(function () {
  "use strict";

  /* ---------- 1. Portes ---------- */
  var PORTES = {
    NOT:  { entrades: 1, f: function (a) { return a ? 0 : 1; }, expr: "S = Ā", regla: "La sortida és la contrària de l'entrada." },
    AND:  { entrades: 2, f: function (a, b) { return a & b; }, expr: "S = A · B", regla: "Val 1 només si totes les entrades valen 1." },
    OR:   { entrades: 2, f: function (a, b) { return a | b; }, expr: "S = A + B", regla: "Val 1 si almanco una entrada val 1." },
    NAND: { entrades: 2, f: function (a, b) { return (a & b) ? 0 : 1; }, expr: "S = (A · B)‾", regla: "AND negada: val 0 només si totes les entrades valen 1." },
    NOR:  { entrades: 2, f: function (a, b) { return (a | b) ? 0 : 1; }, expr: "S = (A + B)‾", regla: "OR negada: val 1 només si totes les entrades valen 0." },
    XOR:  { entrades: 2, f: function (a, b) { return a ^ b; }, expr: "S = A ⊕ B", regla: "Val 1 si les entrades són diferents." }
  };

  /* Símbol de cada porta (norma ANSI, com a la unitat 4) */
  function simbol(nom, a, b, s) {
    var on = "var(--app-on)", off = "var(--app-off)";
    var c = function (v) { return v ? on : off; };
    var cos, bombolla = false, xorCorba = "";
    var n = nom.replace("N", "") === "OT" ? "NOT" : nom;
    if (nom === "NOT") {
      cos = '<path d="M60 20 L60 80 L112 50 Z"/>'; bombolla = true;
    } else if (nom === "AND" || nom === "NAND") {
      cos = '<path d="M60 20 H92 A30 30 0 0 1 92 80 H60 Z"/>'; bombolla = nom === "NAND";
    } else {
      cos = '<path d="M56 20 Q76 50 56 80 Q100 80 122 50 Q100 20 56 20 Z"/>'; bombolla = nom === "NOR";
      if (nom === "XOR") xorCorba = '<path d="M46 20 Q66 50 46 80" fill="none"/>';
    }
    var xFi = (nom === "AND" || nom === "NAND") ? 122 : (nom === "NOT" ? 112 : 122);
    var sortidaX = bombolla ? xFi + 10 : xFi;
    var entrades = nom === "NOT"
      ? '<line x1="8" y1="50" x2="60" y2="50" stroke="' + c(a) + '"/>'
      : '<line x1="8" y1="35" x2="' + (nom === "AND" || nom === "NAND" ? 60 : 64) + '" y2="35" stroke="' + c(a) + '"/>' +
        '<line x1="8" y1="65" x2="' + (nom === "AND" || nom === "NAND" ? 60 : 64) + '" y2="65" stroke="' + c(b) + '"/>';
    return '<svg viewBox="0 0 200 100" role="img" aria-label="Símbol de la porta ' + nom + '" class="app-porta__svg">' +
      '<g stroke-width="4" stroke-linecap="round">' + entrades +
      '<line x1="' + sortidaX + '" y1="50" x2="192" y2="50" stroke="' + c(s) + '"/></g>' +
      '<g fill="var(--app-cos)" stroke="var(--md-default-fg-color)" stroke-width="3.5" stroke-linejoin="round">' + cos + xorCorba +
      (bombolla ? '<circle cx="' + (xFi + 5) + '" cy="50" r="5"/>' : "") + "</g>" +
      '<g font-family="inherit" font-size="15" font-weight="700" fill="var(--md-default-fg-color)">' +
      (nom === "NOT" ? '<text x="4" y="42">A</text>' : '<text x="4" y="28">A</text><text x="4" y="86">B</text>') +
      '<text x="182" y="42">S</text></g></svg>';
  }

  /* ---------- 2. Analitzador d'expressions ---------- */
  // Notació acceptada: A-D variables; NOT = ' (darrere), !, ~, ¬ (davant);
  // AND = · * & o res (AB); OR = + |; XOR = ⊕ ^; parèntesis; constants 0 i 1.
  function tokens(text) {
    var t = [], i, ch;
    for (i = 0; i < text.length; i++) {
      ch = text[i];
      if (/\s/.test(ch)) continue;
      if (/[a-dA-D]/.test(ch)) t.push({ t: "var", v: ch.toUpperCase() });
      else if (ch === "0" || ch === "1") t.push({ t: "cst", v: +ch });
      else if ("·*&.".indexOf(ch) >= 0) t.push({ t: "and" });
      else if ("+|".indexOf(ch) >= 0) t.push({ t: "or" });
      else if ("⊕^".indexOf(ch) >= 0) t.push({ t: "xor" });
      else if ("'’´".indexOf(ch) >= 0) t.push({ t: "post" });
      else if ("!~¬".indexOf(ch) >= 0) t.push({ t: "pre" });
      else if (ch === "(") t.push({ t: "(" });
      else if (ch === ")") t.push({ t: ")" });
      else if (ch === "\u0304" || ch === "\u203E") t.push({ t: "post" }); // Ā, ‾
      else throw new Error("No entenc el símbol «" + ch + "». Fes servir A, B, C, D, ·, +, ⊕, ' i parèntesis.");
    }
    return t;
  }

  function analitza(text) {
    var t = tokens(text), p = 0;
    if (!t.length) throw new Error("Escriu una expressió, per exemple A·B + C'.");
    function mira() { return t[p]; }
    function expr() {
      var n = xor();
      while (mira() && mira().t === "or") { p++; n = { op: "or", a: n, b: xor() }; }
      return n;
    }
    function xor() {
      var n = prod();
      while (mira() && mira().t === "xor") { p++; n = { op: "xor", a: n, b: prod() }; }
      return n;
    }
    function comencaFactor(k) { return k && (k.t === "var" || k.t === "cst" || k.t === "(" || k.t === "pre"); }
    function prod() {
      var n = factor();
      while (mira() && (mira().t === "and" || comencaFactor(mira()))) {
        if (mira().t === "and") p++;
        n = { op: "and", a: n, b: factor() };
      }
      return n;
    }
    function factor() {
      var k = mira(), n;
      if (!k) throw new Error("L'expressió acaba abans d'hora: hi falta una variable o un parèntesi.");
      if (k.t === "pre") { p++; return { op: "not", a: factor() }; }
      if (k.t === "var") { p++; n = { op: "var", v: k.v }; }
      else if (k.t === "cst") { p++; n = { op: "cst", v: k.v }; }
      else if (k.t === "(") {
        p++; n = expr();
        if (!mira() || mira().t !== ")") throw new Error("Hi falta un parèntesi de tancar «)».");
        p++; n = { op: "par", a: n };
      } else throw new Error("Hi ha un operador mal col·locat (posició " + (p + 1) + ").");
      while (mira() && mira().t === "post") { p++; n = { op: "not", a: n }; }
      return n;
    }
    var arrel = expr();
    if (p < t.length) throw new Error(t[p].t === ")" ? "Hi sobra un parèntesi «)»." : "Hi ha un operador mal col·locat (posició " + (p + 1) + ").");
    return arrel;
  }

  function variables(n, s) {
    s = s || {};
    if (n.op === "var") s[n.v] = true;
    if (n.a) variables(n.a, s);
    if (n.b) variables(n.b, s);
    return s;
  }

  function avalua(n, val) {
    switch (n.op) {
      case "var": return val[n.v];
      case "cst": return n.v;
      case "par": return avalua(n.a, val);
      case "not": return avalua(n.a, val) ? 0 : 1;
      case "and": return avalua(n.a, val) & avalua(n.b, val);
      case "or": return avalua(n.a, val) | avalua(n.b, val);
      case "xor": return avalua(n.a, val) ^ avalua(n.b, val);
    }
  }

  // Escriu l'expressió amb la notació de la unitat 4 (Ā, ·, +, ⊕, (…)‾)
  function escriu(n) {
    switch (n.op) {
      case "var": return n.v;
      case "cst": return String(n.v);
      case "par": return "(" + escriu(n.a) + ")";
      case "not":
        var x = n.a.op === "par" ? n.a.a : n.a;
        if (x.op === "var" || x.op === "cst") return escriu(x) + "\u0304";
        return "(" + escriu(x) + ")‾";
      case "and": return escriu(n.a) + " · " + escriu(n.b);
      case "or": return escriu(n.a) + " + " + escriu(n.b);
      case "xor": return escriu(n.a) + " ⊕ " + escriu(n.b);
    }
  }

  // Taula de veritat: files ordenades com a la unitat (000, 001, …)
  function taula(arrel, vars) {
    var files = [], k, i, val, fila;
    for (k = 0; k < (1 << vars.length); k++) {
      val = {}; fila = [];
      for (i = 0; i < vars.length; i++) {
        val[vars[i]] = (k >> (vars.length - 1 - i)) & 1;
        fila.push(val[vars[i]]);
      }
      files.push({ ent: fila, s: avalua(arrel, val), m: k });
    }
    return files;
  }

  // Suma de productes canònica (mintermes)
  function canonica(files, vars) {
    var termes = files.filter(function (f) { return f.s; }).map(function (f) {
      return f.ent.map(function (b, i) { return vars[i] + (b ? "" : "\u0304"); }).join(" · ");
    });
    if (!termes.length) return "0";
    if (termes.length === files.length) return "1";
    return termes.join(" + ");
  }

  var API = { PORTES: PORTES, analitza: analitza, variables: variables, avalua: avalua, escriu: escriu, taula: taula, canonica: canonica };
  if (typeof module !== "undefined" && module.exports) { module.exports = API; return; }

  /* ---------- 3. Interfície ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function iniciaPorta(arrel) {
    var estat = { porta: "AND", a: 0, b: 0 };
    var botonsA = $("[data-entrada=a]", arrel), botonsB = $("[data-entrada=b]", arrel);
    function pinta() {
      var g = PORTES[estat.porta], s = g.entrades === 1 ? g.f(estat.a) : g.f(estat.a, estat.b);
      $(".app-porta__dibuix", arrel).innerHTML = simbol(estat.porta, estat.a, estat.b, s);
      [["a", botonsA], ["b", botonsB]].forEach(function (x) {
        var v = estat[x[0]];
        x[1].setAttribute("aria-pressed", v ? "true" : "false");
        x[1].querySelector("strong").textContent = v;
      });
      botonsB.hidden = g.entrades === 1;
      var led = $(".app-led", arrel);
      led.classList.toggle("app-led--on", !!s);
      $(".app-led__text", arrel).textContent = "S = " + s;
      $(".app-porta__expr", arrel).textContent = g.expr;
      $(".app-porta__regla", arrel).textContent = g.regla;
      // taula
      var cap = g.entrades === 1 ? "<th scope=col>A</th>" : "<th scope=col>A</th><th scope=col>B</th>";
      var html = "<caption>Taula de veritat de la porta " + estat.porta + "</caption><thead><tr>" + cap + "<th scope=col>S</th></tr></thead><tbody>";
      var n = g.entrades === 1 ? 2 : 4, k, a, b, sk, actual;
      for (k = 0; k < n; k++) {
        a = g.entrades === 1 ? k : k >> 1; b = k & 1;
        sk = g.entrades === 1 ? g.f(a) : g.f(a, b);
        actual = a === estat.a && (g.entrades === 1 || b === estat.b);
        html += "<tr" + (actual ? ' class="app-fila-actual" aria-current="true"' : "") + "><td>" + a + "</td>" +
          (g.entrades === 1 ? "" : "<td>" + b + "</td>") + "<td><strong>" + sk + "</strong></td></tr>";
      }
      $(".app-porta__taula", arrel).innerHTML = html + "</tbody>";
    }
    arrel.querySelectorAll("input[name=porta]").forEach(function (r) {
      r.addEventListener("change", function () { estat.porta = r.value; pinta(); });
    });
    botonsA.addEventListener("click", function () { estat.a ^= 1; pinta(); });
    botonsB.addEventListener("click", function () { estat.b ^= 1; pinta(); });
    pinta();
  }

  function iniciaExpressio(arrel) {
    var ent = $("#app-expr", arrel), ent2 = $("#app-expr2", arrel), sort = $(".app-expr__sortida", arrel);
    var darrer = ent;
    [ent, ent2].forEach(function (e) { e.addEventListener("focus", function () { darrer = e; }); });
    arrel.querySelectorAll("[data-insereix]").forEach(function (b) {
      b.addEventListener("click", function () {
        var e = darrer, txt = b.getAttribute("data-insereix"), i = e.selectionStart || e.value.length, j = e.selectionEnd || i;
        e.value = e.value.slice(0, i) + txt + e.value.slice(j);
        e.focus(); e.setSelectionRange(i + txt.length, i + txt.length);
        calcula();
      });
    });
    arrel.querySelectorAll("[data-exemple]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = b.getAttribute("data-exemple").split("|");
        ent.value = parts[0]; ent2.value = parts[1] || ""; calcula();
      });
    });
    function calcula() {
      var arbre, arbre2 = null, vars, files, files2, html;
      try {
        arbre = analitza(ent.value);
        if (ent2.value.trim()) arbre2 = analitza(ent2.value);
      } catch (err) {
        sort.innerHTML = '<p class="app-error" role="alert">' + esc(err.message) + "</p>";
        return;
      }
      var s = variables(arbre); if (arbre2) variables(arbre2, s);
      vars = Object.keys(s).sort();
      if (!vars.length) vars = ["A"];
      files = taula(arbre, vars);
      files2 = arbre2 ? taula(arbre2, vars) : null;
      html = '<p class="app-expr__lectura">Has escrit: <strong>S = ' + esc(escriu(arbre)) + "</strong>" +
        (arbre2 ? "<br>Simplificació proposada: <strong>S = " + esc(escriu(arbre2)) + "</strong>" : "") + "</p>";
      html += '<div class="app-taula-scroll" tabindex="0" role="region" aria-label="Taula (es pot desplaçar)"><table class="app-taula"><caption>Taula de veritat (' + files.length + " combinacions)</caption><thead><tr><th scope=col>Fila</th>" +
        vars.map(function (v) { return "<th scope=col>" + v + "</th>"; }).join("") + "<th scope=col>S</th>" + (files2 ? "<th scope=col>Proposta</th>" : "") + "</tr></thead><tbody>";
      var diferents = 0;
      files.forEach(function (f, k) {
        var dif = files2 && files2[k].s !== f.s;
        if (dif) diferents++;
        html += "<tr" + (dif ? ' class="app-fila-error"' : f.s ? ' class="app-fila-u"' : "") + "><td>" + f.m + "</td>" +
          f.ent.map(function (b) { return "<td>" + b + "</td>"; }).join("") + "<td><strong>" + f.s + "</strong></td>" +
          (files2 ? "<td><strong>" + files2[k].s + "</strong>" + (dif ? ' <span class="app-marca">✗ diferent</span>' : "") + "</td>" : "") + "</tr>";
      });
      html += "</tbody></table></div>";
      if (files2) {
        html += diferents
          ? '<p class="app-veredicte app-veredicte--no" role="status">✗ No són equivalents: difereixen en ' + diferents + (diferents === 1 ? " fila" : " files") + " (marcades a la taula).</p>"
          : '<p class="app-veredicte app-veredicte--si" role="status">✔ Són equivalents: les dues expressions donen la mateixa sortida en totes les combinacions.</p>';
      }
      var uns = files.filter(function (f) { return f.s; }).map(function (f) { return f.m; });
      html += '<p class="app-expr__canonica"><strong>Files amb S = 1 (mintermes):</strong> ' + (uns.length ? uns.join(", ") : "cap") +
        "<br><strong>Suma de productes canònica:</strong> S = " + esc(canonica(files, vars)) + "</p>";
      sort.innerHTML = html;
    }
    ent.addEventListener("input", calcula);
    ent2.addEventListener("input", calcula);
    calcula();
  }

  function inicia() {
    var p = document.getElementById("app-porta"), e = document.getElementById("app-expressio");
    if (p && !p.dataset.iniciat) { p.dataset.iniciat = "1"; iniciaPorta(p); }
    if (e && !e.dataset.iniciat) { e.dataset.iniciat = "1"; iniciaExpressio(e); }
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(inicia);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
