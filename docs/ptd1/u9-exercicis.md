# Unitat 9. Banc d'exercicis de llegibilitat, depuració i usabilitat

Aquest banc completa els exercicis de la [unitat 9](u9-usabilitat-documentacio.md) amb 27 exercicis més, ordenats per apartats i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer un bon nom, un error o un principi d'usabilitat. |
| ★★ | Mitjà | Trobar i corregir un error, reescriure codi o missatges, preveure què fa un `try`. |
| ★★★ | Repte | Depurar un programa amb més d'un error o fer un programa que no s'aturi mai amb un error. |

Els exercicis no fan servir funcions (`def`), perquè la unitat 9 es pot fer abans que la 10. Els missatges d'error que surten a les solucions són els de **Python 3.13**: amb una altra versió poden canviar una mica (per exemple, les versions antigues no marquen la part de la línia amb `^^^`), però el tipus d'error és el mateix.

!!! tip "Com treure'n profit"
    Als exercicis de «què passa?», respon **abans** d'executar el codi i després comprova-ho a VS Code. Quan un programa no fa el que esperes, no canviïs coses a l'atzar: mira el missatge d'error de baix a dalt, o posa un `print` o un punt de ruptura per veure els valors de les variables.

## B9.1. Noms i estil

!!! example "B9.1 ★ Noms vàlids i noms recomanats"
    Classifica aquests noms en tres grups: **no vàlids** (Python dona error), **vàlids però no recomanats** i **recomanats** (segons la PEP 8 i la unitat).

    `preu_final` · `2n_curs` · `totalCompra` · `IVA` (és una constant) · `preu-final` · `class` · `x` (és el total de la compra) · `nombre_alumnes` · `iva` (és una constant)

    ??? success "Solució"
        - **No vàlids**: `2n_curs` (no pot començar per una xifra), `preu-final` (el guió és l'operador de resta) i `class` (és una paraula reservada de Python).
        - **Vàlids però no recomanats**: `totalCompra` (en Python, les variables van en minúscules amb `_`: `total_compra`), `x` per al total (no diu què conté) i `iva` per a una constant (les constants, en majúscules).
        - **Recomanats**: `preu_final`, `IVA` i `nombre_alumnes`.

!!! example "B9.2 ★ Espais i una instrucció per línia"
    Reescriu aquestes línies seguint les recomanacions de la PEP 8 (espais al voltant dels operadors, després de les comes i una instrucció per línia).

    ```python
    total=preu*quantitat+ 2
    notes=[7,8.5,6]
    if total>50:print("Envio gratis")
    ```

    ??? success "Solució"
        ```python
        preu = 10
        quantitat = 5

        total = preu * quantitat + 2
        notes = [7, 8.5, 6]
        if total > 50:
            print("Enviament gratuït")
        ```

        Les dues primeres línies només hi són perquè el fragment es pugui executar. De passada, el missatge s'ha posat en català i sense errors: la llegibilitat també inclou el que veu l'usuari.

!!! example "B9.3 ★★ Fora nombres màgics"
    Aquest programa calcula el preu d'una entrada de cinema. Substitueix els nombres màgics per constants amb nom i un comentari quan calgui.

    ```python
    edat = 15
    dia = "dimecres"

    preu = 8.5
    if edat < 14:
        preu = preu - 2
    if dia == "dimecres":
        preu = preu * 0.8
    print(round(preu, 2))
    ```

    ??? success "Solució"
        ```python
        PREU_GENERAL = 8.5        # €
        DESCOMPTE_INFANTIL = 2    # € menys per als menors de EDAT_INFANTIL anys
        EDAT_INFANTIL = 14
        DIA_ESPECTADOR = "dimecres"
        DESCOMPTE_DIA = 0.20      # 20 % el dia de l'espectador

        edat = 15
        dia = "dimecres"

        preu = PREU_GENERAL
        if edat < EDAT_INFANTIL:
            preu = preu - DESCOMPTE_INFANTIL
        if dia == DIA_ESPECTADOR:
            preu = preu * (1 - DESCOMPTE_DIA)
        print(f"Preu: {preu:.2f} €")
        ```

        Mostra `Preu: 6.80 €`. Ara, si el cinema apuja el preu o canvia el dia de l'espectador, només s'ha de tocar una línia del principi. Els preus són inventats.

!!! example "B9.4 ★★ Endevina què fa i fes-lo llegible"
    Esbrina què fa aquest programa i reescriu-lo amb noms descriptius, constants i missatges clars.

    ```python
    d = 2.4
    v = 5
    h = 8 * 60 + 5
    t = d / v * 60
    if h + t > 8 * 60 + 25:
        print("no")
    else:
        print("si")
    ```

    ??? success "Solució"
        Calcula si una persona que surt de casa a les 8:05 i ha de recórrer 2,4 km a 5 km/h arriba a l'institut abans de les 8:25. Les hores es passen a minuts des de mitjanit.

        ```python
        # Calcula si arribes a l'hora a l'institut caminant

        HORA_ENTRADA = 8 * 60 + 25     # 8:25, en minuts des de mitjanit

        distancia_km = 2.4
        velocitat_kmh = 5
        hora_sortida = 8 * 60 + 5      # 8:05

        minuts_cami = distancia_km / velocitat_kmh * 60
        hora_arribada = hora_sortida + minuts_cami

        if hora_arribada > HORA_ENTRADA:
            print(f"Arribaràs tard: tardes {minuts_cami:.0f} minuts")
        else:
            print(f"Arribaràs a l'hora: tardes {minuts_cami:.0f} minuts")
        ```

        Tarda uns 29 minuts, i per tant arriba tard. Fixa't que el programa original només deia «no»: sense llegir el codi era impossible saber a què responia.

## B9.2. Comentaris

!!! example "B9.5 ★ El comentari que menteix"
    Algú ha canviat el codi, però no el comentari. Què passa? Què és pitjor, aquest comentari o no tenir-ne cap?

    ```python
    DESCOMPTE = 0.15    # descompte del 10 % per als socis
    ```

    ??? success "Solució"
        El codi aplica un 15 %, però el comentari diu un 10 %. Qui el llegeixi no sabrà quin dels dos és el bo i pot «corregir» el codi equivocat. Un comentari desactualitzat és **pitjor** que no tenir-ne cap. Solució: `DESCOMPTE = 0.15    # 15 % per als socis`.

!!! example "B9.6 ★★ Capçalera i comentaris útils"
    Afegeix a aquest programa una capçalera i com a màxim tres comentaris, només on aportin informació que el codi no diu per si sol.

    ```python
    LLINDAR = 26
    lectures = [24.5, 25.1, 26.3, 27.0, 25.8]

    alertes = 0
    for t in lectures:
        if t > LLINDAR:
            alertes += 1

    if alertes >= 2:
        print("Cal ventilar l'aula")
    ```

    ??? success "Solució"
        ```python
        """
        Programa: Avís de ventilació
        Autoria:  Nom i llinatges
        Descripció: Compta quantes lectures de temperatura de l'aula superen
                    el llindar i avisa si cal ventilar.
        """

        LLINDAR = 26    # °C
        lectures = [24.5, 25.1, 26.3, 27.0, 25.8]    # una lectura cada 10 minuts

        alertes = 0
        for t in lectures:
            if t > LLINDAR:
                alertes += 1

        # Amb dues lectures altes es demana ventilar, per no fer cas d'un pic aïllat
        if alertes >= 2:
            print("Cal ventilar l'aula")
        ```

        Els comentaris diuen les **unitats**, d'on surten les dades i **per què** es demanen dues lectures. Un comentari com `# suma 1 a alertes` no hi aportaria res. Les lectures i la freqüència són inventades.

## B9.3. Llegir els missatges d'error

<figure markdown="span">
  ![Un missatge d'error de Python es llegeix de baix a dalt. La darrera línia diu el tipus d'error, ZeroDivisionError, i què ha passat, division by zero. A sobre hi ha la línia de codi que ha fallat, mitjana = suma / quantes, i més amunt el fitxer, notes.py, i el número de línia, 6.](img/u9-traceback.svg){ width="720" }
  <figcaption>Les tres parts d'un missatge d'error, en l'ordre en què s'han de llegir.</figcaption>
</figure>

!!! example "B9.7 ★ Quin error és?"
    Digues quin tipus d'error dona cada fragment, què vol dir i com es corregeix.

    1. `print("Edat: " + 16)`
    2. `notes = {"Aina": 7}` i després `print(notes["Biel"])`
    3. `llista = [1, 2]` i després `llista.push(3)`
    4. `int("")` (l'usuari ha premut ++enter++ sense escriure res)
    5. `nmbre = 3` i després `print(nombre)`

    ??? success "Solució"
        1. `TypeError: can only concatenate str (not "int") to str`. No es pot ajuntar un text amb un nombre. → `print("Edat:", 16)` o `print("Edat: " + str(16))`.
        2. `KeyError: 'Biel'`. La clau no és al diccionari. → comprovar-ho abans amb `if "Biel" in notes:` o fer servir `notes.get("Biel")`.
        3. `AttributeError: 'list' object has no attribute 'push'`. Les llistes no tenen cap mètode `push`. → `llista.append(3)`.
        4. `ValueError: invalid literal for int() with base 10: ''`. Un text buit no es pot convertir en enter. → validar l'entrada (exercici B9.19).
        5. `NameError: name 'nombre' is not defined. Did you mean: 'nmbre'?`. El nom està mal escrit en una de les dues línies. Python 3.13 fins i tot suggereix el nom semblant.

!!! example "B9.8 ★★ Llegeix aquest traceback"
    El programa `compra.py` s'atura amb aquest missatge:

    ```python
    preus = [2.5, 1.8, 3.0]
    quantitats = [2, 1, 4, 1]
    total = 0
    for i in range(len(quantitats)):
        total = total + preus[i] * quantitats[i]
    print(f"Total: {total:.2f} €")
    ```

    ```text
    Traceback (most recent call last):
      File "compra.py", line 5, in <module>
        total = total + preus[i] * quantitats[i]
                        ~~~~~^^^
    IndexError: list index out of range
    ```

    1. Quin tipus d'error és i a quina línia?
    2. Quina part de la línia ha fallat? Com ho saps?
    3. Quin valor tenia `i` quan ha fallat?
    4. Quina és la causa real? On s'ha de corregir?

    ??? success "Solució"
        1. Un `IndexError` a la línia 5.
        2. `preus[i]`: és la part marcada amb `~~~~~^^^` just a sota.
        3. `i` valia 3: `preus` té les posicions 0, 1 i 2, i el bucle arriba fins a 3 perquè `quantitats` té 4 elements.
        4. Les dues llistes no tenen la mateixa longitud: falta un preu o sobra una quantitat. L'error surt a la línia 5, però la causa és a les **dades** de les línies 1 i 2. Un traceback diu on el programa ha fallat, no sempre on hi ha l'error.

!!! example "B9.9 ★ Cinc errors de sintaxi"
    Aquest programa té cinc errors de sintaxi. Troba'ls sense executar-lo i després comprova-ho a VS Code, que te'ls marcarà d'un en un.

    ```text
    nom = "Aina
    nota = 7
    if nota = 10
        print("Excel·lent")
    else if nota >= 5:
    print("Aprovat")
    ```

    ??? success "Solució"
        ```python
        nom = "Aina"
        nota = 7
        if nota == 10:
            print("Excel·lent")
        elif nota >= 5:
            print("Aprovat")
        ```

        1. Falta tancar les cometes a la línia 1 (`unterminated string literal`).
        2. Per comparar es fa servir `==`, no `=` (`invalid syntax. Maybe you meant '==' ...`).
        3. Falten els dos punts al final de l'`if` (`expected ':'`).
        4. En Python s'escriu `elif`, no `else if`.
        5. El `print("Aprovat")` ha d'anar sagnat (`IndentationError: expected an indented block`).

        Python s'atura en el **primer** error de sintaxi que troba. Per això, quan en corregeixes un, en pot aparèixer un altre.

## B9.4. Errors de lògica i depuració

!!! example "B9.10 ★ La conversió de temperatures"
    Aquest programa hauria de passar de graus Fahrenheit a Celsius, però amb 212 °F (l'aigua bullint) mostra 194.2 en lloc de 100. Troba l'error.

    ```python
    fahrenheit = 212
    celsius = fahrenheit - 32 * 5 / 9
    print(f"{celsius:.1f} °C")
    ```

    ??? success "Solució"
        ```python
        fahrenheit = 212
        celsius = (fahrenheit - 32) * 5 / 9
        print(f"{celsius:.1f} °C")
        ```

        Mostra `100.0 °C`. Sense parèntesis, Python fa primer `32 * 5 / 9` (17.8) i després la resta. És un error de lògica: no hi ha cap missatge, i només es detecta provant amb un valor del qual ja saps el resultat.

!!! example "B9.11 ★★ Mai no surt Excel·lent"
    Aquest programa sempre diu «Suficient» a partir del 5, encara que la nota sigui un 9.5. Per què? Corregeix-lo.

    ```python
    nota = 9.5

    if nota >= 5:
        qualificacio = "Suficient"
    elif nota >= 6:
        qualificacio = "Bé"
    elif nota >= 7:
        qualificacio = "Notable"
    elif nota >= 9:
        qualificacio = "Excel·lent"
    else:
        qualificacio = "Insuficient"

    print(qualificacio)
    ```

    ??? success "Solució"
        En una cadena `if`/`elif`, Python executa **només la primera** condició certa. Un 9.5 ja compleix `nota >= 5`, i les altres no es miren. S'han d'ordenar de la més exigent a la menys:

        ```python
        nota = 9.5

        if nota >= 9:
            qualificacio = "Excel·lent"
        elif nota >= 7:
            qualificacio = "Notable"
        elif nota >= 6:
            qualificacio = "Bé"
        elif nota >= 5:
            qualificacio = "Suficient"
        else:
            qualificacio = "Insuficient"

        print(qualificacio)
        ```

        Mostra `Excel·lent`. Una taula de proves amb un valor de cada franja ([unitat 8](u8-exercicis.md#b85-les-proves)) ho hauria detectat de seguida.

!!! example "B9.12 ★★ La màxima que no surt"
    Aquest programa funciona a l'estiu, però a l'hivern a la muntanya diu que la temperatura màxima ha estat 0 °C, i no és cert. Afegeix un `print` dins el bucle per veure què passa i corregeix-lo.

    ```python
    temperatures = [-3, -7, -1, -5]

    maxima = 0
    for t in temperatures:
        if t > maxima:
            maxima = t

    print("Màxima:", maxima)
    ```

    ??? success "Solució"
        Amb `print("DEPURACIÓ:", t, maxima)` dins el bucle es veu que `maxima` val 0 tota l'estona: cap temperatura negativa és més gran que 0. El valor inicial s'ha inventat un 0 que no és a les dades.

        ```python
        temperatures = [-3, -7, -1, -5]

        maxima = temperatures[0]    # es comença amb una dada real
        for t in temperatures:
            if t > maxima:
                maxima = t

        print("Màxima:", maxima)
        ```

        Mostra `Màxima: -1`. També es podria fer `max(temperatures)`. És un **error intermitent**: només apareix quan totes les dades són negatives.

!!! example "B9.13 ★★ Una condició impossible"
    Aquest programa no avisa mai d'una edat incorrecta, ni amb -5 ni amb 200. Per què?

    ```python
    edat = 200
    if edat < 0 and edat > 120:
        print("Edat incorrecta")
    else:
        print("Edat correcta")
    ```

    ??? success "Solució"
        Cap nombre pot ser alhora més petit que 0 **i** més gran que 120: la condició és sempre falsa. Ha de ser `or`:

        ```python
        edat = 200
        if edat < 0 or edat > 120:
            print("Edat incorrecta")
        else:
            print("Edat correcta")
        ```

        Ara mostra `Edat incorrecta`. Llegir la condició en veu alta ajuda: «si l'edat és menor que 0 **o** major que 120».

!!! example "B9.14 ★★ L'error que només surt de vegades"
    Aquest programa calcula la mitjana de les notes aprovades. Amb `[6, 3, 8]` funciona, però un dia s'atura amb `ZeroDivisionError`. Amb quines dades passa? Corregeix-lo.

    ```python
    notes = [3, 4.5, 2]

    aprovades = []
    for nota in notes:
        if nota >= 5:
            aprovades.append(nota)

    print("Mitjana dels aprovats:", sum(aprovades) / len(aprovades))
    ```

    ??? success "Solució"
        Falla quan **ningú no ha aprovat**: la llista `aprovades` és buida i `len(aprovades)` val 0.

        ```python
        notes = [3, 4.5, 2]

        aprovades = []
        for nota in notes:
            if nota >= 5:
                aprovades.append(nota)

        if len(aprovades) == 0:
            print("No hi ha cap nota aprovada")
        else:
            print("Mitjana dels aprovats:", sum(aprovades) / len(aprovades))
        ```

        Les llistes buides i els zeros són casos que sempre convé posar a la taula de proves.

!!! example "B9.15 ★★★ Depura-ho amb el depurador: les vocals"
    Aquest programa hauria de comptar les vocals de la frase (n'hi ha 8), però en compta 4. Posa un punt de ruptura a la línia de l'`if`, executa'l amb el depurador de VS Code (++f5++) i avança amb ++f10++ mirant el valor de `lletra` al panell **Variables**. Troba els **dos** errors i corregeix-los.

    ```python
    frase = "Àvia, ESTIC a Inca!"

    vocals = 0
    for lletra in frase:
        if lletra in "aeiou":
            vocals += 1

    print("Vocals:", vocals)
    ```

    ??? success "Solució"
        En avançar pas a pas es veu que `"À"`, `"E"` i les dues `"I"` no sumen. Els dos errors són:

        1. No es tenen en compte les **majúscules**.
        2. No es tenen en compte les vocals amb **accent** (i en català n'hi ha moltes).

        ```python
        frase = "Àvia, ESTIC a Inca!"
        VOCALS = "aeiouàèéíòóúïü"

        vocals = 0
        for lletra in frase:
            if lletra.lower() in VOCALS:
                vocals += 1

        print("Vocals:", vocals)
        ```

        Mostra `Vocals: 8`. Les proves s'han de fer amb dades reals de l'idioma de qui farà servir el programa, no només amb paraules senzilles en minúscules.

## B9.5. Excepcions

!!! example "B9.16 ★ Què mostra?"
    Sense executar-lo, escriu què mostra aquest programa. Prova cada text com si l'hagués escrit l'usuari.

    ```python
    for text in ["8", "0", "vuit", "-4"]:
        try:
            n = int(text)
            resultat = 12 / n
        except ValueError:
            print(text, "→ no és un nombre")
        except ZeroDivisionError:
            print(text, "→ no es pot dividir entre zero")
        else:
            print(text, "→", resultat)
        finally:
            print("  (fet)")
    ```

    ??? success "Solució"
        ```text
        8 → 1.5
          (fet)
        0 → no es pot dividir entre zero
          (fet)
        vuit → no és un nombre
          (fet)
        -4 → -3.0
          (fet)
        ```

        `int("-4")` funciona: els nombres negatius també es converteixen. `finally` s'executa sempre.

!!! example "B9.17 ★★ Quin `except` salta?"
    Preveu què mostra aquest programa i quin és el total final.

    ```python
    preus = {"entrepà": 3.5, "aigua": 1.0}
    comandes = [("entrepà", "2"), ("suc", "1"), ("aigua", "dos"), ("aigua", "3")]

    total = 0
    for producte, text_quantitat in comandes:
        try:
            total += preus[producte] * int(text_quantitat)
            print("Afegit:", producte)
        except KeyError:
            print("No tenim", producte)
        except ValueError:
            print("Quantitat incorrecta:", text_quantitat)

    print("Total:", total)
    ```

    ??? success "Solució"
        ```text
        Afegit: entrepà
        No tenim suc
        Quantitat incorrecta: dos
        Afegit: aigua
        Total: 10.0
        ```

        Amb el suc, l'error salta en buscar el preu (`KeyError`). Amb «dos», el preu existeix però la conversió falla (`ValueError`). Quan hi ha un error, la línia `total += …` no s'acaba d'executar i el total no canvia: 3.5 × 2 + 1.0 × 3 = 10.0.

!!! example "B9.18 ★★ El `except` que ho amaga tot"
    Aquest programa sempre diu «Has d'escriure un nombre», encara que el nombre sigui correcte. Per què? Com s'hauria d'haver escrit perquè l'error es veiés?

    ```python
    try:
        edat = int("16")
        prit("Edat:", edat)
    except:
        print("Has d'escriure un nombre")
    ```

    ??? success "Solució"
        `prit` està mal escrit i provoca un `NameError`. Com que `except:` ho captura **tot**, el programa mostra un missatge que no té res a veure amb l'error real. Si es captura només l'error que s'espera, l'error de programació es veu de seguida:

        ```python
        try:
            edat = int("16")
            print("Edat:", edat)
        except ValueError:
            print("Has d'escriure un nombre")
        ```

        Amb `except ValueError` i el `prit` encara mal escrit, Python s'hauria aturat amb `NameError: name 'prit' is not defined. Did you mean: 'print'?`, que diu exactament què s'ha de corregir.

!!! example "B9.19 ★★ Demana l'edat fins que sigui correcta"
    Fes un programa que demani l'edat i la torni a demanar, amb un missatge que expliqui què ha fallat, fins que sigui un nombre enter entre 0 i 120. Fes servir `try` … `except`. Prova'l amb: `setze`, ++enter++ sense escriure res, `-3`, `16.5` i `16`.

    ??? success "Solució"
        ```python
        while True:
            try:
                edat = int(input("Edat (en anys, per exemple 16): "))
                if 0 <= edat <= 120:
                    break
                print("L'edat ha de ser entre 0 i 120.")
            except ValueError:
                print("Escriu només xifres, sense decimals. Per exemple: 16")

        print(f"D'aquí a un any tendràs {edat + 1} anys.")
        ```

        Amb les entrades de l'enunciat:

        ```text
        Edat (en anys, per exemple 16): setze
        Escriu només xifres, sense decimals. Per exemple: 16
        Edat (en anys, per exemple 16):
        Escriu només xifres, sense decimals. Per exemple: 16
        Edat (en anys, per exemple 16): -3
        L'edat ha de ser entre 0 i 120.
        Edat (en anys, per exemple 16): 16.5
        Escriu només xifres, sense decimals. Per exemple: 16
        Edat (en anys, per exemple 16): 16
        D'aquí a un any tendràs 17 anys.
        ```

        `try` controla el que no es pot convertir; l'`if` controla el que es pot convertir però no té sentit. Calen totes dues coses.

!!! example "B9.20 ★★★ Un menú de notes que no s'atura mai"
    Fes un programa amb aquest menú: **1** afegir una nota (de 0 a 10, accepta la coma decimal), **2** veure la mitjana i **3** sortir. No s'ha d'aturar mai amb un error: ni amb una opció que no existeix, ni amb una nota amb lletres, ni demanant la mitjana quan encara no hi ha cap nota. Prova'l amb: `2`, `1`, `set`, `7,5`, `1`, `11`, `9`, `5`, `2`, `3`.

    ??? success "Solució"
        ```python
        notes = []

        while True:
            print("\n=== NOTES ===")
            print("1. Afegir una nota")
            print("2. Veure la mitjana")
            print("3. Sortir")
            opcio = input("Tria una opció (1-3): ").strip()

            if opcio == "1":
                while True:
                    text = input("Nota (0-10), per exemple 7,5: ").replace(",", ".")
                    try:
                        nota = float(text)
                        if 0 <= nota <= 10:
                            break
                        print("La nota ha de ser entre 0 i 10.")
                    except ValueError:
                        print("Això no és una nota. Escriu un nombre, per exemple 7,5.")
                notes.append(nota)
                print(f"Nota {nota} afegida. En tens {len(notes)}.")
            elif opcio == "2":
                if len(notes) == 0:
                    print("Encara no hi ha cap nota. Tria l'opció 1 per afegir-ne.")
                else:
                    print(f"Mitjana de {len(notes)} notes: {sum(notes) / len(notes):.2f}")
            elif opcio == "3":
                print("Fins aviat!")
                break
            else:
                print("Aquesta opció no existeix. Escriu 1, 2 o 3.")
        ```

        Amb les entrades de l'enunciat, la mitjana final és de 8.25 (de les notes 7.5 i 9; el 5 s'escriu en lloc de triar una opció i surt «Aquesta opció no existeix»). Fixa't en com es comporta en cada cas: sempre diu què ha passat i què pot fer l'usuari.

## B9.6. Usabilitat

!!! example "B9.21 ★ Quin principi s'incompleix?"
    Cada pantalla incompleix un dels principis de l'apartat 9.4.1. Digues quin.

    1. `Introdueix la data:` (i el programa només accepta `2027-03-15`).
    2. En triar «Esborrar totes les notes», el programa les esborra sense preguntar res.
    3. Després d'afegir un producte, el programa torna al menú sense dir res.
    4. `Error: ValueError at line 14`.
    5. El menú principal diu «Sortir» i el de les notes diu «Tornar enrere» per fer el mateix, amb la tecla `0` en un i la `9` en l'altre.

    ??? success "Solució"
        1. **Prevenció d'errors**: s'hauria d'indicar el format, `Data (aaaa-mm-dd):`.
        2. **Control i llibertat**: abans d'una acció que no es pot desfer s'ha de demanar confirmació.
        3. **Visibilitat de l'estat del sistema**: hauria de confirmar «Producte afegit».
        4. **Parlar el llenguatge de l'usuari** (i ajudar a recuperar-se dels errors): és un missatge per al programador, no per a l'usuari.
        5. **Coherència**: la mateixa acció hauria de tenir el mateix nom i la mateixa tecla a tots els menús.

!!! example "B9.22 ★★ Reescriu els missatges"
    Reescriu aquests missatges perquè diguin què ha passat i què ha de fer l'usuari.

    1. `Dada incorrecta`
    2. `Input inválido`
    3. `Error 3`
    4. `Opció?`
    5. `No.`

    ??? success "Solució"
        Resposta orientativa:

        1. `La nota ha de ser un nombre entre 0 i 10, per exemple 7,5.`
        2. `No t'he entès. Escriu 1, 2 o 3.`
        3. `No s'ha pogut desar: el fitxer notes.csv és obert en un altre programa. Tanca'l i torna-ho a provar.`
        4. `Tria una opció del menú (1-4):`
        5. `Aquesta calculadora ja està prestada. Tria'n una altra o torna al menú amb 0.`

        Un bon missatge d'error respon tres preguntes: **què** ha passat, **per què** (si es sap) i **què** puc fer ara.

!!! example "B9.23 ★★ Una taula ben alineada"
    Escriu el codi que mostri exactament aquesta taula a partir de la llista `temps`. Els noms van alineats a l'esquerra en 10 caràcters i els temps a la dreta en 10 caràcters, amb dos decimals.

    ```python
    temps = [("Aina", 12.456), ("Bartomeu", 9.8), ("Carla", 11.05)]
    ```

    ```text
    Nom        Temps (s)
    --------------------
    Aina           12.46
    Bartomeu        9.80
    Carla          11.05
    ```

    ??? success "Solució"
        ```python
        temps = [("Aina", 12.456), ("Bartomeu", 9.8), ("Carla", 11.05)]

        print(f"{'Nom':<10}{'Temps (s)':>10}")
        print("-" * 20)
        for nom, t in temps:
            print(f"{nom:<10}{t:>10.2f}")
        ```

        `:<10` ocupa 10 caràcters i alinea a l'esquerra; `:>10.2f` ocupa 10 caràcters, alinea a la dreta i deixa dos decimals. Alinear els decimals fa que els nombres es comparin d'un cop d'ull.

## B9.7. Documentació

!!! example "B9.24 ★ README o manual d'usuari?"
    On posaries cada frase, al `README.md` (per a qui programa) o al manual d'usuari (per a qui fa servir el programa)?

    1. «Cal tenir instal·lat Python 3.10 o superior.»
    2. «Per afegir una nota, tria l'opció 1 i escriu-la amb coma o amb punt.»
    3. «El fitxer `dades.py` conté les llistes de prova.»
    4. «Si surt "Aquesta opció no existeix", torna a mirar el menú i escriu només el número.»
    5. «Per executar-lo: `python notes.py`.»
    6. «Llicència: CC BY-NC-SA 4.0.»

    ??? success "Solució"
        README: 1, 3, 5 i 6. Manual d'usuari: 2 i 4.

        La 5 també pot sortir al manual si qui fa servir el programa l'ha d'obrir des de la terminal; en aquest cas s'hi ha d'explicar amb més detall.

!!! example "B9.25 ★★ Un README que no serveix"
    Aquest és el `README.md` d'un projecte. Quines parts de l'estructura de l'apartat 9.5.1 hi falten? Reescriu-lo complet per al programa de notes de l'exercici B9.20.

    ```markdown
    # Notes

    Programa de notes. Fet a classe.
    ```

    ??? success "Solució"
        Hi falten els requisits, la instal·lació i execució, l'ús, l'estructura i l'autoria, la data i la llicència. La frase inicial tampoc no diu què fa.

        ````markdown
        # Notes

        Programa de terminal per guardar les notes d'una assignatura i calcular-ne la mitjana.

        ## Requisits

        - Python 3.10 o superior.

        ## Execució

        1. Obre la carpeta del projecte amb Visual Studio Code.
        2. Executa `python notes.py` a la terminal.

        ## Ús

        ```text
        === NOTES ===
        1. Afegir una nota
        2. Veure la mitjana
        3. Sortir
        Tria una opció (1-3): 1
        Nota (0-10), per exemple 7,5: 8
        Nota 8.0 afegida. En tens 1.
        ```

        ## Estructura

        - `notes.py`: el programa.
        - `README.md`: aquest fitxer.

        ## Autoria i llicència

        Nom i llinatges, febrer de 2027. Llicència CC BY-NC-SA 4.0.
        ````

        Les notes només es guarden mentre el programa és obert. Si és una limitació coneguda, també s'ha d'escriure al README.

!!! example "B9.26 ★★ El manual que ja no és vàlid"
    El manual d'usuari d'un programa diu: «Per sortir, tria l'opció 3». A la versió nova s'hi ha afegit l'opció «3. Esborrar totes les notes» i «Sortir» ha passat a ser la 4. Què pot passar si no s'actualitza el manual? Quines altres parts de la documentació s'haurien de revisar?

    ??? success "Solució"
        Un usuari que segueixi el manual per sortir **esborrarà totes les notes**. Una documentació desactualitzada pot fer més mal que no tenir-ne.

        S'hauria de revisar: l'apartat del manual de cada opció del menú (i afegir-hi la nova, amb un avís que no es pot desfer), els exemples de pantalla del README i del manual i, si n'hi ha, els comentaris del codi que parlin del menú. El programa també hauria de demanar confirmació abans d'esborrar-ho tot (principi de control i llibertat).

## B9.8. Amb la micro:bit

!!! example "B9.27 ★★ Fes llegible un programa de MakeCode"
    Aquest programa de MakeCode (en Python) mostra una cara dormint quan hi ha poca llum. Funciona, però costa d'entendre. Fes-lo llegible: noms descriptius, una constant per al llindar i un comentari amb el rang de valors del sensor.

    ```python
    def on_forever():
        a = input.light_level()
        if a < 50:
            basic.show_icon(IconNames.ASLEEP)
        else:
            basic.show_icon(IconNames.HAPPY)
    basic.forever(on_forever)
    ```

    ??? success "Solució"
        ```python
        # Mostra una cara dormint quan hi ha poca llum i una cara contenta quan n'hi ha prou

        LLINDAR_FOSC = 50    # el sensor de llum dona valors de 0 (fosc) a 255

        def on_forever():
            nivell_llum = input.light_level()
            if nivell_llum < LLINDAR_FOSC:
                basic.show_icon(IconNames.ASLEEP)
            else:
                basic.show_icon(IconNames.HAPPY)
        basic.forever(on_forever)
        ```

        Ara, si a la vostra aula el llindar de 50 no funciona bé, només s'ha de canviar una línia, i qualsevol persona entén per què. Als blocs de MakeCode passa el mateix: el bloc **set** amb una variable que es digui `nivell_llum` s'entén molt millor que una que es digui `a`. És la [pràctica 2](practiques/microbit-2-dia-nit.md) amb el codi endreçat.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 9](u9-usabilitat-documentacio.md), que segueix la [lliçó 14 del curs de Python](https://youtu.be/Kp4Mvapo5kc?t=32030) de Brais Moure (MoureDev) per a les excepcions. Recomanacions d'estil segons la [PEP 8](https://peps.python.org/pep-0008/); principis d'usabilitat adaptats de les deu heurístiques de Jakob Nielsen, com a la unitat. Els missatges d'error s'han obtingut executant el codi amb Python 3.13, i totes les solucions en Python s'han executat abans de publicar-les; el programa de la micro:bit s'ha comprovat amb una simulació de la llibreria, no amb la placa. El rang del sensor de llum (0-255) és el de la [pràctica 2](practiques/microbit-2-dia-nit.md); la pàgina de referència de MakeCode ([light level](https://makecode.microbit.org/reference/input/light-level)) no s'ha pogut tornar a consultar en preparar aquest banc. Els preus, les temperatures i les notes són inventats. Il·lustració pròpia en SVG. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
