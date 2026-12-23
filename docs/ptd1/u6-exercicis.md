# Unitat 6. Banc d'exercicis de cadenes

Aquest banc completa els exercicis de la [unitat 6](u6-cadenes.md) amb 32 exercicis més, ordenats per tipus i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una idea de la unitat (un índex, una llesca, un mètode). |
| ★★ | Mitjà | Combinar un recorregut amb condicions, comptadors o mètodes. |
| ★★★ | Repte | Pensar l'algorisme abans d'escriure'l: casos especials, dues cadenes alhora, construir el resultat lletra a lletra. |

Els exercicis de l'apartat B6.1 es fan **sense ordinador**: són els que més s'assemblen a la part teòrica de l'examen. Els de l'apartat B6.6 es fan amb la **micro:bit** (o el seu simulador). Tots els programes es poden fer amb el que s'ha vist fins a la unitat 6: no cal escriure funcions pròpies (unitat 10).

!!! tip "Com treure'n profit"
    Abans d'escriure un programa que recorre una cadena, decideix què necessites: **només els caràcters** (`for c in text`) o **també la posició** (`for i in range(len(text))`). I recorda que una cadena no es pot modificar: el resultat es construeix en una cadena nova, que comença buida (`resultat = ""`) i s'allarga amb `+=`.

## B6.1. Llegeix i preveu (sense ordinador)

!!! example "B6.1 ★ Índexs i llesques"
    Amb `s = "Tramuntana"`, escriu el resultat de cada expressió sense executar-la.

    `s[1]` · `s[-2]` · `s[3:7]` · `s[:4]` · `s[6:]` · `s[-4:]` · `s[1::3]` · `s[::-2]` · `len(s)`

    ??? success "Solució"
        | Expressió | Resultat |
        | --- | --- |
        | `s[1]` | `'r'` |
        | `s[-2]` | `'n'` |
        | `s[3:7]` | `'munt'` |
        | `s[:4]` | `'Tram'` |
        | `s[6:]` | `'tana'` |
        | `s[-4:]` | `'tana'` |
        | `s[1::3]` | `'rua'` |
        | `s[::-2]` | `'aanmr'` |
        | `len(s)` | `10` |

        `s[1::3]` agafa les posicions 1, 4 i 7; `s[::-2]` comença pel final i salta d'un en un. `s[6:]` i `s[-4:]` donen el mateix perquè la cadena té 10 caràcters: la posició 6 és la mateixa que la -4.

!!! example "B6.2 ★ Escriu la llesca"
    Amb `d = "2027-01-15"`, escriu la llesca que obté cada tros.

    1. L'any (`"2027"`)
    2. El mes (`"01"`)
    3. El dia (`"15"`), de dues maneres diferents
    4. L'any sense el segle (`"27"`)

    ??? success "Solució"
        1. `d[0:4]` o `d[:4]`
        2. `d[5:7]`
        3. `d[8:10]`, `d[8:]` o `d[-2:]`
        4. `d[2:4]`

        Recorda que la llesca `[inici:final]` **no inclou** la posició final: `d[5:7]` agafa les posicions 5 i 6.

!!! example "B6.3 ★ Vertader o fals"
    Digues si cada afirmació és vertadera o falsa i explica per què.

    1. `len("Hola\n")` val 6.
    2. Després de `nom = "aina"` i `nom.upper()`, la variable `nom` val `"AINA"`.
    3. `"Pal" in "Palma"` val `True`.
    4. `"palma".find("P")` val 0.
    5. `"3" + "4"` val `"34"`.
    6. `"ha" * 3` val `"hahaha"`.

    ??? success "Solució"
        1. **Fals**: val 5. `\n` s'escriu amb dos símbols, però és **un sol caràcter** (el salt de línia).
        2. **Fals**: els mètodes no modifiquen la cadena, en retornen una de nova. Caldria `nom = nom.upper()`.
        3. **Vertader**: `in` també cerca trossos de text, no només un caràcter.
        4. **Fals**: val -1. Python distingeix majúscules i minúscules, i a `"palma"` no hi ha cap `P` majúscula.
        5. **Vertader**: amb cadenes, `+` **uneix** (concatena), no suma.
        6. **Vertader**: `*` repeteix la cadena.

