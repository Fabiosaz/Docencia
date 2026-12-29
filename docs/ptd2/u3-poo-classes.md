# Unitat 3. Programació orientada a objectes I: classes, objectes i encapsulació

A PTD I vas fer una primera passa en la programació orientada a objectes amb les classes de Python. Java és un llenguatge pensat des del principi per a aquest paradigma: tot el codi viu dins classes, i fins i tot els `String` i els `ArrayList` que ja fas servir són objectes. En aquesta unitat aprendràs a crear les teves pròpies classes, a protegir-ne les dades i a representar-les amb diagrames.

| Fitxa de la unitat | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | [Unitat 2](u2-funcions-recursivitat.md). De PTD I, la unitat 11, Introducció a les classes |
| **Vídeo** | [Curs «Java y POO» de MoureDev](https://youtu.be/JOAqpdM36wI), lliçons 56 a 60 (uns 62 minuts) i, de la lliçó 74, les variables `static` i les constants |
| **Durada orientativa** | 10-12 sessions |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 1.2: programar aplicacions emprant els principis de programació i adaptant els algorismes a un llenguatge de programació específic |

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI?start=19586" title="Curs «Java y POO» de MoureDev, a partir de la lliçó 56" loading="lazy" allowfullscreen></iframe>
</div>

!!! info "Les solucions, en un sol fitxer"
    En un projecte real, cada classe va en el seu fitxer (`Alumne.java`, `Grup.java`...) i totes dins la mateixa carpeta. Per poder copiar i executar cada solució d'una vegada, aquí totes les classes d'un exemple van dins un sol fitxer: primer la classe pública amb el `main` (que dona nom al fitxer) i després les altres, sense `public`. Les dues maneres funcionen igual.

## 3.1. Què és la programació orientada a objectes

> **Vídeo:** [lliçó 56, «Programación Orientada a Objetos (POO)»](https://youtu.be/JOAqpdM36wI?t=19586)

Fins ara has programat de manera **estructurada**: dades per una banda (variables, arrays) i funcions per l'altra, que reben les dades com a paràmetres. La **programació orientada a objectes** (POO) agrupa les dades i les funcions que hi treballen en una mateixa peça: l'**objecte**.

- Una **classe** és el motlle o la plantilla: descriu quines dades i quins comportaments tindran els objectes d'aquell tipus. Per exemple, la classe `Alumne`.
- Un **objecte** (o **instància**) és un element concret creat a partir de la classe: l'alumna Aina, l'alumne Pau.
- Els **atributs** són les dades de cada objecte: el nom, l'edat, les notes.
- Els **mètodes** són el que l'objecte sap fer: calcular la seva mitjana, mostrar les seves dades.

| | Programació estructurada | Programació orientada a objectes |
| --- | --- | --- |
| Dades | Variables i arrays separats | Atributs dins cada objecte |
| Comportament | Funcions que reben les dades | Mètodes de l'objecte |
| Exemple | `mitjana(notesAina)` | `aina.mitjana()` |

Els quatre principis de la POO són l'**encapsulació** (aquesta unitat), l'**herència**, el **polimorfisme** i l'**abstracció** (unitat 4).

## 3.2. Classes i objectes

> **Vídeo:** [lliçó 57, «Clases y objetos»](https://youtu.be/JOAqpdM36wI?t=19902) · [lliçó 58, «Ejercicios: Clases y objetos»](https://youtu.be/JOAqpdM36wI?t=21434)

=== "Python"

    ```python
    class Alumne:
        def __init__(self, nom, edat):
            self.nom = nom
            self.edat = edat

        def saluda(self):
            print(f"Som {self.nom} i tenc {self.edat} anys")

    aina = Alumne("Aina", 17)
    aina.saluda()
    ```

=== "Java"

    ```java
    public class ProvaAlumne {

        public static void main(String[] args) {
            Alumne aina = new Alumne("Aina", 17);
            Alumne pau = new Alumne("Pau", 16);
            aina.saluda();
            pau.saluda();
            pau.edat = 17;            // es pot canviar l'atribut (a 3.4 veurem com protegir-lo)
            System.out.println(pau.nom + " ja en té " + pau.edat);
        }
    }

    class Alumne {
        // Atributs
        String nom;
        int edat;

        // Constructor
        Alumne(String nom, int edat) {
            this.nom = nom;
            this.edat = edat;
        }

        // Mètode
        void saluda() {
            System.out.println("Som " + nom + " i tenc " + edat + " anys");
        }
    }
    ```

Sortida del programa Java:

```text
Som Aina i tenc 17 anys
Som Pau i tenc 16 anys
Pau ja en té 17
```

Les equivalències amb Python:

| Python | Java |
| --- | --- |
| Atributs creats dins `__init__` | Atributs declarats a la classe, amb el seu tipus |
| `def __init__(self, ...)` | **Constructor**: un mètode amb el mateix nom de la classe i sense tipus de retorn |
| `self.nom` | `this.nom` (dins els mètodes, `this` es pot ometre si no hi ha ambigüitat) |
| `self` com a primer paràmetre de cada mètode | No s'escriu: `this` existeix sempre |
| `aina = Alumne("Aina", 17)` | `Alumne aina = new Alumne("Aina", 17);` |

Fixa't que els mètodes d'una classe **no** porten `static`. Un mètode `static` pertany a la classe i no necessita cap objecte (com els de la unitat 2); un mètode sense `static` pertany a cada objecte i treballa amb els seus atributs.

### 3.2.1. `this` i el constructor

Dins el constructor, `this.nom` és l'atribut de l'objecte i `nom` és el paràmetre. Si es diuen igual, `this` és imprescindible: `nom = nom;` assignaria el paràmetre a si mateix i l'atribut quedaria buit.

Si no escrius cap constructor, Java en crea un de buit, sense paràmetres, i els atributs prenen els valors per defecte (`0`, `false` o `null`). Una classe pot tenir **diversos constructors** amb paràmetres diferents (sobrecàrrega), i un pot cridar l'altre amb `this(...)`:

```java
Alumne(String nom) {
    this(nom, 0);   // crida l'altre constructor
}
```

### 3.2.2. `toString`: com es mostra un objecte

Si fas `System.out.println(aina)`, Java mostra una cosa com `Alumne@4e25154f`: el nom de la classe i un codi intern. Per controlar com es mostra un objecte, s'hi afegeix el mètode `toString`, que és l'equivalent del `__str__` de Python:

```java
@Override
public String toString() {
    return nom + " (" + edat + " anys)";
}
```

L'anotació `@Override` indica que aquest mètode **substitueix** un que ja existia (tots els objectes de Java tenen un `toString` per defecte). Ho entendràs millor amb l'herència, a la unitat 4.

### 3.2.3. Referències: dues variables, un objecte

Una variable d'una classe no conté l'objecte, sinó una **referència** a l'objecte (on és a la memòria). Si l'assignes a una altra variable, totes dues apunten al **mateix** objecte:

```java
public class Referencies {

    public static void main(String[] args) {
        Punt a = new Punt(1, 2);
        Punt b = a;             // b apunta al mateix objecte que a
        b.x = 10;
        System.out.println(a);  // a també ha canviat

        Punt c = new Punt(10, 2);
        System.out.println(a == c);   // objectes diferents, encara que tenguin els mateixos valors

        Punt d = null;          // null: no apunta a cap objecte
        System.out.println(d);
    }
}

class Punt {
    int x, y;

    Punt(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

```text
(10, 2)
false
null
```

Si crides un mètode sobre una variable que val `null` (per exemple, `d.toString()`), el programa s'atura amb una `NullPointerException`, un dels errors més freqüents a Java.

!!! example "Exercici 3.1"
    Crea una classe `Llibre` amb els atributs `titol`, `autor` i `pagines`, un constructor que els rebi tots i un `toString` que torni un text com `«Mecanoscrit del segon origen», de Manuel de Pedrolo (168 pàg.)`. Crea dos llibres i mostra'ls.

    ??? success "Solució"
        ```java
        public class ProvaLlibre {

            public static void main(String[] args) {
                Llibre l1 = new Llibre("Mecanoscrit del segon origen", "Manuel de Pedrolo", 168);
                Llibre l2 = new Llibre("Bearn", "Llorenç Villalonga", 290);
                System.out.println(l1);
                System.out.println(l2);
            }
        }

        class Llibre {
            String titol;
            String autor;
            int pagines;

            Llibre(String titol, String autor, int pagines) {
                this.titol = titol;
                this.autor = autor;
                this.pagines = pagines;
            }

            @Override
            public String toString() {
                return "«" + titol + "», de " + autor + " (" + pagines + " pàg.)";
            }
        }
        ```

        ```text
        «Mecanoscrit del segon origen», de Manuel de Pedrolo (168 pàg.)
        «Bearn», de Llorenç Villalonga (290 pàg.)
        ```

        El nombre de pàgines depèn de l'edició; aquí són dades d'exemple.

!!! example "Exercici 3.2"
    Crea una classe `Rectangle` amb els atributs `base` i `altura` (`double`) i els mètodes `area()`, `perimetre()` i `esQuadrat()`. Afegeix-hi dos constructors: un que rebi la base i l'altura, i un altre que rebi només el costat (per fer un quadrat) i que cridi el primer amb `this(...)`.

    ??? success "Solució"
        ```java
        public class ProvaRectangle {

            public static void main(String[] args) {
                Rectangle r = new Rectangle(4, 2.5);
                Rectangle q = new Rectangle(3);
                System.out.println(r.area() + " " + r.perimetre() + " " + r.esQuadrat());
                System.out.println(q.area() + " " + q.perimetre() + " " + q.esQuadrat());
            }
        }

        class Rectangle {
            double base;
            double altura;

            Rectangle(double base, double altura) {
                this.base = base;
                this.altura = altura;
            }

            Rectangle(double costat) {
                this(costat, costat);
            }

            double area() {
                return base * altura;
            }

            double perimetre() {
                return 2 * (base + altura);
            }

            boolean esQuadrat() {
                return base == altura;
            }
        }
        ```

        ```text
        10.0 13.0 false
        9.0 12.0 true
        ```

!!! example "Exercici 3.3"
    Crea una classe `Comptador` amb un atribut `valor` que comenci a 0 i els mètodes `incrementa()`, `decrementa()` (que no deixi baixar de 0), `reinicia()` i `getValor()`. Crea dos comptadors i comprova que són independents.

    ??? success "Solució"
        ```java
        public class ProvaComptador {

            public static void main(String[] args) {
                Comptador entrades = new Comptador();
                Comptador sortides = new Comptador();
                entrades.incrementa();
                entrades.incrementa();
                entrades.incrementa();
                sortides.incrementa();
                sortides.decrementa();
                sortides.decrementa();   // no baixa de 0
                System.out.println("Entrades: " + entrades.getValor());
                System.out.println("Sortides: " + sortides.getValor());
            }
        }

        class Comptador {
            int valor = 0;

            void incrementa() {
                valor++;
            }

            void decrementa() {
                if (valor > 0) {
                    valor--;
                }
            }

            void reinicia() {
                valor = 0;
            }

            int getValor() {
                return valor;
            }
        }
        ```

        ```text
        Entrades: 3
        Sortides: 0
        ```

        Com que no hi ha cap constructor, Java en crea un de buit, i l'atribut pren el valor que se li ha donat a la declaració (`= 0`).

## 3.3. Diagrames de classes

Abans de programar, les classes es dissenyen amb **diagrames de classes UML** (*Unified Modeling Language*), que són el plànol d'un programa orientat a objectes. Cada classe és un rectangle amb tres parts: el **nom**, els **atributs** i els **mètodes**. Davant de cada membre, un símbol indica la seva visibilitat (apartat 3.4):

| Símbol | Visibilitat |
| --- | --- |
| `+` | `public` |
| `-` | `private` |
| `#` | `protected` |
| `~` | de paquet (sense modificador) |

```mermaid
classDiagram
    class CompteBancari {
        -String titular
        -double saldo
        +CompteBancari(String titular)
        +ingressa(double quantitat) void
        +retira(double quantitat) boolean
        +getSaldo() double
        +getTitular() String
    }
```

En aquest diagrama es veu tot el que cal per programar la classe: dos atributs privats i cinc membres públics (el constructor i quatre mètodes), amb els tipus dels paràmetres i el tipus que torna cada mètode, darrere els dos punts o al final.

!!! example "Exercici 3.4"
    1. Dibuixa (a mà o amb Mermaid) el diagrama de classes de la classe `Llibre` de l'exercici 3.1.
    2. Escriu la classe Java que correspon a aquest altre diagrama:

    ```mermaid
    classDiagram
        class Canco {
            -String titol
            -String artista
            -int segons
            +Canco(String titol, String artista, int segons)
            +durada() String
            +esLlarga() boolean
        }
    ```

    `durada()` torna la durada en format `m:ss` i `esLlarga()`, si dura més de 5 minuts.

    ??? success "Solució"
        El diagrama de `Llibre`:

        ```mermaid
        classDiagram
            class Llibre {
                ~String titol
                ~String autor
                ~int pagines
                ~Llibre(String titol, String autor, int pagines)
                +toString() String
            }
        ```

        A l'exercici 3.1 els atributs no tenien modificador, per això porten `~`. A partir de l'apartat 3.4 els faràs privats.

        La classe `Canco` (sense ç: els noms de classe poden dur accents i ces trencades, però és més prudent evitar-los):

        ```java
        public class ProvaCanco {

            public static void main(String[] args) {
                Canco c = new Canco("Cançó de prova", "Grup del pati", 265);
                System.out.println(c.durada() + " " + c.esLlarga());
                Canco d = new Canco("Cançó llarga", "Grup del pati", 312);
                System.out.println(d.durada() + " " + d.esLlarga());
            }
        }

        class Canco {
            private String titol;
            private String artista;
            private int segons;

            public Canco(String titol, String artista, int segons) {
                this.titol = titol;
                this.artista = artista;
                this.segons = segons;
            }

            public String durada() {
                return String.format("%d:%02d", segons / 60, segons % 60);
            }

            public boolean esLlarga() {
                return segons > 5 * 60;
            }
        }
        ```

        ```text
        4:25 false
        5:12 true
        ```

        `%02d` fa que els segons surtin sempre amb dues xifres: `4:05` i no `4:5`.

## 3.4. Modificadors d'accés i encapsulació

> **Vídeo:** [lliçó 59, «Modificadores de acceso»](https://youtu.be/JOAqpdM36wI?t=21542) · [lliçó 60, «Ejercicios: Modificadores de acceso»](https://youtu.be/JOAqpdM36wI?t=23198)

A l'exemple de l'apartat 3.2, des del `main` podíem fer `pau.edat = -5;` i res no ho impedia. L'**encapsulació** consisteix a amagar les dades d'un objecte i deixar-les canviar només a través dels seus mètodes, que poden comprovar que els valors siguin correctes. Es fa amb els **modificadors d'accés**:

| Modificador | Accessible des de |
| --- | --- |
| `public` | Qualsevol classe |
| `protected` | La mateixa classe, les classes del mateix paquet i les subclasses (unitat 4) |
| *(cap)* | La mateixa classe i les classes del mateix paquet |
| `private` | Només la mateixa classe |

La regla general és: **atributs `private`, mètodes `public`** (excepte els mètodes auxiliars que només fa servir la mateixa classe, que també poden ser `private`).

!!! info "I a Python?"
    Python no té modificadors d'accés: per convenció, un atribut que comença amb guió baix (`_saldo`) no s'hauria de tocar des de fora, però el llenguatge no ho impedeix. Java sí: intentar accedir a un atribut `private` des d'una altra classe és un error de compilació.

### 3.4.1. *Getters* i *setters*

Per llegir i modificar els atributs privats es fan servir mètodes públics anomenats, per convenció, `getAtribut()` (o `isAtribut()` per als `boolean`) i `setAtribut(valor)`. El *setter* és el lloc on es validen les dades:

```java
public class ProvaCompte {

    public static void main(String[] args) {
        CompteBancari compte = new CompteBancari("Maria Pons");
        compte.ingressa(200);
        compte.ingressa(-50);                  // rebutjat
        System.out.println(compte.retira(80));
        System.out.println(compte.retira(500)); // no hi ha prou saldo
        System.out.println(compte.getTitular() + ": " + compte.getSaldo() + " €");
        // compte.saldo = 1000000;             ERROR: saldo has private access in CompteBancari
    }
}

class CompteBancari {
    private String titular;
    private double saldo;

    public CompteBancari(String titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    public void ingressa(double quantitat) {
        if (quantitat > 0) {
            saldo += quantitat;
        } else {
            System.out.println("Quantitat no vàlida: " + quantitat);
        }
    }

    public boolean retira(double quantitat) {
        if (quantitat > 0 && quantitat <= saldo) {
            saldo -= quantitat;
            return true;
        }
        return false;
    }

    public double getSaldo() {
        return saldo;
    }

    public String getTitular() {
        return titular;
    }
}
```

```text
Quantitat no vàlida: -50.0
true
false
Maria Pons: 120.0 €
```

Fixa't en les decisions de disseny: el saldo **no** té *setter*, perquè només ha de canviar amb ingressos i retirades; i el titular tampoc, perquè no s'ha de poder canviar un cop creat el compte. Un atribut que no s'ha de modificar mai es pot declarar `final`, i aleshores només es pot assignar al constructor: `private final String titular;`.

!!! tip "No tots els atributs necessiten *getter* i *setter*"
    Molts editors generen automàticament un *getter* i un *setter* per a cada atribut. Fer-ho sense pensar és com fer públics tots els atributs. Pregunta't per a cada un: s'ha de poder llegir des de fora? S'ha de poder canviar? Amb quines condicions?

!!! example "Exercici 3.5"
    Crea una classe `Producte` amb els atributs privats `nom` i `preu`. El constructor ha de rebre tots dos. El *setter* del preu només ha d'acceptar valors més grans que 0 (si no, deixa el preu com estava i mostra un avís). Afegeix-hi un mètode `aplicaDescompte(double percentatge)` que només accepti percentatges entre 0 i 100.

    ??? success "Solució"
        ```java
        public class ProvaProducte {

            public static void main(String[] args) {
                Producte p = new Producte("Auriculars", 40);
                p.setPreu(-10);
                p.aplicaDescompte(25);
                p.aplicaDescompte(150);
                System.out.println(p.getNom() + ": " + p.getPreu() + " €");
            }
        }

        class Producte {
            private String nom;
            private double preu;

            public Producte(String nom, double preu) {
                this.nom = nom;
                setPreu(preu);     // reaprofita la validació del setter
            }

            public String getNom() {
                return nom;
            }

            public double getPreu() {
                return preu;
            }

            public void setPreu(double preu) {
                if (preu > 0) {
                    this.preu = preu;
                } else {
                    System.out.println("Preu no vàlid: " + preu);
                }
            }

            public void aplicaDescompte(double percentatge) {
                if (percentatge >= 0 && percentatge <= 100) {
                    preu = preu * (1 - percentatge / 100);
                } else {
                    System.out.println("Descompte no vàlid: " + percentatge);
                }
            }
        }
        ```

        ```text
        Preu no vàlid: -10.0
        Descompte no vàlid: 150.0
        Auriculars: 30.0 €
        ```

        El constructor crida el *setter* perquè la validació estigui en un sol lloc: si algú fa `new Producte("X", -5)`, també s'avisa.

!!! example "Exercici 3.6"
    Crea una classe `Termometre` amb un atribut privat `celsius`. El *setter* només ha d'acceptar valors entre −90 i 60. Afegeix-hi un mètode `getFahrenheit()` que torni la temperatura en Fahrenheit. No hi ha d'haver cap atribut per als Fahrenheit: es calculen cada vegada.

    ??? success "Solució"
        ```java
        public class ProvaTermometre {

            public static void main(String[] args) {
                Termometre t = new Termometre();
                t.setCelsius(25);
                t.setCelsius(80);
                System.out.println(t.getCelsius() + " °C = " + t.getFahrenheit() + " °F");
            }
        }

        class Termometre {
            private double celsius;

            public double getCelsius() {
                return celsius;
            }

            public void setCelsius(double celsius) {
                if (celsius >= -90 && celsius <= 60) {
                    this.celsius = celsius;
                } else {
                    System.out.println("Fora de rang: " + celsius);
                }
            }

            public double getFahrenheit() {
                return celsius * 9 / 5 + 32;
            }
        }
        ```

        ```text
        Fora de rang: 80.0
        25.0 °C = 77.0 °F
        ```

        Si es guardassin els Fahrenheit en un altre atribut, s'haurien de mantenir sincronitzats amb els Celsius a cada canvi. Calcular-los quan es demanen evita que les dues dades es contradiguin. Des de fora, qui fa servir la classe no sap si un valor es guarda o es calcula: aquest és un altre avantatge de l'encapsulació.

## 3.5. Membres `static` i constants

> **Vídeo:** [lliçó 74, «Extras»](https://youtu.be/JOAqpdM36wI?t=30409), part de `static` i `final`

Un atribut `static` **no** pertany a cap objecte, sinó a la classe: n'hi ha una sola còpia, compartida per tots els objectes. Un mètode `static` es crida amb el nom de la classe i no pot fer servir els atributs dels objectes (no té `this`). Ja en coneixes molts: `Math.sqrt`, `Integer.parseInt`, `String.format`.

Els usos més habituals són les **constants** de la classe (`static final`) i els **comptadors** d'objectes creats:

```java
public class ProvaEstatics {

    public static void main(String[] args) {
        System.out.println(Alumne2.EDAT_MINIMA);
        Alumne2 a = new Alumne2("Rafel");
        Alumne2 b = new Alumne2("Catalina");
        Alumne2 c = new Alumne2("Jaume");
        System.out.println(a.getCodi() + " " + b.getCodi() + " " + c.getCodi());
        System.out.println("Alumnes creats: " + Alumne2.getTotal());
    }
}

class Alumne2 {
    public static final int EDAT_MINIMA = 16;   // constant de la classe
    private static int total = 0;               // compartit per tots els objectes

    private final String nom;
    private final int codi;                     // diferent per a cada objecte

    public Alumne2(String nom) {
        this.nom = nom;
        total++;
        this.codi = total;
    }

    public int getCodi() {
        return codi;
    }

    public static int getTotal() {
        return total;
    }
}
```

```text
16
1 2 3
Alumnes creats: 3
```

Cada alumne té el seu `codi` i el seu `nom`, però `total` és un de sol, i per això serveix per numerar-los.

!!! example "Exercici 3.7"
    Crea una classe `Ticket` per a la cua d'una carnisseria. Cada ticket nou ha de rebre automàticament el número següent (1, 2, 3...). Afegeix-hi un mètode `static` `getUltim()` que torni l'últim número repartit, i una constant `MAX` = 99: quan s'arriba a 99, el següent torna a ser 1.

    ??? success "Solució"
        ```java
        public class ProvaTicket {

            public static void main(String[] args) {
                Ticket a = new Ticket();
                Ticket b = new Ticket();
                System.out.println(a.getNumero() + " " + b.getNumero());
                System.out.println("Últim: " + Ticket.getUltim());
            }
        }

        class Ticket {
            public static final int MAX = 99;
            private static int ultim = 0;
            private final int numero;

            public Ticket() {
                ultim = ultim % MAX + 1;   // després de 99, torna a 1
                numero = ultim;
            }

            public int getNumero() {
                return numero;
            }

            public static int getUltim() {
                return ultim;
            }
        }
        ```

        ```text
        1 2
        Últim: 2
        ```

        `ultim % MAX + 1` dona 1, 2, ..., 99 i després torna a 1, perquè `99 % 99` és 0.

## 3.6. Objectes dins col·leccions

Les classes que crees es poden guardar en arrays i col·leccions com qualsevol altre tipus: `ArrayList<Alumne>`, `HashMap<String, Producte>`... És la manera habitual de treballar amb moltes dades del mateix tipus.

```java
import java.util.ArrayList;

public class ProvaGrup {

    public static void main(String[] args) {
        ArrayList<Estudiant> grup = new ArrayList<>();
        grup.add(new Estudiant("Antònia", 8.25));
        grup.add(new Estudiant("Bernat", 4.5));
        grup.add(new Estudiant("Clara", 6.75));

        double suma = 0;
        Estudiant millor = grup.get(0);
        for (Estudiant e : grup) {
            System.out.println(e);
            suma += e.getNota();
            if (e.getNota() > millor.getNota()) {
                millor = e;
            }
        }
        System.out.printf("Mitjana: %.2f%n", suma / grup.size());
        System.out.println("Millor: " + millor.getNom());

        grup.sort((a, b) -> Double.compare(b.getNota(), a.getNota()));
        System.out.println(grup);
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

    public boolean aprovat() {
        return nota >= 5;
    }

    @Override
    public String toString() {
        return nom + " (" + nota + ")";
    }
}
```

```text
Antònia (8.25)
Bernat (4.5)
Clara (6.75)
Mitjana: 6,50
Millor: Antònia
[Antònia (8.25), Clara (6.75), Bernat (4.5)]
```

La lambda `(a, b) -> Double.compare(b.getNota(), a.getNota())` ordena de més gran a més petit, perquè compara `b` amb `a` i no `a` amb `b`.

!!! example "Exercici 3.8"
    Amb la classe `Estudiant` de l'apartat 3.6, escriu una funció `static` `aprovats(ArrayList<Estudiant> grup)` que torni un `ArrayList<String>` amb els noms dels aprovats, i una altra `cerca(ArrayList<Estudiant> grup, String nom)` que torni l'estudiant amb aquell nom o `null` si no hi és.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaGrup2 {

            static ArrayList<String> aprovats(ArrayList<Estudiant> grup) {
                ArrayList<String> noms = new ArrayList<>();
                for (Estudiant e : grup) {
                    if (e.aprovat()) noms.add(e.getNom());
                }
                return noms;
            }

            static Estudiant cerca(ArrayList<Estudiant> grup, String nom) {
                for (Estudiant e : grup) {
                    if (e.getNom().equalsIgnoreCase(nom)) return e;
                }
                return null;
            }

            public static void main(String[] args) {
                ArrayList<Estudiant> grup = new ArrayList<>();
                grup.add(new Estudiant("Antònia", 8.25));
                grup.add(new Estudiant("Bernat", 4.5));
                grup.add(new Estudiant("Clara", 6.75));

                System.out.println(aprovats(grup));
                System.out.println(cerca(grup, "clara"));
                Estudiant x = cerca(grup, "Damià");
                System.out.println(x == null ? "No trobat" : x.toString());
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

            public boolean aprovat() {
                return nota >= 5;
            }

            @Override
            public String toString() {
                return nom + " (" + nota + ")";
            }
        }
        ```

        ```text
        [Antònia, Clara]
        Clara (6.75)
        No trobat
        ```

        Abans de fer servir el resultat de `cerca`, s'ha de comprovar si és `null`: si es fes `x.getNom()` directament, el programa s'aturaria amb una `NullPointerException`.

## 3.7. Reptes

!!! example "Repte 3.1. La biblioteca de l'institut"
    Dissenya i programa un petit sistema de préstecs amb dues classes:

    ```mermaid
    classDiagram
        class Exemplar {
            -String codi
            -String titol
            -String prestatA
            +Exemplar(String codi, String titol)
            +estaDisponible() boolean
            +presta(String alumne) boolean
            +torna() void
            +toString() String
        }
        class Biblioteca {
            -ArrayList~Exemplar~ fons
            +afegeix(Exemplar e) void
            +cerca(String codi) Exemplar
            +presta(String codi, String alumne) String
            +disponibles() int
            +llistat() void
        }
        Biblioteca o-- Exemplar
    ```

    - `prestatA` val `null` quan l'exemplar és a la biblioteca, i el nom de l'alumne quan està prestat.
    - `presta(String alumne)` de l'exemplar torna `false` si ja estava prestat.
    - `presta(String codi, String alumne)` de la biblioteca torna un missatge: `Préstec fet`, `Ja està prestat` o `No existeix`.

    La línia amb un rombe buit indica que una `Biblioteca` conté `Exemplar`s; a la unitat 4 veuràs aquesta relació (composició i agregació) amb més detall.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaBiblioteca {

            public static void main(String[] args) {
                Biblioteca bib = new Biblioteca();
                bib.afegeix(new Exemplar("L001", "Mecanoscrit del segon origen"));
                bib.afegeix(new Exemplar("L002", "Bearn"));
                bib.afegeix(new Exemplar("L003", "Solitud"));

                System.out.println(bib.presta("L002", "Joan"));
                System.out.println(bib.presta("L002", "Marina"));
                System.out.println(bib.presta("L009", "Marina"));
                System.out.println("Disponibles: " + bib.disponibles());
                bib.llistat();

                bib.cerca("L002").torna();
                System.out.println("Disponibles: " + bib.disponibles());
            }
        }

        class Exemplar {
            private final String codi;
            private final String titol;
            private String prestatA = null;

            public Exemplar(String codi, String titol) {
                this.codi = codi;
                this.titol = titol;
            }

            public String getCodi() {
                return codi;
            }

            public boolean estaDisponible() {
                return prestatA == null;
            }

            public boolean presta(String alumne) {
                if (!estaDisponible()) return false;
                prestatA = alumne;
                return true;
            }

            public void torna() {
                prestatA = null;
            }

            @Override
            public String toString() {
                String estat = estaDisponible() ? "disponible" : "prestat a " + prestatA;
                return codi + " " + titol + " [" + estat + "]";
            }
        }

        class Biblioteca {
            private final ArrayList<Exemplar> fons = new ArrayList<>();

            public void afegeix(Exemplar e) {
                fons.add(e);
            }

            public Exemplar cerca(String codi) {
                for (Exemplar e : fons) {
                    if (e.getCodi().equals(codi)) return e;
                }
                return null;
            }

            public String presta(String codi, String alumne) {
                Exemplar e = cerca(codi);
                if (e == null) return "No existeix";
                return e.presta(alumne) ? "Préstec fet" : "Ja està prestat";
            }

            public int disponibles() {
                int n = 0;
                for (Exemplar e : fons) {
                    if (e.estaDisponible()) n++;
                }
                return n;
            }

            public void llistat() {
                for (Exemplar e : fons) {
                    System.out.println("  " + e);
                }
            }
        }
        ```

        ```text
        Préstec fet
        Ja està prestat
        No existeix
        Disponibles: 2
          L001 Mecanoscrit del segon origen [disponible]
          L002 Bearn [prestat a Joan]
          L003 Solitud [disponible]
        Disponibles: 3
        ```

        Cada classe s'encarrega de la seva part: l'`Exemplar` sap si està prestat i com canviar d'estat; la `Biblioteca` sap on són els exemplars i com cercar-los. El `main` no toca mai directament els atributs.

!!! example "Repte 3.2. El vehicle elèctric"
    Programa una classe `CotxeElectric` amb:

    - Atributs privats: `model`, `capacitatKWh` (capacitat de la bateria), `carregaKWh` (càrrega actual), `consumKWhPer100km` i `quilometres` (comptaquilòmetres).
    - Un constructor que rebi el model, la capacitat i el consum, i que creï el cotxe amb la bateria plena i 0 km.
    - `percentatgeBateria()`: el percentatge de càrrega.
    - `autonomia()`: els quilòmetres que pot fer amb la càrrega actual.
    - `condueix(double km)`: si hi ha prou càrrega, suma els km i resta l'energia gastada, i torna els km fets; si no, fa els km que pugui fins a buidar la bateria i torna els km que ha fet realment.
    - `carrega(double kWh)`: afegeix energia sense passar de la capacitat i torna la quantitat que s'ha carregat de veritat.

    Prova-ho amb un cotxe de 60 kWh que consumeix 15 kWh/100 km: condueix 150 km, després 300 km, carrega 40 kWh i mostra l'estat després de cada pas.

    ??? success "Solució"
        ```java
        public class ProvaCotxe {

            public static void main(String[] args) {
                CotxeElectric c = new CotxeElectric("Model d'exemple", 60, 15);
                System.out.println(c);
                System.out.println("Fets: " + c.condueix(150) + " km");
                System.out.println(c);
                System.out.println("Fets: " + c.condueix(300) + " km");
                System.out.println(c);
                System.out.println("Carregats: " + c.carrega(40) + " kWh");
                System.out.println(c);
            }
        }

        class CotxeElectric {
            private final String model;
            private final double capacitatKWh;
            private final double consumKWhPer100km;
            private double carregaKWh;
            private double quilometres;

            public CotxeElectric(String model, double capacitatKWh, double consumKWhPer100km) {
                this.model = model;
                this.capacitatKWh = capacitatKWh;
                this.consumKWhPer100km = consumKWhPer100km;
                this.carregaKWh = capacitatKWh;
                this.quilometres = 0;
            }

            public double percentatgeBateria() {
                return carregaKWh / capacitatKWh * 100;
            }

            public double autonomia() {
                return carregaKWh / consumKWhPer100km * 100;
            }

            public double condueix(double km) {
                double fets = Math.min(km, autonomia());
                carregaKWh -= fets * consumKWhPer100km / 100;
                quilometres += fets;
                return fets;
            }

            public double carrega(double kWh) {
                double carregat = Math.min(kWh, capacitatKWh - carregaKWh);
                carregaKWh += carregat;
                return carregat;
            }

            @Override
            public String toString() {
                return String.format("%s: %.0f %% (%.1f kWh), autonomia %.0f km, %.0f km fets",
                        model, percentatgeBateria(), carregaKWh, autonomia(), quilometres);
            }
        }
        ```

        ```text
        Model d'exemple: 100 % (60,0 kWh), autonomia 400 km, 0 km fets
        Fets: 150.0 km
        Model d'exemple: 63 % (37,5 kWh), autonomia 250 km, 150 km fets
        Fets: 250.0 km
        Model d'exemple: 0 % (0,0 kWh), autonomia 0 km, 400 km fets
        Carregats: 40.0 kWh
        Model d'exemple: 67 % (40,0 kWh), autonomia 267 km, 400 km fets
        ```

        - Amb 60 kWh i un consum de 15 kWh/100 km, l'autonomia inicial és de 400 km. Després de 150 km en queden 250, i per això el segon trajecte només en pot fer 250 dels 300 demanats.
        - `Math.min` evita molts `if`: el mínim entre el que es demana i el que es pot fer.
        - Dins un `String.format`, el símbol de percentatge s'escriu `%%`.

## 3.8. Exercicis de repàs

Al [banc d'exercicis de la unitat](u3-exercicis.md) en trobaràs 32 més, ordenats per tipus (llegeix i preveu, troba l'error, programes) i per dificultat (★ a ★★★).

!!! example "Repàs 3.1. Vocabulari"
    Relaciona cada terme amb la seva definició: classe, objecte, atribut, mètode, constructor, `this`.

    1. Element concret creat a partir d'una classe.
    2. Mètode especial que s'executa en crear un objecte.
    3. Dada que guarda cada objecte.
    4. Plantilla que descriu els objectes d'un tipus.
    5. Referència a l'objecte actual, dins els seus mètodes.
    6. Acció que pot fer un objecte.

    ??? success "Solució"
        Classe → 4; objecte → 1; atribut → 3; mètode → 6; constructor → 2; `this` → 5.

!!! example "Repàs 3.2. Troba els errors"
    Aquesta classe té quatre errors. Troba'ls.

    ```text
    class Gat {
        private String nom;
        private int edat;

        public void Gat(String nom, int edat) {
            nom = nom;
            this.edat = edat;
        }

        public String getNom() {
            System.out.println(nom);
        }
    }

    // al main:
    Gat g = Gat("Mixet", 3);
    ```

    ??? success "Solució"
        1. El constructor no porta tipus de retorn: amb `void`, és un mètode normal que es diu `Gat`, i la classe es queda sense el constructor de dos paràmetres.
        2. `nom = nom;` assigna el paràmetre a si mateix; ha de ser `this.nom = nom;`.
        3. `getNom()` ha de tornar un `String` amb `return nom;`, no mostrar-lo. Tal com està, no compila (*missing return statement*).
        4. Al `main` falta `new`: `Gat g = new Gat("Mixet", 3);`.

!!! example "Repàs 3.3. La classe `Moneder`"
    Crea una classe `Moneder` amb un atribut privat `euros` (int) i `centims` (int). El mètode `afegeix(int e, int c)` ha de mantenir sempre els cèntims entre 0 i 99 (si se n'afegeixen 150, sumen 1 € i 50 cèntims). Afegeix un `toString` amb el format `12,05 €`.

    ??? success "Solució"
        ```java
        public class ProvaMoneder {

            public static void main(String[] args) {
                Moneder m = new Moneder();
                m.afegeix(10, 80);
                m.afegeix(1, 25);
                System.out.println(m);
                m.afegeix(0, 150);
                System.out.println(m);
            }
        }

        class Moneder {
            private int euros = 0;
            private int centims = 0;

            public void afegeix(int e, int c) {
                int total = (euros + e) * 100 + centims + c;
                euros = total / 100;
                centims = total % 100;
            }

            @Override
            public String toString() {
                return String.format("%d,%02d €", euros, centims);
            }
        }
        ```

        ```text
        12,05 €
        13,55 €
        ```

        Passar-ho tot a cèntims, sumar i tornar-ho a separar és més senzill i segur que tractar per separat el cas que els cèntims passin de 99.

!!! example "Repàs 3.4. Estudiant amb notes"
    Crea una classe `Alumne3` amb un nom i un `ArrayList<Double>` de notes (privat). Mètodes: `afegeixNota(double)` (només notes entre 0 i 10), `mitjana()` (0 si no hi ha notes), `notaMaxima()` i `toString()`.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaAlumne3 {

            public static void main(String[] args) {
                Alumne3 a = new Alumne3("Toni");
                System.out.println(a);
                a.afegeixNota(7);
                a.afegeixNota(8.5);
                a.afegeixNota(12);
                a.afegeixNota(5.75);
                System.out.println(a);
                System.out.println("Màxima: " + a.notaMaxima());
            }
        }

        class Alumne3 {
            private final String nom;
            private final ArrayList<Double> notes = new ArrayList<>();

            public Alumne3(String nom) {
                this.nom = nom;
            }

            public void afegeixNota(double nota) {
                if (nota >= 0 && nota <= 10) {
                    notes.add(nota);
                }
            }

            public double mitjana() {
                if (notes.isEmpty()) return 0;
                double suma = 0;
                for (double n : notes) suma += n;
                return suma / notes.size();
            }

            public double notaMaxima() {
                double max = 0;
                for (double n : notes) max = Math.max(max, n);
                return max;
            }

            @Override
            public String toString() {
                return String.format("%s: %d notes, mitjana %.2f", nom, notes.size(), mitjana());
            }
        }
        ```

        ```text
        Toni: 0 notes, mitjana 0,00
        Toni: 3 notes, mitjana 7,08
        Màxima: 8.5
        ```

        La llista de notes és privada i no té *getter*: des de fora només es poden afegir notes a través d'`afegeixNota`, que les valida. Si hi hagués un `getNotes()` que tornàs la llista, qualsevol podria fer-hi `add(15)` sense passar per la validació.

!!! example "Repàs 3.5. Quina visibilitat?"
    Per a cada membre de la classe `Usuari`, tria `public` o `private` i justifica-ho: l'atribut `nomUsuari`, l'atribut `contrasenya`, el mètode `comprovaContrasenya(String intent)`, el mètode `xifra(String text)` (que només fa servir la mateixa classe per guardar la contrasenya xifrada) i el mètode `getNomUsuari()`.

    ??? success "Solució"
        - `nomUsuari`: `private`, com tots els atributs. Es pot llegir amb `getNomUsuari()`, que és `public`.
        - `contrasenya`: `private`, i **sense** *getter*: ningú de fora l'ha de poder llegir.
        - `comprovaContrasenya`: `public`, perquè és la manera que té la resta del programa de verificar una contrasenya sense veure-la.
        - `xifra`: `private`, perquè és un detall intern de la classe.

!!! example "Repàs 3.6. Dau"
    Crea una classe `Dau` amb un nombre de cares (6 per defecte, o el que es passi al constructor) i un `Random` privat. El mètode `tira()` torna un valor entre 1 i el nombre de cares. Crea un dau de 6 cares i un de 20 amb llavors fixes i tira'ls cinc vegades cada un.

    ??? success "Solució"
        ```java
        import java.util.Random;

        public class ProvaDau {

            public static void main(String[] args) {
                Dau d6 = new Dau(6, 3);
                Dau d20 = new Dau(20, 3);
                for (int i = 0; i < 5; i++) {
                    System.out.print(d6.tira() + " ");
                }
                System.out.println();
                for (int i = 0; i < 5; i++) {
                    System.out.print(d20.tira() + " ");
                }
                System.out.println();
            }
        }

        class Dau {
            private final int cares;
            private final Random atzar;

            public Dau() {
                this(6, System.nanoTime());
            }

            public Dau(int cares, long llavor) {
                this.cares = cares;
                this.atzar = new Random(llavor);
            }

            public int tira() {
                return atzar.nextInt(1, cares + 1);
            }
        }
        ```

        ```text
        3 3 1 2 1
        15 1 11 2 9
        ```

        El constructor sense paràmetres fa servir `System.nanoTime()` com a llavor, que canvia a cada execució; el de dos paràmetres permet fixar-la per a les proves.

!!! example "Repàs 3.7. `static` o no?"
    En una classe `Jugador`, quins d'aquests membres haurien de ser `static`? El nom del jugador, els punts del jugador, el nombre total de jugadors creats, la puntuació màxima permesa (que és la mateixa per a tothom), el mètode `sumaPunts(int p)`, el mètode `getTotalJugadors()`.

    ??? success "Solució"
        - No `static` (un per jugador): el nom, els punts i `sumaPunts`, que modifica els punts d'un jugador concret.
        - `static`: el total de jugadors (comptador compartit), la puntuació màxima (millor `static final`, perquè és una constant) i `getTotalJugadors()`, que només fa servir un atribut `static`.

!!! example "Repàs 3.8. Hora"
    Crea una classe `Hora` amb hores, minuts i segons (privats). El constructor ha de rebre els tres valors i, si no són vàlids, posar `00:00:00`. Afegeix un mètode `avanca(int segons)` que sumi segons i ajusti els minuts, les hores i el canvi de dia, i un `toString` en format `hh:mm:ss`.

    ??? success "Solució"
        ```java
        public class ProvaHora {

            public static void main(String[] args) {
                Hora h = new Hora(23, 59, 30);
                System.out.println(h);
                h.avanca(45);
                System.out.println(h);
                h.avanca(3600 * 2 + 61);
                System.out.println(h);
                System.out.println(new Hora(25, 0, 0));
            }
        }

        class Hora {
            private int h, m, s;

            public Hora(int h, int m, int s) {
                if (h >= 0 && h < 24 && m >= 0 && m < 60 && s >= 0 && s < 60) {
                    this.h = h;
                    this.m = m;
                    this.s = s;
                }
            }

            public void avanca(int segons) {
                int total = (h * 3600 + m * 60 + s + segons) % (24 * 3600);
                h = total / 3600;
                m = (total % 3600) / 60;
                s = total % 60;
            }

            @Override
            public String toString() {
                return String.format("%02d:%02d:%02d", h, m, s);
            }
        }
        ```

        ```text
        23:59:30
        00:00:15
        02:01:16
        00:00:00
        ```

        Si els valors no són vàlids, el constructor no assigna res i els atributs queden amb el valor per defecte, 0.

!!! example "Repàs 3.9. Del diagrama al codi"
    Escriu la classe que correspon a aquest diagrama. `estaAprovada()` torna `true` si la nota és com a mínim 5, i `setNota` només accepta valors entre 0 i 10.

    ```mermaid
    classDiagram
        class Assignatura {
            -String nom
            -int hores
            -double nota
            +Assignatura(String nom, int hores)
            +getNom() String
            +getNota() double
            +setNota(double nota) void
            +estaAprovada() boolean
        }
    ```

    ??? success "Solució"
        ```java
        public class ProvaAssignatura {

            public static void main(String[] args) {
                Assignatura a = new Assignatura("PTD II", 4);
                a.setNota(11);
                a.setNota(6.5);
                System.out.println(a.getNom() + ": " + a.getNota() + " " + a.estaAprovada());
            }
        }

        class Assignatura {
            private String nom;
            private int hores;
            private double nota;

            public Assignatura(String nom, int hores) {
                this.nom = nom;
                this.hores = hores;
            }

            public String getNom() {
                return nom;
            }

            public double getNota() {
                return nota;
            }

            public void setNota(double nota) {
                if (nota >= 0 && nota <= 10) {
                    this.nota = nota;
                }
            }

            public boolean estaAprovada() {
                return nota >= 5;
            }
        }
        ```

        ```text
        PTD II: 6.5 true
        ```

!!! example "Repàs 3.10. Del codi al diagrama"
    Dibuixa el diagrama de classes de la classe `CotxeElectric` del repte 3.2.

    ??? success "Solució"
        ```mermaid
        classDiagram
            class CotxeElectric {
                -String model
                -double capacitatKWh
                -double consumKWhPer100km
                -double carregaKWh
                -double quilometres
                +CotxeElectric(String model, double capacitatKWh, double consumKWhPer100km)
                +percentatgeBateria() double
                +autonomia() double
                +condueix(double km) double
                +carrega(double kWh) double
                +toString() String
            }
        ```

!!! example "Repàs 3.11. Inventari"
    Crea una classe `Article` (nom, preu, unitats) i una classe `Inventari` que guardi els articles en un `HashMap<String, Article>` (clau: nom). L'`Inventari` ha de tenir `afegeix(Article)`, `ven(String nom, int unitats)` (torna `false` si no n'hi ha prou) i `valorTotal()`.

    ??? success "Solució"
        ```java
        import java.util.HashMap;

        public class ProvaInventari {

            public static void main(String[] args) {
                Inventari inv = new Inventari();
                inv.afegeix(new Article("Bolígraf", 0.8, 100));
                inv.afegeix(new Article("Llibreta", 2.5, 30));
                System.out.printf("Valor: %.2f €%n", inv.valorTotal());
                System.out.println(inv.ven("Llibreta", 10));
                System.out.println(inv.ven("Llibreta", 25));
                System.out.println(inv.ven("Goma", 1));
                System.out.printf("Valor: %.2f €%n", inv.valorTotal());
            }
        }

        class Article {
            private final String nom;
            private final double preu;
            private int unitats;

            public Article(String nom, double preu, int unitats) {
                this.nom = nom;
                this.preu = preu;
                this.unitats = unitats;
            }

            public String getNom() {
                return nom;
            }

            public double valor() {
                return preu * unitats;
            }

            public boolean treu(int n) {
                if (n <= 0 || n > unitats) return false;
                unitats -= n;
                return true;
            }
        }

        class Inventari {
            private final HashMap<String, Article> articles = new HashMap<>();

            public void afegeix(Article a) {
                articles.put(a.getNom(), a);
            }

            public boolean ven(String nom, int unitats) {
                Article a = articles.get(nom);
                return a != null && a.treu(unitats);
            }

            public double valorTotal() {
                double total = 0;
                for (Article a : articles.values()) {
                    total += a.valor();
                }
                return total;
            }
        }
        ```

        ```text
        Valor: 155,00 €
        true
        false
        false
        Valor: 130,00 €
        ```

        `a != null && a.treu(unitats)` aprofita el curtcircuit: si `a` és `null`, no s'arriba a cridar `treu` i no hi ha `NullPointerException`.

!!! example "Repàs 3.12. Què mostra?"
    Sense executar-lo, digues què mostra aquest programa.

    ```java
    public class QueMostraPoo {

        public static void main(String[] args) {
            Caixa a = new Caixa(5);
            Caixa b = new Caixa(5);
            Caixa c = a;
            c.valor = 8;
            System.out.println(a.valor + " " + b.valor + " " + c.valor);
            System.out.println((a == b) + " " + (a == c));
            System.out.println(Caixa.creades);
        }
    }

    class Caixa {
        static int creades = 0;
        int valor;

        Caixa(int valor) {
            this.valor = valor;
            creades++;
        }
    }
    ```

    ??? success "Solució"
        ```text
        8 5 8
        false true
        2
        ```

        `c` no és una caixa nova: és una altra referència a `a`. Per això canviar `c.valor` canvia `a.valor`, `a == c` és cert i només s'han creat dues caixes.

!!! example "Repàs 3.13. Explica-ho"
    Respon breument:

    1. Què és l'encapsulació i per què és útil?
    2. Quina diferència hi ha entre un mètode `static` i un que no ho és?
    3. Per què no és bona idea crear sempre un *getter* i un *setter* per a cada atribut?
    4. Què vol dir que una variable d'objecte guarda una referència?
    5. Per a què serveix el mètode `toString`?

    ??? success "Solució"
        1. Amagar les dades d'un objecte (atributs `private`) i permetre-hi l'accés només a través de mètodes. Així l'objecte controla que les dades siguin sempre vàlides, i es pot canviar com funciona per dins sense afectar la resta del programa.
        2. Un mètode `static` pertany a la classe: es crida amb el nom de la classe i no pot fer servir els atributs dels objectes. Un mètode sense `static` es crida sobre un objecte concret i treballa amb els seus atributs.
        3. Perquè aleshores qualsevol pot llegir i canviar qualsevol dada, que és pràcticament com si els atributs fossin públics. Només s'han de crear els que calen, i els *setters* han de validar.
        4. Que la variable no conté l'objecte sinó la seva adreça a la memòria. Dues variables poden apuntar al mateix objecte, i `==` compara referències, no continguts.
        5. Per definir com es mostra un objecte com a text, per exemple amb `println`. Sense ell, Java mostra el nom de la classe i un codi intern.

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), lliçons 56 a 60 i part de la 74, i del seu repositori de codi [mouredev/hello-java](https://github.com/mouredev/hello-java) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi; els exemples, les explicacions i els exercicis són propis i en català, i s'hi afegeix la comparació amb Python. L'apartat de diagrames de classes UML és propi. Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana.
