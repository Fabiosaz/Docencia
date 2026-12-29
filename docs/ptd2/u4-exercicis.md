# Unitat 4. Banc d'exercicis d'excepcions i depuració

Aquest banc completa els exercicis de la [part II de la unitat 4](u4-poo-excepcions.md) amb **30 exercicis més** de Java, ordenats per tipus i, dins de cada tipus, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una idea de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees o trobar un error que no es veu a la primera. |
| ★★★ | Repte | Pensar el disseny abans de programar: diverses classes, decisions pròpies. |

| Apartat | Exercicis | Quants |
| --- | --- | --- |
| A. Llegeix i preveu (sense ordinador) | B4.1 a B4.7 | 7 |
| B. Troba l'error | B4.8 a B4.12 | 5 |
| C. Gestionar excepcions amb `try` i `catch` | B4.13 a B4.17 | 5 |
| D. Llançar excepcions: `throw` i `throws` | B4.18 a B4.21 | 4 |
| E. Excepcions personalitzades | B4.22 a B4.25 | 4 |
| F. Depuració | B4.26 a B4.28 | 3 |
| G. Programes complets | B4.29 i B4.30 | 2 |

Els apartats A i B es fan **sense ordinador** (primer) i són els que més s'assemblen a la part teòrica d'un examen; els de l'apartat F es fan amb el depurador de VS Code.

!!! tip "Com treure'n profit"
    - Cada solució és **un sol fitxer**, com a la unitat: la classe pública amb el `main` i, a sota, les classes i les excepcions pròpies sense `public`.
    - Quan un programa s'atura amb una excepció, llegeix la **primera línia `at`** de la traça: és on ha passat. Les de sota diuen com s'hi ha arribat (exercici B4.27).
    - Els programes que llegeixen del teclat fan servir un `Scanner` creat a partir d'un text (`new Scanner("17\n")`), perquè es puguin executar i comparar sense escriure res. Per provar-los amb el teclat, canvia'l per `new Scanner(System.in)`.
    - Totes les solucions s'han compilat i executat amb OpenJDK 21; les sortides i les traces de la pila que s'hi mostren són les obtingudes (els números de línia corresponen al codi tal com és a la pàgina).

## A. Llegeix i preveu (sense ordinador)

Escriu què mostra cada programa **abans** d'executar-lo. Després comprova-ho a VS Code.

!!! example "B4.1. ★ Números i no números"

    Què mostra?

    ```java
    public class NumerosINo {

        public static void main(String[] args) {
            String[] textos = {"12", "7.5", "-3", "", "4 "};
            int suma = 0;
            for (String t : textos) {
                try {
                    suma += Integer.parseInt(t);
                    System.out.println("OK " + t);
                } catch (NumberFormatException e) {
                    System.out.println("No és un enter: [" + t + "]");
                }
            }
            System.out.println("Suma: " + suma);
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        OK 12
        No és un enter: [7.5]
        OK -3
        No és un enter: []
        No és un enter: [4 ]
        Suma: 9
        ```

        `Integer.parseInt` només accepta enters escrits exactament: ni decimals, ni text buit, ni espais (per a `"4 "` caldria `t.trim()`). Com que el `try` és **dins** el bucle, un error no atura els altres valors.

!!! example "B4.2. ★ El que queda per fer"

    Què mostra? Quines línies del `try` no s'executen mai?

    ```java
    public class QuedaPerFer {

        public static void main(String[] args) {
            int[] v = {4, 8, 15};
            try {
                System.out.println("A");
                System.out.println(v[1]);
                System.out.println(v[3]);
                System.out.println("B");
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("C: " + e.getMessage());
            }
            System.out.println("D");
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        A
        8
        C: Index 3 out of bounds for length 3
        D
        ```

        Quan es llança l'excepció a `v[3]`, l'execució salta directament al `catch`: `println("B")` no s'executa mai. Després del `catch`, el programa continua normalment (`D`).

!!! example "B4.3. ★★ Quin `catch`?"

    Què mostra?

    ```java
    public class QuinCatch {

        static void prova(String s, int d) {
            try {
                int n = Integer.parseInt(s);
                int[] t = new int[2];
                t[n] = 100 / d;
                System.out.println("Fet: t[" + n + "] = " + t[n]);
            } catch (ArithmeticException e) {
                System.out.println("Aritmètica");
            } catch (RuntimeException e) {
                System.out.println("Altres: " + e.getClass().getSimpleName());
            }
        }

        public static void main(String[] args) {
            prova("1", 4);
            prova("1", 0);
            prova("5", 2);
            prova("u", 2);
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        Fet: t[1] = 25
        Aritmètica
        Altres: ArrayIndexOutOfBoundsException
        Altres: NumberFormatException
        ```

        Els `catch` es proven en ordre i s'executa el **primer** que encaixa. `ArrayIndexOutOfBoundsException` i `NumberFormatException` no són `ArithmeticException`, però sí `RuntimeException` (en són subclasses), i per això les recull el segon. Al tercer cas, fixa't que primer es calcula `100 / d` i després falla l'accés a `t[5]`.

!!! example "B4.4. ★★ `finally` sempre"

    Què mostra? Quantes vegades s'executa el `finally`?

    ```java
    public class FinallySempre {

        static int tancaments = 0;

        static String llegeix(String[] dades, int i) {
            try {
                return dades[i].toUpperCase();
            } catch (ArrayIndexOutOfBoundsException e) {
                return "fora";
            } finally {
                tancaments++;
            }
        }

        public static void main(String[] args) {
            String[] d = {"sol", null, "mar"};
            System.out.println(llegeix(d, 0));
            System.out.println(llegeix(d, 5));
            System.out.println(llegeix(d, 2));
            try {
                System.out.println(llegeix(d, 1));
            } catch (NullPointerException e) {
                System.out.println("null!");
            }
            System.out.println("Tancaments: " + tancaments);
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        SOL
        fora
        MAR
        null!
        Tancaments: 4
        ```

        El `finally` s'executa **sempre**: quan el `try` acaba amb `return`, quan l'excepció es captura i, també, quan l'excepció no es captura en aquell mètode (el `NullPointerException` de `d[1]`, que surt cap al `main`). Per això hi ha 4 tancaments. És on es posa el codi que s'ha de fer passi el que passi, com tancar un fitxer.

!!! example "B4.5. ★★ Cap amunt per la pila"

    Què mostra? Dibuixa la pila de crides en el moment de l'excepció.

    ```java
    public class CapAmunt {

        static void c(int x) {
            System.out.println("entra c");
            if (x < 0) {
                throw new IllegalArgumentException("x negatiu: " + x);
            }
            System.out.println("surt c");
        }

        static void b(int x) {
            System.out.println("entra b");
            c(x);
            System.out.println("surt b");
        }

        static void a(int x) {
            try {
                b(x);
            } catch (IllegalArgumentException e) {
                System.out.println("a ha capturat: " + e.getMessage());
            }
            System.out.println("surt a");
        }

        public static void main(String[] args) {
            a(2);
            a(-1);
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        entra b
        entra c
        surt c
        surt b
        surt a
        entra b
        entra c
        a ha capturat: x negatiu: -1
        surt a
        ```

        Pila en el moment de l'excepció: `main` → `a` → `b` → `c`. Com que ni `c` ni `b` la capturen, l'excepció **puja** fins a `a`, i les línies «surt c» i «surt b» no s'executen. Si `a` tampoc la capturàs, arribaria al `main` i el programa s'aturaria amb la traça de la pila.

