# Projecte del 2n trimestre. Una base de dades per a un cas real

En aquest projecte fareu, de principi a fi, el que fa un equip que informatitza una organització: escoltar què necessita, **dissenyar** la base de dades (unitat 5), **crear-la** i omplir-la (unitat 6, part II) i demostrar que respon les preguntes que l'organització li vol fer (unitat 6, parts I i II).

| Fitxa del projecte | |
| --- | --- |
| **Agrupament** | Parelles (o individual, si el professor ho indica) |
| **Requisits previs** | [Unitat 5](u5-model-er.md) i [unitat 6](u6-sql-consultes.md) completa, incloent-hi `JOIN` |
| **Eines** | MySQL Workbench o phpMyAdmin (les mateixes de la unitat 6) i una eina per dibuixar el diagrama E-R (paper, draw.io, dbdiagram.io o Mermaid) |
| **Durada** | 8 sessions (setmanes del 8 al 19 de març) |
| **Relació amb el currículum** | PTD II, criteri 3.1 (dissenyar bases de dades que assegurin la integritat i la consistència de les dades, complint les formes normals) i sabers de consulta i manipulació de dades amb SQL |

!!! abstract "Què heu de lliurar"
    1. El **document de disseny** (PDF): descripció del cas, requisits, diagrama E-R, model relacional i justificació de la normalització.
    2. El fitxer **`nom_del_projecte.sql`**, que crea la base de dades des de zero i la omple amb dades de prova.
    3. El fitxer **`consultes.sql`**, amb les consultes numerades i comentades.
    4. La **declaració d'ús de la IA** (al final del document).
    5. Una **demostració** de 5 minuts a classe, a la darrera sessió.

!!! tip "Plantilla del document de disseny"
    Descarregau la plantilla en format [ODT (LibreOffice)](fitxers/plantilla-projecte-2t.odt) o [DOCX (Word, Google Docs)](fitxers/plantilla-projecte-2t.docx). Té un apartat per a cada fase (anàlisi, diagrama E-R, model relacional i normalització, script i proves de les restriccions, consultes), la declaració d'ús de la IA i la llista de comprovació. Ompliu-la a mesura que avançau, sessió a sessió, i exportau-la a PDF per lliurar-la.

## P.1. Requisits tècnics mínims

La vostra base de dades ha de tenir:

- **Entre 5 i 8 taules**, totes amb clau primària.
- Almenys **dues relacions 1:N** i **una relació N:M** (amb la taula intermèdia corresponent). Es valora que alguna relació tengui atributs propis.
- Claus foranes declarades amb `FOREIGN KEY`.
- Almenys **tres restriccions diferents** a part de les claus: `NOT NULL`, `UNIQUE`, `CHECK` o `DEFAULT`.
- Un disseny en **tercera forma normal** (3FN), justificat al document.
- **Dades de prova inventades**: com a mínim 10 files a les taules principals i 15 a la taula on hi hagi més moviment (préstecs, reserves, partits…). Han de ser variades perquè les consultes donin resultats interessants: algun valor nul, algun registre sense relació (un client que no ha comprat res, un producte que no s'ha venut mai).

I el fitxer de consultes ha de tenir **almenys 15 consultes**, cadascuna precedida d'un comentari amb la pregunta en català, que cobreixin:

| Tipus | Mínim |
| --- | --- |
| `SELECT` amb `WHERE`, `ORDER BY`, `LIKE`, `BETWEEN` o `IN` | 4 |
| Funcions d'agregació (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) | 2 |
| `GROUP BY` (almenys una amb `HAVING`) | 3 |
| `JOIN` de dues taules | 2 |
| `JOIN` de tres o més taules | 1 |
| `LEFT JOIN` per trobar registres sense relació | 1 |
| `CASE` o `IFNULL` | 1 |
| `UPDATE` i `DELETE` (un de cada, amb `WHERE`) | 2 |

!!! warning "Dades inventades, sempre"
    Encara que el cas sigui real (el club on jugau, la botiga del vostre poble), **les dades han de ser inventades**. No hi poseu noms, telèfons, correus ni adreces de persones reals. Per als correus, feis servir el domini `exemple.cat`, com a la base de dades `institut`.

## P.2. Casos per triar

Triau un d'aquests casos o proposau-ne un de propi, que haurà d'aprovar el professor a la primera sessió. Dues parelles del mateix grup no poden fer el mateix cas. El cas de l'[exemple resolt](#p4-exemple-resolt-la-protectora-danimals) (protectora d'animals) i el de la biblioteca de la unitat 5 no es poden triar.

