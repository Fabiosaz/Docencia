# Unitat 10. Banc d'exercicis de funcions i mòduls

Aquest banc completa els exercicis de la [unitat 10](u10-funcions-moduls.md) amb 46 exercicis més, ordenats per tipus i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Definir i cridar una funció senzilla, o preveure què fa una funció curta. |
| ★★ | Mitjà | Triar bé els paràmetres i el `return`, combinar la funció amb bucles, cadenes o llistes. |
| ★★★ | Repte | Dividir un problema en diverses funcions que es criden entre elles i provar-les. |

Els exercicis de l'apartat B10.1 es fan **sense ordinador**. Els de l'apartat B10.7 són per a la **micro:bit** i l'**mBot2**, però tots tenen una part que pots provar primer a Visual Studio Code. En gairebé tots, les dades d'exemple ja són al programa: així pots provar la funció moltes vegades sense teclejar res.

!!! tip "Com treure'n profit"
    Abans d'escriure una funció, respon tres preguntes: **com es diu** (un verb o un nom que digui què fa), **què rep** (els paràmetres) i **què torna** (el `return`). Si la funció ha de donar un resultat que el programa farà servir després, ha de **tornar-lo** amb `return`, no mostrar-lo amb `print`. Una bona funció es pot provar tota sola, amb uns quants valors, sense executar la resta del programa.

## B10.1. Llegeix i preveu (sense ordinador)

!!! example "B10.1 ★ L'ordre d'execució"
    Digues què mostra aquest programa i en quin ordre.

    ```python
    def a():
        print("A")


    def b():
        print("B")
        a()


    print("Comença")
    b()
    a()
    print("Acaba")
    ```

    ??? success "Solució"
        ```text
        Comença
        B
        A
        A
        Acaba
        ```

        Els `def` no executen res: només **defineixen** les funcions. El programa comença a la primera línia que no és dins cap funció (`print("Comença")`). Quan `b()` crida `a()`, s'executa `a` i després es torna a `b`, just on s'havia quedat.

!!! example "B10.2 ★ Paràmetres i arguments"
    A cada línia marcada, digues quins són els **paràmetres** i quins els **arguments**, i què mostra el programa.

    ```python
    def resta(a, b):            # línia 1
        return a - b


    x = 10
    print(resta(x, 3))          # línia 2
    print(resta(3, x))          # línia 3
    print(resta(b=3, a=x))      # línia 4
    ```

    ??? success "Solució"
        - Paràmetres: `a` i `b` (línia 1). Arguments: `x` i `3` (línia 2), `3` i `x` (línia 3), `3` i `x` indicats pel nom (línia 4).
        - Mostra `7`, `-7` i `7`.

        A la línia 3 l'ordre canvia el resultat, perquè els arguments s'assignen per posició. A la línia 4 s'indiquen pel nom, i l'ordre en què s'escriuen ja no importa.

!!! example "B10.3 ★ `print` o `return`?"
    Què mostra cada programa? Per què el segon dona un resultat estrany?

    === "Programa 1"

        ```python
        def doble(n):
            return n * 2


        r = doble(4)
        print(r + 1)
        ```

    === "Programa 2"

        ```python
        def doble(n):
            print(n * 2)


        r = doble(4)
        print(r)
        ```

    ??? success "Solució"
        - Programa 1: `9`.
        - Programa 2: `8` i després `None`.

        La segona funció **mostra** el doble, però no el **torna**. Una funció sense `return` torna `None`, i és això el que es guarda a `r`. Si al programa 2 escrivissis `print(r + 1)`, Python donaria un error `TypeError`, perquè no es pot sumar 1 a `None`.

!!! example "B10.4 ★ Després del `return`"
    Què mostra aquest programa? Hi ha alguna línia que no s'executi mai?

    ```python
    def classifica(nota):
        if nota >= 5:
            return "Aprovat"
            print("Enhorabona")
        return "Suspès"


    print(classifica(7))
    print(classifica(3))
    ```

    ??? success "Solució"
        ```text
        Aprovat
        Suspès
        ```

        `print("Enhorabona")` no s'executa mai: `return` acaba la funció immediatament, i tot el que hi ha després dins el mateix bloc és **codi mort**. Tampoc no cal un `else`: si la nota és 5 o més, la funció ja ha acabat abans d'arribar a `return "Suspès"`.

!!! example "B10.5 ★ Valors per defecte"
    Amb aquesta funció, escriu què mostra cada crida.

    ```python
    def preu(base, iva=21, unitats=1):
        return round(base * (1 + iva / 100) * unitats, 2)
    ```

    1. `preu(10)`
    2. `preu(10, 10)`
    3. `preu(10, unitats=3)`
    4. `preu(10, 4, 2)`
    5. `preu(unitats=2, base=5)`

    ??? success "Solució"
        1. `12.1`: es fan servir els dos valors per defecte.
        2. `11.0`: el segon argument va a `iva`.
        3. `36.3`: `iva` continua valent 21 i `unitats` val 3.
        4. `20.8`: 10 · 1,04 · 2.
        5. `12.1`: 5 · 1,21 · 2.

        Si volguessis canviar només les unitats sense indicar-les pel nom, hauries d'escriure també l'IVA: `preu(10, 21, 3)`.

!!! example "B10.6 ★★ Variables locals"
    Què mostra aquest programa?

    ```python
    total = 100


    def gasta(quantitat):
        total = 50
        total = total - quantitat
        return total


    print(gasta(20))
    print(total)
    ```

    ??? success "Solució"
        ```text
        30
        100
        ```

        Dins la funció, `total = 50` crea una variable **local** nova amb el mateix nom. La global no canvia: continua valent 100. Que dues variables diferents es diguin igual és una font d'errors; un nom diferent dins la funció (`saldo`, per exemple) ho deixaria clar.

!!! example "B10.7 ★★ Funcions que criden funcions"
    Fes la traça d'aquest programa: escriu el valor que torna cada crida.

    ```python
    def quadrat(x):
        return x * x


    def suma_quadrats(a, b):
        return quadrat(a) + quadrat(b)


    def hipotenusa(a, b):
        return suma_quadrats(a, b) ** 0.5


    print(quadrat(3))
    print(suma_quadrats(3, 4))
    print(hipotenusa(3, 4))
    print(hipotenusa(5, 12))
    ```

    ??? success "Solució"
        ```text
        9
        25
        5.0
        13.0
        ```

        `hipotenusa(3, 4)` crida `suma_quadrats(3, 4)`, que crida `quadrat(3)` (torna 9) i `quadrat(4)` (torna 16) i torna 25. L'arrel quadrada (`** 0.5`) de 25 és `5.0`, un nombre decimal.

