# Unitat 2. Banc d'exercicis de llenguatges, entorns i errors

Aquest banc completa els exercicis de la [unitat 2](u2-llenguatges-ide.md) amb 28 exercicis més, ordenats per apartats i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer un tipus de llenguatge, una part de VS Code o un missatge d'error. |
| ★★ | Mitjà | Preveure què passa quan s'executa un programa amb errors i corregir-lo. |
| ★★★ | Repte | Classificar errors, raonar sobre compiladors i intèrprets i corregir un programa amb errors de tipus diferents. |

La part nova d'aquest banc són els **errors**: des del primer dia, VS Code t'ensenyarà missatges en anglès que convé saber llegir. Alguns programes fan servir `input()` i `int()`, que veuràs a la [unitat 3](u3-variables-tipus-operadors.md): aquí només importa entendre el missatge d'error.

!!! info "Sobre els missatges d'error"
    Tots els programes s'han executat amb **Python 3.13** i els missatges són els que dona aquesta versió. Amb una altra versió, el text pot canviar una mica (les antigues, per exemple, no marquen la part de la línia amb `^^^`), però el **tipus** d'error és el mateix. A la línia `File "…"` hi sortirà el nom i la carpeta del teu fitxer.

## B2.1. Tipus de llenguatges

!!! example "B2.1 ★ Quin nivell té?"
    Digues si cada fragment és de llenguatge màquina, d'assemblador, de nivell mitjà (C) o d'alt nivell (Python).

    1. `10110000 01100001`
    2. `print("Hola")`
    3. `MOV AL, 61h`
    4. `printf("Hola");`
    5. `for nom in noms:`

    ??? success "Solució"
        1: **llenguatge màquina** (només zeros i uns). 2 i 5: **alt nivell** (Python). 3: **assemblador** (un mnemotècnic, `MOV`, i un registre del processador, `AL`). 4: **nivell mitjà** (C; fixa't en el punt i coma final).

        L'1 i el 3 són la mateixa instrucció: l'assemblador és només una manera de llegir el codi màquina amb paraules.

!!! example "B2.2 ★ Relaciona els termes"
    Relaciona cada terme amb la seva definició.

    | Terme | | Definició |
    | --- | --- | --- |
    | 1. Codi font | | a. Programa que tradueix tot el codi abans d'executar-lo. |
    | 2. Compilador | | b. Codi intermedi que executa una màquina virtual. |
    | 3. Intèrpret | | c. El text del programa, tal com l'escriu el programador. |
    | 4. Executable | | d. Programa que tradueix i executa el codi a mesura que avança. |
    | 5. *Bytecode* | | e. Arxiu amb codi màquina que el sistema operatiu pot executar directament. |

    ??? success "Solució"
        1-c, 2-a, 3-d, 4-e, 5-b.

!!! example "B2.3 ★★ Imperatiu o declaratiu?"
    Aquests dos fragments fan el mateix: obtenir els noms de l'alumnat aprovat. Quin és imperatiu i quin és declaratiu? Per què?

    ```python title="Fragment A"
    aprovats = []
    for alumne in alumnes:
        if alumne["nota"] >= 5:
            aprovats.append(alumne["nom"])
    ```

    ```sql title="Fragment B"
    SELECT nom FROM alumnes WHERE nota >= 5;
    ```

    ??? success "Solució"
        **A és imperatiu** (Python): diu **com** s'ha de fer, pas a pas. Crea una llista buida, recorre l'alumnat un per un, comprova la nota i afegeix el nom.

        **B és declaratiu** (SQL): diu **què** es vol («els noms de la taula `alumnes` amb nota de 5 o més») i deixa que el gestor de la base de dades decideixi com ho cerca.

        Tots dos fragments s'han provat amb les mateixes dades i donen el mateix resultat. No cal que entenguis encara cada paraula: el bucle `for` és de la [unitat 5](u5-iteratives.md) i SQL el veuràs a 2n de Batxillerat.

!!! example "B2.4 ★★ El programa que no funciona a l'altre ordinador"
    L'Aina ha fet dos programes a casa, amb Windows: `joc.exe` (escrit en C i compilat) i `joc.py` (en Python). Els copia en un llapis USB i els prova a un Mac de l'institut que té Python instal·lat. Quin funciona i quin no? Per què?

    ??? success "Solució"
        `joc.py` **funciona**, perquè el Mac té l'intèrpret de Python, que el tradueix en aquell moment per a aquell ordinador.

        `joc.exe` **no funciona**: conté codi màquina preparat per a Windows, i macOS no el sap executar. S'hauria de tornar a compilar el codi font en C per a macOS.

        Això no vol dir que els llenguatges interpretats sempre siguin millors: l'executable no necessita que l'usuari instal·li res i sol anar més ràpid. Cada opció té avantatges.

## B2.2. Compiladors, intèrprets i el cas de Python

<figure markdown="span">
  ![Quan apareix cada tipus d'error en Python. Primera passa: Python llegeix tot el fitxer; aquí surten els errors de sintaxi, SyntaxError i IndentationError, i no s'executa cap línia. Segona passa: Python executa les línies una a una; aquí surten els errors d'execució, com NameError, TypeError, ValueError o ZeroDivisionError, i les línies anteriors ja s'han executat. Tercera passa: el programa acaba; un error de lògica no dona cap missatge, però el resultat és incorrecte.](img/u2-quan-surt-error.svg){ width="720" }
  <figcaption>Python primer llegeix tot el fitxer i el tradueix a <em>bytecode</em>, i després l'executa línia a línia. Per això els errors surten en moments diferents.</figcaption>
</figure>

La unitat explica que Python és un llenguatge interpretat, però també diu, a la nota «Un matís», que abans d'executar el programa el tradueix sencer a *bytecode*. Aquesta passa té una conseqüència que es nota de seguida: **si hi ha un error de sintaxi en qualsevol línia, Python no executa res**, ni tan sols la primera línia. En canvi, els altres errors només apareixen quan el programa arriba a la línia que falla.

!!! example "B2.5 ★★ Sintaxi o execució?"
    Aquests dos programes tenen un error a la línia 3. Què apareix a la pantalla en executar cada un? Surt el text `Comença el programa`?

    ```python title="Programa A"
    print("Comença el programa")
    edat = 16
    if edat >= 18
        print("Major d'edat")
    ```

    ```python title="Programa B"
    print("Comença el programa")
    nom = "Aina"
    print("Hola,", nmo)
    ```

    ??? success "Solució"
        **Programa A**: no surt `Comença el programa`. Només surt l'error:

        ```text
          File "a.py", line 3
            if edat >= 18
                         ^
        SyntaxError: expected ':'
        ```

        **Programa B**: primer surt `Comença el programa` i després l'error:

        ```text
        Comença el programa
        Traceback (most recent call last):
          File "b.py", line 3, in <module>
            print("Hola,", nmo)
                           ^^^
        NameError: name 'nmo' is not defined
        ```

        A A falten els dos punts: és un **error de sintaxi** i Python el troba quan llegeix tot el fitxer, abans d'executar res. A B, la línia està ben escrita, però la variable `nmo` no existeix (el nom correcte és `nom`): és un **error d'execució** i només apareix quan s'arriba a la línia 3. Fixa't que només els errors d'execució comencen amb `Traceback`.

!!! example "B2.6 ★★ Un sagnat a la línia 4"
    Què mostra aquest programa? S'executen les tres primeres línies?

    ```python
    print("Primera línia")
    x = 5
    print("Segona línia")
      y = 3
    ```

    ??? success "Solució"
        No mostra cap de les dues línies. Només surt:

        ```text
          File "prova.py", line 4
            y = 3
        IndentationError: unexpected indent
        ```

        Un `IndentationError` és un tipus d'error de sintaxi: la línia 4 està sagnada sense que cap línia anterior obri un bloc. Com tots els errors de sintaxi, Python el detecta abans d'executar la primera línia.

!!! example "B2.7 ★★ Corregeix l'afirmació"
    Un company diu: «Python és interpretat, per tant, si hi ha un error a la línia 50, les 49 primeres línies sempre s'executen». Té raó? Matisa l'afirmació.

    ??? success "Solució"
        **Només en part.** És cert per als **errors d'execució** (una variable que no existeix, una divisió entre zero…): les línies anteriors s'executen i l'error apareix en arribar a la 50.

        Però si l'error de la línia 50 és de **sintaxi** (uns dos punts o un parèntesi que falten, un sagnat incorrecte), Python el detecta quan tradueix el fitxer a *bytecode* i no s'executa cap línia. En això Python s'assembla a un llenguatge compilat.

!!! example "B2.8 ★★ El cas de Java"
    Un programa en Java, `Hola.java`, es converteix primer en `Hola.class` i després s'executa a qualsevol ordinador amb Java instal·lat. Respon:

    1. Què conté `Hola.class`?
    2. Qui l'executa?
    3. Per què `Hola.class` funciona igual a Windows i a Linux, i un `.exe` fet amb C, no?

    ??? success "Solució"
        1. ***Bytecode***: un codi intermedi que no és codi màquina de cap processador concret.
        2. La **Màquina Virtual de Java** (JVM), que l'interpreta (i optimitza) a cada ordinador.
        3. Cada sistema operatiu té la seva JVM, que sap traduir el mateix *bytecode* per al seu processador. Un `.exe` ja és codi màquina per a Windows: no hi ha cap programa intermedi que el pugui adaptar.

        Aquesta manera de funcionar la veuràs de prop a PTD II, on el 1r trimestre es programa en Java.

!!! example "B2.9 ★★★ Què triaries?"
    Per a cada cas, digues si és més convenient un llenguatge compilat o un d'interpretat i justifica-ho.

    1. Un programa curt per canviar el nom de 200 fotos d'una carpeta, que faràs servir una vegada.
    2. Un videojoc que ha d'anar molt fluid en ordinadors poc potents.
    3. Un programa que aprens a fer a classe i que proves després de cada canvi.
    4. Una aplicació que vendràs a clients que no saben instal·lar res.

    ??? success "Solució orientativa"
        1. **Interpretat** (per exemple, Python): s'escriu ràpid i es prova de seguida; la velocitat no importa.
        2. **Compilat** (per exemple, C++): el codi màquina s'executa més ràpid.
        3. **Interpretat**: pots provar cada canvi immediatament, sense haver de compilar.
        4. Un **executable** és més còmode per al client, perquè no ha d'instal·lar cap intèrpret. (També hi ha eines que empaqueten un programa de Python amb el seu intèrpret, però això queda fora d'aquest curs.)

        No hi ha una resposta única: el que compta és que la justificació parli de velocitat, de facilitat de prova o de què necessita l'usuari.