| Cas | Què ha de poder respondre la base de dades |
| --- | --- |
| **Club esportiu** | Equips per categoria, jugadors de cada equip, partits i resultats, golejadors, classificació, quotes pagades i pendents. |
| **Taller de reparació de mòbils** | Clients, aparells, reparacions (estat, data d'entrada i de lliurament), peces usades en cada reparació i el seu cost. |
| **Banc d'aliments** | Donants, productes i dates de caducitat, entrades i sortides de magatzem, entitats que reben els lots. |
| **Festival de música** | Grups, escenaris, horaris d'actuació, entrades venudes per dia, treballadors i torns. |
| **Torneig de videojocs** | Jugadors, equips, jocs, partides (qui contra qui, resultat), rànquing per joc. |
| **Hort escolar** | Parcel·les, cultius, grups que se n'ocupen, tasques fetes (reg, sembra, collita) i quilos collits. |
| **Escola de música** | Alumnes, professors, instruments, classes setmanals, aules i préstec d'instruments. |
| **Lloguer de bicicletes** | Bicicletes i el seu estat, estacions, clients, lloguers (sortida, arribada, minuts) i incidències. |

!!! tip "Com saber si un cas és prou bo"
    Abans de triar, escriviu cinc preguntes que l'organització faria a la base de dades («quins clients no han tornat la bicicleta?», «quin equip ha fet més gols?»). Si les cinc preguntes només afecten una o dues taules, el cas és massa petit: ampliau-lo o canviau-lo.

## P.3. Fases i calendari

```mermaid
flowchart LR
    A[1. Anàlisi] --> B[2. Diagrama E-R] --> C[3. Model relacional i 3FN] --> D[4. Script SQL i dades] --> E[5. Consultes] --> F[6. Demostració]
    D -. errors de disseny .-> B
```

| Sessió | Fase | Què heu de tenir en acabar la sessió |
| --- | --- | --- |
| 1 | Tria i anàlisi | Cas aprovat pel professor. Descripció del cas (un paràgraf), llista d'entitats i atributs, i les **deu preguntes** que ha de respondre la base de dades. |
| 2 | Diagrama E-R | Diagrama amb totes les entitats, atributs, relacions i cardinalitats. **Revisió del professor** abans de continuar. |
| 3 | Model relacional i normalització | Llista de taules amb tipus de dada, claus primàries, claus foranes i restriccions. Justificació de les tres formes normals. |
| 4 | Script de creació | `CREATE TABLE` de totes les taules. L'script s'executa sense errors des de zero. |
| 5 | Dades de prova | `INSERT` de totes les taules, amb casos especials (nuls, registres sense relació). Comprovar que les restriccions rebutgen dades incorrectes. |
| 6 | Consultes (I) | Consultes d'una taula, agregació i `GROUP BY`. |
| 7 | Consultes (II) | `JOIN`, `LEFT JOIN`, `CASE`, `UPDATE` i `DELETE`. Document acabat. |
| 8 | Demostració | Lliurament i demostració de 5 minuts: carregar l'script, mostrar el diagrama i executar tres consultes que triarà el professor. |

!!! warning "No passeu a l'SQL sense el vistiplau del diagrama"
    Un error de disseny descobert a la sessió 6 obliga a refer taules, dades i consultes. Per això, a la sessió 2 el professor revisa el diagrama de cada parella. Si l'heu de canviar després, apuntau al document què heu canviat i per què: també és part de la feina.

### Fase 1. Anàlisi

- Descriviu l'organització: què fa, qui farà servir la base de dades i per a què.
- Feis la llista d'**entitats** (coses de les quals es guarden dades) i dels seus **atributs**. Per a cada atribut, pensau si pot faltar (serà `NULL`) o si no es pot repetir (`UNIQUE`).
- Escriviu les **deu preguntes** que la base de dades ha de poder respondre. Seran la base de les consultes de les fases 5 i 6.
- Apuntau les **regles** de l'organització: «una bicicleta no es pot llogar si està en reparació», «un jugador només pot ser d'un equip». Algunes es podran garantir amb el disseny i altres no (vegeu el repte 5.1 de la unitat 5).

### Fase 2. Diagrama E-R

- Dibuixau el diagrama amb la notació de peu de gall de la [unitat 5](u5-model-er.md#543-el-diagrama-entitat-relacio).
- Per a cada relació, escriviu la frase que la llegeix en els dos sentits: «cada equip té un o molts jugadors; cada jugador és d'un sol equip».
- Si una dada no és de cap de les dues entitats sinó de la relació (la nota, els minuts, el resultat), és una **relació amb atributs** i anirà a la taula intermèdia.

### Fase 3. Model relacional i normalització

- Aplicau les regles de pas del diagrama al model relacional (unitat 5, apartat 5.4.4).
- Per a cada taula, indicau els tipus de dada (`INT`, `VARCHAR(n)`, `DATE`, `DECIMAL(p,d)`…) i les restriccions.
- Justificau la 3FN amb una frase per forma normal: no hi ha llistes dins les cel·les (1FN); a les taules amb clau composta, cap atribut depèn només d'una part de la clau (2FN); cap atribut depèn d'un altre atribut que no sigui la clau (3FN).

### Fases 4 i 5. Script SQL i dades

- Començau l'script amb `DROP DATABASE IF EXISTS`, `CREATE DATABASE` i `USE`, com els fitxers de la unitat 6. Així es pot executar tantes vegades com vulgueu.
- Creau primer les taules que no depenen de ningú i després les que tenen claus foranes. Inseriu les dades en el mateix ordre.
- **Provau les restriccions**: intentau inserir una fila que incompleixi un `CHECK`, una clau forana que no existeix i un valor repetit en una columna `UNIQUE`. Copiau al document l'error que dona el SGBD (aquestes proves **no** van al fitxer `.sql` final, perquè l'aturarien).

### Fase 6. Consultes

- Cada consulta va precedida d'un comentari amb el número i la pregunta: `-- C07. Quins jugadors no han marcat cap gol?`
- Comprovau a mà algun resultat. Si una consulta de «quants» dona un nombre que no quadra amb les dades que heu inserit, hi ha un error a la consulta o a les dades.
- Les consultes `UPDATE` i `DELETE` van al final, perquè modifiquen les dades. Abans d'executar-les, feis el `SELECT` amb el mateix `WHERE` per veure quines files canviaran.

## P.4. Exemple resolt: la protectora d'animals

Aquest exemple mostra el nivell que s'espera, amb un cas que **no es pot triar**. Descarrega [`protectora.sql`](fitxers/protectora.sql) i carrega'l com els fitxers de la unitat 6: el necessitaràs per als [exercicis de preparació](#p5-exercicis-de-preparacio).

### Anàlisi

Una protectora d'animals vol deixar el full de càlcul on ho apunta tot. Recull cans, moixos i conills; en guarda el nom, l'espècie, el sexe, la data de naixement (si se sap), el pes i el dia que varen arribar. Té voluntaris que passegen els animals: vol saber qui passeja quin animal, quin dia i quanta estona. Quan un animal s'adopta, guarda les dades de la persona adoptant i la data.

Algunes de les preguntes que ha de respondre: quins animals esperen adopció i des de quan, quants minuts ha dedicat cada voluntari, quins animals no ha passejat ningú, quants dies tarden en ser adoptats.

### Diagrama E-R

```mermaid
erDiagram
    ESPECIE ||--o{ ANIMAL : "classifica"
    ANIMAL ||--o| ADOPCIO : "és adoptat en"
    ADOPTANT ||--|{ ADOPCIO : "fa"
    VOLUNTARI ||--o{ PASSEJADA : "fa"
    ANIMAL ||--o{ PASSEJADA : "rep"
    ESPECIE {
        int especie_id PK
        string nom
    }
    ANIMAL {
        int animal_id PK
        string nom
        int especie_id FK
        char sexe
        date data_naixement
        date data_entrada
        decimal pes_kg
    }
    ADOPTANT {
        int adoptant_id PK
        string nom
        string llinatges
        string correu
        string municipi
    }
    ADOPCIO {
        int adopcio_id PK
        int animal_id FK
        int adoptant_id FK
        date data_adopcio
    }
    VOLUNTARI {
        int voluntari_id PK
        string nom
        string llinatges
        string telefon
        date data_alta
    }
    PASSEJADA {
        int voluntari_id PK, FK
        int animal_id PK, FK
        date data PK
        int minuts
    }
```

Lectura de les relacions:

- Cada animal és d'**una** espècie; cada espècie té zero o molts animals.
- Cada animal té **zero o una** adopció (encara pot esperar); cada adopció és d'un sol animal.
- Cada adoptant fa **una o més** adopcions (només es guarda qui ha adoptat); cada adopció la fa un sol adoptant.
- Voluntaris i animals tenen una relació **N:M amb atributs** (data i minuts): és la taula `passejades`.

### Model relacional

- **especies** (<u>especie_id</u>, nom `UNIQUE`)
- **animals** (<u>animal_id</u>, nom, *especie_id* → especies, sexe `CHECK ('M','F')`, data_naixement, data_entrada `NOT NULL`, pes_kg `CHECK > 0`)
- **adoptants** (<u>adoptant_id</u>, nom, llinatges, correu `UNIQUE`, municipi)
- **adopcions** (<u>adopcio_id</u>, *animal_id* → animals `UNIQUE`, *adoptant_id* → adoptants, data_adopcio)
- **voluntaris** (<u>voluntari_id</u>, nom, llinatges, telefon `UNIQUE`, data_alta)
- **passejades** (<u>*voluntari_id* → voluntaris, *animal_id* → animals, data</u>, minuts `CHECK > 0`)

### Decisions de disseny justificades

- **L'espècie és una taula** i no un text dins `animals`: així no hi pot haver «Ca», «ca» i «Cans» com a valors diferents, i afegir una espècie nova no demana tocar cap animal.
- **No hi ha cap columna «estat»** (disponible / adoptat) a `animals`: es pot deduir de si l'animal té una fila a `adopcions`. Guardar-la seria una dada redundant que podria contradir l'altra.
- `adopcions.animal_id` és `UNIQUE`: un animal no es pot adoptar dues vegades. És una relació 1:1 entre animal i adopció, i per això la clau forana no es pot repetir (unitat 5, regla 4). Si la protectora vol registrar devolucions i segones adopcions, s'hauria de treure aquesta restricció.
- La clau primària de `passejades` és composta (voluntari, animal, data): un voluntari no pot registrar dues passejades del mateix animal el mateix dia. És una simplificació acceptable per a aquest cas.
- **3FN**: totes les cel·les tenen un sol valor (1FN). L'única clau composta és la de `passejades`, i `minuts` depèn de la clau sencera, no d'una part (2FN). Cap atribut depèn d'un altre atribut no clau: el nom de l'espècie és a `especies`, no a `animals` (3FN).

### Script i proves de les restriccions

El fitxer [`protectora.sql`](fitxers/protectora.sql) crea les sis taules i hi insereix 3 espècies, 14 animals, 5 voluntaris, 5 adoptants, 6 adopcions i 15 passejades. Hi ha casos especials a posta: dos animals sense data de naixement, una voluntària sense cap passejada i un adoptant registrat que encara no ha adoptat cap animal.

Proves de les restriccions (executades amb MariaDB; a MySQL els missatges són semblants):

| Prova | Resultat |
| --- | --- |
| `INSERT INTO animals (...) VALUES ('Prova', 1, 'X', ...)` | Error: falla el `CHECK` de `sexe` |
| Tornar a adoptar l'animal 2 | Error 1062: entrada duplicada per a `animal_id` |
| Repetir la passejada (1, 1, '2026-02-01') | Error 1062: entrada duplicada per a la clau primària |
| `DELETE FROM adoptants WHERE adoptant_id = 1` | Error 1451: no es pot esborrar una fila pare, perquè té adopcions |

### Un parell de consultes de mostra

```sql
-- C01. Quins animals esperen adopció, des del que fa més temps que hi és?
SELECT a.nom, a.data_entrada
FROM animals a
LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
WHERE ad.adopcio_id IS NULL
ORDER BY a.data_entrada;
```

| nom | data_entrada |
| --- | --- |
| Brut | 2026-01-15 |
| Toc | 2026-03-20 |
| Rufo | 2026-06-02 |
| Cotó | 2026-08-14 |
| Tigre | 2026-09-09 |
| Fosca | 2026-10-01 |
| Bolet | 2026-10-20 |
| Sal | 2026-11-05 |

```sql
-- C02. Quantes passejades i quants minuts ha fet cada voluntari (també els que no n'han fet cap)?
SELECT CONCAT(v.nom, ' ', v.llinatges) AS voluntari,
       COUNT(p.animal_id) AS passejades,
       IFNULL(SUM(p.minuts), 0) AS minuts
FROM voluntaris v
LEFT JOIN passejades p ON v.voluntari_id = p.voluntari_id
GROUP BY v.voluntari_id, v.nom, v.llinatges
ORDER BY minuts DESC;
```

| voluntari | passejades | minuts |
| --- | --- | --- |
| Marga Ribas Font | 6 | 255 |
| Toni Coll Amer | 4 | 175 |
| Sara Pons Vich | 3 | 100 |
| Nil Rosselló Mas | 2 | 75 |
| Paula Femenia Roca | 0 | 0 |

Fixau-vos en dos detalls de la segona consulta: `COUNT(p.animal_id)` (i no `COUNT(*)`) dona 0 a la voluntària sense passejades, perquè no compta els nuls; i `IFNULL` canvia el `NULL` de la suma per un 0.

## P.5. Exercicis de preparació

Aquests exercicis es fan sobre `protectora.sql` i són un bon entrenament abans d'escriure les vostres consultes. Estan graduats: ★ bàsic, ★★ mitjà, ★★★ repte. Tornau a carregar el fitxer si heu fet proves que han canviat les dades.

### Disseny

!!! example "P.1 ★ Llegir el diagrama"
    Respon a partir del diagrama E-R de l'exemple:

    1. Pot haver-hi un animal sense espècie?
    2. Pot un adoptant adoptar tres animals?
    3. Pot un animal tenir dues adopcions?
    4. Per què `PASSEJADA` és una entitat del diagrama i no una simple línia entre `VOLUNTARI` i `ANIMAL`?

    ??? success "Solució"
        1. **No**: l'extrem `||` del costat d'`ESPECIE` vol dir «exactament una», i la columna és `NOT NULL`.
        2. **Sí**: un adoptant fa una o moltes adopcions (`|{`). A les dades, l'adoptant 2 n'ha fet dues.
        3. **No**: el costat d'`ADOPCIO` és `o|` (zero o una), i a la taula `animal_id` és `UNIQUE`.
        4. Perquè és una relació **N:M amb atributs** (data i minuts). Al model relacional es converteix en una taula intermèdia, i en notació de peu de gall es dibuixa com una entitat.

!!! example "P.2 ★★ Normalitzar el full de càlcul"
    Abans de la base de dades, la protectora ho apuntava en un full com aquest:

    | animal | especie | adoptant | correu_adoptant | municipi_adoptant | voluntaris |
    | --- | --- | --- | --- | --- | --- |
    | Lluna | Ca | Jaume Serra | jaume.serra@exemple.cat | Palma | Marga, Toni |
    | Sopa | Moix | Jaume Serra | jaume.serra@exemple.cat | Palma | |
    | Mixa | Moix | Clara Miró | clara.miro@exemple.cat | Marratxí | Sara |

    Indica quina forma normal incompleix cada problema i com el resol el disseny de l'exemple: (a) la columna `voluntaris`; (b) el correu i el municipi de Jaume Serra apareixen dues vegades; (c) «Moix» escrit a cada fila.

    ??? success "Solució"
        - **(a)** Una cel·la amb una llista («Marga, Toni») incompleix la **1FN**. Se soluciona amb la taula `passejades`, amb una fila per voluntari, animal i dia.
        - **(b)** El correu i el municipi depenen de l'adoptant, no de l'animal (la clau de cada fila): és una dependència transitiva, que incompleix la **3FN**. Se soluciona amb la taula `adoptants`, i `adopcions` només guarda `adoptant_id`.
        - **(c)** El nom de l'espècie també és una dada que es repeteix i es pot escriure malament. Al disseny és a la taula `especies`, i `animals` només en guarda la clau forana.

!!! example "P.3 ★★★ Ampliar el disseny: vacunes"
    La protectora vol guardar les vacunes posades a cada animal: quina vacuna, quin dia. Un animal pot rebre moltes vacunes, i la mateixa vacuna (per exemple, la de la ràbia) la reben molts d'animals. Un animal pot rebre la mateixa vacuna cada any.

    1. Quin tipus de relació és? Quines taules noves calen?
    2. Escriu els `CREATE TABLE`.
    3. Insereix-hi dues vacunes («Ràbia» i «Polivalent») i aquestes vacunacions: Brut (animal 1), les dues el 20-1-2026; Toc (animal 3), la de la ràbia el 25-3-2026.
    4. Escriu la consulta que mostra animal, vacuna i data, ordenada per data.

    ??? success "Solució"
        1. És una relació **N:M amb atribut** (la data). Calen una taula `vacunes` i una taula intermèdia `vacunacions`. La data ha de formar part de la clau primària: si no, un animal no podria rebre la mateixa vacuna dues vegades.

        ```sql
        CREATE TABLE vacunes (
            vacuna_id INT AUTO_INCREMENT PRIMARY KEY,
            nom VARCHAR(50) NOT NULL UNIQUE
        );

        CREATE TABLE vacunacions (
            animal_id INT,
            vacuna_id INT,
            data DATE,
            PRIMARY KEY (animal_id, vacuna_id, data),
            FOREIGN KEY (animal_id) REFERENCES animals(animal_id),
            FOREIGN KEY (vacuna_id) REFERENCES vacunes(vacuna_id)
        );

        INSERT INTO vacunes (nom) VALUES ('Ràbia'), ('Polivalent');
        INSERT INTO vacunacions VALUES
        (1, 1, '2026-01-20'), (1, 2, '2026-01-20'), (3, 1, '2026-03-25');

        SELECT a.nom AS animal, v.nom AS vacuna, va.data
        FROM vacunacions va
        JOIN animals a ON va.animal_id = a.animal_id
        JOIN vacunes v ON va.vacuna_id = v.vacuna_id
        ORDER BY va.data, a.nom;
        ```

        | animal | vacuna | data |
        | --- | --- | --- |
        | Brut | Polivalent | 2026-01-20 |
        | Brut | Ràbia | 2026-01-20 |
        | Toc | Ràbia | 2026-03-25 |

### Consultes d'una taula i agregació

!!! example "P.4 ★ Cans grossos"
    Mostra el nom i el pes dels cans (espècie 1) de més de 20 kg, del més pesat al més lleuger.

    ??? success "Solució"
        ```sql
        SELECT nom, pes_kg
        FROM animals
        WHERE especie_id = 1 AND pes_kg > 20
        ORDER BY pes_kg DESC;
        ```

        | nom | pes_kg |
        | --- | --- |
        | Toc | 31.20 |
        | Sal | 27.00 |
        | Brut | 24.50 |

!!! example "P.5 ★ Edat desconeguda"
    Quins animals no tenen data de naixement? Mostra'n el nom i la data d'entrada.

    ??? success "Solució"
        ```sql
        SELECT nom, data_entrada
        FROM animals
        WHERE data_naixement IS NULL;
        ```

        | nom | data_entrada |
        | --- | --- |
        | Toc | 2026-03-20 |
        | Sopa | 2026-07-19 |

        Recorda que `= NULL` no funciona: s'ha d'escriure `IS NULL`.

!!! example "P.6 ★ Voluntaris nous"
    Mostra el nom complet (nom i llinatges en una sola columna) i la data d'alta dels voluntaris que es varen donar d'alta el 2026, per ordre d'alta.

    ??? success "Solució"
        ```sql
        SELECT CONCAT(nom, ' ', llinatges) AS voluntari, data_alta
        FROM voluntaris
        WHERE YEAR(data_alta) = 2026
        ORDER BY data_alta;
        ```

        | voluntari | data_alta |
        | --- | --- |
        | Toni Coll Amer | 2026-01-10 |
        | Sara Pons Vich | 2026-02-22 |
        | Nil Rosselló Mas | 2026-06-01 |
        | Paula Femenia Roca | 2026-09-30 |

!!! example "P.7 ★★ Resum dels pesos"
    En una sola consulta, mostra quants animals hi ha en total, el pes mitjà arrodonit a dos decimals i el pes màxim.

    ??? success "Solució"
        ```sql
        SELECT COUNT(*) AS animals,
               ROUND(AVG(pes_kg), 2) AS pes_mitja,
               MAX(pes_kg) AS pes_maxim
        FROM animals;
        ```

        | animals | pes_mitja | pes_maxim |
        | --- | --- | --- |
        | 14 | 11.45 | 31.20 |

        Aquest pes mitjà barreja cans i conills, i per això diu poc. A l'exercici següent separaràs per espècie.

!!! example "P.8 ★★ Classificar per mida"
    Mostra el nom, el pes i la mida de cada ca: «petit» si pesa menys de 10 kg, «mitjà» si en pesa menys de 20 i «gran» si no. Ordena per pes.

    ??? success "Solució"
        ```sql
        SELECT nom, pes_kg,
               CASE
                   WHEN pes_kg < 10 THEN 'petit'
                   WHEN pes_kg < 20 THEN 'mitjà'
                   ELSE 'gran'
               END AS mida
        FROM animals
        WHERE especie_id = 1
        ORDER BY pes_kg;
        ```

        | nom | pes_kg | mida |
        | --- | --- | --- |
        | Neula | 8.40 | petit |
        | Lluna | 12.00 | mitjà |
        | Fosca | 15.30 | mitjà |
        | Rufo | 18.75 | mitjà |
        | Brut | 24.50 | gran |
        | Sal | 27.00 | gran |
        | Toc | 31.20 | gran |

        Les condicions del `CASE` es comproven en ordre: un ca de 12 kg no arriba al segon `WHEN` fins que no ha fallat el primer, i per això no cal escriure `pes_kg >= 10 AND pes_kg < 20`.

### Consultes amb diverses taules

!!! example "P.9 ★★ Animals per espècie"
    Quants animals hi ha de cada espècie? Mostra el nom de l'espècie, no el número, de més a menys animals.

    ??? success "Solució"
        ```sql
        SELECT e.nom AS especie, COUNT(*) AS animals
        FROM animals a
        JOIN especies e ON a.especie_id = e.especie_id
        GROUP BY e.especie_id, e.nom
        ORDER BY animals DESC;
        ```

        | especie | animals |
        | --- | --- |
        | Ca | 7 |
        | Moix | 5 |
        | Conill | 2 |

!!! example "P.10 ★★ Llistat d'adopcions"
    Mostra, per a cada adopció, el nom de l'animal, la seva espècie, la data i el nom complet de l'adoptant, per ordre de data.

    ??? success "Solució"
        Necessites quatre taules: `adopcions` és el centre, i d'aquí vas a `animals`, d'`animals` a `especies` i d'`adopcions` a `adoptants`.

        ```sql
        SELECT a.nom AS animal, e.nom AS especie, ad.data_adopcio,
               CONCAT(p.nom, ' ', p.llinatges) AS adoptant
        FROM adopcions ad
        JOIN animals a ON ad.animal_id = a.animal_id
        JOIN especies e ON a.especie_id = e.especie_id
        JOIN adoptants p ON ad.adoptant_id = p.adoptant_id
        ORDER BY ad.data_adopcio;
        ```

        | animal | especie | data_adopcio | adoptant |
        | --- | --- | --- | --- |
        | Mixa | Moix | 2026-02-20 | Clara Miró Gual |
        | Lluna | Ca | 2026-03-14 | Jaume Serra Bover |
        | Pinya | Conill | 2026-04-02 | Clara Miró Gual |
        | Garbí | Moix | 2026-06-30 | Pau Alemany Tous |
        | Neula | Ca | 2026-07-12 | Rosa Cerdà Oliver |
        | Sopa | Moix | 2026-09-01 | Jaume Serra Bover |

!!! example "P.11 ★★ Els més passejats"
    Quins animals sumen 100 minuts o més de passejades? Mostra'n el nom i el total, de més a menys.

    ??? success "Solució"
        ```sql
        SELECT a.nom AS animal, SUM(p.minuts) AS minuts
        FROM passejades p
        JOIN animals a ON p.animal_id = a.animal_id
        GROUP BY a.animal_id, a.nom
        HAVING SUM(p.minuts) >= 100
        ORDER BY minuts DESC;
        ```

        | animal | minuts |
        | --- | --- |
        | Brut | 195 |
        | Toc | 125 |
        | Rufo | 105 |

        La condició va a `HAVING` i no a `WHERE` perquè es refereix al total del grup, que no existeix fins que no s'ha agrupat.

!!! example "P.12 ★★ Adopcions per municipi"
    Quantes adopcions s'han fet des de cada municipi dels adoptants? Han d'aparèixer també els municipis amb 0 adopcions. Ordena de més a menys i, en cas d'empat, alfabèticament.

    ??? success "Solució"
        ```sql
        SELECT p.municipi, COUNT(ad.adopcio_id) AS adopcions
        FROM adoptants p
        LEFT JOIN adopcions ad ON p.adoptant_id = ad.adoptant_id
        GROUP BY p.municipi
        ORDER BY adopcions DESC, p.municipi;
        ```

        | municipi | adopcions |
        | --- | --- |
        | Palma | 3 |
        | Marratxí | 2 |
        | Inca | 1 |
        | Llucmajor | 0 |

        Amb `JOIN` en lloc de `LEFT JOIN`, Llucmajor desapareixeria, perquè el seu adoptant encara no ha fet cap adopció.

!!! example "P.13 ★★★ Dies fins a l'adopció"
    La funció `DATEDIFF(data1, data2)` retorna el nombre de dies que hi ha de `data2` a `data1`. Fes-la servir per mostrar, per a cada animal adoptat, quants dies va estar a la protectora, del que menys al que més.

    ??? success "Solució"
        ```sql
        SELECT a.nom, DATEDIFF(ad.data_adopcio, a.data_entrada) AS dies_a_la_protectora
        FROM adopcions ad
        JOIN animals a ON ad.animal_id = a.animal_id
        ORDER BY dies_a_la_protectora;
        ```

        | nom | dies_a_la_protectora |
        | --- | --- |
        | Mixa | 23 |
        | Pinya | 32 |
        | Lluna | 39 |
        | Sopa | 44 |
        | Neula | 62 |
        | Garbí | 87 |

        Compte amb l'ordre dels arguments: `DATEDIFF(a.data_entrada, ad.data_adopcio)` donaria els mateixos nombres en negatiu.

!!! example "P.14 ★★★ Oblidats"
    Quins animals encara esperen adopció **i** no han estat passejats mai? Mostra'n el nom i l'espècie, per ordre alfabètic.

    ??? success "Solució"
        Dos `LEFT JOIN` i dues condicions `IS NULL`: una per a cada cosa que «no hi ha».

        ```sql
        SELECT a.nom, e.nom AS especie
        FROM animals a
        JOIN especies e ON a.especie_id = e.especie_id
        LEFT JOIN passejades p ON a.animal_id = p.animal_id
        LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
        WHERE p.animal_id IS NULL AND ad.adopcio_id IS NULL
        ORDER BY a.nom;
        ```

        | nom | especie |
        | --- | --- |
        | Bolet | Moix |
        | Cotó | Conill |
        | Tigre | Moix |

        La protectora podria fer servir aquesta consulta cada setmana per repartir les passejades. (Els moixos i els conills no se solen passejar, i per això surten tots: una millora del disseny seria indicar quines espècies es passegen.)

!!! example "P.15 ★★★ Percentatge d'adopció per espècie"
    Per a cada espècie, mostra quants animals han entrat, quants s'han adoptat i el percentatge d'adopció arrodonit a enters.

    ??? success "Solució"
        ```sql
        SELECT e.nom AS especie,
               COUNT(a.animal_id) AS entrades,
               COUNT(ad.adopcio_id) AS adopcions,
               ROUND(100 * COUNT(ad.adopcio_id) / COUNT(a.animal_id)) AS percentatge
        FROM especies e
        JOIN animals a ON e.especie_id = a.especie_id
        LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
        GROUP BY e.especie_id, e.nom;
        ```

        | especie | entrades | adopcions | percentatge |
        | --- | --- | --- | --- |
        | Ca | 7 | 2 | 29 |
        | Moix | 5 | 3 | 60 |
        | Conill | 2 | 1 | 50 |

        La clau és que `COUNT(columna)` només compta els valors no nuls: després del `LEFT JOIN`, els animals sense adopció tenen `ad.adopcio_id` nul i no sumen a la columna `adopcions`.

### Modificar dades i integritat

!!! example "P.16 ★ Actualitzar un pes"
    En Sal (animal 14) ha passat pel veterinari i ara pesa 26,40 kg. Actualitza-ho i comprova el canvi.

    ??? success "Solució"
        ```sql
        UPDATE animals SET pes_kg = 26.40 WHERE animal_id = 14;
        SELECT nom, pes_kg FROM animals WHERE animal_id = 14;
        ```

        | nom | pes_kg |
        | --- | --- |
        | Sal | 26.40 |

        Sense el `WHERE`, tots els animals passarien a pesar 26,40 kg.

!!! example "P.17 ★★ Què passarà?"
    Sense executar-les, digues si el SGBD acceptarà cada instrucció i per què. Després comprova-ho.

    1. `INSERT INTO adopcions (animal_id, adoptant_id, data_adopcio) VALUES (2, 3, '2026-12-01');`
    2. `INSERT INTO adopcions (animal_id, adoptant_id, data_adopcio) VALUES (1, 9, '2026-12-01');`
    3. `DELETE FROM adoptants WHERE adoptant_id = 1;`
    4. `DELETE FROM adoptants WHERE adoptant_id = 5;`
    5. `INSERT INTO passejades VALUES (5, 9, '2026-12-01', 0);`

    ??? success "Solució"
        1. **Error**: l'animal 2 (Lluna) ja té una adopció i `animal_id` és `UNIQUE`.
        2. **Error**: no existeix cap adoptant amb identificador 9 (falla la clau forana).
        3. **Error**: l'adoptant 1 té adopcions; esborrar-lo deixaria adopcions que apunten a un adoptant inexistent, i la clau forana ho impedeix.
        4. **S'accepta**: l'adoptant 5 (Llorenç) no té cap adopció, i res no apunta a ell.
        5. **Error**: el `CHECK (minuts > 0)` rebutja una passejada de 0 minuts.

        Les proves 1, 3 i 5 són les que es demanen a la fase 5 del projecte: demostren que les restriccions funcionen. Torna a carregar `protectora.sql` en acabar, perquè la instrucció 4 ha esborrat dades.

!!! example "P.18 ★★★ Esborrar amb cura"
    La voluntària Paula (voluntària 5) es dona de baixa. Escriu primer la consulta que comprova que no té cap passejada registrada i després la instrucció que l'esborra. Per què és important l'ordre?

    ??? success "Solució"
        ```sql
        SELECT v.nom
        FROM voluntaris v
        LEFT JOIN passejades p ON v.voluntari_id = p.voluntari_id
        WHERE p.voluntari_id IS NULL;
        -- Resultat: Paula

        DELETE FROM voluntaris WHERE voluntari_id = 5;
        ```

        Si tengués passejades, el `DELETE` fallaria per la clau forana. Fer abans el `SELECT` permet saber què passarà i decidir: si la protectora vol conservar l'historial de passejades, no s'hauria d'esborrar el voluntari, sinó marcar-lo com a inactiu (per exemple, amb una columna `data_baixa`).

## P.6. Ús de la intel·ligència artificial

Podeu fer servir un assistent d'IA en aquest projecte, però **amb condicions**. El que s'avalua és que sabeu dissenyar i consultar una base de dades; si la IA ho fa per vosaltres, no ho podreu defensar a la demostració, on el professor us demanarà explicar i modificar qualsevol part.

| Ús | Permès? |
| --- | --- |
| Generar **dades de prova inventades** a partir del vostre `CREATE TABLE` (després les revisau: que compleixin les restriccions i tenguin casos especials) | Sí, declarant-ho |
| Demanar que **expliqui un missatge d'error** de l'SQL | Sí, declarant-ho |
| Revisar la **redacció** del document | Sí, declarant-ho |
| Demanar que faci el **diagrama E-R** o el **model relacional** del vostre cas | No |
| Demanar que escrigui les **consultes** a partir de les preguntes | No |

!!! note "Declaració d'ús de la IA (al final del document)"
    Per a cada ús, indicau: quina eina, per a què, què li vàreu demanar (una frase) i què vàreu canviar del que va respondre. Si no l'heu feta servir, escriviu-ho. Un ús permès i no declarat compta com a no permès.

## P.7. Llista de comprovació abans de lliurar

- [ ] L'script `.sql` s'executa **sencer i sense errors** en una connexió on no existeix la base de dades.
- [ ] Hi ha entre 5 i 8 taules, totes amb clau primària, i almenys una relació N:M.
- [ ] Hi ha almenys tres restriccions diferents a part de les claus.
- [ ] Les dades són inventades i inclouen nuls i registres sense relació.
- [ ] El diagrama E-R coincideix amb les taules creades (mateixos noms i cardinalitats).
- [ ] Hi ha 15 consultes o més, numerades i amb la pregunta en un comentari, que cobreixen tots els tipus de la taula de requisits.
- [ ] Heu comprovat a mà el resultat d'almenys tres consultes.
- [ ] El document justifica la 3FN i recull les proves de les restriccions.
- [ ] Hi ha la declaració d'ús de la IA.

## P.8. Rúbrica d'avaluació

Total: **10 punts**. La demostració serveix per confirmar l'autoria: si un membre de la parella no sap explicar una part del projecte, la nota d'aquella part es pot rebaixar per a ell.

| Criteri | Excel·lent | Adequat | Insuficient |
| --- | --- | --- | --- |
| **Anàlisi** (1 punt) | Cas ben descrit, deu preguntes que impliquen diverses taules i regles de l'organització identificades (1) | Cas descrit, però preguntes o regles pobres (0,5) | Cas confús o sense preguntes (0) |
| **Diagrama E-R** (2 punts) | Entitats, atributs, relacions i cardinalitats correctes i justificades; inclou una N:M (2) | Un o dos errors de cardinalitat o d'atributs (1) | Errors greus: falten entitats, relacions sense sentit (0) |
| **Model relacional i normalització** (1,5 punts) | Pas correcte del diagrama a taules, tipus adequats i 3FN justificada (1,5) | Pas correcte amb algun error de tipus o justificació incompleta (0,75) | No compleix la 3FN o no es justifica (0) |
| **Script de creació i restriccions** (1,5 punts) | S'executa sense errors des de zero; claus i tres restriccions o més; proves documentades (1,5) | S'executa amb alguna correcció menor o sense proves documentades (0,75) | No s'executa o no té claus foranes (0) |
| **Dades de prova** (1 punt) | Quantitat suficient, variades i amb casos especials (1) | Suficients però poc variades (0,5) | Insuficients o incoherents (0) |
| **Consultes** (2 punts) | 15 o més, tots els tipus, resultats correctes i comentades (2) | Falten tipus o hi ha 2-3 consultes amb errors (1) | Menys de 10 o moltes incorrectes (0) |
| **Document, demostració i declaració de la IA** (1 punt) | Document clar, demostració fluida i declaració completa (1) | Algun d'aquests elements fluix (0,5) | Sense declaració o sense saber explicar el projecte (0) |

---

!!! quote "Fonts i llicència"
    Projecte elaborat per a aquesta web (enunciat, casos, exemple resolt, exercicis i rúbrica propis), com a aplicació de la [unitat 5](u5-model-er.md) i la [unitat 6](u6-sql-consultes.md), que segueixen el curs [«Hello SQL»](https://youtu.be/OuJerKzV5T0) de Brais Moure (MoureDev). La base de dades `protectora` i totes les seves dades són inventades. Totes les consultes i les proves de les restriccions s'han executat amb MariaDB 10.11 abans de publicar-les. La plantilla del document de disseny és pròpia i s'ha generat amb Pandoc a partir d'un original en Markdown. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
