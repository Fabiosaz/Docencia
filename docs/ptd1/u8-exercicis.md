# Unitat 8. Banc d'exercicis del cicle de vida

Aquest banc completa els exercicis de la [unitat 8](u8-cicle-de-vida.md) amb 26 exercicis més, ordenats per apartats i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer una fase, un tipus de requisit o un terme de Scrum. |
| ★★ | Mitjà | Escriure requisits, històries d'usuari, casos d'ús o una taula de proves i justificar-los. |
| ★★★ | Repte | Fer una part sencera del cicle: dels requisits al codi i a les proves. |

Molts d'exercicis d'aquesta unitat **no tenen una única resposta correcta**: les solucions són orientatives i el que compta és que sàpigues justificar la teva. Els exercicis de proves (B8.5) sí que tenen codi, i les solucions en Python s'han executat. Gairebé tots els exemples giren al voltant d'un mateix cas, perquè sigui més fàcil relacionar les fases:

!!! abstract "El cas: el préstec de calculadores"
    El departament de Matemàtiques té 30 calculadores científiques i les deixa a l'alumnat per als exàmens i per a algunes classes. Ara ho apunten en un full de paper que sovint es perd. Volen un programa senzill per saber qui té cada calculadora i quines falten.

## B8.1. Les fases del cicle de vida

!!! example "B8.1 ★ Posa les fases en ordre"
    Ordena aquestes fases del cicle de vida i digues quina sol ser la més llarga.

    Proves · Manteniment · Anàlisi de requisits · Desplegament · Implementació · Disseny

    ??? success "Solució"
        Anàlisi de requisits → Disseny → Implementació → Proves → Desplegament → Manteniment.

        La més llarga sol ser el **manteniment**: el programa es continua fent servir (i corregint i millorant) durant anys després de lliurar-lo.

!!! example "B8.2 ★ A quina fase som?"
    Digues a quina fase correspon cada activitat del programa de préstec de calculadores.

    1. Preguntar a la cap de departament quantes calculadores hi ha i qui les pot demanar.
    2. Decidir que les calculadores es guardaran en una llista amb el número i el nom de qui la té.
    3. Escriure el bucle del menú en Python.
    4. Comprovar què passa si es vol prestar una calculadora que ja està prestada.
    5. Copiar el programa a l'ordinador del departament i explicar-ne l'ús al professorat.
    6. Afegir, tres mesos després, una opció per veure les calculadores que fa més d'una setmana que no han tornat.
    7. Dibuixar com serà el menú principal.
    8. Corregir un error que fa que el programa s'aturi si s'escriu una lletra en lloc d'un número.

    ??? success "Solució"
        1: anàlisi de requisits. 2 i 7: disseny. 3: implementació. 4: proves. 5: desplegament. 6 i 8: manteniment.

        L'activitat 8 podria ser també de la fase de proves si l'error es troba **abans** de lliurar el programa. Si es troba quan ja el fan servir, és manteniment.

!!! example "B8.3 ★★ Quan surt més car un error?"
    La cap de departament va dir «les calculadores es deixen per un dia», però l'analista va entendre «per una setmana». L'error no es descobreix fins que el programa ja està instal·lat i el fan servir. Explica per què corregir-lo ara costa molt més que si s'hagués detectat a l'anàlisi. Pensa en què s'ha de tornar a fer.

    ??? success "Solució"
        Resposta orientativa. A l'anàlisi, corregir-lo era canviar una frase del document de requisits. Ara s'ha de:

        - tornar a revisar el disseny (les dates de devolució, els avisos de retard);
        - canviar el codi en tots els llocs on s'usava aquest termini;
        - tornar a fer les proves, perquè el canvi pot haver espatllat altres coses;
        - tornar a instal·lar el programa i avisar els usuaris;
        - i, a més, arreglar les dades que s'han guardat malament mentrestant.

        Com més tard es troba un error, més fases s'han de refer. Per això l'anàlisi de requisits, i validar-los amb el client, és tan important.

!!! example "B8.4 ★★ Per què es manté un programa?"
    Un programa es pot modificar després de lliurar-lo per tres motius diferents: **corregir** un error, **adaptar-lo** a un canvi de l'entorn (un sistema operatiu nou, una normativa nova…) o **millorar-lo** amb funcions noves. Classifica aquests canvis:

    1. El programa no compta bé les calculadores quan n'hi ha més de 30.
    2. El departament vol que el programa enviï un avís als alumnes que no han tornat la calculadora.
    3. L'institut canvia els ordinadors i el programa s'ha de fer funcionar amb una versió nova de Python.
    4. El departament compra 10 calculadores gràfiques i vol que el programa en distingeixi els dos tipus.
    5. En prémer ++enter++ sense escriure res, el programa s'atura amb un error.

    ??? success "Solució"
        Corregir: 1 i 5. Adaptar: 3. Millorar: 2 i 4.

        El canvi 4 es podria considerar també una adaptació (canvia la realitat del departament). L'important és veure que el manteniment no és només «arreglar errors».

