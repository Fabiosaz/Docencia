# Unitat 7. Fitxers i formats de dades

Fins ara, quan un programa acabava, les dades desapareixien: les variables viuen a la memòria i la memòria s'esborra. En aquesta unitat tornam a **Python** per aprendre a **guardar dades en fitxers i llegir-les**, i a fer feina amb els tres formats que trobaràs pertot: **text pla**, **CSV** i **JSON**. És el pont entre la programació i les bases de dades: a la [unitat 8](u8-sql-avancat.md) els programes llegiran les dades d'una base de dades, i al projecte del 3r trimestre les convertiran en una pàgina web.

| Fitxa de la unitat | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | Python de PTD I: llistes, diccionaris, bucles, funcions i excepcions (`try`/`except`) |
| **Entorn** | Visual Studio Code amb l'extensió de Python |
| **Durada orientativa** | 7-8 sessions |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 1.2: programar aplicacions emprant els principis de programació i adaptant els algorismes a un llenguatge de programació específic |

!!! info "Els fitxers de la unitat"
    Descarrega aquests fitxers i desa'ls **a la mateixa carpeta que els teus programes**. Totes les dades són **inventades** per a aquests exercicis.

    | Fitxer | Format | Què conté |
    | --- | --- | --- |
    | [`registre_robot.txt`](fitxers/registre_robot.txt) | Text | El registre d'un robot: temps, acció i distància a l'obstacle |
    | [`temperatures.csv`](fitxers/temperatures.csv) | CSV amb comes | 45 mesures de temperatura de tres aules durant una setmana |
    | [`temperatures_brutes.csv`](fitxers/temperatures_brutes.csv) | CSV amb comes | Les primeres mesures, amb errors per netejar |
    | [`notes.csv`](fitxers/notes.csv) | CSV amb punt i coma | Notes de dotze alumnes, com les exporta un full de càlcul en català |
    | [`inventari.json`](fitxers/inventari.json) | JSON | L'inventari del taller de tecnologia, amb els préstecs |

    Si el navegador obre el fitxer en lloc de descarregar-lo, fes clic amb el botó dret a l'enllaç i tria «Desa l'enllaç com a…».

## 7.1. Per què necessitam fitxers

Un programa fa feina amb dues menes de memòria:

| | Memòria principal (RAM) | Memòria secundària (disc, SSD, llapis USB) |
| --- | --- | --- |
| Què hi guarda | Les variables del programa que s'executa | Fitxers |
| Quan s'esborra | Quan el programa acaba o s'apaga l'ordinador | Mai, fins que algú l'esborra |
| Velocitat | Molt ràpida | Més lenta |

Un **fitxer** és una seqüència de bytes guardada a la memòria secundària amb un nom. Guardar les dades en fitxers dona **persistència**: el programa pot acabar i, la propera vegada, recuperar-les. També permet **compartir** dades entre programes diferents: un full de càlcul, una micro:bit que registra temperatures, una aplicació web…

Hi ha dos grans tipus de fitxers:

- **Fitxers de text**: els bytes representen caràcters i es poden obrir amb qualsevol editor (el Bloc de notes, VS Code). Ho són `.txt`, `.csv`, `.json`, `.py`, `.html`, `.sql`…
- **Fitxers binaris**: els bytes tenen un significat que només entén el programa que els fa servir. Ho són les imatges, els àudios, els `.xlsx` o els `.docx`. Si n'obres un amb un editor de text, hi veuràs símbols sense sentit.

En aquesta unitat farem feina només amb fitxers de text.

### 7.1.1. La codificació: per què surten caràcters estranys

L'ordinador només guarda nombres. Una **codificació** és la taula que diu quin nombre correspon a cada caràcter. Avui la més estesa és **UTF-8**, que pot representar tots els caràcters de totes les llengües. Les lletres de l'alfabet anglès ocupen 1 byte, però la `à`, la `ç` o la `l·l` n'ocupen 2.

Quan un programa llegeix un fitxer amb una codificació diferent de la que es va fer servir per escriure'l, apareixen caràcters estranys: `Ã ` en lloc de `à`, per exemple. Per evitar-ho, **a Python sempre indicarem `encoding="utf-8"`** en obrir un fitxer de text.

```python
paraula = "plaça"
print(len(paraula))                    # caràcters
print(len(paraula.encode("utf-8")))    # bytes en UTF-8
```

Sortida:

```text
5
6
```

## 7.2. On és el fitxer: les rutes

Per obrir un fitxer, el programa ha de saber on és. Ho indica la **ruta** (*path*):

- Una **ruta absoluta** comença a l'arrel del disc: `C:\Users\aina\ptd\notes.csv` a Windows o `/home/aina/ptd/notes.csv` a Linux i macOS.
- Una **ruta relativa** es compta des del **directori de treball** del programa: `notes.csv` (a la mateixa carpeta), `dades/notes.csv` (dins la subcarpeta `dades`) o `../notes.csv` (a la carpeta de dalt).

Farem servir rutes relatives, perquè el programa funcioni igual a qualsevol ordinador.

!!! warning "El directori de treball a VS Code"
    Quan executes un programa amb el botó ▷ de VS Code, el directori de treball és **la carpeta que tens oberta** a VS Code (*File → Open Folder*), no necessàriament la carpeta on és el programa. Si obres la carpeta `ptd` i el programa és a `ptd/unitat7/`, `open("notes.csv")` cercarà `ptd/notes.csv` i donarà `FileNotFoundError`.

    Solució senzilla: **obre a VS Code la mateixa carpeta on tens el programa i els fitxers de dades**. Si vols saber quin és el directori de treball, executa `import os; print(os.getcwd())`.

!!! tip "Barres a Windows"
    Python accepta la barra `/` a totes les rutes, també a Windows: `"dades/notes.csv"` funciona pertot. Si escrius la barra inversa de Windows dins una cadena, posa-hi una `r` davant (`r"dades\notes.csv"`), perquè `\n` dins una cadena vol dir «salt de línia».

El mòdul `pathlib` permet consultar una ruta sense obrir el fitxer:

```python
from pathlib import Path

ruta = Path("notes.csv")
print(ruta.exists())     # existeix?
print(ruta.name)         # nom complet
print(ruta.stem)         # nom sense extensió
print(ruta.suffix)       # extensió
print(Path("no_hi_es.txt").exists())
```

Sortida:

```text
True
notes.csv
notes
.csv
False
```

## 7.3. Obrir i tancar fitxers

La funció `open()` obre un fitxer i torna un **objecte fitxer** amb el qual el programa llegeix o escriu:

```py
fitxer = open("registre_robot.txt", "r", encoding="utf-8")
# ... llegir ...
fitxer.close()
```

El segon argument és el **mode**:

| Mode | Nom | Si el fitxer no existeix | Si el fitxer existeix |
| --- | --- | --- | --- |
| `"r"` | Lectura (*read*), el mode per defecte | Error `FileNotFoundError` | El llegeix des del principi |
| `"w"` | Escriptura (*write*) | El crea | **L'esborra** i comença de nou |
| `"a"` | Afegir (*append*) | El crea | Escriu al final, sense esborrar res |
| `"x"` | Creació exclusiva | El crea | Error `FileExistsError` |

!!! danger "El mode `\"w\"` esborra sense avisar"
    Obrir un fitxer existent amb `"w"` el deixa buit a l'instant, encara que després no hi escriguis res. Si vols conservar el que hi ha, fes servir `"a"`; si vols estar segur de no trepitjar res, fes servir `"x"`.

### 7.3.1. `with`: el fitxer es tanca tot sol

Si un programa s'atura per un error abans del `close()`, el fitxer pot quedar obert i el que s'hi havia escrit, perdut. Per això a Python s'obre gairebé sempre amb **`with`**:

```py
with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
    # dins el bloc, el fitxer és obert
    ...
# aquí ja és tancat, passi el que passi
```

El bloc `with` tanca el fitxer quan s'acaba, tant si s'hi arriba normalment com si hi ha hagut una excepció. **D'ara endavant, obrirem tots els fitxers amb `with`.**

## 7.4. Llegir fitxers de text

El fitxer [`registre_robot.txt`](fitxers/registre_robot.txt) té una primera línia de comentari i, després, una línia per a cada mesura:

```text
# registre del robot: temps (s), acció, distància a l'obstacle (cm)
0.0 avança 80
0.5 avança 64
1.0 avança 47
...
7.0 atura 75
```

Hi ha tres maneres de llegir-lo:

| Manera | Què torna | Quan la fas servir |
| --- | --- | --- |
| `fitxer.read()` | Tot el fitxer en una sola cadena | Fitxers petits que vols tractar com un tot |
| `fitxer.readlines()` | Una llista amb una cadena per línia | Quan necessites saber quantes línies hi ha o accedir-hi per posició |
| `for linia in fitxer:` | Una línia a cada volta | **La manera habitual**: va bé fins i tot amb fitxers enormes |

```python
with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
    linies = fitxer.readlines()

print(len(linies))
print(repr(linies[1]))
```

Sortida:

```text
16
'0.0 avança 80\n'
```

Fixa-t'hi: **cada línia acaba amb el caràcter `\n`** (salt de línia). Si la imprimeixes tal qual, `print()` n'hi afegeix un altre i surten línies en blanc entre mig. Per això, gairebé sempre, el primer que es fa amb una línia és **`strip()`**, que treu els espais i els salts de línia dels extrems.

El patró per recórrer un fitxer de dades és sempre el mateix: llegir la línia, netejar-la, saltar la que no interessa, separar-la en camps i convertir els que són nombres.

```python
with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
    for linia in fitxer:
        linia = linia.strip()
        if linia == "" or linia.startswith("#"):
            continue                      # salta les línies buides i els comentaris
        temps, accio, distancia = linia.split()
        distancia = int(distancia)        # del fitxer, tot arriba com a text
        if distancia < 20:
            print(f"{temps} s: obstacle a {distancia} cm ({accio})")
```

Sortida:

```text
2.0 s: obstacle a 18 cm (gira)
4.5 s: obstacle a 15 cm (gira)
5.0 s: obstacle a 9 cm (gira)
5.5 s: obstacle a 9 cm (enrere)
```

!!! warning "Del fitxer, tot arriba com a text"
    Un fitxer de text només conté caràcters. `"80"` no és el nombre 80 fins que no el converteixes amb `int()` o `float()`. Oblidar-ho provoca errors com `TypeError: '<' not supported between instances of 'str' and 'int'`, o comparacions que semblen funcionar però donen resultats equivocats (`"9" > "18"` és `True`, perquè compara caràcter a caràcter).

!!! example "Exercici 7.1. Comptar i resumir"
    Escriu un programa que llegeixi `registre_robot.txt` i mostri quantes mesures té (sense comptar el comentari), la distància mínima i la mitjana de les distàncies amb un decimal.

    ??? success "Solució"
        ```python
        distancies = []
        with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
            for linia in fitxer:
                linia = linia.strip()
                if linia == "" or linia.startswith("#"):
                    continue
                parts = linia.split()
                distancies.append(int(parts[2]))

        print("Mesures:", len(distancies))
        print("Mínima:", min(distancies), "cm")
        print(f"Mitjana: {sum(distancies) / len(distancies):.1f} cm")
        ```

        Sortida:

        ```text
        Mesures: 15
        Mínima: 9 cm
        Mitjana: 39.8 cm
        ```

!!! example "Exercici 7.2. Quantes vegades cada acció"
    Amb el mateix fitxer, compta quantes vegades apareix cada acció (`avança`, `gira`, `enrere`, `atura`) fent servir un diccionari, i mostra el resultat ordenat de més a menys vegades.

    ??? success "Solució"
        ```python
        comptador = {}
        with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
            for linia in fitxer:
                linia = linia.strip()
                if linia == "" or linia.startswith("#"):
                    continue
                accio = linia.split()[1]
                comptador[accio] = comptador.get(accio, 0) + 1

        for accio, vegades in sorted(comptador.items(), key=lambda parella: parella[1], reverse=True):
            print(f"{accio:8} {vegades}")
        ```

        Sortida:

        ```text
        avança   8
        gira     5
        enrere   1
        atura    1
        ```

        `comptador.get(accio, 0)` torna el valor de la clau o 0 si encara no hi és. Per ordenar per nombre de vegades, `sorted()` rep una funció `key` que, per a cada parella `(acció, vegades)`, torna el segon element.

## 7.5. Escriure fitxers de text

Per escriure, s'obre el fitxer en mode `"w"` (de nou) o `"a"` (afegir) i es fa servir el mètode **`write()`**, que escriu exactament la cadena que li dones: **no afegeix el salt de línia**, l'has de posar tu.

```python
with open("taula.txt", "w", encoding="utf-8") as fitxer:
    for n in range(1, 4):
        fitxer.write(f"7 x {n} = {7 * n}\n")

with open("taula.txt", "a", encoding="utf-8") as fitxer:
    fitxer.write("--- fi ---\n")

with open("taula.txt", "r", encoding="utf-8") as fitxer:
    print(fitxer.read(), end="")
```

Sortida:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
--- fi ---
```

També pots escriure amb `print()`, indicant el fitxer amb l'argument `file`. Té l'avantatge que ja posa el salt de línia i separa els valors amb espais:

```py
with open("informe.txt", "w", encoding="utf-8") as fitxer:
    print("Temperatura màxima:", 22.3, "°C", file=fitxer)
```

!!! example "Exercici 7.3. Un diari de sessions"
    Escriu un programa que demani a l'usuari què ha fet avui a classe i ho **afegeixi** al final del fitxer `diari.txt`, precedit d'un número de sessió. El número ha de ser el nombre de línies que ja té el fitxer més 1. Si el fitxer encara no existeix, la primera sessió és la 1.

    ??? success "Solució"
        ```python
        from pathlib import Path

        ruta = Path("diari.txt")
        sessio = 1
        if ruta.exists():
            with open(ruta, "r", encoding="utf-8") as fitxer:
                sessio = len(fitxer.readlines()) + 1

        text = input("Què has fet avui? ")
        with open(ruta, "a", encoding="utf-8") as fitxer:
            fitxer.write(f"Sessió {sessio}: {text}\n")

        print(f"Guardada la sessió {sessio}.")
        ```

        Entrada:

        ```text
        He après a obrir fitxers amb with
        ```

        Sortida:

        ```text
        Què has fet avui? Guardada la sessió 1.
        ```

        Si l'executes més vegades, el número va pujant i les línies anteriors es conserven, perquè el mode `"a"` no esborra res. Prova què passa si canvies `"a"` per `"w"`.

## 7.6. Quan alguna cosa falla: errors amb fitxers

Treballar amb fitxers vol dir dependre de coses que el programa no controla: que el fitxer existeixi, que hi hagi permís per obrir-lo, que el contingut tengui el format esperat. Els errors més habituals són:

| Excepció | Quan es produeix |
| --- | --- |
| `FileNotFoundError` | Obrir en mode `"r"` un fitxer que no existeix (o el directori de treball no és el que creus) |
| `PermissionError` | No hi ha permís, o el fitxer està obert i bloquejat per un altre programa (per exemple, un CSV obert amb un full de càlcul a Windows) |
| `IsADirectoryError` | La ruta és una carpeta, no un fitxer |
| `UnicodeDecodeError` | El fitxer no està en la codificació indicada |
| `ValueError` | En convertir un camp: `int("error")`, o un `split()` que no dona el nombre de parts esperat |

Ja saps gestionar-los amb `try`/`except` de PTD I. Un programa que llegeix fitxers hauria de tractar com a mínim el cas que el fitxer no hi sigui:

```python
nom = "notes_2026.csv"
try:
    with open(nom, "r", encoding="utf-8") as fitxer:
        contingut = fitxer.read()