!!! example "B6.4 ★★ Taula de traça"
    Completa la taula de traça i escriu què mostra el programa.

    ```python
    text = "a1b22c"
    xifres = 0
    resultat = ""
    for c in text:
        if c.isdigit():
            xifres += 1
        else:
            resultat = c + resultat
    print(xifres, resultat)
    ```

    | `c` | `xifres` | `resultat` |
    | --- | --- | --- |
    | | | |

    ??? success "Solució"
        | `c` | `xifres` | `resultat` |
        | --- | --- | --- |
        | `a` | 0 | `"a"` |
        | `1` | 1 | `"a"` |
        | `b` | 1 | `"ba"` |
        | `2` | 2 | `"ba"` |
        | `2` | 3 | `"ba"` |
        | `c` | 3 | `"cba"` |

        Mostra `3 cba`. Fixa't que `resultat = c + resultat` posa cada lletra **davant**: per això les lletres surten girades. Amb `resultat = resultat + c` sortiria `abc`.

!!! example "B6.5 ★★ Mètodes encadenats"
    Escriu el resultat de cada expressió. Els mètodes s'apliquen d'esquerra a dreta.

    1. `"  Bon dia  ".strip().lower().replace(" ", "_")`
    2. `"sa pobla".title().replace(" ", "")`
    3. `"a-b-c-d".split("-")[2]`
    4. `" ".join("1 2 3".split())`
    5. `"Inca".upper().count("A")`
    6. `"banana".replace("a", "o", 1)`

    ??? success "Solució"
        1. `"bon_dia"`
        2. `"SaPobla"`
        3. `"c"`: `split` dona `["a", "b", "c", "d"]` i la posició 2 és `"c"`.
        4. `"1 2 3"`: es parteix pels espais i es torna a unir amb un espai.
        5. `1`: primer passa a `"INCA"`, que té una `A`.
        6. `"bonana"`: el tercer valor de `replace` diu **quantes** substitucions s'han de fer, començant per l'esquerra. La unitat no ho explica: és una ampliació.

!!! example "B6.6 ★★ Compara cadenes"
    Python compara les cadenes caràcter a caràcter, segons el codi de cada caràcter (el que retorna `ord()`, unitat 3). Les majúscules tenen codis més petits que les minúscules, i les xifres, més petits que les lletres. Sabent això, digues si cada comparació és `True` o `False`.

    1. `"casa" == "Casa"`
    2. `"abeta" < "abella"`
    3. `"Zebra" < "abella"`
    4. `"10" < "9"`
    5. `"sol" < "sola"`

    ??? success "Solució"
        1. `False`: la `c` i la `C` són caràcters diferents.
        2. `False`: les dues comencen per `abe`; després es compara `t` amb `l`, i la `t` va més enrere a l'alfabet.
        3. `True`: `ord("Z")` és 90 i `ord("a")` és 97. Per això, per ordenar paraules «com al diccionari», convé passar-les abans a minúscules.
        4. `True`: no es comparen com a nombres, sinó com a text: `"1"` va abans que `"9"`. És un error freqüent quan es llegeixen nombres amb `input()` i no es converteixen.
        5. `True`: si una cadena és el principi de l'altra, la més curta va primer.

!!! example "B6.7 ★★ Caça d'errors"
    Cada programa té un error. Digues quin és (si Python dona un missatge d'error, quin tipus d'error és) i corregeix-lo.

    ```python
    # A: hauria de mostrar la darrera lletra
    paraula = "Felanitx"
    print(paraula[len(paraula)])

    # B: hauria de mostrar "Tens 16 anys"
    edat = 16
    print("Tens " + edat + " anys")

    # C: hauria de mostrar el nom en majúscules
    nom = "biel"
    print(nom.upper)

    # D: hauria de comptar les "a" de la frase
    frase = "La mar estava calma"
    comptador = 0
    for c in frase:
        if c == "a":
            comptador += 1
        print(comptador)
    ```

    ??? success "Solució"
        - **A**: `IndexError`. La darrera posició és `len(paraula) - 1`. Correcció: `paraula[len(paraula) - 1]` o, millor, `paraula[-1]`.
        - **B**: `TypeError`: no es pot unir una cadena amb un enter. Correcció: `"Tens " + str(edat) + " anys"` o `f"Tens {edat} anys"`.
        - **C**: no dona error, però mostra una cosa semblant a `<built-in method upper of str object at …>`, perquè falten els parèntesis i no s'executa el mètode. Correcció: `nom.upper()`.
        - **D**: no dona error, però mostra el comptador a **cada volta** (19 línies) en lloc de mostrar-lo un cop. El `print` ha d'anar fora del bucle, sense sagnat. A més, no compta la `L` majúscula, però aquí no importa perquè només es demanen les `a`. El resultat correcte és `6`.

