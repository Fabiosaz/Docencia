# Unitat 3. Banc d'exercicis de classes, objectes i encapsulació

Aquest banc completa els exercicis de la [unitat 3](u3-poo-classes.md) amb **32 exercicis més** de Java, ordenats per tipus i, dins de cada tipus, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una idea de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees o trobar un error que no es veu a la primera. |
| ★★★ | Repte | Pensar el disseny abans de programar: diverses classes, decisions pròpies. |

| Apartat | Exercicis | Quants |
| --- | --- | --- |
| A. Llegeix i preveu (sense ordinador) | B3.1 a B3.8 | 8 |
| B. Troba l'error | B3.9 a B3.13 | 5 |
| C. Crea la classe | B3.14 a B3.19 | 6 |
| D. Encapsulació i `static` | B3.20 a B3.23 | 4 |
| E. Diagrames de classes | B3.24 a B3.26 | 3 |
| F. Objectes dins col·leccions | B3.27 a B3.29 | 3 |
| G. Programes complets | B3.30 a B3.32 | 3 |

Els apartats A, B i E es poden fer **sense ordinador** i són els que més s'assemblen a la part teòrica d'un examen; la resta són programes per escriure i executar a VS Code.

!!! tip "Com treure'n profit"
    - Com a la unitat, cada solució és **un sol fitxer**: la classe pública amb el `main` (que dona nom al fitxer) i, a sota, les altres classes sense `public`.
    - Als exercicis «Llegeix i preveu», escriu la teva resposta en un paper abans d'obrir la solució. Si t'equivoques, executa el programa amb el depurador i mira on canvia el que no esperaves.
    - Compara la teva sortida amb la de la solució. Si coincideix però el codi és diferent, no passa res: hi ha moltes maneres correctes de fer-ho.
    - Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana (per això `String.format` escriu els decimals amb coma); les sortides que s'hi mostren són les obtingudes.

## A. Llegeix i preveu (sense ordinador)

Escriu què mostra cada programa **abans** d'executar-lo. Després comprova-ho a VS Code.

!!! example "B3.1. ★ Dues variables, un objecte"

    Què mostra aquest programa?

    ```java
    public class DuesReferencies {

        public static void main(String[] args) {
            Punt p = new Punt(1, 2);
            Punt q = p;
            q.setX(5);
            System.out.println(p);
            q = new Punt(0, 0);
            q.setX(9);
            System.out.println(p + " " + q);
        }
    }

    class Punt {
        private int x, y;

        public Punt(int x, int y) {
            this.x = x;
            this.y = y;
        }

        public void setX(int x) {
            this.x = x;
        }

        @Override
        public String toString() {
            return "(" + x + ", " + y + ")";
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        (5, 2)
        (5, 2) (9, 0)
        ```

        `Punt q = p;` no copia l'objecte: `q` i `p` apunten al **mateix** punt, i per això `q.setX(5)` també canvia `p`. Després, `q = new Punt(0, 0)` fa que `q` apunti a un objecte nou; a partir d'aquí, canviar `q` ja no afecta `p`.

!!! example "B3.2. ★ El constructor oblidadís"

    Aquest programa compila i s'executa sense errors. Què mostra? Per què no és el que volia qui l'ha escrit?

    ```java
    public class ConstructorOblidadis {

        public static void main(String[] args) {
            Mascota m = new Mascota("Lluna", 4);
            System.out.println(m.getNom() + " té " + m.getEdat() + " anys");
        }
    }

    class Mascota {
        private String nom;
        private int edat;

        public Mascota(String nom, int edat) {
            nom = nom;
            this.edat = edat;
        }

        public String getNom() {
            return nom;
        }

        public int getEdat() {
            return edat;
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        null té 4 anys
        ```

        Dins el constructor, `nom` és el **paràmetre**, que amaga l'atribut del mateix nom: `nom = nom;` assigna el paràmetre a si mateix i l'atribut queda amb el valor per defecte dels objectes, `null`. La correcció és `this.nom = nom;`. VS Code sol marcar aquesta línia amb un avís (*The assignment to variable nom has no effect*): val la pena llegir els avisos, no només els errors.

!!! example "B3.3. ★ Un comptador compartit"

    Què mostra?

    ```java
    public class ComptadorTiquets {

        public static void main(String[] args) {
            Tiquet a = new Tiquet();
            Tiquet b = new Tiquet();
            Tiquet c = new Tiquet();
            System.out.println(a.getNumero() + " " + b.getNumero() + " " + c.getNumero());
            System.out.println("Emesos: " + Tiquet.getEmesos());
        }
    }

    class Tiquet {
        private static int emesos = 0;
        private final int numero;

        public Tiquet() {
            emesos++;
            numero = emesos;
        }

        public int getNumero() {
            return numero;
        }

        public static int getEmesos() {
            return emesos;
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        1 2 3
        Emesos: 3
        ```

        `emesos` és `static`: n'hi ha **una sola còpia**, compartida per tots els tiquets, i cada constructor la incrementa. `numero` és d'instància: cada tiquet guarda el valor que tenia `emesos` quan es va crear.

!!! example "B3.4. ★★ Iguals o el mateix?"

    La classe `Llibre` no sobreescriu `equals`. Què mostra el programa?

    ```java
    public class IgualsOMateix {

        public static void main(String[] args) {
            Llibre a = new Llibre("Mecanoscrit del segon origen");
            Llibre b = new Llibre("Mecanoscrit del segon origen");
            Llibre c = a;
            System.out.println(a == b);
            System.out.println(a.equals(b));
            System.out.println(a == c);
            System.out.println(a.getTitol().equals(b.getTitol()));
        }
    }

    class Llibre {
        private final String titol;

        public Llibre(String titol) {
            this.titol = titol;
        }

        public String getTitol() {
            return titol;
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        false
        false
        true
        true
        ```

        `==` compara **referències** (si són el mateix objecte), i `a` i `b` són dos objectes diferents. L'`equals` que `Llibre` hereta d'`Object` fa el mateix que `==`, perquè Java no pot saber quan consideres iguals dos llibres. `String`, en canvi, sí que té un `equals` que compara el text. Si vols que dos llibres amb el mateix títol siguin iguals, has de sobreescriure `equals` (i, per coherència, `hashCode`), com es veu a la unitat 4.

!!! example "B3.5. ★★ Què rep un mètode?"

    Què mostra? Fixa't en la diferència entre els dos mètodes.

    ```java
    public class PasDeParametres {

        static void rebaixa(Producte p) {
            p.setPreu(p.getPreu() / 2);
        }

        static void substitueix(Producte p) {
            p = new Producte("Regal", 0);
        }

        public static void main(String[] args) {
            Producte x = new Producte("Motxilla", 40);
            rebaixa(x);
            System.out.println(x);
            substitueix(x);
            System.out.println(x);
        }
    }

    class Producte {
        private final String nom;
        private double preu;

        public Producte(String nom, double preu) {
            this.nom = nom;
            this.preu = preu;
        }

        public double getPreu() {
            return preu;
        }

        public void setPreu(double preu) {
            this.preu = preu;
        }

        @Override
        public String toString() {
            return nom + ": " + preu + " €";
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        Motxilla: 20.0 €
        Motxilla: 20.0 €
        ```

        El mètode rep una **còpia de la referència**, que apunta al mateix objecte. Per això `rebaixa` pot canviar el preu de la motxilla. A `substitueix`, en canvi, `p = new …` només canvia on apunta la còpia local: la variable `x` del `main` continua apuntant a la motxilla.

