/* Circuits i llei d'Ohm · web de docència
   Sèrie, paral·lel i mixt (R1 en sèrie amb R2 // R3) en corrent continu.
   JavaScript estàtic, sense dependències ni dades personals. */
(function () {
  "use strict";

  var LIM = { vMin: 0.1, vMax: 50, rMin: 1, rMax: 1000000 };

  function llegeixNombre(text, nom, min, max, unitat) {
    var t = String(text).trim().replace(/\s+/g, "").replace(",", ".");
    if (!t) throw new Error("Escriu un valor per a " + nom + ".");
    if (!/^\d+(\.\d+)?$/.test(t)) throw new Error("El valor de " + nom + " no és un nombre vàlid. Fes servir xifres i, si cal, una coma decimal.");
    var n = parseFloat(t);
    if (n < min || n > max) throw new Error(nom + " ha d'estar entre " + fmt(min) + " i " + fmt(max) + " " + unitat + ".");
    return n;
  }

  /* Resol el circuit. tipus: "serie" | "parallel" | "mixt"; rs: resistències en Ω. */
  function resol(tipus, V, rs) {
    var el = [], RT, I, i;
    if (tipus === "serie") {
      RT = rs.reduce(function (a, r) { return a + r; }, 0);
      I = V / RT;
      for (i = 0; i < rs.length; i++) el.push({ R: rs[i], I: I, V: I * rs[i] });
    } else if (tipus === "parallel") {
      RT = 1 / rs.reduce(function (a, r) { return a + 1 / r; }, 0);
      I = 0;
      for (i = 0; i < rs.length; i++) { el.push({ R: rs[i], I: V / rs[i], V: V }); I += V / rs[i]; }
    } else {
      var R23 = rs[1] * rs[2] / (rs[1] + rs[2]);
      RT = rs[0] + R23;
      I = V / RT;
      var V1 = I * rs[0], V23 = V - V1;
      el.push({ R: rs[0], I: I, V: V1 });
      el.push({ R: rs[1], I: V23 / rs[1], V: V23 });
      el.push({ R: rs[2], I: V23 / rs[2], V: V23 });
    }
    el.forEach(function (e) { e.P = e.V * e.I; });
    return { tipus: tipus, V: V, RT: RT, I: I, P: V * I, el: el, R23: tipus === "mixt" ? rs[1] * rs[2] / (rs[1] + rs[2]) : null };
  }

  /* ---------- Format (català: coma decimal, unitats adaptades) ---------- */
  function arrodoneix(x) {
    if (x === 0) return 0;
    var d = Math.max(0, 3 - Math.floor(Math.log10(Math.abs(x)))); // 4 xifres significatives
    return Math.round(x * Math.pow(10, Math.min(d, 6))) / Math.pow(10, Math.min(d, 6));
  }
  function fmt(x) {
    var r = arrodoneix(x);
    // Coma decimal i espai fi per als milers, com a les unitats (65 535)
    var parts = String(r).split("."), ent = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
    return parts.length > 1 ? ent + "," + parts[1] : ent;
  }
  function ohms(r) { return r >= 1e6 ? fmt(r / 1e6) + " MΩ" : r >= 1000 ? fmt(r / 1000) + " kΩ" : fmt(r) + " Ω"; }
  function amperes(i) { return i < 0.001 ? fmt(i * 1e6) + " µA" : i < 1 ? fmt(i * 1000) + " mA" : fmt(i) + " A"; }
  function volts(v) { return fmt(v) + " V"; }
  function watts(p) { return p < 1 ? fmt(p * 1000) + " mW" : fmt(p) + " W"; }

  var API = { resol: resol, llegeixNombre: llegeixNombre, fmt: fmt, ohms: ohms, amperes: amperes, volts: volts, watts: watts };
  if (typeof module !== "undefined" && module.exports) { module.exports = API; return; }

  /* ---------- Dibuix SVG ---------- */
  var SUB = ["₁", "₂", "₃"];
  function zigzag(x1, y1, x2, y2) {
    // Resistència en ziga-zaga entre (x1,y1) i (x2,y2), horitzontal o vertical
    var n = 6, pts = [], hor = y1 === y2, L = hor ? x2 - x1 : y2 - y1, a = 7, k;
    pts.push([x1, y1]);
    for (k = 0; k < n; k++) {
      var t = (k + 0.5) / n, s = k % 2 ? -a : a;
      pts.push(hor ? [x1 + L * t, y1 + s] : [x1 + s, y1 + L * t]);
    }
    pts.push([x2, y2]);
    return '<rect class="cir-fons" x="' + (hor ? x1 : x1 - 10) + '" y="' + (hor ? y1 - 10 : y1) + '" width="' + (hor ? L : 20) + '" height="' + (hor ? 20 : L) + '"/>' +
      '<polyline class="cir-r" points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '"/>';
  }
  function text(x, y, t, cls, anc) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || "") + '" text-anchor="' + (anc || "middle") + '">' + t + "</text>"; }

  function dibuixa(res, animat) {
    var s = [], flux = [], Imax = Math.max.apply(null, res.el.map(function (e) { return e.I; }).concat([res.I]));
    function fil(d, I) {
      s.push('<path class="cir-fil" d="' + d + '"/>');
      var dur = Math.max(0.35, Math.min(6, 1.2 * Imax / I));
      flux.push('<path class="cir-flux' + (animat ? "" : " cir-flux--quiet") + '" d="' + d + '" style="animation-duration:' + dur.toFixed(2) + 's"/>');
    }
    var T = 40, B = 200, X0 = 40;
    // Bateria (pol positiu a dalt): fils de sortida i tornada
    var bat = '<rect class="cir-fons" x="20" y="104" width="40" height="30"/>' +
      '<line class="cir-pila" x1="24" y1="110" x2="56" y2="110"/><line class="cir-pila cir-pila--curt" x1="32" y1="126" x2="48" y2="126"/>' +
      text(66, 106, "+", "cir-signe", "start") + text(66, 136, "−", "cir-signe", "start") +
      text(14, 124, volts(res.V), "cir-nom", "end");
    var parts = [];
    if (res.tipus === "serie") {
      var n = res.el.length, x1 = 90, x2 = 350, pas = (x2 - x1) / n;
      fil("M" + X0 + ",110 V" + T + " H" + x2 + " V" + B + " H" + X0 + " V126", res.I);
      res.el.forEach(function (e, k) {
        var cx = x1 + pas * (k + 0.5);
        parts.push(zigzag(cx - 24, T, cx + 24, T));
        parts.push(text(cx, T - 16, "R" + SUB[k] + " = " + ohms(e.R), "cir-nom"));
        parts.push(text(cx, T + 26, volts(e.V), "cir-val"));
      });
      parts.push(text(195, B + 24, "I = " + amperes(res.I) + " (la mateixa a tot el circuit)", "cir-val"));
    } else {
      var xs, top0;
      if (res.tipus === "parallel") {
        xs = res.el.length === 2 ? [175, 295] : [125, 215, 305];
        top0 = 0;
      } else {
        xs = [null, 215, 310];
        top0 = 1;
        parts.push(zigzag(96, T, 150, T));
        parts.push(text(123, T - 16, "R₁ = " + ohms(res.el[0].R), "cir-nom"));
        parts.push(text(123, T + 26, volts(res.el[0].V), "cir-val"));
      }
      var last = xs[xs.length - 1];
      // Fil d'anada fins a la primera branca (corrent total)
      fil("M" + X0 + ",110 V" + T + " H" + xs[top0], res.I);
      fil("M" + xs[top0] + "," + B + " H" + X0 + " V126", res.I);
      for (var k = top0; k < xs.length; k++) {
        var e = res.el[k], resta = 0, j;
        for (j = k + 1; j < xs.length; j++) resta += res.el[j].I;
        if (k < xs.length - 1) { fil("M" + xs[k] + "," + T + " H" + xs[k + 1], resta); fil("M" + xs[k + 1] + "," + B + " H" + xs[k], resta); }
        fil("M" + xs[k] + "," + T + " V" + B, e.I);
        parts.push(zigzag(xs[k], 94, xs[k], 146));
        parts.push(text(xs[k] + 14, 112, "R" + SUB[k], "cir-nom", "start"));
        parts.push(text(xs[k] + 14, 128, ohms(e.R), "cir-val", "start"));
        parts.push(text(xs[k] + 14, 144, amperes(e.I), "cir-val cir-val--i", "start"));
        s.push('<circle class="cir-node" cx="' + xs[k] + '" cy="' + T + '" r="3"/><circle class="cir-node" cx="' + xs[k] + '" cy="' + B + '" r="3"/>');
      }
      parts.push(text((X0 + last) / 2 + 10, B + 24, "I total = " + amperes(res.I), "cir-val"));
    }
    var nodes = s.filter(function (x) { return x.indexOf("cir-node") > 0; });
    var fils = s.filter(function (x) { return x.indexOf("cir-node") < 0; });
    return '<svg viewBox="-34 0 420 234" role="img" aria-labelledby="cir-titol"><title id="cir-titol">' + descripcio(res) + "</title>" +
      fils.join("") + flux.join("") + parts.join("") + bat + nodes.join("") + "</svg>";
  }

  function descripcio(res) {
    var nom = { serie: "en sèrie", parallel: "en paral·lel", mixt: "mixt: R₁ en sèrie amb R₂ i R₃ en paral·lel" }[res.tipus];
    return "Esquema del circuit " + nom + ", alimentat amb " + volts(res.V) + ". " +
      res.el.map(function (e, k) { return "R" + SUB[k] + " de " + ohms(e.R) + ": " + volts(e.V) + " i " + amperes(e.I); }).join("; ") +
      ". Intensitat total " + amperes(res.I) + ".";
  }

  /* ---------- Passos del càlcul ---------- */
  function passos(res) {
    var R = res.el.map(function (e) { return e.R; }), h = [];
    var Rn = function (k) { return "R" + SUB[k]; };
    if (res.tipus === "serie") {
      h.push("<li>Resistència equivalent (suma): R<sub>T</sub> = " + R.map(function (r) { return fmt(r); }).join(" + ") + " = <strong>" + ohms(res.RT) + "</strong>.</li>");
      h.push("<li>Intensitat (llei d'Ohm): I = V / R<sub>T</sub> = " + fmt(res.V) + " / " + fmt(res.RT) + " = <strong>" + amperes(res.I) + "</strong>, la mateixa per a totes les resistències.</li>");
      h.push("<li>Tensió a cada resistència (V = I · R): " + res.el.map(function (e, k) { return "V" + SUB[k] + " = " + fmt(res.I) + " · " + fmt(e.R) + " = <strong>" + volts(e.V) + "</strong>"; }).join("; ") + ". La suma és la tensió de la pila: " + res.el.map(function (e) { return fmt(e.V); }).join(" + ") + " = " + volts(res.V) + ".</li>");
    } else if (res.tipus === "parallel") {
      h.push("<li>Totes les branques tenen la tensió de la pila: <strong>" + volts(res.V) + "</strong>.</li>");
      h.push("<li>Intensitat de cada branca (I = V / R): " + res.el.map(function (e, k) { return "I" + SUB[k] + " = " + fmt(res.V) + " / " + fmt(e.R) + " = <strong>" + amperes(e.I) + "</strong>"; }).join("; ") + ".</li>");
      h.push("<li>Intensitat total (suma de les branques): I = " + res.el.map(function (e) { return amperes(e.I); }).join(" + ") + " = <strong>" + amperes(res.I) + "</strong>.</li>");
      h.push("<li>Resistència equivalent: 1/R<sub>T</sub> = " + R.map(function (r) { return "1/" + fmt(r); }).join(" + ") + " → R<sub>T</sub> = <strong>" + ohms(res.RT) + "</strong>" + (R.length === 2 ? " (amb dues: R<sub>T</sub> = (" + fmt(R[0]) + " · " + fmt(R[1]) + ") / (" + fmt(R[0]) + " + " + fmt(R[1]) + "))" : "") + ". Comprovació: V / R<sub>T</sub> = " + amperes(res.V / res.RT) + ".</li>");
    } else {
      h.push("<li>R₂ i R₃ són en paral·lel: R₂₃ = (" + fmt(R[1]) + " · " + fmt(R[2]) + ") / (" + fmt(R[1]) + " + " + fmt(R[2]) + ") = <strong>" + ohms(res.R23) + "</strong>.</li>");
      h.push("<li>R₁ i R₂₃ són en sèrie: R<sub>T</sub> = " + fmt(R[0]) + " + " + fmt(res.R23) + " = <strong>" + ohms(res.RT) + "</strong>.</li>");
      h.push("<li>Intensitat total: I = " + fmt(res.V) + " / " + fmt(res.RT) + " = <strong>" + amperes(res.I) + "</strong>.</li>");
      h.push("<li>Tensió a R₁: V₁ = " + fmt(res.I) + " · " + fmt(R[0]) + " = <strong>" + volts(res.el[0].V) + "</strong>. La que queda per al paral·lel: V₂₃ = " + fmt(res.V) + " − " + fmt(res.el[0].V) + " = <strong>" + volts(res.el[1].V) + "</strong>.</li>");
      h.push("<li>Intensitat de cada branca: I₂ = " + fmt(res.el[1].V) + " / " + fmt(R[1]) + " = <strong>" + amperes(res.el[1].I) + "</strong>; I₃ = " + fmt(res.el[2].V) + " / " + fmt(R[2]) + " = <strong>" + amperes(res.el[2].I) + "</strong>. Sumen la total: " + amperes(res.el[1].I + res.el[2].I) + ".</li>");
    }
    h.push("<li>Potència total: P = V · I = " + fmt(res.V) + " · " + fmt(res.I) + " = <strong>" + watts(res.P) + "</strong>.</li>");
    return "<ol>" + h.join("") + "</ol>";
  }

  function taula(res) {
    var files = res.el.map(function (e, k) {
      var calenta = e.P > 0.25;
      return "<tr" + (calenta ? ' class="app-fila-error"' : "") + "><th scope=row>R" + SUB[k] + "</th><td>" + ohms(e.R) + "</td><td>" + volts(e.V) + "</td><td>" + amperes(e.I) + "</td><td>" + watts(e.P) + (calenta ? ' <span class="app-marca">més de ¼ W</span>' : "") + "</td></tr>";
    }).join("");
    return '<div class="app-taula-scroll" tabindex="0" role="region" aria-label="Taula de resultats per element (es pot desplaçar)"><table class="app-taula"><caption>Resultats per a cada resistència</caption><thead><tr><th scope=col>Element</th><th scope=col>R</th><th scope=col>V</th><th scope=col>I</th><th scope=col>P</th></tr></thead><tbody>' + files +
      "<tr class=\"app-fila-u\"><th scope=row>Total</th><td>" + ohms(res.RT) + "</td><td>" + volts(res.V) + "</td><td>" + amperes(res.I) + "</td><td>" + watts(res.P) + "</td></tr></tbody></table></div>";
  }

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Interfície ---------- */
  function inicia() {
    var arrel = document.getElementById("app-ohm");
    if (!arrel || arrel.dataset.iniciat) return;
    arrel.dataset.iniciat = "1";
    var q = function (s) { return arrel.querySelector(s); };
    var dib = q(".app-ohm__dibuix"), sort = q(".app-ohm__sortida"), btnAnim = q(".app-ohm__animacio");
    var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var animat = !reduit;

    function tipus() { return q("input[name=ohm-tipus]:checked").value; }
    function nres() { return tipus() === "mixt" ? 3 : +q("input[name=ohm-n]:checked").value; }

    function actualitzaCamps() {
      var t = tipus(), n = nres();
      q(".app-ohm__n").hidden = t === "mixt";
      q("#ohm-r3-camp").hidden = n < 3;
    }

    function calcula() {
      actualitzaCamps();
      var res;
      try {
        var V = llegeixNombre(q("#ohm-v").value, "la tensió", LIM.vMin, LIM.vMax, "V"), rs = [], k;
        for (k = 1; k <= nres(); k++) rs.push(llegeixNombre(q("#ohm-r" + k).value, "R" + SUB[k - 1], LIM.rMin, LIM.rMax, "Ω"));
        res = resol(tipus(), V, rs);
      } catch (err) {
        sort.innerHTML = '<p class="app-error" role="alert">' + esc(err.message) + "</p>";
        dib.innerHTML = "";
        return;
      }
      dib.innerHTML = dibuixa(res, animat);
      var calentes = res.el.filter(function (e) { return e.P > 0.25; }).length;
      sort.innerHTML = '<div class="app-resultats">' +
        '<div class="app-resultat"><span>Resistència equivalent</span><strong>' + ohms(res.RT) + "</strong></div>" +
        '<div class="app-resultat"><span>Intensitat total</span><strong>' + amperes(res.I) + "</strong></div>" +
        '<div class="app-resultat"><span>Potència total</span><strong>' + watts(res.P) + "</strong></div></div>" +
        taula(res) +
        (calentes ? '<p class="app-error">Atenció: ' + (calentes === 1 ? "una resistència dissipa" : calentes + " resistències dissipen") + " més de 0,25 W. Una resistència de ¼ W com les del taller s'escalfaria massa i es podria cremar.</p>" : "") +
        "<h3>Com es calcula</h3>" + passos(res);
    }

    arrel.addEventListener("input", calcula);
    arrel.addEventListener("change", calcula);
    arrel.querySelectorAll("[data-exemple]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-exemple").split("|"); // tipus|V|R1|R2|R3?
        q("input[name=ohm-tipus][value=" + p[0] + "]").checked = true;
        if (p[0] !== "mixt") q("input[name=ohm-n][value='" + (p.length - 2) + "']").checked = true;
        q("#ohm-v").value = p[1];
        for (var k = 1; k <= 3; k++) if (p[k + 1]) q("#ohm-r" + k).value = p[k + 1];
        calcula();
      });
    });
    function etiquetaAnim() {
      btnAnim.setAttribute("aria-pressed", animat ? "false" : "true");
      btnAnim.textContent = animat ? "Atura l'animació del corrent" : "Mostra l'animació del corrent";
    }
    btnAnim.addEventListener("click", function () { animat = !animat; etiquetaAnim(); calcula(); });
    etiquetaAnim();
    calcula();
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(inicia);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
