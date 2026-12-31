/* Laboratori de contrasenyes · web de docència
   JavaScript estàtic, sense dependències. La contrasenya NO surt mai del navegador:
   no s'envia, no es guarda (ni a localStorage) i no es consulta cap servei extern. */
(function () {
  "use strict";

  // Exercici 5.2 de la unitat 5 de Digitalització (deu de les més habituals)
  var HABITUALS = ["123456", "contrasenya", "123456789", "qwerty", "111111", "123123", "abc123", "datanaixement", "12345678", "admin"];
  // Exemples publicats en aquesta web: segurs com a model, però ja no són secrets
  var PUBLICADES = ["EmcBm2gal8dv!", "T4ul4-Verda;Pluja7"];
  var FILES_TECLAT = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890"];

  var GRUPS = [
    { id: "min", nom: "minúscules", n: 26, prova: function (c) { return /\p{Ll}/u.test(c); } },
    { id: "maj", nom: "majúscules", n: 26, prova: function (c) { return /\p{Lu}/u.test(c); } },
    { id: "xif", nom: "xifres", n: 10, prova: function (c) { return /[0-9]/.test(c); } },
    { id: "sim", nom: "símbols i espais", n: 33, prova: null }
  ];
  var NIVELLS = ["Molt feble", "Feble", "Acceptable", "Robusta"];

  function caracters(t) { return Array.from(t); }

  function tipus(t) {
    var r = { min: false, maj: false, xif: false, sim: false };
    caracters(t).forEach(function (c) {
      var g = GRUPS.slice(0, 3).filter(function (g) { return g.prova(c); })[0];
      r[g ? g.id : "sim"] = true;
    });
    return r;
  }

  function possibilitats(tp) {
    return GRUPS.reduce(function (s, g) { return s + (tp[g.id] ? g.n : 0); }, 0);
  }

  // Combinacions = possibilitats ^ longitud (com al repàs 5.10), amb BigInt
  function combinacions(t) {
    var p = possibilitats(tipus(t)), l = caracters(t).length;
    if (!l) return 0n;
    return BigInt(p) ** BigInt(l);
  }

  function patrons(t) {
    var ts = [], baixa = t.toLowerCase(), i, j, c = caracters(t);
    if (/(.)\1\1/u.test(t)) ts.push("Té el mateix caràcter tres o més vegades seguides.");
    for (i = 0; i + 2 < c.length; i++) {
      var a = c[i].charCodeAt(0), b = c[i + 1].charCodeAt(0), d = c[i + 2].charCodeAt(0);
      var alfanum = /[a-z0-9]/i.test(c[i]) && /[a-z0-9]/i.test(c[i + 1]) && /[a-z0-9]/i.test(c[i + 2]);
      if (alfanum && c[i].length === 1 && ((b - a === 1 && d - b === 1) || (b - a === -1 && d - b === -1))) {
        ts.push("Té una seqüència seguida («" + c.slice(i, i + 3).join("") + "…»)."); break;
      }
    }
    for (i = 0; i < FILES_TECLAT.length; i++) {
      for (j = 0; j + 4 <= FILES_TECLAT[i].length; j++) {
        if (baixa.indexOf(FILES_TECLAT[i].slice(j, j + 4)) >= 0 && i < 3) {
          ts.push("Té tecles seguides del teclat («" + FILES_TECLAT[i].slice(j, j + 4) + "»)."); i = 99; break;
        }
      }
    }
    if (/(19[0-9]{2}|20[0-2][0-9])/.test(t)) ts.push("Conté un nombre que sembla un any (una data de naixement s'endevina fàcilment).");
    return ts;
  }

  function analitza(t) {
    var c = caracters(t), l = c.length, tp = tipus(t);
    var nTipus = ["min", "maj", "xif", "sim"].filter(function (k) { return tp[k]; }).length;
    var avisos = [], nivell;
    var habitual = HABITUALS.indexOf(t.toLowerCase()) >= 0;
    var publicada = PUBLICADES.indexOf(t) >= 0;
    if (!l) return null;
    if (l >= 16 && nTipus >= 2) nivell = 3;
    else if (l >= 12 && nTipus >= 3) nivell = 3;
    else if (l >= 12 && nTipus >= 2) nivell = 2;
    else if (l >= 8 && nTipus >= 3) nivell = 2;
    else nivell = 1;
    if (l < 8) avisos.push("És curta: té menys de 8 caràcters.");
    if (nTipus === 1) avisos.push("Només fa servir un tipus de caràcter (" + GRUPS.filter(function (g) { return tp[g.id]; })[0].nom + ").");
    if (!tp.xif && !tp.sim && l < 12) avisos.push("Només té lletres: si és una paraula o un nom, pot estar a les llistes que es proven primer.");
    var p = patrons(t);
    if (p.length) { avisos = avisos.concat(p); nivell = Math.min(nivell, 1); }
    if (l < 6 || (nTipus === 1 && tp.xif && l < 8)) nivell = 0;
    if (habitual) { avisos.unshift("És una de les contrasenyes més habituals (exercici 5.2 de la unitat): és de les primeres que es proven."); nivell = 0; }
    return {
      longitud: l, tipus: tp, nTipus: nTipus, possibilitats: possibilitats(tp),
      combinacions: combinacions(t), nivell: nivell, nom: NIVELLS[nivell],
      avisos: avisos, publicada: publicada
    };
  }

  // Truc de la unitat: primera lletra de cada paraula, conservant els nombres i els signes
  function deFrase(frase) {
    return String(frase).trim().split(/\s+|(?<=['’-])/).filter(Boolean).map(function (paraula) {
      var c = caracters(paraula), primera = /\p{L}/u.test(c[0]) ? c[0] : "";
      return primera + c.filter(function (x) { return !/\p{L}/u.test(x); }).join("");
    }).join("");
  }

  function temps(segons) {
    var u = [["any", "anys", 31557600], ["dia", "dies", 86400], ["hora", "hores", 3600], ["minut", "minuts", 60], ["segon", "segons", 1]];
    if (segons < 1) return "menys d'un segon";
    for (var i = 0; i < u.length; i++) {
      if (segons >= u[i][2]) {
        var v = segons / u[i][2];
        if (i === 0 && v >= 1e6) return "uns " + cientific(v) + " anys";
        v = v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
        return (v === 1 ? "1 " + u[i][0] : v.toLocaleString("ca-ES") + " " + u[i][1]);
      }
    }
  }

  function cientific(x) {
    var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e);
    return (Math.round(m * 10) / 10).toLocaleString("ca-ES") + " × 10" + String(e).split("").map(function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d] || (d === "-" ? "⁻" : d); }).join("");
  }

  function formatGran(b) {
    var s = b.toString();
    if (s.length <= 18) return s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return "≈ " + cientific(Number(b));
  }

  var API = { analitza: analitza, deFrase: deFrase, combinacions: combinacions, formatGran: formatGran, temps: temps, patrons: patrons };
  if (typeof module !== "undefined" && module.exports) { module.exports = API; return; }

  /* ---------- Interfície ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function inicia() {
    var arrel = document.getElementById("app-contra");
    if (!arrel || arrel.dataset.iniciat) return;
    arrel.dataset.iniciat = "1";
    var entrada = arrel.querySelector("#app-contra-t"), mostra = arrel.querySelector(".app-contra__mostra");
    var veredicte = arrel.querySelector(".app-contra__veredicte"), detall = arrel.querySelector(".app-contra__detall");
    var velocitat = arrel.querySelector("#app-contra-v");
    var frase = arrel.querySelector("#app-contra-f"), fraseSort = arrel.querySelector(".app-contra__frase-sortida");

    function pinta() {
      var t = entrada.value, a = analitza(t);
      if (!a) {
        veredicte.innerHTML = "<p>Escriu una contrasenya inventada per veure'n l'anàlisi.</p>";
        detall.innerHTML = ""; return;
      }
      var v = Number(velocitat.value);
      var segons = Number(a.combinacions) / v;
      veredicte.innerHTML =
        '<div class="app-contra__barra" data-nivell="' + a.nivell + '" aria-hidden="true"><span></span><span></span><span></span><span></span></div>' +
        '<p class="app-contra__nivell">Nivell: <strong>' + a.nom + "</strong> (" + (a.nivell + 1) + " de 4)</p>";
      var tipusHtml = [["min", "Minúscules", 26], ["maj", "Majúscules", 26], ["xif", "Xifres", 10], ["sim", "Símbols i espais", 33]].map(function (g) {
        return '<li class="' + (a.tipus[g[0]] ? "app-contra__si" : "app-contra__no") + '">' + (a.tipus[g[0]] ? "✔ " : "✘ ") + g[1] + " <span>(" + g[2] + ")</span></li>";
      }).join("");
      detall.innerHTML =
        (a.publicada ? '<p class="app-error"><strong>Aquest exemple ja és públic</strong> (surt a la unitat 5): és un bon model, però no el facis servir mai.</p>' : "") +
        '<div class="app-resultats">' +
        '<div class="app-resultat"><span>Longitud</span><strong>' + a.longitud + " caràcters</strong></div>" +
        '<div class="app-resultat"><span>Possibilitats per lloc</span><strong>' + a.possibilitats + "</strong></div>" +
        '<div class="app-resultat"><span>Combinacions</span><strong>' + a.possibilitats + "<sup>" + a.longitud + "</sup> = " + formatGran(a.combinacions) + "</strong></div>" +
        '<div class="app-resultat"><span>Temps per provar-les totes</span><strong>' + temps(segons) + "</strong></div>" +
        "</div>" +
        '<h3>Tipus de caràcters</h3><ul class="app-contra__tipus">' + tipusHtml + "</ul>" +
        (a.avisos.length ? "<h3>Punts febles</h3><ul>" + a.avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"
          : "<h3>Punts febles</h3><p>No s'hi detecta cap dels patrons que comprova l'aplicació. Recorda: ha de ser <strong>secreta</strong> i <strong>diferent per a cada compte</strong>.</p>") +
        '<p class="app-contra__nota">Les combinacions són el <strong>màxim</strong>: si la contrasenya és una paraula, un nom o segueix un patró, un atacant la troba molt abans, perquè prova primer les més probables.</p>';
    }

    function pintaFrase() {
      var r = deFrase(frase.value);
      fraseSort.innerHTML = r ? 'Contrasenya: <code>' + esc(r) + "</code> (" + caracters(r).length + ' caràcters) <button type="button" class="app-contra__usa">Analitza-la</button>' : "";
      var b = fraseSort.querySelector("button");
      if (b) b.addEventListener("click", function () { entrada.value = r; pinta(); entrada.focus(); });
    }

    entrada.addEventListener("input", pinta);
    velocitat.addEventListener("change", pinta);
    frase.addEventListener("input", pintaFrase);
    mostra.addEventListener("click", function () {
      var visible = entrada.type === "text";
      entrada.type = visible ? "password" : "text";
      mostra.setAttribute("aria-pressed", String(!visible));
      mostra.textContent = visible ? "Mostra-la" : "Amaga-la";
    });
    arrel.querySelectorAll("[data-exemple]").forEach(function (b) {
      b.addEventListener("click", function () { entrada.value = b.dataset.exemple; pinta(); });
    });
    pinta(); pintaFrase();
  }

  if (typeof document$ !== "undefined") document$.subscribe(inicia);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
