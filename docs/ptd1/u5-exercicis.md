# Unitat 5. Banc d'exercicis de bucles

Aquest banc completa els exercicis de la [unitat 5](u5-iteratives.md) amb 46 exercicis més, ordenats per tipus i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una idea de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees (bucle + condicional + comptador…). |
| ★★★ | Repte | Pensar l'algorisme abans d'escriure'l: bucles niats, banderes, casos especials. |

Els exercicis de l'apartat B5.1 es fan **sense ordinador**: són els que més s'assemblen a la part teòrica de l'examen. Els de l'apartat B5.6 es fan amb la **micro:bit** (o el seu simulador) i serveixen per relacionar els blocs de MakeCode amb el Python.

!!! tip "Com treure'n profit"
    No cal fer-los tots. Tria un parell d'exercicis de cada apartat al teu nivell i, quan te surtin sense mirar la solució, puja una estrella. Si un programa es queda penjat, atura'l amb ++ctrl+c++: probablement és un bucle infinit.

## B5.1. Segueix el bucle (sense ordinador)

Per seguir un bucle a mà, fes una **taula de traça**: una columna per a cada variable i una fila per a cada volta. Omple-la abans d'obrir la solució.

!!! example "B5.1 ★ Quins valors genera?"
    Escriu els valors que genera cada `range()`.

    `range(4, 9)` · `range(1, 20, 5)` · `range(20, 1, -5)` · `range(-3, 3)` · `range(0)`

    ??? success "Solució"
        - `range(4, 9)`: 4, 5, 6, 7, 8
        - `range(1, 20, 5)`: 1, 6, 11, 16
        - `range(20, 1, -5)`: 20, 15, 10, 5
        - `range(-3, 3)`: -3, -2, -1, 0, 1, 2
        - `range(0)`: cap valor; el bucle no fa cap volta.

!!! example "B5.2 ★ Escriu el `range()`"
    Escriu el `range()` que genera cada seqüència.

    1. 1, 2, 3, …, 10
    2. 0, 5, 10, …, 50
    3. 10, 9, 8, …, 1
    4. 100, 90, 80, …, 0
    5. Els senars de l'1 al 19

    ??? success "Solució"
        1. `range(1, 11)`
        2. `range(0, 51, 5)`
        3. `range(10, 0, -1)`
        4. `range(100, -1, -10)`: el final ha de ser **més petit** que 0 perquè el 0 hi entri.
        5. `range(1, 20, 2)` (també serveix `range(1, 21, 2)`).

!!! example "B5.3 ★ Taula de traça"
    Completa la taula de traça i escriu què mostra el programa.

    ```python
    a = 1
    for i in range(4):
        a = a * 2
        print(i, a)
    ```

    | Volta | `i` | `a` en acabar la volta |
    | --- | --- | --- |
    | 1 | | |
    | 2 | | |
    | 3 | | |
    | 4 | | |

    ??? success "Solució"
        | Volta | `i` | `a` en acabar la volta |
        | --- | --- | --- |
        | 1 | 0 | 2 |
        | 2 | 1 | 4 |
        | 3 | 2 | 8 |
        | 4 | 3 | 16 |

        ```text
        0 2
        1 4
        2 8
        3 16
        ```

!!! example "B5.4 ★★ Quantes voltes fa el `while`?"
    Digues què mostra aquest programa. Fes primer la taula de traça.

    ```python
    x = 50
    passes = 0
    while x > 5:
        x = x - 12
        passes = passes + 1
    print(x, passes)
    ```

    ??? success "Solució"
        `x` passa per 50 → 38 → 26 → 14 → 2. Quan val 2, la condició `x > 5` ja és falsa. Mostra `2 4`.

        Fixa't que el valor final de `x` (2) és més petit que el límit (5): el `while` comprova la condició **abans** de cada volta, no a mitja volta.

!!! example "B5.5 ★★ `break` i `continue`"
    Què mostra aquest programa?

    ```python
    for n in range(1, 10):
        if n % 3 == 0:
            continue
        if n == 8:
            break
        print(n, end=" ")
    ```

    ??? success "Solució"
        `1 2 4 5 7`

        El 3 i el 6 se salten pel `continue` (són múltiples de 3). Quan `n` val 8, el `break` atura el bucle i el 9 ja no es prova.

