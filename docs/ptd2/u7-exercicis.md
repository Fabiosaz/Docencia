# Unitat 7. Banc d'exercicis de fitxers i formats de dades

Aquest banc completa els exercicis de la [unitat 7](u7-fitxers-formats.md) amb **39 exercicis més** de Python, ordenats per tipus i, dins de cada tipus, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una instrucció de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees (llegir + filtrar + escriure, CSV + diccionaris…) o trobar un error. |
| ★★★ | Repte | Pensar l'estructura del programa abans d'escriure'l: diversos fitxers, dades niades, funcions. |

| Apartat | Exercicis | Quants |
| --- | --- | --- |
| A. Llegeix i preveu (sense ordinador) | B7.1 a B7.8 | 8 |
| B. Troba l'error | B7.9 a B7.13 | 5 |
| C. Fitxers de text | B7.14 a B7.19 | 6 |
| D. CSV | B7.20 a B7.26 | 7 |
| E. JSON | B7.27 a B7.32 | 6 |
| F. Convertir i netejar | B7.33 a B7.36 | 4 |
| G. Programes complets | B7.37 a B7.39 | 3 |

Els apartats A i B es fan **sense ordinador** (primer) i són els que més s'assemblen a la part teòrica de l'examen; la resta són programes per escriure i executar a VS Code, com a la part pràctica.

!!! tip "Com treure'n profit"
    - Fes servir els fitxers de la unitat: [`registre_robot.txt`](fitxers/registre_robot.txt), [`temperatures.csv`](fitxers/temperatures.csv), [`temperatures_brutes.csv`](fitxers/temperatures_brutes.csv), [`notes.csv`](fitxers/notes.csv) i [`inventari.json`](fitxers/inventari.json). Desa'ls a la carpeta que tens oberta a VS Code.
    - Si un exercici modifica un fitxer, **torna a descarregar l'original** abans del següent: les sortides de les solucions corresponen als fitxers originals.
    - Compara la teva sortida amb la de la solució. Si coincideix però el codi és diferent, no passa res: hi ha moltes maneres correctes de fer-ho.
    - Totes les solucions s'han executat amb Python 3.13 i les sortides que s'hi mostren són les obtingudes.

## A. Llegeix i preveu (sense ordinador)

!!! example "B7.1. ★ Dues obertures"
    Què mostra aquest programa?

    ```python
    with open("a.txt", "w", encoding="utf-8") as f:
        f.write("primera\n")
    with open("a.txt", "w", encoding="utf-8") as f:
        f.write("segona\n")
    with open("a.txt", encoding="utf-8") as f:
        print(f.read(), end="")
    ```

    ??? success "Solució"
        Sortida:

        ```text
        segona
        ```

        La segona obertura amb `"w"` esborra el que hi havia. Amb `"a"` hauria mostrat les dues línies.

!!! example "B7.2. ★ Afegir"
    I aquest?

    ```python
    for paraula in ["sol", "lluna", "estel"]:
        with open("b.txt", "a", encoding="utf-8") as f:
            f.write(paraula + " ")
    with open("b.txt", encoding="utf-8") as f:
        text = f.read()
    print(len(text.split()), repr(text))
    ```

    ??? success "Solució"
        Sortida:

        ```text
        3 'sol lluna estel '
        ```

        Cada volta obre el fitxer en mode `"a"` i hi afegeix una paraula i un espai, sense salt de línia: queda tot en una línia. `split()` sense arguments ignora l'espai del final.

!!! example "B7.3. ★ Tot és text"
    Què mostra?

    ```python
    linia = "12;7;30\n"
    parts = linia.strip().split(";")
    print(parts)
    print(parts[0] + parts[1])
    print(int(parts[0]) + int(parts[1]))
    print(max(parts))
    ```

    ??? success "Solució"
        Sortida:

        ```text
        ['12', '7', '30']
        127
        19
        7
        ```

        Les parts són cadenes: `+` les concatena i `max()` compara caràcter a caràcter (`"7"` és més gran que `"3"` i que `"1"`). Per obtenir el màxim numèric cal convertir-les: `max(int(p) for p in parts)` dona 30.

!!! example "B7.4. ★ `readline` i `read`"
    El fitxer `c.txt` conté tres línies: `u`, `dos` i `tres`. Què mostra?

    ```python
    with open("c.txt", "w", encoding="utf-8") as f:
        f.write("u\ndos\ntres\n")

    with open("c.txt", encoding="utf-8") as f:
        primera = f.readline()
        resta = f.read()
    print(repr(primera))
    print(repr(resta))
    ```

    ??? success "Solució"
        Sortida:

        ```text
        'u\n'
        'dos\ntres\n'
        ```

        El fitxer té una **posició de lectura**: `readline()` llegeix la primera línia i deixa la posició al principi de la segona, i `read()` continua des d'allà fins al final.

!!! example "B7.5. ★★ Recórrer dues vegades"
    Què mostra? Per què?

    ```python
    with open("c.txt", "w", encoding="utf-8") as f:
        f.write("u\ndos\ntres\n")

    with open("c.txt", encoding="utf-8") as f:
        primera_volta = len(f.readlines())
        segona_volta = len(f.readlines())
    print(primera_volta, segona_volta)
    ```

    ??? success "Solució"
        Sortida:

        ```text
        3 0
        ```

        Després del primer `readlines()`, la posició és al final del fitxer i no hi queda res per llegir. Si necessites les línies dues vegades, guarda-les en una llista o torna a obrir el fitxer.

!!! example "B7.6. ★★ DictReader"
    Què mostra?

    ```python
    import csv

    with open("d.csv", "w", encoding="utf-8", newline="") as f:
        f.write("nom,edat\nAina,17\nBiel,18\n")

    with open("d.csv", encoding="utf-8", newline="") as f:
        files = list(csv.DictReader(f))
    print(len(files))
    print(files[1]["nom"], files[1]["edat"] + "1")
    ```

    ??? success "Solució"
        Sortida:

        ```text
        2
        Biel 181
        ```

        `DictReader` no compta la capçalera com a fila. Els valors són cadenes: `"18" + "1"` és `"181"`.

