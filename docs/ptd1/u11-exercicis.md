# Unitat 11. Banc d'exercicis de classes i objectes

Aquest banc completa els exercicis de la [unitat 11](u11-classes.md) amb 26 exercicis més, ordenats per apartats i per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Reconèixer classes, objectes, atributs i mètodes, o crear una classe petita. |
| ★★ | Mitjà | Escriure mètodes que comprovin condicions, treballar amb llistes d'objectes o fer servir l'herència. |
| ★★★ | Repte | Fer que diversos objectes col·laborin per resoldre un problema complet. |

Els exercicis de l'apartat B11.1 es fan **sense ordinador**. A tots els altres, les dades de prova ja són al programa, sense `input()`, perquè puguis provar les classes moltes vegades de pressa. Les solucions s'han executat amb Python 3.13.

<figure markdown="span">
  ![La classe Bateria és el motlle: defineix l'atribut percentatge i els mètodes carrega, consumeix i esta_buida. Amb el motlle es creen dos objectes independents: mobil, amb un percentatge de 80, i rellotge, amb un percentatge de 15.](img/u11-classe-objectes.svg){ width="720" }
  <figcaption>La classe de l'exercici B11.12 i dos objectes creats amb ella.</figcaption>
</figure>

!!! tip "Com treure'n profit"
    Abans d'escriure una classe, respon: **quines dades** ha de recordar cada objecte (seran els atributs, a `__init__`) i **què ha de saber fer** (seran els mètodes). Després crea dos o tres objectes de prova i crida'n els mètodes amb valors normals i amb valors límit.

## B11.1. Llegeix i preveu (sense ordinador)

!!! example "B11.1 ★ Classe, objecte, atribut o mètode?"
    Una aplicació de lloguer de bicicletes de Palma té una classe `Bicicleta`. Classifica cada element en classe, objecte, atribut o mètode.

    1. `Bicicleta`
    2. La bicicleta número 27, que és a l'estació de la plaça d'Espanya.
    3. El nivell de bateria d'una bicicleta.
    4. Llogar una bicicleta.
    5. L'estació on és aparcada.
    6. Tornar-la a una estació.
    7. La bicicleta número 103.

    ??? success "Solució"
        Classe: 1. Objectes: 2 i 7. Atributs (dades de cada bicicleta): 3 i 5. Mètodes (accions): 4 i 6.

        Una pista: els atributs solen ser **noms** (la bateria, l'estació) i els mètodes, **verbs** (llogar, tornar).

!!! example "B11.2 ★ Encén i apaga"
    Què mostra aquest programa?

    ```python
    class Llum:
        def __init__(self, lloc):
            self.lloc = lloc
            self.encesa = False

        def commuta(self):
            self.encesa = not self.encesa


    cuina = Llum("cuina")
    menjador = Llum("menjador")
    cuina.commuta()
    menjador.commuta()
    cuina.commuta()
    print(cuina.lloc, cuina.encesa)
    print(menjador.lloc, menjador.encesa)
    ```

    ??? success "Solució"
        ```text
        cuina False
        menjador True
        ```

        La llum de la cuina s'ha commutat dues vegades (encesa i apagada) i la del menjador, una. Cada objecte té el seu atribut `encesa`.

!!! example "B11.3 ★★ Dos noms, un sol objecte"
    Què mostra cada programa? Per què són diferents?

    === "Programa 1"

        ```python
        class Caixa:
            def __init__(self, valor):
                self.valor = valor


        a = Caixa(1)
        b = a
        b.valor = 5
        print(a.valor, b.valor)
        ```

    === "Programa 2"

        ```python
        class Caixa:
            def __init__(self, valor):
                self.valor = valor


        a = Caixa(1)
        b = Caixa(1)
        b.valor = 5
        print(a.valor, b.valor)
        ```

    ??? success "Solució"
        El programa 1 mostra `5 5` i el 2, `1 5`.

        `b = a` **no copia** l'objecte: fa que `b` sigui un altre nom per al mateix objecte, com dos noms per a la mateixa persona. En canviar `b.valor` també canvia `a.valor`. Al programa 2 hi ha dos objectes diferents, creats amb dues crides a `Caixa(1)`. Amb les llistes passa el mateix (`b = a` no en fa una còpia).

!!! example "B11.4 ★★ El mètode que en crida un altre"
    Què mostra aquest programa?

    ```python
    class Rectangle:
        def __init__(self, base, altura):
            self.base = base
            self.altura = altura

        def area(self):
            return self.base * self.altura

        def es_mes_gran_que(self, altre):
            return self.area() > altre.area()


    r1 = Rectangle(4, 3)
    r2 = Rectangle(2, 7)
    print(r1.area(), r2.area())
    print(r1.es_mes_gran_que(r2))
    r2.altura = 5
    print(r1.es_mes_gran_que(r2))
    ```

    ??? success "Solució"
        ```text
        12 14
        False
        True
        ```

        `es_mes_gran_que` rep **un altre objecte** i en crida el mètode `area()`. Com que l'àrea es calcula cada vegada que es crida, en canviar l'altura de `r2` (ara 2 × 5 = 10) el resultat canvia.

!!! example "B11.5 ★★ `__str__` que no retorna"
    Què passa en executar aquest programa? Corregeix-lo.

    ```python
    class Jugador:
        def __init__(self, nom, punts):
            self.nom = nom
            self.punts = punts

        def __str__(self):
            print(f"{self.nom}: {self.punts} punts")


    j = Jugador("Aina", 120)
    print(j)
    ```

    ??? success "Solució"
        Primer mostra `Aina: 120 punts` (el `print` de dins `__str__`) i després s'atura amb:

        ```text
        TypeError: __str__ returned non-string (type NoneType)
        ```

        `__str__` ha de **retornar** el text; si no hi ha `return`, retorna `None`.

        ```python
        class Jugador:
            def __init__(self, nom, punts):
                self.nom = nom
                self.punts = punts

            def __str__(self):
                return f"{self.nom}: {self.punts} punts"


        j = Jugador("Aina", 120)
        print(j)    # Aina: 120 punts
        ```

!!! example "B11.6 ★★★ Un atribut de la classe"
    Aquest programa fa servir un atribut que no és de cada objecte, sinó **de la classe**. Què mostra?

    ```python
    class Alumne:
        total = 0

        def __init__(self, nom):
            self.nom = nom
            Alumne.total += 1
            self.numero = Alumne.total


    a = Alumne("Aina")
    b = Alumne("Biel")
    c = Alumne("Carla")
    print(a.numero, b.numero, c.numero)
    print(Alumne.total)
    ```

    ??? success "Solució"
        ```text
        1 2 3
        3
        ```

        `total` és **un sol valor compartit** per tota la classe (s'hi accedeix amb `Alumne.total`), i compta quants objectes s'han creat. `numero` és de cada objecte i guarda el valor que tenia `total` quan es va crear. És el mateix que fan les constants `MINIM` i `MAXIM` del termòstat del repàs 11.5.

## B11.2. Caça d'errors

!!! example "B11.7 ★ L'atribut que no es guarda"
    Aquest programa s'atura amb `AttributeError: 'Gat' object has no attribute 'nom'`. Per què, si `__init__` rep el nom?

    ```python
    class Gat:
        def __init__(self, nom):
            nom = nom


    g = Gat("Mixa")
    print(g.nom)
    ```

    ??? success "Solució"
        `nom = nom` només assigna el paràmetre a ell mateix, dins el mètode; quan `__init__` acaba, es perd. Per guardar-lo **dins l'objecte** cal `self`:

        ```python
        class Gat:
            def __init__(self, nom):
                self.nom = nom


        g = Gat("Mixa")
        print(g.nom)    # Mixa
        ```

!!! example "B11.8 ★★ Arguments que falten"
    Cada una d'aquestes tres línies dona un `TypeError`. Explica el missatge i corregeix-la.

    ```python
    class Punt:
        def __init__(self, x, y):
            self.x = x
            self.y = y

        def mou(self, dx, dy):
            self.x += dx
            self.y += dy
    ```

    1. `p = Punt(3)` → `TypeError: Punt.__init__() missing 1 required positional argument: 'y'`
    2. `p.mou(1)` → `TypeError: Punt.mou() missing 1 required positional argument: 'dy'`
    3. `p.mou(self, 1, 2)` → `NameError: name 'self' is not defined`

    ??? success "Solució"
        1. `__init__` necessita `x` i `y`: `p = Punt(3, 0)`.
        2. `mou` necessita els dos desplaçaments: `p.mou(1, 0)`.
        3. `self` **no s'escriu** en cridar un mètode: Python hi posa l'objecte automàticament. → `p.mou(1, 2)`. (Aquesta dona `NameError`, no `TypeError`: `self` no existeix fora dels mètodes.)

        Fixa't que el missatge no compta `self`: `mou` té tres paràmetres, però en falta un dels dos que s'han d'escriure.

!!! example "B11.9 ★★ `__int__` no és `__init__`"
    Aquest programa s'atura amb `TypeError: Punt() takes no arguments`. Però `__init__` en rep dos! Troba l'error.

    ```python
    class Punt:
        def __int__(self, x, y):
            self.x = x
            self.y = y


    p = Punt(1, 2)
    ```

    ??? success "Solució"
        El mètode es diu `__int__` en lloc de `__init__`. Python no el reconeix com a constructor, i per això creu que la classe no rep cap argument. Un error d'una lletra que dona un missatge desconcertant: quan un missatge no té sentit, revisa els noms lletra per lletra.

## B11.3. Crea les teves classes

!!! example "B11.10 ★ Un punt al pla"
    Crea una classe `Punt` amb els atributs `x` i `y` i un mètode `distancia_origen()` que retorni la distància al punt (0, 0) amb el teorema de Pitàgores. Prova-la amb el punt (3, 4).

    ??? success "Solució"
        ```python
        import math


        class Punt:
            def __init__(self, x, y):
                self.x = x
                self.y = y

            def distancia_origen(self):
                return math.sqrt(self.x ** 2 + self.y ** 2)


        p = Punt(3, 4)
        print(p.distancia_origen())    # 5.0
        ```

!!! example "B11.11 ★ Un producte amb IVA"
    Crea una classe `Producte` amb `nom` i `preu` (sense IVA). Afegeix-hi `preu_amb_iva()`, que retorni el preu amb un 21 % d'IVA, i `__str__`, que retorni per exemple `Auriculars: 24.20 € (IVA inclòs)`.

    ??? success "Solució"
        ```python
        class Producte:
            IVA = 0.21

            def __init__(self, nom, preu):
                self.nom = nom
                self.preu = preu

            def preu_amb_iva(self):
                return self.preu * (1 + Producte.IVA)

            def __str__(self):
                return f"{self.nom}: {self.preu_amb_iva():.2f} € (IVA inclòs)"


        p = Producte("Auriculars", 20)
        print(p)    # Auriculars: 24.20 € (IVA inclòs)
        ```

        L'IVA és una constant de la classe: és igual per a tots els productes. El 21 % és el tipus general a Espanya; alguns productes en tenen un de reduït, i llavors caldria un atribut per a cada producte.

!!! example "B11.12 ★★ Una bateria"
    Crea una classe `Bateria` amb l'atribut `percentatge` (de 0 a 100). Afegeix-hi:

    - `carrega(minuts)`: puja un 2 % per minut, sense passar mai de 100.
    - `consumeix(punts)`: baixa el percentatge, sense baixar mai de 0.
    - `esta_buida()`: retorna `True` si el percentatge és 0.

    Prova-la amb una bateria al 80 % que es carrega 15 minuts, i amb una al 15 % que consumeix 20 punts.

    ??? success "Solució"
        ```python
        class Bateria:
            PER_MINUT = 2    # % que es carrega cada minut

            def __init__(self, percentatge):
                self.percentatge = percentatge

            def carrega(self, minuts):
                self.percentatge = min(100, self.percentatge + minuts * Bateria.PER_MINUT)

            def consumeix(self, punts):
                self.percentatge = max(0, self.percentatge - punts)

            def esta_buida(self):
                return self.percentatge == 0


        mobil = Bateria(80)
        rellotge = Bateria(15)

        mobil.carrega(15)
        rellotge.consumeix(20)
        print(mobil.percentatge, rellotge.percentatge)    # 100 0
        print(rellotge.esta_buida())                      # True
        ```

        `min(100, …)` i `max(0, …)` mantenen el valor dins els límits sense haver d'escriure cap `if`. La velocitat de càrrega és inventada: les bateries reals no es carreguen al mateix ritme de principi a fi.

!!! example "B11.13 ★★ Un semàfor"
    Crea una classe `Semafor` que comenci en verd. El mètode `canvia()` el fa passar de verd a groc, de groc a vermell i de vermell a verd. Afegeix `__str__`. Prova'l canviant-lo cinc vegades.

    ??? success "Solució"
        ```python
        class Semafor:
            COLORS = ["verd", "groc", "vermell"]

            def __init__(self):
                self.posicio = 0

            def canvia(self):
                self.posicio = (self.posicio + 1) % len(Semafor.COLORS)

            def __str__(self):
                return f"Semàfor en {Semafor.COLORS[self.posicio]}"


        s = Semafor()
        print(s)
        for i in range(5):
            s.canvia()
            print(s)
        ```

        ```text title="Sortida"
        Semàfor en verd
        Semàfor en groc
        Semàfor en vermell
        Semàfor en verd
        Semàfor en groc
        Semàfor en vermell
        ```

        L'operador `%` fa que, després del darrer color, es torni a la posició 0. Si s'hi vol afegir un color (per exemple, el groc intermitent), només s'ha de canviar la llista.

!!! example "B11.14 ★★ Un cronòmetre"
    Crea una classe `Cronometre` que guardi els segons. Afegeix-hi `afegeix(segons)`, `reinicia()` i `__str__`, que mostri el temps amb el format `mm:ss` (per exemple, `02:05`). Prova-ho afegint 65 segons i després 60 més.

    ??? success "Solució"
        ```python
        class Cronometre:
            def __init__(self):
                self.segons = 0

            def afegeix(self, segons):
                self.segons += segons

            def reinicia(self):
                self.segons = 0

            def __str__(self):
                minuts = self.segons // 60
                segons = self.segons % 60
                return f"{minuts:02d}:{segons:02d}"


        c = Cronometre()
        c.afegeix(65)
        print(c)          # 01:05
        c.afegeix(60)
        print(c)          # 02:05
        c.reinicia()
        print(c)          # 00:00
        ```

        Es guarda **un sol** atribut (els segons totals) i els minuts es calculen quan es mostren. Així no hi ha mai dos atributs que puguin dir coses contradictòries.

!!! example "B11.15 ★★★ Fraccions"
    Crea una classe `Fraccio` amb numerador i denominador. En crear-la, s'ha de simplificar (fes servir `math.gcd`, el màxim comú divisor). Afegeix-hi `suma(altra)`, que **retorni una fracció nova** sense modificar les dues que se sumen, i `__str__`, que mostri `3/4`. Comprova que 1/2 + 1/4 = 3/4 i que 2/4 es guarda com 1/2.

    ??? success "Solució"
        ```python
        import math


        class Fraccio:
            def __init__(self, numerador, denominador):
                divisor = math.gcd(numerador, denominador)
                self.numerador = numerador // divisor
                self.denominador = denominador // divisor

            def suma(self, altra):
                num = self.numerador * altra.denominador + altra.numerador * self.denominador
                den = self.denominador * altra.denominador
                return Fraccio(num, den)

            def __str__(self):
                return f"{self.numerador}/{self.denominador}"


        a = Fraccio(1, 2)
        b = Fraccio(1, 4)
        print(a.suma(b))          # 3/4
        print(Fraccio(2, 4))      # 1/2
        print(a, b)               # 1/2 1/4: no han canviat
        ```

        `suma` crea un objecte nou de la mateixa classe, i aquest ja se simplifica tot sol en crear-se (6/8 → 3/4). Falta controlar el denominador 0 i els signes negatius: es pot fer com a ampliació.

!!! example "B11.16 ★★★ Un jugador amb vides"
    Crea una classe `Jugador` per a un joc: té un nom, 3 vides i 0 punts en començar. Afegeix-hi:

    - `guanya(punts)`: suma punts; cada vegada que el total passa un múltiple de 100, guanya una vida extra (com a màxim 5 vides).
    - `perd_vida()`: resta una vida, si en té.
    - `ha_perdut()`: `True` si no li queden vides.
    - `__str__`.

    Prova'l amb: guanya 60, guanya 50, perd una vida, guanya 100, perd 5 vides.

    ??? success "Solució"
        ```python
        class Jugador:
            VIDES_INICIALS = 3
            VIDES_MAXIMES = 5
            PUNTS_PER_VIDA = 100

            def __init__(self, nom):
                self.nom = nom
                self.vides = Jugador.VIDES_INICIALS
                self.punts = 0

            def guanya(self, punts):
                abans = self.punts // Jugador.PUNTS_PER_VIDA
                self.punts += punts
                despres = self.punts // Jugador.PUNTS_PER_VIDA
                vides_extra = despres - abans
                self.vides = min(Jugador.VIDES_MAXIMES, self.vides + vides_extra)

            def perd_vida(self):
                if self.vides > 0:
                    self.vides -= 1

            def ha_perdut(self):
                return self.vides == 0

            def __str__(self):
                return f"{self.nom}: {self.punts} punts, {self.vides} vides"


        j = Jugador("Aina")
        j.guanya(60)
        print(j)                # Aina: 60 punts, 3 vides
        j.guanya(50)
        print(j)                # Aina: 110 punts, 4 vides
        j.perd_vida()
        j.guanya(100)
        print(j)                # Aina: 210 punts, 4 vides
        for i in range(5):
            j.perd_vida()
        print(j, j.ha_perdut()) # Aina: 210 punts, 0 vides True
        ```

        Per saber si s'ha passat un múltiple de 100, es compara la «centena» abans i després de sumar (`// 100`). Així també funciona si d'un sol cop es guanyen 250 punts (dues vides).

## B11.4. Llistes d'objectes

!!! example "B11.17 ★ El més car de la llista"
    Fes servir la classe `Producte` de B11.11 sense el mètode `__str__`. Crea una llista amb quatre productes, mostra el total sense IVA i el nom del més car.

    ??? success "Solució"
        ```python
        class Producte:
            def __init__(self, nom, preu):
                self.nom = nom
                self.preu = preu


        cistella = [
            Producte("Llibreta", 2.5),
            Producte("Bolígrafs", 3.2),
            Producte("Calculadora", 18.9),
            Producte("Carpeta", 4.0),
        ]

        total = 0
        mes_car = cistella[0]
        for p in cistella:
            total += p.preu
            if p.preu > mes_car.preu:
                mes_car = p

        print(f"Total: {total:.2f} €")       # Total: 28.60 €
        print("El més car:", mes_car.nom)    # El més car: Calculadora
        ```

        `mes_car` guarda l'**objecte** sencer, no només el preu: així després en podem mostrar el nom. Els preus són inventats.

!!! example "B11.18 ★★ Qui ha aprovat?"
    Crea una classe `Alumne` amb un nom i una llista de notes, i un mètode `mitjana()`. A partir de la llista de sota, fes una **llista nova** amb els alumnes que tenen una mitjana de 5 o més i mostra'n els noms i quants n'hi ha.

    ```python
    grup = [Alumne("Aina", [6, 7, 8]), Alumne("Biel", [4, 3, 6]),
            Alumne("Carla", [5, 5, 4]), Alumne("Dani", [9, 8, 10])]
    ```

    ??? success "Solució"
        ```python
        class Alumne:
            def __init__(self, nom, notes):
                self.nom = nom
                self.notes = notes

            def mitjana(self):
                return sum(self.notes) / len(self.notes)


        grup = [Alumne("Aina", [6, 7, 8]), Alumne("Biel", [4, 3, 6]),
                Alumne("Carla", [5, 5, 4]), Alumne("Dani", [9, 8, 10])]

        aprovats = []
        for alumne in grup:
            if alumne.mitjana() >= 5:
                aprovats.append(alumne)

        for alumne in aprovats:
            print(f"{alumne.nom}: {alumne.mitjana():.2f}")
        print("Aprovats:", len(aprovats))
        ```

        ```text title="Sortida"
        Aina: 7.00
        Dani: 9.00
        Aprovats: 2
        ```

        La Carla té una mitjana de 4.67 i no hi surt. Els noms i les notes són inventats.

!!! example "B11.19 ★★ Una agenda"
    Crea una classe `Contacte` (nom i telèfon) i una classe `Agenda` amb una llista de contactes i els mètodes `afegeix(contacte)` i `cerca(nom)`, que retorni el contacte o `None` si no hi és. La cerca no ha de distingir majúscules de minúscules.

    ??? success "Solució"
        ```python
        class Contacte:
            def __init__(self, nom, telefon):
                self.nom = nom
                self.telefon = telefon


        class Agenda:
            def __init__(self):
                self.contactes = []

            def afegeix(self, contacte):
                self.contactes.append(contacte)

            def cerca(self, nom):
                for c in self.contactes:
                    if c.nom.lower() == nom.lower():
                        return c
                return None


        agenda = Agenda()
        agenda.afegeix(Contacte("Aina", "600 000 001"))
        agenda.afegeix(Contacte("Biel", "600 000 002"))

        trobat = agenda.cerca("BIEL")
        if trobat is not None:
            print(trobat.nom, trobat.telefon)    # Biel 600 000 002
        print(agenda.cerca("Carla"))             # None
        ```

        El `return None` va **fora** del bucle: si anàs dins, la cerca s'aturaria al primer contacte que no coincideix. Els telèfons són inventats.

!!! example "B11.20 ★★★ El magatzem de la cantina"
    Crea una classe `Article` (nom, preu i estoc) i una classe `Magatzem` amb:

    - `afegeix(nom, preu, quantitat)`: si l'article ja existeix, només n'hi suma la quantitat a l'estoc; si no, el crea.
    - `ven(nom, quantitat)`: si hi ha prou estoc, el resta i retorna l'import; si no n'hi ha prou o l'article no existeix, retorna 0 i no canvia res.
    - `informe()`: mostra una taula alineada amb cada article, l'estoc i el preu.

    ??? success "Solució"
        ```python
        class Article:
            def __init__(self, nom, preu, estoc):
                self.nom = nom
                self.preu = preu
                self.estoc = estoc


        class Magatzem:
            def __init__(self):
                self.articles = []

            def cerca(self, nom):
                for a in self.articles:
                    if a.nom == nom:
                        return a
                return None

            def afegeix(self, nom, preu, quantitat):
                article = self.cerca(nom)
                if article is None:
                    self.articles.append(Article(nom, preu, quantitat))
                else:
                    article.estoc += quantitat

            def ven(self, nom, quantitat):
                article = self.cerca(nom)
                if article is None or article.estoc < quantitat:
                    return 0
                article.estoc -= quantitat
                return article.preu * quantitat

            def informe(self):
                print(f"{'Article':<12}{'Estoc':>6}{'Preu':>8}")
                for a in self.articles:
                    print(f"{a.nom:<12}{a.estoc:>6}{a.preu:>7.2f}€")


        cantina = Magatzem()
        cantina.afegeix("Entrepà", 3.5, 20)
        cantina.afegeix("Aigua", 1.0, 30)
        cantina.afegeix("Entrepà", 3.5, 10)

        caixa = 0
        caixa += cantina.ven("Entrepà", 4)
        caixa += cantina.ven("Aigua", 40)     # no n'hi ha prou: 0
        caixa += cantina.ven("Suc", 1)        # no existeix: 0
        caixa += cantina.ven("Aigua", 5)

        cantina.informe()
        print(f"Caixa: {caixa:.2f} €")
        ```

        ```text title="Sortida"
        Article      Estoc    Preu
        Entrepà         26   3.50€
        Aigua           25   1.00€
        Caixa: 19.00 €
        ```

        El mètode auxiliar `cerca` el fan servir `afegeix` i `ven`: s'escriu una sola vegada. Les vendes que no es poden fer retornen 0 i no toquen l'estoc. Els preus són inventats.

## B11.5. Herència

!!! example "B11.21 ★ Què hereta la filla?"
    Què mostra aquest programa? Quins atributs i mètodes té un objecte `Moto`?

    ```python
    class Vehicle:
        def __init__(self, matricula):
            self.matricula = matricula
            self.km = 0

        def circula(self, km):
            self.km += km


    class Moto(Vehicle):
        def aixeca_roda(self):
            return "Uiiii!"


    m = Moto("1234-ABC")
    m.circula(50)
    m.circula(30)
    print(m.matricula, m.km, m.aixeca_roda())
    ```

    ??? success "Solució"
        Mostra `1234-ABC 80 Uiiii!`.

        `Moto` no té `__init__` propi, i per això fa servir el de `Vehicle`: té els atributs `matricula` i `km` i el mètode `circula`, heretats, i a més el seu mètode `aixeca_roda`. Un objecte `Vehicle`, en canvi, no té `aixeca_roda`.

!!! example "B11.22 ★★ Cada animal fa el seu so"
    Crea una classe `Animal` amb un nom i un mètode `so()` que retorni `"..."`. Crea les filles `Gos` i `Gat`, que substitueixin `so()`. Fes una llista amb animals de les tres classes i, amb un sol bucle, mostra què diu cadascun.

    ??? success "Solució"
        ```python
        class Animal:
            def __init__(self, nom):
                self.nom = nom

            def so(self):
                return "..."


        class Gos(Animal):
            def so(self):
                return "Bup!"


        class Gat(Animal):
            def so(self):
                return "Mèu!"


        animals = [Gos("Rufus"), Gat("Mixa"), Animal("Tortuga")]
        for a in animals:
            print(f"{a.nom}: {a.so()}")
        ```

        ```text title="Sortida"
        Rufus: Bup!
        Mixa: Mèu!
        Tortuga: ...
        ```

        El bucle crida `a.so()` sense saber de quina classe és cada animal, i cada objecte respon a la seva manera. Aquesta idea s'anomena **polimorfisme**, i la treballaràs a PTD II amb Java.

!!! example "B11.23 ★★ Treballadors i becaris"
    Crea una classe `Treballador` amb nom i sou per hora i un mètode `sou(hores)`. Crea una filla `Becari` que afegeixi l'atribut `beca` (una quantitat fixa al mes) i que substitueixi `sou(hores)` perquè sumi la beca al que li correspon per les hores. Fes servir `super()` tant a `__init__` com a `sou`.

    ??? success "Solució"
        ```python
        class Treballador:
            def __init__(self, nom, preu_hora):
                self.nom = nom
                self.preu_hora = preu_hora

            def sou(self, hores):
                return hores * self.preu_hora


        class Becari(Treballador):
            def __init__(self, nom, preu_hora, beca):
                super().__init__(nom, preu_hora)
                self.beca = beca

            def sou(self, hores):
                return super().sou(hores) + self.beca


        t = Treballador("Marta", 12)
        b = Becari("Joan", 8, 300)
        print(t.sou(100))    # 1200
        print(b.sou(40))     # 620
        ```

        `super().sou(hores)` aprofita el càlcul de la mare en lloc de repetir-lo. Si un dia canvia la manera de calcular el sou per hores, només s'ha de canviar a `Treballador`. Les quantitats són inventades.

## B11.6. Classes per als dispositius

!!! example "B11.24 ★★ Les dades de la micro:bit, en un objecte"
    A la [pràctica 6](practiques/microbit-6-temperatures.md) la micro:bit registra temperatures. Crea a VS Code una classe `Registre` per analitzar-les a l'ordinador: guarda el lloc i una llista de lectures, i té els mètodes `afegeix(t)`, `mitjana()`, `maxima()`, `minima()` i `__str__`. Prova-la amb dos registres, un de l'aula i un del pati.

    ??? success "Solució"
        ```python
        class Registre:
            def __init__(self, lloc):
                self.lloc = lloc
                self.lectures = []

            def afegeix(self, t):
                self.lectures.append(t)

            def mitjana(self):
                return sum(self.lectures) / len(self.lectures)

            def maxima(self):
                return max(self.lectures)

            def minima(self):
                return min(self.lectures)

            def __str__(self):
                return (f"{self.lloc}: {len(self.lectures)} lectures, "
                        f"mín. {self.minima()} °C, màx. {self.maxima()} °C, "
                        f"mitjana {self.mitjana():.1f} °C")


        aula = Registre("Aula")
        pati = Registre("Pati")
        for t in [19, 20, 21, 22, 22]:
            aula.afegeix(t)
        for t in [12, 14, 17, 18, 15]:
            pati.afegeix(t)

        print(aula)
        print(pati)
        ```

        ```text title="Sortida"
        Aula: 5 lectures, mín. 19 °C, màx. 22 °C, mitjana 20.8 °C
        Pati: 5 lectures, mín. 12 °C, màx. 18 °C, mitjana 15.2 °C
        ```

        Cada registre guarda les seves lectures, i el codi de l'anàlisi s'escriu una sola vegada per a tots dos. Les temperatures són inventades. Aquest programa és per a l'ordinador: no s'ha comprovat si l'editor Python de MakeCode accepta classes, i a la placa és més senzill treballar amb llistes.

!!! example "B11.25 ★★★ Simula l'mBot2 abans de programar-lo"
    Abans de programar el recorregut de l'mBot2, en vols comprovar el camí a l'ordinador. Crea una classe `Robot` amb una posició (`x`, `y`, en caselles de 10 cm) i una direcció (`"N"`, `"E"`, `"S"` o `"O"`). Afegeix-hi:

    - `avanca(caselles)`: mou el robot en la direcció en què mira (nord és `y + 1`, est és `x + 1`).
    - `gira_dreta()` i `gira_esquerra()`: canvien la direcció 90°.
    - `__str__`.

    El robot comença a (0, 0) mirant al nord. Fes el recorregut: avança 3, gira a la dreta, avança 2, gira a la dreta, avança 3. On acaba i cap on mira?

    ??? success "Solució"
        ```python
        class Robot:
            DIRECCIONS = ["N", "E", "S", "O"]       # en el sentit de les agulles del rellotge
            MOVIMENTS = {"N": (0, 1), "E": (1, 0), "S": (0, -1), "O": (-1, 0)}

            def __init__(self):
                self.x = 0
                self.y = 0
                self.direccio = "N"

            def avanca(self, caselles):
                dx, dy = Robot.MOVIMENTS[self.direccio]
                self.x += dx * caselles
                self.y += dy * caselles

            def gira_dreta(self):
                i = Robot.DIRECCIONS.index(self.direccio)
                self.direccio = Robot.DIRECCIONS[(i + 1) % 4]

            def gira_esquerra(self):
                i = Robot.DIRECCIONS.index(self.direccio)
                self.direccio = Robot.DIRECCIONS[(i - 1) % 4]

            def __str__(self):
                return f"Robot a ({self.x}, {self.y}) mirant a {self.direccio}"


        r = Robot()
        r.avanca(3)
        r.gira_dreta()
        r.avanca(2)
        r.gira_dreta()
        r.avanca(3)
        print(r)    # Robot a (2, 0) mirant a S
        ```

        Ha fet una «U» i acaba 20 cm a la dreta d'on ha sortit, mirant cap enrere. A l'mBot2, cada `avanca` seria un moviment recte de la distància corresponent i cada gir, un gir de 90°, com a la [pràctica 7](practiques/mbot2-7-gravadora.md). El robot real no és tan exacte com la simulació: les rodes llisquen i els girs no són mai de 90° exactes.

## B11.7. Repte final

!!! example "B11.26 ★★★ La lliga del pati"
    Crea una classe `Equip` (nom, punts, gols a favor i gols en contra, amb un mètode `diferencia()`) i una classe `Lliga` amb una llista d'equips i aquests mètodes:

    - `afegeix(nom)`: crea un equip nou.
    - `partit(local, visitant, gols_local, gols_visitant)`: actualitza els gols i dona 3 punts al guanyador, o 1 a cada equip si empaten.
    - `classificacio()`: mostra els equips ordenats per punts i, si empaten a punts, per diferència de gols.

    Prova-ho amb quatre equips i quatre partits.

    ??? success "Solució"
        ```python
        class Equip:
            def __init__(self, nom):
                self.nom = nom
                self.punts = 0
                self.gols_favor = 0
                self.gols_contra = 0

            def diferencia(self):
                return self.gols_favor - self.gols_contra


        class Lliga:
            def __init__(self):
                self.equips = []

            def afegeix(self, nom):
                self.equips.append(Equip(nom))

            def cerca(self, nom):
                for e in self.equips:
                    if e.nom == nom:
                        return e
                return None

            def partit(self, local, visitant, gols_local, gols_visitant):
                a = self.cerca(local)
                b = self.cerca(visitant)
                a.gols_favor += gols_local
                a.gols_contra += gols_visitant
                b.gols_favor += gols_visitant
                b.gols_contra += gols_local
                if gols_local > gols_visitant:
                    a.punts += 3
                elif gols_local < gols_visitant:
                    b.punts += 3
                else:
                    a.punts += 1
                    b.punts += 1

            def classificacio(self):
                def criteri(equip):
                    return (equip.punts, equip.diferencia())

                ordenats = sorted(self.equips, key=criteri, reverse=True)
                print(f"{'Equip':<8}{'Punts':>6}{'Dif.':>6}")
                for e in ordenats:
                    print(f"{e.nom:<8}{e.punts:>6}{e.diferencia():>+6}")


        lliga = Lliga()
        for nom in ["1r A", "1r B", "2n A", "2n B"]:
            lliga.afegeix(nom)

        lliga.partit("1r A", "1r B", 2, 1)
        lliga.partit("2n A", "2n B", 0, 0)
        lliga.partit("1r B", "2n A", 3, 0)
        lliga.partit("2n B", "1r A", 1, 1)
        lliga.classificacio()
        ```

        ```text title="Sortida"
        Equip    Punts  Dif.
        1r A         4    +1
        1r B         3    +2
        2n B         2    +0
        2n A         1    -3
        ```

        `sorted` ordena amb el `key` que li donem: una funció que, per a cada equip, retorna la tupla `(punts, diferència)`. Les tuples es comparen pel primer element i, si empaten, pel segon. `reverse=True` posa primer els valors més grans. El format `:>+6` mostra sempre el signe. Si no has fet la unitat 10, pots fer la classificació buscant el màxim repetides vegades, com a B11.17.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 11](u11-classes.md), que segueix la [lliçó 13 del curs de Python](https://youtu.be/Kp4Mvapo5kc?t=29327) de Brais Moure (MoureDev). `math.gcd`, `sorted` i el paràmetre `key` segueixen la [documentació oficial de Python](https://docs.python.org/3/howto/sorting.html). Totes les solucions s'han executat amb Python 3.13 abans de publicar-les; el robot de B11.25 és una simulació a l'ordinador, no s'ha provat amb l'mBot2. Els preus, les notes, les temperatures, els telèfons i els resultats de la lliga són inventats. Il·lustració pròpia en SVG. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
