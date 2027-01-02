# Programació i Tractament de Dades I · 1r Batxillerat

Primer contacte amb la programació. Treballarem amb **Python**.

<figure markdown="span" class="capcalera-materia">
  ![Un diagrama de flux amb un inici, una decisió i un bucle, un editor amb un programa en Python i una placa micro:bit](../img/materies/ptd1.svg){ width="720" }
  <figcaption>De l'algorisme al programa: diagrames, Python i dispositius.</figcaption>
</figure>

!!! tip "Com funcionen els exercicis"
    Al final de cada apartat trobaràs exercicis curts per practicar el que acabes de llegir. La solució està amagada: fes clic a **Solució** per desplegar-la. Al final de cada unitat hi ha uns quants **reptes** que combinen tot el que has après. Després dels reptes, les unitats tenen un apartat d'**exercicis de repàs**, amb una vintena d'exercicis més per practicar abans d'un examen.

    Intenta resoldre cada exercici tot sol i obre la solució només per comprovar-la o quan ja no sàpigues com continuar. Abans de programar, sovint ajuda fer el diagrama de flux o el pseudocodi. **Aprendre a programar no és ràpid ni senzill: s'aconsegueix amb paciència i constància.**

## El curs en vídeo

Les unitats 2 a 7 i 9 a 11 segueixen el [curs de Python des de zero](https://youtu.be/Kp4Mvapo5kc) de Brais Moure (MoureDev), d'unes deu hores. Cada unitat indica, al principi, quines lliçons li corresponen i hi enllaça al minut exacte. Pots mirar el vídeo abans de llegir la unitat, per tenir-ne una primera idea, o després, per repassar-la.

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/Kp4Mvapo5kc" title="Curs de Python des de zero de MoureDev" loading="lazy" allowfullscreen></iframe>
</div>

| Unitat | Lliçons del vídeo |
| --- | --- |
| 2. Llenguatges i entorns | 1 i 2 |
| 3. Variables i operadors | 3 i 4 |
| 4. Condicionals | 10 |
| 5. Bucles | 11 |
| 6. Cadenes | 5 |
| 7. Llistes, tuples, conjunts i diccionaris | 6 a 9 |
| 9. Usabilitat i documentació | 14 (excepcions) |
| 10. Funcions i mòduls | 12 i 15 |
| 11. Introducció a les classes | 13 |

L'ordre de les lliçons del vídeo no coincideix del tot amb el de les unitats: per exemple, el vídeo explica les cadenes i les llistes abans que els condicionals. Segueix l'ordre de la web i fes servir cada lliçó quan arribis a la seva unitat. Les unitats 10 i 11 es poden treballar abans que la 8 i la 9, que no en depenen.

## Unitats

<div class="grid cards unitats" markdown>

-   :material-sitemap-outline: Unitat 1

    [Pensament computacional i algorísmia](u1-algorismia.md)

    Instruccions, algorismes, diagrames de flux i pseudocodi. Amb un [banc de 28 exercicis més](u1-exercicis.md).

-   :material-code-braces: Unitat 2

    [Llenguatges de programació i entorns de desenvolupament](u2-llenguatges-ide.md)

    Tipus de llenguatges, compiladors i intèrprets, Python i VS Code. Amb un [banc de 28 exercicis més](u2-exercicis.md), sobretot de llegir errors.

-   :material-variable: Unitat 3

    [Variables, tipus de dades i operadors](u3-variables-tipus-operadors.md)

    Tipus de dades, variables, operadors, conversions i entrada de dades.

-   :material-source-branch: Unitat 4

    [Estructures condicionals](u4-condicionals.md)

    Prendre decisions amb `if`, `elif`, `else` i `match`.

-   :material-repeat: Unitat 5

    [Estructures iteratives](u5-iteratives.md)

    Bucles `for` i `while`, comptadors, acumuladors i bucles niats. Amb un [banc de 46 exercicis més](u5-exercicis.md).

-   :material-format-quote-close: Unitat 6

    [Cadenes de caràcters](u6-cadenes.md)

    Índexs, llesques, mètodes de text i el xifratge de Cèsar. Amb un [banc de 32 exercicis més](u6-exercicis.md).

-   :material-table: Unitat 7

    [Arrays: llistes i taules](u7-arrays.md)

    Llistes, taules, diccionaris, tuples i conjunts. Amb un [banc de 34 exercicis més](u7-exercicis.md).

-   :material-robot-outline: Projecte del 2n trimestre

    [Un dispositiu que recull dades i les analitza](projecte-2t-dispositius.md)

    micro:bit o mBot2 en tres nivells (blocs, blocs → Python, Python), amb 2 exemples resolts, 20 exercicis i rúbrica.

-   :material-chart-timeline-variant: Unitat 8

    [Cicle de vida d'un projecte](u8-cicle-de-vida.md)

    Fases, requisits, metodologies, proves i control de versions. Amb un [banc de 26 exercicis més](u8-exercicis.md).

-   :material-text-box-check-outline: Unitat 9

    [Usabilitat, llegibilitat del codi i documentació](u9-usabilitat-documentacio.md)

    Codi llegible, comentaris, depuració, excepcions i documentació. Amb un [banc de 27 exercicis més](u9-exercicis.md).

-   :material-function-variant: Unitat 10

    [Funcions i mòduls](u10-funcions-moduls.md)

    Definir funcions, paràmetres, `return`, àmbit de les variables i mòduls. Amb un [banc de 46 exercicis més](u10-exercicis.md).

-   :material-cube-outline: Unitat 11

    [Introducció a les classes](u11-classes.md)

    Classes, objectes, atributs, mètodes i una primera idea d'herència. Amb un [banc de 26 exercicis més](u11-exercicis.md).

-   :material-rocket-launch-outline: Projecte del 3r trimestre

    [Una aplicació de terminal documentada](projecte-final.md)

    Tres iteracions amb funcions, proves i revisió del codi amb IA, amb exemple resolt, 21 exercicis i rúbrica.

</div>

## Pràctiques amb dispositius

A més de les unitats, hi ha [pràctiques amb micro:bit i mBot2](practiques/index.md) per aplicar el que aprens programant dispositius reals, amb blocs o en Python, segons el teu nivell.

## Aplicacions per practicar

Aplicacions interactives relacionades amb aquestes unitats. S'obren al navegador, també al mòbil, i no guarden cap dada. [Totes les aplicacions :octicons-arrow-right-24:](../aplicacions/index.md)

<div class="grid cards unitats" markdown>

-   :material-shoe-print: Unitat 5 · App

    [Traçador de bucles](../aplicacions/tracador-bucles.md)

    Executa programes amb `for` i `while` línia a línia i mira com s'omple la taula de traça.

-   :material-swap-horizontal: Unitat 5 · App

    [Conversor de bases pas a pas](../aplicacions/conversor-bases.md)

    Comprova els resultats de l'exercici B5.23, que passa de decimal a binari amb divisions successives.

</div>