!!! example "B10.8 ★★ Una llista dins una funció"
    Què mostra aquest programa? Per què la primera funció canvia la llista de fora i la segona no?

    ```python
    def afegeix_zero(llista):
        llista.append(0)


    def buida(llista):
        llista = []


    nombres = [1, 2]
    afegeix_zero(nombres)
    print(nombres)
    buida(nombres)
    print(nombres)
    ```

    ??? success "Solució"
        ```text
        [1, 2, 0]
        [1, 2, 0]
        ```

        El paràmetre `llista` i la variable `nombres` són dos noms per a **la mateixa llista**. `append()` modifica aquesta llista, i el canvi es veu des de fora. En canvi, `llista = []` només fa que el nom local apunti a una llista **nova**: la de fora no es toca. És el mateix que vas veure amb els àlies de llistes a la unitat 7.

!!! example "B10.9 ★★ `global`"
    Què mostra aquest programa? Què passaria si llevassis la línia `global punts`?

    ```python
    punts = 0


    def encert():
        global punts
        punts = punts + 10


    def errada():
        global punts
        punts = punts - 5


    encert()
    encert()
    errada()
    print(punts)
    ```

    ??? success "Solució"
        Mostra `15`.

        Sense `global punts`, la línia `punts = punts + 10` faria que `punts` fos una variable **local** de la funció. Com que es llegeix (`punts + 10`) abans d'haver-li donat cap valor local, Python donaria l'error `UnboundLocalError`. És el cas que trobaràs als programes de MakeCode, on cada esdeveniment és una funció.

!!! example "B10.10 ★★ Troba els errors"
    Aquest programa té **quatre** errors. Troba'ls i corregeix-los.

    ```python
    def mitjana(a, b, c)
        resultat = (a + b + c) / 3

    print(mitjana(6, 7))
    print("La mitjana és " + mitjana(6, 7, 8))
    ```

    ??? success "Solució"
        1. Falten els dos punts al final del `def`.
        2. La funció no té `return`: tornaria `None`.
        3. `mitjana(6, 7)` passa dos arguments, però la funció en demana tres (`TypeError`).
        4. No es pot concatenar un text amb un nombre: cal `str()` o una f-string.

        ```python
        def mitjana(a, b, c):
            resultat = (a + b + c) / 3
            return resultat


        print(mitjana(6, 7, 8))
        print("La mitjana és " + str(mitjana(6, 7, 8)))
        ```

        ```text
        7.0
        La mitjana és 7.0
        ```

## B10.2. Funcions que retornen un valor

!!! example "B10.11 ★ Euros i cèntims"
    Escriu la funció `a_centims(euros)`, que torni la quantitat en cèntims com a nombre enter, i la funció `a_euros(centims)`, que faci el contrari. Prova-les amb 3,45 €, 1,15 € i 1250 cèntims.

    ??? success "Solució"
        ```python
        def a_centims(euros):
            return round(euros * 100)


        def a_euros(centims):
            return centims / 100


        print(a_centims(3.45))
        print(a_centims(1.15))
        print(a_euros(1250))
        ```

        ```text
        345
        115
        12.5
        ```

        Es fa servir `round()` i no `int()` perquè l'ordinador no guarda exactament molts de decimals: `1.15 * 100` dona `114.99999999999999`, i `int()` el tallaria a 114, un cèntim de menys.

!!! example "B10.12 ★ Parell o senar"
    Escriu la funció `es_parell(n)`, que torni `True` si `n` és parell i `False` si no. Fes-la servir en un bucle que mostri, de l'1 al 6, cada nombre i si és parell.

    ??? success "Solució"
        ```python
        def es_parell(n):
            return n % 2 == 0


        for i in range(1, 7):
            print(i, es_parell(i))
        ```

        ```text
        1 False
        2 True
        3 False
        4 True
        5 False
        6 True
        ```

        No cal escriure `if n % 2 == 0: return True else: return False`: la comparació `n % 2 == 0` ja és un valor `True` o `False`, i es pot tornar directament.

!!! example "B10.13 ★ El valor absolut"
    Escriu la funció `absolut(x)` sense fer servir `abs()`. Prova-la amb -7, 0 i 3,5.

    ??? success "Solució"
        ```python
        def absolut(x):
            if x < 0:
                return -x
            return x


        print(absolut(-7), absolut(0), absolut(3.5))
        ```

        ```text
        7 0 3.5
        ```

!!! example "B10.14 ★ La nota en paraules"
    Escriu la funció `qualificacio(nota)`, que torni `"Insuficient"` (menys de 5), `"Suficient"` (de 5 a menys de 6), `"Bé"` (de 6 a menys de 7), `"Notable"` (de 7 a menys de 9) o `"Excel·lent"` (9 o més). Si la nota no és entre 0 i 10, ha de tornar `"Nota no vàlida"`. Prova-la amb 4,9, 5, 6,5, 8, 9, 10 i 11.

    ??? success "Solució"
        ```python
        def qualificacio(nota):
            if nota < 0 or nota > 10:
                return "Nota no vàlida"
            if nota < 5:
                return "Insuficient"
            if nota < 6:
                return "Suficient"
            if nota < 7:
                return "Bé"
            if nota < 9:
                return "Notable"
            return "Excel·lent"


        for n in [4.9, 5, 6.5, 8, 9, 10, 11]:
            print(n, qualificacio(n))
        ```

        ```text
        4.9 Insuficient
        5 Suficient
        6.5 Bé
        8 Notable
        9 Excel·lent
        10 Excel·lent
        11 Nota no vàlida
        ```

        Com que cada `return` acaba la funció, no cal `elif`: si s'arriba a `if nota < 6`, ja se sap que la nota és 5 o més.

!!! example "B10.15 ★★ El factorial"
    El factorial d'un nombre `n` (s'escriu `n!`) és el producte de tots els enters de l'1 a `n`: `5! = 5 · 4 · 3 · 2 · 1 = 120`. Per conveni, `0! = 1`. Escriu la funció `factorial(n)` amb un bucle i mostra els factorials del 0 al 6.

    ??? success "Solució"
        ```python
        def factorial(n):
            producte = 1
            for i in range(2, n + 1):
                producte = producte * i
            return producte


        for n in range(7):
            print(n, factorial(n))
        ```

        ```text
        0 1
        1 1
        2 2
        3 6
        4 24
        5 120
        6 720
        ```

        El `return` va **fora** del bucle, quan el producte ja és complet. Si estigués dins, la funció acabaria a la primera volta. Per a `n = 0` i `n = 1` el bucle no fa cap volta i es torna l'1 inicial.

