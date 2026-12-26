# Unitat 8. Banc d'exercicis d'arquitectura bioclimàtica i transport sostenible

Aquest banc completa la [unitat 8](u8-bioclimatica-transport.md) amb 32 exercicis més. Estan ordenats per temes i, dins de cada tema, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer una idea de la unitat o aplicar una fórmula directament. |
| ★★ | Mitjà | Fer un càlcul de dues o tres passes o aplicar una estratègia a un cas concret. |
| ★★★ | Repte | Prendre una decisió amb càlculs, comparar alternatives o trobar un error de raonament. |

Els exercicis es diuen **E8.n** per no confondre'ls amb els «Exercici 8.n» de la unitat.

!!! warning "Sobre les xifres"
    Les transmitàncies, els consums, els preus i les emissions dels problemes són **supòsits** per practicar els càlculs, com a la unitat: no són dades oficials ni les d'un edifici o un vehicle concret.

## Formulari

| Què | Fórmula | Unitats |
| --- | --- | --- |
| Pèrdua de calor per un tancament | Q = U · S · ΔT | W = W/(m²·K) · m² · K (o °C) |
| Energia | E = P · t | kWh = kW · h (1 kW = 1.000 W) |
| Cost de l'energia | Cost = E · preu | € = kWh · €/kWh |
| Percentatge d'estalvi | (abans − després) / abans · 100 | % |
| Emissions per persona | emissions del vehicle / persones que hi viatgen | g CO₂/km |
| Altura del sol a migdia (aproximada) | α = 90° − latitud ± 23,45° (+ al solstici d'estiu, − al d'hivern) | graus |

!!! tip "Unitats"
    L'error més freqüent és barrejar **W** i **kW**, o **W** i **Wh**. La potència (W) diu quant de ràpid es perd l'energia; l'energia (Wh, kWh) diu quanta se n'ha perdut en un temps. Per passar de W a kWh: multiplica per les hores i divideix entre 1.000.

## E8.1. Com es transmet la calor