## B6.2. Recórrer una cadena

!!! example "B6.8 ★ Quants d'espais?"
    Demana una frase i mostra quants d'espais té. Fes-ho primer amb un bucle i un comptador, i comprova-ho després amb `count()`.

    ??? success "Solució"
        ```python
        frase = input("Escriu una frase: ")
        espais = 0
        for c in frase:
            if c == " ":
                espais += 1
        print("Espais:", espais)
        print("Amb count():", frase.count(" "))
        ```

        Amb la frase `Avui fa bon dia` mostra `3` les dues vegades.

!!! example "B6.9 ★ Lletra a lletra"
    Demana una paraula i mostra cada lletra en una línia, amb la seva posició, així (per a `sol`):

    ```text
    0 -> s
    1 -> o
    2 -> l
    ```

    ??? success "Solució"
        ```python
        paraula = input("Paraula: ")
        for i in range(len(paraula)):
            print(i, "->", paraula[i])
        ```

        Com que necessitam la posició, recorrem els índexs amb `range(len(...))`.

!!! example "B6.10 ★ Una sí, una no"
    Demana una paraula i mostra només els caràcters de les posicions parelles (0, 2, 4…). Fes-ho de dues maneres: amb un bucle i amb una llesca.

    ??? success "Solució"
        ```python
        paraula = input("Paraula: ")

        # Amb un bucle
        resultat = ""
        for i in range(0, len(paraula), 2):
            resultat += paraula[i]
        print(resultat)

        # Amb una llesca
        print(paraula[::2])
        ```

        Amb `Valldemossa` totes dues mostren `Vldmsa`.

!!! example "B6.11 ★★ Les inicials"
    Demana un nom complet i mostra'n les inicials en majúscula, cadascuna seguida d'un punt. Per a `joana maria pons` ha de mostrar `J. M. P.`

    ??? success "Solució"
        ```python
        nom = input("Nom complet: ")
        inicials = ""
        for paraula in nom.split():
            inicials += paraula[0].upper() + ". "
        print(inicials.strip())
        ```

        `split()` sense res entre parèntesis parteix pels espais i, a més, no deixa trossos buits encara que hi hagi dos espais seguits. El `strip()` final elimina l'espai que sobra al final.

!!! example "B6.12 ★★ Quantes de diferències?"
    Demana dues paraules. Si no tenen la mateixa longitud, mostra un missatge d'error. Si en tenen, compta en quantes posicions tenen una lletra diferent. Per exemple, `carro` i `corre` es diferencien en 2 posicions.

    ??? success "Solució"
        ```python
        a = input("Primera paraula: ")
        b = input("Segona paraula: ")
        if len(a) != len(b):
            print("Les paraules han de tenir la mateixa longitud")
        else:
            diferencies = 0
            for i in range(len(a)):
                if a[i] != b[i]:
                    diferencies += 1
            print("Diferències:", diferencies)
        ```

        Aquí no es pot fer `for c in a`, perquè cal mirar **la mateixa posició** a les dues paraules. Aquest recompte té nom: és la **distància de Hamming**, que es fa servir per detectar errors en la transmissió de dades.