## B2.3. Visual Studio Code

!!! example "B2.10 ★ Posa les passes en ordre"
    Ordena aquestes passes per fer el primer programa a VS Code en un ordinador nou.

    - Prémer el botó ▷ (**Run Python File**).
    - Instal·lar Python des de python.org.
    - Crear un arxiu i desar-lo com `hola.py`.
    - Instal·lar l'extensió **Python** de Microsoft.
    - Escriure `print("Hola, món!")`.
    - Instal·lar Visual Studio Code.

    ??? success "Solució"
        1. Instal·lar Python des de python.org.
        2. Instal·lar Visual Studio Code.
        3. Instal·lar l'extensió Python de Microsoft.
        4. Crear un arxiu i desar-lo com `hola.py`.
        5. Escriure `print("Hola, món!")`.
        6. Prémer el botó ▷.

        Python i VS Code es poden instal·lar en l'ordre que vulguis, però tots dos han d'estar a punt abans d'executar res. L'extensió necessita VS Code instal·lat.

!!! example "B2.11 ★ On ho mir?"
    Digues en quina part de VS Code has de mirar en cada situació: l'**editor**, el **terminal** (a baix), l'**explorador** d'arxius (a l'esquerra) o la secció d'**extensions**.

    1. Vols veure què ha escrit el `print()`.
    2. Vols obrir un altre `.py` de la mateixa carpeta.
    3. Vols llegir el missatge d'error complet.
    4. Vols comprovar si l'extensió de Python està instal·lada.
    5. Vols canviar una línia del programa.

    ??? success "Solució"
        1 i 3: **terminal**. 2: **explorador**. 4: **extensions**. 5: **editor**.

        A més del missatge del terminal, l'editor sol **subratllar** en vermell les línies amb errors de sintaxi abans i tot d'executar el programa: si veus una línia subratllada, passa-hi el ratolí per damunt per llegir l'avís.