## B8.2. Requisits, històries d'usuari i casos d'ús

!!! example "B8.5 ★ Funcional o no funcional?"
    Classifica aquests requisits del programa de calculadores.

    1. El programa mostra la llista de calculadores que no s'han tornat.
    2. Una persona que no l'ha fet servir mai ha de poder fer un préstec en menys d'un minut.
    3. Cada préstec guarda el nom de l'alumne, el grup i la data.
    4. El programa ha de funcionar a l'ordinador del departament, que té Windows.
    5. No es pot prestar una calculadora que ja està prestada.
    6. Les dades no es poden perdre si es tanca el programa.
    7. Els missatges han de ser en català.
    8. El professorat pot cercar qui té una calculadora pel seu número.

    ??? success "Solució"
        - **Funcionals** (què fa el programa): 1, 3, 5 i 8.
        - **No funcionals** (com ho fa: usabilitat, plataforma, fiabilitat, idioma): 2, 4, 6 i 7.

        El 6 té una part funcional (cal guardar les dades en un fitxer), però el que demana és una qualitat del programa: la fiabilitat.

!!! example "B8.6 ★★ Requisits ambigus"
    Aquests requisits es poden entendre de més d'una manera. Explica el problema de cada un i reescriu-lo perquè sigui concret i comprovable.

    1. «El programa ha d'avisar quan una calculadora fa molt de temps que no ha tornat.»
    2. «Els alumnes poden endur-se calculadores.»
    3. «El programa ha de ser segur.»
    4. «La llista ha de sortir ordenada.»

    ??? success "Solució"
        Resposta orientativa:

        1. Quant és «molt de temps»? I com avisa, i a qui? → «En obrir el programa, es mostra la llista de calculadores que fa més de 2 dies lectius que estan prestades.»
        2. Quantes cada alumne? Per quant de temps? → «Cada alumne pot tenir com a màxim una calculadora prestada alhora.»
        3. Segur contra què? → «Només es pot fer un préstec o una devolució després d'escriure la contrasenya del departament.»
        4. Ordenada per quin criteri? → «La llista de préstecs es mostra ordenada pel número de la calculadora, de menor a major.»

        Un requisit és bo si, en llegir-lo, dues persones diferents farien **la mateixa prova** per comprovar-lo.

!!! example "B8.7 ★ Escriu històries d'usuari"
    Converteix aquests requisits en històries d'usuari amb el format «Com a ⟨qui⟩, vull ⟨què⟩ per ⟨per a què⟩».

    1. El programa mostra les calculadores que no s'han tornat.
    2. Es pot cercar qui té una calculadora pel seu número.
    3. L'alumne pot veure si queden calculadores lliures abans d'anar a demanar-ne una.

    ??? success "Solució"
        Resposta orientativa:

        1. «Com a professora de Matemàtiques, vull veure les calculadores que no han tornat per reclamar-les abans de l'examen.»
        2. «Com a professor, vull cercar una calculadora pel número per saber qui la té quan me la trob oblidada a una aula.»
        3. «Com a alumne, vull saber si queden calculadores lliures per no anar al departament de bades.»

        La part «per a què» és la més important: explica el valor que aporta la funció i ajuda a decidir quines històries es fan primer.

!!! example "B8.8 ★★ Completa el cas d'ús"
    Aquest cas d'ús està incomplet. Afegeix-hi les precondicions, les postcondicions i què passa si la calculadora que es torna **no** figura com a prestada.

    - **Títol**: tornar una calculadora.
    - **Actor**: professor o professora del departament.
    - **Objectiu**: registrar que una calculadora torna a ser al departament.
    - **Flux d'esdeveniments**:
        1. El professor tria l'opció «Tornar».
        2. Escriu el número de la calculadora.
        3. El sistema la marca com a disponible.
        4. El sistema mostra «Calculadora 12 retornada».

    ??? success "Solució"
        Resposta orientativa:

        - **Flux alternatiu** (després del pas 2): si la calculadora no figura com a prestada, el sistema mostra «La calculadora 12 no consta com a prestada. Comprova el número» i torna al menú sense canviar res. Si el número no existeix (per exemple, 45), avisa que els números van de l'1 al 30.
        - **Precondicions**: el programa està obert i la calculadora consta com a prestada.
        - **Postcondicions**: la calculadora consta com a disponible i ja no apareix a la llista de préstecs pendents.

        Els fluxos alternatius són els que més s'obliden i els que més errors provoquen: cada «si no…» del cas d'ús és una prova que s'haurà de fer.

