# Projecte del 3r trimestre. Un invent amb micro:bit per millorar l'aula

En aquest projecte, programareu una **micro:bit** perquè faci una feina **útil** a l'aula o a l'institut: recordar que cal fer un descans, mirar si fa massa calor, fer una votació sense noms, triar qui comença... No cal saber programar: fareu servir **blocs** que s'encaixen com peces d'un trencaclosques.

És un projecte de **Digitalització**: no només heu de fer que l'invent funcioni, també heu de pensar **qui el farà servir**, **quines dades** toca i com explicar-lo perquè **tothom** l'entengui.

| Fitxa del projecte | |
| --- | --- |
| **Agrupament** | Parelles (una placa per parella). Tots dos heu de saber explicar tot el programa |
| **Requisits previs** | Cap de programació. Ajuden la [unitat 1](u1-dispositius-digitals.md) (dispositius i sensors), la [unitat 5](u5-seguretat-i-benestar.md) (benestar digital) i la [unitat 7](u7-ciutadania-digital-critica.md) (ètica de les dades) |
| **Eines** | Una placa **micro:bit** amb cable USB (o portapiles) i l'editor **[MakeCode](https://makecode.microbit.org/)** al navegador. Si no hi ha plaques per a tothom, el **simulador** de MakeCode serveix per a gairebé tot |
| **Durada** | 9 sessions (setmanes del 24 de maig a l'11 de juny) |

!!! abstract "En poques paraules"
    - La **micro:bit** és una placa petita amb **botons**, una **pantalla de llums** i **sensors**.
    - La programau amb **blocs** a **MakeCode**, i ho provau primer al **simulador** de la pantalla.
    - Fareu un **invent** de la llista del [P.3](#p3-invents-per-triar) per resoldre un **problema petit** de l'aula.
    - L'heu de **provar** amb una **taula de proves** i amb **tres companys**, i millorar-lo.
    - El vostre invent **no pot guardar dades personals** de ningú.

!!! abstract "Què heu de lliurar"
    1. La **fitxa de l'invent** omplerta (vegeu el [P.4](#p4-la-fitxa-de-linvent)).
    2. L'**enllaç** del projecte de MakeCode (botó **Share**) o el fitxer `.hex`.
    3. La **taula de proves** amb els resultats i les millores que heu fet.
    4. Les **instruccions d'ús** (tres frases i un dibuix o una icona).
    5. El **quadern del projecte** i la **declaració d'ús de la IA**, si l'heu feta servir (vegeu el [P.6](#p6-la-ia-com-a-ajudant)).
    6. Una **demostració** de 3 minuts a la darrera sessió, amb una pregunta a cada membre.

<figure markdown="span">
  ![Cinc fases: conèixer, pensar, programar, provar i presentar, amb les sessions de cada una i, davall, el quadern del projecte](img/projecte-3t/fases.svg){ width="720" }
  <figcaption>Les cinc fases del projecte. El quadern s'omple a cada sessió.</figcaption>
</figure>

### Vocabulari clau

| Paraula | Què vol dir (fàcil) |
| --- | --- |
| **micro:bit** | Placa electrònica petita, feta per aprendre a programar. Té botons, llums, sensors i ràdio. |
| **Programa** | Llista d'ordres que la placa fa una darrere l'altra. |
| **Bloc** | Peça de MakeCode que és una ordre. Els blocs s'encaixen per fer un programa. |
| **MakeCode** | La web on es programa la micro:bit amb blocs. Funciona al navegador i no cal instal·lar res. |
| **Simulador** | La micro:bit dibuixada a l'esquerra de MakeCode. Fa el mateix que la placa de veritat i serveix per provar. |
| **Esdeveniment** | Una cosa que passa i que fa començar uns blocs: «en prémer el botó A», «en sacsejar»... |
| **Variable** | Una capsa amb un nom on la placa guarda un nombre que pot canviar (per exemple, els punts o els vots). |
| **Sensor** | Part que mesura una cosa del món: la temperatura, la llum, el moviment... És una **entrada**. |
| **Entrada i sortida** | Entrada: el que la placa **rep** (botons, sensors). Sortida: el que la placa **fa** (llums, so). |
| **Descarregar** | Passar el programa de MakeCode a la placa. Es fa amb el botó **Download**. |
| **Prova** | Fer servir l'invent d'una manera concreta i mirar si fa el que havia de fer. |

## P.1. Què és la micro:bit

La micro:bit és un **ordinador molt petit**. Com tots els dispositius de la [unitat 1](u1-dispositius-digitals.md), té **entrades** (botons i sensors), un **processador** que fa el programa i **sortides** (la pantalla de llums i, a la versió 2, un altaveu).

<figure markdown="span">
  ![Dibuix de la cara de davant d'una micro:bit: pantalla de 25 LED al centre, botó A a l'esquerra, botó B a la dreta, logotip a dalt i pins a baix; una llista diu que darrere hi ha USB, piles i botó de reinici, que té sensors de temperatura, llum i moviment, ràdio i, a la versió 2, altaveu i micròfon](img/projecte-3t/placa.svg){ width="720" }
  <figcaption>Les parts de la micro:bit que fareu servir en aquest projecte (dibuix simplificat).</figcaption>
</figure>

| Part | Entrada o sortida? | Per a què la podeu fer servir |
| --- | --- | --- |
| **Botons A i B** | Entrada | Votar, començar un compte enrere, mostrar un resultat |
| **Pantalla de 25 LED** | Sortida | Mostrar nombres, lletres i icones (un cor, una cara...) |
| **Acceleròmetre** (moviment) | Entrada | Saber si la sacseges, si la gires o si cau |
| **Sensor de temperatura** | Entrada | Mesurar la temperatura (aproximada) |
| **Sensor de llum** | Entrada | Saber si hi ha molta o poca llum |
| **Ràdio** | Entrada i sortida | Enviar i rebre missatges d'altres micro:bit |
| **Altaveu i micròfon** (només versió 2) | Sortida i entrada | Fer sons i mesurar el soroll |

!!! info "Versió 1 o versió 2?"
    Les plaques de la **versió 2** tenen altaveu, micròfon i logotip tàctil; les de la versió 1, no. Preguntau al professorat quina versió teniu. Al simulador de MakeCode tot funciona igual.

!!! tip "La temperatura és aproximada"
    El sensor de temperatura és **dins el processador** de la placa. Per això mesura més o menys la temperatura de l'aula, però si la placa fa molta feina o li toca el sol pot marcar uns graus més. Si el vostre invent mesura temperatura, comparau-lo amb un termòmetre de paret (vegeu l'exercici P.17).

## P.2. Primers passos a MakeCode

### Com funciona l'editor

1. Obriu **[makecode.microbit.org](https://makecode.microbit.org/)** i premeu **New Project** (projecte nou). Posau-li un nom **sense dades personals** (per exemple, «termometre-aula»).
2. A l'**esquerra** hi ha el **simulador**: una micro:bit dibuixada amb els botons A i B que podeu clicar.
3. Al **centre** hi ha les **categories** de blocs, cadascuna d'un color: **Basic** (pantalla i espera), **Input** (botons i sensors), **Variables**, **Logic** (condicions), **Math** (nombres)...
4. A la **dreta** hi ha l'**espai de treball**: hi arrossegau els blocs i els encaixau.
5. Quan el programa funcioni al simulador, connectau la placa amb el cable USB i premeu **Download**. Amb Chrome o Edge podeu **connectar** la placa a MakeCode i el programa hi passa directament; si no, es baixa un fitxer `.hex` que heu d'arrossegar a la unitat **MICROBIT** que apareix a l'ordinador, com si fos un llapis USB.

!!! warning "Els noms dels blocs"
    En aquesta pàgina escrivim els blocs amb el nom que tenen a MakeCode **en anglès** (per exemple, **show number**), que és com surten a la majoria d'ordinadors. Si el vostre editor està en un altre idioma, els blocs tenen el mateix color i el mateix lloc, però un altre nom. A cada bloc, entre parèntesis, us deim què fa.

### Tres minipràctiques guiades

Feis-les a les sessions 1 i 2, **pas a pas**. Són la base de tots els invents.

=== "M1. Hola i un cor"

    **Objectiu**: que la placa mostri una paraula i una icona en encendre's.

    1. Al bloc **on start** (en iniciar), que ja hi és, posau-hi el bloc **show string** (mostrar text) de **Basic**. Canviau «Hello!» per **HOLA**.
    2. Davall, encaixau-hi el bloc **show icon** (mostrar icona) i triau el **cor**.
    3. Mirau el simulador: primer passa la paraula lletra a lletra i després queda el cor.
    4. Descarregau-ho a la placa i premeu el botó de **reinici** de darrere: torna a començar.

    **Repte**: canviau el cor per una cara contenta i afegiu-hi un bloc **pause (ms)** (esperar) de 1000 entre la paraula i la icona. Què canvia?

=== "M2. Contents i tristos"

    **Objectiu**: que cada botó faci una cosa diferent.

    1. De **Input**, arrossegau el bloc **on button A pressed** (en prémer el botó A).
    2. Posau-hi a dins un **show icon** amb una **cara contenta**.
    3. Repetiu-ho amb un altre bloc **on button A pressed**, però canviau la **A** per la **B** i triau una **cara trista**.
    4. Provau-ho al simulador clicant els botons A i B.
    5. Afegiu un tercer bloc d'esdeveniment amb **A+B** que faci **clear screen** (esborrar la pantalla).

    Fixau-vos: aquests blocs **no van dins on start**. Són **esdeveniments**: esperen que passi una cosa.

=== "M3. Un comptador"

    **Objectiu**: que la placa compti quantes vegades premeu A.

    1. A **Variables**, premeu **Make a Variable** (crear una variable) i anomenau-la **punts**.
    2. Dins **on start**, posau el bloc **set punts to 0** (posar punts a 0).
    3. Al bloc **on button A pressed**, posau **change punts by 1** (sumar 1 a punts) i, davall, **show number** (mostrar nombre) amb la variable **punts** dins el forat.
    4. Provau-ho: cada vegada que premeu A, el nombre puja.
    5. Feis que el botó **B** posi **punts** a 0 i mostri el 0.

    Aquest programa és la base de l'enquesta, del comptador de passes i de molts altres invents.

## P.3. Invents per triar

Cada parella tria un invent. Dues parelles de la mateixa classe **no poden fer el mateix invent**, excepte si el professorat ho permet perquè no n'hi ha prou. L'invent de l'exemple resolt ([P.5](#p5-exemple-resolt-vota-sense-nom)), **l'enquesta anònima**, no es pot triar.

| # | Invent | Per a què serveix | Blocs principals | Dificultat |
| --- | --- | --- | --- | --- |
| 1 | **Rellotge de descans** | Avisar quan fa una estona que estudiam davant la pantalla (unitat 5) | **on button A pressed**, **pause (ms)**, **show icon**, **show number** | ★ |
| 2 | **Qui comença?** | Triar a l'atzar qui comença un joc o qui surt a la pissarra, de manera justa | **on shake**, **pick random**, **show number** | ★ |
| 3 | **Pedra, paper, tisora** | Jugar a l'hora del pati sense haver de fer trampes | **on shake**, **pick random**, **if**, **show icon** | ★★ |
| 4 | **Comptador de passes** | Saber quantes passes feim a l'hora del pati | **on shake**, variable, **show number** | ★★ |
| 5 | **Termòmetre de l'aula** | Avisar si fa massa calor o massa fred a l'aula | **forever**, **temperature**, **if... else**, **show icon** | ★★ |
| 6 | **Mesurador de llum per estudiar** | Avisar si hi ha poca llum per llegir | **forever**, **light level**, **if... else**, **show icon** | ★★ |
| 7 | **Missatges per ràdio** | Enviar una icona d'una placa a una altra (per exemple, «necessit ajuda») | **radio set group**, **radio send number**, **on radio received** | ★★★ (dues plaques) |
| 8 | **Semàfor del soroll** | Avisar quan a l'aula hi ha massa renou | **forever**, **sound level**, **if... else**, **show icon** | ★★★ (només versió 2) |

!!! tip "Quin triar?"
    Si és la primera vegada que programau, començau per un invent d'**una estrella**. Quan funcioni, el podeu **ampliar**: per exemple, el rellotge de descans pot mostrar els minuts que falten i el «Qui comença?» pot dir el nombre amb so. Un invent senzill que funciona bé i està ben provat val més que un invent difícil que no funciona.

## P.4. La fitxa de l'invent

La fitxa és el pla de la parella. L'heu d'omplir a la sessió 3 i el professorat us ha de donar el **vistiplau** abans de programar. Copiau-la en un document compartit.

| Apartat | Què hi heu d'escriure |
| --- | --- |
| **1. Nom de l'invent** | Un nom curt i clar. |
| **2. Problema** | Quin problema petit de l'aula o de l'institut resol? Una o dues frases. |
| **3. Qui el farà servir** | Per exemple: «els companys de 4t a l'hora d'estudi». |
| **4. Entrades** | Què ha de fer la persona (prémer A, sacsejar...) i quins sensors fa servir. |
| **5. Sortides** | Què mostra o fa la placa (un nombre, una icona, un so...). |
| **6. Com funciona** | Les passes, en ordre, amb frases curtes: «Quan prems A, ... Després, ...». |
| **7. Dades** | Guarda alguna dada? Quina? Pot saber **qui** ha fet alguna cosa? (Ha de ser que **no**.) |
| **8. Repartiment** | Què fa cada membre a cada sessió. |

## P.5. Exemple resolt: «Vota sense nom»

Aquest és l'exemple d'una parella imaginària. Llegiu-lo a la sessió 3: el vostre invent tendrà les mateixes parts.

### La fitxa

| Apartat | Exemple |
| --- | --- |
| **1. Nom** | Vota sense nom. |
| **2. Problema** | Quan a classe votam aixecant la mà, molta gent vota el mateix que els amics o no s'atreveix a votar el que pensa. |
| **3. Qui el farà servir** | Tota la classe, per votar preguntes de sí o no (per exemple: «Voleu fer l'examen dijous?»). |
| **4. Entrades** | Botó **A** = sí. Botó **B** = no. Botons **A+B** alhora = veure els resultats (només el professorat o el delegat). |
| **5. Sortides** | Una icona de correcte (✔) o de creu (✘) durant mig segon, perquè la persona sàpiga que el vot ha entrat. Els resultats en nombres. |
| **6. Com funciona** | En encendre's, posa els vots a zero. Quan prems A, suma un vot al sí, mostra ✔ i esborra la pantalla. Quan prems B, el mateix amb el no i la ✘. Quan prems A i B alhora, mostra «SI», el nombre de sís, «NO» i el nombre de nos. |
| **7. Dades** | Només guarda **dos nombres**: quants sís i quants nos. **No guarda qui ha votat ni què ha votat cadascú.** Quan es reinicia la placa, els vots tornen a zero. |
| **8. Repartiment** | Programador: Joana. Provador: Miquel. Cada sessió es canvien els papers (noms inventats). |

### El programa

<figure markdown="span">
  ![Quatre grups de blocs. on start: set si to 0 i set no to 0. on button A pressed: change si by 1, show icon correcte, pause 500 i clear screen. on button B pressed: igual amb no i la icona de creu. on button A+B pressed: show string SI, show number si, show string NO, show number no i clear screen.](img/projecte-3t/blocs-exemple.svg){ width="720" }
  <figcaption>Els blocs de l'exemple resolt. Cada grup comença amb un bloc d'esdeveniment (en iniciar o en prémer un botó).</figcaption>
</figure>

Fixau-vos en tres decisions de la parella:

- **Per què esborra la pantalla després de votar?** Si la ✔ o la ✘ es quedàs encesa, la persona següent veuria què ha votat l'anterior. Esborrar la pantalla fa que el vot sigui **secret**.
- **Per què una icona i no el nombre de vots?** Si en votar es mostràs el total, tothom aniria veient com va la votació, i això pot fer canviar el vot. Els resultats només surten al final, amb A+B.
- **Per què els vots tornen a zero en reiniciar?** Perquè **set si to 0** és dins **on start**, que es fa cada vegada que la placa s'encén. Per això, abans d'apagar la placa, cal **apuntar els resultats**.

??? info "Per als curiosos: el mateix programa en Python"
    Si premeu el botó **Python** a la part de dalt de MakeCode, veureu el programa escrit en text. És un programa semblant a aquest (el que genera el vostre editor pot canviar una mica):

    ```python
    si = 0
    no = 0

    def on_button_pressed_a():
        global si
        si += 1
        basic.show_icon(IconNames.YES)
        basic.pause(500)
        basic.clear_screen()
    input.on_button_pressed(Button.A, on_button_pressed_a)

    def on_button_pressed_b():
        global no
        no += 1
        basic.show_icon(IconNames.NO)
        basic.pause(500)
        basic.clear_screen()
    input.on_button_pressed(Button.B, on_button_pressed_b)

    def on_button_pressed_ab():
        basic.show_string("SI")
        basic.show_number(si)
        basic.show_string("NO")
        basic.show_number(no)
        basic.clear_screen()
    input.on_button_pressed(Button.AB, on_button_pressed_ab)
    ```

    No l'heu de saber escriure: és només perquè vegeu que **els blocs i el text són el mateix programa**.

### La taula de proves

Una **prova** diu què feim, què **hauria** de passar i què **ha passat** de veritat. Aquesta és la taula de la parella:

| # | Què feim | Què hauria de passar | Què ha passat | Correcte? |
| --- | --- | --- | --- | --- |
| 1 | Encenem la placa i premem A+B sense votar | SI 0, NO 0 | SI 0, NO 0 | Sí |
| 2 | Premem A tres vegades i B dues, i després A+B | SI 3, NO 2 | SI 3, NO 2 | Sí |
| 3 | Premem A i miram la pantalla 2 segons després | Pantalla apagada | Pantalla apagada | Sí |
| 4 | Premem el botó de reinici i després A+B | SI 0, NO 0 | SI 0, NO 0 | Sí |
| 5 | Tres companys voten sense que els expliquem res | Saben votar | Dos no sabien quin botó era el sí | **No** |

La prova 5 va fallar: **el programa funcionava, però la gent no l'entenia**. La parella va fer una **millora**: una targeta de paper enganxada a la caixa, amb una ✔ al costat del botó A i una ✘ al costat del B. Després ho varen tornar a provar amb tres companys més i tots ho varen entendre.

!!! warning "Compte amb A+B"
    Per veure els resultats, els dos botons s'han de **prémer alhora**. Si es prem primer un i després l'altre, la placa ho pot entendre com un vot. Per això, a les instruccions, la parella hi va posar «premeu els dos botons **a la vegada**», i ho podeu comprovar amb una prova a la vostra placa.

### Les instruccions d'ús

> **Vota sense nom**
>
> 1. Prem **A** per votar **sí** (✔) o **B** per votar **no** (✘). Només una vegada!
> 2. Veuràs la icona un moment i després la pantalla s'apaga: el teu vot és secret.
> 3. Al final, el professorat prem **A i B a la vegada** per veure els resultats.

### Els resultats

Després de la votació, la parella va apuntar els resultats en un **full de càlcul** i en va fer un **gràfic de barres**, com a la [unitat 3](u3-edicio-creacio-continguts.md). Al full hi ha **només els totals** («Sí: 14, No: 9»), mai noms.

## P.6. La IA com a ajudant

En aquest projecte, la IA **no és obligatòria**. Si la feis servir, seguiu el **semàfor de la IA** del [projecte del 2n trimestre](projecte-2t-campanya-ia.md#el-semafor-de-la-ia) i feis servir només l'eina que indiqui el professorat.

| | Exemples en aquest projecte |
| --- | --- |
| **Verd** (podeu) | Demanar que us expliqui què fa un bloc · demanar idees per ampliar l'invent · descriure què fa el programa i què hauria de fer perquè us ajudi a trobar l'error · revisar l'ortografia de les instruccions |
| **Groc** (amb compte) | Demanar un programa sencer: la IA sovint dona blocs que **no existeixen** o codi que no funciona a MakeCode. Si en feis servir una part, l'heu de **provar**, l'heu de saber **explicar bloc per bloc** i l'heu d'apuntar al quadern |
| **Vermell** (mai) | Posar noms, fotos o dades de persones al prompt · fer un invent que guardi dades de qui l'utilitza · presentar com a vostre un programa que no entenen ni sabeu explicar |

Si feis servir la IA, escriviu al final una **declaració d'ús** de 2 o 3 línies, com al projecte del 2n trimestre. Per exemple: «Hem demanat a la IA que ens expliqui el bloc **pick random** (sessió 4) i idees per ampliar l'invent (sessió 7). El programa és nostre i l'hem provat amb la taula de proves.»

## P.7. Calendari de sessions

| Sessió | Fase | Què feis | Què ha d'estar fet en acabar |
| --- | --- | --- | --- |
| 1 | Conèixer | Presentació del projecte i parelles. Les parts de la placa (P.1). Minipràctica **M1** | M1 feta al simulador i a la placa |
| 2 | Conèixer | Minipràctiques **M2** i **M3**. Exercicis P.1-P.12 | M2 i M3 fetes |
| 3 | Pensar | Llegiu l'exemple resolt. Triau l'invent (P.3) i ompliu la fitxa (P.4) | Fitxa omplerta. **Vistiplau del professorat** |
| 4 | Programar | Primera versió del programa al simulador | Una part del programa funciona |
| 5 | Programar | Programa complet al simulador i a la placa. Desau l'enllaç (**Share**) | Primera versió completa |
| 6 | Provar | Escriviu la taula de proves (almenys **5 proves**) i feis-les. Corregiu els errors | Taula de proves feta |
| 7 | Provar | Prova amb **tres companys** que no coneixen l'invent. Una millora o una ampliació | Millora feta i provada |
| 8 | Presentar | Instruccions d'ús, fitxa final, quadern i declaració d'IA. Assaig de la demostració | Tot el lliurament acabat |
| 9 | Presentar | Demostracions i preguntes individuals | Projecte lliurat |

Si es perd alguna sessió, la sessió 8 es fa en mitja sessió i l'assaig es fa a casa o al final de la 7.

!!! info "Quadern del projecte"
    Al final de cada sessió, cada parella escriu **tres línies** al quadern: **què hem fet**, **què no funciona** i **què farem la sessió següent**. Serveix perquè el professorat vegi com avançau i perquè vosaltres no perdeu el fil.

## P.8. Exercicis de preparació

Feis-los a les sessions 1 a 3. Primer intentau-los; després mirau la solució. Els programes s'escriuen amb el nom dels blocs, un per línia; els blocs que van **a dins** d'un altre s'escriuen més a la dreta.

### A. La placa

!!! example "Exercici P.1 ★ Tria l'opció correcta"
    Quina d'aquestes parts **no** és a la cara de davant de la micro:bit, sinó a la de darrere?

    - a) La pantalla de 25 LED.
    - b) El botó A.
    - c) El botó de reinici.
    - d) El botó B.

??? success "Solució"
    **c)**. El botó de reinici és darrere, al costat del connector USB. Serveix per tornar a començar el programa.

!!! example "Exercici P.2 ★ Entrada o sortida?"
    Digues si cada part és una **entrada** (la placa rep informació) o una **sortida** (la placa fa una cosa):

    1. El botó A.
    2. La pantalla de LED.
    3. El sensor de temperatura.
    4. L'altaveu.
    5. L'acceleròmetre (moviment).
    6. El sensor de llum.

??? success "Solució"
    1. **Entrada**. 2. **Sortida**. 3. **Entrada**. 4. **Sortida**. 5. **Entrada**. 6. **Entrada**. Els sensors i els botons sempre són entrades: porten informació **cap a** la placa.

!!! example "Exercici P.3 ★ Vertader o fals"
    1. Sense placa no es pot provar cap programa.
    2. La micro:bit pot funcionar amb piles, sense ordinador.
    3. Quan treus les piles, el programa s'esborra de la placa.
    4. Quan reinicies la placa, les variables tornen a valer el que diu **on start**.
    5. Totes les micro:bit tenen altaveu.

??? success "Solució"
    1. **Fals**: el simulador de MakeCode fa el mateix que la placa. 2. **Vertader**: amb un portapiles. 3. **Fals**: el programa queda guardat a la placa i torna a començar quan li dones corrent. 4. **Vertader**: per això els vots de l'exemple tornen a zero. 5. **Fals**: només les de la versió 2.

!!! example "Exercici P.4 ★ Relaciona"
    Relaciona el que vols fer amb el bloc.

    | Vull... | Bloc |
    | --- | --- |
    | 1. Mostrar un nombre | a) **forever** |
    | 2. Esperar una estona | b) **on start** |
    | 3. Fer una cosa en prémer A | c) **show number** |
    | 4. Repetir una cosa sense parar | d) **pause (ms)** |
    | 5. Fer una cosa una vegada, en encendre la placa | e) **on shake** |
    | 6. Fer una cosa en sacsejar la placa | f) **on button A pressed** |