!!! example "B5.6 ★★ Bucles niats"
    Què mostra aquest programa?

    ```python
    for i in range(1, 4):
        for j in range(i):
            print(i, end="")
        print()
    ```

    ??? success "Solució"
        ```text
        1
        22
        333
        ```

        El bucle interior fa `i` voltes: 1 a la primera fila, 2 a la segona i 3 a la tercera. A cada volta escriu el valor de `i`, no el de `j`.

!!! example "B5.7 ★★ Quins són infinits?"
    Quins d'aquests fragments no acaben mai? Explica per què.

    ```python
    # A
    i = 0
    while i < 5:
        print(i)

    # B
    i = 10
    while i > 0:
        i = i - 3

    # C
    i = 1
    while i != 10:
        i = i + 2

    # D
    for i in range(5):
        i = i - 1
    ```

    ??? success "Solució"
        - **A, infinit**: `i` no canvia mai i sempre val 0.
        - **B, acaba**: `i` passa per 10, 7, 4, 1 i -2.
        - **C, infinit**: `i` passa per 1, 3, 5, 7, 9, 11… i **mai** no val exactament 10. Per això, en condicions de sortida, és més segur `i < 10` que `i != 10`.
        - **D, acaba**: fa 5 voltes. En un `for`, és el `range()` qui dona el valor de `i` a cada volta; canviar `i` dins el bucle no afecta les voltes següents.

!!! example "B5.8 ★★ Suma i resta"
    Quin valor mostra aquest programa?

    ```python
    s = 0
    for i in range(1, 6):
        if i % 2 == 0:
            s = s + i
        else:
            s = s - i
    print(s)
    ```

    ??? success "Solució"
        `-3`. És el resultat de −1 + 2 − 3 + 4 − 5: els parells se sumen i els senars es resten.

!!! example "B5.9 ★★★ De `for` a `while`"
    Reescriu aquest bucle amb un `while` perquè mostri exactament el mateix.

    ```python
    for i in range(3, 20, 4):
        print(i)
    ```

    ??? success "Solució"
        ```python
        i = 3
        while i < 20:
            print(i)
            i = i + 4
        ```

        Tots dos mostren 3, 7, 11, 15 i 19. Un `for` amb `range(inici, final, pas)` sempre es pot escriure com a `while` amb tres peces: el valor inicial abans del bucle, la condició `i < final` i l'increment `i = i + pas` al final del bloc.

!!! example "B5.10 ★★★ Un `for` dins un `while`"
    Què mostra aquest programa? Totes les sortides queden a la mateixa línia.

    ```python
    n = 0
    while n < 3:
        n = n + 1
        for k in range(n, 0, -1):
            print(k, end="")
        print(" ", end="")
    ```

    ??? success "Solució"
        `1 21 321 `

        El `while` fa tres voltes, amb `n` = 1, 2 i 3. A cada volta, el `for` compta enrere des de `n` fins a 1 i, en acabar, s'escriu un espai.

## B5.2. Bucles `for` amb `range()`

!!! example "B5.11 ★ De cinc en cinc"
    Mostra en una sola línia els nombres del 0 al 100 de cinc en cinc.

    ??? success "Solució"
        ```python
        for n in range(0, 101, 5):
            print(n, end=" ")
        print()
        ```

!!! example "B5.12 ★ Llista numerada"
    Demana un nom i un nombre `n`, i mostra el nom `n` vegades, numerat. Amb `Aina` i 3:

    ```text
    1. Aina
    2. Aina
    3. Aina
    ```

    ??? success "Solució"
        ```python
        nom = input("Nom: ")
        n = int(input("Quantes vegades? "))
        for i in range(1, n + 1):
            print(f"{i}. {nom}")
        ```

!!! example "B5.13 ★ Quadrats i cubs"
    Mostra una taula amb els nombres de l'1 al 10, els seus quadrats i els seus cubs, en columnes alineades a la dreta.

    ```text
       n   n²    n³
       1    1     1
       2    4     8
    ...
    ```

    ??? success "Solució"
        ```python
        print(f"{'n':>4}{'n²':>5}{'n³':>6}")
        for n in range(1, 11):
            print(f"{n:>4}{n**2:>5}{n**3:>6}")
        ```

        `{n:>4}` escriu `n` alineat a la dreta en un espai de 4 caràcters. És la manera més senzilla de fer taules en el terminal.

