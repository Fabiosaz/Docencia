# Unitat 4. Programació orientada a objectes II (I): herència, polimorfisme, abstracció i composició

A la unitat 3 vas crear classes independents. Però en un programa real les classes es relacionen: un professor i un alumne són tots dos persones; un cotxe té un motor; un botó, un camp de text i una imatge es poden dibuixar a la pantalla. En aquesta unitat aprendràs els mecanismes que fa servir la POO per expressar aquestes relacions i per escriure codi que funcioni amb molts tipus d'objectes alhora.

| Fitxa de la unitat (part I) | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | [Unitat 3](u3-poo-classes.md) |
| **Vídeo** | [Curs «Java y POO» de MoureDev](https://youtu.be/JOAqpdM36wI), lliçons 61 a 67 (uns 68 minuts) |
| **Durada orientativa** | 8-10 sessions (unes 14-16 tota la unitat) |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 1.2: programar aplicacions emprant els principis de programació i adaptant els algorismes a un llenguatge de programació específic |

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI?start=23334" title="Curs «Java y POO» de MoureDev, a partir de la lliçó 61" loading="lazy" allowfullscreen></iframe>
</div>

| Part de la unitat | Lliçons del vídeo |
| --- | --- |
| I. Herència, polimorfisme, abstracció i composició (aquesta pàgina) | 61 a 67 |
| [II. Excepcions i depuració](u4-poo-excepcions.md) | 68 a 73 |

Igual que a la unitat 3, cada solució té totes les classes dins un sol fitxer, amb la classe pública del `main` al principi.

## 4.1. Herència

> **Vídeo:** [lliçó 61, «Herencia»](https://youtu.be/JOAqpdM36wI?t=23334) · [lliçó 62, «Ejercicios: Herencia»](https://youtu.be/JOAqpdM36wI?t=24373)

L'**herència** permet crear una classe nova a partir d'una que ja existeix. La classe nova (**subclasse** o classe filla) hereta tots els atributs i mètodes de l'original (**superclasse** o classe pare), i en pot afegir de nous o modificar els que ha heretat. Es fa amb la paraula `extends`.

L'herència expressa una relació **«és un»**: un professor *és una* persona; un cotxe *és un* vehicle. Si la frase no té sentit, l'herència no és la relació adequada.

```java
public class ProvaHerencia {

    public static void main(String[] args) {
        Professor p = new Professor("Margalida", 45, "Tecnologia");
        p.presenta();          // mètode heretat de Persona
        p.fesClasse();          // mètode propi de Professor
        System.out.println(p.getNom() + " fa " + p.getDepartament());
    }
}

class Persona {
    protected String nom;
    protected int edat;

    public Persona(String nom, int edat) {
        this.nom = nom;
        this.edat = edat;
    }

    public String getNom() {
        return nom;
    }

    public void presenta() {
        System.out.println("Som " + nom + " i tenc " + edat + " anys");
    }
}

class Professor extends Persona {
    private String departament;

    public Professor(String nom, int edat, String departament) {
        super(nom, edat);               // crida el constructor de Persona
        this.departament = departament;
    }

    public String getDepartament() {
        return departament;
    }

    public void fesClasse() {
        System.out.println(nom + " fa classe de " + departament);
    }
}
```

```text
Som Margalida i tenc 45 anys
Margalida fa classe de Tecnologia
Margalida fa Tecnologia
```

Els punts clau:

- **`super(...)`** crida el constructor de la superclasse. Ha de ser la **primera** instrucció del constructor de la subclasse. Si la superclasse no té constructor sense paràmetres, és obligatori.
- **`protected`**: els atributs `protected` són accessibles des de les subclasses (per això `Professor` pot fer servir `nom` directament). Si fossin `private`, la subclasse els hauria de llegir amb els *getters*.
- A Java, una classe només pot heretar d'**una** superclasse (herència simple). Python, en canvi, admet herència múltiple.
- Totes les classes de Java hereten, directament o indirectament, de la classe **`Object`**. D'allà vénen `toString()`, `equals()` i altres mètodes que tots els objectes tenen.

```mermaid
classDiagram
    Persona <|-- Professor
    Persona <|-- Alumne
    class Persona {
        #String nom
        #int edat
        +Persona(String nom, int edat)
        +getNom() String
        +presenta() void
    }
    class Professor {
        -String departament
        +fesClasse() void
    }
    class Alumne {
        -String grup
        +estudia() void
    }
```

Al diagrama de classes, l'herència es dibuixa amb una fletxa de punta triangular buida que va de la subclasse a la superclasse.

### 4.1.1. Sobreescriure mètodes

Una subclasse pot **sobreescriure** (*override*) un mètode heretat, és a dir, tornar-lo a escriure perquè faci una cosa diferent. S'indica amb l'anotació `@Override`, que no és obligatòria però fa que el compilador comprovi que de veritat existeix un mètode amb aquell nom i paràmetres a la superclasse. Dins el mètode nou, `super.metode()` crida la versió de la superclasse:

```java
public class ProvaOverride {

    public static void main(String[] args) {
        Persona3 per = new Persona3("Tomeu");
        Alumne4 alu = new Alumne4("Neus", "2n Batx B");
        System.out.println(per.descripcio());
        System.out.println(alu.descripcio());
        System.out.println(alu);   // println crida toString(), sobreescrit
    }
}

class Persona3 {
    protected String nom;

    public Persona3(String nom) {
        this.nom = nom;
    }

    public String descripcio() {
        return "Persona: " + nom;
    }

    @Override
    public String toString() {
        return nom;
    }
}

class Alumne4 extends Persona3 {
    private String grup;

    public Alumne4(String nom, String grup) {
        super(nom);
        this.grup = grup;
    }

    @Override
    public String descripcio() {
        return super.descripcio() + ", alumne de " + grup;
    }

    @Override
    public String toString() {
        return nom + " (" + grup + ")";
    }
}
```

```text
Persona: Tomeu
Persona: Neus, alumne de 2n Batx B
Neus (2n Batx B)
```

!!! warning "Sobreescriure no és sobrecarregar"
    **Sobrecarregar** (*overload*, unitat 2) és tenir diversos mètodes amb el mateix nom i paràmetres **diferents** dins la mateixa classe. **Sobreescriure** (*override*) és tornar a escriure, en una subclasse, un mètode amb el mateix nom i els **mateixos** paràmetres que el de la superclasse.

!!! example "Exercici 4.1"
    Crea una classe `Vehicle` amb els atributs `marca` i `velocitatMaxima` i un mètode `descriu()`. Crea dues subclasses:

    - `Cotxe`, amb l'atribut `portes` i el mètode `toca()` (mostra «Pip pip!»).
    - `Bicicleta`, amb l'atribut `electrica` (`boolean`).

    Totes dues han de sobreescriure `descriu()` afegint la seva informació a la de `Vehicle` amb `super`.

    ??? success "Solució"
        ```java
        public class ProvaVehicles {

            public static void main(String[] args) {
                Cotxe c = new Cotxe("Marca A", 180, 5);
                Bicicleta b = new Bicicleta("Marca B", 25, true);
                System.out.println(c.descriu());
                System.out.println(b.descriu());
                c.toca();
            }
        }

        class Vehicle {
            protected String marca;
            protected int velocitatMaxima;

            public Vehicle(String marca, int velocitatMaxima) {
                this.marca = marca;
                this.velocitatMaxima = velocitatMaxima;
            }

            public String descriu() {
                return marca + ", fins a " + velocitatMaxima + " km/h";
            }
        }

        class Cotxe extends Vehicle {
            private int portes;

            public Cotxe(String marca, int velocitatMaxima, int portes) {
                super(marca, velocitatMaxima);
                this.portes = portes;
            }

            public void toca() {
                System.out.println("Pip pip!");
            }

            @Override
            public String descriu() {
                return "Cotxe " + super.descriu() + ", " + portes + " portes";
            }
        }

        class Bicicleta extends Vehicle {
            private boolean electrica;

            public Bicicleta(String marca, int velocitatMaxima, boolean electrica) {
                super(marca, velocitatMaxima);
                this.electrica = electrica;
            }

            @Override
            public String descriu() {
                return "Bicicleta " + (electrica ? "elèctrica " : "") + super.descriu();
            }
        }
        ```

        ```text
        Cotxe Marca A, fins a 180 km/h, 5 portes
        Bicicleta elèctrica Marca B, fins a 25 km/h
        Pip pip!
        ```

!!! example "Exercici 4.2"
    Crea una classe `Compte` amb un saldo i els mètodes `ingressa` i `retira` (que no permeti deixar el saldo negatiu). Crea una subclasse `CompteEstalvi` amb un tipus d'interès anual i un mètode `aplicaInteres()` que sumi els interessos d'un any. Fes servir `protected` per al saldo.

    ??? success "Solució"
        ```java
        public class ProvaComptes {

            public static void main(String[] args) {
                CompteEstalvi ce = new CompteEstalvi(0.02);
                ce.ingressa(1000);
                ce.retira(200);
                ce.aplicaInteres();
                System.out.printf("Saldo: %.2f €%n", ce.getSaldo());
                System.out.println(ce.retira(5000));
            }
        }

        class Compte {
            protected double saldo = 0;

            public void ingressa(double q) {
                if (q > 0) saldo += q;
            }

            public boolean retira(double q) {
                if (q <= 0 || q > saldo) return false;
                saldo -= q;
                return true;
            }

            public double getSaldo() {
                return saldo;
            }
        }

        class CompteEstalvi extends Compte {
            private final double interes;

            public CompteEstalvi(double interes) {
                this.interes = interes;
            }

            public void aplicaInteres() {
                saldo += saldo * interes;
            }
        }
        ```

        ```text
        Saldo: 816,00 €
        false
        ```

        `Compte` no té cap constructor, així que té el constructor buit per defecte, i `CompteEstalvi` el crida automàticament (és com si tengués un `super();` implícit).

## 4.2. Polimorfisme

> **Vídeo:** [lliçó 63, «Polimorfismo»](https://youtu.be/JOAqpdM36wI?t=24505) · [lliçó 64, «Ejercicios: Polimorfismo»](https://youtu.be/JOAqpdM36wI?t=25474)

Una variable d'una superclasse pot guardar objectes de qualsevol de les seves subclasses: `Persona p = new Professor(...)` és correcte, perquè un professor *és una* persona. Quan es crida un mètode sobre aquesta variable, Java executa la versió de la **classe real de l'objecte**, no la del tipus de la variable. Això és el **polimorfisme** («moltes formes»): la mateixa crida fa coses diferents segons l'objecte.

```java
import java.util.ArrayList;

public class ProvaPolimorfisme {

    public static void main(String[] args) {
        ArrayList<Animal> granja = new ArrayList<>();
        granja.add(new Ca("Rufo"));
        granja.add(new Moix("Mixeta"));
        granja.add(new Ase("Bruc"));
        granja.add(new Ca("Lluna"));

        for (Animal a : granja) {
            System.out.println(a.getNom() + ": " + a.so());
        }
    }
}

class Animal {
    protected String nom;

    public Animal(String nom) {
        this.nom = nom;
    }

    public String getNom() {
        return nom;
    }

    public String so() {
        return "...";
    }
}

class Ca extends Animal {
    public Ca(String nom) { super(nom); }

    @Override
    public String so() { return "Bub bub"; }
}

class Moix extends Animal {
    public Moix(String nom) { super(nom); }

    @Override
    public String so() { return "Mèu"; }
}

class Ase extends Animal {
    public Ase(String nom) { super(nom); }

    @Override
    public String so() { return "Hi-ha"; }
}
```

```text
Rufo: Bub bub
Mixeta: Mèu
Bruc: Hi-ha
Lluna: Bub bub
```

El bucle no sap (ni li cal saber) quin tipus d'animal és cada element. Si demà s'afegeix una classe `Gallina`, el bucle funcionarà sense canviar-ne ni una línia. Aquest és el gran avantatge del polimorfisme: escriure codi general que funciona amb tipus que encara no existeixen.

### 4.2.1. `instanceof`: saber de quina classe és un objecte

Amb una variable de tipus `Animal`, només es poden cridar els mètodes que té `Animal`. Si un objecte concret té mètodes propis i els necessites, primer has de comprovar-ne la classe amb `instanceof`. Des de Java 16, la mateixa comprovació crea una variable del tipus concret:

```java
for (Animal a : granja) {
    if (a instanceof Ca c) {      // si a és un Ca, c és el mateix objecte vist com a Ca
        c.duAPassejar();
    }
}
```

Si necessites `instanceof` molt sovint, sol ser senyal que el disseny es pot millorar: normalment és millor afegir un mètode a la superclasse i sobreescriure'l.

!!! example "Exercici 4.3"
    Crea una classe `Notificacio` amb un text i un mètode `envia()` que torni una cadena. Crea les subclasses `Correu` (amb una adreça), `Sms` (amb un telèfon, i que retalli el text a 20 caràcters) i `Push`. Fes una funció `static` `enviaTotes(ArrayList<Notificacio> llista)` que les enviï totes.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaNotificacions {

            static void enviaTotes(ArrayList<Notificacio> llista) {
                for (Notificacio n : llista) {
                    System.out.println(n.envia());
                }
            }

            public static void main(String[] args) {
                ArrayList<Notificacio> llista = new ArrayList<>();
                llista.add(new Correu("Demà no hi ha classe de PTD", "familia@exemple.cat"));
                llista.add(new Sms("Recordatori: entrega de la pràctica divendres", "600000000"));
                llista.add(new Push("Nova nota publicada"));
                enviaTotes(llista);
            }
        }

        class Notificacio {
            protected String text;

            public Notificacio(String text) {
                this.text = text;
            }

            public String envia() {
                return "Notificació: " + text;
            }
        }

        class Correu extends Notificacio {
            private String adreca;

            public Correu(String text, String adreca) {
                super(text);
                this.adreca = adreca;
            }

            @Override
            public String envia() {
                return "Correu a " + adreca + ": " + text;
            }
        }

        class Sms extends Notificacio {
            private String telefon;

            public Sms(String text, String telefon) {
                super(text);
                this.telefon = telefon;
            }

            @Override
            public String envia() {
                String curt = text.length() > 20 ? text.substring(0, 20) + "..." : text;
                return "SMS a " + telefon + ": " + curt;
            }
        }

        class Push extends Notificacio {
            public Push(String text) {
                super(text);
            }

            @Override
            public String envia() {
                return "[Push] " + text;
            }
        }
        ```

        ```text
        Correu a familia@exemple.cat: Demà no hi ha classe de PTD
        SMS a 600000000: Recordatori: entrega...
        [Push] Nova nota publicada
        ```

!!! example "Exercici 4.4"
    Amb la classe `Persona` i les subclasses `Professor` i `Alumne`, crea una llista mixta. Recorre-la i, per a cada persona, mostra'n el nom; si és un professor, mostra també el departament, i si és un alumne, el grup. Fes servir `instanceof` amb variable.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaInstanceof {

            public static void main(String[] args) {
                ArrayList<Persona5> persones = new ArrayList<>();
                persones.add(new Professor5("Joana", "Tecnologia"));
                persones.add(new Alumne5("Marc", "1r Batx A"));
                persones.add(new Alumne5("Irene", "2n Batx B"));

                for (Persona5 p : persones) {
                    String info = p.getNom();
                    if (p instanceof Professor5 prof) {
                        info += " - departament de " + prof.getDepartament();
                    } else if (p instanceof Alumne5 alu) {
                        info += " - grup " + alu.getGrup();
                    }
                    System.out.println(info);
                }
            }
        }

        class Persona5 {
            protected String nom;
            public Persona5(String nom) { this.nom = nom; }
            public String getNom() { return nom; }
        }

        class Professor5 extends Persona5 {
            private String departament;
            public Professor5(String nom, String departament) {
                super(nom);
                this.departament = departament;
            }
            public String getDepartament() { return departament; }
        }

        class Alumne5 extends Persona5 {
            private String grup;
            public Alumne5(String nom, String grup) {
                super(nom);
                this.grup = grup;
            }
            public String getGrup() { return grup; }
        }
        ```

        ```text
        Joana - departament de Tecnologia
        Marc - grup 1r Batx A
        Irene - grup 2n Batx B
        ```

        Funciona, però és el cas que esmenta l'apartat 4.2.1: seria millor un mètode `info()` a `Persona5`, sobreescrit a cada subclasse. Ho faràs al repàs 4.6.

## 4.3. Abstracció: classes abstractes i interfícies

> **Vídeo:** [lliçó 65, «Abstracción»](https://youtu.be/JOAqpdM36wI?t=25550) · [lliçó 66, «Ejercicios: Abstracción»](https://youtu.be/JOAqpdM36wI?t=26892)

A l'exemple de la granja, la classe `Animal` tenia un mètode `so()` que tornava `"..."` perquè no hi havia res millor per posar-hi. En realitat, no té sentit crear un «animal» genèric: sempre serà un ca, un moix o un ase. L'**abstracció** consisteix a definir **què** han de saber fer els objectes, sense dir encara **com**.

### 4.3.1. Classes abstractes

Una **classe abstracta** (`abstract class`) no es pot instanciar (no se'n poden crear objectes amb `new`) i pot tenir **mètodes abstractes**: mètodes declarats sense cos, que totes les subclasses estan obligades a implementar.

```java
import java.util.ArrayList;

public class ProvaFigures {

    public static void main(String[] args) {
        ArrayList<Figura> figures = new ArrayList<>();
        figures.add(new Cercle(1));
        figures.add(new Rect(3, 4));
        figures.add(new Cercle(2.5));
        // Figura f = new Figura("x");   ERROR: Figura is abstract; cannot be instantiated

        double total = 0;
        for (Figura f : figures) {
            System.out.println(f);
            total += f.area();
        }
        System.out.printf("Àrea total: %.2f%n", total);
    }
}

abstract class Figura {
    protected String nom;

    public Figura(String nom) {
        this.nom = nom;
    }

    public abstract double area();          // sense cos: cada figura la calcula a la seva manera
    public abstract double perimetre();

    @Override
    public String toString() {              // mètode normal, que fa servir els abstractes
        return String.format("%s: àrea %.2f, perímetre %.2f", nom, area(), perimetre());
    }
}

class Cercle extends Figura {
    private double radi;

    public Cercle(double radi) {
        super("Cercle");
        this.radi = radi;
    }

    @Override
    public double area() { return Math.PI * radi * radi; }

    @Override
    public double perimetre() { return 2 * Math.PI * radi; }
}

class Rect extends Figura {
    private double base, altura;

    public Rect(double base, double altura) {
        super("Rectangle");
        this.base = base;
        this.altura = altura;
    }

    @Override
    public double area() { return base * altura; }

    @Override
    public double perimetre() { return 2 * (base + altura); }
}
```

```text
Cercle: àrea 3,14, perímetre 6,28
Rectangle: àrea 12,00, perímetre 14,00
Cercle: àrea 19,63, perímetre 15,71
Àrea total: 34,78
```

Fixa't en el `toString()` de `Figura`: és un mètode normal que crida `area()` i `perimetre()`, encara que a `Figura` no estiguin implementats. Quan s'executa, Java crida les versions de la subclasse real.

### 4.3.2. Interfícies

Una **interfície** (`interface`) és un contracte: una llista de mètodes que una classe es compromet a implementar. No té atributs (només constants) i, en principi, els seus mètodes no tenen cos. Una classe declara que compleix una interfície amb `implements`.

A diferència de l'herència, una classe pot implementar **diverses** interfícies. Això permet expressar capacitats que comparteixen classes que no tenen res més en comú:

```java
public class ProvaInterficies {

    public static void main(String[] args) {
        Anec anec = new Anec();
        Avio avio = new Avio();
        Peix peix = new Peix();

        Volador[] voladors = {anec, avio};
        for (Volador v : voladors) {
            v.vola();
        }
        Nedador[] nedadors = {anec, peix};
        for (Nedador n : nedadors) {
            n.neda();
        }
    }
}

interface Volador {
    void vola();
}

interface Nedador {
    void neda();
}

class Anec implements Volador, Nedador {
    public void vola() { System.out.println("L'ànec vola batent les ales"); }
    public void neda() { System.out.println("L'ànec neda a l'estany"); }
}

class Avio implements Volador {
    public void vola() { System.out.println("L'avió vola amb els motors"); }
}

class Peix implements Nedador {
    public void neda() { System.out.println("El peix neda movent la coa"); }
}
```

```text
L'ànec vola batent les ales
L'avió vola amb els motors
L'ànec neda a l'estany
El peix neda movent la coa
```

Els mètodes d'una interfície són sempre públics, i per això a les classes que la implementen s'han de declarar `public`.

### 4.3.3. Classe abstracta o interfície?

| | Classe abstracta | Interfície |
| --- | --- | --- |
| Relació | «És un» (un cercle *és una* figura) | «Sap fer» (un ànec *sap* volar) |
| Atributs | Sí | No (només constants) |
| Mètodes amb codi | Sí | Només els `default` i `static` |
| Constructor | Sí | No |
| Quantes per classe | Una (`extends`) | Diverses (`implements A, B`) |

Una mateixa classe pot fer les dues coses: `class Anec extends Animal implements Volador, Nedador`.

Ja has fet servir interfícies sense saber-ho: `List` és la interfície que implementa `ArrayList`, i `Comparable` és la que fa que `String` o `Integer` es puguin ordenar.

!!! example "Exercici 4.5"
    Crea una classe abstracta `Empleat` amb nom i el mètode abstracte `sou()`. Crea:

    - `EmpleatFix`, amb un sou anual que es reparteix en 14 pagues: `sou()` torna una paga.
    - `EmpleatHores`, amb un preu per hora i les hores fetes al mes: `sou()` torna el preu per les hores.

    Fes una llista d'empleats i calcula la despesa mensual total.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaEmpleats {

            public static void main(String[] args) {
                ArrayList<Empleat> plantilla = new ArrayList<>();
                plantilla.add(new EmpleatFix("Aina", 25200));
                plantilla.add(new EmpleatHores("Biel", 15, 80));
                plantilla.add(new EmpleatHores("Carla", 18.5, 120));

                double total = 0;
                for (Empleat e : plantilla) {
                    System.out.printf("%-6s %8.2f €%n", e.getNom(), e.sou());
                    total += e.sou();
                }
                System.out.printf("Total  %8.2f €%n", total);
            }
        }

        abstract class Empleat {
            protected String nom;

            public Empleat(String nom) {
                this.nom = nom;
            }

            public String getNom() {
                return nom;
            }

            public abstract double sou();
        }

        class EmpleatFix extends Empleat {
            private double souAnual;

            public EmpleatFix(String nom, double souAnual) {
                super(nom);
                this.souAnual = souAnual;
            }

            @Override
            public double sou() {
                return souAnual / 14;
            }
        }

        class EmpleatHores extends Empleat {
            private double preuHora;
            private int hores;

            public EmpleatHores(String nom, double preuHora, int hores) {
                super(nom);
                this.preuHora = preuHora;
                this.hores = hores;
            }

            @Override
            public double sou() {
                return preuHora * hores;
            }
        }
        ```

        ```text
        Aina    1800,00 €
        Biel    1200,00 €
        Carla   2220,00 €
        Total   5220,00 €
        ```

        Les xifres són d'exemple.

!!! example "Exercici 4.6"
    Crea una interfície `Encenible` amb els mètodes `encen()`, `apaga()` i `estaEnces()`. Implementa-la a les classes `Llum` i `Televisio` (la televisió, a més, té un canal, que torna a 1 cada vegada que s'encén). Fes un mètode `static` `apagaTot(Encenible[] aparells)` que apagui tots els aparells que estiguin encesos i compti quants n'ha apagat.

    ??? success "Solució"
        ```java
        public class ProvaEncenible {

            static int apagaTot(Encenible[] aparells) {
                int apagats = 0;
                for (Encenible a : aparells) {
                    if (a.estaEnces()) {
                        a.apaga();
                        apagats++;
                    }
                }
                return apagats;
            }

            public static void main(String[] args) {
                Llum cuina = new Llum();
                Llum menjador = new Llum();
                Televisio tv = new Televisio();
                cuina.encen();
                tv.encen();
                tv.canviaCanal(5);
                System.out.println(tv);
                Encenible[] casa = {cuina, menjador, tv};
                System.out.println("Apagats: " + apagaTot(casa));
                tv.encen();
                System.out.println(tv);
            }
        }

        interface Encenible {
            void encen();
            void apaga();
            boolean estaEnces();
        }

        class Llum implements Encenible {
            private boolean ences = false;

            public void encen() { ences = true; }
            public void apaga() { ences = false; }
            public boolean estaEnces() { return ences; }
        }

        class Televisio implements Encenible {
            private boolean encesa = false;
            private int canal = 1;

            public void encen() {
                encesa = true;
                canal = 1;
            }

            public void apaga() { encesa = false; }
            public boolean estaEnces() { return encesa; }

            public void canviaCanal(int c) {
                if (encesa && c > 0) canal = c;
            }

            @Override
            public String toString() {
                return "TV " + (encesa ? "encesa al canal " + canal : "apagada");
            }
        }
        ```

        ```text
        TV encesa al canal 5
        Apagats: 2
        TV encesa al canal 1
        ```

        `apagaTot` no sap res de llums ni de televisions: només que són `Encenible`. Funcionaria igual amb qualsevol classe nova que implementàs la interfície. (El mètode es diu `estaEnces` sense accent per prudència, com els noms de classe.)

## 4.4. Composició

> **Vídeo:** [lliçó 67, «Composición»](https://youtu.be/JOAqpdM36wI?t=26963)

La **composició** és quan un objecte està format per altres objectes: és una relació **«té un»**. Un cotxe *té un* motor; una comanda *té* línies de comanda; una classe *té* alumnes. Es fa simplement posant objectes com a atributs.

```java
import java.util.ArrayList;

public class ProvaComanda {

    public static void main(String[] args) {
        Comanda c = new Comanda("Bar del pati");
        c.afegeix(new Linia("Entrepà de formatge", 2.8, 2));
        c.afegeix(new Linia("Suc de taronja", 1.5, 2));
        c.afegeix(new Linia("Ensaïmada", 1.9, 1));
        c.imprimeix();
    }
}

class Linia {
    private final String producte;
    private final double preu;
    private final int unitats;

    public Linia(String producte, double preu, int unitats) {
        this.producte = producte;
        this.preu = preu;
        this.unitats = unitats;
    }

    public double total() {
        return preu * unitats;
    }

    @Override
    public String toString() {
        return String.format("%-22s %d x %5.2f = %6.2f", producte, unitats, preu, total());
    }
}

class Comanda {
    private final String client;
    private final ArrayList<Linia> linies = new ArrayList<>();   // una comanda TÉ línies

    public Comanda(String client) {
        this.client = client;
    }

    public void afegeix(Linia l) {
        linies.add(l);
    }

    public double total() {
        double t = 0;
        for (Linia l : linies) {
            t += l.total();
        }
        return t;
    }

    public void imprimeix() {
        System.out.println("Comanda de " + client);
        for (Linia l : linies) {
            System.out.println("  " + l);
        }
        System.out.printf("  %-34s %6.2f%n", "TOTAL", total());
    }
}
```

```text
Comanda de Bar del pati
  Entrepà de formatge    2 x  2,80 =   5,60
  Suc de taronja         2 x  1,50 =   3,00
  Ensaïmada              1 x  1,90 =   1,90
  TOTAL                               10,50
```

Als diagrames UML, la composició es dibuixa amb un **rombe ple** al costat de l'objecte que conté les parts; quan les parts poden existir pel seu compte (un alumne existeix encara que s'esborri el grup), es parla d'**agregació** i el rombe és buit:

```mermaid
classDiagram
    Comanda "1" *-- "1..*" Linia : conté
    Grup "1" o-- "0..*" Alumne : té
    class Comanda {
        -String client
        -ArrayList~Linia~ linies
        +afegeix(Linia l) void
        +total() double
    }
    class Linia {
        -String producte
        -double preu
        -int unitats
        +total() double
    }
```

Els números dels extrems indiquen quants objectes hi participen: una comanda té una o més línies (`1..*`); un grup té zero o més alumnes (`0..*`).

!!! tip "Composició abans que herència"
    Un error habitual és fer servir l'herència per reaprofitar codi quan la relació no és «és un». Per exemple, `class Cotxe extends Motor` és un mal disseny: un cotxe no és un motor, sinó que en té un. En cas de dubte, la composició sol ser la millor opció, perquè les classes queden menys lligades entre si.

!!! example "Exercici 4.7"
    Digues quina relació hi ha entre cada parella (herència o composició) i justifica-ho amb la frase «és un» o «té un»:

    1. `Ordinador` i `Processador`.
    2. `Portatil` i `Ordinador`.
    3. `Equip` (de futbol) i `Jugador`.
    4. `Porter` i `Jugador`.
    5. `Casa` i `Habitacio`.
    6. `Triangle` i `Figura`.

    ??? success "Solució"
        1. Composició: un ordinador *té un* processador.
        2. Herència: un portàtil *és un* ordinador.
        3. Composició (agregació): un equip *té* jugadors, que existeixen encara que l'equip desaparegui.
        4. Herència: un porter *és un* jugador.
        5. Composició: una casa *té* habitacions, que no existeixen sense la casa (rombe ple).
        6. Herència: un triangle *és una* figura.

!!! example "Exercici 4.8"
    Crea una classe `Motor` (potència en CV i un estat engegat/aturat, amb els mètodes `engega()` i `atura()`) i una classe `Moto` que **tengui** un motor i una matrícula. `Moto` ha de tenir els mètodes `arrenca()` i `para()`, que deleguen en el motor, i un `toString`.

    ??? success "Solució"
        ```java
        public class ProvaMoto {

            public static void main(String[] args) {
                Moto m = new Moto("1234 ABC", new Motor(15));
                System.out.println(m);
                m.arrenca();
                System.out.println(m);
                m.para();
                System.out.println(m);
            }
        }

        class Motor {
            private final int cv;
            private boolean engegat = false;

            public Motor(int cv) {
                this.cv = cv;
            }

            public void engega() { engegat = true; }
            public void atura() { engegat = false; }
            public boolean estaEngegat() { return engegat; }
            public int getCv() { return cv; }
        }

        class Moto {
            private final String matricula;
            private final Motor motor;

            public Moto(String matricula, Motor motor) {
                this.matricula = matricula;
                this.motor = motor;
            }

            public void arrenca() { motor.engega(); }
            public void para() { motor.atura(); }

            @Override
            public String toString() {
                return "Moto " + matricula + " (" + motor.getCv() + " CV), motor "
                        + (motor.estaEngegat() ? "en marxa" : "aturat");
            }
        }
        ```

        ```text
        Moto 1234 ABC (15 CV), motor aturat
        Moto 1234 ABC (15 CV), motor en marxa
        Moto 1234 ABC (15 CV), motor aturat
        ```

        La `Moto` no sap com s'engega un motor: li **delega** la feina. Si demà el motor és elèctric, només canvia la classe `Motor`.

## 4.5. Reptes

!!! example "Repte 4.1. El joc de rol"
    Programa els personatges d'un joc de rol per torns:

    ```mermaid
    classDiagram
        Personatge <|-- Guerrer
        Personatge <|-- Mag
        Personatge <|-- Arquer
        class Personatge {
            <<abstract>>
            #String nom
            #int vida
            #int atac
            +estaViu() boolean
            +rebDany(int punts) void
            +ataca(Personatge objectiu) String*
        }
        class Guerrer {
            -int armadura
            +rebDany(int punts) void
        }
        class Mag {
            -int mana
        }
        class Arquer {
            -int fletxes
        }
    ```

    - `rebDany` resta vida, sense baixar de 0. El `Guerrer` la sobreescriu: la seva armadura redueix el dany rebut (mínim 1 punt de dany).
    - `ataca` és abstracte i torna un text que descriu l'atac:
        - El `Guerrer` fa un dany igual al seu atac.
        - El `Mag` fa el doble del seu atac si li queden almenys 10 punts de mana (i en gasta 10); si no, la meitat.
        - L'`Arquer` fa el seu atac mentre tengui fletxes (en gasta una); sense fletxes, fa 1 punt de dany.
    - Al `main`, crea un equip de tres personatges i un monstre (un `Guerrer` amb molta vida) i fes que lluitin per torns fins que el monstre o tot l'equip quedin fora de combat. A cada torn, cada personatge viu de l'equip ataca el monstre, i el monstre ataca el primer personatge viu de l'equip.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class Combat {

            static Personatge primerViu(ArrayList<Personatge> equip) {
                for (Personatge p : equip) {
                    if (p.estaViu()) return p;
                }
                return null;
            }

            public static void main(String[] args) {
                ArrayList<Personatge> equip = new ArrayList<>();
                equip.add(new Guerrer("Arnau", 40, 8, 3));
                equip.add(new Mag("Elisenda", 25, 7, 30));
                equip.add(new Arquer("Rai", 30, 6, 2));
                Personatge monstre = new Guerrer("Drac", 80, 12, 2);

                int torn = 1;
                while (monstre.estaViu() && primerViu(equip) != null) {
                    System.out.println("--- Torn " + torn + " ---");
                    for (Personatge p : equip) {
                        if (p.estaViu() && monstre.estaViu()) {
                            System.out.println(p.ataca(monstre));
                        }
                    }
                    Personatge objectiu = primerViu(equip);
                    if (monstre.estaViu() && objectiu != null) {
                        System.out.println(monstre.ataca(objectiu));
                    }
                    torn++;
                }
                System.out.println(monstre.estaViu() ? "Ha guanyat el monstre" : "Ha guanyat l'equip");
            }
        }

        abstract class Personatge {
            protected String nom;
            protected int vida;
            protected int atac;

            public Personatge(String nom, int vida, int atac) {
                this.nom = nom;
                this.vida = vida;
                this.atac = atac;
            }

            public boolean estaViu() {
                return vida > 0;
            }

            public void rebDany(int punts) {
                vida = Math.max(0, vida - punts);
            }

            protected String resultat(Personatge objectiu, int dany, String com) {
                objectiu.rebDany(dany);
                return String.format("%s %s %s (-%d) -> %s té %d de vida", nom, com, objectiu.nom,
                        dany, objectiu.nom, objectiu.vida);
            }

            public abstract String ataca(Personatge objectiu);
        }

        class Guerrer extends Personatge {
            private int armadura;

            public Guerrer(String nom, int vida, int atac, int armadura) {
                super(nom, vida, atac);
                this.armadura = armadura;
            }

            @Override
            public void rebDany(int punts) {
                super.rebDany(Math.max(1, punts - armadura));
            }

            @Override
            public String ataca(Personatge objectiu) {
                return resultat(objectiu, atac, "colpeja");
            }
        }

        class Mag extends Personatge {
            private int mana;

            public Mag(String nom, int vida, int atac, int mana) {
                super(nom, vida, atac);
                this.mana = mana;
            }

            @Override
            public String ataca(Personatge objectiu) {
                if (mana >= 10) {
                    mana -= 10;
                    return resultat(objectiu, atac * 2, "llança una bolla de foc a");
                }
                return resultat(objectiu, atac / 2, "dona un cop de bastó a");
            }
        }

        class Arquer extends Personatge {
            private int fletxes;

            public Arquer(String nom, int vida, int atac, int fletxes) {
                super(nom, vida, atac);
                this.fletxes = fletxes;
            }

            @Override
            public String ataca(Personatge objectiu) {
                if (fletxes > 0) {
                    fletxes--;
                    return resultat(objectiu, atac, "dispara una fletxa a");
                }
                return resultat(objectiu, 1, "llança una pedra a");
            }
        }
        ```

        ```text
        --- Torn 1 ---
        Arnau colpeja Drac (-8) -> Drac té 74 de vida
        Elisenda llança una bolla de foc a Drac (-14) -> Drac té 62 de vida
        Rai dispara una fletxa a Drac (-6) -> Drac té 58 de vida
        Drac colpeja Arnau (-12) -> Arnau té 31 de vida
        --- Torn 2 ---
        Arnau colpeja Drac (-8) -> Drac té 52 de vida
        Elisenda llança una bolla de foc a Drac (-14) -> Drac té 40 de vida
        Rai dispara una fletxa a Drac (-6) -> Drac té 36 de vida
        Drac colpeja Arnau (-12) -> Arnau té 22 de vida
        --- Torn 3 ---
        Arnau colpeja Drac (-8) -> Drac té 30 de vida
        Elisenda llança una bolla de foc a Drac (-14) -> Drac té 18 de vida
        Rai llança una pedra a Drac (-1) -> Drac té 17 de vida
        Drac colpeja Arnau (-12) -> Arnau té 13 de vida
        --- Torn 4 ---
        Arnau colpeja Drac (-8) -> Drac té 11 de vida
        Elisenda dona un cop de bastó a Drac (-3) -> Drac té 10 de vida
        Rai llança una pedra a Drac (-1) -> Drac té 9 de vida
        Drac colpeja Arnau (-12) -> Arnau té 4 de vida
        --- Torn 5 ---
        Arnau colpeja Drac (-8) -> Drac té 3 de vida
        Elisenda dona un cop de bastó a Drac (-3) -> Drac té 2 de vida
        Rai llança una pedra a Drac (-1) -> Drac té 1 de vida
        Drac colpeja Arnau (-12) -> Arnau té 0 de vida
        --- Torn 6 ---
        Elisenda dona un cop de bastó a Drac (-3) -> Drac té 0 de vida
        Ha guanyat l'equip
        ```

        - El text de l'atac mostra el dany **abans** de l'armadura; la vida que queda ja té en compte l'armadura del guerrer. Per això el drac perd 6 punts quan l'Arnau en colpeja 8.
        - El mètode `resultat` és `protected`: és una eina comuna per a les subclasses, que no ha de fer servir ningú més.
        - El bucle del `main` no sap quin tipus de personatge ataca: és polimorfisme. Afegir una classe `Clergue` que curi l'equip no obligaria a tocar-lo.

!!! example "Repte 4.2. La botiga en línia"
    Dissenya i programa (fes primer el diagrama de classes) una botiga amb:

    - Una interfície `AmbIva` amb el mètode `tipusIva()`, que torna el percentatge (per exemple, 21 o 4).
    - Una classe abstracta `Producte` amb nom i preu sense IVA, que implementa `AmbIva` i té un mètode `preuFinal()` (preu amb IVA).
    - Les subclasses `Llibre` (IVA del 4 %) i `Electronica` (IVA del 21 %, i una garantia en anys).
    - Una classe `Carret` que **té** una llista de productes amb les seves quantitats (`LinkedHashMap<Producte, Integer>`), amb els mètodes `afegeix(Producte, int)`, `total()` i `tiquet()`.

    El tiquet ha de mostrar cada línia i, al final, la base imposable, l'IVA desglossat per tipus i el total.

    ??? success "Solució"
        ```mermaid
        classDiagram
            AmbIva <|.. Producte
            Producte <|-- Llibre
            Producte <|-- Electronica
            Carret o-- Producte
            class AmbIva {
                <<interface>>
                +tipusIva() int
            }
            class Producte {
                <<abstract>>
                #String nom
                #double preu
                +preuFinal() double
            }
            class Llibre {
                +tipusIva() int
            }
            class Electronica {
                -int garantia
                +tipusIva() int
            }
            class Carret {
                -LinkedHashMap~Producte, Integer~ linies
                +afegeix(Producte p, int q) void
                +total() double
                +tiquet() void
            }
        ```

        ```java
        import java.util.LinkedHashMap;
        import java.util.TreeMap;

        public class Botiga {

            public static void main(String[] args) {
                Carret c = new Carret();
                c.afegeix(new Llibre("Diccionari", 30), 1);
                c.afegeix(new Electronica("Auriculars", 25, 2), 2);
                c.afegeix(new Llibre("Novel·la", 15), 2);
                c.tiquet();
            }
        }

        interface AmbIva {
            int tipusIva();
        }

        abstract class Producte implements AmbIva {
            protected String nom;
            protected double preu;

            public Producte(String nom, double preu) {
                this.nom = nom;
                this.preu = preu;
            }

            public String getNom() { return nom; }
            public double getPreu() { return preu; }

            public double preuFinal() {
                return preu * (1 + tipusIva() / 100.0);
            }
        }

        class Llibre extends Producte {
            public Llibre(String nom, double preu) { super(nom, preu); }
            public int tipusIva() { return 4; }
        }

        class Electronica extends Producte {
            private int garantia;

            public Electronica(String nom, double preu, int garantia) {
                super(nom, preu);
                this.garantia = garantia;
            }

            public int tipusIva() { return 21; }

            @Override
            public String getNom() { return nom + " (" + garantia + " anys de garantia)"; }
        }

        class Carret {
            private final LinkedHashMap<Producte, Integer> linies = new LinkedHashMap<>();

            public void afegeix(Producte p, int quantitat) {
                linies.put(p, linies.getOrDefault(p, 0) + quantitat);
            }

            public double total() {
                double t = 0;
                for (Producte p : linies.keySet()) {
                    t += p.preuFinal() * linies.get(p);
                }
                return t;
            }

            public void tiquet() {
                double base = 0;
                TreeMap<Integer, Double> ivaPerTipus = new TreeMap<>();
                for (Producte p : linies.keySet()) {
                    int q = linies.get(p);
                    double importBase = p.getPreu() * q;
                    System.out.printf("%-38s %d x %6.2f = %7.2f%n", p.getNom(), q, p.preuFinal(), p.preuFinal() * q);
                    base += importBase;
                    int tipus = p.tipusIva();
                    ivaPerTipus.put(tipus, ivaPerTipus.getOrDefault(tipus, 0.0) + importBase * tipus / 100.0);
                }
                System.out.printf("%-50s %7.2f%n", "Base imposable", base);
                for (int tipus : ivaPerTipus.keySet()) {
                    System.out.printf("%-50s %7.2f%n", "IVA " + tipus + " %", ivaPerTipus.get(tipus));
                }
                System.out.printf("%-50s %7.2f%n", "TOTAL", total());
            }
        }
        ```

        ```text
        Diccionari                             1 x  31,20 =   31,20
        Auriculars (2 anys de garantia)        2 x  30,25 =   60,50
        Novel·la                               2 x  15,60 =   31,20
        Base imposable                                      110,00
        IVA 4 %                                               2,40
        IVA 21 %                                             10,50
        TOTAL                                               122,90
        ```

        - Al diagrama, la fletxa de línia discontínua i punta buida (`<|..`) indica que una classe implementa una interfície.
        - `Producte` implementa `AmbIva` però no defineix `tipusIva()`: com que és abstracta, pot deixar-lo per a les subclasses.
        - `preuFinal()` és a `Producte` i funciona per a tots els productes perquè crida `tipusIva()`, que cada subclasse implementa. És la mateixa idea que el `toString()` de `Figura`.
        - Els tipus d'IVA s'han triat per a l'exemple: abans de fer-los servir en un cas real, s'han de consultar els vigents.

## 4.6. Exercicis de repàs

!!! example "Repàs 4.1. Vocabulari"
    Explica amb una frase cada terme i posa'n un exemple: herència, sobreescriptura, polimorfisme, classe abstracta, interfície, composició.

    ??? success "Solució"
        - **Herència**: una classe obté els atributs i mètodes d'una altra i en pot afegir de nous (`Professor extends Persona`).
        - **Sobreescriptura**: una subclasse torna a escriure un mètode heretat amb els mateixos paràmetres (`so()` a `Ca`).
        - **Polimorfisme**: una mateixa crida executa codi diferent segons la classe real de l'objecte (`a.so()` en una llista d'`Animal`).
        - **Classe abstracta**: classe que no es pot instanciar i que pot obligar les subclasses a implementar mètodes (`Figura` amb `area()`).
        - **Interfície**: contracte de mètodes que una classe es compromet a implementar; se'n poden implementar diverses (`Volador`, `Nedador`).
        - **Composició**: un objecte conté altres objectes com a atributs (`Comanda` té `Linia`).

!!! example "Repàs 4.2. Troba els errors"
    Aquest codi té quatre errors de compilació. Troba'ls.

    ```text
    abstract class Forma {
        abstract double area();
    }

    class Quadrat extends Forma {
        private double costat;
        Quadrat(double costat) { costat = costat; }
    }

    class Cub extends Quadrat, Forma { }

    // al main:
    Forma f = new Forma();
    Quadrat q = new Quadrat();
    ```

    ??? success "Solució"
        1. `Quadrat` no implementa `area()`: una classe no abstracta ha d'implementar tots els mètodes abstractes que hereta.
        2. `class Cub extends Quadrat, Forma`: Java no permet heretar de dues classes.
        3. `new Forma()`: no es pot instanciar una classe abstracta.
        4. `new Quadrat()`: `Quadrat` només té el constructor amb un paràmetre.

        A més, `costat = costat;` compila però és un error de lògica: hauria de ser `this.costat = costat;`.

!!! example "Repàs 4.3. Què mostra?"
    Sense executar-lo, digues què mostra aquest programa.

    ```java
    public class QueMostraHerencia {

        public static void main(String[] args) {
            A x = new B();
            A y = new A();
            System.out.println(x.nom() + " " + y.nom());
            System.out.println(x.salutacio());
            System.out.println(x instanceof B);
            System.out.println(y instanceof B);
        }
    }

    class A {
        String nom() { return "A"; }
        String salutacio() { return "Hola des de " + nom(); }
    }

    class B extends A {
        @Override
        String nom() { return "B"; }
    }
    ```

    ??? success "Solució"
        ```text
        B A
        Hola des de B
        true
        false
        ```

        `x` és de tipus `A`, però l'objecte és un `B`: `x.nom()` executa la versió de `B`. El cas més interessant és `x.salutacio()`: el mètode és d'`A`, però la crida a `nom()` que hi ha dins també executa la versió de `B`, perquè l'objecte real és un `B`.

!!! example "Repàs 4.4. Constructors en cadena"
    Què mostra aquest programa? En quin ordre s'executen els constructors?

    ```java
    public class Constructors {

        public static void main(String[] args) {
            new Fill();
        }
    }

    class Avi {
        Avi() { System.out.println("Constructor d'Avi"); }
    }

    class Pare extends Avi {
        Pare() { System.out.println("Constructor de Pare"); }
    }

    class Fill extends Pare {
        Fill() { System.out.println("Constructor de Fill"); }
    }
    ```

    ??? success "Solució"
        ```text
        Constructor d'Avi
        Constructor de Pare
        Constructor de Fill
        ```

        Cada constructor crida primer el de la seva superclasse (amb un `super()` implícit), així que s'executen de dalt a baix de la jerarquia: primer es construeix la part d'`Avi`, després la de `Pare` i finalment la de `Fill`.

!!! example "Repàs 4.5. Instruments"
    Crea una interfície `Instrument` amb `toca()` (torna un `String`) i `afina()` (torna un `String` per defecte: «Afinant...»; fes-lo `default`). Implementa-la a `Guitarra`, `Piano` i `Bateria`; la `Bateria` sobreescriu `afina()` perquè no s'afina igual. Recorre un array d'instruments.

    ??? success "Solució"
        ```java
        public class ProvaInstruments {

            public static void main(String[] args) {
                Instrument[] banda = {new Guitarra(), new Piano(), new Bateria()};
                for (Instrument i : banda) {
                    System.out.println(i.afina() + " " + i.toca());
                }
            }
        }

        interface Instrument {
            String toca();

            default String afina() {
                return "Afinant...";
            }
        }

        class Guitarra implements Instrument {
            public String toca() { return "Rasgueig de guitarra"; }
        }

        class Piano implements Instrument {
            public String toca() { return "Acords de piano"; }
        }

        class Bateria implements Instrument {
            public String toca() { return "Ritme de bateria"; }

            @Override
            public String afina() { return "Tensant els parxes..."; }
        }
        ```

        ```text
        Afinant... Rasgueig de guitarra
        Afinant... Acords de piano
        Tensant els parxes... Ritme de bateria
        ```

        Un mètode `default` té cos dins la interfície: les classes que la implementen el reben fet, i el poden sobreescriure si volen.

!!! example "Repàs 4.6. Elimina l'`instanceof`"
    Refés l'exercici 4.4 sense `instanceof`: afegeix un mètode `info()` a `Persona5` i sobreescriu-lo a les subclasses.

    ??? success "Solució"
        ```java
        import java.util.ArrayList;

        public class ProvaInfo {

            public static void main(String[] args) {
                ArrayList<Persona6> persones = new ArrayList<>();
                persones.add(new Professor6("Joana", "Tecnologia"));
                persones.add(new Alumne6("Marc", "1r Batx A"));
                persones.add(new Alumne6("Irene", "2n Batx B"));
                for (Persona6 p : persones) {
                    System.out.println(p.info());
                }
            }
        }

        class Persona6 {
            protected String nom;
            public Persona6(String nom) { this.nom = nom; }
            public String info() { return nom; }
        }

        class Professor6 extends Persona6 {
            private String departament;
            public Professor6(String nom, String departament) {
                super(nom);
                this.departament = departament;
            }
            @Override
            public String info() { return super.info() + " - departament de " + departament; }
        }

        class Alumne6 extends Persona6 {
            private String grup;
            public Alumne6(String nom, String grup) {
                super(nom);
                this.grup = grup;
            }
            @Override
            public String info() { return super.info() + " - grup " + grup; }
        }
        ```

        ```text
        Joana - departament de Tecnologia
        Marc - grup 1r Batx A
        Irene - grup 2n Batx B
        ```

        El `main` ha quedat més curt i ja no s'ha de modificar si s'afegeix un nou tipus de persona.

!!! example "Repàs 4.7. Sobrecàrrega i sobreescriptura"
    Crea una classe `Impressora` amb tres mètodes `imprimeix` sobrecarregats (un `String`, un `int` i un `double` amb dos decimals) i una subclasse `ImpressoraColor` que sobreescrigui el de `String` perquè posi el text entre `[color]` i `[/color]`. Prova-ho tot des d'una variable de tipus `Impressora` que contengui una `ImpressoraColor`.

    ??? success "Solució"
        ```java
        public class ProvaImpressora {

            public static void main(String[] args) {
                Impressora imp = new ImpressoraColor();
                imp.imprimeix("Hola");
                imp.imprimeix(42);
                imp.imprimeix(3.14159);
            }
        }

        class Impressora {
            public void imprimeix(String s) { System.out.println(s); }
            public void imprimeix(int n) { System.out.println("Enter: " + n); }
            public void imprimeix(double d) { System.out.printf("Decimal: %.2f%n", d); }
        }

        class ImpressoraColor extends Impressora {
            @Override
            public void imprimeix(String s) { System.out.println("[color]" + s + "[/color]"); }
        }
        ```

        ```text
        [color]Hola[/color]
        Enter: 42
        Decimal: 3,14
        ```

        La **sobrecàrrega** es decideix en compilar, segons el tipus de l'argument (`String`, `int` o `double`). La **sobreescriptura** es decideix en executar, segons la classe real de l'objecte: per això el `String` surt amb color i els altres dos, que no s'han sobreescrit, surten com a la superclasse.

!!! example "Repàs 4.8. Electrodomèstics"
    Crea una classe abstracta `Electrodomestic` amb un nom, una potència en watts i el mètode abstracte `consumMensualKWh()`. Implementa `Rentadora` (rentades per setmana; cada rentada dura 1,5 hores) i `Frigorific` (funciona 24 hores al dia, però el motor només està en marxa un terç del temps). Calcula el consum mensual (30 dies) de cada aparell i el total.

    ??? success "Solució"
        ```java
        public class ProvaConsum {

            public static void main(String[] args) {
                Electrodomestic[] casa = {
                    new Rentadora("Rentadora", 2000, 4),
                    new Frigorific("Frigorífic", 150)
                };
                double total = 0;
                for (Electrodomestic e : casa) {
                    System.out.printf("%-12s %6.1f kWh/mes%n", e.getNom(), e.consumMensualKWh());
                    total += e.consumMensualKWh();
                }
                System.out.printf("%-12s %6.1f kWh/mes%n", "Total", total);
            }
        }

        abstract class Electrodomestic {
            protected String nom;
            protected double watts;

            public Electrodomestic(String nom, double watts) {
                this.nom = nom;
                this.watts = watts;
            }

            public String getNom() { return nom; }

            public abstract double consumMensualKWh();
        }

        class Rentadora extends Electrodomestic {
            private int rentadesSetmana;

            public Rentadora(String nom, double watts, int rentadesSetmana) {
                super(nom, watts);
                this.rentadesSetmana = rentadesSetmana;
            }

            @Override
            public double consumMensualKWh() {
                double horesMes = rentadesSetmana * 1.5 * 30 / 7.0;
                return watts * horesMes / 1000;
            }
        }

        class Frigorific extends Electrodomestic {
            public Frigorific(String nom, double watts) {
                super(nom, watts);
            }

            @Override
            public double consumMensualKWh() {
                return watts * 24 * 30 / 3.0 / 1000;
            }
        }
        ```

        ```text
        Rentadora      51,4 kWh/mes
        Frigorífic     36,0 kWh/mes
        Total          87,4 kWh/mes
        ```

        Les potències i els temps de funcionament són valors d'exemple. L'energia (kWh) és la potència (kW) per les hores de funcionament.

!!! example "Repàs 4.9. Diagrama d'una aplicació de música"
    Dibuixa el diagrama de classes d'una aplicació de música amb aquestes relacions. No cal escriure el codi.

    - Una `Playlist` té un nom i conté diverses `Canco`.
    - Una `Canco` té un títol, una durada i un `Artista`.
    - Hi ha dos tipus d'`Usuari`: `UsuariGratuit` (amb anuncis) i `UsuariPremium` (amb descàrregues). Tots dos tenen nom i correu, i tenen playlists.
    - Tant `Canco` com `Playlist` implementen una interfície `Reproduible` amb el mètode `reprodueix()`.

    ??? success "Solució"
        ```mermaid
        classDiagram
            Usuari <|-- UsuariGratuit
            Usuari <|-- UsuariPremium
            Usuari "1" o-- "0..*" Playlist
            Playlist "1" o-- "0..*" Canco
            Canco "0..*" --> "1" Artista
            Reproduible <|.. Canco
            Reproduible <|.. Playlist
            class Reproduible {
                <<interface>>
                +reprodueix() void
            }
            class Usuari {
                <<abstract>>
                #String nom
                #String correu
            }
            class UsuariGratuit {
                +mostraAnunci() void
            }
            class UsuariPremium {
                +descarrega(Canco c) void
            }
            class Playlist {
                -String nom
                -ArrayList~Canco~ cancons
                +reprodueix() void
            }
            class Canco {
                -String titol
                -int segons
                -Artista artista
                +reprodueix() void
            }
            class Artista {
                -String nom
            }
        ```

        Hi ha decisions discutibles, i això és bo: per exemple, una cançó pot ser a diverses playlists, per això és agregació (rombe buit) i no composició. `Usuari` és abstracta perquè tot usuari és o gratuït o prèmium.

!!! example "Repàs 4.10. Explica-ho"
    Respon breument:

    1. Per a què serveix `super` en un constructor? I en un mètode?
    2. Per què és útil el polimorfisme? Posa'n un exemple.
    3. Quan faries servir una classe abstracta i quan una interfície?
    4. Per què es diu que convé preferir la composició a l'herència?
    5. Quina diferència hi ha entre `protected` i `private`?

    ??? success "Solució"
        1. En un constructor, `super(...)` crida el constructor de la superclasse per inicialitzar la part heretada. En un mètode, `super.metode()` crida la versió de la superclasse d'un mètode que s'ha sobreescrit.
        2. Perquè permet escriure codi que funciona amb tots els objectes d'una jerarquia sense saber de quina classe concreta són, i que continua funcionant quan se n'afegeixen de nous. Per exemple, un bucle que calcula l'àrea total d'una llista de `Figura`.
        3. Una classe abstracta, quan les classes comparteixen una identitat («és un») i també atributs o codi comú. Una interfície, quan es vol expressar una capacitat («sap fer») que poden tenir classes sense relació entre elles, o quan una classe n'ha de complir diverses.
        4. Perquè l'herència lliga molt les classes (un canvi a la superclasse afecta totes les subclasses) i només s'hi pot heretar d'una. La composició és més flexible: les peces es poden canviar o combinar.
        5. Un membre `private` només és accessible dins la seva classe. Un membre `protected` també és accessible des de les subclasses (i des de les classes del mateix paquet).

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI) de Brais Moure (MoureDev), lliçons 61 a 67, i del seu repositori de codi [mouredev/hello-java](https://github.com/mouredev/hello-java) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi; els exemples, les explicacions i els exercicis són propis i en català. Els diagrames de classes UML i l'apartat sobre composició i agregació als diagrames són propis. Totes les solucions s'han compilat i executat amb OpenJDK 21 i configuració regional catalana.
