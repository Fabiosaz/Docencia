# Unitat 7. Banc d'exercicis de llistes, taules i col·leccions

Aquest banc completa els exercicis de la [unitat 7](u7-arrays.md) amb 34 exercicis més, ordenats per tipus i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una operació de la unitat (accedir, afegir, recórrer). |
| ★★ | Mitjà | Combinar un recorregut amb comptadors, condicions o una segona llista. |
| ★★★ | Repte | Pensar l'algorisme abans d'escriure'l: ordenar, fusionar, comprovar una taula sencera. |

Els exercicis de l'apartat B7.1 es fan **sense ordinador**. Els de l'apartat B7.6 es fan amb la **micro:bit** (o el seu simulador). Molts d'exercicis donen la llista ja escrita al programa perquè puguis provar-los moltes vegades sense haver de teclejar les dades; quan ja et funcioni, pots canviar-la per dades llegides amb `input()`.

!!! tip "Com treure'n profit"
    Abans de programar, decideix dues coses: **quina col·lecció** necessites (llista, taula, diccionari, tupla o conjunt) i si has de recórrer **els elements** (`for x in llista`) o **les posicions** (`for i in range(len(llista))`). Si has de modificar la llista o comparar un element amb el següent, necessitaràs les posicions.

## B7.1. Llegeix i preveu (sense ordinador)

!!! example "B7.1 ★ Índexs i llesques"
    Amb `l = [10, 20, 30, 40, 50, 60]`, escriu el resultat de cada expressió.

    `l[2]` · `l[-1]` · `l[-3]` · `l[1:4]` · `l[:2]` · `l[4:]` · `l[::2]` · `l[::-1]` · `len(l)` · `40 in l` · `l.index(50)`

    ??? success "Solució"
        `30` · `60` · `40` · `[20, 30, 40]` · `[10, 20]` · `[50, 60]` · `[10, 30, 50]` · `[60, 50, 40, 30, 20, 10]` · `6` · `True` · `4`

        Les llesques d'una llista funcionen exactament igual que les de les cadenes, però retornen una **llista**.

!!! example "B7.2 ★ Segueix la llista"
    Partint de `l = [5, 3, 8]`, s'executen aquestes instruccions una darrere l'altra. Escriu com queda la llista després de cada una.

    1. `l.append(1)`
    2. `l.insert(0, 9)`
    3. `l.remove(8)`
    4. `x = l.pop()`
    5. `l.sort()`
    6. `l[1] = l[1] * 10`

    Quant val `x` al final?

    ??? success "Solució"
        1. `[5, 3, 8, 1]`
        2. `[9, 5, 3, 8, 1]`
        3. `[9, 5, 3, 1]`
        4. `[9, 5, 3]`: `pop()` sense posició treu el **darrer** element.
        5. `[3, 5, 9]`
        6. `[3, 50, 9]`

        `x` val `1`, l'element que ha tret `pop()`.

!!! example "B7.3 ★ Vertader o fals"
    Digues si cada afirmació és vertadera o falsa i explica per què.

    1. Després de `l = [3, 1, 2]` i `l = l.sort()`, `l` val `[1, 2, 3]`.
    2. `sorted([3, 1, 2])` retorna `[1, 2, 3]` i no modifica cap llista.
    3. `{"a": 1, "a": 2}` és un diccionari amb dos elements.
    4. `len({1, 2, 2, 3, 3, 3})` val 3.
    5. `(4)` és una tupla d'un element.
    6. A un diccionari s'hi pot accedir per posició: `d[0]` retorna el primer valor.

    ??? success "Solució"
        1. **Fals**: `sort()` ordena la llista però **retorna `None`**, i aquest `None` és el que es guarda a `l`.
        2. **Vertader**: `sorted()` crea una llista nova.
        3. **Fals**: les claus són úniques. El segon valor substitueix el primer i el diccionari queda `{"a": 2}`.
        4. **Vertader**: un conjunt no guarda repetits: `{1, 2, 3}`.
        5. **Fals**: és el nombre 4 entre parèntesis. La tupla seria `(4,)`.
        6. **Fals**: `d[0]` cerca la **clau** `0`. Si no existeix, dona un `KeyError`.

!!! example "B7.4 ★★ Taula de traça"
    Completa la taula de traça i escriu què mostra el programa.

    ```python
    l = [4, 7, 2, 9, 5]
    r = []
    for i in range(1, len(l)):
        if l[i] > l[i - 1]:
            r.append(l[i])
    print(r)
    ```

    | `i` | `l[i - 1]` | `l[i]` | `r` |
    | --- | --- | --- | --- |
    | | | | |

    ??? success "Solució"
        | `i` | `l[i - 1]` | `l[i]` | `r` |
        | --- | --- | --- | --- |
        | 1 | 4 | 7 | `[7]` |
        | 2 | 7 | 2 | `[7]` |
        | 3 | 2 | 9 | `[7, 9]` |
        | 4 | 9 | 5 | `[7, 9]` |

        Mostra `[7, 9]`: els elements que són més grans que l'anterior. El bucle comença a 1 perquè el primer element no té anterior.