??? success "Solució"
    1-c · 2-d · 3-f · 4-a · 5-b · 6-e.

### B. Esdeveniments i ordre dels blocs

!!! example "Exercici P.5 ★ Què mostra?"
    ```text
    on start
        show icon (cor)
        show string "HOLA"
    ```
    Què veus a la pantalla quan encens la placa? I quan ha acabat?

??? success "Solució"
    Primer el **cor** i després la paraula **HOLA**, que passa lletra a lletra fins que surt per l'esquerra. Quan acaba, la pantalla queda apagada i **no torna a començar**: **on start** només es fa una vegada, en encendre la placa.

!!! example "Exercici P.6 ★★ on start o forever?"
    Compara aquests dos programes:

    ```text
    Programa 1                    Programa 2
    on start                      forever
        show icon (contenta)          show icon (contenta)
        show icon (trista)            show icon (trista)
    ```
    Què fa cadascun?

??? success "Solució"
    El **programa 1** mostra la cara contenta, després la trista i **s'atura**: es queda la trista. El **programa 2** va canviant de contenta a trista **sense parar**, perquè **forever** (per sempre) repeteix els blocs una vegada i una altra.

!!! example "Exercici P.7 ★★ Ordena els blocs"
    Volem un **rellotge de descans**: quan premem A, mostra un rellotge, espera 25 minuts i després mostra una cara contenta perquè sapiguem que toca descansar. Ordena aquests blocs:

    - **pause (ms)** 1500000
    - **on button A pressed**
    - **show icon** (cara contenta)
    - **show icon** (rellotge)

