---
description: Traçador de bucles de Python pas a pas, amb la línia que s'executa, les variables, la sortida i la taula de traça, per a PTD I (unitat 5).
---

# Traçador de bucles

Tria un programa de la [unitat 5](../ptd1/u5-iteratives.md) i executa'l **línia a línia**. A cada pas veuràs quina línia s'executarà, quins valors tenen les variables, què ha sortit per pantalla i la **taula de traça** que es va omplint, la mateixa que fas a mà als exercicis de «segueix el bucle».

<div class="app-meta" markdown>
:material-language-python: **PTD I · 1r Batxillerat · U5** · :material-clock-outline: 10-15 minuts · :material-shield-check-outline: No es guarda cap dada
</div>

!!! tip "Com treure'n profit"
    Abans de prémer **Endavant**, digues què farà la línia marcada i quin valor tindran les variables després. Després comprova-ho. Si encertes tres o quatre passos seguits, salta al **Final** i mira si havies endevinat la sortida.

<script src="../../javascripts/tracador-bucles-dades.js"></script>

<div class="app app-trac" id="app-tracador">
  <div class="app-trac__tria">
    <div><label class="app-camp" for="trac-programa">Programa</label>
    <select id="trac-programa" class="app-entrada"></select></div>
    <div class="app-trac__params"></div>
  </div>
  <p class="app-trac__idea"></p>
  <div class="app-trac__graella">
    <div>
      <h3 id="trac-codi-titol">Codi</h3>
      <ol class="app-trac__codi" aria-labelledby="trac-codi-titol" tabindex="0"></ol>
      <div class="app-botons app-trac__control" role="group" aria-label="Control de l'execució">
        <button type="button" data-acc="inici">⏮ Inici</button>
        <button type="button" data-acc="enrere">◀ Enrere</button>
        <button type="button" data-acc="endavant">Endavant ▶</button>
        <button type="button" data-acc="final">Final ⏭</button>
      </div>
      <p class="app-trac__pas"></p>
      <p class="app-trac__explicacio" aria-live="polite"></p>
    </div>
    <div>
      <h3>Variables</h3>
      <div class="app-trac__vars" role="list" aria-label="Variables abans d'executar la línia marcada"></div>
      <h3 id="trac-sortida-titol">Sortida</h3>
      <pre class="app-trac__sortida" aria-labelledby="trac-sortida-titol" tabindex="0"></pre>
    </div>
  </div>
  <h3>Taula de traça</h3>
  <p class="app-trac__nota" id="trac-taula-nota">Valors de les variables abans d'executar cada línia.</p>
  <div class="app-taula-scroll app-trac__taula-scroll" tabindex="0" role="region" aria-label="Taula de traça (es pot desplaçar)">
    <table class="app-taula app-trac__taula" aria-describedby="trac-taula-nota"></table>
  </div>
</div>

La línia marcada és la que **s'executarà ara**: les variables i la sortida mostren com estan *abans* d'executar-la. Un guió (—) vol dir que la variable encara no existeix. En lloc de `input()`, els valors d'entrada es trien amb els desplegables.

!!! example "Prova-ho"
    1. Al programa *Comptador amb while*, tria `limit = 0`. Quantes vegades es comprova la condició? Quantes vegades s'executa el `print(comptador)`?
    2. Al programa *for amb range()*, tria `range(5, 2)`. Per què no surt cap nombre?
    3. Al programa *Bucles niats*, amb 3 files i 3 columnes, quantes vegades s'executa la línia `print(fila * columna, end=" ")`? I la capçalera del bucle interior?

    ??? success "Solució"
        1. La condició `comptador < limit` es comprova **una vegada** (0 < 0 és `False`) i el `print(comptador)` no s'executa **cap vegada**: el `while` comprova abans d'entrar.
        2. Sense pas, `range()` compta cap amunt; de 5 a 2 no hi ha cap valor. Per anar cap enrere cal un pas negatiu, `range(5, 2, -1)`.
        3. El `print` de dins s'executa **9 vegades** (3 × 3). La capçalera del bucle interior s'executa **12 vegades**: 3 vegades que dona un valor més 1 vegada que comprova que ja no en queden, per cada una de les 3 files.

---

!!! quote "Fonts i llicència"
    Aplicació elaborada per a aquesta web (codi i textos propis), amb JavaScript sense biblioteques externes i sense recollida de dades. Els programes són exemples i exercicis de la [unitat 5 de PTD I](../ptd1/u5-iteratives.md). Les traces no s'han escrit a mà: s'han obtingut **executant cada programa amb Python** i registrant cada línia (`sys.settrace`), amb l'script `eines/tracador_bucles.py` del repositori. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