!!! example "B7.5 ★★ Dues variables, una sola llista"
    Què mostra aquest programa? I si canviam la segona línia per `b = a.copy()`?

    ```python
    a = [1, 2, 3]
    b = a
    b.append(4)
    print(a)
    print(b)
    ```

    ??? success "Solució"
        Mostra `[1, 2, 3, 4]` **dues vegades**. `b = a` no copia la llista: fa que `b` sigui un altre nom per a **la mateixa** llista. Per això, en modificar `b`, també es modifica `a`. Amb les cadenes i els nombres no passa, perquè no es poden modificar.

        Amb `b = a.copy()`, `b` és una llista nova amb els mateixos elements, i el programa mostra `[1, 2, 3]` i `[1, 2, 3, 4]`. També es pot copiar amb `b = a[:]` o `b = list(a)`. La unitat no explica `copy()`: és una ampliació, però aquest error és molt freqüent.

!!! example "B7.6 ★★ Una taula"
    Amb aquesta taula de temperatures (una fila per dia, una columna per hora):

    ```python
    t = [[12, 18, 15],
         [10, 20, 16],
         [11, 17, 14]]
    ```

    Escriu el resultat de: `t[1]` · `t[1][1]` · `t[2][0]` · `t[-1][-1]` · `len(t)` · `len(t[0])` · `t[0][1] + t[1][1] + t[2][1]`. Què representa aquesta darrera suma?

    ??? success "Solució"
        `[10, 20, 16]` · `20` · `11` · `14` · `3` · `3` · `55`

        La darrera suma recorre la **columna 1** (la segona hora de cada dia): és el total de les temperatures d'aquesta hora en els tres dies. El primer índex és sempre la fila i el segon, la columna.

!!! example "B7.7 ★★ Caça d'errors"
    Cada programa té un error. Digues quin és i corregeix-lo.

    ```python
    # A: hauria de mostrar tots els elements
    l = [3, 6, 9]
    for i in range(len(l) + 1):
        print(l[i])

    # B: hauria de mostrar el preu del pa
    preus = {"pa": 1.2, "llet": 0.95}
    print(preus["Pa"])

    # C: hauria de mostrar el primer color
    colors = {"vermell", "verd", "blau"}
    print(colors[0])

    # D: hauria de posar a 0 totes les notes negatives
    notes = [5, -1, 7, -3]
    for n in notes:
        if n < 0:
            n = 0
    print(notes)
    ```

    ??? success "Solució"
        - **A**: `IndexError`. `range(len(l) + 1)` arriba fins a 3, i el darrer índex és 2. Correcció: `range(len(l))` o, millor, `for x in l: print(x)`.
        - **B**: `KeyError`. Les claus distingeixen majúscules i minúscules: la clau és `"pa"`, no `"Pa"`.
        - **C**: `TypeError`: els conjunts no tenen ordre ni índexs. Si l'ordre importa, s'ha de fer servir una llista.
        - **D**: no dona error, però la llista no canvia: `n` és una **còpia** de cada valor, i canviar `n` no canvia la llista. Cal recórrer les posicions:

        ```python
        notes = [5, -1, 7, -3]
        for i in range(len(notes)):
            if notes[i] < 0:
                notes[i] = 0
        print(notes)   # [5, 0, 7, 0]
        ```

## B7.2. Llistes i bucles

!!! example "B7.8 ★ Quants de negatius?"
    Amb la llista de temperatures mínimes d'una setmana `minimes = [3, -1, 0, -4, 2, -2, 5]`, mostra quants de dies ha gelat (temperatura per davall de 0) i quina ha estat la mínima de la setmana. Fes-ho sense `min()`.

    ??? success "Solució"
        ```python
        minimes = [3, -1, 0, -4, 2, -2, 5]
        gelades = 0
        minima = minimes[0]
        for t in minimes:
            if t < 0:
                gelades += 1
            if t < minima:
                minima = t
        print("Dies de gelada:", gelades)
        print("Mínima:", minima)
        ```

        Mostra 3 dies de gelada i una mínima de -4. El 0 no compta com a gelada perquè la condició és `t < 0`. El valor inicial de `minima` ha de ser un element de la llista, no 0: si totes les temperatures fossin positives, començar per 0 donaria un resultat fals.

!!! example "B7.9 ★ Una llista nova"
    A partir de `preus = [10, 4.5, 20, 7]`, crea una llista nova `rebaixats` amb tots els preus rebaixats un 20 % i arrodonits a dos decimals amb `round()`. La llista `preus` no ha de canviar.

    ??? success "Solució"
        ```python
        preus = [10, 4.5, 20, 7]
        rebaixats = []
        for p in preus:
            rebaixats.append(round(p * 0.8, 2))
        print(preus)
        print(rebaixats)
        ```

        Mostra `[10, 4.5, 20, 7]` i `[8.0, 3.6, 16.0, 5.6]`. Com que només es llegeixen els elements de `preus`, es pot recórrer directament la llista.

