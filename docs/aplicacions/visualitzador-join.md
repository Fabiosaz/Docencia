---
description: Visualitzador de JOIN d'SQL pas a pas (JOIN, LEFT JOIN, RIGHT JOIN, CROSS JOIN) amb les taules de la base de dades institut, per a PTD II (unitat 6).
---

# Visualitzador de JOIN

Tria dues taules de la base de dades `institut` de la [unitat 6](../ptd2/u6-sql-taules.md#615-consultar-dades-relacionades-join) i un tipus de `JOIN`. Veuràs la consulta, les dues taules d'origen i el resultat. Amb els botons pots seguir la consulta **fila a fila**: quina fila es mira, quines parelles té a l'altra taula i què s'afegeix al resultat.

<div class="app-meta" markdown>
:material-database-search-outline: **PTD II · 2n Batxillerat · U6** · :material-clock-outline: 10-15 minuts · :material-shield-check-outline: No es guarda cap dada
</div>

!!! tip "Com treure'n profit"
    Abans de mirar el resultat, digues **quantes files** tindrà. Després prem **Inici** i avança: a cada pas, endevina quantes files s'afegiran abans de prémer **Endavant**.

<script src="../../javascripts/visualitzador-join-dades.js"></script>

<div class="app app-join" id="app-join">
  <div class="app-join__tria">
    <div><label class="app-camp" for="join-parella">Taules</label>
    <select id="join-parella" class="app-entrada"></select></div>
  </div>
  <fieldset class="app-opcions">
    <legend>Tipus de combinació</legend>
    <label><input type="radio" name="join-tipus" value="inner" checked> JOIN</label>
    <label><input type="radio" name="join-tipus" value="left"> LEFT JOIN</label>
    <label><input type="radio" name="join-tipus" value="right"> RIGHT JOIN</label>
    <label><input type="radio" name="join-tipus" value="sense"> Sense parella</label>
    <label><input type="radio" name="join-tipus" value="creu"> Sense ON</label>
  </fieldset>
  <div class="app-join__cap">
    <pre class="app-join__sql" tabindex="0" aria-label="Consulta SQL"><code></code></pre>
    <div class="app-join__venn"></div>
  </div>
  <p class="app-join__idea"></p>
  <div class="app-join__fonts">
    <div class="app-taula-scroll" tabindex="0" role="region" aria-label="Taula de l'esquerra (es pot desplaçar)">
      <table class="app-taula app-join__esq"><caption></caption><thead></thead><tbody></tbody></table>
    </div>
    <div class="app-taula-scroll" tabindex="0" role="region" aria-label="Taula de la dreta (es pot desplaçar)">
      <table class="app-taula app-join__dre"><caption></caption><thead></thead><tbody></tbody></table>
    </div>
  </div>
  <p class="app-join__llegenda"><span aria-hidden="true">▶</span> fila que es mira · <span aria-hidden="true">=</span> parella que compleix <code>ON</code> · <span aria-hidden="true">●</span> origen de la fila triada del resultat</p>
  <div class="app-botons app-trac__control" role="group" aria-label="Control pas a pas">
    <button type="button" data-acc="inici">⏮ Inici</button>
    <button type="button" data-acc="enrere">◀ Enrere</button>
    <button type="button" data-acc="endavant">Endavant ▶</button>
    <button type="button" data-acc="final">Final ⏭</button>
  </div>
  <p class="app-trac__pas app-join__pas"></p>
  <p class="app-trac__explicacio app-join__explicacio" aria-live="polite"></p>
  <h3>Resultat <span class="app-join__recompte"></span></h3>
  <div class="app-taula-scroll app-join__res-scroll" tabindex="0" role="region" aria-label="Resultat de la consulta (es pot desplaçar)">
    <table class="app-taula app-join__res"><thead></thead><tbody></tbody></table>
  </div>
</div>

Les taules mostren només algunes columnes, perquè càpiguen a la pantalla; les dades són les de `institut_sqlite.sql`. **Sense parella** és el `LEFT JOIN` amb `WHERE … IS NULL` de l'apartat 6.15.2, i **Sense ON** és el producte cartesià de l'avís de l'apartat 6.15.1, escrit amb `CROSS JOIN`. Sense `ORDER BY`, l'ordre de les files del resultat el decideix el gestor de bases de dades: a MySQL pot sortir diferent, però les files són les mateixes.

!!! example "Prova-ho"
    1. Amb *alumnes i grups*, quantes files torna el `JOIN`? I el `LEFT JOIN`? Quina fila fa la diferència i per què?
    2. Amb *professors i assignatures*, el `LEFT JOIN` torna les mateixes files que el `JOIN`. Per què? Què canvia amb el `RIGHT JOIN`? Escriu una consulta amb `LEFT JOIN` que doni les mateixes files que aquest `RIGHT JOIN`.
    3. Amb *alumnes i notes*, quantes vegades surt l'Aina al resultat del `JOIN`? Quantes files té la consulta sense `ON`, i d'on surt aquest nombre?

    ??? success "Solució"
        1. El `JOIN` torna **9** files i el `LEFT JOIN`, **10**. La diferència és el Joan: el seu `grup_id` és `NULL`, i `NULL` no és igual a cap `grup_id`. El `JOIN` el deixa fora; el `LEFT JOIN` el mostra amb les columnes de `grups` a `NULL`.
        2. Perquè **tots els professors** fan alguna assignatura: cap fila de l'esquerra es queda sense parella. El `RIGHT JOIN` torna **5** files: hi afegeix *Tecnologia*, que no té professor, amb les columnes de `professors` a `NULL`. La mateixa consulta amb `LEFT JOIN` només canvia l'ordre de les taules:
            ```sql
            SELECT p.nom, p.professor_id, s.professor_id, s.nom
            FROM assignatures s
            LEFT JOIN professors p ON p.professor_id = s.professor_id;
            ```
        3. L'Aina surt **3** vegades, una per cada nota que té. Sense `ON` surten **170** files: 10 alumnes × 17 notes.

---

!!! quote "Fonts i llicència"
    Aplicació elaborada per a aquesta web (codi i textos propis), amb JavaScript sense biblioteques externes i sense recollida de dades. Les taules i les dades són les de la base de dades d'exemple `institut` de la [unitat 6 de PTD II](../ptd2/u6-sql-taules.md) (dades inventades). Els resultats no s'han escrit a mà: s'han obtingut **executant cada consulta amb SQLite** sobre `institut_sqlite.sql`, amb l'script `eines/visualitzador_join.py` del repositori, que també registra de quines files surt cada fila del resultat. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