??? success "Solució"
    ```text
    on button A pressed
        show icon (rellotge)
        pause (ms) 1500000
        show icon (contenta)
    ```
    L'esdeveniment va primer i a fora; els altres tres van a dins i en aquest ordre. Si posàssim la cara contenta abans de la pausa, sortiria de seguida.

!!! example "Exercici P.8 ★★ Mil·lisegons"
    El bloc **pause (ms)** compta en **mil·lisegons**: 1000 ms = 1 segon. Quin nombre hi has d'escriure per esperar...

    1. 3 segons?
    2. mig segon?
    3. 5 minuts?
    4. 20 minuts?

??? success "Solució"
    1. **3000**. 2. **500**. 3. 5 × 60 = 300 segons → **300 000**. 4. 20 × 60 = 1200 segons → **1 200 000**. (El 1 500 000 de l'exercici anterior són 25 minuts.)

### C. Variables i comptadors

!!! example "Exercici P.9 ★ Segueix el programa"
    ```text
    on start
        set punts to 0
    on button A pressed
        change punts by 1
        show number punts
    ```
    Quins nombres surten si premem A **quatre** vegades?

??? success "Solució"
    **1, 2, 3 i 4**. Cada vegada que premem A, **punts** puja 1 i es mostra.

!!! example "Exercici P.10 ★★ Amb un botó per restar"
    Al programa anterior hi afegim:

    ```text
    on button B pressed
        change punts by -1
        show number punts
    ```
    Quins nombres surten si premem **A, A, B, A**?

??? success "Solució"
    **1, 2, 1, 2**. El B resta 1 (canviar per −1 vol dir restar).

!!! example "Exercici P.11 ★★ Troba l'error"
    En Pau vol comptar les vegades que prem A, però la placa **sempre mostra 1**. Aquest és el seu programa:

    ```text
    on button A pressed
        set comptador to 0
        change comptador by 1
        show number comptador
    ```
    Per què passa? Com ho arreglaries?

??? success "Solució"
    Cada vegada que prem A, primer **posa el comptador a 0** i després li suma 1: sempre dona 1. El bloc **set comptador to 0** s'ha de moure a **on start**, perquè només es faci una vegada, en encendre la placa.

!!! example "Exercici P.12 ★★ El reinici"
    A l'enquesta de l'exemple, hi ha 12 sís i 8 nos. Algú prem el botó de reinici. Què passa amb els vots? Què hauria d'haver fet la parella abans?

??? success "Solució"
    Els vots tornen a **0**, perquè **on start** es torna a fer i posa **si** i **no** a zero. La parella hauria d'haver **apuntat els resultats** (A+B) abans. Per això les instruccions diuen qui pot tocar la placa al final.

!!! example "Exercici P.13 ★★★ Escriu el comptador de passes"
    Escriu els blocs d'un **comptador de passes** que:

    - en encendre's, posi les passes a 0;
    - cada vegada que la placa es **sacseja**, sumi una passa (sense mostrar res, per no gastar temps);
    - en prémer **A**, mostri les passes;
    - en prémer **B**, posi les passes a 0 i mostri el 0.

??? success "Solució"
    ```text
    on start
        set passes to 0
    on shake
        change passes by 1
    on button A pressed
        show number passes
    on button B pressed
        set passes to 0
        show number passes
    ```
    Si el sacsejam 5 vegades i premem A, mostra **5**; si després premem B, mostra **0**; si el sacsejam una vegada més i premem A, mostra **1**. Compte: el sensor no és un podòmetre de veritat. Si caminau molt fort o molt fluix, pot comptar passes de més o de menys: comprovau-ho a la taula de proves (per exemple, fent 20 passes i mirant què marca).

### D. Condicions i sensors

!!! example "Exercici P.14 ★ Contenta o trista?"
    ```text
    forever
        if temperature (°C) > 27 then
            show icon (trista)
        else
            show icon (contenta)
    ```
    Quina cara surt si la placa marca **30 °C**? I **15 °C**? I **27 °C** exactament?

??? success "Solució"
    30 °C → **trista** (30 és més gran que 27). 15 °C → **contenta**. 27 °C → **contenta**: 27 **no és més gran** que 27. Si vols que a 27 també surti la trista, has de posar **≥** (més gran o igual) o canviar el 27 per un 26.

!!! example "Exercici P.15 ★★ El nombre de la llum"
    Una parella fa el **mesurador de llum** però no sap quin nombre posar a la condició **if light level < ___**. Què han de fer per saber-lo?

??? success "Solució"
    **Mesurar-ho a la seva aula**. Per exemple, fer un programa amb **forever** i **show number light level** (mostrar el nivell de llum), i apuntar el nombre que surt amb el llum encès, amb la persiana tancada i amb la placa tapada amb la mà. Llavors trien un nombre entre «prou llum» i «poca llum». El nombre canvia de lloc a lloc: **no s'endevina, es mesura**.

!!! example "Exercici P.16 ★★ Pedra, paper, tisora"
    ```text
    on shake
        set jugada to pick random 0 to 3
        if jugada = 1 then show icon (pedra: un quadrat petit)
        if jugada = 2 then show icon (paper: un quadrat gran)
        if jugada = 3 then show icon (tisora)
    ```
    De vegades, en sacsejar, **no surt res**. Per què? Com ho arreglaries?

??? success "Solució"
    El bloc **pick random 0 to 3** pot donar **0, 1, 2 o 3**. Quan surt el 0, cap condició es compleix i no es mostra res. S'arregla posant **pick random 1 to 3**. (A més, així cada jugada té la mateixa probabilitat: una de cada tres.)

!!! example "Exercici P.17 ★★★ El termòmetre que s'equivoca"
    El vostre termòmetre de micro:bit marca **26 °C**, però el termòmetre de paret de l'aula marca **23 °C**. Explicau per què pot passar i què podeu fer.

??? success "Solució"
    El sensor de la micro:bit és **dins el processador** i mesura la temperatura de la placa, que pot ser una mica més alta que la de l'aire (per exemple, si fa molta feina, si està al sol o si l'agafam amb la mà). Podem: 1) **apuntar la diferència** en diversos moments (aquí, 3 graus); 2) si la diferència és sempre semblant, **restar-la** al programa (mostrar **temperature − 3**); 3) **dir-ho a les instruccions**: «la temperatura és aproximada». No s'ha d'amagar: és part de les proves.