!!! example "B2.12 ★★ No funciona!"
    Aquests són tres problemes habituals el primer dia. Digues què els pot causar i com ho resoldries.

    1. Has escrit el programa, però no surt el botó ▷ i les paraules no surten de colors. L'arxiu es diu `hola.txt`.
    2. En prémer ▷, VS Code diu que no troba cap intèrpret de Python, encara que l'has instal·lat.
    3. En un terminal de Windows escrius `python hola.py` i diu que l'ordre `python` no es reconeix.

    ??? success "Solució"
        1. L'extensió ha de ser **`.py`**: VS Code reconeix el llenguatge per l'extensió de l'arxiu. Torna'l a desar com `hola.py`.
        2. Cal dir-li a VS Code quin Python ha de fer servir: ++ctrl+shift+p++, **Python: Select Interpreter**, i tria la versió instal·lada.
        3. Probablement no es va marcar **Add python.exe to PATH** en instal·lar Python, i Windows no sap on és. Es pot tornar a executar l'instal·lador i marcar-la. Mentrestant, a Windows sol funcionar `py hola.py`, perquè l'instal·lador de python.org també instal·la aquesta ordre.

!!! example "B2.13 ★★ Executar des del terminal"
    El botó ▷ fa el mateix que escriure una ordre al terminal. Obre el terminal de VS Code (menú **Terminal → New Terminal**), ves a la carpeta del teu programa i executa'l escrivint l'ordre. Després respon: quina ordre has escrit i per què és útil saber-ho?

    ??? success "Solució"
        ```text
        python hola.py
        ```

        A macOS i Linux pot ser `python3 hola.py`, i a Windows també `py hola.py`. Si el terminal no és a la carpeta de l'arxiu, primer hi has d'anar amb `cd` (per exemple, `cd Documents/ptd`).

        És útil perquè funciona a qualsevol ordinador, encara que no tengui VS Code, i perquè quan el botó ▷ falla, l'ordre et diu més clarament què passa.

