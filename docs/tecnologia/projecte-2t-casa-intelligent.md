# Projecte del 2n trimestre. Una maqueta domòtica amb micro:bit

En aquest projecte construireu la **maqueta d'un espai** (una habitació, una cuina, un garatge…) i la convertireu en un **espai intel·ligent**: una micro:bit llegirà els sensors, decidirà què s'ha de fer i encendrà llums, avisos o motors, i enviarà les dades per ràdio a una segona micro:bit, que farà de **central**. És el mateix que fa un sistema domòtic real i és la manera de posar en pràctica la [unitat 6](u6-control-robotica-iot.md), amb el procés de projecte de la [unitat 1](u1-resolucio-problemes.md), la fabricació de la [unitat 2](u2-disseny-fabricacio-digital.md), els components de la [unitat 3](u3-electronica-analogica.md) i les condicions lògiques de la [unitat 4](u4-electronica-digital.md).

| Fitxa del projecte | |
| --- | --- |
| **Agrupament** | Grups de 3. Cada membre ha de saber explicar tot el sistema |
| **Requisits previs** | Unitat 6 (apartats 6.1-6.4 i 6.7) i els exercicis E6.22-E6.33 del [banc d'exercicis](u6-exercicis.md) |
| **Eines** | [MakeCode](https://makecode.microbit.org/) (blocs) o l'[Editor de Python de la micro:bit](https://python.microbit.org/) · dues micro:bit per grup · cartó, fusta prima o tall làser per a la maqueta |
| **Components** | LED de colors amb la seva resistència, cables amb pinces de cocodril i, si el taller en té, brunzidor, servomotor petit o sensor d'humitat |
| **Durada** | 7 sessions (setmanes del 3 al 19 de març, aproximadament; depèn de l'horari del grup) |

!!! abstract "Què heu de lliurar"
    1. La **maqueta** funcionant, amb les dues micro:bit.
    2. Els **programes** de les dues plaques (fitxer `.hex` de MakeCode o `.py` de l'Editor de Python).
    3. Un **dossier breu** (PDF, unes 6-8 pàgines amb les fotos i els esquemes) amb les fases de la unitat 1: l'encàrrec, la taula de funcions, l'esquema de connexions, el diagrama de flux, la taula de proves, el pressupost de components i la declaració d'ús de la IA.
    4. Una **presentació** de 4 minuts a classe, amb una pregunta individual a cada membre del grup.

    Descarregau la plantilla del dossier en format [ODT (LibreOffice)](fitxers/plantilla-projecte-2t.odt) o [DOCX (Word, Google Docs)](fitxers/plantilla-projecte-2t.docx). Té un apartat per a cada fase (l'encàrrec, la taula de funcions, l'esquema i el càlcul de resistències, l'esbós de la maqueta, el diagrama de flux, on es compleix cada requisit, la construcció, la taula de proves, el pressupost, l'avaluació i la declaració d'ús de la IA) i la llista de comprovació. Cada apartat indica a quina sessió s'omple. En acabar, exportau-la a PDF per lliurar-la.

## P.1. L'esquema comú

Totes les maquetes tenen la mateixa estructura: la micro:bit de la maqueta fa el bucle **llegir → decidir → actuar** de l'apartat 6.4.1 i, a més, envia dades per ràdio a la central.

<figure markdown="span">
  ![Esquema: dins la maqueta, els sensors (temperatura, llum, botons, acceleròmetre, pins) van a la micro:bit controladora, que governa els actuadors (LED, pantalla, so, servo); la micro:bit de la maqueta envia dades per ràdio a una micro:bit central que les mostra i avisa](img/projecte-2t-esquema.svg){ width="720" }
  <figcaption>Les parts del sistema domòtic de la maqueta. Esquema propi.</figcaption>
</figure>

La clau del projecte és la **taula de funcions**: abans de programar res, escriviu cada funció com una regla «si… llavors…», amb el seu sensor i el seu actuador, com a l'exercici 6.5 de la unitat.

## P.2. Requisits mínims

El sistema ha de complir **tots** aquests requisits, sigui quin sigui l'encàrrec.

| # | Requisit | Unitat |
| --- | --- | --- |
| R1 | Almenys **tres funcions** automàtiques diferents, cada una amb el seu sensor, actuador i regla | 6.1 i 6.7 |
| R2 | Almenys una funció en **llaç tancat amb histèresi** (dos llindars: un per encendre i un per apagar) | 6.4.1 |
| R3 | Almenys una regla que combini **dues condicions** (`and` / `or`) | 4 i 6.4 |
| R4 | Almenys un **actuador extern** connectat a un pin (un LED amb la seva resistència calculada, un brunzidor o un servo) | 3 i 6.3 |
| R5 | Un **mode manual**: un botó permet passar de funcionament automàtic a manual (i tornar-hi) | 6.7 |
| R6 | La maqueta envia dades **per ràdio** a una micro:bit central, que les mostra i avisa si passa alguna cosa important | 6.6 |
| R7 | Els llindars i el grup de ràdio són **constants amb nom** al principi del programa (o variables amb nom a MakeCode) | — |
| R8 | La maqueta està **construïda i acabada**: els components hi estan fixats i els cables no queden penjant | 2 |

## P.3. Encàrrecs per triar

Cada grup tria un encàrrec. No n'hi pot haver més de dos grups amb el mateix. L'exemple resolt del [P.4](#p4-exemple-resolt-lhivernacle) (l'hivernacle) no es pot triar.

| # | Encàrrec | Idees de funcions (n'heu de fer almenys tres) |
| --- | --- | --- |
| 1 | **Habitació d'estudi** | Llum d'estudi que s'encén si és fosc; avís de «fes una pausa» cada cert temps; ventilador si fa calor; avís a la central si s'obre la porta |
| 2 | **Cuina segura** | Avís si la placa de cuina (un LED) fa molta estona que està encesa; extractor (LED o ventilador) si fa calor; llum de feina; alarma de «fum» (un polsador de prova) que avisa la central |
| 3 | **Habitatge accessible** | Timbre lluminós per a persones sordes; avís de caiguda amb l'acceleròmetre; llum de passadís amb temporitzador; porta que s'obre amb un botó (servo) |
| 4 | **Garatge** | Barrera (servo) que s'obre amb un botó; llum que s'encén en obrir-se i s'apaga sola; semàfor verd/vermell; avís a la central si la porta queda oberta |
| 5 | **Aula eficient** | Llums que només s'encenen si és fosc; avís si la finestra és oberta amb la calefacció encesa; semàfor de confort tèrmic; comptador de persones (E6.32) enviat a la central |
| 6 | **Botiga amb aparador** | Llum de l'aparador de nit; alarma si algú mou la vitrina; comptador de clients; persiana (servo) que baixa en tancar la botiga |

!!! tip "Feis-lo vostre"
    Podeu canviar o afegir funcions sempre que es mantenguin els requisits. Si voleu un encàrrec diferent (un estable, una biblioteca, un hort…), proposau-lo per escrit a la primera sessió amb la taula de funcions.

## P.4. Exemple resolt: l'hivernacle

Llegiu aquest exemple a la primera sessió: el vostre sistema tendrà la mateixa estructura, encara que les funcions siguin unes altres.

### La taula de funcions

| # | Funció | Sensor | Actuador | Regla | Tipus |
| --- | --- | --- | --- | --- | --- |
| F1 | Ventilació | Temperatura | LED blau al pin 1 (fa de ventilador) | Si t > 26 °C, engegar; si t < 24 °C, aturar; entre 24 i 26, mantenir (**R2**) | Confort de les plantes |
| F2 | Llum de creixement | Sensor de llum | LED blanc al pin 2 | En mode automàtic: si llum < 60, encendre; si no, apagar | Estalvi |
| F3 | Mode manual | Botons A i B | — | A canvia automàtic ↔ manual; en manual, B encén o apaga el llum (**R5**) | Confort |
| F4 | Avís a la central | Ràdio | Pantalla i so de la central | Cada 5 s, enviar la temperatura; la central avisa si t > 30 °C (**R6**) | Seguretat |

La regla de la F2 i la de la F3 juntes fan servir dues condicions (mode automàtic **i** fosc): és el **R3**.

### Programa de la maqueta

```python
# Hivernacle automàtic · placa de la maqueta
from microbit import *
import radio

# Constants (R7)
T_ENCEN_VENT = 26     # °C: per damunt, ventilació en marxa
T_APAGA_VENT = 24     # °C: per davall, ventilació aturada (histèresi)
LLUM_FOSC = 60        # per davall, encendre el llum de creixement
GRUP_RADIO = 12
CADA_ENVIO = 5000     # ms entre missatges a la central

radio.on()
radio.config(group=GRUP_RADIO)

automatic = True      # mode de funcionament
llum_manual = False   # estat del llum en mode manual
ventilador = False
darrer_envio = running_time()

while True:
    # 1. Llegir
    t = temperature()
    llum = display.read_light_level()

    # 2. Decidir i actuar
    # F1 · Ventilació amb histèresi (llaç tancat)
    if t > T_ENCEN_VENT:
        ventilador = True
    elif t < T_APAGA_VENT:
        ventilador = False
    if ventilador:
        pin1.write_digital(1)
    else:
        pin1.write_digital(0)

    # F3 · Mode: A canvia entre automàtic i manual
    if button_a.was_pressed():
        automatic = not automatic
        if automatic:
            display.show("A")
        else:
            display.show("M")
        sleep(500)

    # F2 · Llum de creixement
    if automatic:
        if llum < LLUM_FOSC:
            pin2.write_digital(1)
        else:
            pin2.write_digital(0)
    else:
        if button_b.was_pressed():
            llum_manual = not llum_manual
        if llum_manual:
            pin2.write_digital(1)
        else:
            pin2.write_digital(0)

    # Estat a la pantalla
    if ventilador:
        display.show(Image.ARROW_N)
    else:
        display.show(Image.HAPPY)

    # F4 · IoT: enviar la temperatura a la central
    if running_time() - darrer_envio >= CADA_ENVIO:
        radio.send("T" + str(t))
        darrer_envio = running_time()

    sleep(100)
```

### Programa de la central

```python
# Hivernacle automàtic · placa central (la de la persona que en té cura)
from microbit import *
import radio
import music

GRUP_RADIO = 12
T_ALARMA = 30         # °C: per damunt, avís sonor

radio.on()
radio.config(group=GRUP_RADIO)

while True:
    missatge = radio.receive()
    if missatge is not None and missatge[0] == "T":
        t = int(missatge[1:])
        display.scroll(t)
        if t > T_ALARMA:
            display.show(Image.NO)
            music.pitch(880, 500)
    sleep(100)
```

Els missatges comencen per una lletra (`T23` vol dir «temperatura 23 °C»). Així, si més endavant la maqueta envia altres dades (per exemple, `P1` per «porta oberta»), la central sap què és cada missatge. Els LED van als pins 1 i 2, i no al 0, perquè el so de la micro:bit fa servir el pin 0.

!!! info "Com ho faríeu amb blocs (MakeCode)"
    | Part del programa | Blocs de MakeCode |
    | --- | --- |
    | Bucle infinit | **forever** |
    | Llegir els sensors | **temperature (°C)** i **light level** (categoria *Input*) |
    | Engegar o aturar un LED extern | **digital write pin P1 to 1** / **to 0** (categoria *Pins*) |
    | Condicions | **if … then … else if … else**, i **and** / **or** (categoria *Logic*) |
    | Botons | **on button A pressed** (un esdeveniment, fora del *forever*) |
    | Ràdio | **radio set group 12**, **radio send string** i **on radio received receivedString** |
    | Temps | **running time (ms)** (*Input* → *more*) |
    | Servomotor | **servo write pin P0 to 90** (categoria *Pins*) |

    A MakeCode els botons se solen programar amb el bloc d'esdeveniment **on button A pressed**, que canvia una variable (`automatic`), i el **forever** només mira el valor d'aquesta variable. Els noms dels blocs són els de l'editor en anglès.

### Preguntes sobre l'exemple

!!! example "P.1 ★ Les parts"
    Per a cada funció de l'hivernacle, digues si el sistema és de llaç obert o tancat. Quins requisits del P.2 compleix cada funció?

    ??? success "Solució"
        - **F1** és de **llaç tancat**: la ventilació baixa la temperatura, i el sensor la torna a mesurar. Compleix R2 (histèresi), R4 (LED al pin 1) i R7.
        - **F2** reacciona a un sensor, però el sensor mesura sobretot la llum del sol, no la del LED: és un control **per detecció**, com els fanals de l'exercici 6.1 de la unitat. Compleix R3 (juntament amb el mode) i R4.
        - **F3** és manual: compleix R5.
        - **F4** és la part IoT: compleix R6.

!!! example "P.2 ★ Traça de la ventilació"
    Al principi el ventilador és aturat. Completa la taula amb l'estat del ventilador després de cada mesura:

    | t (°C) | 25 | 27 | 26 | 25 | 24 | 23 | 25 |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | Ventilador | | | | | | | |

    ??? success "Solució"
        | t (°C) | 25 | 27 | 26 | 25 | 24 | 23 | 25 |
        | --- | --- | --- | --- | --- | --- | --- | --- |
        | Ventilador | OFF | **ON** | ON | ON | ON | **OFF** | OFF |

        A 26 °C no s'engega perquè la regla és `t > 26` (estrictament més gran), i a 24 °C no s'atura perquè la regla és `t < 24`.

!!! example "P.3 ★★ I si els dos llindars fossin iguals?"
    Què passaria si un grup posa `T_ENCEN_VENT = 25` i `T_APAGA_VENT = 25`? Pensa en una temperatura que oscil·la entre 24 i 26 °C.

    ??? success "Solució"
        Ja no hi ha histèresi: el ventilador s'engega en passar de 25 i s'atura en baixar de 25. Si la temperatura va pujant i baixant al voltant de 25 °C, el ventilador s'**engegarà i s'aturarà contínuament**. Amb un LED no passa res, però un motor o un relé de veritat es desgastarien (vegeu l'E6.25).

!!! example "P.4 ★★ Els missatges de ràdio"
    1. Què fa la central si rep `T31`? I si rep `T22`?
    2. Un altre grup, al costat, també fa servir el grup de ràdio 12. Què pot passar? Com ho evitau?
    3. Un company escriu a la central `t = int(missatge)`. Què passa quan rep `T22`?

    ??? success "Solució"
        1. Amb `T31` mostra 31, després una creu i fa un pitit (31 > 30). Amb `T22` només mostra 22.
        2. La central rebrà també els missatges de l'altre grup i mostrarà temperatures que no són de la vostra maqueta. Cada grup ha de fer servir un **grup de ràdio diferent** (el professor en pot assignar un a cada grup, del 0 al 255).
        3. Dona **error**: `int("T22")` no es pot convertir perquè la `T` no és una xifra. Per això el programa fa `int(missatge[1:])`, que agafa el text a partir del segon caràcter.

!!! example "P.5 ★★ Ampliació: alarma de porta"
    Volem afegir a l'hivernacle una alarma: un final de carrera al pin 0 dona 1 quan la porta és oberta. Si la porta fa més de 10 s oberta, la maqueta ha d'enviar `P1` a la central. Quines línies afegiries al programa? Què ha d'afegir la central?

    ??? success "Solució"
        A la maqueta, una constant i una variable abans del bucle, i unes línies dins el bucle:

        ```python
        TEMPS_PORTA = 10000          # ms
        oberta_des_de = None         # None: la porta és tancada

        # dins el while True:
            if pin0.read_digital() == 1:
                if oberta_des_de is None:
                    oberta_des_de = running_time()      # s'acaba d'obrir
                elif running_time() - oberta_des_de > TEMPS_PORTA:
                    radio.send("P1")
                    oberta_des_de = running_time()      # no tornar a avisar fins d'aquí a 10 s
            else:
                oberta_des_de = None
        ```

        Com que el pin 0 passa a ser una entrada, ja no s'hi pot connectar el so de la maqueta (a la central sí, perquè és una altra placa).

        A la central, un altre cas dins el bucle: `if missatge == "P1": display.show(Image.NO)` i un so.

## P.5. Les connexions i la seguretat

- **Cada LED extern, amb la seva resistència.** Calculau-la com a l'[E6.18](u6-exercicis.md#e63-senyals-i-calculs) i escriviu el càlcul al dossier. Fixau-vos en la polaritat: la pota llarga (ànode) va cap al pin, i la curta (càtode) cap a GND.
- **Res de 230 V.** A la maqueta tot funciona amb les piles o el cable USB de la micro:bit. Si una funció «encén la calefacció» o «engega la bomba», ho representa un LED.
- **Motors i servos**: no els connecteu directament a un pin sense consultar el professor (vegeu l'E6.12). Un servomotor petit pot necessitar una alimentació a part.
- **Pins 0, 1 i 2**: són els que es connecten fàcilment amb pinces de cocodril. Recordau que el pin 0 el fa servir el so.
- Abans de connectar o desconnectar cables, **desconnectau la bateria**.

<figure markdown="span">
  ![Esquema: el pin 1 de la micro:bit va a una resistència de 150 ohms, d'allà a l'ànode d'un LED vermell, i el càtode del LED va al pin GND](img/u6-ex-led-pin.svg){ width="520" }
  <figcaption>Com es connecta un LED extern. Esquema propi.</figcaption>
</figure>

## P.6. Fases i calendari

Les fases són les del procés de resolució de problemes de la [unitat 1](u1-resolucio-problemes.md).

| Sessió | Fase | Què heu de tenir en acabar |
| --- | --- | --- |
| 1 | Encàrrec i idees | Encàrrec triat, exemple llegit, preguntes P.1-P.4 contestades i primer esborrany de la taula de funcions |
| 2 | Disseny | Taula de funcions definitiva, esquema de connexions amb les resistències calculades i esbós de la maqueta amb mides. **Vistiplau del professor** |
| 3 | Programació (I) | Diagrama de flux i les dues primeres funcions funcionant a la placa, sense maqueta |
| 4 | Construcció | Maqueta construïda i components fixats; tercera funció i mode manual programats |
| 5 | Programació (II) | Ràdio i central funcionant; constants amb nom |
| 6 | Proves i dossier | Taula de proves completa, errors corregits, [dossier](fitxers/plantilla-projecte-2t.docx) gairebé acabat |
| 7 | Presentació | 4 minuts per grup, demostració de la maqueta i una pregunta a cada membre |

!!! tip "Repartiu la feina, però no el coneixement"
    Una manera de fer-ho: una persona s'ocupa sobretot de la construcció, una de la programació de la maqueta i una de la central i del dossier. A cada sessió, dedicau cinc minuts a explicar-vos el que ha fet cadascú: a la presentació, qualsevol membre ha de poder explicar qualsevol part.

### La taula de proves

Per cada funció, calen almenys **dues proves**: una de normal i una de límit (just al llindar). Per fer-les, podeu escalfar el sensor de temperatura amb la mà o tapar el sensor de llum amb el dit.

| # | Què feim | Resultat esperat | Resultat obtingut | Correcte? |
| --- | --- | --- | --- | --- |
| 1 | Tapam el sensor de llum en mode automàtic | S'encén el llum de creixement | … | … |
| 2 | Escalfam la placa fins que marca 26 °C | El ventilador **no** s'engega (cal > 26) | … | … |
| 3 | Premem A i després B | Passa a mode manual (`M`) i s'encén el llum, encara que hi hagi llum | … | … |

### Exercicis de preparació

!!! example "P.6 ★ Classifica les funcions"
    Tria l'encàrrec que vol fer el vostre grup i classifica cada funció de la taula del P.3 en **confort**, **seguretat**, **estalvi energètic** o **accessibilitat**.

    ??? success "Solució"
        Exemple per a l'encàrrec 2, **cuina segura**:

        | Funció | Tipus |
        | --- | --- |
        | Avís si la placa fa molta estona que és encesa | Seguretat |
        | Extractor si fa calor | Confort |
        | Llum de feina | Confort |
        | Alarma de fum que avisa la central | Seguretat |

        Una funció pot ser de dos tipus: un llum que només s'encén si és fosc és de confort i d'estalvi.

!!! example "P.7 ★★ Llum de passadís amb temporitzador"
    Escriu un programa perquè, en prémer A, un LED al pin 1 s'encengui **10 segons** i després s'apagui sol. Si es torna a prémer A mentre és encès, els 10 s han de tornar a començar. No pots fer servir `sleep(10000)`, perquè la placa no podria fer res més mentrestant.

    ??? success "Solució"
        ```python
        from microbit import *

        DURADA = 10000        # ms que el llum queda encès
        encesa_des_de = -DURADA   # així comença apagat

        while True:
            if button_a.was_pressed():
                encesa_des_de = running_time()
            if running_time() - encesa_des_de < DURADA:
                pin1.write_digital(1)
            else:
                pin1.write_digital(0)
            sleep(100)
        ```

        `running_time()` dona els mil·lisegons des que s'ha encès la placa. El programa guarda **quan** s'ha premut el botó i, a cada volta, mira si encara no han passat 10 s. És la mateixa idea que fa servir l'exemple per enviar dades cada 5 s.

!!! example "P.8 ★★ Dues resistències"
    La vostra maqueta té un LED vermell (2,0 V) i un LED blau (3,0 V), tots dos a 3,3 V i a uns 10 mA (valors d'exemple). Calculau la resistència de cada un i triau-la entre 22 Ω, 33 Ω, 100 Ω, 150 Ω i 220 Ω.

    ??? success "Solució"
        - Vermell: R = (3,3 − 2,0) / 0,010 = 130 Ω → **150 Ω** (≈ 8,7 mA).
        - Blau: R = (3,3 − 3,0) / 0,010 = 30 Ω → **33 Ω** (≈ 9,1 mA).

        Amb el LED blau, la tensió que sobra és molt petita: si les piles es descarreguen una mica, el LED farà molt poca llum. És un bon detall per comentar al dossier.

!!! example "P.9 ★★ De la regla al programa"
    A l'aula eficient, l'avís ha de sonar si la **calefacció és encesa** (variable `calefaccio`, que val `True` o `False`) **i** la **finestra és oberta** (pin 2 = 1), **o** si la temperatura passa de 30 °C. Escriu la funció lògica i la condició en MicroPython.

    ??? success "Solució"
        Amb C = calefacció, F = finestra oberta i T = temperatura > 30 °C: **S = C · F + T**.

        ```python
        if (calefaccio and pin2.read_digital() == 1) or temperature() > 30:
            music.pitch(880, 200)
        ```

        Els parèntesis no són obligatoris (`and` va abans que `or`, com el producte abans que la suma a l'àlgebra de Boole), però fan la condició més fàcil de llegir.

!!! example "P.10 ★★★ Avís de caiguda"
    Per a l'habitatge accessible, programa una placa que una persona porta penjada: si cau (gest `'freefall'` de l'acceleròmetre), envia `CAIGUDA` per ràdio i mostra una creu; si la persona prem B, envia `OK` i esborra la pantalla. Explica per què aquest sistema podria donar **falses alarmes** i com es podrien reduir.

    ??? success "Solució"
        ```python
        from microbit import *
        import radio

        radio.on()
        radio.config(group=12)

        while True:
            if accelerometer.was_gesture('freefall'):
                radio.send("CAIGUDA")
                display.show(Image.NO)
            if button_b.was_pressed():       # la persona avisa que està bé
                radio.send("OK")
                display.clear()
            sleep(100)
        ```

        **Falses alarmes**: si la placa cau de la taula o es deixa caure dins una bossa, també detecta una caiguda lliure. Per reduir-les: esperar uns segons després de la caiguda i enviar l'avís **només si la persona no prem B** (així pot dir que està bé), o comprovar també que, després, la placa es queda quieta. Els avisos reals de caiguda combinen diversos sensors i un temps d'espera per això mateix.

!!! example "P.11 ★★★ Dissenya les proves"
    Per a la funció F1 de l'hivernacle, escriu **sis proves** per a la taula de proves: dues normals, dues de límit i dues que comprovin la histèresi.

    ??? success "Solució"
        | # | Què feim | Resultat esperat |
        | --- | --- | --- |
        | 1 | t = 22 °C | Ventilador aturat |
        | 2 | t = 28 °C | Ventilador en marxa |
        | 3 | Pujam fins a 26 °C exactes | **Encara aturat** (cal > 26) |
        | 4 | Des de marxa, baixam fins a 24 °C exactes | **Encara en marxa** (cal < 24) |
        | 5 | Pujam fins a 27 °C i baixam fins a 25 °C | En marxa a 27 i **continua en marxa** a 25 |
        | 6 | Baixam fins a 23 °C i pujam fins a 25 °C | Aturat a 23 i **continua aturat** a 25 |

        Les proves 5 i 6 són les més importants: demostren que a 25 °C el ventilador pot estar en marxa o aturat, segons d'on ve la temperatura.

## P.7. Ús de la intel·ligència artificial

Podeu fer servir un assistent d'IA, però **amb condicions**. El que s'avalua és que sabeu dissenyar, construir i programar el sistema i explicar-lo: a la presentació, el professor us pot demanar que expliqueu o canvieu qualsevol part.

| Ús | Permès? |
| --- | --- |
| Demanar **idees de funcions** per al vostre encàrrec (després les triau i les escriviu vosaltres a la taula) | Sí, declarant-ho |
| Demanar que expliqui **un missatge d'error** o per què un bloc no fa el que esperau | Sí, declarant-ho |
| Demanar idees de **proves** o de **materials** per a la maqueta | Sí, declarant-ho |
| Revisar la **redacció** del dossier | Sí, declarant-ho |
| Demanar que escrigui el **programa** sencer o la **taula de funcions** | No |
| Demanar que calculi les **resistències** sense fer-ne vosaltres el càlcul | No |

!!! note "Declaració d'ús de la IA (al final del dossier)"
    Per a cada ús, indicau: quina eina, per a què, què li vàreu demanar (una frase) i què vàreu canviar o comprovar del que va respondre. Si no l'heu feta servir, escriviu-ho. Un ús permès i no declarat compta com a no permès.

!!! warning "La IA no coneix la vostra placa"
    Els assistents d'IA solen barrejar el Python de MakeCode i el de l'Editor de Python de la micro:bit, que són diferents, i de vegades inventen funcions que no existeixen. Provau sempre a la placa el que us proposin.

## P.8. Llista de comprovació abans de lliurar

- [ ] La maqueta funciona amb les dues plaques i les piles (sense l'ordinador).
- [ ] Es compleixen els vuit requisits del [P.2](#p2-requisits-minims) (marcau al dossier on es compleix cada un).
- [ ] Cada LED extern té la seva resistència i el càlcul és al dossier.
- [ ] El grup de ràdio és diferent del dels altres grups.
- [ ] La taula de proves té almenys dues proves per funció, amb casos de límit.
- [ ] El dossier té el pressupost dels components (preus del taller o d'una botiga, amb la font).
- [ ] Hi ha la declaració d'ús de la IA.
- [ ] Tots els membres del grup saben explicar totes les parts.

## P.9. Rúbrica d'avaluació

Total: **10 punts**. Programar amb blocs o amb Python **no canvia la nota**. La presentació serveix per confirmar l'autoria: si un membre no sap explicar una part, la nota d'aquella part es pot rebaixar per a ell.

| Criteri | Excel·lent | Adequat | Insuficient |
| --- | --- | --- | --- |
| **Disseny** (1,5 punts) | Taula de funcions completa (sensor, actuador, regla i tipus), esquema de connexions i resistències ben calculades (1,5) | Taula o esquema incomplets, o un error de càlcul (0,75) | Sense taula de funcions o sense esquema (0) |
| **Funcionament** (3 punts) | Les funcions fan el que diu la taula de manera fiable i es compleixen R1-R6 (3) | Funciona, però falla en algun cas o falta un requisit (1,5) | No funciona o falten dos requisits o més (0) |
| **Programa** (1,5 punts) | Estructura llegir-decidir-actuar clara, constants amb nom, histèresi i condicions combinades ben fetes, diagrama de flux coherent (1,5) | Funciona, però amb codi repetit, llindars escrits enmig del programa o diagrama que no coincideix (0,75) | Programa desordenat o sense diagrama (0) |
| **Construcció de la maqueta** (1,5 punts) | Acabada, sòlida, components fixats i cables ordenats (1,5) | Acabada però fràgil o amb cables penjant (0,75) | Inacabada (0) |
| **Proves** (1 punt) | Dues proves o més per funció, amb casos de límit i d'histèresi, i errors corregits (1) | Poques proves o només casos normals (0,5) | Sense taula de proves (0) |
| **Dossier i declaració de la IA** (1 punt) | Totes les fases de la unitat 1, pressupost amb fonts i declaració completa (1) | Falta alguna fase o el pressupost (0,5) | Sense dossier o sense declaració (0) |
| **Presentació** (0,5 punts) | Clara, en 4 minuts, i cada membre respon bé la seva pregunta (0,5) | Algun membre no sap respondre (0,25) | No es presenta (0) |

---

!!! quote "Fonts i llicència"
    Projecte elaborat per a aquesta web (enunciat, encàrrecs, exemple resolt, exercicis, esquemes i rúbrica propis), a partir del repte 6.2 de la [unitat 6](u6-control-robotica-iot.md) i amb les fases de projecte de la [unitat 1](u1-resolucio-problemes.md). Les funcions de MicroPython segueixen la [documentació de MicroPython per a la micro:bit](https://microbit-micropython.readthedocs.io/) (mòduls `microbit`, `radio` i `music`); els noms dels blocs són els de l'editor [MakeCode](https://makecode.microbit.org/) en anglès. Els programes de l'exemple i dels exercicis P.7 i P.10 s'han provat amb Python 3 i una simulació de la llibreria de la micro:bit, no amb plaques reals. Els valors dels components (tensions dels LED, corrents) són valors d'exemple per fer els càlculs. La plantilla del dossier és pròpia i s'ha generat amb Pandoc a partir d'un original en Markdown. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