!!! example "B5.14 ★ Taula de conversió"
    Mostra una taula de conversió de graus Celsius a graus Fahrenheit, de 0 °C a 40 °C, de 5 en 5. La fórmula és F = C · 9/5 + 32.

    ??? success "Solució"
        ```python
        print("  °C     °F")
        for c in range(0, 41, 5):
            f = c * 9 / 5 + 32
            print(f"{c:>4} {f:>6.1f}")
        ```

        Ha de començar en 0 °C → 32,0 °F i acabar en 40 °C → 104,0 °F.

!!! example "B5.15 ★ Suma de l'1 a n"
    Demana un nombre `n` i calcula la suma 1 + 2 + … + n amb un bucle. Després comprova el resultat amb la fórmula n · (n + 1) / 2 i mostra si coincideixen.

    ??? success "Solució"
        ```python
        n = int(input("n: "))

        suma = 0
        for i in range(1, n + 1):
            suma = suma + i

        formula = n * (n + 1) // 2
        print("Amb el bucle:", suma)
        print("Amb la fórmula:", formula)
        print("Coincideixen" if suma == formula else "No coincideixen")
        ```

!!! example "B5.16 ★★ Factorial"
    El factorial d'un nombre n (s'escriu n!) és el producte de tots els enters de l'1 a n. Per exemple, 5! = 1 · 2 · 3 · 4 · 5 = 120. Per definició, 0! = 1. Demana un nombre no negatiu i calcula'n el factorial.

    ??? success "Solució"
        ```python
        n = int(input("n: "))

        factorial = 1
        for i in range(2, n + 1):
            factorial = factorial * i

        print(f"{n}! = {factorial}")
        ```

        Com que l'acumulador comença en 1, amb n = 0 i n = 1 el bucle no fa cap volta i el resultat és 1, que és correcte.

!!! example "B5.17 ★★ Temperatures de la setmana"
    Llegeix la temperatura màxima de cada un dels 7 dies d'una setmana. Mostra'n la mitjana amb un decimal i quants de dies han passat de 25 °C.

    ??? success "Solució"
        ```python
        suma = 0
        calorosos = 0

        for dia in range(1, 8):
            t = float(input(f"Temperatura del dia {dia}: "))
            suma = suma + t
            if t > 25:
                calorosos = calorosos + 1

        print(f"Mitjana: {suma / 7:.1f} °C")
        print("Dies de més de 25 °C:", calorosos)
        ```

!!! example "B5.18 ★★ Sèrie alternada"
    Demana un nombre `n` i calcula 1 − 2 + 3 − 4 + 5 − … ± n.

    ??? success "Solució"
        ```python
        n = int(input("n: "))

        resultat = 0
        for i in range(1, n + 1):
            if i % 2 == 1:
                resultat = resultat + i
            else:
                resultat = resultat - i

        print("Resultat:", resultat)
        ```

        Amb n = 5 dona 3, i amb n = 6 dona −3.

## B5.3. Bucles `while`: validar, repetir i esperar

!!! example "B5.19 ★ Un nombre del dau"
    Demana un nombre de l'1 al 6 i torna'l a demanar mentre no sigui vàlid. Al final, mostra «Has triat el X».

    ??? success "Solució"
        ```python
        n = int(input("Nombre de l'1 al 6: "))
        while n < 1 or n > 6:
            print("Ha de ser un nombre de l'1 al 6.")
            n = int(input("Nombre de l'1 al 6: "))
        print("Has triat el", n)
        ```

!!! example "B5.20 ★★ Fins a passar de 100"
    Llegeix nombres positius fins que la suma passi de 100. Aleshores mostra la suma i quants de nombres han fet falta.

    ??? success "Solució"
        ```python
        suma = 0
        quants = 0
        while suma <= 100:
            n = int(input("Nombre: "))
            suma = suma + n
            quants = quants + 1

        print("Suma:", suma)
        print("Nombres necessaris:", quants)
        ```

