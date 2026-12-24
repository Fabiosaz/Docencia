# Unitat 6. Banc d'exercicis de control, robòtica i IoT

Aquest banc completa la [unitat 6](u6-control-robotica-iot.md) amb 42 exercicis més. Estan ordenats per temes i, dins de cada tema, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer una idea de la unitat o aplicar una fórmula directament. |
| ★★ | Mitjà | Combinar dues idees (sensor i llindar, programa i taula d'estats…) o seguir un programa pas a pas. |
| ★★★ | Repte | Passar d'un problema real a un sistema o a un programa, o trobar un error. |

Els exercicis es diuen **E6.n** per no confondre'ls amb els «Exercici 6.n» de la unitat. Els programes són en **MicroPython** per a la micro:bit (editor [python.microbit.org](https://python.microbit.org/)), com a la unitat; si treballes amb blocs a MakeCode, la idea és la mateixa. Aquests exercicis preparen el [projecte del 2n trimestre](projecte-2t-casa-intelligent.md), una maqueta domòtica amb micro:bit.

## Dades i fórmules

| Què | Dada o fórmula | Observació |
| --- | --- | --- |
| Entrada analògica de la micro:bit | `pin.read_analog()` dona de **0 a 1023** per a una tensió de 0 a 3,3 V | V = valor · 3,3 / 1023 |
| Sortida analògica (PWM) | `pin.write_analog(valor)`, de 0 a 1023 | % del temps encès = valor / 1023 |
| Sensor de llum de la micro:bit | `display.read_light_level()` dona de **0 a 255** | 0 = fosc |
| Velocitat del so a l'aire | ≈ **343 m/s** (a uns 20 °C) | |
| Distància amb ultrasons | d = v · t / 2 | El so fa el camí d'anada i tornada |
| Resistència d'un LED | R = (V_alimentació − V_LED) / I | Unitat 3 |
| Recorregut d'una roda | Una volta = π · diàmetre | |

!!! tip "Com treure'n profit"
    Fes primer els ★ de cada apartat. Als exercicis de programes, **no copiïs el codi a l'editor fins que hagis fet la taula a mà**: seguir un programa pas a pas és la millor manera d'entendre'l, i és el que et demanarà l'examen.

## E6.1. Sistemes de control

!!! example "E6.1 ★ Les tres parts"
    Per a cada sistema, digues quin és el **sensor**, el **controlador** i l'**actuador**:

    1. Una barrera d'aparcament que s'obre quan un cotxe arriba davant.
    2. Un ventilador que s'engega quan fa calor.
    3. Un llum d'escala que s'encén quan algú hi passa.

    ??? success "Solució"
        | Sistema | Sensor | Controlador | Actuador |
        | --- | --- | --- | --- |
        | Barrera | Espira magnètica al terra, càmera o sensor de presència | Placa electrònica de la barrera | Motor de la barrera |
        | Ventilador | Sensor de temperatura | Termòstat (electrònic o un microcontrolador) | Motor del ventilador |
        | Llum d'escala | Sensor de presència (infraroig) | Circuit del detector, amb temporitzador | Llum |

!!! example "E6.2 ★ Obert o tancat?"
    Classifica en llaç obert o llaç tancat:

    1. Una torradora amb temporitzador.
    2. Un forn que manté 180 °C.
    3. Un semàfor que canvia cada 40 s.
    4. Un dipòsit que s'omple fins que una boia tanca l'aixeta.
    5. Una rentadora que fa sempre el mateix programa de 60 minuts.
    6. L'aire condicionat d'un cotxe que manté 22 °C.

    ??? success "Solució"
        **Llaç obert**: 1, 3 i 5 (funcionen per temps i no comproven el resultat).

        **Llaç tancat**: 2 (sensor de temperatura del forn), 4 (la boia mesura el nivell de l'aigua, que és el resultat) i 6 (sensor de temperatura de l'habitacle).

!!! example "E6.3 ★ Vocabulari del llaç tancat"
    En un termòstat posat a 21 °C, la sala és a 18 °C. Digues quina és la **consigna**, quina és la **sortida** (el que es mesura), quant val l'**error** i què fa el controlador.

    ??? success "Solució"
        - **Consigna**: 21 °C (el valor desitjat).
        - **Sortida**: la temperatura real de la sala, 18 °C, que mesura el sensor.
        - **Error**: consigna − sortida = 21 − 18 = **3 °C**.
        - El controlador **encén la calefacció** perquè l'error és positiu (fa més fred del que volem). Quan l'error s'acosti a zero, l'apagarà.

!!! example "E6.4 ★★ De llaç obert a llaç tancat"
    Un reg d'un jardí rega cada dia 15 minuts a les 7 del matí. Explica dos problemes d'aquest sistema i com el convertiries en un sistema de llaç tancat. Quin sensor afegiries i on el posaries?

    ??? success "Solució"
        - **Problemes**: rega encara que hagi plogut (gasta aigua i pot negar les plantes) i, en dies de molta calor, potser 15 minuts no basten.
        - **Llaç tancat**: s'hi afegeix un **sensor d'humitat del sòl** clavat a la terra, a prop de les arrels. El controlador només rega si la humitat baixa d'un valor i s'atura quan arriba a un altre (amb histèresi, com a l'exercici 6.3 de la unitat).
        - Es pot mantenir l'hora com a condició extra («només rega de matinada, si la terra és seca») per perdre menys aigua per evaporació.

!!! example "E6.5 ★★ Dibuixa el diagrama de blocs"
    Dibuixa el diagrama de blocs en llaç tancat d'una **nevera**. Hi han de sortir la consigna, el comparador, el controlador, l'actuador, el procés i el sensor, amb el nom concret de cada element.

    ??? success "Solució"
        ```mermaid
        flowchart LR
            E(("Consigna<br>4 °C")) --> K((Comparador)) --> C["Controlador<br>termòstat"] --> A["Actuador<br>compressor"] --> P["Procés<br>interior de la nevera"] --> S(("Temperatura<br>interior"))
            P --> M["Sensor<br>de temperatura"]
            M -- realimentació --> K
        ```

        Quan la temperatura de l'interior puja per damunt de la consigna (més el marge d'histèresi), el termòstat engega el compressor; quan baixa, l'atura.

!!! example "E6.6 ★★ Una pertorbació"
    Una **pertorbació** és qualsevol canvi exterior que modifica la sortida sense que el controlador ho hagi decidit. Per a cada sistema, digues una pertorbació i si el sistema la pot corregir:

    1. Un termòstat de calefacció.
    2. Un robot que avança 1 m comptant el temps que funcionen els motors.
    3. El control de velocitat de creuer d'un cotxe.

    ??? success "Solució"
        1. Algú obre una finestra i entra aire fred. **Sí** la corregeix: el sensor nota la baixada i el termòstat encén la calefacció (llaç tancat).
        2. Una roda patina o la bateria està més descarregada. **No** la corregeix: el robot no mesura la distància real (llaç obert). Amb encoders sí que la corregiria.
        3. Una pujada. **Sí**: el sensor de velocitat nota que el cotxe frena i el sistema dona més potència al motor.

!!! example "E6.7 ★★★ Què passa si el sensor falla?"
    Un hivernacle té una calefacció controlada per un termòstat. Un dia el cable del sensor de temperatura es talla i el controlador llegeix sempre **−40 °C**. Què farà la calefacció? Quin perill hi ha? Proposa una regla de seguretat que el programa podria tenir per detectar l'avaria.

    ??? success "Solució"
        - El controlador «creu» que fa moltíssim fred i **mantendrà la calefacció sempre encesa**. L'hivernacle s'escalfarà massa: les plantes es poden morir i, en el pitjor cas, hi pot haver un incendi.
        - El sistema en llaç tancat depèn del sensor: **si el sensor menteix, el controlador s'equivoca**.
        - Regla de seguretat possible: «si el sensor dona un valor impossible (per exemple, menys de −20 °C dins un hivernacle de Mallorca) o el valor no canvia gens durant hores mentre la calefacció és encesa, **apagar la calefacció i fer sonar una alarma**». També es pot posar un **segon sensor** o un termòstat de seguretat que talli el corrent per damunt d'una temperatura màxima.

## E6.2. Sensors i actuadors

!!! example "E6.8 ★ Digital o analògic?"
    Digues si cada sensor és digital o analògic: polsador, LDR, final de carrera, sensor d'ultrasons, sensor d'humitat del sòl, interruptor de boia, micròfon, sensor de temperatura NTC.

    ??? success "Solució"
        - **Digitals** (dos valors): polsador, final de carrera, interruptor de boia.
        - **Analògics** (un valor dins un interval): LDR, ultrasons (la distància), humitat del sòl, micròfon i NTC.

!!! example "E6.9 ★ Tria el sensor"
    Quin sensor faries servir en cada cas?

    1. Saber si una finestra està oberta o tancada.
    2. Saber a quina distància hi ha la paret davant un robot.
    3. Encendre un llum quan es fa fosc.
    4. Comptar les passes d'una persona.
    5. Saber si un robot va damunt una línia negra.
    6. Saber cap a on és el nord.

    ??? success "Solució"
        1. Un **final de carrera** o un sensor magnètic (un imant a la finestra).
        2. Un sensor d'**ultrasons**.
        3. Una **LDR** o un altre sensor de llum.
        4. Un **acceleròmetre** (detecta les sacsejades de cada passa).
        5. Un sensor d'**infraroig** de línia (o de color).
        6. Una **brúixola** (magnetòmetre).

!!! example "E6.10 ★ Tria l'actuador"
    Quin actuador faries servir en cada cas?

    1. Una barrera que ha de quedar exactament a 90°.
    2. Les rodes d'un robot.
    3. Avisar amb so que la porta s'ha quedat oberta.
    4. Encendre una bomba d'aigua de 230 V des d'una micro:bit.
    5. Deixar passar l'aigua d'un reg.
    6. Moure el capçal d'una impressora 3D en passos molt precisos.

    ??? success "Solució"
        1. Un **servomotor**.
        2. **Motors de corrent continu** (amb un controlador de motors).
        3. Un **brunzidor** o altaveu.
        4. Un **relé** (la micro:bit no pot donar 230 V ni prou corrent; el relé commuta el circuit de potència, que ha de muntar una persona qualificada).
        5. Una **electrovàlvula**.
        6. Un **motor pas a pas**.

!!! example "E6.11 ★★ Els sensors de la micro:bit"
    Sense afegir-hi cap component, quins sensors de la micro:bit faries servir per fer aquests aparells? Si en falta algun, digues quin hauries de connectar.

    1. Un comptapasses.
    2. Una alarma que sona si algú mou la motxilla.
    3. Un avís de «tanca la persiana» quan entra massa sol.
    4. Un termòmetre de l'aula.
    5. Un avís quan la terra d'un test és seca.

    ??? success "Solució"
        1. **Acceleròmetre**.
        2. **Acceleròmetre** (detecta el moviment o la sacsejada).
        3. **Sensor de llum** (els LED de la pantalla fan de sensor).
        4. **Sensor de temperatura** (mesura la temperatura del processador: pot marcar una mica més que l'aire de l'aula, sobretot si la placa ha estat molta estona funcionant).
        5. La micro:bit **no** té sensor d'humitat: s'hi ha de connectar un **sensor d'humitat del sòl** a un pin analògic.

!!! example "E6.12 ★★ Per què no un motor directament al pin?"
    Un company connecta un motor petit directament entre el pin 0 i el GND de la micro:bit i el motor no gira (o gira molt fluix). Explica per què i digues dues solucions.

    ??? success "Solució"
        Els pins d'un microcontrolador només poden donar **molt poc corrent**: basten per a un LED, però un motor en necessita molt més. A més, connectar-lo directament pot espenyar la placa.

        Solucions: un **controlador de motors** (un circuit amb transistors, com el de la unitat 3), un **relé** amb una alimentació a part per al motor, o una placa que ja l'inclogui (com l'mBot2 o una placa d'expansió per a la micro:bit amb sortides de motor).

!!! example "E6.13 ★★★ Dissenya amb sensors i actuadors"
    Un museu vol protegir una vitrina. Volen que: (a) soni una alarma si algú obre la vitrina, (b) s'encengui un llum quan algú s'hi acosta a menys de 50 cm i (c) s'avisi el vigilant si la temperatura de dins passa de 25 °C. Fes una taula amb el sensor, l'actuador i la regla de cada funció, i digues quin tipus de sensor és cada un (digital o analògic).

    ??? success "Solució"
        | Funció | Sensor | Tipus | Actuador | Regla |
        | --- | --- | --- | --- | --- |
        | (a) Alarma d'obertura | Final de carrera o sensor magnètic a la porta de la vitrina | Digital | Brunzidor o sirena | Si la porta s'obre i l'alarma està activada → fer sonar la sirena |
        | (b) Llum de proximitat | Ultrasons | Analògic | LED o llum | Si la distància < 50 cm → encendre el llum; si no, apagar-lo |
        | (c) Avís de temperatura | Sensor de temperatura | Analògic | Missatge a l'aplicació del vigilant (o un LED vermell a la consola) | Si la temperatura > 25 °C → enviar l'avís |

        Per a (c) caldria una connexió (ràdio, Wi-Fi…): és un petit sistema **IoT**.

## E6.3. Senyals i càlculs

!!! example "E6.14 ★ De nombre a tensió"
    El pin 1 de la micro:bit llegeix un sensor amb `pin1.read_analog()`.

    1. Si llegeix 512, quina tensió hi ha al pin?
    2. Quin valor llegirà si la tensió és 1 V? I si és 2,5 V?

    ??? success "Solució"
        1. V = 512 · 3,3 / 1023 ≈ **1,65 V** (és la meitat, aproximadament).
        2. valor = V · 1023 / 3,3 → 1 V dona **310** i 2,5 V dona **775**.

!!! example "E6.15 ★★ Un sensor de temperatura analògic"
    Un sensor de temperatura d'exemple dona **0,5 V a 0 °C** i puja **10 mV (0,01 V) per cada grau**. Està connectat al pin 1 de la micro:bit.

    1. Quina temperatura hi ha si el pin llegeix 248?
    2. I si llegeix 186?
    3. Escriu la fórmula que hauria de fer servir el programa per passar del valor llegit a °C.

    ??? success "Solució"
        1. V = 248 · 3,3 / 1023 = 0,80 V → T = (0,80 − 0,5) / 0,01 = **30 °C**.
        2. V = 186 · 3,3 / 1023 = 0,60 V → T = (0,60 − 0,5) / 0,01 = **10 °C**.
        3. `t = (valor * 3.3 / 1023 - 0.5) / 0.01`

!!! example "E6.16 ★ Ultrasons"
    Un sensor d'ultrasons envia un pols i rep l'eco al cap de **2,9 ms**.

    1. A quina distància és l'obstacle?
    2. Quant de temps tardaria l'eco si l'obstacle fos a 20 cm?

    ??? success "Solució"
        1. d = v · t / 2 = 343 · 0,0029 / 2 ≈ **0,50 m = 50 cm**.
        2. t = 2 · d / v = 2 · 0,20 / 343 ≈ 0,001 17 s ≈ **1,17 ms**.

        Es divideix entre 2 perquè el so va fins a l'obstacle i torna.

!!! example "E6.17 ★★ PWM"
    1. Amb `pin0.write_analog(256)`, quin percentatge del temps està encès el pin?
    2. Quin valor has d'escriure perquè un LED estigui encès el 75 % del temps?
    3. Un motor de 6 V es controla per PWM al 40 %. Quina tensió mitjana rep, idealment?

    ??? success "Solució"
        1. 256 / 1023 ≈ **25 %**.
        2. 0,75 · 1023 ≈ **767**.
        3. 0,40 · 6 = **2,4 V** de mitjana: el motor girarà més a poc a poc que a 6 V.

!!! example "E6.18 ★★ La resistència del LED"
    Vols connectar un LED vermell al pin 1 de la micro:bit. Suposa que el pin dona **3,3 V**, que el LED necessita **2,0 V** i que vols que hi passin **10 mA**.

    1. Quina resistència calcules?
    2. A la capsa del taller hi ha resistències de 100 Ω, 150 Ω i 220 Ω. Quina tries i per què?
    3. Quin corrent hi passarà amb la que has triat?

    ??? success "Solució"
        1. R = (3,3 − 2,0) / 0,010 = **130 Ω**.
        2. **150 Ω**: és la més pròxima per damunt. Amb 100 Ω passaria més corrent del que volem.
        3. I = 1,3 / 150 ≈ 0,0087 A ≈ **8,7 mA**: el LED fa una mica menys de llum, però funciona bé.

    <figure markdown="span">
      ![Esquema: el pin 1 de la micro:bit va a una resistència de 150 ohms, d'allà a l'ànode d'un LED vermell, i el càtode del LED va al pin GND](img/u6-ex-led-pin.svg){ width="520" }
      <figcaption>Connexió d'un LED a un pin de la micro:bit (exercici E6.18). Esquema propi.</figcaption>
    </figure>

!!! example "E6.19 ★★★ Un divisor de tensió amb LDR"
    Per llegir una LDR externa es munta un divisor: la LDR va de 3,3 V al pin 2 i una resistència fixa de **10 kΩ** va del pin 2 a GND. La tensió al pin és V = 3,3 · 10 000 / (R_LDR + 10 000).

    1. Calcula la tensió i el valor de `read_analog()` amb molta llum (R_LDR = 1 kΩ), amb llum normal (10 kΩ) i a les fosques (100 kΩ).
    2. Amb aquest muntatge, el valor puja o baixa quan es fa fosc?
    3. Proposa un llindar per encendre un llum de nit.

    ??? success "Solució"
        | Situació | R_LDR | Tensió | `read_analog()` |
        | --- | --- | --- | --- |
        | Molta llum | 1 kΩ | 3,3 · 10/11 = 3,0 V | ≈ 930 |
        | Llum normal | 10 kΩ | 3,3 · 10/20 = 1,65 V | ≈ 512 |
        | Fosc | 100 kΩ | 3,3 · 10/110 = 0,3 V | ≈ 93 |

        2. **Baixa**: amb poca llum la LDR té més resistència i li queda més tensió a ella i menys a la resistència fixa.
        3. Un llindar entre la llum normal i la fosca, per exemple **«si el valor < 250, encendre el llum»**. El valor exacte s'ha de triar provant-ho a l'aula, perquè les LDR no són totes iguals.

!!! example "E6.20 ★★ Quantes voltes de roda?"
    Un robot té rodes de **6,5 cm** de diàmetre (valor d'exemple).

    1. Quant avança el robot a cada volta de roda?
    2. Quantes voltes han de fer les rodes per avançar 1 m?
    3. Si les rodes fan 2 voltes per segon, quant tarda a fer 1 m?

    ??? success "Solució"
        1. π · 6,5 ≈ **20,4 cm** per volta.
        2. 100 / 20,4 ≈ **4,9 voltes**.
        3. 4,9 / 2 ≈ **2,4 s**.

!!! example "E6.21 ★★★ Els encoders"
    Un **encoder** dona 360 polsos per cada volta de la roda. Amb les rodes de l'E6.20:

    1. Quants polsos ha de comptar el controlador per avançar 50 cm?
    2. El robot ha comptat 1 080 polsos a la roda esquerra i 1 080 a la dreta. Quant ha avançat?
    3. Ara compta 1 080 a l'esquerra i 900 a la dreta. Ha anat recte? Cap a quin costat s'ha desviat?

    ??? success "Solució"
        1. 50 / 20,4 = 2,45 voltes → 2,45 · 360 ≈ **881 polsos**.
        2. 1 080 / 360 = 3 voltes → 3 · 20,4 ≈ **61 cm**, recte.
        3. **No.** La roda esquerra ha fet més camí que la dreta: el robot ha girat cap a la **dreta**, el costat de la roda més lenta (tracció diferencial, unitat 6.5.3).

## E6.4. Llegir i escriure programes de control

!!! example "E6.22 ★ Llegir, decidir, actuar"
    Assenyala, en aquest programa, quines línies **llegeixen** un sensor, quines **decideixen** i quines **actuen**:

    ```python
    from microbit import *

    while True:
        llum = display.read_light_level()
        if llum < 40:
            pin1.write_digital(1)
        else:
            pin1.write_digital(0)
        sleep(1000)
    ```

    ??? success "Solució"
        - **Llegeix**: `llum = display.read_light_level()`.
        - **Decideix**: `if llum < 40:` i `else:`.
        - **Actua**: `pin1.write_digital(1)` (encén el que hi hagi al pin 1) i `pin1.write_digital(0)` (l'apaga).
        - `while True` repeteix-ho tot sempre i `sleep(1000)` espera un segon entre mesures.

        És un **llum de nit**: s'encén quan la llum baixa de 40.

!!! example "E6.23 ★ Què fa el programa?"
    Explica què fa aquest programa i digues un aparell real que funcioni igual.

    ```python
    from microbit import *

    while True:
        if accelerometer.was_gesture('shake'):
            display.show(Image.SKULL)
            sleep(3000)
        else:
            display.clear()
        sleep(100)
    ```

    ??? success "Solució"
        Quan es sacseja la placa, mostra una calavera durant 3 segons; si no, la pantalla queda apagada. Fa servir l'**acceleròmetre** com a sensor i la **pantalla** com a actuador. Funciona com una **alarma antirobatori** d'una bicicleta o d'una motxilla, que sona si algú la mou.

!!! example "E6.24 ★★ Traça del termòstat"
    Aquest és el termòstat de la unitat (consigna 21 °C, marge 1). Al principi l'estufa és **apagada**.

    ```python
    if t < consigna - marge:
        pin0.write_digital(1)    # encén
    elif t > consigna + marge:
        pin0.write_digital(0)    # apaga
    ```

    Completa la taula amb l'estat de l'estufa després de cada mesura:

    | Mesura | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | t (°C) | 19 | 20 | 21 | 22 | 23 | 22 | 21 | 20 | 19 |
    | Estufa | | | | | | | | | |

    ??? success "Solució"
        S'encén per davall de **20** i s'apaga per damunt de **22**. Entre 20 i 22 (inclosos) **es manté** com estava.

        | Mesura | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
        | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
        | t (°C) | 19 | 20 | 21 | 22 | 23 | 22 | 21 | 20 | 19 |
        | Estufa | **ON** | ON | ON | ON | **OFF** | OFF | OFF | OFF | **ON** |

        Fixa't que a 21 °C l'estufa està encesa a la mesura 3 i apagada a la 7: depèn de si la temperatura puja o baixa. Això és la **histèresi**.

!!! example "E6.25 ★★ Amb histèresi i sense"
    Compara dos termòstats amb consigna 21 °C. L'**A** no té histèresi (encén si t < 21; si no, apaga). El **B** té marge 1 (com a l'E6.24). Tots dos comencen amb l'estufa apagada. Les mesures són:

    `22, 21, 20, 21, 20, 19, 20, 21, 22, 23, 22`

    1. Fes la taula de l'estat de l'estufa per a cada termòstat.
    2. Quantes vegades **canvia** d'estat cada un?
    3. Per què és millor el B per al relé?

    ??? success "Solució"
        | t (°C) | 22 | 21 | 20 | 21 | 20 | 19 | 20 | 21 | 22 | 23 | 22 |
        | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
        | A | OFF | OFF | ON | OFF | ON | ON | ON | OFF | OFF | OFF | OFF |
        | B | OFF | OFF | OFF | OFF | OFF | ON | ON | ON | ON | OFF | OFF |

        2. L'**A** canvia **4** vegades i el **B**, **2**.
        3. Cada canvi és una commutació del relé, que es desgasta. Amb histèresi, el sistema fa cicles més llargs i menys canvis per a la mateixa temperatura, a canvi que la temperatura oscil·li una mica més.

!!! example "E6.26 ★★ Traça del reg automàtic"
    Fes la traça del programa de reg de l'exercici 6.3 de la unitat (regar si humitat < 300 **i** llum < 150; aturar si humitat > 600 **o** llum ≥ 150; si no, mantenir). Al principi la bomba és **aturada**.

    | Mesura | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | Humitat | 250 | 280 | 350 | 450 | 620 | 550 | 280 | 200 |
    | Llum | 40 | 40 | 40 | 40 | 40 | 40 | 200 | 40 |
    | Bomba | | | | | | | | |

    ??? success "Solució"
        | Mesura | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
        | --- | --- | --- | --- | --- | --- | --- | --- | --- |
        | Bomba | **ON** | ON | ON | ON | **OFF** | OFF | OFF | **ON** |

        - 1: terra seca (250 < 300) i fosc → rega.
        - 3 i 4: la humitat és entre 300 i 600 → es manté regant.
        - 5: 620 > 600 → s'atura.
        - 7: la terra és seca, però és de dia (200 ≥ 150) → no rega.
        - 8: seca i fosc → torna a regar.

!!! example "E6.27 ★★ Troba l'error (I)"
    Aquest programa havia de regar **només** si la terra és seca **i** és de nit. Què fa malament? Corregeix-lo.

    ```python
    from microbit import *

    while True:
        humitat = pin1.read_analog()
        llum = display.read_light_level()
        if humitat < 300 or llum < 150:
            pin0.write_digital(1)
        else:
            pin0.write_digital(0)
        sleep(2000)
    ```

    ??? success "Solució"
        Fa servir `or` en lloc de `and`: rega si la terra és seca **o** si és de nit. Per tant, regaria **cada nit**, encara que la terra fos molla, i també de dia si és seca.

        Correcció: `if humitat < 300 and llum < 150:`. (A més, sense histèresi la bomba s'encendria i s'apagaria contínuament quan la humitat fos a prop de 300; vegeu l'exercici 6.3 de la unitat.)

!!! example "E6.28 ★★ Troba l'error (II)"
    Aquest llum de nit encén el LED, però **no l'apaga mai**, ni quan torna a fer de dia. Per què?

    ```python
    from microbit import *

    while True:
        if display.read_light_level() < 40:
            pin1.write_digital(1)
        sleep(1000)
    ```

    ??? success "Solució"
        Només diu què fer quan és fosc. Quan torna la llum, no hi ha cap ordre que apagui el LED, i el pin es queda amb el darrer valor que se li va donar (1). Falta l'`else`:

        ```python
            else:
                pin1.write_digital(0)
        ```

!!! example "E6.29 ★★ Troba l'error (III)"
    Aquest programa havia de mostrar la temperatura cada 5 segons, però **només la mostra una vegada** i no canvia encara que la placa s'escalfi.

    ```python
    from microbit import *

    t = temperature()
    while True:
        display.scroll(t)
        sleep(5000)
    ```

    ??? success "Solució"
        La temperatura es llegeix **fora** del bucle, una sola vegada, i el bucle mostra sempre el mateix valor. La lectura ha d'anar **dins** el bucle:

        ```python
        while True:
            t = temperature()
            display.scroll(t)
            sleep(5000)
        ```

        És un error molt habitual en programes de control: **cal tornar a llegir el sensor a cada volta**.

!!! example "E6.30 ★★ Escriu-lo tu: alarma de porta"
    Un **final de carrera** a la porta està connectat al pin 2: dona 1 quan la porta és **oberta** i 0 quan és tancada. Escriu un programa que mostri una creu (`Image.NO`) i faci sonar un to (`music.pitch(880, 200)`, amb `import music`) mentre la porta és oberta, i un `Image.YES` quan és tancada.

    ??? success "Solució"
        ```python
        from microbit import *
        import music

        while True:
            if pin2.read_digital() == 1:      # porta oberta
                display.show(Image.NO)
                music.pitch(880, 200)
            else:                              # porta tancada
                display.show(Image.YES)
            sleep(100)
        ```

        Al taller, un final de carrera es pot imitar amb dos trossos de paper d'alumini que es toquen quan la porta és tancada; en aquest cas, la lògica s'inverteix (vegeu l'E6.33).

!!! example "E6.31 ★★ Escriu-lo tu: avís de calor"
    Escriu un programa que mostri la temperatura amb `display.scroll()` cada 10 segons i que, si passa de **28 °C**, encengui un LED vermell connectat al pin 1 i el mantengui encès fins que la temperatura baixi de **26 °C**.

    ??? success "Solució"
        ```python
        from microbit import *

        while True:
            t = temperature()
            display.scroll(t)
            if t > 28:
                pin1.write_digital(1)     # massa calor
            elif t < 26:
                pin1.write_digital(0)     # ja s'ha refrescat
            sleep(10000)
        ```

        Entre 26 i 28 °C el LED es manté com estava: és la histèresi.

!!! example "E6.32 ★★★ Comptador de persones"
    A la porta de la biblioteca hi ha un sensor de pas al pin 0 que dona 1 mentre passa una persona. Escriu un programa que **compti les persones** que entren i mostri el total en prémer el botó A. Compte: si una persona tarda mig segon a passar, el sensor està a 1 durant moltes voltes del bucle. Com evites comptar-la moltes vegades?

    ??? success "Solució"
        Cal comptar només el **canvi de 0 a 1** (el «flanc»), no tota l'estona que el sensor està a 1. Per fer-ho, es guarda la lectura anterior:

        ```python
        from microbit import *

        persones = 0
        anterior = 0

        while True:
            ara = pin0.read_digital()
            if ara == 1 and anterior == 0:    # acaba de començar a passar algú
                persones = persones + 1
            anterior = ara
            if button_a.was_pressed():
                display.scroll(persones)
            sleep(20)
        ```

        Si el programa fos `if ara == 1: persones += 1`, una persona que tarda 0,5 s a passar sumaria unes 25 vegades (0,5 s / 0,02 s).

!!! example "E6.33 ★★★ De la regla a la porta lògica"
    Una alarma ha de sonar (S = 1) si està **activada** (A = 1) **i** la porta està **oberta** (P = 1), o bé si hi ha **fum** (F = 1), estigui activada o no.

    1. Escriu la funció lògica de S (unitat 4).
    2. Escriu la condició del programa en MicroPython.
    3. Si el final de carrera dona **0 quan la porta és oberta** (com amb el paper d'alumini de l'E6.30), com canvia la condició?

    ??? success "Solució"
        1. S = A · P + F.
        2. `if (activada and porta == 1) or fum == 1:`
        3. Ara la porta és oberta quan el sensor val 0, és a dir, cal fer servir la negació: S = A · P̄ + F → `if (activada and porta == 0) or fum == 1:`.

## E6.5. Robòtica

!!! example "E6.34 ★ Tipus de robots"
    Digues de quin tipus és cada robot (industrial, col·laboratiu, mòbil, dron, humanoide, mèdic):

    1. Un braç que solda carrosseries en una fàbrica, dins una gàbia.
    2. Un robot que porta prestatgeries d'un magatzem a un altre lloc.
    3. Un braç que ajuda un treballador a muntar peces, al seu costat.
    4. Un aparell volador que fotografia els camps de conreu.
    5. Un sistema que un cirurgià controla des d'una consola.

    ??? success "Solució"
        1. **Industrial**. 2. **Mòbil**. 3. **Col·laboratiu** (cobot). 4. **Dron**. 5. **Mèdic** (teledirigit).

!!! example "E6.35 ★ Les parts d'un braç robòtic"
    Un braç robòtic té una base que gira, una espatlla, un colze i un canell que giren, i una pinça al final. Quants **graus de llibertat** té (sense comptar l'obertura de la pinça)? Com es diu la pinça?

    ??? success "Solució"
        Té **4 graus de llibertat**: un per cada articulació (base, espatlla, colze i canell). La pinça és l'**efector final**.

!!! example "E6.36 ★★ Tracció diferencial"
    Digues què fa un robot de tracció diferencial en cada cas:

    | Cas | Roda esquerra | Roda dreta |
    | --- | --- | --- |
    | 1 | 50 % endavant | 50 % endavant |
    | 2 | 50 % endavant | 20 % endavant |
    | 3 | 40 % endavant | 40 % enrere |
    | 4 | 0 % | 60 % endavant |

    ??? success "Solució"
        1. Va **recte** endavant.
        2. Gira cap a la **dreta** fent una corba (la roda dreta és la més lenta).
        3. Gira **sobre si mateix** cap a la dreta (les rodes van en sentits contraris).
        4. Gira cap a l'**esquerra**, pivotant sobre la roda esquerra, que està aturada.

!!! example "E6.37 ★★★ El seguidor de línia"
    Un robot té dos sensors de línia, un a cada costat de la línia negra. Cada sensor dona 1 si veu negre i 0 si veu blanc. Completa la taula de què ha de fer el robot i explica per què és un sistema en llaç tancat.

    | Sensor esquerre | Sensor dret | Què passa | Què ha de fer |
    | --- | --- | --- | --- |
    | 0 | 0 | | |
    | 1 | 0 | | |
    | 0 | 1 | | |
    | 1 | 1 | | |

    ??? success "Solució"
        | Esquerre | Dret | Què passa | Què ha de fer |
        | --- | --- | --- | --- |
        | 0 | 0 | La línia és entre els dos sensors | Anar **recte** |
        | 1 | 0 | La línia s'ha desplaçat cap a l'esquerra | Girar a l'**esquerra** |
        | 0 | 1 | La línia s'ha desplaçat cap a la dreta | Girar a la **dreta** |
        | 1 | 1 | Els dos veuen negre: una línia transversal o una cruïlla | **Aturar-se** (o fer el que digui el recorregut) |

        És de **llaç tancat** perquè els sensors mesuren contínuament la posició del robot respecte de la línia (el resultat del moviment) i el controlador corregeix la direcció. Ho pots provar amb la [pràctica 4 de l'mBot2](../ptd1/practiques/mbot2-4-seguidor-linia.md).

## E6.6. IoT, domòtica i intel·ligència artificial

!!! example "E6.38 ★ Les capes de l'IoT"
    Un comptador intel·ligent d'aigua envia cada hora el consum a l'empresa, i el client el pot consultar a una aplicació. Digues quin element correspon a cada capa: dispositiu, connectivitat, núvol i aplicació.

    ??? success "Solució"
        - **Dispositiu**: el comptador, amb el seu sensor de cabal i el microcontrolador.
        - **Connectivitat**: una xarxa de ràdio de llarg abast i baix consum (o la xarxa mòbil).
        - **Núvol**: els servidors de l'empresa que guarden i processen les dades.
        - **Aplicació**: l'aplicació mòbil o la web on el client veu el consum.

!!! example "E6.39 ★★ Tria la connexió"
    Quina connectivitat (Bluetooth, Wi-Fi, ràdio de llarg abast i baix consum o xarxa mòbil) triaries per a:

    1. Un rellotge que envia el pols al mòbil que tens a la butxaca.
    2. Una càmera de vigilància que envia vídeo des de dins de casa.
    3. Un sensor d'humitat enmig d'un camp, amb una pila que ha de durar anys.
    4. Un camió que envia la seva posició mentre circula per l'autopista.

    ??? success "Solució"
        1. **Bluetooth**: distància curta i poc consum.
        2. **Wi-Fi**: dins de casa i amb moltes dades (vídeo).
        3. **Ràdio de llarg abast i baix consum**: envia poques dades, lluny, i gasta molt poca energia.
        4. **Xarxa mòbil** (4G/5G): el vehicle es mou per tot el territori.

!!! example "E6.40 ★★ Funcions de la domòtica"
    Classifica cada funció en **confort**, **seguretat**, **estalvi energètic** o **accessibilitat** (pot ser més d'una):

    1. La rentadora s'engega a l'hora que l'electricitat és més barata.
    2. Un detector d'inundació tanca la clau de pas de l'aigua.
    3. Un llum parpelleja quan sona el timbre.
    4. Les persianes baixen soles a l'estiu quan el sol pica a la façana.
    5. Les portes s'obren amb una ordre de veu.

    ??? success "Solució"
        1. **Estalvi energètic** (econòmic).
        2. **Seguretat**.
        3. **Accessibilitat** (per a persones sordes).
        4. **Confort** i **estalvi** (menys aire condicionat).
        5. **Accessibilitat** (persones amb mobilitat reduïda) i **confort**.

!!! example "E6.41 ★★ Regles o exemples?"
    Digues si cada sistema funciona amb **programació tradicional** (regles escrites per una persona) o amb **aprenentatge automàtic** (ha après de molts d'exemples):

    1. Un termòstat que encén la calefacció per davall de 20 °C.
    2. Una aplicació que reconeix l'espècie d'una planta amb una foto.
    3. Un filtre de correu brossa que ha après de milions de missatges marcats com a brossa.
    4. Un semàfor que canvia cada 40 segons.
    5. Un model de Teachable Machine que distingeix si aixeques la mà dreta o l'esquerra.

    ??? success "Solució"
        **Programació tradicional**: 1 i 4 (la regla és escrita al programa).

        **Aprenentatge automàtic**: 2, 3 i 5 (ningú no ha escrit les regles: el model les ha extretes d'exemples etiquetats).

!!! example "E6.42 ★★★ Riscs i biaixos"
    Una empresa ven una càmera intel·ligent per a la porta de casa que reconeix les cares dels «coneguts» i obre la porta tota sola. La IA s'ha entrenat sobretot amb fotos de persones adultes amb molta llum.

    1. Explica un **biaix** que podria tenir el sistema i a qui afectaria.
    2. Digues un risc de **seguretat** i un de **privacitat**.
    3. Proposa dues mesures per reduir aquests riscs.

    ??? success "Solució"
        1. **Biaix**: com que ha vist poques fotos d'infants, de persones grans o amb poca llum, podria reconèixer-les pitjor: deixaria fora els fills de la família, o fallaria de nit. El problema no és la càmera, sinó les **dades d'entrenament**, que no representen tothom.
        2. **Seguretat**: algú podria enganyar-la amb una foto o aprofitar una contrasenya de fàbrica per obrir la porta. **Privacitat**: la càmera guarda imatges de tothom que passa pel carrer i de les visites; si s'envien al núvol, l'empresa (o un atacant) les podria veure.
        3. Mesures: mantenir una **clau o un codi** a més de la cara (doble verificació); **canviar la contrasenya** de fàbrica i actualitzar el programari; que les imatges es processin **dins** el dispositiu i no s'enviïn; entrenar el model amb **dades més variades**; demanar consentiment i informar les visites.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 6](u6-control-robotica-iot.md). Les funcions de la micro:bit segueixen la [documentació de MicroPython per a la micro:bit](https://microbit-micropython.readthedocs.io/): `read_analog()` de 0 a 1023, `write_analog()` de 0 a 1023, `read_light_level()` de 0 a 255 i `temperature()` en graus Celsius. Els programes s'han provat amb Python 3 i una simulació de la llibreria de la micro:bit, no amb una placa real; els càlculs i les traces (E6.14-E6.21, E6.24-E6.26) s'han comprovat amb un programa en Python. Les dades dels problemes (tensió del LED, sensor de temperatura, diàmetre de les rodes, resolució de l'encoder) són valors d'exemple per fer els càlculs, no les característiques d'un component concret. Esquema de creació pròpia. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
