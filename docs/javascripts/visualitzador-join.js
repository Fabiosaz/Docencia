/* Visualitzador de JOIN · web de docència
   Mostra pas a pas resultats generats amb SQLite (eines/visualitzador_join.py).
   JavaScript estàtic, sense dependències ni dades personals. */
(function () {
  "use strict";

  var NOMS = {
    inner: "JOIN", left: "LEFT JOIN", right: "RIGHT JOIN",
    sense: "LEFT JOIN … IS NULL", creu: "CROSS JOIN"
  };
  var IDEES = {
    inner: "Només surten les files que tenen parella a totes dues taules.",
    left: "Surten totes les files de l'esquerra; les que no tenen parella, amb les columnes de la dreta a NULL.",
    right: "Surten totes les files de la dreta; les que no tenen parella, amb les columnes de l'esquerra a NULL.",
    sense: "Es fa un LEFT JOIN i el WHERE només deixa les files de l'esquerra que s'han quedat sense parella.",
    creu: "Sense condició ON: cada fila de l'esquerra es combina amb totes les de la dreta (producte cartesià)."
  };

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function cel(v) {
    return v === null ? '<td class="app-join__null">NULL</td>' : "<td>" + esc(v) + "</td>";
  }
  function plural(n, u, p) { return n + " " + (n === 1 ? u : p); }

  /* Diagrama de Venn petit: quines zones surten al resultat */
  function venn(tipus, e, d) {
    if (tipus === "creu") {
      var q = "";
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        q += '<line x1="40" y1="' + (25 + i * 25) + '" x2="140" y2="' + (25 + j * 25) + '" class="app-join__vl"/>';
      }
      return '<svg viewBox="0 0 180 110" role="img" aria-label="Cada fila de ' + esc(e) + " es combina amb totes les de " + esc(d) + '">' + q +
        [0, 1, 2].map(function (k) {
          return '<circle cx="40" cy="' + (25 + k * 25) + '" r="7" class="app-join__vp"/><circle cx="140" cy="' + (25 + k * 25) + '" r="7" class="app-join__vp"/>';
        }).join("") + '<text x="40" y="105" text-anchor="middle">' + esc(e) + '</text><text x="140" y="105" text-anchor="middle">' + esc(d) + "</text></svg>";
    }
    var esq = tipus === "left" || tipus === "sense", dre = tipus === "right", mig = tipus !== "sense";
    var desc = { inner: "només la part comuna", left: "tot " + e + ", amb la part comuna", right: "tot " + d + ", amb la part comuna", sense: "només la part de " + e + " sense parella" }[tipus];
    return '<svg viewBox="0 0 180 110" role="img" aria-label="Diagrama: surt ' + esc(desc) + '">' +
      '<defs><clipPath id="vj-c1"><circle cx="70" cy="50" r="40"/></clipPath><mask id="vj-m1"><rect width="180" height="110" fill="#fff"/><circle cx="110" cy="50" r="40" fill="#000"/></mask>' +
      '<mask id="vj-m2"><rect width="180" height="110" fill="#fff"/><circle cx="70" cy="50" r="40" fill="#000"/></mask></defs>' +
      (esq ? '<circle cx="70" cy="50" r="40" class="app-join__vz" mask="url(#vj-m1)"/>' : "") +
      (dre ? '<circle cx="110" cy="50" r="40" class="app-join__vz" mask="url(#vj-m2)"/>' : "") +
      (mig ? '<circle cx="110" cy="50" r="40" class="app-join__vz" clip-path="url(#vj-c1)"/>' : "") +
      '<circle cx="70" cy="50" r="40" class="app-join__vc"/><circle cx="110" cy="50" r="40" class="app-join__vc"/>' +
      '<text x="2" y="105" text-anchor="start">' + esc(e) + '</text><text x="178" y="105" text-anchor="end">' + esc(d) + "</text></svg>";
  }

  function inicia() {
    var arrel = document.getElementById("app-join");
    var DADES = window.VISUALITZADOR_JOIN;
    if (!arrel || arrel.dataset.iniciat || !DADES) return;
    arrel.dataset.iniciat = "1";

    var selParella = arrel.querySelector("#join-parella");
    var radios = arrel.querySelectorAll('input[name="join-tipus"]');
    var elSql = arrel.querySelector(".app-join__sql code");
    var elVenn = arrel.querySelector(".app-join__venn");
    var elIdea = arrel.querySelector(".app-join__idea");
    var tE = arrel.querySelector(".app-join__esq"), tD = arrel.querySelector(".app-join__dre");
    var tR = arrel.querySelector(".app-join__res");
    var elPas = arrel.querySelector(".app-join__pas"), elExp = arrel.querySelector(".app-join__explicacio");
    var elRecompte = arrel.querySelector(".app-join__recompte");
    var b = {};
    ["inici", "enrere", "endavant", "final"].forEach(function (k) { b[k] = arrel.querySelector("[data-acc=" + k + "]"); });

    var P, tipus, C, pas, nPassos, triada = null;

    DADES.parelles.forEach(function (p, i) {
      var o = document.createElement("option");
      o.value = i; o.textContent = p.esq.taula + " (" + p.esq.alias + ") i " + p.dre.taula + " (" + p.dre.alias + ")";
      selParella.appendChild(o);
    });

    function tipusTriat() {
      for (var i = 0; i < radios.length; i++) if (radios[i].checked) return radios[i].value;
      return "inner";
    }
    // Pas a pas: es recorre la taula de l'esquerra (o la de la dreta amb RIGHT JOIN)
    function guia() { return tipus === "right" ? "dre" : "esq"; }
    function idxGuia(o) { return tipus === "right" ? o[1] : o[0]; }

    function carrega() {
      P = DADES.parelles[+selParella.value];
      tipus = tipusTriat();
      C = P.consultes[tipus];
      nPassos = P[guia()].files.length;
      pas = nPassos + 1;   // es comença amb el resultat sencer
      triada = null;
      elSql.textContent = C.sql;
      elVenn.innerHTML = venn(tipus, P.esq.taula, P.dre.taula);
      elIdea.innerHTML = "<strong>" + esc(NOMS[tipus]) + ":</strong> " + esc(IDEES[tipus]) + " <em>" + esc(P.idea) + "</em>";
      tR.querySelector("thead").innerHTML = "<tr>" + P.cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr>";
      [[tE, P.esq], [tD, P.dre]].forEach(function (x) {
        x[0].querySelector("caption").textContent = x[1].taula + " " + x[1].alias + " · " + plural(x[1].files.length, "fila", "files");
        x[0].querySelector("thead").innerHTML = '<tr><th scope="col"><span class="app-trac__sr">Marca</span></th>' +
          x[1].cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr>";
      });
      dibuixa();
    }

    function filesFonts(costat, actual, parelles, origens) {
      var t = P[costat];
      return t.files.map(function (f, i) {
        var cls = "", marca = "";
        if (i === actual) { cls = "app-fila-actual"; marca = "▶"; }
        else if (parelles.indexOf(i) >= 0) { cls = "app-join__parella"; marca = "="; }
        if (origens.indexOf(i) >= 0) { cls += " app-join__origen"; marca = marca || "●"; }
        return '<tr class="' + cls + '"><td class="app-join__marca" aria-hidden="true">' + marca + "</td>" + f.map(cel).join("") + "</tr>";
      }).join("");
    }

    function dibuixa() {
      var g = guia(), altre = g === "esq" ? "dre" : "esq";
      var final = pas > nPassos, actual = final || pas === 0 ? -1 : pas - 1;
      var visibles = [], nous = [];
      C.orig.forEach(function (o, k) {
        var ig = idxGuia(o);
        // Files sense parella a la taula guia del RIGHT JOIN (o_guia null) no existeixen: la guia sempre hi és
        if (final || (ig !== null && ig <= actual)) visibles.push(k);
        if (!final && ig === actual) nous.push(k);
      });
      var parelles = [];
      if (actual >= 0) parelles = tipus === "creu" ? P[altre].files.map(function (_, j) { return j; }) : (g === "esq" ? P.coincE : P.coincD)[actual];
      var origE = [], origD = [];
      if (triada !== null && C.orig[triada]) {
        if (C.orig[triada][0] !== null) origE.push(C.orig[triada][0]);
        if (C.orig[triada][1] !== null) origD.push(C.orig[triada][1]);
      }
      tE.querySelector("tbody").innerHTML = filesFonts("esq", g === "esq" ? actual : -1, g === "dre" ? parelles : [], origE);
      tD.querySelector("tbody").innerHTML = filesFonts("dre", g === "dre" ? actual : -1, g === "esq" ? parelles : [], origD);
      tR.querySelector("tbody").innerHTML = visibles.length ? visibles.map(function (k) {
        var cls = (nous.indexOf(k) >= 0 ? "app-fila-u " : "") + (k === triada ? "app-join__triada" : "");
        return '<tr class="' + cls + '" data-k="' + k + '" tabindex="0" aria-label="Fila ' + (k + 1) + ' del resultat: mostra d\'on surt">' + C.files[k].map(cel).join("") + "</tr>";
      }).join("") : '<tr><td colspan="' + P.cols.length + '" class="app-join__buit">(cap fila)</td></tr>';
      elRecompte.textContent = final ? "· " + plural(visibles.length, "fila", "files") :
        "· de moment, " + visibles.length + " de " + plural(C.files.length, "fila", "files");

      elPas.textContent = final ? "Resultat final" : pas === 0 ? "Abans de començar" : "Pas " + pas + " de " + nPassos;
      elExp.innerHTML = explica(final, actual, parelles, nous.length);
      b.inici.disabled = b.enrere.disabled = pas === 0;
      b.endavant.disabled = b.final.disabled = final;
    }

    function descFila(costat, i) {
      var t = P[costat];
      return "la fila " + (i + 1) + " de <code>" + esc(t.taula) + "</code> (" + t.cols.map(function (c, k) {
        return esc(c) + " = " + (t.files[i][k] === null ? "NULL" : esc(t.files[i][k]));
      }).join(", ") + ")";
    }

    function explica(final, actual, parelles, nNous) {
      var g = guia(), altre = g === "esq" ? "dre" : "esq";
      var tg = P[g], ta = P[altre];
      if (final) {
        var t = "La consulta torna <strong>" + plural(C.files.length, "fila", "files") + "</strong>. ";
        if (tipus === "creu") t += P.esq.files.length + " × " + P.dre.files.length + " = " + C.files.length + ": totes les combinacions, la majoria sense sentit. ";
        t += "Toca una fila del resultat per veure de quines files surt, o prem <strong>Inici</strong> per fer-ho pas a pas.";
        if (tipus === "sense" && C.files.length === 0) t = "La consulta no torna <strong>cap fila</strong>: totes les files de <code>" + esc(P.esq.taula) + "</code> tenen parella. Prova-ho amb <strong>RIGHT JOIN</strong> per veure quina fila de <code>" + esc(P.dre.taula) + "</code> no en té.";
        return t;
      }
      if (actual < 0) {
        return "Es recorrerà <code>" + esc(tg.taula) + "</code> fila a fila" +
          (tipus === "creu" ? " i cada fila es combinarà amb totes les de <code>" + esc(ta.taula) + "</code>." :
            " i, per a cada fila, es buscaran a <code>" + esc(ta.taula) + "</code> les files que compleixen la condició <code>ON</code>.") +
          " (SQLite pot recórrer les taules en un altre ordre: el resultat és el mateix.)";
      }
      var kg = tg.cols.indexOf(P.clau[g === "esq" ? 0 : 1]), clauNom = P.clau[g === "esq" ? 0 : 1];
      var val = kg >= 0 ? tg.files[actual][kg] : undefined;
      var t2 = "Es mira " + descFila(g, actual) + ". ";
      if (tipus === "creu") return t2 + "Es combina amb les " + ta.files.length + " files de <code>" + esc(ta.taula) + "</code>: s'afegeixen <strong>" + nNous + "</strong> files.";
      if (val === null) t2 += "<code>" + esc(clauNom) + "</code> és NULL, i NULL no és igual a res (ni tan sols a NULL): <strong>cap parella</strong>. ";
      else t2 += "Busca a <code>" + esc(ta.taula) + "</code> les files amb <code>" + esc(P.clau[g === "esq" ? 1 : 0]) + " = " + esc(val) + "</code>: <strong>" + plural(parelles.length, "parella", "parelles") + "</strong>. ";
      if (parelles.length) {
        if (tipus === "sense") return t2 + "Té parella, així que el <code>WHERE … IS NULL</code> la descarta: <strong>no s'afegeix res</strong>.";
        return t2 + "S'afegeix" + (nNous === 1 ? " 1 fila" : "en " + nNous + " files") + " al resultat" + (nNous > 1 ? ", una per parella (les dades de <code>" + esc(tg.taula) + "</code> es repeteixen)." : ".");
      }
      if (tipus === "inner") return t2 + "Amb <code>JOIN</code>, una fila sense parella <strong>no surt</strong> al resultat.";
      return t2 + "Surt igualment, amb les columnes de <code>" + esc(ta.taula) + "</code> a <strong>NULL</strong>" + (tipus === "sense" ? ", i com que la clau de la dreta és NULL, passa el <code>WHERE</code>." : ".");
    }

    function mou(nou) { pas = Math.max(0, Math.min(nPassos + 1, nou)); triada = null; dibuixa(); }
    b.inici.addEventListener("click", function () { mou(0); });
    b.enrere.addEventListener("click", function () { mou(pas - 1); });
    b.endavant.addEventListener("click", function () { mou(pas + 1); });
    b.final.addEventListener("click", function () { mou(nPassos + 1); });

    function tria(ev) {
      var tr = ev.target.closest("tr[data-k]");
      if (!tr) return;
      if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
      if (ev.type === "keydown") ev.preventDefault();
      var k = +tr.dataset.k;
      triada = triada === k ? null : k;
      dibuixa();
      var nou = tR.querySelector('tr[data-k="' + k + '"]');
      if (nou) nou.focus();
      if (triada !== null) {
        var o = C.orig[k];
        var parts = [o[0] !== null ? descFila("esq", o[0]) : null, o[1] !== null ? descFila("dre", o[1]) : null].filter(Boolean);
        var buida = o[0] === null ? P.esq.taula : o[1] === null ? P.dre.taula : null;
        elExp.innerHTML = "La fila " + (k + 1) + " del resultat surt de " + parts.join(" i de ") +
          (buida ? ". No té parella a <code>" + esc(buida) + "</code>: aquelles columnes surten a NULL" : "") +
          ". " + (parts.length > 1 ? "Les dues files queden marcades" : "La fila queda marcada") + " amb ●.";
      }
    }
    tR.addEventListener("click", tria);
    tR.addEventListener("keydown", tria);
    selParella.addEventListener("change", carrega);
    for (var i = 0; i < radios.length; i++) radios[i].addEventListener("change", carrega);
    carrega();
  }

  if (window.document$ && window.document$.subscribe) window.document$.subscribe(inicia);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
