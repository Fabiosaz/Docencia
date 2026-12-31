# Projecte del 2n trimestre. Un dispositiu que recull dades i les analitza

En aquest projecte programareu una **micro:bit** o un **mBot2** perquè faci una feina completa: llegir botons i sensors, prendre decisions, **guardar en una llista** el que passa i, al final, **analitzar-ho** i mostrar-ne un resum. És el que fan molts aparells reals, des d'un rellotge esportiu fins a un robot aspirador, i és la manera de posar en joc tot el que heu après aquest trimestre: condicionals ([unitat 4](u4-condicionals.md)), bucles ([unitat 5](u5-iteratives.md)), cadenes ([unitat 6](u6-cadenes.md)) i llistes ([unitat 7](u7-arrays.md)).

| Fitxa del projecte | |
| --- | --- |
| **Agrupament** | Parelles (un dispositiu per parella). Cada membre ha de saber explicar tot el programa |
| **Requisits previs** | Unitats 4 a 7 i, almenys, una de les [pràctiques amb dispositius](practiques/index.md) |
| **Eines** | [MakeCode](https://makecode.microbit.org/) o l'[Editor de Python de la micro:bit](https://python.microbit.org/) · [mBlock](https://mblock.cc/) per a l'mBot2 · Visual Studio Code per provar la part d'anàlisi |
| **Nivells** | Els mateixos de les pràctiques: 1 (blocs), 2 (blocs → Python) o 3 (Python directe). Tothom fa el mateix repte; el nivell canvia com el programau |
| **Durada** | 8 sessions (setmanes del 8 al 19 de març) |

!!! abstract "Què heu de lliurar"
    1. El **programa**: el fitxer de l'editor (`.hex` de la micro:bit o `.mblock` de l'mBot2) i, si heu treballat en Python, també el fitxer `.py`.
    2. Un **document breu** (PDF, 3-5 pàgines): el repte i com l'heu interpretat, el diagrama de flux, quines dades guardau a la llista, la taula de proves, la taula de correspondència blocs ↔ Python i la declaració d'ús de la IA.
    3. Una **demostració** de 5 minuts a classe, a la darrera sessió, amb una pregunta individual a cada membre de la parella.

