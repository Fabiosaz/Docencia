# Fitxa de repàs del 2n trimestre (unitats 4, 5 i 6)

Aquesta fitxa t'ajuda a preparar la prova del 2n trimestre. Hi trobaràs, en poc espai, **el que has de saber fer** de cada unitat, les **fórmules i dades** que cal dominar, els **errors més freqüents** i **33 exercicis mixtos** amb solució. No substitueix les unitats ni els bancs d'exercicis: és un mapa per saber on t'has d'aturar.

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Recordar una idea o aplicar una fórmula directament. |
| ★★ | Mitjà | Combinar dues idees o seguir un procediment de diverses passes. |
| ★★★ | Repte | Resoldre un problema real que barreja unitats. |

Els exercicis es diuen **R.n** (de «repàs») per no confondre'ls amb els de les unitats ni amb els bancs E4.n, E5.n i E6.n.

!!! tip "Com fer servir aquesta fitxa"
    1. Marca a la llista «Sé fer…» de cada unitat el que ja domines.
    2. Fes els exercicis ★ de tot. Si en falles un, torna a l'apartat de la unitat que s'indica.
    3. Fes els ★★ i, almanco, un ★★★.
    4. La prova és **sobretot pràctica**: problemes, taules, circuits i programes, amb una part petita de preguntes de teoria. Practica amb llapis i paper, sense calculadora científica si no te la deixen dur, i **escriu sempre les unitats**.

## La idea que ho lliga tot

Les tres unitats del trimestre parlen de la mateixa cosa amb tecnologies diferents: **prendre decisions a partir d'entrades**. Una porta lògica, una vàlvula pneumàtica i una condició d'un programa poden fer exactament la mateixa funció.

<figure markdown="span">
  ![Taula de dues files i tres columnes. A la fila de la funció «i» hi ha una porta AND, una vàlvula de simultaneïtat i la condició if a and b. A la fila de la funció «o» hi ha una porta OR, una vàlvula selectora i la condició if a or b.](img/repas-2t-logica.svg){ width="700" }
  <figcaption>La mateixa lògica en electrònica, en pneumàtica i en un programa. Esquema propi.</figcaption>
</figure>

## Què has de saber fer

### Unitat 4. Electrònica digital

- [ ] Distingir un senyal analògic d'un de digital i posar-ne exemples.
- [ ] Passar de binari a decimal i de decimal a binari; calcular quants de bits calen per a *n* valors (2ⁿ).
- [ ] Reconèixer les portes NOT, AND, OR, NAND, NOR i XOR pel símbol, l'expressió i la taula de veritat.
- [ ] Escriure l'expressió i la taula de veritat d'un circuit dibuixat.
- [ ] Simplificar amb les propietats de l'àlgebra de Boole i els teoremes de De Morgan.
- [ ] Passar d'un enunciat en paraules a la taula de veritat i a la suma de productes.
- [ ] Simplificar amb un mapa de Karnaugh de 2, 3 o 4 variables i dibuixar el circuit amb portes.