!!! example "B7.7. ★★ JSON d'anada i tornada"
    Què mostra?

    ```python
    import json

    dades = {"nom": "mBot2", "sensors": ("ultrasons", "línia"), 3: "tres", "actiu": None}
    text = json.dumps(dades, ensure_ascii=False)
    print(text)
    tornada = json.loads(text)
    print(tornada == dades)
    print(type(tornada["sensors"]).__name__, list(tornada.keys())[2])
    ```

    ??? success "Solució"
        Sortida:

        ```text
        {"nom": "mBot2", "sensors": ["ultrasons", "línia"], "3": "tres", "actiu": null}
        False
        list 3
        ```

        El JSON no té tuples ni claus numèriques: la tupla es converteix en array (i torna com a llista) i la clau `3` es converteix en la cadena `"3"`. Per això l'objecte que torna no és igual a l'original. `None` passa a `null` i torna com a `None`.

!!! example "B7.8. ★★ Camí dins el JSON"
    Amb aquest JSON guardat a la variable `inventari`, escriu l'expressió de Python que dona cada valor:

    ```json
    {"articles": [
      {"codi": "MB-01", "prestecs": [{"grup": "4tA", "unitats": 8}, {"grup": "1rBatx", "unitats": 10}]},
      {"codi": "MB-02", "prestecs": [{"grup": "1rBatx", "unitats": 6}]}
    ]}
    ```

    1. `"MB-02"` 2. `10` 3. El nombre de préstecs del primer article. 4. `"1rBatx"` del segon article.

    ??? success "Solució"
        1. `inventari["articles"][1]["codi"]`
        2. `inventari["articles"][0]["prestecs"][1]["unitats"]`
        3. `len(inventari["articles"][0]["prestecs"])`
        4. `inventari["articles"][1]["prestecs"][0]["grup"]`

        Comprovació:

        ```python
        import json

        inventari = json.loads('{"articles": [{"codi": "MB-01", "prestecs": [{"grup": "4tA", "unitats": 8}, {"grup": "1rBatx", "unitats": 10}]}, {"codi": "MB-02", "prestecs": [{"grup": "1rBatx", "unitats": 6}]}]}')
        print(inventari["articles"][1]["codi"])
        print(inventari["articles"][0]["prestecs"][1]["unitats"])
        print(len(inventari["articles"][0]["prestecs"]))
        print(inventari["articles"][1]["prestecs"][0]["grup"])
        ```

        Sortida:

        ```text
        MB-02
        10
        2
        1rBatx
        ```

## B. Troba l'error

!!! example "B7.9. ★ El fitxer que no hi és"
    L'Aina té `notes.csv` a la carpeta `ptd/unitat7/`, el programa a la mateixa carpeta i, a VS Code, té oberta la carpeta `ptd`. En executar `open("notes.csv")` obté `FileNotFoundError`. Per què? Dona dues solucions.

    ??? success "Solució"
        La ruta relativa es compta des del directori de treball, que a VS Code és la carpeta oberta (`ptd`), on no hi ha `notes.csv`. Solucions: obrir a VS Code la carpeta `ptd/unitat7`, o bé escriure la ruta des del directori de treball: `open("unitat7/notes.csv")`.

!!! example "B7.10. ★ Llegir el que s'ha escrit"
    El programa no mostra res i, a més, el fitxer queda buit. Per què?

    ```py
    with open("notes.csv", "w", encoding="utf-8") as fitxer:
        for linia in fitxer:
            print(linia)
    ```

    ??? success "Solució"
        En mode `"w"` el fitxer s'esborra en obrir-lo, i un fitxer obert per escriure no es pot llegir (el bucle donaria `io.UnsupportedOperation: not readable`). Cal obrir-lo amb `"r"`. Si l'has executat, has perdut `notes.csv`: torna'l a descarregar.

!!! example "B7.11. ★★ La mitjana que no surt"
    Aquest programa dona `TypeError`. Explica el motiu i corregeix-lo.

    ```py
    import csv

    total = 0
    with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
        lector = csv.reader(fitxer)
        for fila in lector:
            total += fila[3]
    print(total)
    ```

    ??? success "Solució"
        Hi ha dos errors: `fila[3]` és una cadena (no es pot sumar a un enter) i, a més, la primera fila és la capçalera, amb el text `"temperatura"`, que tampoc no es pot convertir. Correcció:

        ```python
        import csv

        total = 0
        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            lector = csv.reader(fitxer)
            next(lector)                    # salta la capçalera
            for fila in lector:
                total += float(fila[3])
        print(round(total, 1))
        ```

        Sortida:

        ```text
        890.4
        ```

!!! example "B7.12. ★★ Les notes amb coma"
    Aquest programa vol sumar les notes de PTD de `notes.csv`, però s'atura. Troba els dos errors.

    ```py
    import csv

    with open("notes.csv", encoding="utf-8", newline="") as fitxer:
        suma = 0
        for fila in csv.DictReader(fitxer):
            suma += float(fila["ptd"])
    print(suma)
    ```

    ??? success "Solució"
        1. Falta `delimiter=";"`: sense, cada fila és un sol camp (`"nom;grup;ptd;..."`) i la clau `"ptd"` no existeix (`KeyError`).
        2. Les notes tenen coma decimal: cal `replace(",", ".")` abans de `float()`.

        ```python
        import csv

        with open("notes.csv", encoding="utf-8", newline="") as fitxer:
            suma = 0
            for fila in csv.DictReader(fitxer, delimiter=";"):
                suma += float(fila["ptd"].replace(",", "."))
        print(suma)
        ```

        Sortida:

        ```text
        81.5
        ```

