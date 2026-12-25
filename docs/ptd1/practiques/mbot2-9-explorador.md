# Pràctica 9. El robot explorador

A la [pràctica 3](mbot2-3-obstacles.md), quan l'mBot2 trobava un obstacle, girava sempre 90°. Ara el faràs més intel·ligent: quan trobi un obstacle, s'aturarà, **mirarà en cinc direccions**, guardarà les distàncies en una llista i girarà cap a la que tengui **més espai lliure**. És, de manera molt simplificada, el que fan els robots aspiradors i els vehicles que exploren un terreny desconegut.

El programa és massa llarg per escriure'l tot seguit: el construiràs **funció a funció**, i les funcions que no depenen del robot les provaràs primer a l'ordinador.

| Fitxa de la pràctica | |
| --- | --- |
| **Dispositiu** | mBot2 amb CyberPi i sensor d'ultrasons |
| **Eines** | [mBlock](https://mblock.cc/) (blocs o Python) · Visual Studio Code (proves de les funcions) |
| **Material** | Un espai a terra amb unes quantes caixes o llibres com a obstacles |
| **Unitats relacionades** | 5 (bucles), 7 (llistes) i 10 (funcions); exercicis [B10.30](../u10-exercicis.md#b104-funcions-amb-cadenes-i-llistes), [B10.45](../u10-exercicis.md#b107-funcions-als-dispositius-microbit-i-mbot2) i [B10.46](../u10-exercicis.md#b107-funcions-als-dispositius-microbit-i-mbot2) |
| **Durada orientativa** | 3-4 sessions |
| **Nivells** | Tria'n un: 1, 2 o 3. Consulta la [presentació de les pràctiques](index.md) |

## Pas 0. El programa, dividit en funcions

<figure markdown="span">
  ![Vista des de dalt de l'mBot2 mesurant la distància en cinc direccions](img/explorador-escaneig.svg){ width="720" }
  <figcaption>L'escaneig: el robot mesura a -60°, -30°, 0°, 30° i 60°, guarda les cinc distàncies en una llista i tria la posició de la més gran.</figcaption>
</figure>

| Funció | Què rep | Què torna | Depèn del robot? |
| --- | --- | --- | --- |
| `color_distancia(d)` | Una distància en cm | Un color `(vermell, verd, blau)` | No |
| `millor_direccio(distancies)` | La llista de distàncies | La **posició** de la més gran | No |
| `angle_de(posicio, passos=5, pas=30)` | Una posició de la llista | L'angle de gir respecte de davant (-60 a 60) | No |
| `gira(graus)` | Un angle | Res: gira i espera que acabi | Sí |
| `mesura(n=3)` | Quantes lectures fer | La mitjana de `n` lectures de l'ultrasons | Sí |
| `escaneja(passos=5, pas=30)` | Quantes direccions i quants graus entre elles | La llista de distàncies, d'esquerra a dreta | Sí |

Amb aquestes funcions, el programa principal queda així, escrit en pseudocodi:

```text
espera el botó A
per sempre:
    d ← mesura()
    posa el LED del color de color_distancia(d)
    si d < 20:
        atura't
        distancies ← escaneja()
        i ← millor_direccio(distancies)
        si distancies[i] < 20: gira(180)       (no hi ha sortida: tomba)
        si no: gira(angle_de(i))
    si no:
        avança
```

Fixa't que el pseudocodi es pot escriure **abans** de tenir cap funció feta: és el **disseny descendent** de la unitat 8.

## Pas 1. Les funcions que no depenen del robot

Escriu `color_distancia`, `millor_direccio` i `angle_de` a **Visual Studio Code** i prova-les amb `assert`. Pensa primer quins resultats esperes: per a `angle_de`, amb 5 passos de 30°, la posició 0 és la més a l'esquerra (-60°), la 2 és davant (0°) i la 4, la més a la dreta (60°).

??? success "Solució: `explorador_proves.py`"
    ```python
    VERMELL = (255, 0, 0)
    GROC = (255, 200, 0)
    VERD = (0, 255, 0)


    def color_distancia(d):
        if d < 20:
            return VERMELL
        if d < 50:
            return GROC
        return VERD


    def millor_direccio(distancies):
        millor = 0
        for i in range(1, len(distancies)):
            if distancies[i] > distancies[millor]:
                millor = i
        return millor


    def angle_de(posicio, passos=5, pas=30):
        return (posicio - passos // 2) * pas


    # Proves
    assert color_distancia(19) == VERMELL
    assert color_distancia(20) == GROC
    assert color_distancia(49) == GROC
    assert color_distancia(50) == VERD

    assert millor_direccio([35, 80, 12, 150, 60]) == 3
    assert millor_direccio([10, 10, 10, 10, 10]) == 0      # empat: la primera
    assert millor_direccio([5, 9, 300]) == 2

    assert angle_de(0) == -60
    assert angle_de(2) == 0
    assert angle_de(4) == 60
    assert angle_de(3) == 30
    assert angle_de(0, passos=7, pas=20) == -60
    assert angle_de(6, passos=7, pas=20) == 60

    print("Totes les proves han passat")
    ```

    `passos // 2` és la posició del centre (2 amb 5 passos, 3 amb 7). Restant-la, les posicions de l'esquerra donen nombres negatius, que és el que fa servir `mbot2.turn()` per girar a l'esquerra.

!!! question "Pregunta 9.1. L'empat"
    Si les cinc distàncies són iguals, `millor_direccio` torna 0 i el robot gira 60° a l'esquerra. Com ho canviaries perquè, en cas d'empat, prefereixi seguir **recte**?

    ??? success "Resposta"
        Una manera és començar la cerca pel centre, i canviar només si se'n troba una de **més gran**:

        ```python
        def millor_direccio(distancies):
            millor = len(distancies) // 2          # comença pel centre
            for i in range(len(distancies)):
                if distancies[i] > distancies[millor]:
                    millor = i
            return millor
        ```

        Ara `millor_direccio([10, 10, 10, 10, 10])` torna 2, la de davant. Com que tens les proves amb `assert`, després del canvi les tornes a executar i veus a l'instant quina deixa de complir-se (la de l'empat, que ara s'ha d'escriure `== 2`).

## Pas 2. Les funcions que mouen el robot

=== "Nivell 1. Blocs"

    1. A mBlock, obre la categoria **My Blocks** (*Els meus blocs*) i fes **Make a Block**. Crea el bloc **gira** amb una entrada numèrica `graus`: dins, posa el bloc de girar l'mBot2 els `graus` indicats i una espera d'1 segon.
    2. Crea el bloc **escaneja**: ha de buidar la llista `distancies`, girar `-60`, i repetir 5 vegades «afegeix la distància de l'ultrasons a la llista, gira 30». Al final, ha de tornar a mirar endavant.
    3. Els blocs propis d'mBlock **no tornen cap valor**: per això **escaneja** deixa el resultat a la llista `distancies`, i un altre bloc, **millor direccio**, pot deixar la posició a una variable `index`.
    4. Prova **escaneja** tot sol, en prémer el botó A, i mostra la llista a la pantalla de CyberPi.
    5. Obre la vista de **Python** i busca com s'han traduït els teus blocs.

=== "Nivell 2. Blocs → Python"

    Fes **gira** i **escaneja** amb blocs, passa a la vista **Python** i escriu-hi les funcions del Pas 1 i el programa principal.

=== "Nivell 3. Python directe"

    Necessitaràs `mbuild.ultrasonic2.get()` (distància en cm), `mbot2.turn(graus, velocitat)`, `mbot2.forward(velocitat)`, `mbot2.EM_stop()`, `cyberpi.led.on(vermell, verd, blau)`, `cyberpi.console.println(text)` i `time.sleep(segons)`.

!!! warning "Abans de provar l'escaneig"
    Com a la [pràctica 7](mbot2-7-gravadora.md), `mbot2.turn()` potser no espera que el gir s'acabi abans de passar a la instrucció següent. Per això `gira()` hi afegeix una pausa. Si el robot mesura abans d'haver acabat de girar, les distàncies no corresponen a la direcció que toca: augmenta la pausa. Com que la pausa és dins la funció, només l'has de canviar en **un** lloc.

??? success "Solució en Python (les funcions del robot)"
    ```python
    import cyberpi, mbot2, mbuild, time

    VELOCITAT = 40
    PAUSA_GIR = 1        # segons


    def gira(graus):
        mbot2.turn(graus, VELOCITAT)
        time.sleep(PAUSA_GIR)


    def mesura(n=3):
        suma = 0
        for i in range(n):
            suma += mbuild.ultrasonic2.get()
            time.sleep(0.05)
        return suma / n


    def escaneja(passos=5, pas=30):
        distancies = []
        inici = -(passos // 2) * pas
        gira(inici)                       # es posa mirant a l'esquerra
        for i in range(passos):
            distancies.append(mesura())
            if i < passos - 1:
                gira(pas)                 # passa a la direcció següent
        gira(inici)                       # torna a mirar endavant
        return distancies
    ```

    Després de la darrera mesura el robot mira a la dreta (60°); per tornar endavant ha de girar -60°, que és el mateix angle que el de l'inici. `mesura()` fa la mitjana de tres lectures perquè l'ultrasons de vegades dona un valor estrany (per exemple, quan el so rebota en un objecte inclinat).

## Pas 3. Tot junt

??? success "Solució completa en Python"
    ```python
    import cyberpi, mbot2, mbuild, time

    VELOCITAT = 40
    PAUSA_GIR = 1          # segons
    DISTANCIA_MINIMA = 20  # cm

    VERMELL = (255, 0, 0)
    GROC = (255, 200, 0)
    VERD = (0, 255, 0)


    # Funcions que no depenen del robot (provades a VS Code)

    def color_distancia(d):
        if d < DISTANCIA_MINIMA:
            return VERMELL
        if d < 50:
            return GROC
        return VERD


    def millor_direccio(distancies):
        millor = len(distancies) // 2     # en cas d'empat, recte (pregunta 9.1)
        for i in range(len(distancies)):
            if distancies[i] > distancies[millor]:
                millor = i
        return millor


    def angle_de(posicio, passos=5, pas=30):
        return (posicio - passos // 2) * pas


    # Funcions del robot

    def gira(graus):
        mbot2.turn(graus, VELOCITAT)
        time.sleep(PAUSA_GIR)


    def mesura(n=3):
        suma = 0
        for i in range(n):
            suma += mbuild.ultrasonic2.get()
            time.sleep(0.05)
        return suma / n


    def escaneja(passos=5, pas=30):
        distancies = []
        inici = -(passos // 2) * pas
        gira(inici)
        for i in range(passos):
            distancies.append(mesura())
            if i < passos - 1:
                gira(pas)
        gira(inici)
        return distancies


    # Programa principal

    cyberpi.console.println("A: comença")
    while not cyberpi.controller.is_press("a"):
        pass

    while True:
        d = mesura()
        r, g, b = color_distancia(d)
        cyberpi.led.on(r, g, b)

        if d < DISTANCIA_MINIMA:
            mbot2.EM_stop()
            distancies = escaneja()
            i = millor_direccio(distancies)
            if distancies[i] < DISTANCIA_MINIMA:
                cyberpi.console.println("Sense sortida")
                gira(180)
            else:
                cyberpi.console.println("Gir " + str(angle_de(i)))
                gira(angle_de(i))
        else:
            mbot2.forward(VELOCITAT)
    ```

    Compara el programa principal amb el pseudocodi del Pas 0: és gairebé línia per línia el mateix. Aquesta és la gran avantatja de les funcions: el programa principal explica **què** fa el robot, i cada funció amaga **com** ho fa.

!!! question "Pregunta 9.2. Una funció, dos llocs"
    `DISTANCIA_MINIMA` es fa servir a `color_distancia` i al programa principal. Què passaria si en un lloc escrivissis 20 i a l'altre 25?

    ??? success "Resposta"
        Entre 20 i 25 cm el LED estaria groc però el robot s'aturaria a escanejar (o al revés, segons quin fos més gran), i el color ja no indicaria el que farà el robot. Una **constant** amb nom garanteix que el mateix valor es fa servir a tot arreu i que, si s'ha de canviar, es canvia en un sol lloc.

## Pas 4. Ampliacions

!!! example "Ampliació 4.1. Més direccions"
    Fes que el robot escanegi **7 direccions separades 20°** en lloc de 5 de 30°. Quines línies has de canviar? Prova-ho i compara: troba millor la sortida? Tarda més?

    ??? success "Solució"
        Només s'han de canviar els **arguments** de dues crides del programa principal; cap funció no canvia:

        ```python
        distancies = escaneja(7, 20)
        i = millor_direccio(distancies)
        # ...
        gira(angle_de(i, 7, 20))
        ```

        Amb 7 direccions el robot va de -60° a 60° igual, però amb més precisió: pot trobar un forat estret que amb 30° entre mesures quedava entre dues direccions. A canvi, cada escaneig fa més girs i mesures i tarda més. És un compromís com el de la velocitat i la precisió del [seguidor de línia](mbot2-4-seguidor-linia.md). Millor encara: guarda els dos valors en constants (`PASSOS = 7`, `PAS = 20`) i passa-les a totes dues funcions.

!!! example "Ampliació 4.2. El diari de l'explorador"
    Guarda en una llista `girs` l'angle de cada gir que fa el robot després d'escanejar (180 si no hi havia sortida). Quan es premi el botó **B**, el robot s'ha d'aturar i mostrar quants escanejos ha fet, quants girs a l'esquerra, quants a la dreta i quantes vegades ha hagut de tombar. Escriu la funció `resum_girs(girs)`, que **torni** aquests quatre nombres, i prova-la a VS Code amb una llista inventada.

    ??? success "Solució"
        ```python
        def resum_girs(girs):
            esquerra = 0
            dreta = 0
            tombs = 0
            for angle in girs:
                if angle == 180:
                    tombs += 1
                elif angle < 0:
                    esquerra += 1
                elif angle > 0:
                    dreta += 1
            return len(girs), esquerra, dreta, tombs


        assert resum_girs([30, -60, 180, 0, 60, -30]) == (6, 2, 2, 1)
        assert resum_girs([]) == (0, 0, 0, 0)
        ```

        Al programa principal, després de cada gir s'afegeix `girs.append(angle)` i, dins el `while True`:

        ```python
        if cyberpi.controller.is_press("b"):
            mbot2.EM_stop()
            total, esq, dre, tombs = resum_girs(girs)
            cyberpi.console.println("Escanejos: " + str(total))
            cyberpi.console.println("E " + str(esq) + "  D " + str(dre) + "  T " + str(tombs))
            break
        ```

        Un gir de 0° (la millor direcció era davant) compta com a escaneig, però no com a gir a cap costat. Comprova que el total coincideix amb la suma de les tres categories més els girs de 0°.

!!! example "Ampliació 4.3. Prudència a prop de les parets"
    Escriu la funció `velocitat_segons(d)`, que torni una velocitat més baixa com més a prop hi hagi un obstacle: 20 per sota de 40 cm, 40 entre 40 i 100 cm i 60 a partir de 100 cm. Fes-la servir a `mbot2.forward()` i prova-la abans amb `assert`.

    ??? success "Solució"
        ```python
        def velocitat_segons(d):
            if d < 40:
                return 20
            if d < 100:
                return 40
            return 60


        assert velocitat_segons(39) == 20
        assert velocitat_segons(40) == 40
        assert velocitat_segons(99) == 40
        assert velocitat_segons(100) == 60
        ```

        Al programa principal, `mbot2.forward(VELOCITAT)` passa a ser `mbot2.forward(velocitat_segons(d))`. Com que la distància ja s'ha mesurat al principi del bucle, no cal tornar-la a llegir.

## Repte final

!!! example "Repte. Surt del laberint"
    Construïu amb caixes un laberint senzill (un passadís amb dos o tres girs i un final obert) i cronometrau quant tarda el robot a sortir-ne. Ajustau `DISTANCIA_MINIMA`, la velocitat i el nombre de direccions de l'escaneig, i anotau cada prova en una taula (valors provats, temps, si ha sortit o no, què ha fallat), com les taules de proves de la unitat 8. Al document de la pràctica, explicau quina funció heu hagut de modificar per a cada millora i per què no n'heu hagut de tocar cap altra.

---

!!! quote "Fonts i llicència"
    Pràctica de creació pròpia (enunciat, solucions i il·lustració), que amplia la [pràctica 3](mbot2-3-obstacles.md). Les instruccions de Python per a l'mBot2 són les mateixes de les pràctiques 3, 4 i 7, contrastades amb les referències de [lbotics.at](https://www.lbotics.at/mbot2/mbot2-mit-python/grundlagen/ultra-sonic-sensor-2) i el [manual de Python per a mBot2 i CyberPi](https://robocoast.tech/wp-content/uploads/2023/05/MakeBlock-mBot2-Python-Booklet-v4-1.pdf). Les funcions del Pas 1 i les ampliacions s'han executat amb Python 3; el programa del robot s'ha comprovat amb una simulació de les llibreries, no amb un robot real: el sentit dels girs i la pausa necessària després de cada gir s'han de comprovar amb el vostre mBot2. El nom i el funcionament de la categoria **My Blocks** d'mBlock no s'han comprovat a la versió actual de l'editor. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