!!! example "B6.13 ★★ La primera que es repeteix"
    Demana una paraula i mostra la primera lletra que apareix per segona vegada. Si no se'n repeteix cap, digues-ho. Per a `programa` ha de mostrar `r` (la segona `r` arriba abans que la segona `a`).

    ??? success "Solució"
        ```python
        paraula = input("Paraula: ")
        vistes = ""
        repetida = ""
        for c in paraula:
            if c in vistes:
                repetida = c
                break
            vistes += c

        if repetida == "":
            print("No es repeteix cap lletra")
        else:
            print("La primera que es repeteix és:", repetida)
        ```

        La cadena `vistes` guarda les lletres que ja han sortit. En trobar-ne una que ja hi era, s'atura el bucle amb `break` (unitat 5). Amb `lluna` mostra `l`; amb `sol`, que no se'n repeteix cap.

!!! example "B6.14 ★★ Comptar paraules llargues"
    Demana una frase i mostra quantes paraules tenen **més de 4 lletres** i quina és la mitjana de lletres per paraula (amb un decimal). No comptis els signes de puntuació: elimina abans les comes i els punts amb `replace()`.

    ??? success "Solució"
        ```python
        frase = input("Frase: ")
        frase = frase.replace(",", "").replace(".", "")
        paraules = frase.split()

        llargues = 0
        total_lletres = 0
        for p in paraules:
            total_lletres += len(p)
            if len(p) > 4:
                llargues += 1

        print("Paraules de més de 4 lletres:", llargues)
        if len(paraules) > 0:
            print(f"Mitjana de lletres: {total_lletres / len(paraules):.1f}")
        ```

        Amb `Avui, a Sóller, plou molt.` mostra 1 paraula llarga (només `Sóller`: `Avui`, `plou` i `molt` en tenen exactament 4, i «més de 4» no les inclou) i una mitjana de 3.8 lletres (19 lletres entre 5 paraules). El `if` final evita dividir per zero si l'usuari no escriu res.

## B6.3. Mètodes i validació de dades

!!! example "B6.15 ★ Un nom ben escrit"
    Els usuaris escriuen els noms de qualsevol manera: `"  mARIA  "`, `"JAUME"`, `"pep "`. Demana un nom i mostra'l sense espais als extrems, amb la primera lletra en majúscula i la resta en minúscula.

    ??? success "Solució"
        ```python
        nom = input("Nom: ")
        nom = nom.strip().capitalize()
        print(nom)
        ```

        `capitalize()` ja posa la resta en minúscula. Per a noms de dues paraules (`"joan pere"`) seria millor `title()`, que posa en majúscula la primera lletra de cada paraula.

!!! example "B6.16 ★ Codi postal de les Balears"
    Els codis postals de les Illes Balears tenen 5 xifres i comencen per `07`. Demana un codi postal i digues si pot ser de les Balears.

    ??? success "Solució"
        ```python
        cp = input("Codi postal: ").strip()
        if len(cp) == 5 and cp.isdigit() and cp.startswith("07"):
            print("Pot ser un codi postal de les Balears")
        else:
            print("No és un codi postal de les Balears")
        ```

        Les tres condicions són necessàries: `"07a12"` comença per `07` però no és tot xifres, i `"0712"` és tot xifres però només en té 4. El programa no comprova si el codi **existeix** de veres, només si té el format correcte.

!!! example "B6.17 ★★ Canviar el format d'una data"
    Demana una data en el format `dd/mm/aaaa` (per exemple, `15/01/2027`) i mostra-la en el format `aaaa-mm-dd` (`2027-01-15`), que és el que fan servir les bases de dades. Fes servir `split()`.

    ??? success "Solució"
        ```python
        data = input("Data (dd/mm/aaaa): ")
        trossos = data.split("/")
        if len(trossos) == 3:
            dia = trossos[0]
            mes = trossos[1]
            any_ = trossos[2]
            print(f"{any_}-{mes}-{dia}")
        else:
            print("El format no és correcte")
        ```

        La variable no es pot dir `any` sense el guió baix perquè ja és el nom d'una funció de Python; és millor no fer-lo servir com a nom de variable. Aquesta solució no comprova si el dia i el mes tenen sentit (`45/13/2027` també passaria): això es pot afegir amb `isdigit()` i `int()`.

