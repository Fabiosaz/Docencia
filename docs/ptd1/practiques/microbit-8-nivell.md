# Pràctica 8. El nivell de bombolla

Convertiràs la micro:bit en un **nivell de bombolla** com el que fan servir els paletes i els fusters: un LED de la pantalla farà de bombolla i es mourà cap al costat més alt quan inclinis la placa. L'objectiu de la pràctica no és només que funcioni, sinó que el programa estigui **dividit en funcions** petites, cada una amb una feina, i que les funcions de càlcul les puguis **provar a l'ordinador** abans de passar-les a la placa.

| Fitxa de la pràctica | |
| --- | --- |
| **Dispositiu** | micro:bit (o el simulador de MakeCode) |
| **Eines** | [MakeCode](https://makecode.microbit.org/) (nivells 1 i 2) · [Editor de Python de la micro:bit](https://python.microbit.org/) (nivell 3 i ampliacions) · Visual Studio Code (proves de les funcions) |
| **Unitats relacionades** | 4 (condicionals) i 10 (funcions); exercicis [B10.17](../u10-exercicis.md#b102-funcions-que-retornen-un-valor) i [B10.34](../u10-exercicis.md#b105-dividir-un-programa-en-funcions) |
| **Durada orientativa** | 3 sessions |
| **Nivells** | Tria'n un: 1, 2 o 3. Consulta la [presentació de les pràctiques](index.md) |

## Com funciona l'acceleròmetre

La micro:bit té un **acceleròmetre**: un sensor que mesura l'acceleració en tres eixos. Quan la placa està quieta, l'única acceleració que mesura és la de la **gravetat**, i com es reparteix entre els eixos depèn de com està inclinada. Per això serveix per saber la inclinació.

- A l'Editor de Python, `accelerometer.get_x()` i `accelerometer.get_y()` tornen l'acceleració en **mil·lèsimes de g** (*milli-g*), com a enter positiu o negatiu. Amb la placa plana sobre la taula, tots dos valen gairebé 0.
- L'eix **x** canvia quan inclines la placa cap a l'esquerra o la dreta, i l'eix **y**, quan la inclines cap endavant o cap enrere.
- Inclinant la placa a poc a poc, els valors poden arribar a uns ±1000 (la gravetat sencera sobre un eix, quan la placa està de cantell).

!!! warning "Comprova el sentit amb la teva placa"
    La documentació consultada no diu quin sentit d'inclinació dona valors positius. Als exemples oficials, `x` és positiu en inclinar la placa cap a la **dreta**. Al Pas 2 ho comprovaràs, i si la bombolla es mou al revés només hauràs de canviar un signe: és un dels avantatges de tenir el càlcul en una funció.

## Pas 0. El programa, dividit en funcions

En un nivell de veritat, la bombolla puja cap al costat **més alt**. Si la placa s'inclina cap a la dreta, la bombolla se'n va cap a l'esquerra: per això es fa servir el valor **canviat de signe** (`-x`).

| Funció | Què rep | Què torna | Es pot provar a l'ordinador? |
| --- | --- | --- | --- |
| `limita(valor, minim, maxim)` | Un nombre i un interval | El nombre, retallat a l'interval | Sí |
| `a_posicio(acceleracio, sensibilitat=250)` | Una lectura en mil·lèsimes de g | Una columna o fila de **0 a 4** (el 2 és el centre) | Sí |
| `anivellat(x, y, tolerancia=60)` | Les dues lectures | `True` si totes dues són prop de 0 | Sí |
| `dibuixa(columna, fila)` | Una posició | Res: esborra la pantalla i encén aquell LED | No: necessita la placa |

<figure markdown="span">
  ![Esquema del programa del nivell de bombolla dividit en funcions](img/nivell-funcions.svg){ width="720" }
  <figcaption>Les lectures de l'acceleròmetre passen per <code>a_posicio</code>, que torna la columna i la fila de la bombolla; <code>dibuixa</code> encén aquell LED i <code>anivellat</code> decideix si s'ha de mostrar la icona.</figcaption>
</figure>

La fórmula d'`a_posicio`: es divideix la lectura entre la **sensibilitat** (quantes mil·lèsimes de g fan moure la bombolla un LED), es converteix en enter i se suma al centre (2). Amb sensibilitat 250, una lectura de 600 dona `2 + int(600 / 250) = 2 + 2 = 4`, la vora dreta. Si la lectura és molt gran, el resultat podria sortir de la pantalla: per això es passa per `limita(…, 0, 4)`.

## Pas 1. Prova les funcions a l'ordinador

Abans de tocar la placa, escriu les tres funcions de càlcul a **Visual Studio Code** i prova-les amb `assert`, com a l'exercici [B10.34](../u10-exercicis.md#b105-dividir-un-programa-en-funcions). Pensa primer els resultats esperats: la placa plana (0), una mica inclinada (100, 300, -300), molt inclinada (600, 1500, -1500) i els casos límit (250, 249).

??? success "Solució: `nivell_proves.py`"
    ```python
    def limita(valor, minim, maxim):
        if valor < minim:
            return minim
        if valor > maxim:
            return maxim
        return valor


    def a_posicio(acceleracio, sensibilitat=250):
        return limita(2 + int(acceleracio / sensibilitat), 0, 4)


    def anivellat(x, y, tolerancia=60):
        return abs(x) <= tolerancia and abs(y) <= tolerancia


    # Proves de limita
    assert limita(-3, 0, 4) == 0
    assert limita(2, 0, 4) == 2
    assert limita(9, 0, 4) == 4

    # Proves de a_posicio
    assert a_posicio(0) == 2          # plana: centre
    assert a_posicio(100) == 2        # poc inclinada: encara al centre
    assert a_posicio(249) == 2        # just abans de moure's
    assert a_posicio(250) == 3        # un LED
    assert a_posicio(-300) == 1
    assert a_posicio(600) == 4
    assert a_posicio(1500) == 4       # retallat a la vora
    assert a_posicio(-1500) == 0
    assert a_posicio(300, sensibilitat=100) == 4   # més sensible

    # Proves de anivellat
    assert anivellat(0, 0)
    assert anivellat(60, -60)
    assert not anivellat(61, 0)
    assert not anivellat(0, -200)

    print("Totes les proves han passat")
    ```

    `int()` talla els decimals cap a zero: `int(0.9)` i `int(-0.9)` donen 0. Per això la bombolla es queda al centre mentre la lectura és entre -249 i 249: una «zona morta» que evita que tremoli quan la placa està gairebé plana.

!!! question "Pregunta 8.1. Per què a l'ordinador?"
    Quina avantatja té provar `a_posicio` a VS Code en lloc de fer-ho directament amb la placa?

    ??? success "Resposta"
        A l'ordinador pots provar valors exactes (249, 250, 1500…) i repetir totes les proves en un segon cada vegada que canvies la funció. Amb la placa no pots aconseguir una lectura exacta de 250 i no saps si un error ve del càlcul, del sensor o de com l'has inclinada. Les funcions que **no** depenen del dispositiu (reben valors i tornen valors) es poden provar així; és una raó de pes per separar el càlcul de la lectura i del dibuix.

## Pas 2. El nivell a la placa

=== "Nivell 1. Blocs"

    1. A MakeCode, obre **Advanced → Functions** i fes **Make a Function…**. Crea la funció **dibuixa** amb dos paràmetres numèrics, `columna` i `fila`, que faci **clear screen** i **plot x `columna` y `fila`**.
    2. Crea la funció **a posicio** amb un paràmetre numèric `acceleracio`. Ha de calcular `2 + acceleracio ÷ 250`, arrodonir-ho (bloc **round**), retallar-ho entre 0 i 4 amb dos **si** i tornar-ho amb el bloc **return**. Amb **round**, la bombolla es mou a partir de 125 mil·lèsimes de g en lloc de 250: és normal que no coincideixi exactament amb el Python del Pas 1.
    3. Dins **forever**, crida **dibuixa** amb **a posicio** de `0 − acceleration (mg) x` i **a posicio** de `0 − acceleration (mg) y`, i afegeix una pausa de 100 ms.
    4. Inclina la placa (o mou el ratolí damunt la placa del simulador) i comprova cap a on va la bombolla.
    5. Obre la vista **Python** i localitza el `def` de cada funció i les crides.

    Si a la teva versió de MakeCode no pots afegir paràmetres o el bloc **return** a la funció, fes servir variables: una funció **calcula posicio** que llegeix la variable `acceleracio` i guarda el resultat a la variable `posicio`. Funciona igual, però la funció depèn de variables globals (vegeu la unitat 10, apartat 10.5).

=== "Nivell 2. Blocs → Python"

    Fes el Pas 2 amb blocs i, a partir de les ampliacions, continua a l'Editor de Python amb les funcions del Pas 1.

=== "Nivell 3. Python directe"

    Copia a l'Editor de Python les funcions del Pas 1 **sense les proves** (la placa no les necessita) i afegeix-hi `dibuixa(columna, fila)` i el bucle principal. Necessitaràs `accelerometer.get_x()`, `accelerometer.get_y()`, `display.clear()`, `display.set_pixel(x, y, 9)` i `sleep(100)`.

??? success "Solució a l'Editor de Python"
    ```python
    from microbit import *

    SENSIBILITAT = 250   # mil·lèsimes de g per LED


    def limita(valor, minim, maxim):
        if valor < minim:
            return minim
        if valor > maxim:
            return maxim
        return valor


    def a_posicio(acceleracio, sensibilitat=SENSIBILITAT):
        return limita(2 + int(acceleracio / sensibilitat), 0, 4)


    def dibuixa(columna, fila):
        display.clear()
        display.set_pixel(columna, fila, 9)


    while True:
        x = accelerometer.get_x()
        y = accelerometer.get_y()
        dibuixa(a_posicio(-x), a_posicio(-y))
        sleep(100)
    ```

    El bucle principal té quatre línies i es llegeix gairebé com una frase. Si la bombolla va cap al costat baix en lloc de l'alt en un dels eixos, lleva el signe `-` d'aquell eix: no cal tocar cap funció.

!!! question "Pregunta 8.2. La sensibilitat"
    Canvia `SENSIBILITAT` a 100 i després a 500. Què passa? Quin valor faries servir per anivellar un prestatge i quin per a un joc?

    ??? success "Resposta"
        Amb 100, la bombolla arriba a la vora amb molt poca inclinació (300 mil·lèsimes de g ja és la vora): és molt sensible però tremola. Amb 500 cal inclinar molt la placa per moure-la un LED. Per anivellar un prestatge interessa un valor petit (detectar inclinacions petites); per a un joc, un de més gran, que faci el control més suau. Gràcies al paràmetre, canviar-ho és canviar un sol nombre.

## Pas 3. Ampliacions

!!! example "Ampliació 3.1. Anivellat!"
    Quan la placa estigui anivellada (funció `anivellat`), en lloc de la bombolla s'ha de mostrar la icona `Image.YES`. Fes-ho afegint un `if` al bucle principal, sense canviar `dibuixa`.

    ??? success "Solució (el bucle principal)"
        ```python
        def anivellat(x, y, tolerancia=60):
            return abs(x) <= tolerancia and abs(y) <= tolerancia


        while True:
            x = accelerometer.get_x()
            y = accelerometer.get_y()
            if anivellat(x, y):
                display.show(Image.YES)
            else:
                dibuixa(a_posicio(-x), a_posicio(-y))
            sleep(100)
        ```

        Amb una tolerància de 60 mil·lèsimes de g, la placa es considera anivellada si la inclinació és d'uns 3 graus o menys en cada eix (perquè el sinus de 3° és aproximadament 0,05). Si costa massa aconseguir-ho, augmenta la tolerància.

!!! example "Ampliació 3.2. Una lectura més estable"
    Les lectures de l'acceleròmetre tremolen una mica encara que la placa estigui quieta. Escriu la funció `llegeix_mitjana(n=5)`, que faci `n` lectures de cada eix amb 10 ms entre lectura i lectura i **torni la mitjana de x i la de y** (dos valors). Fes-la servir al bucle principal.

    ??? success "Solució"
        ```python
        def llegeix_mitjana(n=5):
            suma_x = 0
            suma_y = 0
            for i in range(n):
                suma_x += accelerometer.get_x()
                suma_y += accelerometer.get_y()
                sleep(10)
            return suma_x // n, suma_y // n


        while True:
            x, y = llegeix_mitjana()
            if anivellat(x, y):
                display.show(Image.YES)
            else:
                dibuixa(a_posicio(-x), a_posicio(-y))
            sleep(50)
        ```

        Una funció pot tornar dos valors (una tupla) i el programa els recull en dues variables, com a l'exercici [B10.20](../u10-exercicis.md#b103-parametres-valors-per-defecte-i-diversos-resultats). Fer la mitjana és un **filtre**: com més lectures, més estable però més lent a reaccionar.

!!! example "Ampliació 3.3. Sensibilitat amb els botons"
    Amb el botó **A** la sensibilitat ha de passar a la meitat (més sensible) i amb el **B**, al doble, entre 50 i 800. Cada vegada que canviï, s'ha de mostrar el valor nou. Fes servir `limita` per no sortir de l'interval.

    ??? success "Solució (el bucle principal)"
        ```python
        sensibilitat = 250

        while True:
            if button_a.was_pressed():
                sensibilitat = limita(sensibilitat // 2, 50, 800)
                display.scroll(str(sensibilitat))
            if button_b.was_pressed():
                sensibilitat = limita(sensibilitat * 2, 50, 800)
                display.scroll(str(sensibilitat))

            x, y = llegeix_mitjana()
            if anivellat(x, y):
                display.show(Image.YES)
            else:
                dibuixa(a_posicio(-x, sensibilitat), a_posicio(-y, sensibilitat))
            sleep(50)
        ```

        `limita` s'ha escrit una vegada i ja s'ha fet servir per a dues coses diferents (la posició i la sensibilitat). La sensibilitat es passa com a **argument** a `a_posicio`: no cal `global`, perquè el bucle principal no és dins cap funció.

## Repte final

!!! example "Repte. Duu la bombolla a la diana"
    Converteix el nivell en un joc: un LED més tènue (brillantor 3) marca una **diana** en una posició a l'atzar i el jugador hi ha de dur la bombolla inclinant la placa. Quan la bombolla és sobre la diana, se suma un punt i en surt una de nova. Al cap de 30 segons, es mostra la puntuació.

    Organitza-ho en funcions: `nova_diana()` (torna una columna i una fila a l'atzar, que no sigui el centre), `dibuixa_joc(bombolla, diana)` i `temps_acabat(inici, durada)` (torna `True` o `False` a partir de `running_time()`). Prova `temps_acabat` a l'ordinador passant-li temps inventats. Documenta les proves en una taula com la de la unitat 8.

    ??? success "Una solució possible"
        ```python
        from microbit import *
        import random

        DURADA = 30000   # mil·lisegons


        def limita(valor, minim, maxim):
            if valor < minim:
                return minim
            if valor > maxim:
                return maxim
            return valor


        def a_posicio(acceleracio, sensibilitat=200):
            return limita(2 + int(acceleracio / sensibilitat), 0, 4)


        def nova_diana():
            columna, fila = 2, 2
            while (columna, fila) == (2, 2):
                columna = random.randint(0, 4)
                fila = random.randint(0, 4)
            return columna, fila


        def dibuixa_joc(bombolla, diana):
            display.clear()
            display.set_pixel(diana[0], diana[1], 3)
            display.set_pixel(bombolla[0], bombolla[1], 9)


        def temps_acabat(inici, durada, ara):
            return ara - inici >= durada


        punts = 0
        diana = nova_diana()
        inici = running_time()
        while not temps_acabat(inici, DURADA, running_time()):
            bombolla = (a_posicio(-accelerometer.get_x()), a_posicio(-accelerometer.get_y()))
            if bombolla == diana:
                punts += 1
                diana = nova_diana()
            dibuixa_joc(bombolla, diana)
            sleep(100)

        display.scroll("PUNTS " + str(punts), loop=True)
        ```

        A `temps_acabat` s'hi ha afegit el paràmetre `ara` en lloc de cridar `running_time()` a dins: així la funció no depèn de la placa i es pot provar a l'ordinador (`temps_acabat(1000, 30000, 31000)` ha de tornar `True`, i amb `30999`, `False`). La bombolla i la diana es guarden com a **tuples** `(columna, fila)`, i dues tuples es comparen amb `==` element a element.

---

!!! quote "Fonts i llicència"
    Pràctica de creació pròpia (enunciat, solucions i il·lustració). Les instruccions de MicroPython segueixen la [documentació de l'acceleròmetre de MicroPython per a la micro:bit](https://microbit-micropython.readthedocs.io/en/stable/accelerometer.html) (unitats en *milli-g* i rang per defecte de ±2000 mg) i el [tutorial de moviment](https://bbcmicrobitmicropython.readthedocs.io/en/stable/tutorials/movement.html) (del qual s'ha deduït el sentit de l'eix x); les funcions de MakeCode, la guia [Writing Functions](https://makecode.microbit.org/courses/blocks-to-javascript/writing-functions). Les proves del Pas 1 s'han executat amb Python 3; els programes de la placa s'han comprovat amb una simulació de les funcions de MicroPython, no amb una micro:bit real ni amb MakeCode, i els noms dels blocs de MakeCode s'han de comprovar a l'editor. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