### E. Proves

!!! example "Exercici P.18 ★ Quina prova falta?"
    Aquesta és la taula de proves d'un comptador amb A (sumar) i B (posar a zero):

    | # | Què feim | Què hauria de passar |
    | --- | --- | --- |
    | 1 | Premem A dues vegades | Mostra 1 i 2 |
    | 2 | Premem A cinc vegades | Mostra de l'1 al 5 |

    Quina prova important falta?

??? success "Solució"
    Falta provar el **botó B**: per exemple, «Premem A tres vegades, després B i després A» → hauria de mostrar 1, 2, 3, **0** i **1**. Totes les entrades de l'invent han de sortir almenys a una prova. També convé provar el **reinici**.

!!! example "Exercici P.19 ★★ Proves per a «Qui comença?»"
    L'invent mostra un nombre a l'atzar de l'1 al 6 quan sacseges la placa. Escriu **tres proves** amb el que hauria de passar.

??? success "Solució"
    Per exemple:

    1. Sacsejar **20 vegades** i apuntar els nombres → tots han de ser de l'**1 al 6** (mai 0 ni 7).
    2. Sacsejar 20 vegades → han de sortir nombres **diferents**, no sempre el mateix.
    3. Tenir la placa **quieta** damunt la taula 10 segons → **no** ha de canviar el nombre.

    Amb 20 tirades no surt cada nombre el mateix nombre de vegades: és normal, perquè és a l'atzar.