!!! example "B5.21 ★★ Dividir restant"
    Demana dos enters positius `a` i `b` i calcula el quocient i el residu de `a` entre `b` **sense** fer servir `//` ni `%`: resta `b` tantes vegades com puguis.

    ??? success "Solució"
        ```python
        a = int(input("Dividend: "))
        b = int(input("Divisor: "))

        quocient = 0
        residu = a
        while residu >= b:
            residu = residu - b
            quocient = quocient + 1

        print("Quocient:", quocient)
        print("Residu:", residu)
        ```

        Amb 17 i 5: quocient 3 i residu 2. Comprova-ho amb `17 // 5` i `17 % 5`.

!!! example "B5.22 ★★ Cultiu de bacteris"
    En un experiment imaginari, un cultiu comença amb 100 bacteris i se'n duplica el nombre cada 20 minuts. Calcula quants de minuts han de passar perquè hi hagi **més** d'un milió de bacteris i quants n'hi haurà en aquell moment.

    ??? success "Solució"
        ```python
        bacteris = 100
        minuts = 0
        while bacteris <= 1_000_000:
            bacteris = bacteris * 2
            minuts = minuts + 20

        print("Minuts:", minuts)
        print("Bacteris:", bacteris)
        ```

        Resultat: 280 minuts i 1.638.400 bacteris. A Python es pot escriure `1_000_000` per llegir millor els nombres llargs.

!!! example "B5.23 ★★ De decimal a binari"
    Demana un enter no negatiu i mostra'l en binari. Mètode: divideix successivament entre 2; els residus, llegits de darrere cap endavant, formen el nombre binari. Per exemple, 13 → 1101.

    ??? success "Solució"
        ```python
        n = int(input("Nombre: "))

        if n == 0:
            binari = "0"
        else:
            binari = ""
            x = n
            while x > 0:
                binari = str(x % 2) + binari
                x = x // 2

        print(f"{n} en binari és {binari}")
        ```

        Cada residu nou es posa **a l'esquerra** de la cadena: així queden en l'ordre correcte sense haver-los de girar. Comprova-ho amb `bin(13)`, que dona `'0b1101'`.

!!! example "B5.24 ★★ El caixer automàtic"
    Simula un caixer amb un saldo inicial de 500 €. Mostra repetidament aquest menú fins que l'usuari triï sortir:

    ```text
    1. Consultar saldo
    2. Ingressar
    3. Treure
    4. Sortir
    ```

    No es pot treure més del que hi ha al compte ni ingressar o treure quantitats negatives.

    ??? success "Solució"
        ```python
        saldo = 500
        opcio = 0

        while opcio != 4:
            print("1. Consultar saldo  2. Ingressar  3. Treure  4. Sortir")
            opcio = int(input("Opció: "))

            if opcio == 1:
                print(f"Saldo: {saldo} €")
            elif opcio == 2:
                quantitat = int(input("Quantitat: "))
                if quantitat > 0:
                    saldo = saldo + quantitat
                else:
                    print("Quantitat no vàlida")
            elif opcio == 3:
                quantitat = int(input("Quantitat: "))
                if quantitat <= 0:
                    print("Quantitat no vàlida")
                elif quantitat > saldo:
                    print("Saldo insuficient")
                else:
                    saldo = saldo - quantitat
            elif opcio != 4:
                print("Opció no vàlida")

        print("Fins aviat!")
        ```

        És l'esquelet de qualsevol programa amb menú: un `while` que es repeteix fins a l'opció de sortir i, a dins, un `if`/`elif` (o un `match`) per a cada opció.

!!! example "B5.25 ★★★ Endevina-ho tu"
    Ara és a l'inrevés: l'usuari pensa un nombre de l'1 al 100 i l'ordinador l'endevina. A cada intent, l'usuari respon `+` (és més gran), `-` (és més petit) o `=` (encertat). L'ordinador sempre prova el nombre del mig de l'interval que queda possible. Mostra quants d'intents ha fet.

    ??? success "Solució"
        ```python
        minim = 1
        maxim = 100
        intents = 0
        resposta = ""

        while resposta != "=":
            prova = (minim + maxim) // 2
            intents = intents + 1
            resposta = input(f"És el {prova}? (+, - o =): ")
            if resposta == "+":
                minim = prova + 1
            elif resposta == "-":
                maxim = prova - 1

        print(f"L'he endevinat en {intents} intents")
        ```

        Partir l'interval per la meitat a cada intent s'anomena **cerca binària**. Amb nombres de l'1 al 100, mai no calen més de 7 intents, perquè 2⁷ = 128 > 100.

