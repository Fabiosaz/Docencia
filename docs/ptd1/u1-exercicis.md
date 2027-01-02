# Unitat 1. Banc d'exercicis d'algorísmia

Aquest banc completa els exercicis de la [unitat 1](u1-algorismia.md) amb 28 exercicis més, ordenats per apartats i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer un símbol, ordenar passes o seguir un algorisme curt. |
| ★★ | Mitjà | Fer la traça d'un algorisme amb decisions o repeticions, trobar-hi errors i escriure'n de nous. |
| ★★★ | Repte | Dissenyar un algorisme complet, comparar-ne dos o explicar per què un és millor. |

Fes els diagrames de flux en paper o amb [draw.io](https://www.drawio.com/) i, si vols comprovar el pseudocodi, amb PSeInt (vegeu la [unitat 1](u1-algorismia.md#132-pseudocodi)). Quan un exercici té moltes solucions correctes, la solució ho diu: el que compta és que el teu algorisme funcioni amb tots els casos.

!!! tip "Com es fa una traça"
    Fer la **traça** d'un algorisme és executar-lo tu mateix, amb llapis i paper, com ho faria l'ordinador. Fes una taula amb una columna per a cada variable i una fila per a cada passa. Quan una variable canvia, escriu-hi el valor nou a la fila següent. No et saltis cap passa, encara que creguis que saps què passarà: la majoria d'errors es troben just allà.

## B1.1. Instruccions, seqüenciació i precisió

!!! example "B1.1 ★ Posa-les en ordre"
    Ordena aquestes instruccions per treure doblers d'un caixer automàtic.

    - Recollir els doblers.
    - Introduir la targeta.
    - Triar la quantitat.
    - Escriure el PIN.
    - Recollir la targeta.

    ??? success "Solució"
        1. Introduir la targeta.
        2. Escriure el PIN.
        3. Triar la quantitat.
        4. Recollir la targeta.
        5. Recollir els doblers.

        Molts de caixers tornen la targeta **abans** de donar els doblers, perquè ningú no se la deixi oblidada. Si tu has posat primer els doblers, també és una seqüència vàlida: l'important és que el PIN vagi abans de triar la quantitat i que la targeta s'introdueixi primer de tot.

!!! example "B1.2 ★ Un algorisme o no?"
    Un algorisme ha de tenir un **inici** i un **final**, passes **ordenades** i instruccions **precises**. Digues si cada text és un algorisme i, si no ho és, què li falta.

    1. «Vés a l'institut.»
    2. «Surt de casa, gira a la dreta, camina dues illes i, al semàfor, creua el carrer. L'institut és el primer edifici.»
    3. «Remena la sopa fins que sigui bona.»
    4. «Repeteix: suma 1 al comptador.»

    ??? success "Solució"
        1. **No**: és un objectiu, no diu com s'hi arriba.
        2. **Sí**: té passes ordenades, precises i un final clar.
        3. **No**: «fins que sigui bona» no es pot comprovar objectivament. Seria precís «remena-la durant 5 minuts» o «fins que arribi a 90 °C».
        4. **No**: no acaba mai, perquè no diu quan s'ha d'aturar. Un algorisme ha d'acabar.

!!! example "B1.3 ★★ Fes-ho precís"
    Reescriu aquest algorisme perquè un robot que no sap res de cuina el pugui seguir sense dubtar. Canvia cada expressió ambigua per una instrucció que es pugui comprovar o mesurar.

    1. Posa aigua a l'olla.
    2. Quan bulli bastant, tira-hi la pasta.
    3. Deixa-la una estona.
    4. Treu-la quan estigui al dente.

    ??? success "Solució orientativa"
        1. Posa 1 litre d'aigua a l'olla i posa l'olla al foc fort.
        2. Quan l'aigua arribi a 100 °C, tira-hi 100 g de pasta.
        3. Espera 9 minuts (o el temps que indica el paquet).
        4. Apaga el foc i buida l'olla dins el colador.

        «Bastant», «una estona» i «al dente» depenen de qui ho llegeix. Un ordinador necessita quantitats, temps o condicions que pugui comprovar.

!!! example "B1.4 ★★ Descompon el problema"
    **Descompondre** un problema és dividir-lo en problemes més petits que es poden resoldre un per un. Descompon «organitzar la festa d'aniversari d'un amic» en quatre parts i escriu, per a cada una, dues passes concretes.

    ??? success "Solució orientativa"
        | Part | Passes |
        | --- | --- |
        | Convidats | Fer la llista de convidats. Enviar-los la invitació amb la data i el lloc. |
        | Lloc i data | Triar el dia. Reservar el lloc o demanar permís per fer-la a casa. |
        | Menjar | Calcular quantes persones vendran. Comprar el menjar i el pastís. |
        | Activitats | Preparar la música. Pensar un joc per a quan arribi tothom. |

        Cada part és un problema més senzill que es pot encarregar a una persona diferent. Quan programis, faràs el mateix: un programa gran es divideix en parts petites (a la [unitat 10](u10-funcions-moduls.md) veuràs que cada part pot ser una funció).

## B1.2. Diagrames de flux: símbols i lectura

<figure markdown="span">
  ![Els cinc símbols d'un diagrama de flux. Terminal: oval, per a l'inici i el final. Procés: rectangle, per a una acció o un càlcul. Decisió: rombe, per a una pregunta de sí o no. Entrada o sortida: paral·lelogram, per llegir o escriure dades. Fletxa: indica la instrucció següent.](img/u1-simbols-diagrama.svg){ width="720" }
  <figcaption>Els símbols que farem servir als diagrames de flux d'aquest curs.</figcaption>
</figure>

!!! example "B1.5 ★ Quin símbol falta?"
    Digues amb quin símbol dibuixaries cada passa d'un algorisme que calcula el preu d'una entrada de cinema.

    1. Llegir l'edat.
    2. L'edat és menor de 12?
    3. preu ← 5
    4. preu ← 8
    5. Escriure el preu.
    6. Fi.

    ??? success "Solució"
        1 i 5: **entrada/sortida** (paral·lelogram). 2: **decisió** (rombe). 3 i 4: **procés** (rectangle), perquè són càlculs o assignacions. 6: **terminal** (oval).

!!! example "B1.6 ★★ Fes la traça del diagrama"
    Fes la traça d'aquest diagrama de flux quan es llegeix `n = 4`. Fes una taula amb el valor de `comptador` i de `suma` després de cada volta.

    <figure markdown="span">
      ![Diagrama de flux per fer la traça. Inici. Llegir n. Procés: comptador rep 0 i suma rep 0. Decisió: comptador és menor que n? Si és que sí: comptador rep comptador més 1, després suma rep suma més comptador, i una fletxa torna a la decisió. Si és que no: escriure suma i fi.](img/u1-diagrama-suma.svg){ width="720" }
      <figcaption>Diagrama de flux dels exercicis B1.6 i B1.7.</figcaption>
    </figure>

    ??? success "Solució"
        | Moment | `comptador` | `suma` | `comptador < n`? |
        | --- | --- | --- | --- |
        | Abans del bucle | 0 | 0 | 0 < 4: sí |
        | 1a volta | 1 | 1 | 1 < 4: sí |
        | 2a volta | 2 | 3 | 2 < 4: sí |
        | 3a volta | 3 | 6 | 3 < 4: sí |
        | 4a volta | 4 | 10 | 4 < 4: **no** |

        Escriu **10**, que és 1 + 2 + 3 + 4. La condició es comprova **abans** de cada volta: quan `comptador` arriba a 4, la pregunta `4 < 4` és falsa i se surt del bucle.

!!! example "B1.7 ★★ Què fa el diagrama?"
    Amb el mateix diagrama de B1.6:

    1. Què escriu si es llegeix `n = 1`? I si `n = 0`? I si `n = 5`?
    2. Explica amb una frase què calcula.
    3. Quin canvi hi faries perquè calculàs el **producte** 1 × 2 × 3 × … × n en lloc de la suma?

    ??? success "Solució"
        1. Amb `n = 1` escriu **1**; amb `n = 0`, **0** (no entra mai al bucle, perquè `0 < 0` és fals); amb `n = 5`, **15**.
        2. Calcula la suma de tots els nombres de l'1 fins a `n`.
        3. Canviar `suma ← 0` per `producte ← 1` i `suma ← suma + comptador` per `producte ← producte × comptador`. El valor inicial ha de ser 1, no 0: si comences amb 0, qualsevol producte dona 0. Amb `n = 5` escriuria 120.

!!! example "B1.8 ★★ Llegeix el diagrama de les entrades"
    Què escriu aquest algorisme per a les edats 3, 11, 12, 40 i 70?

    ```mermaid
    flowchart TD
        A([Inici]) --> B[/Llegir edat/]
        B --> C{edat < 4?}
        C -- Sí --> D[preu ← 0]
        C -- No --> E{edat < 12?}
        E -- Sí --> F[preu ← 5]
        E -- No --> G{edat ≥ 65?}
        G -- Sí --> H[preu ← 6]
        G -- No --> I[preu ← 9]
        D --> J[/Escriure preu/]
        F --> J
        H --> J
        I --> J
        J --> K([Fi])
    ```

    ??? success "Solució"
        | Edat | Camí | Preu |
        | --- | --- | --- |
        | 3 | 3 < 4: sí | 0 |
        | 11 | 11 < 4: no → 11 < 12: sí | 5 |
        | 12 | 12 < 12: no → 12 ≥ 65: no | 9 |
        | 40 | no → no → no | 9 |
        | 70 | no → no → 70 ≥ 65: sí | 6 |

        Els casos que convé provar sempre són els **límits**: 4, 12 i 65. Amb 12 anys ja no es paga el preu infantil, perquè la condició és «menor que 12».

!!! example "B1.9 ★★ Quants de camins?"
    Al diagrama de B1.8, quantes decisions hi ha i quants de preus diferents pot escriure? Quina relació hi ha entre les dues coses?

    ??? success "Solució"
        Hi ha **3 decisions** i **4 preus** possibles (0, 5, 6 i 9). Cada decisió només té dues sortides: amb decisions encadenades d'aquesta manera, per distingir 4 casos en calen 3. En general, amb aquest tipus de cadena, calen tantes decisions com casos menys un.

## B1.3. Traça de pseudocodi

!!! example "B1.10 ★ Canvia les variables"
    Fes la traça d'aquest pseudocodi i digues què escriu.

    ```text title="Pseudocodi"
    Inici
        a ← 5
        b ← a + 2
        a ← a × b
        b ← a − b
        Escriure a, b
    Fi
    ```

    ??? success "Solució"
        | Instrucció | a | b |
        | --- | --- | --- |
        | `a ← 5` | 5 | |
        | `b ← a + 2` | 5 | 7 |
        | `a ← a × b` | 35 | 7 |
        | `b ← a − b` | 35 | 28 |

        Escriu **35 i 28**. A `b ← a − b`, `a` ja val 35, no 5: es fa servir sempre el valor que té la variable **en aquell moment**.

!!! example "B1.11 ★★ El més gran de tres"
    Fes la traça d'aquest algorisme amb els valors (4, 9, 2), (7, 3, 7) i (−1, −5, −2). Què calcula?

    ```text title="Pseudocodi"
    Inici
        Llegir a, b, c
        maxim ← a
        Si b > maxim llavors
            maxim ← b
        FiSi
        Si c > maxim llavors
            maxim ← c
        FiSi
        Escriure maxim
    Fi
    ```

    ??? success "Solució"
        - (4, 9, 2): `maxim` comença a 4; 9 > 4, passa a 9; 2 > 9 és fals. Escriu **9**.
        - (7, 3, 7): comença a 7; 3 > 7 fals; 7 > 7 fals. Escriu **7**.
        - (−1, −5, −2): comença a −1; −5 > −1 fals; −2 > −1 fals. Escriu **−1**.

        Calcula el **màxim** de tres nombres. La idea és suposar que el primer és el més gran i corregir-ho cada vegada que en trobes un de més gran. Funciona també amb nombres negatius, cosa que no passaria si haguessis començat amb `maxim ← 0`.

!!! example "B1.12 ★★ Quantes vegades a la meitat?"
    Quantes vegades es repeteix el bucle i què escriu l'algorisme?

    ```text title="Pseudocodi"
    Inici
        x ← 100
        vegades ← 0
        Mentre x > 1 fer
            x ← x / 2
            vegades ← vegades + 1
        FiMentre
        Escriure vegades
    Fi
    ```

    ??? success "Solució"
        | Volta | x | vegades |
        | --- | --- | --- |
        | (inici) | 100 | 0 |
        | 1 | 50 | 1 |
        | 2 | 25 | 2 |
        | 3 | 12,5 | 3 |
        | 4 | 6,25 | 4 |
        | 5 | 3,125 | 5 |
        | 6 | 1,5625 | 6 |
        | 7 | 0,78125 | 7 |

        Escriu **7**. Després de la 7a volta, `x` val 0,78125 i la condició `x > 1` ja és falsa. Dit d'una altra manera: cal partir 100 per la meitat 7 vegades per baixar d'1.

!!! example "B1.13 ★★ Compta les xifres"
    A `n ← n div 10`, l'operació `div` vol dir **quocient enter**: 3705 div 10 = 370 (es descarten els decimals). Fes la traça amb `n = 3705`. Què escriu? Què calcula l'algorisme?

    ```text title="Pseudocodi"
    Inici
        Llegir n
        xifres ← 0
        Mentre n > 0 fer
            n ← n div 10
            xifres ← xifres + 1
        FiMentre
        Escriure xifres
    Fi
    ```

    ??? success "Solució"
        `n` passa per 3705 → 370 → 37 → 3 → 0, i `xifres` per 0 → 1 → 2 → 3 → 4. Escriu **4**: l'algorisme compta quantes **xifres** té un nombre enter positiu. Cada divisió entera entre 10 en lleva la darrera xifra.

        Fixa't en un cas límit: amb `n = 0` escriu 0, però el 0 té una xifra. Si això importa, s'ha de tractar a part.

!!! example "B1.14 ★★ Dividir restant"
    Fes la traça amb `a = 17` i `b = 5`. Què escriu? Quina operació de les que coneixes fa aquest algorisme?

    ```text title="Pseudocodi"
    Inici
        Llegir a, b
        q ← 0
        Mentre a ≥ b fer
            a ← a − b
            q ← q + 1
        FiMentre
        Escriure q, a
    Fi
    ```

    ??? success "Solució"
        | Volta | a | q |
        | --- | --- | --- |
        | (inici) | 17 | 0 |
        | 1 | 12 | 1 |
        | 2 | 7 | 2 |
        | 3 | 2 | 3 |

        Escriu **3 i 2**: és la **divisió entera**. `q` és el quocient (17 div 5 = 3) i el valor final de `a` és el residu (17 − 15 = 2). L'algorisme divideix només amb restes, com quan comptes quantes vegades cap un nombre dins un altre.

!!! example "B1.15 ★★★ Endevina el nombre"
    Aquest algorisme fa que l'ordinador endevini un nombre de l'1 al 100 que tu has pensat. Tu només respons «més gran», «més petit» o «encertat». Fes la traça si el nombre pensat és **70**: quins nombres diu l'ordinador?

    ```text title="Pseudocodi"
    Inici
        minim ← 1
        maxim ← 100
        resposta ← ""
        Mentre resposta ≠ "encertat" fer
            prova ← (minim + maxim) div 2
            Escriure prova
            Llegir resposta
            Si resposta = "més gran" llavors
                minim ← prova + 1
            Sinó si resposta = "més petit" llavors
                maxim ← prova − 1
            FiSi
        FiMentre
    Fi
    ```

    ??? success "Solució"
        | Volta | minim | maxim | prova | Resposta |
        | --- | --- | --- | --- | --- |
        | 1 | 1 | 100 | 50 | més gran |
        | 2 | 51 | 100 | 75 | més petit |
        | 3 | 51 | 74 | 62 | més gran |
        | 4 | 63 | 74 | 68 | més gran |
        | 5 | 69 | 74 | 71 | més petit |
        | 6 | 69 | 70 | 69 | més gran |
        | 7 | 70 | 70 | 70 | encertat |

        L'ordinador diu 50, 75, 62, 68, 71, 69 i 70: l'encerta a la **7a** prova. Cada pregunta descarta la meitat dels nombres que quedaven. Amb aquesta estratègia, qualsevol nombre de l'1 al 100 s'endevina en 7 proves com a màxim.

## B1.4. Troba l'error

!!! example "B1.16 ★ El diagrama mal fet"
    Una companya ha dibuixat un diagrama de flux amb aquests problemes. Explica per què cada un és incorrecte.

    1. Té dos símbols d'**Inici**.
    2. Un rombe «Quin dia és avui?» té set fletxes de sortida, una per a cada dia de la setmana.
    3. Un rectangle «Llegir la nota» és de procés.
    4. Una fletxa torna enrere i no hi ha cap camí que arribi al **Fi**.

    ??? success "Solució"
        1. Un algorisme comença en un **únic** punt.
        2. Una decisió només té **dues** sortides (sí o no). Per distingir set casos calen preguntes encadenades, com «És dissabte?», «És diumenge?»…
        3. Llegir una dada és una **entrada**: va en un paral·lelogram.
        4. És un **bucle infinit**: l'algorisme no acaba mai. Tot bucle ha de tenir un camí de sortida.

!!! example "B1.17 ★★ L'intercanvi que no funciona"
    Aquest algorisme hauria d'**intercanviar** els valors de `a` i `b` (que `a` acabi amb el valor de `b` i al revés), però no funciona. Fes-ne la traça amb `a = 3` i `b = 8`, explica l'error i corregeix-lo.

    ```text title="Pseudocodi"
    Inici
        Llegir a, b
        a ← b
        b ← a
        Escriure a, b
    Fi
    ```

    ??? success "Solució"
        Després de `a ← b`, `a` val 8 i el 3 s'ha **perdut**. Després, `b ← a` copia el 8. Escriu 8 i 8.

        Cal una variable auxiliar que guardi un dels valors abans d'esborrar-lo, com quan vols intercanviar el contingut de dos tassons i necessites un tercer tassó:

        ```text title="Pseudocodi"
        Inici
            Llegir a, b
            aux ← a
            a ← b
            b ← aux
            Escriure a, b
        Fi
        ```

        Ara escriu 8 i 3.

!!! example "B1.18 ★★ El bucle que no s'atura"
    Aquest algorisme hauria d'escriure els nombres senars de l'1 al 9, però no s'atura mai. Per què? Corregeix-lo.

    ```text title="Pseudocodi"
    Inici
        i ← 1
        Mentre i ≠ 10 fer
            Escriure i
            i ← i + 2
        FiMentre
    Fi
    ```

    ??? success "Solució"
        `i` val 1, 3, 5, 7, 9, 11, 13… Com que sempre és senar, **mai no val 10** i la condició `i ≠ 10` sempre és certa: és un bucle infinit.

        La correcció és fer servir una comparació que no depengui d'encertar un valor exacte: `Mentre i < 10 fer` (o `Mentre i ≤ 9 fer`). Així, quan `i` arriba a 11, se surt del bucle.

!!! example "B1.19 ★★ Aprovat a mitges"
    Aquest algorisme hauria de dir «Aprovat» si la nota és 5 o més i «Suspès» si és menor. Prova'l amb 4, 5 i 7. Troba l'error i corregeix-lo.

    ```text title="Pseudocodi"
    Inici
        Llegir nota
        Si nota > 5 llavors
            Escriure "Aprovat"
        Sinó
            Escriure "Suspès"
        FiSi
    Fi
    ```

    ??? success "Solució"
        Amb 4 escriu «Suspès» (bé) i amb 7, «Aprovat» (bé); però amb **5** escriu «Suspès», i un 5 és un aprovat. La condició ha de ser `nota ≥ 5`.

        És un error típic de **límit**: el programa funciona amb gairebé tots els valors i falla just amb el valor de la frontera. Per això els valors límit sempre s'han de provar.

## B1.5. Dissenya l'algorisme

!!! example "B1.20 ★ La taula de multiplicar"
    Escriu en pseudocodi un algorisme que llegeixi un nombre i n'escrigui la taula de multiplicar de l'1 al 10. Fes servir un bucle `Mentre`.

    ??? success "Solució"
        ```text title="Pseudocodi"
        Inici
            Llegir n
            i ← 1
            Mentre i ≤ 10 fer
                Escriure n, " × ", i, " = ", n × i
                i ← i + 1
            FiMentre
        Fi
        ```

        Amb `n = 3`, les cinc primeres línies són 3, 6, 9, 12 i 15. No t'oblidis de `i ← i + 1`: sense aquesta línia, el bucle no s'aturaria mai.

!!! example "B1.21 ★★ El semàfor"
    Dibuixa el diagrama de flux d'un semàfor per a vianants que funciona així: llum vermell durant 30 segons, llum verd durant 20 segons, llum verd intermitent durant 5 segons i torna a començar. Aquest algorisme, excepcionalment, no acaba mai: per què és correcte en aquest cas?

    ??? success "Solució orientativa"
        ```mermaid
        flowchart TD
            A([Inici]) --> B[Encendre el vermell]
            B --> C[Esperar 30 s]
            C --> D[Encendre el verd]
            D --> E[Esperar 20 s]
            E --> F[Fer intermitent el verd]
            F --> G[Esperar 5 s]
            G --> B
        ```

        Un semàfor ha de funcionar sempre mentre estigui encès: el bucle infinit és **intencionat**. Els programes dels dispositius (semàfors, rellotges, la micro:bit amb el bloc «per sempre») solen tenir un bucle així. La regla «un algorisme ha d'acabar» es refereix als algorismes que resolen un càlcul o una tasca concreta.

!!! example "B1.22 ★★ La mitjana de les notes"
    Escriu en pseudocodi un algorisme que vagi llegint notes fins que s'escrigui **−1** i que llavors escrigui la mitjana de les notes llegides (sense comptar el −1). Fes-ne la traça amb les notes 6, 8, 5 i −1.

    ??? success "Solució"
        ```text title="Pseudocodi"
        Inici
            suma ← 0
            quantes ← 0
            Llegir nota
            Mentre nota ≠ −1 fer
                suma ← suma + nota
                quantes ← quantes + 1
                Llegir nota
            FiMentre
            Si quantes > 0 llavors
                Escriure suma / quantes
            Sinó
                Escriure "No hi ha notes"
            FiSi
        Fi
        ```

        Traça: `suma` passa per 0 → 6 → 14 → 19 i `quantes` per 0 → 1 → 2 → 3. Escriu 19 / 3 ≈ **6,33**.

        Dos detalls importants: la primera nota es llegeix **abans** del bucle, perquè la condició necessita saber-la; i el `Si quantes > 0` evita dividir entre zero si la primera nota ja és −1. El −1 és un **valor sentinella**: no és una dada, sinó el senyal que s'ha acabat.

!!! example "B1.23 ★★ L'ascensor"
    Un ascensor d'un edifici de 6 plantes (de la 0 a la 5) rep la planta on vol anar l'usuari. Dibuixa el diagrama de flux: si la planta no és vàlida, escriu «Planta incorrecta»; si és la planta on ja és, escriu «Ja hi sou»; si no, escriu «Pujant» o «Baixant» segons el cas i, en arribar, actualitza la planta actual.

    ??? success "Solució orientativa"
        ```mermaid
        flowchart TD
            A([Inici]) --> B[/Llegir desti/]
            B --> C{"desti < 0 o desti > 5?"}
            C -- Sí --> D[/Escriure 'Planta incorrecta'/]
            C -- No --> E{desti = actual?}
            E -- Sí --> F[/Escriure 'Ja hi sou'/]
            E -- No --> G{desti > actual?}
            G -- Sí --> H[/Escriure 'Pujant'/]
            G -- No --> I[/Escriure 'Baixant'/]
            H --> J[actual ← desti]
            I --> J
            D --> K([Fi])
            F --> K
            J --> K
        ```

        Primer es comprova que la dada és vàlida, i només després es treballa amb ella. És un ordre habitual en tots els programes: **validar primer**.

!!! example "B1.24 ★★★ Cercar en una llista ordenada"
    La biblioteca té una llista de 1 000 títols ordenats alfabèticament. Compara dos algorismes per trobar-ne un:

    - **A**: mirar els títols un per un, des del primer, fins que el trobes.
    - **B**: mirar el del mig; si el que cerques va abans alfabèticament, quedar-te amb la primera meitat i, si no, amb la segona; repetir amb la meitat que queda.

    1. En el pitjor cas, quants de títols mira cada algorisme?
    2. Quin funciona encara que la llista no estigui ordenada?
    3. Relaciona l'algorisme B amb l'exercici B1.15.

    ??? success "Solució"
        1. **A**: en el pitjor cas, 1 000 (si el títol és el darrer o no hi és). **B**: cada pas deixa la meitat dels títols; com que 2<sup>10</sup> = 1 024 és més que 1 000, en el pitjor cas en mira **10**.
        2. Només **A**. B necessita que la llista estigui ordenada per saber cap a quina meitat ha d'anar.
        3. És la mateixa estratègia que endevinar un nombre: triar el del mig i descartar la meitat a cada pregunta. Es diu **cerca binària** o **dicotòmica**.

        Tots dos algorismes són correctes, però B és molt més **eficient**. Això és el que vol dir la unitat quan diu que un bon algorisme consumeix la menor quantitat possible de recursos.

!!! example "B1.25 ★★★ Any de traspàs"
    Un any és **de traspàs** si és divisible entre 4, excepte els que són divisibles entre 100, que només ho són si també són divisibles entre 400. Dibuixa el diagrama de flux que llegeix un any i diu si és de traspàs. Comprova'l amb 2024, 2027, 1900 i 2000.

    ??? success "Solució orientativa"
        ```mermaid
        flowchart TD
            A([Inici]) --> B[/Llegir any/]
            B --> C{"Divisible entre 400?"}
            C -- Sí --> S[/Escriure 'De traspàs'/]
            C -- No --> D{"Divisible entre 100?"}
            D -- Sí --> N[/Escriure 'No és de traspàs'/]
            D -- No --> E{"Divisible entre 4?"}
            E -- Sí --> S
            E -- No --> N
            S --> F([Fi])
            N --> F
        ```

        | Any | 400? | 100? | 4? | Resultat |
        | --- | --- | --- | --- | --- |
        | 2024 | no | no | sí | De traspàs |
        | 2027 | no | no | no | No |
        | 1900 | no | sí | — | No |
        | 2000 | sí | — | — | De traspàs |

        L'ordre de les preguntes és la clau: si preguntes primer «divisible entre 4?», 1900 diria que sí i t'equivocaries. Començar pel cas més restrictiu simplifica el diagrama.

## B1.6. Del pseudocodi a Python

Aquests exercicis només fan servir el que has vist a l'apartat 1.4: variables, operacions i `print()`. Escriu-los a VS Code quan hagis preparat l'entorn a la [unitat 2](u2-llenguatges-ide.md).

!!! example "B1.26 ★ Tradueix-lo"
    Tradueix a Python aquest pseudocodi i executa'l.

    ```text title="Pseudocodi"
    Inici
        preu ← 12
        quantitat ← 3
        total ← preu × quantitat
        Escriure "Total:", total
    Fi
    ```

    ??? success "Solució"
        ```python
        preu = 12
        quantitat = 3
        total = preu * quantitat
        print("Total:", total)
        ```

        Mostra `Total: 36`.

!!! example "B1.27 ★★ De Python al pseudocodi"
    Fes el camí invers: escriu en pseudocodi el que fa aquest programa i digues què mostra.

    ```python
    km = 42
    hores = 3
    velocitat = km / hores
    print("Velocitat mitjana:", velocitat, "km/h")
    ```

    ??? success "Solució"
        ```text title="Pseudocodi"
        Inici
            km ← 42
            hores ← 3
            velocitat ← km / hores
            Escriure "Velocitat mitjana:", velocitat, "km/h"
        Fi
        ```

        Mostra `Velocitat mitjana: 14.0 km/h`. Python escriu `14.0` i no `14` perquè la divisió `/` sempre dona un nombre decimal; ho veuràs a la [unitat 3](u3-variables-tipus-operadors.md).

!!! example "B1.28 ★★ La traça a Python"
    Tradueix a Python el pseudocodi de B1.10 i afegeix un `print()` després de cada assignació per veure la traça a la pantalla. Coincideix amb la taula que vas fer a mà?

    ??? success "Solució"
        ```python
        a = 5
        print("a =", a)
        b = a + 2
        print("a =", a, "b =", b)
        a = a * b
        print("a =", a, "b =", b)
        b = a - b
        print("a =", a, "b =", b)
        ```

        Sortida:

        ```text
        a = 5
        a = 5 b = 7
        a = 35 b = 7
        a = 35 b = 28
        ```

        Posar `print()` per veure com canvien les variables és una manera senzilla de **depurar**: comprovar pas a pas que el programa fa el que creus. A la [unitat 2](u2-llenguatges-ide.md) veuràs que el depurador de VS Code ho fa sense haver d'escriure res.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 1](u1-algorismia.md), que s'ha fet a partir de materials de Lope González Vázquez (CC BY-NC-SA 4.0). Els preus de l'entrada, del cinema i de la compra són inventats. La regla dels anys de traspàs és la del calendari gregorià. Les traces s'han comprovat amb programes equivalents en Python i els programes de B1.6 s'han executat abans de publicar-los. Il·lustracions pròpies en SVG. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