!!! example "Exercici P.20 ★★ Els usuaris no l'entenen"
    A la prova amb tres companys, **cap** no sap que per començar el rellotge de descans s'ha de prémer A. El programa funciona bé. Què podeu canviar? Proposa dues millores.

??? success "Solució"
    Per exemple: 1) en encendre's, mostrar una **fletxa cap al botó A** o la lletra **A** a la pantalla (bloc **show arrow** o **show string "A"** dins **on start**); 2) posar una **etiqueta de paper** a la caixa o unes **instruccions d'ús** curtes al costat. Si el programa funciona però la gent no el sap fer servir, l'invent **encara no està acabat**.

### F. Dades i privacitat

!!! example "Exercici P.21 ★ El vot secret"
    A l'exemple resolt, per què es fa **clear screen** (esborrar la pantalla) mig segon després de votar?

??? success "Solució"
    Perquè la persona següent **no vegi què ha votat** l'anterior. Si la icona es quedàs encesa, el vot ja no seria secret.

!!! example "Exercici P.22 ★★ Ho podeu fer?"
    Digues **sí** o **no** i per què:

    1. Una enquesta on cada alumne vota amb un botó diferent segons el seu nom.
    2. Apuntar al full de càlcul el total de sís i de nos.
    3. Fer fotos dels companys mentre voten per posar-les a la presentació.
    4. Fer una enquesta sobre la salut d'un company concret.
    5. Penjar a la classe el resultat «Sí: 14, No: 9».

