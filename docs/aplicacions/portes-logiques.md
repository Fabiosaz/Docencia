---
description: Simulador de portes lògiques i generador de taules de veritat per a Tecnologia de 4t d'ESO.
---

# Laboratori de portes lògiques

Practica la [unitat 4 d'electrònica digital](../tecnologia/u4-electronica-digital.md) de Tecnologia sense muntar cap circuit: activa les entrades d'una porta i mira què passa a la sortida, o escriu una expressió de Boole i obtén-ne la taula de veritat. També et diu si una simplificació que has fet és correcta.

<div class="app-meta" markdown>
:material-cog: **Tecnologia · 4t ESO** · :material-clock-outline: 10-15 minuts · :material-shield-check-outline: No es guarda cap dada
</div>

## 1. Explora una porta

Tria una porta i prem les entrades **A** i **B** per canviar-les entre 0 i 1. La fila de la taula que correspon a la combinació actual queda marcada.

<div class="app" id="app-porta">
  <fieldset class="app-opcions">
    <legend>Porta</legend>
    <label><input type="radio" name="porta" value="NOT"> NOT</label>
    <label><input type="radio" name="porta" value="AND" checked> AND</label>
    <label><input type="radio" name="porta" value="OR"> OR</label>
    <label><input type="radio" name="porta" value="NAND"> NAND</label>
    <label><input type="radio" name="porta" value="NOR"> NOR</label>
    <label><input type="radio" name="porta" value="XOR"> XOR</label>
  </fieldset>
  <div class="app-porta">
    <div class="app-porta__entrades">
      <button type="button" class="app-interruptor" data-entrada="a" aria-pressed="false">Entrada A = <strong>0</strong></button>
      <button type="button" class="app-interruptor" data-entrada="b" aria-pressed="false">Entrada B = <strong>0</strong></button>
    </div>
    <div class="app-porta__dibuix"></div>
    <div class="app-led" aria-live="polite"><span class="app-led__bombeta" aria-hidden="true"></span><span class="app-led__text">S = 0</span></div>
  </div>
  <p class="app-porta__info"><strong class="app-porta__expr"></strong> · <span class="app-porta__regla"></span></p>
  <table class="app-taula app-porta__taula"></table>
</div>

!!! example "Prova-ho"
    1. Amb quina porta el LED està encès en **tres** de les quatre combinacions?
    2. Quina porta dona exactament el contrari que la OR?
    3. Quina porta s'encén només quan A i B són **diferents**?

    ??? success "Solució"
        1. La **OR** (només s'apaga amb A = 0 i B = 0) i la **NAND** (només s'apaga amb A = 1 i B = 1).
        2. La **NOR**: és una OR negada.
        3. La **XOR** (o exclusiva).

## 2. Taula de veritat d'una expressió

Escriu una expressió amb les variables **A, B, C i D**. Pots fer servir els botons o el teclat:

| Operació | Com s'escriu | Exemple |
| --- | --- | --- |
| NOT (negació) | `'` darrere la variable o el parèntesi, o `!` davant | `A'` = Ā · `(A+B)'` = (A + B)‾ |
| AND (producte) | `·`, `*` o res | `A·B` = `AB` |
| OR (suma) | `+` | `A+B` |
| XOR | `⊕` o `^` | `A^B` |

Si escrius també una **simplificació** al segon quadre, l'aplicació compara totes dues expressions fila per fila.

<div class="app" id="app-expressio">
  <label class="app-camp" for="app-expr">Expressió <span>(S =)</span></label>
  <input id="app-expr" class="app-entrada" type="text" value="A·B + C'" autocomplete="off" autocapitalize="characters" spellcheck="false">
  <label class="app-camp" for="app-expr2">Simplificació per comprovar <span>(opcional)</span></label>
  <input id="app-expr2" class="app-entrada" type="text" value="" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Per exemple: A">
  <div class="app-botons" role="group" aria-label="Inserir símbols">
    <button type="button" data-insereix="·" aria-label="Inserir AND">·</button>
    <button type="button" data-insereix="+" aria-label="Inserir OR">+</button>
    <button type="button" data-insereix="⊕" aria-label="Inserir XOR">⊕</button>
    <button type="button" data-insereix="'" aria-label="Inserir negació">'</button>
    <button type="button" data-insereix="(" aria-label="Inserir parèntesi d'obrir">(</button>
    <button type="button" data-insereix=")" aria-label="Inserir parèntesi de tancar">)</button>
  </div>
  <div class="app-botons app-botons--exemples" role="group" aria-label="Exemples">
    <span>Exemples:</span>
    <button type="button" data-exemple="A·B + C'|">Exercici 4.2</button>
    <button type="button" data-exemple="A·B + A·B'|A">Simplificar</button>
    <button type="button" data-exemple="(A+B)'|A'·B'">De Morgan</button>
    <button type="button" data-exemple="A·B + A·C + B·C|">Votació de 3</button>
  </div>
  <div class="app-expr__sortida" aria-live="polite"></div>
</div>

!!! example "Prova-ho"
    1. Comprova el primer teorema de De Morgan: escriu `(A+B)'` i, com a simplificació, `A'·B'`.
    2. Un alumne diu que `A + A·B·C` es pot simplificar a `A·B·C`. Té raó?
    3. Escriu l'expressió d'un circuit que encengui un llum si **almanco dos** de tres interruptors estan activats i comprova que surten quatre files amb S = 1.

    ??? success "Solució"
        1. Són equivalents: les quatre files coincideixen.
        2. **No**: difereixen en tres files (A = 1 amb B o C a 0). La simplificació correcta, per absorció, és **S = A**.
        3. S = A · B + A · C + B · C. Les files amb S = 1 són la 3, la 5, la 6 i la 7.

!!! tip "Per al professorat"
    Aquesta pàgina funciona sense connexió un cop carregada i no guarda res: es pot projectar a classe o fer servir des del mòbil. La notació és la mateixa de la unitat 4 (Ā, ·, +, ⊕).

---

!!! quote "Fonts i llicència"
    Aplicació elaborada per a aquesta web (codi i textos propis), amb JavaScript sense biblioteques externes i sense recollida de dades. Les taules de veritat i les respostes dels exercicis s'han comprovat amb proves automàtiques abans de publicar-les. Símbols de les portes segons la notació de la [unitat 4](../tecnologia/u4-electronica-digital.md). Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
