# Unitat 4. Programació orientada a objectes II (II): excepcions i depuració

Un programa ben fet no només funciona quan tot va bé: també sap què fer quan alguna cosa falla. L'usuari escriu lletres on s'esperava un número, un fitxer no existeix, una divisió es fa per zero... A Java, aquests problemes es comuniquen amb **excepcions**, que són objectes i que, per tant, fan servir tot el que has après de classes i herència. En aquesta segona part de la unitat també aprendràs a **depurar** programes per trobar els errors que no provoquen cap excepció.

| Fitxa de la unitat (part II) | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | [Unitat 4, part I](u4-poo-herencia.md) |
| **Vídeo** | [Curs «Java y POO» de MoureDev](https://youtu.be/JOAqpdM36wI), lliçons 68 a 73 (uns 50 minuts) |
| **Durada orientativa** | 5-6 sessions |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 1.2: programar aplicacions emprant els principis de programació i adaptant els algorismes a un llenguatge de programació específic |

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI?start=27441" title="Curs «Java y POO» de MoureDev, a partir de la lliçó 68" loading="lazy" allowfullscreen></iframe>
</div>

## 4.7. Què és una excepció

> **Vídeo:** [lliçó 68, «Excepciones»](https://youtu.be/JOAqpdM36wI?t=27441)

Una **excepció** és un esdeveniment que interromp el funcionament normal d'un programa. Quan es produeix i ningú no la gestiona, el programa s'atura i mostra un missatge com aquest:

```java
public class Divisio {

    public static void main(String[] args) {
        int alumnes = 0;
        int punts = 120;
        System.out.println("Abans de dividir");
        int perAlumne = punts / alumnes;
        System.out.println("Cada alumne: " + perAlumne);
    }
}
```

```text
Abans de dividir
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Divisio.main(Divisio.java:7)
```

Aquest missatge s'anomena **traça de la pila** (*stack trace*) i s'ha d'aprendre a llegir, perquè diu exactament què ha passat i on:

- `java.lang.ArithmeticException`: el **tipus** d'excepció (la classe).
- `/ by zero`: el **missatge**, que explica la causa.
- `at Divisio.main(Divisio.java:7)`: **on** s'ha produït: el mètode `main` de la classe `Divisio`, a la línia 7 del fitxer. Si el mètode havia estat cridat per un altre, a sota hi apareixen totes les crides pendents, de la més interna a la més externa.

Fixa't que `Cada alumne:` no s'ha arribat a mostrar: a partir de la línia de l'error, no s'executa res més.

### 4.7.1. Les excepcions més habituals

| Excepció | Quan es produeix | Exemple |
| --- | --- | --- |
| `ArithmeticException` | Divisió entera per zero | `5 / 0` |
| `ArrayIndexOutOfBoundsException` | Posició inexistent d'un array | `v[10]` amb un array de 5 |
| `IndexOutOfBoundsException` | Posició inexistent d'una llista | `llista.get(10)` |
| `StringIndexOutOfBoundsException` | Posició inexistent d'una cadena | `"hola".charAt(9)` |
| `NullPointerException` | Cridar un mètode d'una variable que val `null` | `String s = null; s.length();` |
| `NumberFormatException` | Convertir a número un text que no ho és | `Integer.parseInt("set")` |
| `InputMismatchException` | El `Scanner` llegeix un tipus que no esperava | `nextInt()` quan l'usuari escriu `hola` |
| `ClassCastException` | Convertir un objecte a una classe que no és la seva | `(Ca) unMoix` |
| `IllegalArgumentException` | Un mètode rep un argument no vàlid | La llancen moltes funcions de Java, i també les teves (apartat 4.9) |

### 4.7.2. La jerarquia de les excepcions

Les excepcions són objectes, i les seves classes formen una jerarquia d'herència:

```mermaid
classDiagram
    Throwable <|-- Error
    Throwable <|-- Exception
    Exception <|-- IOException
    Exception <|-- RuntimeException
    RuntimeException <|-- ArithmeticException
    RuntimeException <|-- NullPointerException
    RuntimeException <|-- IllegalArgumentException
    RuntimeException <|-- IndexOutOfBoundsException
    IllegalArgumentException <|-- NumberFormatException
    IndexOutOfBoundsException <|-- ArrayIndexOutOfBoundsException
    Error <|-- StackOverflowError
    class Throwable {
        +getMessage() String
        +printStackTrace() void
    }
```

- Els **`Error`** són problemes greus de la màquina virtual (com el `StackOverflowError` de la recursivitat infinita) que un programa normal no ha d'intentar gestionar.
- Les **`RuntimeException`** (excepcions *no comprovades*) solen ser errors de programació: un índex mal calculat, una variable `null`. El compilador no obliga a gestionar-les; el que s'ha de fer és corregir el codi.
- La resta d'**`Exception`** (excepcions *comprovades*, com `IOException`, en llegir fitxers) són problemes externs que poden passar encara que el codi estigui bé. El compilador **obliga** a gestionar-les o a declarar-les amb `throws` (apartat 4.9).

## 4.8. Gestionar excepcions: `try`, `catch` i `finally`

> **Vídeo:** [lliçó 69, «Manejo de excepciones»](https://youtu.be/JOAqpdM36wI?t=27690)

Per gestionar una excepció, el codi que pot fallar es posa dins un bloc `try`, i el que s'ha de fer si falla, dins un bloc `catch`. És l'equivalent del `try` / `except` de Python:

=== "Python"

    ```python
    try:
        edat = int(text)
    except ValueError:
        print("Això no és un número")
    ```

=== "Java"

    ```java
    try {
        int edat = Integer.parseInt(text);
    } catch (NumberFormatException e) {
        System.out.println("Això no és un número");
    }
    ```

Si dins el `try` es produeix una excepció, l'execució salta immediatament al `catch` corresponent; la resta del `try` no s'executa. Si no es produeix cap excepció, el `catch` no s'executa. En tots dos casos, el programa continua després del bloc.

```java
public class ProvaTry {

    public static void main(String[] args) {
        String[] entrades = {"17", "disset", "-3"};
        for (String text : entrades) {
            try {
                int edat = Integer.parseInt(text);
                System.out.println("Edat llegida: " + edat);
            } catch (NumberFormatException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        System.out.println("El programa continua");
    }
}
```

```text
Edat llegida: 17
Error: For input string: "disset"
Edat llegida: -3
El programa continua
```

`e` és l'objecte excepció: `e.getMessage()` en torna el missatge i `e.printStackTrace()` mostra la traça completa, útil mentre es programa.

### 4.8.1. Diversos `catch` i `finally`

Un `try` pot tenir diversos `catch`, un per a cada tipus d'excepció. Java prova els `catch` per ordre i executa el primer que coincideix (per herència: un `catch (RuntimeException e)` captura també una `ArithmeticException`). Per això els més concrets han d'anar primer. Si dos tipus es tracten igual, es poden ajuntar amb `|`.

El bloc **`finally`** s'executa **sempre**, s'hagi produït o no una excepció, i fins i tot si dins el `try` hi ha un `return`. Serveix per alliberar recursos: tancar fitxers, connexions...

```java
public class ProvaCatch {

    static void prova(int[] v, int posicio, int divisor) {
        try {
            int resultat = v[posicio] / divisor;
            System.out.println("Resultat: " + resultat);
        } catch (ArithmeticException e) {
            System.out.println("No es pot dividir per zero");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("La posició " + posicio + " no existeix");
        } finally {
            System.out.println("  (fi de la prova)");
        }
    }

    public static void main(String[] args) {
        int[] dades = {10, 20, 30};
        prova(dades, 1, 4);
        prova(dades, 1, 0);
        prova(dades, 7, 2);
    }
}
```

```text
Resultat: 5
  (fi de la prova)
No es pot dividir per zero
  (fi de la prova)
La posició 7 no existeix
  (fi de la prova)
```

!!! warning "No capturis per capturar"
    Un `catch (Exception e) { }` buit «amaga» tots els errors: el programa no s'atura, però tampoc no saps què ha fallat. Captura només les excepcions que saps tractar, i fes alguna cosa útil al `catch`: avisar l'usuari, tornar a demanar la dada, fer servir un valor per defecte... Les `NullPointerException` i les `ArrayIndexOutOfBoundsException`, en general, no s'han de capturar: s'han d'evitar corregint el codi.

### 4.8.2. Llegir números del teclat de manera segura

L'ús més habitual de les excepcions en programes senzills és validar el que escriu l'usuari:

```java
import java.util.Scanner;

public class LecturaSegura {

    static int llegeixEnter(Scanner teclat, String pregunta) {
        while (true) {
            System.out.print(pregunta);
            String linia = teclat.nextLine();
            try {
                return Integer.parseInt(linia.trim());
            } catch (NumberFormatException e) {
                System.out.println("«" + linia + "» no és un número enter. Torna-ho a provar.");
            }
        }
    }

    public static void main(String[] args) {
        Scanner teclat = new Scanner(System.in);
        int edat = llegeixEnter(teclat, "Edat: ");
        System.out.println("L'any que ve en tendràs " + (edat + 1));
        teclat.close();
    }
}
```

Si l'usuari escriu `disset`, després `17,5` i finalment `17`:

```text
Edat: disset
«disset» no és un número enter. Torna-ho a provar.
Edat: 17,5
«17,5» no és un número enter. Torna-ho a provar.
Edat: 17
L'any que ve en tendràs 18
```

Llegir tota la línia amb `nextLine()` i convertir-la amb `parseInt` evita els problemes de `nextInt()`: si l'usuari escriu lletres, `nextInt()` llança una `InputMismatchException` però deixa el text pendent, i el següent `nextInt()` torna a fallar indefinidament.

!!! example "Exercici 4.9"
    Escriu un programa que provoqui, i capturi, cadascuna d'aquestes excepcions, mostrant un missatge diferent per a cada una:

    1. Accedir a la posició 5 d'un array de 3 elements.
    2. Cridar `length()` d'una cadena que val `null`.
    3. Convertir `"3,14"` a `double` amb `Double.parseDouble`.
    4. Obtenir l'element 2 d'un `ArrayList` buit.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class QuatreExcepcions {

            public static void main(String[] args) {
                try {
                    int[] v = new int[3];
                    v[5] = 1;
                } catch (ArrayIndexOutOfBoundsException e) {
                    System.out.println("1. Array: " + e.getMessage());
                }

                try {
                    String s = null;
                    System.out.println(s.length());
                } catch (NullPointerException e) {
                    System.out.println("2. La cadena és null");
                }

                try {
                    double d = Double.parseDouble("3,14");
                } catch (NumberFormatException e) {
                    System.out.println("3. Format: " + e.getMessage());
                }

                try {
                    ArrayList<String> buida = new ArrayList<>();
                    buida.get(2);
                } catch (IndexOutOfBoundsException e) {
                    System.out.println("4. Llista: " + e.getMessage());
                }
            }
        }
        ```

        ```text
        1. Array: Index 5 out of bounds for length 3
        2. La cadena és null
        3. Format: For input string: "3,14"
        4. Llista: Index 2 out of bounds for length 0
        ```

        `Double.parseDouble` sempre fa servir el punt decimal, sigui quina sigui la configuració regional: per això `"3,14"` falla. (`Scanner`, en canvi, sí que segueix la configuració regional, com vas veure a l'apartat 1.6.)

!!! example "Exercici 4.10"
    Escriu una funció `divideix(String a, String b)` que rebi dos textos, els converteixi a enters i torni el resultat de la divisió entera com a text. Si algun no és un número, ha de tornar `"Error: dada no numèrica"`; si el divisor és zero, `"Error: divisió per zero"`. Fes servir un `finally` per mostrar sempre `Operació acabada`.

    ??? success "Solució"
        ```java
        public class DivideixText {

            static String divideix(String a, String b) {
                try {
                    int x = Integer.parseInt(a);
                    int y = Integer.parseInt(b);
                    return String.valueOf(x / y);
                } catch (NumberFormatException e) {
                    return "Error: dada no numèrica";
                } catch (ArithmeticException e) {
                    return "Error: divisió per zero";
                } finally {
                    System.out.println("Operació acabada");
                }
            }

            public static void main(String[] args) {
                System.out.println(divideix("17", "5"));
                System.out.println(divideix("17", "cinc"));
                System.out.println(divideix("17", "0"));
            }
        }
        ```

        ```text
        Operació acabada
        3
        Operació acabada
        Error: dada no numèrica
        Operació acabada
        Error: divisió per zero
        ```

        Fixa't en l'ordre de la sortida: el `finally` s'executa **abans** que el resultat arribi al `main`, encara que el `return` sigui dins el `try` o el `catch`.

## 4.9. Llançar excepcions: `throw` i `throws`

> **Vídeo:** [lliçó 70, «Lanzamiento de excepciones»](https://youtu.be/JOAqpdM36wI?t=28611)

Els teus mètodes també poden llançar excepcions quan reben dades que no poden tractar. Es fa amb **`throw`** seguit d'un objecte excepció. És més net que tornar un valor especial (com −1) o mostrar un missatge: qui crida el mètode decideix què fer amb l'error.

```java
public class ProvaThrow {

    static double arrelQuadrada(double x) {
        if (x < 0) {
            throw new IllegalArgumentException("No es pot calcular l'arrel d'un negatiu: " + x);
        }
        return Math.sqrt(x);
    }

    public static void main(String[] args) {
        System.out.println(arrelQuadrada(16));
        try {
            System.out.println(arrelQuadrada(-4));
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

```text
4.0
Error: No es pot calcular l'arrel d'un negatiu: -4.0
```

Un ús molt habitual és als constructors i als *setters*, per impedir que es creïn objectes amb dades incorrectes. Compara-ho amb la unitat 3, on els *setters* simplement mostraven un avís i deixaven el valor anterior: amb una excepció, qui ha cridat el mètode s'assabenta que alguna cosa ha anat malament.

### 4.9.1. `throws`: declarar que un mètode pot llançar una excepció

Si un mètode pot llançar una excepció **comprovada** (apartat 4.7.2) i no la gestiona, ho ha de declarar a la capçalera amb **`throws`**. Així, el compilador obliga qui el crida a fer-hi un `try`/`catch` o a declarar-la també:

```java
static String llegeixFitxer(String nom) throws java.io.IOException {
    return java.nio.file.Files.readString(java.nio.file.Path.of(nom));
}
```

Les excepcions no comprovades (`RuntimeException` i les seves subclasses) també es poden declarar amb `throws`, com a documentació, però no és obligatori.

!!! example "Exercici 4.11"
    Modifica la classe `Producte` de la unitat 3 perquè el constructor i el *setter* del preu llancin una `IllegalArgumentException` si el preu no és més gran que 0, i perquè el nom no pugui ser `null` ni buit. Prova-ho amb un producte correcte i dos d'incorrectes.

    ??? success "Solució"
        ```java
        public class ProvaProducteExc {

            public static void main(String[] args) {
                String[][] dades = {{"Llibreta", "2.5"}, {"Goma", "-1"}, {"", "3"}};
                for (String[] d : dades) {
                    try {
                        Producte p = new Producte(d[0], Double.parseDouble(d[1]));
                        System.out.println("Creat: " + p);
                    } catch (IllegalArgumentException e) {
                        System.out.println("No s'ha creat: " + e.getMessage());
                    }
                }
            }
        }

        class Producte {
            private String nom;
            private double preu;

            public Producte(String nom, double preu) {
                if (nom == null || nom.isBlank()) {
                    throw new IllegalArgumentException("el nom no pot ser buit");
                }
                this.nom = nom;
                setPreu(preu);
            }

            public void setPreu(double preu) {
                if (preu <= 0) {
                    throw new IllegalArgumentException("preu no vàlid (" + preu + ")");
                }
                this.preu = preu;
            }

            @Override
            public String toString() {
                return nom + " a " + preu + " €";
            }
        }
        ```

        ```text
        Creat: Llibreta a 2.5 €
        No s'ha creat: preu no vàlid (-1.0)
        No s'ha creat: el nom no pot ser buit
        ```

        Si el constructor llança una excepció, l'objecte no es crea: és impossible tenir un `Producte` amb un preu negatiu.

## 4.10. Excepcions personalitzades

> **Vídeo:** [lliçó 71, «Excepciones personalizadas»](https://youtu.be/JOAqpdM36wI?t=29201) · [lliçó 72, «Ejercicios: Excepciones»](https://youtu.be/JOAqpdM36wI?t=29721)

Pots crear les teves pròpies excepcions per representar errors del teu domini: `SaldoInsuficientException`, `PlaçaOcupadaException`... Només cal una classe que hereti d'`Exception` (comprovada) o de `RuntimeException` (no comprovada). Per conveni, el nom acaba en `Exception`. Com que són classes, poden tenir atributs amb informació sobre l'error.

```java
public class ProvaCaixer {

    public static void main(String[] args) {
        Compte c = new Compte(100);
        double[] retirades = {30, 90, 50};
        for (double q : retirades) {
            try {
                c.retira(q);
                System.out.println("Retirats " + q + " €. Saldo: " + c.getSaldo() + " €");
            } catch (SaldoInsuficientException e) {
                System.out.println(e.getMessage() + " Et falten " + e.getFalta() + " €.");
            }
        }
    }
}

class SaldoInsuficientException extends Exception {
    private final double falta;

    public SaldoInsuficientException(double falta) {
        super("Saldo insuficient.");          // missatge per a getMessage()
        this.falta = falta;
    }

    public double getFalta() {
        return falta;
    }
}

class Compte {
    private double saldo;

    public Compte(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void retira(double q) throws SaldoInsuficientException {
        if (q > saldo) {
            throw new SaldoInsuficientException(q - saldo);
        }
        saldo -= q;
    }
}
```

```text
Retirats 30.0 €. Saldo: 70.0 €
Saldo insuficient. Et falten 20.0 €.
Retirats 50.0 €. Saldo: 20.0 €
```

Com que `SaldoInsuficientException` hereta d'`Exception`, és comprovada: `retira` l'ha de declarar amb `throws`, i si el `main` la cridàs sense `try`/`catch`, el programa no compilaria. Així és impossible oblidar-se de tractar el cas.

!!! example "Exercici 4.12"
    Crea una excepció comprovada `TemperaturaForaDeRangException` que guardi la temperatura rebutjada. Crea una classe `Sensor` amb el mètode `registra(double t)` que la llanci si `t` és menor que −50 o major que 60, i que guardi les temperatures vàlides en una llista. Registra una sèrie de lectures i, al final, mostra la mitjana de les vàlides i quantes s'han rebutjat.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaSensor {

            public static void main(String[] args) {
                Sensor s = new Sensor();
                double[] lectures = {21.5, 22, 99.9, 23.5, -80, 22.5};
                int rebutjades = 0;
                for (double t : lectures) {
                    try {
                        s.registra(t);
                    } catch (TemperaturaForaDeRangException e) {
                        System.out.println(e.getMessage());
                        rebutjades++;
                    }
                }
                System.out.printf("Mitjana: %.2f °C (%d rebutjades)%n", s.mitjana(), rebutjades);
            }
        }

        class TemperaturaForaDeRangException extends Exception {
            private final double temperatura;

            public TemperaturaForaDeRangException(double temperatura) {
                super("Lectura fora de rang: " + temperatura + " °C");
                this.temperatura = temperatura;
            }

            public double getTemperatura() {
                return temperatura;
            }
        }

        class Sensor {
            private final ArrayList<Double> valides = new ArrayList<>();

            public void registra(double t) throws TemperaturaForaDeRangException {
                if (t < -50 || t > 60) {
                    throw new TemperaturaForaDeRangException(t);
                }
                valides.add(t);
            }

            public double mitjana() {
                double suma = 0;
                for (double t : valides) suma += t;
                return valides.isEmpty() ? 0 : suma / valides.size();
            }
        }
        ```

        ```text
        Lectura fora de rang: 99.9 °C
        Lectura fora de rang: -80.0 °C
        Mitjana: 22,38 °C (2 rebutjades)
        ```

## 4.11. Depuració d'errors

> **Vídeo:** [lliçó 73, «Depuración de errores»](https://youtu.be/JOAqpdM36wI?t=29772)

Hi ha tres tipus d'errors, i cada un es troba d'una manera diferent:

| Tipus | Quan apareix | Com es detecta | Exemple |
| --- | --- | --- | --- |
| **De compilació** | En compilar | El compilador indica la línia i el motiu | Falta un `;`, un tipus incorrecte |
| **D'execució** | Mentre s'executa | El programa s'atura amb una excepció i una traça | Divisió per zero, `null` |
| **De lògica** | Mai no «apareix» | El programa funciona però dona un resultat incorrecte | `<` en lloc de `<=`, una mitjana amb divisió entera |

Els errors de lògica són els més difícils de trobar, perquè no hi ha cap missatge. Per trobar-los hi ha dues tècniques:

- Afegir `System.out.println` temporals per veure els valors de les variables en punts clau. És ràpid, però omple el codi de línies que després s'han d'esborrar.
- Fer servir el **depurador** (*debugger*) de l'editor, que permet aturar el programa en una línia i executar-lo pas a pas mirant el valor de cada variable.

### 4.11.1. El depurador de VS Code

1. **Posa un punt d'aturada** (*breakpoint*): fes clic al marge esquerre, just abans del número de línia. Hi apareixerà un punt vermell.
2. **Engega la depuració**: prem **Debug** damunt el `main` (en lloc de **Run**), o la tecla ++f5++. El programa s'executa normalment fins que arriba al punt d'aturada, i s'hi atura **abans** d'executar aquella línia.
3. **Mira les variables**: al panell **Variables** de l'esquerra hi ha el valor de totes les variables en aquell moment. Si passes el ratolí per damunt d'una variable al codi, també en veus el valor. Al panell **Watch** pots escriure expressions perquè es calculin a cada pas (per exemple, `suma / i`).
4. **Avança**:

    | Botó | Tecla | Què fa |
    | --- | --- | --- |
    | *Continue* | ++f5++ | Continua fins al següent punt d'aturada |
    | *Step Over* | ++f10++ | Executa la línia actual i s'atura a la següent; si la línia crida una funció, l'executa sencera |
    | *Step Into* | ++f11++ | Si la línia crida una funció teva, hi entra i s'atura a la primera línia |
    | *Step Out* | ++shift+f11++ | Acaba la funció actual i torna a qui l'ha cridada |
    | *Stop* | ++shift+f5++ | Atura la depuració |

5. El panell **Call Stack** mostra la pila de crides: és especialment útil per seguir funcions recursives (unitat 2).

Un punt d'aturada també pot ser **condicional**: fes-hi clic amb el botó dret, tria *Edit Breakpoint* i escriu una condició (per exemple, `i == 50`). El programa només s'hi aturarà quan es compleixi. És molt útil dins bucles llargs.

!!! example "Exercici 4.13"
    Aquest programa hauria de calcular la mitjana de les notes aprovades, però mostra un resultat incorrecte. No té cap error de compilació ni d'execució. Fes servir el depurador (o `println` temporals) per trobar els **dos** errors de lògica i corregeix-los.

    ```java
    public class MitjanaAprovats {

        public static void main(String[] args) {
            double[] notes = {6.5, 4, 8, 5, 3.5, 9};
            double suma = 0;
            int aprovats = 0;
            for (int i = 1; i < notes.length; i++) {
                if (notes[i] > 5) {
                    suma += notes[i];
                    aprovats++;
                }
            }
            System.out.println("Mitjana dels aprovats: " + suma / aprovats);
        }
    }
    ```

    Resultat esperat: 6,5 + 8 + 5 + 9 = 28,5, entre 4 aprovats = 7,125.

    ??? success "Solució"
        El programa erroni mostra:

        ```text
        Mitjana dels aprovats: 8.5
        ```

        1. El bucle comença per `i = 1` i se salta la primera nota (6,5). Ha de començar per `i = 0` (o, millor, fer servir un *for-each*, que no pot tenir aquest error).
        2. La condició `notes[i] > 5` deixa fora el 5, que és un aprovat. Ha de ser `>=`.

        Amb un punt d'aturada a la línia de l'`if` i mirant `i` i `notes[i]` a cada volta, es veu que la primera volta ja té `i = 1`, i que quan `notes[i]` val 5 no s'entra a l'`if`.

        ```java
        public class MitjanaAprovatsBe {

            public static void main(String[] args) {
                double[] notes = {6.5, 4, 8, 5, 3.5, 9};
                double suma = 0;
                int aprovats = 0;
                for (double nota : notes) {
                    if (nota >= 5) {
                        suma += nota;
                        aprovats++;
                    }
                }
                System.out.println("Mitjana dels aprovats: " + suma / aprovats);
            }
        }
        ```

        ```text
        Mitjana dels aprovats: 7.125
        ```

!!! example "Exercici 4.14"
    Llegeix aquesta traça de la pila (la primera línia, `Hola, P.`, és la sortida normal del programa) i respon: quin tipus d'error és? En quin mètode i en quina línia s'ha produït? Quin mètode l'ha cridat, i des de quina línia?

    ```text
    Hola, P.
    Exception in thread "main" java.lang.StringIndexOutOfBoundsException: Index 0 out of bounds for length 0
        at java.base/jdk.internal.util.Preconditions$1.apply(Preconditions.java:55)
        at java.base/jdk.internal.util.Preconditions$1.apply(Preconditions.java:52)
        at java.base/jdk.internal.util.Preconditions$4.apply(Preconditions.java:213)
        at java.base/jdk.internal.util.Preconditions$4.apply(Preconditions.java:210)
        at java.base/jdk.internal.util.Preconditions.outOfBounds(Preconditions.java:98)
        at java.base/jdk.internal.util.Preconditions.outOfBoundsCheckIndex(Preconditions.java:106)
        at java.base/jdk.internal.util.Preconditions.checkIndex(Preconditions.java:302)
        at java.base/java.lang.String.checkIndex(String.java:4822)
        at java.base/java.lang.StringLatin1.charAt(StringLatin1.java:46)
        at java.base/java.lang.String.charAt(String.java:1544)
        at TracaLlarga.inicial(TracaLlarga.java:4)
        at TracaLlarga.saluda(TracaLlarga.java:8)
        at TracaLlarga.main(TracaLlarga.java:13)
    ```

    ??? success "Solució"
        - És una `StringIndexOutOfBoundsException`: s'ha intentat accedir a la posició 0 d'una cadena buida (`length 0`).
        - S'ha produït al mètode `inicial`, a la línia 4 de `TracaLlarga.java`. (Les línies de dalt, amb `java.base`, són de dins la biblioteca de Java; el primer codi **teu** que apareix és on has de mirar.)
        - `inicial` l'ha cridat el mètode `saluda`, des de la línia 8, i `saluda` l'ha cridat `main`, des de la línia 13.

        El programa que ha produït aquesta traça és:

        ```java
        public class TracaLlarga {

            static char inicial(String nom) {
                return nom.charAt(0);
            }

            static void saluda(String nom) {
                System.out.println("Hola, " + inicial(nom) + ".");
            }

            public static void main(String[] args) {
                saluda("Pere");
                saluda("");
            }
        }
        ```

        L'error és que `inicial` no comprova que el nom no sigui buit.

## 4.12. Repte

!!! example "Repte 4.3. Reserves de l'aula d'informàtica"
    L'aula d'informàtica es reserva per franges horàries (de la 1a a la 6a hora) de dilluns a divendres. Programa:

    - Una excepció comprovada `ReservaException` amb dues subclasses: `FranjaNoValidaException` (dia o hora fora de rang) i `FranjaOcupadaException` (que guardi qui té reservada la franja).
    - Una classe `Aula` amb una matriu `String[5][6]` (dia, hora) i els mètodes:
        - `reserva(int dia, int hora, String professor)`, que llanci l'excepció corresponent.
        - `allibera(int dia, int hora)`, que llanci `FranjaNoValidaException` si la franja no és vàlida.
        - `mostra()`, que mostri la graella de la setmana.
    - Un `main` que intenti fer una sèrie de reserves (algunes incorrectes), mostri un missatge per a cada una, i mostri la graella al final. Els dies i les hores, per a l'usuari, comencen per 1.

    ??? success "Solució"
        ```java
        public class Reserves {

            public static void main(String[] args) {
                Aula aula = new Aula();
                Object[][] peticions = {
                    {1, 3, "Miquel"}, {1, 3, "Neus"}, {2, 1, "Neus"},
                    {6, 2, "Pere"}, {5, 6, "Pere"}, {3, 0, "Joana"}
                };
                for (Object[] p : peticions) {
                    int dia = (int) p[0];
                    int hora = (int) p[1];
                    String prof = (String) p[2];
                    try {
                        aula.reserva(dia, hora, prof);
                        System.out.println("Reservat: dia " + dia + ", hora " + hora + " per a " + prof);
                    } catch (FranjaOcupadaException e) {
                        System.out.println(e.getMessage() + " (la té " + e.getOcupant() + ")");
                    } catch (ReservaException e) {
                        System.out.println(e.getMessage());
                    }
                }
                aula.mostra();
            }
        }

        class ReservaException extends Exception {
            public ReservaException(String missatge) {
                super(missatge);
            }
        }

        class FranjaNoValidaException extends ReservaException {
            public FranjaNoValidaException(int dia, int hora) {
                super("Franja no vàlida: dia " + dia + ", hora " + hora);
            }
        }

        class FranjaOcupadaException extends ReservaException {
            private final String ocupant;

            public FranjaOcupadaException(int dia, int hora, String ocupant) {
                super("Franja ocupada: dia " + dia + ", hora " + hora);
                this.ocupant = ocupant;
            }

            public String getOcupant() {
                return ocupant;
            }
        }

        class Aula {
            private static final String[] DIES = {"Dl", "Dt", "Dc", "Dj", "Dv"};
            private final String[][] graella = new String[5][6];

            private void comprova(int dia, int hora) throws FranjaNoValidaException {
                if (dia < 1 || dia > 5 || hora < 1 || hora > 6) {
                    throw new FranjaNoValidaException(dia, hora);
                }
            }

            public void reserva(int dia, int hora, String professor) throws ReservaException {
                comprova(dia, hora);
                String actual = graella[dia - 1][hora - 1];
                if (actual != null) {
                    throw new FranjaOcupadaException(dia, hora, actual);
                }
                graella[dia - 1][hora - 1] = professor;
            }

            public void allibera(int dia, int hora) throws FranjaNoValidaException {
                comprova(dia, hora);
                graella[dia - 1][hora - 1] = null;
            }

            public void mostra() {
                System.out.print("    ");
                for (int h = 1; h <= 6; h++) {
                    System.out.printf("%-8s", h + "a");
                }
                System.out.println();
                for (int d = 0; d < 5; d++) {
                    System.out.printf("%-4s", DIES[d]);
                    for (int h = 0; h < 6; h++) {
                        System.out.printf("%-8s", graella[d][h] == null ? "·" : graella[d][h]);
                    }
                    System.out.println();
                }
            }
        }
        ```

        ```text
        Reservat: dia 1, hora 3 per a Miquel
        Franja ocupada: dia 1, hora 3 (la té Miquel)
        Reservat: dia 2, hora 1 per a Neus
        Franja no vàlida: dia 6, hora 2
        Reservat: dia 5, hora 6 per a Pere
        Franja no vàlida: dia 3, hora 0
            1a      2a      3a      4a      5a      6a
        Dl  ·       ·       Miquel  ·       ·       ·
        Dt  Neus    ·       ·       ·       ·       ·
        Dc  ·       ·       ·       ·       ·       ·
        Dj  ·       ·       ·       ·       ·       ·
        Dv  ·       ·       ·       ·       ·       Pere
        ```

        - Gràcies a la jerarquia, el `main` pot tractar l'ocupació de manera especial (per mostrar qui té la franja) i totes les altres `ReservaException` amb un sol `catch`. L'ordre és important: el `catch` de la subclasse ha d'anar abans del de la superclasse; si no, el compilador dona error perquè el segon `catch` mai no es podria executar.
        - `reserva` declara `throws ReservaException`, que inclou les dues subclasses.
        - El mètode privat `comprova` evita repetir la validació a `reserva` i `allibera`.
        - Les peticions es guarden en un `Object[][]` per tenir números i textos junts; és una drecera per a la prova, i cal convertir cada element al seu tipus amb `(int)` o `(String)`. En un programa real, cada petició seria un objecte d'una classe `Peticio`.

## 4.13. Exercicis de repàs

Al [banc d'exercicis de la unitat](u4-exercicis.md) en trobaràs 30 més, ordenats per tipus (llegeix i preveu, troba l'error, programes) i per dificultat (★ a ★★★).

!!! example "Repàs 4.11. Quin tipus d'error?"
    Classifica cada error com a error de compilació, d'execució o de lògica:

    1. Escriure `Sistem.out.println`.
    2. Calcular el preu amb descompte com a `preu * descompte` en lloc de `preu * (1 - descompte)`.
    3. Llegir la posició `llista.size()` d'una llista.
    4. Assignar un `double` a una variable `int` sense càsting.
    5. Un bucle `while` que no acaba mai perquè no s'actualitza la variable de la condició.
    6. Llegir un número amb `Integer.parseInt` d'un text que l'usuari ha deixat buit.

    ??? success "Solució"
        1. Compilació (`Sistem` no existeix).
        2. Lògica: el programa funciona, però el resultat és incorrecte.
        3. Execució: `IndexOutOfBoundsException`, perquè l'última posició és `size() - 1`.
        4. Compilació (*possible lossy conversion from double to int*).
        5. Lògica: no hi ha cap missatge; el programa no acaba.
        6. Execució: `NumberFormatException`.

!!! example "Repàs 4.12. Què mostra?"
    Sense executar-lo, digues què mostra aquest programa.

    ```java
    public class QueMostraExc {

        static int f(int x) {
            try {
                System.out.println("try " + x);
                int r = 10 / x;
                return r;
            } catch (ArithmeticException e) {
                System.out.println("catch");
                return -1;
            } finally {
                System.out.println("finally");
            }
        }

        public static void main(String[] args) {
            System.out.println(f(2));
            System.out.println(f(0));
        }
    }
    ```

    ??? success "Solució"
        ```text
        try 2
        finally
        5
        try 0
        catch
        finally
        -1
        ```

        El `finally` s'executa en tots dos casos, abans que el valor de retorn arribi al `main`.

!!! example "Repàs 4.13. Sumar els números d'un text"
    Escriu una funció `sumaNumeros(String text)` que rebi un text amb paraules separades per espais (per exemple, `"3 gats 5 cans 2,5 moixos 4"`), sumi les que són números enters i ignori la resta. Fes-ho amb `try`/`catch` dins el bucle.

    ??? success "Solució"
        ```java
        public class SumaNumeros {

            static int sumaNumeros(String text) {
                int suma = 0;
                for (String paraula : text.split(" ")) {
                    try {
                        suma += Integer.parseInt(paraula);
                    } catch (NumberFormatException e) {
                        // no és un número enter: s'ignora
                    }
                }
                return suma;
            }

            public static void main(String[] args) {
                System.out.println(sumaNumeros("3 gats 5 cans 2,5 moixos 4"));
            }
        }
        ```

        ```text
        12
        ```

        Aquest és un dels pocs casos en què un `catch` buit té sentit: ignorar les paraules no numèriques és justament el que es demana. Per deixar-ho clar, s'hi posa un comentari.

!!! example "Repàs 4.14. Contrasenya"
    Crea una excepció no comprovada `ContrasenyaFeblaException` i una funció `validaContrasenya(String c)` que la llanci, amb un missatge diferent, si la contrasenya té menys de 8 caràcters, si no té cap xifra o si no té cap majúscula. Prova-la amb `"hola"`, `"holaholahola"`, `"holahola1"` i `"Holahola1"`.

    ??? success "Solució"
        ```java
        public class ProvaContrasenya {

            static void validaContrasenya(String c) {
                if (c.length() < 8) {
                    throw new ContrasenyaFeblaException("ha de tenir almenys 8 caràcters");
                }
                boolean xifra = false, majuscula = false;
                for (char ch : c.toCharArray()) {
                    if (Character.isDigit(ch)) xifra = true;
                    if (Character.isUpperCase(ch)) majuscula = true;
                }
                if (!xifra) throw new ContrasenyaFeblaException("ha de tenir alguna xifra");
                if (!majuscula) throw new ContrasenyaFeblaException("ha de tenir alguna majúscula");
            }

            public static void main(String[] args) {
                for (String c : new String[] {"hola", "holaholahola", "holahola1", "Holahola1"}) {
                    try {
                        validaContrasenya(c);
                        System.out.println(c + ": vàlida");
                    } catch (ContrasenyaFeblaException e) {
                        System.out.println(c + ": " + e.getMessage());
                    }
                }
            }
        }

        class ContrasenyaFeblaException extends RuntimeException {
            public ContrasenyaFeblaException(String missatge) {
                super(missatge);
            }
        }
        ```

        ```text
        hola: ha de tenir almenys 8 caràcters
        holaholahola: ha de tenir alguna xifra
        holahola1: ha de tenir alguna majúscula
        Holahola1: vàlida
        ```

        Com que hereta de `RuntimeException`, `validaContrasenya` no necessita `throws`. Seria igualment correcte fer-la comprovada; la decisió depèn de si vols obligar qui crida la funció a tractar l'error.

!!! example "Repàs 4.15. Inici de sessió"
    Crea una excepció comprovada `LoginException` i una classe `SistemaLogin` amb un `HashMap<String, String>` d'usuaris i contrasenyes. El mètode `entra(String usuari, String contrasenya)` ha de llançar `LoginException` si l'usuari no existeix o la contrasenya no coincideix, però amb el **mateix** missatge en tots dos casos. Després de 3 intents fallits seguits del mateix usuari, el compte queda bloquejat i el missatge ha de ser diferent.

    ??? success "Solució"
        ```java
        import java.util.HashMap;

        public class ProvaLogin {

            public static void main(String[] args) {
                SistemaLogin s = new SistemaLogin();
                s.afegeix("aina", "Secret123");
                String[][] intents = {
                    {"pere", "x"}, {"aina", "secret123"}, {"aina", "Secret123"},
                    {"aina", "a"}, {"aina", "b"}, {"aina", "c"}, {"aina", "Secret123"}
                };
                for (String[] i : intents) {
                    try {
                        s.entra(i[0], i[1]);
                        System.out.println(i[0] + ": benvingut/da");
                    } catch (LoginException e) {
                        System.out.println(i[0] + ": " + e.getMessage());
                    }
                }
            }
        }

        class LoginException extends Exception {
            public LoginException(String missatge) {
                super(missatge);
            }
        }

        class SistemaLogin {
            private static final int MAX_INTENTS = 3;
            private final HashMap<String, String> usuaris = new HashMap<>();
            private final HashMap<String, Integer> fallades = new HashMap<>();

            public void afegeix(String usuari, String contrasenya) {
                usuaris.put(usuari, contrasenya);
            }

            public void entra(String usuari, String contrasenya) throws LoginException {
                if (fallades.getOrDefault(usuari, 0) >= MAX_INTENTS) {
                    throw new LoginException("compte bloquejat");
                }
                String correcta = usuaris.get(usuari);
                if (correcta == null || !correcta.equals(contrasenya)) {
                    fallades.put(usuari, fallades.getOrDefault(usuari, 0) + 1);
                    throw new LoginException("usuari o contrasenya incorrectes");
                }
                fallades.put(usuari, 0);
            }
        }
        ```

        ```text
        pere: usuari o contrasenya incorrectes
        aina: usuari o contrasenya incorrectes
        aina: benvingut/da
        aina: usuari o contrasenya incorrectes
        aina: usuari o contrasenya incorrectes
        aina: usuari o contrasenya incorrectes
        aina: compte bloquejat
        ```

        - El missatge és el mateix si l'usuari no existeix i si la contrasenya és incorrecta: si fossin diferents, un atacant podria esbrinar quins usuaris existeixen.
        - En un sistema real, les contrasenyes no es guarden mai en clar, sinó transformades amb una funció de resum (*hash*) segura.

!!! example "Repàs 4.16. Explica-ho"
    Respon breument:

    1. Què és una excepció i què passa si ningú no la gestiona?
    2. Quina diferència hi ha entre una excepció comprovada i una de no comprovada?
    3. Per a què serveix `finally`?
    4. Quina diferència hi ha entre `throw` i `throws`?
    5. Per què és mala idea un `catch (Exception e) { }` buit?
    6. Per a què serveix un punt d'aturada?

    ??? success "Solució"
        1. Un objecte que representa un error que interromp l'execució normal. Si ningú no la captura, el programa s'atura i mostra la traça de la pila.
        2. Les comprovades (subclasses d'`Exception` que no són `RuntimeException`) s'han de capturar o declarar amb `throws`, o el programa no compila; representen problemes externs. Les no comprovades (`RuntimeException`) no ho exigeixen i solen indicar errors de programació.
        3. Per executar codi que s'ha de fer sempre, hi hagi hagut error o no, com tancar un fitxer o una connexió.
        4. `throw` llança una excepció en un punt concret del codi (`throw new ...`); `throws` es posa a la capçalera d'un mètode per declarar quines excepcions pot llançar.
        5. Perquè amaga qualsevol error, fins i tot els que no esperaves, i el programa continua en un estat incorrecte sense que ningú se n'assabenti.
        6. Per aturar el programa en una línia concreta durant la depuració i examinar el valor de les variables, i a partir d'allà executar-lo pas a pas.

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), lliçons 68 a 73, i del seu repositori de codi [mouredev/hello-java](https://github.com/mouredev/hello-java) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi; els exemples, les explicacions i els exercicis són propis i en català. Les instruccions del depurador segueixen la [documentació de Java a VS Code](https://code.visualstudio.com/docs/java/java-debugging), i no la d'IntelliJ IDEA que fa servir el vídeo. Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana; les traces de la pila són les que produeix aquesta versió.
