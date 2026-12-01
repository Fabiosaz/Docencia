# Unitat 2. Funcions, recursivitat i llibreries

Fins ara, tot el codi dels programes Java anava dins el `main`. Quan un programa creix, això el fa difícil de llegir, de provar i de reaprofitar. En aquesta unitat aprendràs a dividir-lo en **funcions** (a Java se'n diuen **mètodes**), a fer servir les que ja ofereix Java a les seves llibreries i a resoldre problemes amb una estratègia nova: la **recursivitat**, una funció que es crida a si mateixa.

| Fitxa de la unitat | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | [Unitat 1](u1-java-primers-passos.md) (parts I i II). De PTD I, la unitat 10, Funcions i mòduls |
| **Vídeo** | [Curs «Java y POO» de MoureDev](https://youtu.be/JOAqpdM36wI), lliçons 51 a 55 (uns 25 minuts). Els apartats de llibreries, recursivitat i estratègies de resolució no són al vídeo |
| **Durada orientativa** | 10-12 sessions |
| **Relació amb el currículum** | PTD II, criteris d'avaluació 1.1 (dissenyar solucions a problemes mitjançant algorismes) i 1.2 (programar aplicacions adaptant els algorismes a un llenguatge específic) |

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI?start=18100" title="Curs «Java y POO» de MoureDev, a partir de la lliçó 51" loading="lazy" allowfullscreen></iframe>
</div>

## 2.1. Funcions en Java

> **Vídeo:** [lliçó 51, «Funciones»](https://youtu.be/JOAqpdM36wI?t=18100) · [lliçó 52, «Funciones sin parámetros ni retorno»](https://youtu.be/JOAqpdM36wI?t=18294)

Una funció és un bloc de codi amb nom que fa una tasca concreta i que es pot cridar tantes vegades com calgui. A Java, totes les funcions viuen dins una classe, i per això s'anomenen **mètodes**. Mentre no arribem a la programació orientada a objectes (unitat 3), totes les escriurem amb `static`, com el `main`.

=== "Python"

    ```python
    def saluda():
        print("Bon dia!")

    saluda()
    ```

=== "Java"

    ```java
    public class Funcions {

        static void saluda() {
            System.out.println("Bon dia!");
        }

        public static void main(String[] args) {
            saluda();
            saluda();
        }
    }
    ```

L'estructura de la capçalera d'un mètode és:

```text
static  tipusDeRetorn  nom(tipus1 param1, tipus2 param2, ...)
```

- `static`: de moment, sempre. A la unitat 3 veuràs què vol dir.
- **Tipus de retorn**: el tipus del valor que torna la funció, o `void` (buit) si no en torna cap.
- **Nom**: en `camelCase` i, preferiblement, un verb: `calculaMitjana`, `mostraMenu`, `esParell`.
- **Paràmetres**: entre parèntesis, cadascun amb el seu tipus.

L'ordre dels mètodes dins la classe no importa: el `main` pot anar al principi o al final.

## 2.2. Paràmetres i sobrecàrrega

> **Vídeo:** [lliçó 53, «Funciones con parámetros / Sobrecarga»](https://youtu.be/JOAqpdM36wI?t=18527)

Els **paràmetres** són les dades que rep la funció. Quan la crides, li passes els **arguments**, que han de coincidir en nombre, ordre i tipus:

```java
static void mostraNota(String nom, double nota) {
    System.out.printf("%s: %.1f%n", nom, nota);
}

// ...
mostraNota("Joan", 7.25);    // correcte
mostraNota(7.25, "Joan");    // ERROR de compilació: l'ordre no coincideix
```

### 2.2.1. Sobrecàrrega

A Java, dues funcions es poden dir igual si tenen paràmetres diferents (en nombre o en tipus). És la **sobrecàrrega** (*overloading*), i Java tria quina executar segons els arguments. Python no en té: allà es fan servir valors per defecte.

```java
public class Sobrecarrega {

    static double area(double costat) {                 // quadrat
        return costat * costat;
    }

    static double area(double base, double altura) {    // rectangle
        return base * altura;
    }

    public static void main(String[] args) {
        System.out.println(area(3));
        System.out.println(area(3, 5));
    }
}
```

```text
9.0
15.0
```

### 2.2.2. Pas per valor: primitius i arrays

Quan passes una variable a una funció, Java li passa una **còpia del valor**. Amb els tipus primitius, això vol dir que la funció no pot canviar la variable original. Però amb un array (o un `ArrayList`, o qualsevol objecte), el que es copia és la **referència**, l'adreça on és l'array: la funció treballa sobre el mateix array i els canvis es veuen a fora.

```java
import java.util.Arrays;

public class PasPerValor {

    static void dobla(int x) {
        x = x * 2;
    }

    static void doblaTots(int[] v) {
        for (int i = 0; i < v.length; i++) {
            v[i] = v[i] * 2;
        }
    }

    public static void main(String[] args) {
        int n = 5;
        dobla(n);
        System.out.println(n);                    // no ha canviat

        int[] dades = {1, 2, 3};
        doblaTots(dades);
        System.out.println(Arrays.toString(dades)); // sí que ha canviat
    }
}
```

```text
5
[2, 4, 6]
```

A Python passa exactament el mateix amb els números i les llistes.

## 2.3. Valor de retorn

> **Vídeo:** [lliçó 54, «Funciones con retorno»](https://youtu.be/JOAqpdM36wI?t=19027) · [lliçó 55, «Ejercicios: Funciones»](https://youtu.be/JOAqpdM36wI?t=19521)

Una funció que no és `void` ha de tornar **sempre** un valor del tipus declarat amb `return`. El compilador comprova que tots els camins del codi acabin en un `return`:

```java
static String qualificacio(double nota) {
    if (nota >= 5) {
        return "Aprovat";
    }
    // Si aquí no hi hagués cap return: ERROR "missing return statement"
    return "Suspès";
}
```

!!! tip "Retornar o mostrar?"
    Una funció que **calcula** alguna cosa l'ha de tornar amb `return`, no mostrar-la amb `println`. Així, qui la crida decideix què en fa: mostrar-la, guardar-la o fer-la servir en un altre càlcul. Reserva els `println` per a les funcions que s'encarreguen de mostrar dades.

Una funció només pot tornar **un** valor. Si en necessites més d'un, pots tornar un array o, més endavant, un objecte.

```java
public class Retorn {

    static boolean esParell(int n) {
        return n % 2 == 0;
    }

    static double mitjana(double[] valors) {
        double suma = 0;
        for (double v : valors) {
            suma += v;
        }
        return suma / valors.length;
    }

    static int[] minMax(int[] v) {
        int min = v[0], max = v[0];
        for (int x : v) {
            if (x < min) min = x;
            if (x > max) max = x;
        }
        return new int[] {min, max};
    }

    public static void main(String[] args) {
        System.out.println(esParell(10));
        System.out.printf("%.2f%n", mitjana(new double[] {6, 7.5, 9}));
        int[] mm = minMax(new int[] {4, -2, 9, 0});
        System.out.println("Mínim " + mm[0] + ", màxim " + mm[1]);
    }
}
```

```text
true
7,50
Mínim -2, màxim 9
```

!!! example "Exercici 2.1"
    Escriu aquestes funcions i prova-les des del `main`:

    1. `saluda(String nom)`, que mostri `Hola, <nom>!`.
    2. `resta(int a, int b)`, que torni `a - b`.
    3. `quadrat(double x)`, que torni `x` al quadrat.
    4. `esMajorEdat(int edat)`, que torni `true` si l'edat és com a mínim 18.
    5. `longitud(String text)`, que torni el nombre de caràcters sense comptar els espais.

    ??? success "Solució"
        ```java
        public class FuncionsBasiques {

            static void saluda(String nom) {
                System.out.println("Hola, " + nom + "!");
            }

            static int resta(int a, int b) {
                return a - b;
            }

            static double quadrat(double x) {
                return x * x;
            }

            static boolean esMajorEdat(int edat) {
                return edat >= 18;
            }

            static int longitud(String text) {
                return text.replace(" ", "").length();
            }

            public static void main(String[] args) {
                saluda("Margalida");
                System.out.println(resta(10, 4));
                System.out.println(quadrat(1.5));
                System.out.println(esMajorEdat(17));
                System.out.println(longitud("bon dia a tothom"));
            }
        }
        ```

        ```text
        Hola, Margalida!
        6
        2.25
        false
        13
        ```

        Fixa't que `esMajorEdat` no necessita cap `if`: la comparació `edat >= 18` ja és un `boolean` que es pot tornar directament.

!!! example "Exercici 2.2"
    Escriu una funció `maxim` sobrecarregada: una versió que rebi dos `int`, una que en rebi tres i una que rebi un array d'`int`. La de tres ha de fer servir la de dos.

    ??? success "Solució"
        ```java
        public class MaximSobrecarregat {

            static int maxim(int a, int b) {
                return a > b ? a : b;
            }

            static int maxim(int a, int b, int c) {
                return maxim(maxim(a, b), c);
            }

            static int maxim(int[] v) {
                int m = v[0];
                for (int x : v) {
                    m = maxim(m, x);
                }
                return m;
            }

            public static void main(String[] args) {
                System.out.println(maxim(3, 8));
                System.out.println(maxim(3, 8, 5));
                System.out.println(maxim(new int[] {4, 12, 7, 1}));
            }
        }
        ```

        ```text
        8
        8
        12
        ```

        Reaprofitar una funció dins una altra és la idea central d'aquesta unitat: cada peça fa una sola cosa i les peces es combinen.

!!! example "Exercici 2.3"
    Escriu una funció `comptaAprovats(double[] notes)` que torni quants d'aprovats hi ha, i una altra `aprovats(double[] notes)` que torni un `ArrayList<Double>` amb només les notes aprovades. Prova-les amb `{4.5, 7, 5, 3.25, 9}`.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class Aprovats {

            static int comptaAprovats(double[] notes) {
                int n = 0;
                for (double nota : notes) {
                    if (nota >= 5) n++;
                }
                return n;
            }

            static ArrayList<Double> aprovats(double[] notes) {
                ArrayList<Double> resultat = new ArrayList<>();
                for (double nota : notes) {
                    if (nota >= 5) resultat.add(nota);
                }
                return resultat;
            }

            public static void main(String[] args) {
                double[] notes = {4.5, 7, 5, 3.25, 9};
                System.out.println(comptaAprovats(notes));
                System.out.println(aprovats(notes));
            }
        }
        ```

        ```text
        3
        [7.0, 5.0, 9.0]
        ```

## 2.4. Àmbit de les variables

L'**àmbit** (*scope*) d'una variable és la part del programa on existeix. A Java, una variable només existeix dins el bloc `{ }` on s'ha declarat:

- Els **paràmetres** i les variables declarades dins una funció són **locals**: només existeixen dins aquella funció.
- Una variable declarada dins un `for` o un `if` només existeix dins aquell bloc.
- Una variable declarada a la classe, fora de tots els mètodes, amb `static`, és accessible des de tots els mètodes `static` de la classe. Fes-ne servir les mínimes: si totes les funcions poden canviar una variable, és difícil saber qui l'ha canviada.

```java
public class Ambit {

    static int crides = 0;             // variable de la classe

    static int doble(int x) {          // x és local de doble
        crides++;
        int resultat = x * 2;          // resultat és local de doble
        return resultat;
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) { // i només existeix dins el for
            System.out.println(doble(i));
        }
        // System.out.println(i);         ERROR: i ja no existeix
        // System.out.println(resultat);  ERROR: resultat és de doble
        System.out.println("Crides: " + crides);
    }
}
```

```text
2
4
6
Crides: 3
```

!!! example "Exercici 2.4"
    Sense executar-lo, digues quines línies d'aquest programa no compilen i per què.

    ```java
    public class Errors {
        static int total = 0;

        static void suma(int n) {
            int parcial = n * 2;
            total += parcial;
        }

        public static void main(String[] args) {
            suma(5);
            System.out.println(total);
            System.out.println(parcial);
            if (total > 5) {
                int extra = 1;
            }
            System.out.println(extra);
            System.out.println(n);
        }
    }
    ```

    ??? success "Solució"
        - `System.out.println(total);` és correcta: `total` és de la classe.
        - `System.out.println(parcial);` no compila: `parcial` és local de `suma`.
        - `System.out.println(extra);` no compila: `extra` només existeix dins el bloc de l'`if`.
        - `System.out.println(n);` no compila: `n` és el paràmetre de `suma` i no existeix al `main`.

## 2.5. Llibreries de Java

Java inclou milers de classes ja programades, organitzades en **paquets**. Les del paquet `java.lang` (com `String`, `Math` o `Integer`) es poden fer servir directament; les altres s'han d'**importar** al principi del fitxer, com feies a Python amb `import`:

```java
import java.util.ArrayList;     // una classe concreta
import java.util.*;             // totes les classes del paquet java.util
```

### 2.5.1. `Math`

| Mètode | Fa | Exemple |
| --- | --- | --- |
| `Math.abs(x)` | Valor absolut | `Math.abs(-4)` → `4` |
| `Math.pow(b, e)` | Potència | `Math.pow(2, 3)` → `8.0` |
| `Math.sqrt(x)` | Arrel quadrada | `Math.sqrt(16)` → `4.0` |
| `Math.max(a, b)` / `Math.min(a, b)` | Màxim / mínim de dos valors | `Math.max(3, 7)` → `7` |
| `Math.round(x)` | Arrodoneix a l'enter més proper | `Math.round(2.5)` → `3` |
| `Math.floor(x)` / `Math.ceil(x)` | Arrodoneix cap avall / cap amunt | `Math.ceil(2.1)` → `3.0` |
| `Math.random()` | Decimal aleatori entre 0 (inclòs) i 1 (no inclòs) | |
| `Math.PI` | La constant π | `3.141592653589793` |

### 2.5.2. `Random`, `Arrays` i `Collections`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Random;

public class Llibreries {

    public static void main(String[] args) {
        Random atzar = new Random(42);           // llavor fixa: sempre els mateixos números
        System.out.println(atzar.nextInt(1, 7)); // dau: de 1 a 6
        System.out.println(atzar.nextDouble());  // entre 0 i 1

        int[] v = {5, 2, 8, 1};
        Arrays.sort(v);
        System.out.println(Arrays.toString(v));
        System.out.println(Arrays.binarySearch(v, 8)); // posició del 8 (l'array ha d'estar ordenat)

        ArrayList<String> noms = new ArrayList<>(List.of("Pere", "Aina", "Martí"));
        Collections.sort(noms);
        System.out.println(noms);
        System.out.println(Collections.max(noms));
        Collections.reverse(noms);
        System.out.println(noms);
    }
}
```

```text
3
0.05466526274716077
[1, 2, 5, 8]
3
[Aina, Martí, Pere]
Pere
[Pere, Martí, Aina]
```

### 2.5.3. Funcions com a paràmetre: les lambdes

Algunes funcions de les llibreries reben una altra funció com a paràmetre, per exemple per indicar com s'ha d'ordenar o quins elements s'han d'esborrar. Aquesta funció s'escriu com una **lambda**: `paràmetres -> expressió`.

```java
import java.util.ArrayList;
import java.util.List;

public class Lambdes {

    public static void main(String[] args) {
        ArrayList<String> paraules = new ArrayList<>(List.of("ca", "elefant", "moix", "abella"));

        paraules.sort((a, b) -> a.length() - b.length());   // ordena per longitud
        System.out.println(paraules);

        paraules.removeIf(p -> p.length() < 4);             // esborra les curtes
        System.out.println(paraules);

        paraules.forEach(p -> System.out.println(p.toUpperCase()));
    }
}
```

```text
[ca, moix, abella, elefant]
[moix, abella, elefant]
MOIX
ABELLA
ELEFANT
```

La lambda de `sort` rep dos elements i torna un número negatiu si el primer va abans, positiu si va després i zero si són equivalents.

!!! example "Exercici 2.5"
    Escriu una funció `tiraDaus(int n, Random atzar)` que simuli `n` tirades d'un dau i torni un array de 7 posicions on `resultat[k]` sigui quantes vegades ha sortit el `k` (la posició 0 no es fa servir). Mostra el recompte de 6.000 tirades amb la llavor 1. Surten freqüències semblants?

    ??? success "Solució"
        ```java
        import java.util.Random;

        public class Daus {

            static int[] tiraDaus(int n, Random atzar) {
                int[] compte = new int[7];
                for (int i = 0; i < n; i++) {
                    compte[atzar.nextInt(1, 7)]++;
                }
                return compte;
            }

            public static void main(String[] args) {
                int[] compte = tiraDaus(6000, new Random(1));
                for (int cara = 1; cara <= 6; cara++) {
                    System.out.printf("%d: %4d %s%n", cara, compte[cara], "#".repeat(compte[cara] / 50));
                }
            }
        }
        ```

        ```text
        1:  996 ###################
        2: 1001 ####################
        3:  967 ###################
        4: 1033 ####################
        5: 1012 ####################
        6:  991 ###################
        ```

        Totes les cares surten unes 1.000 vegades, que és el que s'espera d'un dau equilibrat. Passar el `Random` com a paràmetre en lloc de crear-lo dins la funció permet controlar-ne la llavor des de fora i repetir la prova.

!!! example "Exercici 2.6"
    Escriu una funció `distancia(double x1, double y1, double x2, double y2)` que torni la distància entre dos punts del pla, fent servir `Math.sqrt` i `Math.pow`. Prova-la amb els punts (1, 2) i (4, 6). Després, ordena una llista de paraules alfabèticament sense tenir en compte les majúscules, amb una lambda.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;
        import java.util.List;

        public class Distancia {

            static double distancia(double x1, double y1, double x2, double y2) {
                return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
            }

            public static void main(String[] args) {
                System.out.println(distancia(1, 2, 4, 6));

                ArrayList<String> p = new ArrayList<>(List.of("pera", "Albercoc", "meló", "Figa"));
                p.sort((a, b) -> a.compareToIgnoreCase(b));
                System.out.println(p);
            }
        }
        ```

        ```text
        5.0
        [Albercoc, Figa, meló, pera]
        ```

        `compareToIgnoreCase` compara dues cadenes alfabèticament i torna un número negatiu, zero o positiu, que és justament el que necessita `sort`. Sense la lambda, `Collections.sort(p)` posaria primer totes les paraules en majúscula.

## 2.6. Recursivitat

Una funció és **recursiva** quan es crida a si mateixa. És una manera de resoldre un problema reduint-lo a una versió més petita del mateix problema, fins arribar a un cas tan senzill que es resol directament.

Tota funció recursiva necessita dues parts:

1. El **cas base**: el cas senzill, que es resol sense tornar a cridar la funció. Sense cas base, la funció es cridaria a si mateixa infinitament.
2. El **cas recursiu**: es crida la funció amb un problema més petit, que s'acosta al cas base.

L'exemple clàssic és el factorial: 5! = 5 · 4!, i 4! = 4 · 3!, i així fins a 1! = 1.

=== "Iteratiu (amb bucle)"

    ```java
    static long factorial(int n) {
        long resultat = 1;
        for (int i = 2; i <= n; i++) {
            resultat *= i;
        }
        return resultat;
    }
    ```

=== "Recursiu"

    ```java
    static long factorial(int n) {
        if (n <= 1) {            // cas base
            return 1;
        }
        return n * factorial(n - 1);   // cas recursiu
    }
    ```

### 2.6.1. Què passa quan s'executa

Cada crida queda en espera fins que la crida que ha fet torna el seu resultat. Les crides pendents s'apilen a la **pila de crides** (*call stack*) i es resolen en ordre invers:

```mermaid
flowchart TD
    A["factorial(4)<br/>= 4 · factorial(3)"] --> B["factorial(3)<br/>= 3 · factorial(2)"]
    B --> C["factorial(2)<br/>= 2 · factorial(1)"]
    C --> D["factorial(1)<br/>cas base: torna 1"]
    D -. "torna 1" .-> C
    C -. "torna 2 · 1 = 2" .-> B
    B -. "torna 3 · 2 = 6" .-> A
    A -. "torna 4 · 6 = 24" .-> E["resultat: 24"]
```

Ho pots veure afegint missatges que mostrin cada crida, amb un sagnat que creixi amb la profunditat:

```java
public class TracaFactorial {

    static long factorial(int n, int nivell) {
        String sagnat = "  ".repeat(nivell);
        System.out.println(sagnat + "factorial(" + n + ")");
        if (n <= 1) {
            System.out.println(sagnat + "-> 1 (cas base)");
            return 1;
        }
        long r = n * factorial(n - 1, nivell + 1);
        System.out.println(sagnat + "-> " + r);
        return r;
    }

    public static void main(String[] args) {
        factorial(4, 0);
    }
}
```

```text
factorial(4)
  factorial(3)
    factorial(2)
      factorial(1)
      -> 1 (cas base)
    -> 2
  -> 6
-> 24
```

!!! danger "Sense cas base, `StackOverflowError`"
    Si el cas base no existeix o no s'hi arriba mai (per exemple, `factorial(n + 1)` en lloc de `factorial(n - 1)`), les crides s'acumulen fins que s'omple la pila i el programa s'atura amb un `StackOverflowError`. És l'equivalent recursiu d'un bucle infinit.

### 2.6.2. Més exemples

```java
public class Recursives {

    // Suma de les xifres: 472 -> 4 + 7 + 2 = 13
    static int sumaXifres(int n) {
        if (n < 10) return n;
        return n % 10 + sumaXifres(n / 10);
    }

    // Potència amb exponent natural: b^e = b · b^(e-1)
    static long potencia(long b, int e) {
        if (e == 0) return 1;
        return b * potencia(b, e - 1);
    }

    // Una cadena al revés: "java" -> "avaj"
    static String reves(String s) {
        if (s.length() <= 1) return s;
        return reves(s.substring(1)) + s.charAt(0);
    }

    // Màxim comú divisor (algorisme d'Euclides)
    static int mcd(int a, int b) {
        if (b == 0) return a;
        return mcd(b, a % b);
    }

    public static void main(String[] args) {
        System.out.println(sumaXifres(472));
        System.out.println(potencia(2, 10));
        System.out.println(reves("java"));
        System.out.println(mcd(84, 36));
    }
}
```

```text
13
1024
avaj
12
```

### 2.6.3. Recursivitat o bucle?

Tot el que es pot fer amb recursivitat es pot fer amb bucles, i a l'inrevés. La versió recursiva sol ser més curta i més clara quan el problema ja és recursiu per naturalesa (estructures en arbre, fractals, divideix i venceràs), però gasta més memòria, perquè cada crida pendent ocupa espai a la pila. A més, una recursivitat mal plantejada pot repetir càlculs. El cas més conegut és la successió de Fibonacci, on cada terme és la suma dels dos anteriors:

```java
public class Fibonacci {

    static long crides = 0;

    static long fibRecursiu(int n) {
        crides++;
        if (n <= 1) return n;
        return fibRecursiu(n - 1) + fibRecursiu(n - 2);
    }

    static long fibIteratiu(int n) {
        long anterior = 0, actual = 1;
        for (int i = 0; i < n; i++) {
            long seguent = anterior + actual;
            anterior = actual;
            actual = seguent;
        }
        return anterior;
    }

    public static void main(String[] args) {
        for (int n : new int[] {10, 20, 30}) {
            crides = 0;
            long r = fibRecursiu(n);
            System.out.println("fib(" + n + ") = " + r + "  crides recursives: " + crides
                    + "  iteratiu: " + fibIteratiu(n));
        }
    }
}
```

```text
fib(10) = 55  crides recursives: 177  iteratiu: 55
fib(20) = 6765  crides recursives: 21891  iteratiu: 6765
fib(30) = 832040  crides recursives: 2692537  iteratiu: 832040
```

Per calcular `fib(30)`, la versió recursiva fa més de 2,6 milions de crides, perquè calcula moltes vegades els mateixos valors (`fib(28)` es calcula dues vegades, `fib(27)` tres...). La iterativa només fa 30 voltes. Comparar el nombre d'operacions de dues solucions és el que s'anomena analitzar el **cost computacional**.

!!! example "Exercici 2.7"
    Escriu de manera recursiva:

    1. `sumaFinsA(int n)`: la suma 1 + 2 + ... + n.
    2. `comptaXifres(int n)`: quantes xifres té un número positiu.
    3. `esPalindrom(String s)`: si una paraula es llegeix igual en tots dos sentits. Pista: compara el primer i l'últim caràcter i crida la funció amb el tros del mig.

    ??? success "Solució"
        ```java
        public class Recursivitat1 {

            static int sumaFinsA(int n) {
                if (n == 0) return 0;
                return n + sumaFinsA(n - 1);
            }

            static int comptaXifres(int n) {
                if (n < 10) return 1;
                return 1 + comptaXifres(n / 10);
            }

            static boolean esPalindrom(String s) {
                if (s.length() <= 1) return true;
                if (s.charAt(0) != s.charAt(s.length() - 1)) return false;
                return esPalindrom(s.substring(1, s.length() - 1));
            }

            public static void main(String[] args) {
                System.out.println(sumaFinsA(100));
                System.out.println(comptaXifres(2026));
                System.out.println(esPalindrom("radar"));
                System.out.println(esPalindrom("java"));
            }
        }
        ```

        ```text
        5050
        4
        true
        false
        ```

        `esPalindrom` té dos casos base: la cadena és tan curta que ja és palíndrom, o els extrems no coincideixen i ja sabem que no ho és.

!!! example "Exercici 2.8"
    Escriu una funció recursiva `binari(int n)` que torni la representació en binari d'un número natural com a `String`. Pista: el binari de `n` és el binari de `n / 2` seguit de la xifra `n % 2`. Comprova el resultat amb `Integer.toBinaryString(n)`.

    ??? success "Solució"
        ```java
        public class Binari {

            static String binari(int n) {
                if (n < 2) return String.valueOf(n);
                return binari(n / 2) + (n % 2);
            }

            public static void main(String[] args) {
                for (int n : new int[] {0, 5, 13, 255}) {
                    System.out.println(n + " -> " + binari(n) + " (" + Integer.toBinaryString(n) + ")");
                }
            }
        }
        ```

        ```text
        0 -> 0 (0)
        5 -> 101 (101)
        13 -> 1101 (1101)
        255 -> 11111111 (11111111)
        ```

## 2.7. Estratègies de resolució de problemes

Davant un problema nou, convé tenir algunes estratègies generals:

| Estratègia | En què consisteix | Exemple |
| --- | --- | --- |
| **Descomposició** (disseny descendent) | Dividir el problema en subproblemes més senzills, cadascun resolt amb una funció | Un programa de notes: llegir dades, calcular mitjanes, mostrar el butlletí |
| **Força bruta** | Provar totes les possibilitats | Trobar dos números d'una llista que sumen 10 provant totes les parelles |
| **Divideix i venceràs** | Dividir el problema en meitats, resoldre cada meitat (sovint de manera recursiva) i combinar els resultats | Cerca binària, ordenació per fusió |
| **Algorisme voraç** (*greedy*) | A cada pas, triar l'opció que sembla millor en aquell moment | Tornar el canvi amb les monedes més grans primer (repàs 1.8) |

La força bruta és fàcil de programar però pot ser molt lenta; les altres estratègies redueixen el nombre d'operacions.

### 2.7.1. Divideix i venceràs: la cerca binària

Per trobar un número en una llista **ordenada**, no cal mirar-los tots. Es mira el del mig: si és el que cercam, ja està; si és més gran, el que cercam ha de ser a la meitat esquerra; si és més petit, a la dreta. A cada pas, la part on cercar es redueix a la meitat. És la mateixa idea que el joc d'endevinar el número (repte 1.4).

```java
public class Cerques {

    static int comparacions;

    static int cercaLineal(int[] v, int x) {
        for (int i = 0; i < v.length; i++) {
            comparacions++;
            if (v[i] == x) return i;
        }
        return -1;
    }

    static int cercaBinaria(int[] v, int x, int inici, int fi) {
        if (inici > fi) return -1;              // cas base: no hi és
        int mig = (inici + fi) / 2;
        comparacions++;
        if (v[mig] == x) return mig;            // cas base: trobat
        if (x < v[mig]) return cercaBinaria(v, x, inici, mig - 1);
        return cercaBinaria(v, x, mig + 1, fi);
    }

    public static void main(String[] args) {
        for (int mida : new int[] {1_000, 1_000_000}) {
            int[] v = new int[mida];
            for (int i = 0; i < mida; i++) {
                v[i] = 2 * i;                   // números parells, ja ordenats
            }
            int cercat = v[mida - 1];           // el pitjor cas: l'últim

            comparacions = 0;
            cercaLineal(v, cercat);
            int lineal = comparacions;

            comparacions = 0;
            cercaBinaria(v, cercat, 0, v.length - 1);
            System.out.println(mida + " elements: lineal " + lineal + ", binària " + comparacions);
        }
    }
}
```

```text
1000 elements: lineal 1000, binària 10
1000000 elements: lineal 1000000, binària 20
```

Amb un milió d'elements, la cerca lineal pot necessitar un milió de comparacions i la binària, una vintena, perquè 2<sup>20</sup> és més d'un milió. El preu que es paga és que la llista ha d'estar ordenada. Els guions baixos de `1_000_000` només serveixen per llegir millor el número.

!!! example "Exercici 2.9"
    Aplica la **descomposició** a aquest problema: un programa que, donat un array de temperatures d'un mes, mostri la mitjana, el dia més calorós (número de dia, començant per 1) i quants de dies han superat la mitjana. Escriu una funció per a cada tasca i un `main` que només les cridi.

    Fes servir aquestes temperatures: `{21.5, 23, 19, 25.5, 24, 22, 26, 20.5}`.

    ??? success "Solució"
        ```java
        public class Temperatures2 {

            static double mitjana(double[] t) {
                double suma = 0;
                for (double x : t) suma += x;
                return suma / t.length;
            }

            static int diaMesCalent(double[] t) {
                int millor = 0;
                for (int i = 1; i < t.length; i++) {
                    if (t[i] > t[millor]) millor = i;
                }
                return millor + 1;           // els dies comencen per 1
            }

            static int diesPerSobre(double[] t, double llindar) {
                int n = 0;
                for (double x : t) {
                    if (x > llindar) n++;
                }
                return n;
            }

            public static void main(String[] args) {
                double[] temps = {21.5, 23, 19, 25.5, 24, 22, 26, 20.5};
                double m = mitjana(temps);
                System.out.printf("Mitjana: %.2f%n", m);
                System.out.println("Dia més calorós: " + diaMesCalent(temps));
                System.out.println("Dies per sobre de la mitjana: " + diesPerSobre(temps, m));
            }
        }
        ```

        ```text
        Mitjana: 22,69
        Dia més calorós: 7
        Dies per sobre de la mitjana: 4
        ```

        `diaMesCalent` torna la **posició** del màxim i no el valor, perquè és el que es demana. `diesPerSobre` rep el llindar com a paràmetre: així serveix també per comptar els dies per sobre de 25 graus, o de qualsevol altre valor.

!!! example "Exercici 2.10"
    Escriu la cerca binària de manera **iterativa** (amb un `while`) en lloc de recursiva. Prova-la amb l'array `{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}`, cercant el 23 i el 40.

    ??? success "Solució"
        ```java
        public class CercaBinariaIterativa {

            static int cercaBinaria(int[] v, int x) {
                int inici = 0, fi = v.length - 1;
                while (inici <= fi) {
                    int mig = (inici + fi) / 2;
                    if (v[mig] == x) return mig;
                    if (x < v[mig]) fi = mig - 1;
                    else inici = mig + 1;
                }
                return -1;
            }

            public static void main(String[] args) {
                int[] v = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
                System.out.println(cercaBinaria(v, 23));
                System.out.println(cercaBinaria(v, 40));
            }
        }
        ```

        ```text
        5
        -1
        ```

        Els paràmetres `inici` i `fi` de la versió recursiva s'han convertit en variables locals que el bucle va actualitzant.

## 2.8. Reptes

!!! example "Repte 2.1. Les torres de Hanoi"
    Hi ha tres pals (A, B i C) i `n` discos de mides diferents apilats al pal A, del més gran (a baix) al més petit (a dalt). S'han de passar tots al pal C amb aquestes regles: només es pot moure un disc cada vegada, i mai no es pot posar un disc sobre un de més petit.

    La solució recursiva és: per moure `n` discos d'A a C, primer es mouen els `n − 1` de dalt d'A a B (fent servir C d'auxiliar), després es mou el disc gran d'A a C, i finalment es mouen els `n − 1` de B a C (fent servir A d'auxiliar).

    1. Escriu la funció `hanoi(int n, char origen, char desti, char auxiliar)` que mostri tots els moviments.
    2. Fes que torni el nombre de moviments i comprova que per a `n` discos són 2<sup>n</sup> − 1.

    ??? success "Solució"
        ```java
        public class Hanoi {

            static int hanoi(int n, char origen, char desti, char auxiliar) {
                if (n == 0) return 0;
                int moviments = hanoi(n - 1, origen, auxiliar, desti);
                System.out.println("Disc " + n + ": " + origen + " -> " + desti);
                moviments++;
                moviments += hanoi(n - 1, auxiliar, desti, origen);
                return moviments;
            }

            public static void main(String[] args) {
                int n = 3;
                int total = hanoi(n, 'A', 'C', 'B');
                System.out.println("Moviments: " + total + " (2^" + n + " - 1 = " + ((1 << n) - 1) + ")");
            }
        }
        ```

        ```text
        Disc 1: A -> C
        Disc 2: A -> B
        Disc 1: C -> B
        Disc 3: A -> C
        Disc 1: B -> A
        Disc 2: B -> C
        Disc 1: A -> C
        Moviments: 7 (2^3 - 1 = 7)
        ```

        - El cas base és `n == 0`: no hi ha cap disc per moure.
        - El nombre de moviments es duplica (i un més) cada vegada que s'afegeix un disc. Amb 64 discos, com a la llegenda d'aquest joc, serien més de 18 trilions de moviments.
        - `1 << n` desplaça el bit 1 `n` posicions a l'esquerra i dona 2<sup>n</sup>; és equivalent a `(int) Math.pow(2, n)`.

!!! example "Repte 2.2. La lletra del DNI"
    La lletra del DNI es calcula dividint el número entre 23 i agafant, de la cadena `TRWAGMYFPDXBNJZSQVHLCKE`, la lletra que és a la posició indicada pel residu. Escriu:

    1. `lletraDni(int numero)`, que torni la lletra.
    2. `dniValid(String dni)`, que rebi un DNI com `"12345678Z"` i torni si és correcte. Ha de comprovar que tengui 9 caràcters, que els 8 primers siguin xifres (`Character.isDigit`) i que la lletra coincideixi, sense tenir en compte les majúscules.
    3. Un `main` que provi `dniValid` amb diversos casos, correctes i incorrectes.

    ??? success "Solució"
        ```java
        public class Dni {

            static final String LLETRES = "TRWAGMYFPDXBNJZSQVHLCKE";

            static char lletraDni(int numero) {
                return LLETRES.charAt(numero % 23);
            }

            static boolean nomesXifres(String s) {
                for (char c : s.toCharArray()) {
                    if (!Character.isDigit(c)) return false;
                }
                return true;
            }

            static boolean dniValid(String dni) {
                if (dni.length() != 9) return false;
                String part = dni.substring(0, 8);
                if (!nomesXifres(part)) return false;
                char lletra = Character.toUpperCase(dni.charAt(8));
                return lletra == lletraDni(Integer.parseInt(part));
            }

            public static void main(String[] args) {
                System.out.println(lletraDni(12345678));
                String[] proves = {"12345678Z", "12345678z", "12345678A", "1234567Z", "1234A678Z"};
                for (String p : proves) {
                    System.out.println(p + ": " + (dniValid(p) ? "vàlid" : "no vàlid"));
                }
            }
        }
        ```

        ```text
        Z
        12345678Z: vàlid
        12345678z: vàlid
        12345678A: no vàlid
        1234567Z: no vàlid
        1234A678Z: no vàlid
        ```

        La descomposició fa que cada funció sigui curta i fàcil de provar per separat. L'ordre de les comprovacions de `dniValid` importa: si no es comprovàs primer la longitud, `dni.charAt(8)` podria fallar amb un DNI massa curt, i `parseInt` fallaria si hi hagués lletres entre les xifres.

## 2.9. Exercicis de repàs

!!! example "Repàs 2.1. Àrea d'un cercle"
    Escriu `areaCercle(double radi)` i `perimetreCercle(double radi)` amb `Math.PI`. Mostra'ls amb dos decimals per a un radi de 2,5.

    ??? success "Solució"
        ```java
        public class Cercle {

            static double areaCercle(double radi) {
                return Math.PI * radi * radi;
            }

            static double perimetreCercle(double radi) {
                return 2 * Math.PI * radi;
            }

            public static void main(String[] args) {
                System.out.printf("Àrea: %.2f%n", areaCercle(2.5));
                System.out.printf("Perímetre: %.2f%n", perimetreCercle(2.5));
            }
        }
        ```

        ```text
        Àrea: 19,63
        Perímetre: 15,71
        ```

!!! example "Repàs 2.2. És primer?"
    Escriu `esPrimer(int n)`, que torni si un número és primer (només és divisible per 1 i per ell mateix). Fes-la servir per mostrar tots els primers menors de 50. Per anar més de pressa, n'hi ha prou de provar divisors fins a l'arrel quadrada de `n`.

    ??? success "Solució"
        ```java
        public class Primers {

            static boolean esPrimer(int n) {
                if (n < 2) return false;
                for (int d = 2; d * d <= n; d++) {
                    if (n % d == 0) return false;
                }
                return true;
            }

            public static void main(String[] args) {
                for (int i = 1; i < 50; i++) {
                    if (esPrimer(i)) System.out.print(i + " ");
                }
                System.out.println();
            }
        }
        ```

        ```text
        2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
        ```

        `d * d <= n` és el mateix que `d <= Math.sqrt(n)`, sense decimals. El `return false` dins el bucle surt de la funció tan bon punt es troba un divisor.

!!! example "Repàs 2.3. Comptar una lletra"
    Escriu `comptaLletra(String text, char lletra)`, que torni quantes vegades apareix una lletra en un text, sense tenir en compte majúscules. Prova-la amb `"Anar a Alaró"` i la lletra `'a'`.

    ??? success "Solució"
        ```java
        public class ComptaLletra {

            static int comptaLletra(String text, char lletra) {
                int n = 0;
                char buscada = Character.toLowerCase(lletra);
                for (char c : text.toLowerCase().toCharArray()) {
                    if (c == buscada) n++;
                }
                return n;
            }

            public static void main(String[] args) {
                System.out.println(comptaLletra("Anar a Alaró", 'a'));
            }
        }
        ```

        ```text
        5
        ```

!!! example "Repàs 2.4. Mitjana amb array buit"
    Què passa si crides la funció `mitjana` de l'apartat 2.3 amb un array buit, `new double[0]`? Modifica-la perquè en aquest cas torni 0.

    ??? success "Solució"
        ```java
        public class MitjanaBuit {

            static double mitjana(double[] valors) {
                if (valors.length == 0) return 0;
                double suma = 0;
                for (double v : valors) suma += v;
                return suma / valors.length;
            }

            public static void main(String[] args) {
                System.out.println(0.0 / 0);
                System.out.println(mitjana(new double[0]));
            }
        }
        ```

        ```text
        NaN
        0.0
        ```

        Sense la comprovació, es divideix `0.0 / 0` i el resultat és `NaN` (*Not a Number*): amb `double`, dividir per zero no atura el programa, però dona un valor sense sentit que es propaga per tots els càlculs. (Amb `int`, en canvi, dividir per zero atura el programa amb una `ArithmeticException`.)

!!! example "Repàs 2.5. Inverteix un array"
    Escriu `inverteix(int[] v)`, que inverteixi l'ordre dels elements **del mateix array** (sense crear-ne un de nou) intercanviant el primer amb l'últim, el segon amb el penúltim, etc. La funció ha de ser `void`. Per què no cal tornar res?

    ??? success "Solució"
        ```java
        import java.util.Arrays;

        public class Inverteix {

            static void inverteix(int[] v) {
                for (int i = 0; i < v.length / 2; i++) {
                    int aux = v[i];
                    v[i] = v[v.length - 1 - i];
                    v[v.length - 1 - i] = aux;
                }
            }

            public static void main(String[] args) {
                int[] dades = {1, 2, 3, 4, 5};
                inverteix(dades);
                System.out.println(Arrays.toString(dades));
            }
        }
        ```

        ```text
        [5, 4, 3, 2, 1]
        ```

        No cal tornar res perquè la funció rep la referència a l'array original i el modifica directament (apartat 2.2.2). El bucle arriba només fins a la meitat: si arribàs fins al final, ho tornaria a intercanviar tot i l'array quedaria com al principi.

!!! example "Repàs 2.6. Mostra un menú"
    Escriu `mostraMenu(String[] opcions)`, que mostri les opcions numerades a partir de 1, i `llegeixOpcio(Scanner teclat, int max)`, que demani una opció fins que sigui entre 1 i `max` i la torni.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class MenuFuncions {

            static void mostraMenu(String[] opcions) {
                for (int i = 0; i < opcions.length; i++) {
                    System.out.println((i + 1) + ". " + opcions[i]);
                }
            }

            static int llegeixOpcio(Scanner teclat, int max) {
                int opcio;
                do {
                    System.out.print("Tria (1-" + max + "): ");
                    opcio = teclat.nextInt();
                } while (opcio < 1 || opcio > max);
                return opcio;
            }

            public static void main(String[] args) {
                String[] opcions = {"Nova partida", "Puntuacions", "Sortir"};
                Scanner teclat = new Scanner(System.in);
                mostraMenu(opcions);
                int triada = llegeixOpcio(teclat, opcions.length);
                System.out.println("Has triat: " + opcions[triada - 1]);
                teclat.close();
            }
        }
        ```

        Amb `5` i després `2`:

        ```text
        1. Nova partida
        2. Puntuacions
        3. Sortir
        Tria (1-3): 5
        Tria (1-3): 2
        Has triat: Puntuacions
        ```

        Al `Scanner` es passa com a paràmetre: si cada funció en crea un i el tanca, es tanca també el teclat (`System.in`) i ja no es pot tornar a llegir.

!!! example "Repàs 2.7. Sobrecàrrega de `mostra`"
    Escriu tres versions de `mostra`: una que rebi un `int[]`, una que rebi un `double[]` i una que rebi un `String[]`, totes amb el format `[a | b | c]`. Explica per què Java sap quina executar.

    ??? success "Solució"
        ```java
        public class Mostra {

            static void mostra(int[] v) {
                String s = "[";
                for (int i = 0; i < v.length; i++) {
                    s += v[i] + (i < v.length - 1 ? " | " : "");
                }
                System.out.println(s + "]");
            }

            static void mostra(double[] v) {
                String s = "[";
                for (int i = 0; i < v.length; i++) {
                    s += v[i] + (i < v.length - 1 ? " | " : "");
                }
                System.out.println(s + "]");
            }

            static void mostra(String[] v) {
                System.out.println("[" + String.join(" | ", v) + "]");
            }

            public static void main(String[] args) {
                mostra(new int[] {1, 2, 3});
                mostra(new double[] {1.5, 2.5});
                mostra(new String[] {"a", "b", "c"});
            }
        }
        ```

        ```text
        [1 | 2 | 3]
        [1.5 | 2.5]
        [a | b | c]
        ```

        Java tria la versió segons el **tipus** de l'argument, que coneix en temps de compilació. `String.join` només funciona amb textos; per això les versions numèriques construeixen la cadena amb un bucle.

!!! example "Repàs 2.8. Suma d'un array, recursiva"
    Escriu `suma(int[] v, int i)`, que torni la suma dels elements des de la posició `i` fins al final, de manera recursiva. La crida inicial és `suma(v, 0)`.

    ??? success "Solució"
        ```java
        public class SumaRecursiva {

            static int suma(int[] v, int i) {
                if (i == v.length) return 0;
                return v[i] + suma(v, i + 1);
            }

            public static void main(String[] args) {
                System.out.println(suma(new int[] {4, 8, 15, 16, 23, 42}, 0));
            }
        }
        ```

        ```text
        108
        ```

        El paràmetre `i` indica on comença la part que encara s'ha de sumar. El cas base és quan ja no en queda cap.

!!! example "Repàs 2.9. Compte enrere"
    Escriu una funció recursiva `compteEnrere(int n)` que mostri `n, n−1, ..., 1` i després `Enlairament!`. Després canvia l'ordre de dues línies perquè mostri els números de l'1 a `n`. Quines línies has canviat?

    ??? success "Solució"
        ```java
        public class CompteEnrere {

            static void compteEnrere(int n) {
                if (n == 0) {
                    System.out.println("Enlairament!");
                    return;
                }
                System.out.print(n + " ");
                compteEnrere(n - 1);
            }

            static void compteEndavant(int n) {
                if (n == 0) return;
                compteEndavant(n - 1);
                System.out.print(n + " ");
            }

            public static void main(String[] args) {
                compteEnrere(5);
                compteEndavant(5);
                System.out.println();
            }
        }
        ```

        ```text
        5 4 3 2 1 Enlairament!
        1 2 3 4 5
        ```

        L'única diferència és si el `print` va **abans** o **després** de la crida recursiva. Si va després, cada crida mostra el seu número quan ja han acabat totes les crides més profundes, és a dir, en ordre invers.

!!! example "Repàs 2.10. Troba l'error recursiu"
    Aquesta funció hauria de calcular la suma de les xifres d'un número, però provoca un `StackOverflowError`. Per què? Corregeix-la.

    ```java
    static int sumaXifres(int n) {
        return n % 10 + sumaXifres(n / 10);
    }
    ```

    ??? success "Solució"
        No té cas base. Quan `n` arriba a 0, `0 / 10` torna a ser 0 i la funció es crida infinitament. La correcció és afegir el cas base: `if (n == 0) return 0;` (o `if (n < 10) return n;`, com a l'apartat 2.6.2).

!!! example "Repàs 2.11. Potència ràpida"
    Per calcular b<sup>e</sup> es pot fer servir que b<sup>e</sup> = (b<sup>e/2</sup>)<sup>2</sup> si `e` és parell, i b · b<sup>e−1</sup> si és senar. Escriu `potenciaRapida(long b, int e)` de manera recursiva i compara quantes crides fa respecte de la `potencia` de l'apartat 2.6.2 per a 2<sup>60</sup>.

    ??? success "Solució"
        ```java
        public class PotenciaRapida {

            static int crides = 0;

            static long potencia(long b, int e) {
                crides++;
                if (e == 0) return 1;
                return b * potencia(b, e - 1);
            }

            static long potenciaRapida(long b, int e) {
                crides++;
                if (e == 0) return 1;
                if (e % 2 == 0) {
                    long meitat = potenciaRapida(b, e / 2);
                    return meitat * meitat;
                }
                return b * potenciaRapida(b, e - 1);
            }

            public static void main(String[] args) {
                crides = 0;
                System.out.println(potencia(2, 60) + " amb " + crides + " crides");
                crides = 0;
                System.out.println(potenciaRapida(2, 60) + " amb " + crides + " crides");
            }
        }
        ```

        ```text
        1152921504606846976 amb 61 crides
        1152921504606846976 amb 10 crides
        ```

        És un altre exemple de divideix i venceràs. És important guardar `potenciaRapida(b, e / 2)` en una variable: si s'escrivís `potenciaRapida(b, e / 2) * potenciaRapida(b, e / 2)`, es calcularia dues vegades i es perdria tot l'avantatge.

!!! example "Repàs 2.12. Combinacions"
    El nombre de maneres de triar `k` elements d'un grup de `n` és C(n, k) = C(n−1, k−1) + C(n−1, k), amb C(n, 0) = C(n, n) = 1. Escriu-la de manera recursiva i mostra el triangle de Pascal de 6 files.

    ??? success "Solució"
        ```java
        public class Pascal {

            static int c(int n, int k) {
                if (k == 0 || k == n) return 1;
                return c(n - 1, k - 1) + c(n - 1, k);
            }

            public static void main(String[] args) {
                for (int n = 0; n < 6; n++) {
                    System.out.print(" ".repeat(2 * (5 - n)));
                    for (int k = 0; k <= n; k++) {
                        System.out.printf("%4d", c(n, k));
                    }
                    System.out.println();
                }
            }
        }
        ```

        ```text
                     1
                   1   1
                 1   2   1
               1   3   3   1
             1   4   6   4   1
           1   5  10  10   5   1
        ```

!!! example "Repàs 2.13. Ordena per longitud i alfabèticament"
    Ordena la llista `["ca", "moix", "gat", "rata", "eriçó", "os"]` per longitud i, en cas d'empat, alfabèticament. Fes-ho amb una lambda.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;
        import java.util.List;

        public class OrdenaDoble {

            public static void main(String[] args) {
                ArrayList<String> animals = new ArrayList<>(List.of("ca", "moix", "gat", "rata", "eriçó", "os"));
                animals.sort((a, b) -> {
                    if (a.length() != b.length()) {
                        return a.length() - b.length();
                    }
                    return a.compareTo(b);
                });
                System.out.println(animals);
            }
        }
        ```

        ```text
        [ca, os, gat, moix, rata, eriçó]
        ```

        Quan una lambda necessita més d'una instrucció, el cos va entre claus i ha de tenir un `return`.

!!! example "Repàs 2.14. Força bruta: la contrasenya de tres xifres"
    Un cadenat té una combinació de tres xifres (000-999). Escriu una funció `esCorrecta(int intent)` que comprovi si l'intent coincideix amb la combinació secreta 739, i una altra que la trobi per força bruta, provant totes les combinacions, i torni quants d'intents ha necessitat. Quants n'hauria necessitat amb quatre xifres, en el pitjor cas?

    ??? success "Solució"
        ```java
        public class ForcaBruta {

            static final int SECRET = 739;

            static boolean esCorrecta(int intent) {
                return intent == SECRET;
            }

            static int troba() {
                for (int intent = 0; intent <= 999; intent++) {
                    if (esCorrecta(intent)) {
                        System.out.printf("Combinació: %03d%n", intent);
                        return intent + 1;
                    }
                }
                return -1;
            }

            public static void main(String[] args) {
                System.out.println("Intents: " + troba());
            }
        }
        ```

        ```text
        Combinació: 739
        Intents: 740
        ```

        Amb quatre xifres, en el pitjor cas, 10.000 intents. Cada xifra més multiplica per 10 el nombre de possibilitats: per això les contrasenyes llargues són més segures.

!!! example "Repàs 2.15. Explica-ho"
    Respon breument:

    1. Quina diferència hi ha entre un paràmetre i un argument?
    2. Què vol dir que un mètode és `void`?
    3. Quines dues parts ha de tenir una funció recursiva? Què passa si en falta una?
    4. Per què la cerca binària necessita una llista ordenada?
    5. Per què el Fibonacci recursiu és tan lent?

    ??? success "Solució"
        1. El paràmetre és la variable que apareix a la definició de la funció (`int n`); l'argument és el valor concret que es passa quan es crida (`factorial(5)`).
        2. Que no torna cap valor: fa una acció (mostrar dades, modificar un array...) però no se'n pot fer servir el resultat en una expressió.
        3. El cas base i el cas recursiu. Sense cas base, les crides no acaben mai i el programa s'atura amb un `StackOverflowError`; sense cas recursiu, la funció no és recursiva.
        4. Perquè decideix a quina meitat continuar cercant comparant amb l'element del mig: només si està ordenada es pot saber que tots els de l'esquerra són més petits i tots els de la dreta, més grans.
        5. Perquè cada crida en fa dues i les dues branques tornen a calcular els mateixos valors moltes vegades. El nombre de crides creix exponencialment amb `n`.

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), lliçons 51 a 55, i del seu repositori de codi [mouredev/hello-java](https://github.com/mouredev/hello-java) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi; els exemples i els exercicis són propis i en català. Els apartats sobre llibreries, lambdes, recursivitat i estratègies de resolució de problemes són propis. L'algorisme de la lletra del DNI és el que publica el Ministeri de l'Interior. Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana.
