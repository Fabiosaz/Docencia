---
description: Simulador de circuits en sèrie, en paral·lel i mixts amb la llei d'Ohm, que mostra tensions, intensitats, potències i els passos del càlcul, per a Tecnologia de 4t d'ESO.
---

# Circuits i llei d'Ohm

Tria com connectes les resistències, canvia la tensió de la pila i els valors de cada resistència, i l'aplicació calcula **la tensió, la intensitat i la potència de cada element** amb els mateixos passos de l'[apartat 0.5 de la unitat 0](../tecnologia/u0-repas-electricitat.md#05-associacio-de-resistencies). Les línies discontínues que es mouen pels fils representen el corrent: com més ràpides, més intensitat.

<div class="app-meta" markdown>
:material-cog: **Tecnologia · 4t ESO · U0** · :material-clock-outline: 10-15 minuts · :material-shield-check-outline: No es guarda cap dada
</div>

<div class="app" id="app-ohm">
  <fieldset class="app-opcions">
    <legend>Connexió de les resistències</legend>
    <label><input type="radio" name="ohm-tipus" value="serie" checked> En sèrie</label>
    <label><input type="radio" name="ohm-tipus" value="parallel"> En paral·lel</label>
    <label><input type="radio" name="ohm-tipus" value="mixt"> Mixt (R₁ + R₂ // R₃)</label>
  </fieldset>
  <fieldset class="app-opcions app-ohm__n">
    <legend>Nombre de resistències</legend>
    <label><input type="radio" name="ohm-n" value="2" checked> 2</label>
    <label><input type="radio" name="ohm-n" value="3"> 3</label>
  </fieldset>
  <div class="app-ohm__camps">
    <div><label class="app-camp" for="ohm-v">Tensió de la pila <span>(V, de 0,1 a 50)</span></label>
    <input id="ohm-v" class="app-entrada" type="text" inputmode="decimal" value="12" autocomplete="off" spellcheck="false"></div>
    <div><label class="app-camp" for="ohm-r1">R₁ <span>(Ω)</span></label>
    <input id="ohm-r1" class="app-entrada" type="text" inputmode="decimal" value="100" autocomplete="off" spellcheck="false"></div>
    <div><label class="app-camp" for="ohm-r2">R₂ <span>(Ω)</span></label>
    <input id="ohm-r2" class="app-entrada" type="text" inputmode="decimal" value="300" autocomplete="off" spellcheck="false"></div>
    <div id="ohm-r3-camp" hidden><label class="app-camp" for="ohm-r3">R₃ <span>(Ω)</span></label>
    <input id="ohm-r3" class="app-entrada" type="text" inputmode="decimal" value="200" autocomplete="off" spellcheck="false"></div>
  </div>
  <div class="app-botons app-botons--exemples" role="group" aria-label="Exemples de la unitat 0">
    <span>Exemples de la unitat:</span>
    <button type="button" data-exemple="serie|12|100|300">Exercici 0.3 en sèrie</button>
    <button type="button" data-exemple="parallel|12|100|300">Exercici 0.3 en paral·lel</button>
    <button type="button" data-exemple="mixt|12|4|6|3">Exemple de circuit mixt</button>
    <button type="button" data-exemple="mixt|9|150|200|200">Exercici 0.4</button>
  </div>
  <div class="app-ohm__dibuix"></div>
  <div class="app-botons"><button type="button" class="app-ohm__animacio" aria-pressed="false">Atura l'animació del corrent</button></div>
  <div class="app-ohm__sortida" aria-live="polite"></div>
</div>

!!! example "Prova-ho"
    1. En sèrie, amb 12 V, R₁ = 100 Ω i R₂ = 300 Ω: quina resistència té més tensió? Canvia R₂ per 100 Ω i torna-ho a mirar. Quina regla en treus?
    2. En paral·lel, amb les mateixes resistències de 100 Ω i 300 Ω, afegeix una tercera de 300 Ω. Puja o baixa la intensitat total? I la resistència equivalent?
    3. Amb una pila de 9 V i una sola resistència de 100 Ω es dissipen 0,81 W. Busca, en sèrie, quina segona resistència fa falta perquè cap de les dues passi de 0,25 W.

    ??? success "Solució"
        1. Té més tensió **la resistència més gran** (R₂: 9 V contra 3 V). Si són iguals, la tensió es reparteix a parts iguals (6 V i 6 V). En sèrie, la tensió es reparteix en proporció a cada resistència.
        2. La intensitat total **puja** (de 160 mA a 200 mA) i la resistència equivalent **baixa** (de 75 Ω a 60 Ω): cada branca nova és un camí més per al corrent.
        3. En posar R₂ en sèrie, la resistència total puja i el corrent baixa. Amb R₂ = 100 Ω (200 Ω en total) passen 45 mA i cada una dissipa uns **0,20 W**: ja és suficient. El valor mínim és el que fa que R₁ = 100 Ω arribi just a 0,25 W: I = √(0,25 / 100) = 0,05 A, R<sub>T</sub> = 9 / 0,05 = 180 Ω, i per tant R₂ ≥ **80 Ω** (amb 80 Ω, R₂ dissipa 0,20 W).

---

!!! quote "Fonts i llicència"
    Aplicació elaborada per a aquesta web (codi, esquemes i textos propis), amb JavaScript sense biblioteques externes i sense recollida de dades. Els càlculs segueixen les fórmules de l'[apartat 0.3](../tecnologia/u0-repas-electricitat.md#03-la-llei-dohm) i l'[apartat 0.5](../tecnologia/u0-repas-electricitat.md#05-associacio-de-resistencies) de la unitat 0, i s'han comprovat amb proves automàtiques contra les solucions dels exercicis 0.3 i 0.4. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
