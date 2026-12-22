# Unitat 5. Banc d'exercicis de pneumàtica i hidràulica

Aquest banc completa la [unitat 5](u5-pneumatica-hidraulica.md) amb 42 exercicis més i una pràctica de simulació de circuits. Estan ordenats per temes i, dins de cada tema, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una fórmula o una regla de la unitat. |
| ★★ | Mitjà | Combinar dues idees (pressió i superfície, força i consum…) o llegir un esquema. |
| ★★★ | Repte | Passar d'un problema real a un càlcul o a un circuit, o detectar un error. |

Els exercicis es diuen **E5.n** per no confondre'ls amb els «Exercici 5.n» de la unitat. Al final hi ha una [pràctica](#e58-practica-simular-un-circuit-pas-a-pas) per simular circuits amb un programa o a paper.

## Formulari

Tens aquestes fórmules a la unitat; aquí les tens juntes per no haver d'anar amunt i avall.

| Què | Fórmula | Unitats |
| --- | --- | --- |
| Pressió | P = F / S | Pa = N/m² · 1 bar = 100.000 Pa |
| Superfície de l'èmbol (avanç) | S = π · D² / 4 | D en **metres** → S en m² |
| Superfície en el retrocés | S = π · (D² − d²) / 4 | d = diàmetre de la tija |
| Força d'un cilindre | F = P · S (simple efecte: menys la força de la molla) | P en Pa, S en m² → F en N |
| Volum d'una carrera | V = S · L | L = carrera en metres → V en m³ (1 m³ = 1.000 L) |
| Aire atmosfèric equivalent | V_atm = V · (P_relativa + 1) | pressió en bar |
| Principi de Pascal | F₁ / S₁ = F₂ / S₂ · S₁ · d₁ = S₂ · d₂ | |
| Cabal i continuïtat | Q = S · v · S₁ · v₁ = S₂ · v₂ | Q en m³/s (1 L/min = 1/60.000 m³/s) |
| Pes d'una massa | F = m · g, amb g = 9,8 m/s² | |

!!! tip "Com treure'n profit"
    Fes primer els ★ de cada apartat. Si te surten sense mirar la solució, passa als ★★. Abans d'obrir la solució d'un càlcul, fes-te dues preguntes: **he passat els mil·límetres a metres?** i **he passat els bar a pascals?** Són els dos errors que fan que un resultat surti mil o cent mil vegades massa gran o massa petit.

## E5.1. Pressió i unitats

!!! example "E5.1 ★ Canvis d'unitats"
    Completa: 3 bar = … Pa · 250.000 Pa = … bar · 8 bar = … kPa · 2 atm ≈ … bar · 50 bar = … MPa

    ??? success "Solució"
        | Dada | Càlcul | Resultat |
        | --- | --- | --- |
        | 3 bar | 3 · 100.000 | **300.000 Pa** |
        | 250.000 Pa | 250.000 / 100.000 | **2,5 bar** |
        | 8 bar | 1 bar = 100 kPa → 8 · 100 | **800 kPa** |
        | 2 atm | 2 · 1,013 | **≈ 2,03 bar** |
        | 50 bar | 50 · 100.000 = 5.000.000 Pa | **5 MPa** |

!!! example "E5.2 ★ Calcula la pressió"
    Una força de 600 N actua sobre una superfície de 0,002 m². Quina pressió fa, en pascals i en bar?

    ??? success "Solució"
        P = F / S = 600 / 0,002 = **300.000 Pa = 3 bar**.

!!! example "E5.3 ★ Absoluta o relativa?"
    1. El manòmetre d'una instal·lació marca 7 bar. Quina és la pressió absoluta aproximada?
    2. El manòmetre d'una roda de bicicleta desinflada marca 0 bar. Vol dir que dins la roda no hi ha aire?
    3. Per què per aplicar la llei de Boyle-Mariotte s'han de fer servir pressions absolutes?

    ??? success "Solució"
        1. Absoluta ≈ relativa + 1 = **8 bar**.
        2. **No.** El manòmetre marca la pressió per damunt de l'atmosfèrica. A 0 bar relatius, dins la roda hi ha aire a pressió atmosfèrica (≈ 1 bar absolut), la mateixa que a fora: per això no fa força.
        3. Perquè la llei relaciona la quantitat real d'aire amb la pressió real. Si es fes servir la relativa, l'aire a pressió atmosfèrica tendria «pressió 0» i el càlcul diria que no ocupa cap volum.

!!! example "E5.4 ★★ El taló d'agulla"
    Una persona pesa 600 N. Calcula la pressió que fa sobre el terra si recolza tot el pes:

    1. Sobre una sabata plana de 150 cm².
    2. Sobre un taló d'agulla d'1 cm².

    Explica per què un taló d'agulla pot fer malbé un terra de fusta i una sabata plana no.

    ??? success "Solució"
        Primer, les superfícies en m²: 150 cm² = 0,015 m²; 1 cm² = 0,0001 m².

        1. P = 600 / 0,015 = **40.000 Pa** (0,4 bar).
        2. P = 600 / 0,0001 = **6.000.000 Pa** (60 bar).

        La força és la mateixa, però la superfície és 150 vegades més petita: la pressió és **150 vegades més gran**. És la mateixa idea que fa que un ganivet esmolat talli: poca superfície, molta pressió.