## B5.4. Comptadors, acumuladors, `break` i `continue`

!!! example "B5.26 ★★ Positius, negatius i zeros"
    Llegeix 10 nombres enters i mostra quants en són positius, quants negatius i quants zeros.

    ??? success "Solució"
        ```python
        positius = 0
        negatius = 0
        zeros = 0

        for i in range(10):
            n = int(input(f"Nombre {i + 1}: "))
            if n > 0:
                positius = positius + 1
            elif n < 0:
                negatius = negatius + 1
            else:
                zeros = zeros + 1

        print("Positius:", positius)
        print("Negatius:", negatius)
        print("Zeros:", zeros)
        ```

!!! example "B5.27 ★★ Aprovats i suspesos"
    Llegeix notes fins que s'escrigui −1. Mostra quantes notes són aprovades (5 o més), quantes suspeses i el percentatge d'aprovats amb un decimal. Si no s'ha introduït cap nota, digues-ho.

    ??? success "Solució"
        ```python
        aprovats = 0
        suspesos = 0

        nota = float(input("Nota (-1 per acabar): "))
        while nota != -1:
            if nota >= 5:
                aprovats = aprovats + 1
            else:
                suspesos = suspesos + 1
            nota = float(input("Nota (-1 per acabar): "))

        total = aprovats + suspesos
        if total == 0:
            print("No has introduït cap nota")
        else:
            print("Aprovats:", aprovats)
            print("Suspesos:", suspesos)
            print(f"Percentatge d'aprovats: {aprovats / total * 100:.1f} %")
        ```

        La comprovació `total == 0` evita dividir entre zero.

!!! example "B5.28 ★★ Sense els múltiples de 3"
    Calcula la suma dels nombres de l'1 al 50 que **no** són múltiples de 3. Fes servir `continue`.

    ??? success "Solució"
        ```python
        suma = 0
        for n in range(1, 51):
            if n % 3 == 0:
                continue
            suma = suma + n
        print("Suma:", suma)
        ```

        Resultat: 867. Comprovació: la suma de l'1 al 50 és 1275 i la dels múltiples de 3 (3, 6, …, 48) és 408; 1275 − 408 = 867.

!!! example "B5.29 ★★ El primer que compleix"
    Troba el primer nombre més gran que 2000 que és divisible alhora entre 7 i entre 13. Fes servir un bucle i `break`.

    ??? success "Solució"
        ```python
        n = 2001
        while True:
            if n % 7 == 0 and n % 13 == 0:
                break
            n = n + 1
        print(n)
        ```

        Resultat: 2002 (= 2 · 7 · 11 · 13).

!!! example "B5.30 ★★ És primer?"
    Demana un nombre enter i digues si és primer. Recorda que l'1 i els nombres negatius no són primers. Atura la cerca de divisors tan aviat com en trobis un.

    ??? success "Solució"
        ```python
        n = int(input("Nombre: "))

        es_primer = n >= 2
        d = 2
        while d * d <= n:
            if n % d == 0:
                es_primer = False
                break
            d = d + 1

        if es_primer:
            print(n, "és primer")
        else:
            print(n, "no és primer")
        ```

        Només cal provar divisors fins a l'arrel quadrada de `n` (d · d ≤ n): si `n` tengués un divisor més gran que l'arrel, també en tendria un de més petit, que ja s'hauria trobat. Amb 97 fa 8 voltes en lloc de 95.

!!! example "B5.31 ★★★ Fibonacci"
    La successió de Fibonacci comença amb 0 i 1, i cada terme següent és la suma dels dos anteriors: 0, 1, 1, 2, 3, 5, 8, 13… Demana quants de termes vols i mostra'ls en una línia.

    ??? success "Solució"
        ```python
        n = int(input("Quants termes? "))

        a, b = 0, 1
        for i in range(n):
            print(a, end=" ")
            a, b = b, a + b
        print()
        ```

        Només calen dues variables: `a` és el terme actual i `b` el següent. L'assignació múltiple `a, b = b, a + b` les avança totes dues alhora.