!!! example "B4.6. ★★★ Un `try` dins un altre"

    Què mostra? Segueix-ho amb calma: hi ha un `try` dins un altre i un `catch` que llança una excepció nova.

    ```java
    public class TryNiat {

        public static void main(String[] args) {
            String[] valors = {"10", "0", "x"};
            for (String v : valors) {
                try {
                    try {
                        int n = Integer.parseInt(v);
                        System.out.println(100 / n);
                    } catch (NumberFormatException e) {
                        throw new IllegalStateException("valor no numèric");
                    } finally {
                        System.out.println("  intern acabat (" + v + ")");
                    }
                } catch (ArithmeticException e) {
                    System.out.println("  extern: divisió per zero");
                } catch (IllegalStateException e) {
                    System.out.println("  extern: " + e.getMessage());
                }
            }
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        10
          intern acabat (10)
          intern acabat (0)
          extern: divisió per zero
          intern acabat (x)
          extern: valor no numèric
        ```

        - `"10"`: tot va bé; s'executa el `finally` intern.
        - `"0"`: l'`ArithmeticException` no la captura el `catch` intern (que només és per a `NumberFormatException`); abans de sortir s'executa el `finally` intern i, després, la recull el `catch` extern.
        - `"x"`: el `catch` intern llança una excepció **nova**; abans que surti, s'executa el `finally`, i després la recull el segon `catch` extern.