!!! example "E5.5 ★★ L'error dels mil·límetres"
    Tres alumnes calculen la superfície d'un èmbol de 25 mm de diàmetre:

    - L'Aina posa D = 25 i obté S ≈ 490,9.
    - En Biel posa D = 2,5 i obté S ≈ 4,909.
    - La Carla posa D = 0,025 i obté S ≈ 0,000 490 9.

    En quines unitats està cada resultat? Quin s'ha de fer servir per calcular F = P · S amb P en pascals?

    ??? success "Solució"
        - Aina: **490,9 mm²**. Biel: **4,909 cm²**. Carla: **0,000 490 9 m²**.
        - Tots tres són la mateixa superfície. Però com que 1 Pa = 1 N/m², només el de la **Carla** (en m²) dona la força en newtons directament. Amb el de l'Aina la força sortiria **un milió de vegades** massa gran (1 m² = 1.000.000 mm²).

!!! example "E5.6 ★★ La pressió de les rodes"
    Un cotxe pesa 12.000 N, repartits igual entre les quatre rodes. Cada roda toca el terra amb una superfície de 150 cm². Quina pressió hi ha d'haver dins les rodes, aproximadament, perquè aguantin el cotxe? Dona-la en bar.

    ??? success "Solució"
        Cada roda aguanta 12.000 / 4 = 3.000 N. S = 150 cm² = 0,015 m².

        P = 3.000 / 0,015 = **200.000 Pa = 2 bar** (relatius).

        És una aproximació: la goma del pneumàtic també aguanta una part del pes. Però mostra la idea: com més inflada està la roda, menys superfície toca el terra.

## E5.2. La força dels cilindres

!!! example "E5.7 ★ Força d'avanç"
    Un cilindre té un èmbol de 32 mm de diàmetre i treballa a 6 bar. Quina força teòrica fa en l'avanç?

    ??? success "Solució"
        D = 0,032 m; P = 600.000 Pa.

        S = π · 0,032² / 4 ≈ 0,000 804 m². F = 600.000 · 0,000 804 ≈ **483 N**.

!!! example "E5.8 ★ Avanç i retrocés"
    Un cilindre de doble efecte té un èmbol de 50 mm i una tija de 20 mm. Treballa a 8 bar. Calcula la força teòrica d'avanç i la de retrocés.

    ??? success "Solució"
        P = 800.000 Pa.

        - Avanç: S = π · 0,05² / 4 ≈ 0,001 963 m². F ≈ 800.000 · 0,001 963 ≈ **1.571 N**.
        - Retrocés: S = π · (0,05² − 0,02²) / 4 ≈ 0,001 649 m². F ≈ 800.000 · 0,001 649 ≈ **1.319 N**.

        El retrocés fa menys força perquè la tija tapa una part de l'èmbol.

