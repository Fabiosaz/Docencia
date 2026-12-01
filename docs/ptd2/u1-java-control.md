# Unitat 1. De Python a Java (II): condicionals, col·leccions i bucles

En aquesta segona part de la unitat passam a Java les estructures de control i les col·leccions que ja coneixes de Python: `if`, `match`, les llistes, els conjunts, els diccionaris i els bucles. Les idees són les mateixes; Java hi afegeix dues coses noves: els **arrays** de mida fixa i la necessitat d'indicar el tipus dels elements de cada col·lecció.

| Fitxa de la unitat (part II) | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | [Unitat 1, part I](u1-java-primers-passos.md). De PTD I, les unitats 4, 5 i 7 (condicionals, bucles i col·leccions en Python) |
| **Vídeo** | [Curs «Java y POO» de MoureDev](https://youtu.be/JOAqpdM36wI), lliçons 35 a 50 (unes 2 hores i 15 minuts) |
| **Durada orientativa** | 7-9 sessions |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 1.2: programar aplicacions emprant els principis de programació i adaptant els algorismes a un llenguatge de programació específic |

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI?start=9908" title="Curs «Java y POO» de MoureDev, a partir de la lliçó 35" loading="lazy" allowfullscreen></iframe>
</div>

## 1.10. Condicionals: `if`

> **Vídeo:** [lliçó 35, «Condicionales»](https://youtu.be/JOAqpdM36wI?t=9908) · [lliçó 36, «Sentencia if»](https://youtu.be/JOAqpdM36wI?t=9978)

=== "Python"

    ```python
    if nota >= 9:
        print("Excel·lent")
    elif nota >= 5:
        print("Aprovat")
    else:
        print("Suspès")
    ```

=== "Java"

    ```java
    if (nota >= 9) {
        System.out.println("Excel·lent");
    } else if (nota >= 5) {
        System.out.println("Aprovat");
    } else {
        System.out.println("Suspès");
    }
    ```

Les diferències: la condició va sempre **entre parèntesis**, els blocs entre **claus**, i `elif` s'escriu `else if`.

!!! warning "Posa sempre les claus"
    Si un bloc té una sola instrucció, Java permet ometre les claus. No ho facis: si després hi afegeixes una segona línia, quedarà fora del `if` encara que estigui sagnada, perquè a Java el sagnat no compta.

### 1.10.1. L'operador ternari

Per triar entre dos valors en una sola expressió hi ha l'operador `condició ? valor_si_cert : valor_si_fals`, equivalent al `x if condició else y` de Python:

```java
String resultat = nota >= 5 ? "Aprovat" : "Suspès";
```

!!! example "Exercici 1.14"
    Demana un número enter i digues si és positiu, negatiu o zero, i també si és parell o senar.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Signe {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Número: ");
                int n = teclat.nextInt();

                if (n > 0) {
                    System.out.println("Positiu");
                } else if (n < 0) {
                    System.out.println("Negatiu");
                } else {
                    System.out.println("Zero");
                }
                System.out.println(n % 2 == 0 ? "Parell" : "Senar");
                teclat.close();
            }
        }
        ```

        Amb `-7`:

        ```text
        Número: -7
        Negatiu
        Senar
        ```

        Compte amb els negatius: `-7 % 2` dona `-1`, no `1`. Per això la condició és `n % 2 == 0` i no `n % 2 == 1`.

!!! example "Exercici 1.15"
    Una entrada al cinema costa 8 €. Els menors de 12 anys i els majors de 65 paguen 5 €, i el dimecres tothom paga 4 €. Demana l'edat i si és dimecres (`true` o `false`) i mostra el preu.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Cinema {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Edat: ");
                int edat = teclat.nextInt();
                System.out.print("És dimecres? (true/false): ");
                boolean dimecres = teclat.nextBoolean();

                int preu;
                if (dimecres) {
                    preu = 4;
                } else if (edat < 12 || edat > 65) {
                    preu = 5;
                } else {
                    preu = 8;
                }
                System.out.println("Preu: " + preu + " €");
                teclat.close();
            }
        }
        ```

        Amb `70` i `false`:

        ```text
        Edat: 70
        És dimecres? (true/false): false
        Preu: 5 €
        ```

        L'ordre de les condicions importa: el dimecres es comprova primer perquè té prioritat sobre l'edat.

## 1.11. Condicionals: `switch`

> **Vídeo:** [lliçó 37, «Sentencia switch»](https://youtu.be/JOAqpdM36wI?t=10678) · [lliçó 38, «Ejercicios: Condicionales»](https://youtu.be/JOAqpdM36wI?t=11021)

Quan una variable es compara amb una llista de valors concrets, `switch` és més clar que una cadena de `else if`. És l'equivalent del `match` de Python. Java en té dues formes.

La **clàssica**, amb `case`, dos punts i `break`:

```java
switch (dia) {
    case 1:
        System.out.println("Dilluns");
        break;
    case 6:
    case 7:
        System.out.println("Cap de setmana");
        break;
    default:
        System.out.println("Entre setmana");
}
```

La **moderna** (Java 14 o posterior), amb fletxes. No necessita `break`, admet diversos valors per `case` i pot tornar un valor:

```java
public class Dies {

    public static void main(String[] args) {
        int dia = 6;

        switch (dia) {
            case 1 -> System.out.println("Dilluns");
            case 6, 7 -> System.out.println("Cap de setmana");
            default -> System.out.println("Entre setmana");
        }

        String tipus = switch (dia) {
            case 6, 7 -> "festiu";
            default -> "lectiu";
        };
        System.out.println("El dia " + dia + " és " + tipus);
    }
}
```

```text
Cap de setmana
El dia 6 és festiu
```

!!! danger "El `break` oblidat"
    A la forma clàssica, si oblides el `break`, l'execució «cau» al `case` següent i n'executa també el codi (en anglès, *fall-through*). És una font d'errors molt habitual; per això, sempre que puguis, fes servir la forma amb fletxes.

`switch` funciona amb `int`, `char`, `String` i tipus enumerats, però no amb `double` ni amb condicions com `nota >= 5`: per a intervals, fes servir `if`.

!!! example "Exercici 1.16"
    Demana el número d'un mes (1-12) i mostra quants de dies té (en un any no de traspàs). Si el número no és vàlid, mostra un missatge d'error. Fes-ho amb un `switch` modern que torni el valor.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class DiesMes {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Mes: ");
                int mes = teclat.nextInt();

                int dies = switch (mes) {
                    case 2 -> 28;
                    case 4, 6, 9, 11 -> 30;
                    case 1, 3, 5, 7, 8, 10, 12 -> 31;
                    default -> -1;
                };

                if (dies == -1) {
                    System.out.println("Mes no vàlid");
                } else {
                    System.out.println("El mes " + mes + " té " + dies + " dies");
                }
                teclat.close();
            }
        }
        ```

        Amb `9`:

        ```text
        Mes: 9
        El mes 9 té 30 dies
        ```

!!! example "Exercici 1.17"
    Fes una calculadora: demana dos números decimals i un operador (`+`, `-`, `*` o `/`) i mostra el resultat. Si l'operador no és vàlid, o si es vol dividir per zero, mostra un missatge d'error.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Calculadora {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Primer número: ");
                double a = teclat.nextDouble();
                System.out.print("Operador: ");
                String op = teclat.next();
                System.out.print("Segon número: ");
                double b = teclat.nextDouble();

                switch (op) {
                    case "+" -> System.out.println(a + b);
                    case "-" -> System.out.println(a - b);
                    case "*" -> System.out.println(a * b);
                    case "/" -> {
                        if (b == 0) {
                            System.out.println("No es pot dividir per zero");
                        } else {
                            System.out.println(a / b);
                        }
                    }
                    default -> System.out.println("Operador no vàlid");
                }
                teclat.close();
            }
        }
        ```

        Amb `7`, `/` i `2`:

        ```text
        Primer número: 7
        Operador: /
        Segon número: 2
        3.5
        ```

        Quan un `case` amb fletxa necessita diverses instruccions, es posen entre claus. Un `switch` sobre `String` compara amb `equals`, no amb `==`, així que aquí no hi ha el problema de l'apartat 1.7.2.

## 1.12. Arrays

> **Vídeo:** [lliçó 39, «Estructuras de datos»](https://youtu.be/JOAqpdM36wI?t=11115) · [lliçó 40, «Arrays»](https://youtu.be/JOAqpdM36wI?t=11194)

Un **array** guarda una quantitat **fixa** d'elements, tots del mateix tipus. És la col·lecció més bàsica de Java i no té equivalent directe a Python (la llista de Python s'assembla més a l'`ArrayList` de l'apartat següent).

```java
import java.util.Arrays;

public class Arrays1 {

    public static void main(String[] args) {
        int[] notes = {7, 4, 9, 6};          // amb valors inicials
        String[] noms = new String[3];       // buit, amb 3 posicions

        System.out.println(notes[0]);        // primer element
        System.out.println(notes.length);    // mida: sense parèntesis
        notes[1] = 5;                        // modificar
        noms[0] = "Joana";

        System.out.println(Arrays.toString(notes));
        System.out.println(Arrays.toString(noms));

        Arrays.sort(notes);                  // ordena l'array original
        System.out.println(Arrays.toString(notes));
    }
}
```

```text
7
4
[7, 5, 9, 6]
[Joana, null, null]
[5, 6, 7, 9]
```

Fixa-t'hi:

- Les posicions d'un array creat buit tenen un **valor per defecte**: `0` per als números, `false` per als `boolean` i `null` (cap objecte) per als `String`.
- La mida és `notes.length`, sense parèntesis (en canvi, a les cadenes és `length()`, amb parèntesis).
- Un array no es pot fer més gran: si necessites afegir elements, fes servir un `ArrayList`.
- Si accedeixes a una posició que no existeix, per exemple `notes[4]`, el programa s'atura amb una `ArrayIndexOutOfBoundsException`.
- `System.out.println(notes)` no mostra el contingut, sinó una cosa com `[I@1b6d3586`. Per veure'l, fes servir `Arrays.toString(notes)`.

## 1.13. Llistes: `ArrayList`

> **Vídeo:** [lliçó 41, «Listas»](https://youtu.be/JOAqpdM36wI?t=12233)

Un `ArrayList` és una llista que creix i decreix, com la de Python. Entre `< >` s'indica el tipus dels elements:

```java
import java.util.ArrayList;

public class Llistes {

    public static void main(String[] args) {
        ArrayList<String> compra = new ArrayList<>();
        compra.add("pa");
        compra.add("llet");
        compra.add("ous");
        compra.add(1, "oli");                 // insereix a la posició 1

        System.out.println(compra);
        System.out.println(compra.size());    // mida
        System.out.println(compra.get(0));    // element de la posició 0
        compra.set(0, "pa integral");         // substitueix
        compra.remove("llet");                // esborra per valor
        System.out.println(compra);
        System.out.println(compra.contains("ous"));
        System.out.println(compra.indexOf("ous"));
    }
}
```

```text
[pa, oli, llet, ous]
4
pa
[pa integral, oli, ous]
true
2
```

| Operació | Python (`l` és una llista) | Java (`l` és un `ArrayList`) |
| --- | --- | --- |
| Afegir al final | `l.append(x)` | `l.add(x)` |
| Inserir a la posició `i` | `l.insert(i, x)` | `l.add(i, x)` |
| Llegir | `l[i]` | `l.get(i)` |
| Modificar | `l[i] = x` | `l.set(i, x)` |
| Esborrar per posició | `del l[i]` o `l.pop(i)` | `l.remove(i)` |
| Esborrar per valor | `l.remove(x)` | `l.remove(x)` |
| Mida | `len(l)` | `l.size()` |
| Conté | `x in l` | `l.contains(x)` |
| Buidar | `l.clear()` | `l.clear()` |

### 1.13.1. Llistes de números: `Integer` i `Double`

Les col·leccions de Java no poden guardar tipus primitius directament. Per a cada primitiu hi ha una classe «embolcall» (*wrapper*): `Integer` per a `int`, `Double` per a `double`, `Boolean`, `Character`... Java converteix automàticament d'un a l'altre.

```java
ArrayList<Integer> punts = new ArrayList<>();   // no ArrayList<int>
punts.add(10);
int primer = punts.get(0);
```

!!! warning "`remove` amb una llista d'enters"
    Amb un `ArrayList<Integer>`, `punts.remove(1)` esborra l'element de la **posició** 1, no el número 1. Per esborrar el valor, escriu `punts.remove(Integer.valueOf(1))`.

!!! example "Exercici 1.18"
    Crea un array amb les temperatures màximes d'una setmana: 18,5; 21; 19,5; 23; 22,5; 17; 20. Mostra la temperatura del dijous (quarta posició), la mida de l'array i l'array ordenat de menor a major.

    ??? success "Solució"
        ```java
        import java.util.Arrays;

        public class Temperatures {

            public static void main(String[] args) {
                double[] temps = {18.5, 21, 19.5, 23, 22.5, 17, 20};
                System.out.println("Dijous: " + temps[3]);
                System.out.println("Dies: " + temps.length);
                Arrays.sort(temps);
                System.out.println(Arrays.toString(temps));
            }
        }
        ```

        ```text
        Dijous: 23.0
        Dies: 7
        [17.0, 18.5, 19.5, 20.0, 21.0, 22.5, 23.0]
        ```

        El dijous és la posició 3 perquè, com a Python, es comença a comptar per 0. Després d'ordenar, l'array original ja no està en ordre de dies: si el necessites, fes-ne una còpia abans amb `Arrays.copyOf(temps, temps.length)`.

!!! example "Exercici 1.19"
    Crea un `ArrayList` buit per a la llista de deures. Afegeix-hi «Mates p. 45», «Llegir capítol 3» i «Pràctica de Java». Després, posa «Examen d'anglès» al principi, marca com a fet (esborra) «Llegir capítol 3» i mostra quantes tasques queden i quina és la primera.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class Deures {

            public static void main(String[] args) {
                ArrayList<String> deures = new ArrayList<>();
                deures.add("Mates p. 45");
                deures.add("Llegir capítol 3");
                deures.add("Pràctica de Java");
                deures.add(0, "Examen d'anglès");
                deures.remove("Llegir capítol 3");

                System.out.println(deures);
                System.out.println("Queden " + deures.size() + " tasques");
                System.out.println("Primera: " + deures.get(0));
            }
        }
        ```

        ```text
        [Examen d'anglès, Mates p. 45, Pràctica de Java]
        Queden 3 tasques
        Primera: Examen d'anglès
        ```

## 1.14. Conjunts i mapes

> **Vídeo:** [lliçó 42, «Sets»](https://youtu.be/JOAqpdM36wI?t=13502) · [lliçó 43, «Maps»](https://youtu.be/JOAqpdM36wI?t=14574) · [lliçó 44, «Ejercicios: Estructuras»](https://youtu.be/JOAqpdM36wI?t=15680)

### 1.14.1. Conjunts: `HashSet`

Un **conjunt** no admet elements repetits i no té posicions, com el `set` de Python:

```java
import java.util.HashSet;
import java.util.TreeSet;

public class Conjunts {

    public static void main(String[] args) {
        HashSet<String> municipis = new HashSet<>();
        municipis.add("Palma");
        municipis.add("Marratxí");
        municipis.add("Palma");                  // repetit: no s'afegeix
        System.out.println(municipis.add("Inca")); // add torna true si l'ha afegit
        System.out.println(municipis.add("Inca")); // i false si ja hi era
        System.out.println(municipis.size());
        System.out.println(municipis.contains("Palma"));
        municipis.remove("Marratxí");

        TreeSet<String> ordenats = new TreeSet<>(municipis); // sempre ordenat
        System.out.println(ordenats);
    }
}
```

```text
true
false
3
true
[Inca, Palma]
```

Un `HashSet` **no garanteix cap ordre**: en mostrar-lo, els elements poden sortir en qualsevol ordre. Si el necessites ordenat, fes servir `TreeSet`; si vols conservar l'ordre en què s'han afegit, `LinkedHashSet`.

### 1.14.2. Mapes: `HashMap`

Un **mapa** guarda parelles clau-valor, com el diccionari de Python. Entre `< >` s'indiquen el tipus de la clau i el del valor:

```java
import java.util.HashMap;

public class Mapes {

    public static void main(String[] args) {
        HashMap<String, Integer> edats = new HashMap<>();
        edats.put("Xisca", 17);
        edats.put("Tomeu", 18);
        edats.put("Xisca", 16);                       // la clau existeix: en canvia el valor

        System.out.println(edats.get("Tomeu"));
        System.out.println(edats.get("Pere"));        // clau que no hi és: null
        System.out.println(edats.getOrDefault("Pere", 0));
        System.out.println(edats.containsKey("Xisca"));
        System.out.println(edats.size());
        edats.remove("Tomeu");
        System.out.println(edats);
    }
}
```

```text
18
null
0
true
2
{Xisca=16}
```

| Operació | Python (`d` és un diccionari) | Java (`d` és un `HashMap`) |
| --- | --- | --- |
| Afegir o modificar | `d[k] = v` | `d.put(k, v)` |
| Llegir | `d[k]` | `d.get(k)` (torna `null` si no hi és) |
| Llegir amb valor per defecte | `d.get(k, 0)` | `d.getOrDefault(k, 0)` |
| Conté la clau | `k in d` | `d.containsKey(k)` |
| Esborrar | `del d[k]` | `d.remove(k)` |
| Claus / valors | `d.keys()` / `d.values()` | `d.keySet()` / `d.values()` |

Com amb els conjunts, un `HashMap` no garanteix l'ordre; un `TreeMap` el manté ordenat per clau i un `LinkedHashMap`, per ordre d'inserció.

!!! example "Exercici 1.20"
    Tens aquest array amb els municipis dels alumnes d'un grup: Palma, Marratxí, Palma, Inca, Llucmajor, Palma, Inca. Fes servir un conjunt per saber quants de municipis **diferents** hi ha i mostra'ls ordenats alfabèticament.

    ??? success "Solució"
        ```java
        import java.util.Arrays;
        import java.util.TreeSet;

        public class MunicipisDiferents {

            public static void main(String[] args) {
                String[] municipis = {"Palma", "Marratxí", "Palma", "Inca", "Llucmajor", "Palma", "Inca"};
                TreeSet<String> diferents = new TreeSet<>(Arrays.asList(municipis));
                System.out.println(diferents.size() + " municipis diferents");
                System.out.println(diferents);
            }
        }
        ```

        ```text
        4 municipis diferents
        [Inca, Llucmajor, Marratxí, Palma]
        ```

        `Arrays.asList` converteix un array en una llista, que es pot passar directament al constructor del conjunt.

!!! example "Exercici 1.21"
    Crea una agenda amb un `HashMap<String, String>` (nom → telèfon) amb tres contactes. Després: modifica el telèfon d'un, esborra'n un altre, consulta el telèfon d'un contacte que no existeix fent servir un valor per defecte, i mostra l'agenda final.

    ??? success "Solució"
        ```java
        import java.util.HashMap;

        public class Agenda {

            public static void main(String[] args) {
                HashMap<String, String> agenda = new HashMap<>();
                agenda.put("Neus", "600111222");
                agenda.put("Toni", "600333444");
                agenda.put("Llorenç", "600555666");

                agenda.put("Toni", "611000000");
                agenda.remove("Llorenç");
                System.out.println(agenda.getOrDefault("Maria", "Sense telèfon"));
                System.out.println(agenda);
            }
        }
        ```

        ```text
        Sense telèfon
        {Neus=600111222, Toni=611000000}
        ```

        Els telèfons es guarden com a `String` i no com a `int`: no s'hi fan operacions, i un número que comenci per 0 o per `+34` no cabria bé en un enter.

## 1.15. Bucles

> **Vídeo:** [lliçó 45, «Bucles»](https://youtu.be/JOAqpdM36wI?t=15862) · [lliçó 46, «for»](https://youtu.be/JOAqpdM36wI?t=16003) · [lliçó 47, «forEach»](https://youtu.be/JOAqpdM36wI?t=16646) · [lliçó 48, «while / do while»](https://youtu.be/JOAqpdM36wI?t=17199) · [lliçó 49, «Control de bucles»](https://youtu.be/JOAqpdM36wI?t=17688) · [lliçó 50, «Ejercicios: Bucles»](https://youtu.be/JOAqpdM36wI?t=17993)

### 1.15.1. `for` amb comptador

El `for` de Java té tres parts separades per punt i coma: la **inicialització**, la **condició** per continuar i l'**actualització** després de cada volta.

=== "Python"

    ```python
    for i in range(0, 10, 2):
        print(i)
    ```

=== "Java"

    ```java
    for (int i = 0; i < 10; i += 2) {
        System.out.println(i);
    }
    ```

| Python | Java |
| --- | --- |
| `for i in range(5):` | `for (int i = 0; i < 5; i++)` |
| `for i in range(1, 11):` | `for (int i = 1; i <= 10; i++)` |
| `for i in range(10, 0, -1):` | `for (int i = 10; i > 0; i--)` |
| `for i in range(len(notes)):` | `for (int i = 0; i < notes.length; i++)` |

### 1.15.2. `for-each`: recórrer una col·lecció

Per recórrer tots els elements sense necessitat de la posició hi ha el *for-each*, equivalent al `for x in llista` de Python. Funciona amb arrays, llistes i conjunts; per a un mapa es recorren les claus amb `keySet()` o les parelles amb `entrySet()`:

```java
import java.util.HashMap;
import java.util.TreeMap;

public class ForEach {

    public static void main(String[] args) {
        String[] colors = {"vermell", "verd", "blau"};
        for (String color : colors) {
            System.out.println(color);
        }

        TreeMap<String, Integer> estoc = new TreeMap<>();
        estoc.put("pomes", 12);
        estoc.put("peres", 0);
        estoc.put("taronges", 30);
        for (String fruita : estoc.keySet()) {
            System.out.println(fruita + ": " + estoc.get(fruita));
        }
        for (var parella : estoc.entrySet()) {
            System.out.println(parella.getKey() + " -> " + parella.getValue());
        }
    }
}
```

```text
vermell
verd
blau
peres: 0
pomes: 12
taronges: 30
peres -> 0
pomes -> 12
taronges -> 30
```

!!! warning "No esborris mentre recorres"
    Si esborres elements d'un `ArrayList` dins un *for-each* que el recorre, Java atura el programa amb una `ConcurrentModificationException`. Per esborrar segons una condició, fes servir `llista.removeIf(x -> condició)` o un `for` amb índex que vagi del final cap al principi.

### 1.15.3. `while` i `do-while`

El `while` funciona igual que a Python. El `do-while` és nou: comprova la condició **al final**, i per tant el bloc s'executa almenys una vegada. És ideal per validar dades: es demana el valor i es torna a demanar mentre no sigui correcte.

```java
import java.util.Scanner;

public class Validar {

    public static void main(String[] args) {
        Scanner teclat = new Scanner(System.in);
        int nota;
        do {
            System.out.print("Nota (0-10): ");
            nota = teclat.nextInt();
        } while (nota < 0 || nota > 10);
        System.out.println("Nota desada: " + nota);
        teclat.close();
    }
}
```

Si l'usuari escriu `12`, després `-1` i després `8`:

```text
Nota (0-10): 12
Nota (0-10): -1
Nota (0-10): 8
Nota desada: 8
```

### 1.15.4. `break` i `continue`

Com a Python, `break` surt del bucle i `continue` salta a la volta següent.

```java
public class Control {

    public static void main(String[] args) {
        int[] dades = {4, 7, -2, 9, 3};
        for (int d : dades) {
            if (d < 0) {
                System.out.println("Valor negatiu: aturat");
                break;
            }
            System.out.println(d);
        }

        for (int i = 1; i <= 10; i++) {
            if (i % 3 == 0) {
                continue;     // salta els múltiples de 3
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

```text
4
7
Valor negatiu: aturat
1 2 4 5 7 8 10
```

!!! example "Exercici 1.22"
    Mostra en una línia, separats per espais:

    1. Els números de l'1 al 10 amb un `for`.
    2. Els números del 10 a l'1 amb un `while`.
    3. Els múltiples de 5 entre 5 i 50 amb un `for` que avanci de 5 en 5.

    ??? success "Solució"
        ```java
        public class Sequencies {

            public static void main(String[] args) {
                for (int i = 1; i <= 10; i++) {
                    System.out.print(i + " ");
                }
                System.out.println();

                int j = 10;
                while (j >= 1) {
                    System.out.print(j + " ");
                    j--;
                }
                System.out.println();

                for (int k = 5; k <= 50; k += 5) {
                    System.out.print(k + " ");
                }
                System.out.println();
            }
        }
        ```

        ```text
        1 2 3 4 5 6 7 8 9 10
        10 9 8 7 6 5 4 3 2 1
        5 10 15 20 25 30 35 40 45 50
        ```

!!! example "Exercici 1.23"
    Donat l'array de notes `{6.5, 8, 4.5, 9, 3, 7.5, 5}`, calcula amb un *for-each* la mitjana, la nota màxima, la mínima i quants d'aprovats hi ha. Mostra la mitjana amb dos decimals.

    ??? success "Solució"
        ```java
        public class EstadistiquesNotes {

            public static void main(String[] args) {
                double[] notes = {6.5, 8, 4.5, 9, 3, 7.5, 5};
                double suma = 0;
                double max = notes[0];
                double min = notes[0];
                int aprovats = 0;

                for (double n : notes) {
                    suma += n;
                    if (n > max) max = n;
                    if (n < min) min = n;
                    if (n >= 5) aprovats++;
                }
                System.out.printf("Mitjana: %.2f%n", suma / notes.length);
                System.out.println("Màxima: " + max + ", mínima: " + min);
                System.out.println("Aprovats: " + aprovats + " de " + notes.length);
            }
        }
        ```

        ```text
        Mitjana: 6,21
        Màxima: 9.0, mínima: 3.0
        Aprovats: 5 de 7
        ```

        El màxim i el mínim s'inicialitzen amb el primer element, no amb 0: si totes les dades fossin negatives, començar amb 0 donaria un màxim incorrecte.

!!! example "Exercici 1.24"
    Demana números enters a l'usuari fins que escrigui `0`. Al final, mostra quants de números ha escrit (sense comptar el 0) i quina és la seva suma.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class SumaFinsZero {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                int suma = 0;
                int quantitat = 0;
                int n;
                do {
                    System.out.print("Número (0 per acabar): ");
                    n = teclat.nextInt();
                    if (n != 0) {
                        suma += n;
                        quantitat++;
                    }
                } while (n != 0);
                System.out.println("Has escrit " + quantitat + " números, que sumen " + suma);
                teclat.close();
            }
        }
        ```

        Amb `5`, `12`, `-3` i `0`:

        ```text
        Número (0 per acabar): 5
        Número (0 per acabar): 12
        Número (0 per acabar): -3
        Número (0 per acabar): 0
        Has escrit 3 números, que sumen 14
        ```

!!! example "Exercici 1.25"
    Recorre el `HashMap` de l'estoc d'una botiga (`"llapis"` → 40, `"gomes"` → 0, `"carpetes"` → 7, `"retoladors"` → 0) i mostra només els productes esgotats. Després esborra'ls del mapa amb `removeIf` i mostra el mapa resultant.

    ??? success "Solució"
        ```java
        import java.util.HashMap;

        public class Esgotats {

            public static void main(String[] args) {
                HashMap<String, Integer> estoc = new HashMap<>();
                estoc.put("llapis", 40);
                estoc.put("gomes", 0);
                estoc.put("carpetes", 7);
                estoc.put("retoladors", 0);

                for (String producte : estoc.keySet()) {
                    if (estoc.get(producte) == 0) {
                        System.out.println("Esgotat: " + producte);
                    }
                }
                estoc.values().removeIf(quantitat -> quantitat == 0);
                System.out.println(estoc);
            }
        }
        ```

        ```text
        Esgotat: gomes
        Esgotat: retoladors
        {llapis=40, carpetes=7}
        ```

        `quantitat -> quantitat == 0` és una **expressió lambda**, una funció curta sense nom, com les `lambda` de Python. Les veuràs més a fons a la unitat 2. Recorda que l'ordre de sortida d'un `HashMap` no està garantit.

## 1.16. Bucles imbricats i matrius

Un bucle dins un altre bucle és un **bucle imbricat**: per cada volta del bucle exterior, l'interior fa totes les seves voltes. S'usen per treballar amb taules, per comparar tots els elements amb tots, o per dibuixar figures.

### 1.16.1. Matrius (arrays de dues dimensions)

Una **matriu** és un array d'arrays: té files i columnes, com un full de càlcul.

```java
public class Matriu {

    public static void main(String[] args) {
        // 3 alumnes (files) x 4 exàmens (columnes)
        int[][] notes = {
            {7, 8, 6, 9},
            {5, 4, 6, 5},
            {9, 9, 8, 10}
        };
        System.out.println(notes[1][2]);        // fila 1, columna 2: 6
        System.out.println(notes.length);       // files: 3
        System.out.println(notes[0].length);    // columnes: 4

        for (int fila = 0; fila < notes.length; fila++) {
            int suma = 0;
            for (int col = 0; col < notes[fila].length; col++) {
                System.out.printf("%4d", notes[fila][col]);
                suma += notes[fila][col];
            }
            System.out.printf("  | mitjana %.2f%n", (double) suma / notes[fila].length);
        }
    }
}
```

```text
6
3
4
   7   8   6   9  | mitjana 7,50
   5   4   6   5  | mitjana 5,00
   9   9   8  10  | mitjana 9,00
```

Una matriu buida es crea indicant les dues mides: `int[][] tauler = new int[8][8];`.

!!! example "Exercici 1.26"
    Mostra la taula de multiplicar de l'1 al 5 en forma de quadre, amb cada valor alineat en 4 caràcters.

    ??? success "Solució"
        ```java
        public class TaulaMultiplicar {

            public static void main(String[] args) {
                for (int i = 1; i <= 5; i++) {
                    for (int j = 1; j <= 5; j++) {
                        System.out.printf("%4d", i * j);
                    }
                    System.out.println();
                }
            }
        }
        ```

        ```text
           1   2   3   4   5
           2   4   6   8  10
           3   6   9  12  15
           4   8  12  16  20
           5  10  15  20  25
        ```

!!! example "Exercici 1.27"
    Demana un número `n` i dibuixa un triangle d'asteriscs de `n` files, com aquest per a `n = 4`:

    ```text
    *
    **
    ***
    ****
    ```

    Després dibuixa'l invertit (de `n` asteriscs a 1).

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Triangle {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Files: ");
                int n = teclat.nextInt();

                for (int fila = 1; fila <= n; fila++) {
                    for (int k = 0; k < fila; k++) {
                        System.out.print("*");
                    }
                    System.out.println();
                }
                for (int fila = n; fila >= 1; fila--) {
                    System.out.println("*".repeat(fila));
                }
                teclat.close();
            }
        }
        ```

        Amb `4`:

        ```text
        Files: 4
        *
        **
        ***
        ****
        ****
        ***
        **
        *
        ```

        El segon triangle fa servir `"*".repeat(fila)`, que repeteix una cadena (com `"*" * fila` a Python). El primer ho fa amb un bucle imbricat, que és el que es demana practicar.

!!! example "Exercici 1.28"
    Amb la matriu de notes de l'apartat 1.16.1, calcula la mitjana de cada **examen** (columna) en lloc de la de cada alumne.

    ??? success "Solució"
        ```java
        public class MitjanaExamens {

            public static void main(String[] args) {
                int[][] notes = {
                    {7, 8, 6, 9},
                    {5, 4, 6, 5},
                    {9, 9, 8, 10}
                };
                for (int col = 0; col < notes[0].length; col++) {
                    int suma = 0;
                    for (int fila = 0; fila < notes.length; fila++) {
                        suma += notes[fila][col];
                    }
                    System.out.printf("Examen %d: %.2f%n", col + 1, (double) suma / notes.length);
                }
            }
        }
        ```

        ```text
        Examen 1: 7,00
        Examen 2: 7,00
        Examen 3: 6,67
        Examen 4: 8,00
        ```

        Ara el bucle exterior recorre les columnes i l'interior, les files. Canviar l'ordre dels bucles és el que canvia el sentit del recorregut.

## 1.17. Reptes

!!! example "Repte 1.3. El butlletí del grup"
    Escriu un programa que:

    1. Demani quants d'alumnes hi ha i, per a cada un, el nom i la nota (amb validació: la nota ha d'estar entre 0 i 10).
    2. Guardi les dades en un `LinkedHashMap<String, Double>`, que conserva l'ordre d'entrada.
    3. Mostri una taula amb el nom, la nota i la qualificació (Insuficient < 5, Suficient < 6, Bé < 7, Notable < 9, Excel·lent).
    4. Mostri la mitjana del grup i el nom de l'alumne amb la nota més alta.
    5. Mostri quants d'alumnes hi ha de cada qualificació, fent servir un altre mapa.

    ??? success "Solució"
        ```java
        import java.util.LinkedHashMap;
        import java.util.Scanner;

        public class Butlleti {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                LinkedHashMap<String, Double> notes = new LinkedHashMap<>();

                System.out.print("Nombre d'alumnes: ");
                int n = teclat.nextInt();
                teclat.nextLine(); // buida el salt de línia pendent

                for (int i = 1; i <= n; i++) {
                    System.out.print("Nom de l'alumne " + i + ": ");
                    String nom = teclat.nextLine();
                    double nota;
                    do {
                        System.out.print("Nota de " + nom + ": ");
                        nota = teclat.nextDouble();
                    } while (nota < 0 || nota > 10);
                    teclat.nextLine();
                    notes.put(nom, nota);
                }

                double suma = 0;
                String millor = "";
                double notaMillor = -1;
                LinkedHashMap<String, Integer> recompte = new LinkedHashMap<>();
                String[] qualificacions = {"Insuficient", "Suficient", "Bé", "Notable", "Excel·lent"};
                for (String q : qualificacions) {
                    recompte.put(q, 0);
                }

                System.out.println();
                for (String nom : notes.keySet()) {
                    double nota = notes.get(nom);
                    String q;
                    if (nota < 5) q = "Insuficient";
                    else if (nota < 6) q = "Suficient";
                    else if (nota < 7) q = "Bé";
                    else if (nota < 9) q = "Notable";
                    else q = "Excel·lent";

                    System.out.printf("%-10s %5.2f  %s%n", nom, nota, q);
                    recompte.put(q, recompte.get(q) + 1);
                    suma += nota;
                    if (nota > notaMillor) {
                        notaMillor = nota;
                        millor = nom;
                    }
                }
                System.out.printf("%nMitjana del grup: %.2f%n", suma / notes.size());
                System.out.println("Millor nota: " + millor);
                System.out.println(recompte);
                teclat.close();
            }
        }
        ```

        Amb 4 alumnes: Marta (8,5), Guillem (11, que es rebutja, i després 4), Sara (6,25) i Pep (9,5):

        ```text
        Nombre d'alumnes: 4
        Nom de l'alumne 1: Marta
        Nota de Marta: 8,5
        Nom de l'alumne 2: Guillem
        Nota de Guillem: 11
        Nota de Guillem: 4
        Nom de l'alumne 3: Sara
        Nota de Sara: 6,25
        Nom de l'alumne 4: Pep
        Nota de Pep: 9,5

        Marta       8,50  Notable
        Guillem     4,00  Insuficient
        Sara        6,25  Bé
        Pep         9,50  Excel·lent

        Mitjana del grup: 7,06
        Millor nota: Pep
        {Insuficient=1, Suficient=0, Bé=1, Notable=1, Excel·lent=1}
        ```

        Els detalls que fan que el programa funcioni bé: el `nextLine()` extra després de cada número (vegeu l'apartat 1.6), inicialitzar el recompte amb totes les qualificacions a 0 perquè surtin en ordre, i un `LinkedHashMap` en lloc d'un `HashMap` perquè la taula surti en el mateix ordre en què s'han introduït els alumnes.

!!! example "Repte 1.4. Endevina el número"
    El programa tria un número aleatori entre 1 i 100 i l'usuari l'ha d'endevinar. Després de cada intent, el programa diu si el número secret és més gran o més petit. Quan l'encerta, mostra quants d'intents ha necessitat. Si arriba a 7 intents sense encertar-lo, perd i el programa li diu quin era.

    Per obtenir el número aleatori: `int secret = new java.util.Random().nextInt(1, 101);` (Java 17 o posterior; a versions anteriors, `nextInt(100) + 1`).

    ??? success "Solució"
        ```java
        import java.util.Random;
        import java.util.Scanner;

        public class Endevina {

            public static void main(String[] args) {
                final int MAX_INTENTS = 7;
                Random atzar = new Random(7); // llavor fixa per poder repetir la prova
                int secret = atzar.nextInt(1, 101);
                Scanner teclat = new Scanner(System.in);

                int intents = 0;
                boolean encertat = false;
                while (intents < MAX_INTENTS && !encertat) {
                    System.out.print("Intent " + (intents + 1) + ": ");
                    int prova = teclat.nextInt();
                    intents++;
                    if (prova == secret) {
                        encertat = true;
                    } else if (prova < secret) {
                        System.out.println("És més gran");
                    } else {
                        System.out.println("És més petit");
                    }
                }

                if (encertat) {
                    System.out.println("Encertat en " + intents + " intents!");
                } else {
                    System.out.println("Has perdut. El número era " + secret);
                }
                teclat.close();
            }
        }
        ```

        Una partida d'exemple:

        ```text
        Intent 1: 50
        És més petit
        Intent 2: 25
        És més gran
        Intent 3: 37
        Encertat en 3 intents!
        ```

        - A la solució, `new Random(7)` fa servir una **llavor** fixa perquè la partida d'exemple sigui reproduïble. Per jugar de veritat, escriu `new Random()` sense llavor i cada partida tindrà un número diferent.
        - Amb 7 intents sempre es pot guanyar si cada vegada es tria el número del mig de l'interval possible, perquè 2<sup>7</sup> = 128 és més gran que 100. És la **cerca binària**, que veuràs a la unitat 2.

## 1.18. Exercicis de repàs

!!! example "Repàs 1.21. Major de tres"
    Demana tres números enters i mostra el més gran. Fes-ho primer amb `if` i després amb `Math.max`.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class MajorDeTres {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Tres números: ");
                int a = teclat.nextInt();
                int b = teclat.nextInt();
                int c = teclat.nextInt();

                int major = a;
                if (b > major) major = b;
                if (c > major) major = c;
                System.out.println("Amb if: " + major);
                System.out.println("Amb Math.max: " + Math.max(a, Math.max(b, c)));
                teclat.close();
            }
        }
        ```

        Amb `4 11 7`:

        ```text
        Tres números: 4 11 7
        Amb if: 11
        Amb Math.max: 11
        ```

!!! example "Repàs 1.22. Any de traspàs"
    Un any és de traspàs si és divisible per 4, excepte si ho és per 100, tret que també ho sigui per 400. Demana un any i digues si és de traspàs. Prova-ho amb 2024, 1900 i 2000.

    ??? success "Solució"
        ```java
        public class Traspas {

            public static void main(String[] args) {
                int[] anys = {2024, 1900, 2000, 2026};
                for (int any : anys) {
                    boolean traspas = (any % 4 == 0 && any % 100 != 0) || any % 400 == 0;
                    System.out.println(any + ": " + (traspas ? "de traspàs" : "no és de traspàs"));
                }
            }
        }
        ```

        ```text
        2024: de traspàs
        1900: no és de traspàs
        2000: de traspàs
        2026: no és de traspàs
        ```

        Aquí no es demanen els anys per teclat sinó que es proven tots de cop amb un array: és una manera ràpida de comprovar diversos casos.

!!! example "Repàs 1.23. Vocal o consonant"
    Demana una lletra i digues si és vocal o consonant, amb un `switch` modern. Ha de funcionar amb majúscules i minúscules. Si no és una lletra, digues-ho. Pista: `Character.isLetter(c)` i `Character.toLowerCase(c)`.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Vocal {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Lletra: ");
                char c = teclat.next().charAt(0);

                if (!Character.isLetter(c)) {
                    System.out.println("No és una lletra");
                } else {
                    String tipus = switch (Character.toLowerCase(c)) {
                        case 'a', 'e', 'i', 'o', 'u' -> "vocal";
                        default -> "consonant";
                    };
                    System.out.println(c + " és " + tipus);
                }
                teclat.close();
            }
        }
        ```

        Amb `E`:

        ```text
        Lletra: E
        E és vocal
        ```

        Les vocals accentuades (`à`, `é`...) sortirien com a consonants: per incloure-les, cal afegir-les al `case`.

!!! example "Repàs 1.24. Corregeix el `switch`"
    Aquest programa hauria de mostrar només `Dimarts`, però mostra tres línies. Per què? Corregeix-lo de dues maneres.

    ```java
    public class SwitchErroni {

        public static void main(String[] args) {
            int dia = 2;
            switch (dia) {
                case 1:
                    System.out.println("Dilluns");
                case 2:
                    System.out.println("Dimarts");
                case 3:
                    System.out.println("Dimecres");
                default:
                    System.out.println("Un altre dia");
            }
        }
    }
    ```

    ??? success "Solució"
        Mostra:

        ```text
        Dimarts
        Dimecres
        Un altre dia
        ```

        Falten els `break`: un cop entra al `case 2`, l'execució continua pels següents. Es corregeix afegint `break;` al final de cada `case` o, millor, passant a la forma amb fletxes (`case 2 -> System.out.println("Dimarts");`), on no cal `break`.

!!! example "Repàs 1.25. Suma dels parells"
    Calcula la suma dels números parells entre 1 i 100 amb un `for`. Després fes-ho amb un `while`.

    ??? success "Solució"
        ```java
        public class SumaParells {

            public static void main(String[] args) {
                int suma = 0;
                for (int i = 2; i <= 100; i += 2) {
                    suma += i;
                }
                System.out.println("Amb for: " + suma);

                int suma2 = 0;
                int j = 1;
                while (j <= 100) {
                    if (j % 2 == 0) {
                        suma2 += j;
                    }
                    j++;
                }
                System.out.println("Amb while: " + suma2);
            }
        }
        ```

        ```text
        Amb for: 2550
        Amb while: 2550
        ```

!!! example "Repàs 1.26. Factorial"
    Demana un número `n` i calcula `n!` (el producte de tots els enters de l'1 fins a `n`). Fes servir `long`. Prova-ho amb 5 i amb 20. Què passa amb 21?

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Factorial {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                while (teclat.hasNextInt()) {
                    int n = teclat.nextInt();
                    long fact = 1;
                    for (int i = 2; i <= n; i++) {
                        fact *= i;
                    }
                    System.out.println(n + "! = " + fact);
                }
                teclat.close();
            }
        }
        ```

        Amb `5`, `20` i `21`:

        ```text
        5
        5! = 120
        20
        20! = 2432902008176640000
        21
        21! = -4249290049419214848
        ```

        21! ja no cap en un `long` i el resultat «dona la volta» (desbordament), sense cap avís. Per a números tan grans hi ha la classe `BigInteger`. El bucle `while (teclat.hasNextInt())` llegeix números mentre n'hi hagi: és una manera de processar diverses entrades seguides.

!!! example "Repàs 1.27. Inverteix un text"
    Demana una paraula i mostra-la al revés recorrent-la amb un `for` des de l'última posició. Després digues si és un palíndrom (es llegeix igual en tots dos sentits), sense tenir en compte les majúscules.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Reves {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Paraula: ");
                String paraula = teclat.nextLine().trim();

                String reves = "";
                for (int i = paraula.length() - 1; i >= 0; i--) {
                    reves += paraula.charAt(i);
                }
                System.out.println(reves);
                System.out.println(paraula.equalsIgnoreCase(reves) ? "És palíndrom" : "No és palíndrom");
                teclat.close();
            }
        }
        ```

        Amb `Radar`:

        ```text
        Paraula: Radar
        radaR
        És palíndrom
        ```

!!! example "Repàs 1.28. Comptar vocals"
    Compta quantes vocals té la frase `"Programar en Java també és divertit"`. Considera també les vocals amb accent.

    ??? success "Solució"
        ```java
        public class ComptarVocals {

            public static void main(String[] args) {
                String frase = "Programar en Java també és divertit";
                String vocals = "aeiouàèéíòóú";
                int compte = 0;
                for (char c : frase.toLowerCase().toCharArray()) {
                    if (vocals.indexOf(c) != -1) {
                        compte++;
                    }
                }
                System.out.println("Vocals: " + compte);
            }
        }
        ```

        ```text
        Vocals: 12
        ```

        Un `String` no es pot recórrer directament amb *for-each*; `toCharArray()` el converteix en un array de `char`.

!!! example "Repàs 1.29. Freqüència de paraules"
    Compta quantes vegades apareix cada paraula a la frase `"el gat i el ca i el moix"` i mostra el resultat ordenat alfabèticament. Pista: `frase.split(" ")` separa la frase en un array de paraules.

    ??? success "Solució"
        ```java
        import java.util.TreeMap;

        public class Frequencia {

            public static void main(String[] args) {
                String frase = "el gat i el ca i el moix";
                TreeMap<String, Integer> compte = new TreeMap<>();
                for (String p : frase.split(" ")) {
                    compte.put(p, compte.getOrDefault(p, 0) + 1);
                }
                System.out.println(compte);
            }
        }
        ```

        ```text
        {ca=1, el=3, gat=1, i=2, moix=1}
        ```

        `getOrDefault(p, 0) + 1` és el patró per comptar: si la paraula encara no hi és, compta des de 0.

!!! example "Repàs 1.30. De l'array a l'`ArrayList`, al conjunt i al mapa"
    Donat l'array `{"Java", "Python", "Java", "SQL"}`, converteix-lo en un `ArrayList`, després en un `HashSet` (per treure'n els repetits) i finalment en un `TreeMap` on cada llenguatge sigui la clau i la seva longitud, el valor.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;
        import java.util.Arrays;
        import java.util.HashSet;
        import java.util.TreeMap;

        public class Conversio {

            public static void main(String[] args) {
                String[] array = {"Java", "Python", "Java", "SQL"};
                ArrayList<String> llista = new ArrayList<>(Arrays.asList(array));
                HashSet<String> conjunt = new HashSet<>(llista);
                TreeMap<String, Integer> mapa = new TreeMap<>();
                for (String llenguatge : conjunt) {
                    mapa.put(llenguatge, llenguatge.length());
                }
                System.out.println(llista);
                System.out.println(conjunt.size());
                System.out.println(mapa);
            }
        }
        ```

        ```text
        [Java, Python, Java, SQL]
        3
        {Java=4, Python=6, SQL=3}
        ```

!!! example "Repàs 1.31. Cercar a la llista"
    Tens un `ArrayList` amb els noms `Aina, Bernat, Carme, Damià, Elena`. Demana un nom i digues a quina posició és, o que no hi és. Fes-ho primer amb `indexOf` i després amb un bucle i `break`.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;
        import java.util.List;
        import java.util.Scanner;

        public class Cercar {

            public static void main(String[] args) {
                ArrayList<String> noms = new ArrayList<>(List.of("Aina", "Bernat", "Carme", "Damià", "Elena"));
                Scanner teclat = new Scanner(System.in);
                System.out.print("Nom: ");
                String cercat = teclat.nextLine().trim();

                System.out.println("Amb indexOf: " + noms.indexOf(cercat));

                int posicio = -1;
                for (int i = 0; i < noms.size(); i++) {
                    if (noms.get(i).equalsIgnoreCase(cercat)) {
                        posicio = i;
                        break;
                    }
                }
                System.out.println(posicio == -1 ? "No hi és" : "És a la posició " + posicio);
                teclat.close();
            }
        }
        ```

        Amb `carme`:

        ```text
        Nom: carme
        Amb indexOf: -1
        És a la posició 2
        ```

        `indexOf` dona −1 perquè distingeix majúscules; el bucle propi fa servir `equalsIgnoreCase` i el troba. `List.of(...)` crea una llista fixa, que aquí es copia dins un `ArrayList` perquè es pugui modificar.

!!! example "Repàs 1.32. Menú amb `do-while` i `switch`"
    Fes un menú per a un comptador que comença a 0, amb les opcions: 1 = sumar 1, 2 = restar 1, 3 = posar a zero, 0 = sortir. Després de cada opció, mostra el valor del comptador.

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class Menu {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                int comptador = 0;
                int opcio;
                do {
                    System.out.print("1 sumar | 2 restar | 3 zero | 0 sortir: ");
                    opcio = teclat.nextInt();
                    switch (opcio) {
                        case 1 -> comptador++;
                        case 2 -> comptador--;
                        case 3 -> comptador = 0;
                        case 0 -> System.out.println("Adéu");
                        default -> System.out.println("Opció no vàlida");
                    }
                    if (opcio != 0) {
                        System.out.println("Comptador: " + comptador);
                    }
                } while (opcio != 0);
                teclat.close();
            }
        }
        ```

        Amb les opcions `1`, `1`, `2`, `7`, `3` i `0`:

        ```text
        1 sumar | 2 restar | 3 zero | 0 sortir: 1
        Comptador: 1
        1 sumar | 2 restar | 3 zero | 0 sortir: 1
        Comptador: 2
        1 sumar | 2 restar | 3 zero | 0 sortir: 2
        Comptador: 1
        1 sumar | 2 restar | 3 zero | 0 sortir: 7
        Opció no vàlida
        Comptador: 1
        1 sumar | 2 restar | 3 zero | 0 sortir: 3
        Comptador: 0
        1 sumar | 2 restar | 3 zero | 0 sortir: 0
        Adéu
        ```

!!! example "Repàs 1.33. Quadrat buit"
    Demana una mida `n` i dibuixa un quadrat buit de `n × n` amb `#` al contorn i espais a dins. Per a `n = 5`:

    ```text
    #####
    #   #
    #   #
    #   #
    #####
    ```

    ??? success "Solució"
        ```java
        import java.util.Scanner;

        public class QuadratBuit {

            public static void main(String[] args) {
                Scanner teclat = new Scanner(System.in);
                System.out.print("Mida: ");
                int n = teclat.nextInt();
                for (int fila = 0; fila < n; fila++) {
                    for (int col = 0; col < n; col++) {
                        boolean vora = fila == 0 || fila == n - 1 || col == 0 || col == n - 1;
                        System.out.print(vora ? "#" : " ");
                    }
                    System.out.println();
                }
                teclat.close();
            }
        }
        ```

        Amb `5`:

        ```text
        Mida: 5
        #####
        #   #
        #   #
        #   #
        #####
        ```

!!! example "Repàs 1.34. Parelles que sumen 10"
    Donat l'array `{3, 7, 5, 2, 8, 5, 1}`, mostra totes les parelles de posicions diferents que sumen 10, sense repetir la mateixa parella en ordre invers.

    ??? success "Solució"
        ```java
        public class Parelles {

            public static void main(String[] args) {
                int[] v = {3, 7, 5, 2, 8, 5, 1};
                for (int i = 0; i < v.length; i++) {
                    for (int j = i + 1; j < v.length; j++) {
                        if (v[i] + v[j] == 10) {
                            System.out.println(v[i] + " + " + v[j] + " (posicions " + i + " i " + j + ")");
                        }
                    }
                }
            }
        }
        ```

        ```text
        3 + 7 (posicions 0 i 1)
        5 + 5 (posicions 2 i 5)
        2 + 8 (posicions 3 i 4)
        ```

        El truc és que `j` comença a `i + 1`: així no es compara cap element amb ell mateix i cada parella només surt una vegada.

!!! example "Repàs 1.35. Traça el bucle"
    Sense executar-lo, escriu què mostra aquest programa. Fes una taula amb els valors de `i` i de `x` a cada volta.

    ```java
    public class Traca {

        public static void main(String[] args) {
            int x = 1;
            for (int i = 1; i < 5; i++) {
                x = x * 2 + i;
            }
            System.out.println(x);
        }
    }
    ```

    ??? success "Solució"
        | Volta | `i` | `x` després |
        | --- | --- | --- |
        | 1 | 1 | 1·2 + 1 = 3 |
        | 2 | 2 | 3·2 + 2 = 8 |
        | 3 | 3 | 8·2 + 3 = 19 |
        | 4 | 4 | 19·2 + 4 = 42 |

        Quan `i` val 5, la condició `i < 5` és falsa i el bucle acaba. Sortida:

        ```text
        42
        ```

!!! example "Repàs 1.36. Màxim de cada fila"
    Donada la matriu `{{3, 9, 2}, {8, 1, 7}, {4, 6, 5}}`, mostra el màxim de cada fila i el màxim de tota la matriu.

    ??? success "Solució"
        ```java
        public class MaximFiles {

            public static void main(String[] args) {
                int[][] m = {{3, 9, 2}, {8, 1, 7}, {4, 6, 5}};
                int maxGlobal = m[0][0];
                for (int fila = 0; fila < m.length; fila++) {
                    int maxFila = m[fila][0];
                    for (int valor : m[fila]) {
                        if (valor > maxFila) maxFila = valor;
                    }
                    System.out.println("Fila " + fila + ": " + maxFila);
                    if (maxFila > maxGlobal) maxGlobal = maxFila;
                }
                System.out.println("Màxim global: " + maxGlobal);
            }
        }
        ```

        ```text
        Fila 0: 9
        Fila 1: 8
        Fila 2: 6
        Màxim global: 9
        ```

        Cada fila d'una matriu és un array, per això es pot recórrer amb *for-each*: `for (int valor : m[fila])`.

!!! example "Repàs 1.37. Explica-ho"
    Respon breument:

    1. Quina diferència hi ha entre un array i un `ArrayList`?
    2. Per què s'escriu `ArrayList<Integer>` i no `ArrayList<int>`?
    3. Quan triaries un `HashSet` en lloc d'un `ArrayList`? I un `HashMap`?
    4. Quina diferència hi ha entre `while` i `do-while`?
    5. Per què és perillós un `switch` clàssic sense `break`?

    ??? success "Solució"
        1. Un array té una mida fixa que es decideix en crear-lo, i pot guardar tipus primitius; un `ArrayList` creix i decreix, i té mètodes per afegir, esborrar o cercar.
        2. Perquè les col·leccions només poden guardar objectes, i `int` és un tipus primitiu. `Integer` és la classe embolcall corresponent, i Java converteix automàticament entre tots dos.
        3. Un `HashSet` quan no vols repetits i no importa l'ordre (per exemple, la llista de municipis diferents), i quan has de comprovar sovint si un element hi és, que és molt ràpid. Un `HashMap` quan has d'associar cada clau a un valor (nom → telèfon, paraula → nombre d'aparicions).
        4. El `while` comprova la condició abans de cada volta, i pot no executar-se cap vegada; el `do-while` la comprova al final, i s'executa almenys una vegada.
        5. Perquè, sense `break`, l'execució continua pels `case` següents i executa codi que no tocava.

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), al qual s'enllaça per lliçons, i del seu repositori de codi [mouredev/hello-java](https://github.com/mouredev/hello-java) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi; els exemples, les explicacions i els exercicis són propis i en català, i s'hi afegeix la comparació amb Python. L'apartat de bucles imbricats i matrius és propi. Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana.