!!! example "B6.18 ★★ Quantes vegades surt una paraula?"
    Demana un text i una paraula, i mostra quantes vegades apareix la paraula dins el text, **sense distingir majúscules i minúscules** i comptant només paraules senceres. A `"El sol i el solet. El sol!"`, la paraula `sol` apareix 2 vegades (`solet` no compta).

    ??? success "Solució"
        ```python
        text = input("Text: ").lower()
        cercada = input("Paraula: ").lower()

        for signe in ".,;:!?":
            text = text.replace(signe, " ")

        vegades = 0
        for p in text.split():
            if p == cercada:
                vegades += 1
        print("Apareix", vegades, "vegades")
        ```

        Per què no basta `text.count("sol")`? Perquè `count` cerca trossos de text i trobaria també el `sol` de `solet`: retornaria 3. Per això es parteix el text en paraules i es comparen senceres. El bucle sobre `".,;:!?"` substitueix cada signe per un espai.

!!! example "B6.19 ★★ Treure els accents"
    Demana un text i mostra'l sense accents ni dièresis: `"Què passarà amb l'ordinador d'en Raül?"` → `"Que passara amb l'ordinador d'en Raul?"`. Fes servir dues cadenes paral·leles:

    ```python
    amb = "àèéíïòóúüÀÈÉÍÏÒÓÚÜ"
    sense = "aeeiioouuAEEIIOOUU"
    ```

    El caràcter de la posició `i` d'`amb` es converteix en el de la mateixa posició de `sense`.

    ??? success "Solució"
        ```python
        amb = "àèéíïòóúüÀÈÉÍÏÒÓÚÜ"
        sense = "aeeiioouuAEEIIOOUU"

        text = input("Text: ")
        resultat = ""
        for c in text:
            if c in amb:
                resultat += sense[amb.find(c)]
            else:
                resultat += c
        print(resultat)
        ```

        `amb.find(c)` diu a quina posició d'`amb` és el caràcter, i amb aquesta posició s'agafa el caràcter corresponent de `sense`. Les dues cadenes han de tenir exactament la mateixa longitud (aquí, 18). Aquest procés es fa servir, per exemple, per generar noms d'usuari o adreces web a partir de noms amb accents.

!!! example "B6.20 ★★ Codi de taquilla"
    En un institut inventat, els codis de les taquilles tenen aquest format: una lletra de la `A` a la `D` en majúscula, un guió i tres xifres. Per exemple, `B-027`. Demana un codi i digues si és vàlid. Si no ho és, explica el **primer** motiu pel qual no ho és.

    ??? success "Solució"
        ```python
        codi = input("Codi de taquilla: ")
        if len(codi) != 5:
            print("No és vàlid: ha de tenir 5 caràcters")
        elif codi[0] not in "ABCD":
            print("No és vàlid: ha de començar per A, B, C o D")
        elif codi[1] != "-":
            print("No és vàlid: el segon caràcter ha de ser un guió")
        elif not codi[2:].isdigit():
            print("No és vàlid: ha d'acabar amb tres xifres")
        else:
            print("Codi vàlid")
        ```

        L'ordre de les comprovacions importa: primer es mira la longitud, perquè si el codi fos buit, `codi[0]` donaria `IndexError`. Compte: `"" in "ABCD"` val `True` (la cadena buida és dins qualsevol cadena), un altre motiu per comprovar la longitud abans.

!!! example "B6.21 ★★★ Una adreça web ben feta"
    Per publicar una notícia a la web del centre, el títol s'ha de convertir en un tros d'adreça (en anglès, *slug*): tot en minúscules, sense accents, amb guions en lloc d'espais i sense cap altre caràcter que no sigui una lletra de la `a` a la `z`, una xifra o un guió. Per exemple:

    `"Visita a l'Observatori de Costitx!"` → `"visita-a-lobservatori-de-costitx"`

    Pista: combina B6.19 amb un recorregut que només deixi passar els caràcters permesos. Compte amb els espais seguits, que no han de produir dos guions.

    ??? success "Solució"
        ```python
        amb = "àèéíïòóúüç"
        sense = "aeeiioouuc"
        permesos = "abcdefghijklmnopqrstuvwxyz0123456789"

        titol = input("Títol: ").lower()
        slug = ""
        for c in titol:
            if c in amb:
                c = sense[amb.find(c)]
            if c in permesos:
                slug += c
            elif c == " " and slug != "" and slug[-1] != "-":
                slug += "-"

        if slug.endswith("-"):
            slug = slug[:-1]
        print(slug)
        ```

        Un espai només es converteix en guió si el resultat no és buit i el darrer caràcter no és ja un guió: així s'eviten els guions al principi i els guions dobles. L'apòstrof i el signe d'exclamació no són a `permesos`, i desapareixen. Com que el text ja és en minúscules, aquí només calen les vocals minúscules. Amb `"  Festa de   Sant Antoni 2027  "` el resultat és `festa-de-sant-antoni-2027`.