!!! example "B5.32 ★★★ Nombres d'Armstrong"
    Un nombre de tres xifres és d'**Armstrong** si és igual a la suma dels cubs de les seves xifres. Per exemple, 153 = 1³ + 5³ + 3³. Mostra tots els nombres d'Armstrong de tres xifres. Separa les xifres amb `//` i `%`.

    ??? success "Solució"
        ```python
        for n in range(100, 1000):
            centenes = n // 100
            desenes = n // 10 % 10
            unitats = n % 10
            if centenes**3 + desenes**3 + unitats**3 == n:
                print(n, end=" ")
        print()
        ```

        Resultat: `153 370 371 407`.

## B5.5. Bucles niats

!!! example "B5.33 ★★ Totes les taules"
    Mostra les taules de multiplicar de l'1 al 10 en forma de quadre: cada fila és una taula.

    ```text
       1   2   3 ...  10
       2   4   6 ...  20
    ...
    ```

    ??? success "Solució"
        ```python
        for fila in range(1, 11):
            for columna in range(1, 11):
                print(f"{fila * columna:>4}", end="")
            print()
        ```

!!! example "B5.34 ★★ Triangle de nombres"
    Demana una altura i dibuixa aquest triangle. Amb 4:

    ```text
    1
    1 2
    1 2 3
    1 2 3 4
    ```

    ??? success "Solució"
        ```python
        altura = int(input("Altura: "))
        for fila in range(1, altura + 1):
            for n in range(1, fila + 1):
                print(n, end=" ")
            print()
        ```

!!! example "B5.35 ★★ Escaquer"
    Dibuixa un tauler d'escacs de 8 × 8 amb `#` per a les caselles negres i `.` per a les blanques. La casella de dalt a l'esquerra és blanca.

    ??? success "Solució"
        ```python
        for fila in range(8):
            for columna in range(8):
                if (fila + columna) % 2 == 0:
                    print(".", end=" ")
                else:
                    print("#", end=" ")
            print()
        ```

        El truc és la suma `fila + columna`: a les caselles del mateix color, sempre té la mateixa paritat.

!!! example "B5.36 ★★★ Triangle invertit"
    Demana una altura i dibuixa un triangle invertit i alineat a la dreta. Amb 4:

    ```text
    ****
     ***
      **
       *
    ```

    Fes-ho amb dos bucles `for` niats, sense multiplicar cadenes.

    ??? success "Solució"
        ```python
        altura = int(input("Altura: "))
        for fila in range(altura):
            for c in range(fila):
                print(" ", end="")
            for c in range(altura - fila):
                print("*", end="")
            print()
        ```

        A la fila `fila` (començant per 0) hi ha `fila` espais i `altura - fila` asteriscs.

!!! example "B5.37 ★★★ Pagar un euro"
    De quantes maneres es pot pagar exactament 1 € amb monedes de 10, 20 i 50 cèntims? Mostra cada combinació i el total.

    ??? success "Solució"
        ```python
        maneres = 0
        for m50 in range(0, 3):
            for m20 in range(0, 6):
                for m10 in range(0, 11):
                    if 50 * m50 + 20 * m20 + 10 * m10 == 100:
                        maneres = maneres + 1
                        print(f"{m50} de 50, {m20} de 20 i {m10} de 10")
        print("Maneres:", maneres)
        ```

        Hi ha 10 maneres. Els límits de cada `range()` surten de quantes monedes de cada tipus caben, com a màxim, en 100 cèntims. Provar totes les combinacions possibles s'anomena **cerca exhaustiva** o «força bruta».

!!! example "B5.38 ★★★ Primers bessons"
    Dos nombres primers són **bessons** si la diferència entre ells és 2, com 11 i 13. Mostra totes les parelles de primers bessons menors de 100.

    ??? success "Solució"
        ```python
        anterior = 2
        for n in range(3, 100):
            es_primer = True
            for d in range(2, n):
                if n % d == 0:
                    es_primer = False
                    break
            if es_primer:
                if n - anterior == 2:
                    print(f"({anterior}, {n})", end=" ")
                anterior = n
        print()
        ```

        Resultat: `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43) (59, 61) (71, 73)`. La variable `anterior` recorda el darrer primer trobat.

## B5.6. Dels blocs a Python amb la micro:bit

