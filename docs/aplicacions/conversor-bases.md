---
description: Conversor entre decimal, binari i hexadecimal que mostra els passos, per a Tecnologia de 4t d'ESO.
---

# Conversor de bases pas a pas

Escriu un nombre en decimal, en binari o en hexadecimal i l'aplicació el passa a les altres bases **mostrant-ne els passos**, tal com s'explica a l'[apartat 4.2 de la unitat d'electrònica digital](../tecnologia/u4-electronica-digital.md#42-els-sistemes-de-numeracio). Fes primer la conversió a mà i fes servir l'aplicació per comprovar-la.

<div class="app-meta" markdown>
:material-cog: **Tecnologia · 4t ESO** · :material-language-python: **PTD I** · :material-clock-outline: 5-10 minuts · :material-shield-check-outline: No es guarda cap dada
</div>

<div class="app" id="app-bases">
  <fieldset class="app-opcions">
    <legend>El nombre que escric és en…</legend>
    <label><input type="radio" name="base" value="10" checked> Decimal (base 10)</label>
    <label><input type="radio" name="base" value="2"> Binari (base 2)</label>
    <label><input type="radio" name="base" value="16"> Hexadecimal (base 16)</label>
  </fieldset>
  <label class="app-camp" for="app-bases-n">Nombre <span>(de 0 a 65 535)</span></label>
  <input id="app-bases-n" class="app-entrada" type="text" value="25" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text">
  <div class="app-botons app-botons--exemples" role="group" aria-label="Exemples">
    <span>Exemples:</span>
    <button type="button" data-exemple="10|25">25</button>
    <button type="button" data-exemple="2|101101">101101₂</button>
    <button type="button" data-exemple="16|C8">C8₁₆</button>
    <button type="button" data-exemple="16|FF">FF₁₆</button>
  </div>
  <div class="app-bases__sortida" aria-live="polite"></div>
</div>

!!! example "Prova-ho"
    1. Passa 100 a binari a mà i comprova-ho amb l'aplicació.
    2. Un color web és `#FF8000`. Quant val en decimal cada component (vermell `FF`, verd `80`, blau `00`)?
    3. Quin és el nombre més gran que pots escriure amb 8 bits? I amb 16?

    ??? success "Solució"
        1. 100 = **1100100₂** (residus 0, 0, 1, 0, 0, 1, 1 llegits de baix a dalt).
        2. FF₁₆ = **255**, 80₁₆ = **128** i 00₁₆ = **0**: és un taronja amb el vermell al màxim i el verd a la meitat.
        3. Amb 8 bits, 11111111₂ = **255**; amb 16 bits, FFFF₁₆ = **65 535**.

---

!!! quote "Fonts i llicència"
    Aplicació elaborada per a aquesta web (codi i textos propis), amb JavaScript sense biblioteques externes i sense recollida de dades. Els passos segueixen el mètode de l'[apartat 4.2](../tecnologia/u4-electronica-digital.md#42-els-sistemes-de-numeracio) (divisions successives i pesos de posició). Resultats comprovats amb proves automàtiques. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
