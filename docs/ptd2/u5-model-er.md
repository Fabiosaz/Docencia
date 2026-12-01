# Unitat 5. Model entitat-relació i normalització

Les aplicacions que fas servir cada dia (la xarxa social, la plataforma de l'institut, el joc en línia) guarden milions de dades i les consulten en mil·lisegons. Ho fan amb **bases de dades**. En aquesta unitat aprendràs com s'organitzen les dades en una base de dades relacional i, sobretot, a **dissenyar-ne una** abans d'escriure cap línia de codi. A la [unitat 6](u6-sql-consultes.md) aprendràs a crear-la i consultar-la amb SQL.

| Fitxa de la unitat | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | Cap. Per a l'apartat 5.4.7, les unitats [3](u3-poo-classes.md) i [4](u4-poo-herencia.md) (diagrames de classes UML) |
| **Vídeo** | [Curs «Hello SQL» de MoureDev](https://youtu.be/OuJerKzV5T0), lliçons 1 a 3 i 14 (uns 50 minuts) |
| **Durada orientativa** | 8-10 sessions |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 3.1: dissenyar bases de dades que assegurin la integritat i la consistència de les dades, complint les formes normals. Sabers: model entitat-relació, model relacional, integritat, normalització i SGBD |

!!! tip "Com fer servir el vídeo"
    Cada apartat indica quina lliçó del vídeo li correspon i hi enllaça al minut exacte. Pots mirar el vídeo abans de llegir l'apartat, per tenir-ne una primera idea, o després, per repassar-lo. El vídeo és en castellà i fa servir MySQL.

## El curs en vídeo

Aquesta unitat, la unitat 6 ([SQL: consultar i modificar dades](u6-sql-consultes.md) i [SQL: taules i dades relacionades](u6-sql-taules.md)) i el mòdul [SQL avançat i accés des de Python](../materials/bd/sql-avancat.md), que serà la unitat 8, segueixen el curs «Hello SQL» de Brais Moure (MoureDev), un curs des de zero d'unes set hores. Les primeres lliçons, fins al minut 45 aproximadament, i la lliçó 14 corresponen a aquesta unitat.

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/OuJerKzV5T0" title="Curs «Hello SQL» de MoureDev" loading="lazy" allowfullscreen></iframe>
</div>

| Unitat | Lliçons del vídeo |
| --- | --- |
| 5. Model entitat-relació i normalització (aquesta pàgina) | 1 a 3 i 14 |
| 6. SQL, part I: [consultar i modificar dades](u6-sql-consultes.md) | 4 a 11 |
| 6. SQL, part II: [taules i dades relacionades](u6-sql-taules.md) | 12, 13 i 15 a 17 |
| 8. [SQL avançat i accés des de Python](../materials/bd/sql-avancat.md) (en preparació) | 18 a 22 |

## 5.1. Dades, informació i bases de dades

> **Vídeo:** [lliçó 1, «Bases de datos SQL»](https://youtu.be/OuJerKzV5T0?t=234)

Convé distingir dos conceptes:

- Una **dada** és un valor aïllat: un nom, una nota, una data.
- La **informació** apareix quan les dades s'organitzen i adquireixen sentit. Quan consultes les teves qualificacions a la plataforma de l'institut no veus dades soltes, sinó informació elaborada a partir de moltes dades relacionades.

Fins ara has guardat informació en fitxers: documents de text, fulls de càlcul, fitxers de codi… Això funciona bé amb poques dades i un ús senzill, però falla quan el volum creix o quan moltes persones hi accedeixen alhora: dades repetides, versions contradictòries, fitxers bloquejats…

Una **base de dades** és un conjunt de dades organitzades de manera estructurada, emmagatzemades perquè es puguin consultar, modificar i gestionar de manera eficient. No és un calaix on es guarden coses, sinó un arxiu intel·ligent capaç de respondre preguntes com:

- Quins alumnes tenen més d'una assignatura suspesa?
- Quins productes s'han venut aquest mes?
- Quins jugadors estan connectats ara mateix?

## 5.2. El model relacional

> **Vídeo:** [lliçó 3, «Fundamentos de SQL y bases de datos»](https://youtu.be/OuJerKzV5T0?t=1347)

El tipus de base de dades més utilitzat és la **base de dades relacional**, que organitza la informació en **taules relacionades entre elles**. Cada taula guarda dades d'un mateix tipus, i les relacions permeten connectar-les sense haver de repetir-les.

### 5.2.1. Taules, camps i registres

Una **taula** és una quadrícula de files i columnes, semblant a un full de càlcul però amb normes molt més estrictes. Cada taula representa un conjunt d'elements del mateix tipus: alumnes, assignatures, professors…

Taula `alumnes`:

| alumne_id | nom | llinatges | municipi | grup_id |
| --- | --- | --- | --- | --- |
| 1 | Aina | Ferrer Pons | Palma | 1 |
| 2 | Biel | Mas Riera | Marratxí | 1 |
| 3 | Carla | Vidal Bauzà | Palma | 1 |
| 4 | Dani | Oliver Serra | Inca | 2 |

| Element | També s'anomena | Què és | Exemple |
| --- | --- | --- | --- |
| **Camp** | Atribut, columna | Una característica que es guarda de cada element | `municipi` |
| **Registre** | Tupla, fila | Un element concret | La fila de la Carla |
| **Valor** | — | La dada d'una cel·la | `Inca` |

Cada camp té un **tipus de dada**, i tots els valors d'aquell camp han de ser d'aquest tipus. Els més habituals són:

| Tipus | Exemples en MySQL | Per a… |
| --- | --- | --- |
| Enter | `INT` | Identificadors, edats, quantitats |
| Decimal | `DECIMAL(4,2)`, `FLOAT` | Notes, preus, mesures |
| Text | `VARCHAR(100)`, `TEXT` | Noms, adreces, descripcions. El nombre indica la longitud màxima |
| Data i hora | `DATE`, `DATETIME` | Dates de naixement, de compra… |
| Booleà | `BOOLEAN` | Valors de sí o no |
| Binari | `BLOB` | Imatges, àudios o altres fitxers |

!!! warning "Preus i notes: `DECIMAL`, no `FLOAT`"
    Els tipus `FLOAT` i `DOUBLE` guarden els decimals de manera aproximada, igual que el `float` de Python. Per a quantitats que han de ser exactes, com els doblers, es fa servir `DECIMAL`: `DECIMAL(6,2)` guarda nombres de fins a 6 xifres, 2 de les quals decimals.

### 5.2.2. La clau primària

Cada fila d'una taula s'ha de poder identificar de manera única. Per això cada taula té una **clau primària** (*primary key*, PK): un camp, o un conjunt de camps, el valor del qual **no es pot repetir ni pot quedar buit**.

La clau primària serveix per:

- **Identificar** un registre sense ambigüitat.
- **Accedir-hi** ràpidament.
- **Relacionar-lo** amb registres d'altres taules.

Als diagrames, la clau primària se sol marcar subratllada o amb les sigles **PK**.

!!! info "Claus naturals i claus artificials"
    Una **clau natural** és un dada real que ja és única, com el DNI. Una **clau artificial** és un número que s'inventa la base de dades, com `alumne_id`. Avui es prefereixen les artificials: no canvien mai, no són dades personals i no tots els alumnes tenen DNI. A més, si una dada personal com el DNI fa de clau, s'acaba repetint a moltes taules, cosa poc recomanable des del punt de vista de la protecció de dades.

### 5.2.3. Les claus foranes

Per què no posar-ho tot en una sola taula? Perquè les dades es repetirien i apareixerien errors. Imagina que guardam el nom del grup i el del curs a cada alumne: si un dia canvia el nom del curs, l'hauríem de canviar a desenes de files, i si en deixam alguna, la informació es contradiu.

La solució és separar la informació en diverses taules i relacionar-les amb una **clau forana** (*foreign key*, FK): un camp que conté el valor de la clau primària d'una fila d'**una altra taula**.

Taula `grups`:

| grup_id (PK) | nom | curs |
| --- | --- | --- |
| 1 | 1BA | 1r de Batxillerat |
| 2 | 1BB | 1r de Batxillerat |

A la taula `alumnes`, el camp `grup_id` és una clau forana: el `1` de l'Aina indica que pertany al grup amb `grup_id = 1`, el 1BA. Si el nom del grup canvia, només s'ha de canviar en un lloc.

!!! example "Exercici 5.1. Identifica-ho"
    A la taula `alumnes` de l'apartat 5.2.1:

    1. Quants de camps i quants de registres hi ha?
    2. Quina és la clau primària? Quina és la clau forana, i a quina taula apunta?
    3. Per què `municipi` no podria ser la clau primària?
    4. Quin tipus de dada triaries per a cada camp?

    ??? success "Solució"
        1. Cinc camps i quatre registres.
        2. La clau primària és `alumne_id`. La clau forana és `grup_id`, que apunta a la taula `grups`.
        3. Perquè es repeteix (dos alumnes són de Palma), i una clau primària ha de ser única.
        4. `alumne_id` i `grup_id`: `INT`; `nom`, `llinatges` i `municipi`: `VARCHAR`, per exemple de 50, 100 i 50 caràcters.

## 5.3. Sistemes gestors de bases de dades

> **Vídeo:** [lliçó 2, «Sistema de gestión de base de datos»](https://youtu.be/OuJerKzV5T0?t=1011)

Un **sistema gestor de bases de dades** (SGBD) és el programa que emmagatzema, organitza i administra les bases de dades. Mai no accedim directament als fitxers on hi ha les dades: sempre ho feim **a través del gestor**, enviant-li instruccions. Aquesta separació garanteix la seguretat, la coherència i la fiabilitat de les dades.

### 5.3.1. Funcions d'un SGBD

| Funció | En què consisteix |
| --- | --- |
| Definició | Crear l'estructura: bases de dades, taules, tipus, restriccions |
| Manipulació | Inserir, consultar, modificar i esborrar dades |
| Integritat | Impedir dades incorrectes o contradictòries (vegeu l'apartat 5.5) |
| Seguretat | Controlar quins usuaris poden fer què |
| Concurrència | Permetre que moltes persones hi treballin alhora sense trepitjar-se |
| Recuperació | Fer còpies de seguretat i recuperar-se d'errors |

### 5.3.2. Tipus de SGBD

| Criteri | Tipus | Exemples |
| --- | --- | --- |
| Model de dades | **Relacionals** (taules i SQL) | MySQL, MariaDB, PostgreSQL, SQLite, Oracle, SQL Server |
| | **No relacionals** o NoSQL (documents, clau-valor, grafs…) | MongoDB, Redis, Neo4j. Ho pots estudiar al mòdul de [NoSQL](../materials/bd/nosql.md) |
| Arquitectura | **Client-servidor**: un programa servidor al qual es connecten els clients | MySQL, PostgreSQL |
| | **Incrustats**: la base de dades és un fitxer dins l'aplicació | SQLite, que fan servir moltes aplicacions de mòbil |
| Llicència | **Lliures** | MariaDB, PostgreSQL, SQLite; MySQL té una edició lliure |
| | **Propietaris** | Oracle, SQL Server |

Nosaltres farem servir **MySQL** o **MariaDB**, que és una derivació lliure de MySQL i funciona pràcticament igual. Tots dos són SGBD relacionals molt utilitzats en webs, plataformes educatives i aplicacions de tot tipus.

## 5.4. Disseny d'una base de dades

> **Vídeo:** [lliçó 14, «Relaciones entre tablas»](https://youtu.be/OuJerKzV5T0?t=12781)

És temptador començar a crear taules directament, però és la millor manera de cometre errors difícils de corregir després. **Una base de dades ben dissenyada comença abans d'obrir l'ordinador.** Si el disseny és dolent, el sistema funcionarà malament encara que l'SQL estigui ben escrit.

El disseny té tres passes:

```mermaid
flowchart LR
    A[Anàlisi:<br>què s'ha de guardar?] --> B[Model entitat-relació:<br>diagrama E-R]
    B --> C[Model relacional:<br>taules i claus]
    C --> D[Normalització]
```

### 5.4.1. Entitats i atributs

Una **entitat** és un element del món real del qual volem guardar informació: un alumne, una assignatura, un professor. Cada entitat té **atributs**, les característiques que la descriuen: un alumne té nom, llinatges, data de naixement…

Una pista per trobar-les: a l'enunciat d'un problema, les entitats solen ser **substantius** importants («alumnes», «cursos») i els atributs, les dades que se'n demanen («nom», «edat»).

### 5.4.2. Relacions i cardinalitat

> **Vídeo:** [1:1](https://youtu.be/OuJerKzV5T0?t=12852) · [1:N](https://youtu.be/OuJerKzV5T0?t=13117) · [N:M](https://youtu.be/OuJerKzV5T0?t=13208) · [autoreferència](https://youtu.be/OuJerKzV5T0?t=13343)

Les entitats es relacionen entre elles: un alumne pertany a un grup, un professor imparteix assignatures, un alumne té notes de diverses assignatures. La **cardinalitat** indica quants d'elements de cada entitat poden participar en la relació:

| Cardinalitat | Significat | Exemple |
| --- | --- | --- |
| **1:1** (u a u) | Un element d'A es relaciona amb un sol element de B, i a l'inrevés | Un alumne té un sol carnet d'estudiant, i cada carnet és d'un sol alumne |
| **1:N** (u a molts) | Un element d'A es relaciona amb molts de B, però cada element de B, amb un sol d'A | Un grup té molts alumnes; cada alumne és d'un sol grup |
| **N:M** (molts a molts) | Un element d'A es relaciona amb molts de B, i a l'inrevés | Un alumne cursa moltes assignatures; una assignatura té molts alumnes |

A més, una entitat es pot relacionar amb **ella mateixa** (relació reflexiva o d'autoreferència): per exemple, un alumne pot ser el tutor entre iguals d'un altre alumne.

### 5.4.3. El diagrama entitat-relació

El **diagrama entitat-relació** (E-R) representa les entitats, els seus atributs i les relacions. És una eina d'anàlisi: no depèn de cap SGBD ni de cap llenguatge. N'hi ha diverses notacions. La clàssica, de Chen, dibuixa les entitats amb rectangles, els atributs amb el·lipses i les relacions amb rombes. Nosaltres farem servir la **notació de peu de gall**, molt habitual a les eines informàtiques, on cada entitat és una caixa amb els seus atributs i les línies indiquen la cardinalitat:

```mermaid
erDiagram
    GRUP |o--o{ ALUMNE : "té"
    ALUMNE ||--o{ NOTA : "obté"
    ASSIGNATURA ||--o{ NOTA : "té"
    PROFESSOR |o--o{ ASSIGNATURA : "imparteix"
    GRUP {
        int grup_id PK
        string nom
        string curs
    }
    ALUMNE {
        int alumne_id PK
        string nom
        string llinatges
        date data_naixement
        int grup_id FK
    }
    ASSIGNATURA {
        int assignatura_id PK
        string nom
        int hores_setmana
        int professor_id FK
    }
    PROFESSOR {
        int professor_id PK
        string nom
        string departament
    }
    NOTA {
        int alumne_id PK, FK
        int assignatura_id PK, FK
        decimal nota
    }
```

Com es llegeixen els extrems de les línies:

| Símbol | Significat |
| --- | --- |
| `||` | Exactament un |
| `|o` | Zero o un |
| `o{` | Zero o molts |
| `|{` | Un o molts |

Per exemple, `GRUP |o--o{ ALUMNE` es llegeix: «cada alumne pertany a zero o un grup, i cada grup té zero o més alumnes». Hem posat «zero o un» i no «exactament un» perquè un alumne acabat de matricular encara pot no tenir grup assignat. Aquests matisos els ha de decidir l'anàlisi, no l'eina.

!!! tip "Eines per dibuixar diagrames E-R"
    Pots fer-los a mà o amb eines com [draw.io](https://www.drawio.com/) o [dbdiagram.io](https://dbdiagram.io/). MySQL Workbench també els pot generar a partir d'una base de dades ja creada.

### 5.4.4. Del diagrama E-R al model relacional

El **model relacional** (o esquema relacional) transforma el diagrama en taules. Les regles són:

1. Cada **entitat** es converteix en una **taula**, i cada atribut, en una columna. Cada taula necessita la seva clau primària.
2. Una relació **1:N** es converteix en una **clau forana a la taula del costat N**. Exemple: `alumnes.grup_id` apunta a `grups`.
3. Una relació **N:M** es converteix en una **taula intermèdia** que conté les claus primàries de les dues entitats com a claus foranes. Exemple: la taula `notes`, amb `alumne_id` i `assignatura_id`. Si la relació té atributs propis, com la nota, van a aquesta taula.
4. Una relació **1:1** es converteix en una clau forana en una de les dues taules, amb la restricció que no es pugui repetir (`UNIQUE`).

El resultat s'escriu així, amb la clau primària subratllada (o marcada amb PK) i les claus foranes indicades:

- **grups** (<u>grup_id</u>, nom, curs)
- **alumnes** (<u>alumne_id</u>, nom, llinatges, data_naixement, municipi, correu, *grup_id* → grups)
- **professors** (<u>professor_id</u>, nom, llinatges, departament)
- **assignatures** (<u>assignatura_id</u>, nom, hores_setmana, *professor_id* → professors)
- **notes** (<u>*alumne_id* → alumnes, *assignatura_id* → assignatures</u>, nota)

Aquesta és, precisament, la base de dades `institut` amb què faràs els exercicis de SQL: [`institut.sql`](fitxers/institut.sql).

!!! example "Exercici 5.2. Quina cardinalitat?"
    Indica la cardinalitat de cada relació i com la passaries al model relacional:

    1. Un país té una capital, i cada capital és d'un país.
    2. Un autor escriu molts llibres, i cada llibre té un sol autor.
    3. Un llibre té molts autors, i un autor escriu molts llibres.
    4. Un client fa moltes comandes, i cada comanda és d'un client.
    5. Un jugador juga a molts videojocs, i cada videojoc té molts jugadors. Es vol guardar quantes hores ha jugat cada jugador a cada joc.

    ??? success "Solució"
        1. **1:1**. Clau forana `capital_id` a la taula `paisos`, amb `UNIQUE`.
        2. **1:N**. Clau forana `autor_id` a la taula `llibres`.
        3. **N:M**. Taula intermèdia `llibres_autors` (<u>llibre_id, autor_id</u>).
        4. **1:N**. Clau forana `client_id` a la taula `comandes`.
        5. **N:M amb atribut**. Taula intermèdia `partides` (<u>jugador_id, videojoc_id</u>, hores). Les hores no són ni del jugador ni del joc, sinó de la relació entre tots dos.

        Fixa't que els casos 2 i 3 parlen d'autors i llibres però tenen cardinalitats diferents: depèn del que digui l'enunciat, és a dir, de la realitat que volem representar.

!!! example "Exercici 5.3. Dissenya"
    Per a cada un d'aquests sistemes d'informació, fes el **diagrama E-R** i el **model relacional**: identifica les taules, els camps amb el seu tipus de dada, les claus primàries i les claus foranes. Si creus que falta algun camp necessari, afegeix-lo.

    1. **Sabates Ràpides**, una sabateria en línia. Vol guardar els productes (model, talla, color, preu i estoc), els clients i les comandes, amb el detall de cada comanda i l'estat de l'enviament.
    2. **Club Esportiu Tramuntana**. Vol gestionar els socis (nom, edat, contacte), les activitats que ofereix (nom, horari, entrenador) i les inscripcions dels socis a les activitats.
    3. **Acadèmia d'idiomes**. Vol registrar els estudiants (nom, nivell, contacte), els cursos (nom, nivell, horari, professor) i les matrícules dels estudiants als cursos, amb la qualificació obtinguda.
    4. **Concessionari de motos**. Vol guardar les motos (marca, model, any, preu, característiques), els clients (nom, adreça, contacte) i les vendes (moto, client i data).
    5. **Restaurant**. Vol gestionar els plats del menú (nom, ingredients, preu), les reserves (client, nombre de comensals, data i hora) i les comandes a domicili (plats, adreça i estat).

    ??? success "Solució orientativa del club esportiu"
        - **socis** (<u>soci_id</u>, nom, data_naixement, telefon, correu)
        - **entrenadors** (<u>entrenador_id</u>, nom, telefon)
        - **activitats** (<u>activitat_id</u>, nom, dia_setmana, hora_inici, *entrenador_id* → entrenadors)
        - **inscripcions** (<u>*soci_id* → socis, *activitat_id* → activitats</u>, data_inscripcio)

        ```mermaid
        erDiagram
            SOCI ||--o{ INSCRIPCIO : "fa"
            ACTIVITAT ||--o{ INSCRIPCIO : "rep"
            ENTRENADOR ||--o{ ACTIVITAT : "dirigeix"
        ```

        Decisions que convé justificar:

        - Guardam la **data de naixement** i no l'edat, perquè l'edat canvia cada any i es pot calcular.
        - L'**entrenador** és una entitat pròpia i no un simple camp de text, perquè un entrenador pot dirigir diverses activitats i en volem guardar dades.
        - La relació entre socis i activitats és **N:M**: un soci es pot inscriure a moltes activitats i una activitat té molts socis. Per això cal la taula `inscripcions`.

        Hi ha altres dissenys correctes. Per exemple, si una activitat té diversos horaris a la setmana, caldria una taula `horaris`.

    ??? success "Pista per a la sabateria"
        Una comanda pot tenir molts productes, i un producte apareix a moltes comandes. Necessitaràs una taula `linies_comanda` (<u>comanda_id, producte_id</u>, quantitat, preu_unitari). Per què convé guardar el preu a la línia de comanda si ja és a la taula de productes? Pensa què passa si el preu del producte canvia l'any que ve.

### 5.4.5. Casos especials: relacions reflexives, amb atributs i ternàries

Els diagrames reals tenen sovint relacions que no encaixen en el cas més simple d'«una entitat A es relaciona amb una entitat B».

**Relacions reflexives.** Una entitat es relaciona amb ella mateixa. En el model relacional, la clau forana apunta a **la mateixa taula**:

- 1:N reflexiva. Cada alumne pot tenir un tutor entre iguals, que també és un alumne, i un tutor en pot acompanyar diversos: **alumnes** (<u>alumne_id</u>, nom, *tutor_id* → alumnes). El `tutor_id` és `NULL` per als alumnes que no en tenen.
- N:M reflexiva. En una xarxa social, un usuari segueix molts usuaris i és seguit per molts. Cal una taula intermèdia amb **dues** claus foranes cap a la mateixa taula: **seguiments** (<u>*seguidor_id* → usuaris, *seguit_id* → usuaris</u>, data).

```mermaid
erDiagram
    ALUMNE |o--o{ ALUMNE : "és tutor de"
    USUARI ||--o{ SEGUIMENT : "segueix"
    USUARI ||--o{ SEGUIMENT : "és seguit"
```

**Relacions amb atributs.** Hi ha dades que no són de cap de les dues entitats, sinó de la relació entre elles. La nota no és de l'alumne (en té moltes) ni de l'assignatura (en té moltes): és de la parella alumne-assignatura. Per això, en el model relacional, va a la taula intermèdia: **notes** (<u>*alumne_id*, *assignatura_id*</u>, nota). Al diagrama E-R amb peu de gall, la relació N:M amb atributs es dibuixa com una entitat més, `NOTA`, com ja has vist a l'apartat 5.4.3.

**Relacions ternàries.** De vegades una relació uneix **tres** entitats alhora. Per fer l'horari, no n'hi ha prou de saber quines assignatures fa cada professor i quins grups té cada assignatura: cal saber **quin professor** fa **quina assignatura** a **quin grup** (la Física de 1BA la pot fer una professora i la de 1BB, un altre). Es converteix en una taula amb les tres claus foranes:

- **docencia** (<u>*professor_id* → professors, *assignatura_id* → assignatures, *grup_id* → grups</u>, hores_setmana)

!!! warning "Una ternària no són tres binàries"
    Si en lloc de la taula `docencia` es fessin tres taules de dues claus (professor-assignatura, assignatura-grup i professor-grup), es perdria informació: sabríem que la Joana fa Física i que té el 1BA, però no si al 1BA hi fa Física o una altra assignatura.

!!! example "Exercici 5.4. Casos especials"
    Indica de quin tipus és cada relació (reflexiva 1:N, reflexiva N:M, N:M amb atributs o ternària) i escriu-ne el model relacional:

    1. Cada empleat d'una empresa té un cap, que també és un empleat. Els caps poden tenir molts empleats.
    2. A un torneig d'escacs, cada partida enfronta dos jugadors. Es vol guardar la data i el resultat.
    3. Un hotel guarda quin client ocupa quina habitació en quina data.
    4. Una botiga guarda la quantitat de cada producte que hi ha a cada magatzem.
    5. A una xarxa d'amics, l'amistat és mútua: si n'Aina és amiga d'en Biel, en Biel és amic de n'Aina.

    ??? success "Solució"
        1. **Reflexiva 1:N**: **empleats** (<u>empleat_id</u>, nom, *cap_id* → empleats). El cap de l'empresa té `cap_id` a `NULL`.
        2. **Reflexiva N:M amb atributs**: **jugadors** (<u>jugador_id</u>, nom) i **partides** (<u>partida_id</u>, *blanques_id* → jugadors, *negres_id* → jugadors, data, resultat). Té clau pròpia perquè dos jugadors es poden enfrontar moltes vegades.
        3. **Ternària**: **estades** (<u>*client_id* → clients, *habitacio_id* → habitacions, data</u>). La data forma part de la clau perquè el mateix client pot tornar a la mateixa habitació un altre dia. (Si la data no fos una entitat, es pot considerar una N:M amb atribut; el resultat en taules és el mateix.)
        4. **N:M amb atributs**: **estoc** (<u>*producte_id* → productes, *magatzem_id* → magatzems</u>, quantitat).
        5. **Reflexiva N:M**: **amistats** (<u>*usuari1_id* → usuaris, *usuari2_id* → usuaris</u>, data). Com que és mútua, n'hi ha prou de guardar cada parella una vegada, per exemple amb la regla que `usuari1_id` sigui més petit que `usuari2_id`, que es pot imposar amb un `CHECK`.

### 5.4.6. Dibuixar el diagrama amb MySQL Workbench

Els diagrames es poden fer a mà, però una eina permet corregir-los fàcilment i, a més, generar la base de dades directament. MySQL Workbench, el client que faràs servir a la unitat 6, inclou un editor de diagrames que fa servir la notació de peu de gall:

1. **File → New Model** crea un model buit. A la part de dalt, fes doble clic a **Add Diagram**.
2. Amb l'eina de taula de la barra vertical de l'esquerra, fes clic a l'espai de dibuix per afegir una taula. Fes-hi doble clic per editar-ne el nom i les columnes al panell de baix: per a cada columna, tria el tipus de dada i marca **PK** (clau primària), **NN** (*not null*), **UQ** (*unique*) o **AI** (*auto increment*) quan calgui.
3. Amb les eines de relació de la mateixa barra (**1:1**, **1:n**, **n:m**), fes clic primer a la taula del costat «molts» i després a la de l'altre costat. Workbench afegeix la clau forana tot sol; amb l'eina **n:m**, crea també la taula intermèdia.
4. Quan el diagrama està acabat, **Database → Forward Engineer…** crea la base de dades al servidor a partir del model.
5. A l'inrevés, **Database → Reverse Engineer…** dibuixa el diagrama d'una base de dades que ja existeix. És molt útil per entendre una base de dades que no has fet tu.

!!! tip "Altres eines"
    Si no tens Workbench instal·lat, pots fer els diagrames amb [draw.io](https://www.drawio.com/) (té una biblioteca de formes «Entity Relation»), amb [dbdiagram.io](https://dbdiagram.io/), que els genera a partir d'un text, o amb [Mermaid](https://mermaid.js.org/syntax/entityRelationshipDiagram.html), el llenguatge amb què s'han fet els diagrames d'aquesta pàgina.

!!! example "Exercici 5.5. Del diagrama a la base de dades, i tornada"
    1. Carrega [`institut.sql`](fitxers/institut.sql) al teu servidor (apartat 6.1.1 de la [unitat 6](u6-sql-consultes.md)) i fes-ne enginyeria inversa amb **Database → Reverse Engineer…**. Compara el diagrama que obtens amb el de l'apartat 5.4.3: quines diferències de notació hi veus?
    2. Dibuixa amb Workbench el diagrama del club esportiu de l'exercici 5.3 i genera'n la base de dades amb **Forward Engineer**. Revisa l'SQL que et proposa abans d'executar-lo: hi reconeixes les claus primàries i foranes?

    ??? success "Pistes"
        1. Workbench mostra les columnes amb icones (una clau per a la clau primària, un rombe per a les columnes normals) i el tipus de dada al costat. Les línies de les claus foranes poden ser contínues (relació **identificadora**: la clau forana forma part de la clau primària, com a `notes`) o discontínues (**no identificadora**, com `alumnes.grup_id`). La lògica de la cardinalitat és la mateixa que la del diagrama de l'apartat 5.4.3.
        2. L'SQL generat conté un `CREATE TABLE` per a cada taula amb `PRIMARY KEY` i `FOREIGN KEY ... REFERENCES ...`. Són les mateixes instruccions que aprendràs a escriure a mà a la segona part de la unitat 6.

### 5.4.7. Diagrama E-R i diagrama de classes UML

A les unitats [3](u3-poo-classes.md) i [4](u4-poo-herencia.md) vas fer diagrames de classes UML per dissenyar programes en Java. S'assemblen molt als diagrames E-R (caixes amb atributs i línies amb cardinalitats), però **modelen coses diferents**, i convé no confondre'ls:

| | Diagrama E-R | Diagrama de classes UML |
| --- | --- | --- |
| Què representa | Les **dades** que es guarden a la base de dades | Les **classes** d'un programa: dades i comportament |
| Conté mètodes | No | Sí |
| Com es relacionen dos elements | Amb **claus foranes** que guarden l'identificador de l'altre | Amb **referències** a objectes: un atribut de tipus `Grup` o una `ArrayList<Alumne>` |
| Relacions N:M | Necessiten una **taula intermèdia** | Es poden representar amb una llista a cada classe, sense classe intermèdia |
| Herència | El model relacional no en té (s'ha de simular) | És un mecanisme bàsic (`extends`) |
| Identificador | Clau primària obligatòria | Cap: cada objecte ja és únic a la memòria |

El mateix exemple, un grup amb alumnes, en totes dues notacions:

```mermaid
erDiagram
    GRUP |o--o{ ALUMNE : "té"
    GRUP {
        int grup_id PK
        string nom
    }
    ALUMNE {
        int alumne_id PK
        string nom
        int grup_id FK
    }
```

```mermaid
classDiagram
    Grup "1" o-- "0..*" Alumne
    class Grup {
        -String nom
        -ArrayList~Alumne~ alumnes
        +afegeix(Alumne a) void
        +mitjana() double
    }
    class Alumne {
        -String nom
        -double nota
        +getNota() double
    }
```

Fixa't en la direcció: a la base de dades, és l'**alumne** qui guarda el `grup_id`; al programa, és el **grup** qui té la llista d'alumnes (encara que també podria ser a l'inrevés, o totes dues coses). Quan un programa en Java treballa amb una base de dades (ho faràs a la unitat 8), cal fer la traducció entre aquests dos mons: cada fila es converteix en un objecte, i cada clau forana, en una referència.

!!! example "Exercici 5.6. D'un diagrama a l'altre"
    1. Passa a diagrama E-R i a model relacional el diagrama de classes de la biblioteca del [repte 3.1](u3-poo-classes.md#37-reptes) (`Biblioteca` i `Exemplar`, on cada exemplar pot estar prestat a un alumne). Pensa: necessites una taula per a la `Biblioteca` si n'hi ha només una? I l'alumne, ha de ser un simple text?
    2. Al revés: dibuixa el diagrama de classes UML que correspon a les taules `grups`, `alumnes`, `assignatures` i `notes` de la base de dades `institut`. On posaries la nota?

    ??? success "Solució"
        1. Si només hi ha una biblioteca, no cal cap taula per a ella: la base de dades sencera ja és la biblioteca. L'alumne, en una base de dades, no hauria de ser un text, sinó una entitat pròpia, i el préstec, una relació amb dates:
            - **alumnes** (<u>alumne_id</u>, nom)
            - **exemplars** (<u>codi</u>, titol)
            - **prestecs** (<u>prestec_id</u>, *codi* → exemplars, *alumne_id* → alumnes, data_prestec, data_retorn)

            A la classe Java, `prestatA` només guardava el préstec actual; la base de dades, en canvi, pot guardar l'**historial** de tots els préstecs. És una diferència habitual: les bases de dades solen guardar més història que els objectes d'un programa.
        2. Una opció és una classe `Nota` amb un atribut `double valor` i referències a un `Alumne` i a una `Assignatura`, i que `Alumne` tengui una `ArrayList<Nota>`. Una altra opció és que `Alumne` tengui un `HashMap<Assignatura, Double>`. Totes dues són correctes; el que no pot ser és posar la nota com a atribut d'`Alumne` o d'`Assignatura`, pel mateix motiu que a la base de dades: és de la parella.

## 5.5. Integritat de les dades

Un SGBD no només guarda dades: també impedeix que n'entrin de **incorrectes o contradictòries**. Això és la **integritat**, i n'hi ha de tres tipus:

| Tipus | Què garanteix | Com es defineix |
| --- | --- | --- |
| **D'entitat** | Cada fila es pot identificar: la clau primària no es repeteix ni és nul·la | `PRIMARY KEY` |
| **Referencial** | Les claus foranes apunten a files que existeixen | `FOREIGN KEY … REFERENCES …` |
| **De domini** | Els valors són vàlids per a cada camp | El tipus de dada, `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` |

Per exemple, amb la integritat referencial activada, l'SGBD **no deixa**:

- Inserir un alumne amb `grup_id = 99` si no existeix el grup 99.
- Esborrar el grup 1 mentre hi hagi alumnes que hi pertanyen.

Quan es defineix la clau forana es pot triar què ha de passar en aquest darrer cas: impedir-ho (l'opció per defecte), esborrar també els alumnes en cascada (`ON DELETE CASCADE`) o deixar el seu grup en blanc (`ON DELETE SET NULL`).

!!! example "Exercici 5.7. Quina restricció?"
    Quina restricció posaries a cada camp de la base de dades `institut`?

    1. El correu d'un alumne no es pot repetir.
    2. La nota ha d'estar entre 0 i 10.
    3. Tot alumne ha de tenir nom.
    4. Les hores setmanals d'una assignatura, si no s'indiquen, són 3.
    5. No es pot posar una nota a un alumne que no existeix.

    ??? success "Solució"
        1. `UNIQUE`. 2. `CHECK (nota BETWEEN 0 AND 10)`. 3. `NOT NULL`. 4. `DEFAULT 3`. 5. `FOREIGN KEY (alumne_id) REFERENCES alumnes(alumne_id)`: és integritat referencial.

## 5.6. Normalització

Una base de dades pot funcionar i, tot i així, estar mal dissenyada. El símptoma més habitual és la **redundància**: la mateixa informació repetida a diversos llocs. La redundància provoca **anomalies**:

| Anomalia | Exemple, amb una única taula de notes que també guarda el nom i el grup de cada alumne |
| --- | --- |
| D'actualització | Si un alumne canvia de grup, s'ha de canviar a totes les seves files. Si se n'oblida alguna, les dades es contradiuen |
| D'inserció | No es pot registrar un alumne nou fins que no tengui cap nota |
| D'eliminació | Si s'esborren les notes d'un alumne, desapareix tota la informació sobre ell |

La **normalització** és el procés de reorganitzar les taules seguint unes regles, les **formes normals**, perquè cada dada es guardi una sola vegada i al lloc adequat. Cada forma normal inclou les anteriors.

### 5.6.1. Primera forma normal (1FN)

**Cada cel·la conté un sol valor**, indivisible (atòmic): no s'hi poden guardar llistes.

Aquesta taula **no** compleix la 1FN, perquè el camp `assignatures` conté llistes:

| alumne_id | nom | grup | assignatures |
| --- | --- | --- | --- |
| 1 | Aina | 1BA | PTD I, Matemàtiques I |
| 2 | Biel | 1BA | PTD I |

Per complir-la, cada parella alumne-assignatura passa a ser una fila:

| alumne_id | nom | grup | assignatura |
| --- | --- | --- | --- |
| 1 | Aina | 1BA | PTD I |
| 1 | Aina | 1BA | Matemàtiques I |
| 2 | Biel | 1BA | PTD I |

### 5.6.2. Segona forma normal (2FN)

Compleix la 1FN i, a més, **tots els camps que no formen part de la clau depenen de la clau sencera**, no només d'una part. Només pot fallar quan la clau primària està formada per diversos camps.

A la taula anterior, la clau és (<u>alumne_id, assignatura</u>), perquè és la combinació que no es repeteix. Però `nom` i `grup` depenen només de l'alumne, no de l'assignatura: per això l'Aina i el seu grup es repeteixen. Es divideix en dues taules:

**alumnes** (<u>alumne_id</u>, nom, grup)

| alumne_id | nom | grup |
| --- | --- | --- |
| 1 | Aina | 1BA |
| 2 | Biel | 1BA |

**matricules** (<u>alumne_id, assignatura</u>)

| alumne_id | assignatura |
| --- | --- |
| 1 | PTD I |
| 1 | Matemàtiques I |
| 2 | PTD I |

### 5.6.3. Tercera forma normal (3FN)

Compleix la 2FN i, a més, **cap camp que no forma part de la clau depèn d'un altre camp que tampoc no en forma part**. És a dir, no hi ha dependències «encadenades».

Suposa que afegim el tutor de cada grup a la taula `alumnes`:

| alumne_id | nom | grup | tutor |
| --- | --- | --- | --- |
| 1 | Aina | 1BA | Marta Coll |
| 2 | Biel | 1BA | Marta Coll |
| 4 | Dani | 1BB | Pere Llull |

El tutor no depèn de l'alumne, sinó del **grup**: `alumne_id` → `grup` → `tutor`. Per això es repeteix per a cada alumne del grup, i si el 1BA canvia de tutora, s'ha de canviar a moltes files. Es resol amb una taula per als grups:

- **alumnes** (<u>alumne_id</u>, nom, *grup* → grups)
- **grups** (<u>grup</u>, tutor)

!!! tip "Una regla per recordar-ho"
    Una manera clàssica de resumir les tres formes normals: cada camp ha de dependre **de la clau** (1FN), **de tota la clau** (2FN) i **de res més que la clau** (3FN).

!!! info "Desnormalitzar a consciència"
    De vegades es trenca una forma normal **a propòsit**, normalment per fer més ràpides consultes molt freqüents. Per exemple, guardar el total d'una comanda encara que es pugui calcular a partir de les línies. És acceptable si es fa sabent-ho, es justifica i es controla que les dades no es contradiguin.

!!! example "Exercici 5.8. Normalitza"
    Una botiga en línia guarda totes les comandes en aquesta taula. Indica quines formes normals incompleix i normalitza-la fins a la 3FN.

    | comanda_id | data | client | correu_client | productes |
    | --- | --- | --- | --- | --- |
    | 1 | 2026-10-02 | Laura Pons | laura@exemple.cat | Ratolí (12 €) x1, Teclat (35 €) x1 |
    | 2 | 2026-10-05 | Marc Vich | marc@exemple.cat | Ratolí (12 €) x2 |
    | 3 | 2026-10-07 | Laura Pons | laura@exemple.cat | Auriculars (25 €) x1 |

    ??? success "Solució"
        - **No compleix la 1FN**: la columna `productes` conté llistes, i cada element barreja nom, preu i quantitat.
        - Després de passar-la a 1FN (una fila per producte de cada comanda), **tampoc no compliria la 2FN**: la `data` i el client depenen només de la comanda, no del producte; i el preu depèn només del producte.
        - **Ni la 3FN**: el `correu_client` depèn del client, no de la comanda.

        Disseny normalitzat:

        - **clients** (<u>client_id</u>, nom, correu)
        - **productes** (<u>producte_id</u>, nom, preu)
        - **comandes** (<u>comanda_id</u>, data, *client_id* → clients)
        - **linies_comanda** (<u>*comanda_id* → comandes, *producte_id* → productes</u>, quantitat, preu_unitari)

        El `preu_unitari` de cada línia és una desnormalització justificada: guarda el preu que tenia el producte **el dia de la compra**, que no ha de canviar encara que després en pugi el preu.

## 5.7. Repte

!!! example "Repte 5.1. La base de dades de la biblioteca"
    La biblioteca de l'institut vol informatitzar els préstecs. Vol saber quins llibres té (títol, autors, editorial, any, ISBN), de quins llibres té més d'un exemplar, quins alumnes i professors s'emporten llibres, i quan els tornen. Un usuari no pot tenir més de tres llibres alhora.

    1. Fes l'anàlisi: quines entitats, atributs i relacions hi ha? Quines preguntes hauria de poder respondre la base de dades?
    2. Dibuixa el diagrama E-R.
    3. Passa'l al model relacional, amb tipus de dada, claus i restriccions.
    4. Comprova que compleix la 3FN.
    5. Quina regla no es pot garantir només amb el disseny de les taules? Com es podria controlar?

    A la [unitat 6](u6-sql-taules.md) crearàs aquesta base de dades.

    ??? success "Solució orientativa"
        **Entitats**: autor, llibre, exemplar (cada còpia física), usuari i préstec.

        ```mermaid
        erDiagram
            AUTOR ||--o{ LLIBRE_AUTOR : "escriu"
            LLIBRE ||--o{ LLIBRE_AUTOR : "és escrit per"
            LLIBRE ||--|{ EXEMPLAR : "té"
            EXEMPLAR ||--o{ PRESTEC : "es presta en"
            USUARI ||--o{ PRESTEC : "fa"
        ```

        **Model relacional**:

        - **autors** (<u>autor_id</u>, nom)
        - **llibres** (<u>llibre_id</u>, titol, editorial, any_publicacio, isbn `UNIQUE`)
        - **llibres_autors** (<u>*llibre_id* → llibres, *autor_id* → autors</u>)
        - **exemplars** (<u>exemplar_id</u>, *llibre_id* → llibres)
        - **usuaris** (<u>usuari_id</u>, nom, llinatges, tipus, correu): `tipus` només pot ser «alumne» o «professor»
        - **prestecs** (<u>prestec_id</u>, *exemplar_id* → exemplars, *usuari_id* → usuaris, data_prestec, data_retorn): la data de retorn és `NULL` mentre el llibre no s'ha tornat

        Claus del disseny:

        - **Llibre i exemplar són entitats diferents.** El llibre és l'obra; l'exemplar, la còpia que es presta. Amb una sola taula, el títol i els autors es repetirien per a cada còpia (incompliria la 2FN o la 3FN).
        - Llibres i autors tenen una relació **N:M**, perquè hi ha llibres amb diversos autors.
        - El préstec relaciona un **exemplar** (no un llibre) amb un usuari, i un mateix exemplar es pot prestar moltes vegades. Per això té clau artificial pròpia: la parella exemplar-usuari es pot repetir en dates diferents.
        - Alumnes i professors poden anar a una sola taula `usuaris` amb un camp `tipus`, perquè la biblioteca en guarda les mateixes dades.

        **La regla que el disseny no garanteix**: «màxim tres llibres alhora». Les restriccions d'una taula comproven cada fila per separat, però aquesta regla depèn de quantes files pendents té l'usuari. S'ha de controlar des de l'aplicació o amb un *trigger*, que s'estudia a la unitat 8 (SQL avançat).

## 5.8. Exercicis de repàs

Exercicis per repassar el vocabulari, el disseny i la normalització.

!!! example "Repàs 5.1. Vocabulari"
    En aquesta taula `llibres`, indica quants camps i quants registres hi ha, quin camp pot fer de clau primària i quin tipus de dada triaries per a cada camp.

    | llibre_id | titol | any | preu |
    | --- | --- | --- | --- |
    | 1 | La plaça del Diamant | 1962 | 12.50 |
    | 2 | Mort de dama | 1931 | 9.95 |
    | 3 | Bearn | 1961 | 11.00 |

    ??? success "Solució"
        Quatre camps i tres registres. La clau primària és `llibre_id`. Tipus: `llibre_id`, `INT`; `titol`, `VARCHAR`; `any`, `INT` (o `YEAR`); `preu`, `DECIMAL(5,2)`, perquè un preu ha de ser exacte.

!!! example "Repàs 5.2. Bona o mala clau primària?"
    Raona si cada camp seria una bona clau primària per a una taula d'alumnes.

    1. El nom.
    2. El correu electrònic.
    3. La data de naixement.
    4. Un número d'expedient que assigna el centre.

    ??? success "Solució"
        1: no, es repeteix. 2: és únic, però pot canviar i hi ha alumnes que no en tenen; no és recomanable. 3: no, es pot repetir. 4: sí; és únic, no canvia i no és cap dada personal sensible. És una clau artificial.

!!! example "Repàs 5.3. Clau primària o clau forana?"
    En aquest esquema, indica les claus primàries i les claus foranes, i a quina taula apunta cada clau forana.

    - **equips** (equip_id, nom, ciutat)
    - **jugadors** (jugador_id, nom, dorsal, equip_id)
    - **partits** (partit_id, data, equip_local_id, equip_visitant_id)

    ??? success "Solució"
        Claus primàries: `equip_id`, `jugador_id` i `partit_id`. Claus foranes: `jugadors.equip_id`, `partits.equip_local_id` i `partits.equip_visitant_id`, totes tres cap a `equips`. Una taula pot tenir dues claus foranes cap a la mateixa taula.

!!! example "Repàs 5.4. Quina cardinalitat?"
    Indica si cada relació és 1:1, 1:N o N:M.

    1. Un equip té molts jugadors; cada jugador juga en un sol equip.
    2. Un pacient pot visitar molts metges, i cada metge atén molts pacients.
    3. Cada cotxe té una sola matrícula, i cada matrícula és d'un sol cotxe.
    4. Una cançó pot ser a moltes llistes de reproducció, i una llista té moltes cançons.
    5. Una mare pot tenir diversos fills; cada persona té una sola mare biològica.

    ??? success "Solució"
        1: 1:N. 2: N:M. 3: 1:1. 4: N:M. 5: 1:N (i reflexiva, si mares i fills són a la mateixa taula de persones).

!!! example "Repàs 5.5. De la relació a les taules"
    Passa al model relacional les relacions 1, 2 i 4 de l'exercici anterior: escriu les taules amb les seves claus primàries i foranes.

    ??? success "Solució"
        - Relació 1: **equips** (<u>equip_id</u>, nom) i **jugadors** (<u>jugador_id</u>, nom, *equip_id* → equips). La clau forana va a la taula del costat N.
        - Relació 2: **pacients** (<u>pacient_id</u>, nom), **metges** (<u>metge_id</u>, nom) i **visites** (<u>visita_id</u>, *pacient_id* → pacients, *metge_id* → metges, data). Com que un pacient pot visitar el mateix metge moltes vegades, la taula intermèdia té una clau pròpia.
        - Relació 4: **cancons** (<u>canco_id</u>, titol), **llistes** (<u>llista_id</u>, nom) i **llistes_cancons** (<u>*llista_id* → llistes, *canco_id* → cancons</u>, posicio).

!!! example "Repàs 5.6. Dissenya: una clínica veterinària"
    Una clínica veterinària vol guardar els propietaris (nom, telèfon), les seves mascotes (nom, espècie, data de naixement) i les visites que fa cada mascota (data, motiu, preu), cada una atesa per un veterinari (nom, número de col·legiat). Fes el diagrama E-R i el model relacional.

    ??? success "Solució"
        ```mermaid
        erDiagram
            PROPIETARI ||--o{ MASCOTA : "té"
            MASCOTA ||--o{ VISITA : "fa"
            VETERINARI ||--o{ VISITA : "atén"
        ```

        - **propietaris** (<u>propietari_id</u>, nom, telefon)
        - **mascotes** (<u>mascota_id</u>, nom, especie, data_naixement, *propietari_id* → propietaris)
        - **veterinaris** (<u>veterinari_id</u>, nom, num_collegiat `UNIQUE`)
        - **visites** (<u>visita_id</u>, data, motiu, preu, *mascota_id* → mascotes, *veterinari_id* → veterinaris)

        La visita és, en realitat, una relació N:M entre mascotes i veterinaris amb atributs propis (data, motiu i preu).

!!! example "Repàs 5.7. Quina integritat es trenca?"
    Indica quin tipus d'integritat (d'entitat, referencial o de domini) incompleix cada operació sobre la base de dades `institut`.

    1. Inserir una nota de 14.
    2. Inserir un alumne amb `grup_id = 30`.
    3. Inserir un segon grup amb `grup_id = 1`.
    4. Esborrar el professor 1, que imparteix una assignatura.
    5. Inserir un alumne sense nom.

    ??? success "Solució"
        1: de domini (`CHECK`). 2: referencial (no existeix el grup 30). 3: d'entitat (clau primària repetida). 4: referencial (l'assignatura quedaria apuntant a un professor inexistent). 5: de domini (`NOT NULL`).

!!! example "Repàs 5.8. Quina forma normal incompleix?"
    Indica quina forma normal incompleix cada taula i per què.

    1. **clients** (<u>client_id</u>, nom, telefons), on `telefons` conté valors com «971111111, 600222333».
    2. **notes** (<u>alumne_id, assignatura_id</u>, nota, nom_alumne).
    3. **empleats** (<u>empleat_id</u>, nom, departament_id, nom_departament).

    ??? success "Solució"
        1. La **1FN**: una cel·la conté una llista de valors.
        2. La **2FN**: `nom_alumne` depèn només d'una part de la clau (`alumne_id`), no de la clau sencera.
        3. La **3FN**: `nom_departament` no depèn de l'empleat, sinó de `departament_id`, que no és la clau.

!!! example "Repàs 5.9. Normalitza"
    Un videoclub guarda els lloguers en aquesta taula. Normalitza-la fins a la tercera forma normal.

    | lloguer_id | data | soci | telefon_soci | pellicules |
    | --- | --- | --- | --- | --- |
    | 1 | 2026-11-02 | Pau Mir | 600111222 | Up (animació), Alien (ciència-ficció) |
    | 2 | 2026-11-05 | Neus Sard | 600333444 | Up (animació) |

    ??? success "Solució"
        - **socis** (<u>soci_id</u>, nom, telefon)
        - **generes** (<u>genere_id</u>, nom)
        - **pellicules** (<u>pellicula_id</u>, titol, *genere_id* → generes)
        - **lloguers** (<u>lloguer_id</u>, data, *soci_id* → socis)
        - **lloguers_pellicules** (<u>*lloguer_id* → lloguers, *pellicula_id* → pellicules</u>)

        La columna `pellicules` trencava la 1FN (una llista, i a més barrejava títol i gènere). El telèfon depèn del soci, no del lloguer (3FN), i el gènere depèn de la pel·lícula. La taula de gèneres evita escriure el mateix gènere de maneres diferents.

!!! example "Repàs 5.10. Anomalies"
    Amb la taula original del videoclub de l'exercici anterior, posa un exemple d'anomalia d'actualització, un d'inserció i un d'eliminació.

    ??? success "Solució"
        - **Actualització**: si en Pau canvia de telèfon, s'ha de canviar a tots els seus lloguers; si se n'oblida un, hi haurà dos telèfons diferents.
        - **Inserció**: no es pot donar d'alta un soci nou fins que no llogui alguna pel·lícula.
        - **Eliminació**: si s'esborra el lloguer 2, es perden totes les dades de la Neus.

!!! example "Repàs 5.11. Entitat o atribut?"
    En una aplicació de gestió d'un institut, digues si cada element hauria de ser una entitat (una taula) o un atribut d'una altra entitat, i per què: el telèfon d'un alumne, el departament d'un professor, l'aula on es fa una classe, el color dels ulls d'un alumne, el tutor d'un grup.

    ??? success "Solució"
        - **Telèfon de l'alumne**: atribut, si n'hi ha un per alumne. Si n'hi pot haver diversos (el de la mare, el del pare...), passa a ser una entitat a part, per complir la 1FN.
        - **Departament**: entitat, si se'n volen guardar dades (cap de departament, pressupost...) o evitar escriure'l de maneres diferents; atribut si només és un nom.
        - **Aula**: entitat, perquè té dades pròpies (capacitat, ordinadors) i moltes classes s'hi fan.
        - **Color dels ulls**: atribut (i, en una base de dades d'un institut, una dada que no s'hauria de guardar: només s'han de guardar les dades necessàries).
        - **Tutor del grup**: no és ni entitat nova ni text: és una relació 1:1 o 1:N entre `grups` i l'entitat `professors` que ja existeix.

!!! example "Repàs 5.12. Llegeix el diagrama"
    Escriu el model relacional que correspon a aquest diagrama i explica amb paraules què vol dir cada línia.

    ```mermaid
    erDiagram
        CLIENT ||--o{ COMANDA : "fa"
        COMANDA ||--|{ LINIA : "conté"
        PRODUCTE ||--o{ LINIA : "apareix a"
        CATEGORIA ||--o{ PRODUCTE : "agrupa"
    ```

    ??? success "Solució"
        - **clients** (<u>client_id</u>, nom, correu)
        - **categories** (<u>categoria_id</u>, nom)
        - **productes** (<u>producte_id</u>, nom, preu, *categoria_id* → categories)
        - **comandes** (<u>comanda_id</u>, data, *client_id* → clients)
        - **linies** (<u>*comanda_id* → comandes, *producte_id* → productes</u>, quantitat, preu_unitari)

        Un client fa zero o més comandes, i cada comanda és d'un sol client. Cada comanda conté **una o més** línies (`|{`: una comanda buida no té sentit). Un producte apareix en zero o més línies. Una categoria agrupa zero o més productes, i cada producte és d'una sola categoria. Els atributs no surten al diagrama; els de la solució són raonables, però en podries haver posat d'altres.

!!! example "Repàs 5.13. Troba els errors de disseny"
    Un company ha dissenyat aquesta base de dades per a un gimnàs. Troba'n almenys quatre problemes i proposa'n una versió corregida.

    - **socis** (<u>nom</u>, edat, telefon, activitats)
    - **activitats** (<u>activitat_id</u>, nom, monitor, telefon_monitor)
    - **pagaments** (data, soci, import)

    ??? success "Solució"
        1. `nom` com a clau primària de `socis`: es pot repetir.
        2. `edat` en lloc de data de naixement: canvia cada any.
        3. `activitats` dins `socis` és una llista: incompleix la 1FN. La relació socis-activitats és N:M i necessita una taula intermèdia.
        4. `telefon_monitor` depèn del monitor, no de l'activitat: incompleix la 3FN. Cal una taula de monitors.
        5. `pagaments` no té clau primària, i `soci` hauria de ser una clau forana, no un nom.

        Versió corregida: **socis** (<u>soci_id</u>, nom, data_naixement, telefon), **monitors** (<u>monitor_id</u>, nom, telefon), **activitats** (<u>activitat_id</u>, nom, *monitor_id* → monitors), **inscripcions** (<u>*soci_id* → socis, *activitat_id* → activitats</u>), **pagaments** (<u>pagament_id</u>, *soci_id* → socis, data, import).

!!! example "Repàs 5.14. Tipus de dada"
    Tria el tipus de dada de MySQL més adequat per a cada camp i justifica els casos dubtosos: codi postal, preu d'un producte, data i hora d'una comanda, nombre d'unitats en estoc, descripció llarga d'un producte, si un usuari ha acceptat les condicions, telèfon, nota d'un examen (amb dos decimals).

    ??? success "Solució"
        - Codi postal: `CHAR(5)` o `VARCHAR(5)`, **no** `INT`: `07009` perdria el zero inicial, i no s'hi fan operacions.
        - Preu: `DECIMAL(8,2)`, perquè ha de ser exacte.
        - Data i hora de la comanda: `DATETIME`.
        - Unitats en estoc: `INT`.
        - Descripció llarga: `TEXT`.
        - Condicions acceptades: `BOOLEAN`.
        - Telèfon: `VARCHAR(15)`, pel mateix motiu que el codi postal, i perquè pot dur `+34`.
        - Nota: `DECIMAL(4,2)`.

!!! example "Repàs 5.15. Esborrar en cascada?"
    Per a cada clau forana, digues què hauria de passar si s'esborra la fila a què apunta: impedir-ho, esborrar en cascada (`ON DELETE CASCADE`) o posar-la a `NULL` (`ON DELETE SET NULL`). Justifica-ho.

    1. `linies_comanda.comanda_id`, quan s'esborra una comanda.
    2. `alumnes.grup_id`, quan s'esborra un grup.
    3. `prestecs.usuari_id`, quan s'esborra un usuari de la biblioteca.
    4. `alumnes.tutor_id` (tutor entre iguals), quan s'esborra l'alumne tutor.

    ??? success "Solució"
        1. **Cascada**: les línies no tenen sentit sense la seva comanda.
        2. **Posar a `NULL`** o **impedir-ho**: l'alumne continua existint encara que el grup desaparegui. Si tot alumne ha de tenir grup (`NOT NULL`), cal impedir-ho fins que se'ls hagi canviat de grup.
        3. **Impedir-ho**: l'historial de préstecs és informació important (per exemple, si no ha tornat un llibre). Abans d'esborrar un usuari s'han de resoldre els seus préstecs.
        4. **Posar a `NULL`**: l'alumne tutelat continua existint, només es queda sense tutor.

        No hi ha una resposta única: depèn de les regles de cada organització. El que importa és decidir-ho a consciència durant el disseny.

!!! example "Repàs 5.16. Dissenya: el cinema"
    Un cinema té diverses sales, cada una amb un nombre de fileres i de seients per filera. Cada dia fa diverses sessions: una pel·lícula a una sala, en una data i hora. Els clients compren entrades, i cada entrada correspon a un seient concret d'una sessió. Fes el diagrama E-R i el model relacional. Com evitaries que es venguin dues entrades del mateix seient per a la mateixa sessió?

    ??? success "Solució"
        ```mermaid
        erDiagram
            PELLICULA ||--o{ SESSIO : "es projecta a"
            SALA ||--o{ SESSIO : "acull"
            SESSIO ||--o{ ENTRADA : "té"
            CLIENT ||--o{ ENTRADA : "compra"
        ```

        - **pellicules** (<u>pellicula_id</u>, titol, durada_minuts, edat_minima)
        - **sales** (<u>sala_id</u>, nom, fileres, seients_per_filera)
        - **sessions** (<u>sessio_id</u>, *pellicula_id* → pellicules, *sala_id* → sales, data_hora, preu)
        - **clients** (<u>client_id</u>, nom, correu)
        - **entrades** (<u>entrada_id</u>, *sessio_id* → sessions, *client_id* → clients, filera, seient)

        Per evitar la doble venda, la combinació (`sessio_id`, `filera`, `seient`) ha de ser `UNIQUE`. Que el número de filera i de seient existeixin realment a la sala, en canvi, no es pot comprovar amb una restricció d'una sola taula: s'ha de controlar des de l'aplicació o amb un *trigger*.

!!! example "Repàs 5.17. Dissenya: la xarxa social de l'institut"
    Una xarxa social interna vol guardar els usuaris (nom d'usuari únic, nom, data d'alta), les publicacions (text, data, autor), els *m'agrada* (quin usuari ha fet *m'agrada* a quina publicació) i qui segueix qui. Fes el model relacional.

    ??? success "Solució"
        - **usuaris** (<u>usuari_id</u>, nom_usuari `UNIQUE`, nom, data_alta)
        - **publicacions** (<u>publicacio_id</u>, *autor_id* → usuaris, text, data_hora)
        - **m_agrada** (<u>*usuari_id* → usuaris, *publicacio_id* → publicacions</u>, data_hora)
        - **seguiments** (<u>*seguidor_id* → usuaris, *seguit_id* → usuaris</u>, data)

        La clau composta de `m_agrada` impedeix que un usuari faci dues vegades *m'agrada* a la mateixa publicació. `seguiments` és una N:M reflexiva. Un `CHECK (seguidor_id <> seguit_id)` impediria que un usuari se seguís a si mateix.

!!! example "Repàs 5.18. Normalitza: les excursions"
    L'institut guarda les excursions en aquesta taula. Indica quines formes normals incompleix i normalitza-la.

    | excursio_id | data | lloc | professor_responsable | departament_professor | alumnes_inscrits |
    | --- | --- | --- | --- | --- | --- |
    | 1 | 2026-03-12 | Serra de Tramuntana | Marta Coll | Biologia | Aina, Biel, Carla |
    | 2 | 2026-04-20 | Palma (Museu) | Pere Llull | Història | Aina, Dani |

    ??? success "Solució"
        - **1FN**: `alumnes_inscrits` és una llista.
        - **3FN**: `departament_professor` depèn del professor, no de l'excursió.

        - **professors** (<u>professor_id</u>, nom, departament)
        - **alumnes** (<u>alumne_id</u>, nom)
        - **excursions** (<u>excursio_id</u>, data, lloc, *responsable_id* → professors)
        - **inscripcions_excursio** (<u>*excursio_id* → excursions, *alumne_id* → alumnes</u>, autoritzacio_signada)

        A la taula d'inscripcions s'hi pot afegir un atribut de la relació que abans no cabia enlloc: si la família ha signat l'autorització.

!!! example "Repàs 5.19. Normalitza: el campionat"
    Normalitza fins a la 3FN aquesta taula d'un campionat de futbol sala escolar, on la clau és (<u>partit_id, jugador_id</u>).

    | partit_id | data | equip_local | equip_visitant | jugador_id | nom_jugador | equip_jugador | gols |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | 1 | 2026-02-03 | 1BA | 1BB | 7 | Toni | 1BA | 2 |
    | 1 | 2026-02-03 | 1BA | 1BB | 12 | Sara | 1BB | 1 |
    | 2 | 2026-02-10 | 1BB | 2BA | 12 | Sara | 1BB | 3 |

    ??? success "Solució"
        Compleix la 1FN, però **no la 2FN**: `data`, `equip_local` i `equip_visitant` depenen només de `partit_id`; `nom_jugador` i `equip_jugador`, només de `jugador_id`. Només `gols` depèn de la clau sencera.

        - **equips** (<u>equip_id</u>, nom)
        - **jugadors** (<u>jugador_id</u>, nom, *equip_id* → equips)
        - **partits** (<u>partit_id</u>, data, *local_id* → equips, *visitant_id* → equips)
        - **gols** (<u>*partit_id* → partits, *jugador_id* → jugadors</u>, gols)

!!! example "Repàs 5.20. Desnormalitzar o no?"
    Raona si aquestes decisions són desnormalitzacions justificades o errors de disseny:

    1. Guardar a la taula `comandes` el total de la comanda, encara que es pugui calcular sumant les línies.
    2. Guardar a la taula `alumnes` el nom del grup a més del `grup_id`.
    3. Guardar a cada línia de factura el preu del producte el dia de la venda.
    4. Guardar l'edat de l'usuari a més de la data de naixement.

    ??? success "Solució"
        1. **Justificable**: el total es consulta molt sovint i una comanda tancada ja no canvia. S'ha de garantir que es calculi quan es tanca la comanda.
        2. **Error**: no aporta res (el nom s'obté amb el `grup_id`) i, si el grup canvia de nom, les dades es contradiuen.
        3. **Necessari**: no és ben bé una redundància, perquè el preu del dia de la venda és una dada diferent del preu actual.
        4. **Error**: l'edat canvia cada any i quedaria desactualitzada; es calcula a partir de la data de naixement.

!!! example "Repàs 5.21. Herència a la base de dades"
    En un programa Java tens les classes `Persona`, `Alumne extends Persona` (amb grup) i `Professor extends Persona` (amb departament). El model relacional no té herència. Proposa dues maneres de guardar-les en taules i digues un avantatge i un inconvenient de cada una.

    ??? success "Solució"
        1. **Una sola taula** **persones** (<u>persona_id</u>, nom, tipus, grup_id, departament): és senzilla i fàcil de consultar, però té moltes cel·les buides (els professors no tenen grup) i no es pot posar `NOT NULL` a `grup_id`.
        2. **Una taula per a cada classe**: **persones** (<u>persona_id</u>, nom), **alumnes** (<u>*persona_id* → persones</u>, *grup_id* → grups) i **professors** (<u>*persona_id* → persones</u>, departament). No hi ha cel·les buides i cada taula té les seves restriccions, però per obtenir totes les dades d'un alumne cal combinar dues taules (amb un `JOIN`, que veuràs a la unitat 6).

        Hi ha una tercera opció: només les taules `alumnes` i `professors`, cada una amb totes les columnes, incloses les comunes. És la del repte 5.1 a l'inrevés: allà alumnes i professors anaven a una sola taula `usuaris` perquè la biblioteca en guarda les mateixes dades.

!!! example "Repàs 5.22. La clau composta"
    A la taula **notes** (<u>alumne_id, assignatura_id</u>, nota), respon:

    1. Per què cap dels dos camps no pot ser, tot sol, la clau primària?
    2. Què impedeix aquesta clau?
    3. Si l'institut vol guardar les notes de les tres avaluacions, què ha de canviar?

    ??? success "Solució"
        1. Perquè un alumne té notes de moltes assignatures (`alumne_id` es repeteix) i una assignatura té notes de molts alumnes (`assignatura_id` es repeteix). Només la parella és única.
        2. Que un alumne tengui dues notes de la mateixa assignatura.
        3. Cal afegir l'avaluació a la clau: (<u>alumne_id, assignatura_id, avaluacio</u>, nota). Si no, la segona avaluació no es podria guardar.

!!! example "Repàs 5.23. Explica-ho"
    Respon breument:

    1. Per què és millor guardar la informació en diverses taules relacionades que en una de sola?
    2. Què és una relació N:M i per què necessita una taula intermèdia?
    3. Quina diferència hi ha entre un diagrama E-R i un diagrama de classes UML?
    4. Què vol dir que una taula està en tercera forma normal?
    5. Quina diferència hi ha entre integritat d'entitat i integritat referencial?

    ??? success "Solució"
        1. Perquè cada dada es guarda una sola vegada: s'eviten les repeticions i les contradiccions (anomalies d'actualització, d'inserció i d'eliminació).
        2. Una relació on cada element de cada costat es pot relacionar amb molts de l'altre. Una clau forana només pot guardar un valor, així que cap de les dues taules no pot guardar la relació: cal una tercera taula amb una fila per a cada parella.
        3. L'E-R modela les dades que es guarden i es relacionen amb claus foranes; el de classes modela un programa: dades i mètodes, i relacions amb referències a objectes.
        4. Que és en 2FN i cap atribut que no és de la clau no depèn d'un altre atribut que tampoc no ho és: cada dada depèn de la clau, de tota la clau i de res més que la clau.
        5. La d'entitat garanteix que cada fila es pot identificar (clau primària única i no nul·la); la referencial, que les claus foranes apunten a files que existeixen.

---

!!! quote "Fonts"
    Unitat elaborada a partir de [«Tema 4. Bases de datos relacionales»](https://lopegonzalez.es/eso-y-bachillerato/programacion-y-computacion-2o-bachillerato/tema-4-bases-de-datos-relacionales/) de Lope González Vázquez ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca)) i del curs en vídeo [«Hello SQL»](https://youtu.be/OuJerKzV5T0) de Brais Moure (MoureDev), al qual s'enllaça per lliçons. Canvis respecte de Lope: traducció al català, exemples basats en una base de dades d'un institut, i taules i diagrames refets en català (no s'han reproduït les imatges originals). L'exercici 5.3 adapta els cinc supòsits de l'«Ejercicio 4.1» de Lope, amb noms nous. Són propis: la diferència entre claus naturals i artificials, els casos especials (relacions reflexives, amb atributs i ternàries), l'apartat de MySQL Workbench, la comparació amb els diagrames de classes UML, la classificació dels SGBD, la notació del diagrama E-R i les regles de pas al model relacional, l'apartat d'integritat, la tercera forma normal i la desnormalització, la resta d'exercicis, el repte i totes les solucions.