!!! example "E5.9 ★★ Simple efecte amb molla"
    Un cilindre de simple efecte té un èmbol de 25 mm i treballa a 6 bar. La molla fa una força de 30 N. Quina força útil fa en l'avanç? I en el retrocés?

    ??? success "Solució"
        S = π · 0,025² / 4 ≈ 0,000 491 m². Força de l'aire: 600.000 · 0,000 491 ≈ 295 N.

        - Avanç: 295 − 30 ≈ **265 N** (l'aire ha de vèncer la molla).
        - Retrocés: només la força de la molla, **30 N**. Per això els cilindres de simple efecte serveixen per empènyer, però no per estirar càrregues.

!!! example "E5.10 ★★ Quin cilindre compram?"
    Una màquina ha de fer una força d'avanç de 2.000 N amb aire a 6 bar. Els diàmetres comercials són 32, 40, 50, 63, 80 i 100 mm. Quin diàmetre tries? Comprova que el de 63 mm no basta.

    ??? success "Solució"
        S = F / P = 2.000 / 600.000 ≈ 0,003 333 m².

        D = √(4 · S / π) ≈ 0,065 m = **65 mm**. El primer diàmetre comercial que el supera és **80 mm**.

        Comprovació: amb 63 mm, S ≈ 0,003 117 m² i F ≈ 1.870 N, que és menys de 2.000 N.

!!! example "E5.11 ★★ Quina pressió cal?"
    Tens un cilindre de 40 mm de diàmetre i vols que faci una força de 500 N en l'avanç. A quina pressió has de posar el regulador?

    ??? success "Solució"
        S = π · 0,04² / 4 ≈ 0,001 257 m².

        P = F / S = 500 / 0,001 257 ≈ 397.900 Pa ≈ **4 bar**.

!!! example "E5.12 ★★ Els fregaments"
    Un cilindre de 63 mm treballa a 6 bar. Els fregaments li fan perdre un 10 % de la força teòrica.

    1. Quina és la força teòrica d'avanç?
    2. Quina és la força real?
    3. Quina massa màxima podria aixecar si treballa en vertical (g = 9,8 m/s²)?

    ??? success "Solució"
        1. S = π · 0,063² / 4 ≈ 0,003 117 m². F ≈ 600.000 · 0,003 117 ≈ **1.870 N**.
        2. F real = 0,9 · 1.870 ≈ **1.683 N**.
        3. m = F / g = 1.683 / 9,8 ≈ **172 kg** (sense cap marge de seguretat).

!!! example "E5.13 ★★★ La tija que fa perdre força"
    Un cilindre té un èmbol de 40 mm. Quin diàmetre de tija faria que la força de retrocés fos exactament el 75 % de la d'avanç?

    ??? success "Solució"
        La pressió és la mateixa, així que la relació de forces és la relació de superfícies:

        (D² − d²) / D² = 0,75 → d² = 0,25 · D² → d = 0,5 · D = **20 mm**.

        Fixa't que no cal saber la pressió ni calcular cap superfície: basta comparar.

!!! example "E5.14 ★★★ Aixecar caixes"
    Un cilindre vertical ha d'aixecar caixes de 30 kg. Per seguretat, el cilindre ha de poder fer una força un 50 % més gran que el pes. La instal·lació treballa a 6 bar. Quin diàmetre comercial (32, 40, 50 o 63 mm) tries?

    ??? success "Solució"
        - Pes: 30 · 9,8 = 294 N. Amb el 50 % de marge: 294 · 1,5 = **441 N**.
        - S = 441 / 600.000 = 0,000 735 m². D = √(4 · 0,000 735 / π) ≈ 0,0306 m ≈ 31 mm.
        - Es tria **32 mm**, que fa ≈ 483 N (més de 441 N).

## E5.3. El consum d'aire

!!! example "E5.15 ★★ Volum d'una carrera"
    Un cilindre de 32 mm de diàmetre té una carrera de 200 mm. Quin volum d'aire comprimit omple en cada avanç? Dona-ho en litres.

    ??? success "Solució"
        S ≈ 0,000 804 m² (E5.7). V = S · L = 0,000 804 · 0,2 ≈ 0,000 161 m³ ≈ **0,16 L**.

!!! example "E5.16 ★★ Consum d'un cilindre de simple efecte"
    Un cilindre de simple efecte de 25 mm de diàmetre i 50 mm de carrera treballa a 6 bar i fa 20 avanços per minut. Quant d'aire atmosfèric consumeix per minut?

    ??? success "Solució"
        Un cilindre de simple efecte **només gasta aire en l'avanç**: el retrocés el fa la molla.

        - V per avanç = 0,000 491 · 0,05 ≈ 0,000 024 5 m³ ≈ 0,0245 L d'aire comprimit.
        - Aire atmosfèric: 0,0245 · (6 + 1) ≈ 0,172 L.
        - Per minut: 0,172 · 20 ≈ **3,4 L/min**.

!!! example "E5.17 ★★★ Consum d'un cilindre de doble efecte"
    Un cilindre de doble efecte té D = 50 mm, d = 20 mm i una carrera de 100 mm. Treballa a 6 bar i fa 15 cicles complets per minut. Quant d'aire atmosfèric gasta per minut? I en una jornada de 8 hores?

    ??? success "Solució"
        - S avanç ≈ 0,001 963 m²; S retrocés ≈ 0,001 649 m² (E5.8).
        - V per cicle = (0,001 963 + 0,001 649) · 0,1 ≈ 0,000 361 m³ ≈ 0,361 L.
        - Aire atmosfèric per cicle: 0,361 · 7 ≈ 2,53 L.
        - Per minut: 2,53 · 15 ≈ **37,9 L/min**.
        - En 8 hores: 37,9 · 60 · 8 ≈ 18.200 L ≈ **18,2 m³**.

!!! example "E5.18 ★★★ Quant dura el dipòsit?"
    El dipòsit d'un compressor té 50 L i està a 8 bar (relatius). El compressor s'atura i el cilindre de l'E5.17 continua fent feina. El circuit necessita almanco 6 bar per funcionar.

    1. Quants de litres d'aire atmosfèric hi ha dins el dipòsit ple?
    2. Quants se'n poden gastar abans de baixar a 6 bar?
    3. Quant de temps pot funcionar el cilindre sense que torni a arrancar el compressor?

    ??? success "Solució"
        1. Pressió absoluta: 9 bar. Per Boyle-Mariotte: 50 · 9 = **450 L** d'aire atmosfèric.
        2. A 6 bar relatius (7 absoluts) hi quedarien 50 · 7 = 350 L. Es poden gastar 450 − 350 = **100 L**.
        3. t = 100 / 37,9 ≈ **2,6 minuts**. Per això el compressor arrenca i s'atura constantment: el dipòsit només és una reserva.

## E5.4. Vàlvules i lectura d'esquemes

!!! example "E5.19 ★ Vies i posicions"
    Explica què vol dir cada designació i digues quantes caselles (quadrats) té el símbol: 3/2 · 5/2 · 2/2 · 4/3

    ??? success "Solució"
        | Designació | Vies (orificis) | Posicions (quadrats) |
        | --- | --- | --- |
        | 3/2 | 3 | 2 |
        | 5/2 | 5 | 2 |
        | 2/2 | 2 (entrada i sortida: obre o tanca) | 2 |
        | 4/3 | 4 | 3 (sovint, la del mig deixa el cilindre aturat) |

        El primer nombre sempre són les **vies**, i el segon, les **posicions**.

!!! example "E5.20 ★ Els números de les vies"
    En una vàlvula 5/2, a quina via connectes: el conducte que ve del compressor? Els dos conductes que van al cilindre? Els silenciadors d'escapament?

    ??? success "Solució"
        - Del compressor: via **1** (alimentació).
        - Cap al cilindre: vies **2** i **4** (utilització).
        - Silenciadors: vies **3** i **5** (escapament).

!!! example "E5.21 ★ Identifica les vàlvules"
    Digues el tipus (vies/posicions), com s'acciona, com torna a repòs i, si és una 3/2, si és normalment tancada (NT) o normalment oberta (NO).

    <figure markdown="span">
      ![Quatre símbols de vàlvules: A i B tenen dos quadrats i tres vies, C i D en tenen dos i cinc vies; A i D duen un polsador a l'esquerra, B una palanca i C un triangle de pilotatge; totes tenen una molla a la dreta](img/u5-ex-valvules.svg){ width="560" }
      <figcaption>Vàlvules de l'exercici E5.21. Esquema propi.</figcaption>
    </figure>

    ??? success "Solució"
        Recorda que el quadrat de **repòs** és el que toca la molla (el de la dreta).

        | Vàlvula | Tipus | Accionament | Retorn | Observacions |
        | --- | --- | --- | --- | --- |
        | A | 3/2 | Polsador | Molla | **NT**: en repòs, l'1 està tancada i el 2 va a escapament |
        | B | 3/2 | Palanca | Molla | **NO**: en repòs, l'aire passa d'1 a 2 |
        | C | 5/2 | Pilotatge pneumàtic | Molla | La mou un senyal d'aire d'una altra vàlvula |
        | D | 5/2 | Polsador | Molla | Control directe d'un cilindre de doble efecte |

!!! example "E5.22 ★ Relaciona"
    Relaciona cada situació amb l'accionament més adequat: polsador · pedal · rodet · pilotatge pneumàtic · electrovàlvula

    1. Un cilindre ha d'invertir el moviment ell tot sol quan arriba al final.
    2. Un operari té les mans ocupades sostenint una peça.
    3. Una micro:bit ha de decidir quan s'obre una porta.
    4. Una vàlvula grossa ha d'obeir una vàlvula petita que és lluny.
    5. Un operari obre una comporta mentre manté el dit a sobre.

    ??? success "Solució"
        1 → **rodet** (final de carrera) · 2 → **pedal** · 3 → **electrovàlvula** · 4 → **pilotatge pneumàtic** · 5 → **polsador**.

!!! example "E5.23 ★★ Llegeix l'esquema (I): control des de dos punts"
    <figure markdown="span">
      ![Esquema: dues vàlvules 3/2 amb polsador, 1V1 i 1V2, alimentades cadascuna per una font d'aire, envien la sortida a les dues entrades d'una vàlvula selectora 1V3, la sortida de la qual va a un cilindre de simple efecte 1A](img/u5-ex-circuit-or.svg){ width="520" }
      <figcaption>Circuit dels exercicis E5.23 i E5.25. Esquema propi.</figcaption>
    </figure>

    1. Fes una llista dels elements i digues què fa cadascun.
    2. Completa la taula: 0 = polsador sense prémer, 1 = premut; cilindre: «dins» o «fora».

        | A | B | Cilindre |
        | --- | --- | --- |
        | 0 | 0 | |
        | 0 | 1 | |
        | 1 | 0 | |
        | 1 | 1 | |

    3. Quina porta lògica fa aquest circuit?
    4. Per què no es poden unir els dos conductes amb una simple T, sense la vàlvula 1V3?

    ??? success "Solució"
        1. **1V1** i **1V2**: vàlvules 3/2 NT amb polsador i retorn per molla. **1V3**: vàlvula selectora. **1A**: cilindre de simple efecte. A baix, les fonts d'aire a pressió i els escapaments.
        2. El cilindre surt si es prem **qualsevol** dels dos polsadors:

            | A | B | Cilindre |
            | --- | --- | --- |
            | 0 | 0 | dins |
            | 0 | 1 | fora |
            | 1 | 0 | fora |
            | 1 | 1 | fora |

        3. Una porta **OR**: S = A + B.
        4. Si només es prem A, l'aire sortiria per la T cap a la vàlvula 1V2, que en repòs té el 2 connectat a l'**escapament**: l'aire s'escaparia i el cilindre no avançaria (o ho faria malament). La selectora tapa l'entrada que no té pressió.

!!! example "E5.24 ★★ Llegeix l'esquema (II): les dues mans"
    <figure markdown="span">
      ![Esquema: dues vàlvules 3/2 amb polsador, una per a cada mà, envien senyals discontinus a una vàlvula de simultaneïtat 1V3; la seva sortida pilota una vàlvula 5/2 1V4 amb retorn per molla, que alimenta un cilindre de doble efecte 1A per les vies 4 i 2](img/u5-ex-circuit-and.svg){ width="540" }
      <figcaption>Circuit dels exercicis E5.24 i E5.27. Esquema propi.</figcaption>
    </figure>

    1. Quina vàlvula governa directament el cilindre? Com s'acciona?
    2. En repòs, per quin costat del cilindre entra l'aire? On és la tija?
    3. Què passa si només es prem el polsador de la mà esquerra?
    4. Què passa si, amb el cilindre fora, es deixa anar una de les dues mans?
    5. Per què les línies dels polsadors són discontínues?

    ??? success "Solució"
        1. La **1V4**, una 5/2 **pilotada** pneumàticament i amb retorn per molla.
        2. En repòs l'aire va d'**1 a 2**, que entra pel costat de la tija: el cilindre està **dins** (retrocedit).
        3. Arriba aire només a una entrada de la vàlvula de simultaneïtat, que **no** deixa sortir res. La 1V4 no canvia i el cilindre **es queda dins**.
        4. La simultaneïtat deixa de donar senyal, la molla torna la 1V4 a repòs i el cilindre **torna a entrar**. És una mesura de seguretat: la premsa només baixa mentre les dues mans són als polsadors.
        5. Perquè són **senyals de pilotatge**: porten poc aire, només per moure una vàlvula, no per moure el cilindre.

!!! example "E5.25 ★★ Pneumàtica i portes lògiques"
    1. Quina vàlvula fa la funció OR? I la funció AND?
    2. Una vàlvula 3/2 **normalment oberta** amb polsador: quina porta lògica fa entre el polsador (entrada) i la sortida 2?
    3. Vols que un cilindre avanci si es prem **A o B**, però **només si** la porta de protecció està tancada (C). Escriu l'expressió i digues quines vàlvules de lògica necessites i en quin ordre.

    ??? success "Solució"
        1. OR: vàlvula **selectora**. AND: vàlvula de **simultaneïtat**.
        2. Una porta **NOT**: sense prémer (0) hi ha aire a la sortida (1); en prémer (1) se'n talla el pas (0).
        3. **S = (A + B) · C**. Primer, una **selectora** amb A i B; la seva sortida i el senyal de C (una vàlvula amb rodet que la porta prem en tancar-se) van a una **vàlvula de simultaneïtat**. La sortida de la simultaneïtat pilota la vàlvula que governa el cilindre.

!!! example "E5.26 ★★ Vertader o fals"
    Corregeix les falses.

    1. Una vàlvula 3/2 serveix per governar un cilindre de doble efecte.
    2. Els conductes es connecten al quadrat que representa la posició de repòs.
    3. El triangle que hi ha davall d'una via indica que és un escapament.
    4. Un cilindre de doble efecte fa la mateixa força en l'avanç que en el retrocés.
    5. Un regulador de cabal serveix per canviar la força del cilindre.
    6. Una electrovàlvula permet controlar un circuit pneumàtic amb un programa.
    7. En un cilindre de simple efecte, la molla ajuda l'aire durant l'avanç.
    8. La unitat de manteniment filtra l'aire, en regula la pressió i el lubrica.

    ??? success "Solució"
        1. **Fals.** Per a doble efecte cal una **5/2** (o una 4/2): s'ha d'enviar aire a dues entrades. La 3/2 és per a simple efecte.
        2. **Vertader.**
        3. **Vertader.**
        4. **Fals.** El retrocés fa **menys** força, perquè la tija tapa part de l'èmbol.
        5. **Fals.** Regula la **velocitat**. La força depèn de la pressió i la superfície.
        6. **Vertader.**
        7. **Fals.** La molla va **en contra** de l'aire durant l'avanç: resta força. Ajuda en el retrocés.
        8. **Vertader.**

!!! example "E5.27 ★★★ On va el regulador?"
    A la premsa de l'E5.24 volem que el cilindre **avanci lentament** i **retrocedeixi ràpid**. Tenim una vàlvula reguladora de cabal **unidireccional**, que frena l'aire que hi passa en un sentit i el deixa passar lliure en l'altre.

    1. En quin conducte la col·locaries: el que va de la via 4 al cilindre o el que va de la via 2?
    2. En quin sentit ha de frenar l'aire?
    3. Per què se sol regular l'aire que **surt** del cilindre i no el que hi entra?

    ??? success "Solució"
        1. Durant l'avanç, l'aire **entra** per la via 4 (costat de l'èmbol) i **surt** pel costat de la tija cap a la via 2. Es col·loca al conducte del **costat de la tija** (via 2).
        2. Ha de frenar l'aire que **surt del cilindre** cap a la vàlvula, i deixar passar lliure el que hi entra (així el retrocés és ràpid).
        3. Si es frena l'aire que surt, el cilindre té aire a pressió pels dos costats i avança de manera **més uniforme**. Si es frenàs l'entrada, l'èmbol tendria tendència a avançar a estirades. A l'apartat 5.4.3 de la unitat el regulador també es col·loca a la sortida del cilindre.

!!! example "E5.28 ★★★ Troba els errors"
    Un alumne ha descrit així el circuit d'una porta que s'ha d'obrir i tancar amb un cilindre de doble efecte. Troba els tres errors.

    > «Connect el compressor a la via 3 d'una vàlvula 3/2 amb polsador. Les vies 2 i 4 van al cilindre. Per fer que la porta s'obri més a poc a poc, pos un regulador de cabal que redueix la pressió.»

    ??? success "Solució"
        1. L'alimentació va a la via **1**, no a la 3 (la 3 és un escapament).
        2. Una vàlvula 3/2 no té via 4: per a un cilindre de **doble efecte** cal una **5/2**.
        3. El regulador de cabal no redueix la pressió: **frena el cabal** d'aire i, per tant, la velocitat. Qui redueix la pressió és el **regulador de pressió** de la unitat de manteniment.

## E5.5. De l'enunciat al circuit

Per a cada exercici, fes una llista dels elements, explica'n el funcionament i, si pots, dibuixa'n l'esquema.

!!! example "E5.29 ★★ L'expulsor de peces"
    Al final d'una cinta transportadora, un operari ha d'empènyer les peces defectuoses cap a una caixa. Té les mans ocupades revisant les peces. El cilindre només ha d'empènyer; no ha d'estirar res.

    ??? success "Solució"
        - Un cilindre de **simple efecte** (només empeny, i el retorn el fa la molla).
        - Una vàlvula **3/2 NT accionada per pedal** i retorn per molla, perquè té les mans ocupades.
        - Funcionament: en trepitjar el pedal, l'aire va d'1 a 2 i la tija surt i empeny la peça; en deixar-lo, el cilindre es buida per l'escapament i la molla el fa entrar.

!!! example "E5.30 ★★ La barrera de l'aparcament"
    La barrera d'un aparcament es mou amb un cilindre de doble efecte. S'ha de poder aixecar des de la garita del vigilant **o** des d'un polsador a l'entrada. Mentre es prem qualsevol dels dos, la barrera queda aixecada.

    ??? success "Solució"
        - Dues vàlvules **3/2 NT amb polsador** (garita i entrada).
        - Una vàlvula **selectora** (OR) que rep les dues sortides.
        - Una vàlvula **5/2 pilotada** amb retorn per molla, governada per la selectora.
        - El cilindre de **doble efecte**.
        - Funcionament: S = A + B. Si es deixen anar els dos polsadors, la molla torna la 5/2 a repòs i la barrera baixa. Seria raonable afegir-hi un regulador de cabal perquè baixi a poc a poc.

!!! example "E5.31 ★★★ La premsa amb porta de protecció"
    Una premsa ha de baixar **només** si es compleixen tres condicions alhora: mà esquerra al polsador, mà dreta al polsador i porta de protecció tancada. La porta, en tancar-se, prem una vàlvula amb rodet.

    ??? success "Solució"
        - Tres vàlvules **3/2 NT**: dues amb polsador i una amb **rodet** (la de la porta).
        - Les vàlvules de simultaneïtat tenen **dues** entrades. Per fer una AND de tres, se'n posen **dues en cadena**: la primera rep les dues mans; la segona rep la sortida de la primera i el senyal de la porta. S = (A · B) · C.
        - La sortida de la segona pilota una **5/2 amb retorn per molla**, que governa el cilindre de **doble efecte**.
        - És el mateix que fer una AND de tres entrades amb portes de dues entrades a la unitat 4.

!!! example "E5.32 ★★★ El vaivé automàtic"
    Un cilindre de doble efecte ha d'anar endavant i enrere tot sol mentre l'interruptor general està activat. Disposes de:

    - Una vàlvula **5/2 amb pilotatge pneumàtic pels dos costats** (sense molla). Aquesta vàlvula té **memòria**: quan rep un senyal per un costat canvia de posició i s'hi queda, encara que el senyal desaparegui, fins que en rep un per l'altre costat.
    - Dues vàlvules **3/2 amb rodet**: una al punt on la tija és dins (a1) i una al punt on la tija és fora (a2).
    - Una vàlvula **3/2 amb palanca amb enclavament** (es queda en la posició on la deixes).

    Explica com connectaries els elements i descriu un cicle complet.

    ??? success "Solució"
        - La palanca alimenta la vàlvula de rodet **a1**. La sortida d'**a1** pilota el costat de la 5/2 que fa **avançar** el cilindre.
        - La vàlvula de rodet **a2** està alimentada directament i la seva sortida pilota el costat de la 5/2 que fa **retrocedir** el cilindre.
        - Cicle: amb la palanca activada i el cilindre dins, a1 està premuda → la 5/2 canvia → la tija **avança**. En sortir, a1 es deixa de prémer, però la 5/2 **recorda** la posició. Quan la tija arriba al final, prem a2 → la 5/2 canvia a l'altra posició → la tija **retrocedeix**. En arribar dins, torna a prémer a1 i el cicle es repeteix.
        - Si es desactiva la palanca, a1 ja no rep aire: el cilindre acaba el cicle, es queda **dins** i s'atura.

!!! example "E5.33 ★★★ Una micro:bit i una electrovàlvula"
    Vols que una micro:bit obri la porta pneumàtica d'una maqueta quan el sensor de llum detecti que és de dia. Suposa que l'electrovàlvula 5/2 que tens al taller funciona a 24 V i necessita més corrent del que pot donar un pin de la micro:bit.

    1. Per què no es pot connectar la bobina de l'electrovàlvula directament a un pin de la micro:bit?
    2. Quin component de la unitat 3 faries servir entre la micro:bit i l'electrovàlvula?
    3. Escriu en pseudocodi el programa de la micro:bit.

    ??? success "Solució"
        1. El pin de la micro:bit dona una tensió molt més baixa (uns 3 V) i molt poc corrent: no pot moure la bobina, i intentar-ho podria espenyar la placa.
        2. Un **relé** (o un **transistor** que actuï com a interruptor), amb una **font de 24 V** separada per a la bobina. Com que la bobina és una càrrega inductiva, convé posar-hi un **díode** de protecció en paral·lel.
        3. Pseudocodi:

            ```text
            per sempre:
                llum ← llegir el sensor de llum
                si llum > llindar:
                    activar el pin del relé   (porta oberta)
                si no:
                    desactivar el pin del relé (porta tancada)
                esperar 1 segon
            ```

        El control electrònic decideix i la pneumàtica fa la força: és la idea de l'electropneumàtica, que enllaça amb la [unitat 6](u6-control-robotica-iot.md).

## E5.6. Hidràulica

!!! example "E5.34 ★ Premsa hidràulica"
    L'èmbol petit d'una premsa fa 5 cm² i el gran, 200 cm². Si s'aplica una força de 50 N a l'èmbol petit, quina força fa el gran?

    ??? success "Solució"
        F₂ = F₁ · S₂ / S₁ = 50 · 200 / 5 = **2.000 N**. La força es multiplica per 40.

        No cal passar els cm² a m²: totes dues superfícies tenen les mateixes unitats i només importa la relació.

!!! example "E5.35 ★ Compte amb els diàmetres"
    Els èmbols d'una premsa fan 2 cm i 10 cm de **diàmetre**. Per quant es multiplica la força? Si al petit hi fas 100 N, quina força fa el gran?

    ??? success "Solució"
        El diàmetre és 5 vegades més gran, però la superfície depèn del **quadrat** del diàmetre: 5² = **25**.

        F₂ = 100 · 25 = **2.500 N**. L'error típic és respondre «per 5».

!!! example "E5.36 ★★ L'elevador del taller"
    Un elevador hidràulic ha d'aixecar un cotxe de 15.000 N. L'èmbol gran fa 25 cm de diàmetre i el petit, 2 cm.

    1. Quina força s'ha de fer a l'èmbol petit?
    2. Si el cotxe ha de pujar 1,8 m, quant s'hauria de moure l'èmbol petit?
    3. Si l'èmbol petit és una bomba que fa recorreguts de 15 cm, quantes vegades s'ha de bombar?
    4. A quina pressió està l'oli? Dona-la en bar.

    ??? success "Solució"
        Relació de superfícies: (25 / 2)² = 156,25.

        1. F₁ = 15.000 / 156,25 = **96 N** (com aixecar uns 10 kg).
        2. d₁ = 1,8 · 156,25 ≈ **281 m**. El que es guanya en força es perd en recorregut.
        3. 281,25 / 0,15 = **1.875 bombades**. Per això els elevadors reals tenen una bomba amb motor.
        4. S₂ = π · 0,25² / 4 ≈ 0,049 09 m². P = 15.000 / 0,049 09 ≈ 305.600 Pa ≈ **3,1 bar**.

!!! example "E5.37 ★★ La canonada que s'estreny"
    Per un tub de 4 cm de diàmetre circula aigua a 0,5 m/s.

    1. Quin és el cabal en L/s i en L/min?
    2. Més endavant el tub s'estreny a 2 cm de diàmetre. A quina velocitat hi passa l'aigua?

    ??? success "Solució"
        1. S = π · 0,04² / 4 ≈ 0,001 257 m². Q = 0,001 257 · 0,5 ≈ 0,000 628 m³/s = **0,63 L/s ≈ 37,7 L/min**.
        2. El diàmetre és la meitat → la superfície és 4 vegades més petita → la velocitat és 4 vegades més gran: **2 m/s**.

!!! example "E5.38 ★★★ Avança o retrocedeix més aviat?"
    Una bomba dona 20 L/min a un cilindre hidràulic amb D = 80 mm, d = 40 mm i una carrera de 0,5 m.

    1. A quina velocitat avança la tija? Quant tarda a sortir del tot?
    2. A quina velocitat retrocedeix? Quant tarda?
    3. Per què és més ràpid un moviment que l'altre, si la bomba dona el mateix cabal?

    ??? success "Solució"
        Q = 20 / 60.000 ≈ 0,000 333 m³/s.

        1. S avanç = π · 0,08² / 4 ≈ 0,005 027 m². v = Q / S ≈ **0,066 m/s**. t = 0,5 / 0,066 ≈ **7,5 s**.
        2. S retrocés = π · (0,08² − 0,04²) / 4 ≈ 0,003 770 m². v ≈ **0,088 m/s**. t ≈ **5,7 s**.
        3. En el retrocés, l'oli omple un volum **més petit** (la tija n'ocupa una part). Amb el mateix cabal, s'omple abans: el retrocés és **més ràpid**, però fa **menys força**.

!!! example "E5.39 ★★★ Excavadora contra compressor"
    El cilindre del braç d'una excavadora fa 100 mm de diàmetre i treballa a 200 bar.

    1. Quina força fa en l'avanç? A quantes tones equival (g = 9,8 m/s²)?
    2. Quina força faria el mateix cilindre amb aire a 6 bar?
    3. Per què les màquines d'obra fan servir hidràulica i no pneumàtica?

    ??? success "Solució"
        1. S = π · 0,1² / 4 ≈ 0,007 854 m². F = 20.000.000 · 0,007 854 ≈ **157.000 N**, el pes d'unes **16 tones**.
        2. F = 600.000 · 0,007 854 ≈ **4.700 N**, unes 33 vegades menys.
        3. L'oli es pot treballar a pressions molt altes i, com que no es comprimeix, el braç es queda quiet on es vol encara que aguanti molt de pes. Amb aire, caldria un cilindre enorme i el braç «botaria» perquè l'aire es comprimeix.

## E5.7. Repàs de tota la unitat

!!! example "E5.40 ★ Pneumàtica o hidràulica?"
    Digues quina tecnologia triaries per a cada aplicació i per què.

    1. Les portes d'un autobús.
    2. Una grua que aixeca contenidors.
    3. Una màquina que omple pots de iogurt.
    4. Els frens d'un cotxe.
    5. Un tornavís del taller de motos.
    6. Un elevador de cadira de rodes en un autobús.

    ??? success "Solució"
        1. **Pneumàtica**: moviment ràpid, força moderada i l'autobús ja té aire comprimit per als frens.
        2. **Hidràulica**: forces molt grans i posició precisa.
        3. **Pneumàtica**: l'aire no embruta si hi ha una fuita, important en alimentació.
        4. **Hidràulica**: el líquid no es comprimeix i transmet la força del pedal a les quatre rodes de manera immediata.
        5. **Pneumàtica**: eines lleugeres, ràpides i sense risc d'oli.
        6. **Hidràulica**: força gran, moviment lent i suau, i ha d'aturar-se exactament a l'altura de la vorera.

        Algunes respostes es poden justificar d'una altra manera: el que compta és el motiu.

!!! example "E5.41 ★★ Explica-ho amb les teves paraules"
    Respon en dues o tres línies:

    1. Per què l'aire comprimit és car, si l'aire és gratuït?
    2. Per què en una instal·lació pneumàtica s'escolta un xiulet cada vegada que es mou un cilindre?
    3. Per què un cilindre pneumàtic no es pot aturar amb precisió a la meitat del recorregut?

    ??? success "Solució"
        1. Perquè per comprimir-lo cal un **compressor** que gasta molta **electricitat**, i a més s'escalfa i hi ha fuites.
        2. És l'aire de l'altre costat de l'èmbol que surt per l'**escapament** de la vàlvula. Per això s'hi posen silenciadors.
        3. Perquè l'aire es **comprimeix**: si la càrrega canvia, l'aire es comprimeix més o menys i la tija es mou. L'oli, en canvi, és pràcticament incompressible.

!!! example "E5.42 ★★★ Problema complet: la porta del magatzem"
    La porta corredissa d'un magatzem pesa poc, però el fregament de les guies fa que es necessitin **300 N** per moure-la en tots dos sentits. Es vol moure amb un cilindre de doble efecte a 6 bar, amb una tija de 16 mm.

    1. Quin diàmetre comercial (25, 32, 40 o 50 mm) cal perquè **el retrocés** (el moviment més dèbil) faci almanco 300 N?
    2. Amb aquest cilindre i una carrera de 400 mm, quant d'aire atmosfèric es gasta per cada obertura i tancament?
    3. Quina vàlvula i quin accionament proposes perquè el vigilant obri i tanqui la porta amb un sol comandament que es quedi en la posició on el deixa?

    ??? success "Solució"
        1. Es comprova el retrocés amb cada diàmetre: S = π · (D² − 0,016²) / 4.
            - 25 mm: S ≈ 0,000 290 m² → F ≈ 174 N. No basta.
            - 32 mm: S ≈ 0,000 603 m² → F ≈ 362 N. **Basta.**

            Es tria **32 mm** (l'avanç, amb ≈ 483 N, també basta).

        2. V = (0,000 804 + 0,000 603) · 0,4 ≈ 0,000 563 m³ ≈ 0,563 L d'aire comprimit. Aire atmosfèric: 0,563 · 7 ≈ **3,9 L** per cicle.
        3. Una vàlvula **5/2 amb palanca amb enclavament** (o amb memòria): en moure la palanca, la porta s'obre i es queda oberta; en tornar-la a moure, es tanca. Amb un polsador i retorn per molla, el vigilant hauria de mantenir-lo premut.

## E5.8. Pràctica: simular un circuit pas a pas

**Objectiu**: comprovar que els circuits que dissenyes funcionen abans de muntar-los, seguint l'estat de cada vàlvula i de cada cilindre en cada moment.

**Material**: el simulador pneumàtic que tengui el centre (per exemple, **FluidSIM**, si en teniu llicència) o, si no n'hi ha, **paper, llapis i dos colors**. També hi ha l'[activitat interactiva d'EducaMadrid](https://www.educa2.madrid.org/web/educamadrid/principal/files/a1c18b06-dde8-4e44-98a0-49f0e0f2c425/Cuestiones_Tecnologia_Industrial/Circuitos_neumatica.htm) que enllaça la unitat, per repassar els circuits bàsics.

**Durada**: 2 sessions. Es pot fer per parelles.

### Passos

1. **Escalfament amb el circuit OR** (figura de l'E5.23). Copia l'esquema. Pinta de **vermell** els conductes que tenen aire a pressió i de **blau** els que estan connectats a l'escapament, en dues situacions: sense prémer res, i prement només el polsador A. Comprova que el resultat coincideix amb la taula de l'E5.23.
2. **Taula d'estats del circuit de les dues mans** (figura de l'E5.24). Fes una taula amb una fila per a cada pas i aquestes columnes: *polsador esquerre*, *polsador dret*, *sortida de 1V3*, *posició de 1V4 (repòs/accionada)*, *cilindre*. Els passos són:
    1. Res premut.
    2. Es prem l'esquerre.
    3. Es prem també el dret.
    4. Es deixa anar l'esquerre.
    5. Es deixen anar tots dos.
3. **Afegeix el regulador** de l'E5.27 a l'esquema de les dues mans i marca-hi amb una fletxa el sentit en què frena l'aire.
4. **Dissenya i simula un circuit nou**: tria'n un de l'apartat E5.5 (E5.29, E5.30 o E5.31). Dibuixa'n l'esquema amb els símbols de la unitat, numera els elements (1A, 1V1, 1V2…) i fes-ne la taula d'estats com al pas 2.
5. **Si teniu simulador**: munta els circuits dels passos 2 i 4, prova cada fila de la taula d'estats i anota si el simulador fa el mateix que havies previst. Si no coincideix, explica on era l'error: a l'esquema o a la taula.

!!! tip "Opció al taller"
    Amb dues xeringues i un tub (com al repte 5.1 de la unitat) podeu comprovar el principi de Pascal: posau-hi aigua, premeu la xeringa petita i mesurau quant es mou la grossa. Comparau la relació de recorreguts amb la relació de superfícies (E5.35).

### Què s'ha de lliurar

Un document amb els esquemes pintats (pas 1), les dues taules d'estats (passos 2 i 4), l'esquema amb el regulador (pas 3) i, si heu fet servir el simulador, una captura de cada circuit i la comparació amb la previsió.

| Criteri | 2 punts | 1 punt | 0 punts |
| --- | --- | --- | --- |
| Circuit OR pintat | Les dues situacions són correctes | Una situació té errors | No s'ha fet |
| Taula de les dues mans | Els cinc passos són correctes | Un o dos errors | Més errors o no s'ha fet |
| Regulador | Conducte i sentit correctes i justificats | Conducte correcte, sentit erroni o sense justificar | No s'ha fet |
| Circuit nou | Esquema amb símbols correctes, elements numerats i taula d'estats coherent | Un error als símbols o a la taula | Diversos errors o no s'ha fet |
| Comprovació | Comparació amb el simulador (o, sense simulador, revisió creuada amb una altra parella) i errors explicats | Comprovació incompleta | No s'ha comprovat |

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 5](u5-pneumatica-hidraulica.md). Tots els càlculs s'han comprovat amb un programa en Python abans de publicar-los. Les dades dels problemes (pesos, diàmetres, cabals) són valors d'exemple escollits per fer els càlculs, no mesures d'aparells concrets. Esquemes pneumàtics simplificats de creació pròpia, inspirats en la simbologia habitual de vàlvules i cilindres. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