??? success "Solució"
    1. **No**: així se sabria **qui** ha votat què; ja no és anònima. 2. **Sí**: són totals, no identifiquen ningú. 3. **No**: són imatges de persones (menors) sense permís, i a més farien veure què vota cadascú. 4. **No**: és una dada molt personal d'una persona concreta. 5. **Sí**: és un resultat de grup, sense noms.

!!! example "Exercici P.23 ★★ Quines dades guarda?"
    Per a cada invent, digues si **guarda** alguna dada i si pot saber **qui** ha fet alguna cosa:

    1. Termòmetre de l'aula.
    2. Comptador de passes.
    3. Vota sense nom.
    4. Missatges per ràdio.

??? success "Solució"
    1. **No guarda res**: mesura i mostra; no sap qui hi ha a l'aula. 2. Guarda **un nombre** (les passes), no sap de qui són. 3. Guarda **dos nombres** (sís i nos), no qui ha votat. 4. No guarda els missatges, però qualsevol placa del **mateix grup de ràdio** els pot rebre: no s'hi han d'enviar coses privades. Cap d'aquests invents necessita **dades personals**.

### G. La IA

!!! example "Exercici P.24 ★ Verd, groc o vermell?"
    Classifica cada ús de la IA segons la taula del [P.6](#p6-la-ia-com-a-ajudant):

    1. Demanar que t'expliqui què fa el bloc **forever**.
    2. Demanar el programa sencer, copiar-lo i dir que l'heu fet vosaltres.
    3. Demanar idees per ampliar el termòmetre.
    4. Escriure al prompt el nom i el curs d'un company que no entén el programa.
    5. Explicar què fa el vostre programa i què hauria de fer, perquè us ajudi a trobar l'error.

??? success "Solució"
    1. **Verd**. 2. **Vermell**: és presentar com a vostra la feina de la IA. (Demanar un programa i provar-lo, entendre'l i declarar-lo seria **groc**.) 3. **Verd**. 4. **Vermell**: dades personals. 5. **Verd**.

!!! example "Exercici P.25 ★★ Un bloc que no existeix"
    La IA us diu: «Fes servir el bloc **show temperature** de la categoria **Basic**». El cercau i no el trobau. Què ha passat i què feis?

??? success "Solució"
    És probablement una **al·lucinació**: la IA s'ha inventat un bloc que **sona bé**. Per mostrar la temperatura es fa amb dos blocs: **show number** (de Basic) amb **temperature (°C)** (d'Input) a dins. Què feim: 1) cercar el bloc a les categories i al cercador de blocs de MakeCode; 2) si no hi és, no el feim servir i **ho apuntam al quadern**; 3) demanam a la IA que ens ho expliqui amb blocs que sí existeixen, o ho demanam al professorat.