except FileNotFoundError:
    print(f"No trob el fitxer {nom}. És a la carpeta del programa?")
else:
    print(f"S'han llegit {len(contingut)} caràcters.")
```

Sortida:

```text
No trob el fitxer notes_2026.csv. És a la carpeta del programa?
```

El bloc `else` s'executa només si no hi ha hagut cap excepció.

!!! example "Exercici 7.4. Línies que no encaixen"
    Un company ha afegit a mà unes línies a un registre i n'hi ha de malament. Escriu un programa que llegeixi el text següent línia a línia i, per a cada línia que no es pugui convertir en `temps`, `acció` i `distància` enter, mostri el número de línia i el motiu, sense aturar-se. Al final, mostra quantes línies correctes hi ha.

    ```text
    0.0 avança 80
    0.5 avança
    1.0 avança 4,7
    1.5 gira 31
    ```

    Per fer-ho sense fitxer, pots escriure el text dins una cadena i recórrer `text.split("\n")`. Després prova-ho amb un fitxer.

    ??? success "Solució"
        ```python
        text = """0.0 avança 80
        0.5 avança
        1.0 avança 4,7
        1.5 gira 31"""

        correctes = 0
        for numero, linia in enumerate(text.split("\n"), start=1):
            try:
                temps, accio, distancia = linia.split()
                distancia = int(distancia)
            except ValueError as error:
                print(f"Línia {numero}: {error}")
            else:
                correctes += 1

        print("Línies correctes:", correctes)
        ```

        Sortida:

        ```text
        Línia 2: not enough values to unpack (expected 3, got 2)
        Línia 3: invalid literal for int() with base 10: '4,7'
        Línies correctes: 2
        ```

        Les dues línies dolentes produeixen un `ValueError`, però per motius diferents: a la línia 2 falten camps i, a la 3, `"4,7"` no és un enter. `enumerate(..., start=1)` dona el número de línia començant per 1.

## 7.7. El format CSV

Un fitxer **CSV** (*comma-separated values*, valors separats per comes) guarda una **taula**: cada línia és una fila i, dins la línia, els valors de cada columna van separats per un caràcter. La primera línia sol ser la **capçalera**, amb els noms de les columnes. Així comença [`temperatures.csv`](fitxers/temperatures.csv):

```text
data,hora,aula,temperatura
2027-04-05,08:00,A1,17.9
2027-04-05,08:00,A2,19.4
2027-04-05,08:00,Taller,15.8
```

És el format més simple per passar taules d'un programa a un altre: qualsevol full de càlcul l'obre i l'exporta, i també MySQL Workbench, les estacions meteorològiques o un registrador de dades.

!!! warning "Coma o punt i coma?"
    En català i en castellà la coma és el **separador decimal** (8,5). Per això, els fulls de càlcul configurats en aquestes llengües exporten els CSV amb **punt i coma** com a separador de columnes i **coma decimal**. Així és [`notes.csv`](fitxers/notes.csv):

    ```text
    nom;grup;ptd;matematiques;angles
    Aina;2nA;8,5;7;9
    ```

    Abans de llegir un CSV, **obre'l amb VS Code** i mira quin separador té.

### 7.7.1. Llegir amb el mòdul `csv`

Es podria llegir un CSV amb `split(",")`, però falla quan un valor conté el separador (`"Ferrer, Aina"` va entre cometes precisament per això). El mòdul **`csv`** ho resol:

```python
import csv

with open("temperatures.csv", "r", encoding="utf-8", newline="") as fitxer:
    lector = csv.reader(fitxer)
    capcalera = next(lector)          # la primera fila
    print(capcalera)
    for fila in lector:
        if fila[2] == "Taller" and fila[1] == "08:00":
            print(fila)
```

Sortida:

```text
['data', 'hora', 'aula', 'temperatura']
['2027-04-05', '08:00', 'Taller', '15.8']
['2027-04-06', '08:00', 'Taller', '16.8']
['2027-04-07', '08:00', 'Taller', '15.2']
['2027-04-08', '08:00', 'Taller', '17.1']
['2027-04-09', '08:00', 'Taller', '16.7']
```

`csv.reader` torna cada fila com una **llista de cadenes**. `next(lector)` en llegeix una sola: aquí, la capçalera, perquè el bucle comenci per les dades. L'argument `newline=""` és el que recomana la documentació de Python en obrir fitxers CSV.

### 7.7.2. `DictReader`: cada fila, un diccionari

Accedir a les columnes per posició (`fila[3]`) és fàcil d'equivocar. **`csv.DictReader`** fa servir la capçalera com a claus i torna cada fila com un **diccionari**:

```python
import csv

temperatures = []
with open("temperatures.csv", "r", encoding="utf-8", newline="") as fitxer:
    for fila in csv.DictReader(fitxer):
        if fila["aula"] == "A2":
            temperatures.append(float(fila["temperatura"]))

print("Mesures de l'A2:", len(temperatures))
print("Màxima:", max(temperatures))
print(f"Mitjana: {sum(temperatures) / len(temperatures):.2f}")
```

Sortida:

```text
Mesures de l'A2: 15
Màxima: 23.5
Mitjana: 21.29
```

Per llegir un CSV amb punt i coma, s'indica el separador amb `delimiter=";"`. I, com que `float()` només entén el punt decimal, cal canviar la coma pel punt abans de convertir:

```python
import csv

with open("notes.csv", "r", encoding="utf-8", newline="") as fitxer:
    for fila in csv.DictReader(fitxer, delimiter=";"):
        ptd = float(fila["ptd"].replace(",", "."))
        if ptd >= 9:
            print(fila["nom"], ptd)
```

Sortida:

```text
Carla 9.5
Gemma 10.0
```

!!! example "Exercici 7.5. Les notes de PTD"
    Amb `notes.csv`, mostra per a cada grup el nombre d'alumnes, la nota mitjana de PTD amb dos decimals i quants l'han aprovada (nota ≥ 5).

    ??? success "Solució"
        ```python
        import csv

        grups = {}   # grup -> llista de notes de PTD
        with open("notes.csv", "r", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer, delimiter=";"):
                nota = float(fila["ptd"].replace(",", "."))
                grups.setdefault(fila["grup"], []).append(nota)

        for grup, notes in grups.items():
            aprovats = len([n for n in notes if n >= 5])
            mitjana = sum(notes) / len(notes)
            print(f"{grup}: {len(notes)} alumnes, mitjana {mitjana:.2f}, {aprovats} aprovats")
        ```

        Sortida:

        ```text
        2nA: 6 alumnes, mitjana 6.75, 5 aprovats
        2nB: 6 alumnes, mitjana 6.83, 5 aprovats
        ```

        `setdefault(clau, [])` torna la llista del grup i, si encara no existeix, la crea buida.

### 7.7.3. Escriure CSV

Per escriure, `csv.writer` té el mètode `writerow()` (una fila) i `writerows()` (moltes files). També cal `newline=""`: sense aquest argument, a Windows apareixen línies en blanc entre les files.

```python
import csv

files = [["aula", "mesures"], ["A1", 15], ["A2", 15], ["Taller", 15]]
with open("resum.csv", "w", encoding="utf-8", newline="") as fitxer:
    escriptor = csv.writer(fitxer)
    escriptor.writerows(files)

with open("resum.csv", "r", encoding="utf-8") as fitxer:
    print(fitxer.read(), end="")