!!! example "B10.16 ★★ El màxim comú divisor"
    L'algorisme d'Euclides calcula el màxim comú divisor de dos enters positius: mentre `b` no sigui 0, es substitueix el parell `(a, b)` per `(b, a % b)`; quan `b` és 0, el resultat és `a`. Escriu `mcd(a, b)` i, a partir d'aquesta, `mcm(a, b)` sabent que `mcm(a, b) = a · b / mcd(a, b)`. Prova-les amb 12 i 18, i amb 7 i 5.

    ??? success "Solució"
        ```python
        def mcd(a, b):
            while b != 0:
                a, b = b, a % b
            return a


        def mcm(a, b):
            return a * b // mcd(a, b)


        print(mcd(12, 18), mcm(12, 18))
        print(mcd(7, 5), mcm(7, 5))
        ```

        ```text
        6 36
        1 35
        ```

        `mcm` reaprofita `mcd`: no cal tornar a escriure l'algorisme. Es fa servir `//` perquè el resultat sigui enter (la divisió sempre és exacta).

!!! example "B10.17 ★★ Dins un interval"
    Escriu la funció `limita(valor, minim, maxim)`, que torni el valor si és dins l'interval, `minim` si és més petit i `maxim` si és més gran. Aquesta funció és molt útil amb sensors (la faràs servir a la [pràctica 8](practiques/microbit-8-nivell.md)). Prova-la amb -3, 2 i 9 a l'interval de 0 a 4.

    ??? success "Solució"
        ```python
        def limita(valor, minim, maxim):
            if valor < minim:
                return minim
            if valor > maxim:
                return maxim
            return valor


        print(limita(-3, 0, 4), limita(2, 0, 4), limita(9, 0, 4))
        ```

        ```text
        0 2 4
        ```

        Es pot escriure en una línia amb funcions de Python: `return max(minim, min(valor, maxim))`.

!!! example "B10.18 ★★★ Comptar xifres"
    Escriu la funció `xifres(n)`, que torni quantes xifres té un enter **sense convertir-lo a text**: divideix entre 10 (`//`) fins que arribi a 0. Ha de funcionar també amb el 0 (1 xifra) i amb nombres negatius. Després escriu `suma_xifres(n)`. Prova-les amb 0, 7, 2027 i -450.

    ??? success "Solució"
        ```python
        def xifres(n):
            n = abs(n)
            if n == 0:
                return 1
            comptador = 0
            while n > 0:
                n = n // 10
                comptador += 1
            return comptador


        def suma_xifres(n):
            n = abs(n)
            suma = 0
            while n > 0:
                suma += n % 10
                n = n // 10
            return suma


        for n in [0, 7, 2027, -450]:
            print(n, xifres(n), suma_xifres(n))
        ```

        ```text
        0 1 0
        7 1 7
        2027 4 11
        -450 3 9
        ```

        `n % 10` dona la darrera xifra i `n // 10` la lleva. Canviar `n` dins la funció no afecta la variable del programa principal: `n` és un paràmetre local. Comprova-ho: `len(str(abs(n)))` dona el mateix nombre de xifres.

## B10.3. Paràmetres, valors per defecte i diversos resultats

!!! example "B10.19 ★ Un marc de text"
    Escriu la funció `marc(text, simbol="*")`, que mostri el text envoltat per un marc del símbol indicat, amb un espai a cada costat del text. Crida-la amb `"PTD I"` i amb `"Funcions"` i el símbol `"#"`.

    ??? success "Solució"
        ```python
        def marc(text, simbol="*"):
            amplada = len(text) + 4
            print(simbol * amplada)
            print(simbol + " " + text + " " + simbol)
            print(simbol * amplada)


        marc("PTD I")
        marc("Funcions", "#")
        ```

        ```text
        *********
        * PTD I *
        *********
        ############
        # Funcions #
        ############
        ```

        Aquesta funció **mostra** i no **torna**: és correcte, perquè la seva feina és precisament escriure a la pantalla i el programa no ha de fer servir cap resultat.

!!! example "B10.20 ★ Mínim i màxim alhora"
    Escriu la funció `extrems(llista)`, que torni el valor més petit i el més gran **en un sol `return`**. Recull-los en dues variables i mostra'ls.

    ??? success "Solució"
        ```python
        def extrems(llista):
            return min(llista), max(llista)


        temperatures = [14, 19, 22, 17, 11, 20]
        minima, maxima = extrems(temperatures)
        print("Mínima:", minima, "· Màxima:", maxima)
        print(extrems(temperatures))
        ```

        ```text
        Mínima: 11 · Màxima: 22
        (11, 22)
        ```

        Quan es tornen diversos valors separats per comes, Python els torna com una **tupla**. Es poden recollir en tantes variables com valors, o guardar la tupla sencera.

!!! example "B10.21 ★★ Divisió entera"
    Escriu la funció `divideix(dividend, divisor)`, que torni el quocient i el residu. Si el divisor és 0, ha de tornar `None`. Fes-la servir per repartir 47 caramels entre 6 persones, i després entre 0 persones.

    ??? success "Solució"
        ```python
        def divideix(dividend, divisor):
            if divisor == 0:
                return None
            return dividend // divisor, dividend % divisor


        resultat = divideix(47, 6)
        q, r = resultat
        print(f"Cada persona en rep {q} i en sobren {r}.")

        resultat = divideix(47, 0)
        if resultat is None:
            print("No es pot repartir entre 0 persones.")
        ```

        ```text
        Cada persona en rep 7 i en sobren 5.
        No es pot repartir entre 0 persones.
        ```

        Abans de desempaquetar el resultat s'ha de comprovar que no sigui `None`: `q, r = None` donaria un `TypeError`. Python també té la funció `divmod(47, 6)`, que fa el mateix.

!!! example "B10.22 ★★ Arguments amb nom"
    Escriu la funció `rectangle(amplada, altura, simbol="#", ple=True)`, que dibuixi un rectangle de caràcters. Si `ple` és `False`, només s'ha de dibuixar el contorn. Crida-la tres vegades: un rectangle de 5 × 3 ple, un de 6 × 4 buit amb `"o"`, i un de 4 × 2 indicant **tots** els arguments pel nom.

    ??? success "Solució"
        ```python
        def rectangle(amplada, altura, simbol="#", ple=True):
            for fila in range(altura):
                if ple or fila == 0 or fila == altura - 1:
                    print(simbol * amplada)
                else:
                    print(simbol + " " * (amplada - 2) + simbol)


        rectangle(5, 3)
        print()
        rectangle(6, 4, "o", ple=False)
        print()
        rectangle(altura=2, amplada=4, ple=True, simbol="+")
        ```

        ```text
        #####
        #####
        #####

        oooooo
        o    o
        o    o
        oooooo

        ++++
        ++++
        ```

        Escriure `ple=False` pel nom fa que la crida s'entengui sense mirar la definició: `rectangle(6, 4, "o", False)` funcionaria igual, però el `False` no diu què vol dir.