!!! example "B7.13. ★★ El JSON que no es pot llegir"
    Un company ha escrit a mà aquest `config.json` i el programa dona `JSONDecodeError`. Troba els quatre errors.

    ```text
    {
      'robot': "mBot2",
      "velocitat": 50,
      "actiu": True,
      "sensors": ["ultrasons", "línia",],
    }
    ```

    ??? success "Solució"
        1. `'robot'` amb cometes simples: han de ser dobles.
        2. `True` ha de ser `true`.
        3. Coma després de `"línia"`, el darrer element de l'array.
        4. Coma després de l'array, el darrer element de l'objecte.

        Per evitar-ho, és millor generar els fitxers JSON amb `json.dump()` que escriure'ls a mà. VS Code marca aquests errors en vermell si el fitxer té l'extensió `.json`.

## C. Fitxers de text

!!! example "B7.14. ★ Numerar línies"
    Escriu un programa que mostri `registre_robot.txt` amb el número de cada línia davant, amb tres xifres (`001`, `002`…). Mostra només les cinc primeres.

    ??? success "Solució"
        ```python
        with open("registre_robot.txt", encoding="utf-8") as fitxer:
            for numero, linia in enumerate(fitxer, start=1):
                if numero > 5:
                    break
                print(f"{numero:03} {linia.rstrip()}")
        ```

        Sortida:

        ```text
        001 # registre del robot: temps (s), acció, distància a l'obstacle (cm)
        002 0.0 avança 80
        003 0.5 avança 64
        004 1.0 avança 47
        005 1.5 avança 31
        ```