!!! example "E8.1 ★ Conducció, convecció o radiació?"
    Digues quin mecanisme de transmissió de la calor hi ha a cada situació:

    1. Notes la calor del sol a la cara un dia d'hivern.
    2. Una cullera de metall dins una sopa calenta s'escalfa fins al mànec.
    3. L'aire calent d'un radiador puja cap al sostre.
    4. Entra aire fred per les escletxes d'una finestra vella.
    5. La paret d'una habitació està freda al tacte a l'hivern.

    ??? success "Solució"
        1. **Radiació**. 2. **Conducció**. 3. **Convecció**. 4. **Convecció** (moviment d'aire). 5. **Conducció** a través de la paret.

!!! example "E8.2 ★ Què vol dir la U?"
    Tens dues finestres: la A té U = 1,4 W/(m²·K) i la B té U = 2,8 W/(m²·K). Quina aïlla millor? Quanta calor perd la B comparada amb la A, si tenen la mateixa mida i la mateixa diferència de temperatura?

    ??? success "Solució"
        Aïlla millor la **A**, perquè té la U **més petita**. La B en perd **el doble** (2,8 / 1,4 = 2), perquè Q és proporcional a U.

!!! example "E8.3 ★★ Per què aïllen?"
    Explica per què la llana de roca, el suro i el poliestirè expandit són bons aïllants tèrmics, si són materials tan diferents.

    ??? success "Solució"
        Tots tres tenen moltíssimes **bombolles o espais d'aire immòbil** dins. L'aire és mal conductor de la calor i, com que no es pot moure, tampoc no la transporta per convecció. El que aïlla, en realitat, és sobretot l'aire atrapat.

!!! example "E8.4 ★★ Els ponts tèrmics"
    En una casa ben aïllada apareix floridura a la cantonada del sostre, just damunt un pilar. Explica què és un pont tèrmic i per què apareix la floridura justament allà.

    ??? success "Solució"
        Un **pont tèrmic** és un punt on l'aïllament s'interromp (pilars, bigues, contorn de finestres, caixes de persianes) i on la calor es perd més fàcilment. Aquella zona de la paret està més **freda** que la resta: el vapor d'aigua de l'aire de dins s'hi **condensa** i la humitat permanent fa créixer la floridura.

## E8.2. Càlculs de pèrdues de calor

!!! example "E8.5 ★ Una finestra de vidre simple"
    Una finestra de 2 m² té U = 5,7 W/(m²·K). A dins hi ha 20 °C i a fora 5 °C. Quina potència es perd?

    ??? success "Solució"
        ΔT = 20 − 5 = 15 °C. Q = 5,7 · 2 · 15 = **171 W**.

!!! example "E8.6 ★ Canviar el vidre"
    Es canvia la finestra de l'exercici anterior per una de doble vidre amb U = 2,8 W/(m²·K). Quina potència es perd ara? Quin percentatge s'estalvia?

    ??? success "Solució"
        Q = 2,8 · 2 · 15 = **84 W**. Estalvi: (171 − 84) / 171 · 100 ≈ **51 %**.

!!! example "E8.7 ★★ Calcula la U"
    Per una paret de 12 m² es perden 60 W quan la diferència de temperatura és de 10 °C. Quina és la transmitància de la paret?

    ??? success "Solució"
        U = Q / (S · ΔT) = 60 / (12 · 10) = **0,5 W/(m²·K)**.

!!! example "E8.8 ★★ Paret amb finestra"
    La paret exterior d'una habitació fa 3 m d'amplada i 2,7 m d'altura, i té una finestra d'1,5 m². La paret té U = 0,6 W/(m²·K) i la finestra U = 3,0 W/(m²·K). A dins hi ha 21 °C i a fora 7 °C.

    1. Quina és la superfície de paret sense la finestra?
    2. Quanta potència es perd per la paret? I per la finestra?
    3. Quin percentatge de les pèrdues és per la finestra?

    ??? success "Solució"
        ΔT = 21 − 7 = 14 °C.

        1. Paret total: 3 · 2,7 = 8,1 m². Sense la finestra: 8,1 − 1,5 = **6,6 m²**.
        2. Paret: 0,6 · 6,6 · 14 = **55,44 W**. Finestra: 3,0 · 1,5 · 14 = **63 W**.
        3. Total: 118,44 W. Finestra: 63 / 118,44 · 100 ≈ **53 %**.

        La finestra només és el 19 % de la superfície, però hi passa més de la meitat de la calor: per això les finestres són el punt feble d'un edifici.

!!! example "E8.9 ★★ De watts a euros"
    Una habitació perd 150 W per les parets quan la calefacció està encesa. La calefacció funciona 8 hores al dia durant 90 dies d'hivern i el kWh costa 0,15 €. Quanta energia es perd en un hivern? Quant costa?

    ??? success "Solució"
        E = 150 W · 8 h · 90 = 108.000 Wh = **108 kWh**. Cost = 108 · 0,15 = **16,20 €**.

!!! example "E8.10 ★★ Quina diferència de temperatura?"
    Una paret de 15 m² amb U = 0,4 W/(m²·K) perd 72 W. Quina diferència de temperatura hi ha entre l'interior i l'exterior? Si a dins hi ha 20 °C, quina temperatura fa a fora?

    ??? success "Solució"
        ΔT = Q / (U · S) = 72 / (0,4 · 15) = 72 / 6 = **12 °C**. A fora: 20 − 12 = **8 °C**.

!!! example "E8.11 ★★★ Val la pena aïllar la coberta?"
    Una casa té una coberta de 60 m² amb U = 2,0 W/(m²·K). Aïllar-la, amb una U final de 0,4 W/(m²·K), costa 3.600 €. Suposa una diferència de temperatura mitjana de 10 °C durant 2.000 hores de calefacció l'any i un preu de 0,15 €/kWh.

    1. Quina potència es perd abans i després d'aïllar?
    2. Quanta energia s'estalvia en un any? Quants d'euros?
    3. En quants d'anys s'amortitza l'obra?
    4. Digues un avantatge de l'aïllament que aquest càlcul no té en compte.

    ??? success "Solució"
        1. Abans: 2,0 · 60 · 10 = **1.200 W**. Després: 0,4 · 60 · 10 = **240 W**.
        2. Estalvi de potència: 960 W = 0,96 kW. En un any: 0,96 · 2.000 = **1.920 kWh**, que són 1.920 · 0,15 = **288 €**.
        3. 3.600 / 288 = **12,5 anys**.
        4. Per exemple: a l'**estiu** també entra menys calor (menys aire condicionat); més **confort** (el sostre no està fred); menys **emissions** de CO₂; la casa val més (millor certificat energètic).

!!! example "E8.12 ★★★ Troba l'error"
    Un alumne calcula així l'energia que es perd en un dia per una paret de 10 m², amb U = 1,5 W/(m²·K) i ΔT = 12 °C, durant 24 hores:

    > Q = 1,5 · 10 · 12 = 180 W. Energia = 180 · 24 = 4.320 kWh. A 0,15 €/kWh, són 648 € cada dia.

    Troba l'error i corregeix-lo. Com hauria pogut sospitar que el resultat no tenia sentit?

    ??? success "Solució"
        180 W · 24 h = 4.320 **Wh**, no kWh. Són **4,32 kWh**, que costen 4,32 · 0,15 ≈ **0,65 €** al dia.

        648 € al dia per una sola paret és absurd (més de 200.000 € l'any): sempre convé mirar si el resultat té un ordre de grandària raonable.

## E8.3. Estratègies bioclimàtiques

!!! example "E8.13 ★ Activa o passiva?"
    Classifica cada mesura com a **passiva** (depèn de la forma, l'orientació o els materials de l'edifici) o **activa** (sistema que consumeix o produeix energia):

    1. Voladís damunt les finestres del sud.
    2. Plaques fotovoltaiques.
    3. Murs gruixats de marès.
    4. Bomba de calor d'aerotèrmia.
    5. Ventilació creuada.
    6. Arbres de fulla caduca davant la façana sud.

    ??? success "Solució"
        **Passives**: 1, 3, 5 i 6. **Actives**: 2 i 4.

!!! example "E8.14 ★ Clar o fosc?"
    Per què les cases tradicionals de moltes zones mediterrànies són blanques o de colors clars? Què passaria amb una teulada negra a l'estiu?

    ??? success "Solució"
        Els colors **clars reflecteixen** la radiació solar i la casa s'escalfa menys. Una teulada negra l'**absorbeix**: s'escalfaria molt i passaria calor a les habitacions de davall.

!!! example "E8.15 ★★ On va cada estança?"
    Observa la planta d'aquest habitatge (a l'hemisferi nord).

    <figure markdown="span">
      ![Planta quadrada dividida en quatre estances iguals: 1 al nord-oest, 2 al nord-est, 3 al sud-oest i 4 al sud-est; una fletxa indica que el nord és a dalt](img/u8-ex-planol.svg){ width="520" }
      <figcaption>Planta de l'exercici E8.15. Esquema propi.</figcaption>
    </figure>

    Has de col·locar-hi la sala d'estar, un dormitori, la cuina i un rebost (magatzem d'aliments). Assigna un número a cada estança i justifica-ho. A quina façana posaries les finestres més grans?

    ??? success "Solució"
        Una distribució raonable:

        - **Sala d'estar → 3 o 4** (sud): és on es passa més temps de dia i rep més sol a l'hivern.
        - **Dormitori → 4** (sud-est) si la sala és la 3: rep el sol del matí i no s'escalfa tant a la tarda com l'oest.
        - **Rebost → 1 o 2** (nord): és la zona més fresca i fosca, ideal per conservar aliments.
        - **Cuina → 2 o 1** (nord): la cuina ja produeix calor; a més, fa de **zona tampó** entre el nord fred i les estances principals.

        Les finestres més grans, a la **façana sud** (amb voladís). Al nord, petites.

        Altres distribucions són correctes si es justifiquen amb l'orientació.