!!! example "B10.23 ★★ El temps en hores, minuts i segons"
    Escriu `a_hms(segons)`, que torni una tupla `(hores, minuts, segons)`, i `format_hms(segons)`, que la faci servir per tornar un text com `"01:02:05"`. Prova-ho amb 3725 i amb 59 segons.

    ??? success "Solució"
        ```python
        def a_hms(segons):
            hores = segons // 3600
            minuts = (segons % 3600) // 60
            return hores, minuts, segons % 60


        def format_hms(segons):
            h, m, s = a_hms(segons)
            return f"{h:02d}:{m:02d}:{s:02d}"


        print(a_hms(3725))
        print(format_hms(3725))
        print(format_hms(59))
        ```

        ```text
        (1, 2, 5)
        01:02:05
        00:00:59
        ```

        `:02d` dins la f-string escriu l'enter amb dues xifres, posant-hi un zero davant si cal.

!!! example "B10.24 ★★★ L'error del valor per defecte"
    Aquesta funció hauria de crear una llista nova cada vegada que no se li passa cap llista, però el resultat és sorprenent. Executa-la, explica què passa i corregeix-la.

    ```python
    def afegeix(element, llista=[]):
        llista.append(element)
        return llista


    print(afegeix("poma"))
    print(afegeix("pera"))
    ```

    ??? success "Solució"
        Mostra `['poma']` i després `['poma', 'pera']`. El valor per defecte `[]` es crea **una sola vegada**, quan Python llegeix el `def`, i totes les crides que no passen cap llista fan servir la mateixa. La manera habitual de corregir-ho és fer servir `None` com a valor per defecte i crear la llista dins:

        ```python
        def afegeix(element, llista=None):
            if llista is None:
                llista = []
            llista.append(element)
            return llista


        print(afegeix("poma"))
        print(afegeix("pera"))
        ```

        ```text
        ['poma']
        ['pera']
        ```

        Aquest comportament va més enllà de la unitat, però és un error molt conegut: per això els valors per defecte haurien de ser nombres, textos, `True`/`False` o `None`, i no llistes ni diccionaris.

## B10.4. Funcions amb cadenes i llistes

!!! example "B10.25 ★ Comptar vocals"
    Escriu la funció `compta_vocals(text)`, que torni quantes vocals té un text, en majúscules o minúscules i també amb accent (`àèéíòóúïü`). Prova-la amb `"Programació"` i amb `"MURTA"`.

    ??? success "Solució"
        ```python
        VOCALS = "aeiouàèéíòóúïü"


        def compta_vocals(text):
            comptador = 0
            for lletra in text.lower():
                if lletra in VOCALS:
                    comptador += 1
            return comptador


        print(compta_vocals("Programació"))
        print(compta_vocals("MURTA"))
        ```

        ```text
        5
        2
        ```

        `VOCALS` s'escriu en majúscules perquè és una **constant**: una variable global que la funció només llegeix i que no canvia mai.

!!! example "B10.26 ★ Les inicials"
    Escriu `inicials(nom_complet)`, que torni les inicials en majúscules, amb un punt darrere cada una: `"aina ferrer pons"` → `"A.F.P."`.

    ??? success "Solució"
        ```python
        def inicials(nom_complet):
            resultat = ""
            for paraula in nom_complet.split():
                resultat += paraula[0].upper() + "."
            return resultat


        print(inicials("aina ferrer pons"))
        print(inicials("Biel   Mas"))
        ```

        ```text
        A.F.P.
        B.M.
        ```

        `split()` sense arguments separa per qualsevol quantitat d'espais, per això el segon exemple també funciona.

!!! example "B10.27 ★★ Cap i cua"
    Escriu `es_capicua(text)`, que torni `True` si el text es llegeix igual d'esquerra a dreta que de dreta a esquerra, sense tenir en compte els espais ni les majúscules. Prova-la amb `"Anna"`, `"Ser res"` i `"Python"`.

    ??? success "Solució"
        ```python
        def neteja(text):
            return text.lower().replace(" ", "")


        def es_capicua(text):
            net = neteja(text)
            return net == net[::-1]


        print(es_capicua("Anna"))
        print(es_capicua("Ser res"))
        print(es_capicua("Python"))
        ```

        ```text
        True
        True
        False
        ```

        Separar la neteja en una funció pròpia permet millorar-la més endavant sense tocar `es_capicua`. Per exemple, `neteja` podria llevar també els signes de puntuació (`"Anna!"`) o canviar les vocals amb accent per vocals sense accent.

!!! example "B10.28 ★★ Filtrar una llista"
    Escriu `aprovats(notes)`, que rebi una llista de notes i **torni una llista nova** amb les que són 5 o més, sense modificar l'original. Comprova que l'original no ha canviat.

    ??? success "Solució"
        ```python
        def aprovats(notes):
            resultat = []
            for nota in notes:
                if nota >= 5:
                    resultat.append(nota)
            return resultat


        notes = [4.5, 7, 5, 3.2, 9.1, 6]
        print(aprovats(notes))
        print(notes)
        ```

        ```text
        [7, 5, 9.1, 6]
        [4.5, 7, 5, 3.2, 9.1, 6]
        ```

!!! example "B10.29 ★★ Comptar paraules"
    Escriu `frequencies(text)`, que torni un **diccionari** amb quantes vegades surt cada paraula (en minúscules). Després escriu `mes_frequent(diccionari)`, que torni la paraula que surt més vegades. Prova-ho amb `"el gat i el ca i el moix"`.

    ??? success "Solució"
        ```python
        def frequencies(text):
            comptador = {}
            for paraula in text.lower().split():
                if paraula in comptador:
                    comptador[paraula] += 1
                else:
                    comptador[paraula] = 1
            return comptador


        def mes_frequent(diccionari):
            millor = None
            for paraula in diccionari:
                if millor is None or diccionari[paraula] > diccionari[millor]:
                    millor = paraula
            return millor


        f = frequencies("el gat i el ca i el moix")
        print(f)
        print(mes_frequent(f))
        ```

        ```text
        {'el': 3, 'gat': 1, 'i': 2, 'ca': 1, 'moix': 1}
        el
        ```

        Si hi ha un empat, `mes_frequent` torna la primera paraula que ha arribat al màxim, perquè només canvia quan en troba una amb **més** aparicions.

!!! example "B10.30 ★★ La posició del màxim"
    Escriu `posicio_maxim(llista)`, que torni la **posició** del valor més gran sense fer servir `max()` ni `index()`. Si la llista és buida, ha de tornar `None`. Prova-la amb `[12, 45, 7, 45, 30]` i amb una llista buida.

    ??? success "Solució"
        ```python
        def posicio_maxim(llista):
            if len(llista) == 0:
                return None
            millor = 0
            for i in range(1, len(llista)):
                if llista[i] > llista[millor]:
                    millor = i
            return millor


        print(posicio_maxim([12, 45, 7, 45, 30]))
        print(posicio_maxim([]))
        ```

        ```text
        1
        None
        ```

        Torna l'1 i no el 3 perquè la comparació és `>` i no `>=`: amb un empat, es queda amb la primera posició. La faràs servir a la [pràctica 9](practiques/mbot2-9-explorador.md) per saber cap a on hi ha més espai lliure.