## B6.4. Construir cadenes noves

!!! example "B6.22 ★ Un títol subratllat"
    Demana un títol i mostra'l subratllat amb signes `=` de la mateixa longitud, amb una línia en blanc a sota:

    ```text
    Resultats
    =========

    ```

    ??? success "Solució"
        ```python
        titol = input("Títol: ")
        print(titol)
        print("=" * len(titol))
        print()
        ```

        `"=" * len(titol)` repeteix el signe tantes vegades com caràcters té el títol.

!!! example "B6.23 ★★ L'idioma de la «p»"
    En aquest joc, després de cada vocal s'afegeix una `p` i la mateixa vocal: `hola` → `hopolapa`, `ca nostra` → `capa nopostrapa`. Demana una frase i tradueix-la. Considera només les vocals sense accent, en minúscula.

    ??? success "Solució"
        ```python
        frase = input("Frase: ")
        resultat = ""
        for c in frase:
            resultat += c
            if c in "aeiou":
                resultat += "p" + c
        print(resultat)
        ```

        Cada caràcter s'afegeix sempre; si és una vocal, s'afegeix també `p` + la vocal. Ampliació: fes el programa al revés (de `hopolapa` a `hola`), saltant dos caràcters cada vegada que trobis una vocal.

!!! example "B6.24 ★★ Només lletres"
    Demana un text i mostra'l deixant-hi només les lletres i els espais. `"R2-D2 té 3 amics!"` → `"RD té  amics"`.

    ??? success "Solució"
        ```python
        text = input("Text: ")
        net = ""
        for c in text:
            if c.isalpha() or c == " ":
                net += c
        print(net)
        ```

        `isalpha()` també funciona amb lletres amb accent (`é`, `ç`) i amb una cadena d'un sol caràcter. Queden dos espais seguits allà on hi havia el `3`: es poden reduir a un amb `" ".join(net.split())`.

!!! example "B6.25 ★★ Separar xifres i lletres"
    Un lector de codis de barres inventat retorna textos com `"AB12CD345"`. Demana un codi i mostra'n, per separat, les lletres (`ABCD`) i les xifres (`12345`), i la suma de les xifres (`15`).

    ??? success "Solució"
        ```python
        codi = input("Codi: ")
        lletres = ""
        xifres = ""
        suma = 0
        for c in codi:
            if c.isdigit():
                xifres += c
                suma += int(c)
            elif c.isalpha():
                lletres += c
        print("Lletres:", lletres)
        print("Xifres:", xifres)
        print("Suma de les xifres:", suma)
        ```

        Cada xifra és un caràcter (`"3"`); per sumar-la s'ha de convertir abans amb `int()`.

!!! example "B6.26 ★★★ Comprimir un text"
    Una manera senzilla de comprimir un text amb moltes lletres repetides seguides és escriure cada lletra i quantes vegades es repeteix: `"aaabccdddd"` → `"a3b1c2d4"`. Aquesta tècnica s'anomena **codificació per longitud de seqüència** (en anglès, *run-length encoding*). Demana un text i mostra'l comprimit.

    ??? success "Solució"
        ```python
        text = input("Text: ")
        comprimit = ""
        if text != "":
            actual = text[0]
            vegades = 1
            for c in text[1:]:
                if c == actual:
                    vegades += 1
                else:
                    comprimit += actual + str(vegades)
                    actual = c
                    vegades = 1
            comprimit += actual + str(vegades)
        print(comprimit)
        ```

        La clau és recordar quina lletra s'està comptant (`actual`) i quantes en duim (`vegades`). Quan canvia la lletra, s'escriu el grup anterior i es comença a comptar el nou. **Atenció a la darrera línia dins l'`if`**: el darrer grup no s'escriu dins el bucle, perquè després d'ell ja no ve cap lletra diferent. Oblidar-ho és l'error més freqüent. Amb `"aaaaaaaaaabbbbbbbbbb"` (20 caràcters) el resultat és `a10b10` (6 caràcters); amb un text normal, com `"hola"`, el resultat (`h1o1l1a1`) és més llarg que l'original: aquesta compressió només és útil quan hi ha moltes repeticions.