!!! example "B7.15. ★ Una taula de multiplicar en un fitxer"
    Demana un nombre i escriu la seva taula de multiplicar (de l'1 al 10) al fitxer `taula_N.txt`, on N és el nombre. Mostra el nom del fitxer creat i la seva darrera línia.

    ??? success "Solució"
        ```python
        n = int(input("Nombre: "))
        nom = f"taula_{n}.txt"
        with open(nom, "w", encoding="utf-8") as fitxer:
            for i in range(1, 11):
                print(f"{n} x {i:2} = {n * i:3}", file=fitxer)

        with open(nom, encoding="utf-8") as fitxer:
            darrera = fitxer.readlines()[-1]
        print("Creat:", nom)
        print("Darrera línia:", darrera.rstrip())
        ```

        Entrada:

        ```text
        8
        ```

        Sortida:

        ```text
        Nombre: Creat: taula_8.txt
        Darrera línia: 8 x 10 =  80
        ```

!!! example "B7.16. ★★ El temps amb el robot aturat"
    Al registre del robot, les mesures es prenen cada 0,5 s. Calcula quants segons ha estat el robot en cada acció (cada línia representa 0,5 s) i quin percentatge del total representa cada una.

    ??? success "Solució"
        ```python
        temps_per_accio = {}
        with open("registre_robot.txt", encoding="utf-8") as fitxer:
            for linia in fitxer:
                if linia.startswith("#") or not linia.strip():
                    continue
                accio = linia.split()[1]
                temps_per_accio[accio] = temps_per_accio.get(accio, 0) + 0.5

        total = sum(temps_per_accio.values())
        for accio, segons in temps_per_accio.items():
            print(f"{accio:7} {segons:4.1f} s  {100 * segons / total:5.1f} %")
        ```

        Sortida:

        ```text
        avança   4.0 s   53.3 %
        gira     2.5 s   33.3 %
        enrere   0.5 s    6.7 %
        atura    0.5 s    6.7 %
        ```

!!! example "B7.17. ★★ Cercar una paraula"
    Escriu una funció `cerca(nom_fitxer, paraula)` que torni la llista dels números de línia on apareix la paraula (sense distingir majúscules i minúscules). Prova-la amb `registre_robot.txt` i les paraules `gira` i `ATURA`.

    ??? success "Solució"
        ```python
        def cerca(nom_fitxer, paraula):
            trobades = []
            with open(nom_fitxer, encoding="utf-8") as fitxer:
                for numero, linia in enumerate(fitxer, start=1):
                    if paraula.lower() in linia.lower().split():
                        trobades.append(numero)
            return trobades

        print(cerca("registre_robot.txt", "gira"))
        print(cerca("registre_robot.txt", "ATURA"))
        ```

        Sortida:

        ```text
        [6, 7, 11, 12, 14]
        [16]
        ```

        Es compara amb `linia.lower().split()` (la llista de paraules) i no amb la línia sencera perquè, si no, `gira` també es trobaria dins `girar` o `regirat`.

!!! example "B7.18. ★★ Copiar sense comentaris"
    Escriu un programa que copiï `registre_robot.txt` a `registre_net.txt` sense les línies de comentari ni les buides, i que substitueixi els espais per punts i coma. Mostra quantes línies s'han copiat i la primera.

    ??? success "Solució"
        ```python
        copiades = 0
        with open("registre_robot.txt", encoding="utf-8") as origen, \
             open("registre_net.txt", "w", encoding="utf-8") as desti:
            for linia in origen:
                linia = linia.strip()
                if linia and not linia.startswith("#"):
                    desti.write(";".join(linia.split()) + "\n")
                    copiades += 1

        with open("registre_net.txt", encoding="utf-8") as fitxer:
            print(copiades, "línies ·", fitxer.readline().rstrip())
        ```

        Sortida:

        ```text
        15 línies · 0.0;avança;80
        ```

        Un sol `with` pot obrir dos fitxers alhora, separats per comes. La barra `\` permet continuar la instrucció a la línia següent.

!!! example "B7.19. ★★★ Un registre amb data i hora"
    Escriu una funció `registra(missatge)` que afegeixi al fitxer `errors.log` una línia amb la data i l'hora actuals i el missatge, amb el format `2027-04-05 10:32:07 | missatge`. Fes-la servir dins un programa que demana nombres a l'usuari i registra cada entrada que no és un nombre. Per obtenir la data i l'hora: `from datetime import datetime` i `datetime.now().strftime("%Y-%m-%d %H:%M:%S")`.

    ??? success "Solució"
        ```python
        from datetime import datetime

        def registra(missatge):
            ara = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            with open("errors.log", "a", encoding="utf-8") as fitxer:
                fitxer.write(f"{ara} | {missatge}\n")

        for _ in range(3):
            text = input("Nombre: ")
            try:
                print("El doble és", 2 * float(text))
            except ValueError:
                registra(f"entrada no numèrica: {text!r}")
                print("Això no és un nombre (queda registrat).")

        with open("errors.log", encoding="utf-8") as fitxer:
            print(len(fitxer.readlines()), "errors registrats")
        ```

        Entrada:

        ```text
        4
        quatre
        2,5
        ```

        Sortida:

        ```text
        Nombre: El doble és 8.0
        Nombre: Això no és un nombre (queda registrat).
        Nombre: Això no és un nombre (queda registrat).
        2 errors registrats
        ```

        `{text!r}` mostra la cadena amb cometes (`'quatre'`), així es veu si hi havia espais. `2,5` també és un error: `float()` només accepta el punt. La data i l'hora del fitxer dependran de quan l'executis.

## D. CSV

!!! example "B7.20. ★ Quantes files"
    Mostra quantes mesures té `temperatures.csv`, quins dies diferents hi ha i quines aules.

    ??? success "Solució"
        ```python
        import csv

        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            files = list(csv.DictReader(fitxer))

        dies = sorted({f["data"] for f in files})
        aules = sorted({f["aula"] for f in files})
        print(len(files), "mesures")
        print("Dies:", dies)
        print("Aules:", aules)
        ```

        Sortida:

        ```text
        45 mesures
        Dies: ['2027-04-05', '2027-04-06', '2027-04-07', '2027-04-08', '2027-04-09']
        Aules: ['A1', 'A2', 'Taller']
        ```

        Un **conjunt per comprensió** (`{... for ...}`) elimina els repetits.

!!! example "B7.21. ★ El dia més calorós"
    Troba la mesura més alta de `temperatures.csv` i mostra'n el dia, l'hora i l'aula.

    ??? success "Solució"
        ```python
        import csv

        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            files = list(csv.DictReader(fitxer))

        maxima = max(files, key=lambda f: float(f["temperatura"]))
        print(maxima["temperatura"], "°C ·", maxima["data"], maxima["hora"], maxima["aula"])
        ```

        Sortida:

        ```text
        23.5 °C · 2027-04-08 14:00 A2
        ```

!!! example "B7.22. ★★ Mitjanes per hora"
    Calcula la temperatura mitjana de totes les aules a cada hora del dia (08:00, 11:00 i 14:00), amb un decimal.

    ??? success "Solució"
        ```python
        import csv

        per_hora = {}
        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer):
                per_hora.setdefault(fila["hora"], []).append(float(fila["temperatura"]))

        for hora, valors in sorted(per_hora.items()):
            print(hora, round(sum(valors) / len(valors), 1))
        ```

        Sortida:

        ```text
        08:00 17.8
        11:00 20.1
        14:00 21.4
        ```

!!! example "B7.23. ★★ Una taula de doble entrada"
    Fes una taula amb una fila per dia i una columna per aula, amb la temperatura de les 14:00.

    ??? success "Solució"
        ```python
        import csv

        taula = {}
        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer):
                if fila["hora"] == "14:00":
                    taula.setdefault(fila["data"], {})[fila["aula"]] = fila["temperatura"]

        aules = ["A1", "A2", "Taller"]
        print(f"{'Dia':11}" + "".join(f"{a:>8}" for a in aules))
        for dia, valors in taula.items():
            print(f"{dia:11}" + "".join(f"{valors[a]:>8}" for a in aules))
        ```

        Sortida:

        ```text
        Dia              A1      A2  Taller
        2027-04-05     20.7    22.2    19.6
        2027-04-06     21.7    23.2    20.6
        2027-04-07     21.1    22.6    19.0
        2027-04-08     22.0    23.5    20.9
        2027-04-09     21.6    23.1    19.5
        ```

        És un **diccionari de diccionaris**: `taula["2027-04-05"]["A2"]`. És la mateixa idea que una taula dinàmica d'un full de càlcul.

!!! example "B7.24. ★★ La nota final"
    A partir de `notes.csv`, escriu `finals.csv` (amb punt i coma i coma decimal, perquè el pugui obrir el full de càlcul) amb el nom, el grup, la mitjana de les tres matèries amb un decimal i la qualificació en paraules: Insuficient (< 5), Suficient (5 a < 6), Bé (6 a < 7), Notable (7 a < 9) i Excel·lent (≥ 9). Mostra el fitxer.

    ??? success "Solució"
        ```python
        import csv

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

        def a_float(text):
            return float(text.replace(",", "."))

        with open("notes.csv", encoding="utf-8", newline="") as entrada, \
             open("finals.csv", "w", encoding="utf-8", newline="") as sortida:
            escriptor = csv.writer(sortida, delimiter=";")
            escriptor.writerow(["nom", "grup", "mitjana", "qualificacio"])
            for fila in csv.DictReader(entrada, delimiter=";"):
                mitjana = (a_float(fila["ptd"]) + a_float(fila["matematiques"]) + a_float(fila["angles"])) / 3
                mitjana = round(mitjana, 1)
                escriptor.writerow([fila["nom"], fila["grup"], str(mitjana).replace(".", ","), qualificacio(mitjana)])

        with open("finals.csv", encoding="utf-8") as fitxer:
            print(fitxer.read(), end="")
        ```

        Sortida:

        ```text
        nom;grup;mitjana;qualificacio
        Aina;2nA;8,2;Notable
        Biel;2nA;6,3;Bé
        Carla;2nA;8,7;Notable
        Dani;2nA;5,2;Suficient
        Elena;2nA;7,5;Notable
        Ferran;2nA;5,0;Suficient
        Gemma;2nB;9,5;Excel·lent
        Hug;2nB;4,3;Insuficient
        Irene;2nB;7,3;Notable
        Joan;2nB;6,3;Bé
        Laia;2nB;7,8;Notable
        Marc;2nB;5,0;Suficient
        ```

        Es qualifica la mitjana **ja arrodonida**, que és la que veu l'alumne. Fixa't en el Ferran i el Marc: la seva mitjana és exactament 5,0.

!!! example "B7.25. ★★ Separador desconegut"
    El mòdul `csv` té `csv.Sniffer`, que endevina el separador d'un fitxer a partir d'un tros del text. Escriu una funció `llegeix_csv(nom)` que detecti el separador i torni la llista de diccionaris. Prova-la amb `notes.csv` i amb `temperatures.csv` i mostra el separador detectat i la primera fila de cada un.

    ??? success "Solució"
        ```python
        import csv

        def llegeix_csv(nom):
            with open(nom, encoding="utf-8", newline="") as fitxer:
                mostra = fitxer.read(1024)
                dialecte = csv.Sniffer().sniff(mostra, delimiters=",;\t")
                fitxer.seek(0)                      # torna al principi
                files = list(csv.DictReader(fitxer, dialect=dialecte))
            return dialecte.delimiter, files

        for nom in ["notes.csv", "temperatures.csv"]:
            separador, files = llegeix_csv(nom)
            print(nom, repr(separador), files[0])
        ```

        Sortida:

        ```text
        notes.csv ';' {'nom': 'Aina', 'grup': '2nA', 'ptd': '8,5', 'matematiques': '7', 'angles': '9'}
        temperatures.csv ',' {'data': '2027-04-05', 'hora': '08:00', 'aula': 'A1', 'temperatura': '17.9'}
        ```

        `seek(0)` torna la posició de lectura al principi, perquè `read(1024)` l'havia avançada. `Sniffer` endevina, no garanteix: amb fitxers petits o estranys es pot equivocar, i llavors és millor indicar el separador a mà.

!!! example "B7.26. ★★★ Afegir una columna"
    Llegeix `temperatures.csv` i escriu `temperatures_f.csv` amb una columna nova, `fahrenheit`, calculada amb F = C × 9/5 + 32 i arrodonida a un decimal. Fes-ho de manera que funcioni encara que el fitxer original tengui més columnes de les que coneixes (fes servir `fieldnames` del lector).

    ??? success "Solució"
        ```python
        import csv

        with open("temperatures.csv", encoding="utf-8", newline="") as entrada, \
             open("temperatures_f.csv", "w", encoding="utf-8", newline="") as sortida:
            lector = csv.DictReader(entrada)
            columnes = lector.fieldnames + ["fahrenheit"]
            escriptor = csv.DictWriter(sortida, fieldnames=columnes)
            escriptor.writeheader()
            for fila in lector:
                fila["fahrenheit"] = round(float(fila["temperatura"]) * 9 / 5 + 32, 1)
                escriptor.writerow(fila)

        with open("temperatures_f.csv", encoding="utf-8") as fitxer:
            for linia in fitxer.readlines()[:3]:
                print(linia, end="")
        ```

        Sortida:

        ```text
        data,hora,aula,temperatura,fahrenheit
        2027-04-05,08:00,A1,17.9,64.2
        2027-04-05,08:00,A2,19.4,66.9
        ```

        `lector.fieldnames` és la llista de columnes de la capçalera. Com que el programa no n'escriu cap a mà, si demà el fitxer té una columna `humitat`, també es copiarà.

## E. JSON

!!! example "B7.27. ★ Categories"
    Mostra les categories diferents de `inventari.json` i quants articles hi ha de cada una.

    ??? success "Solució"
        ```python
        import json

        with open("inventari.json", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        categories = {}
        for article in inventari["articles"]:
            categories[article["categoria"]] = categories.get(article["categoria"], 0) + 1
        print(categories)
        ```

        Sortida:

        ```text
        {'placa': 1, 'robot': 1, 'sensor': 2, 'actuador': 2}
        ```

!!! example "B7.28. ★ El que no s'ha prestat mai"
    Mostra el codi i el nom dels articles que no tenen cap préstec.

    ??? success "Solució"
        ```python
        import json

        with open("inventari.json", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        for article in inventari["articles"]:
            if not article["prestecs"]:
                print(article["codi"], article["nom"])
        ```

        Sortida:

        ```text
        SN-01 Sensor d'ultrasons
        AC-01 Servomotor
        ```

        Una llista buida és «falsa» en una condició, per això `not article["prestecs"]` és `True` quan no hi ha préstecs.

!!! example "B7.29. ★★ Unitats per grup"
    Calcula quantes unitats de material té en préstec cada grup, sumant tots els articles, i guarda el resultat a `per_grup.json`. Mostra el fitxer.

    ??? success "Solució"
        ```python
        import json

        with open("inventari.json", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        per_grup = {}
        for article in inventari["articles"]:
            for prestec in article["prestecs"]:
                per_grup[prestec["grup"]] = per_grup.get(prestec["grup"], 0) + prestec["unitats"]

        with open("per_grup.json", "w", encoding="utf-8") as fitxer:
            json.dump(per_grup, fitxer, indent=2)

        with open("per_grup.json", encoding="utf-8") as fitxer:
            print(fitxer.read())
        ```

        Sortida:

        ```text
        {
          "4tA": 10,
          "1rBatx": 16,
          "4tB": 5
        }
        ```

!!! example "B7.30. ★★ Retornar material"
    El grup 1rBatx retorna les 10 micro:bit. Escriu una funció `retorna(inventari, codi, grup)` que esborri de l'article indicat el préstec d'aquest grup i torni `True` si l'ha trobat o `False` si no. Prova-la, guarda el resultat a `inventari_nou.json` i mostra els préstecs que queden de les micro:bit.

    ??? success "Solució"
        ```python
        import json

        def retorna(inventari, codi, grup):
            for article in inventari["articles"]:
                if article["codi"] == codi:
                    for prestec in article["prestecs"]:
                        if prestec["grup"] == grup:
                            article["prestecs"].remove(prestec)
                            return True
            return False

        with open("inventari.json", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        print(retorna(inventari, "MB-01", "1rBatx"))
        print(retorna(inventari, "MB-01", "2nA"))

        with open("inventari_nou.json", "w", encoding="utf-8") as fitxer:
            json.dump(inventari, fitxer, indent=2, ensure_ascii=False)
        print(inventari["articles"][0]["prestecs"])
        ```

        Sortida:

        ```text
        True
        False
        [{'grup': '4tA', 'data': '2027-03-10', 'unitats': 8}]
        ```

        La funció modifica el diccionari que rep (les llistes i els diccionaris es passen per referència) i acaba amb `return` just després d'esborrar: així no continua recorrent una llista que acaba de canviar.

!!! example "B7.31. ★★ Validar un article"
    Escriu una funció `errors_article(article)` que torni una llista de textos amb els problemes d'un article: falta alguna de les claus `codi`, `nom`, `quantitat` o `prestecs`; la quantitat no és un enter positiu; o les unitats prestades superen la quantitat. Prova-la amb els tres articles d'aquest JSON.

    ```text
    [{"codi": "X-1", "nom": "Placa", "quantitat": 5, "prestecs": [{"grup": "4tA", "unitats": 7}]},
     {"codi": "X-2", "quantitat": -3, "prestecs": []},
     {"codi": "X-3", "nom": "Cable", "quantitat": 20, "prestecs": []}]
    ```

    ??? success "Solució"
        ```python
        import json

        def errors_article(article):
            errors = []
            for clau in ["codi", "nom", "quantitat", "prestecs"]:
                if clau not in article:
                    errors.append(f"falta la clau {clau}")
            quantitat = article.get("quantitat")
            if not isinstance(quantitat, int) or quantitat <= 0:
                errors.append("la quantitat no és un enter positiu")
            elif sum(p["unitats"] for p in article.get("prestecs", [])) > quantitat:
                errors.append("hi ha més unitats prestades que la quantitat")
            return errors

        text = '''[{"codi": "X-1", "nom": "Placa", "quantitat": 5, "prestecs": [{"grup": "4tA", "unitats": 7}]},
         {"codi": "X-2", "quantitat": -3, "prestecs": []},
         {"codi": "X-3", "nom": "Cable", "quantitat": 20, "prestecs": []}]'''

        for article in json.loads(text):
            print(article["codi"], errors_article(article) or "correcte")
        ```

        Sortida:

        ```text
        X-1 ['hi ha més unitats prestades que la quantitat']
        X-2 ['falta la clau nom', 'la quantitat no és un enter positiu']
        X-3 correcte
        ```

        `isinstance(valor, int)` comprova el tipus. `errors or "correcte"` mostra la llista si té elements i, si és buida (falsa), el text `"correcte"`. Validar les dades abans de fer-les servir és el que fa un SGBD amb les restriccions `NOT NULL` i `CHECK` (unitat 6).

!!! example "B7.32. ★★★ Una agenda de contactes"
    Fes un programa amb un menú (1. Afegir, 2. Cercar, 3. Llistar, 0. Sortir) que guardi els contactes a `contactes.json` com una llista de diccionaris amb `nom` i `telefon`. Ha de carregar el fitxer en començar (o una llista buida si no existeix) i guardar-lo després de cada alta. La cerca ha de trobar els contactes el nom dels quals **conté** el text, sense distingir majúscules. Fes servir noms inventats per provar-lo.

    ??? success "Solució"
        ```python
        import json

        NOM = "contactes.json"

        def carrega():
            try:
                with open(NOM, encoding="utf-8") as fitxer:
                    return json.load(fitxer)
            except FileNotFoundError:
                return []

        def guarda(contactes):
            with open(NOM, "w", encoding="utf-8") as fitxer:
                json.dump(contactes, fitxer, indent=2, ensure_ascii=False)

        contactes = carrega()
        while True:
            opcio = input("1. Afegir  2. Cercar  3. Llistar  0. Sortir > ")
            if opcio == "1":
                contactes.append({"nom": input("Nom: "), "telefon": input("Telèfon: ")})
                guarda(contactes)
            elif opcio == "2":
                text = input("Cerca: ").lower()
                for c in contactes:
                    if text in c["nom"].lower():
                        print(f"  {c['nom']}: {c['telefon']}")
            elif opcio == "3":
                for c in sorted(contactes, key=lambda c: c["nom"]):
                    print(f"  {c['nom']}: {c['telefon']}")
            elif opcio == "0":
                break
            else:
                print("Opció no vàlida")
        ```

        Entrada:

        ```text
        1
        Robot Pere
        600000001
        1
        Anna Placa
        600000002
        2
        pla
        3
        0
        ```

        Sortida:

        ```text
        1. Afegir  2. Cercar  3. Llistar  0. Sortir > Nom: Telèfon: 1. Afegir  2. Cercar  3. Llistar  0. Sortir > Nom: Telèfon: 1. Afegir  2. Cercar  3. Llistar  0. Sortir > Cerca:   Anna Placa: 600000002
        1. Afegir  2. Cercar  3. Llistar  0. Sortir >   Anna Placa: 600000002
          Robot Pere: 600000001
        1. Afegir  2. Cercar  3. Llistar  0. Sortir > 
        ```

        La sortida es veu desordenada perquè, en una execució automàtica, el text que escriu l'usuari no apareix. A la terminal de VS Code, cada resposta surt a la seva línia.

## F. Convertir i netejar

!!! example "B7.33. ★★ De CSV a JSON agrupat"
    Converteix `temperatures.csv` en `temperatures.json` amb aquesta estructura: un objecte amb una clau per aula i, a cada aula, una llista d'objectes `{"data": ..., "hora": ..., "temperatura": ...}` amb la temperatura com a nombre. Mostra quantes mesures té cada aula i la primera de l'A1.

    ??? success "Solució"
        ```python
        import csv
        import json

        per_aula = {}
        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer):
                per_aula.setdefault(fila["aula"], []).append(
                    {"data": fila["data"], "hora": fila["hora"], "temperatura": float(fila["temperatura"])}
                )

        with open("temperatures.json", "w", encoding="utf-8") as fitxer:
            json.dump(per_aula, fitxer, indent=2)

        for aula, mesures in per_aula.items():
            print(aula, len(mesures))
        print(per_aula["A1"][0])
        ```

        Sortida:

        ```text
        A1 15
        A2 15
        Taller 15
        {'data': '2027-04-05', 'hora': '08:00', 'temperatura': 17.9}
        ```

!!! example "B7.34. ★★ De JSON a CSV"
    Converteix `inventari.json` en `articles.csv` amb una fila per article i les columnes `codi`, `nom`, `categoria`, `quantitat` i `num_prestecs` (quants préstecs té). Les llistes no caben en una cel·la: per això es resumeixen en un nombre.

    ??? success "Solució"
        ```python
        import csv
        import json

        with open("inventari.json", encoding="utf-8") as fitxer:
            articles = json.load(fitxer)["articles"]

        with open("articles.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.writer(fitxer)
            escriptor.writerow(["codi", "nom", "categoria", "quantitat", "num_prestecs"])
            for a in articles:
                escriptor.writerow([a["codi"], a["nom"], a["categoria"], a["quantitat"], len(a["prestecs"])])

        with open("articles.csv", encoding="utf-8") as fitxer:
            print(fitxer.read(), end="")
        ```

        Sortida:

        ```text
        codi,nom,categoria,quantitat,num_prestecs
        MB-01,micro:bit V2,placa,24,2
        MB-02,mBot2,robot,10,1
        SN-01,Sensor d'ultrasons,sensor,12,0
        SN-02,Sensor de temperatura,sensor,15,1
        AC-01,Servomotor,actuador,8,0
        AC-02,Tira de LED,actuador,6,1
        ```

!!! example "B7.35. ★★ Informe dels problemes"
    Llegeix `temperatures_brutes.csv` i, en lloc de netejar-lo, mostra **un informe de problemes**: per a cada fila amb algun defecte, el número de línia del fitxer (la capçalera és la línia 1) i què li passa. Revisa: temperatura buida, temperatura que no és un nombre, coma decimal, aula amb espais o en minúscules i fila repetida.

    ??? success "Solució"
        ```python
        import csv

        vistes = set()
        with open("temperatures_brutes.csv", encoding="utf-8", newline="") as fitxer:
            for numero, fila in enumerate(csv.DictReader(fitxer), start=2):
                problemes = []
                t = fila["temperatura"]
                if t == "":
                    problemes.append("temperatura buida")
                elif "," in t:
                    problemes.append("coma decimal")
                else:
                    try:
                        float(t)
                    except ValueError:
                        problemes.append(f"temperatura no numèrica ({t!r})")
                if fila["aula"] != fila["aula"].strip() or fila["aula"].islower():
                    problemes.append(f"aula mal escrita ({fila['aula']!r})")
                clau = tuple(fila.values())
                if clau in vistes:
                    problemes.append("fila repetida")
                vistes.add(clau)
                if problemes:
                    print(f"Línia {numero}: {', '.join(problemes)}")
        ```

        Sortida:

        ```text
        Línia 5: temperatura buida
        Línia 8: fila repetida
        Línia 10: temperatura no numèrica ('error')
        Línia 13: coma decimal
        Línia 15: aula mal escrita (' a1 ')
        ```

        `enumerate(..., start=2)` fa que la primera fila de dades sigui la línia 2, la del fitxer. Abans de decidir com netejar unes dades, és bo fer un informe com aquest: saps quins problemes hi ha i quants.

!!! example "B7.36. ★★★ Fusionar dues fonts"
    L'aula A1 té un segon sensor que ha desat les seves mesures en un JSON. Escriu-lo amb aquestes dades i fusiona-les amb les de l'A1 de `temperatures.csv`: per a cada dia i hora, calcula la mitjana dels dos sensors i la diferència entre tots dos. Mostra les mesures on la diferència és d'1 °C o més.

    ```text
    {"aula": "A1", "sensor": "S2", "mesures": [
      ["2027-04-05", "08:00", 18.1], ["2027-04-05", "11:00", 19.9], ["2027-04-05", "14:00", 21.9],
      ["2027-04-06", "08:00", 18.0], ["2027-04-06", "11:00", 20.5], ["2027-04-06", "14:00", 21.4]]}
    ```

    ??? success "Solució"
        ```python
        import csv
        import json

        sensor2 = {"aula": "A1", "sensor": "S2", "mesures": [
            ["2027-04-05", "08:00", 18.1], ["2027-04-05", "11:00", 19.9], ["2027-04-05", "14:00", 21.9],
            ["2027-04-06", "08:00", 18.0], ["2027-04-06", "11:00", 20.5], ["2027-04-06", "14:00", 21.4]]}
        with open("sensor2.json", "w", encoding="utf-8") as fitxer:
            json.dump(sensor2, fitxer)

        # sensor 1: diccionari (data, hora) -> temperatura
        sensor1 = {}
        with open("temperatures.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer):
                if fila["aula"] == "A1":
                    sensor1[(fila["data"], fila["hora"])] = float(fila["temperatura"])

        with open("sensor2.json", encoding="utf-8") as fitxer:
            dades2 = json.load(fitxer)

        for data, hora, t2 in dades2["mesures"]:
            t1 = sensor1.get((data, hora))
            if t1 is None:
                continue
            diferencia = abs(t1 - t2)
            if diferencia >= 1:
                print(f"{data} {hora}: S1 {t1}  S2 {t2}  mitjana {(t1 + t2) / 2:.2f}  diferència {diferencia:.1f}")
        ```

        Sortida:

        ```text
        2027-04-05 14:00: S1 20.7  S2 21.9  mitjana 21.30  diferència 1.2
        ```

        La clau del diccionari és una **tupla** (data, hora): és com la clau primària composta de la unitat 5. La diferència es formata amb un decimal perquè la resta de dos `float` pot donar resultats com `1.1999999999999993`.

## G. Programes complets

!!! example "B7.37. ★★★ Butlletins individuals"
    A partir de `notes.csv`, crea una carpeta `butlletins` i, dins, un fitxer de text per alumne (`Aina.txt`, `Biel.txt`…) amb el seu nom, el grup, les tres notes i la mitjana. Per crear la carpeta: `Path("butlletins").mkdir(exist_ok=True)`. Mostra quants fitxers s'han creat i el contingut d'un.

    ??? success "Solució"
        ```python
        import csv
        from pathlib import Path

        carpeta = Path("butlletins")
        carpeta.mkdir(exist_ok=True)
        noms_materies = {"ptd": "PTD II", "matematiques": "Matemàtiques", "angles": "Anglès"}

        with open("notes.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer, delimiter=";"):
                notes = {m: float(fila[m].replace(",", ".")) for m in noms_materies}
                with open(carpeta / f"{fila['nom']}.txt", "w", encoding="utf-8") as b:
                    print(f"Butlletí de {fila['nom']} ({fila['grup']})", file=b)
                    for clau, nom in noms_materies.items():
                        print(f"  {nom:13} {notes[clau]:4.1f}", file=b)
                    print(f"  {'Mitjana':13} {sum(notes.values()) / 3:4.1f}", file=b)

        print(len(list(carpeta.glob("*.txt"))), "butlletins")
        print((carpeta / "Gemma.txt").read_text(encoding="utf-8"), end="")
        ```

        Sortida:

        ```text
        12 butlletins
        Butlletí de Gemma (2nB)
          PTD II        10.0
          Matemàtiques   9.5
          Anglès         9.0
          Mitjana        9.5
        ```

        Amb `pathlib`, l'operador `/` uneix rutes: `carpeta / "Gemma.txt"` és `butlletins/Gemma.txt` a qualsevol sistema. `glob("*.txt")` llista els fitxers que acaben en `.txt`. `exist_ok=True` evita l'error si la carpeta ja existeix.

!!! example "B7.38. ★★★ De les dades a una pàgina web"
    Genera un fitxer `inventari.html` amb una taula HTML dels articles de `inventari.json` (codi, nom, quantitat i disponibles). Obre'l amb el navegador. És un avançament del projecte del 3r trimestre, on generaràs una web a partir d'una base de dades. Mostra les cinc primeres línies del fitxer.

    ??? success "Solució"
        ```python
        import json

        with open("inventari.json", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        files = []
        for a in inventari["articles"]:
            disponibles = a["quantitat"] - sum(p["unitats"] for p in a["prestecs"])
            files.append(f"<tr><td>{a['codi']}</td><td>{a['nom']}</td>"
                         f"<td>{a['quantitat']}</td><td>{disponibles}</td></tr>")

        html = f"""<!DOCTYPE html>
        <html lang="ca">
        <head><meta charset="utf-8"><title>{inventari['centre']}</title></head>
        <body>
        <h1>{inventari['centre']}</h1>
        <p>Actualitzat: {inventari['actualitzat']}</p>
        <table>
        <tr><th>Codi</th><th>Article</th><th>Total</th><th>Disponibles</th></tr>
        {chr(10).join(files)}
        </table>
        </body>
        </html>
        """
        with open("inventari.html", "w", encoding="utf-8") as fitxer:
            fitxer.write(html)

        with open("inventari.html", encoding="utf-8") as fitxer:
            for linia in fitxer.readlines()[:5]:
                print(linia, end="")
        ```

        Sortida:

        ```text
        <!DOCTYPE html>
        <html lang="ca">
        <head><meta charset="utf-8"><title>Taller de tecnologia</title></head>
        <body>
        <h1>Taller de tecnologia</h1>
        ```

        `chr(10)` és el salt de línia: dins les claus d'una f-string no es pot escriure `"\n"` en versions de Python anteriors a la 3.12. `<meta charset="utf-8">` diu al navegador la codificació del fitxer: sense, els accents podrien sortir malament. Si un nom tengués els caràcters `<` o `&`, s'haurien d'escapar amb `html.escape()`.

!!! example "B7.39. ★★★ Còpia de seguretat abans d'escriure"
    Escriu una funció `guarda_segur(nom, dades)` que, abans de sobreescriure un fitxer JSON, en faci una còpia amb l'extensió `.bak` (si el fitxer existeix), i després escrigui les dades noves. Prova-la dues vegades seguides amb `inventari.json` i comprova que el `.bak` conté la versió anterior.

    ??? success "Solució"
        ```python
        import json
        import shutil
        from pathlib import Path

        def guarda_segur(nom, dades):
            ruta = Path(nom)
            if ruta.exists():
                shutil.copy(ruta, ruta.with_suffix(".bak"))
            with open(ruta, "w", encoding="utf-8") as fitxer:
                json.dump(dades, fitxer, indent=2, ensure_ascii=False)

        with open("inventari.json", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        inventari["actualitzat"] = "2027-04-07"
        guarda_segur("inventari.json", inventari)
        inventari["actualitzat"] = "2027-04-08"
        guarda_segur("inventari.json", inventari)

        for nom in ["inventari.json", "inventari.bak"]:
            with open(nom, encoding="utf-8") as fitxer:
                print(nom, json.load(fitxer)["actualitzat"])
        ```

        Sortida:

        ```text
        inventari.json 2027-04-08
        inventari.bak 2027-04-07
        ```

        `with_suffix(".bak")` canvia l'extensió de la ruta. És una precaució habitual en programes que modifiquen fitxers importants: si alguna cosa surt malament, encara tens la versió anterior. (Després de provar-ho, torna a descarregar l'`inventari.json` original.)

---

!!! quote "Fonts"
    Exercicis de material propi per a la [unitat 7](u7-fitxers-formats.md). Les funcions i els mòduls que s'hi fan servir (`open()`, `csv`, `csv.Sniffer`, `json`, `pathlib`, `shutil`, `datetime`) es poden consultar a la [documentació oficial de Python](https://docs.python.org/3/library/index.html) (Python Software Foundation, [llicència PSF](https://docs.python.org/3/license.html)). Totes les dades són inventades. Totes les solucions s'han executat amb Python 3.13 i les sortides que s'hi mostren són les obtingudes.