!!! example "E8.16 ★★ L'arbre davant la finestra"
    Una família vol plantar un arbre davant la façana sud. Un veí els aconsella un pi i un altre, un lledoner o una morera. Quin consell és millor des del punt de vista bioclimàtic? Per què?

    ??? success "Solució"
        El **lledoner o la morera**, que són de **fulla caduca**: a l'estiu les fulles fan ombra, i a l'hivern, sense fulles, deixen passar el sol. Un pi (fulla perenne) faria ombra tot l'any i llevaria el sol que interessa a l'hivern.

!!! example "E8.17 ★★ Inèrcia tèrmica"
    Explica, amb el que passa al llarg d'un dia d'estiu, per què una casa amb murs de pedra de 60 cm es manté més fresca de dia que una caseta prefabricada de panells prims, encara que tenguin el mateix aïllament.

    ??? success "Solució"
        Els murs gruixats tenen molta **inèrcia tèrmica**: necessiten molta energia per escalfar-se. Durant el dia, la calor de fora va entrant a poc a poc dins la pedra, però tarda hores a arribar a l'interior; mentrestant, dins es manté fresc. De nit, quan fora refresca, la pedra va alliberant la calor (sobretot cap a fora, si es ventila). Els panells prims s'escalfen de seguida i passen la calor a l'interior en poc temps.