```

Sortida:

```text
aula,mesures
A1,15
A2,15
Taller,15
```

Amb diccionaris, `csv.DictWriter` necessita la llista de columnes (`fieldnames`) i escriu la capçalera amb `writeheader()`:

```python
import csv

alumnes = [
    {"nom": "Ferrer, Aina", "nota": 8.5},
    {"nom": "Mas, Biel", "nota": 6},
]
with open("llista.csv", "w", encoding="utf-8", newline="") as fitxer:
    escriptor = csv.DictWriter(fitxer, fieldnames=["nom", "nota"], delimiter=";")
    escriptor.writeheader()
    escriptor.writerows(alumnes)

with open("llista.csv", "r", encoding="utf-8") as fitxer:
    print(fitxer.read(), end="")
```

Sortida:

```text
nom;nota
Ferrer, Aina;8.5
Mas, Biel;6
```

Fixa't que `Ferrer, Aina` no duu cometes, tot i contenir una coma: amb el separador `;`, la coma no confon ningú.

!!! info "Quan posa cometes el mòdul `csv`"
    El mòdul només envolta un valor de cometes quan conté el **separador**, cometes o un salt de línia. Amb el separador `;`, `Ferrer, Aina` no en necessita. Si el separador fos la coma, sí que n'hi posaria. Ho comprovaràs a l'exercici 7.6.

!!! example "Exercici 7.6. Comes dins els valors"
    1. Torna a executar l'exemple anterior sense `delimiter=";"` i mira el fitxer que surt. Què ha canviat?
    2. Llegeix aquest fitxer amb `csv.reader` i també amb `linia.split(",")`. Quantes columnes surten a la primera fila de dades amb cada manera?

    ??? success "Solució"
        ```python
        import csv

        alumnes = [{"nom": "Ferrer, Aina", "nota": 8.5}, {"nom": "Mas, Biel", "nota": 6}]
        with open("llista.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.DictWriter(fitxer, fieldnames=["nom", "nota"])
            escriptor.writeheader()
            escriptor.writerows(alumnes)

        with open("llista.csv", "r", encoding="utf-8") as fitxer:
            text = fitxer.read()
        print(text, end="")

        with open("llista.csv", "r", encoding="utf-8", newline="") as fitxer:
            files = list(csv.reader(fitxer))
        print("Amb csv.reader:", files[1])
        print("Amb split:", text.split("\n")[1].split(","))
        ```

        Sortida:

        ```text
        nom,nota
        "Ferrer, Aina",8.5
        "Mas, Biel",6
        Amb csv.reader: ['Ferrer, Aina', '8.5']
        Amb split: ['"Ferrer', ' Aina"', '8.5']
        ```

        1. Ara el separador és la coma i els noms duen una coma dins, per això el mòdul els posa entre cometes.
        2. `csv.reader` entén les cometes i dona 2 columnes; `split(",")` talla per totes les comes i en dona 3, amb les cometes enganxades. Per això cal el mòdul `csv`.

## 7.8. El format JSON

Un CSV va bé per a taules, però no per a dades amb **estructura**: un article de l'inventari que té una llista de préstecs, i cada préstec té grup, data i unitats. Per a això es fa servir **JSON** (*JavaScript Object Notation*), el format en què les aplicacions web s'envien dades i en què es guarden moltes configuracions.

Així comença [`inventari.json`](fitxers/inventari.json):

```json
{
  "centre": "Taller de tecnologia",
  "actualitzat": "2027-04-01",
  "articles": [
    {
      "codi": "MB-01",
      "nom": "micro:bit V2",
      "categoria": "placa",
      "quantitat": 24,
      "ubicacio": "Armari 1",
      "prestecs": [
        {"grup": "4tA", "data": "2027-03-10", "unitats": 8},
        {"grup": "1rBatx", "data": "2027-03-22", "unitats": 10}
      ]
    }
  ]
}
```

Si saps Python, ja saps llegir JSON: s'assembla molt als diccionaris i les llistes. Les equivalències són:

| JSON | Python | Exemple JSON |
| --- | --- | --- |
| objecte `{ }` | `dict` | `{"codi": "MB-01"}` |
| array `[ ]` | `list` | `[8, 10]` |
| cadena | `str` | `"Armari 1"` (sempre amb cometes **dobles**) |
| nombre | `int` o `float` | `24`, `21.5` |
| `true`, `false` | `True`, `False` | `true` |
| `null` | `None` | `null` |

!!! warning "JSON no és Python"
    S'assemblen, però el JSON és més estricte: les cadenes i les claus van **sempre entre cometes dobles**, s'escriu `true`/`false`/`null` en minúscula, **no es pot deixar una coma després del darrer element** i no admet comentaris. Un sol error d'aquests fa que el fitxer no es pugui llegir.

### 7.8.1. Llegir i escriure JSON

El mòdul **`json`** té quatre funcions:

| Funció | Fa |
| --- | --- |
| `json.load(fitxer)` | Llegeix un fitxer JSON i torna l'objecte de Python |
| `json.dump(objecte, fitxer)` | Escriu l'objecte en un fitxer en format JSON |
| `json.loads(cadena)` | Com `load`, però des d'una cadena (*load string*) |
| `json.dumps(objecte)` | Com `dump`, però torna una cadena |

```python
import json

with open("inventari.json", "r", encoding="utf-8") as fitxer:
    inventari = json.load(fitxer)

print(type(inventari))
print(inventari["centre"], "·", len(inventari["articles"]), "articles")
primer = inventari["articles"][0]
print(primer["nom"], "→", primer["quantitat"], "unitats")
print("Primer préstec:", primer["prestecs"][0]["grup"])
```

Sortida:

```text
<class 'dict'>
Taller de tecnologia · 6 articles
micro:bit V2 → 24 unitats
Primer préstec: 4tA
```

Per arribar a una dada, es van encadenant claus (en els objectes) i posicions (en els arrays): `inventari["articles"][0]["prestecs"][0]["grup"]`. Abans d'escriure la cadena, mira el fitxer i fes el camí amb el dit.

Per escriure, `json.dump()` amb dos arguments molt recomanables: `indent=2`, perquè el fitxer quedi llegible, i `ensure_ascii=False`, perquè els accents es guardin tal qual i no com a codis `\u00e0`.

```python
import json

config = {"robot": "mBot2", "velocitat": 50, "sensors": ["ultrasons", "línia"], "actiu": True}

with open("config.json", "w", encoding="utf-8") as fitxer:
    json.dump(config, fitxer, indent=2, ensure_ascii=False)

print(json.dumps(config, ensure_ascii=False))
print(json.dumps(config))
```

Sortida:

```text
{"robot": "mBot2", "velocitat": 50, "sensors": ["ultrasons", "línia"], "actiu": true}
{"robot": "mBot2", "velocitat": 50, "sensors": ["ultrasons", "l\u00ednia"], "actiu": true}
```

Fixa't que `True` s'ha convertit en `true`, i que sense `ensure_ascii=False` la `í` s'ha guardat com a `\u00ed`.

!!! example "Exercici 7.7. Material disponible"
    Amb `inventari.json`, mostra per a cada article el codi, el nom, la quantitat total, les unitats que té en préstec (la suma de les `unitats` de tots els préstecs) i les disponibles.

    ??? success "Solució"
        ```python
        import json

        with open("inventari.json", "r", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        for article in inventari["articles"]:
            prestades = sum(p["unitats"] for p in article["prestecs"])
            disponibles = article["quantitat"] - prestades
            print(f"{article['codi']} {article['nom']:22} total {article['quantitat']:2}  "
                  f"prestades {prestades:2}  disponibles {disponibles:2}")
        ```

        Sortida:

        ```text
        MB-01 micro:bit V2           total 24  prestades 18  disponibles  6
        MB-02 mBot2                  total 10  prestades  6  disponibles  4
        SN-01 Sensor d'ultrasons     total 12  prestades  0  disponibles 12
        SN-02 Sensor de temperatura  total 15  prestades  5  disponibles 10
        AC-01 Servomotor             total  8  prestades  0  disponibles  8
        AC-02 Tira de LED            total  6  prestades  2  disponibles  4
        ```

        Dins una f-string amb cometes dobles, les claus s'escriuen amb cometes simples (`article['codi']`). Quan la llista de préstecs és buida, `sum()` torna 0.

!!! example "Exercici 7.8. Un préstec nou"
    El grup 4tB s'emporta 4 servomotors el 2027-04-06. Escriu un programa que llegeixi l'inventari, afegeixi el préstec a l'article `AC-01`, canviï la data `actualitzat` i guardi el resultat a `inventari_nou.json`. Comprova-ho tornant a llegir el fitxer nou.

    ??? success "Solució"
        ```python
        import json

        with open("inventari.json", "r", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        for article in inventari["articles"]:
            if article["codi"] == "AC-01":
                article["prestecs"].append({"grup": "4tB", "data": "2027-04-06", "unitats": 4})
        inventari["actualitzat"] = "2027-04-06"

        with open("inventari_nou.json", "w", encoding="utf-8") as fitxer:
            json.dump(inventari, fitxer, indent=2, ensure_ascii=False)

        with open("inventari_nou.json", "r", encoding="utf-8") as fitxer:
            comprovacio = json.load(fitxer)
        print(comprovacio["actualitzat"])
        print(comprovacio["articles"][4]["prestecs"])
        ```

        Sortida:

        ```text
        2027-04-06
        [{'grup': '4tB', 'data': '2027-04-06', 'unitats': 4}]
        ```

        El programa segueix el cicle de feina amb JSON: **llegir → modificar l'objecte de Python → escriure**. No es modifica el fitxer «per dins»: es torna a escriure sencer. S'ha guardat en un fitxer nou per no perdre l'original mentre proves.

!!! tip "Per anar més enfora: bases de dades de documents"
    Hi ha bases de dades que guarden directament documents com aquests, sense taules: són les **NoSQL documentals**, com MongoDB. Si acabes abans o t'interessa, l'[ampliació opcional de NoSQL](../materials/bd/nosql.md) parteix d'aquí: JSON amb Python, models NoSQL i consultes a MongoDB, amb 26 exercicis de repàs.

## 7.9. Convertir d'un format a l'altre

Molts programes reals no fan res més que això: llegeixen dades en un format, les transformen i les escriuen en un altre. Per exemple, passar les notes del CSV del full de càlcul a un JSON que pugui fer servir una pàgina web:

```python
import csv
import json

alumnes = []
with open("notes.csv", "r", encoding="utf-8", newline="") as fitxer:
    for fila in csv.DictReader(fitxer, delimiter=";"):
        alumnes.append({
            "nom": fila["nom"],
            "grup": fila["grup"],
            "notes": {
                "ptd": float(fila["ptd"].replace(",", ".")),
                "matematiques": float(fila["matematiques"].replace(",", ".")),
                "angles": float(fila["angles"].replace(",", ".")),
            },
        })

with open("notes.json", "w", encoding="utf-8") as fitxer:
    json.dump(alumnes, fitxer, indent=2, ensure_ascii=False)

print(len(alumnes), "alumnes convertits")
print(json.dumps(alumnes[0], ensure_ascii=False))
```

Sortida:

```text
12 alumnes convertits
{"nom": "Aina", "grup": "2nA", "notes": {"ptd": 8.5, "matematiques": 7.0, "angles": 9.0}}
```

En el camí s'han fet tres millores: les notes ja són nombres (no text amb coma), s'han agrupat dins un objecte `notes` i el fitxer final no depèn del separador. El camí invers, de JSON a CSV, obliga a **aplanar** l'estructura: cada fila d'un CSV només pot tenir valors simples, no llistes.

!!! example "Exercici 7.9. Els préstecs en una taula"
    Converteix els préstecs de `inventari.json` en un fitxer `prestecs.csv` amb una fila per préstec i les columnes `codi`, `article`, `grup`, `data` i `unitats`, ordenat per data.

    ??? success "Solució"
        ```python
        import csv
        import json

        with open("inventari.json", "r", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        files = []
        for article in inventari["articles"]:
            for prestec in article["prestecs"]:
                files.append({
                    "codi": article["codi"],
                    "article": article["nom"],
                    "grup": prestec["grup"],
                    "data": prestec["data"],
                    "unitats": prestec["unitats"],
                })
        files.sort(key=lambda fila: fila["data"])

        with open("prestecs.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.DictWriter(fitxer, fieldnames=["codi", "article", "grup", "data", "unitats"])
            escriptor.writeheader()
            escriptor.writerows(files)

        with open("prestecs.csv", "r", encoding="utf-8") as fitxer:
            print(fitxer.read(), end="")
        ```

        Sortida:

        ```text
        codi,article,grup,data,unitats
        MB-01,micro:bit V2,4tA,2027-03-10,8
        AC-02,Tira de LED,4tA,2027-03-10,2
        MB-02,mBot2,1rBatx,2027-03-15,6
        SN-02,Sensor de temperatura,4tB,2027-03-18,5
        MB-01,micro:bit V2,1rBatx,2027-03-22,10
        ```

        L'estructura niada (articles → préstecs) s'aplana amb **dos bucles niats**: cada préstec fa una fila i hi repeteix les dades del seu article. Les dates en format `AAAA-MM-DD` s'ordenen bé com a text, perquè l'any va primer. És el mateix que fa un `JOIN` a SQL (unitat 6).

## 7.10. Netejar dades

Les dades reals gairebé mai no arriben netes: hi ha cel·les buides, valors escrits de maneres diferents, files repetides, comes decimals on s'esperava un punt… Abans de calcular res, cal **detectar** i **decidir què fer** amb cada problema. Mira [`temperatures_brutes.csv`](fitxers/temperatures_brutes.csv):

```text
2027-04-05,11:00,A1,
2027-04-05,11:00,Taller,18.7
2027-04-05,11:00,Taller,18.7
2027-04-05,14:00,A2,error
2027-04-06,08:00,A2,"21,4"
2027-04-06,11:00, a1 ,20.8
```

| Problema | Exemple | Decisió raonable |
| --- | --- | --- |
| Valor buit | `A1,` | Descartar la fila i comptar-la |
| Valor que no és un nombre | `error` | Descartar la fila i comptar-la |
| Coma decimal | `"21,4"` | Corregir-la: `replace(",", ".")` |
| Espais i majúscules diferents | `" a1 "` | Normalitzar: `strip().upper()` |
| Fila repetida | Dues vegades la mateixa mesura | Quedar-se'n una |

Les decisions s'han d'**explicar** en l'informe: si es descarten files, el lector ha de saber quantes i per què. Una funció per a cada tasca deixa el programa més clar:

```python
import csv

def neteja_aula(text):
    aula = text.strip().upper()
    return "Taller" if aula == "TALLER" else aula

def a_nombre(text):
    """Torna el float del text, o None si no és un nombre."""
    try:
        return float(text.strip().replace(",", "."))
    except ValueError:
        return None

netes = []
vistes = set()
descartades = 0
repetides = 0
with open("temperatures_brutes.csv", "r", encoding="utf-8", newline="") as fitxer:
    for fila in csv.DictReader(fitxer):
        temperatura = a_nombre(fila["temperatura"])
        if temperatura is None:
            descartades += 1
            continue
        mesura = (fila["data"], fila["hora"], neteja_aula(fila["aula"]), temperatura)
        if mesura in vistes:
            repetides += 1
            continue
        vistes.add(mesura)
        netes.append(mesura)

print("Files netes:", len(netes))
print("Descartades:", descartades, "· Repetides:", repetides)
for mesura in netes[-6:]:
    print(mesura)
```

Sortida:

```text
Files netes: 13
Descartades: 2 · Repetides: 1
('2027-04-06', '08:00', 'A1', 17.9)
('2027-04-06', '08:00', 'A2', 21.4)
('2027-04-06', '08:00', 'Taller', 16.8)
('2027-04-06', '11:00', 'A1', 20.8)
('2027-04-06', '11:00', 'A2', 22.3)
('2027-04-06', '11:00', 'Taller', 18.7)
```

Les mesures es guarden com a **tuples** perquè són immutables i, per tant, es poden posar dins un conjunt (`set`) per detectar les repetides de manera ràpida.

!!! example "Exercici 7.10. Guarda les dades netes"
    Amplia el programa anterior perquè escrigui les files netes en un fitxer `temperatures_netes.csv`, amb la mateixa capçalera que l'original i la temperatura sempre amb un decimal i punt decimal. Comprova que el fitxer té 14 línies (capçalera + 13 files).

    ??? success "Solució"
        ```python
        import csv

        def neteja_aula(text):
            aula = text.strip().upper()
            return "Taller" if aula == "TALLER" else aula

        def a_nombre(text):
            try:
                return float(text.strip().replace(",", "."))
            except ValueError:
                return None

        netes = []
        vistes = set()
        with open("temperatures_brutes.csv", "r", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer):
                temperatura = a_nombre(fila["temperatura"])
                if temperatura is None:
                    continue
                mesura = (fila["data"], fila["hora"], neteja_aula(fila["aula"]), temperatura)
                if mesura not in vistes:
                    vistes.add(mesura)
                    netes.append(mesura)

        with open("temperatures_netes.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.writer(fitxer)
            escriptor.writerow(["data", "hora", "aula", "temperatura"])
            for data, hora, aula, temperatura in netes:
                escriptor.writerow([data, hora, aula, f"{temperatura:.1f}"])

        with open("temperatures_netes.csv", "r", encoding="utf-8") as fitxer:
            linies = fitxer.readlines()
        print(len(linies), "línies")
        print(linies[-2], end="")
        ```

        Sortida:

        ```text
        14 línies
        2027-04-06,11:00,A2,22.3
        ```

## 7.11. Altres formats que trobaràs

| Format | Extensió | Com és | A Python |
| --- | --- | --- | --- |
| **TSV** | `.tsv` | Com el CSV, però separat per tabuladors | `csv.reader(fitxer, delimiter="\t")` |
| **XML** | `.xml` | Etiquetes com l'HTML: `<article codi="MB-01">…</article>`. Més llarg que el JSON; encara molt present en documents oficials i formats d'oficina | Mòdul `xml.etree.ElementTree` |
| **YAML** | `.yml`, `.yaml` | Estructura amb sagnats, sense claus ni cometes. Molt usat en fitxers de configuració (aquesta web en té un: `mkdocs.yml`) | Llibreria externa `PyYAML` |
| **Excel** | `.xlsx` | Binari (és un paquet de fitxers XML comprimits) | Llibreries externes `openpyxl` o `pandas` |
| **SQLite** | `.db`, `.sqlite` | Una base de dades sencera dins un sol fitxer | Mòdul `sqlite3` ([unitat 8](u8-sql-avancat.md)) |

Com triar? **CSV** per a taules simples que s'han d'obrir amb un full de càlcul; **JSON** per a dades amb estructura i per intercanviar dades entre aplicacions; **una base de dades** quan hi ha moltes dades relacionades, moltes persones que hi accedeixen o cal consultar-les de maneres diferents.

!!! example "Exercici 7.11. Quin format?"
    Tria el format més adequat (text, CSV, JSON o base de dades) per a cada cas i justifica-ho en una línia:

    1. Les mesures d'un sensor de llum, una cada minut, que després vols fer en gràfica amb un full de càlcul.
    2. La configuració d'un joc: volum, idioma, controls i una llista de partides guardades amb el nivell i la puntuació de cada una.
    3. La gestió de préstecs de la biblioteca de l'institut, amb milers de llibres, alumnes i préstecs, que fan servir alhora tres persones.
    4. Un registre d'errors on cada línia és un missatge amb l'hora.

    ??? success "Solució"
        1. **CSV**: és una taula (hora, valor) i qualsevol full de càlcul l'obre i en fa la gràfica.
        2. **JSON**: té estructura niada (una llista de partides, cada una amb diversos camps) que un CSV no pot representar bé.
        3. **Base de dades**: moltes dades relacionades (llibres, alumnes, préstecs), accés simultani i consultes variades.
        4. **Text pla**: cada línia és independent i només s'hi afegeix al final (mode `"a"`); no cal cap estructura.

## 7.12. Repte

!!! example "Repte 7.1. L'informe de temperatures"
    La comissió de benestar de l'institut vol saber si les aules estan dins un rang de confort. Escriu un programa que llegeixi `temperatures.csv` i:

    1. Calculi, per a cada aula, la temperatura mínima, la màxima i la mitjana (amb un decimal).
    2. Compti, per a cada aula, quantes mesures queden **fora del rang 18-24 °C** (aquest rang és un criteri que fixam per a l'exercici, no una norma).
    3. Escrigui els resultats en un fitxer `informe.json` amb aquesta estructura:

        ```json
        {
          "font": "temperatures.csv",
          "rang": [18, 24],
          "aules": {
            "A1": {"mesures": 15, "minima": 17.3, "maxima": 22.0, "mitjana": 19.8, "fora_de_rang": 4}
          }
        }
        ```

    4. Mostri per pantalla una taula amb els resultats.

    Organitza el programa en funcions: una per llegir el CSV i tornar un diccionari aula → llista de temperatures, una per calcular el resum d'una llista i una per escriure el JSON. Els valors de l'A1 de l'apartat 3 et serveixen per comprovar el teu resultat.

    ??? success "Solució"
        ```python
        import csv
        import json

        MINIM, MAXIM = 18, 24

        def llegeix_temperatures(nom_fitxer):
            """Torna un diccionari aula -> llista de temperatures."""
            per_aula = {}
            with open(nom_fitxer, "r", encoding="utf-8", newline="") as fitxer:
                for fila in csv.DictReader(fitxer):
                    per_aula.setdefault(fila["aula"], []).append(float(fila["temperatura"]))
            return per_aula

        def resumeix(valors):
            fora = len([t for t in valors if t < MINIM or t > MAXIM])
            return {
                "mesures": len(valors),
                "minima": min(valors),
                "maxima": max(valors),
                "mitjana": round(sum(valors) / len(valors), 1),
                "fora_de_rang": fora,
            }

        def escriu_informe(nom_fitxer, resums):
            informe = {"font": "temperatures.csv", "rang": [MINIM, MAXIM], "aules": resums}
            with open(nom_fitxer, "w", encoding="utf-8") as fitxer:
                json.dump(informe, fitxer, indent=2, ensure_ascii=False)

        per_aula = llegeix_temperatures("temperatures.csv")
        resums = {aula: resumeix(valors) for aula, valors in per_aula.items()}
        escriu_informe("informe.json", resums)

        print(f"{'Aula':8}{'Mín.':>6}{'Màx.':>6}{'Mitj.':>7}{'Fora':>6}")
        for aula, r in resums.items():
            print(f"{aula:8}{r['minima']:6.1f}{r['maxima']:6.1f}{r['mitjana']:7.1f}{r['fora_de_rang']:6}")
        ```

        Sortida:

        ```text
        Aula      Mín.  Màx.  Mitj.  Fora
        A1        17.3  22.0   19.8     4
        A2        18.8  23.5   21.3     0
        Taller    15.2  20.9   18.3     5
        ```

        Cada funció fa una sola cosa i es pot provar per separat: `resumeix([17.0, 20.0, 25.0])` ha de tornar 2 mesures fora de rang. `round(x, 1)` arrodoneix el valor que es guarda al JSON; el format `:.1f` només canvia com es mostra.

## 7.13. Exercicis de repàs

Els exercicis estan ordenats de més fàcil (★) a més difícil (★★★). Al [banc d'exercicis de la unitat](u7-exercicis.md) en trobaràs molts més, ordenats per tipus.

!!! example "Repàs 7.1. ★ Modes d'obertura"
    Digues quin mode (`"r"`, `"w"`, `"a"` o `"x"`) faries servir en cada cas:

    1. Llegir la configuració d'un programa.
    2. Afegir una línia al registre d'errors cada vegada que n'hi ha un.
    3. Generar cada dia un informe nou que substitueix el del dia anterior.
    4. Crear un fitxer de resultats, però només si encara no n'hi ha cap, per no perdre els d'una altra prova.

    ??? success "Solució"
        1. `"r"`. 2. `"a"`: afegeix al final sense esborrar. 3. `"w"`: si existeix, l'esborra i el torna a escriure. 4. `"x"`: si el fitxer ja existeix, dona `FileExistsError` en lloc d'esborrar-lo.

!!! example "Repàs 7.2. ★ Què mostra?"
    Sense executar-lo, digues què mostra aquest programa. Després comprova-ho.

    ```python
    with open("prova.txt", "w", encoding="utf-8") as f:
        f.write("u")
        f.write("dos\n")
        f.write("tres")

    with open("prova.txt", "r", encoding="utf-8") as f:
        linies = f.readlines()
    print(len(linies))
    print(linies)
    ```

    ??? success "Solució"
        Sortida:

        ```text
        2
        ['udos\n', 'tres']
        ```

        `write()` no afegeix salts de línia: `"u"` i `"dos\n"` queden a la mateixa línia. La darrera línia no acaba amb `\n` perquè no n'hi hem posat.

!!! example "Repàs 7.3. ★ La línia que sobra"
    Aquest programa mostra les línies de `registre_robot.txt` separades per línies en blanc. Per què? Corregeix-lo de dues maneres diferents.

    ```py
    with open("registre_robot.txt", encoding="utf-8") as fitxer:
        for linia in fitxer:
            print(linia)
    ```

    ??? success "Solució"
        Cada `linia` ja acaba amb `\n` i `print()` n'hi afegeix un altre. Solucions: `print(linia.strip())` (o `linia.rstrip("\n")`) o bé `print(linia, end="")`.

!!! example "Repàs 7.4. ★ JSON vàlid?"
    Digues si cada text és JSON vàlid. Si no ho és, explica per què.

    1. `{"nom": "Aina", "nota": 8.5}`
    2. `{'nom': 'Aina'}`
    3. `{"actiu": True}`
    4. `[1, 2, 3,]`
    5. `{"notes": [7, 8], "tutor": null}`

    ??? success "Solució"
        ```python
        import json

        textos = ['{"nom": "Aina", "nota": 8.5}', "{'nom': 'Aina'}", '{"actiu": True}',
                  "[1, 2, 3,]", '{"notes": [7, 8], "tutor": null}']
        for numero, text in enumerate(textos, start=1):
            try:
                json.loads(text)
                print(numero, "vàlid")
            except json.JSONDecodeError:
                print(numero, "no vàlid")
        ```

        Sortida:

        ```text
        1 vàlid
        2 no vàlid
        3 no vàlid
        4 no vàlid
        5 vàlid
        ```

        2: les cometes han de ser dobles. 3: en JSON s'escriu `true`, en minúscula. 4: no hi pot haver coma després del darrer element. `json.JSONDecodeError` és l'excepció que dona `json.loads()` quan el text no és JSON vàlid.

!!! example "Repàs 7.5. ★ D'un tipus a l'altre"
    Quin tipus de Python obtens en llegir amb `json.loads()` cadascun d'aquests valors JSON? `"24"`, `24`, `24.0`, `[24]`, `{"n": 24}`, `null`, `false`.

    ??? success "Solució"
        ```python
        import json

        for text in ['"24"', "24", "24.0", "[24]", '{"n": 24}', "null", "false"]:
            print(f"{text:10} → {type(json.loads(text)).__name__}")
        ```

        Sortida:

        ```text
        "24"       → str
        24         → int
        24.0       → float
        [24]       → list
        {"n": 24}  → dict
        null       → NoneType
        false      → bool
        ```

!!! example "Repàs 7.6. ★★ Comptar paraules"
    Escriu un programa que compti quantes línies, paraules i caràcters té un fitxer de text, com l'ordre `wc` de Linux. Prova'l amb `registre_robot.txt`.

    ??? success "Solució"
        ```python
        linies = paraules = caracters = 0
        with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
            for linia in fitxer:
                linies += 1
                paraules += len(linia.split())
                caracters += len(linia)

        print(linies, paraules, caracters)
        ```

        Sortida:

        ```text
        16 56 265
        ```

        `len(linia)` compta també el `\n` de cada línia. `wc` compta bytes, no caràcters: com que `ç` i `à` ocupen 2 bytes en UTF-8, el seu resultat seria una mica més gran.

!!! example "Repàs 7.7. ★★ La millor nota de cada alumne"
    Amb `notes.csv`, mostra per a cada alumne la matèria on té la nota més alta i quina és.

    ??? success "Solució"
        ```python
        import csv

        materies = ["ptd", "matematiques", "angles"]
        with open("notes.csv", "r", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer, delimiter=";"):
                notes = {m: float(fila[m].replace(",", ".")) for m in materies}
                millor = max(notes, key=notes.get)
                print(f"{fila['nom']:7} {millor:13} {notes[millor]}")
        ```

        Sortida:

        ```text
        Aina    angles        9.0
        Biel    angles        7.5
        Carla   ptd           9.5
        Dani    matematiques  6.0
        Elena   matematiques  9.0
        Ferran  angles        6.0
        Gemma   ptd           10.0
        Hug     matematiques  5.0
        Irene   angles        8.0
        Joan    matematiques  7.0
        Laia    matematiques  8.5
        Marc    angles        6.5
        ```

        `max(notes, key=notes.get)` torna la **clau** amb el valor més alt. Si hi ha un empat, torna la primera de les empatades.

!!! example "Repàs 7.8. ★★ Els préstecs d'un grup"
    Escriu una funció `prestecs_de_grup(inventari, grup)` que rebi l'inventari ja llegit i el nom d'un grup, i torni una llista de tuples `(nom de l'article, unitats)` amb tot el que té en préstec aquest grup. Prova-la amb `4tA`, `1rBatx` i `2nA`.

    ??? success "Solució"
        ```python
        import json

        def prestecs_de_grup(inventari, grup):
            resultat = []
            for article in inventari["articles"]:
                for prestec in article["prestecs"]:
                    if prestec["grup"] == grup:
                        resultat.append((article["nom"], prestec["unitats"]))
            return resultat

        with open("inventari.json", "r", encoding="utf-8") as fitxer:
            inventari = json.load(fitxer)

        for grup in ["4tA", "1rBatx", "2nA"]:
            print(grup, prestecs_de_grup(inventari, grup))
        ```

        Sortida:

        ```text
        4tA [('micro:bit V2', 8), ('Tira de LED', 2)]
        1rBatx [('micro:bit V2', 10), ('mBot2', 6)]
        2nA []
        ```

!!! example "Repàs 7.9. ★★ Troba els errors"
    Aquest programa vol escriure la llista `mesures` en un CSV, però té quatre errors. Troba'ls i corregeix-los.

    ```py
    import csv

    mesures = [["A1", 19.5], ["A2", 21.0]]
    with open("mesures.csv", "r", encoding="utf-8") as fitxer:
        escriptor = csv.writer(fitxer)
        escriptor.writerow("aula", "temperatura")
        escriptor.writerow(mesures)
    ```

    ??? success "Solució"
        1. El mode ha de ser `"w"`, no `"r"`: en lectura no s'hi pot escriure (i, si el fitxer no existeix, dona `FileNotFoundError`).
        2. Falta `newline=""` en obrir-lo (a Windows sortirien línies en blanc entre les files).
        3. `writerow()` rep **una llista**: `writerow(["aula", "temperatura"])`.
        4. Per escriure moltes files, `writerows(mesures)`; amb `writerow(mesures)` escriuria una sola fila amb dues cel·les que contenen les llistes.

        ```python
        import csv

        mesures = [["A1", 19.5], ["A2", 21.0]]
        with open("mesures.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.writer(fitxer)
            escriptor.writerow(["aula", "temperatura"])
            escriptor.writerows(mesures)

        with open("mesures.csv", encoding="utf-8") as fitxer:
            print(fitxer.read(), end="")
        ```

        Sortida:

        ```text
        aula,temperatura
        A1,19.5
        A2,21.0
        ```

!!! example "Repàs 7.10. ★★ Una agenda que recorda"
    Fes un programa de llista de tasques que guardi les tasques a `tasques.json` (una llista de cadenes). En començar, carrega la llista si el fitxer existeix i, si no, comença amb una llista buida. Després demana una tasca nova, l'afegeix, la guarda i mostra totes les tasques numerades.

    ??? success "Solució"
        ```python
        import json

        NOM = "tasques.json"

        def carrega():
            try:
                with open(NOM, "r", encoding="utf-8") as fitxer:
                    return json.load(fitxer)
            except FileNotFoundError:
                return []

        def guarda(tasques):
            with open(NOM, "w", encoding="utf-8") as fitxer:
                json.dump(tasques, fitxer, indent=2, ensure_ascii=False)

        tasques = carrega()
        tasques.append(input("Tasca nova: "))
        guarda(tasques)
        for numero, tasca in enumerate(tasques, start=1):
            print(f"{numero}. {tasca}")
        ```

        Entrada:

        ```text
        Repassar els JOIN
        ```

        Sortida:

        ```text
        Tasca nova: 1. Repassar els JOIN
        ```

        Cada vegada que l'executes, la llista creix: les dades **persisteixen** entre execucions. És el mateix patró (carregar en començar, guardar després de cada canvi) que fan servir molts programes reals.

!!! example "Repàs 7.11. ★★★ Del registre del robot a JSON"
    Converteix `registre_robot.txt` en un fitxer `trams.json` que agrupi les mesures consecutives amb la mateixa acció en **trams**. Cada tram ha de tenir l'acció, el temps d'inici, el temps final i la distància mínima del tram. Per exemple, les quatre primeres línies (`avança`) formen el primer tram.

    ??? success "Solució"
        ```python
        import json

        trams = []
        with open("registre_robot.txt", "r", encoding="utf-8") as fitxer:
            for linia in fitxer:
                linia = linia.strip()
                if linia == "" or linia.startswith("#"):
                    continue
                temps, accio, distancia = linia.split()
                temps, distancia = float(temps), int(distancia)
                if trams and trams[-1]["accio"] == accio:
                    tram = trams[-1]
                    tram["fi"] = temps
                    tram["distancia_minima"] = min(tram["distancia_minima"], distancia)
                else:
                    trams.append({"accio": accio, "inici": temps, "fi": temps, "distancia_minima": distancia})

        with open("trams.json", "w", encoding="utf-8") as fitxer:
            json.dump(trams, fitxer, indent=2, ensure_ascii=False)

        for tram in trams:
            print(tram)
        ```

        Sortida:

        ```text
        {'accio': 'avança', 'inici': 0.0, 'fi': 1.5, 'distancia_minima': 31}
        {'accio': 'gira', 'inici': 2.0, 'fi': 2.5, 'distancia_minima': 18}
        {'accio': 'avança', 'inici': 3.0, 'fi': 4.0, 'distancia_minima': 27}
        {'accio': 'gira', 'inici': 4.5, 'fi': 5.0, 'distancia_minima': 9}
        {'accio': 'enrere', 'inici': 5.5, 'fi': 5.5, 'distancia_minima': 9}
        {'accio': 'gira', 'inici': 6.0, 'fi': 6.0, 'distancia_minima': 30}
        {'accio': 'avança', 'inici': 6.5, 'fi': 6.5, 'distancia_minima': 75}
        {'accio': 'atura', 'inici': 7.0, 'fi': 7.0, 'distancia_minima': 75}
        ```

        La clau és comparar cada mesura amb el **darrer tram** (`trams[-1]`): si l'acció és la mateixa, s'allarga el tram; si no, se'n comença un de nou. La condició `trams and ...` evita l'error de la primera volta, quan la llista encara és buida.

!!! example "Repàs 7.12. ★★★ Fusionar dos fitxers"
    Tens les notes de PTD a `notes.csv` i, a part, les faltes d'assistència en un JSON (escriu-lo tu amb aquestes dades): `{"Aina": 2, "Biel": 7, "Dani": 12, "Hug": 9, "Marc": 1}`. Els alumnes que no hi surten no tenen cap falta. Escriu un CSV `seguiment.csv` amb les columnes `nom`, `grup`, `ptd` i `faltes`, i marca amb una columna `avis` (`si` o `no`) els que tenen la nota de PTD per davall de 5 **o** més de 8 faltes. Mostra quants avisos hi ha.

    ??? success "Solució"
        ```python
        import csv
        import json

        with open("faltes.json", "w", encoding="utf-8") as fitxer:
            json.dump({"Aina": 2, "Biel": 7, "Dani": 12, "Hug": 9, "Marc": 1}, fitxer)

        with open("faltes.json", "r", encoding="utf-8") as fitxer:
            faltes = json.load(fitxer)

        files = []
        with open("notes.csv", "r", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer, delimiter=";"):
                ptd = float(fila["ptd"].replace(",", "."))
                n_faltes = faltes.get(fila["nom"], 0)
                avis = "si" if ptd < 5 or n_faltes > 8 else "no"
                files.append({"nom": fila["nom"], "grup": fila["grup"], "ptd": ptd,
                              "faltes": n_faltes, "avis": avis})

        with open("seguiment.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.DictWriter(fitxer, fieldnames=["nom", "grup", "ptd", "faltes", "avis"])
            escriptor.writeheader()
            escriptor.writerows(files)

        avisos = [f["nom"] for f in files if f["avis"] == "si"]
        print(len(avisos), "avisos:", ", ".join(avisos))
        ```

        Sortida:

        ```text
        2 avisos: Dani, Hug
        ```

        `faltes.get(nom, 0)` resol el cas dels alumnes que no surten al JSON. És la mateixa idea que un `LEFT JOIN` amb `IFNULL(faltes, 0)` a SQL.

---

!!! quote "Fonts"
    Unitat de material propi. Les explicacions dels mòduls `csv`, `json` i `pathlib` i de la funció `open()` segueixen la documentació oficial de Python: [«Lectura i escriptura de fitxers»](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files) del tutorial, i les pàgines dels mòduls [`csv`](https://docs.python.org/3/library/csv.html), [`json`](https://docs.python.org/3/library/json.html) i [`pathlib`](https://docs.python.org/3/library/pathlib.html) (documentació de la Python Software Foundation, [llicència PSF](https://docs.python.org/3/license.html)). Totes les dades dels fitxers d'exemple (`registre_robot.txt`, `temperatures.csv`, `temperatures_brutes.csv`, `notes.csv` i `inventari.json`) són inventades. El rang de confort del repte és un criteri de l'exercici, no una norma. Totes les solucions s'han executat amb Python 3.13 i les sortides que s'hi mostren són les obtingudes.