!!! example "B3.6. ★★ `toString` i `null`"

    Què mostra?

    ```java
    public class ToStringNull {

        public static void main(String[] args) {
            Planta[] jardi = new Planta[3];
            jardi[0] = new Planta("Romaní");
            jardi[2] = new Planta("Alfàbrega");
            for (Planta p : jardi) {
                System.out.println("- " + p);
            }
            System.out.println(jardi[0].toString().length());
        }
    }

    class Planta {
        private final String nom;

        public Planta(String nom) {
            this.nom = nom;
        }

        @Override
        public String toString() {
            return "Planta " + nom;
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        - Planta Romaní
        - null
        - Planta Alfàbrega
        13
        ```

        Un array d'objectes es crea ple de `null`: `new Planta[3]` reserva tres caselles, però no crea cap planta. En concatenar un `null` amb un text, Java escriu `null` (no dona error). La darrera línia compta les lletres de `"Planta Romaní"`, que són 13. Si haguéssim escrit `jardi[1].toString()`, sí que hi hauria hagut un `NullPointerException` (exercici B3.13).

!!! example "B3.7. ★★ El mateix objecte dues vegades"

    Què mostra?

    ```java
    import java.util.ArrayList;

    public class MateixObjecte {

        public static void main(String[] args) {
            ArrayList<Comptador> llista = new ArrayList<>();
            Comptador c = new Comptador();
            llista.add(c);
            llista.add(c);
            llista.add(new Comptador());
            for (Comptador x : llista) {
                x.incrementa();
            }
            System.out.println(llista);
            System.out.println(llista.size());
        }
    }

    class Comptador {
        private int valor = 0;

        public void incrementa() {
            valor++;
        }

        @Override
        public String toString() {
            return String.valueOf(valor);
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        [2, 2, 1]
        3
        ```

        La llista guarda **referències**. Les dues primeres posicions apunten al mateix comptador, que s'incrementa dues vegades; la tercera, a un comptador diferent. La llista té 3 elements, però només 2 objectes.

!!! example "B3.8. ★★★ Instància i classe"

    Què mostra? Fes una taula amb el valor de `total` i de `punts` de cada jugador després de cada línia.

    ```java
    public class InstanciaIClasse {

        public static void main(String[] args) {
            Jugador a = new Jugador("Aina");
            Jugador b = new Jugador("Biel");
            a.suma(3);
            b.suma(5);
            a.suma(2);
            System.out.println(a + " | " + b);
            System.out.println("Total: " + Jugador.total);
            Jugador.total = 0;
            b.suma(1);
            System.out.println(a + " | " + b + " | total " + Jugador.total);
        }
    }

    class Jugador {
        static int total = 0;
        private final String nom;
        private int punts = 0;

        public Jugador(String nom) {
            this.nom = nom;
        }

        public void suma(int p) {
            punts += p;
            total += p;
        }

        @Override
        public String toString() {
            return nom + " " + punts;
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        Aina 5 | Biel 5
        Total: 10
        Aina 5 | Biel 6 | total 1
        ```

        Cada jugador té els seus `punts`, però `total` és un sol valor per a tota la classe: suma els punts de tots dos (3 + 5 + 2 = 10). Posar `total` a 0 no canvia els punts de ningú. Fixa't també que `total` no és `private`: qualsevol part del programa el pot modificar, i és precisament el que fa el `main`. Normalment seria `private` i tindria un *getter*.

## B. Troba l'error

Cada programa té un error. Digues si és de compilació, d'execució o de lògica, explica'l i corregeix-lo.

!!! example "B3.9. ★ Atribut privat"

    Aquest programa no compila. Per què? Corregeix-lo sense fer públic l'atribut.

    ```java
    public class AtributPrivat {

        public static void main(String[] args) {
            Termos t = new Termos(500);
            t.capacitat = 750;
            System.out.println(t.getCapacitat());
        }
    }

    class Termos {
        private int capacitat;

        public Termos(int capacitat) {
            this.capacitat = capacitat;
        }

        public int getCapacitat() {
            return capacitat;
        }
    }
    ```

    ??? success "Solució"

        Error de **compilació**: `capacitat has private access in Termos`. Un atribut `private` només es pot fer servir dins la seva classe. La solució és afegir un *setter* (amb validació, ja que hi som) i cridar-lo:

        ```java
        public class AtributPrivat {

            public static void main(String[] args) {
                Termos t = new Termos(500);
                t.setCapacitat(750);
                System.out.println(t.getCapacitat());
                t.setCapacitat(-20);
                System.out.println(t.getCapacitat());
            }
        }

        class Termos {
            private int capacitat;

            public Termos(int capacitat) {
                setCapacitat(capacitat);
            }

            public int getCapacitat() {
                return capacitat;
            }

            public void setCapacitat(int capacitat) {
                if (capacitat > 0) {
                    this.capacitat = capacitat;
                }
            }
        }
        ```

        ```text
        750
        750
        ```

        El *setter* ignora els valors negatius. El constructor també el fa servir, i així la mateixa regla s'aplica en crear l'objecte.

!!! example "B3.10. ★ Constructor que no existeix"

    Per què no compila `new Bombeta()`? Dona dues maneres de resoldre-ho.

    ```java
    public class SenseConstructor {

        public static void main(String[] args) {
            Bombeta b1 = new Bombeta(60);
            Bombeta b2 = new Bombeta();
            System.out.println(b1.getWatts() + " " + b2.getWatts());
        }
    }

    class Bombeta {
        private final int watts;

        public Bombeta(int watts) {
            this.watts = watts;
        }

        public int getWatts() {
            return watts;
        }
    }
    ```

    ??? success "Solució"

        Error de **compilació** (*constructor Bombeta in class Bombeta cannot be applied to given types*). Java només crea el constructor sense paràmetres automàticament si la classe **no en té cap**; com que n'hi ha un amb `int`, `new Bombeta()` ja no existeix. Solucions: (1) crear sempre les bombetes amb els watts, o (2) afegir un segon constructor que cridi el primer amb un valor per defecte:

        ```java
        public class SenseConstructor {

            public static void main(String[] args) {
                Bombeta b1 = new Bombeta(60);
                Bombeta b2 = new Bombeta();
                System.out.println(b1.getWatts() + " " + b2.getWatts());
            }
        }

        class Bombeta {
            private final int watts;

            public Bombeta() {
                this(9);  // valor per defecte: una bombeta LED habitual
            }

            public Bombeta(int watts) {
                this.watts = watts;
            }

            public int getWatts() {
                return watts;
            }
        }
        ```

        ```text
        60 9
        ```

!!! example "B3.11. ★★ Des d'un mètode `static`"

    Per què no compila? Corregeix-lo de dues maneres diferents i digues quina té més sentit.

    ```java
    public class DesDeStatic {

        public static void main(String[] args) {
            Alumne a = new Alumne("Pau");
            System.out.println(Alumne.salutacio());
        }
    }

    class Alumne {
        private final String nom;

        public Alumne(String nom) {
            this.nom = nom;
        }

        public static String salutacio() {
            return "Hola, " + nom;
        }
    }
    ```

    ??? success "Solució"

        Error de **compilació**: *non-static variable nom cannot be referenced from a static context*. Un mètode `static` pertany a la classe, no a un alumne concret: no sap de **quin** alumne ha d'agafar el nom. Dues solucions:

        1. Treure el `static` i cridar el mètode sobre un objecte: `a.salutacio()`. És la que té sentit aquí, perquè la salutació depèn de cada alumne.
        2. Deixar-lo `static` però passar-li l'alumne: `salutacio(Alumne a)`, que torna `"Hola, " + a.nom`. Funciona, però és fer a mà el que ja fa un mètode d'instància.

        ```java
        public class DesDeStatic {

            public static void main(String[] args) {
                Alumne a = new Alumne("Pau");
                System.out.println(a.salutacio());
            }
        }

        class Alumne {
            private final String nom;

            public Alumne(String nom) {
                this.nom = nom;
            }

            public String salutacio() {
                return "Hola, " + nom;
            }
        }
        ```

        ```text
        Hola, Pau
        ```