!!! tip "Plantilla del document"
    Descarregau la plantilla en format [ODT (LibreOffice)](fitxers/plantilla-projecte-2t.odt) o [DOCX (Word, Google Docs)](fitxers/plantilla-projecte-2t.docx). Té un apartat per a cada part del document (el repte i com l'heu interpretat, el diagrama de flux, les dades de la llista, on es compleix cada requisit, l'ampliació, la taula de proves, la taula blocs ↔ Python dels tres nivells i la declaració d'ús de la IA) i la llista de comprovació. Cada apartat indica a quina sessió s'omple: no ho deixeu tot per a la sessió 7. En acabar, exportau-la a PDF per lliurar-la.

## P.1. L'esquema comú

Tots els reptes del projecte tenen la mateixa estructura en tres parts. Si la teniu clara abans de començar, programar serà molt més fàcil.

<figure markdown="span">
  ![Esquema en tres parts: recollir (llegir, decidir i guardar dins un bucle), analitzar la llista i mostrar un missatge](img/projecte-2t-esquema.svg){ width="720" }
  <figcaption>Recollir, analitzar i mostrar: l'esquema que comparteixen tots els reptes.</figcaption>
</figure>

1. **Recollir**. Un bucle llegeix un botó o un sensor, decideix què fer amb un condicional i **guarda** el valor important en una llista. El bucle s'acaba quan es compleix una condició: un nombre de rondes, un temps, un botó d'aturada…
2. **Analitzar**. Un altre bucle recorre la llista per calcular resultats: el màxim, el mínim, la mitjana, quantes vegades passa una cosa…
3. **Mostrar**. El programa construeix un **missatge de text** amb els resultats i el mostra a la pantalla.

## P.2. Requisits mínims

El programa ha de complir **tots** aquests requisits, sigui quin sigui el repte i el nivell.

| # | Requisit | Unitat |
| --- | --- | --- |
| R1 | El programa no comença fins que es prem un botó, i hi ha una manera d'acabar-lo o d'aturar-lo | 4 i 5 |
| R2 | Fa servir almenys **un sensor** (llum, temperatura, acceleròmetre, ultrasons, seguidor de línia, color…) o la ràdio | — |
| R3 | Té almenys un **bucle amb condició** (`while`) i un **recorregut** d'una llista (`for … in`) | 5 |
| R4 | Té un condicional amb **tres o més casos** (`if` · `elif` · `else`) | 4 |
| R5 | Fa servir almenys un **comptador** i un **acumulador** | 5 |
| R6 | Guarda en una **llista** dades recollides durant l'execució (no escrites al codi) i n'obté almenys **dos resultats** recorrent-la | 7 |
| R7 | Mostra un **missatge construït** concatenant text i nombres (`"MILLOR " + str(millor)`) | 6 |
| R8 | Té les constants (llindars, velocitats, nombre de rondes) amb nom en majúscules al principi del programa | 3 |

!!! info "I si programau amb blocs?"
    Tots els requisits es poden complir amb blocs. A MakeCode, les llistes són a la categoria **Arrays**; a mBlock, a **Variables** (botó per crear una llista). Al nivell 1 no escriviu Python, però sí que l'heu de **llegir**: al document hi haurà la taula de correspondència blocs ↔ Python (vegeu el [P.5](#p5-la-correspondencia-blocs-python-segons-el-nivell)).

## P.3. Reptes per triar

Cada parella tria un repte. Al principi de la primera sessió es reparteixen perquè no n'hi hagi més de dues parelles amb el mateix. Els dos exemples resolts del [P.4](#p4-exemples-resolts) no es poden triar.

| # | Dispositiu | Repte | Què guarda la llista | Resultats mínims |
| --- | --- | --- | --- | --- |
| 1 | micro:bit | **Simon diu**: la placa mostra una seqüència de fletxes (A o B) cada vegada més llarga i el jugador l'ha de repetir | La seqüència i els encerts de cada ronda | Ronda màxima superada i percentatge d'encerts |
| 2 | micro:bit | **Caixa forta**: s'entra un codi de quatre pulsacions amb A i B; tres errors bloquegen la caixa uns segons | Els intents fets (com a text) | Intents fallits, intents fins a obrir-la i darrer codi fallit |
| 3 | micro:bit | **Podòmetre**: compta les sacsejades (passes) i en guarda el total de cada minut | Passes de cada minut | Total, minut amb més passes i minuts sense moviment |
| 4 | dues micro:bit o més | **Votacions per ràdio**: unes plaques voten A o B i una placa central compta els vots | Els vots rebuts | Vots de cada opció, guanyador o empat i percentatge |
| 5 | micro:bit | **Confort de l'aula**: mesura temperatura i llum cada pocs segons i avisa quan surten d'un interval | Les mesures (dues llistes) | Màxim, mínim, mitjana i ratxa més llarga fora de l'interval |
| 6 | mBot2 | **Repartidor**: segueix una línia i s'atura a les estacions marcades amb cinta de colors | Els colors de les estacions per on passa | Si ha seguit l'ordre correcte i, si no, on s'ha equivocat |
| 7 | mBot2 | **Aparcament automàtic**: s'acosta a una paret i s'ha d'aturar tan a prop com pugui d'una distància objectiu | La distància final de cada intent | Millor intent, error mitjà i intents dins la tolerància |
| 8 | mBot2 | **Robot dibuixant**: amb un menú de botons es tria una figura (triangle, quadrat, hexàgon…) i el robot la recorre | Les figures fetes i els seus costats | Figures fetes, figura més repetida i centímetres recorreguts |

!!! tip "Com fer el repte una mica més vostre"
    Podeu canviar detalls del repte (els sons, els llindars, la presentació dels resultats) sempre que es mantenguin els requisits. Si voleu un repte diferent, proposau-lo per escrit a la primera sessió, amb les tres parts de l'esquema: què recull, què analitza i què mostra.

## P.4. Exemples resolts

Aquests dos programes compleixen tots els requisits. Llegiu-los a la primera sessió: el vostre programa tendrà la mateixa estructura, encara que el repte sigui diferent.

### Exemple A. Joc de reflexos (micro:bit)

**El repte**: la placa mostra un cor al cap d'un temps imprevisible i el jugador ha de prémer B tan aviat com pugui. Es juguen cinc rondes. Qui prem B abans que surti el cor fa trampa i la ronda no compta. Al final, la placa mostra el millor temps, la mitjana, les reaccions lentes (de 500 ms o més) i les trampes.

| Part de l'esquema | En aquest exemple |
| --- | --- |
| Recollir | Bucle `for` de cinc rondes; dins, un `while` espera que es premi B i `running_time()` mesura el temps |
| Decidir | Si B s'ha premut abans del cor, és trampa (`continue` salta a la ronda següent) |
| Guardar | Cada temps de reacció vàlid s'afegeix a la llista `temps` |
| Analitzar | Un `for t in temps` calcula el mínim, la suma (acumulador) i el nombre de reaccions lentes (comptador) |
| Mostrar | Un missatge com `MILLOR 290 MITJANA 408 LENTS 1 TRAMPES 1` |

```python
from microbit import *
import random

RONDES = 5
LENT = 500          # ms: a partir d'aquí, la reacció és lenta
temps = []          # temps de reacció de cada ronda vàlida, en ms
trampes = 0         # rondes en què s'ha premut B abans d'hora

display.scroll("A")
while not button_a.was_pressed():
    sleep(20)

for ronda in range(1, RONDES + 1):
    display.show(str(ronda))
    sleep(1000)
    button_b.was_pressed()                  # oblida les pulsacions anteriors
    display.clear()
    sleep(random.randint(1000, 3000))       # espera imprevisible
    if button_b.was_pressed():              # ha premut abans del cor
        trampes += 1
        display.show(Image.NO)
        sleep(1000)
        continue
    display.show(Image.HEART)
    inici = running_time()
    while not button_b.was_pressed():
        sleep(1)
    reaccio = running_time() - inici
    temps.append(reaccio)
    display.scroll(str(reaccio))

# Anàlisi de les dades guardades a la llista
if len(temps) == 0:
    resum = "CAP RONDA VALIDA"
else:
    millor = temps[0]
    suma = 0
    lents = 0
    for t in temps:
        suma += t
        if t < millor:
            millor = t
        if t >= LENT:
            lents += 1
    mitjana = suma // len(temps)
    resum = "MILLOR " + str(millor) + " MITJANA " + str(mitjana)
    resum += " LENTS " + str(lents) + " TRAMPES " + str(trampes)

while True:
    display.scroll(resum)
    sleep(500)
```

- És Python per a l'[Editor de Python de la micro:bit](https://python.microbit.org/) (MicroPython), com el nivell 3 de la [pràctica 6](practiques/microbit-6-temperatures.md). `button_b.was_pressed()` diu si s'ha premut B **des de la darrera vegada que s'ha preguntat**: per això el programa el crida una vegada, sense fer res amb el resultat, just abans de començar l'espera.
- `running_time()` dona els mil·lisegons des que s'ha engegat la placa. La diferència entre dues lectures és el temps transcorregut.
- `suma // len(temps)` és la divisió entera: la pantalla de LED mostra millor un nombre sense decimals.
- La llista no es fa servir fins que acaben les rondes: primer es **recull** i després s'**analitza**.

!!! question "Pregunta A.1. Proves"
    Quin missatge final mostra la placa en cada cas?

    1. Rondes: 320 ms, 415 ms, trampa, 290 ms i 610 ms.
    2. Cinc trampes.
    3. Cinc rondes de 300 ms.

    ??? success "Resposta"
        1. `MILLOR 290 MITJANA 408 LENTS 1 TRAMPES 1`. Hi ha quatre temps vàlids; la suma és 1635 i 1635 // 4 = 408. Només 610 és lent.
        2. `CAP RONDA VALIDA`: la llista és buida i el programa no intenta dividir per zero.
        3. `MILLOR 300 MITJANA 300 LENTS 0 TRAMPES 0`.

        Aquestes tres proves s'han fet amb una simulació de la placa i són un bon model per a la vostra taula de proves: un cas normal, un cas extrem (cap dada vàlida) i un cas límit.

### Exemple B. Robot de neteja (mBot2)

**El repte**: el robot avança per l'aula com un robot aspirador. Quan troba un obstacle a menys de 15 cm, gira cap a un costat a l'atzar un angle d'entre 90° i 180°. S'atura després de vuit obstacles o en prémer B, i mostra quants girs ha fet cap a cada costat, quants graus ha girat en total i el recorregut en lletres (`D` dreta, `E` esquerra).

```python
import cyberpi, mbot2, mbuild
import random

DISTANCIA_MINIMA = 15   # cm
VELOCITAT = 50          # rpm
MAX_OBSTACLES = 8

girs = []               # angle de cada gir: positiu, dreta; negatiu, esquerra
recorregut = ""         # una lletra per gir: "D" (dreta) o "E" (esquerra)

cyberpi.console.println("Prem A per començar, B per aturar")
while not cyberpi.controller.is_press("a"):
    pass

while len(girs) < MAX_OBSTACLES:
    if cyberpi.controller.is_press("b"):        # aturada manual
        break
    if mbuild.ultrasonic2.get() < DISTANCIA_MINIMA:
        mbot2.EM_stop()
        angle = random.randint(90, 180)
        if random.randint(0, 1) == 0:
            angle = -angle
            recorregut += "E"
        else:
            recorregut += "D"
        girs.append(angle)
        mbot2.turn(angle, VELOCITAT)
        cyberpi.display.show_label(str(len(girs)), 32, "center")
    else:
        mbot2.forward(VELOCITAT)

mbot2.EM_stop()

# Anàlisi de les dades guardades
a_la_dreta = 0
graus_totals = 0
for angle in girs:
    if angle > 0:
        a_la_dreta += 1
    graus_totals += abs(angle)      # abs() dona el valor sense signe: abs(-120) és 120

cyberpi.console.println("Obstacles: " + str(len(girs)))
cyberpi.console.println("Dreta: " + str(a_la_dreta) + "  Esquerra: " + str(len(girs) - a_la_dreta))
cyberpi.console.println("Graus girats: " + str(graus_totals))
cyberpi.console.println("Recorregut: " + recorregut)
```

- Parteix de la solució de la [pràctica 3](practiques/mbot2-3-obstacles.md) i de la seva ampliació 2.2 (gir a l'atzar), i hi afegeix la recollida i l'anàlisi de dades.
- La condició del `while` fa servir la mateixa llista: el bucle s'acaba quan `girs` té vuit elements. El `break` permet aturar-lo abans.
- La cadena `recorregut` i la llista `girs` guarden la mateixa informació de dues maneres diferents. Amb la llista es fan càlculs; amb la cadena es mostra d'un cop d'ull.

!!! question "Pregunta B.1. Llegir el programa"
    1. Si el robot troba un obstacle, gira 137° cap a la dreta i després premeu B, què mostra la pantalla?
    2. Per què `graus_totals` fa servir `abs(angle)` i no `angle`?
    3. Quina línia hauríeu de canviar perquè el robot s'aturi després de 12 obstacles?

    ??? success "Resposta"
        1. `Obstacles: 1`, `Dreta: 1  Esquerra: 0`, `Graus girats: 137` i `Recorregut: D`.
        2. Perquè els girs a l'esquerra són negatius. Si se sumassin tal qual, un gir de 120° a l'esquerra i un de 120° a la dreta donarien 0, i el robot sí que ha girat 240°.
        3. `MAX_OBSTACLES = 12`. Per això les constants van al principi del programa (requisit R8).

## P.5. La correspondència blocs ↔ Python segons el nivell

Al document hi ha d'haver una taula que relacioni el vostre programa amb el Python que li correspon. El que s'hi demana depèn del nivell.

| Nivell | Què ha de tenir la taula |
| --- | --- |
| **1. Blocs** | Almenys **8 blocs** del vostre programa (inclosos el bucle, el condicional de tres casos i les operacions amb la llista), amb la línia de Python que en genera l'editor i una explicació amb paraules vostres |
| **2. Blocs → Python** | La versió mínima feta amb blocs i la taula anterior; a més, **una ampliació** escrita directament en Python, amb un comentari a cada línia nova |
| **3. Python directe** | El programa sencer en Python, comentat, i una taula de **5 línies o més** amb el bloc que hi correspondria a l'editor, per demostrar que sabeu fer el camí invers |

Exemple de fila (nivell 1, micro:bit amb MakeCode):

| Bloc | Python | Què fa |
| --- | --- | --- |
| **add value** `reaccio` **to end** de `temps` | `temps.append(reaccio)` | Afegeix el temps d'aquesta ronda al final de la llista |

!!! warning "El Python de l'editor no és sempre igual"
    MakeCode, l'Editor de Python de la micro:bit i mBlock fan servir versions de Python una mica diferents (vegeu la [taula de les pràctiques](practiques/index.md#el-python-dels-dispositius-no-es-ben-be-el-de-classe)). A la taula, copiau el Python que dona **el vostre** editor, no el d'aquesta pàgina.

## P.6. Fases i calendari

| Sessió | Fase | Què heu de tenir en acabar |
| --- | --- | --- |
| 1 | Presentació i tria | Repte i nivell triats; exemples resolts llegits; preguntes A.1 i B.1 contestades |
| 2 | Algorisme | Diagrama de flux de les tres parts i llista de les dades que guardareu. **Vistiplau del professor** |
| 3 | Versió mínima | El dispositiu fa la part de recollir (sense llista encara) |
| 4 | Llista i anàlisi | Les dades es guarden a la llista i se'n calculen els dos resultats mínims |
| 5 | Missatge i ampliació | Missatge final (R7) i una ampliació pròpia començada |
| 6 | Proves | Taula de proves completa i errors corregits |
| 7 | Document | Diagrama, taula de proves, taula blocs ↔ Python i declaració d'IA a la [plantilla](fitxers/plantilla-projecte-2t.docx) |
| 8 | Demostració | 5 minuts per parella i una pregunta individual a cada membre |

!!! tip "Provau l'anàlisi a VS Code"
    La part d'**analitzar** no depèn del dispositiu. Podeu escriure-la a Visual Studio Code amb una llista d'exemple (`temps = [320, 415, 290, 610]`), comprovar que dona els resultats correctes i, després, passar-la a l'editor. Així separau els errors de programació dels problemes del sensor. Molts dels exercicis del [P.7](#p7-exercicis-de-preparacio) estan pensats per fer-ho així.

### La taula de proves

Per cada prova, escriviu què feis, què hauria de passar i què passa realment. Calen almenys **6 proves**: casos normals, casos extrems (cap dada, una sola dada, totes iguals) i casos límit (un valor just al llindar).

| # | Què feim | Resultat esperat | Resultat obtingut | Correcte? |
| --- | --- | --- | --- | --- |
| 1 | Cinc rondes normals | Missatge amb el millor temps i la mitjana | … | … |
| 2 | Premem B abans del cor a totes les rondes | `CAP RONDA VALIDA`, sense error | … | … |
| 3 | Una reacció de 500 ms exactes | Compta com a lenta (`>=`) | … | … |

## P.7. Exercicis de preparació

Exercicis per fer abans del projecte i durant les primeres sessions. Quasi tots treballen la part d'analitzar, de manera que es poden resoldre i provar a VS Code. Les llistes dels enunciats fan el paper de les dades que recolliria el dispositiu.

### Traça i lectura de codi

!!! example "P.1 ★ El mínim pas a pas"
    Completa la taula amb el valor de `millor` després de cada volta del bucle.

    ```python
    temps = [420, 380, 510, 365, 400]
    millor = temps[0]
    for t in temps:
        if t < millor:
            millor = t
    ```

    | `t` | 420 | 380 | 510 | 365 | 400 |
    | --- | --- | --- | --- | --- | --- |
    | `millor` | ? | ? | ? | ? | ? |

    ??? success "Solució"
        | `t` | 420 | 380 | 510 | 365 | 400 |
        | --- | --- | --- | --- | --- | --- |
        | `millor` | 420 | 380 | 380 | 365 | 365 |

        `millor` només canvia quan apareix un valor més petit. Començar amb `temps[0]` (i no amb 0) és important: si `millor` començàs a 0, cap temps seria més petit i el resultat seria 0.

!!! example "P.2 ★ Construir el recorregut"
    Què escriu aquest programa?

    ```python
    girs = [90, -120, 135, 100, -90]
    recorregut = ""
    for angle in girs:
        if angle > 0:
            recorregut += "D"
        else:
            recorregut += "E"
    print(recorregut, len(recorregut), recorregut.count("D"))
    ```

    ??? success "Solució"
        `DEDDE 5 3`. La cadena creix una lletra per volta; `len()` dona 5 lletres i `count("D")`, que hi ha tres girs a la dreta.

!!! example "P.3 ★ Dels blocs al Python (MakeCode)"
    Una parella ha fet aquest programa amb blocs a MakeCode:

    - **on start**: **set** `comptador` **to** 0.
    - **on button A pressed**: **change** `comptador` **by** 1 i **show number** `comptador`.
    - **on button B pressed**: **set** `comptador` **to** 0 i **show number** `comptador`.

    Escriu el Python que generaria MakeCode. Què indica la paraula `global`?

    ??? success "Solució"
        ```python
        comptador = 0

        def on_button_pressed_a():
            global comptador
            comptador += 1
            basic.show_number(comptador)
        input.on_button_pressed(Button.A, on_button_pressed_a)

        def on_button_pressed_b():
            global comptador
            comptador = 0
            basic.show_number(comptador)
        input.on_button_pressed(Button.B, on_button_pressed_b)
        ```

        Cada bloc **on button … pressed** es converteix en una funció (`def`) i en una línia que l'associa al botó. `global comptador` indica que la funció modifica la variable creada fora, a **on start**. El nom exacte que dona MakeCode a les funcions pot variar una mica segons la versió.

!!! example "P.4 ★ Trobar l'error"
    Aquest codi hauria de guardar les quatre mesures, però mostra `[24]`. Per què? Corregeix-lo.

    ```python
    mesures = [21, 23, 22, 24]
    for m in mesures:
        llista = []
        llista.append(m)
    print(llista)
    ```

    ??? success "Solució"
        La llista es crea **dins** el bucle: a cada volta es torna buida i només hi queda el darrer valor. S'ha de crear una sola vegada, abans del bucle:

        ```python
        mesures = [21, 23, 22, 24]
        llista = []
        for m in mesures:
            llista.append(m)
        print(llista)       # [21, 23, 22, 24]
        ```

        És l'error més habitual del projecte: la llista buida va al principi del programa (a **on start**, amb blocs).

### Analitzar una llista

!!! example "P.5 ★ Mitjana segura"
    Escriu un programa que calculi la mitjana d'una llista de temps amb un acumulador (sense `sum()`) i la mostri amb un decimal. Si la llista és buida, ha d'escriure `Cap mesura` en lloc de fallar. Prova'l amb `[420, 380, 510]` i amb `[]`.

    ??? success "Solució"
        ```python
        temps = [420, 380, 510]
        if len(temps) == 0:
            print("Cap mesura")
        else:
            suma = 0
            for t in temps:
                suma += t
            mitjana = suma / len(temps)
            print("Mitjana:", round(mitjana, 1))
        ```

        Amb `[420, 380, 510]` escriu `Mitjana: 436.7`; amb `[]`, `Cap mesura`. Sense el condicional, la llista buida provocaria un `ZeroDivisionError`.

!!! example "P.6 ★★ Quantes reaccions lentes?"
    Amb `temps = [420, 380, 510, 365, 640, 500]` i `LENT = 500`, compta les reaccions lentes (500 ms o més) i escriu-ne també el percentatge arrodonit, així: `Lents: 3 (50 %)`.

    ??? success "Solució"
        ```python
        temps = [420, 380, 510, 365, 640, 500]
        LENT = 500
        lents = 0
        for t in temps:
            if t >= LENT:
                lents += 1
        percentatge = lents * 100 / len(temps)
        print("Lents:", lents, "(" + str(round(percentatge)) + " %)")
        ```

        Són lents 510, 640 i 500. El 500 hi compta perquè la condició és `>=`: és exactament el tipus de cas límit que ha de sortir a la taula de proves.

!!! example "P.7 ★★ Llista a text"
    La pantalla de la micro:bit només mostra text. Converteix `temps = [320, 415, 290]` en la cadena `"320-415-290"` amb un bucle, sense guió al final. Després, fes-ho en una línia amb `join()`.

    ??? success "Solució"
        ```python
        temps = [320, 415, 290]
        text = ""
        for i in range(len(temps)):
            text += str(temps[i])
            if i < len(temps) - 1:      # no posis guió després del darrer
                text += "-"
        print(text)                     # 320-415-290

        print("-".join(str(t) for t in temps))   # 320-415-290
        ```

        `join()` només uneix cadenes: per això cal convertir cada nombre amb `str()`. La versió amb bucle és la que podreu fer igual amb blocs.

!!! example "P.8 ★★ Simon diu: generar i comparar"
    Genera una seqüència a l'atzar de 5 lletres `"A"` o `"B"` i compara-la, lletra a lletra, amb la resposta del jugador `"ABBAB"`. Escriu quantes lletres coincideixen i, si coincideixen totes, `Molt bé!`.

    ??? success "Solució"
        ```python
        import random

        LONGITUD = 5
        sequencia = ""
        for i in range(LONGITUD):
            if random.randint(0, 1) == 0:
                sequencia += "A"
            else:
                sequencia += "B"
        print(sequencia)

        resposta = "ABBAB"          # el que ha premut el jugador
        encerts = 0
        for i in range(LONGITUD):
            if sequencia[i] == resposta[i]:
                encerts += 1
        print("Encerts:", encerts)
        if resposta == sequencia:
            print("Molt bé!")
        ```

        La seqüència canvia a cada execució. Per exemple, si surt `BABAA`, hi ha 2 encerts (posicions 3 i 4). Al repte 1, la seqüència creix: a cada ronda s'hi afegeix una lletra amb `sequencia += …`.

!!! example "P.9 ★★ La caixa forta"
    El codi correcte és `"ABBA"` i hi ha tres intents. Simula l'entrada de l'usuari amb la llista `intents_fets = ["AABB", "ABAB", "ABBA"]` i escriu un `while` que s'aturi quan s'encerta el codi o s'acaben els intents. Després de cada error, ha d'escriure quants intents queden; al final, `Obert a l'intent …` o `Bloquejat`.

    ??? success "Solució"
        ```python
        CODI = "ABBA"
        INTENTS_MAXIMS = 3
        intents_fets = ["AABB", "ABAB", "ABBA"]   # simulen el que entra l'usuari

        intent = 0
        obert = False
        while intent < INTENTS_MAXIMS and not obert:
            entrada = intents_fets[intent]
            intent += 1
            if entrada == CODI:
                obert = True
            else:
                print("Codi incorrecte. Queden", INTENTS_MAXIMS - intent)
        if obert:
            print("Obert a l'intent", intent)
        else:
            print("Bloquejat")
        ```

        Escriu `Codi incorrecte. Queden 2`, `Codi incorrecte. Queden 1` i `Obert a l'intent 3`. Amb tres intents fallits escriuria `Bloquejat`. A la micro:bit, l'entrada es construeix sumant `"A"` o `"B"` a una cadena cada vegada que es prem un botó, fins que té quatre lletres.

!!! example "P.10 ★★ Recompte de vots"
    Compta els vots de la llista `["A", "B", "A", "A", "B", "A", "B"]` i escriu el guanyador o `EMPAT`. Prova-ho també amb `["A", "B", "B", "A"]`.

    ??? success "Solució"
        ```python
        vots = ["A", "B", "A", "A", "B", "A", "B"]
        vots_a = 0
        vots_b = 0
        for v in vots:
            if v == "A":
                vots_a += 1
            elif v == "B":
                vots_b += 1
        if vots_a > vots_b:
            guanyador = "A"
        elif vots_b > vots_a:
            guanyador = "B"
        else:
            guanyador = "EMPAT"
        print("A:", vots_a, "B:", vots_b, "->", guanyador)
        ```

        Primera llista: `A: 4 B: 3 -> A`. Segona: `A: 2 B: 2 -> EMPAT`. L'`elif v == "B"` (en lloc d'un `else`) fa que un missatge estrany rebut per ràdio no compti com a vot per a B.

!!! example "P.11 ★★ Zones de distància"
    Amb les distàncies que ha mesurat el robot, `[80, 35, 12, 41, 15, 9, 60, 22]`, crea una llista amb la zona de cada mesura, com a la [pràctica 3](practiques/mbot2-3-obstacles.md): `"vermell"` per sota de 15 cm, `"groc"` de 15 a menys de 40 i `"verd"` de 40 o més. Compta també quantes mesures hi ha a cada zona.

    ??? success "Solució"
        ```python
        distancies = [80, 35, 12, 41, 15, 9, 60, 22]
        verd = 0
        groc = 0
        vermell = 0
        zones = []
        for d in distancies:
            if d < 15:
                vermell += 1
                zones.append("vermell")
            elif d < 40:
                groc += 1
                zones.append("groc")
            else:
                verd += 1
                zones.append("verd")
        print(zones)
        print("verd", verd, "groc", groc, "vermell", vermell)
        ```

        `['verd', 'groc', 'vermell', 'verd', 'groc', 'vermell', 'verd', 'groc']` i `verd 3 groc 3 vermell 2`. El 15 va a «groc» perquè la primera condició és `d < 15`.

!!! example "P.12 ★★ Cap on mira el robot?"
    Un robot que només gira 90° ha fet el recorregut `"DDEDDDE"` (`D` = 90° a la dreta, `E` = 90° a l'esquerra). Compta les lletres de cada tipus i calcula cap on mira al final, en graus entre 0 i 359 (0 = la direcció inicial).

    ??? success "Solució"
        ```python
        recorregut = "DDEDDDE"
        orientacio = 0
        for lletra in recorregut:
            if lletra == "D":
                orientacio += 90
            else:
                orientacio -= 90
        orientacio = orientacio % 360
        print("D:", recorregut.count("D"), "E:", recorregut.count("E"), "Orientació:", orientacio)
        ```

        `D: 5 E: 2 Orientació: 270`. Cinc girs a la dreta i dos a l'esquerra equivalen a tres girs a la dreta (270°), és a dir, el robot mira cap a l'esquerra de la direcció inicial. L'operador `%` (residu) fa que el resultat quedi sempre entre 0 i 359, també quan la suma és negativa.

!!! example "P.13 ★★ Podòmetre"
    La llista `passes = [0, 34, 88, 102, 95, 40, 0, 120]` té les passes de cada minut. Calcula el total, el màxim i **en quin minut** s'ha fet (el primer minut és l'1), i quants minuts no hi ha hagut moviment.

    ??? success "Solució"
        ```python
        passes = [0, 34, 88, 102, 95, 40, 0, 120]
        total = 0
        maxim = passes[0]
        minut_maxim = 1
        for i in range(len(passes)):
            total += passes[i]
            if passes[i] > maxim:
                maxim = passes[i]
                minut_maxim = i + 1
        quiet = 0
        for p in passes:
            if p == 0:
                quiet += 1
        print("Total:", total, "Màxim:", maxim, "al minut", minut_maxim, "Minuts quiets:", quiet)
        ```

        `Total: 479 Màxim: 120 al minut 8 Minuts quiets: 2`. Per saber la **posició** del màxim cal recórrer la llista amb índexs (`range(len(...))`); `i + 1` passa de l'índex (que comença a 0) al número de minut.

### Reptes

!!! example "P.14 ★★★ Puntuació amb penalitzacions"
    En una variant del joc de reflexos, la puntuació és la suma dels temps vàlids més 1000 ms per cada trampa (com menys, millor). Les rondes es guarden en una sola llista: `rondes = [320, "T", 415, "T", 290]`, on `"T"` és una trampa. Separa els temps vàlids en una llista nova, compta les trampes i calcula la puntuació.

    ??? success "Solució"
        ```python
        rondes = [320, "T", 415, "T", 290]
        PENALITZACIO = 1000
        valides = []
        trampes = 0
        for r in rondes:
            if r == "T":
                trampes += 1
            else:
                valides.append(r)
        puntuacio = 0
        for t in valides:
            puntuacio += t
        puntuacio += trampes * PENALITZACIO
        print("Vàlides:", valides, "Trampes:", trampes, "Puntuació:", puntuacio)
        ```

        `Vàlides: [320, 415, 290] Trampes: 2 Puntuació: 3025`. Mesclar nombres i text dins una llista funciona a Python, però **no a MakeCode**, on tots els elements d'una llista han de ser del mateix tipus. Allà guardaríeu les trampes com a `-1`, per exemple.

!!! example "P.15 ★★★ La ratxa més llarga"
    Amb `temperatures = [24, 26, 27, 25, 26, 28, 29, 27, 24, 26]`, troba quantes mesures **seguides** hi ha hagut, com a màxim, per damunt de 25 °C (repte 5).

    ??? success "Solució"
        ```python
        temperatures = [24, 26, 27, 25, 26, 28, 29, 27, 24, 26]
        LLINDAR = 25
        ratxa = 0
        ratxa_maxima = 0
        for t in temperatures:
            if t > LLINDAR:
                ratxa += 1
                if ratxa > ratxa_maxima:
                    ratxa_maxima = ratxa
            else:
                ratxa = 0
        print("Ratxa més llarga per damunt de", LLINDAR, ":", ratxa_maxima)
        ```

        El resultat és 4 (26, 28, 29, 27). El comptador `ratxa` torna a 0 cada vegada que una mesura no supera el llindar; `ratxa_maxima` recorda la més llarga. El 25 talla la primera ratxa perquè la condició és `> 25`.

!!! example "P.16 ★★★ El repartidor s'ha equivocat?"
    L'ordre correcte de les estacions és `["red", "green", "blue"]`. Escriu un programa que, a partir de la llista de colors per on ha passat el robot, digui `Ruta correcta`, `Error a l'estació N` (la primera que no coincideix) o `Ruta incompleta` (si totes coincideixen però en falten). Prova'l amb `["red", "green", "blue"]`, `["red", "blue", "green"]` i `["red", "green"]`.

    ??? success "Solució"
        ```python
        ordre = ["red", "green", "blue"]
        visitats = ["red", "blue", "green"]

        correcte = True
        posicio_error = 0
        if len(visitats) != len(ordre):
            correcte = False
        i = 0
        while i < len(visitats) and i < len(ordre) and posicio_error == 0:
            if visitats[i] != ordre[i]:
                correcte = False
                posicio_error = i + 1
            i += 1

        if correcte:
            print("Ruta correcta")
        elif posicio_error > 0:
            print("Error a l'estació", posicio_error)
        else:
            print("Ruta incompleta")
        ```

        Resultats: `Ruta correcta`, `Error a l'estació 2` i `Ruta incompleta`. El `while` s'atura en el primer error (`posicio_error` deixa de ser 0) i no es passa mai del final de cap de les dues llistes. Els noms dels colors (`"red"`, `"green"`…) són els que retorna `get_color_sta()` a la [pràctica 4](practiques/mbot2-4-seguidor-linia.md).

!!! example "P.17 ★★★ Les ordres del robot dibuixant"
    Per recórrer un polígon regular de `costats` costats, el robot avança i gira l'angle exterior, que és 360 dividit pel nombre de costats. Crea una llista d'ordres de text (`"straight 20"`, `"turn 120"`…) per a un polígon de costats de 20 cm. Quantes ordres té la llista d'un triangle? I d'un hexàgon?

    ??? success "Solució"
        ```python
        costats = 3
        COSTAT_CM = 20
        angle = 360 // costats
        ordres = []
        for i in range(costats):
            ordres.append("straight " + str(COSTAT_CM))
            ordres.append("turn " + str(angle))
        print(angle, len(ordres), ordres)
        ```

        Triangle: angle 120° i 6 ordres (`['straight 20', 'turn 120', 'straight 20', 'turn 120', …]`). Quadrat: 90° i 8 ordres. Hexàgon: 60° i 12 ordres. Al robot, cada ordre es convertiria en `mbot2.straight(20, velocitat)` o `mbot2.turn(angle, velocitat)`. Amb 7 costats, `360 // 7` dona 51 i la figura no tancaria del tot: per a aquest cas caldria la divisió amb decimals.

!!! example "P.18 ★★★ El rànquing dels tres millors"
    Es vol guardar només els tres millors temps (els més petits), ordenats de menor a major, sense fer servir `sort()`. Cada vegada que arriba un temps nou, s'ha de cercar la seva posició, inserir-lo i, si n'hi ha més de tres, treure el darrer. Prova-ho amb els temps 450, 380, 510, 365, 400 i 300, i escriu la llista després de cada un.

    ??? success "Solució"
        ```python
        millors = []
        for nou in [450, 380, 510, 365, 400, 300]:
            posicio = 0
            while posicio < len(millors) and millors[posicio] <= nou:
                posicio += 1
            millors.insert(posicio, nou)
            if len(millors) > 3:
                millors.pop()        # treu el darrer, el més lent
            print(nou, millors)
        ```

        ```text
        450 [450]
        380 [380, 450]
        510 [380, 450, 510]
        365 [365, 380, 450]
        400 [365, 380, 400]
        300 [300, 365, 380]
        ```

        El `while` avança mentre els temps de la llista siguin més petits o iguals que el nou; allà on s'atura és la posició on s'ha d'inserir. És una bona ampliació per al joc de reflexos.

!!! example "P.19 ★★ Dissenyar proves"
    Escriu sis proves per a la caixa forta del P.9 (codi `"ABBA"`, tres intents) amb el format de la [taula de proves](#la-taula-de-proves). Inclou-hi almenys un cas extrem i un cas límit.

    ??? success "Una solució possible"
        | # | Què feim | Resultat esperat |
        | --- | --- | --- |
        | 1 | Entram `ABBA` al primer intent | `Obert a l'intent 1` |
        | 2 | `AAAA` i després `ABBA` | Un avís (`Queden 2`) i `Obert a l'intent 2` |
        | 3 | Dos errors i `ABBA` al tercer intent (cas límit: el darrer intent permès) | Dos avisos i `Obert a l'intent 3` |
        | 4 | Tres errors | `Bloquejat`, sense demanar un quart intent |
        | 5 | `ABBA` després de quedar bloquejat | No s'obre |
        | 6 | Un codi de tres lletres, `ABB` (cas extrem) | No es dona per bo ni per dolent fins que té quatre lletres |

        Les proves 5 i 6 no les cobreix el programa del P.9 tal com és: dissenyar proves serveix precisament per descobrir què falta.

!!! example "P.20 ★★★ El resum complet"
    Ajunta en un sol programa per a VS Code tota la part d'analitzar i mostrar del joc de reflexos: a partir de `rondes = [320, 415, "T", 290, 610]`, separa trampes i temps vàlids i construeix el missatge final com l'exemple A. Comprova que dona el mateix resultat que la pregunta A.1.

    ??? success "Solució"
        ```python
        rondes = [320, 415, "T", 290, 610]
        LENT = 500
        temps = []
        trampes = 0
        for r in rondes:
            if r == "T":
                trampes += 1
            else:
                temps.append(r)

        if len(temps) == 0:
            resum = "CAP RONDA VALIDA"
        else:
            millor = temps[0]
            suma = 0
            lents = 0
            for t in temps:
                suma += t
                if t < millor:
                    millor = t
                if t >= LENT:
                    lents += 1
            resum = "MILLOR " + str(millor) + " MITJANA " + str(suma // len(temps))
            resum += " LENTS " + str(lents) + " TRAMPES " + str(trampes)
        print(resum)
        ```

        Escriu `MILLOR 290 MITJANA 408 LENTS 1 TRAMPES 1`, igual que a la placa. Aquesta és la feina de la sessió 4: quan l'anàlisi funciona a VS Code, només queda substituir la llista d'exemple per les dades reals del dispositiu.

## P.8. Ús de la intel·ligència artificial

Podeu fer servir un assistent d'IA, però **amb condicions**. El que s'avalua és que sabeu programar el dispositiu i explicar-ne el programa: a la demostració, el professor us demanarà que expliqueu o modifiqueu qualsevol part.

| Ús | Permès? |
| --- | --- |
| Demanar que **expliqui un missatge d'error** o per què un bloc no fa el que esperau | Sí, declarant-ho |
| Demanar que expliqui **què fa una línia** del Python que genera l'editor | Sí, declarant-ho |
| Demanar **idees de proves** per a la taula de proves (després les feis vosaltres) | Sí, declarant-ho |
| Revisar la **redacció** del document | Sí, declarant-ho |
| Demanar que escrigui el **programa** o una part sencera (la recollida, l'anàlisi…) | No |
| Demanar que faci el **diagrama de flux** | No |

!!! note "Declaració d'ús de la IA (al final del document)"
    Per a cada ús, indicau: quina eina, per a què, què li vàreu demanar (una frase) i què vàreu canviar o comprovar del que va respondre. Si no l'heu feta servir, escriviu-ho. Un ús permès i no declarat compta com a no permès.

!!! warning "La IA no coneix el vostre dispositiu"
    Els assistents d'IA solen confondre les llibreries de la micro:bit (MakeCode i MicroPython són diferents) i inventar funcions de l'mBot2 que no existeixen. Comprovau sempre qualsevol instrucció amb l'editor o amb les pràctiques d'aquesta web.

## P.9. Llista de comprovació abans de lliurar

- [ ] El programa es carrega al dispositiu i no comença fins que es prem el botó.
- [ ] Es compleixen els vuit requisits del [P.2](#p2-requisits-minims) (marcau al document on es compleix cada un).
- [ ] La llista es crea buida **una sola vegada** i s'omple amb dades reals del dispositiu.
- [ ] El programa no falla si la llista queda buida.
- [ ] Hi ha una ampliació pròpia, explicada al document.
- [ ] La taula de proves té 6 proves o més, amb casos extrems i límit.
- [ ] La taula blocs ↔ Python és la del vostre nivell i fa servir el Python del vostre editor.
- [ ] Hi ha la declaració d'ús de la IA.
- [ ] Els dos membres de la parella saben explicar totes les parts del programa.

## P.10. Rúbrica d'avaluació

Total: **10 punts**. El nivell triat no limita la nota: un nivell 1 ben fet pot treure la màxima puntuació. La demostració serveix per confirmar l'autoria: si un membre de la parella no sap explicar una part, la nota d'aquella part es pot rebaixar per a ell.

| Criteri | Excel·lent | Adequat | Insuficient |
| --- | --- | --- | --- |
| **Algorisme** (1 punt) | Diagrama de flux de les tres parts, coherent amb el programa final (1) | Diagrama incomplet o que no coincideix del tot amb el programa (0,5) | Sense diagrama o sense relació amb el programa (0) |
| **Funcionament** (3 punts) | El dispositiu fa el repte sencer de manera fiable i compleix els vuit requisits (3) | Funciona, però falla en algun cas o falten 1-2 requisits (1,5) | No funciona o falten tres requisits o més (0) |
| **Estructures de programació** (1,5 punts) | Bucles, condicionals, llista, comptador, acumulador i missatge ben triats i sense codi repetit innecessari (1,5) | Hi són, però amb codi repetit o alguna estructura mal triada (0,75) | Falten estructures o es fan servir malament (0) |
| **Proves** (1 punt) | 6 proves o més, amb casos extrems i límit, i errors detectats corregits (1) | Menys de 6 proves o només casos normals (0,5) | Sense taula de proves (0) |
| **Blocs ↔ Python** (1,5 punts) | Taula completa del nivell triat, amb explicacions correctes amb paraules pròpies (1,5) | Taula incompleta o amb alguna explicació incorrecta (0,75) | Sense taula o copiada sense entendre-la (0) |
| **Ampliació pròpia** (1 punt) | Ampliació que afegeix una funció útil i fa servir les dades de la llista (1) | Ampliació petita o només estètica (0,5) | Sense ampliació (0) |
| **Document, demostració i declaració de la IA** (1 punt) | Document clar, demostració fluida i declaració completa (1) | Algun d'aquests elements fluix (0,5) | Sense declaració o sense saber explicar el projecte (0) |

---

!!! quote "Fonts i llicència"
    Projecte elaborat per a aquesta web (enunciat, reptes, exemples resolts, exercicis, il·lustració i rúbrica propis), com a aplicació de les unitats 4 a 7, que segueixen el [curs de Python des de zero](https://youtu.be/Kp4Mvapo5kc) de Brais Moure (MoureDev), i de les [pràctiques amb dispositius](practiques/index.md). Les instruccions de la micro:bit segueixen la [documentació de MicroPython per a la micro:bit](https://microbit-micropython.readthedocs.io/) i les de l'mBot2, les mateixes fonts que les pràctiques 3 i 4 ([lbotics.at](https://www.lbotics.at/mbot2/mbot2-mit-python/grundlagen/fahrfunktionen) i el [manual de Python per a mBot2 i CyberPi](https://robocoast.tech/wp-content/uploads/2023/05/MakeBlock-mBot2-Python-Booklet-v4-1.pdf)). Els dos exemples resolts s'han provat amb simulacions de les llibreries, no amb els dispositius reals; els exercicis del P.7 s'han executat amb Python 3. La plantilla del document és pròpia i s'ha generat amb Pandoc a partir d'un original en Markdown. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