!!! example "B8.9 ★★★ Del correu als requisits"
    La cap de departament us envia aquest correu. Extreu-ne almenys 4 requisits funcionals i 2 de no funcionals, i escriu 3 preguntes que li faríeu perquè hi ha coses que no queden clares.

    > Bon dia. Necessitaríem un programa per controlar les calculadores. Quan un alumne en demana una, hauríem d'apuntar qui és, de quin grup és i quin dia se l'ha enduita. Voldríem poder veure ràpidament quines falten, sobretot abans dels exàmens. Si una calculadora s'espenya, també ho hauríem de poder anotar perquè no es presti. Ho farà servir tot el departament, alguns companys no són gaire hàbils amb els ordinadors. Ah, i que no es perdi res si s'apaga l'ordinador. Gràcies!

    ??? success "Solució"
        Resposta orientativa.

        **Funcionals**

        1. Registrar un préstec amb el nom de l'alumne, el grup i la data.
        2. Registrar una devolució.
        3. Mostrar les calculadores prestades (les que «falten»).
        4. Marcar una calculadora com a espenyada.
        5. No permetre prestar una calculadora espenyada.

        **No funcionals**

        1. Usabilitat: una persona amb poca experiència ha de poder fer un préstec sense ajuda (es pot concretar: en menys d'un minut i sense manual).
        2. Fiabilitat: les dades s'han de guardar de manera que no es perdin si s'apaga l'ordinador (per exemple, desant-les en un fitxer després de cada operació).

        **Preguntes**

        - Quant de temps es pot quedar una calculadora un alumne? Cal avisar quan passa d'aquest temps?
        - Un alumne en pot tenir més d'una alhora?
        - Qui pot fer servir el programa: només el professorat o també l'alumnat?
        - Quan una calculadora espenyada s'arregla, s'ha de poder tornar a posar en servei?

        El correu barreja el que vol el client («veure ràpidament quines falten») amb el per què («abans dels exàmens»). La feina de l'analista és separar-ho i fer preguntes sobre el que no està dit.

## B8.3. Metodologies de desenvolupament

!!! example "B8.10 ★ Relaciona els termes de Scrum"
    Relaciona cada terme amb la seva definició.

    | Terme | Definició |
    | --- | --- |
    | 1. *Sprint* | a. Persona que representa el client i decideix què és més prioritari. |
    | 2. *Product backlog* | b. Reunió breu diària: què he fet, què faré, quins problemes tenc. |
    | 3. *Daily* | c. Cicle de feina d'una a quatre setmanes que acaba amb una versió que funciona. |
    | 4. *Product owner* | d. Llista de totes les funcionalitats pendents, ordenada per prioritat. |
    | 5. *Scrum master* | e. Persona que vetla perquè l'equip segueixi el mètode i li treu obstacles. |
    | 6. Història d'usuari | f. Descripció breu d'una funció des del punt de vista de qui la farà servir. |

    ??? success "Solució"
        1-c · 2-d · 3-b · 4-a · 5-e · 6-f.

!!! example "B8.11 ★★ Mou les targetes del Kanban"
    El vostre tauler Kanban està així. L'equip té una norma: a la columna «Fent» hi pot haver **com a màxim 2 targetes**.

    | Per fer | Fent | Fet |
    | --- | --- | --- |
    | Opció «Tornar» | Opció «Prestar» | Escriure els requisits |
    | Llistat de calculadores prestades | Menú principal | Dissenyar el menú |
    | Manual d'usuari | | |

    Durant el dia passa això, en aquest ordre:

    1. S'acaba el menú principal.
    2. Na Laia vol començar el manual d'usuari i en Marc, l'opció «Tornar».
    3. S'acaba l'opció «Prestar».

    Dibuixa el tauler després de cada pas. Hi ha alguna cosa que no es pot fer de seguida?

    ??? success "Solució"
        **Després del pas 1**: «Menú principal» passa a «Fet». A «Fent» només queda «Prestar».

        **Després del pas 2**: només hi cap una targeta més a «Fent» (n'hi hauria 3). Una de les dues tasques s'ha d'esperar. Té sentit començar l'opció «Tornar», perquè el programa no serveix sense ella, i deixar el manual per després.

        **Després del pas 3**: «Prestar» passa a «Fet», i ara sí que el manual pot entrar a «Fent».

        | Per fer | Fent | Fet |
        | --- | --- | --- |
        | Llistat de calculadores prestades | Opció «Tornar» | Escriure els requisits |
        | | Manual d'usuari | Dissenyar el menú |
        | | | Menú principal |
        | | | Opció «Prestar» |

        El límit de targetes a «Fent» obliga a **acabar** les coses abans de començar-ne de noves. Si no hi fos, és fàcil tenir moltes tasques començades i cap d'acabada.

!!! example "B8.12 ★★ Planifica un sprint"
    El *backlog* té aquestes històries, ordenades per prioritat (la 1 és la més important), amb les hores que l'equip calcula que costaran. Per al proper *sprint*, l'equip té **10 hores** de feina. Agafant les històries **per ordre de prioritat**, quines hi caben? Si una no hi cap, se salta i es prova la següent.

    | Prioritat | Història | Hores |
    | --- | --- | --- |
    | 1 | Prestar una calculadora | 3 |
    | 2 | Tornar una calculadora | 2 |
    | 3 | Veure les calculadores prestades | 2 |
    | 4 | Desar les dades en un fitxer | 4 |
    | 5 | Marcar una calculadora com a espenyada | 1 |
    | 6 | Cercar per nom d'alumne | 2 |

    ??? success "Solució"
        - Prioritat 1: 3 h (total 3).
        - Prioritat 2: 2 h (total 5).
        - Prioritat 3: 2 h (total 7).
        - Prioritat 4: 4 h. No hi cap (serien 11), se salta.
        - Prioritat 5: 1 h (total 8).
        - Prioritat 6: 2 h (total 10).

        Entren les històries 1, 2, 3, 5 i 6, que sumen exactament 10 hores. La 4 queda per al *sprint* següent.

        Ho pots comprovar amb Python:

        ```python
        backlog = [
            ("Prestar", 3),
            ("Tornar", 2),
            ("Veure prestades", 2),
            ("Desar en fitxer", 4),
            ("Marcar espenyada", 1),
            ("Cercar per nom", 2),
        ]
        HORES_SPRINT = 10

        ocupades = 0
        for nom, hores in backlog:
            if ocupades + hores <= HORES_SPRINT:
                ocupades += hores
                print("Entra:", nom)
            else:
                print("No hi cap:", nom)
        print("Hores ocupades:", ocupades)
        ```

        Atenció: que la història 4 quedi fora pot ser un problema, perquè sense desar en un fitxer les dades es perden en tancar el programa. El *product owner* podria decidir pujar-li la prioritat. Planificar no és només sumar hores.

!!! example "B8.13 ★★ Quina metodologia triaries?"
    Per a cada projecte, tria entre cascada, model en V, espiral o una metodologia àgil, i justifica-ho en una frase.

    1. Un videojoc per a mòbil d'una empresa petita que vol provar idees amb jugadors cada dues setmanes.
    2. El programa que controla els frens d'un tren, amb normes de seguretat molt estrictes que obliguen a provar cada peça.
    3. Un projecte gran i nou, amb molts de riscs tècnics, que es vol construir per voltes, avaluant els riscs a cada una.
    4. Un programa per calcular les nòmines amb unes regles fixades per llei que no canviaran durant el projecte.

    ??? success "Solució"
        1. **Àgil**: requisits incerts i lliuraments freqüents per rebre l'opinió dels jugadors.
        2. **Model en V**: cada fase de construcció té associada la seva fase de proves, cosa que encaixa amb una normativa de seguretat estricta.
        3. **Espiral**: es treballa per voltes i a cada una s'analitzen els riscs.
        4. **Cascada**: els requisits són clars i estables des del principi.

        Si es justifica bé, es poden acceptar altres respostes: per exemple, la 4 també es podria fer amb una metodologia àgil.

## B8.4. El disseny descendent

!!! example "B8.14 ★ Completa l'arbre"
    Aquest és el disseny descendent d'un joc del penjat. Hi falten tres caselles. Proposa què hi posaries.

    ```mermaid
    flowchart TD
        A[Joc del penjat] --> B[Preparar la partida]
        A --> C[Jugar un torn]
        A --> D[Acabar la partida]
        B --> B1[Triar una paraula a l'atzar]
        B --> B2["?"]
        C --> C1[Mostrar la paraula amb guions]
        C --> C2[Demanar una lletra]
        C --> C3["?"]
        D --> D1["?"]
    ```

    ??? success "Solució"
        Resposta orientativa:

        - B2: «Posar els errors a zero» (o «Preparar la llista de lletres dites»).
        - C3: «Comprovar si la lletra hi és i sumar un error si no hi és».
        - D1: «Mostrar si has guanyat o perdut i quina era la paraula».

        Cada fulla de l'arbre ha de ser prou petita per programar-la en poques línies.

!!! example "B8.15 ★★ De l'arbre a l'esquelet del programa"
    A partir d'aquest arbre, escriu l'**esquelet** del programa en Python: només comentaris que marquin cada part, en l'ordre en què s'executaran, i les variables principals. No cal que el programa faci res encara.

    ```mermaid
    flowchart TD
        A[Préstec de calculadores] --> B[Preparar les dades]
        A --> C[Menú]
        C --> C1[Prestar]
        C --> C2[Tornar]
        C --> C3[Llistar les prestades]
        C --> C4[Sortir]
    ```

    ??? success "Solució"
        ```python
        # --- Preparar les dades ---
        TOTAL_CALCULADORES = 30
        prestades = {}    # número de calculadora -> nom de l'alumne

        # --- Menú ---
        opcio = ""
        while opcio != "4":
            print("1. Prestar  2. Tornar  3. Llistar  4. Sortir")
            opcio = "4"    # provisional: després hi anirà l'input()

            # --- Prestar ---
            # (pendent)

            # --- Tornar ---
            # (pendent)

            # --- Llistar les prestades ---
            # (pendent)

        # --- Sortir ---
        print("Fins aviat!")
        ```

        L'esquelet ja s'executa (mostra el menú una vegada i surt), i cada part es pot omplir i provar per separat. Si ja has fet la [unitat 10](u10-funcions-moduls.md), cada fulla de l'arbre pot ser una **funció**.

!!! example "B8.16 ★★★ Descompon i programa: les temperatures de la micro:bit"
    Una micro:bit ha registrat la temperatura de l'aula cada hora durant una jornada, i les dades s'han copiat a l'ordinador:

    ```python
    temperatures = [17, 18, 18, 20, 22, 23, 24, 24, 23, 21]
    ```

    Fes el disseny descendent d'un programa que mostri la temperatura mínima, la màxima, la mitjana i quantes hores s'ha passat dels 22 °C. Després programa'l a VS Code, una branca de l'arbre darrere l'altra.

    ??? success "Solució"
        ```mermaid
        flowchart TD
            A[Informe de temperatures] --> B[Calcular]
            A --> C[Mostrar l'informe]
            B --> B1[Mínima i màxima]
            B --> B2[Mitjana]
            B --> B3[Hores per sobre del llindar]
        ```

        ```python
        temperatures = [17, 18, 18, 20, 22, 23, 24, 24, 23, 21]
        LLINDAR = 22    # °C

        # --- Calcular: mínima i màxima ---
        minima = min(temperatures)
        maxima = max(temperatures)

        # --- Calcular: mitjana ---
        mitjana = sum(temperatures) / len(temperatures)

        # --- Calcular: hores per sobre del llindar ---
        hores_calentes = 0
        for t in temperatures:
            if t > LLINDAR:
                hores_calentes += 1

        # --- Mostrar l'informe ---
        print(f"Mínima: {minima} °C")
        print(f"Màxima: {maxima} °C")
        print(f"Mitjana: {mitjana:.1f} °C")
        print(f"Hores per sobre de {LLINDAR} °C: {hores_calentes}")
        ```

        ```text title="Sortida"
        Mínima: 17 °C
        Màxima: 24 °C
        Mitjana: 21.0 °C
        Hores per sobre de 22 °C: 4
        ```

        «Passar dels 22 °C» vol dir estrictament més de 22: per això `>` i no `>=`. És una decisió que s'hauria d'aclarir amb qui demana el programa, i és el tipus de cas límit de l'apartat següent. Les temperatures són inventades.

## B8.5. Les proves

Per a tots els exercicis d'aquest apartat, el programa és el preu de l'entrada d'una piscina municipal (els preus són inventats):

| Edat | Preu |
| --- | --- |
| De 0 a 3 anys | Gratis |
| De 4 a 15 anys | 3 € |
| De 16 a 64 anys | 5 € |
| De 65 a 120 anys | 3 € |
| Menys de 0 o més de 120 | Missatge d'error |

<figure markdown="span">
  ![Franges d'edat de la piscina: per sota de 0, error; de 0 a 3 anys, gratis; de 4 a 15, 3 euros; de 16 a 64, 5 euros; de 65 a 120, 3 euros; per sobre de 120, error. Els valors que cal provar són a banda i banda de cada frontera: -1 i 0, 3 i 4, 15 i 16, 64 i 65, 120 i 121.](img/u8-casos-limit.svg){ width="720" }
  <figcaption>Cada frontera entre dues franges dona dos valors límit per provar.</figcaption>
</figure>

!!! example "B8.17 ★ Quins casos límit?"
    Sense mirar la figura de dalt, escriu tots els valors límit que provaries per al programa de la piscina i el resultat que esperes per a cada un. Afegeix-hi un cas normal de cada franja i una dada incorrecta.

    ??? success "Solució"
        | Cas | Edat | Esperat |
        | --- | --- | --- |
        | Límit | -1 | Error |
        | Límit | 0 | Gratis |
        | Límit | 3 | Gratis |
        | Límit | 4 | 3 € |
        | Límit | 15 | 3 € |
        | Límit | 16 | 5 € |
        | Límit | 64 | 5 € |
        | Límit | 65 | 3 € |
        | Límit | 120 | 3 € |
        | Límit | 121 | Error |
        | Normal | 2, 10, 40, 80 | Gratis, 3 €, 5 €, 3 € |
        | Dada incorrecta | `deu` | Missatge d'error (o `ValueError` si no es controla) |

        Hi ha 5 fronteres i cada una dona 2 valors: 10 casos límit. Els casos normals gairebé mai no troben errors; els límits, sí.

!!! example "B8.18 ★★ La taula de proves troba l'error"
    Aquest programa té **dos** errors. Fes la taula de proves amb els casos límit de l'exercici anterior, executa'l amb cada edat (canvia el valor de la primera línia) i troba'ls.

    ```python
    edat = 16

    if edat < 0 or edat > 120:
        print("Edat incorrecta")
    elif edat <= 3:
        print("Gratis")
    elif edat <= 16:
        print("3 €")
    elif edat < 64:
        print("5 €")
    else:
        print("3 €")
    ```

    ??? success "Solució"
        | Edat | Esperat | Obtingut | Correcte? |
        | --- | --- | --- | --- |
        | -1 | Error | Edat incorrecta | Sí |
        | 0 | Gratis | Gratis | Sí |
        | 3 | Gratis | Gratis | Sí |
        | 4 | 3 € | 3 € | Sí |
        | 15 | 3 € | 3 € | Sí |
        | 16 | 5 € | 3 € | **No** |
        | 64 | 5 € | 3 € | **No** |
        | 65 | 3 € | 3 € | Sí |
        | 120 | 3 € | 3 € | Sí |
        | 121 | Error | Edat incorrecta | Sí |

        Els errors són a les fronteres: `edat <= 16` hauria de ser `edat <= 15` (o `edat < 16`), i `edat < 64` hauria de ser `edat <= 64` (o `edat < 65`). Cap cas normal (10, 40, 80) no els hauria trobat.

        Per no haver de canviar l'edat a mà cada vegada, es poden posar les proves en una llista i fer-les totes amb un bucle. Aquest és el programa ja corregit:

        ```python
        proves = [(-1, "Edat incorrecta"), (0, "Gratis"), (3, "Gratis"),
                  (4, "3 €"), (15, "3 €"), (16, "5 €"), (64, "5 €"),
                  (65, "3 €"), (120, "3 €"), (121, "Edat incorrecta")]

        for edat, esperat in proves:
            if edat < 0 or edat > 120:
                resultat = "Edat incorrecta"
            elif edat <= 3:
                resultat = "Gratis"
            elif edat <= 15:
                resultat = "3 €"
            elif edat <= 64:
                resultat = "5 €"
            else:
                resultat = "3 €"

            if resultat == esperat:
                print(f"{edat:>4}: correcte")
            else:
                print(f"{edat:>4}: ERROR, esperava {esperat} i surt {resultat}")
        ```

        Totes les línies diuen «correcte». Amb la versió original, les edats 16 i 64 surten amb «ERROR».

!!! example "B8.19 ★★ Quina prova el troba?"
    Un programa ha de dir si una persona pot votar (a partir de 18 anys). Tres alumnes l'han escrit així:

    | Versió | Condició |
    | --- | --- |
    | A | `if edat > 18:` |
    | B | `if edat >= 18:` |
    | C | `if edat >= 17:` |

    Tens aquestes proves: 10, 17, 18 i 30. Quina versió és correcta? Quina prova detecta l'error de cada versió incorrecta?

    ??? success "Solució"
        - **B** és correcta.
        - **A** falla amb **18** (diu que no pot votar).
        - **C** falla amb **17** (diu que pot votar).
        - Les proves 10 i 30 no detecten cap error: totes tres versions hi responen bé.

        Per trobar els dos errors calen les dues edats de la frontera, 17 i 18.

!!! example "B8.20 ★★ Classes de valors per a una contrasenya"
    Un programa accepta una contrasenya si té **entre 8 i 20 caràcters** i **com a mínim una xifra**. Agrupa les entrades possibles en classes (grups de dades que el programa hauria de tractar igual), posa un exemple de cada classe i afegeix-hi els casos límit de la longitud.

    ??? success "Solució"
        | Classe | Exemple | Esperat |
        | --- | --- | --- |
        | Longitud correcta i amb xifra | `gat2rosa` (8) | Acceptada |
        | Longitud correcta, sense xifra | `gatsrosa` | Rebutjada |
        | Massa curta, amb xifra | `gat2` | Rebutjada |
        | Massa llarga, amb xifra | 25 caràcters amb una xifra | Rebutjada |
        | Buida | (cap caràcter) | Rebutjada |

        Límits de la longitud (amb una xifra): 7 caràcters (rebutjada), 8 (acceptada), 20 (acceptada) i 21 (rebutjada).

        Agrupar en classes evita fer centenars de proves: n'hi ha prou amb un representant de cada classe i els valors de les fronteres.

!!! example "B8.21 ★★★ Proves automàtiques: l'any de traspàs"
    Un any és de traspàs si és divisible entre 4, **excepte** els divisibles entre 100, que només ho són si també són divisibles entre 400. Aquest programa té un error de lògica:

    ```python
    any_ = 1900

    if any_ % 4 == 0:
        print("De traspàs")
    else:
        print("No és de traspàs")
    ```

    1. Escriu una llista de proves amb el resultat esperat que inclogui un any de cada classe: divisible entre 4 i no entre 100, no divisible entre 4, divisible entre 100 i no entre 400, i divisible entre 400.
    2. Fes un bucle que provi el programa amb tots els casos i mostri quins fallen.
    3. Corregeix-lo.

    ??? success "Solució"
        ```python
        proves = [
            (2024, True),    # divisible entre 4, no entre 100
            (2023, False),   # no divisible entre 4
            (1900, False),   # divisible entre 100, no entre 400
            (2000, True),    # divisible entre 400
        ]

        print("Versió original:")
        for any_, esperat in proves:
            resultat = any_ % 4 == 0
            if resultat != esperat:
                print("  falla amb", any_)

        print("Versió corregida:")
        for any_, esperat in proves:
            resultat = (any_ % 4 == 0 and any_ % 100 != 0) or any_ % 400 == 0
            if resultat != esperat:
                print("  falla amb", any_)
        print("Proves acabades")
        ```

        ```text title="Sortida"
        Versió original:
          falla amb 1900
        Versió corregida:
        Proves acabades
        ```

        Si només s'hagués provat amb 2024 i 2023, el programa hauria semblat correcte. Fixa't que les dades de prova surten de llegir bé el **requisit**: cada «excepte» és una classe nova.

!!! example "B8.22 ★ Sintaxi, execució o lògica?"
    Classifica cada situació segons el tipus d'error.

    1. VS Code subratlla una línia en vermell i, en executar, Python no arriba a mostrar res.
    2. El programa funciona, però el total de la compra surt sense el descompte.
    3. El programa funciona bé amb tots els alumnes menys quan el grup és buit, que s'atura amb `ZeroDivisionError`.
    4. El menú mostra l'opció 5, però en triar-la no passa res.
    5. El programa s'atura amb `IndexError` en arribar al darrer element de la llista.

    ??? success "Solució"
        1: sintaxi. 2 i 4: lògica (el programa no s'atura, però no fa el que ha de fer). 3 i 5: execució.

        El 3 és un error d'execució que **una prova ben triada** (el grup buit) descobreix. Per això a les taules de proves hi ha d'haver també els casos «estranys».

## B8.6. Control de versions

!!! example "B8.23 ★ Bons i mals missatges de versió"
    Cada vegada que es desa una versió amb Git (un *commit*), s'hi escriu un missatge curt. Quins d'aquests missatges són útils i quins no? Per què?

    1. `canvis`
    2. `Afegeix l'opció de tornar una calculadora`
    3. `asdf`
    4. `Corregeix l'error de les edats 16 i 64 al càlcul del preu`
    5. `versió final ara sí`
    6. `Desa els préstecs en un fitxer CSV en sortir`

    ??? success "Solució"
        Útils: 2, 4 i 6. Diuen **què** canvia i, d'aquí a uns mesos, permetran trobar la versió que es cerca.

        No útils: 1, 3 i 5. No diuen res del canvi. «Versió final» és el problema que el control de versions vol evitar: Git ja guarda totes les versions, no cal posar-los noms.

!!! example "B8.24 ★★ Llegeix l'historial"
    Aquest és l'historial d'un projecte, del més recent al més antic:

    ```text
    e7a1  Marc   dijous    Canvia els colors del menú
    c42f  Laia   dimecres  Afegeix la cerca per nom d'alumne
    9b10  Marc   dimarts   Afegeix l'opció de tornar
    5d3e  Laia   dilluns   Afegeix l'opció de prestar
    1a20  Laia   dilluns   Menú principal
    ```

    Dijous a la tarda descobriu que l'opció «Tornar» ja no funciona. Dimecres al matí funcionava.

    1. Quins canvis poden haver-la espenyada?
    2. Si tornau a la versió `9b10`, què perdeu?
    3. Qui pot saber millor què es va canviar a cada versió sospitosa?

    ??? success "Solució"
        1. Els canvis posteriors al moment en què funcionava: `c42f` (cerca per nom) i `e7a1` (colors del menú). El més sospitós és `c42f`, que toca les dades dels préstecs.
        2. Perdríeu la cerca per nom i els colors nous. Amb Git no cal perdre-ho: es pot **comparar** `9b10` amb `c42f` per veure exactament quines línies van canviar i corregir només el que falla.
        3. La Laia, per a `c42f`, i en Marc, per a `e7a1`: l'historial diu qui ha fet cada canvi.

        Els codis (`e7a1`…) són inventats i més curts que els reals, que són llargs, però Git permet fer-ne servir només els primers caràcters.

!!! example "B8.25 ★★ Dues persones, la mateixa línia"
    Na Laia i en Marc treballen alhora en el mateix programa. Tots dos canvien la línia del missatge de benvinguda, cadascun a la seva manera, i després intenten ajuntar la feina. Git avisa que hi ha un **conflicte**.

    1. Per què Git no pot decidir tot sol quina versió és la bona?
    2. Com s'ha de resoldre?
    3. Proposa dues pràctiques de treball que facin que els conflictes siguin poc freqüents.

    ??? success "Solució"
        1. Git sap ajuntar canvis en llocs diferents del fitxer, però quan dues persones canvien **la mateixa línia** de maneres diferents no pot saber quina volen. Ho ha de decidir una persona.
        2. Una de les dues persones obre el fitxer, mira les dues versions que Git hi marca, decideix el text final (una de les dues o una barreja), esborra les marques i desa una versió nova. Millor si ho parlen abans.
        3. Per exemple: repartir la feina perquè cadascú treballi en parts diferents del programa; fer versions petites i sovint, i ajuntar la feina cada dia en lloc d'esperar una setmana; avisar l'equip abans de tocar una part comuna.

## B8.7. Repte final

!!! example "B8.26 ★★★ Un cicle sencer en petit"
    Fes, per a la part de **préstec i devolució** de calculadores, aquest mini-cicle complet:

    1. **Requisits**: 3 funcionals i 1 de no funcional.
    2. **Disseny**: com guardaràs les dades.
    3. **Implementació**: un programa que, a partir d'una llista d'operacions ja escrita al programa (en lloc de demanar-les amb `input()`), les apliqui una darrere l'altra i mostri el resultat de cada una.
    4. **Proves**: inclou a la llista d'operacions casos que haurien de fallar.

    Fes servir aquestes operacions:

    ```python
    operacions = [
        ("prestar", 5, "Aina"),
        ("prestar", 5, "Biel"),     # ja està prestada
        ("tornar", 7, ""),          # no està prestada
        ("prestar", 31, "Carla"),   # no existeix
        ("tornar", 5, ""),
        ("prestar", 5, "Biel"),
    ]
    ```

    ??? success "Solució"
        1. **Requisits**. Funcionals: prestar una calculadora a un alumne; tornar-la; no prestar una calculadora que ja és prestada ni una que no existeix. No funcional: cada operació ha de mostrar un missatge clar que digui si s'ha fet o per què no.
        2. **Disseny**: un diccionari `prestades` amb el número de la calculadora com a clau i el nom de l'alumne com a valor. Una calculadora és lliure si no és al diccionari.
        3. i 4. **Implementació i proves**:

        ```python
        TOTAL_CALCULADORES = 30
        prestades = {}

        operacions = [
            ("prestar", 5, "Aina"),
            ("prestar", 5, "Biel"),
            ("tornar", 7, ""),
            ("prestar", 31, "Carla"),
            ("tornar", 5, ""),
            ("prestar", 5, "Biel"),
        ]

        for accio, numero, alumne in operacions:
            if numero < 1 or numero > TOTAL_CALCULADORES:
                print(f"La calculadora {numero} no existeix (1-{TOTAL_CALCULADORES})")
            elif accio == "prestar":
                if numero in prestades:
                    print(f"La calculadora {numero} ja la té {prestades[numero]}")
                else:
                    prestades[numero] = alumne
                    print(f"Calculadora {numero} prestada a {alumne}")
            elif accio == "tornar":
                if numero in prestades:
                    del prestades[numero]
                    print(f"Calculadora {numero} retornada")
                else:
                    print(f"La calculadora {numero} no consta com a prestada")

        print("Prestades ara:", prestades)
        ```

        ```text title="Sortida"
        Calculadora 5 prestada a Aina
        La calculadora 5 ja la té Aina
        La calculadora 7 no consta com a prestada
        La calculadora 31 no existeix (1-30)
        Calculadora 5 retornada
        Calculadora 5 prestada a Biel
        Prestades ara: {5: 'Biel'}
        ```

        La llista d'operacions fa de **taula de proves**: cada línia és un cas, i el comentari diu el que s'espera. Quan el programa funcioni, només caldrà canviar la llista per un `input()` dins un menú, com el de B8.15.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 8](u8-cicle-de-vida.md), que s'ha fet a partir de materials de Lope González Vázquez (CC BY-NC-SA 4.0). El cas del préstec de calculadores, els preus de la piscina, les temperatures i l'historial de Git són inventats. La regla dels anys de traspàs és la del calendari gregorià. Les solucions en Python s'han executat abans de publicar-les. Il·lustració pròpia en SVG. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
