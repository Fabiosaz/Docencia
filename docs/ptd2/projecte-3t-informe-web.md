# Projecte del 3r trimestre. De la base de dades a la web

Al projecte del 2n trimestre vàreu dissenyar i crear una base de dades per a un cas real. Ara li donareu una **cara visible**: un programa en Python que llegeix aquella base de dades i **genera un petit lloc web** (diverses pàgines HTML enllaçades, amb un full d'estil comú) que qualsevol persona de l'organització pot obrir al navegador. És el que fan, a una escala molt més gran, els programes que publiquen resultats esportius, horaris o estadístiques a partir d'una base de dades.

| Fitxa del projecte | |
| --- | --- |
| **Agrupament** | La mateixa parella del projecte del 2n trimestre (o individual, si el professor ho indica) |
| **Requisits previs** | [Unitat 7](u7-fitxers-formats.md) (fitxers, CSV i JSON), [unitat 8](u8-sql-avancat.md) (consultes des de Python i SQLite) i [unitat 9](u9-html-css.md) (HTML i CSS) |
| **Eines** | Visual Studio Code amb les extensions de Python i Live Server, el mòdul `sqlite3` (inclòs a Python) i el [validador del W3C](https://validator.w3.org/) |
| **Durada** | 6 sessions: de la darrera sessió de la setmana del 3 al 7 de maig fins a la primera de la setmana del 17 de maig (2n de Batxillerat acaba el dijous 20 de maig) |
| **Relació amb el currículum** | PTD II, criteri 3.3 (mètodes d'accés a sistemes gestors de bases de dades relacionals des d'un llenguatge de programació) i publicació de dades en formats diferents |

<figure markdown="span">
  ![Quatre passes: base de dades SQLite, programa Python que consulta i escriu, fitxers HTML i CSS, i navegador](img/projecte-3t-flux.svg){ width="720" }
  <figcaption>El projecte en quatre passes: les dades del 2n trimestre, el programa, els fitxers generats i el navegador.</figcaption>
</figure>

!!! abstract "Què heu de lliurar"
    Una carpeta comprimida (`.zip`) amb:

    1. L'script **`nom_del_projecte_sqlite.sql`**, que crea la base de dades SQLite des de zero amb les dades de prova.
    2. El programa **`genera_web.py`**, que crea tota la carpeta `web/` en executar-lo.
    3. El full d'estil **`web/estil.css`**, escrit a mà.
    4. La carpeta **`web/`** generada, tal com la deixa el programa.
    5. Un fitxer **`LLEGEIX-ME.md`** de mitja pàgina: què mostra la web, com s'executa el programa, les consultes que fa (una línia per consulta), les proves fetes (validador, mòbil, contrast) i la **declaració d'ús de la IA**.
    6. Una **demostració** de 4 minuts a classe.

## P.1. Requisits mínims

| # | Requisit |
| --- | --- |
| R1 | **Base de dades**: la del vostre projecte del 2n trimestre, passada a SQLite (taula de diferències a l'[apartat 8.7](u8-sql-avancat.md#87-sqlite-una-base-de-dades-dins-un-fitxer)). Si el professor us va indicar errors de disseny, la base de dades ha d'anar corregida. Les dades continuen essent **inventades** |
| R2 | **Un sol programa** (`genera_web.py`) que, executat amb la base de dades al costat, crea la carpeta `web/` amb totes les pàgines. No s'edita mai a mà cap fitxer `.html` generat |
| R3 | **Almenys tres pàgines** HTML enllaçades entre elles amb un **menú comú** (`<nav>`). La plantilla de la pàgina és una **funció** que fan servir totes |
| R4 | **Almenys cinc consultes diferents**, entre les quals: una amb `JOIN`, una amb agregació i `GROUP BY`, una amb `LEFT JOIN` (registres sense relació) i una amb paràmetre `?` |
| R5 | **Almenys una taula de dades** ben construïda (`<thead>`, `<th scope="col">`) i almenys una altra forma de presentar dades: xifres destacades, llista ordenada o fitxa `<dl>` |
| R6 | **Totes les dades escapades** amb `html.escape` abans d'anar a l'HTML |
| R7 | **Full d'estil propi** (`estil.css`, enllaçat a totes les pàgines) amb selectors d'element, de classe i descendents, i almenys un `display: flex`. Contrast de text de 4,5:1 com a mínim. A 360 px d'amplada no hi ha desplaçament horitzontal de la pàgina |
| R8 | **HTML vàlid**: totes les pàgines passen el validador del W3C sense errors |
| R9 | **Una descàrrega**: la web enllaça un fitxer CSV o JSON generat pel mateix programa amb les dades d'una de les consultes (unitats 7 i 8) |

!!! tip "Ampliacions per pujar nota (opcionals, triau-ne una com a màxim)"
    - Una **pàgina per a cada element** principal (cada jugador, cada bicicleta…) amb la seva fitxa, enllaçada des de la taula ([exercici P.6](#p5-exercicis-de-preparacio)).
    - Un **gràfic de barres en SVG** generat amb Python ([exercici P.7](#p5-exercicis-de-preparacio)).
    - **Publicar la carpeta `web/`** en un allotjament estàtic gratuït (per exemple, GitHub Pages), si les dades són inventades i el professor ho autoritza.

!!! warning "Dades inventades i dades personals"
    Encara que les dades siguin inventades, no mostreu a la web telèfons, correus ni adreces: no aporten res a l'informe i és un bon costum que els programes publiquin només les dades necessàries.

## P.2. Fases i calendari

| Sessió | Fase | Què heu de tenir en acabar la sessió |
| --- | --- | --- |
| 1 | Preparació | Base de dades passada a SQLite i creada amb Python. **Les cinc preguntes** que respondrà la web, amb l'element HTML de cada una ([exercici E9.30](u9-html-css.md#exercicis-de-lapartat-95)), i un **esbós a mà** (paper) de les pàgines. Vistiplau del professor |
| 2 | Consultes | Les consultes funcionen dins Python i en mostren el resultat per pantalla (encara sense HTML). Comprovau-ne a mà almenys dues |
| 3 | Plantilla i primera pàgina | Funcions `pagina`, `menu` i `taula` (o equivalents). La pàgina d'inici es genera i es veu amb Live Server |
| 4 | Totes les pàgines | Totes les pàgines i la descàrrega CSV/JSON. Enllaços comprovats |
| 5 | Estil i comprovacions | `estil.css` acabat. Validador, mòbil a 360 px, contrast, teclat. `LLEGEIX-ME.md` acabat. **Lliurament** en acabar la sessió |
| 6 | Demostració | 4 minuts per parella: esborrar la carpeta `web/`, executar el programa, ensenyar la web i respondre una pregunta del professor sobre el codi |

!!! warning "La web no s'edita a mà"
    Si trobau un error en una pàgina, es corregeix **al programa** (a la consulta, a la funció o a la plantilla) i es torna a generar. A la demostració esborrareu la carpeta `web/` i la tornareu a crear davant el professor: tot el que s'hagi editat a mà desapareixerà.

## P.3. Com passar la base de dades a SQLite

Partiu del vostre fitxer `.sql` del 2n trimestre i feis-ne una còpia amb un nom acabat en `_sqlite.sql`. Els canvis habituals són aquests (podeu comparar [`protectora.sql`](fitxers/protectora.sql) amb [`protectora_sqlite.sql`](fitxers/protectora_sqlite.sql)):

1. Esborrau `SET NAMES`, `CREATE DATABASE` i `USE`: la base de dades és el fitxer.
2. Al principi, posau `PRAGMA foreign_keys = ON;` i un `DROP TABLE IF EXISTS` per a cada taula, **en ordre invers** al de creació (primer les que tenen claus foranes).
3. `INT AUTO_INCREMENT PRIMARY KEY` → `INTEGER PRIMARY KEY`.
4. `DECIMAL(p,d)` → `REAL` (SQLite accepta `DECIMAL`, però el guarda com a nombre real igualment).
5. Si teniu `ENUM('a','b')`, canviau-lo per `TEXT CHECK (columna IN ('a','b'))`.
6. A les consultes, `CONCAT(a, b)` → `a || b` i `CURDATE()` → `DATE('now')`. Per restar dates: `julianday(data2) - julianday(data1)` dona els dies.

Després, creau la base de dades amb el programa de l'[apartat 8.7.1](u8-sql-avancat.md#871-crear-la-base-de-dades) i comprovau que el nombre de files de cada taula coincideix amb el de MySQL.

## P.4. Exemple resolt: la web de la protectora

Aquest exemple fa servir la base de dades de la **protectora d'animals**, l'exemple resolt del projecte del 2n trimestre. Mostra l'estructura que s'espera, però **no és complet respecte dels requisits** (li falten la consulta amb `?` i la descàrrega, que fareu als exercicis P.5 i P.6): no el podeu lliurar com a projecte.

**Fitxers:** [`protectora_sqlite.sql`](fitxers/protectora_sqlite.sql) · [`genera_web.py`](fitxers/projecte-3t/genera_web.py) · [`estil.css`](fitxers/projecte-3t/estil.css)

Posau els tres fitxers en una carpeta, amb `estil.css` dins una subcarpeta `web/`, creau `protectora.db` amb el programa de l'apartat 8.7.1 (canviant els noms dels fitxers) i executau `genera_web.py`:

```text
Creat index.html
Creat animals.html
Creat voluntaris.html
```

<figure markdown="span">
  ![Pàgina d'inici generada: quatre caixes amb les xifres 14 animals acollits, 6 adopcions, 8 esperen família i 605 minuts de passejada, i una llista dels tres animals que fa més temps que esperen](img/projecte-3t-inici.webp){ width="720" }
  <figcaption>La pàgina d'inici generada, amb les xifres en caixes flexibles i el menú comú a dalt.</figcaption>
</figure>

### Com està organitzat el programa

| Part | Què fa |
| --- | --- |
| Constants | `BASE_DADES`, `CARPETA` i `DATA_INFORME`. La data és fixa perquè els «dies d'espera» no canviïn cada dia que s'executa el programa (en un programa real seria `date.today()`) |
| `menu(actual)` | Torna el `<nav>` amb un enllaç per pàgina; la pàgina actual duu `aria-current="page"`, que el CSS posa en negreta i els lectors de pantalla anuncien |
| `pagina(fitxer, titol, contingut)` | La plantilla: tot el document HTML amb capçalera, menú, `<main>` i peu. Totes les pàgines la fan servir |
| `taula(capcaleres, files)` | Converteix el resultat d'una consulta en una taula, escapant cada valor, dins un `<div class="taula">` desplaçable per al mòbil |
| `desa(fitxer, text)` | Escriu el fitxer dins `web/` en UTF-8 |
| Programa principal | Una consulta (o més) per pàgina i una crida a `desa` |

Les tres consultes principals són les del projecte del 2n trimestre, ara dins Python:

```python
# Animals que esperen adopció: LEFT JOIN + IS NULL
"""SELECT a.nom, e.nom, a.data_entrada
   FROM animals a
   JOIN especies e ON a.especie_id = e.especie_id
   LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
   WHERE ad.adopcio_id IS NULL
   ORDER BY a.data_entrada
   LIMIT 3"""

# Minuts per voluntari, també dels que no n'han fet cap: LEFT JOIN + GROUP BY + IFNULL
"""SELECT v.nom, COUNT(p.animal_id), IFNULL(SUM(p.minuts), 0)
   FROM voluntaris v
   LEFT JOIN passejades p ON v.voluntari_id = p.voluntari_id
   GROUP BY v.voluntari_id, v.nom
   ORDER BY 3 DESC"""
```

I el càlcul de l'estat de cada animal es fa a Python, perquè combina una dada de la base de dades amb la data de l'informe:

```python
if adopcio is None:
    dies = (DATA_INFORME - date.fromisoformat(entrada)).days
    estat = f"En espera ({dies} dies)"
else:
    estat = "Adopció: " + date.fromisoformat(adopcio).strftime("%d/%m/%Y")
```

Resultat a la pàgina `voluntaris.html`:

| Voluntari | Passejades | Minuts |
| --- | --- | --- |
| Marga | 6 | 255 |
| Toni | 4 | 175 |
| Sara | 3 | 100 |
| Nil | 2 | 75 |
| Paula | 0 | 0 |

Les tres pàgines generades passen un analitzador HTML5 estricte sense errors, i a 375 px d'amplada la pàgina no es desplaça horitzontalment (només la taula d'animals, dins el seu contenidor).

## P.5. Exercicis de preparació

Tots fan servir l'exemple de la protectora. Fer-los és la millor manera de preparar el vostre programa: cada un correspon a una part dels requisits.

!!! example "P.1 ★ Posar-lo en marxa"
    Crea `protectora.db` a partir de `protectora_sqlite.sql`, executa `genera_web.py` i obre `web/index.html` amb Live Server. Comprova que les xifres de la pàgina d'inici quadren amb una consulta feta a mà: quants animals hi ha i quants s'han adoptat?

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("protectora.db")
        with open("protectora_sqlite.sql", encoding="utf-8") as fitxer:
            connexio.executescript(fitxer.read())
        print(connexio.execute("SELECT COUNT(*) FROM animals").fetchone()[0])
        print(connexio.execute("SELECT COUNT(*) FROM adopcions").fetchone()[0])
        connexio.close()
        ```

        ```text
        14
        6
        ```

        Coincideix amb la pàgina: 14 acollits, 6 adopcions i 14 − 6 = 8 que esperen.

!!! example "P.2 ★ De MySQL a SQLite"
    Passa a SQLite aquesta taula d'un projecte del 2T:

    ```sql
    CREATE TABLE lloguers (
        lloguer_id INT AUTO_INCREMENT PRIMARY KEY,
        bici_id INT NOT NULL,
        sortida DATETIME NOT NULL,
        minuts INT CHECK (minuts > 0),
        preu DECIMAL(5,2),
        estat ENUM('obert', 'tancat') DEFAULT 'obert',
        FOREIGN KEY (bici_id) REFERENCES bicicletes(bici_id)
    );
    ```

    ??? success "Solució"
        ```sql
        CREATE TABLE lloguers (
            lloguer_id INTEGER PRIMARY KEY,
            bici_id INT NOT NULL,
            sortida DATETIME NOT NULL,
            minuts INT CHECK (minuts > 0),
            preu REAL,
            estat TEXT DEFAULT 'obert' CHECK (estat IN ('obert', 'tancat')),
            FOREIGN KEY (bici_id) REFERENCES bicicletes(bici_id)
        );
        ```

        `DATETIME` es pot deixar: SQLite guarda les dates com a text (`'2027-05-03 10:15:00'`) i les funcions `date`, `datetime` i `julianday` les entenen. Recorda `PRAGMA foreign_keys = ON;` al principi de l'script.

!!! example "P.3 ★★ Una pàgina d'espècies"
    Afegeix una pàgina `especies.html` amb una taula: espècie, animals que han entrat i animals adoptats. Ha d'aparèixer al menú de totes les pàgines. Què has de canviar, a part de la consulta?

    ??? success "Solució"
        Al menú, n'hi ha prou amb afegir un element a la llista `PAGINES`: com que totes les pàgines fan servir la funció `menu`, apareixerà a totes.

        ```python
        PAGINES = [("index.html", "Inici"), ("animals.html", "Animals"),
                   ("especies.html", "Espècies"), ("voluntaris.html", "Voluntaris")]
        ```

        I, abans de `connexio.close()`:

        ```python
        files = connexio.execute(
            """SELECT e.nom, COUNT(a.animal_id), COUNT(ad.adopcio_id)
               FROM especies e
               LEFT JOIN animals a ON e.especie_id = a.especie_id
               LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
               GROUP BY e.especie_id, e.nom
               ORDER BY e.nom"""
        ).fetchall()
        desa("especies.html", pagina("especies.html", "Espècies",
             taula(["Espècie", "Animals", "Adoptats"], files)))
        ```

        | Espècie | Animals | Adoptats |
        | --- | --- | --- |
        | Ca | 7 | 2 |
        | Conill | 2 | 1 |
        | Moix | 5 | 3 |

        És l'avantatge de tenir el menú en una funció: un sol canvi i totes les pàgines queden actualitzades.

!!! example "P.4 ★★ Quants dies tarden?"
    Afegeix a la pàgina d'inici una cinquena xifra: la mitjana de dies que passen entre l'entrada d'un animal i la seva adopció, amb un decimal. Fes el càlcul amb SQL.

    ??? success "Solució"
        ```python
        dies_mitjana = connexio.execute(
            """SELECT ROUND(AVG(julianday(ad.data_adopcio) - julianday(a.data_entrada)), 1)
               FROM adopcions ad
               JOIN animals a ON ad.animal_id = a.animal_id"""
        ).fetchone()[0]
        ```

        Dona **47.8**: les sis adopcions varen tardar 39, 23, 32, 87, 62 i 44 dies (287 / 6 = 47,83). Per mostrar-ho amb coma decimal, com s'escriu en català, es prepara el text abans:

        ```python
        dies_text = str(dies_mitjana).replace(".", ",")
        ```

        i a la cadena `xifres` s'hi afegeix la línia `<li><strong>{dies_text}</strong> dies de mitjana fins a l'adopció</li>`. (Posar el `replace(".", ",")` directament dins les claus d'una *f-string* delimitada amb cometes dobles dona error a les versions de Python anteriors a la 3.12.)

!!! example "P.5 ★★ La descàrrega (requisit R9)"
    Fes que el programa creï `web/en_espera.csv` amb el nom, l'espècie i la data d'entrada de tots els animals que esperen adopció, ordenats per data, i afegeix-ne l'enllaç a la pàgina d'animals.

    ??? success "Solució"
        ```python
        import csv   # a dalt, amb els altres import

        en_espera = connexio.execute(
            """SELECT a.nom, e.nom, a.data_entrada
               FROM animals a
               JOIN especies e ON a.especie_id = e.especie_id
               LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
               WHERE ad.adopcio_id IS NULL
               ORDER BY a.data_entrada"""
        ).fetchall()

        with open(f"{CARPETA}/en_espera.csv", "w", encoding="utf-8", newline="") as f:
            escriptor = csv.writer(f)
            escriptor.writerow(["nom", "especie", "data_entrada"])
            escriptor.writerows(en_espera)
        print(len(en_espera), "animals exportats")
        ```

        ```text
        8 animals exportats
        ```

        A la pàgina d'animals, després de la taula: `<p><a href="en_espera.csv" download>Descarrega els animals en espera (CSV)</a></p>`. L'atribut `download` fa que el navegador el desi en lloc d'obrir-lo. El fitxer comença amb `nom,especie,data_entrada` i `Brut,Ca,2026-01-15`.

!!! example "P.6 ★★★ Una fitxa per animal"
    (a) Genera una pàgina `animal_<id>.html` per a cada animal, amb el títol «Nom (espècie)» i una taula de les seves passejades (data, voluntari, minuts) o, si no n'ha fet cap, el text «Encara no l'ha passejat ningú.». Fes servir una consulta amb paràmetre `?`. (b) Ara vols que, a la taula de `animals.html`, el nom sigui un enllaç a la fitxa. Si passes a `taula()` la cadena `'<a href="animal_1.html">Brut</a>'`, què surt al navegador? Per què, i com ho resols sense deixar d'escapar les dades?

    ??? success "Solució"
        (a)

        ```python
        for animal_id, nom, especie in connexio.execute(
            """SELECT a.animal_id, a.nom, e.nom
               FROM animals a JOIN especies e ON a.especie_id = e.especie_id
               ORDER BY a.nom"""
        ).fetchall():
            passejades = connexio.execute(
                """SELECT p.data, v.nom, p.minuts
                   FROM passejades p
                   JOIN voluntaris v ON p.voluntari_id = v.voluntari_id
                   WHERE p.animal_id = ?
                   ORDER BY p.data""",
                (animal_id,),
            ).fetchall()
            if passejades:
                contingut = taula(["Data", "Voluntari", "Minuts"], passejades)
            else:
                contingut = "<p>Encara no l'ha passejat ningú.</p>"
            fitxer = f"animal_{animal_id}.html"
            desa(fitxer, pagina(fitxer, f"{nom} ({especie.lower()})", contingut))
        ```

        Es creen 14 fitxes. La d'en Brut (`animal_1.html`) té 4 passejades; la d'en Bolet (`animal_13.html`) diu que no l'ha passejat ningú. El `.fetchall()` del primer `execute` recull tots els animals abans de començar el bucle, de manera que no es fan consultes noves mentre encara se'n recorre una altra. Amb `sqlite3` funcionaria igualment sense, però amb el connector de MySQL de la unitat 8 donaria un error de resultats pendents de llegir: és un bon costum.

        (b) Surt el **codi** com a text, `<a href="animal_1.html">Brut</a>`, perquè `taula()` escapa tot el que rep: és el que li hem demanat. La solució és escapar **la dada** (el nom) en construir l'enllaç i dir a la funció que aquella columna ja és HTML segur, per exemple amb un paràmetre:

        ```python
        def taula(capcaleres, files, escapar=True):
            ...
            for fila in files:
                if escapar:
                    celes = "".join(f"<td>{escape(str(valor))}</td>" for valor in fila)
                else:
                    celes = "".join(f"<td>{valor}</td>" for valor in fila)
            ...

        enllac = f'<a href="animal_{animal_id}.html">{escape(nom)}</a>'
        ```

        Amb `escapar=False`, totes les altres columnes de la fila s'han d'haver escapat abans, una a una. El que no es pot fer mai és treure l'`escape` sense més.

!!! example "P.7 ★★★ Un gràfic de barres en SVG"
    L'SVG també és text, com l'HTML. Escriu una funció `grafic_barres(dades, unitat)` que rebi una llista de parells `(etiqueta, valor)` i torni un `<svg>` amb una barra horitzontal per parell, proporcional al valor (la més llarga, de 300 unitats), i el valor escrit al final de la barra. Per a l'accessibilitat, l'SVG ha de dur `role="img"` i un `aria-label` amb totes les dades. Prova-la amb els minuts per voluntari.

    ??? success "Solució"
        ```python
        def grafic_barres(dades, unitat):
            """Torna un SVG de barres horitzontals a partir d'una llista de (etiqueta, valor)."""
            maxim = max(valor for _, valor in dades) or 1
            alt_barra, amplada = 30, 300
            alcada = len(dades) * alt_barra + 10
            descripcio = ", ".join(f"{etiqueta}: {valor} {unitat}" for etiqueta, valor in dades)
            linies = [f'<svg viewBox="0 0 520 {alcada}" role="img" aria-label="{escape(descripcio)}">']
            for i, (etiqueta, valor) in enumerate(dades):
                y = i * alt_barra + 5
                llargada = round(valor / maxim * amplada)
                linies.append(f'<text x="0" y="{y + 18}">{escape(etiqueta)}</text>')
                linies.append(f'<rect x="100" y="{y}" width="{llargada}" height="22" fill="#166534"></rect>')
                linies.append(f'<text x="{100 + llargada + 6}" y="{y + 18}">{valor}</text>')
            linies.append("</svg>")
            return "\n".join(linies)
        ```

        Amb les dades de la consulta dels voluntaris, l'`aria-label` és «Marga: 255 minuts, Toni: 175 minuts, Sara: 100 minuts, Nil: 75 minuts, Paula: 0 minuts», i les barres mesuren 300, 206, 118, 88 i 0 (per exemple, 175 / 255 · 300 = 205,9 → 206). El `or 1` evita una divisió per zero si tots els valors són 0. Amb `viewBox`, el gràfic s'escala sol a l'amplada de la pantalla.

!!! example "P.8 ★★ Prova d'escapament"
    Per comprovar el requisit R6, fes una còpia de la base de dades i insereix-hi un animal que es digui `Mel & <Sucre>`. Torna a generar la web (sobre una altra carpeta) i mira com surt a l'HTML i al navegador.

    ??? success "Solució"
        ```sql
        INSERT INTO animals (nom, especie_id, sexe, data_entrada, pes_kg)
        VALUES ('Mel & <Sucre>', 2, 'F', '2026-11-20', 3.0);
        ```

        A `animals.html` hi surt:

        ```html
        <tr><td>Mel &amp; &lt;Sucre&gt;</td><td>Moix</td><td>Femella</td><td>20/11/2026</td><td>En espera (11 dies)</td></tr>
        ```

        I el navegador mostra «Mel & <Sucre>» exactament com està escrit. Si algun lloc del programa no escapàs, `<Sucre>` desapareixeria (el navegador el pendria per una etiqueta) i el validador donaria un error. És una bona prova per apuntar al `LLEGEIX-ME.md`.

!!! example "P.9 ★ Per què una data fixa?"
    El programa fa servir `DATA_INFORME = date(2026, 12, 1)` en lloc de `date.today()`. Dona un avantatge i un inconvenient d'aquesta decisió.

    ??? success "Solució"
        **Avantatge**: el resultat sempre és el mateix, i es pot comprovar (els «320 dies» d'en Brut no canvien d'un dia per l'altre); és el que es necessita en un exemple o en unes proves. **Inconvenient**: en un ús real, l'informe estaria desfasat. Una solució intermèdia és una constant que, si val `None`, fa servir `date.today()`.

## P.6. Ús de la intel·ligència artificial

Com al projecte del 2n trimestre, s'avalua que sabeu **fer i explicar** el programa: a la demostració el professor us pot demanar que canvieu una consulta o una regla CSS en directe.

| Ús | Permès? |
| --- | --- |
| Demanar que **expliqui un error** de Python, d'SQL o del validador | Sí, declarant-ho |
| Demanar **idees de disseny** (colors amb prou contrast, distribució de la pàgina d'inici) | Sí, declarant-ho |
| Demanar que **revisi** el vostre `estil.css` o el `LLEGEIX-ME.md` i us digui què milloraria | Sí, declarant-ho |
| Demanar que escrigui el **programa** `genera_web.py`, o funcions senceres | No |
| Demanar que escrigui les **consultes** a partir de les preguntes | No |

!!! note "Declaració d'ús de la IA (al `LLEGEIX-ME.md`)"
    Per a cada ús: quina eina, per a què, què li vàreu demanar (una frase) i què vàreu canviar del que va respondre. Si no l'heu feta servir, escriviu-ho. Un ús permès i no declarat compta com a no permès.

## P.7. Llista de comprovació abans de lliurar

- [ ] Esborr la carpeta `web/` (excepte una còpia d'`estil.css`), execut `genera_web.py` i es torna a crear sencera, sense errors.
- [ ] Hi ha tres pàgines o més, amb el mateix menú, i tots els enllaços funcionen.
- [ ] Hi ha cinc consultes o més, amb `JOIN`, `GROUP BY`, `LEFT JOIN` i un paràmetre `?`.
- [ ] Totes les dades passen per `escape()` (he fet la prova de l'[exercici P.8](#p5-exercicis-de-preparacio)).
- [ ] Totes les pàgines passen el validador del W3C sense errors.
- [ ] A 360 px la pàgina no es desplaça horitzontalment; el contrast és de 4,5:1 o més; es pot recórrer amb ++tab++.
- [ ] La web enllaça un CSV o JSON generat pel programa.
- [ ] No es mostren telèfons, correus ni adreces.
- [ ] El `LLEGEIX-ME.md` explica com s'executa i inclou la declaració d'ús de la IA.

## P.8. Rúbrica d'avaluació

Total: **10 punts**. A la demostració, cada membre de la parella ha de saber explicar qualsevol part del programa; si no és així, la nota d'aquella part es pot rebaixar per a ell.

| Criteri | Excel·lent | Adequat | Insuficient |
| --- | --- | --- | --- |
| **Base de dades i consultes** (2 punts) | Base de dades SQLite correcta; cinc consultes o més de tots els tipus demanats, amb resultats correctes i paràmetres `?` on cal (2) | Falta un tipus de consulta o n'hi ha una amb un error (1) | Menys de tres consultes o resultats incorrectes (0) |
| **Programa Python** (2,5 punts) | Un sol programa que ho genera tot des de zero; plantilla, menú i taula en funcions; codi llegible i comentat (2,5) | Funciona, però amb codi repetit en lloc de funcions o amb algun fitxer fet a mà (1,25) | No genera la web o cal editar-la a mà per acabar-la (0) |
| **HTML** (2 punts) | Tres pàgines o més, semàntiques, vàlides al W3C, taules amb `th scope`, tot escapat (2) | Pàgines correctes però amb errors al validador o alguna dada sense escapar (1) | Pàgines incompletes o moltes dades sense escapar (0) |
| **CSS i accessibilitat** (1,5 punts) | Full d'estil propi i ordenat, `flex`, contrast suficient, funciona a 360 px i amb teclat (1,5) | Full d'estil correcte, però falla una de les comprovacions (0,75) | Sense full d'estil propi o amb problemes greus de lectura (0) |
| **Descàrrega CSV/JSON** (0,5 punts) | Generada pel programa i enllaçada (0,5) | Generada però no enllaçada, o enllaçada però feta a mà (0,25) | No n'hi ha (0) |
| **`LLEGEIX-ME.md`, demostració i declaració de la IA** (1,5 punts) | Document clar amb les proves fetes, demostració fluida i declaració completa (1,5) | Algun d'aquests elements fluix (0,75) | Sense declaració o sense saber explicar el programa (0) |

Les ampliacions opcionals es valoren dins el criteri del programa Python o de l'HTML, fins al màxim de 10 punts: serveixen per compensar alguna mancança, no per passar de 10.

---

!!! quote "Fonts i llicència"
    Projecte elaborat per a aquesta web (enunciat, requisits, exemple resolt, exercicis i rúbrica propis), com a aplicació de les unitats [7](u7-fitxers-formats.md), [8](u8-sql-avancat.md) i [9](u9-html-css.md) i continuació del [projecte del 2n trimestre](projecte-2t-base-de-dades.md). El programa d'exemple segueix la documentació oficial dels mòduls [`sqlite3`](https://docs.python.org/3/library/sqlite3.html), [`html`](https://docs.python.org/3/library/html.html) i [`csv`](https://docs.python.org/3/library/csv.html) de Python (Python Software Foundation, [llicència PSF](https://docs.python.org/3/license.html)). La base de dades `protectora` i totes les seves dades són inventades; `protectora_sqlite.sql` és l'adaptació a SQLite de `protectora.sql`. Tots els programes s'han executat amb Python 3 i les pàgines generades s'han comprovat amb un analitzador HTML5 estricte; l'esquema i la captura de la pàgina d'inici són propis. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
