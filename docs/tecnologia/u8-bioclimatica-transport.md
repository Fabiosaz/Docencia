# Unitat 8. Arquitectura bioclimàtica i transport sostenible

Els edificis on vivim i estudiam i els vehicles amb què ens desplaçam són dos dels grans consumidors d'energia de la nostra societat. Segons la [directiva europea d'eficiència energètica dels edificis](https://eur-lex.europa.eu/eli/dir/2010/31/oj?locale=ca) (2010/31/UE), els edificis representen el 40 % del consum total d'energia de la Unió Europea. El transport depèn encara en gran part del petroli i és una de les principals fonts de contaminació de les ciutats.

La bona notícia és que la tecnologia permet reduir molt aquest consum. En aquesta unitat veurem com es dissenya un edifici que aprofita el sol, el vent i els materials per mantenir-se confortable gastant poca energia, i quines alternatives tenim per desplaçar-nos de manera més sostenible.

## 8.1. Com entra i surt la calor d'un edifici

La calor sempre passa dels cossos calents als freds. En un edifici es transmet de tres maneres:

| Mecanisme | Com funciona | Exemple |
| --- | --- | --- |
| **Conducció** | A través dels materials, per contacte | La calor de dins travessa les parets i els vidres a l'hivern |
| **Convecció** | Amb el moviment d'un fluid (aire, aigua) | L'aire calent puja; l'aire entra per les escletxes de les finestres |
| **Radiació** | Per ones electromagnètiques, sense necessitat de contacte | El sol escalfa una habitació a través del vidre |

### 8.1.1. L'aïllament tèrmic

Un bon **aïllament** redueix la calor que es perd a l'hivern i la que entra a l'estiu. Els materials aïllants (llana de roca, suro, poliestirè, cel·lulosa…) contenen molt d'aire immòbil, que és mal conductor de la calor.

La calor que es perd per conducció a través d'un tancament (una paret, un sostre, una finestra) es pot calcular aproximadament així:

**Q = U · S · ΔT**

- **Q**: potència tèrmica que es perd, en watts (W).
- **U**: **transmitància tèrmica** del tancament, en W/(m²·K). Com **més petita**, **millor aïlla**.
- **S**: superfície, en m².
- **ΔT**: diferència de temperatura entre l'interior i l'exterior, en graus (K o °C).

Els punts on l'aïllament s'interromp (els pilars, el contorn de les finestres, les caixes de les persianes) s'anomenen **ponts tèrmics**: per allà es perd molta calor i hi poden aparèixer condensacions i floridura.

!!! example "Exercici 8.1. Pèrdues de calor"
    Una paret de 10 m² separa una habitació a 20 °C de l'exterior a 8 °C.

    1. Quina potència es perd si la paret no té aïllament i U = 1,5 W/(m²·K)?
    2. I si s'aïlla i la U baixa a 0,4 W/(m²·K)?
    3. Quanta energia s'estalvia en 10 hores?

    ??? success "Solució"
        ΔT = 20 − 8 = 12 °C.

        1. Q = 1,5 · 10 · 12 = **180 W**.
        2. Q = 0,4 · 10 · 12 = **48 W**.
        3. Sense aïllament: 180 W · 10 h = 1,8 kWh. Amb aïllament: 48 W · 10 h = 0,48 kWh. S'estalvien **1,32 kWh**, un 73 % menys. Només per una paret!

## 8.2. Estratègies de l'arquitectura bioclimàtica

L'**arquitectura bioclimàtica** dissenya els edificis tenint en compte el **clima** i l'**entorn** per aconseguir confort amb el mínim consum d'energia. Les seves estratègies són sobretot **passives**: no consumeixen energia, perquè depenen de la forma, l'orientació i els materials de l'edifici.

| Estratègia | Com funciona |
| --- | --- |
| **Orientació** | A l'hemisferi nord, les estances principals i les finestres grans es col·loquen a la **façana sud**, que rep més sol a l'hivern. Les façanes nord tenen finestres petites |
| **Captació solar passiva** | Els vidres de la façana sud deixen entrar el sol a l'hivern. Alguns edificis tenen galeries o hivernacles adossats que acumulen calor |
| **Protecció solar** | A l'estiu, el sol és més alt. Els **voladissos** (ràfecs, balcons), les persianes i els tendals fan ombra a les finestres de la façana sud a l'estiu, però deixen entrar el sol baix de l'hivern |
| **Inèrcia tèrmica** | Els murs gruixats de pedra o de formigó acumulen calor i la retornen lentament: a l'estiu, l'interior es manté fresc de dia, i a l'hivern, la calor acumulada es va alliberant de nit |
| **Aïllament** | Redueix les pèrdues i els guanys de calor no desitjats |
| **Ventilació natural** | La **ventilació creuada** (finestres a façanes oposades) i l'**efecte xemeneia** (l'aire calent surt per dalt i n'entra de fresc per baix) refresquen l'edifici sense aire condicionat |
| **Vegetació** | Els arbres de **fulla caduca** fan ombra a l'estiu i deixen passar el sol a l'hivern. Les cobertes i les façanes verdes aïllen i refresquen |
| **Colors** | Els colors **clars** reflecteixen la radiació solar; els foscos l'absorbeixen |
| **Compacitat** | Un edifici compacte té menys superfície exterior per al mateix volum i, per tant, perd menys calor |

<figure markdown="span">
  ![Secció d'una casa bioclimàtica amb el recorregut del sol a l'estiu i a l'hivern](img/u8-casa-bioclimatica.svg){ width="720" }
  <figcaption>El mateix voladís atura el sol alt de l'estiu i deixa entrar el sol baix de l'hivern. Esquema propi.</figcaption>
</figure>

### 8.2.1. Lliçons de l'arquitectura tradicional

L'arquitectura bioclimàtica no és cap invent nou. Les cases tradicionals de Mallorca, construïdes quan no hi havia calefacció ni aire condicionat, apliquen moltes d'aquestes estratègies:

- **Murs gruixats** de pedra o de **marès**, amb una gran **inèrcia tèrmica**.
- **Finestres petites**, sobretot a les façanes més exposades al sol o al vent.
- **Persianes mallorquines**, que fan ombra i deixen passar l'aire per les escletxes de les làmines.
- **Patis, porxos i emparrats**, que creen espais d'ombra i afavoreixen la ventilació.
- **Cisternes i aljubs**, per recollir i aprofitar l'aigua de la pluja.

!!! example "Exercici 8.2. Analitza un habitatge"
    Analitza el teu habitatge (o el del centre) des del punt de vista bioclimàtic:

    1. Cap a on mira la façana principal? I la de les finestres més grans?
    2. Quines estratègies bioclimàtiques hi identifiques? Quines hi falten?
    3. On creus que es perd més calor a l'hivern?
    4. Proposa tres millores, i indica si són passives o actives i quina és més barata.

    ??? success "Solució"
        Resposta oberta. Per orientar-te: fes servir la brúixola del mòbil o un mapa per saber l'orientació; observa si les finestres tenen persianes, voladissos o tendals, el gruix de les parets, el tipus de vidre (simple o doble) i si hi ha escletxes. Millores típiques: segellar les escletxes de portes i finestres (passiva i molt barata), posar tendals a la façana sud o oest (passiva), canviar els vidres simples per dobles amb trencament de pont tèrmic, aïllar la coberta o instal·lar plaques solars (actiu).

## 8.3. Edificis eficients

### 8.3.1. El certificat d'eficiència energètica

A Espanya, els habitatges que es venen o es lloguen han de tenir un **certificat d'eficiència energètica**. Classifica l'edifici amb una **lletra de la A** (el més eficient) **a la G** (el menys eficient), segons l'energia que consumeix i les emissions de CO₂ que produeix, com l'etiqueta dels electrodomèstics.

### 8.3.2. Edificis de consum gairebé nul

Les normes europees exigeixen que els edificis nous siguin **edificis de consum d'energia gairebé nul**: necessiten molt poca energia, i la que necessiten prové en bona part de fonts renovables produïdes al mateix edifici o a prop.

Un dels estàndards més exigents és **Passivhaus** (casa passiva), d'origen alemany, que combina un aïllament molt bo, finestres de gran qualitat, l'eliminació dels ponts tèrmics, una gran estanquitat a l'aire i una ventilació mecànica amb **recuperació de calor**: l'aire que surt escalfa l'aire fresc que entra.

### 8.3.3. Instal·lacions renovables a l'edifici

Les estratègies passives redueixen la demanda d'energia. L'energia que encara cal es pot obtenir amb sistemes **actius** renovables:

| Sistema | Què fa |
| --- | --- |
| **Plaques fotovoltaiques** | Converteixen la llum del sol en electricitat. Amb l'**autoconsum**, l'habitatge gasta l'energia que produeix i pot abocar l'excedent a la xarxa |
| **Plaques solars tèrmiques** | Escalfen aigua amb el sol, per a la dutxa o la calefacció |
| **Aerotèrmia** | Una bomba de calor extreu energia de l'aire exterior per escalfar o refrescar. Per cada kWh d'electricitat que consumeix, n'aporta diversos de calor |
| **Geotèrmia** | Aprofita la temperatura estable del subsòl amb una bomba de calor |
| **Biomassa** | Calderes que cremen pèl·lets, closques d'ametla o restes de poda |

A més, la **domòtica** (unitat 6) ajuda a ajustar la climatització i la il·luminació a l'ús real de cada espai.

## 8.4. El transport i el seu impacte

El transport ens permet anar a estudiar, treballar o viatjar, i fa arribar els productes a les botigues. Però també té costs importants:

- **Emissions de CO₂**, que contribueixen al canvi climàtic.
- **Contaminació de l'aire** a les ciutats (partícules, òxids de nitrogen), que afecta la salut.
- **Renou**.
- **Ocupació d'espai**: carreteres i aparcaments ocupen una gran part de l'espai públic.
- **Accidents**.

L'impacte d'un desplaçament depèn sobretot del **mitjà de transport** i de **quantes persones** el comparteixen. En general, de menys a més impacte per persona i quilòmetre: anar **a peu** o en **bicicleta**; el **tren** i el **metro**; l'**autobús** ple; el **cotxe compartit**; el **cotxe amb una sola persona**; i l'**avió** en trajectes curts.

!!! example "Exercici 8.3. Les emissions d'anar a l'institut"
    Una alumna viu a 5 km de l'institut i hi va 180 dies cada curs (anar i tornar). Suposa aquests valors orientatius d'emissions: un cotxe de gasolina emet 150 g de CO₂ per km, i un autobús emet 1.000 g de CO₂ per km i duu de mitjana 40 passatgers.

    1. Quants de km fa en un curs?
    2. Quant de CO₂ emet si hi va sola amb cotxe?
    3. I si comparteix el cotxe amb tres companys més?
    4. I si hi va amb autobús? I amb bicicleta?

    ??? success "Solució"
        1. 2 · 5 km · 180 dies = **1.800 km**.
        2. 1.800 · 150 g = 270.000 g = **270 kg** de CO₂.
        3. Les emissions del cotxe es reparteixen entre 4: 270 / 4 = **67,5 kg** per persona.
        4. Autobús: 1.000 g/km / 40 passatgers = 25 g per passatger i km; 1.800 · 25 g = **45 kg**. Bicicleta: **0 kg** en el desplaçament.

## 8.5. L'ecotransport

### 8.5.1. Vehicles amb menys emissions

| Tipus | Com funciona | Avantatges | Inconvenients |
| --- | --- | --- | --- |
| **Elèctric de bateria** | Un motor elèctric alimentat per una bateria que es recarrega a la xarxa | No emet gasos pel tub d'escapament, és silenciós i molt eficient | Autonomia i temps de recàrrega; la fabricació de la bateria té un impacte important; les emissions totals depenen de com es produeix l'electricitat |
| **Híbrid** | Combina un motor de combustió i un d'elèctric | Consumeix menys que un cotxe convencional, sobretot a ciutat | Continua cremant combustible |
| **Híbrid endollable** | Com l'híbrid, però amb una bateria més gran que es carrega a la xarxa | Pot fer trajectes curts només en elèctric | Si no es carrega, consumeix com un cotxe convencional i pesa més |
| **De pila de combustible** (hidrogen) | Una pila converteix hidrogen i oxigen de l'aire en electricitat i vapor d'aigua | Només emet aigua; recàrrega ràpida | Molt poques estacions; produir hidrogen consumeix molta energia |
| **Biocombustibles** | Combustibles obtinguts de vegetals o de residus | Poden aprofitar residus | Poden competir amb els cultius d'aliments |

!!! example "Exercici 8.4. Cotxe elèctric o de gasolina?"
    Suposa que un cotxe de gasolina consumeix 6 L cada 100 km i la gasolina costa 1,60 €/L, i que un cotxe elèctric consumeix 15 kWh cada 100 km i el kWh costa 0,15 €. Calcula el cost de l'energia per cada 100 km i per a 15.000 km l'any. Què més hauries de tenir en compte per decidir quin cotxe és més sostenible o més barat?

    ??? success "Solució"
        - Gasolina: 6 · 1,60 = **9,60 €** cada 100 km → 150 · 9,60 = **1.440 €** l'any.
        - Elèctric: 15 · 0,15 = **2,25 €** cada 100 km → 150 · 2,25 = **337,50 €** l'any.
        - A més, caldria tenir en compte el preu de compra, el manteniment, l'assegurança, la vida útil de la bateria, si es pot carregar a casa (amb plaques solars, encara més barat) o en carregadors públics (més cars), i l'impacte de fabricar el vehicle. I sobretot, si realment és necessari un cotxe o es poden fer els desplaçaments d'una altra manera.

### 8.5.2. La mobilitat sostenible

El vehicle més sostenible és el que no cal fer servir. La **mobilitat sostenible** cerca reduir els desplaçaments innecessaris i fer els necessaris de la manera amb menys impacte:

- **Anar a peu i en bicicleta** (o patinet) per als trajectes curts. Requereix carrils bici i voravies amples i segures.
- **Transport públic**: autobusos, tren i metro. A Mallorca, per exemple, hi ha la xarxa d'autobusos interurbans TIB, el tren i el metro, i l'autobús urbà de Palma (EMT).
- **Vehicle compartit**: compartir trajectes amb altres persones o fer servir serveis de lloguer de bicicletes o de cotxes per hores.
- **Intermodalitat**: combinar mitjans, com bicicleta i tren, amb aparcaments segurs a les estacions.
- **Reduir els desplaçaments**: teletreball, compres a prop de casa, ciutats on els serveis queden a poca distància.
- **Zones de baixes emissions**: àrees de les ciutats on es restringeix l'accés dels vehicles més contaminants.

!!! tip "Més exercicis"
    Al [banc d'exercicis d'arquitectura bioclimàtica i transport sostenible](u8-exercicis.md) hi ha 32 exercicis més, graduats per dificultat i amb solució (transmissió de calor, càlculs de pèrdues i de costos, estratègies bioclimàtiques i càlcul d'un voladís, energies renovables a l'edifici i emissions del transport).

## 8.6. Reptes

!!! example "Repte 8.1. Maqueta bioclimàtica"
    En grup, construïu dues maquetes iguals d'una caseta (amb cartó ploma o tallades a làser, vegeu la unitat 2): una sense cap estratègia bioclimàtica i una altra amb aïllament, voladís a la façana sud i colors clars. Posau-les al sol o davall d'un llum potent i mesurau la temperatura interior de cada una cada minut amb una micro:bit (vegeu la pràctica de [registre de temperatures](../ptd1/practiques/microbit-6-temperatures.md)). Representau les dades en una gràfica i expliqueu les diferències.

!!! example "Repte 8.2. Com venim a l'institut?"
    Feis una enquesta a la vostra classe (o a tot el centre) sobre com venen a l'institut: mitjà de transport, distància i temps. Amb un full de càlcul:

    1. Calculau el percentatge de cada mitjà i les emissions totals de CO₂ d'un curs, amb els valors de l'exercici 8.3.
    2. Representau els resultats en gràfics.
    3. Proposau tres mesures per augmentar els desplaçaments a peu, en bicicleta i en transport públic, i estimau quantes emissions s'estalviarien.

    Aquest treball pot ser el punt de partida del projecte de servei a la comunitat.

---

!!! quote "Font"
    Unitat de creació pròpia. L'Aula de Martín té una unitat equivalent («UD7. Arquitectura bioclimática y ecotransporte»), però la seva pàgina no mostra el contingut, que no s'ha pogut consultar en preparar aquesta versió. Els valors d'emissions, consums i preus dels exercicis són supòsits orientatius per practicar els càlculs, no dades oficials. La dada sobre el consum d'energia dels edificis prové del considerant 1 de la Directiva 2010/31/UE.