!!! example "E8.18 ★★ La casa tradicional mallorquina"
    Relaciona cada element de la casa tradicional amb l'estratègia bioclimàtica que aplica: murs gruixats de marès, persianes mallorquines, emparrat, aljub, finestres petites.

    ??? success "Solució"
        - Murs de marès → **inèrcia tèrmica**.
        - Persianes mallorquines → **protecció solar** i **ventilació natural** (l'aire passa per les escletxes).
        - Emparrat → **vegetació** que fa ombra a l'estiu (la parra és de fulla caduca).
        - Aljub → **aprofitament de l'aigua** de pluja.
        - Finestres petites → menys **pèrdues i guanys** de calor no desitjats.

!!! example "E8.19 ★★★ Quant ha de sortir el voladís?"
    A Mallorca (latitud d'uns 39,5° N), l'altura del sol a migdia és d'uns **74°** al solstici d'estiu i d'uns **27°** al solstici d'hivern. Una finestra de la façana sud té 1,5 m d'altura i la part de dalt queda 0,4 m davall del voladís.

    <figure markdown="span">
      ![Secció d'una paret sud amb un voladís de llargària d, una finestra que comença 0,4 m davall del voladís i fa 1,5 m d'altura, i dos rajos de sol que passen per la punta del voladís: el d'estiu, amb 74°, arriba a la base de la finestra; el d'hivern, amb 27°, toca la paret abans de la finestra](img/u8-ex-voladis.svg){ width="520" }
      <figcaption>Voladís de l'exercici E8.19. Esquema propi.</figcaption>
    </figure>

    1. Comprova amb la fórmula del formulari les altures del sol (74° i 27°).
    2. Quina llargària **d** ha de tenir el voladís perquè a migdia del solstici d'estiu **tota** la finestra quedi a l'ombra? (Pista: tan α = altura / d; tan 74° ≈ 3,49.)
    3. Amb aquest voladís, quant baixa l'ombra per la paret al migdia del solstici d'hivern? Entra el sol per la finestra? (tan 27° ≈ 0,51.)

    ??? success "Solució"
        1. Estiu: 90 − 39,5 + 23,45 = 73,95 ≈ **74°**. Hivern: 90 − 39,5 − 23,45 = 27,05 ≈ **27°**.
        2. El raig que passa per la punta del voladís ha d'arribar, com a mínim, a la base de la finestra: 0,4 + 1,5 = 1,9 m més avall. d = 1,9 / tan 74° = 1,9 / 3,49 ≈ **0,55 m**.
        3. L'ombra baixa d · tan 27° = 0,55 · 0,51 ≈ **0,28 m**. Com que la finestra comença a 0,4 m, l'ombra no hi arriba: **tota la finestra rep sol** a l'hivern.

        Aquest càlcul només val per al migdia: als matins i a les tardes d'estiu el sol està més baix i ve més de l'est o de l'oest, i per això les façanes est i oest es protegeixen millor amb persianes o lamel·les verticals.

!!! example "E8.20 ★★★ Compacitat"
    Dues cases tenen el mateix volum, 300 m³, i 3 m d'altura. La casa A fa 10 m × 10 m de planta i la casa B, 20 m × 5 m.

    1. Calcula la superfície exterior de cada casa (quatre façanes + coberta + terra).
    2. Si totes les superfícies tenen la mateixa U, quina perd més calor? Quant més, en percentatge?

    ??? success "Solució"
        1. A: 2·(10·3) + 2·(10·3) + 2·(10·10) = 60 + 60 + 200 = **320 m²**. B: 2·(20·3) + 2·(5·3) + 2·(20·5) = 120 + 30 + 200 = **350 m²**.
        2. Com que Q és proporcional a S, perd més la **B**: (350 − 320) / 320 · 100 ≈ **9 % més**. La casa A és més **compacta**.

        En un clim càlid, una forma allargada orientada est-oest pot tenir avantatges (més façana sud, més ventilació creuada): la compacitat és una estratègia, no una regla absoluta.

## E8.4. Edificis eficients i energies renovables

!!! example "E8.21 ★ L'etiqueta energètica"
    Dues cases de lloguer són iguals, però una té el certificat energètic **B** i l'altra **F**. Què vol dir? Quina et convé llogar si pagues tu la calefacció i l'aire condicionat?

    ??? success "Solució"
        L'escala va de la **A** (més eficient) a la **G** (menys eficient). La casa B consumeix menys energia i emet menys CO₂ per mantenir-se confortable: et convé la **B**, perquè pagaràs menys factures.

!!! example "E8.22 ★ Relaciona"
    Relaciona cada sistema amb el que fa: fotovoltaica, solar tèrmica, aerotèrmia, geotèrmia, biomassa.

    1. Escalfa aigua amb el sol.
    2. Crema pèl·lets o restes de poda.
    3. Converteix la llum en electricitat.
    4. Aprofita la temperatura estable del subsòl.
    5. Una bomba de calor treu energia de l'aire de fora.

    ??? success "Solució"
        1. Solar tèrmica. 2. Biomassa. 3. Fotovoltaica. 4. Geotèrmia. 5. Aerotèrmia.

!!! example "E8.23 ★★ Aerotèrmia o estufa elèctrica?"
    Una casa necessita **9 kWh** de calor un dia d'hivern. Una estufa elèctrica converteix 1 kWh d'electricitat en 1 kWh de calor. Suposa que una bomba de calor d'aerotèrmia n'aporta **3** de calor per cada kWh d'electricitat. El kWh costa 0,15 €.

    1. Quanta electricitat gasta cada sistema? Quant costa?
    2. Com pot ser que la bomba de calor «doni» més energia de la que consumeix?

    ??? success "Solució"
        1. Estufa: **9 kWh** → 9 · 0,15 = **1,35 €**. Aerotèrmia: 9 / 3 = **3 kWh** → 3 · 0,15 = **0,45 €**.
        2. No crea energia: l'electricitat fa funcionar un compressor que **trasllada** calor de l'aire de fora (encara que sigui fresc) cap a dins, com una gelera a l'inrevés. La major part de la calor que arriba a casa ve de l'aire exterior.

!!! example "E8.24 ★★ Plaques a la teulada"
    Una família instal·la 6 plaques fotovoltaiques de 400 W de potència cadascuna. Suposa que, a la seva zona, cada kW instal·lat produeix uns 1.500 kWh l'any. La família consumeix 3.500 kWh l'any.

    1. Quina potència total tenen instal·lada, en kW?
    2. Quanta energia produiran en un any?
    3. Vol dir això que ja no han de comprar electricitat? Per què?

    ??? success "Solució"
        1. 6 · 400 W = 2.400 W = **2,4 kW**.
        2. 2,4 · 1.500 = **3.600 kWh** l'any (un poc més del que consumeixen).
        3. **No**. Les plaques només produeixen de dia i amb sol: de nit, en dies ennigulats o quan la família gasta molt al vespre, han de comprar electricitat a la xarxa. A les hores de sol en sobra, i l'excedent es pot abocar a la xarxa. Per aprofitar-ne més, poden fer anar la rentadora o la bomba de calor a les hores de sol, o posar-hi una bateria.

!!! example "E8.25 ★★ Passivhaus"
    Explica amb les teves paraules els cinc elements que combina l'estàndard Passivhaus i per què una casa molt estanca **necessita** ventilació mecànica amb recuperació de calor.

    ??? success "Solució"
        Aïllament molt bo, finestres de gran qualitat, eliminació dels ponts tèrmics, gran estanquitat a l'aire i ventilació mecànica amb recuperació de calor.

        Si la casa no deixa entrar aire per les escletxes, l'aire de dins s'enrareix (CO₂, humitat, olors). Cal renovar-lo; si s'obrissin les finestres a l'hivern es perdria la calor. El **recuperador** fa passar l'aire que surt al costat del que entra (sense barrejar-se): l'aire net entra ja calent i es perd molt poca energia.

## E8.5. Transport i emissions

!!! example "E8.26 ★ Ordena els mitjans"
    Ordena de menys a més impacte per persona i quilòmetre: avió en trajecte curt, bicicleta, cotxe amb una persona, tren, autobús ple, cotxe compartit per quatre persones.

    ??? success "Solució"
        Bicicleta → tren → autobús ple → cotxe compartit per quatre → cotxe amb una persona → avió en trajecte curt (segons l'ordre general de la unitat).

!!! example "E8.27 ★★ Quants passatgers ha de dur l'autobús?"
    Suposa que un cotxe emet 120 g de CO₂/km i un autobús 900 g de CO₂/km. A partir de quants de passatgers l'autobús emet menys per persona que un cotxe amb una sola persona? I que un cotxe amb quatre persones?

    ??? success "Solució"
        - Contra un cotxe amb una persona (120 g/km): 900 / n < 120 → n > 7,5 → a partir de **8 passatgers**.
        - Contra un cotxe amb quatre (120 / 4 = 30 g/km per persona): 900 / n < 30 → n > 30 → a partir de **31 passatgers**.

        Un autobús buit contamina molt: el transport públic és eficient quan es fa servir.

!!! example "E8.28 ★★ Elèctric, però amb quina electricitat?"
    Suposa que un cotxe de gasolina consumeix 6 L cada 100 km i cada litre emet 2,3 kg de CO₂, i que un cotxe elèctric consumeix 15 kWh cada 100 km. Calcula les emissions en g/km de cada cotxe si l'electricitat ve:

    1. d'una xarxa que emet 0,25 kg de CO₂ per kWh;
    2. de centrals de carbó, que emeten 0,9 kg de CO₂ per kWh;
    3. de plaques solars a casa (0 kg de CO₂ per kWh en l'ús).

    Què en conclous?

    ??? success "Solució"
        - Gasolina: 6 · 2,3 = 13,8 kg cada 100 km = **138 g/km**.
        1. Elèctric: 15 · 0,25 = 3,75 kg cada 100 km = **37,5 g/km**.
        2. Elèctric amb carbó: 15 · 0,9 = 13,5 kg cada 100 km = **135 g/km**, gairebé com el de gasolina.
        3. Elèctric amb plaques: **0 g/km** durant l'ús.

        Les emissions del cotxe elèctric **depenen de com es produeix l'electricitat**. A més, aquí no es compten les emissions de fabricar el cotxe i la bateria.

!!! example "E8.29 ★★ Quant costa anar a l'institut amb cotxe?"
    Un pare porta la seva filla amb cotxe a l'institut: fa 12 km per dia (anar i tornar), 180 dies cada curs. El cotxe gasta 6 L/100 km i la gasolina costa 1,60 €/L. Quant gasten de gasolina en un curs? Compara-ho amb un abonament d'autobús que costàs 100 € el curs (preu suposat).

    ??? success "Solució"
        Km per curs: 12 · 180 = 2.160 km. Gasolina: 2.160 · 6 / 100 = 129,6 L. Cost: 129,6 · 1,60 ≈ **207 €** (sense comptar el desgast del cotxe, l'assegurança ni el temps del pare).

        Amb l'abonament s'estalviarien uns **107 €** el curs, i també emissions i embossos a la porta del centre.

        *(El preu de l'abonament és un exemple: el preu real depèn de la zona, de l'edat i de les ajudes vigents, i es consulta a la web de l'operador de transport.)*

!!! example "E8.30 ★★★ L'enquesta de la classe"
    Una classe de 28 alumnes fa l'enquesta del repte 8.2. Aquestes són les dades (inventades per a l'exercici). La distància és la d'un sol trajecte.

    | Mitjà | Alumnes | Distància mitjana (km) |
    | --- | --- | --- |
    | A peu | 9 | 1 |
    | Bicicleta | 3 | 3 |
    | Patinet (no elèctric) | 2 | 2 |
    | Autobús | 8 | 6 |
    | Cotxe (un alumne per cotxe) | 6 | 5 |

    Amb els valors de l'exercici 8.3 de la unitat (cotxe 150 g/km; autobús 25 g per passatger i km) i 180 dies d'anada i tornada:

    1. Calcula el percentatge d'alumnes de cada mitjà.
    2. Calcula les emissions de CO₂ en un curs dels qui van amb cotxe i dels qui van amb autobús.
    3. Si els 6 alumnes del cotxe passassin a anar amb autobús, quant de CO₂ s'estalviaria?

    ??? success "Solució"
        1. A peu 9/28 ≈ **32,1 %**; bicicleta ≈ **10,7 %**; patinet ≈ **7,1 %**; autobús ≈ **28,6 %**; cotxe ≈ **21,4 %**.
        2. Cotxe: 6 · 5 km · 2 · 180 = 10.800 km → 10.800 · 150 g = 1.620.000 g = **1.620 kg**. Autobús: 8 · 6 · 2 · 180 = 17.280 km de passatger → 17.280 · 25 g = 432.000 g = **432 kg**.
        3. Els 10.800 km en autobús: 10.800 · 25 g = 270 kg. Estalvi: 1.620 − 270 = **1.350 kg** de CO₂ en un curs.

        Fixa't que el 21 % d'alumnes que van amb cotxe produeixen gairebé quatre vegades més CO₂ que el 29 % que van amb autobús.

!!! example "E8.31 ★★★ Mesures de mobilitat"
    Per a cada problema, proposa una mesura de mobilitat sostenible i digues a quina estratègia de la unitat correspon:

    1. Molts alumnes viuen a menys de 2 km però venen amb cotxe perquè no hi ha voravies segures.
    2. Els qui venen d'un poble amb tren no tenen com arribar de l'estació a l'institut.
    3. Moltes famílies fan el mateix trajecte a la mateixa hora amb cotxes amb una sola persona.
    4. El centre de la ciutat té nivells alts de contaminació de l'aire.

    ??? success "Solució"
        1. Camins escolars segurs, voravies amples, carril bici i aparcament de bicicletes al centre → **anar a peu i en bicicleta**.
        2. Aparcament segur de bicicletes a l'estació o un bus llançadora → **intermodalitat**.
        3. Organitzar cotxes compartits entre famílies → **vehicle compartit**.
        4. Restringir l'accés dels vehicles més contaminants → **zona de baixes emissions**.

!!! example "E8.32 ★★★ Escriu un problema"
    Inventa un problema de **pèrdues de calor** o d'**emissions del transport** amb dades del teu entorn (la teva habitació, el teu trajecte a l'institut…), resol-lo i intercanvia'l amb un company perquè el resolgui. Indica clarament quines dades són mesurades i quines són supòsits.

    ??? success "Solució"
        Resposta oberta. Comprova que:

        - l'enunciat dona totes les dades necessàries, amb unitats;
        - la solució fa servir la fórmula correcta (Q = U · S · ΔT o emissions = km · g/km) i té les unitats ben convertides (W → kWh, g → kg);
        - es distingeix el que s'ha **mesurat** (metres de la paret, km del trajecte) del que és un **supòsit** (U, g/km);
        - el resultat té un ordre de grandària raonable (vegeu l'E8.12).

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats, solucions i esquemes propis), com a complement de la [unitat 8](u8-bioclimatica-transport.md), de la qual segueix les fórmules i les estratègies. Les transmitàncies, consums, preus, factors d'emissió, rendiments i dades de l'enquesta (E8.5-E8.12, E8.20, E8.23, E8.24, E8.27-E8.30) són supòsits per practicar, no dades oficials ni d'un edifici o vehicle concret. La fórmula de l'altura del sol a migdia (E8.19) és l'aproximació habitual, amb una declinació solar de ±23,45° als solsticis; la latitud de Mallorca s'ha arrodonit a 39,5°. Els càlculs s'han comprovat amb un programa en Python. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