!!! example "B7.10 ★ Llegir fins a zero"
    Demana nombres a l'usuari fins que escrigui un 0 i guarda'ls en una llista (el 0 no). Després, mostra la llista, quants n'hi ha i la seva suma.

    ??? success "Solució"
        ```python
        nombres = []
        n = int(input("Nombre (0 per acabar): "))
        while n != 0:
            nombres.append(n)
            n = int(input("Nombre (0 per acabar): "))

        print(nombres)
        print("Quantitat:", len(nombres))
        print("Suma:", sum(nombres))
        ```

        Com que no sabem quants de nombres escriurà, la llista comença buida i es fa servir un `while`. Amb les entrades 4, 7, 2 i 0 mostra `[4, 7, 2]`, 3 i 13.

!!! example "B7.11 ★★ Cercar un nom"
    Amb `alumnes = ["Aina", "Biel", "Carla", "Dani", "Elena"]`, demana un nom i digues a quina posició és (comptant des de l'1) o que no hi és. Fes-ho **sense** `index()` ni `in`, amb un bucle i una variable que guardi la posició trobada.

    ??? success "Solució"
        ```python
        alumnes = ["Aina", "Biel", "Carla", "Dani", "Elena"]
        cercat = input("Nom: ")
        posicio = -1
        for i in range(len(alumnes)):
            if alumnes[i] == cercat:
                posicio = i
                break

        if posicio == -1:
            print(cercat, "no és a la llista")
        else:
            print(cercat, "és a la posició", posicio + 1)
        ```

        `posicio = -1` vol dir «encara no l'he trobat», com fa `find()` amb les cadenes. Amb `Carla` mostra la posició 3. Aquest algorisme es diu **cerca lineal**: en el pitjor cas, mira tots els elements.

!!! example "B7.12 ★★ Treure totes les aparicions"
    `l.remove(x)` només treu la **primera** aparició. Amb `l = [2, 5, 2, 2, 8, 5, 2]`, treu tots els 2 de dues maneres: (a) amb un `while` i `remove()`; (b) construint una llista nova sense els 2.

    ??? success "Solució"
        ```python
        # (a) Modificant la llista
        l = [2, 5, 2, 2, 8, 5, 2]
        while 2 in l:
            l.remove(2)
        print(l)

        # (b) Creant una llista nova
        l = [2, 5, 2, 2, 8, 5, 2]
        sense = []
        for x in l:
            if x != 2:
                sense.append(x)
        print(sense)
        ```

        Totes dues mostren `[5, 8, 5]`. **No** es pot fer amb `for x in l: if x == 2: l.remove(x)`: si s'eliminen elements de la llista que s'està recorrent, el bucle se'n salta alguns i, en aquest cas, la llista quedaria `[5, 8, 5, 2]`. La manera (b) és més segura.

!!! example "B7.13 ★★ Està ordenada?"
    Escriu un programa que digui si una llista està ordenada de menor a major. Prova'l amb `[1, 3, 3, 7]` (sí que ho està) i amb `[1, 4, 2, 8]` (no ho està). Fes-ho comparant cada element amb el següent, no amb `sorted()`.

    ??? success "Solució"
        ```python
        l = [1, 4, 2, 8]
        ordenada = True
        for i in range(len(l) - 1):
            if l[i] > l[i + 1]:
                ordenada = False
                break
        print("Ordenada" if ordenada else "No ordenada")
        ```

        La variable `ordenada` fa de **bandera**: comença a `True` i només canvia si es troba una parella mal ordenada. El bucle arriba fins a `len(l) - 1` perquè l'element `l[i + 1]` ha d'existir. Es pot comprovar amb `l == sorted(l)`.

!!! example "B7.14 ★★ El segon més gran"
    Amb `punts = [72, 95, 88, 95, 60]`, troba la segona puntuació més alta **diferent** de la màxima (aquí, 88) amb un sol recorregut i sense ordenar la llista.

    ??? success "Solució"
        ```python
        punts = [72, 95, 88, 95, 60]
        primer = punts[0]
        segon = None
        for p in punts[1:]:
            if p > primer:
                segon = primer
                primer = p
            elif p != primer and (segon is None or p > segon):
                segon = p
        print("Màxim:", primer, "· Segon:", segon)
        ```

        Mostra `Màxim: 95 · Segon: 88`. Quan apareix un màxim nou, l'antic passa a ser el segon. La condició `p != primer` evita que el segon 95 es compti com a «segon». `None` vol dir que encara no n'hi ha cap; si tots els elements fossin iguals, `segon` acabaria valent `None`. Comprovació: `sorted(set(punts))[-2]` també dona 88.

!!! example "B7.15 ★★ Per damunt de la mitjana"
    Demana quantes notes vols introduir i llegeix-les en una llista. Mostra la mitjana amb dos decimals i **quantes i quines** notes són per damunt de la mitjana.

    ??? success "Solució"
        ```python
        n = int(input("Quantes notes? "))
        notes = []
        for i in range(n):
            notes.append(float(input(f"Nota {i + 1}: ")))

        mitjana = sum(notes) / len(notes)
        damunt = []
        for nota in notes:
            if nota > mitjana:
                damunt.append(nota)

        print(f"Mitjana: {mitjana:.2f}")
        print(len(damunt), "notes per damunt:", damunt)
        ```

        Aquest problema **necessita** una llista: per saber quines notes superen la mitjana, primer s'han de tenir totes per calcular-la i després s'han de tornar a mirar. Amb 4, 6, 7 i 9 la mitjana és 6.50 i n'hi ha 2 per damunt: `[7.0, 9.0]`.

!!! example "B7.16 ★★★ Fusionar dues llistes ordenades"
    Dos grups han fet el mateix examen i cada grup té les notes ordenades de menor a major:

    ```python
    a = [3, 5, 8, 9]
    b = [4, 5, 6, 10]
    ```

    Crea una llista amb totes les notes ordenades **sense** fer servir `sort()` ni `sorted()`: avança per les dues llistes alhora i agafa cada vegada la més petita de les dues que tens davant.

    ??? success "Solució"
        ```python
        a = [3, 5, 8, 9]
        b = [4, 5, 6, 10]
        i = 0
        j = 0
        totes = []
        while i < len(a) and j < len(b):
            if a[i] <= b[j]:
                totes.append(a[i])
                i += 1
            else:
                totes.append(b[j])
                j += 1

        # Quan una llista s'acaba, s'afegeix el que queda de l'altra
        totes = totes + a[i:] + b[j:]
        print(totes)
        ```

        Mostra `[3, 4, 5, 5, 6, 8, 9, 10]`. Hi ha dos índexs, un per llista. En acabar el `while`, una de les dues llistes encara té elements (aquí, el 10 de `b`); com que ja estan ordenats, s'afegeixen tal com són. Aquest procés és la base de l'**ordenació per fusió** (*merge sort*), un dels algorismes d'ordenació més ràpids.

!!! example "B7.17 ★★★ Ordenació per selecció"
    A la unitat has ordenat amb el mètode de la bombolla. Un altre mètode és la **selecció**: es cerca el més petit de tota la llista i es posa a la posició 0; després, el més petit de la resta, a la posició 1; i així fins al final. Programa'l per a `l = [29, 10, 14, 37, 13]` i mostra la llista després de cada passada.

    ??? success "Solució"
        ```python
        l = [29, 10, 14, 37, 13]
        for i in range(len(l) - 1):
            pos_min = i
            for j in range(i + 1, len(l)):
                if l[j] < l[pos_min]:
                    pos_min = j
            l[i], l[pos_min] = l[pos_min], l[i]
            print(f"Passada {i + 1}: {l}")
        ```

        ```text
        Passada 1: [10, 29, 14, 37, 13]
        Passada 2: [10, 13, 14, 37, 29]
        Passada 3: [10, 13, 14, 37, 29]
        Passada 4: [10, 13, 14, 29, 37]
        ```

        A cada passada, el bucle intern cerca la **posició** del mínim de la part que falta per ordenar, i després s'intercanvia amb la primera posició d'aquesta part. A la passada 3 el 14 ja era al seu lloc i s'intercanvia amb ell mateix. Amb `n` elements es fan `n - 1` passades.

## B7.3. Taules

!!! example "B7.18 ★ Mostrar una taula"
    Mostra aquesta taula en forma de quadrícula, amb els nombres separats per espais i una fila per línia:

    ```python
    t = [[1, 2, 3],
         [4, 5, 6],
         [7, 8, 9]]
    ```

    ??? success "Solució"
        ```python
        t = [[1, 2, 3],
             [4, 5, 6],
             [7, 8, 9]]
        for fila in t:
            for x in fila:
                print(x, end=" ")
            print()
        ```

        El `print()` buit fa el salt de línia en acabar cada fila. Si només es fes `print(fila)`, sortirien els claudàtors: `[1, 2, 3]`.

!!! example "B7.19 ★★ La mitjana de cada alumne"
    Tenim els noms en una llista i les notes en una taula: la fila `i` de la taula són les notes de l'alumne `i`.

    ```python
    noms = ["Aina", "Biel", "Carla"]
    notes = [[6, 7, 8],
             [4, 5, 3],
             [9, 8, 10]]
    ```

    Mostra la mitjana de cada alumne amb un decimal i digues qui té la mitjana més alta.

    ??? success "Solució"
        ```python
        noms = ["Aina", "Biel", "Carla"]
        notes = [[6, 7, 8],
                 [4, 5, 3],
                 [9, 8, 10]]

        millor = 0
        for i in range(len(noms)):
            mitjana = sum(notes[i]) / len(notes[i])
            print(f"{noms[i]}: {mitjana:.1f}")
            if mitjana > sum(notes[millor]) / len(notes[millor]):
                millor = i
        print("Mitjana més alta:", noms[millor])
        ```

        Mostra 7.0, 4.0 i 9.0, i la mitjana més alta és la de Carla. Les dues estructures es diuen **paral·leles** perquè la posició `i` de totes dues correspon a la mateixa persona. Es guarda la **posició** del millor (no la seva nota) per poder mostrar-ne el nom.

!!! example "B7.20 ★★ Girar files per columnes"
    La **transposada** d'una taula és la taula que s'obté canviant les files per les columnes. Crea la transposada de `t = [[1, 2, 3], [4, 5, 6]]` (2 files i 3 columnes), que ha de ser `[[1, 4], [2, 5], [3, 6]]` (3 files i 2 columnes).

    ??? success "Solució"
        ```python
        t = [[1, 2, 3],
             [4, 5, 6]]
        files = len(t)
        columnes = len(t[0])

        tr = []
        for j in range(columnes):
            nova_fila = []
            for i in range(files):
                nova_fila.append(t[i][j])
            tr.append(nova_fila)
        print(tr)
        ```

        Cada **columna** `j` de `t` es converteix en una **fila** de `tr`. Per això el bucle extern recorre les columnes i l'intern, les files. L'element `t[i][j]` passa a ser `tr[j][i]`.

!!! example "B7.21 ★★ Dies de calor"
    Aquesta taula guarda les temperatures màximes de tres setmanes (una fila per setmana, set columnes):

    ```python
    maximes = [[24, 27, 31, 30, 26, 25, 29],
               [32, 33, 30, 28, 27, 31, 34],
               [26, 25, 24, 29, 30, 31, 28]]
    ```

    Mostra, per a cada setmana, quants de dies han arribat a 30 °C o més, i el total de les tres setmanes.

    ??? success "Solució"
        ```python
        maximes = [[24, 27, 31, 30, 26, 25, 29],
                   [32, 33, 30, 28, 27, 31, 34],
                   [26, 25, 24, 29, 30, 31, 28]]

        total = 0
        for s in range(len(maximes)):
            calor = 0
            for t in maximes[s]:
                if t >= 30:
                    calor += 1
            print(f"Setmana {s + 1}: {calor} dies")
            total += calor
        print("Total:", total)
        ```

        Mostra 2, 5 i 2 dies, i un total de 9. El comptador `calor` es posa a 0 **dins** el bucle extern, perquè cada setmana es compta per separat; `total` es posa a 0 **fora**. Les temperatures de la taula són inventades.

!!! example "B7.22 ★★★ Quadrat màgic"
    Un **quadrat màgic** és una taula quadrada en què totes les files, totes les columnes i les dues diagonals sumen el mateix. Escriu un programa que digui si una taula de 3 × 3 ho és. Prova'l amb aquestes dues:

    ```python
    q1 = [[2, 7, 6],
          [9, 5, 1],
          [4, 3, 8]]
    q2 = [[1, 2, 3],
          [4, 5, 6],
          [7, 8, 9]]
    ```

    ??? success "Solució"
        ```python
        q = [[2, 7, 6],
             [9, 5, 1],
             [4, 3, 8]]
        n = len(q)
        objectiu = sum(q[0])
        magic = True

        for i in range(n):
            if sum(q[i]) != objectiu:          # fila i
                magic = False
            columna = 0
            for j in range(n):
                columna += q[j][i]
            if columna != objectiu:            # columna i
                magic = False

        diagonal = 0
        antidiagonal = 0
        for i in range(n):
            diagonal += q[i][i]
            antidiagonal += q[i][n - 1 - i]
        if diagonal != objectiu or antidiagonal != objectiu:
            magic = False

        print("És un quadrat màgic" if magic else "No és un quadrat màgic")
        ```

        `q1` sí que ho és (totes les sumes valen 15); `q2` no ho és, perquè les files sumen 6, 15 i 24. La suma de la primera fila fa d'objectiu i qualsevol suma diferent abaixa la bandera `magic`. Els elements de la diagonal secundària són `q[0][2]`, `q[1][1]` i `q[2][0]`: la columna és `n - 1 - i`. El programa funciona també amb quadrats de 4 × 4 o més, perquè fa servir `n` i no el nombre 3.

## B7.4. Diccionaris, tuples i conjunts

!!! example "B7.23 ★ La carta del bar"
    Crea un diccionari amb els preus d'un bar: `{"cafè": 1.3, "ensaïmada": 1.8, "suc": 2.5}`. Després:

    1. Mostra totes les begudes i menjars amb el seu preu, una per línia.
    2. Afegeix `"llonguet"` a 3.2 €.
    3. Puja el preu del cafè a 1.4 €.
    4. Demana un producte i mostra'n el preu, o «No el tenim» si no hi és.

    ??? success "Solució"
        ```python
        carta = {"cafè": 1.3, "ensaïmada": 1.8, "suc": 2.5}

        for producte, preu in carta.items():
            print(f"{producte}: {preu:.2f} €")

        carta["llonguet"] = 3.2
        carta["cafè"] = 1.4

        demanat = input("Què vols? ").strip().lower()
        if demanat in carta:
            print(f"Val {carta[demanat]:.2f} €")
        else:
            print("No el tenim")
        ```

        Afegir i modificar es fan igual (`carta[clau] = valor`): si la clau no hi era, es crea; si hi era, se'n canvia el valor. `in` cerca entre les **claus**. Els preus són d'exemple.

!!! example "B7.24 ★ Punts en el pla"
    Guarda tres punts com a tuples dins una llista: `punts = [(3, 4), (-1, 2), (0, -5)]`. Per a cada punt, mostra'n les coordenades per separat (desempaquetant la tupla) i la distància a l'origen, que és `(x ** 2 + y ** 2) ** 0.5`, amb dos decimals.

    ??? success "Solució"
        ```python
        punts = [(3, 4), (-1, 2), (0, -5)]
        for x, y in punts:
            distancia = (x ** 2 + y ** 2) ** 0.5
            print(f"x = {x}, y = {y}, distància = {distancia:.2f}")
        ```

        Les distàncies són 5.00, 2.24 i 5.00. `for x, y in punts` desempaqueta cada tupla en dues variables, com feim amb `items()` als diccionaris. Les coordenades d'un punt són un bon exemple de tupla: dues dades que van juntes i que no han de canviar.

!!! example "B7.25 ★★ Recompte de vots"
    A la votació de delegat de classe, els vots són aquests:

    ```python
    vots = ["Aina", "Biel", "Aina", "Carla", "Biel", "Aina", "Carla", "Aina"]
    ```

    Compta els vots de cada candidat amb un diccionari (sense `count()`) i mostra qui ha guanyat.

    ??? success "Solució"
        ```python
        vots = ["Aina", "Biel", "Aina", "Carla", "Biel", "Aina", "Carla", "Aina"]
        recompte = {}
        for nom in vots:
            if nom in recompte:
                recompte[nom] += 1
            else:
                recompte[nom] = 1
        print(recompte)

        guanyador = ""
        maxim = 0
        for nom, n in recompte.items():
            if n > maxim:
                maxim = n
                guanyador = nom
        print("Guanya", guanyador, "amb", maxim, "vots")
        ```

        Mostra `{'Aina': 4, 'Biel': 2, 'Carla': 2}` i que guanya Aina amb 4 vots. És el mateix patró que el de la freqüència de paraules del repàs de la unitat: si la clau ja hi és, se suma 1; si no, es crea amb 1. Aquest programa no té en compte els empats: si dos candidats tenen el màxim, mostra el primer.

!!! example "B7.26 ★★ Un diccionari català-anglès"
    Amb `ca_en = {"gat": "cat", "ca": "dog", "casa": "house", "sol": "sun"}`:

    1. Demana una paraula en català i mostra'n la traducció.
    2. Crea el diccionari al revés, `en_ca`, recorrent `ca_en`.
    3. Tradueix al català la frase `"the cat sees the sun"`; les paraules que no siguin al diccionari s'han de deixar entre claudàtors.

    ??? success "Solució"
        ```python
        ca_en = {"gat": "cat", "ca": "dog", "casa": "house", "sol": "sun"}

        paraula = input("Paraula en català: ")
        if paraula in ca_en:
            print(ca_en[paraula])
        else:
            print("No la tenc al diccionari")

        en_ca = {}
        for ca, en in ca_en.items():
            en_ca[en] = ca
        print(en_ca)

        traduccio = []
        for p in "the cat sees the sun".split():
            if p in en_ca:
                traduccio.append(en_ca[p])
            else:
                traduccio.append("[" + p + "]")
        print(" ".join(traduccio))
        ```

        La frase queda `[the] gat [sees] [the] sol`. Per invertir el diccionari, cada valor passa a ser una clau. Això només funciona bé si no hi ha dos valors iguals: si dues paraules catalanes tinguessin la mateixa traducció, la segona esborraria la primera.

!!! example "B7.27 ★★ Lletres en comú"
    Demana dues paraules i mostra, ordenades alfabèticament: les lletres que tenen en comú, les que només són a la primera i quantes lletres diferents hi ha entre les dues. Fes servir conjunts.

    ??? success "Solució"
        ```python
        a = set(input("Primera paraula: ").lower())
        b = set(input("Segona paraula: ").lower())

        print("En comú:", sorted(a & b))
        print("Només a la primera:", sorted(a - b))
        print("Lletres diferents:", len(a | b))
        ```

        Amb `Sóller` i `Soller` les lletres en comú són `['e', 'l', 'r', 's']`, només a la primera hi ha `['ó']` i hi ha 6 lletres diferents. `set("sóller")` crea un conjunt amb les lletres de la paraula sense repetir-ne cap. Per a Python, `o` i `ó` són caràcters diferents.

!!! example "B7.28 ★★★ Una llista de diccionaris"
    Una manera molt habitual de guardar dades és una **llista de diccionaris**: cada diccionari és un registre, amb les mateixes claus. És el format dels fitxers JSON que veureu a PTD II.

    ```python
    llibres = [
        {"titol": "Mecanoscrit del segon origen", "autor": "Manuel de Pedrolo", "any": 1974, "prestat": True},
        {"titol": "Bearn", "autor": "Llorenç Villalonga", "any": 1961, "prestat": False},
        {"titol": "Mirall trencat", "autor": "Mercè Rodoreda", "any": 1974, "prestat": False},
        {"titol": "L'illa del tresor", "autor": "Robert L. Stevenson", "any": 1883, "prestat": True},
    ]
    ```

    1. Mostra el títol dels llibres que **no** estan prestats.
    2. Mostra quants llibres hi ha de cada any (amb un diccionari).
    3. Demana un tros de títol i mostra els llibres que el contenen, sense distingir majúscules i minúscules.

    ??? success "Solució"
        ```python
        llibres = [
            {"titol": "Mecanoscrit del segon origen", "autor": "Manuel de Pedrolo", "any": 1974, "prestat": True},
            {"titol": "Bearn", "autor": "Llorenç Villalonga", "any": 1961, "prestat": False},
            {"titol": "Mirall trencat", "autor": "Mercè Rodoreda", "any": 1974, "prestat": False},
            {"titol": "L'illa del tresor", "autor": "Robert L. Stevenson", "any": 1883, "prestat": True},
        ]

        print("Disponibles:")
        for llibre in llibres:
            if not llibre["prestat"]:
                print("-", llibre["titol"])

        per_any = {}
        for llibre in llibres:
            a = llibre["any"]
            per_any[a] = per_any.get(a, 0) + 1
        print(per_any)

        tros = input("Cerca: ").lower()
        for llibre in llibres:
            if tros in llibre["titol"].lower():
                print(f'{llibre["titol"]} ({llibre["autor"]}, {llibre["any"]})')
        ```

        Disponibles: *Bearn* i *Mirall trencat*. El recompte per anys és `{1974: 2, 1961: 1, 1883: 1}`. Amb la cerca `tre` surten *Mirall trencat* i *L'illa del tresor*. `per_any.get(a, 0)` retorna el valor de la clau o 0 si encara no hi és: és una manera més curta d'escriure l'`if`/`else` de l'exercici B7.25. Els anys són els de la primera edició de cada obra; l'estat «prestat» és inventat.

## B7.5. Repàs de tota la unitat

!!! example "B7.29 ★★ Quina col·lecció?"
    Tria la col·lecció més adequada (llista, taula, diccionari, tupla o conjunt) per a cada cas i justifica-ho en una frase.

    1. Les coordenades GPS d'un lloc.
    2. Les notes d'un alumne en totes les proves del trimestre, en l'ordre en què es varen fer.
    3. Els països diferents que han visitat els alumnes d'un grup.
    4. El nombre de telèfon de cada contacte d'una agenda.
    5. L'estat de les 9 caselles d'un tres en ratlla.
    6. Les temperatures de cada hora durant tots els dies d'un mes.

    ??? success "Solució"
        1. **Tupla**: són dues dades que van juntes (latitud i longitud) i no han de canviar.
        2. **Llista**: l'ordre importa i se n'hi poden afegir.
        3. **Conjunt**: només interessa quins són, sense repetits.
        4. **Diccionari**: s'hi accedeix pel nom del contacte (la clau), no per una posició.
        5. **Taula** de 3 × 3: cada casella té una fila i una columna, com al repte 7.1.
        6. **Taula**: una fila per dia i una columna per hora (31 × 24 com a màxim).

        En alguns casos n'hi pot haver més d'una de vàlida si es justifica bé: per exemple, el tres en ratlla també es pot guardar en una llista de 9 elements.

!!! example "B7.30 ★★★ Llista de la compra amb menú"
    Fes un programa amb un menú que es repeteixi fins que l'usuari triï sortir:

    ```text
    1. Afegir producte
    2. Treure producte
    3. Veure la llista (ordenada)
    4. Sortir
    ```

    No s'han de poder afegir productes repetits (sense distingir majúscules i minúscules), i en treure'n un que no hi és s'ha de mostrar un avís, no un error.

    ??? success "Solució"
        ```python
        compra = []
        opcio = ""
        while opcio != "4":
            print("1. Afegir producte\n2. Treure producte\n3. Veure la llista (ordenada)\n4. Sortir")
            opcio = input("Opció: ")
            if opcio == "1":
                p = input("Producte: ").strip().lower()
                if p in compra:
                    print("Ja hi és")
                elif p != "":
                    compra.append(p)
            elif opcio == "2":
                p = input("Producte: ").strip().lower()
                if p in compra:
                    compra.remove(p)
                else:
                    print("No hi és a la llista")
            elif opcio == "3":
                for i, p in enumerate(sorted(compra), start=1):
                    print(f"{i}. {p}")
            elif opcio != "4":
                print("Opció no vàlida")
        print("Fins aviat!")
        ```

        Els productes es guarden en minúscules per poder comparar-los. Es comprova `p in compra` **abans** de `remove()` perquè, si el producte no hi és, `remove()` dona un `ValueError`. `sorted()` mostra la llista ordenada sense canviar l'ordre en què es varen afegir. `enumerate(..., start=1)` dona alhora el número i l'element: la unitat no l'explica, però és equivalent a recórrer `range(len(...))` i sumar 1 a l'índex.

## B7.6. Llistes a la micro:bit

A MakeCode, les llistes són a **Advanced → Arrays**. Una llista de MakeCode s'escriu en Python igual que a VS Code (`notes = [5, 7, 3]`), i el bloc **for element value of list** es converteix en `for value in llista:`. Per als exercicis en què la llista creix mentre el programa funciona, farem servir l'Editor de Python (MicroPython), que té `append()`, `max()` i `sum()` com el Python de l'ordinador.

!!! example "B7.31 ★ Una presentació d'icones"
    Escriu el Python de MakeCode d'aquest programa de blocs i digues què fa.

    - **on button A pressed**
        - **set** `icones` **to** **array of** (cor) (cara contenta) (estrella)
        - **for element** `value` **of** `icones`
            - **show icon** `value`
            - **pause (ms)** 500
        - **clear screen**

    ??? success "Solució"
        ```python
        def on_button_pressed_a():
            icones = [IconNames.HEART, IconNames.HAPPY, IconNames.STAR]
            for value in icones:
                basic.show_icon(value)
                basic.pause(500)
            basic.clear_screen()
        input.on_button_pressed(Button.A, on_button_pressed_a)
        ```

        Cada vegada que es prem A, mostra el cor, la cara contenta i l'estrella, mig segon cada una, i apaga la pantalla. És un recorregut d'una llista per elements, igual que `for fruita in fruites` a la unitat.

!!! example "B7.32 ★★ Una resposta a l'atzar"
    Fes una «bola màgica» amb MakeCode: en sacsejar la placa, ha de mostrar una d'aquestes respostes triada a l'atzar: `"SI"`, `"NO"`, `"POTSER"`, `"DEMA"`. Fes servir una llista i `randint()`, i escriu el Python de MakeCode.

    ??? success "Solució"
        ```python
        respostes = ["SI", "NO", "POTSER", "DEMA"]

        def on_gesture_shake():
            basic.show_string(respostes[randint(0, len(respostes) - 1)])
        input.on_gesture(Gesture.SHAKE, on_gesture_shake)
        ```

        `randint(0, len(respostes) - 1)` tria una **posició** a l'atzar entre la primera i la darrera, totes dues incloses, com a la [pràctica 1](practiques/microbit-1-dau.md). Si s'afegeix una resposta a la llista, el programa continua funcionant sense canviar res més. Les respostes no tenen accents perquè la pantalla no els mostra bé.

!!! example "B7.33 ★★ Deu mesures de llum"
    Amb l'Editor de Python (MicroPython), fes que, en prémer el botó A, la placa faci 10 mesures de llum (`display.read_light_level()`, entre 0 i 255), una cada mig segon, i les guardi en una llista. Després ha de mostrar la mesura més alta i la mitjana (sense decimals).

    ??? success "Solució"
        ```python
        from microbit import *

        while True:
            if button_a.was_pressed():
                mesures = []
                for i in range(10):
                    mesures.append(display.read_light_level())
                    sleep(500)
                display.scroll(str(max(mesures)))
                display.scroll(str(sum(mesures) // len(mesures)))
            sleep(100)
        ```

        La llista es crea buida **dins** l'`if`, perquè cada vegada que es prem A comenci una sèrie nova de mesures. `//` dona la mitjana sense decimals. La micro:bit mesura la llum amb els mateixos LED de la pantalla: durant la mesura convé que no es mostri res.

!!! example "B7.34 ★★★ Un dau que no es repeteix"
    Amb MicroPython, fes un «dau» que, cada vegada que es prem A, mostri un nombre de l'1 al 6 que **encara no hagi sortit**. Quan ja hagin sortit tots sis, ha de mostrar una cara contenta i tornar a començar. Fes servir un conjunt per recordar els que ja han sortit.

    ??? success "Solució"
        ```python
        from microbit import *
        import random

        sortits = set()
        while True:
            if button_a.was_pressed():
                if len(sortits) == 6:
                    display.show(Image.HAPPY)
                    sortits = set()
                else:
                    n = random.randint(1, 6)
                    while n in sortits:
                        n = random.randint(1, 6)
                    sortits.add(n)
                    display.show(n)
            sleep(100)
        ```

        El `while n in sortits` torna a tirar mentre surti un nombre repetit. És una solució senzilla però poc eficient quan en queden pocs: per al darrer, la probabilitat d'encertar-lo és d'1 entre 6 a cada tirada. Ampliació: fes-ho sense repeticions amb una llista `[1, 2, 3, 4, 5, 6]` i `random.shuffle()`.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 7](u7-arrays.md). Les solucions en Python s'han executat abans de publicar-les amb les dades d'exemple que s'indiquen; les de la micro:bit s'han comprovat amb una simulació de les funcions de MakeCode i de MicroPython, no amb una placa. Les dades de temperatures, preus i préstecs són inventades; els anys dels llibres de l'exercici B7.28 són els de la primera edició. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
