# Pràctiques amb micro:bit i mBot2

En aquestes pràctiques aplicaràs el que aprens a les unitats programant dispositius reals: la placa **micro:bit** i el robot **mBot2**, que té com a cervell la placa **CyberPi**.

Els dos entorns que farem servir, **MakeCode** per a la micro:bit i **mBlock** per a l'mBot2, permeten programar **amb blocs** o **en Python**, i mostren la correspondència entre les dues maneres. Per això són un bon laboratori: pots entendre la lògica amb blocs i veure com s'escriu el mateix en Python.

## Els dispositius

<figure markdown="span">
  ![Esquema de la placa micro:bit amb les seves parts](img/microbit.svg){ width="720" }
  <figcaption>La micro:bit té entrades (botons, sensors) i sortides (pantalla de LED, pins).</figcaption>
</figure>

<figure markdown="span">
  ![Esquema del robot mBot2 vist des de dalt amb les seves parts](img/mbot2.svg){ width="720" }
  <figcaption>L'mBot2: els sensors recullen informació, la CyberPi decideix i els motors actuen. Esquema simplificat, no a escala.</figcaption>
</figure>

## Tres nivells per a cada pràctica

Totes les pràctiques tenen el mateix repte per a tothom, però el pots abordar a tres nivells. Tria el que s'ajusti al teu, i intenta pujar-ne un quan et sentis segur.

| Nivell | Què fas |
| --- | --- |
| **1. Blocs** | Resols el repte amb blocs. Després obres la vista de Python i expliques què fa cada línia. |
| **2. Blocs → Python** | Comences amb blocs, passes a la vista de Python i hi fas les ampliacions escrivint codi. |
| **3. Python directe** | Resols el repte i les ampliacions escrivint Python des del principi. |

## Eines

| Dispositiu | Eina | Blocs | Python | Simulador |
| --- | --- | --- | --- | --- |
| micro:bit | [MakeCode](https://makecode.microbit.org/) | Sí | Sí (i JavaScript) | Sí: pots fer les pràctiques a casa sense placa |
| micro:bit | [Editor de Python](https://python.microbit.org/) | No | Sí (MicroPython) | Sí |
| mBot2 (CyberPi) | [mBlock](https://mblock.cc/) | Sí | Sí | No |

## El Python dels dispositius no és ben bé el de classe

El Python que fas servir en aquests entorns s'assembla molt al que programes a VS Code, però no és exactament igual. Les diferències més importants són aquestes:

| | Python a VS Code | MakeCode (vista Python) | Editor de Python de la micro:bit |
| --- | --- | --- | --- |
| **Entrada de dades** | `input()` | No hi ha `input()`: les dades arriben pels botons i els sensors | No hi ha `input()`: les dades arriben pels botons i els sensors |
| **Sortida** | `print()` | `basic.show_number()`, `basic.show_string()`… a la pantalla de LED | `display.show()`, `display.scroll()`… a la pantalla de LED |
| **Com s'organitza el programa** | De dalt a baix | Per **esdeveniments**: cada bloc «on…» (en sacsejar, en prémer el botó A…) es converteix en una funció que s'executa quan passa l'esdeveniment | Normalment, un bucle `while True` que comprova contínuament els botons i els sensors |
| **Nombres a l'atzar** | `import random` i `random.randint(1, 6)` | `randint(1, 6)`, sense `import` | `import random` i `random.randint(1, 6)` |
| **Pauses** | `time.sleep(1)` (en segons) | `basic.pause(1000)` (en mil·lisegons) | `sleep(1000)` (en mil·lisegons) |
| **Llenguatge** | Python complet | Una versió reduïda de Python: no hi funciona tot, i una variable no pot canviar de tipus | MicroPython, una versió de Python per a dispositius petits |

!!! info "Funcions i `global`"
    A MakeCode veuràs `def` (la manera de crear una **funció**) i, de vegades, `global`. Les funcions les estudiaràs a la [unitat 10](../u10-funcions-moduls.md); a les pràctiques [8](microbit-8-nivell.md) i [9](mbot2-9-explorador.md) en crearàs de pròpies. Mentrestant, pensa que `def` agrupa unes quantes instruccions amb un nom perquè s'executin quan passa l'esdeveniment. `global` indica que, dins aquesta funció, es vol modificar una variable creada fora.

## Pràctiques

<div class="grid cards unitats" markdown>

-   :material-dice-5-outline: Pràctica 1 · micro:bit

    [El dau electrònic](microbit-1-dau.md)

    Relacionada amb les unitats 1, 3, 4 i 7.

-   :material-weather-sunset: Pràctica 2 · micro:bit

    [Detector de dia i nit](microbit-2-dia-nit.md)

    Relacionada amb les unitats 4 i 5.

-   :material-robot-outline: Pràctica 3 · mBot2

    [Esquivar obstacles](mbot2-3-obstacles.md)

    Relacionada amb les unitats 4 i 5.

-   :material-vector-polyline: Pràctica 4 · mBot2

    [Seguidor de línia](mbot2-4-seguidor-linia.md)

    Relacionada amb les unitats 4 i 5.

-   :material-lock-outline: Pràctica 5 · dues micro:bit

    [Missatges xifrats per ràdio](microbit-5-missatges-xifrats.md)

    Relacionada amb les unitats 6 i 7.

-   :material-thermometer: Pràctica 6 · micro:bit

    [Registre de temperatures](microbit-6-temperatures.md)

    Relacionada amb les unitats 5 i 7.

-   :material-record-circle-outline: Pràctica 7 · mBot2

    [El robot gravadora](mbot2-7-gravadora.md)

    Relacionada amb les unitats 5 i 7.

-   :material-spirit-level: Pràctica 8 · micro:bit

    [El nivell de bombolla](microbit-8-nivell.md)

    Relacionada amb les unitats 4 i 10 (funcions).

-   :material-radar: Pràctica 9 · mBot2

    [El robot explorador](mbot2-9-explorador.md)

    Relacionada amb les unitats 5, 7 i 10 (funcions).

</div>

!!! tip "Projecte del 2n trimestre"
    Quan hàgiu fet almenys una pràctica, les podeu combinar al [projecte del 2n trimestre](../projecte-2t-dispositius.md): un programa per a la micro:bit o l'mBot2 que recull dades en una llista, les analitza i en mostra un resum.

!!! warning "Codi provat en simulació"
    Les solucions s'han comprovat amb simulacions de les llibreries de la micro:bit i de l'mBot2, no amb els dispositius reals. Si alguna instrucció no funciona a la vostra versió de l'editor, compara-la amb el Python que genera l'editor a partir dels blocs.
