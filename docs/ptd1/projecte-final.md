# Projecte del 3r trimestre. Una aplicació de terminal documentada

Ha arribat el moment de posar-ho tot en pràctica. En aquest projecte desenvoluparàs, de principi a fi, una **aplicació de terminal en Python** que resolgui un problema real. Seguiràs les fases del cicle de vida de la [unitat 8](u8-cicle-de-vida.md), organitzaràs el codi en **funcions** com a la [unitat 10](u10-funcions-moduls.md), el faràs robust i el documentaràs com a la [unitat 9](u9-usabilitat-documentacio.md), i faràs servir la **intel·ligència artificial** d'una manera guiada i declarada.

| Fitxa del projecte | |
| --- | --- |
| **Agrupament** | Individual. Cada aplicació és d'una sola persona, però a la sessió 10 la provarà un company o una companya |
| **Requisits previs** | Unitats 3 a 10 (la [unitat 11](u11-classes.md), de classes, és opcional) |
| **Eines** | Visual Studio Code amb Python 3 · un assistent d'IA, només a les sessions i per als usos del [P.6](#p6-us-guiat-de-la-intelligencia-artificial) |
| **Durada** | 12 sessions en tres iteracions d'una setmana (del 24 de maig a l'11 de juny) i la presentació a la setmana del 14 al 18 de juny |
| **Versions** | Una versió que funciona al final de cada setmana: `v1`, `v2` i `v3` (la que lliures) |

!!! abstract "Què has de lliurar"
    1. El **codi font**: el programa principal i el fitxer de **proves automàtiques** (com `prestecs.py` i `proves_prestecs.py` a l'exemple resolt).
    2. Les **tres versions** (`v1`, `v2`, `v3`): una còpia de la carpeta per setmana o, si fas servir Git, un *commit* amb etiqueta per a cada una.
    3. El **document d'anàlisi i disseny**: requisits, casos d'ús, descomposició en funcions, estructura de les dades i taula de proves.
    4. El fitxer **`README.md`** i el **manual d'usuari**.
    5. La **fitxa de revisió amb IA** i la **declaració d'ús de la IA** ([P.6](#p6-us-guiat-de-la-intelligencia-artificial)).
    6. Una **presentació** de 5 minuts amb l'aplicació en funcionament i una pregunta individual.

## P.1. Requisits mínims

La teva aplicació ha de complir aquests deu requisits. Al document, indica on es compleix cada un (nom de la funció o línia).

| # | Requisit | Unitat |
| --- | --- | --- |
| R1 | Funciona a la terminal amb un **menú** que es repeteix fins que l'usuari tria sortir | 4 i 5 |
| R2 | Té almenys **quatre opcions** útils a més de sortir, i una d'elles **calcula** alguna cosa a partir de les dades (un recompte, una mitjana, un màxim, un rànquing…) | 5 i 7 |
| R3 | Guarda les dades en una **taula** (llista de llistes) o en una llista de diccionaris, amb **dades d'exemple** inicials | 7 |
| R4 | **Manipula cadenes**: valida, normalitza, cerca o dona format al text | 6 |
| R5 | El codi està organitzat en **funcions** amb paràmetres i `return`: almenys **sis**, cada una amb una sola feina i amb *docstring*. Fora de les funcions només hi ha constants i la crida al programa principal | 10 |
| R6 | Almenys **tres funcions «pures»**, que no fan `input()` ni `print()`, reben dades i en retornen un resultat | 10 |
| R7 | **Valida totes les entrades** amb `try`…`except` i condicions: el programa **no s'atura mai** amb un error, escrigui el que escrigui l'usuari | 9 |
| R8 | Un fitxer de **proves automàtiques** amb almenys **10 `assert`** sobre les funcions pures, amb casos normals, límit i incorrectes | 8 i 10 |
| R9 | Codi **llegible**: capçalera, noms descriptius, constants amb nom i comentaris útils | 9 |
| R10 | **`README.md`** i **manual d'usuari** que corresponen a la versió que lliures | 9 |

!!! info "I les dades, es perden en tancar el programa?"
    Sí. Guardar les dades en fitxers o en una base de dades és un contingut de PTD II. Per això són importants les **dades d'exemple**: et permeten provar el programa sense haver d'escriure-les cada vegada.

## P.2. Idees de projecte

Pots triar una d'aquestes propostes o proposar-ne una de pròpia, que haurà d'aprovar el professor a la sessió 1. El préstec de calculadores no es pot triar, perquè és l'[exemple resolt](#p3-exemple-resolt-el-prestec-de-calculadores).

| Projecte | Descripció |
| --- | --- |
| **Biblioteca d'aula** | Alta i baixa de llibres, préstecs i devolucions, consulta de quins llibres té cada alumne i quins estan disponibles. |
| **Quadern de notes** | Taula d'alumnes × activitats: introduir i modificar notes, mitjanes per alumne i per activitat, llistat ordenat, estadístiques del grup. |
| **Joc de preguntes** | Banc de preguntes per categories, partida amb preguntes a l'atzar, puntuació, rànquing de jugadors de la sessió. |
| **Penjat** | Paraules per categories i nivells de dificultat, dibuix del penjat amb caràcters, lletres ja provades, partides de dos jugadors. |
| **Tres en ratlla** | Tauler de 3 × 3, dos jugadors o contra l'ordinador (jugades a l'atzar), detecció de guanyador i d'empat, marcador. |
| **Caixa forta de missatges** | Xifratge i desxifratge amb Cèsar i Vigenère, trencament per força bruta, anàlisi de freqüència de lletres. |
| **Inventari d'una botiga** | Productes amb preu i estoc, entrades i vendes, avisos d'estoc baix, tiquet de venda amb format. |
| **Reserves de l'aula d'informàtica** | Taula de dies × hores, reservar i anul·lar franges, visualitzar la setmana, impedir reserves dobles. |
| **Analitzador de dades d'un dispositiu** | Una llista de lectures d'una micro:bit o de l'mBot2 (temperatures, temps de reacció, distàncies…) escrita al codi com a dades d'exemple: afegir i esborrar lectures, estadístiques, lectures fora de rang, gràfica de barres amb caràcters. Lliga amb el [projecte del 2n trimestre](projecte-2t-dispositius.md). |
| **Torneig de l'institut** | Equips, partits i resultats d'un torneig de l'esplai: introduir resultats, classificació amb punts i diferència de gols, màxims golejadors. |

!!! tip "Com triar bé"
    Tria un projecte que puguis acabar en tres setmanes. És molt millor una aplicació petita que funciona del tot que una de gran a mitges. Si en tens una de massa gran, deixa les funcions extra per a l'**ampliació** de la sessió 9.

## P.3. Exemple resolt: el préstec de calculadores

Als exercicis de la [unitat 8](u8-exercicis.md) vas analitzar el cas del departament de Matemàtiques, que té **30 calculadores** i vol saber qui té cada una. Aquí el tens programat, tal com hauria de quedar la versió 3 d'un projecte (sense l'ampliació). Fixa't en com està organitzat més que no en què fa.