!!! example "B6.27 ★★★ Palíndroms de frase"
    Una frase és un palíndrom si es llegeix igual d'esquerra a dreta que de dreta a esquerra **sense tenir en compte** espais, signes de puntuació, majúscules ni accents. Demana una frase i digues si ho és. Prova el programa amb `Senén té sis nens i set nenes.` (és un palíndrom) i amb `Bon dia` (no ho és).

    ??? success "Solució"
        ```python
        amb = "àèéíïòóúü"
        sense = "aeeiioouu"

        frase = input("Frase: ").lower()
        neta = ""
        for c in frase:
            if c in amb:
                neta += sense[amb.find(c)]
            elif c.isalpha():
                neta += c

        if neta != "" and neta == neta[::-1]:
            print("És un palíndrom")
        else:
            print("No és un palíndrom")
        ```

        Primer es «neteja» la frase (`senentesisnensisetnenes`) i després es compara amb ella mateixa girada. És el mateix que l'exercici 6.8 de la unitat, amb una passa prèvia de neteja.

!!! example "B6.28 ★★★ Xifratge per substitució"
    El xifratge de Cèsar desplaça totes les lletres el mateix nombre de posicions. Un **xifratge per substitució** és més difícil de trencar: cada lletra es canvia per la lletra de la mateixa posició d'un alfabet desordenat, que fa de clau.

    ```python
    normal = "abcdefghijklmnopqrstuvwxyz"
    clau   = "qwertyuiopasdfghjklzxcvbnm"
    ```

    Així, la `a` es converteix en `q`, la `b` en `w`, etc. Demana un missatge en minúscules i mostra'l xifrat; els caràcters que no són a `normal` (espais, accents, signes) queden igual. Després, desxifra'l per comprovar que tornes a obtenir l'original.

    ??? success "Solució"
        ```python
        normal = "abcdefghijklmnopqrstuvwxyz"
        clau = "qwertyuiopasdfghjklzxcvbnm"

        missatge = input("Missatge: ").lower()

        xifrat = ""
        for c in missatge:
            if c in normal:
                xifrat += clau[normal.find(c)]
            else:
                xifrat += c
        print("Xifrat:", xifrat)

        desxifrat = ""
        for c in xifrat:
            if c in clau:
                desxifrat += normal[clau.find(c)]
            else:
                desxifrat += c
        print("Desxifrat:", desxifrat)
        ```

        Amb `ens veim a les cinc` mostra `tfl ctod q stl eofe` i, en desxifrar-lo, torna a sortir el missatge original. Per desxifrar es fa el mateix camí al revés: es cerca la lletra a `clau` i s'agafa la de `normal`. La clau ha de tenir les 26 lletres **sense repetir-ne cap**; si no, dues lletres diferents es xifrarien igual i el missatge no es podria recuperar.

## B6.5. Repàs de tota la unitat

!!! example "B6.29 ★★ Informe d'una contrasenya"
    Demana una contrasenya i mostra un informe amb: la longitud, quantes majúscules, minúscules, xifres i altres caràcters té, i si conté el nom de l'institut (`cladera`), sense distingir majúscules i minúscules. No diguis si és segura o no: només dona les dades.

    ??? success "Solució"
        ```python
        contrasenya = input("Contrasenya: ")
        maj = 0
        minus = 0
        xifres = 0
        altres = 0
        for c in contrasenya:
            if c.isupper():
                maj += 1
            elif c.islower():
                minus += 1
            elif c.isdigit():
                xifres += 1
            else:
                altres += 1

        print("Longitud:", len(contrasenya))
        print("Majúscules:", maj, "· Minúscules:", minus, "· Xifres:", xifres, "· Altres:", altres)
        if "cladera" in contrasenya.lower():
            print("Atenció: conté el nom de l'institut")
        ```

        Amb `SonCladera#2027` mostra 15 caràcters, 2 majúscules, 8 minúscules, 4 xifres i 1 altre caràcter, i l'avís. Les quatre quantitats han de sumar la longitud: és una bona manera de comprovar el programa.