!!! example "B10.31 ★★ Normalitzar un nom"
    Escriu `normalitza(nom)`, que llevi els espais del principi i del final i posi en majúscula la primera lletra de cada paraula i en minúscula la resta: `"  mARIA  del mar "` → `"Maria Del Mar"`. Fes-la servir per normalitzar tota una llista de noms amb una segona funció, `normalitza_llista(noms)`.

    ??? success "Solució"
        ```python
        def normalitza(nom):
            paraules = []
            for paraula in nom.split():
                paraules.append(paraula[0].upper() + paraula[1:].lower())
            return " ".join(paraules)


        def normalitza_llista(noms):
            resultat = []
            for nom in noms:
                resultat.append(normalitza(nom))
            return resultat


        print(normalitza("  mARIA  del mar "))
        print(normalitza_llista(["joan", "  PERE   ", "aNNA maria"]))
        ```

        ```text
        Maria Del Mar
        ['Joan', 'Pere', 'Anna Maria']
        ```

        Python té el mètode `title()`, que fa una cosa semblant, però amb noms com `"d'Alòs"` pot donar resultats estranys (posa en majúscula la lletra que va darrere l'apòstrof). Fer la funció tu mateix et permet decidir què ha de passar en aquests casos.

!!! example "B10.32 ★★★ Notes ponderades"
    Cada alumne té una llista de tres notes: examen, pràctiques i projecte. La nota final és el 50 % de l'examen, el 30 % de les pràctiques i el 20 % del projecte. Escriu:

    - `nota_final(notes, pesos=(0.5, 0.3, 0.2))`, que torni la nota final arrodonida a un decimal;
    - `informe(alumnes)`, que rebi un diccionari `{nom: [notes]}` i mostri una línia per alumne amb la nota final i la qualificació de l'exercici B10.14.

    Dades: `{"Aina": [6, 8, 9], "Biel": [4, 5, 3], "Carla": [9.5, 9, 10]}`.

    ??? success "Solució"
        ```python
        def qualificacio(nota):
            if nota < 5:
                return "Insuficient"
            if nota < 6:
                return "Suficient"
            if nota < 7:
                return "Bé"
            if nota < 9:
                return "Notable"
            return "Excel·lent"


        def nota_final(notes, pesos=(0.5, 0.3, 0.2)):
            total = 0
            for i in range(len(notes)):
                total += notes[i] * pesos[i]
            return round(total, 1)


        def informe(alumnes):
            for nom in alumnes:
                final = nota_final(alumnes[nom])
                print(f"{nom:<8}{final:>5}  {qualificacio(final)}")


        informe({"Aina": [6, 8, 9], "Biel": [4, 5, 3], "Carla": [9.5, 9, 10]})
        ```

        ```text
        Aina      7.2  Notable
        Biel      4.1  Insuficient
        Carla     9.4  Excel·lent
        ```

        La nota exacta de Carla és 9,45, però `round(9.45, 1)` dona `9.4` i no `9.5`: l'ordinador no pot guardar 9,45 exactament i el guarda com un nombre una mica més petit. Si les notes s'han d'arrodonir sempre cap amunt a partir de 5, s'ha de fer d'una altra manera (per exemple, amb el mòdul `decimal`), o decidir-ho i explicar-ho als criteris d'avaluació.

        Els pesos són una tupla com a valor per defecte (una tupla no es pot modificar, així que no té el problema de l'exercici B10.24). Si un altre curs pondera diferent, basta cridar `nota_final(notes, (0.6, 0.2, 0.2))`. `:<8` i `:>5` alineen el text a l'esquerra en 8 caràcters i el nombre a la dreta en 5.

## B10.5. Dividir un programa en funcions

!!! example "B10.33 ★★ Del codi repetit a una funció"
    Aquest programa repeteix tres vegades el mateix càlcul. Reescriu-lo amb una funció `imc(pes, altura)` i una funció `mostra(nom, pes, altura)`, de manera que el programa principal tengui només tres línies.

    ```python
    imc1 = 60 / (1.65 * 1.65)
    print("Aina:", round(imc1, 1))
    imc2 = 72 / (1.80 * 1.80)
    print("Biel:", round(imc2, 1))
    imc3 = 55 / (1.58 * 1.58)
    print("Carla:", round(imc3, 1))
    ```

    ??? success "Solució"
        ```python
        def imc(pes, altura):
            return pes / altura ** 2


        def mostra(nom, pes, altura):
            print(nom + ":", round(imc(pes, altura), 1))


        mostra("Aina", 60, 1.65)
        mostra("Biel", 72, 1.80)
        mostra("Carla", 55, 1.58)
        ```

        ```text
        Aina: 22.0
        Biel: 22.2
        Carla: 22.0
        ```

        L'índex de massa corporal (pes en kg dividit per l'altura en metres al quadrat) és només un càlcul d'exemple; les dades són inventades. Si s'hagués de canviar el càlcul o la manera de mostrar-lo, ara es faria en un sol lloc.

!!! example "B10.34 ★★ Provar una funció amb `assert`"
    Una manera ràpida de provar una funció és escriure, després de definir-la, unes quantes línies `assert`: `assert condicio` no fa res si la condició és vertadera, però atura el programa amb un `AssertionError` si és falsa. Escriu `es_traspas(any)` (múltiple de 4 i no de 100, o múltiple de 400) i prova-la amb `assert` amb 2024, 2027, 1900 i 2000, que són els casos de la taula de proves de la unitat 8: un cas normal de cada tipus i els casos límit.

    ??? success "Solució"
        ```python
        def es_traspas(any):
            return (any % 4 == 0 and any % 100 != 0) or any % 400 == 0


        assert es_traspas(2024) == True
        assert es_traspas(2027) == False
        assert es_traspas(1900) == False      # múltiple de 100: no
        assert es_traspas(2000) == True       # múltiple de 400: sí
        print("Totes les proves han passat")
        ```

        ```text
        Totes les proves han passat
        ```

        Prova de canviar `400` per `40` a la funció: el programa s'atura a la línia de l'any 2000 i et diu quina prova ha fallat. Les proves amb `assert` es poden tornar a executar cada vegada que canvies la funció, sense haver de teclejar dades.

!!! example "B10.35 ★★ Un menú amb funcions"
    Fes un programa de conversió d'unitats amb un menú: 1) °C a °F, 2) km a milles, 3) sortir. Cada opció ha de ser una funció que **rebi** el valor i **torni** el resultat (sense `input()` ni `print()` a dins). El menú es mostra amb una funció `menu()` que torna l'opció triada.

    ??? success "Solució"
        ```python
        def celsius_a_fahrenheit(c):
            return c * 9 / 5 + 32


        def km_a_milles(km):
            return km / 1.609344


        def menu():
            print("1) °C a °F   2) km a milles   3) sortir")
            return input("Opció: ")


        opcio = menu()
        while opcio != "3":
            if opcio == "1":
                c = float(input("Graus Celsius: "))
                print(round(celsius_a_fahrenheit(c), 1), "°F")
            elif opcio == "2":
                km = float(input("Quilòmetres: "))
                print(round(km_a_milles(km), 2), "milles")
            else:
                print("Opció no vàlida")
            opcio = menu()
        print("Adéu!")
        ```

        Exemple d'execució amb les entrades `1`, `25`, `2`, `10` i `3`:

        ```text
        1) °C a °F   2) km a milles   3) sortir
        Opció: 1
        Graus Celsius: 25
        77.0 °F
        1) °C a °F   2) km a milles   3) sortir
        Opció: 2
        Quilòmetres: 10
        6.21 milles
        1) °C a °F   2) km a milles   3) sortir
        Opció: 3
        Adéu!
        ```

        Com que les funcions de càlcul no fan `input()` ni `print()`, es poden provar amb `assert` (B10.34) i reaprofitar a qualsevol altre programa, també en una pàgina web o a la micro:bit.

!!! example "B10.36 ★★★ Disseny descendent: el caixer"
    Un caixer automàtic només té bitllets de 50, 20 i 10 € i dona sempre el menor nombre de bitllets possible. Dissenya el programa **de dalt a baix**: primer escriu el programa principal com si les funcions ja existissin, i després escriu-les.

    - `es_valida(quantitat)`: torna `True` si la quantitat és positiva, múltiple de 10 i com a màxim de 600 €.
    - `desglossa(quantitat)`: torna un diccionari `{bitllet: nombre}` amb els bitllets que s'han de donar (només els que en surt almenys un).
    - `mostra_bitllets(desglossament)`: el mostra en una línia per bitllet.

    Prova-ho amb 180, 70, 35 i 1000 €.

    ??? success "Solució"
        ```python
        BITLLETS = [50, 20, 10]
        MAXIM = 600


        def es_valida(quantitat):
            return 0 < quantitat <= MAXIM and quantitat % 10 == 0


        def desglossa(quantitat):
            resultat = {}
            for bitllet in BITLLETS:
                nombre = quantitat // bitllet
                if nombre > 0:
                    resultat[bitllet] = nombre
                    quantitat = quantitat - nombre * bitllet
            return resultat


        def mostra_bitllets(desglossament):
            for bitllet in desglossament:
                print(f"  {desglossament[bitllet]} × {bitllet} €")


        for quantitat in [180, 70, 35, 1000]:
            print(f"{quantitat} €:")
            if es_valida(quantitat):
                mostra_bitllets(desglossa(quantitat))
            else:
                print("  Quantitat no vàlida")
        ```

        ```text
        180 €:
          3 × 50 €
          1 × 20 €
          1 × 10 €
        70 €:
          1 × 50 €
          1 × 20 €
        35 €:
          Quantitat no vàlida
        1000 €:
          Quantitat no vàlida
        ```

        L'algorisme de triar sempre el bitllet més gran possible (s'anomena **voraç**) dona el mínim de bitllets amb 50, 20 i 10, però no amb qualsevol combinació de valors: amb bitllets de 40, 30 i 10, per a 60 € donaria 40 + 10 + 10 en lloc de 30 + 30.