!!! example "B3.12. ★★ Una llista massa oberta"

    La classe `Equip` hauria de tenir com a màxim 5 jugadors, però el programa n'acaba tenint 6. No hi ha cap error de compilació ni d'execució. On és el problema i com es corregeix?

    ```java
    import java.util.ArrayList;

    public class LlistaOberta {

        public static void main(String[] args) {
            Equip e = new Equip();
            for (int i = 1; i <= 5; i++) {
                e.afegeix("Jugador " + i);
            }
            e.afegeix("Jugador 6");          // rebutjat: correcte
            e.getJugadors().add("Jugador 7"); // acceptat!
            System.out.println(e.getJugadors().size());
        }
    }

    class Equip {
        private final ArrayList<String> jugadors = new ArrayList<>();

        public boolean afegeix(String nom) {
            if (jugadors.size() >= 5) {
                return false;
            }
            jugadors.add(nom);
            return true;
        }

        public ArrayList<String> getJugadors() {
            return jugadors;
        }
    }
    ```

    ??? success "Solució"

        Error de **lògica** (d'encapsulació): `getJugadors()` torna la **mateixa** llista que guarda l'objecte, i des de fora s'hi pot afegir el que es vulgui sense passar per `afegeix`. `private` protegeix la variable, no l'objecte al qual apunta. La solució és tornar una còpia (o una vista no modificable, amb `List.copyOf`):

        ```java
        import java.util.ArrayList;
        import java.util.List;

        public class LlistaOberta {

            public static void main(String[] args) {
                Equip e = new Equip();
                for (int i = 1; i <= 6; i++) {
                    System.out.print(e.afegeix("Jugador " + i) + " ");
                }
                System.out.println();
                List<String> copia = e.getJugadors();
                try {
                    copia.add("Jugador 7");
                } catch (UnsupportedOperationException ex) {
                    System.out.println("No es pot modificar des de fora");
                }
                System.out.println(e.getJugadors().size());
            }
        }

        class Equip {
            private final ArrayList<String> jugadors = new ArrayList<>();

            public boolean afegeix(String nom) {
                if (jugadors.size() >= 5) {
                    return false;
                }
                jugadors.add(nom);
                return true;
            }

            public List<String> getJugadors() {
                return List.copyOf(jugadors);
            }
        }
        ```

        ```text
        true true true true true false 
        No es pot modificar des de fora
        5
        ```

        `List.copyOf` torna una llista que no es pot modificar: si s'hi intenta afegir res, llança una excepció (les veuràs a la unitat 4). Una alternativa més senzilla és `return new ArrayList<>(jugadors);`, que torna una còpia modificable però independent.

!!! example "B3.13. ★★ L'array buit"

    Quin error dona aquest programa i a quina línia? Corregeix-lo perquè mostri els tres noms.

    ```java
    public class ArrayBuit {

        public static void main(String[] args) {
            String[] noms = {"Joana", "Miquel", "Rita"};
            Alumne[] grup = new Alumne[3];
            for (int i = 0; i < noms.length; i++) {
                grup[i].setNom(noms[i]);
            }
            System.out.println(grup[0].getNom());
        }
    }

    class Alumne {
        private String nom;

        public String getNom() {
            return nom;
        }

        public void setNom(String nom) {
            this.nom = nom;
        }
    }
    ```

    ??? success "Solució"

        Sortida:

        ```text
        Exception in thread "main" java.lang.NullPointerException: Cannot invoke "Alumne.setNom(String)" because "grup[i]" is null
        	at ArrayBuit.main(ArrayBuit.java:7)
        ```

        És un error d'**execució** a la línia 7 (`grup[i].setNom(...)`): l'array conté tres `null`, i no es pot cridar cap mètode sobre `null`. El missatge de Java 21 ho explica: *Cannot invoke "Alumne.setNom(String)" because "grup[i]" is null*. Cal crear cada alumne abans de fer-lo servir:

        ```java
        public class ArrayBuit {

            public static void main(String[] args) {
                String[] noms = {"Joana", "Miquel", "Rita"};
                Alumne[] grup = new Alumne[3];
                for (int i = 0; i < noms.length; i++) {
                    grup[i] = new Alumne();
                    grup[i].setNom(noms[i]);
                }
                for (Alumne a : grup) {
                    System.out.println(a.getNom());
                }
            }
        }

        class Alumne {
            private String nom;

            public String getNom() {
                return nom;
            }

            public void setNom(String nom) {
                this.nom = nom;
            }
        }
        ```

        ```text
        Joana
        Miquel
        Rita
        ```

## C. Crea la classe

Per a cada classe, escriu també un `main` que la provi. Les solucions mostren una prova possible; la teva pot ser diferent.

!!! example "B3.14. ★ Rectangle"

    Crea la classe `Rectangle` amb amplada i altura (`double`, privats), un constructor, els mètodes `area()`, `perimetre()` i `esQuadrat()`, i un `toString` com `Rectangle 3.0 x 4.0`.

    ??? success "Solució"

        ```java
        public class ProvaRectangle {

            public static void main(String[] args) {
                Rectangle r = new Rectangle(3, 4);
                Rectangle q = new Rectangle(2.5, 2.5);
                System.out.println(r + ": àrea " + r.area() + ", perímetre " + r.perimetre());
                System.out.println(q + " és quadrat? " + q.esQuadrat());
                System.out.println(r + " és quadrat? " + r.esQuadrat());
            }
        }

        class Rectangle {
            private final double amplada;
            private final double altura;

            public Rectangle(double amplada, double altura) {
                this.amplada = amplada;
                this.altura = altura;
            }

            public double area() {
                return amplada * altura;
            }

            public double perimetre() {
                return 2 * (amplada + altura);
            }

            public boolean esQuadrat() {
                return amplada == altura;
            }

            @Override
            public String toString() {
                return "Rectangle " + amplada + " x " + altura;
            }
        }
        ```

        ```text
        Rectangle 3.0 x 4.0: àrea 12.0, perímetre 14.0
        Rectangle 2.5 x 2.5 és quadrat? true
        Rectangle 3.0 x 4.0 és quadrat? false
        ```

        Els atributs són `final` perquè no hi ha cap mètode que hagi de canviar les mides. Fixa't que `"" + 3.0` escriu `3.0` amb punt: la concatenació no depèn de la configuració regional, `String.format` sí.

!!! example "B3.15. ★ Termòmetre amb registre"

    Crea `Termometre`, que guarda la temperatura actual i la mínima i la màxima que ha registrat des que es va crear. Mètodes: `registra(double t)`, `getActual()`, `getMinima()`, `getMaxima()` i `amplitud()` (màxima − mínima).

    ??? success "Solució"

        ```java
        public class ProvaTermometre {

            public static void main(String[] args) {
                Termometre t = new Termometre(18.5);
                double[] lectures = {21.0, 24.5, 16.0, 19.5};
                for (double l : lectures) {
                    t.registra(l);
                }
                System.out.println("Actual: " + t.getActual());
                System.out.println("Mínima: " + t.getMinima() + ", màxima: " + t.getMaxima());
                System.out.println("Amplitud: " + t.amplitud());
            }
        }

        class Termometre {
            private double actual;
            private double minima;
            private double maxima;

            public Termometre(double inicial) {
                actual = inicial;
                minima = inicial;
                maxima = inicial;
            }

            public void registra(double t) {
                actual = t;
                minima = Math.min(minima, t);
                maxima = Math.max(maxima, t);
            }

            public double getActual() {
                return actual;
            }

            public double getMinima() {
                return minima;
            }

            public double getMaxima() {
                return maxima;
            }

            public double amplitud() {
                return maxima - minima;
            }
        }
        ```

        ```text
        Actual: 19.5
        Mínima: 16.0, màxima: 24.5
        Amplitud: 8.5
        ```

        La mínima i la màxima comencen amb la primera lectura (la del constructor). Si haguessin començat a 0, un dia d'estiu la mínima seria 0 °C, que no s'ha mesurat mai.

!!! example "B3.16. ★★ Fraccions"

    Crea la classe `Fraccio` amb numerador i denominador enters. El constructor ha de deixar sempre la fracció **simplificada** i amb el signe al numerador (`new Fraccio(6, -8)` ha de quedar `-3/4`). Si el denominador és 0, ha de mostrar un avís i guardar 1. Mètodes: `suma(Fraccio altra)` i `multiplica(Fraccio altra)`, que tornen una fracció **nova**, `valor()` (el `double`) i `toString()`.

    ??? success "Solució"

        ```java
        public class ProvaFraccio {

            public static void main(String[] args) {
                Fraccio a = new Fraccio(6, -8);
                Fraccio b = new Fraccio(1, 6);
                System.out.println(a + " + " + b + " = " + a.suma(b));
                System.out.println(a + " · " + b + " = " + a.multiplica(b));
                System.out.println(new Fraccio(10, 5) + " val " + new Fraccio(10, 5).valor());
                System.out.println(new Fraccio(3, 0));
            }
        }

        class Fraccio {
            private final int num;
            private final int den;

            public Fraccio(int num, int den) {
                if (den == 0) {
                    System.out.println("Avís: denominador 0, es posa 1");
                    den = 1;
                }
                if (den < 0) {
                    num = -num;
                    den = -den;
                }
                int m = mcd(Math.abs(num), den);
                this.num = num / m;
                this.den = den / m;
            }

            private static int mcd(int a, int b) {
                while (b != 0) {
                    int r = a % b;
                    a = b;
                    b = r;
                }
                return a == 0 ? 1 : a;
            }

            public Fraccio suma(Fraccio altra) {
                return new Fraccio(num * altra.den + altra.num * den, den * altra.den);
            }

            public Fraccio multiplica(Fraccio altra) {
                return new Fraccio(num * altra.num, den * altra.den);
            }

            public double valor() {
                return (double) num / den;
            }

            @Override
            public String toString() {
                return den == 1 ? String.valueOf(num) : num + "/" + den;
            }
        }
        ```

        ```text
        -3/4 + 1/6 = -7/12
        -3/4 · 1/6 = -1/8
        2 val 2.0
        Avís: denominador 0, es posa 1
        3
        ```

        - `mcd` és `private static`: és un detall intern (no cal que el vegi ningú) i no depèn de cap fracció concreta. És l'algorisme d'Euclides de la unitat 2.
        - Dins la classe es pot llegir `altra.den`, encara que sigui `private`: la privacitat és per classe, no per objecte.
        - Les operacions tornen fraccions noves i no modifiquen cap de les dues: una classe així s'anomena **immutable** (vegeu B3.22).
        - Amb denominador 0, `mcd(3, 1)` dona 1 i la fracció queda 3/1, que es mostra com `3`.

!!! example "B3.17. ★★ Compte amb moviments"

    Crea `CompteEstalvi` amb un titular, un saldo i una llista de moviments (`ArrayList<String>`). `ingressa(double q)` i `retira(double q)` tornen `true` si l'operació es fa i `false` si la quantitat no és positiva o (en retirar) si no hi ha prou saldo. Cada operació feta s'apunta com `+50.0` o `-20.0`. Afegeix `getSaldo()` i `extracte()`, que torna un text amb un moviment per línia i el saldo final.

    ??? success "Solució"

        ```java
        import java.util.ArrayList;

        public class ProvaCompteEstalvi {

            public static void main(String[] args) {
                CompteEstalvi c = new CompteEstalvi("Marta");
                System.out.println(c.ingressa(50) + " " + c.retira(20) + " " + c.retira(100) + " " + c.ingressa(-5));
                c.ingressa(12.5);
                System.out.print(c.extracte());
            }
        }

        class CompteEstalvi {
            private final String titular;
            private double saldo = 0;
            private final ArrayList<String> moviments = new ArrayList<>();

            public CompteEstalvi(String titular) {
                this.titular = titular;
            }

            public boolean ingressa(double q) {
                if (q <= 0) {
                    return false;
                }
                saldo += q;
                moviments.add("+" + q);
                return true;
            }

            public boolean retira(double q) {
                if (q <= 0 || q > saldo) {
                    return false;
                }
                saldo -= q;
                moviments.add("-" + q);
                return true;
            }

            public double getSaldo() {
                return saldo;
            }

            public String extracte() {
                String text = "Compte de " + titular + "\n";
                for (String m : moviments) {
                    text += "  " + m + "\n";
                }
                return text + "Saldo: " + saldo + " €\n";
            }
        }
        ```

        ```text
        true true false false
        Compte de Marta
          +50.0
          -20.0
          +12.5
        Saldo: 42.5 €
        ```

        No hi ha `setSaldo`: el saldo només pot canviar amb ingressos i retirades, que són les operacions que deixen rastre a l'extracte.

!!! example "B3.18. ★★ Temporitzador"

    Crea `Temporitzador`, que guarda un temps en segons (mai negatiu). Mètodes: `afegeix(int s)`, `resta(int s)` (si en restes més dels que hi ha, queda a 0), `haAcabat()` i `toString()` en format `mm:ss` (`03:07`).

    ??? success "Solució"

        ```java
        public class ProvaTemporitzador {

            public static void main(String[] args) {
                Temporitzador t = new Temporitzador(90);
                System.out.println(t);
                t.afegeix(97);
                System.out.println(t);
                t.resta(180);
                System.out.println(t + " " + t.haAcabat());
                t.resta(60);
                System.out.println(t + " " + t.haAcabat());
            }
        }

        class Temporitzador {
            private int segons;

            public Temporitzador(int segons) {
                this.segons = Math.max(0, segons);
            }

            public void afegeix(int s) {
                if (s > 0) {
                    segons += s;
                }
            }

            public void resta(int s) {
                if (s > 0) {
                    segons = Math.max(0, segons - s);
                }
            }

            public boolean haAcabat() {
                return segons == 0;
            }

            @Override
            public String toString() {
                return String.format("%02d:%02d", segons / 60, segons % 60);
            }
        }
        ```

        ```text
        01:30
        03:07
        00:07 false
        00:00 true
        ```

        Guardar un sol número (els segons) i calcular els minuts només en mostrar-los és més senzill que guardar minuts i segons per separat i haver d'ajustar-los a cada operació.

!!! example "B3.19. ★★★ Dates"

    Crea `Data` amb dia, mes i any. Mètodes: `static boolean esTraspas(int any)`, `static int diesDelMes(int mes, int any)`, `esValida()`, `seguent()` (torna una data nova amb el dia següent) i `toString()` en format `dd/mm/aaaa`. Prova-ho amb el 28/2/2027, el 28/2/2028, el 31/12/2026 i el 31/4/2027.

    ??? success "Solució"

        ```java
        public class ProvaData {

            public static void main(String[] args) {
                Data[] dates = {new Data(28, 2, 2027), new Data(28, 2, 2028), new Data(31, 12, 2026), new Data(31, 4, 2027)};
                for (Data d : dates) {
                    if (d.esValida()) {
                        System.out.println(d + " → " + d.seguent());
                    } else {
                        System.out.println(d + " no és vàlida");
                    }
                }
                System.out.println(Data.esTraspas(1900) + " " + Data.esTraspas(2000));
            }
        }

        class Data {
            private final int dia, mes, any;

            public Data(int dia, int mes, int any) {
                this.dia = dia;
                this.mes = mes;
                this.any = any;
            }

            public static boolean esTraspas(int any) {
                return (any % 4 == 0 && any % 100 != 0) || any % 400 == 0;
            }

            public static int diesDelMes(int mes, int any) {
                switch (mes) {
                    case 2:
                        return esTraspas(any) ? 29 : 28;
                    case 4: case 6: case 9: case 11:
                        return 30;
                    default:
                        return 31;
                }
            }

            public boolean esValida() {
                return mes >= 1 && mes <= 12 && dia >= 1 && dia <= diesDelMes(mes, any);
            }

            public Data seguent() {
                if (dia < diesDelMes(mes, any)) {
                    return new Data(dia + 1, mes, any);
                }
                if (mes < 12) {
                    return new Data(1, mes + 1, any);
                }
                return new Data(1, 1, any + 1);
            }

            @Override
            public String toString() {
                return String.format("%02d/%02d/%04d", dia, mes, any);
            }
        }
        ```

        ```text
        28/02/2027 → 01/03/2027
        28/02/2028 → 29/02/2028
        31/12/2026 → 01/01/2027
        31/04/2027 no és vàlida
        false true
        ```

        `esTraspas` i `diesDelMes` són `static` perquè només depenen dels paràmetres, no d'una data concreta: es poden fer servir sense crear cap objecte (`Data.esTraspas(2000)`). A un programa real es faria servir la classe `LocalDate` de Java, que ja fa tot això.

## D. Encapsulació i `static`

!!! example "B3.20. ★ Què ha de ser `static`?"

    Una aplicació ven entrades per a un concert. Per a cada element, digues si ha de ser `static` o d'instància, i si ha de ser `final`:

    1. El número de seient de cada entrada.
    2. L'aforament màxim del recinte (300).
    3. El nombre d'entrades venudes fins ara.
    4. El nom de la persona que ha comprat l'entrada.
    5. El mètode `quedenEntrades()`, que diu quantes en queden per vendre.
    6. El mètode `canviaTitular(String nom)`.

    ??? success "Solució"

        | Element | `static`? | `final`? | Per què |
        | --- | --- | --- | --- |
        | Número de seient | No | Sí | Cada entrada en té un i no canvia. |
        | Aforament màxim | Sí | Sí | És el mateix per a totes les entrades: una constant, `static final int AFORAMENT = 300`. |
        | Entrades venudes | Sí | No | És un comptador compartit que augmenta a cada venda. |
        | Titular | No | No | És de cada entrada i es pot canviar (`canviaTitular`). |
        | `quedenEntrades()` | Sí | — | Només fa servir dades `static` (`AFORAMENT - venudes`). |
        | `canviaTitular` | No | — | Modifica una entrada concreta. |

!!! example "B3.21. ★★ Codis automàtics"

    Crea `Usuari` de manera que cada usuari nou rebi automàticament un codi `U001`, `U002`... Afegeix-hi `getCodi()`, `getNom()` i un mètode `static` que digui quants usuaris s'han creat.

    ??? success "Solució"

        ```java
        public class ProvaUsuari {

            public static void main(String[] args) {
                String[] noms = {"Aina", "Bernat", "Clara"};
                for (String n : noms) {
                    Usuari u = new Usuari(n);
                    System.out.println(u.getCodi() + " " + u.getNom());
                }
                System.out.println("Usuaris creats: " + Usuari.getCreats());
            }
        }

        class Usuari {
            private static int creats = 0;
            private final String codi;
            private final String nom;

            public Usuari(String nom) {
                creats++;
                this.codi = String.format("U%03d", creats);
                this.nom = nom;
            }

            public String getCodi() {
                return codi;
            }

            public String getNom() {
                return nom;
            }

            public static int getCreats() {
                return creats;
            }
        }
        ```

        ```text
        U001 Aina
        U002 Bernat
        U003 Clara
        Usuaris creats: 3
        ```

        `%03d` escriu l'enter amb tres xifres, completant amb zeros a l'esquerra. El comptador és `private`: ningú de fora el pot canviar i repetir codis.

!!! example "B3.22. ★★ Una classe immutable"

    Crea `Coordenada` (latitud i longitud) de manera que, un cop creada, **no es pugui modificar**. Per «moure-la», el mètode `desplaca(double dLat, double dLon)` ha de tornar una coordenada nova. Explica què s'hi guanya.

    ??? success "Solució"

        ```java
        public class ProvaCoordenada {

            public static void main(String[] args) {
                Coordenada institut = new Coordenada(39.60, 2.67);
                Coordenada nord = institut.desplaca(0.05, 0);
                System.out.println(institut);
                System.out.println(nord);
            }
        }

        final class Coordenada {
            private final double latitud;
            private final double longitud;

            public Coordenada(double latitud, double longitud) {
                this.latitud = latitud;
                this.longitud = longitud;
            }

            public double getLatitud() {
                return latitud;
            }

            public double getLongitud() {
                return longitud;
            }

            public Coordenada desplaca(double dLat, double dLon) {
                return new Coordenada(latitud + dLat, longitud + dLon);
            }

            @Override
            public String toString() {
                return String.format("(%.2f, %.2f)", latitud, longitud);
            }
        }
        ```

        ```text
        (39,60, 2,67)
        (39,65, 2,67)
        ```

        - Atributs `private final` i cap *setter*: el valor es fixa al constructor i ja no canvia. La classe és `final` perquè cap subclasse (unitat 4) en pugui canviar el comportament.
        - S'hi guanya seguretat: si dues parts del programa comparteixen la mateixa coordenada (com a B3.1), cap no la pot canviar per sorpresa a l'altra. `String` és immutable per aquest motiu.
        - `String.format` fa servir la configuració regional: amb la catalana, escriu els decimals amb coma.
        - Les coordenades de l'exemple són aproximades i només serveixen per a l'exercici.

!!! example "B3.23. ★★★ Una classe d'utilitats"

    Crea una classe `Conversor` que no es pugui instanciar (constructor `private`) i que tengui només constants i mètodes `static`: `celsiusAFahrenheit`, `fahrenheitACelsius`, `kmhAMs` i `msAKmh`. Fes servir constants amb nom per als números (`1.8`, `32`, `3.6`). Quins exemples d'aquest tipus de classe coneixes de Java?

    ??? success "Solució"

        ```java
        public class ProvaConversor {

            public static void main(String[] args) {
                System.out.println(Conversor.celsiusAFahrenheit(25));
                System.out.println(Conversor.fahrenheitACelsius(212));
                System.out.println(Conversor.kmhAMs(90));
                System.out.println(Conversor.msAKmh(10));
            }
        }

        final class Conversor {
            public static final double FACTOR_F = 1.8;
            public static final double ZERO_F = 32;
            public static final double KMH_PER_MS = 3.6;

            private Conversor() {
                // no es poden crear objectes d'aquesta classe
            }

            public static double celsiusAFahrenheit(double c) {
                return c * FACTOR_F + ZERO_F;
            }

            public static double fahrenheitACelsius(double f) {
                return (f - ZERO_F) / FACTOR_F;
            }

            public static double kmhAMs(double kmh) {
                return kmh / KMH_PER_MS;
            }

            public static double msAKmh(double ms) {
                return ms * KMH_PER_MS;
            }
        }
        ```

        ```text
        77.0
        100.0
        25.0
        36.0
        ```

        Com que el constructor és `private`, `new Conversor()` no compila fora de la classe. És el mateix disseny de `Math` (`Math.sqrt`, `Math.PI`) i d'`Arrays` (`Arrays.sort`): classes que només agrupen operacions relacionades.

## E. Diagrames de classes

Als diagrames, `-` és `private`, `+` és `public` i els membres `static` s'indiquen amb `{static}` (a un diagrama dibuixat, van subratllats).

!!! example "B3.24. ★ Del diagrama al codi"

    Escriu la classe que descriu aquest diagrama. La bicicleta comença a la marxa 1; `puja` i `baixa` tornen `false` si ja és a la marxa màxima o a la mínima.

    ```text
    ┌─────────────────────────────────┐
    │ Bicicleta                       │
    ├─────────────────────────────────┤
    │ - marca: String                 │
    │ - marxa: int                    │
    │ + MARXES: int = 21 {static}     │
    ├─────────────────────────────────┤
    │ + Bicicleta(marca: String)      │
    │ + puja(): boolean               │
    │ + baixa(): boolean              │
    │ + getMarxa(): int               │
    │ + toString(): String            │
    └─────────────────────────────────┘
    ```

    ??? success "Solució"

        ```java
        public class ProvaBicicleta {

            public static void main(String[] args) {
                Bicicleta b = new Bicicleta("Orbea");
                System.out.println(b.baixa() + " " + b);
                for (int i = 0; i < 25; i++) {
                    b.puja();
                }
                System.out.println(b.puja() + " " + b);
            }
        }

        class Bicicleta {
            public static final int MARXES = 21;
            private final String marca;
            private int marxa = 1;

            public Bicicleta(String marca) {
                this.marca = marca;
            }

            public boolean puja() {
                if (marxa == MARXES) {
                    return false;
                }
                marxa++;
                return true;
            }

            public boolean baixa() {
                if (marxa == 1) {
                    return false;
                }
                marxa--;
                return true;
            }

            public int getMarxa() {
                return marxa;
            }

            @Override
            public String toString() {
                return marca + " (marxa " + marxa + " de " + MARXES + ")";
            }
        }
        ```

        ```text
        false Orbea (marxa 1 de 21)
        false Orbea (marxa 21 de 21)
        ```

        `MARXES` és pública perquè és una constant (`final`): es pot llegir des de fora, però no es pot canviar.

!!! example "B3.25. ★★ Del codi al diagrama"

    Dibuixa el diagrama de classes d'aquesta classe (pots fer-lo en text, com el de B3.24).

    ```java
    class Reserva {
        private static int ultima = 0;
        public static final int MAX_PERSONES = 8;
        private final int numero;
        private final String nom;
        private int persones;

        public Reserva(String nom, int persones) { /* ... */ }
        public boolean canviaPersones(int noves) { /* ... */ }
        public int getNumero() { /* ... */ }
        private boolean valida(int p) { /* ... */ }
        public static int getUltima() { /* ... */ }
    }
    ```

    ??? success "Solució"

        ```text
        ┌───────────────────────────────────────┐
        │ Reserva                               │
        ├───────────────────────────────────────┤
        │ - ultima: int = 0 {static}            │
        │ + MAX_PERSONES: int = 8 {static}      │
        │ - numero: int                         │
        │ - nom: String                         │
        │ - persones: int                       │
        ├───────────────────────────────────────┤
        │ + Reserva(nom: String, persones: int) │
        │ + canviaPersones(noves: int): boolean │
        │ + getNumero(): int                    │
        │ - valida(p: int): boolean             │
        │ + getUltima(): int {static}           │
        └───────────────────────────────────────┘
        ```

        Comprova: tres compartiments (nom, atributs, mètodes), el signe de visibilitat a cada membre, el tipus darrere el nom amb `:`, i el constructor sense tipus de retorn. Molts diagrames també marquen les constants amb `{readOnly}`.

!!! example "B3.26. ★★ Associació entre classes"

    Un **grup** té un nom (`2n Batx A`) i molts alumnes; cada **alumne** té un nom i pertany a un sol grup. Dibuixa el diagrama de les dues classes amb la relació i la multiplicitat, i programa-les: `Grup` ha de tenir `afegeix(Alumne a)`, `getNombreAlumnes()` i un `toString` amb la llista de noms.

    ??? success "Solució"

        ```text
        ┌──────────────────────────────┐ 1          * ┌──────────────────────┐
        │ Grup                         │◇────────────│ Alumne               │
        ├──────────────────────────────┤              ├──────────────────────┤
        │ - nom: String                │              │ - nom: String        │
        │ - alumnes: ArrayList<Alumne> │              ├──────────────────────┤
        ├──────────────────────────────┤              │ + Alumne(nom: String)│
        │ + Grup(nom: String)          │              │ + getNom(): String   │
        │ + afegeix(a: Alumne): void   │              └──────────────────────┘
        │ + getNombreAlumnes(): int    │
        │ + toString(): String         │
        └──────────────────────────────┘
        ```

        Un grup (1) té molts alumnes (*). La relació es programa amb una llista d'alumnes dins `Grup`. El rombe buit (agregació) indica que els alumnes existeixen encara que el grup desaparegui; també és correcte dibuixar-ho com una associació simple (una línia).

        ```java
        import java.util.ArrayList;

        public class ProvaGrup {

            public static void main(String[] args) {
                Grup g = new Grup("2n Batx A");
                g.afegeix(new Alumne("Neus"));
                g.afegeix(new Alumne("Xisco"));
                g.afegeix(new Alumne("Llúcia"));
                System.out.println(g);
                System.out.println(g.getNombreAlumnes() + " alumnes");
            }
        }

        class Grup {
            private final String nom;
            private final ArrayList<Alumne> alumnes = new ArrayList<>();

            public Grup(String nom) {
                this.nom = nom;
            }

            public void afegeix(Alumne a) {
                alumnes.add(a);
            }

            public int getNombreAlumnes() {
                return alumnes.size();
            }

            @Override
            public String toString() {
                String noms = "";
                for (Alumne a : alumnes) {
                    noms += (noms.isEmpty() ? "" : ", ") + a.getNom();
                }
                return nom + ": " + noms;
            }
        }

        class Alumne {
            private final String nom;

            public Alumne(String nom) {
                this.nom = nom;
            }

            public String getNom() {
                return nom;
            }
        }
        ```

        ```text
        2n Batx A: Neus, Xisco, Llúcia
        3 alumnes
        ```

## F. Objectes dins col·leccions

!!! example "B3.27. ★ La cistella"

    Crea `Article` (nom, preu, unitats) amb un mètode `subtotal()`. Al `main`, posa quatre articles en un `ArrayList<Article>` i calcula el total i quin és l'article amb el subtotal més alt.

    ??? success "Solució"

        ```java
        import java.util.ArrayList;

        public class ProvaCistella {

            public static void main(String[] args) {
                ArrayList<Article> cistella = new ArrayList<>();
                cistella.add(new Article("Llibreta", 2.5, 4));
                cistella.add(new Article("Calculadora", 14.95, 1));
                cistella.add(new Article("Bolígraf", 0.8, 10));
                cistella.add(new Article("Carpeta", 3.2, 2));

                double total = 0;
                Article mesCar = cistella.get(0);
                for (Article a : cistella) {
                    total += a.subtotal();
                    if (a.subtotal() > mesCar.subtotal()) {
                        mesCar = a;
                    }
                }
                System.out.printf("Total: %.2f €%n", total);
                System.out.println("Subtotal més alt: " + mesCar.getNom());
            }
        }

        class Article {
            private final String nom;
            private final double preu;
            private final int unitats;

            public Article(String nom, double preu, int unitats) {
                this.nom = nom;
                this.preu = preu;
                this.unitats = unitats;
            }

            public String getNom() {
                return nom;
            }

            public double subtotal() {
                return preu * unitats;
            }
        }
        ```

        ```text
        Total: 39,35 €
        Subtotal més alt: Calculadora
        ```

        `mesCar` comença amb el primer article i no amb `null`: així la comparació no falla mai (la cistella té almenys un article).

!!! example "B3.28. ★★ Agenda amb `HashMap`"

    Crea `Contacte` (nom, telèfon, correu) i guarda'ls en un `HashMap<String, Contacte>` amb el nom com a clau. Afegeix-ne tres, cerca'n un que hi és i un que no, canvia el telèfon d'un i esborra'n un altre.

    ??? success "Solució"

        ```java
        import java.util.HashMap;

        public class ProvaAgenda {

            public static void main(String[] args) {
                HashMap<String, Contacte> agenda = new HashMap<>();
                agenda.put("Toni", new Contacte("Toni", "600111222", "toni@exemple.cat"));
                agenda.put("Maria", new Contacte("Maria", "600333444", "maria@exemple.cat"));
                agenda.put("Pere", new Contacte("Pere", "600555666", "pere@exemple.cat"));

                for (String nom : new String[]{"Maria", "Jaume"}) {
                    Contacte c = agenda.get(nom);
                    System.out.println(c == null ? nom + " no hi és" : c.toString());
                }
                agenda.get("Toni").setTelefon("611999888");
                agenda.remove("Pere");
                System.out.println(agenda.get("Toni"));
                System.out.println(agenda.size() + " contactes; hi és en Pere? " + agenda.containsKey("Pere"));
            }
        }

        class Contacte {
            private final String nom;
            private String telefon;
            private final String correu;

            public Contacte(String nom, String telefon, String correu) {
                this.nom = nom;
                this.telefon = telefon;
                this.correu = correu;
            }

            public void setTelefon(String telefon) {
                this.telefon = telefon;
            }

            @Override
            public String toString() {
                return nom + " · " + telefon + " · " + correu;
            }
        }
        ```

        ```text
        Maria · 600333444 · maria@exemple.cat
        Jaume no hi és
        Toni · 611999888 · toni@exemple.cat
        2 contactes; hi és en Pere? false
        ```

        `get` torna `null` si la clau no hi és, i per això cal comprovar-ho abans de fer servir el resultat. `agenda.get("Toni").setTelefon(...)` modifica l'objecte que hi ha **dins** el mapa, perquè el mapa guarda referències. Els telèfons i els correus són inventats.

!!! example "B3.29. ★★ Ordenar objectes"

    Tens una llista d'`Estudiant` (nom i nota). Ordena-la de més a menys nota i, si hi ha empat, per nom alfabèticament. Fes servir `llista.sort(...)` amb una expressió lambda que compari dos estudiants.

    ??? success "Solució"

        ```java
        import java.util.ArrayList;

        public class ProvaOrdenar {

            public static void main(String[] args) {
                ArrayList<Estudiant> grup = new ArrayList<>();
                grup.add(new Estudiant("Carles", 7.5));
                grup.add(new Estudiant("Aina", 9.0));
                grup.add(new Estudiant("Bel", 7.5));
                grup.add(new Estudiant("Dídac", 6.0));

                grup.sort((a, b) -> {
                    if (a.getNota() != b.getNota()) {
                        return Double.compare(b.getNota(), a.getNota());
                    }
                    return a.getNom().compareTo(b.getNom());
                });
                for (Estudiant e : grup) {
                    System.out.println(e.getNom() + " " + e.getNota());
                }
            }
        }

        class Estudiant {
            private final String nom;
            private final double nota;

            public Estudiant(String nom, double nota) {
                this.nom = nom;
                this.nota = nota;
            }

            public String getNom() {
                return nom;
            }

            public double getNota() {
                return nota;
            }
        }
        ```

        ```text
        Aina 9.0
        Bel 7.5
        Carles 7.5
        Dídac 6.0
        ```

        `sort` necessita saber quin de dos estudiants va abans. La lambda torna un número negatiu si `a` va abans, positiu si va després i 0 si són iguals. `Double.compare(b, a)` (amb `b` primer) fa l'ordre de més a menys. Amb el que veuràs a la unitat 4, el mateix es pot escriure com `Comparator.comparing(Estudiant::getNota).reversed().thenComparing(Estudiant::getNom)`.

## G. Programes complets

!!! example "B3.30. ★★★ La llista de la compra"

    Crea `Producte` (nom i quantitat) i `LlistaCompra`. `afegeix(String nom, int quantitat)` ha de **sumar** la quantitat si el producte ja hi és (sense distingir majúscules) i crear-lo si no. `treu(String nom)` l'elimina i torna `true` si hi era. `toString()` mostra un producte per línia, en l'ordre en què s'han afegit.

    ??? success "Solució"

        ```java
        import java.util.ArrayList;

        public class ProvaLlistaCompra {

            public static void main(String[] args) {
                LlistaCompra llista = new LlistaCompra();
                llista.afegeix("Pa", 2);
                llista.afegeix("Ous", 12);
                llista.afegeix("pa", 1);
                llista.afegeix("Formatge", 1);
                System.out.println(llista.treu("Ous") + " " + llista.treu("Llet"));
                System.out.print(llista);
            }
        }

        class Producte {
            private final String nom;
            private int quantitat;

            public Producte(String nom, int quantitat) {
                this.nom = nom;
                this.quantitat = quantitat;
            }

            public String getNom() {
                return nom;
            }

            public void suma(int q) {
                quantitat += q;
            }

            @Override
            public String toString() {
                return quantitat + " × " + nom;
            }
        }

        class LlistaCompra {
            private final ArrayList<Producte> productes = new ArrayList<>();

            private Producte cerca(String nom) {
                for (Producte p : productes) {
                    if (p.getNom().equalsIgnoreCase(nom)) {
                        return p;
                    }
                }
                return null;
            }

            public void afegeix(String nom, int quantitat) {
                Producte p = cerca(nom);
                if (p == null) {
                    productes.add(new Producte(nom, quantitat));
                } else {
                    p.suma(quantitat);
                }
            }

            public boolean treu(String nom) {
                Producte p = cerca(nom);
                return p != null && productes.remove(p);
            }

            @Override
            public String toString() {
                String text = "";
                for (Producte p : productes) {
                    text += p + "\n";
                }
                return text;
            }
        }
        ```

        ```text
        true false
        3 × Pa
        1 × Formatge
        ```

        El mètode privat `cerca` evita repetir el mateix bucle a `afegeix` i a `treu`. Un `HashMap` també funcionaria, però no conservaria l'ordre d'entrada (caldria un `LinkedHashMap`).

!!! example "B3.31. ★★★ Classificació d'una lliga"

    Crea `Equip` (nom, partits jugats, guanyats, empatats, perduts, gols a favor i en contra) amb `punts()` (3 per victòria, 1 per empat) i `diferencia()`. Crea `Lliga` amb `resultat(String local, int gl, String visitant, int gv)`, que actualitza els dos equips, i `classificacio()`, que mostra els equips ordenats per punts i, en cas d'empat, per diferència de gols.

    ??? success "Solució"

        ```java
        import java.util.ArrayList;

        public class ProvaLliga {

            public static void main(String[] args) {
                Lliga l = new Lliga(new String[]{"Esporles", "Andratx", "Sóller", "Pollença"});
                l.resultat("Esporles", 2, "Andratx", 1);
                l.resultat("Sóller", 0, "Pollença", 0);
                l.resultat("Andratx", 3, "Sóller", 0);
                l.resultat("Pollença", 1, "Esporles", 1);
                l.resultat("Pollença", 2, "Andratx", 2);
                System.out.print(l.classificacio());
            }
        }

        class Equip {
            private final String nom;
            private int guanyats, empatats, perduts, golsFavor, golsContra;

            public Equip(String nom) {
                this.nom = nom;
            }

            public String getNom() {
                return nom;
            }

            public void registra(int favor, int contra) {
                golsFavor += favor;
                golsContra += contra;
                if (favor > contra) {
                    guanyats++;
                } else if (favor == contra) {
                    empatats++;
                } else {
                    perduts++;
                }
            }

            public int punts() {
                return 3 * guanyats + empatats;
            }

            public int diferencia() {
                return golsFavor - golsContra;
            }

            @Override
            public String toString() {
                int jugats = guanyats + empatats + perduts;
                return String.format("%-10s %2d %2d %2d %2d %+3d %3d", nom, jugats, guanyats, empatats, perduts, diferencia(), punts());
            }
        }

        class Lliga {
            private final ArrayList<Equip> equips = new ArrayList<>();

            public Lliga(String[] noms) {
                for (String n : noms) {
                    equips.add(new Equip(n));
                }
            }

            private Equip cerca(String nom) {
                for (Equip e : equips) {
                    if (e.getNom().equals(nom)) {
                        return e;
                    }
                }
                return null;
            }

            public void resultat(String local, int gl, String visitant, int gv) {
                cerca(local).registra(gl, gv);
                cerca(visitant).registra(gv, gl);
            }

            public String classificacio() {
                ArrayList<Equip> ordre = new ArrayList<>(equips);
                ordre.sort((a, b) -> a.punts() != b.punts()
                        ? b.punts() - a.punts()
                        : b.diferencia() - a.diferencia());
                String text = String.format("%-10s %2s %2s %2s %2s %3s %3s%n", "Equip", "PJ", "G", "E", "P", "DIF", "PTS");
                for (Equip e : ordre) {
                    text += e + "\n";
                }
                return text;
            }
        }
        ```

        ```text
        Equip      PJ  G  E  P DIF PTS
        Andratx     3  1  1  1  +2   4
        Esporles    2  1  1  0  +1   4
        Pollença    3  0  3  0  +0   3
        Sóller      2  0  1  1  -3   1
        ```

        - Els partits jugats no es guarden: es calculen (G + E + P), i així no poden quedar desquadrats.
        - `classificacio` ordena una **còpia** de la llista: l'ordre original dels equips no canvia.
        - `%-10s` alinea el nom a l'esquerra en 10 caràcters, i `%+3d` escriu sempre el signe de la diferència.
        - Si el nom d'un equip no existeix, `cerca` torna `null` i `resultat` falla amb un `NullPointerException`. A la unitat 4 aprendràs a avisar-ne amb una excepció pròpia.

!!! example "B3.32. ★★★ Aparcament"

    Un aparcament té un nombre fix de places (un array de `String` amb les matrícules; `null` = lliure). Crea `Aparcament` amb `entra(String matricula)`, que ocupa la primera plaça lliure i torna el seu número (o −1 si és ple o si el cotxe ja hi és), `surt(String matricula)`, que torna `true` si hi era, `lliures()` i `toString()` (per exemple `[1:1234ABC] [2:lliure]`). Les places es numeren des d'1.

    ??? success "Solució"

        ```java
        public class ProvaAparcament {

            public static void main(String[] args) {
                Aparcament a = new Aparcament(3);
                System.out.println(a.entra("1234ABC") + " " + a.entra("5678DEF") + " " + a.entra("1234ABC"));
                System.out.println(a.surt("1234ABC") + " " + a.surt("0000ZZZ"));
                System.out.println(a.entra("9999GHI") + " " + a.entra("4321JKL") + " " + a.entra("1111MNP"));
                System.out.println(a + " · lliures: " + a.lliures());
            }
        }

        class Aparcament {
            private final String[] places;

            public Aparcament(int nombre) {
                places = new String[nombre];
            }

            private int posicio(String matricula) {
                for (int i = 0; i < places.length; i++) {
                    if (matricula.equals(places[i])) {
                        return i;
                    }
                }
                return -1;
            }

            public int entra(String matricula) {
                if (posicio(matricula) != -1) {
                    return -1;
                }
                for (int i = 0; i < places.length; i++) {
                    if (places[i] == null) {
                        places[i] = matricula;
                        return i + 1;
                    }
                }
                return -1;
            }

            public boolean surt(String matricula) {
                int i = posicio(matricula);
                if (i == -1) {
                    return false;
                }
                places[i] = null;
                return true;
            }

            public int lliures() {
                int n = 0;
                for (String p : places) {
                    if (p == null) {
                        n++;
                    }
                }
                return n;
            }

            @Override
            public String toString() {
                String text = "";
                for (int i = 0; i < places.length; i++) {
                    text += "[" + (i + 1) + ":" + (places[i] == null ? "lliure" : places[i]) + "] ";
                }
                return text.trim();
            }
        }
        ```

        ```text
        1 2 -1
        true false
        1 3 -1
        [1:9999GHI] [2:5678DEF] [3:4321JKL] · lliures: 0
        ```

        Fixa't en `matricula.equals(places[i])` i no `places[i].equals(matricula)`: si la plaça és `null`, la segona forma donaria `NullPointerException`, però la primera torna simplement `false`. El cotxe 9999GHI ocupa la plaça 1, que havia quedat lliure. Les matrícules són inventades.


---

!!! quote "Fonts"
    Exercicis de material propi per a la [unitat 3](u3-poo-classes.md), que segueix el curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev). Les classes de Java que s'hi fan servir (`String`, `ArrayList`, `HashMap`, `List`) es poden consultar a la [documentació oficial de Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html) (Oracle). Totes les dades (noms, telèfons, correus, matrícules, resultats) són inventades. Totes les solucions s'han compilat i executat amb OpenJDK 21 i les sortides que s'hi mostren són les obtingudes.