!!! example "B6.30 ★★ Centrar un text"
    Demana un text i una amplada (per exemple, 20) i mostra el text centrat dins una línia d'aquesta amplada, entre dues barres. Si el text és més llarg que l'amplada, mostra'l sense centrar. Per a `Hola` i 10:

    ```text
    |   Hola   |
    ```

    ??? success "Solució"
        ```python
        text = input("Text: ")
        amplada = int(input("Amplada: "))

        if len(text) >= amplada:
            print("|" + text + "|")
        else:
            sobren = amplada - len(text)
            esquerra = sobren // 2
            dreta = sobren - esquerra
            print("|" + " " * esquerra + text + " " * dreta + "|")
        ```

        Si els espais que sobren són senars, n'hi ha un més a la dreta. Python té un mètode que ho fa tot sol, `text.center(amplada)`, però fer-lo a mà obliga a pensar amb la longitud i la divisió entera.

## B6.6. Cadenes a la micro:bit

A MakeCode, els blocs de text són a **Text** i a **Basic** (**show string**). A la vista Python, el bloc **join** es converteix en `+` i el bloc **convert to text** en `str()`. Recorda que la pantalla de la micro:bit fa desfilar el text: com més llarg, més tarda.

!!! example "B6.31 ★ Del bloc al codi"
    Escriu el Python de MakeCode que correspon a aquest programa de blocs, i digues què mostra la placa la tercera vegada que es prem el botó A.

    - **on start**
        - **set** `punts` **to** 0
    - **on button A pressed**
        - **change** `punts` **by** 1
        - **show string** (**join** "P" (**convert to text** `punts`))

    ??? success "Solució"
        ```python
        punts = 0

        def on_button_pressed_a():
            global punts
            punts += 1
            basic.show_string("P" + str(punts))
        input.on_button_pressed(Button.A, on_button_pressed_a)
        ```

        La tercera vegada mostra `P3`. MakeCode afegeix `global punts` perquè la variable es crea fora de l'esdeveniment i es modifica dins: ho entendràs a la unitat 10. Sense `str()`, Python no podria unir `"P"` amb un nombre.

!!! example "B6.32 ★★★ Missatge per ràdio en majúscules i girat"
    Amb l'Editor de Python de la micro:bit (MicroPython), fes un programa per a dues plaques del mateix grup de ràdio: quan es prem el botó A, la placa envia el missatge `bon dia`; quan una placa rep un missatge, el mostra **en majúscules i girat** (`AID NOB`). Fes servir el grup 7, com a la [pràctica 5](practiques/microbit-5-missatges-xifrats.md).

    ??? success "Solució"
        ```python
        from microbit import *
        import radio

        radio.on()
        radio.config(group=7)

        while True:
            if button_a.was_pressed():
                radio.send("bon dia")
            rebut = radio.receive()
            if rebut:
                display.scroll(rebut.upper()[::-1])
            sleep(100)
        ```

        `radio.receive()` retorna `None` si no ha arribat res; `if rebut:` només és cert quan hi ha un missatge. MicroPython té els mateixos mètodes de cadena que el Python de l'ordinador (`upper()`, llesques…), però la pantalla només mostra bé les lletres sense accent.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 6](u6-cadenes.md). Les solucions en Python s'han executat abans de publicar-les amb les dades d'exemple que s'indiquen; les de la micro:bit s'han comprovat amb una simulació de les funcions de MakeCode i de MicroPython, no amb una placa. El format dels codis postals de les Illes Balears (5 xifres que comencen per 07) segueix la numeració provincial de Correus; el codi de taquilla de l'exercici B6.20 és inventat. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