!!! example "B10.37 ★★★ El joc de pedra, paper i tisora"
    Escriu el joc contra l'ordinador, a 3 partides guanyades, amb aquestes funcions:

    - `jugada_ordinador()`: torna `"pedra"`, `"paper"` o `"tisora"` a l'atzar.
    - `guanyador(j1, j2)`: torna `1` si guanya `j1`, `2` si guanya `j2` i `0` si hi ha empat. **No** ha de fer `input()` ni `print()`.
    - `demana_jugada()`: demana la jugada fins que sigui vàlida.

    Prova `guanyador` amb `assert` amb tots els casos abans de fer el bucle del joc.

    ??? success "Solució"
        ```python
        import random

        OPCIONS = ["pedra", "paper", "tisora"]
        GUANYA_A = {"pedra": "tisora", "paper": "pedra", "tisora": "paper"}


        def jugada_ordinador():
            return random.choice(OPCIONS)


        def guanyador(j1, j2):
            if j1 == j2:
                return 0
            if GUANYA_A[j1] == j2:
                return 1
            return 2


        def demana_jugada():
            jugada = input("pedra, paper o tisora? ").strip().lower()
            while jugada not in OPCIONS:
                jugada = input("No és vàlida. pedra, paper o tisora? ").strip().lower()
            return jugada


        # Proves
        assert guanyador("pedra", "tisora") == 1
        assert guanyador("tisora", "paper") == 1
        assert guanyador("paper", "pedra") == 1
        assert guanyador("tisora", "pedra") == 2
        assert guanyador("paper", "tisora") == 2
        assert guanyador("pedra", "paper") == 2
        for o in OPCIONS:
            assert guanyador(o, o) == 0

        # Joc
        meves, seves = 0, 0
        while meves < 3 and seves < 3:
            jo = demana_jugada()
            ordinador = jugada_ordinador()
            resultat = guanyador(jo, ordinador)
            if resultat == 1:
                meves += 1
            elif resultat == 2:
                seves += 1
            print(f"L'ordinador treu {ordinador}. Marcador: {meves}-{seves}")
        print("Has guanyat!" if meves == 3 else "Guanya l'ordinador.")
        ```

        El diccionari `GUANYA_A` substitueix sis `if`: diu a quina jugada guanya cada opció. Les 9 combinacions possibles es proven en 9 `assert`. Com que `guanyador` no depèn de l'atzar ni del teclat, és la part més fàcil de provar; per això convé separar sempre la lògica de l'entrada i la sortida.

