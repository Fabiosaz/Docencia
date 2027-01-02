# Unitat 2. Llenguatges de programació i entorns de desenvolupament

Ja sabem que, perquè un ordinador faci qualsevol tasca, necessita rebre instruccions precises. En aquesta unitat veurem en quins llenguatges s'escriuen aquestes instruccions, com les entén l'ordinador i quines eines utilitzam per programar. Ens centrarem en **Python**, el llenguatge que farem servir durant tot el curs.


!!! tip "Vídeo recomanat"
    Curs de Python de MoureDev: [context](https://youtu.be/Kp4Mvapo5kc?t=244), [lliçó 1, «Configuració»](https://youtu.be/Kp4Mvapo5kc?t=850) i [lliçó 2, «Hola món»](https://youtu.be/Kp4Mvapo5kc?t=1518). El vídeo és en castellà.

## 2.1. Què és un llenguatge de programació?

Un **llenguatge de programació** és un conjunt de regles i símbols que permet als programadors comunicar-se amb un ordinador.

Però per què el necessitam, si tots som capaços de fer servir un ordinador? Doncs perquè sempre ho feim a través d'un programa, una aplicació que ens permet interactuar amb la pantalla, el sistema operatiu, la impressora, la càmera… Els llenguatges de programació són l'idioma en què s'escriuen aquests programes i aplicacions.

Hi ha molts de llenguatges de programació. Per entendre per què, pensa en els idiomes: podem escriure, llegir i fer servir qualsevol idioma per a qualsevol cosa, però alguns tenen avantatges en contextos concrets. Per exemple, la ciència es publica majoritàriament en anglès, i si et dediques a l'arqueologia egípcia, conèixer els jeroglífics és imprescindible. Amb els llenguatges de programació passa el mateix: amb la majoria podem escriure pràcticament qualsevol programa, però alguns són més adequats, o s'han dissenyat expressament, per a un tipus concret de problemes.

## 2.2. Tipus de llenguatges de programació

Les instruccions per a un ordinador es poden escriure de maneres diferents: unes més properes al llenguatge que entén la màquina i unes altres més properes al llenguatge humà. Ho podem imaginar com una escala: **com més amunt pujam, més fàcil ens resulta entendre i escriure el codi; com més avall, més directament es comunica el codi amb el maquinari**.

### 2.2.1. Llenguatges de baix nivell

Són els més propers a la màquina i permeten un control directe del maquinari.

- **Llenguatge màquina**: és el nivell més bàsic, format per instruccions binàries (combinacions de 0 i 1) que el processador executa directament. Per exemple, una instrucció com `10110000 01100001` podia voler dir una cosa tan senzilla com «mou el valor 97 al registre A». Era un llenguatge molt ràpid per a l'ordinador, però molt difícil per a les persones.
- **Llenguatge assemblador**: és una representació simbòlica del llenguatge màquina que utilitza abreviatures anomenades mnemotècnics (per exemple, `MOV`, `ADD` o `JMP`) en lloc de codis binaris. És una mica més comprensible, però depèn molt del tipus de processador: el programador s'ha de preocupar de registres, adreces de memòria i salts entre instruccions.

Podem dir que **aquests llenguatges són al nivell de l'ordinador, no de la persona**.

### 2.2.2. Llenguatges de nivell mitjà

Amb el temps van aparèixer llenguatges com **C**, que combinaven la potència del baix nivell amb una sintaxi més propera al raonament humà. Encara calia saber com funcionava l'ordinador, però ja permetien escriure programes molt més complexos de manera estructurada. Són una mena de pont entre la màquina i el programador.

```c title="Programa en C que suma nombres fins que se n'introdueix un de negatiu"
#include <stdio.h>
int main() {
    int num = 0, suma = 0;
    do {
        suma = suma + num;
        printf("Dona'm un nombre: ");
        scanf("%d", &num);
    } while (num >= 0);
    printf("La suma és: %d", suma);
    return 0;
}
```

### 2.2.3. Llenguatges d'alt nivell

Els **llenguatges d'alt nivell** estan dissenyats perquè els programadors puguin expressar les idees d'una manera més natural, sense preocupar-se de com executa l'ordinador cada passa internament. Python, Java o C++ en són exemples. Són els més utilitzats avui perquè són més fàcils d'aprendre, més portables i molt més productius.

Mira el mateix programa d'abans escrit en Python:

```python title="El mateix programa en Python"
suma = 0
num = 0
while num >= 0:
    suma = suma + num
    num = int(input("Dona'm un nombre: "))
print("La suma és:", suma)
```

Dins dels llenguatges d'alt nivell en podem distingir dos grans grups:

- **Imperatius**: descriuen **com** s'ha de fer una tasca, amb instruccions seqüencials. Exemples: C, Pascal, Python.
- **Declaratius**: descriuen **què** es vol aconseguir, sense especificar com s'ha de fer. Exemples: SQL, HTML.

### 2.2.4. Llenguatges d'script i de propòsit específic

- Els **llenguatges d'script** s'utilitzen principalment per automatitzar tasques i per al desenvolupament web, i destaquen per la seva senzillesa i flexibilitat. Exemples: JavaScript i PHP.
- Els **llenguatges de propòsit específic** estan dissenyats per resoldre problemes d'un àmbit concret, com R per a l'estadística o MATLAB per a les matemàtiques i l'enginyeria.

## 2.3. Compiladors i intèrprets

Escrivim el codi en llenguatges d'alt nivell, però els ordinadors només entenen el llenguatge màquina. Aleshores, com és possible que entenguin una instrucció com `print("Hola")`?

La resposta són els **compiladors** i els **intèrprets**, programes que fan de traductors entre el nostre codi i el processador.

- Un **compilador** tradueix **tot el programa** a llenguatge màquina **abans d'executar-lo**. El resultat és un arxiu executable (per exemple, un `.exe`). Llenguatges com C o C++ funcionen així.
- Un **intèrpret** tradueix i executa el codi **línia a línia**. Això permet provar el programa ràpidament, encara que l'execució pot ser una mica més lenta. **Python** funciona d'aquesta manera.
- **Java** combina totes dues idees: el compilador tradueix primer el programa a un llenguatge intermedi anomenat *bytecode*, que no depèn del sistema operatiu, i després la **Màquina Virtual de Java** (JVM) l'executa fent d'intèrpret. Per això un mateix programa Java pot funcionar a Windows, macOS o Linux sense canvis: és **multiplataforma**.

```mermaid
flowchart LR
    subgraph C["Llenguatge compilat (C, C++)"]
        direction LR
        c1["Codi font"] --> c2["Compilador:<br>tradueix tot el programa"] --> c3["Executable"] --> c4["El processador<br>l'executa"]
    end
    subgraph I["Llenguatge interpretat (Python)"]
        direction LR
        i1["Codi font"] --> i2["Intèrpret:<br>tradueix una línia"] --> i3["El processador<br>l'executa"]
        i3 -- "línia següent" --> i2
    end
```

| | Compilat | Interpretat |
| --- | --- | --- |
| Quan es tradueix | Tot el programa, abans d'executar-lo | Línia a línia, mentre s'executa |
| Resultat | Un arxiu executable | No genera executable; cal l'intèrpret |
| Velocitat d'execució | Més ràpida | Sol ser més lenta |
| Detecció d'errors | Abans d'executar, en compilar | Quan s'arriba a la línia amb l'error |
| Exemples | C, C++ | Python, JavaScript |

!!! info "Un matís"
    Internament, Python també tradueix el codi a un *bytecode* abans d'executar-lo, però aquest procés és automàtic i invisible per a nosaltres. Per això, a efectes pràctics, el consideram un llenguatge interpretat.

!!! example "Exercici 2.1. Compilat o interpretat?"
    Cerca informació sobre aquests llenguatges i classifica'ls en una taula segons si són de baix nivell, de nivell mitjà o d'alt nivell, i segons si normalment es compilen o s'interpreten: C, Python, JavaScript, assemblador, C++, PHP, Java.

    ??? success "Solució orientativa"
        | Llenguatge | Nivell | Com s'executa normalment |
        | --- | --- | --- |
        | Assemblador | Baix | Un assemblador el tradueix directament a codi màquina |
        | C | Mitjà | Compilat |
        | C++ | Mitjà-alt | Compilat |
        | Java | Alt | Es compila a *bytecode*, que interpreta (i optimitza) la màquina virtual de Java |
        | Python | Alt | Interpretat (internament, passa per *bytecode*) |
        | JavaScript | Alt | Interpretat pel navegador (els navegadors actuals el compilen mentre l'executen) |
        | PHP | Alt | Interpretat al servidor |

        Com veus, la frontera entre compilat i interpretat no sempre és neta: molts de llenguatges moderns combinen les dues estratègies.

## 2.4. Per què Python?

Python és un llenguatge d'alt nivell i un dels més fàcils d'aprendre. Té una sintaxi molt clara i concisa, que elimina molts de detalls difícils de recordar i en fa l'aprenentatge més àgil.

Un altre avantatge és la seva enorme **biblioteca estàndard** (les eines que ofereix per defecte), que es pot ampliar amb una de les col·leccions de biblioteques més grans del món, creades i mantingudes per una gran comunitat de programadors.

El va desenvolupar Guido van Rossum i se'n va publicar la primera versió el 1991. S'ha fet popular per la seva senzillesa i versatilitat, i és ideal tant per a principiants com per a programadors experimentats.

![Guido van Rossum, creador de Python](img/u2/guido-van-rossum.jpg){ width="360" }

Aquestes són les principals aplicacions de Python:

- **Desenvolupament web**, amb *frameworks* com Django i Flask.
- **Ciència de dades**, amb biblioteques molt potents com pandas, NumPy i SciPy.
- **Intel·ligència artificial**, amb eines com TensorFlow i scikit-learn.
- **Automatització** de tasques en sistemes operatius i aplicacions.
- **Desenvolupament de programari** d'escriptori.

**Python no és només una eina per programar, sinó una plataforma per innovar i resoldre problemes en molts d'àmbits.**

## 2.5. Entorns de desenvolupament integrat (IDE)

Per escriure, provar i corregir programes de manera eficient, necessitam un lloc on fer-ho: un **entorn de desenvolupament integrat** o **IDE** (de l'anglès *Integrated Development Environment*).

Un IDE és el taller del programador. Igual que un mecànic necessita eines, un programador necessita un entorn que li faciliti la feina. Un IDE sol incloure:

- **Editor de codi**: on escrivim el programa. Sol acolorir les paraules clau, completar automàticament el codi i sagnar-lo, cosa que el fa més llegible.
- **Compilador o intèrpret integrat**: tradueix el codi al llenguatge que entén l'ordinador.
- **Depurador** (*debugger*): permet executar el programa pas a pas, veure el valor de les variables i trobar errors sense haver d'anar a les palpentes.
- **Gestor d'arxius**: manté organitzats tots els fitxers d'un mateix programa.
- **Consola de sortida**: mostra els resultats, els missatges o els errors que genera el programa.

És com un quadern intel·ligent per programar: no només hi escrivim, sinó que també ens corregeix, ens suggereix millores i ens ajuda a entendre on ens hem equivocat.

Alguns dels IDE més habituals per a Python són:

| IDE | Per a qui és | Observacions |
| --- | --- | --- |
| [Visual Studio Code](https://code.visualstudio.com/) | Qualsevol nivell | Editor gratuït molt popular i ampliable amb extensions per a molts de llenguatges. **És el que farem servir a classe.** |
| [Thonny](https://thonny.org/) | Principiants | Molt senzill; els instal·ladors de Windows i macOS ja inclouen Python. Una bona alternativa per començar a casa. |
| [PyCharm](https://www.jetbrains.com/pycharm/) | Professionals | Un dels entorns més utilitzats professionalment per programar en Python. |
| [Google Colab](https://colab.research.google.com/) | Qualsevol, des del navegador | No cal instal·lar res; funciona amb un compte de Google. Molt utilitzat en ciència de dades. |

!!! tip "Preparar l'entorn a casa"
    Per programar en Python amb Visual Studio Code necessites dues coses: Python i el mateix VS Code.

    1. **Instal·la Python** des de [python.org](https://www.python.org/downloads/). A Windows, a la primera pantalla de l'instal·lador, marca la casella **Add python.exe to PATH** abans de prémer *Install Now*.
    2. **Instal·la Visual Studio Code** des de [code.visualstudio.com](https://code.visualstudio.com/).
    3. Obre VS Code, ves a la secció d'**extensions** (la icona dels quatre quadrats de la barra lateral), cerca **Python** i instal·la l'extensió de Microsoft. Juntament amb ella s'instal·len les eines per completar codi i depurar.
    4. Crea un arxiu nou, desa'l amb l'extensió `.py` (per exemple, `hola.py`), escriu-hi `print("Hola, món!")` i prem el botó ▷ (**Run Python File**) de la part superior dreta. Si al terminal de la part inferior apareix `Hola, món!`, ja tens l'entorn a punt.

    Si VS Code no troba Python, prem ++ctrl+shift+p++, escriu **Python: Select Interpreter** i tria la versió que has instal·lat.

## 2.6. Estructura d'un programa en Python

L'estructura d'un programa en Python es caracteritza per la seva senzillesa, que en fa el codi més fàcil de llegir i de mantenir. Vegem-ne els components principals. No cal que te n'aprenguis ara la sintaxi, perquè la veurem amb detall més endavant, però és bo que et comenci a sonar.

### Importació de mòduls

Python inclou moltíssimes funcions, però encara les podem ampliar amb biblioteques (**mòduls**) que ofereixen eines addicionals. Importar mòduls permet reutilitzar codi fet per altres. Les importacions se solen posar al principi del programa.

```python
import math
import sys
from datetime import datetime
```

Aquests tres mòduls ofereixen eines per fer càlculs matemàtics, interactuar amb el sistema operatiu i treballar amb dates i hores, respectivament.

### Definició de funcions i classes

Les **funcions** agrupen blocs de codi reutilitzables i les **classes** permeten la programació orientada a objectes (que veurem a 2n de batxillerat).

```python
def calcular_area_cercle(radi):
    return math.pi * radi ** 2

class Persona:
    def __init__(self, nom, edat):
        self.nom = nom
        self.edat = edat
```

Aquí hem definit una funció que calcula l'àrea d'un cercle i una classe per representar persones.

### Comentaris

Els **comentaris** són fonamentals per entendre i mantenir el codi. Encara que són dins del programa, no s'executen: només serveixen perquè els programadors es deixin missatges sobre com funciona el codi.

Python utilitza el símbol `#` per als comentaris d'una línia i les cometes triples (`"""` o `'''`) per als textos de diverses línies.

```python
# Aquest és un comentari d'una sola línia

"""
Aquest és un text de diverses línies.
Es fa servir per descriure funcions, classes o mòduls.
També s'utilitza per explicar per què el programador
ha pres una decisió de disseny concreta i no una altra.
"""
```

### Sagnat

Python utilitza el **sagnat** (els espais a l'inici de la línia) per definir blocs de codi, i això és molt important: **cada nivell de sagnat (normalment, quatre espais) indica un bloc nou**. Un sagnat incorrecte provoca errors o fa que el programa faci una altra cosa.

```python
def saludar(nom):
    if nom:
        print(f"Hola, {nom}!")
    else:
        print("Hola, món!")
```

### Un exemple complet

```python
import math

def calcular_area_cercle(radi):
    """Calcula l'àrea d'un cercle a partir del radi."""
    return math.pi * radi ** 2

class Persona:
    """Representa una persona amb un nom i una edat."""
    def __init__(self, nom, edat):
        self.nom = nom
        self.edat = edat

def main():
    """Funció principal del programa."""
    radi = float(input("Introdueix el radi del cercle: "))
    area = calcular_area_cercle(radi)
    print(f"L'àrea del cercle és: {area}")

    persona = Persona("Joana", 30)
    print(f"Nom: {persona.nom}, edat: {persona.edat}")

if __name__ == "__main__":
    main()
```

La darrera línia, `if __name__ == "__main__":`, indica que la funció `main()` s'ha d'executar quan executam directament aquest arxiu. De moment, basta que sàpigues que és una manera habitual de marcar on comença el programa.

!!! example "Exercici 2.2. El meu primer programa"
    1. Prepara l'entorn (Python i VS Code amb l'extensió de Python) i executa el programa `print("Hola, món!")`.
    2. Copia l'exemple complet d'aquesta unitat, executa'l i prova-lo amb diferents valors del radi.
    3. Canvia el nom i l'edat de la persona per les teves dades i torna'l a executar.
    4. Esborra els quatre espais d'una línia del cos d'una funció i torna a executar el programa. Quin missatge d'error apareix? Què vol dir?

    ??? success "Resposta a l'apartat 4"
        Apareix un error `IndentationError`: Python esperava un bloc sagnat després de la línia que acaba amb dos punts i no l'ha trobat. En Python, el sagnat forma part de la sintaxi: no és només una qüestió d'estètica.

## 2.7. Exercicis de repàs

Més exercicis per repassar els conceptes de la unitat. Quan els acabis, tens [28 exercicis més al banc de la unitat 2](u2-exercicis.md), amb molts de programes amb errors per aprendre a llegir els missatges de Python.

!!! example "Repàs 2.1. Vertader o fals?"
    Indica si cada afirmació és vertadera o falsa, i corregeix les falses.

    1. El llenguatge màquina està format per zeros i uns.
    2. Els llenguatges d'alt nivell són més difícils d'aprendre que els de baix nivell.
    3. Un programa escrit en assemblador funciona igual en qualsevol processador.
    4. Un compilador tradueix tot el programa abans d'executar-lo.
    5. Python és un llenguatge compilat que genera un arxiu `.exe`.
    6. Un mateix programa en Java pot funcionar a Windows, macOS i Linux sense canvis.
    7. SQL i HTML són llenguatges declaratius.
    8. En un llenguatge interpretat, un error de la línia 50 es detecta abans d'executar la línia 1.

    ??? success "Solució"
        1. Vertader.
        2. Fals: són més fàcils, perquè s'assemblen més al llenguatge humà.
        3. Fals: l'assemblador depèn del tipus de processador.
        4. Vertader.
        5. Fals: Python és interpretat i no genera cap executable; cal tenir l'intèrpret instal·lat.
        6. Vertader: es compila a *bytecode*, que executa la Màquina Virtual de Java de cada sistema.
        7. Vertader: descriuen **què** es vol, no **com** s'ha de fer.
        8. Fals per als errors d'execució: l'intèrpret executa línia a línia i l'error apareix quan s'arriba a la línia 50. Però Python té un matís (vegeu la nota «Un matís» de l'apartat 2.3): si l'error és **de sintaxi**, el detecta en traduir el fitxer a *bytecode* i no executa cap línia. Ho pots provar a l'[exercici B2.5 del banc](u2-exercicis.md#b22-compiladors-interprets-i-el-cas-de-python).

!!! example "Repàs 2.2. Ordena'ls per nivell"
    Ordena aquests llenguatges del més proper a la màquina al més proper a les persones: Python, llenguatge màquina, C, assemblador.

    ??? success "Solució"
        Llenguatge màquina → assemblador → C → Python. Els dos primers són de baix nivell; C és de nivell mitjà i Python, d'alt nivell.

!!! example "Repàs 2.3. Quin llenguatge triaries?"
    Relaciona cada necessitat amb el tipus de llenguatge més adequat: de baix nivell, d'alt nivell de propòsit general, declaratiu, d'script o de propòsit específic.

    1. Consultar les dades d'una base de dades.
    2. Fer una anàlisi estadística amb R.
    3. Programar el controlador d'un dispositiu aprofitant al màxim el maquinari.
    4. Afegir interactivitat a una pàgina web amb JavaScript.
    5. Aprendre a programar i fer aplicacions de tot tipus.

    ??? success "Solució"
        1: declaratiu (SQL). 2: de propòsit específic. 3: de baix nivell (o de nivell mitjà, com C). 4: d'script. 5: d'alt nivell de propòsit general, com Python.

!!! example "Repàs 2.4. Compilador o intèrpret?"
    Digues si cada característica correspon a un llenguatge compilat o a un d'interpretat.

    1. Per executar el programa en un altre ordinador, hi ha d'haver instal·lat el traductor.
    2. Els errors de sintaxi es detecten tots abans d'executar res.
    3. L'execució sol ser més ràpida.
    4. Es pot provar un canvi immediatament, sense cap passa intermèdia.
    5. El resultat de la traducció és un arxiu executable.

    ??? success "Solució"
        1: interpretat. 2: compilat. 3: compilat. 4: interpretat. 5: compilat.

!!! example "Repàs 2.5. Les parts d'un IDE"
    Quina part d'un IDE (editor de codi, intèrpret, depurador, gestor d'arxius o consola de sortida) fas servir en cada situació?

    1. Vols executar el programa línia a línia per veure quan canvia una variable.
    2. Veus el resultat d'un `print()`.
    3. Escrius el codi i les paraules clau surten de colors.
    4. Obres un altre fitxer del mateix projecte.
    5. Prems el botó ▷ i el programa s'executa.

    ??? success "Solució"
        1: depurador. 2: consola de sortida. 3: editor de codi. 4: gestor d'arxius. 5: intèrpret.

!!! example "Repàs 2.6. Per què Python?"
    Escriu tres raons per les quals Python és un bon llenguatge per aprendre a programar i tres àmbits professionals en què es fa servir.

    ??? success "Solució"
        Resposta oberta. Raons possibles: és d'alt nivell i la seva sintaxi és senzilla i llegible; és interpretat, i per tant es poden provar els canvis de seguida; és gratuït i funciona en tots els sistemes; té moltíssimes biblioteques. Àmbits: desenvolupament web, ciència de dades, intel·ligència artificial, automatització de tasques i programari d'escriptori.

!!! example "Repàs 2.7. Identifica les parts"
    En aquest programa, indica quines línies són una importació, un comentari, la definició d'una funció i un bloc sagnat.

    ```python
    import math                                   # línia 1

    # Calcula la hipotenusa d'un triangle         # línia 3
    def hipotenusa(a, b):                         # línia 4
        return math.sqrt(a ** 2 + b ** 2)         # línia 5

    print(hipotenusa(3, 4))                       # línia 7
    ```

    Què mostra el programa?

    ??? success "Solució"
        Línia 1: importació del mòdul `math`. Línia 3: comentari (també ho són els textos `# línia …`). Línia 4: definició de la funció `hipotenusa`. Línia 5: bloc sagnat, que és el cos de la funció. El programa mostra `5.0`.

!!! example "Repàs 2.8. Comentaris"
    Què mostra aquest programa? Quines línies no s'executen?

    ```python
    # print("Primera")
    print("Segona")   # print("Tercera")
    # Mostram la darrera
    print("Quarta")
    ```

    ??? success "Solució"
        Mostra `Segona` i `Quarta`. Tot el que hi ha després d'un `#` és un comentari i Python l'ignora, encara que sembli codi. Posar un `#` davant una línia és una manera habitual de desactivar-la temporalment.

!!! example "Repàs 2.9. Errors de sagnat"
    Un d'aquests dos programes dona un error `IndentationError`. Quin, i per què?

    ```python
    # Programa A
    print("Hola")
        print("Adeu")

    # Programa B
    print("Hola")
    print("Adeu")
    ```

    ??? success "Solució"
        El programa A: la segona línia està sagnada sense que la línia anterior obri cap bloc. En Python, el sagnat no és decoratiu: només se sagna el contingut d'un bloc, després d'una línia que acaba amb dos punts.

!!! example "Repàs 2.10. El primer programa propi"
    Escriu un programa que mostri tres línies: el teu nom, el teu curs i la matèria que més t'agrada. Afegeix-hi, al principi, un comentari amb el teu nom i la data. Executa'l a VS Code.

    ??? success "Solució"
        ```python
        # Autora: Aina Ferrer
        # Data: 16 de novembre de 2026

        print("Nom: Aina Ferrer")
        print("Curs: 1r de Batxillerat")
        print("Matèria preferida: Programació i Tractament de Dades")
        ```

        Les dades són un exemple: hi has de posar les teves.

---

!!! quote "Font"
    Unitat elaborada a partir de materials de Lope González Vázquez ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca)): [«Tema 11. Fundamentos de programación»](https://lopegonzalez.es/eso-y-bachillerato/tic-i-1o-bachillerato/tema-11-fundamentos-de-programacion/) (TIC I), [«Tema 2. Introducción a la programación»](https://lopegonzalez.es/eso-y-bachillerato/programacion-y-computacion-2o-bachillerato/tema-2-introduccion-a-la-programacion/) i [«Tema 1. Ingeniería del software»](https://lopegonzalez.es/eso-y-bachillerato/programacion-y-computacion-2o-bachillerato/tema-1-ingenieria-del-software/) (Programación y computación). Canvis: traducció al català, adaptació al currículum de Programació i Tractament de Dades I de les Illes Balears, combinació de les fonts, exemples de Java passats a Python i canvi de l'entorn de treball (PyCharm) per Visual Studio Code. Són propis la taula comparativa entre llenguatges compilats i interpretats, la nota sobre el *bytecode* de Python, les instruccions d'instal·lació de l'entorn i els exercicis 2.1 i 2.2.