A MakeCode, els bucles són a la categoria **Loops**. Quan canvies a la vista **Python**, cada bloc es converteix en una línia com aquestes:

| Bloc de MakeCode | Python de MakeCode | Python de VS Code |
| --- | --- | --- |
| **repeat 4 times** | `for index in range(4):` | `for i in range(4):` |
| **for index from 0 to 4** | `for index in range(5):` | `for i in range(5):` |
| **while ⟨condició⟩** | `while condicio:` | `while condicio:` |
| **forever** | `def on_forever():` … `basic.forever(on_forever)` | `while True:` |
| **for element value of list** | `for value in llista:` | `for value in llista:` |

!!! warning "Compte amb el bloc **for index from 0 to 4**"
    Al bloc, el valor final **sí que s'inclou**: fa 5 voltes (0, 1, 2, 3 i 4). Per això MakeCode el tradueix com a `range(5)`. És la mateixa diferència que hi ha entre el pseudocodi («per a i de 0 a 4») i el `range()` de Python.

Pots fer aquests exercicis amb una placa o amb el simulador de [MakeCode](https://makecode.microbit.org/). Els noms exactes dels blocs depenen de l'idioma de l'editor. Recorda que la pantalla de la micro:bit té 5 × 5 LED: les columnes (`x`) i les files (`y`) van de 0 a 4, i el (0, 0) és el LED de dalt a l'esquerra.

!!! example "B5.39 ★ Relaciona"
    Relaciona cada bloc amb la seva línia de Python de MakeCode.

    | Bloc | | Python |
    | --- | --- | --- |
    | 1. **repeat 3 times** | | a. `for index in range(3):` |
    | 2. **for index from 0 to 3** | | b. `while input.button_is_pressed(Button.A):` |
    | 3. **while button A is pressed** | | c. `basic.forever(on_forever)` |
    | 4. **forever** | | d. `for index in range(4):` |

    ??? success "Solució"
        1 → a · 2 → d · 3 → b · 4 → c

        El 2 és el que s'erra més: «de 0 a 3» són 4 voltes, i per això és `range(4)`.

!!! example "B5.40 ★ Compte enrere a la placa"
    Fes un programa que, en engegar la placa, mostri un compte enrere de 5 a 1 i, al final, una cara contenta. Fes-lo primer amb blocs (**for index from 0 to 4**, **show number**, **show icon**) i després escriu el Python que genera MakeCode.

    ??? success "Solució"
        ```python
        for index in range(5):
            basic.show_number(5 - index)
        basic.show_icon(IconNames.HAPPY)
        ```

        Com que `index` va de 0 a 4, `5 - index` va de 5 a 1. A VS Code es podria escriure `for i in range(5, 0, -1)`, però amb els blocs és més fàcil fer el càlcul `5 - index` dins el bloc **show number**.

!!! example "B5.41 ★★ Del bloc al codi"
    Escriu el Python de MakeCode que correspon a aquest programa de blocs:

    - **on button A pressed**
        - **repeat 3 times**
            - **show icon** (cor)
            - **pause (ms) 200**
            - **clear screen**
            - **pause (ms) 200**

    Què fa el programa?

    ??? success "Solució"
        ```python
        def on_button_pressed_a():
            for index in range(3):
                basic.show_icon(IconNames.HEART)
                basic.pause(200)
                basic.clear_screen()
                basic.pause(200)
        input.on_button_pressed(Button.A, on_button_pressed_a)
        ```

        Quan es prem el botó A, el cor parpelleja tres vegades. El bloc **on button A pressed** es converteix en una funció (`def`) i una línia que la connecta amb el botó; tot el que hi ha a dins el bloc va sagnat dins la funció.

!!! example "B5.42 ★★ Quants de LED s'encenen?"
    Quants de LED encén cada programa, i quins?

    ```python
    # A
    for index in range(5):
        led.plot(index, 2)

    # B
    for index in range(4):
        led.plot(index, 2)

    # C
    for index in range(5):
        led.plot(2, index)
    ```

    ??? success "Solució"
        - **A**: 5 LED, tota la fila del mig (y = 2). En blocs seria **for index from 0 to 4**.
        - **B**: 4 LED, la fila del mig excepte el darrer de la dreta (x = 4). En blocs seria **for index from 0 to 3**.
        - **C**: 5 LED, tota la columna del mig (x = 2).

!!! example "B5.43 ★★ Les dues diagonals"
    Amb un sol bucle **for index from 0 to 4**, encén les dues diagonals de la pantalla, de manera que formin una X. Afegeix una pausa de 200 ms a cada volta per veure com es dibuixa.

    ??? success "Solució"
        ```python
        for index in range(5):
            led.plot(index, index)
            led.plot(index, 4 - index)
            basic.pause(200)
        ```

        La primera diagonal té `x == y`; la segona, `x + y == 4`, és a dir, `y = 4 - x`. Al centre (2, 2) les dues coincideixen, i per això s'encenen 9 LED, no 10.

!!! example "B5.44 ★★ Omplir la pantalla"
    Encén els 25 LED un a un, amb una pausa de 100 ms, fila per fila de dalt a baix i, dins cada fila, d'esquerra a dreta. Necessitaràs dos bucles niats. Què canviaria si intercanviassis els dos bucles?

    ??? success "Solució"
        ```python
        for y in range(5):
            for x in range(5):
                led.plot(x, y)
                basic.pause(100)
        ```

        El bucle exterior tria la fila (`y`) i l'interior recorre les columnes (`x`). Si s'intercanvien, la pantalla s'omple **columna per columna**, de dalt a baix. Amb blocs, crea dues variables (`x` i `y`) i fes servir dos blocs **for … from 0 to 4**, un dins l'altre.

!!! example "B5.45 ★★★ Del codi als blocs: el cronòmetre de reflexos"
    Explica quins blocs hi ha en aquest programa i què fa:

    ```python
    basic.show_icon(IconNames.TARGET)
    comptador = 0
    while not input.button_is_pressed(Button.B):
        comptador = comptador + 1
        basic.pause(100)
    basic.show_number(comptador)
    ```

    ??? success "Solució"
        Blocs, dins **on start**: **show icon** (diana), **set comptador to 0**, un bloc **while** amb la condició **not button B is pressed** i, a dins, **change comptador by 1** i **pause (ms) 100**; finalment, **show number comptador**.

        El programa compta quantes desenes de segon passen fins que es prem el botó B, i ho mostra. Si mostra 23, han passat uns 2,3 segons. És un comptador i un `while` que **espera** un esdeveniment, com el sentinella dels exercicis de teclat.

!!! example "B5.46 ★★★ Termòmetre amb mitjana"
    Quan es prem el botó A, la placa ha de fer 5 lectures de temperatura, una cada segon, encenent un LED de la fila del mig a cada lectura, i al final ha de mostrar la mitjana. Fes-ho amb blocs i escriu-ne el Python de MakeCode. Si fas el nivell 3, escriu també la versió per a l'[Editor de Python de la micro:bit](https://python.microbit.org/).

    ??? success "Solució"
        === "Python de MakeCode"

            ```python
            def on_button_pressed_a():
                basic.clear_screen()
                suma = 0
                for index in range(5):
                    suma = suma + input.temperature()
                    led.plot(index, 2)
                    basic.pause(1000)
                basic.show_number(suma / 5)
            input.on_button_pressed(Button.A, on_button_pressed_a)
            ```

        === "MicroPython (nivell 3)"

            ```python
            from microbit import *

            while True:
                if button_a.was_pressed():
                    display.clear()
                    suma = 0
                    for i in range(5):
                        suma = suma + temperature()
                        display.set_pixel(i, 2, 9)
                        sleep(1000)
                    display.scroll(str(suma / 5))
            ```

        És un **acumulador** dins un `for`, el mateix patró que la mitjana de notes, però les dades venen d'un sensor en lloc del teclat. La variable `suma` s'ha de posar a 0 **dins** l'esdeveniment del botó: si es posàs a **on start**, cada mesura nova se sumaria a l'anterior. La micro:bit mesura la temperatura del processador, que sol ser una mica més alta que la de l'aula.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 5](u5-iteratives.md). Les solucions en Python s'han executat abans de publicar-les; les de la micro:bit s'han comprovat amb una simulació de les funcions de MakeCode i de MicroPython, no amb una placa. Els noms dels blocs corresponen a l'editor [MakeCode](https://makecode.microbit.org/) en anglès. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