!!! example "B10.38 ★★★ Refactoritzar el codi d'un company"
    *Refactoritzar* és millorar l'organització d'un programa sense canviar el que fa. Aquest programa funciona, però és difícil de llegir. Reescriu-lo amb funcions ben anomenades i comprova que mostra exactament el mateix.

    ```python
    d = [("dl", 21, 0), ("dt", 24, 2), ("dc", 19, 12), ("dj", 17, 30), ("dv", 22, 4)]
    s = 0
    for x in d:
        s = s + x[1]
    print("Temperatura mitjana:", round(s / len(d), 1))
    p = 0
    for x in d:
        p = p + x[2]
    print("Pluja total:", p, "l/m²")
    for x in d:
        if x[2] > 10:
            print("Dia de pluja forta:", x[0])
    ```

    ??? success "Solució"
        ```python
        def mitjana_temperatura(dies):
            suma = 0
            for dia, temperatura, pluja in dies:
                suma += temperatura
            return round(suma / len(dies), 1)


        def pluja_total(dies):
            total = 0
            for dia, temperatura, pluja in dies:
                total += pluja
            return total


        def dies_pluja_forta(dies, llindar=10):
            resultat = []
            for dia, temperatura, pluja in dies:
                if pluja > llindar:
                    resultat.append(dia)
            return resultat


        setmana = [("dl", 21, 0), ("dt", 24, 2), ("dc", 19, 12), ("dj", 17, 30), ("dv", 22, 4)]
        print("Temperatura mitjana:", mitjana_temperatura(setmana))
        print("Pluja total:", pluja_total(setmana), "l/m²")
        for dia in dies_pluja_forta(setmana):
            print("Dia de pluja forta:", dia)
        ```

        ```text
        Temperatura mitjana: 20.6
        Pluja total: 48 l/m²
        Dia de pluja forta: dc
        Dia de pluja forta: dj
        ```

        Els canvis: noms que diuen què guarden (`setmana`, `pluja`), una funció per càlcul, el llindar de 10 l/m² com a paràmetre amb valor per defecte, i el desempaquetament `for dia, temperatura, pluja in dies` en lloc de `x[1]` i `x[2]`. Les dades són inventades.

## B10.6. Mòduls

!!! example "B10.39 ★ Tres maneres d'importar"
    Reescriu aquest programa tres vegades: amb `import math`, amb `from math import sqrt, pi` i amb `import math as m`. Què mostra?

    ```python
    radi = 3
    print(round(pi * radi ** 2, 2))
    print(sqrt(81))
    ```

    ??? success "Solució"
        ```python
        import math
        radi = 3
        print(round(math.pi * radi ** 2, 2))
        print(math.sqrt(81))

        from math import sqrt, pi
        print(round(pi * radi ** 2, 2))
        print(sqrt(81))

        import math as m
        print(round(m.pi * radi ** 2, 2))
        print(m.sqrt(81))
        ```

        Les tres versions mostren `28.27` i `9.0`. El programa original no funciona tal com està, perquè `pi` i `sqrt` no estan definits fins que no s'importen.

!!! example "B10.40 ★★ Tirar daus"
    Amb el mòdul `random`, escriu `tira(daus=2, cares=6)`, que torni la suma de tirar el nombre de daus indicat. Després, amb `tira_moltes(vegades)`, simula 6000 tirades de dos daus i torna un diccionari amb quantes vegades surt cada suma. Quina suma surt més sovint? Per què?

    ??? success "Solució"
        ```python
        import random


        def tira(daus=2, cares=6):
            suma = 0
            for i in range(daus):
                suma += random.randint(1, cares)
            return suma


        def tira_moltes(vegades):
            comptador = {}
            for suma in range(2, 13):
                comptador[suma] = 0
            for i in range(vegades):
                comptador[tira()] += 1
            return comptador


        resultats = tira_moltes(6000)
        for suma in resultats:
            print(suma, resultats[suma])
        ```

        Els resultats canvien a cada execució, però el 7 és sempre la suma més freqüent (unes 1000 vegades de 6000), i el 2 i el 12, les menys (unes 170). Hi ha 6 combinacions de dos daus que sumen 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) i només una que suma 2 o 12, d'un total de 36.

        Per provar `tira_moltes` amb resultats sempre iguals es pot escriure `random.seed(1)` al principi: el generador d'atzar torna sempre la mateixa seqüència.

!!! example "B10.41 ★★ El teu mòdul de textos"
    Crea el mòdul `textos.py` amb les funcions `compta_vocals`, `inicials` i `es_capicua` dels exercicis B10.25 a B10.27 (amb el seu *docstring*). Després crea, a la mateixa carpeta, el programa `prova_textos.py`, que importi el mòdul amb `import textos` i en provi les tres funcions amb `assert`.

    ??? success "Solució"
        ```python title="textos.py"
        """Funcions per treballar amb textos (PTD I, unitat 10)."""

        VOCALS = "aeiouàèéíòóúïü"


        def compta_vocals(text):
            """Torna quantes vocals té el text, amb accent o sense."""
            comptador = 0
            for lletra in text.lower():
                if lletra in VOCALS:
                    comptador += 1
            return comptador


        def inicials(nom_complet):
            """Torna les inicials en majúscules amb un punt: 'aina mas' -> 'A.M.'."""
            resultat = ""
            for paraula in nom_complet.split():
                resultat += paraula[0].upper() + "."
            return resultat


        def es_capicua(text):
            """Torna True si el text es llegeix igual en tots dos sentits (sense espais ni majúscules)."""
            net = text.lower().replace(" ", "")
            return net == net[::-1]
        ```

        ```python title="prova_textos.py"
        import textos

        assert textos.compta_vocals("Programació") == 5
        assert textos.inicials("aina ferrer pons") == "A.F.P."
        assert textos.es_capicua("Ser res")
        assert not textos.es_capicua("Python")
        print("El mòdul textos funciona")
        help(textos.inicials)
        ```

        `help(textos.inicials)` mostra el *docstring* de la funció. El *docstring* de la primera línia del fitxer documenta el mòdul sencer.

!!! example "B10.42 ★★★ Un mòdul que també és un programa"
    Si al final de `textos.py` hi afegeixes proves amb `print()`, també s'executen cada vegada que un altre programa l'importa, i això molesta. Python ho resol amb aquesta condició, que només és vertadera quan el fitxer s'executa directament (i no quan s'importa):

    ```python
    if __name__ == "__main__":
        print("Proves del mòdul")
    ```

    Afegeix-la a `textos.py` amb les proves de l'exercici anterior a dins. Executa `textos.py` i després `prova_textos.py`. Què veus en cada cas?

    ??? success "Solució"
        ```python title="final de textos.py"
        if __name__ == "__main__":
            assert compta_vocals("Programació") == 5
            assert inicials("aina ferrer pons") == "A.F.P."
            assert es_capicua("Ser res")
            print("Proves de textos.py correctes")
        ```

        - En executar `textos.py`, `__name__` val `"__main__"`: es fan les proves i es mostra `Proves de textos.py correctes`.
        - En executar `prova_textos.py`, `textos.py` s'importa i dins el mòdul `__name__` val `"textos"`: les proves del mòdul no s'executen, i només es veu el que mostra `prova_textos.py`.

        Aquesta condició va una mica més enllà de la unitat, però la trobaràs a gairebé tots els programes de Python que llegeixis.

## B10.7. Funcions als dispositius (micro:bit i mBot2)