!!! example "B2.14 ★★ El depurador pas a pas"
    Escriu aquest programa a VS Code. Fes clic a l'esquerra del número de la **línia 1** perquè hi aparegui un punt vermell (un **punt d'aturada**) i, a la fletxa del botó ▷, tria **Python Debugger: Debug Python File**. Després, avança línia a línia amb el botó **Step Over** (o ++f10++) i mira el panell **Variables**. Quin valor té `total` just abans d'executar la darrera línia?

    ```python
    preu = 4
    quantitat = 3
    total = preu * quantitat
    total = total - 2
    print("A pagar:", total)
    ```

    ??? success "Solució"
        Just abans del `print()`, `total` val **10**: primer 12 (4 × 3) i després 10 (12 − 2). El programa mostra `A pagar: 10`.

        És la mateixa traça que feies a mà a la [unitat 1](u1-exercicis.md#b13-traca-de-pseudocodi), però la fa VS Code. Els noms exactes dels botons poden variar una mica segons la versió de VS Code i de l'extensió; el punt d'aturada i l'avanç línia a línia hi són sempre.

## B2.4. Errors de sintaxi

!!! tip "Com es llegeix un error de sintaxi"
    El missatge diu la **línia** (`line 3`), copia la línia i hi posa un `^` a sota, aproximadament on Python s'ha adonat del problema. L'error real pot ser just allà o una mica abans. La darrera línia diu el tipus d'error i una pista en anglès.

!!! example "B2.15 ★ Quin missatge correspon a cada programa?"
    Relaciona cada programa amb el seu missatge d'error.

    ```python title="Programa 1"
    print('Bon dia)
    ```

    ```python title="Programa 2"
    print "Hola"
    ```

    ```python title="Programa 3"
    preu = 20
    print("Preu:" preu)
    ```

    ```python title="Programa 4"
    print("Hola"
    print("Adeu")
    ```

    - a. `SyntaxError: invalid syntax. Perhaps you forgot a comma?`
    - b. `SyntaxError: '(' was never closed`
    - c. `SyntaxError: unterminated string literal (detected at line 1)`
    - d. `SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?`

    ??? success "Solució"
        1-c: la cadena de text no es tanca (falta la cometa final).
        2-d: a Python 3, `print` necessita parèntesis. (A Python 2, que ja no es fa servir, s'escrivia sense.)
        3-a: entre el text i la variable falta una coma.
        4-b: el parèntesi de la línia 1 no es tanca mai. Fixa't que l'error és a la línia 1, encara que Python només se n'adoni en trobar la línia 2.

!!! example "B2.16 ★ Tradueix la pista"
    Explica amb les teves paraules què vol dir cada pista dels missatges de B2.15 i de B2.5: *expected ':'*, *was never closed*, *unterminated string literal*, *Perhaps you forgot a comma?*

    ??? success "Solució"
        - *expected ':'*: s'esperaven dos punts (després d'un `if`, un `for`, un `while`, un `def`…).
        - *was never closed*: un parèntesi (o claudàtor) obert no s'ha tancat mai.
        - *unterminated string literal*: un text entre cometes no s'ha acabat; falta la cometa de tancament.
        - *Perhaps you forgot a comma?*: potser falta una coma (entre dos elements que s'haurien de separar).

        No cal saber molt d'anglès: són sempre les mateixes poques frases, i aviat les reconeixeràs a primera vista.

!!! example "B2.17 ★★ Corregeix-lo"
    Aquest programa té tres errors de sintaxi. Python només mostra el primer que troba. Troba'ls tots i escriu el programa corregit.

    ```python
    nom = "Pere
    print("Hola", nom
    print("Adeu"))
    ```

    ??? success "Solució"
        1. Línia 1: falta la cometa de tancament de `"Pere"`.
        2. Línia 2: falta el parèntesi de tancament.
        3. Línia 3: sobra un parèntesi de tancament.

        ```python
        nom = "Pere"
        print("Hola", nom)
        print("Adeu")
        ```

        Sortida: `Hola Pere` i `Adeu`. Com que Python s'atura al primer error de sintaxi, si només en corregeixes un, en tornar a executar en sortirà un altre. Val la pena revisar tot el programa abans de tornar a prémer ▷.

!!! example "B2.18 ★★ Majúscules"
    Aquest programa té una sola línia: `Print("Hola")`. És un error de sintaxi? Quin missatge surt?

    ??? success "Solució"
        **No** és un error de sintaxi: la línia està ben formada (un nom, parèntesis i un text). Per a Python, `Print` és el nom d'alguna cosa que no existeix, i ho descobreix en executar la línia:

        ```text
        Traceback (most recent call last):
          File "prova.py", line 1, in <module>
            Print("Hola")
            ^^^^^
        NameError: name 'Print' is not defined. Did you mean: 'print'?
        ```

        Python distingeix **majúscules i minúscules**: `print` i `Print` són noms diferents. Python 3.13 fins i tot suggereix el nom correcte.

## B2.5. Errors d'execució i errors de lògica

!!! example "B2.19 ★ La divisió impossible"
    Què mostra aquest programa?

    ```python
    print("Primera línia")
    resultat = 10 / 0
    print("Darrera línia")
    ```

    ??? success "Solució"
        ```text
        Primera línia
        Traceback (most recent call last):
          File "prova.py", line 2, in <module>
            resultat = 10 / 0
                       ~~~^~~
        ZeroDivisionError: division by zero
        ```

        La primera línia s'executa; a la segona, el programa s'atura perquè no es pot dividir entre zero, i la tercera ja no s'executa mai.

!!! example "B2.20 ★★ Fer servir una variable abans de crear-la"
    Què mostra aquest programa? Com el corregiries?

    ```python
    print("Hola")
    print(nota)
    nota = 7
    ```

    ??? success "Solució"
        ```text
        Hola
        Traceback (most recent call last):
          File "prova.py", line 2, in <module>
            print(nota)
                  ^^^^
        NameError: name 'nota' is not defined
        ```

        Quan s'executa la línia 2, la variable `nota` encara no existeix: es crea a la línia 3. L'ordre importa, com a la seqüenciació de la [unitat 1](u1-algorismia.md#11-instruccions-i-sequenciacio). Cal intercanviar les dues darreres línies.

!!! example "B2.21 ★★ Sumar un nombre a un text"
    Si escrius `16` quan el programa ho demana, què passa? Per què?

    ```python
    edat = input("Quants d'anys tens? ")
    print("L'any que ve en tendràs", edat + 1)
    ```

    ??? success "Solució"
        ```text
        Quants d'anys tens? 16
        Traceback (most recent call last):
          File "prova.py", line 2, in <module>
            print("L'any que ve en tendràs", edat + 1)
                                             ~~~~~^~~
        TypeError: can only concatenate str (not "int") to str
        ```

        `input()` sempre torna un **text** (`str`), encara que escriguis un nombre. Python no sap sumar un text i un nombre. La solució és convertir-lo: `edat = int(input("Quants d'anys tens? "))`. Ho veuràs amb detall a la [unitat 3](u3-variables-tipus-operadors.md).

!!! example "B2.22 ★★ Un nombre que no és un nombre"
    Amb la correcció de B2.21 (`int(input(...))`), què passa si l'usuari escriu `set` en lloc de `7`?

    ??? success "Solució"
        El programa s'atura amb:

        ```text
        ValueError: invalid literal for int() with base 10: 'set'
        ```

        `int()` no sap convertir la paraula «set» en un nombre. És un error d'execució que depèn del que escriu l'usuari: el programa està ben escrit, però ha rebut una dada que no esperava. A la [unitat 9](u9-usabilitat-documentacio.md) aprendràs a evitar que el programa s'aturi en aquests casos.

!!! example "B2.23 ★★ Cap missatge, però malament"
    Aquests dos programes s'executen sense cap error. Què mostren? Són correctes?

    ```python title="Programa A: àrea d'un rectangle"
    base = 6
    altura = 4
    area = base * altura / 2
    print("Àrea del rectangle:", area)
    ```

    ```python title="Programa B: mitjana de dues notes"
    nota1 = 6
    nota2 = 8
    mitjana = nota1 + nota2 / 2
    print(mitjana)
    ```

    ??? success "Solució"
        **A** mostra `Àrea del rectangle: 12.0`, però l'àrea d'un rectangle és base × altura = **24**. S'ha copiat la fórmula del triangle.

        **B** mostra `10.0`, però la mitjana de 6 i 8 és **7**. Python fa primer la divisió (`8 / 2 = 4`) i després la suma (`6 + 4 = 10`), com a matemàtiques. S'hi han de posar parèntesis: `(nota1 + nota2) / 2`.

        Són **errors de lògica**: el programa fa exactament el que diu el codi, però el codi no diu el que volíem. Python no els pot detectar; només els trobaràs si compares el resultat amb el que esperaves. Per això sempre s'han de **provar** els programes amb dades de les quals saps el resultat.

!!! example "B2.24 ★★★ Classifica'ls"
    Classifica cada error com a error de **sintaxi**, d'**execució** o de **lògica**.

    1. Falten els dos punts al final d'un `if`.
    2. Un programa calcula el preu amb IVA multiplicant per 0,21 en lloc de per 1,21.
    3. Es divideix entre una variable que val 0.
    4. Una línia està sagnada sense motiu.
    5. S'escriu `Print` en lloc de `print`.
    6. Un bucle que hauria de sumar de l'1 al 10 suma de l'1 al 9.
    7. Una cadena de text comença amb `"` i acaba amb `'`.
    8. L'usuari escriu «deu» quan el programa fa `int(input())`.

    ??? success "Solució"
        | Sintaxi | Execució | Lògica |
        | --- | --- | --- |
        | 1, 4, 7 | 3, 5, 8 | 2, 6 |

        La pregunta clau és **quan** es detecta: els de sintaxi, abans d'executar res; els d'execució, en arribar a la línia (amb un `Traceback`); els de lògica, mai, si no ho fas tu provant el programa. El 7 és de sintaxi perquè Python no troba el final de la cadena (cal tancar-la amb el mateix tipus de cometa amb què s'obre).

!!! example "B2.25 ★★★ Tres errors, tres tipus"
    Aquest programa hauria de calcular el preu final d'una compra amb un 10 % de descompte. Té un error de cada tipus. Troba'ls en l'ordre en què els trobaries executant-lo i escriu el programa corregit.

    ```python
    preu = 50
    descompte = 10
    print("Preu inicial:", preu
    final = preu - descompte
    print("Preu final:", fnal)
    ```

    ??? success "Solució"
        1. **Sintaxi** (línia 3): falta el parèntesi de tancament. És el primer que surt, i surt abans que s'executi res.
        2. **Execució** (línia 5): `fnal` no existeix; ha de ser `final`. Surt després de corregir el primer, quan ja s'ha mostrat `Preu inicial: 50`.
        3. **Lògica** (línia 4): es resten 10 euros, no el 10 %. Amb un preu de 50 €, el 10 % són 5 €, i el preu final ha de ser 45, no 40. Aquest no el diu cap missatge.

        ```python
        preu = 50
        descompte = 10
        print("Preu inicial:", preu)
        final = preu - preu * descompte / 100
        print("Preu final:", final)
        ```

        Sortida: `Preu inicial: 50` i `Preu final: 45.0`.

## B2.6. Estructura d'un programa

!!! example "B2.26 ★ Cada cosa al seu lloc"
    Ordena aquests blocs tal com se solen posar en un programa de Python: codi principal, importació de mòduls, comentari inicial amb l'autor, definició de funcions.

    ??? success "Solució"
        1. Comentari inicial amb l'autor (i què fa el programa).
        2. Importació de mòduls.
        3. Definició de funcions.
        4. Codi principal.

        Les funcions s'han de definir abans de fer-les servir, igual que les variables s'han de crear abans de llegir-les (B2.20). Veuràs les funcions a la [unitat 10](u10-funcions-moduls.md).

!!! example "B2.27 ★★ Què s'executa?"
    Què mostra aquest programa? Quantes línies no s'executen?

    ```python
    # Programa de prova
    """
    print("Dins les cometes triples")
    """
    print("Un")  # print("Dos")
    #print("Tres")
    print("Quatre")
    ```

    ??? success "Solució"
        Mostra `Un` i `Quatre`. No s'executen els comentaris (línies 1 i 6, i la part final de la 5), ni el `print()` que hi ha dins les cometes triples: com que està dins un text, Python no el veu com a codi.

        Comentar línies, amb `#` o entre cometes triples, és una manera habitual de **desactivar** temporalment una part del programa mentre cerques un error.

!!! example "B2.28 ★★ El rebut"
    Escriu un programa que mostri aquest rebut. Posa-hi un comentari inicial amb el teu nom i la data, i un comentari abans de cada bloc. Calcula els totals amb operacions, no els escriguis a mà.

    ```text
    Rebut de la cantina
    2 entrepans x 3.5 euros = 7.0
    1 suc x 1.5 euros = 1.5
    Total: 8.5 euros
    ```

    ??? success "Solució"
        ```python
        # Autor: Miquel Pons
        # Data: 11 de gener de 2027
        # Mostra el rebut d'una compra a la cantina

        # Preus i quantitats
        preu_entrepa = 3.5
        preu_suc = 1.5
        entrepans = 2
        sucs = 1

        # Càlculs
        total_entrepans = entrepans * preu_entrepa
        total_sucs = sucs * preu_suc
        total = total_entrepans + total_sucs

        # Rebut
        print("Rebut de la cantina")
        print(entrepans, "entrepans x", preu_entrepa, "euros =", total_entrepans)
        print(sucs, "suc x", preu_suc, "euros =", total_sucs)
        print("Total:", total, "euros")
        ```

        Els preus i el nom són un exemple. Si canvies un preu, els totals es tornen a calcular sols: per això no s'escriuen a mà.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 2](u2-llenguatges-ide.md), que s'ha fet a partir de materials de Lope González Vázquez (CC BY-NC-SA 4.0). Els missatges d'error s'han obtingut executant cada programa amb Python 3.13; el fragment SQL de B2.3 s'ha provat amb SQLite i dona el mateix resultat que el de Python. Els noms, preus i dades dels programes són inventats. Les indicacions de VS Code (punt d'aturada, **Python Debugger**, **Select Interpreter**) corresponen a la versió actual de l'editor i de l'extensió de Python de Microsoft i poden canviar de nom en versions futures. Il·lustració pròpia en SVG. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
