# Unitat 1. De Python a Java (I): primers passos, variables, operadors i cadenes

A PTD I vas aprendre a programar amb Python. Aquest trimestre fem el salt a **Java**, un dels llenguatges més utilitzats a les empreses, a les aplicacions Android i a la universitat. Les idees que ja domines (variables, condicionals, bucles, llistes, funcions) són les mateixes; el que canvia és la manera d'escriure-les. Per això en aquesta unitat treballarem sovint amb les dues versions, Python i Java, una al costat de l'altra.

| Fitxa de la unitat (part I) | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | PTD I, unitats 3 a 6 (variables, condicionals, bucles i cadenes en Python) |
| **Vídeo** | [Curs «Java y POO» de MoureDev](https://youtu.be/JOAqpdM36wI), lliçons 1 a 34 (unes 2 hores i 40 minuts) |
| **Durada orientativa** | 7-9 sessions (unes 14-18 tota la unitat) |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 1.2: programar aplicacions emprant els principis de programació i adaptant els algorismes a un llenguatge de programació específic |

!!! tip "Com fer servir el vídeo i aquesta pàgina"
    Mira cada bloc de lliçons del vídeo i després fes els exercicis de l'apartat corresponent d'aquesta pàgina. El vídeo explica Java des de zero; aquí ens fixam sobretot en **què canvia respecte de Python**, que és on es cometen més errors. Els exercicis són propis i les seves solucions s'han compilat i executat amb Java 21.

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI?start=307" title="Curs «Java y POO» de MoureDev" loading="lazy" allowfullscreen></iframe>
</div>

El curs complet de Java es fa durant el primer trimestre de PTD II:

| Unitat | Lliçons del vídeo |
| --- | --- |
| 1. De Python a Java, part I (aquesta pàgina) | 1 a 34 |
| 1. De Python a Java, [part II: condicionals, col·leccions i bucles](u1-java-control.md) | 35 a 50 |
| 2. [Funcions, recursivitat i llibreries](u2-funcions-recursivitat.md) | 51 a 55 |
| 3. [Programació orientada a objectes I](u3-poo-classes.md) | 56 a 60 |
| 4. [Programació orientada a objectes II](u4-poo-herencia.md) i [excepcions](u4-poo-excepcions.md) | 61 a 73 |

Les lliçons 74 i 75 («Extras») es reparteixen on fan falta: la lectura de teclat amb `Scanner` és a l'apartat 1.6 d'aquesta pàgina, i les variables `static` i les constants, a la unitat 3.

## 1.1. Què és Java

> **Vídeo:** [lliçó 1, «Introducción»](https://youtu.be/JOAqpdM36wI?t=307) · [lliçó 2, «Contexto»](https://youtu.be/JOAqpdM36wI?t=422) · [lliçó 3, «Historia»](https://youtu.be/JOAqpdM36wI?t=823) · [lliçó 4, «Java Virtual Machine (JVM)»](https://youtu.be/JOAqpdM36wI?t=1139) · [lliçó 5, «Características del lenguaje»](https://youtu.be/JOAqpdM36wI?t=1325) · [lliçó 6, «Usos del lenguaje»](https://youtu.be/JOAqpdM36wI?t=1621) · [lliçó 7, «Versiones de Java»](https://youtu.be/JOAqpdM36wI?t=1963)

Java va néixer a mitjan anys noranta a l'empresa Sun Microsystems, amb James Gosling com a principal dissenyador; avui el manté Oracle juntament amb la comunitat OpenJDK. La seva idea central es resumeix en el lema *write once, run anywhere* («escriu-ho una vegada i executa-ho a qualsevol lloc»).

### 1.1.1. Compilar i executar: el paper de la JVM

A Python, l'intèrpret llegeix el teu fitxer `.py` i l'executa directament. A Java hi ha un pas previ:

1. El **compilador** (`javac`) llegeix el codi font (`Hola.java`), comprova que sigui correcte i el tradueix a **bytecode** (`Hola.class`), un codi intermedi que no és de cap processador concret.
2. La **màquina virtual de Java** (JVM, *Java Virtual Machine*) executa aquest bytecode. N'hi ha una per a cada sistema operatiu; per això el mateix `.class` funciona a Windows, macOS o Linux.

```mermaid
flowchart LR
    A["Hola.java<br/>codi font"] -->|javac compila| B["Hola.class<br/>bytecode"]
    B --> C["JVM de Windows"]
    B --> D["JVM de macOS"]
    B --> E["JVM de Linux"]
```

La compilació té un avantatge molt pràctic: molts errors es detecten **abans** d'executar el programa. Si a Python escrius malament el nom d'una variable dins una branca d'un `if` que no s'executa mai, no te n'adones; a Java, el compilador t'avisa i no et deixa continuar.

### 1.1.2. Diferències principals amb Python

| | Python | Java |
| --- | --- | --- |
| Execució | Interpretat | Compilat a bytecode i executat per la JVM |
| Tipus de les variables | Dinàmic: la variable pot canviar de tipus | Estàtic: el tipus es declara i no canvia |
| Blocs de codi | Sagnat (indentació) | Claus `{ }`; el sagnat només és per llegir-ho millor |
| Final d'instrucció | Salt de línia | Punt i coma `;` |
| Estructura mínima | Una línia: `print("Hola")` | Una classe amb un mètode `main` |
| Noms | `snake_case`: `nota_final` | `camelCase`: `notaFinal` |

### 1.1.3. Versions

Java publica una versió nova cada sis mesos, però les empreses i els centres fan servir les versions **LTS** (*Long Term Support*, suport de llarga durada), que reben actualitzacions durant anys. Les LTS més recents són Java 17 (2021), Java 21 (2023) i Java 25 (2025). Per a aquest curs serveix qualsevol versió a partir de la 17; el vídeo fa servir Java 21 o posterior.

## 1.2. Preparar l'entorn

> **Vídeo:** [lliçó 8, «Instalación»](https://youtu.be/JOAqpdM36wI?t=2562) · [lliçó 9, «Editores de código»](https://youtu.be/JOAqpdM36wI?t=3062) · [lliçó 10, «IDE IntelliJ Idea»](https://youtu.be/JOAqpdM36wI?t=3580) · [lliçó 11, «Documentación oficial»](https://youtu.be/JOAqpdM36wI?t=3892)

Necessites dues coses:

- El **JDK** (*Java Development Kit*), que inclou el compilador i la JVM. Una opció lliure i gratuïta és [Eclipse Temurin](https://adoptium.net/), d'Adoptium: tria la versió LTS més recent per al teu sistema.
- Un **editor**. A classe farem servir **Visual Studio Code**, el mateix de PTD I, amb l'extensió [Extension Pack for Java](https://code.visualstudio.com/docs/languages/java). El vídeo fa servir IntelliJ IDEA Community, que també és gratuït; els programes són els mateixos.

Per comprovar que el JDK està ben instal·lat, obre un terminal i escriu:

```bash
java -version
javac -version
```

Si totes dues ordres mostren un número de versió, ja pots començar. Si diu que no troba l'ordre, reinicia l'ordinador o revisa que l'instal·lador hagi afegit Java al `PATH`.

!!! info "Si no pots instal·lar res"
    Per provar programes petits des del navegador hi ha el [Java Playground](https://dev.java/playground/) oficial. Per a la feina de classe, però, fes servir l'entorn instal·lat: necessitaràs fitxers i projectes.

La documentació oficial és a [docs.oracle.com/en/java](https://docs.oracle.com/en/java/) i hi ha tutorials introductoris a [dev.java/learn](https://dev.java/learn/). Hi trobaràs, per exemple, la llista completa de mètodes de la classe `String`.

## 1.3. Hola, món

> **Vídeo:** [lliçó 12, «Hola Mundo»](https://youtu.be/JOAqpdM36wI?t=4250) · [lliçó 13, «Comentarios»](https://youtu.be/JOAqpdM36wI?t=4937) · [lliçó 14, «Ejercicios: Primeros pasos»](https://youtu.be/JOAqpdM36wI?t=5108)

Aquest és el primer programa en tots dos llenguatges:

=== "Python"

    ```python
    print("Hola, món!")
    ```

=== "Java"

    ```java
    public class Hola {

        public static void main(String[] args) {
            System.out.println("Hola, món!");
        }
    }
    ```

Sortida:

```text
Hola, món!
```

Totes les peces del programa Java tenen un sentit, encara que ara no les entenguis del tot:

| Peça | Què vol dir |
| --- | --- |
| `public class Hola` | Tot el codi Java viu dins una **classe**. El fitxer s'ha de dir igual que la classe pública: `Hola.java`. |
| `public static void main(String[] args)` | El **mètode principal**: és on comença l'execució. Sempre s'escriu així. |
| `System.out.println(...)` | Escriu a la consola i salta de línia. `System.out.print(...)` escriu sense saltar de línia. |
| `{ }` | Delimiten el contingut de la classe i del mètode. |
| `;` | Acaba cada instrucció. |

!!! warning "Java distingeix majúscules i minúscules"
    `System` no és el mateix que `system`, ni `Main` el mateix que `main`. La majoria d'errors del primer dia són d'aquest tipus o per un punt i coma oblidat.

### 1.3.1. Compilar i executar

A VS Code, amb l'extensió de Java, n'hi ha prou de prémer el botó **Run** que apareix damunt del `main`. Des del terminal, es fa en dos passos:

```bash
javac Hola.java   # compila: crea Hola.class
java Hola         # executa la classe Hola (sense .class)
```

Des de Java 11, per a programes d'un sol fitxer també pots fer `java Hola.java`, que compila i executa d'una vegada.

### 1.3.2. Comentaris

```java
// Comentari d'una línia, com el # de Python

/* Comentari de
   diverses línies */

/**
 * Comentari de documentació (Javadoc): descriu classes i mètodes.
 */
```

!!! example "Exercici 1.1"
    Escriu un programa `Presentacio` que mostri, en tres línies, el teu nom, el teu curs i el nom del teu institut. Fes servir `println` per a les dues primeres i, per a la tercera, dos `print` seguits.

    ??? success "Solució"
        ```java
        public class Presentacio {

            public static void main(String[] args) {
                System.out.println("Em dic Aina Ferrer");
                System.out.println("Faig 2n de Batxillerat");
                System.out.print("Estudio a ");
                System.out.print("l'IES Son Cladera");
                System.out.println(); // salt de línia final
            }
        }
        ```

        ```text
        Em dic Aina Ferrer
        Faig 2n de Batxillerat
        Estudio a l'IES Son Cladera
        ```

        Sense el `println()` final, el cursor de la consola quedaria enganxat al final de la línia.

!!! example "Exercici 1.2"
    Dibuixa aquesta cara amb caràcters. Pista: dins una cadena, la barra invertida s'escriu `\\` i el salt de línia, `\n`.

    ```text
     ___
    (o o)
     \_/
    ```

    1. Fes-ho amb tres `println`.
    2. Fes-ho amb un sol `println`.

    ??? success "Solució"
        ```java
        public class Cara {

            public static void main(String[] args) {
                // 1. Tres println
                System.out.println(" ___");
                System.out.println("(o o)");
                System.out.println(" \\_/");

                // 2. Un sol println amb \n
                System.out.println(" ___\n(o o)\n \\_/");
            }
        }
        ```

        ```text
         ___
        (o o)
         \_/
         ___
        (o o)
         \_/
        ```

        Les seqüències `\n` (salt de línia), `\t` (tabulador), `\"` (cometes) i `\\` (barra) funcionen igual que a Python.

## 1.4. Variables, constants i tipus primitius

> **Vídeo:** [lliçó 15, «Variables y constantes»](https://youtu.be/JOAqpdM36wI?t=5294) · [lliçó 16, «Tipos de datos primitivos»](https://youtu.be/JOAqpdM36wI?t=6211) · [lliçó 17, «Ejercicios: Variables y constantes»](https://youtu.be/JOAqpdM36wI?t=6732)

A Java, cada variable té un **tipus** que s'indica quan es declara i que no pot canviar:

=== "Python"

    ```python
    nom = "Marta"
    edat = 17
    nota = 8.5
    aprovat = True
    edat = "disset"   # Python ho permet
    ```

=== "Java"

    ```java
    String nom = "Marta";
    int edat = 17;
    double nota = 8.5;
    boolean aprovat = true;
    edat = "disset";  // ERROR de compilació: edat és int
    ```

Fixa-t'hi: a Java els valors lògics s'escriuen en minúscula, `true` i `false`.

### 1.4.1. Declarar, assignar i `var`

```java
int punts;          // declaració sense valor
punts = 10;         // assignació
int vides = 3;      // declaració i assignació alhora
var nivell = 1;     // var: el compilador dedueix que és int
```

Amb `var` (Java 10 o posterior) no cal escriure el tipus, però la variable continua tenint-ne un, i no pot canviar. Només es pot fer servir dins mètodes i quan s'assigna un valor a la mateixa línia.

!!! warning "Variables sense valor"
    Java no deixa fer servir una variable local que encara no té valor. `int x; System.out.println(x);` dona l'error de compilació *variable x might not have been initialized*.

### 1.4.2. Constants

Una **constant** és una variable que no pot canviar. Es declara amb `final` i, per convenció, el nom va en majúscules amb guions baixos:

```java
final double IVA = 0.21;
final int EDAT_MAJORIA = 18;
IVA = 0.10;  // ERROR de compilació: cannot assign a value to final variable IVA
```

Python no té constants de veritat (només la convenció de les majúscules); Java sí.

### 1.4.3. Tipus primitius

Java té vuit tipus **primitius**, que guarden directament un valor simple:

| Tipus | Què guarda | Mida | Exemple |
| --- | --- | --- | --- |
| `byte` | Enter petit (de −128 a 127) | 8 bits | `byte b = 100;` |
| `short` | Enter (de −32.768 a 32.767) | 16 bits | `short s = 2000;` |
| `int` | Enter (fins a uns ±2.100 milions) | 32 bits | `int habitants = 950000;` |
| `long` | Enter molt gran | 64 bits | `long distancia = 9460730472580800L;` |
| `float` | Decimal de precisió simple | 32 bits | `float pes = 62.5f;` |
| `double` | Decimal de precisió doble | 64 bits | `double pi = 3.14159;` |
| `char` | Un sol caràcter, entre cometes simples | 16 bits | `char lletra = 'A';` |
| `boolean` | `true` o `false` | — | `boolean actiu = true;` |

En la pràctica, gairebé sempre faràs servir `int`, `double`, `boolean` i `char`. Els literals `long` porten una `L` al final i els `float`, una `f`.

`String` **no** és un tipus primitiu: és una classe (per això comença amb majúscula). Fixa't també en la diferència de cometes: `'A'` és un `char` i `"A"` és un `String`.

### 1.4.4. Conversions entre tipus

Java converteix automàticament d'un tipus «petit» a un de «gran» (d'`int` a `double`, per exemple), però per anar en sentit contrari cal un **càsting** explícit, perquè es pot perdre informació:

```java
public class Conversions {

    public static void main(String[] args) {
        int enter = 7;
        double decimal = enter;          // automàtic: 7.0
        double preu = 9.99;
        int truncat = (int) preu;        // càsting: es perd la part decimal
        System.out.println(decimal);
        System.out.println(truncat);

        // De text a número i de número a text
        int any = Integer.parseInt("2026");
        double alçada = Double.parseDouble("1.75");
        String text = String.valueOf(any);
        System.out.println(any + 1);
        System.out.println(alçada * 2);
        System.out.println(text + 1);    // concatena: "20261"

        // Desbordament: un int no pot passar del seu màxim
        int maxim = Integer.MAX_VALUE;
        System.out.println(maxim);
        System.out.println(maxim + 1);
    }
}
```

```text
7.0
9
2027
3.5
20261
2147483647
-2147483648
```

!!! warning "El desbordament no avisa"
    A Python, els enters poden ser tan grans com vulguis. A Java, un `int` que supera 2.147.483.647 «dona la volta» i passa a ser negatiu, sense cap missatge d'error. Si esperes números molt grans, fes servir `long`.

!!! example "Exercici 1.3"
    Declara les variables adequades per guardar aquestes dades i mostra-les: el nom d'un alumne, la seva edat, la seva alçada en metres, si té l'autorització d'excursió signada i la inicial del seu grup (`A`, `B`...). Després declara una constant amb el nombre màxim d'alumnes per grup (30).

    ??? success "Solució"
        ```java
        public class FitxaAlumne {

            public static void main(String[] args) {
                String nom = "Pau";
                int edat = 17;
                double alcada = 1.78;
                boolean autoritzacio = true;
                char grup = 'B';
                final int MAX_ALUMNES = 30;

                System.out.println("Nom: " + nom);
                System.out.println("Edat: " + edat);
                System.out.println("Alçada: " + alcada + " m");
                System.out.println("Autorització: " + autoritzacio);
                System.out.println("Grup: " + grup);
                System.out.println("Màxim per grup: " + MAX_ALUMNES);
            }
        }
        ```

        ```text
        Nom: Pau
        Edat: 17
        Alçada: 1.78 m
        Autorització: true
        Grup: B
        Màxim per grup: 30
        ```

        Els noms de variables poden dur accents (`alçada`), però és més segur evitar-los: no tots els teclats ni tots els entorns els tracten bé.

!!! example "Exercici 1.4"
    Sense executar-lo, digues quines línies d'aquest fragment no compilen i per què. Després comprova-ho a l'ordinador.

    ```java
    int a = 5;
    double b = a;
    int c = b;
    boolean d = 1;
    char e = "x";
    String f = 'x';
    long g = 3000000000;
    final int H = 1;
    H = 2;
    ```

    ??? success "Solució"
        - `int a = 5;` i `double b = a;` són correctes: d'`int` a `double` la conversió és automàtica.
        - `int c = b;` no compila: de `double` a `int` cal un càsting, `int c = (int) b;`.
        - `boolean d = 1;` no compila: a Java un booleà només pot ser `true` o `false`; no és un número com a Python.
        - `char e = "x";` no compila: `"x"` és un `String`. Un `char` va entre cometes simples, `'x'`.
        - `String f = 'x';` no compila pel mateix motiu, en sentit contrari.
        - `long g = 3000000000;` no compila: el literal és massa gran per a un `int`. Cal la `L`: `3000000000L`.
        - `H = 2;` no compila: `H` és `final`.

!!! example "Exercici 1.5"
    Converteix el text `"17"` a enter i el text `"6.5"` a decimal. Suma'ls i mostra el resultat. Després mostra el resultat truncat a enter.

    ??? success "Solució"
        ```java
        public class TextANumero {

            public static void main(String[] args) {
                int edat = Integer.parseInt("17");
                double nota = Double.parseDouble("6.5");
                double suma = edat + nota;
                System.out.println(suma);
                System.out.println((int) suma);
            }
        }
        ```

        ```text
        23.5
        23
        ```

        Si el text no és un número vàlid, per exemple `Integer.parseInt("disset")`, el programa s'atura amb una `NumberFormatException`. A la unitat 4 aprendràs a gestionar aquests errors.

## 1.5. Operadors

> **Vídeo:** [lliçó 18, «Operadores aritméticos»](https://youtu.be/JOAqpdM36wI?t=6803) · [lliçó 19, «Operadores de asignación»](https://youtu.be/JOAqpdM36wI?t=7059) · [lliçó 20, «Operadores de comparación»](https://youtu.be/JOAqpdM36wI?t=7328) · [lliçó 21, «Operadores lógicos»](https://youtu.be/JOAqpdM36wI?t=7517) · [lliçó 22, «Operadores unarios»](https://youtu.be/JOAqpdM36wI?t=7863) · [lliçó 23, «Ejercicios: Operadores»](https://youtu.be/JOAqpdM36wI?t=8085)

### 1.5.1. Aritmètics

| Operació | Python | Java |
| --- | --- | --- |
| Suma, resta, producte | `+` `-` `*` | `+` `-` `*` |
| Divisió | `7 / 2` → `3.5` | `7 / 2` → `3` (entre enters) · `7.0 / 2` → `3.5` |
| Divisió entera | `7 // 2` → `3` | `7 / 2` → `3` |
| Residu | `7 % 2` → `1` | `7 % 2` → `1` |
| Potència | `2 ** 10` | `Math.pow(2, 10)` → `1024.0` (és un `double`) |

!!! danger "La trampa de la divisió"
    A Java, si **els dos** operands són enters, la divisió és entera: `7 / 2` val `3`. És l'error més freqüent en passar de Python a Java. Per calcular una mitjana correctament, almenys un dels dos ha de ser `double`: `suma / 2.0` o `(double) suma / quantitat`.

### 1.5.2. D'assignació, de comparació i lògics

```java
int x = 10;
x += 5;   // x = x + 5  → 15
x -= 3;   // x = x - 3  → 12
x *= 2;   // x = x * 2  → 24
x /= 5;   // x = x / 5  → 4 (divisió entera)
x %= 3;   // x = x % 3  → 1
```

Els operadors de comparació són els mateixos que a Python: `==`, `!=`, `<`, `>`, `<=`, `>=`. Els lògics canvien d'aspecte:

| | Python | Java |
| --- | --- | --- |
| I | `and` | `&&` |
| O | `or` | `||` |
| No | `not` | `!` |

Igual que a Python, `&&` i `||` són **de curtcircuit**: si el resultat ja se sap amb el primer operand, el segon no s'avalua.

### 1.5.3. Unaris: increment i decrement

Java té `++` i `--`, que sumen o resten 1. Python no en té.

```java
public class Unaris {

    public static void main(String[] args) {
        int vides = 3;
        vides++;                       // 4
        vides--;                       // 3
        System.out.println(vides);

        int a = 5;
        int b = a++;   // postfix: primer assigna (b = 5), després incrementa (a = 6)
        int c = ++a;   // prefix: primer incrementa (a = 7), després assigna (c = 7)
        System.out.println(a + " " + b + " " + c);

        boolean obert = true;
        System.out.println(!obert);    // negació
        System.out.println(-a);        // canvi de signe
    }
}
```

```text
3
7 5 7
false
-7
```

Per no embullar-te, fes servir `++` i `--` en una línia a part, com a `vides++;`, i no dins d'altres expressions.

!!! example "Exercici 1.6"
    Calcula i mostra, amb `a = 17` i `b = 5`: la suma, la resta, el producte, la divisió entera, la divisió amb decimals, el residu i `a` elevat a `b`.

    ??? success "Solució"
        ```java
        public class Aritmetica {

            public static void main(String[] args) {
                int a = 17;
                int b = 5;
                System.out.println("Suma: " + (a + b));
                System.out.println("Resta: " + (a - b));
                System.out.println("Producte: " + (a * b));
                System.out.println("Divisió entera: " + (a / b));
                System.out.println("Divisió amb decimals: " + ((double) a / b));
                System.out.println("Residu: " + (a % b));
                System.out.println("Potència: " + Math.pow(a, b));
            }
        }
        ```

        ```text
        Suma: 22
        Resta: 12
        Producte: 85
        Divisió entera: 3
        Divisió amb decimals: 3.4
        Residu: 2
        Potència: 1419857.0
        ```

        Els parèntesis de `(a + b)` són imprescindibles. Sense ells, `"Suma: " + a + b` s'avalua d'esquerra a dreta: primer `"Suma: " + 17` → `"Suma: 17"`, i després s'hi enganxa el 5: `"Suma: 175"`.

!!! example "Exercici 1.7"
    Una alumna té tres notes: 7, 8 i 6 (guardades en variables `int`). Calcula la mitjana de dues maneres: una que doni el resultat erroni per culpa de la divisió entera i una de correcta.

    ??? success "Solució"
        ```java
        public class MitjanaNotes {

            public static void main(String[] args) {
                int n1 = 7, n2 = 8, n3 = 6;
                int suma = n1 + n2 + n3;
                System.out.println("Incorrecta: " + suma / 3);
                System.out.println("Correcta: " + suma / 3.0);
                System.out.println("També correcta: " + (double) suma / 3);
            }
        }
        ```

        ```text
        Incorrecta: 7
        Correcta: 7.0
        També correcta: 7.0
        ```

        Compte: `(double) (suma / 3)` **no** funciona, perquè primer es fa la divisió entera (7) i després es converteix a `7.0`.

!!! example "Exercici 1.8"
    Escriu les expressions lògiques següents en Java i mostra'n el resultat amb `edat = 16`, `teAutoritzacio = true` i `nota = 4.5`:

    1. És menor d'edat.
    2. Pot anar d'excursió: és major d'edat o té autorització.
    3. Ha aprovat: la nota és com a mínim 5.
    4. La nota és vàlida: entre 0 i 10, tots dos inclosos.
    5. No ha aprovat i és menor d'edat.

    ??? success "Solució"
        ```java
        public class Logica {

            public static void main(String[] args) {
                int edat = 16;
                boolean teAutoritzacio = true;
                double nota = 4.5;

                System.out.println(edat < 18);
                System.out.println(edat >= 18 || teAutoritzacio);
                System.out.println(nota >= 5);
                System.out.println(nota >= 0 && nota <= 10);
                System.out.println(!(nota >= 5) && edat < 18);
            }
        }
        ```

        ```text
        true
        true
        false
        true
        true
        ```

        A Python podies escriure `0 <= nota <= 10`; a Java no compila, cal separar-ho amb `&&`.

## 1.6. Llegir dades del teclat: `Scanner`

> **Vídeo:** la lectura de teclat s'explica a la [lliçó 74, «Extras»](https://youtu.be/JOAqpdM36wI?t=30409), al final del curs. La necessitam ja per fer programes interactius.

A Python llegies amb `input()`, que sempre torna text. A Java es fa servir la classe `Scanner`, que té un mètode per a cada tipus:

```java
import java.util.Scanner;

public class Salutacio {

    public static void main(String[] args) {
        Scanner teclat = new Scanner(System.in);

        System.out.print("Com et dius? ");
        String nom = teclat.nextLine();
        System.out.print("Quants d'anys tens? ");
        int edat = teclat.nextInt();

        System.out.println("Hola, " + nom + ". L'any que ve en faràs " + (edat + 1) + ".");
        teclat.close();
    }
}
```

Si l'usuari escriu `Joan` i `16`:

```text
Com et dius? Joan
Quants d'anys tens? 16
Hola, Joan. L'any que ve en faràs 17.
```

(A la consola de veritat, el que escriu l'usuari apareix just després de cada pregunta.)

| Mètode | Llegeix |
| --- | --- |
| `nextLine()` | Tota la línia, com a `String` |
| `next()` | Una paraula (fins al primer espai) |
| `nextInt()` | Un `int` |
| `nextDouble()` | Un `double` |
| `nextBoolean()` | `true` o `false` |

!!! warning "`nextInt()` seguit de `nextLine()`"
    `nextInt()` i `nextDouble()` llegeixen el número però deixen pendent el salt de línia. Si després crides `nextLine()`, llegeix aquest salt pendent i torna una cadena buida. Solucions: llegeix primer els textos i després els números, com a l'exemple, o fes un `teclat.nextLine();` extra just després del número per «buidar» la línia.

!!! info "Coma o punt decimal?"
    `Scanner` llegeix els decimals segons la configuració regional de l'ordinador. En un equip configurat en català o castellà, cal escriure `6,5`; amb `6.5` dona error. Si vols acceptar sempre el punt, crea'l així: `new Scanner(System.in).useLocale(java.util.Locale.US)`.

!!! example "Exercici 1.9"
    Escriu un programa que demani el preu d'un producte sense IVA i el nombre d'unitats, i mostri el total sense IVA, l'IVA (21 %) i el total amb IVA. Fes servir una constant per a l'IVA.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class CalculIva {

            public static void main(String[] args) {
                final double IVA = 0.21;
                Scanner teclat = new Scanner(System.in);

                System.out.print("Preu sense IVA: ");
                double preu = teclat.nextDouble();
                System.out.print("Unitats: ");
                int unitats = teclat.nextInt();

                double base = preu * unitats;
                double iva = base * IVA;
                System.out.println("Base: " + base);
                System.out.println("IVA: " + iva);
                System.out.println("Total: " + (base + iva));
                teclat.close();
            }
        }
        ```

        Amb un preu de `12,5` i `3` unitats:

        ```text
        Preu sense IVA: 12,5
        Unitats: 3
        Base: 37.5
        IVA: 7.875
        Total: 45.375
        ```

        El resultat surt amb molts decimals per com es representen els `double`. A l'apartat 1.7.3 veuràs com arrodonir-lo amb `String.format`.

## 1.7. Cadenes de text

> **Vídeo:** [lliçó 24, «Strings»](https://youtu.be/JOAqpdM36wI?t=8140) · [lliçó 25, «Concatenación»](https://youtu.be/JOAqpdM36wI?t=8367) · [lliçó 26, «length»](https://youtu.be/JOAqpdM36wI?t=8469) · [lliçó 27, «charAt»](https://youtu.be/JOAqpdM36wI?t=8535) · [lliçó 28, «substring»](https://youtu.be/JOAqpdM36wI?t=8707) · [lliçó 29, «toUpperCase / toLowerCase»](https://youtu.be/JOAqpdM36wI?t=8831) · [lliçó 30, «contains»](https://youtu.be/JOAqpdM36wI?t=8947) · [lliçó 31, «equals»](https://youtu.be/JOAqpdM36wI?t=9118) · [lliçó 32, «trim y replace»](https://youtu.be/JOAqpdM36wI?t=9456) · [lliçó 33, «format»](https://youtu.be/JOAqpdM36wI?t=9613) · [lliçó 34, «Ejercicios: Strings»](https://youtu.be/JOAqpdM36wI?t=9838)

A Java, les cadenes són objectes de la classe `String` i van sempre entre cometes dobles. Com a Python, són **immutables**: cap mètode no modifica la cadena original, sinó que en torna una de nova.

### 1.7.1. Equivalències amb Python

| Operació | Python | Java |
| --- | --- | --- |
| Longitud | `len(s)` | `s.length()` |
| Caràcter de la posició `i` | `s[i]` | `s.charAt(i)` (torna un `char`) |
| Tros de la posició `a` a la `b` (sense incloure-la) | `s[a:b]` | `s.substring(a, b)` |
| Des de la posició `a` fins al final | `s[a:]` | `s.substring(a)` |
| Majúscules / minúscules | `s.upper()` / `s.lower()` | `s.toUpperCase()` / `s.toLowerCase()` |
| Conté un text | `"x" in s` | `s.contains("x")` |
| Posició d'un text | `s.find("x")` | `s.indexOf("x")` (−1 si no hi és) |
| Comença / acaba per | `s.startswith(...)` / `s.endswith(...)` | `s.startsWith(...)` / `s.endsWith(...)` |
| Treure espais dels extrems | `s.strip()` | `s.trim()` (o `s.strip()`) |
| Substituir | `s.replace("a", "b")` | `s.replace("a", "b")` |
| Iguals | `s == t` | `s.equals(t)` |
| Iguals sense mirar majúscules | `s.lower() == t.lower()` | `s.equalsIgnoreCase(t)` |
| Últim caràcter | `s[-1]` | `s.charAt(s.length() - 1)` |

Java no té índexs negatius: per accedir al final s'ha de calcular la posició amb `length()`. Si demanes una posició que no existeix, el programa s'atura amb una `StringIndexOutOfBoundsException`.

```java
public class Cadenes {

    public static void main(String[] args) {
        String frase = "  Programació i Tractament de Dades  ";
        String neta = frase.trim();

        System.out.println("[" + neta + "]");
        System.out.println(neta.length());
        System.out.println(neta.charAt(0));
        System.out.println(neta.charAt(neta.length() - 1));
        System.out.println(neta.substring(0, 11));
        System.out.println(neta.substring(26));
        System.out.println(neta.toUpperCase());
        System.out.println(neta.contains("Dades"));
        System.out.println(neta.indexOf("Tractament"));
        System.out.println(neta.replace(" ", "_"));
        System.out.println(frase.length()); // l'original no ha canviat
    }
}
```

```text
[Programació i Tractament de Dades]
33
P
s
Programació
e Dades
PROGRAMACIÓ I TRACTAMENT DE DADES
true
14
Programació_i_Tractament_de_Dades
37
```

### 1.7.2. Comparar cadenes: `equals`, no `==`

```java
public class CompararCadenes {

    public static void main(String[] args) {
        String a = "java";
        String b = new String("java");
        String c = "JAVA";

        System.out.println(a == b);              // compara si són el mateix objecte
        System.out.println(a.equals(b));         // compara el contingut
        System.out.println(a.equals(c));
        System.out.println(a.equalsIgnoreCase(c));
    }
}
```

```text
false
true
false
true
```

!!! danger "Compara sempre les cadenes amb `equals`"
    L'operador `==` comprova si dues variables apunten al **mateix objecte** de la memòria, no si tenen el mateix text. A vegades sembla que funciona (quan Java reaprofita la mateixa cadena), però amb textos llegits del teclat o construïts durant el programa falla. Per comparar textos, sempre `equals` o `equalsIgnoreCase`.

### 1.7.3. Concatenar i donar format

Amb `+` s'uneixen cadenes, i qualsevol valor que s'hi afegeixi es converteix a text. Les expressions s'avaluen d'esquerra a dreta:

```java
System.out.println("Total: " + 2 + 3);    // Total: 23
System.out.println("Total: " + (2 + 3));  // Total: 5
System.out.println(2 + 3 + " punts");     // 5 punts
```

Per controlar els decimals o l'amplada, el més còmode és `String.format` (o `System.out.printf`, que escriu directament). És l'equivalent de les *f-strings* de Python:

| Especificador | Per a | Exemple | Resultat |
| --- | --- | --- | --- |
| `%s` | Text | `String.format("Hola, %s", "Pau")` | `Hola, Pau` |
| `%d` | Enter | `String.format("%d anys", 17)` | `17 anys` |
| `%.2f` | Decimal amb 2 xifres | `String.format("%.2f €", 3.14159)` | `3,14 €` |
| `%5d` | Enter amb amplada 5 | `String.format("[%5d]", 42)` | `[   42]` |
| `%02d` | Enter amb zeros a l'esquerra | `String.format("%02d:%02d", 9, 5)` | `09:05` |
| `%n` | Salt de línia (amb `printf`) | `System.out.printf("Fi%n")` | `Fi` i salt |

```java
public class Format {

    public static void main(String[] args) {
        String nom = "Laia";
        int edat = 17;
        double mitjana = 7.8333333;

        String fitxa = String.format("%s té %d anys i una mitjana de %.2f", nom, edat, mitjana);
        System.out.println(fitxa);
        System.out.printf("%-10s|%5.1f|%n", nom, mitjana);
        System.out.println(mitjana);
    }
}
```

```text
Laia té 17 anys i una mitjana de 7,83
Laia      |  7,8|
7.8333333
```

!!! info "Per què surt una coma decimal?"
    `String.format` i `printf` fan servir la configuració regional de l'ordinador: en català o castellà, la coma; en anglès, el punt. En canvi, `println` d'un `double` sempre escriu un punt. Totes les sortides d'aquesta pàgina s'han generat amb la configuració catalana.

!!! example "Exercici 1.10"
    Donada la cadena `"Son Cladera"`, mostra: la longitud, el primer caràcter, l'últim caràcter, el text en majúscules, si conté `"Clad"`, la posició de la `C` i el text amb les `a` canviades per `@`.

    ??? success "Solució"
        ```java
        public class SonCladera {

            public static void main(String[] args) {
                String s = "Son Cladera";
                System.out.println(s.length());
                System.out.println(s.charAt(0));
                System.out.println(s.charAt(s.length() - 1));
                System.out.println(s.toUpperCase());
                System.out.println(s.contains("Clad"));
                System.out.println(s.indexOf("C"));
                System.out.println(s.replace("a", "@"));
            }
        }
        ```

        ```text
        11
        S
        a
        SON CLADERA
        true
        4
        Son Cl@der@
        ```

!!! example "Exercici 1.11"
    Demana a l'usuari el seu nom complet (nom i un llinatge, separats per un espai) i mostra'n les inicials en majúscula. Pista: troba la posició de l'espai amb `indexOf(" ")`.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Inicials {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Nom i llinatge: ");
                String complet = teclat.nextLine().trim();

                int espai = complet.indexOf(" ");
                char inicialNom = complet.charAt(0);
                char inicialLlinatge = complet.charAt(espai + 1);
                String inicials = ("" + inicialNom + inicialLlinatge).toUpperCase();
                System.out.println("Inicials: " + inicials);
                teclat.close();
            }
        }
        ```

        Amb l'entrada `maria serra`:

        ```text
        Nom i llinatge: maria serra
        Inicials: MS
        ```

        Per què `"" + inicialNom + inicialLlinatge`? Perquè la suma de dos `char` és un **número** (la suma dels seus codis), no un text. Començar amb `""` obliga Java a concatenar.

!!! example "Exercici 1.12"
    Mostra amb `printf` una línia de factura amb aquest format exacte, a partir de les variables `producte = "Llibreta"`, `unitats = 3` i `preu = 1.5`:

    ```text
    Llibreta       x 3      4,50 €
    ```

    El nom ocupa 15 caràcters alineat a l'esquerra, les unitats 1 caràcter i l'import 9 caràcters amb 2 decimals.

    ??? success "Solució"
        ```java
        public class LiniaFactura {

            public static void main(String[] args) {
                String producte = "Llibreta";
                int unitats = 3;
                double preu = 1.5;
                System.out.printf("%-15sx %d %9.2f €%n", producte, unitats, unitats * preu);
            }
        }
        ```

        ```text
        Llibreta       x 3      4,50 €
        ```

        El signe `-` de `%-15s` alinea a l'esquerra; sense ell, el text s'alinea a la dreta.

!!! example "Exercici 1.13"
    Demana dues paraules i digues si són iguals tenint en compte les majúscules, si són iguals sense tenir-les en compte i si tenen la mateixa longitud.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class DuesParaules {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Primera paraula: ");
                String p1 = teclat.nextLine();
                System.out.print("Segona paraula: ");
                String p2 = teclat.nextLine();

                System.out.println("Iguals: " + p1.equals(p2));
                System.out.println("Iguals sense majúscules: " + p1.equalsIgnoreCase(p2));
                System.out.println("Mateixa longitud: " + (p1.length() == p2.length()));
                teclat.close();
            }
        }
        ```

        Amb `Java` i `JAVA`:

        ```text
        Primera paraula: Java
        Segona paraula: JAVA
        Iguals: false
        Iguals sense majúscules: true
        Mateixa longitud: true
        ```

## 1.8. Reptes

Encara no has vist els condicionals ni els bucles en Java (són a la [part II](u1-java-control.md)). Aquests reptes es resolen només amb el que has après en aquesta pàgina.

!!! example "Repte 1.1. L'usuari de l'institut"
    El servei informàtic de l'institut crea l'usuari de cada alumne així:

    - les tres primeres lletres del nom, en minúscula;
    - les tres primeres lletres del primer llinatge, en minúscula;
    - les dues últimes xifres de l'any de naixement.

    El correu és l'usuari seguit de `@alumnes.exemple.cat`. Escriu un programa que demani el nom, el primer llinatge i l'any de naixement i mostri l'usuari, el correu i quants de caràcters té el correu.

    Exemple: `Miquel`, `Bonet`, `2009` → usuari `miqbon09`.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class UsuariInstitut {

            public static void main(String[] args) {
                final String DOMINI = "@alumnes.exemple.cat";
                Scanner teclat = new Scanner(System.in);

                System.out.print("Nom: ");
                String nom = teclat.nextLine().trim();
                System.out.print("Primer llinatge: ");
                String llinatge = teclat.nextLine().trim();
                System.out.print("Any de naixement: ");
                int any = teclat.nextInt();

                String usuari = nom.substring(0, 3).toLowerCase()
                        + llinatge.substring(0, 3).toLowerCase()
                        + String.format("%02d", any % 100);
                String correu = usuari + DOMINI;

                System.out.println("Usuari: " + usuari);
                System.out.println("Correu: " + correu);
                System.out.println("Longitud del correu: " + correu.length());
                teclat.close();
            }
        }
        ```

        ```text
        Nom: Miquel
        Primer llinatge: Bonet
        Any de naixement: 2009
        Usuari: miqbon09
        Correu: miqbon09@alumnes.exemple.cat
        Longitud del correu: 28
        ```

        - `any % 100` dona les dues últimes xifres com a número; `%02d` hi posa un zero a l'esquerra quan cal (per a 2005 donaria `05` i no `5`).
        - El programa falla si el nom o el llinatge tenen menys de tres lletres, o si porten accents (sortirien a l'usuari). Quan sàpigues fer condicionals, podràs controlar aquests casos.

!!! example "Repte 1.2. El cronòmetre"
    Una prova de resistència dura un nombre de segons que introdueix l'usuari. Mostra la durada en format `hh:mm:ss`, i també en minuts amb dos decimals.

    Exemple: `3725` segons → `01:02:05` i `62,08 minuts`.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Cronometre {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Segons: ");
                int total = teclat.nextInt();

                int hores = total / 3600;
                int minuts = (total % 3600) / 60;
                int segons = total % 60;

                System.out.printf("%02d:%02d:%02d%n", hores, minuts, segons);
                System.out.printf("%.2f minuts%n", total / 60.0);
                teclat.close();
            }
        }
        ```

        ```text
        Segons: 3725
        01:02:05
        62,08 minuts
        ```

        Aquí la divisió entera és justament el que volem: `3725 / 3600` val 1 hora, i el residu (125 segons) es reparteix en minuts i segons.

## 1.9. Exercicis de repàs

Exercicis curts per consolidar tota la part I. Intenta fer-los sense mirar la solució i, quan acabis, compara.

!!! example "Repàs 1.1. Programa mínim"
    Escriu de memòria un programa `Repas` que mostri `Funciona!`. Comprova-hi totes les peces: classe, `main`, claus i punt i coma.

    ??? success "Solució"
        ```java
        public class Repas {

            public static void main(String[] args) {
                System.out.println("Funciona!");
            }
        }
        ```

        El fitxer s'ha de dir `Repas.java`.

!!! example "Repàs 1.2. Troba els errors"
    Aquest programa té cinc errors. Troba'ls.

    ```text
    public class errors {
        public static void Main(String[] args) {
            system.out.println("Hola")
            Int x = 5;
            System.out.println("x val " + X);
        }
    }
    ```

    ??? success "Solució"
        1. `Main` ha de ser `main`: amb majúscula compila, però la JVM no troba el mètode principal i no l'executa.
        2. `system` ha de ser `System`.
        3. Falta el `;` després de `println("Hola")`.
        4. `Int` ha de ser `int`.
        5. `X` ha de ser `x`: és una altra variable, que no existeix.

        A més, el nom de classe `errors` compila (si el fitxer es diu `errors.java`), però no segueix la convenció: els noms de classe comencen amb majúscula, `Errors`.

!!! example "Repàs 1.3. De Python a Java"
    Tradueix aquest programa a Java:

    ```python
    nom = "Biel"
    punts = 12
    bonus = 2.5
    total = punts + bonus
    print("En", nom, "té", total, "punts")
    ```

    ??? success "Solució"
        ```java
        public class Punts {

            public static void main(String[] args) {
                String nom = "Biel";
                int punts = 12;
                double bonus = 2.5;
                double total = punts + bonus;
                System.out.println("En " + nom + " té " + total + " punts");
            }
        }
        ```

        ```text
        En Biel té 14.5 punts
        ```

        El `print` de Python posa espais entre els arguments automàticament; amb `+` els has d'escriure tu.

!!! example "Repàs 1.4. Quin tipus?"
    Quin tipus primitiu triaries per a cada dada? El nombre de germans, el preu d'un ordinador, si una porta està oberta, la lletra d'un DNI, la població mundial, la temperatura d'una sala.

    ??? success "Solució"
        `int` (germans), `double` (preu), `boolean` (porta), `char` (lletra), `long` (població mundial: més de 8.000 milions, no cap en un `int`), `double` (temperatura).

!!! example "Repàs 1.5. Què mostra?"
    Sense executar-lo, digues què mostra cada línia. Després comprova-ho.

    ```java
    public class QueMostra {

        public static void main(String[] args) {
            System.out.println(10 / 4);
            System.out.println(10 / 4.0);
            System.out.println(10 % 4);
            System.out.println(1 + 2 + "3");
            System.out.println("1" + 2 + 3);
            System.out.println('a' + 1);
            System.out.println((char) ('a' + 1));
            System.out.println(5 > 3 && 2 > 4);
        }
    }
    ```

    ??? success "Solució"
        ```text
        2
        2.5
        2
        33
        123
        98
        b
        false
        ```

        - `1 + 2 + "3"`: primer suma `1 + 2 = 3` i després concatena: `"33"`.
        - `"1" + 2 + 3`: tot és concatenació des del principi: `"123"`.
        - `'a' + 1`: un `char` és internament un número (el codi de la lletra `a` és 97), per això dona 98. Amb el càsting `(char)` torna a ser una lletra.

!!! example "Repàs 1.6. Rectangle"
    Demana la base i l'altura d'un rectangle (decimals) i mostra'n l'àrea i el perímetre amb dos decimals.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Rectangle {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Base: ");
                double base = teclat.nextDouble();
                System.out.print("Altura: ");
                double altura = teclat.nextDouble();
                System.out.printf("Àrea: %.2f%n", base * altura);
                System.out.printf("Perímetre: %.2f%n", 2 * (base + altura));
                teclat.close();
            }
        }
        ```

        Amb `4,5` i `2`:

        ```text
        Base: 4,5
        Altura: 2
        Àrea: 9,00
        Perímetre: 13,00
        ```

!!! example "Repàs 1.7. Graus Celsius a Fahrenheit"
    Demana una temperatura en graus Celsius i mostra-la en Fahrenheit amb un decimal. La fórmula és F = C · 9 / 5 + 32. Compte amb la divisió entera.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Fahrenheit {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Graus Celsius: ");
                double c = teclat.nextDouble();
                double f = c * 9 / 5 + 32;
                System.out.printf("%.1f °C = %.1f °F%n", c, f);
                teclat.close();
            }
        }
        ```

        Amb `25`:

        ```text
        Graus Celsius: 25
        25,0 °C = 77,0 °F
        ```

        Com que `c` és `double`, `c * 9` també ho és, i la divisió ja no és entera. Si `c` fos `int`, `c * 9 / 5` seria una divisió entera i es perdrien els decimals: per a 26 °C donaria 78 en lloc de 78,8.

!!! example "Repàs 1.8. Canvi de monedes"
    Demana una quantitat de cèntims (un enter) i mostra quantes monedes de 2 €, d'1 €, de 50 cèntims, de 20, de 10, de 5, de 2 i d'1 cèntim fan falta com a mínim. Fes servir només `/` i `%`.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Canvi {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Cèntims: ");
                int resta = teclat.nextInt();

                System.out.println("2 €: " + resta / 200);  resta %= 200;
                System.out.println("1 €: " + resta / 100);  resta %= 100;
                System.out.println("50 c: " + resta / 50);  resta %= 50;
                System.out.println("20 c: " + resta / 20);  resta %= 20;
                System.out.println("10 c: " + resta / 10);  resta %= 10;
                System.out.println("5 c: " + resta / 5);    resta %= 5;
                System.out.println("2 c: " + resta / 2);    resta %= 2;
                System.out.println("1 c: " + resta);
                teclat.close();
            }
        }
        ```

        Amb `388` cèntims:

        ```text
        Cèntims: 388
        2 €: 1
        1 €: 1
        50 c: 1
        20 c: 1
        10 c: 1
        5 c: 1
        2 c: 1
        1 c: 1
        ```

        Treballar en cèntims (enters) evita els errors d'arrodoniment dels `double`, i és el que fan els programes de comptabilitat.

!!! example "Repàs 1.9. Xifres d'un número"
    Demana un número de tres xifres i mostra'n les centenes, les desenes i les unitats per separat, i la suma de les tres xifres.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Xifres {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Número de tres xifres: ");
                int n = teclat.nextInt();
                int centenes = n / 100;
                int desenes = (n / 10) % 10;
                int unitats = n % 10;
                System.out.println(centenes + " " + desenes + " " + unitats);
                System.out.println("Suma: " + (centenes + desenes + unitats));
                teclat.close();
            }
        }
        ```

        Amb `472`:

        ```text
        Número de tres xifres: 472
        4 7 2
        Suma: 13
        ```

!!! example "Repàs 1.10. Increments"
    Quins valors tenen `a`, `b` i `c` al final? Raona-ho abans de comprovar-ho.

    ```java
    public class Increments {

        public static void main(String[] args) {
            int a = 3;
            int b = a++ + 2;
            int c = --a * 2;
            a += b;
            System.out.println(a + " " + b + " " + c);
        }
    }
    ```

    ??? success "Solució"
        ```text
        8 5 6
        ```

        `b = a++ + 2` fa servir `a` = 3 (i després `a` passa a 4): `b` = 5. `--a` primer decrementa (`a` torna a 3) i després multiplica: `c` = 6. Al final, `a = 3 + 5 = 8`.

!!! example "Repàs 1.11. Expressions lògiques"
    Amb `int hora = 14` i `boolean festiu = false`, escriu una expressió per a cada cas i mostra'n el resultat:

    1. L'institut és obert: no és festiu i l'hora està entre 8 i 15 (8 inclòs, 15 no).
    2. És hora de dinar: entre 13 i 15, tots dos inclosos.
    3. És de nit: abans de les 7 o a partir de les 21.

    ??? success "Solució"
        ```java
        public class Horari {

            public static void main(String[] args) {
                int hora = 14;
                boolean festiu = false;
                System.out.println(!festiu && hora >= 8 && hora < 15);
                System.out.println(hora >= 13 && hora <= 15);
                System.out.println(hora < 7 || hora >= 21);
            }
        }
        ```

        ```text
        true
        true
        false
        ```

!!! example "Repàs 1.12. Majúscula inicial"
    Demana una paraula escrita de qualsevol manera (`mALLORCA`, `mallorca`...) i mostra-la amb la primera lletra en majúscula i la resta en minúscula.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Capitalitza {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Paraula: ");
                String p = teclat.nextLine().trim();
                String resultat = p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase();
                System.out.println(resultat);
                teclat.close();
            }
        }
        ```

        Amb `mALLORCA`:

        ```text
        Paraula: mALLORCA
        Mallorca
        ```

!!! example "Repàs 1.13. El domini del correu"
    Demana una adreça de correu i mostra per separat l'usuari (el que hi ha abans de l'`@`) i el domini (el que hi ha després).

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Correu {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Correu: ");
                String correu = teclat.nextLine().trim();
                int arrova = correu.indexOf("@");
                System.out.println("Usuari: " + correu.substring(0, arrova));
                System.out.println("Domini: " + correu.substring(arrova + 1));
                teclat.close();
            }
        }
        ```

        Amb `aina.riera@exemple.cat`:

        ```text
        Correu: aina.riera@exemple.cat
        Usuari: aina.riera
        Domini: exemple.cat
        ```

!!! example "Repàs 1.14. Netejar una frase"
    Donada la frase `"   Hola   món   "`, mostra-la sense els espais dels extrems, després amb els espais interiors substituïts per guions i, finalment, quants de caràcters ha perdut en total respecte de l'original quan treus tots els espais.

    ??? success "Solució"
        ```java
        public class Netejar {

            public static void main(String[] args) {
                String frase = "   Hola   món   ";
                String neta = frase.trim();
                System.out.println("[" + neta + "]");
                System.out.println(neta.replace(" ", "-"));
                String senseEspais = frase.replace(" ", "");
                System.out.println(frase.length() - senseEspais.length());
            }
        }
        ```

        ```text
        [Hola   món]
        Hola---món
        9
        ```

!!! example "Repàs 1.15. Contenir i començar"
    Per al nom de fitxer `"informe_final.pdf"`, mostra si és un PDF (acaba en `.pdf`), si comença per `"informe"`, si conté `"esborrany"` i el nom sense l'extensió.

    ??? success "Solució"
        ```java
        public class NomFitxer {

            public static void main(String[] args) {
                String fitxer = "informe_final.pdf";
                System.out.println(fitxer.endsWith(".pdf"));
                System.out.println(fitxer.startsWith("informe"));
                System.out.println(fitxer.contains("esborrany"));
                System.out.println(fitxer.substring(0, fitxer.lastIndexOf(".")));
            }
        }
        ```

        ```text
        true
        true
        false
        informe_final
        ```

        `lastIndexOf` cerca des del final: és més segur que `indexOf` si el nom té més d'un punt.

!!! example "Repàs 1.16. Tiquet amb format"
    Mostra aquest tiquet amb `printf`, alineant les columnes. Els preus són 2,5 €, 1,2 € i 0,95 € i les unitats 2, 3 i 4. El total s'ha de calcular.

    ```text
    Entrepà        2 x  2,50 =   5,00
    Suc            3 x  1,20 =   3,60
    Fruita         4 x  0,95 =   3,80
    TOTAL                       12,40
    ```

    ??? success "Solució"
        ```java
        public class Tiquet {

            public static void main(String[] args) {
                double total = 2 * 2.5 + 3 * 1.2 + 4 * 0.95;
                System.out.printf("%-14s %d x %5.2f = %6.2f%n", "Entrepà", 2, 2.5, 2 * 2.5);
                System.out.printf("%-14s %d x %5.2f = %6.2f%n", "Suc", 3, 1.2, 3 * 1.2);
                System.out.printf("%-14s %d x %5.2f = %6.2f%n", "Fruita", 4, 0.95, 4 * 0.95);
                System.out.printf("%-26s %6.2f%n", "TOTAL", total);
            }
        }
        ```

        ```text
        Entrepà        2 x  2,50 =   5,00
        Suc            3 x  1,20 =   3,60
        Fruita         4 x  0,95 =   3,80
        TOTAL                       12,40
        ```

        Sense bucles, cada línia es repeteix; a la part II faràs el mateix amb un array i un `for`.

!!! example "Repàs 1.17. Índex de massa corporal"
    Demana el pes (kg) i l'alçada (m) i mostra l'IMC (pes dividit pel quadrat de l'alçada) amb un decimal. Fes el quadrat de dues maneres: amb `Math.pow` i multiplicant.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Imc {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Pes (kg): ");
                double pes = teclat.nextDouble();
                System.out.print("Alçada (m): ");
                double alcada = teclat.nextDouble();
                System.out.printf("IMC: %.1f%n", pes / Math.pow(alcada, 2));
                System.out.printf("IMC: %.1f%n", pes / (alcada * alcada));
                teclat.close();
            }
        }
        ```

        Amb `60` i `1,70`:

        ```text
        Pes (kg): 60
        Alçada (m): 1,70
        IMC: 20,8
        IMC: 20,8
        ```

        Sense els parèntesis, `pes / alcada * alcada` donaria el pes, perquè `/` i `*` s'avaluen d'esquerra a dreta.

!!! example "Repàs 1.18. Intercanvi de variables"
    A Python podies intercanviar dues variables amb `a, b = b, a`. Java no ho permet. Intercanvia els valors de `a = 4` i `b = 9` fent servir una variable auxiliar.

    ??? success "Solució"
        ```java
        public class Intercanvi {

            public static void main(String[] args) {
                int a = 4;
                int b = 9;
                int aux = a;
                a = b;
                b = aux;
                System.out.println("a = " + a + ", b = " + b);
            }
        }
        ```

        ```text
        a = 9, b = 4
        ```

!!! example "Repàs 1.19. Codi de matrícula"
    Una matrícula espanyola té quatre xifres i tres lletres, com `1234 BCD`. Demana-la a l'usuari (amb l'espai) i mostra-la sense l'espai, amb les lletres en majúscula, i digues quina és la tercera lletra.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Matricula {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Matrícula: ");
                String m = teclat.nextLine().trim().toUpperCase();
                String compacta = m.replace(" ", "");
                System.out.println(compacta);
                System.out.println("Tercera lletra: " + compacta.charAt(6));
                teclat.close();
            }
        }
        ```

        Amb `1234 bcd`:

        ```text
        Matrícula: 1234 bcd
        1234BCD
        Tercera lletra: D
        ```

!!! example "Repàs 1.20. Explica-ho"
    Respon breument:

    1. Què fa `javac` i què fa `java`?
    2. Per què un fitxer `.class` es pot executar en sistemes operatius diferents?
    3. Quina diferència hi ha entre `"5"` i `5`, i entre `'5'` i `"5"`?
    4. Per què és perillós comparar cadenes amb `==`?

    ??? success "Solució"
        1. `javac` compila el codi font (`.java`) i genera bytecode (`.class`); `java` engega la JVM, que executa aquest bytecode.
        2. Perquè el bytecode no és codi d'un processador concret: cada sistema té la seva JVM, que l'interpreta i el tradueix.
        3. `"5"` és un `String` i `5`, un `int`: amb `+`, el primer concatena i el segon suma. `'5'` és un `char` (un sol caràcter, que internament és el codi 53) i `"5"` és un `String`.
        4. Perquè `==` compara si són el mateix objecte, no si tenen el mateix text. Dues cadenes amb el mateix contingut poden ser objectes diferents, i aleshores `==` dona `false`.

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), al qual s'enllaça per lliçons, i del seu repositori de codi [mouredev/hello-java](https://github.com/mouredev/hello-java) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi; els exemples, les explicacions i els exercicis són propis i en català, i s'hi afegeix la comparació amb Python. Les dades de versions i de tipus primitius segueixen la [documentació oficial de Java](https://docs.oracle.com/en/java/). Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana.