!!! info "Les funcions a MakeCode i a mBlock"
    - A **MakeCode**, les funcions són a la categoria **Advanced → Functions**, amb el botó **Make a Function…**. En crear-la, s'hi poden afegir paràmetres (de tipus text, nombre, booleà o llista), i el bloc **return** torna un valor. A la vista Python es veuen com un `def`.
    - A **mBlock**, a la categoria **My Blocks** (*Els meus blocs*), el botó **Make a Block** crea un bloc propi amb entrades (nombres, text o booleans). Els blocs propis de l'mBlock **no tornen cap valor**: per tornar-ne un, s'ha de guardar el resultat en una variable o passar a Python.

    Els noms dels menús poden variar amb la versió i l'idioma de l'editor: si no els trobes, cerca la categoria de color morat o rosa amb el nom *Functions* o *My Blocks*.

!!! example "B10.43 ★ Dels blocs al `def` (MakeCode)"
    Una alumna ha creat a MakeCode una funció **mostra_vides** amb un paràmetre numèric `vides`: si les vides són més de 0, mostra el nombre; si no, mostra la icona de la calavera (*skull*). Després la crida en prémer A amb `3` i en prémer B amb `0`. Escriu el Python equivalent i explica què és el paràmetre i què és l'argument.

    ??? success "Solució"
        ```python
        def mostra_vides(vides):
            if vides > 0:
                basic.show_number(vides)
            else:
                basic.show_icon(IconNames.SKULL)

        def on_button_pressed_a():
            mostra_vides(3)
        input.on_button_pressed(Button.A, on_button_pressed_a)

        def on_button_pressed_b():
            mostra_vides(0)
        input.on_button_pressed(Button.B, on_button_pressed_b)
        ```

        `vides` és el paràmetre (al bloc de definició de la funció) i `3` i `0` són els arguments (als blocs de crida). Fixa't que a MakeCode les funcions dels esdeveniments (`on_button_pressed_a`) i les que fas tu són el mateix: un `def`. La diferència és qui les crida: les teves les crides tu; les dels esdeveniments, la placa quan prems el botó. Aquest Python s'ha escrit a partir de la documentació; comprova a MakeCode si el que genera l'editor és idèntic.

!!! example "B10.44 ★★ La icona del temps (micro:bit, MicroPython)"
    Escriu la funció `icona_temperatura(t)` que **torni** (no mostri) una imatge segons la temperatura: `Image.SAD` si és menys de 15 °C, `Image.HAPPY` de 15 a 25 °C i `Image.ANGRY` si és més de 25 °C. El programa principal mostra cada segon la imatge que toca amb la temperatura de la placa. Per què és millor que la funció torni la imatge en lloc de mostrar-la?

    ??? success "Solució"
        ```python
        from microbit import *


        def icona_temperatura(t):
            if t < 15:
                return Image.SAD
            if t <= 25:
                return Image.HAPPY
            return Image.ANGRY


        while True:
            display.show(icona_temperatura(temperature()))
            sleep(1000)
        ```

        Si la funció torna la imatge, el programa principal decideix què en fa (mostrar-la, enviar-la per ràdio, fer-la parpellejar…), i la funció es pot provar a l'ordinador substituint les imatges per textos. És la idea de separar **decidir** de **mostrar**.

!!! example "B10.45 ★★ Una funció per moure l'mBot2"
    Al programa de la [pràctica 7](practiques/mbot2-7-gravadora.md), el bucle que reprodueix els moviments repeteix la pausa després de cada gir. Escriu una funció `fes_moviment(lletra, velocitat=50)` que faci el moviment d'una lletra (`"F"` endavant 10 cm, `"E"` gir de 90° a l'esquerra, `"D"` gir de 90° a la dreta) i, a partir d'aquesta, `reprodueix(moviments)`, que faci tota la llista.

    ??? success "Solució"
        ```python
        import mbot2, time


        def fes_moviment(lletra, velocitat=50):
            if lletra == "F":
                mbot2.straight(10, velocitat)
            elif lletra == "E":
                mbot2.turn(-90, velocitat)
                time.sleep(1)
            elif lletra == "D":
                mbot2.turn(90, velocitat)
                time.sleep(1)


        def reprodueix(moviments):
            for lletra in moviments:
                fes_moviment(lletra)


        reprodueix(["F", "F", "D", "F"])
        ```

        Ara la pausa després del gir s'escriu en un sol lloc. Si el vostre robot necessita més temps per girar, la canvieu una sola vegada. Com a la pràctica 7, els angles negatius giren a l'esquerra: comprova-ho amb el teu robot.

!!! example "B10.46 ★★★ Provar a l'ordinador la lògica del robot"
    El robot ha de triar el color del LED segons la distància que mesura l'ultrasons: vermell si és menys de 15 cm, groc de 15 a menys de 40 cm i verd si és 40 cm o més. Escriu a **VS Code** la funció `color_distancia(d)`, que torni una tupla `(vermell, verd, blau)` amb valors de 0 a 255, i prova-la amb `assert` als límits (14, 15, 39, 40). Després escriu les dues línies que la farien servir a l'mBot2.

    ??? success "Solució"
        ```python
        VERMELL = (255, 0, 0)
        GROC = (255, 200, 0)
        VERD = (0, 255, 0)


        def color_distancia(d):
            if d < 15:
                return VERMELL
            if d < 40:
                return GROC
            return VERD


        assert color_distancia(14) == VERMELL
        assert color_distancia(15) == GROC
        assert color_distancia(39) == GROC
        assert color_distancia(40) == VERD
        print("Proves correctes")
        ```

        A l'mBot2, dins el bucle:

        ```python
        r, g, b = color_distancia(mbuild.ultrasonic2.get())
        cyberpi.led.on(r, g, b)
        ```

        La funció no depèn de cap llibreria del robot: es pot provar a l'ordinador, on els errors són molt més fàcils de trobar. Al robot només s'hi copia quan ja funciona. És exactament el que faràs a la [pràctica 9](practiques/mbot2-9-explorador.md).

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 10](u10-funcions-moduls.md), que segueix les lliçons 12 i 15 del [curs de Python](https://youtu.be/Kp4Mvapo5kc) de Brais Moure (MoureDev). Les solucions en Python s'han executat abans de publicar-les; les de la micro:bit i l'mBot2 s'han comprovat amb una simulació de les llibreries, no amb els dispositius. Les funcions de MakeCode segueixen la guia [Writing Functions](https://makecode.microbit.org/courses/blocks-to-javascript/writing-functions) (els paràmetres i el bloc **return** als blocs s'han de comprovar a la versió actual de l'editor); `assert` i `__name__` segueixen la [documentació oficial de Python](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement). Les dades de temperatures, pluja, pesos i notes són inventades. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