**Requisits que compleix** (de l'anàlisi de la unitat 8):

- RF1. Prestar una calculadora a un alumne. No es pot prestar una calculadora que ja està prestada.
- RF2. Cada alumne pot tenir com a màxim una calculadora prestada alhora.
- RF3. Tornar una calculadora.
- RF4. Veure les calculadores prestades, ordenades pel número.
- RF5. Cercar quina calculadora té un alumne.
- RNF1. El programa no s'atura mai per una dada incorrecta.

**Estructura de les dades.** `calculadores` és una taula amb una fila per calculadora: `[número, nom de qui la té]`. Si està lliure, el nom és la cadena buida. Com que la calculadora 1 és a la fila 0, la calculadora `n` és sempre a `taula[n - 1]`.

**Descomposició.** Les funcions de dalt no fan `input()` ni `print()` (són pures i es poden provar amb `assert`); les de baix parlen amb l'usuari.

| Funció | Què fa | Pura? |
| --- | --- | --- |
| `crea_calculadores(quantes)` | Crea la taula amb totes les calculadores lliures | Sí |
| `normalitza_nom(text)` | `"  aina   FERRER "` → `"Aina Ferrer"` | Sí |
| `cerca_per_alumne(taula, nom)` | Número de la calculadora de l'alumne, o 0 | Sí |
| `presta(taula, numero, nom)` | Fa el préstec si es pot i retorna el missatge | Sí (modifica la taula, però no parla amb l'usuari) |
| `torna(taula, numero)` | Torna la calculadora i retorna el missatge | Sí (com l'anterior) |
| `compta_prestades(taula)` | Quantes n'hi ha de prestades | Sí |
| `llegeix_enter(missatge, minim, maxim)` | Demana un enter fins que és correcte | No |
| `mostra_prestades(taula)` | Escriu la llista de prestades | No |
| `principal()` | El menú | No |

```python title="prestecs.py"
"""
Programa:    Préstec de calculadores (versió 3)
Autoria:     Exemple resolt de la web de PTD I
Descripció:  Porta el control de les calculadores que el departament
             de Matemàtiques deixa a l'alumnat: qui en té cada una,
             quines són lliures i quines s'han prestat.
"""

NUM_CALCULADORES = 30
LLIURE = ""          # una calculadora sense ningú té el nom buit


def crea_calculadores(quantes):
    """Retorna una taula amb una fila [número, nom] per calculadora, totes lliures."""
    taula = []
    for numero in range(1, quantes + 1):
        taula.append([numero, LLIURE])
    return taula


def normalitza_nom(text):
    """Treu els espais sobrers i posa la primera lletra de cada paraula en majúscula."""
    return " ".join(text.split()).title()


def cerca_per_alumne(taula, nom):
    """Retorna el número de la calculadora que té l'alumne, o 0 si no en té cap."""
    for fila in taula:
        if fila[1] == nom:
            return fila[0]
    return 0


def presta(taula, numero, nom):
    """Intenta prestar la calculadora i retorna un missatge per a l'usuari.

    El número ha d'estar entre 1 i el total (el menú ja ho comprova).
    """
    if nom == "":
        return "Cal escriure el nom de l'alumne."
    ja_en_te = cerca_per_alumne(taula, nom)
    if ja_en_te != 0:
        return f"{nom} ja té la calculadora {ja_en_te}."
    fila = taula[numero - 1]
    if fila[1] != LLIURE:
        return f"La calculadora {numero} ja la té {fila[1]}."
    fila[1] = nom
    return f"Calculadora {numero} prestada a {nom}."


def torna(taula, numero):
    """Marca la calculadora com a lliure i retorna un missatge per a l'usuari."""
    fila = taula[numero - 1]
    if fila[1] == LLIURE:
        return f"La calculadora {numero} no estava prestada."
    nom = fila[1]
    fila[1] = LLIURE
    return f"{nom} ha tornat la calculadora {numero}."


def compta_prestades(taula):
    """Retorna quantes calculadores estan prestades."""
    prestades = 0
    for fila in taula:
        if fila[1] != LLIURE:
            prestades += 1
    return prestades


def llegeix_enter(missatge, minim, maxim):
    """Demana un enter entre minim i maxim fins que l'usuari n'escrigui un de correcte."""
    while True:
        text = input(missatge).strip()
        try:
            valor = int(text)
        except ValueError:
            print(f"«{text}» no és un número. Escriu un número de {minim} a {maxim}.")
            continue
        if minim <= valor <= maxim:
            return valor
        print(f"El número ha de ser de {minim} a {maxim}.")


def mostra_prestades(taula):
    """Escriu les calculadores prestades, ordenades pel número."""
    if compta_prestades(taula) == 0:
        print("No hi ha cap calculadora prestada.")
        return
    print(f"{'Núm.':>4}  Alumne")
    for fila in taula:
        if fila[1] != LLIURE:
            print(f"{fila[0]:>4}  {fila[1]}")


def principal():
    """Mostra el menú i executa les opcions fins que l'usuari tria sortir."""
    calculadores = crea_calculadores(NUM_CALCULADORES)
    while True:
        prestades = compta_prestades(calculadores)
        print()
        print(f"=== PRÉSTEC DE CALCULADORES ({prestades} de {NUM_CALCULADORES} prestades) ===")
        print("1. Prestar una calculadora")
        print("2. Tornar una calculadora")
        print("3. Veure les calculadores prestades")
        print("4. Cercar la calculadora d'un alumne")
        print("0. Sortir")
        opcio = input("Tria una opció: ").strip()

        if opcio == "1":
            nom = normalitza_nom(input("Nom de l'alumne: "))
            if nom == "":
                print("Cal escriure el nom de l'alumne.")
            else:
                numero = llegeix_enter("Número de calculadora: ", 1, NUM_CALCULADORES)
                print(presta(calculadores, numero, nom))
        elif opcio == "2":
            numero = llegeix_enter("Número de calculadora: ", 1, NUM_CALCULADORES)
            print(torna(calculadores, numero))
        elif opcio == "3":
            mostra_prestades(calculadores)
        elif opcio == "4":
            nom = normalitza_nom(input("Nom de l'alumne: "))
            numero = cerca_per_alumne(calculadores, nom)
            if numero == 0:
                print(f"{nom} no té cap calculadora.")
            else:
                print(f"{nom} té la calculadora {numero}.")
        elif opcio == "0":
            if prestades == 1:
                print("Atenció: queda 1 calculadora per tornar.")
            elif prestades > 1:
                print(f"Atenció: queden {prestades} calculadores per tornar.")
            print("Fins aviat!")
            break
        else:
            print("Opció no vàlida. Escriu el número d'una de les opcions del menú.")


if __name__ == "__main__":
    principal()
```

```python title="proves_prestecs.py"
"""Proves automàtiques de les funcions de prestecs.py que no demanen dades."""
from prestecs import crea_calculadores, normalitza_nom, cerca_per_alumne
from prestecs import presta, torna, compta_prestades

# Taula petita per provar: 3 calculadores lliures
taula = crea_calculadores(3)
assert taula == [[1, ""], [2, ""], [3, ""]]
assert compta_prestades(taula) == 0

# Normalitzar noms
assert normalitza_nom("  aina   FERRER ") == "Aina Ferrer"
assert normalitza_nom("") == ""

# Cas normal i casos límit (la primera i la darrera calculadora)
assert presta(taula, 1, "Aina") == "Calculadora 1 prestada a Aina."
assert presta(taula, 3, "Biel") == "Calculadora 3 prestada a Biel."
assert compta_prestades(taula) == 2
assert cerca_per_alumne(taula, "Biel") == 3
assert cerca_per_alumne(taula, "Joan") == 0

# Regles del departament: una calculadora per alumne i cap préstec doble
assert presta(taula, 2, "Aina") == "Aina ja té la calculadora 1."
assert presta(taula, 1, "Joan") == "La calculadora 1 ja la té Aina."
assert presta(taula, 2, "") == "Cal escriure el nom de l'alumne."

# Tornar
assert torna(taula, 1) == "Aina ha tornat la calculadora 1."
assert torna(taula, 1) == "La calculadora 1 no estava prestada."
assert compta_prestades(taula) == 1

print("Totes les proves són correctes.")
```

Si executes `proves_prestecs.py` a VS Code, escriu `Totes les proves són correctes.` Si una prova fallàs, el programa s'aturaria amb un `AssertionError` a la línia de la prova. La línia `if __name__ == "__main__":` (vista a l'exercici B10.42 del [banc de la unitat 10](u10-exercicis.md)) fa que, en importar `prestecs.py` des del fitxer de proves, no s'obri el menú.

!!! question "Pregunta E.1. Llegir l'exemple"
    1. Per què `presta` **retorna** el missatge en lloc d'escriure'l amb `print()`?
    2. A l'opció 1 del menú, per què es comprova que el nom no sigui buit **abans** de demanar el número?
    3. Quina línia faries servir per comprovar que el programa compleix el requisit RF2?

    ??? success "Solució"
        1. Perquè així es pot **provar amb `assert`** comparant el missatge retornat amb l'esperat, sense haver de mirar la pantalla. Qui decideix si s'escriu (i on) és el menú.
        2. Per **usabilitat**: si el nom és buit, no té sentit fer escriure el número a l'usuari per dir-li després que falta el nom. La funció `presta` també ho comprova, perquè una funció no s'ha de refiar de qui la crida.
        3. `assert presta(taula, 2, "Aina") == "Aina ja té la calculadora 1."` a `proves_prestecs.py`: comprova que la mateixa alumna no en pot treure una segona.

## P.4. Fases i calendari

El projecte segueix una **metodologia àgil** com les de la [unitat 8](u8-cicle-de-vida.md#832-metodologies-agils): en lloc de fer tota l'anàlisi, després tot el codi i al final totes les proves, fas tres **iteracions** curtes. Cada setmana acaba amb una versió que funciona, encara que tengui poques opcions.

<figure markdown="span">
  ![Calendari del projecte en tres iteracions d'una setmana i una presentació. Iteració 1, sessions 1 a 4: anàlisi, disseny, menú i primera opció; acaba amb la versió 1. Iteració 2, sessions 5 a 8: opcions amb funcions, validació, proves automàtiques i revisió del codi amb IA; acaba amb la versió 2. Iteració 3, sessions 9 a 12: ampliació pròpia, prova amb un usuari, documentació i lliurament de la versió 3. Després, la presentació amb una pregunta individual.](img/projecte-final-iteracions.svg){ width="760" }
  <figcaption>El projecte en tres iteracions. Les sessions 1 i 2 necessiten el vistiplau del professor abans de continuar.</figcaption>
</figure>

| Sessió | Setmana | Fase | Què has de tenir en acabar |
| --- | --- | --- | --- |
| 1 | 24-28 de maig | Tria i anàlisi | Projecte triat; requisits RF/RNF numerats i tres casos d'ús. **Vistiplau** |
| 2 | | Disseny | Taula de funcions (com la de l'exemple), estructura de les dades i esbós del menú. **Vistiplau** |
| 3 | | Implementació | Menú que funciona amb opcions buides i dades d'exemple |
| 4 | | Implementació i proves | Una opció completa (normalment, mostrar les dades). **Versió `v1`** |
| 5 | 31 de maig - 4 de juny | Implementació | La resta d'opcions del R2, cada una amb les seves funcions |
| 6 | | Validació | Totes les entrades validades (`llegeix_enter` o semblants). El programa no s'atura mai |
| 7 | | Proves | Fitxer de proves amb 10 `assert` o més, que passen tots |
| 8 | | Revisió amb IA | Fitxa de revisió completada ([P.6](#p6-us-guiat-de-la-intelligencia-artificial)) i canvis aplicats. **Versió `v2`** |
| 9 | 7-11 de juny | Ampliació | Una funció nova pensada per tu, amb les seves proves |
| 10 | | Prova amb un usuari | Un company fa servir l'aplicació sense mirar el codi; apuntes on s'encalla i ho corregeixes |
| 11 | | Documentació | `README.md`, manual d'usuari, taula de proves i declaració de la IA |
| 12 | | Lliurament | Repàs de la [llista de comprovació](#p7-llista-de-comprovacio-abans-de-lliurar), assaig de la presentació. **Versió `v3`** |
| — | 14-18 de juny | Presentació | 5 minuts i una pregunta individual |

!!! warning "Si es perd alguna sessió"
    Les dates suposen 4 sessions per setmana. Si un festiu o un dia de lliure disposició del centre fa perdre una sessió, s'ajunten la 9 (ampliació) i la 10 (prova amb un usuari): l'ampliació passa a ser més petita, però no es retalla mai la prova ni la documentació.

### Com guardar les versions

Al final de les sessions 4, 8 i 12, copia la carpeta del projecte amb el nom de la versió (`calculadores-v1`, `calculadores-v2`…) i no la tornis a tocar. Si a la [unitat 8](u8-cicle-de-vida.md#86-control-de-versions-i-treball-en-equip) vas aprendre a fer servir **Git**, pots fer un *commit* cada sessió i marcar les versions amb una etiqueta (`git tag v1`). En tots dos casos, a la presentació has de poder ensenyar com ha canviat el programa d'una versió a l'altra.

### La taula de proves

A més de les proves automàtiques, que proven les funcions pures, fes una **taula de proves de l'aplicació** com la de la unitat 8, provant-la com ho faria un usuari. Calen almenys **12 proves**, dues per opció del menú com a mínim, amb casos normals, límit i incorrectes.

| # | Opció | Què escric | Resultat esperat | Resultat obtingut | Correcte? |
| --- | --- | --- | --- | --- | --- |
| 1 | 1. Prestar | Aina, 7 | `Calculadora 7 prestada a Aina.` | … | … |
| 2 | 1. Prestar | Biel, `set` | Torna a demanar el número, sense error | … | … |
| 3 | 1. Prestar | Biel, 31 | `El número ha de ser de 1 a 30.` | … | … |
| 4 | 2. Tornar | 30 (lliure) | `La calculadora 30 no estava prestada.` | … | … |

## P.5. Com treballar a cada sessió

1. **Comença llegint** què has de tenir en acabar la sessió (taula del P.4).
2. **Programa per parts**: una funció, una prova. No passis a la següent funció fins que l'anterior funcioni.
3. **Executa les proves** (`proves_…py`) cada vegada que canvies una funció. Si alguna falla, l'has trencada tu: arregla-ho abans de continuar.
4. **Acaba amb una versió que funcioni**, encara que tengui menys coses. Apunta al document, en una línia, què has fet i què queda pendent.

!!! tip "Esquelet per començar"
    Pots partir d'aquest esquelet i adaptar-lo al teu projecte. Ja té l'estructura de l'exemple: constants, funcions pures, funcions que parlen amb l'usuari i el menú.

    ```python
    """
    Programa:    [Nom de l'aplicació]
    Autoria:     [Nom i llinatges]
    Data:        [Data]
    Descripció:  [Què fa l'aplicació, en una o dues frases]
    """

    # --- Funcions pures (es proven amb assert) ---

    def dades_exemple():
        """Retorna la taula amb les dades d'exemple. Cada fila és [títol, autor, disponible]."""
        return [
            ["El Petit Príncep", "Antoine de Saint-Exupéry", True],
            ["Mecanoscrit del segon origen", "Manuel de Pedrolo", True],
        ]


    # --- Funcions que parlen amb l'usuari ---

    def mostra_llibres(llibres):
        """Escriu la llista de llibres amb el seu estat."""
        if len(llibres) == 0:
            print("No hi ha cap llibre.")
        for i in range(len(llibres)):
            if llibres[i][2]:
                estat = "disponible"
            else:
                estat = "prestat"
            print(f"{i + 1:>2}. {llibres[i][0]:<32} {llibres[i][1]:<28} {estat}")


    def principal():
        """Mostra el menú i executa les opcions fins que l'usuari tria sortir."""
        llibres = dades_exemple()
        while True:
            print()
            print("=== BIBLIOTECA D'AULA ===")
            print("1. Veure els llibres")
            print("0. Sortir")
            opcio = input("Tria una opció: ").strip()
            if opcio == "1":
                mostra_llibres(llibres)
            elif opcio == "0":
                print("Fins aviat!")
                break
            else:
                print("Opció no vàlida. Escriu el número d'una de les opcions del menú.")


    if __name__ == "__main__":
        principal()
    ```

## P.6. Ús guiat de la intel·ligència artificial

En aquest projecte la IA no és prohibida, però tampoc no pot fer la feina per tu. L'avaluació es fa sobre **el que tu saps fer**: a la presentació, el professor et demanarà que expliquis o canviïs qualsevol part del codi, sense ajuda.

| Ús | Permès? |
| --- | --- |
| Demanar que **expliqui un missatge d'error** o per què una línia no fa el que esperes | Sí, declarant-ho |
| Demanar **idees de casos de prova** (després els escrius i els comproves tu) | Sí, declarant-ho |
| Demanar **dades d'exemple** inventades (noms de productes, preguntes d'un joc…) | Sí, declarant-ho |
| **Revisar una funció que ja has escrit** seguint la fitxa d'aquest apartat | Sí, i és **obligatori** a la sessió 8 |
| Revisar la **redacció** del `README.md` o del manual | Sí, declarant-ho |
| Demanar que escrigui el **programa**, una **opció del menú** o una **funció sencera** | No |
| Demanar que faci l'**anàlisi** (requisits, casos d'ús) o la **descomposició** | No |

### La revisió del codi amb IA (sessió 8)

Els programadors demanen a altres persones que llegeixin el seu codi abans de donar-lo per bo: és una **revisió de codi**. A la sessió 8 faràs una revisió d'una de les teves funcions amb un assistent d'IA, en quatre passes:

1. **Tria una funció** teva que no sigui trivial (amb un bucle o diverses condicions).
2. **Demana la revisió** amb una petició com aquesta, sense canviar-ne les condicions:

    ```text
    Som alumne de 1r de Batxillerat i aprenc Python. Revisa aquesta funció del meu
    projecte. NO me la tornis a escriure. Digues-me, com a màxim, tres problemes
    possibles (errors, casos que no controla o coses poc clares) i, per a cada un,
    un cas de prova concret que el demostri.

    [enganxa aquí la funció i la seva docstring]
    ```

3. **Comprova cada suggeriment** amb una prova: escriu l'`assert` o executa el cas que diu la IA. La IA s'equivoca sovint: pot veure problemes que no hi són i inventar funcions de Python que no existeixen.
4. **Decideix i anota** a la fitxa si l'acceptes o el rebutges, i per què.

| Suggeriment de la IA | Cas de prova que he executat | Resultat | Accept? Per què? | Canvi que he fet (si n'hi ha) |
| --- | --- | --- | --- | --- |
| … | … | … | … | … |

!!! note "Declaració d'ús de la IA (al final del document)"
    Per a **cada** ús, indica: quina eina, quan (sessió), per a què, què li vas demanar (una frase) i què vas canviar o comprovar del que va respondre. Si no l'has feta servir més que a la sessió 8, escriu-ho. Un ús permès i no declarat compta com a no permès.

!!! warning "Si no pots fer servir cap assistent d'IA"
    Fes la revisió de la sessió 8 amb un company o una companya, amb les mateixes quatre passes: ell o ella fa el paper de revisor i tu comproves cada suggeriment amb una prova. La rúbrica la valora igual.

## P.7. Llista de comprovació abans de lliurar

- [ ] L'aplicació s'executa sense errors des del principi i té dades d'exemple.
- [ ] Es compleixen els deu requisits del [P.1](#p1-requisits-minims) i al document hi diu on es compleix cada un.
- [ ] He provat totes les opcions del menú amb dades incorrectes (lletres, números fora de rang, text buit) i el programa no s'atura mai.
- [ ] Fora de les funcions només hi ha constants i la crida a `principal()`.
- [ ] Cada funció té una sola feina i una *docstring* que la descriu.
- [ ] El fitxer de proves té 10 `assert` o més i passen tots.
- [ ] La taula de proves de l'aplicació té 12 proves o més.
- [ ] Hi ha una ampliació pròpia, explicada al document.
- [ ] Hi ha les tres versions (`v1`, `v2`, `v3`).
- [ ] La fitxa de revisió amb IA i la declaració estan completes.
- [ ] El `README.md` i el manual d'usuari corresponen a la versió que lliur.
- [ ] Sé explicar qualsevol línia del codi i fer-hi un canvi petit sense ajuda.

## P.8. Exercicis de preparació

Exercicis per fer abans del projecte i durant les primeres sessions. Totes les solucions s'han executat amb Python 3. Les funcions que llegeixen del teclat s'han provat simulant les respostes de l'usuari.

### A. Llegir i entendre l'exemple

!!! example "F.1 ★ Cada requisit, a la seva funció"
    Digues quina funció de `prestecs.py` s'encarrega de cada requisit: RF1 (no prestar-ne una de prestada), RF2 (una per alumne), RF4 (veure-les ordenades) i RNF1 (no aturar-se mai).

    ??? success "Solució"
        | Requisit | Funció | Com |
        | --- | --- | --- |
        | RF1 | `presta` | `if fila[1] != LLIURE: return "La calculadora … ja la té …"` |
        | RF2 | `presta`, amb l'ajuda de `cerca_per_alumne` | Si l'alumne ja en té una, no se'n fa el préstec |
        | RF4 | `mostra_prestades` | Recorre la taula en ordre, i la taula ja està ordenada pel número |
        | RNF1 | `llegeix_enter` | `try`…`except ValueError` i comprovació del rang |

        RF4 no necessita ordenar res: com que la fila `i` és sempre la calculadora `i + 1`, recórrer la taula ja dona l'ordre. Triar bé l'estructura de les dades estalvia feina.

!!! example "F.2 ★ Traça de les funcions"
    Què escriu aquest programa?

    ```python
    from prestecs import crea_calculadores, presta, torna, compta_prestades

    t = crea_calculadores(3)
    print(presta(t, 2, "Marta"))
    print(presta(t, 2, "Pau"))
    print(presta(t, 1, "Marta"))
    print(torna(t, 3))
    print(compta_prestades(t), t)
    ```

    ??? success "Solució"
        ```text
        Calculadora 2 prestada a Marta.
        La calculadora 2 ja la té Marta.
        Marta ja té la calculadora 2.
        La calculadora 3 no estava prestada.
        1 [[1, ''], [2, 'Marta'], [3, '']]
        ```

        Al tercer `presta`, la calculadora 1 és lliure, però Marta ja en té una: s'aplica el RF2. La comprovació de l'alumne es fa abans que la de la calculadora.

!!! example "F.3 ★ Un error de la versió 2"
    A la versió 2 de l'exemple, l'opció de sortir era així. Amb dues calculadores prestades funciona bé. Quin error hi ha? Com el detectaries amb la taula de proves? Corregeix-lo.

    ```python
    elif opcio == "0":
        if prestades > 0:
            print(f"Atenció: queden {prestades} calculadores per tornar.")
        print("Fins aviat!")
        break
    ```

    ??? success "Solució"
        Amb **una** calculadora prestada escriu `Atenció: queden 1 calculadores per tornar.` El programa no falla, però el missatge és incorrecte. Es detecta amb un **cas límit**: sortir amb exactament una calculadora prestada (a més de 0 i de 2).

        ```python
        elif opcio == "0":
            if prestades == 1:
                print("Atenció: queda 1 calculadora per tornar.")
            elif prestades > 1:
                print(f"Atenció: queden {prestades} calculadores per tornar.")
            print("Fins aviat!")
            break
        ```

        Aquest error és real: va sortir provant l'exemple abans de publicar-lo.

### B. Funcions per llegir dades

!!! example "F.4 ★ Llegir una opció"
    Escriu `llegeix_opcio(missatge, opcions)`, que demana un text fins que l'usuari escriu un dels elements de la llista `opcions`. Si s'equivoca, li recorda quines són les opcions. Per exemple, `llegeix_opcio("Tria: ", ["1", "2", "0"])`.

    ??? success "Solució"
        ```python
        def llegeix_opcio(missatge, opcions):
            """Demana una opció fins que l'usuari n'escrigui una de la llista."""
            while True:
                opcio = input(missatge).strip()
                if opcio in opcions:
                    return opcio
                print("Opció no vàlida. Les opcions són:", ", ".join(opcions))
        ```

        Si l'usuari escriu `7`, després res i després `2`:

        ```text
        Tria: 7
        Opció no vàlida. Les opcions són: 1, 2, 0
        Tria: 
        Opció no vàlida. Les opcions són: 1, 2, 0
        Tria: 2
        ```

        No cal `try`: aquí no es converteix res a nombre, només es compara text.

!!! example "F.5 ★★ Llegir un decimal amb coma"
    Escriu `llegeix_decimal(missatge, minim, maxim)` per demanar una nota de 0 a 10. Ha d'acceptar tant `7.5` com `7,5`, perquè a l'aula molts escriuen la coma.

    ??? success "Solució"
        ```python
        def llegeix_decimal(missatge, minim, maxim):
            """Demana un nombre decimal (amb punt o coma) entre minim i maxim."""
            while True:
                text = input(missatge).strip().replace(",", ".")
                try:
                    valor = float(text)
                except ValueError:
                    print("Això no és un nombre.")
                    continue
                if minim <= valor <= maxim:
                    return valor
                print(f"Ha de ser de {minim} a {maxim}.")
        ```

        Amb les respostes `set`, `11` i `7,5`, escriu els dos avisos i retorna `7.5`. El `replace` es fa **abans** de convertir; `continue` torna al començament del bucle.

!!! example "F.6 ★★ Sí o no"
    Escriu `llegeix_si_no(pregunta)`, que retorna `True` si l'usuari respon `s`, `si` o `sí` i `False` si respon `n` o `no`, en majúscules o minúscules. Amb qualsevol altra resposta, torna a preguntar.

    ??? success "Solució"
        ```python
        def llegeix_si_no(pregunta):
            """Retorna True si l'usuari respon que sí i False si respon que no."""
            while True:
                resposta = input(pregunta + " (s/n): ").strip().lower()
                if resposta in ["s", "si", "sí"]:
                    return True
                if resposta in ["n", "no"]:
                    return False
                print("Respon s (sí) o n (no).")
        ```

        Amb `potser` torna a preguntar; amb `SÍ` retorna `True`, perquè `lower()` també passa la `Í` a `í`.

!!! example "F.7 ★★ Treure el codi repetit"
    Aquest menú d'un inventari repeteix tres vegades la mateixa validació. Reescriu-lo amb una sola funció. Quina funció de l'exemple resolt pots reutilitzar?

    ```python
    if opcio == "1":
        while True:
            try:
                quantitat = int(input("Quantitat que entra: "))
                if 1 <= quantitat <= 500:
                    break
                print("Ha de ser d'1 a 500.")
            except ValueError:
                print("Escriu un número.")
        # ... afegeix la quantitat a l'estoc
    elif opcio == "2":
        while True:
            try:
                quantitat = int(input("Quantitat venuda: "))
                if 1 <= quantitat <= 500:
                    break
                print("Ha de ser d'1 a 500.")
            except ValueError:
                print("Escriu un número.")
        # ... resta la quantitat de l'estoc
    # (i l'opció 3 igual, amb el preu de 1 a 1000)
    ```

    ??? success "Solució"
        És exactament `llegeix_enter(missatge, minim, maxim)` de l'exemple. Amb ella, cada opció queda en una línia per llegir la dada:

        ```python
        MAX_QUANTITAT = 500
        MAX_PREU = 1000

        if opcio == "1":
            quantitat = llegeix_enter("Quantitat que entra: ", 1, MAX_QUANTITAT)
            # ... afegeix la quantitat a l'estoc
        elif opcio == "2":
            quantitat = llegeix_enter("Quantitat venuda: ", 1, MAX_QUANTITAT)
            # ... resta la quantitat de l'estoc
        elif opcio == "3":
            preu = llegeix_enter("Preu nou: ", 1, MAX_PREU)
        ```

        Avantatges: si s'ha de canviar el missatge d'error, es canvia en un sol lloc, i els límits són constants amb nom. Amb el codi repetit, és fàcil corregir un error a una opció i oblidar-lo a les altres.

### C. Funcions pures amb taules

!!! example "F.8 ★ Cercar una fila"
    Escriu `cerca_fila(taula, columna, valor)`, que retorna la **posició** de la primera fila que té aquest valor a la columna indicada, o `-1` si no n'hi ha cap. Prova-la amb `assert` amb aquesta taula, també amb una taula buida.

    ```python
    llibres = [["Mecanoscrit del segon origen", "Manuel de Pedrolo", True],
               ["El Petit Príncep", "Antoine de Saint-Exupéry", False]]
    ```

    ??? success "Solució"
        ```python
        def cerca_fila(taula, columna, valor):
            """Retorna la posició de la primera fila amb aquest valor a la columna, o -1."""
            for i in range(len(taula)):
                if taula[i][columna] == valor:
                    return i
            return -1

        assert cerca_fila(llibres, 1, "Antoine de Saint-Exupéry") == 1
        assert cerca_fila(llibres, 2, True) == 0
        assert cerca_fila(llibres, 0, "Tirant lo Blanc") == -1
        assert cerca_fila([], 0, "x") == -1
        ```

        Es retorna `-1` i no `0` perquè 0 és una posició vàlida (la primera fila). A l'exemple resolt, `cerca_per_alumne` sí que pot retornar 0, perquè retorna el **número** de la calculadora, que comença per 1.

!!! example "F.9 ★★ Mitjana d'una columna"
    Escriu `mitjana_columna(taula, columna)`. Si la taula és buida, ha de retornar `None` en lloc d'aturar-se. Comprova-la amb `notes = [["Aina", 7.5, 6], ["Biel", 4, 8], ["Joan", 9, 7]]`.

    ??? success "Solució"
        ```python
        def mitjana_columna(taula, columna):
            """Retorna la mitjana dels valors d'una columna, o None si la taula és buida."""
            if len(taula) == 0:
                return None
            suma = 0
            for fila in taula:
                suma += fila[columna]
            return suma / len(taula)

        assert mitjana_columna(notes, 2) == 7
        assert mitjana_columna([], 1) is None
        ```

        `mitjana_columna(notes, 1)` val `6.833333333333333`: arrodonir-la (`round(…, 2)`) és feina de la funció que la mostra, no d'aquesta. Sense la comprovació inicial, una taula buida provocaria un `ZeroDivisionError`.

!!! example "F.10 ★★ Els millors"
    Escriu `millors(taula, columna, n)`, que retorna una llista amb les `n` files de valor més alt a la columna, de més a menys. Si n'hi ha menys de `n`, les retorna totes. **No pot modificar la taula original.** Prova-la amb `punts = [["Aina", 12], ["Biel", 30], ["Joan", 18], ["Marta", 30]]`.

    ??? success "Solució"
        ```python
        def millors(taula, columna, n):
            """Retorna una llista amb les n files de valor més alt a la columna."""
            copia = taula.copy()
            resultat = []
            while len(resultat) < n and len(copia) > 0:
                posicio_max = 0
                for i in range(1, len(copia)):
                    if copia[i][columna] > copia[posicio_max][columna]:
                        posicio_max = i
                resultat.append(copia.pop(posicio_max))
            return resultat

        assert millors(punts, 1, 2) == [["Biel", 30], ["Marta", 30]]
        assert len(millors(punts, 1, 10)) == 4
        assert len(punts) == 4          # la taula original no ha canviat
        ```

        A cada volta es cerca el màxim del que queda i es treu de la **còpia** amb `pop`. Sense `copy()`, `pop` buidaria la taula de l'aplicació. Amb un empat (Biel i Marta, 30), queda primer el que apareix abans.

!!! example "F.11 ★★ Una fila amb format"
    Escriu `fila_a_text(fila, amples)`, que retorna la fila com a text, amb cada valor alineat a l'esquerra en l'ample que indica la llista `amples` i sense espais al final. Fes-la servir per escriure una capçalera i dues files.

    ??? success "Solució"
        ```python
        def fila_a_text(fila, amples):
            """Retorna la fila com a text, cada valor alineat a l'esquerra en el seu ample."""
            text = ""
            for i in range(len(fila)):
                text += f"{str(fila[i]):<{amples[i]}}"
            return text.rstrip()

        for f in [["Núm.", "Alumne", "Grup"], [7, "Aina Ferrer", "1A"], [12, "Biel", "1B"]]:
            print(fila_a_text(f, [6, 14, 4]))

        assert fila_a_text([7, "Aina", "1A"], [4, 6, 2]) == "7   Aina  1A"
        ```

        ```text
        Núm.  Alumne        Grup
        7     Aina Ferrer   1A
        12    Biel          1B
        ```

        L'ample també pot anar dins les claus del format: `{valor:<{ample}}`. Com que retorna el text i no l'escriu, la funció és pura i es pot provar amb `assert`.

### D. Proves automàtiques

!!! example "F.12 ★ Les proves d'una funció de notes"
    Aquesta funció passa una nota a text. Escriu les proves amb `assert` que en comprovin **totes les fronteres**. Quantes en calen, com a mínim?

    ```python
    def nota_text(nota):
        if nota < 5:
            return "Insuficient"
        elif nota < 6:
            return "Suficient"
        elif nota < 7:
            return "Bé"
        elif nota < 9:
            return "Notable"
        else:
            return "Excel·lent"
    ```

    ??? success "Solució"
        Hi ha quatre fronteres (5, 6, 7 i 9) i cal provar cada una pels dos costats, a més dels extrems 0 i 10:

        ```python
        assert nota_text(0) == "Insuficient"
        assert nota_text(4.99) == "Insuficient"
        assert nota_text(5) == "Suficient"
        assert nota_text(5.99) == "Suficient"
        assert nota_text(6) == "Bé"
        assert nota_text(6.99) == "Bé"
        assert nota_text(7) == "Notable"
        assert nota_text(8.99) == "Notable"
        assert nota_text(9) == "Excel·lent"
        assert nota_text(10) == "Excel·lent"
        ```

        Si algú escrivia `nota <= 5` en lloc de `nota < 5`, només la prova `nota_text(5)` ho detectaria. Per això els casos límit valen més que molts casos normals.

!!! example "F.13 ★★ Una prova que falla: qui s'equivoca?"
    En executar aquestes proves, la segona s'atura amb `AssertionError`. L'error és de la funció o de la prova? Corregeix el que calgui.

    ```python
    def descompte(preu, carnet_jove):
        """Retorna el preu amb un 20 % de descompte si hi ha carnet jove."""
        if carnet_jove:
            return preu * 0.8
        return preu

    assert descompte(10, True) == 8
    assert descompte(0.7, True) == 0.56
    assert descompte(10, False) == 10
    ```

    ??? success "Solució"
        La funció és correcta; la prova no. `0.7 * 0.8` val `0.5599999999999999` a Python, perquè els decimals es guarden en binari amb una petita imprecisió (passa a tots els llenguatges). Amb nombres decimals no s'ha de comparar amb `==`, sinó mirar que la diferència sigui molt petita o arrodonir:

        ```python
        assert abs(descompte(0.7, True) - 0.56) < 0.001
        assert round(descompte(0.7, True), 2) == 0.56
        ```

        Quan una prova falla, no s'ha de canviar la funció de seguida: primer cal mirar si la prova espera el resultat correcte.

!!! example "F.14 ★★ Dissenyar la taula de proves"
    Fes la taula de proves de l'opció **2. Tornar** de l'exemple resolt, amb almenys cinc proves: casos normals, límit i incorrectes.

    ??? success "Solució"
        Comença amb les calculadores 1 i 30 prestades.

        | # | Què escric | Resultat esperat |
        | --- | --- | --- |
        | 1 | 1 (prestada) | `… ha tornat la calculadora 1.` (límit inferior) |
        | 2 | 30 (prestada) | `… ha tornat la calculadora 30.` (límit superior) |
        | 3 | 1, una altra vegada | `La calculadora 1 no estava prestada.` |
        | 4 | 0 i després 31 | `El número ha de ser de 1 a 30.` dues vegades, sense error |
        | 5 | `u`, després res (Intro) | `«u» no és un número…` i `«» no és un número…` |
        | 6 | `-5` | `El número ha de ser de 1 a 30.` (`int("-5")` sí que funciona) |

        La prova 6 és interessant: `-5` és un enter vàlid per a Python, de manera que no salta l'`except`; l'atura la comprovació del rang.

### E. La IA com a revisora

!!! example "F.15 ★★ Una proposta de la IA amb trampa"
    Un alumne va demanar a un assistent d'IA una funció per validar noms i en va rebre aquesta. Prova-la amb `"Aina"`, `"Aina Ferrer"`, `"Joan-Pere"`, `"Neus d'Alòs"` i `"Àngel"`. Quins problemes té? Escriu-ne una versió millor i les seves proves.

    ```python
    def nom_valid(nom):
        return nom.isalpha() and len(nom) >= 2
    ```

    ??? success "Solució"
        | Nom | Resultat | Correcte? |
        | --- | --- | --- |
        | `"Aina"` | `True` | Sí |
        | `"Aina Ferrer"` | `False` | **No**: l'espai no és una lletra |
        | `"Joan-Pere"` | `False` | **No**: el guionet |
        | `"Neus d'Alòs"` | `False` | **No**: l'espai i l'apòstrof |
        | `"Àngel"` | `True` | Sí: `isalpha()` accepta lletres amb accent |

        La funció rebutja molts noms reals. A més, no té *docstring*. Una versió millor compta les lletres i accepta espais, guionets i apòstrofs:

        ```python
        def nom_valid(nom):
            """Accepta lletres (també amb accent), espais, guionets i apòstrofs; mínim 2 lletres."""
            lletres = 0
            for c in nom:
                if c.isalpha():
                    lletres += 1
                elif c not in " -'’":
                    return False
            return lletres >= 2

        assert nom_valid("Aina Ferrer")
        assert nom_valid("Joan-Pere")
        assert nom_valid("Neus d'Alòs")
        assert not nom_valid("A")
        assert not nom_valid("Aina2")
        assert not nom_valid("--")
        assert not nom_valid("")
        ```

        La lliçó: el codi de la IA **sembla** correcte i funciona amb el primer cas que proves. Només una bona taula de proves en mostra els problemes.

!!! example "F.16 ★★ `isdigit()` no és suficient"
    Per llegir una edat, la IA va proposar això, «més senzill que `try`». Prova-ho amb `"17"`, `"-3"`, `" 17"` i `"²"` (el dos petit de «metres²»). Què passa? És millor que `try`?

    ```python
    def llegeix_edat(text):
        if text.isdigit():
            return int(text)
        return None
    ```

    ??? success "Solució"
        | Text | Resultat |
        | --- | --- |
        | `"17"` | `17` |
        | `"-3"` | `None` (el signe no és una xifra) |
        | `" 17"` | `None` (l'espai no és una xifra; caldria `strip()`) |
        | `"²"` | **`ValueError`**: `"²".isdigit()` és `True`, però `int("²")` falla |

        L'últim cas atura el programa, que és just el que es volia evitar. `try`…`except ValueError` és més segur perquè pregunta directament a `int()` si pot convertir el text. Si s'ha de provar un suggeriment, val la pena cercar casos rars com aquest: la IA proposa el que sol funcionar, no el que sempre funciona.

!!! example "F.17 ★★ Revisar una declaració d'ús de la IA"
    Aquesta declaració és incompleta. Què hi falta, segons el [P.6](#p6-us-guiat-de-la-intelligencia-artificial)? Reescriu-la.

    > He fet servir la IA per ajudar-me amb el programa i amb els errors.

    ??? success "Solució"
        No diu quina eina, quan, què es va demanar exactament, ni què es va canviar o comprovar. «Ajudar-me amb el programa» també podria ser un ús no permès. Una declaració completa seria, per exemple:

        > - **Sessió 6**, [nom de l'assistent]: li vaig demanar què volia dir `IndexError: list index out of range` a la línia 48. Em va explicar que accedia a la posició 30 d'una llista de 30 elements. Vaig corregir `taula[numero]` per `taula[numero - 1]` i vaig afegir una prova amb la calculadora 30.
        > - **Sessió 8**, [nom de l'assistent]: revisió de `presta` amb la fitxa del P.6. Vaig acceptar 1 dels 3 suggeriments (vegeu la fitxa).
        > - No l'he feta servir per escriure codi, ni per a l'anàlisi ni per al disseny.

### F. Reptes

!!! example "F.18 ★★★ L'historial d'operacions"
    Amplia el préstec de calculadores amb un **historial**: cada préstec o devolució s'afegeix com a text a una llista, i una opció nova mostra les cinc últimes operacions, de la més nova a la més antiga. Escriu les funcions pures `registra(historial, text)` i `darreres(historial, n)` amb les seves proves. Pensa en els casos límit.

    ??? success "Solució"
        ```python
        def registra(historial, text):
            """Afegeix una operació al final de l'historial."""
            historial.append(text)


        def darreres(historial, n):
            """Retorna una llista amb les n darreres operacions, de la més nova a la més antiga."""
            resultat = []
            i = len(historial) - 1
            while i >= 0 and len(resultat) < n:
                resultat.append(historial[i])
                i -= 1
            return resultat


        h = []
        assert darreres(h, 5) == []                 # historial buit
        for k in range(1, 8):
            registra(h, f"op{k}")
        assert darreres(h, 3) == ["op7", "op6", "op5"]
        assert len(darreres(h, 20)) == 7            # en demana més dels que hi ha
        assert darreres(h, 20)[-1] == "op1"
        assert darreres(h, 0) == []
        ```

        Al menú, després de `print(presta(...))`, s'hi afegiria `registra(historial, missatge)`, guardant abans el missatge en una variable. Així l'historial guarda exactament el que ha vist l'usuari, també els préstecs que no s'han pogut fer.

!!! example "F.19 ★★★ Préstecs per grup"
    Ara cada préstec guarda també el grup: `[número, nom, grup]`. Escriu `prestecs_per_grup(prestecs)`, que retorna un **diccionari** `{grup: quantes}`, i `grup_amb_mes(recompte)`, que retorna el grup amb més préstecs (o `""` si no n'hi ha cap). Prova-les amb:

    ```python
    pr = [[7, "Aina", "1A"], [12, "Biel", "1B"], [3, "Marta", "1A"],
          [21, "Pau", "1C"], [9, "Neus", "1A"]]
    ```

    ??? success "Solució"
        ```python
        def prestecs_per_grup(prestecs):
            """Retorna un diccionari {grup: quantes calculadores té prestades}."""
            recompte = {}
            for fila in prestecs:
                grup = fila[2]
                if grup in recompte:
                    recompte[grup] += 1
                else:
                    recompte[grup] = 1
            return recompte


        def grup_amb_mes(recompte):
            """Retorna el grup amb més préstecs, o "" si el diccionari és buit."""
            millor = ""
            for grup in recompte:
                if millor == "" or recompte[grup] > recompte[millor]:
                    millor = grup
            return millor


        assert prestecs_per_grup(pr) == {"1A": 3, "1B": 1, "1C": 1}
        assert prestecs_per_grup([]) == {}
        assert grup_amb_mes({"1A": 3, "1B": 1}) == "1A"
        assert grup_amb_mes({}) == ""
        ```

        És el patró del comptador amb diccionari de la [unitat 7](u7-arrays.md). Separar el recompte (una funció) i la decisió (una altra) fa que cada una sigui fàcil de provar.

!!! example "F.20 ★★★ El préstec com a classe (unitat 11)"
    El departament de Física també vol el programa per a les seves 10 calculadores. Escriu una classe `Prestec` amb els mètodes `presta(numero, nom)` i `torna(numero)`, que retornen `True` o `False` segons si s'ha pogut fer, i `prestades()`. Crea un objecte per a Matemàtiques (30) i un per a Física (10) i comprova que no es barregen.

    ??? success "Solució"
        ```python
        class Prestec:
            """Control de les calculadores: cada una lliure ("") o amb el nom de qui la té."""

            def __init__(self, quantes):
                self.total = quantes
                self.taula = []
                for numero in range(1, quantes + 1):
                    self.taula.append([numero, ""])

            def presta(self, numero, nom):
                if self.taula[numero - 1][1] != "":
                    return False
                self.taula[numero - 1][1] = nom
                return True

            def torna(self, numero):
                if self.taula[numero - 1][1] == "":
                    return False
                self.taula[numero - 1][1] = ""
                return True

            def prestades(self):
                quantes = 0
                for fila in self.taula:
                    if fila[1] != "":
                        quantes += 1
                return quantes


        mates = Prestec(30)
        fisica = Prestec(10)
        assert mates.presta(5, "Aina")
        assert not mates.presta(5, "Biel")
        assert mates.prestades() == 1 and fisica.prestades() == 0
        assert mates.torna(5) and not mates.torna(5)
        ```

        Cada objecte té la seva pròpia `taula`: és el que a l'exemple resolt hauria obligat a tenir dues variables i passar-les a cada funció. Per simplificar, aquesta versió no aplica el RF2 (una per alumne); afegir-l'hi és un bon exercici.

!!! example "F.21 ★★ Planificar les iteracions"
    Has triat la **biblioteca d'aula**. Reparteix aquestes tasques entre les tres iteracions del [P.4](#p4-fases-i-calendari) de manera que cada setmana acabi amb una versió que funcioni: *veure els llibres*, *prestar*, *tornar*, *afegir un llibre*, *validar les entrades*, *cercar per autor*, *llibres que té cada alumne*, *proves automàtiques*, *README i manual*, *ampliació: llibres més prestats*.

    ??? success "Solució"
        Una proposta raonable (n'hi pot haver d'altres):

        | Iteració | Tasques | Per què |
        | --- | --- | --- |
        | 1 (`v1`) | Menú, dades d'exemple, veure els llibres, afegir un llibre | Mostrar les dades és el més senzill i serveix per comprovar totes les altres opcions |
        | 2 (`v2`) | Prestar, tornar, cercar per autor, llibres de cada alumne, validar les entrades, proves automàtiques | Són les opcions principals; les proves es fan a mesura que es programen les funcions |
        | 3 (`v3`) | Ampliació (llibres més prestats), README i manual | L'ampliació necessita que els préstecs ja funcionin; la documentació ha de descriure la versió final |

        Un error habitual és deixar **totes** les proves i la validació per al final: si falta temps, l'aplicació s'atura amb un error a la presentació.

## P.9. Rúbrica d'avaluació

Total: **10 punts**. A la presentació, el professor et farà una **pregunta individual** sobre el teu codi (explicar una funció o fer-hi un canvi petit). Si no la saps respondre, la nota dels criteris relacionats es pot rebaixar, perquè la rúbrica avalua el que saps fer.

| Criteri | Excel·lent | Adequat | Insuficient |
| --- | --- | --- | --- |
| **Anàlisi i disseny** (1,5 punts) | Requisits RF/RNF clars i numerats, tres casos d'ús, taula de funcions i estructura de dades coherents amb el programa final (1,5) | Algun apartat incomplet o que no coincideix amb el programa (0,75) | Sense anàlisi o sense disseny (0) |
| **Funcionament** (2,5 punts) | Fa tot el que diuen els requisits i compleix R1-R4 (2,5) | Funciona, però falla en algun cas o falta un requisit (1,25) | No s'executa o falten dos requisits o més (0) |
| **Funcions i estructura del codi** (1,5 punts) | Compleix R5 i R6: funcions amb una sola feina, paràmetres i `return` ben usats, sense codi repetit ni variables globals modificades (1,5) | Hi ha funcions, però algunes fan massa coses o hi ha codi repetit (0,75) | Quasi tot el codi és fora de funcions (0) |
| **Robustesa** (1 punt) | Cap entrada incorrecta atura el programa i els missatges diuen què s'ha d'escriure (1) | Alguna entrada no validada o missatges poc clars (0,5) | El programa s'atura amb dades incorrectes (0) |
| **Proves** (1,5 punts) | 10 `assert` o més amb casos límit i incorrectes, i taula de proves de 12 casos o més (1,5) | Menys proves o només casos normals (0,75) | Sense proves automàtiques ni taula (0) |
| **Documentació i versions** (1 punt) | Codi llegible (R9), `README.md` i manual complets i actualitzats, i les tres versions (1) | Algun d'aquests elements incomplet (0,5) | Sense documentació (0) |
| **Ús de la IA** (0,5 punts) | Fitxa de revisió amb cada suggeriment comprovat amb una prova i declaració completa (0,5) | Fitxa o declaració incompletes (0,25) | Sense fitxa ni declaració, o ús no permès (0) |
| **Presentació i pregunta individual** (0,5 punts) | Demostració fluida i resposta correcta (0,5) | Demostració o resposta amb dubtes (0,25) | No sap explicar el seu codi (0) |

!!! info "I l'any que ve?"
    A PTD II podràs millorar aquest projecte: guardar les dades en **fitxers** CSV o JSON perquè no es perdin en tancar el programa, en una **base de dades** SQLite, o convertir-ne els resultats en una **pàgina web**.

---

!!! quote "Fonts i llicència"
    Projecte elaborat per a aquesta web (enunciat, requisits, exemple resolt, exercicis, il·lustració i rúbrica propis), com a aplicació de les unitats 3 a 11, que segueixen el [curs de Python des de zero](https://youtu.be/Kp4Mvapo5kc) de Brais Moure (MoureDev). L'exemple resolt desenvolupa el cas del préstec de calculadores del [banc d'exercicis de la unitat 8](u8-exercicis.md); els noms de les dades d'exemple són inventats. `assert`, `__name__` i la representació dels nombres decimals segueixen la [documentació oficial de Python](https://docs.python.org/3/tutorial/floatingpoint.html). Els llibres de l'esquelet són reals: *El Petit Príncep*, d'Antoine de Saint-Exupéry, i *Mecanoscrit del segon origen*, de Manuel de Pedrolo. L'exemple resolt i totes les solucions s'han executat amb Python 3 abans de publicar-los. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