Repassa: [unitat 4](u4-electronica-digital.md) · [banc d'exercicis E4](u4-exercicis.md).

### Unitat 5. Pneumàtica i hidràulica

- [ ] Fer servir P = F / S amb unitats del SI i passar de bar a Pa; distingir pressió relativa i absoluta.
- [ ] Dir la funció de cada element d'un circuit pneumàtic (compressor, unitat de manteniment, vàlvules, cilindres).
- [ ] Calcular la força d'avanç i de retrocés d'un cilindre (de simple i de doble efecte) i triar un diàmetre comercial.
- [ ] Llegir el nom d'una vàlvula (vies/posicions), la numeració de les vies i els accionaments.
- [ ] Explicar com funcionen els circuits bàsics: control directe, des de dos punts (selectora), amb les dues mans (simultaneïtat), regulació de velocitat i control indirecte.
- [ ] Calcular el consum d'aire d'un cilindre amb la llei de Boyle-Mariotte.
- [ ] Aplicar el principi de Pascal (F₁/S₁ = F₂/S₂ i S₁·d₁ = S₂·d₂) i l'equació de continuïtat (Q = S·v).
- [ ] Comparar pneumàtica i hidràulica i triar la més adequada per a un cas.

Repassa: [unitat 5](u5-pneumatica-hidraulica.md) · [banc d'exercicis E5](u5-exercicis.md).

### Unitat 6. Control, robòtica i IoT

- [ ] Identificar sensors, controlador i actuadors d'un sistema i dir si és de llaç obert o tancat.
- [ ] Triar el sensor i l'actuador adequats per a una feina, i dir si un sensor és digital o analògic.
- [ ] Calcular amb senyals: lectura analògica (0-1023), PWM, distància amb ultrasons.
- [ ] Seguir pas a pas (fer la **traça** d'un) programa de control amb una taula, i explicar per què serveix la histèresi.
- [ ] Trobar i corregir errors en un programa de MicroPython senzill.
- [ ] Explicar com es mou un robot de tracció diferencial i què és un grau de llibertat.
- [ ] Ordenar les capes d'un sistema IoT i dir-ne riscs; distingir programació tradicional i aprenentatge automàtic.

Repassa: [unitat 6](u6-control-robotica-iot.md) · [banc d'exercicis E6](u6-exercicis.md) · [projecte del trimestre](projecte-2t-casa-intelligent.md).

## Fórmules i dades

| Unitat | Què | Fórmula o dada |
| --- | --- | --- |
| U4 | Combinacions amb *n* bits | 2ⁿ (del 0 al 2ⁿ − 1) |
| U4 | Valors de les posicions en binari | … 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1 |
| U4 | De Morgan | (A + B)‾ = Ā · B̄ · (A · B)‾ = Ā + B̄ |
| U4 | Absorció | A + A · B = A · A · (A + B) = A |
| U5 | Pressió | P = F / S · 1 bar = 100.000 Pa |
| U5 | Pressió absoluta | P_absoluta ≈ P_manòmetre + 1 bar |
| U5 | Superfície de l'èmbol (avanç) | S = π · D² / 4 (D en metres!) |
| U5 | Superfície en el retrocés | S = π · (D² − d²) / 4 |
| U5 | Força | F = P · S (simple efecte: menys la força de la molla) |
| U5 | Consum per carrera | V = S · L; aire atmosfèric = V · P_absoluta (en bar) |
| U5 | Pascal | F₁ / S₁ = F₂ / S₂ · S₁ · d₁ = S₂ · d₂ |
| U5 | Continuïtat | Q = S · v · S₁ · v₁ = S₂ · v₂ |
| U6 | Entrada analògica de la micro:bit | 0-1023 per a 0-3,3 V → V = valor · 3,3 / 1023 |
| U6 | PWM | % del temps encès = valor / 1023 |
| U6 | Ultrasons | d = 343 m/s · t / 2 |

## Errors freqüents

| Error | Com evitar-lo |
| --- | --- |
| Llegir els residus de dalt a baix en passar a binari | Els residus es llegeixen **de baix a dalt**. Comprova-ho tornant a passar a decimal. |
| Escriure 1 + 1 = 2 en l'àlgebra de Boole | «+» és **OR**: 1 + 1 = 1. |
| Ordenar el mapa de Karnaugh 00, 01, 10, 11 | L'ordre és **00, 01, 11, 10**: entre veïnes només canvia una variable. |
| Fer grups de 3 o de 6 caselles al mapa | Els grups són de **1, 2, 4 o 8**, tan grans com puguis. |
| Calcular la superfície amb el diàmetre en mm o cm | Passa **sempre** el diàmetre a metres abans d'elevar-lo al quadrat. |
| Fer servir el radi com si fos el diàmetre | S = π · D² / 4 = π · r². Si fas servir el radi, no divideixis per 4. |
| Oblidar la tija en el retrocés | En el retrocés l'aire no empeny sobre la part que ocupa la tija: D² − d². |
| Fer Boyle-Mariotte amb la pressió del manòmetre | Cal la pressió **absoluta**: suma-hi 1 bar. |
| Pensar que un cilindre de simple efecte gasta aire en tornar | El retrocés el fa la **molla**: només gasta aire en l'avanç. |
| Confondre «reacciona a un sensor» amb «llaç tancat» | És de llaç tancat si el sensor mesura el **resultat** de l'actuació. |
| Fer la traça sense tenir en compte l'estat anterior | Amb histèresi, si no es compleix cap condició, la sortida **es queda com estava**. |

## Exercicis de repàs

### R.A. Electrònica digital

!!! example "R.1 ★ De binari a decimal"
    Passa a decimal: **110110₂**, **1000001₂** i **11110000₂**.

    ??? success "Solució"
        - 110110₂ = 32 + 16 + 4 + 2 = **54**
        - 1000001₂ = 64 + 1 = **65**
        - 11110000₂ = 128 + 64 + 32 + 16 = **240**

!!! example "R.2 ★ De decimal a binari"
    Passa a binari: **37**, **90** i **255**. Comprova cada resultat tornant-lo a passar a decimal.

    ??? success "Solució"
        - 37 → residus 1, 0, 1, 0, 0, 1 → llegits de baix a dalt: **100101₂** (32 + 4 + 1 = 37 ✔)
        - 90 → residus 0, 1, 0, 1, 1, 0, 1 → **1011010₂** (64 + 16 + 8 + 2 = 90 ✔)
        - 255 → **11111111₂** (8 uns: 128 + 64 + … + 1 = 255 ✔). És el nombre més gran que cap en un byte.

!!! example "R.3 ★ Quants de bits?"
    1. L'institut vol donar un codi binari a cada un dels **100** ordinadors. Quants de bits necessita, com a mínim?
    2. Quants de valors diferents es poden guardar en un byte?

    ??? success "Solució"
        1. Amb 6 bits hi ha 2⁶ = 64 combinacions (no basten); amb 7 bits, 2⁷ = 128 (basten). Calen **7 bits**.
        2. Un byte són 8 bits: 2⁸ = **256** valors (del 0 al 255).

!!! example "R.4 ★ Hexadecimal"
    1. Passa **3F₁₆** a decimal i a binari.
    2. A una pàgina web, el color **#00FF00** té tres parells de xifres: vermell, verd i blau. Quin color és?

    ??? success "Solució"
        1. 3F₁₆ = 3 · 16 + 15 = **63**. Cada xifra hexadecimal són 4 bits: 3 = 0011 i F = 1111 → **0011 1111₂** = 111111₂.
        2. Vermell 00 (res), verd FF (el màxim, 255) i blau 00: és **verd pur**.

!!! example "R.5 ★ Taula de veritat"
    Fes la taula de veritat de **S = (A + B) · C̄**.

    ??? success "Solució"
        | A | B | C | A + B | C̄ | S |
        | --- | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 | 1 | 0 |
        | 0 | 0 | 1 | 0 | 0 | 0 |
        | 0 | 1 | 0 | 1 | 1 | **1** |
        | 0 | 1 | 1 | 1 | 0 | 0 |
        | 1 | 0 | 0 | 1 | 1 | **1** |
        | 1 | 0 | 1 | 1 | 0 | 0 |
        | 1 | 1 | 0 | 1 | 1 | **1** |
        | 1 | 1 | 1 | 1 | 0 | 0 |

!!! example "R.6 ★★ Quina porta és?"
    Les columnes de sortida de dues portes de dues entrades són (per a AB = 00, 01, 10, 11):

    1. 0, 1, 1, 0
    2. 1, 0, 0, 0

    Quina porta és cada una? Explica com ho has sabut.

    ??? success "Solució"
        1. **XOR**: val 1 quan les entrades són diferents.
        2. **NOR**: val 1 només quan totes les entrades valen 0 (és la contrària de l'OR, que donaria 0, 1, 1, 1).

!!! example "R.7 ★★ Simplificar amb Boole"
    Simplifica i digues quina propietat fas servir a cada passa:

    1. S = A · B + A · B · C + A · B̄
    2. S = (A + B) · (A + B̄)
    3. S = (Ā + B̄)‾

    ??? success "Solució"
        1. Per absorció, A · B + A · B · C = A · B. Queda A · B + A · B̄ = A · (B + B̄) = A · 1 = **A**.
        2. Per la distributiva (A + X) · (A + Y) = A + X · Y: A + B · B̄ = A + 0 = **A**.
        3. Per De Morgan, (Ā + B̄)‾ = (Ā)‾ · (B̄)‾, i per la doble negació, **A · B**.

!!! example "R.8 ★★ De la taula a la funció"
    Una funció de tres variables val 1 només en les combinacions **001**, **011** i **111** (ABC).

    1. Escriu la suma de productes.
    2. Simplifica-la amb un mapa de Karnaugh.

    ??? success "Solució"
        1. S = Ā · B̄ · C + Ā · B · C + A · B · C
        2. Mapa:

            | C \ AB | 00 | 01 | 11 | 10 |
            | --- | --- | --- | --- | --- |
            | **0** | 0 | 0 | 0 | 0 |
            | **1** | 1 | 1 | 1 | 0 |

            - Columnes 00 i 01 amb C = 1: A val 0, B canvia → **Ā · C**.
            - Columnes 01 i 11 amb C = 1: B val 1, A canvia → **B · C**.

            **S = Ā · C + B · C** (la casella 011 és a tots dos grups, i no passa res).

!!! example "R.9 ★★ Karnaugh de quatre variables"
    Una funció de quatre variables (ABCD) val 1 en les combinacions 0000, 0010, 1000, 1010, 0101, 0111, 1101 i 1111. Simplifica-la.

    ??? success "Solució"
        Mapa (files AB, columnes CD):

        | AB \ CD | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **00** | 1 | 0 | 0 | 1 |
        | **01** | 0 | 1 | 1 | 0 |
        | **11** | 0 | 1 | 1 | 0 |
        | **10** | 1 | 0 | 0 | 1 |

        - Les **quatre cantonades** són veïnes (el mapa és circular per dalt i per baix, i per l'esquerra i la dreta): B = 0 i D = 0 → **B̄ · D̄**.
        - El **quadrat del centre**: B = 1 i D = 1 → **B · D**.

        **S = B̄ · D̄ + B · D**. A i C no influeixen. (És la contrària d'una XOR entre B i D: val 1 quan B i D són iguals.)

!!! example "R.10 ★★★ L'avís del cinturó"
    Un cotxe té tres sensors: porta oberta (**P** = 1), clau posada (**C** = 1) i cinturó cordat (**K** = 1). Un pitet (**S**) ha de sonar si la clau està posada i, a més, la porta és oberta o el cinturó no està cordat.

    1. Fes la taula de veritat.
    2. Escriu la funció simplificada.
    3. Dibuixa el circuit amb portes.

    ??? success "Solució"
        1. Taula:

            | P | C | K | S |
            | --- | --- | --- | --- |
            | 0 | 0 | 0 | 0 |
            | 0 | 0 | 1 | 0 |
            | 0 | 1 | 0 | **1** |
            | 0 | 1 | 1 | 0 |
            | 1 | 0 | 0 | 0 |
            | 1 | 0 | 1 | 0 |
            | 1 | 1 | 0 | **1** |
            | 1 | 1 | 1 | **1** |

        2. Directament de l'enunciat: **S = C · (P + K̄)** = C · P + C · K̄. Amb Karnaugh s'obté el mateix: un grup P · C (files 110 i 111) i un grup C · K̄ (010 i 110).
        3. Circuit: una NOT per a K, una OR amb P i K̄, i una AND amb la sortida de l'OR i C. (Amb la forma C · P + C · K̄ caldrien dues AND i una OR: la primera forma estalvia una porta.)

### R.B. Pneumàtica i hidràulica

!!! example "R.11 ★ Unitats de pressió"
    1. Passa 4 bar a pascals.
    2. Passa 250.000 Pa a bar.
    3. Un manòmetre marca 5 bar. Quina és, aproximadament, la pressió absoluta?

    ??? success "Solució"
        1. 4 · 100.000 = **400.000 Pa**
        2. 250.000 / 100.000 = **2,5 bar**
        3. 5 + 1 = **6 bar** absoluts (el manòmetre no compta la pressió atmosfèrica).

!!! example "R.12 ★ Calcular una pressió"
    Un èmbol de **15 cm²** rep una força de **300 N**. Quina pressió fa, en Pa i en bar?

    ??? success "Solució"
        S = 15 cm² = 0,0015 m² (1 m² = 10.000 cm²).

        P = F / S = 300 / 0,0015 = **200.000 Pa = 2 bar**.

!!! example "R.13 ★★ Avanç i retrocés"
    Un cilindre de doble efecte té un èmbol de **80 mm** i una tija de **25 mm**, i treballa a **6 bar**. Calcula la força teòrica d'avanç i la de retrocés. Quin percentatge de força perd en el retrocés?

    ??? success "Solució"
        P = 600.000 Pa; D = 0,08 m; d = 0,025 m.

        - Avanç: S = π · 0,08² / 4 ≈ 0,005 027 m² → F = 600.000 · 0,005 027 ≈ **3.016 N**.
        - Retrocés: S = π · (0,08² − 0,025²) / 4 ≈ 0,004 536 m² → F ≈ **2.721 N**.
        - Perd 3.016 − 2.721 = 295 N, que és un 295 / 3.016 ≈ **9,8 %**. Coincideix amb la part de superfície que ocupa la tija: (25/80)² ≈ 0,098.

!!! example "R.14 ★★ Triar el diàmetre"
    Una màquina necessita una força d'avanç de **1.500 N** a **6 bar**. Els diàmetres comercials són 32, 40, 50, 63 i 80 mm. Quin cilindre triaries?

    ??? success "Solució"
        S = F / P = 1.500 / 600.000 = 0,0025 m².

        D = √(4 · S / π) = √(4 · 0,0025 / π) ≈ 0,0564 m = **56,4 mm**.

        El de 50 mm no basta; es tria el comercial superior, **63 mm**, que també deixa marge per als fregaments.

!!! example "R.15 ★ Llegir una vàlvula"
    1. Què vol dir **5/2**?
    2. A què es connecta la via **1**? I la **3**?
    3. Quina vàlvula faries servir per governar un cilindre de simple efecte? I un de doble efecte?

    ??? success "Solució"
        1. **5 vies** (orificis) i **2 posicions** (dos quadrats al símbol).
        2. La 1 és l'**alimentació** (aire a pressió); la 3 és un **escapament** a l'atmosfera.
        3. Simple efecte: una **3/2** (normalment tancada). Doble efecte: una **5/2** (o una 4/2).

!!! example "R.16 ★ Relaciona"
    Relaciona cada element amb la seva funció o el seu equivalent:

    | Element | Funció o equivalent |
    | --- | --- |
    | 1. Vàlvula selectora | a. Frenar un cilindre |
    | 2. Vàlvula de simultaneïtat | b. Funció OR |
    | 3. Antiretorn | c. Díode |
    | 4. Reguladora de cabal | d. Funció AND |
    | 5. Unitat de manteniment | e. Filtrar l'aire i regular-ne la pressió |

    ??? success "Solució"
        **1-b**, **2-d**, **3-c**, **4-a**, **5-e**.

!!! example "R.17 ★★ Control des de dos punts"
    La porta d'un magatzem la mou un cilindre de **doble efecte**. S'ha de poder obrir des de dins o des de fora amb un polsador (n'hi ha un a cada costat). Quins elements calen i com es connecten?

    ??? success "Solució"
        - Dues vàlvules **3/2 NT** amb polsador i retorn per molla, una a cada costat.
        - Una vàlvula **selectora** (funció OR), que rep l'aire de les dues 3/2.
        - Una vàlvula **5/2 pilotada** pneumàticament i amb retorn per molla, governada per la sortida de la selectora.
        - El **cilindre de doble efecte**, connectat a les sortides 2 i 4 de la 5/2.

        Si es prem qualsevol polsador, la selectora deixa passar l'aire, pilota la 5/2 i el cilindre avança. La selectora també evita que l'aire d'un polsador s'escapi per l'escapament de l'altra vàlvula.

!!! example "R.18 ★★ Consum d'aire"
    Un cilindre de **simple efecte** de 40 mm de diàmetre i 120 mm de carrera treballa a **5 bar** i fa **8 avanços** per minut. Quant d'aire atmosfèric gasta per minut?

    ??? success "Solució"
        - Només gasta aire en l'**avanç** (el retrocés el fa la molla).
        - V = π · 0,04² / 4 · 0,12 ≈ 0,000 151 m³ = **0,151 L** d'aire comprimit.
        - Pressió absoluta: 5 + 1 = 6 bar → aire atmosfèric per avanç: 0,151 · 6 ≈ **0,905 L**.
        - Per minut: 0,905 · 8 ≈ **7,2 L/min**.

!!! example "R.19 ★★ El gat hidràulic"
    Un gat hidràulic té un èmbol petit de **4 cm²** i un de gran de **200 cm²**. Ha d'aixecar una cantonada d'un cotxe que fa una força de **12.000 N**.

    1. Quina força cal fer a l'èmbol petit?
    2. Quant ha de baixar l'èmbol petit, en total, perquè el gran pugi 10 cm?
    3. Si cada bombada fa baixar l'èmbol petit 10 cm, quantes bombades calen?

    ??? success "Solució"
        1. F₁ = F₂ · S₁ / S₂ = 12.000 · 4 / 200 = **240 N**.
        2. d₁ = d₂ · S₂ / S₁ = 10 · 200 / 4 = **500 cm**.
        3. 500 / 10 = **50 bombades**. Per això un gat té una vàlvula antiretorn: l'oli passa cap a l'èmbol gran a cada bombada i no torna enrere.

!!! example "R.20 ★★ Cabal i velocitat"
    Per un tub d'**1 cm** de diàmetre circula aigua a **2 m/s**.

    1. Quin és el cabal, en L/s i en L/min?
    2. Més endavant, el tub s'eixampla a 2 cm de diàmetre. A quina velocitat hi circula l'aigua?

    ??? success "Solució"
        1. S = π · 0,01² / 4 ≈ 0,000 078 5 m². Q = S · v ≈ 0,000 157 m³/s ≈ **0,157 L/s** ≈ **9,4 L/min**.
        2. El diàmetre és el doble, així que la superfície és 2² = 4 vegades més gran. La velocitat és 4 vegades més petita: **0,5 m/s**.

!!! example "R.21 ★★★ Pneumàtica o hidràulica?"
    Per a cada aplicació, tria pneumàtica o hidràulica i dona'n dues raons de la taula de l'apartat 5.7:

    1. Les portes d'un autobús.
    2. L'elevador d'un taller de cotxes.
    3. Un robot que col·loca galetes dins capses en una fàbrica.
    4. El braç d'una excavadora.

    ??? success "Solució"
        1. **Pneumàtica**: força moderada, moviment ràpid i, si hi ha una fuita, l'aire no embruta.
        2. **Hidràulica**: força molt gran i posició precisa (l'oli no es comprimeix, el cotxe no baixa a poc a poc).
        3. **Pneumàtica**: moviments ràpids i repetitius de força petita; a la indústria alimentària interessa que les fuites siguin només d'aire.
        4. **Hidràulica**: forces enormes i control precís de la posició del braç.

### R.C. Control, robòtica i IoT

!!! example "R.22 ★ Obert o tancat?"
    Classifica cada sistema en llaç obert o tancat. En els tancats, digues el sensor.

    1. Una torradora amb temporitzador.
    2. Una planxa amb termòstat.
    3. Un rentaplats que fa sempre el mateix programa de 90 minuts.
    4. Un cotxe amb control de velocitat de creuer.

    ??? success "Solució"
        1. **Obert**: torra un temps fix sense mirar el pa.
        2. **Tancat**: un **sensor de temperatura** (termòstat) mesura la planxa i talla o connecta la resistència.
        3. **Obert**: no comprova si els plats ja són nets.
        4. **Tancat**: un **sensor de velocitat** mesura la velocitat real i el controlador accelera o deixa d'accelerar per mantenir la consigna.

!!! example "R.23 ★ Quin sensor?"
    Tria el sensor més adequat per a cada feina i digues si és digital o analògic:

    1. Un robot ha de seguir una línia negra al terra.
    2. Un robot ha de saber a quina distància té la paret.
    3. Un comptapassos ha de detectar el moviment del braç.
    4. Un fanal s'ha d'encendre quan es fa fosc.
    5. Una porta de garatge s'ha d'aturar quan arriba a dalt de tot.

    ??? success "Solució"
        1. **Infraroig** (sensor de línia): pot ser digital (negre/blanc) o analògic (quantitat de llum reflectida).
        2. **Ultrasons**: analògic (dona una distància).
        3. **Acceleròmetre**: analògic.
        4. **LDR** o fotodíode: analògic (es compara amb un llindar).
        5. **Final de carrera**: digital.

!!! example "R.24 ★ Quin actuador?"
    Tria l'actuador més adequat:

    1. La barrera d'un aparcament, que s'ha de quedar exactament vertical.
    2. Moure el capçal d'una impressora 3D amb molta precisió.
    3. Encendre, des d'una micro:bit, una bomba d'aigua de 230 V.
    4. Les rodes d'un robot.

    ??? success "Solució"
        1. **Servomotor** (va a un angle concret, 90°, i s'hi manté).
        2. **Motor pas a pas**.
        3. Un **relé** (la micro:bit no pot donar aquest corrent ni aquesta tensió; el relé separa els dos circuits).
        4. **Motors de corrent continu** (amb un controlador de motors).

!!! example "R.25 ★★ Mesurar amb ultrasons"
    Un sensor d'ultrasons rep l'eco **5,8 ms** després d'enviar el pols. A quina distància és l'obstacle? (Velocitat del so: 343 m/s.)

    ??? success "Solució"
        d = v · t / 2 = 343 · 0,0058 / 2 ≈ **0,99 m** (uns 99 cm). Es divideix per 2 perquè el so fa el camí d'anada i el de tornada.

!!! example "R.26 ★★ Entrades i sortides analògiques"
    1. Un sensor connectat al pin 1 de la micro:bit fa que `pin1.read_analog()` doni **512**. Quina tensió hi ha, aproximadament, al pin?
    2. Amb `pin0.write_analog(256)`, quin percentatge del temps està encès el LED? Fa més o menys llum que amb `write_analog(1023)`?

    ??? success "Solució"
        1. V = 512 · 3,3 / 1023 ≈ **1,65 V**: la meitat de 3,3 V.
        2. 256 / 1023 ≈ **25 %** del temps encès. Fa **menys** llum: amb 1023 està encès el 100 % del temps.

!!! example "R.27 ★★ Traça amb histèresi"
    Aquest programa controla una estufa connectada al pin 0:

    ```python
    from microbit import *

    consigna = 20
    marge = 1
    while True:
        t = temperature()
        if t < consigna - marge:
            pin0.write_digital(1)
        elif t > consigna + marge:
            pin0.write_digital(0)
        sleep(5000)
    ```

    L'estufa comença apagada. Completa la taula per a aquestes lectures de temperatura: 22, 20, 18, 19, 20, 22, 21.

    ??? success "Solució"
        L'estufa s'encén per davall de 19 °C i s'apaga per damunt de 21 °C. Entre 19 i 21, **es queda com estava**.

        | Lectura | t (°C) | Condició que es compleix | Estufa |
        | --- | --- | --- | --- |
        | 1 | 22 | t > 21 | Apagada |
        | 2 | 20 | Cap | Apagada (com estava) |
        | 3 | 18 | t < 19 | **Encesa** |
        | 4 | 19 | Cap (19 no és < 19) | Encesa (com estava) |
        | 5 | 20 | Cap | Encesa |
        | 6 | 22 | t > 21 | **Apagada** |
        | 7 | 21 | Cap (21 no és > 21) | Apagada |

!!! example "R.28 ★★ Troba els errors"
    Aquest programa havia d'encendre un LED (pin 0) quan hi ha poca llum i apagar-lo quan n'hi ha molta, però no funciona. Troba **quatre** errors i escriu el programa correcte.

    ```python
    from microbit import *
    llum = display.read_light_level()
    while True
        if llum = 50:
            pin0.write_digital(1)
    ```

    ??? success "Solució"
        1. Falten els **dos punts** després de `while True`.
        2. `llum = 50` és una assignació: per comparar es fa servir `==`, i aquí, a més, el que volem és `<` («poca llum»).
        3. La llum es llegeix **una sola vegada, fora del bucle**: la lectura ha d'anar dins el `while`.
        4. Falta l'`else` per **apagar** el LED quan hi ha molta llum (si no, un cop encès no s'apaga mai).

        També convé posar un `sleep` perquè no llegeixi sense parar.

        ```python
        from microbit import *

        while True:
            llum = display.read_light_level()
            if llum < 50:
                pin0.write_digital(1)
            else:
                pin0.write_digital(0)
            sleep(500)
        ```

!!! example "R.29 ★★ Tracció diferencial"
    Un robot té dos motors: (velocitat de la roda esquerra, velocitat de la roda dreta), amb valors positius cap endavant. Què fa en cada cas?

    1. (50, 50)
    2. (50, 20)
    3. (−40, 40)
    4. (0, 50)

    ??? success "Solució"
        1. Va **recte** endavant.
        2. La roda esquerra va més ràpid: gira **cap a la dreta** (cap al costat de la roda més lenta) fent una corba.
        3. Les rodes giren en sentits contraris: **gira sobre si mateix** cap a l'esquerra.
        4. La roda esquerra està aturada: gira **cap a l'esquerra** pivotant sobre la roda esquerra.

!!! example "R.30 ★ Graus de llibertat"
    Un braç robòtic té una base que gira, una espatla i un colze que pugen i baixen, un canell que gira i una pinça que s'obre i es tanca. Quants de graus de llibertat té el braç? Quina part és l'efector final?

    ??? success "Solució"
        Té **4 graus de llibertat**: base, espatla, colze i canell (quatre articulacions, quatre moviments independents). La **pinça** és l'efector final: obrir-la i tancar-la és la feina de l'eina, no un moviment del braç.

!!! example "R.31 ★ Les capes de l'IoT"
    Un hort intel·ligent té aquests elements. Classifica'ls en les quatre capes d'un sistema IoT (dispositius, connectivitat, núvol, aplicació):

    sensor d'humitat · servidor que guarda les mesures · Wi-Fi de l'institut · electrovàlvula del reg · aplicació del mòbil amb gràfics · micro:bit

    ??? success "Solució"
        | Capa | Elements |
        | --- | --- |
        | Dispositius | Sensor d'humitat, electrovàlvula del reg, micro:bit |
        | Connectivitat | Wi-Fi de l'institut |
        | Núvol | Servidor que guarda les mesures |
        | Aplicació | Aplicació del mòbil amb gràfics |

!!! example "R.32 ★★ Regles o exemples?"
    Digues si cada sistema funciona amb **programació tradicional** (algú hi ha escrit les regles) o amb **aprenentatge automàtic** (ha après d'exemples). En el cas d'aprenentatge automàtic, digues un possible **biaix**.

    1. Un reg que s'activa si la humitat és menor que 300.
    2. Una aplicació que reconeix plantes per una foto, entrenada amb milers de fotos.
    3. Un termòstat amb consigna i histèresi.

    ??? success "Solució"
        1. **Programació tradicional**: la regla `humitat < 300` l'ha escrita una persona.
        2. **Aprenentatge automàtic**: ha après de fotos. Biaix possible: si gairebé totes les fotos eren de plantes d'un altre clima o fetes amb molta llum, pot fallar amb plantes mediterrànies o amb fotos fosques.
        3. **Programació tradicional**: les regles (encendre per davall de la consigna menys el marge, apagar per damunt) són escrites.

!!! example "R.33 ★★★ La barrera de l'aparcament"
    La barrera de l'aparcament de l'institut la puja un **cilindre pneumàtic de doble efecte**. Ha de pujar (**S** = 1) si hi ha un cotxe davant (**C** = 1) i el conductor passa una targeta vàlida (**T** = 1), o bé si el conserge prem el seu botó (**V** = 1).

    1. Escriu la funció lògica i la taula de veritat.
    2. Quina vàlvula governaria el cilindre si el controla una micro:bit? Com faries que la barrera **baixi a poc a poc**?
    3. Escriu el programa per a la micro:bit. Simula la targeta amb el botó A, el botó del conserge amb el botó B i el sensor de cotxe amb una entrada digital al pin 1. L'electrovàlvula (a través d'un relé) va al pin 0. La barrera s'ha de quedar dalt 5 s.

    ??? success "Solució"
        1. **S = T · C + V**.

            | T | C | V | S |
            | --- | --- | --- | --- |
            | 0 | 0 | 0 | 0 |
            | 0 | 0 | 1 | **1** |
            | 0 | 1 | 0 | 0 |
            | 0 | 1 | 1 | **1** |
            | 1 | 0 | 0 | 0 |
            | 1 | 0 | 1 | **1** |
            | 1 | 1 | 0 | **1** |
            | 1 | 1 | 1 | **1** |

        2. Una **electrovàlvula 5/2** amb retorn per molla: amb senyal, el cilindre avança i la barrera puja; sense senyal, torna a la posició de repòs i baixa. Per baixar a poc a poc, una **reguladora de cabal unidireccional** al conducte per on surt l'aire durant la baixada.
        3. Programa:

            ```python
            from microbit import *

            while True:
                targeta = button_a.is_pressed()
                cotxe = pin1.read_digital() == 1
                vigilant = button_b.is_pressed()
                if (targeta and cotxe) or vigilant:
                    pin0.write_digital(1)          # electrovàlvula: la barrera puja
                    display.show(Image.ARROW_N)
                    sleep(5000)                    # la deixa oberta 5 s
                else:
                    pin0.write_digital(0)          # la barrera baixa (o es queda baixada)
                    display.show(Image.NO)
                sleep(100)
            ```

            Fixa't que la condició del programa és exactament la funció de l'apartat 1: `and` fa el paper del producte i `or`, de la suma. Una millora de seguretat: no deixar baixar la barrera mentre el sensor detecti el cotxe a sota.

---

!!! quote "Fonts i llicència"
    Fitxa elaborada per a aquesta web (enunciats, solucions i esquema propis), a partir de les [unitats 4](u4-electronica-digital.md), [5](u5-pneumatica-hidraulica.md) i [6](u6-control-robotica-iot.md) de Tecnologia. Les funcions de la micro:bit segueixen la [documentació de MicroPython per a la micro:bit](https://microbit-micropython.readthedocs.io/). Els càlculs, les simplificacions (amb SymPy) i les traces s'han comprovat amb Python; els programes R.27, R.28 i R.33 s'han provat amb Python 3 i una simulació de la llibreria de la micro:bit, no amb una placa real. Les dades dels problemes són valors d'exemple, no les característiques de components concrets. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