!!! example "B4.7. ★★ Comprovada o no comprovada?"

    Per a cada excepció, digues si és **comprovada** (el compilador obliga a capturar-la o declarar-la amb `throws`) o **no comprovada**, i posa un exemple de situació que la provoca: `NumberFormatException`, `IOException`, `FileNotFoundException`, `ArithmeticException`, `NullPointerException`, una `ReservaException extends Exception` i una `PlaçaOcupadaException extends RuntimeException`.

    ??? success "Solució"

        | Excepció | Tipus | Exemple |
        | --- | --- | --- |
        | `NumberFormatException` | No comprovada | `Integer.parseInt("hola")` |
        | `IOException` | Comprovada | Error en llegir o escriure un fitxer |
        | `FileNotFoundException` | Comprovada (és subclasse d'`IOException`) | Obrir per llegir un fitxer que no existeix |
        | `ArithmeticException` | No comprovada | `10 / 0` amb enters |
        | `NullPointerException` | No comprovada | Cridar un mètode sobre `null` |
        | `ReservaException extends Exception` | Comprovada | La que llancis tu mateix amb `throw` |
        | `PlaçaOcupadaException extends RuntimeException` | No comprovada | La que llancis tu mateix amb `throw` |

        La regla: tot el que hereta de `RuntimeException` és no comprovat; la resta de subclasses d'`Exception`, comprovades. Les no comprovades solen ser errors de programació (que s'han d'evitar); les comprovades, situacions externes que un programa correcte també ha de preveure (un fitxer que no hi és).

## B. Troba l'error

Digues si l'error és de compilació, d'execució o de lògica, explica'l i corregeix-lo.

!!! example "B4.8. ★ L'ordre dels `catch`"

    Per què no compila?

    ```java
    public class OrdreCatch {

        public static void main(String[] args) {
            try {
                int n = Integer.parseInt(args.length > 0 ? args[0] : "dos");
                System.out.println(n * 2);
            } catch (Exception e) {
                System.out.println("Error");
            } catch (NumberFormatException e) {
                System.out.println("No és un número");
            }
        }
    }
    ```

    ??? success "Solució"

        Error de **compilació**: *exception NumberFormatException has already been caught*. `NumberFormatException` és una subclasse d'`Exception`, de manera que el primer `catch` ja l'atrapa i el segon no es podria executar mai. Els `catch` s'han d'ordenar del **més concret al més general**:

        ```java
        public class OrdreCatch {

            public static void main(String[] args) {
                try {
                    int n = Integer.parseInt(args.length > 0 ? args[0] : "dos");
                    System.out.println(n * 2);
                } catch (NumberFormatException e) {
                    System.out.println("No és un número");
                } catch (Exception e) {
                    System.out.println("Error");
                }
            }
        }
        ```

        ```text
        No és un número
        ```

!!! example "B4.9. ★ Una excepció comprovada"

    Per què no compila? Corregeix-lo sense canviar la classe de l'excepció.

    ```java
    public class SenseThrows {

        static void reserva(int places) {
            if (places > 4) {
                throw new MassaPlacesException("Màxim 4 places");
            }
            System.out.println("Reservades " + places + " places");
        }

        public static void main(String[] args) {
            reserva(2);
        }
    }

    class MassaPlacesException extends Exception {
        public MassaPlacesException(String missatge) {
            super(missatge);
        }
    }
    ```

    ??? success "Solució"

        Error de **compilació**: *unreported exception MassaPlacesException; must be caught or declared to be thrown*. Com que hereta d'`Exception`, és **comprovada**: el mètode que la llança l'ha de declarar amb `throws`, i qui el crida l'ha de capturar (o declarar-la al seu torn).

        ```java
        public class SenseThrows {

            static void reserva(int places) throws MassaPlacesException {
                if (places > 4) {
                    throw new MassaPlacesException("Màxim 4 places");
                }
                System.out.println("Reservades " + places + " places");
            }

            public static void main(String[] args) {
                for (int p : new int[]{2, 6}) {
                    try {
                        reserva(p);
                    } catch (MassaPlacesException e) {
                        System.out.println("No s'ha pogut reservar: " + e.getMessage());
                    }
                }
            }
        }

        class MassaPlacesException extends Exception {
            public MassaPlacesException(String missatge) {
                super(missatge);
            }
        }
        ```

        ```text
        Reservades 2 places
        No s'ha pogut reservar: Màxim 4 places
        ```

!!! example "B4.10. ★★ El `catch` que calla"

    Aquest programa hauria de calcular la mitjana de les notes vàlides, però mostra `3.75` en lloc de `7.5`. No hi ha cap missatge d'error. Per què?

    ```java
    public class CatchQueCalla {

        public static void main(String[] args) {
            String[] notes = {"8", "7", "nou", "7.5"};
            double suma = 0;
            for (String n : notes) {
                try {
                    suma += Integer.parseInt(n);
                } catch (NumberFormatException e) {
                    // res
                }
            }
            System.out.println(suma / notes.length);
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        3.75
        ```

        Error de **lògica**, amagat per un `catch` buit. Hi ha dos problemes: (1) `parseInt` rebutja `"7.5"`, que és una nota vàlida, i el `catch` buit se l'empassa sense dir res; (2) es divideix pel nombre total de textos (4) i no pel nombre de notes vàlides. Un `catch` buit gairebé mai és una bona idea: com a mínim, ha d'avisar.

        ```java
        public class CatchQueCalla {

            public static void main(String[] args) {
                String[] notes = {"8", "7", "nou", "7.5"};
                double suma = 0;
                int valides = 0;
                for (String n : notes) {
                    try {
                        suma += Double.parseDouble(n);
                        valides++;
                    } catch (NumberFormatException e) {
                        System.out.println("S'ignora \"" + n + "\": no és una nota");
                    }
                }
                System.out.println(suma / valides);
            }
        }
        ```

        ```text
        S'ignora "nou": no és una nota
        7.5
        ```

!!! example "B4.11. ★★ Un `try` massa gros"

    El programa hauria de convertir totes les temperatures vàlides, però s'atura a la primera incorrecta. Corregeix-lo.

    ```java
    public class TryMassaGros {

        public static void main(String[] args) {
            String[] lectures = {"21.5", "22,0", "19.0", "--", "23.5"};
            try {
                for (String l : lectures) {
                    double c = Double.parseDouble(l);
                    System.out.println(c + " °C = " + (c * 1.8 + 32) + " °F");
                }
            } catch (NumberFormatException e) {
                System.out.println("Lectura incorrecta");
            }
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        21.5 °C = 70.7 °F
        Lectura incorrecta
        ```

        Error de **lògica**: el `try` envolta tot el bucle, i quan una lectura falla se surt del bucle sencer. El `try` ha d'envoltar només el que pot fallar **per a cada lectura**, dins el bucle:

        ```java
        public class TryMassaGros {

            public static void main(String[] args) {
                String[] lectures = {"21.5", "22,0", "19.0", "--", "23.5"};
                for (String l : lectures) {
                    try {
                        double c = Double.parseDouble(l);
                        System.out.println(c + " °C = " + (c * 1.8 + 32) + " °F");
                    } catch (NumberFormatException e) {
                        System.out.println("Lectura incorrecta: " + l);
                    }
                }
            }
        }
        ```

        ```text
        21.5 °C = 70.7 °F
        Lectura incorrecta: 22,0
        19.0 °C = 66.2 °F
        Lectura incorrecta: --
        23.5 °C = 74.30000000000001 °F
        ```

        `Double.parseDouble` vol el punt decimal: `"22,0"` també és incorrecta. Si les dades vinguessin d'un full de càlcul en català, caldria fer `l.replace(',', '.')` abans de convertir. Fixa't en la darrera línia: `23.5 * 1.8 + 32` surt `74.30000000000001`, perquè els `double` no poden guardar exactament tots els decimals. Per mostrar-lo bé, `String.format("%.1f", f)`.

!!! example "B4.12. ★★ Fora de l'abast"

    Per què no compila? Corregeix-lo de manera que, si la conversió falla, el programa no faci servir cap edat inventada.

    ```java
    public class AmbitTry {

        public static void main(String[] args) {
            try {
                int edat = Integer.parseInt("17");
            } catch (NumberFormatException e) {
                System.out.println("Edat incorrecta");
            }
            System.out.println(edat >= 18 ? "Major d'edat" : "Menor d'edat");
        }
    }
    ```

    ??? success "Solució"

        Error de **compilació**: *cannot find symbol: variable edat*. Una variable declarada dins un bloc (`{ }`) només existeix dins aquell bloc. La solució més clara és posar dins el `try` tot el que depèn de l'edat:

        ```java
        public class AmbitTry {

            public static void main(String[] args) {
                for (String text : new String[]{"17", "divuit"}) {
                    try {
                        int edat = Integer.parseInt(text);
                        System.out.println(edat >= 18 ? "Major d'edat" : "Menor d'edat");
                    } catch (NumberFormatException e) {
                        System.out.println("Edat incorrecta: " + text);
                    }
                }
            }
        }
        ```

        ```text
        Menor d'edat
        Edat incorrecta: divuit
        ```

        Declarar `int edat = 0;` abans del `try` també compila, però si la conversió falla el programa continua amb una edat 0 que ningú no ha escrit, i diria «Menor d'edat». Per això no és una bona correcció.

## C. Gestionar excepcions amb `try` i `catch`

!!! example "B4.13. ★ Una calculadora de divisions"

    Tens una llista d'operacions en text: `"10/2"`, `"7/0"`, `"x/3"`, `"8"` i `"9/4"`. Per a cada una, separa-la per `/`, converteix els dos números a enters i mostra el quocient enter. Captura per separat els tres errors possibles (divisió per zero, número incorrecte i falta el divisor) i mostra un missatge diferent per a cadascun.

    ??? success "Solució"

        ```java
        public class Divisions {

            public static void main(String[] args) {
                String[] operacions = {"10/2", "7/0", "x/3", "8", "9/4"};
                for (String op : operacions) {
                    try {
                        String[] parts = op.split("/");
                        int a = Integer.parseInt(parts[0]);
                        int b = Integer.parseInt(parts[1]);
                        System.out.println(op + " = " + (a / b));
                    } catch (ArithmeticException e) {
                        System.out.println(op + ": no es pot dividir per zero");
                    } catch (NumberFormatException e) {
                        System.out.println(op + ": hi ha un valor que no és un enter");
                    } catch (ArrayIndexOutOfBoundsException e) {
                        System.out.println(op + ": falta el divisor");
                    }
                }
            }
        }
        ```

        ```text
        10/2 = 5
        7/0: no es pot dividir per zero
        x/3: hi ha un valor que no és un enter
        8: falta el divisor
        9/4 = 2
        ```

        `"8".split("/")` torna un array d'un sol element, i per això `parts[1]` dona `ArrayIndexOutOfBoundsException`. També es podria evitar comprovant `parts.length` abans: les excepcions són per als casos excepcionals, i un `if` sovint és més clar quan l'error és previsible.

!!! example "B4.14. ★ Demanar l'edat fins que sigui correcta"

    Escriu `static int demanaEdat(Scanner sc)`, que demana una edat fins que l'usuari escriu un enter entre 0 i 120, i avisa de cada error. Per provar-ho sense escriure, crea l'`Scanner` a partir d'un text: `new Scanner("vint\n-4\n150\n17\n")`.

    ??? success "Solució"

        ```java
        import java.util.Scanner;

        public class DemanaEdat {

            static int demanaEdat(Scanner sc) {
                while (true) {
                    System.out.print("Edat: ");
                    String text = sc.nextLine().trim();
                    System.out.println(text);
                    try {
                        int edat = Integer.parseInt(text);
                        if (edat >= 0 && edat <= 120) {
                            return edat;
                        }
                        System.out.println("  Ha de ser entre 0 i 120.");
                    } catch (NumberFormatException e) {
                        System.out.println("  Escriu un número enter.");
                    }
                }
            }

            public static void main(String[] args) {
                Scanner sc = new Scanner("vint\n-4\n150\n17\n");
                int edat = demanaEdat(sc);
                System.out.println("Edat acceptada: " + edat);
            }
        }
        ```

        ```text
        Edat: vint
          Escriu un número enter.
        Edat: -4
          Ha de ser entre 0 i 120.
        Edat: 150
          Ha de ser entre 0 i 120.
        Edat: 17
        Edat acceptada: 17
        ```

        Llegir sempre amb `nextLine()` i convertir amb `parseInt` evita el problema del salt de línia que deixa `nextInt()` quan l'entrada és incorrecta (apartat 4.8.2). El `println(text)` només hi és perquè, amb l'entrada simulada, es vegi què «escriu» l'usuari; amb el teclat no cal.

!!! example "B4.15. ★★ Notes separades per `;`"

    Escriu `static double mitjana(String text)`, que rep notes separades per `;` (per exemple `"7;8,5;abc;10;;6;11"`), accepta la coma decimal, ignora els trossos buits i les notes fora de 0-10, i mostra quantes n'ha descartat. Si no n'hi ha cap de vàlida, ha de tornar 0.

    ??? success "Solució"

        ```java
        public class MitjanaText {

            static double mitjana(String text) {
                double suma = 0;
                int valides = 0, descartades = 0;
                for (String tros : text.split(";")) {
                    tros = tros.trim();
                    if (tros.isEmpty()) {
                        continue;
                    }
                    try {
                        double nota = Double.parseDouble(tros.replace(',', '.'));
                        if (nota < 0 || nota > 10) {
                            descartades++;
                        } else {
                            suma += nota;
                            valides++;
                        }
                    } catch (NumberFormatException e) {
                        descartades++;
                    }
                }
                System.out.println("Vàlides: " + valides + ", descartades: " + descartades);
                return valides == 0 ? 0 : suma / valides;
            }

            public static void main(String[] args) {
                System.out.println(mitjana("7;8,5;abc;10;;6;11"));
                System.out.println(mitjana("res;;--"));
            }
        }
        ```

        ```text
        Vàlides: 4, descartades: 2
        7.875
        Vàlides: 0, descartades: 2
        0.0
        ```

        Hi ha dos tipus de dada incorrecta: la que no és un número (excepció) i la que és un número fora de rang (comprovació amb `if`). Les dues compten com a descartades, però es detecten de manera diferent.

!!! example "B4.16. ★★ Llegir una posició amb valor per defecte"

    Escriu `static String element(ArrayList<String> llista, int i, String perDefecte)`, que torna l'element `i` de la llista o `perDefecte` si la posició no existeix o si la llista és `null`. Fes-la de dues maneres: amb `try`/`catch` i amb `if`. Quina és millor?

    ??? success "Solució"

        ```java
        import java.util.ArrayList;
        import java.util.List;

        public class ValorPerDefecte {

            static String ambTry(ArrayList<String> llista, int i, String perDefecte) {
                try {
                    return llista.get(i);
                } catch (IndexOutOfBoundsException | NullPointerException e) {
                    return perDefecte;
                }
            }

            static String ambIf(ArrayList<String> llista, int i, String perDefecte) {
                if (llista == null || i < 0 || i >= llista.size()) {
                    return perDefecte;
                }
                return llista.get(i);
            }

            public static void main(String[] args) {
                ArrayList<String> colors = new ArrayList<>(List.of("vermell", "verd", "blau"));
                int[] posicions = {1, 3, -1};
                for (int p : posicions) {
                    System.out.println(ambTry(colors, p, "?") + " " + ambIf(colors, p, "?"));
                }
                System.out.println(ambTry(null, 0, "buida") + " " + ambIf(null, 0, "buida"));
            }
        }
        ```

        ```text
        verd verd
        ? ?
        ? ?
        buida buida
        ```

        Totes dues fan el mateix. La versió amb `if` és preferible: l'error és previsible i es pot comprovar abans, i el codi diu exactament quins casos tracta. `catch (A | B e)` captura dues excepcions amb el mateix bloc.

!!! example "B4.17. ★★ Tancar el que s'ha obert"

    La classe `Connexio` simula una connexió a una base de dades: `obre()`, `consulta(String sql)` (que llança `IllegalStateException` si l'SQL és buit) i `tanca()`. Escriu `static void executa(String sql)`, que obre la connexió, fa la consulta i la tanca **sempre**, també si la consulta falla. Prova-ho amb una consulta correcta i amb una de buida.

    ??? success "Solució"

        ```java
        public class TancaSempre {

            static void executa(String sql) {
                Connexio c = new Connexio();
                c.obre();
                try {
                    c.consulta(sql);
                } catch (IllegalStateException e) {
                    System.out.println("Error: " + e.getMessage());
                } finally {
                    c.tanca();
                }
            }

            public static void main(String[] args) {
                executa("SELECT * FROM alumnes");
                executa("   ");
                System.out.println("Connexions obertes: " + Connexio.getObertes());
            }
        }

        class Connexio {
            private static int obertes = 0;

            public void obre() {
                obertes++;
                System.out.println("Connexió oberta");
            }

            public void consulta(String sql) {
                if (sql.isBlank()) {
                    throw new IllegalStateException("consulta buida");
                }
                System.out.println("Executant: " + sql);
            }

            public void tanca() {
                obertes--;
                System.out.println("Connexió tancada");
            }

            public static int getObertes() {
                return obertes;
            }
        }
        ```

        ```text
        Connexió oberta
        Executant: SELECT * FROM alumnes
        Connexió tancada
        Connexió oberta
        Error: consulta buida
        Connexió tancada
        Connexions obertes: 0
        ```

        Si `tanca()` fos just després de `consulta(sql)`, dins el `try`, la connexió de la consulta buida quedaria oberta. Amb fitxers i bases de dades de veres, Java ofereix el `try` amb recursos (`try (var f = ...) { }`), que els tanca tot sol; és la mateixa idea que el `with` de Python a la unitat 7.

## D. Llançar excepcions: `throw` i `throws`

!!! example "B4.18. ★ Un constructor que no accepta qualsevol cosa"

    Crea `Producte` (nom i preu) de manera que el constructor llanci `IllegalArgumentException` amb un missatge clar si el nom és buit o el preu és negatiu. Al `main`, intenta crear-ne tres (un de correcte i dos d'incorrectes) i mostra els missatges.

    ??? success "Solució"

        ```java
        public class ProducteValid {

            public static void main(String[] args) {
                String[] noms = {"Ratolí", "", "Teclat"};
                double[] preus = {12.5, 3, -20};
                for (int i = 0; i < noms.length; i++) {
                    try {
                        Producte p = new Producte(noms[i], preus[i]);
                        System.out.println("Creat: " + p);
                    } catch (IllegalArgumentException e) {
                        System.out.println("No creat: " + e.getMessage());
                    }
                }
            }
        }

        class Producte {
            private final String nom;
            private final double preu;

            public Producte(String nom, double preu) {
                if (nom == null || nom.isBlank()) {
                    throw new IllegalArgumentException("el nom no pot ser buit");
                }
                if (preu < 0) {
                    throw new IllegalArgumentException("preu negatiu (" + preu + ") per a " + nom);
                }
                this.nom = nom;
                this.preu = preu;
            }

            @Override
            public String toString() {
                return nom + " (" + preu + " €)";
            }
        }
        ```

        ```text
        Creat: Ratolí (12.5 €)
        No creat: el nom no pot ser buit
        No creat: preu negatiu (-20.0) per a Teclat
        ```

        Si el constructor llança una excepció, l'objecte **no es crea**: no pot existir mai un producte amb preu negatiu. És més segur que el *setter* que ignora els valors dolents (B3.9), perquè qui crida s'assabenta de l'error.

!!! example "B4.19. ★★ Percentatges"

    Escriu `static int percentatge(String text)`, que accepta textos com `"45"`, `"45%"` o `" 100 % "` i torna l'enter. Si el text no és un número, ha de llançar `IllegalArgumentException` amb el missatge «no és un número: …»; si és fora de 0-100, «fora de rang: …».

    ??? success "Solució"

        ```java
        public class Percentatge {

            static int percentatge(String text) {
                String net = text.replace("%", "").trim();
                int valor;
                try {
                    valor = Integer.parseInt(net);
                } catch (NumberFormatException e) {
                    throw new IllegalArgumentException("no és un número: " + text, e);
                }
                if (valor < 0 || valor > 100) {
                    throw new IllegalArgumentException("fora de rang: " + valor);
                }
                return valor;
            }

            public static void main(String[] args) {
                String[] proves = {"45", " 100 % ", "120%", "molt", "-5"};
                for (String p : proves) {
                    try {
                        System.out.println(percentatge(p));
                    } catch (IllegalArgumentException e) {
                        System.out.println("Error: " + e.getMessage());
                    }
                }
            }
        }
        ```

        ```text
        45
        100
        Error: fora de rang: 120
        Error: no és un número: molt
        Error: fora de rang: -5
        ```

        El `catch` **transforma** l'excepció: qui crida `percentatge` només ha de capturar `IllegalArgumentException`, sigui quin sigui el motiu. El segon paràmetre (`e`) guarda l'excepció original com a **causa**, que es pot consultar amb `getCause()` (exercici B4.20). Tingues en compte que `NumberFormatException` ja és una subclasse d'`IllegalArgumentException`; transformar-la serveix sobretot per donar un missatge més clar.

!!! example "B4.20. ★★ La causa d'un error"

    Amb la funció de B4.19 (copia-la), captura l'error de `percentatge("molt")` i mostra el missatge, la classe de l'excepció, la classe de la seva causa i el missatge de la causa. Fes el mateix amb `percentatge("120")`: què torna `getCause()`?

    ??? success "Solució"

        ```java
        public class CausaError {

            static int percentatge(String text) {
                String net = text.replace("%", "").trim();
                int valor;
                try {
                    valor = Integer.parseInt(net);
                } catch (NumberFormatException e) {
                    throw new IllegalArgumentException("no és un número: " + text, e);
                }
                if (valor < 0 || valor > 100) {
                    throw new IllegalArgumentException("fora de rang: " + valor);
                }
                return valor;
            }

            public static void main(String[] args) {
                for (String p : new String[]{"molt", "120"}) {
                    try {
                        percentatge(p);
                    } catch (IllegalArgumentException e) {
                        System.out.println("Missatge: " + e.getMessage());
                        System.out.println("Classe: " + e.getClass().getSimpleName());
                        Throwable causa = e.getCause();
                        if (causa == null) {
                            System.out.println("Sense causa");
                        } else {
                            System.out.println("Causa: " + causa.getClass().getSimpleName() + " (" + causa.getMessage() + ")");
                        }
                    }
                }
            }
        }
        ```

        ```text
        Missatge: no és un número: molt
        Classe: IllegalArgumentException
        Causa: NumberFormatException (For input string: "molt")
        Missatge: fora de rang: 120
        Classe: IllegalArgumentException
        Sense causa
        ```

        Si no s'indica la causa, `getCause()` torna `null`. A la traça de la pila, la causa apareix com a `Caused by:`, i és sovint la part que diu on va començar realment el problema.

!!! example "B4.21. ★★ Un compte que es pot bloquejar"

    Crea `CompteCorrent` amb saldo i un estat bloquejat/desbloquejat. `retira(double q)` ha de llançar `IllegalArgumentException` si `q <= 0`, `IllegalStateException` si el compte és bloquejat i, si no hi ha prou saldo, `IllegalStateException` amb un altre missatge. Explica per què es fan servir dues excepcions diferents.

    ??? success "Solució"

        ```java
        public class CompteBloquejat {

            public static void main(String[] args) {
                CompteCorrent c = new CompteCorrent(100);
                double[] retirades = {30, -5, 200};
                for (double q : retirades) {
                    prova(c, q);
                }
                c.bloqueja();
                prova(c, 10);
                System.out.println("Saldo final: " + c.getSaldo());
            }

            static void prova(CompteCorrent c, double q) {
                try {
                    c.retira(q);
                    System.out.println("Retirats " + q);
                } catch (IllegalArgumentException | IllegalStateException e) {
                    System.out.println(e.getClass().getSimpleName() + ": " + e.getMessage());
                }
            }
        }

        class CompteCorrent {
            private double saldo;
            private boolean bloquejat = false;

            public CompteCorrent(double saldo) {
                this.saldo = saldo;
            }

            public void bloqueja() {
                bloquejat = true;
            }

            public double getSaldo() {
                return saldo;
            }

            public void retira(double q) {
                if (q <= 0) {
                    throw new IllegalArgumentException("la quantitat ha de ser positiva");
                }
                if (bloquejat) {
                    throw new IllegalStateException("el compte està bloquejat");
                }
                if (q > saldo) {
                    throw new IllegalStateException("saldo insuficient");
                }
                saldo -= q;
            }
        }
        ```

        ```text
        Retirats 30.0
        IllegalArgumentException: la quantitat ha de ser positiva
        IllegalStateException: saldo insuficient
        IllegalStateException: el compte està bloquejat
        Saldo final: 70.0
        ```

        `IllegalArgumentException` vol dir «m'has passat un paràmetre que no té sentit» (l'error és de qui crida). `IllegalStateException` vol dir «el paràmetre és correcte, però l'objecte ara no pot fer aquesta operació». Triar bé l'excepció ajuda qui llegeix el codi i qui l'ha de capturar.

## E. Excepcions personalitzades

!!! example "B4.22. ★ Aforament complet"

    Crea l'excepció comprovada `AforamentException` i la classe `Sala` (nom, aforament, persones dins). `entra(int n)` llança l'excepció si se supera l'aforament (amb un missatge que digui quantes places queden) i `surt(int n)` resta persones. Prova-ho amb una sala de 30.

    ??? success "Solució"

        ```java
        public class ProvaSala {

            public static void main(String[] args) {
                Sala s = new Sala("Aula d'informàtica", 30);
                int[] grups = {12, 15, 5, 3};
                for (int g : grups) {
                    try {
                        s.entra(g);
                        System.out.println("Entren " + g + ": " + s);
                    } catch (AforamentException e) {
                        System.out.println("No poden entrar " + g + ": " + e.getMessage());
                    }
                }
            }
        }

        class AforamentException extends Exception {
            public AforamentException(String missatge) {
                super(missatge);
            }
        }

        class Sala {
            private final String nom;
            private final int aforament;
            private int dins = 0;

            public Sala(String nom, int aforament) {
                this.nom = nom;
                this.aforament = aforament;
            }

            public void entra(int n) throws AforamentException {
                if (dins + n > aforament) {
                    throw new AforamentException("només queden " + (aforament - dins) + " places");
                }
                dins += n;
            }

            public void surt(int n) {
                dins = Math.max(0, dins - n);
            }

            @Override
            public String toString() {
                return nom + " " + dins + "/" + aforament;
            }
        }
        ```

        ```text
        Entren 12: Aula d'informàtica 12/30
        Entren 15: Aula d'informàtica 27/30
        No poden entrar 5: només queden 3 places
        Entren 3: Aula d'informàtica 30/30
        ```

!!! example "B4.23. ★★ Una família d'excepcions"

    Una aplicació de reserves de pistes esportives té tres errors possibles: la pista no existeix, l'hora ja és ocupada i l'hora és fora de l'horari (8-21 h). Crea una excepció base `ReservaPistaException` (comprovada) i tres subclasses. Al `main`, captura l'hora ocupada amb un missatge propi i la resta amb un `catch` general de la classe base.

    ??? success "Solució"

        ```java
        import java.util.HashMap;
        import java.util.HashSet;

        public class ProvaPistes {

            public static void main(String[] args) {
                Pistes p = new Pistes(new String[]{"pàdel 1", "pàdel 2", "tenis"});
                Object[][] peticions = {{"tenis", 18}, {"tenis", 18}, {"futbol", 10}, {"pàdel 1", 22}, {"pàdel 2", 8}};
                for (Object[] pet : peticions) {
                    String pista = (String) pet[0];
                    int hora = (Integer) pet[1];
                    try {
                        p.reserva(pista, hora);
                        System.out.println("Reservada: " + pista + " a les " + hora);
                    } catch (HoraOcupadaException e) {
                        System.out.println("Ocupada! Prova una altra hora (" + e.getMessage() + ")");
                    } catch (ReservaPistaException e) {
                        System.out.println("No es pot reservar: " + e.getMessage());
                    }
                }
            }
        }

        class ReservaPistaException extends Exception {
            public ReservaPistaException(String missatge) {
                super(missatge);
            }
        }

        class PistaInexistentException extends ReservaPistaException {
            public PistaInexistentException(String pista) {
                super("no hi ha cap pista anomenada " + pista);
            }
        }

        class HoraOcupadaException extends ReservaPistaException {
            public HoraOcupadaException(String pista, int hora) {
                super(pista + " a les " + hora + " ja és reservada");
            }
        }

        class ForaHorariException extends ReservaPistaException {
            public ForaHorariException(int hora) {
                super("les " + hora + " h és fora de l'horari (8-21 h)");
            }
        }

        class Pistes {
            private final HashMap<String, HashSet<Integer>> reserves = new HashMap<>();

            public Pistes(String[] noms) {
                for (String n : noms) {
                    reserves.put(n, new HashSet<>());
                }
            }

            public void reserva(String pista, int hora) throws ReservaPistaException {
                if (!reserves.containsKey(pista)) {
                    throw new PistaInexistentException(pista);
                }
                if (hora < 8 || hora > 21) {
                    throw new ForaHorariException(hora);
                }
                if (!reserves.get(pista).add(hora)) {
                    throw new HoraOcupadaException(pista, hora);
                }
            }
        }
        ```

        ```text
        Reservada: tenis a les 18
        Ocupada! Prova una altra hora (tenis a les 18 ja és reservada)
        No es pot reservar: no hi ha cap pista anomenada futbol
        No es pot reservar: les 22 h és fora de l'horari (8-21 h)
        Reservada: pàdel 2 a les 8
        ```

        - El mètode declara només `throws ReservaPistaException`: com que les tres són subclasses, totes hi caben. És l'**herència** de la unitat 4 aplicada a les excepcions.
        - El `catch` de `HoraOcupadaException` ha d'anar **abans** del de la classe base (exercici B4.8).
        - `HashSet.add` torna `false` si l'element ja hi era: és una manera senzilla de detectar l'hora repetida.

!!! example "B4.24. ★★ Una excepció amb dades"

    Crea `StockInsuficientException` (no comprovada) amb dos atributs: les unitats demanades i les disponibles, amb els seus *getters*. La classe `Magatzem` (un `HashMap<String, Integer>` amb l'estoc) la llança des de `treu(String producte, int unitats)`. El `main` l'ha de capturar i oferir les unitats disponibles.

    ??? success "Solució"

        ```java
        import java.util.HashMap;

        public class ProvaMagatzem {

            public static void main(String[] args) {
                Magatzem m = new Magatzem();
                m.afegeix("cable USB", 10);
                m.afegeix("micro:bit", 4);
                String[] productes = {"cable USB", "micro:bit", "micro:bit"};
                int[] demanades = {3, 6, 4};
                for (int i = 0; i < productes.length; i++) {
                    try {
                        m.treu(productes[i], demanades[i]);
                        System.out.println("Servides " + demanades[i] + " de " + productes[i]);
                    } catch (StockInsuficientException e) {
                        System.out.println("Només en queden " + e.getDisponibles() + " (n'has demanat " + e.getDemanades() + ")");
                    }
                }
                System.out.println(m);
            }
        }

        class StockInsuficientException extends RuntimeException {
            private final int demanades;
            private final int disponibles;

            public StockInsuficientException(int demanades, int disponibles) {
                super("Estoc insuficient");
                this.demanades = demanades;
                this.disponibles = disponibles;
            }

            public int getDemanades() {
                return demanades;
            }

            public int getDisponibles() {
                return disponibles;
            }
        }

        class Magatzem {
            private final HashMap<String, Integer> estoc = new HashMap<>();

            public void afegeix(String producte, int unitats) {
                estoc.put(producte, estoc.getOrDefault(producte, 0) + unitats);
            }

            public void treu(String producte, int unitats) {
                int hi = estoc.getOrDefault(producte, 0);
                if (unitats > hi) {
                    throw new StockInsuficientException(unitats, hi);
                }
                estoc.put(producte, hi - unitats);
            }

            @Override
            public String toString() {
                return "Estoc: cable USB " + estoc.get("cable USB") + ", micro:bit " + estoc.get("micro:bit");
            }
        }
        ```

        ```text
        Servides 3 de cable USB
        Només en queden 4 (n'has demanat 6)
        Servides 4 de micro:bit
        Estoc: cable USB 7, micro:bit 0
        ```

        Com que és no comprovada, `treu` no necessita `throws` i el compilador no obliga a capturar-la; aquí es captura igualment perquè el programa sap què fer (oferir les que queden). L'excepció porta les dades que fan falta per reaccionar, no només un missatge.

!!! example "B4.25. ★★★ Comprovada o no? Decideix tu"

    Per a cada situació, decideix si l'excepció pròpia hauria de ser comprovada (`extends Exception`) o no comprovada (`extends RuntimeException`) i justifica-ho:

    1. Un mètode `divideixEnGrups(int alumnes, int perGrup)` rep `perGrup = 0`.
    2. Un programa vol desar un informe en un llapis USB que s'ha desconnectat.
    3. Una aplicació de biblioteca intenta prestar un llibre que ja és prestat.
    4. `new Data(31, 2, 2027)` (una data impossible) a la classe de B3.19.

    ??? success "Solució"

        1. **No comprovada** (com `IllegalArgumentException`): és un error de programació de qui crida; no té sentit obligar tothom a escriure un `try` cada vegada que fa una divisió en grups.
        2. **Comprovada** (com `IOException`): és una situació externa que pot passar encara que el programa sigui correcte, i qui crida **ha de** decidir què fer (avisar, provar una altra carpeta).
        3. Es pot defensar de les dues maneres, i és el debat típic. **Comprovada** si es vol obligar qui fa servir la classe a tractar el cas (és una situació normal del negoci, com a la `ReservaPistaException` de B4.23). **No comprovada** si se suposa que qui crida ja ha comprovat abans `estaDisponible()`.
        4. **No comprovada** (`IllegalArgumentException`): el constructor ha rebut dades sense sentit. Si les dades vénen de l'usuari, el programa les hauria de validar abans (amb `esValida`).

        Regla pràctica de la documentació de Java: si qui crida pot fer alguna cosa raonable per recuperar-se, comprovada; si és un error de programació, no comprovada.

## F. Depuració

Aquests programes no donen cap excepció, però el resultat és incorrecte. Fes servir el depurador de VS Code (apartat 4.11.1): posa un punt d'interrupció, executa amb **Debug** i mira com canvien les variables.

!!! example "B4.26. ★ La suma que en deixa un"

    `sumaFins(n)` hauria de tornar 1 + 2 + … + n, però `sumaFins(4)` torna 6 en lloc de 10. On posaries el punt d'interrupció i quines variables vigilaries? Troba l'error i corregeix-lo.

    ```java
    public class SumaFins {

        static int sumaFins(int n) {
            int suma = 0;
            for (int i = 1; i < n; i++) {
                suma += i;
            }
            return suma;
        }

        public static void main(String[] args) {
            System.out.println(sumaFins(4));
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        6
        ```

        Un punt d'interrupció a la línia `suma += i;` atura el programa a cada volta. Vigilant `i` i `suma` (panell **Variables**), es veu: `i=1, suma=0` → `i=2, suma=1` → `i=3, suma=3`, i el bucle s'acaba sense passar per `i=4`. La condició ha de ser `i <= n`:

        ```java
        public class SumaFins {

            static int sumaFins(int n) {
                int suma = 0;
                for (int i = 1; i <= n; i++) {
                    suma += i;
                }
                return suma;
            }

            public static void main(String[] args) {
                System.out.println(sumaFins(4) + " " + sumaFins(1) + " " + sumaFins(0));
            }
        }
        ```

        ```text
        10 1 0
        ```

        Prova sempre els casos límit (`n = 1`, `n = 0`): són on solen fallar els bucles.

!!! example "B4.27. ★★ Llegir una traça de la pila"

    Executa aquest programa. A partir de la traça de la pila que mostra, respon: quina excepció és, a quin mètode i a quina línia s'ha produït, qui ha cridat aquest mètode i des de quina línia, i quin és l'error del codi.

    ```java
    import java.util.ArrayList;
    import java.util.List;

    public class LlegeixTraca {

        static double mitjana(List<Integer> valors) {
            int suma = 0;
            for (int v : valors) {
                suma += v;
            }
            return suma / valors.size();
        }

        static void informe(String nom, List<Integer> valors) {
            System.out.println(nom + ": " + mitjana(valors));
        }

        public static void main(String[] args) {
            informe("Dilluns", List.of(3, 4));
            informe("Dimarts", new ArrayList<>());
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        Dilluns: 3.0
        Exception in thread "main" java.lang.ArithmeticException: / by zero
        	at LlegeixTraca.mitjana(LlegeixTraca.java:11)
        	at LlegeixTraca.informe(LlegeixTraca.java:15)
        	at LlegeixTraca.main(LlegeixTraca.java:20)
        ```

        - Excepció: `ArithmeticException: / by zero`.
        - On: al mètode `mitjana`, línia 11 (la primera línia `at` de la traça).
        - Qui l'ha cridat: `informe`, a la línia 15, que al seu torn ha estat cridat pel `main` a la línia 20. La traça es llegeix de dalt (on ha passat) a baix (com s'hi ha arribat).
        - Errors del codi: (1) amb una llista buida es divideix per 0; (2) a més, la divisió és **entera** (`suma` és `int`): la mitjana de dilluns surt `3.0` i no `3.5`. Correcció:

        ```java
        import java.util.ArrayList;
        import java.util.List;

        public class LlegeixTraca {

            static double mitjana(List<Integer> valors) {
                if (valors.isEmpty()) {
                    throw new IllegalArgumentException("no es pot fer la mitjana d'una llista buida");
                }
                int suma = 0;
                for (int v : valors) {
                    suma += v;
                }
                return (double) suma / valors.size();
            }

            static void informe(String nom, List<Integer> valors) {
                try {
                    System.out.println(nom + ": " + mitjana(valors));
                } catch (IllegalArgumentException e) {
                    System.out.println(nom + ": sense dades");
                }
            }

            public static void main(String[] args) {
                informe("Dilluns", List.of(3, 4));
                informe("Dimarts", new ArrayList<>());
            }
        }
        ```

        ```text
        Dilluns: 3.5
        Dimarts: sense dades
        ```

        Amb `double`, dividir per zero no dona excepció sinó `NaN` o `Infinity`: per això és millor comprovar la llista buida explícitament que confiar en l'excepció.

!!! example "B4.28. ★★ El màxim que no surt"

    `maxim` hauria de tornar el valor més gran d'un array, però amb les temperatures d'una nit d'hivern a la Serra torna 0. Troba l'error amb el depurador (o amb un `println` dins el bucle) i corregeix-lo.

    ```java
    public class MaximQueNoSurt {

        static double maxim(double[] v) {
            double max = 0;
            for (double x : v) {
                if (x > max) {
                    max = x;
                }
            }
            return max;
        }

        public static void main(String[] args) {
            double[] nit = {-3.5, -1.0, -2.5, -4.0};
            System.out.println(maxim(nit));
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        0.0
        ```

        Vigilant `max` i `x`, es veu que `max` no canvia mai: cap temperatura és més gran que 0, el valor inicial. `max` ha de començar amb el primer element (i l'array no pot ser buit):

        ```java
        public class MaximQueNoSurt {

            static double maxim(double[] v) {
                if (v.length == 0) {
                    throw new IllegalArgumentException("array buit");
                }
                double max = v[0];
                for (double x : v) {
                    if (x > max) {
                        max = x;
                    }
                }
                return max;
            }

            public static void main(String[] args) {
                System.out.println(maxim(new double[]{-3.5, -1.0, -2.5, -4.0}));
                System.out.println(maxim(new double[]{12.0, 18.5, 15.0}));
            }
        }
        ```

        ```text
        -1.0
        18.5
        ```

        Les temperatures són inventades. Un altre valor inicial correcte és `Double.NEGATIVE_INFINITY`.

## G. Programes complets

!!! example "B4.29. ★★★ Importar una llista d'alumnes"

    Un professor enganxa una llista amb el format `nom;edat;correu`, una persona per línia. Crea:

    - `LiniaIncorrectaException` (comprovada), amb el número de línia i el motiu.
    - `Persona` (nom, edat, correu).
    - `static Persona llegeixLinia(String linia, int numero) throws LiniaIncorrectaException`, que comprova que hi hagi tres camps, que l'edat sigui un enter entre 12 i 99 i que el correu contingui `@`.

    El `main` ha d'importar totes les línies correctes i, al final, llistar els errors amb el seu número de línia.

    ??? success "Solució"

        ```java
        import java.util.ArrayList;

        public class Importa {

            static Persona llegeixLinia(String linia, int numero) throws LiniaIncorrectaException {
                String[] camps = linia.split(";");
                if (camps.length != 3) {
                    throw new LiniaIncorrectaException(numero, "hi ha " + camps.length + " camps i n'hi ha d'haver 3");
                }
                int edat;
                try {
                    edat = Integer.parseInt(camps[1].trim());
                } catch (NumberFormatException e) {
                    throw new LiniaIncorrectaException(numero, "l'edat no és un número");
                }
                if (edat < 12 || edat > 99) {
                    throw new LiniaIncorrectaException(numero, "edat fora de rang (" + edat + ")");
                }
                if (!camps[2].contains("@")) {
                    throw new LiniaIncorrectaException(numero, "correu sense @");
                }
                return new Persona(camps[0].trim(), edat, camps[2].trim());
            }

            public static void main(String[] args) {
                String text = """
                        Aina Mas;17;aina@exemple.cat
                        Biel Coll;dinou;biel@exemple.cat
                        Carla Pons;18
                        Dani Vich;16;dani.exemple.cat
                        Eva Roig;17;eva@exemple.cat
                        Fede Sastre;8;fede@exemple.cat
                        """;
                ArrayList<Persona> importades = new ArrayList<>();
                ArrayList<String> errors = new ArrayList<>();
                String[] linies = text.strip().split("\n");
                for (int i = 0; i < linies.length; i++) {
                    try {
                        importades.add(llegeixLinia(linies[i], i + 1));
                    } catch (LiniaIncorrectaException e) {
                        errors.add(e.getMessage());
                    }
                }
                System.out.println("Importades: " + importades.size());
                for (Persona p : importades) {
                    System.out.println("  " + p);
                }
                System.out.println("Errors: " + errors.size());
                for (String e : errors) {
                    System.out.println("  " + e);
                }
            }
        }

        class LiniaIncorrectaException extends Exception {
            private final int linia;

            public LiniaIncorrectaException(int linia, String motiu) {
                super("línia " + linia + ": " + motiu);
                this.linia = linia;
            }

            public int getLinia() {
                return linia;
            }
        }

        class Persona {
            private final String nom;
            private final int edat;
            private final String correu;

            public Persona(String nom, int edat, String correu) {
                this.nom = nom;
                this.edat = edat;
                this.correu = correu;
            }

            @Override
            public String toString() {
                return nom + " (" + edat + ") <" + correu + ">";
            }
        }
        ```

        ```text
        Importades: 2
          Aina Mas (17) <aina@exemple.cat>
          Eva Roig (17) <eva@exemple.cat>
        Errors: 4
          línia 2: l'edat no és un número
          línia 3: hi ha 2 camps i n'hi ha d'haver 3
          línia 4: correu sense @
          línia 6: edat fora de rang (8)
        ```

        - El text entre `"""` és un **bloc de text** de Java (des de la versió 15): permet escriure diverses línies sense `\n`.
        - Una línia incorrecta no atura la importació, i el missatge diu exactament on és l'error: és el que espera qui ha de corregir la llista.
        - És el mateix problema que netejar un CSV amb Python a la unitat 7, resolt amb classes i excepcions. Les persones i els correus són inventats.

!!! example "B4.30. ★★★ Un caixer de menú"

    Fes un programa de menú per a un moneder electrònic de la cantina, amb les opcions `1` (recarrega), `2` (paga), `3` (saldo) i `0` (surt). La classe `Moneder` llança `IllegalArgumentException` si la quantitat no és positiva o passa de 50 € per recàrrega, i `SaldoInsuficientException` (comprovada, amb la quantitat que falta) si no hi ha prou saldo per pagar. El menú no s'ha d'aturar mai per un error de l'usuari. Prova-ho amb aquesta entrada simulada: `2, 3, 1, 20, 2, 4.5, 2, 30, 1, 80, 9, x, 3, 0` (una per línia).

    ??? success "Solució"

        ```java
        import java.util.Scanner;

        public class Cantina {

            public static void main(String[] args) {
                Scanner sc = new Scanner("2\n3\n1\n20\n2\n4.5\n2\n30\n1\n80\n9\nx\n3\n0\n");
                Moneder m = new Moneder();
                boolean continua = true;
                while (continua) {
                    String opcio = sc.nextLine().trim();
                    System.out.print("> " + opcio + ": ");
                    try {
                        switch (opcio) {
                            case "1" -> {
                                double q = llegeixQuantitat(sc);
                                m.recarrega(q);
                                System.out.println("recarregats " + q + " €");
                            }
                            case "2" -> {
                                double q = llegeixQuantitat(sc);
                                m.paga(q);
                                System.out.println("pagats " + q + " €");
                            }
                            case "3" -> System.out.println("saldo " + m.getSaldo() + " €");
                            case "0" -> {
                                System.out.println("adeu");
                                continua = false;
                            }
                            default -> System.out.println("opció desconeguda");
                        }
                    } catch (SaldoInsuficientException e) {
                        System.out.println(e.getMessage() + " (falten " + e.getFalta() + " €)");
                    } catch (IllegalArgumentException e) {
                        System.out.println("error: " + e.getMessage());
                    }
                }
            }

            static double llegeixQuantitat(Scanner sc) {
                String text = sc.nextLine().trim();
                System.out.print(text + " → ");
                try {
                    return Double.parseDouble(text);
                } catch (NumberFormatException e) {
                    throw new IllegalArgumentException("quantitat no numèrica");
                }
            }
        }

        class SaldoInsuficientException extends Exception {
            private final double falta;

            public SaldoInsuficientException(double falta) {
                super("saldo insuficient");
                this.falta = falta;
            }

            public double getFalta() {
                return falta;
            }
        }

        class Moneder {
            public static final double MAX_RECARREGA = 50;
            private double saldo = 0;

            public double getSaldo() {
                return saldo;
            }

            public void recarrega(double q) {
                if (q <= 0 || q > MAX_RECARREGA) {
                    throw new IllegalArgumentException("la recàrrega ha de ser entre 0 i " + MAX_RECARREGA + " €");
                }
                saldo += q;
            }

            public void paga(double q) throws SaldoInsuficientException {
                if (q <= 0) {
                    throw new IllegalArgumentException("la quantitat ha de ser positiva");
                }
                if (q > saldo) {
                    throw new SaldoInsuficientException(q - saldo);
                }
                saldo -= q;
            }
        }
        ```

        ```text
        > 2: 3 → saldo insuficient (falten 3.0 €)
        > 1: 20 → recarregats 20.0 €
        > 2: 4.5 → pagats 4.5 €
        > 2: 30 → saldo insuficient (falten 14.5 €)
        > 1: 80 → error: la recàrrega ha de ser entre 0 i 50.0 €
        > 9: opció desconeguda
        > x: opció desconeguda
        > 3: saldo 15.5 €
        > 0: adeu
        ```

        Repassa l'entrada pas a pas amb la sortida: el primer `2` (paga 3 €) falla perquè el saldo és 0; la recàrrega de 80 € es rebutja; l'opció `9` no existeix, i la `x` també es tracta com a opció desconeguda. `NumberFormatException` és una `IllegalArgumentException`, però aquí es transforma a `llegeixQuantitat` per donar un missatge en català. El `switch` amb fletxes (`->`) és el de Java 14 o posterior.


---

!!! quote "Fonts"
    Exercicis de material propi per a la [unitat 4, part II](u4-poo-excepcions.md), que segueix el curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), lliçons 68 a 73. Les excepcions i les classes de Java que s'hi fan servir es poden consultar a la [documentació oficial de Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html) (Oracle), i el depurador, a la [documentació de Java a VS Code](https://code.visualstudio.com/docs/java/java-debugging). Totes les dades són inventades. Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana, i les sortides que s'hi mostren són les obtingudes.