!!! example "Exercici P.26 ★★★ Un bon prompt"
    Amb les cinc peces del [projecte del 2n trimestre](projecte-2t-campanya-ia.md#p5-com-escriure-un-bon-prompt) (rol, tasca, públic, format i to), escriu un prompt per demanar que t'expliquin el bloc **pause (ms)**.

??? success "Solució"
    Exemple: «Fes de professor de tecnologia. Explica'm què fa el bloc **pause (ms)** de MakeCode per a la micro:bit a un alumne de 15 anys que no ha programat mai, en tres frases curtes, en català i amb un exemple de la vida diària. No m'escriguis cap programa sencer.» Té **rol** (professor), **tasca** (explicar el bloc), **públic** (alumne de 15 anys que no ha programat), **format** (tres frases i un exemple) i **to i límits** (en català, sense programa sencer).

## P.9. La demostració (3 minuts)

Cada parella fa la demostració a la darrera sessió:

1. **El problema** i qui farà servir l'invent (30 segons).
2. **Demostració**: un company de la classe el fa servir seguint només les vostres instruccions (1 minut).
3. **Com funciona**: els blocs principals, mostrats a la pantalla (1 minut).
4. **Proves**: una prova que va fallar i què vàreu canviar (30 segons).

Després, el professorat fa **una pregunta a cada membre**. Per exemple: «Què passa si trec aquest bloc?», «Per què aquest bloc és dins **on start**?», «Què vol dir el 500 d'aquest **pause**?», «Quines dades guarda el vostre invent?».

## P.10. Llista de comprovació i avaluació

Feis servir aquesta llista a la sessió 8 i abans de lliurar.

- [ ] La **fitxa** té els vuit apartats omplerts.
- [ ] El programa **funciona** al simulador i a la placa (o al simulador, si no hi ha prou plaques).
- [ ] Hi ha l'**enllaç** de MakeCode (**Share**) o el fitxer `.hex`.
- [ ] La **taula de proves** té almenys **5 proves**, i totes les entrades (botons, sensors) hi surten.
- [ ] Hi ha una prova amb **tres companys** i, si alguna cosa va fallar, una **millora**.
- [ ] Les **instruccions d'ús** tenen tres frases i un dibuix o una icona.
- [ ] L'invent **no guarda dades personals** i no pot saber qui ha fet què.
- [ ] El **quadern** té una entrada per sessió.
- [ ] Si heu fet servir la IA, hi ha la **declaració d'ús**.
- [ ] Tots dos sabeu explicar **tots els blocs** del programa.

### Rúbrica (10 punts)

| Criteri | 0 punts | La meitat dels punts | Tots els punts |
| --- | --- | --- | --- |
| **Fitxa i idea** (2) | No hi ha fitxa o l'invent no resol cap problema | Fitxa incompleta o poc clara | Fitxa completa: problema, usuaris, entrades, sortides i funcionament clars |
| **Programa** (3) | No funciona | Funciona en part o només al cas més fàcil | Funciona bé en tots els casos de la taula de proves i els blocs estan ordenats |
| **Proves i millores** (2) | No hi ha proves | Menys de 5 proves, o sense prova amb usuaris | 5 proves o més amb resultats reals, prova amb tres companys i una millora feta |
| **Instruccions d'ús** (1) | No n'hi ha | N'hi ha, però costen d'entendre | Curtes, clares i un company les pot seguir sense ajuda |
| **Dades i ús responsable** (1) | L'invent guarda dades personals, o s'ha incomplert el «vermell» de la IA | Diu quines dades guarda, però no ho explica bé, o la declaració d'IA és massa general | Explica bé quines dades guarda (cap de personal) i, si s'ha fet servir la IA, la declaració és clara |
| **Demostració i resposta individual** (1) | No presenta o no sap respondre | Presenta, però la resposta individual és insegura | Demostració clara en 3 minuts i resposta individual correcta |

!!! warning "Incompliments greus"
    Un invent que guarda dades personals, o un programa que la parella no sap explicar perquè l'ha copiat (de la IA, d'internet o d'altres companys), fa que el criteri **Programa** valgui **0 punts** fins que es refaci i s'expliqui.

!!! tip "Si no hi ha prou plaques"
    Tot el projecte es pot fer al **simulador** de MakeCode. En aquest cas, la demostració es fa a la pantalla i el company que prova l'invent fa clic als botons del simulador. La rúbrica és la mateixa.

---

!!! quote "Fonts i llicència"
    Projecte d'elaboració pròpia per a aquesta web (enunciat, invents, fitxa, minipràctiques, exemple resolt, exercicis, calendari, il·lustracions SVG i rúbrica), com a aplicació de les unitats [1](u1-dispositius-digitals.md), [5](u5-seguretat-i-benestar.md) i [7](u7-ciutadania-digital-critica.md), que són adaptacions dels materials de [Lope González Vázquez](https://lopegonzalez.es/eso-y-bachillerato/) (CC BY-NC-SA 4.0). El semàfor de la IA i les cinc peces d'un prompt són del [projecte del 2n trimestre](projecte-2t-campanya-ia.md). Els noms dels blocs són els de l'editor [Microsoft MakeCode per a micro:bit](https://makecode.microbit.org/) en anglès; *micro:bit* és una marca de la Micro:bit Educational Foundation, que no participa en aquesta web. El dibuix de la placa és propi i simplificat. Els programes de l'exemple resolt i dels exercicis P.9-P.16 s'han comprovat executant-ne l'equivalent en Python amb una simulació dels blocs; els resultats de la taula de proves de l'exemple són els esperats segons el programa, i la prova amb usuaris és d'una parella imaginària, igual que els noms. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
