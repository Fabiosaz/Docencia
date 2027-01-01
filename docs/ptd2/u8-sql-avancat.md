# Unitat 8. SQL avançat i accés des de Python

Amb el que has après a la unitat 6 ja pots crear una base de dades i consultar-la, i a la unitat 7 has après a llegir i escriure fitxers amb Python. En aquesta unitat veuràs les eines que fan servir les aplicacions reals: **vistes** per simplificar consultes, **procediments** i ***triggers*** perquè la mateixa base de dades faci feina, **índexs** per anar més aviat, **transaccions** perquè les operacions no quedin a mitges i, sobretot, com es connecta un **programa en Python** a la base de dades sense obrir la porta a l'**injecció d'SQL**. Acabarem amb **SQLite**, una base de dades dins un sol fitxer que Python ja porta incorporada i que farem servir al projecte del 3r trimestre.

| Fitxa de la unitat | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | Unitat 6: [SQL: consultar i modificar dades](u6-sql-consultes.md) i [SQL: taules i dades relacionades](u6-sql-taules.md). A partir de l'apartat 8.6, Python: funcions, `try`/`except` i els fitxers CSV i JSON de la [unitat 7](u7-fitxers-formats.md) |
| **Entorn** | MySQL Workbench o phpMyAdmin (apartats 8.1-8.5) i Visual Studio Code amb l'extensió de Python (apartats 8.6-8.8) |
| **Vídeo** | [Curs «Hello SQL» de MoureDev](https://youtu.be/OuJerKzV5T0), lliçons 18 a 22 (1 hora i 40 minuts, aproximadament) |
| **Durada orientativa** | 8 sessions |
| **Relació amb el currículum** | PTD II, criteri d'avaluació 3.3 (mètodes d'accés a sistemes gestors de bases de dades relacionals). Sabers: connexions i execució de consultes des del llenguatge de programació. Les vistes, els procediments, els *triggers* i els índexs no apareixen explícitament al currículum i són ampliació |

!!! info "Els fitxers de la unitat"
    Totes les dades són **inventades**. Torna a carregar l'script corresponent cada vegada que vulguis partir de les dades originals.

    | Fitxer | Per a què |
    | --- | --- |
    | [`institut.sql`](fitxers/institut.sql) | La base de dades `institut` de la unitat 6 (MySQL o MariaDB) |
    | [`biblioteca.sql`](fitxers/biblioteca.sql) | La base de dades `biblioteca`: és la solució de l'[exercici 6.10](u6-sql-taules.md#614-relacions-entre-taules), amb una data fixa al darrer préstec perquè els resultats no depenguin del dia. Es fa servir a l'apartat 8.3 i al repte |
    | [`institut_sqlite.sql`](fitxers/institut_sqlite.sql) | La mateixa base de dades `institut`, adaptada a SQLite (apartat 8.7) |

## 8.1. Vistes

> **Vídeo:** [`VIEW`](https://youtu.be/OuJerKzV5T0?t=19663)

A la unitat 6 vas escriure moltes vegades el mateix `JOIN` per veure les notes amb el nom de l'alumne i de l'assignatura. Una **vista** és una consulta guardada amb un nom, que després es fa servir com si fos una taula:

```sql
CREATE VIEW v_notes AS
SELECT a.alumne_id,
       CONCAT(a.nom, ' ', a.llinatges) AS alumne,
       g.nom AS grup,
       s.nom AS assignatura,
       n.nota
FROM notes n
JOIN alumnes a ON n.alumne_id = a.alumne_id
JOIN assignatures s ON n.assignatura_id = s.assignatura_id
LEFT JOIN grups g ON a.grup_id = g.grup_id;
```

```sql
SELECT * FROM v_notes WHERE grup = '1BB' ORDER BY alumne;
```

| alumne_id | alumne | grup | assignatura | nota |
| --- | --- | --- | --- | --- |
| 4 | Dani Oliver Serra | 1BB | Programació i Tractament de Dades I | 6.25 |
| 4 | Dani Oliver Serra | 1BB | Matemàtiques I | 3.50 |
| 4 | Dani Oliver Serra | 1BB | Llengua Catalana i Literatura I | 5.00 |
| 5 | Elena Garcia Ramis | 1BB | Programació i Tractament de Dades I | 7.50 |
| 5 | Elena Garcia Ramis | 1BB | Llengua Catalana i Literatura I | 8.75 |

Una vista **no guarda dades**: cada vegada que la consultes, s'executa la consulta original sobre les dades actuals. Per això, si una nota canvia, la vista ja mostra la nota nova.

Les vistes serveixen per:

- **Simplificar**: les consultes complicades s'escriuen una vegada.
- **Protegir**: es pot donar permís a un usuari per consultar una vista que no mostra certes columnes (per exemple, el correu o la data de naixement) sense donar-li accés a la taula completa.

Per esborrar-la: `DROP VIEW v_notes;`.

!!! example "Exercici 8.1"
    1. Crea la vista `v_notes` de l'exemple.
    2. Crea la vista `v_suspeses`, a partir de `v_notes`, amb l'alumne, el grup, l'assignatura i la nota de totes les notes inferiors a 5.
    3. Fent servir `v_notes`, calcula la mitjana de cada alumne (amb el nom complet), de la més alta a la més baixa.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_suspeses AS
        SELECT alumne, grup, assignatura, nota
        FROM v_notes
        WHERE nota < 5;

        SELECT * FROM v_suspeses;

        SELECT alumne, ROUND(AVG(nota), 2) AS mitjana
        FROM v_notes
        GROUP BY alumne_id, alumne
        ORDER BY mitjana DESC;
        ```

        `v_suspeses` mostra tres notes: Biel Mas Riera (PTD I, 4,75), Dani Oliver Serra (Matemàtiques I, 3,50) i Gemma Sastre Pujol (PTD II, 4,25). Fixa't que una vista es pot construir a partir d'una altra vista.

## 8.2. Procediments emmagatzemats

> **Vídeo:** [`STORED PROCEDURE`](https://youtu.be/OuJerKzV5T0?t=20033)

Un **procediment emmagatzemat** és un bloc d'instruccions SQL guardat a la base de dades amb un nom, que pot rebre **paràmetres**. És l'equivalent d'una funció de Python, però s'executa dins el gestor:

```sql
DELIMITER //
CREATE PROCEDURE p_notes_alumne(IN p_alumne_id INT)
BEGIN
    SELECT assignatura, nota
    FROM v_notes
    WHERE alumne_id = p_alumne_id
    ORDER BY nota DESC;
END//
DELIMITER ;
```

```sql
CALL p_notes_alumne(2);
```

!!! info "Per què `DELIMITER`?"
    Dins el procediment hi ha instruccions que acaben amb `;`. Si el client trobàs aquest `;`, pensaria que la instrucció `CREATE PROCEDURE` ja s'ha acabat i l'enviaria a mitges. `DELIMITER //` canvia temporalment el final d'instrucció a `//`, i `DELIMITER ;` el torna a deixar com estava. És una ordre del client (la consola, Workbench), no de l'SQL. A phpMyAdmin hi ha un camp **Delimitador** davall l'editor d'SQL que fa la mateixa funció.

Per esborrar-lo: `DROP PROCEDURE p_notes_alumne;`.

!!! example "Exercici 8.2"
    Crea el procediment `p_resum_grup`, que rebi el nom d'un grup i mostri, per a cada alumne del grup, el nombre de notes, la mitjana arrodonida a dos decimals i el nombre de suspeses, ordenat per nom. Prova'l amb el grup `'1BA'`.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_resum_grup(IN p_grup VARCHAR(20))
        BEGIN
            SELECT alumne,
                   COUNT(*) AS notes,
                   ROUND(AVG(nota), 2) AS mitjana,
                   SUM(CASE WHEN nota < 5 THEN 1 ELSE 0 END) AS suspeses
            FROM v_notes
            WHERE grup = p_grup
            GROUP BY alumne_id, alumne
            ORDER BY alumne;
        END//
        DELIMITER ;

        CALL p_resum_grup('1BA');
        ```

        | alumne | notes | mitjana | suspeses |
        | --- | --- | --- | --- |
        | Aina Ferrer Pons | 3 | 8.25 | 0 |
        | Biel Mas Riera | 3 | 5.42 | 1 |
        | Carla Vidal Bauzà | 2 | 8.88 | 0 |

        Aquesta és la consulta del repte de la unitat 6 ([SQL: consultar i modificar dades](u6-sql-consultes.md#69-repte)), però ara funciona per a qualsevol grup i sense haver d'escriure a mà els identificadors dels alumnes.

## 8.3. *Triggers*

> **Vídeo:** [`TRIGGER`](https://youtu.be/OuJerKzV5T0?t=18961)

Un ***trigger*** (disparador) és un bloc d'instruccions que s'executa **automàticament** quan passa alguna cosa a una taula: una inserció, una modificació o un esborrat. Es pot executar abans (`BEFORE`) o després (`AFTER`) de l'operació. Dins el *trigger*:

- `NEW` és la fila tal com quedarà (en `INSERT` i `UPDATE`).
- `OLD` és la fila tal com era (en `UPDATE` i `DELETE`).

Un ús habitual és guardar un **historial de canvis**. Per exemple, cada vegada que es modifica una nota, guardam la nota anterior i la nova:

```sql
CREATE TABLE historial_notes (
    historial_id INT AUTO_INCREMENT PRIMARY KEY,
    alumne_id INT NOT NULL,
    assignatura_id INT NOT NULL,
    nota_anterior DECIMAL(4,2),
    nota_nova DECIMAL(4,2),
    data_canvi DATETIME DEFAULT CURRENT_TIMESTAMP
);

DELIMITER //
CREATE TRIGGER tg_historial_notes
AFTER UPDATE ON notes
FOR EACH ROW
BEGIN
    IF NOT (OLD.nota <=> NEW.nota) THEN
        INSERT INTO historial_notes (alumne_id, assignatura_id, nota_anterior, nota_nova)
        VALUES (OLD.alumne_id, OLD.assignatura_id, OLD.nota, NEW.nota);
    END IF;
END//
DELIMITER ;
```

```sql
UPDATE notes SET nota = 5.25 WHERE alumne_id = 2 AND assignatura_id = 1;
SELECT * FROM historial_notes;
```

!!! warning "Compte amb els `NULL` en comparar"
    El *trigger* del vídeo comprova si el correu ha canviat amb `OLD.email <> NEW.email`. Si un dels dos valors és `NULL`, la comparació no dona ni cert ni fals, sinó `NULL`, i el `IF` no s'executa: posar un correu a un usuari que no en tenia **no quedaria registrat**. L'operador `<=>` compara tenint en compte els `NULL` (`NULL <=> NULL` és cert), i per això aquí hem escrit `NOT (OLD.nota <=> NEW.nota)`.

Un *trigger* `BEFORE` també pot **impedir** una operació, llançant un error amb `SIGNAL`. Així es poden imposar regles que les restriccions d'una taula no poden expressar.

!!! example "Exercici 8.3"
    1. Crea la taula `historial_notes` i el *trigger* `tg_historial_notes` de l'exemple. Puja la nota del Biel a PTD I (alumne 2, assignatura 1) a 5,25 i, després, torna a executar el mateix `UPDATE`. Quantes files hi ha a l'historial? Per què?
    2. A la base de dades `biblioteca`, crea un *trigger* que impedeixi inserir un préstec si l'usuari ja té tres llibres pendents de retornar. Comprova-ho.

    ??? success "Solució"
        1. Una sola fila: el segon `UPDATE` no canvia el valor (ja era 5,25), i la condició del `IF` evita que es registri.

        2.
        ```sql
        USE biblioteca;

        DELIMITER //
        CREATE TRIGGER tg_maxim_prestecs
        BEFORE INSERT ON prestecs
        FOR EACH ROW
        BEGIN
            DECLARE pendents INT;
            SELECT COUNT(*) INTO pendents
            FROM prestecs
            WHERE usuari_id = NEW.usuari_id AND data_retorn IS NULL;
            IF pendents >= 3 THEN
                SIGNAL SQLSTATE '45000'
                    SET MESSAGE_TEXT = 'Aquest usuari ja té tres llibres en préstec';
            END IF;
        END//
        DELIMITER ;

        -- Amb les dades de la solució de l'exercici 6.10 de la unitat 6,
        -- l'Aina (usuari 1) té un préstec pendent:
        INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec) VALUES (2, 1, '2026-10-25');
        INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec) VALUES (5, 1, '2026-10-26');
        INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec) VALUES (1, 1, '2026-10-27');  -- error
        ```

        Els dos primers préstecs s'accepten (l'Aina passa a tenir-ne tres) i el tercer es rebutja amb el missatge del `SIGNAL`. `DECLARE` crea una variable local i `SELECT … INTO` hi guarda el resultat d'una consulta.

        Aquest *trigger* no comprova si l'exemplar ja està prestat a una altra persona (l'exemplar 2, de fet, el té la Marta). Com ho faries? La solució és l'exercici B8.23 del [banc d'exercicis](u8-exercicis.md).

## 8.4. Índexs

> **Vídeo:** [`INDEX`](https://youtu.be/OuJerKzV5T0?t=18219)

Per trobar les files que compleixen un `WHERE`, el gestor, en principi, ha de revisar **totes** les files de la taula. Amb deu alumnes no es nota, però amb deu milions sí. Un **índex** és una estructura auxiliar, com l'índex alfabètic d'un llibre, que permet trobar les files ràpidament sense recórrer-les totes:

```sql
CREATE INDEX idx_llinatges ON alumnes(llinatges);
DROP INDEX idx_llinatges ON alumnes;
```

- Les claus primàries, les columnes `UNIQUE` i, a MySQL i MariaDB, les claus foranes ja tenen un índex automàticament. Ho pots veure amb `SHOW INDEX FROM alumnes;`.
- `CREATE UNIQUE INDEX` crea un índex que, a més, no permet valors repetits.
- `EXPLAIN` davant una consulta mostra com l'executarà el gestor i quin índex farà servir: `EXPLAIN SELECT * FROM alumnes WHERE llinatges = 'Mas Riera';`.

!!! warning "Els índexs no són gratis"
    Cada índex ocupa espai i s'ha d'actualitzar a cada `INSERT`, `UPDATE` i `DELETE`, cosa que fa més lentes les escriptures. Es creen per a les columnes que es fan servir sovint per cercar, filtrar, ordenar o combinar taules, no per a totes.

!!! info "Un detall del repositori del vídeo"
    El fitxer `01_index.sql` del repositori crea dues vegades un índex amb el mateix nom, `idx_name`. Si l'executes sencer, la segona instrucció dona l'error *Duplicate key name*: al vídeo, l'índex s'esborra entre una prova i l'altra.

## 8.5. Transaccions i concurrència

> **Vídeo:** [transaccions](https://youtu.be/OuJerKzV5T0?t=20501) · [concurrència](https://youtu.be/OuJerKzV5T0?t=20701)

Algunes operacions necessiten **diverses instruccions** que s'han de fer totes o cap. L'exemple clàssic és una transferència bancària: si es resten els doblers d'un compte i el sistema falla abans de sumar-los a l'altre, els doblers desapareixen. A l'institut: per donar de baixa un alumne s'han d'esborrar les seves notes i, després, l'alumne. Si el segon pas falla, no volem haver perdut les notes.

Una **transacció** agrupa instruccions perquè s'executin com una unitat:

```sql
START TRANSACTION;
DELETE FROM notes WHERE alumne_id = 3;
DELETE FROM alumnes WHERE alumne_id = 3;
-- Si tot ha anat bé:
COMMIT;
-- Si alguna cosa ha fallat, en lloc de COMMIT:
-- ROLLBACK;
```

- `START TRANSACTION` inicia la transacció. Els canvis que es fan a partir d'aquí són provisionals.
- `COMMIT` els confirma i els fa definitius.
- `ROLLBACK` els desfà tots i deixa la base de dades com era abans de començar.

!!! info "*Autocommit*"
    Fora d'una transacció, MySQL i MariaDB funcionen en mode *autocommit*: cada instrucció es confirma automàticament en acabar. Per això un `DELETE` sense transacció no es pot desfer.

Les transaccions també resolen el problema de la **concurrència**: què passa quan dues persones modifiquen les mateixes dades alhora. El gestor aïlla les transaccions entre elles perquè una no vegi els canvis a mitges de l'altra. Aquestes garanties es resumeixen amb les sigles **ACID**:

| Propietat | Significat |
| --- | --- |
| **A**tomicitat | La transacció es fa sencera o no es fa |
| **C**onsistència | La base de dades passa d'un estat vàlid a un altre estat vàlid; es respecten totes les restriccions |
| **I**solament (*isolation*) | Les transaccions simultànies no s'interfereixen |
| **D**urabilitat | Un cop confirmada, la transacció no es perd, encara que se'n vagi el corrent |

!!! example "Exercici 8.4"
    1. Inicia una transacció, esborra les notes i l'alumne 3 (la Carla) i comprova amb un `SELECT` que ja no hi és. Fes `ROLLBACK` i torna-ho a comprovar.
    2. Per què és important fer servir una transacció en una aplicació que registra la venda d'un producte (resta una unitat de l'estoc i insereix la venda)?

    ??? success "Solució"
        ```sql
        START TRANSACTION;
        DELETE FROM notes WHERE alumne_id = 3;
        DELETE FROM alumnes WHERE alumne_id = 3;
        SELECT COUNT(*) FROM alumnes;     -- 9
        ROLLBACK;
        SELECT COUNT(*) FROM alumnes;     -- 10: la Carla torna a ser-hi, i les seves notes també
        ```

        2. Si l'estoc es restàs però la venda no s'arribàs a inserir (o a l'inrevés), les dades quedarien inconsistents: un producte desaparegut sense venda, o una venda sense descomptar de l'estoc. Amb una transacció, o es fan les dues coses o no se'n fa cap.

## 8.6. Connectar-se des de Python

> **Vídeo:** [lliçó 19, «Conexión desde código»](https://youtu.be/OuJerKzV5T0?t=20847) · [connectors](https://youtu.be/OuJerKzV5T0?t=20876) · [injecció d'SQL](https://youtu.be/OuJerKzV5T0?t=21149)

Les aplicacions no demanen als usuaris que escriguin SQL: és el programa qui construeix les consultes, les envia al gestor i en mostra els resultats. Per fer-ho, cada llenguatge té un **connector**, una biblioteca que parla amb el gestor. Per a Python i MySQL, el connector oficial és `mysql-connector-python`:

```bash
pip install mysql-connector-python
```

### 8.6.1. Consultar

```python
import mysql.connector

connexio = mysql.connector.connect(
    host="localhost",
    port=3306,
    user="alumne",
    password="alumne",
    database="institut",
)

cursor = connexio.cursor()
cursor.execute("SELECT nom, llinatges, municipi FROM alumnes ORDER BY llinatges")
for nom, llinatges, municipi in cursor.fetchall():
    print(f"{llinatges}, {nom} ({municipi})")

cursor.close()
connexio.close()
```

```text
Amengual Mir, Joan (Calvià)
Bennàssar Vich, Hug (Marratxí)
Ferrer Pons, Aina (Palma)
…
```

Les passes són sempre les mateixes:

1. **Connectar-se** amb `connect`, indicant on és el servidor, l'usuari, la contrasenya i la base de dades.
2. Crear un **cursor**, l'objecte que envia les consultes i en recull els resultats.
3. **Executar** la consulta amb `execute`.
4. **Recollir** els resultats amb `fetchall()`, que retorna una llista de tuples (una per fila), o `fetchone()`, que en retorna una.
5. **Tancar** el cursor i la connexió.

!!! info "Usuari i contrasenya"
    L'usuari `alumne` amb contrasenya `alumne` és un exemple. Amb XAMPP, l'usuari per defecte és `root` sense contrasenya (`password=""`). Amb MySQL, és l'usuari i la contrasenya que vas triar en instal·lar-lo. En qualsevol cas, **no publiquis mai contrasenyes reals** dins el codi, i encara menys en un repositori públic: guarda-les en un fitxer a part que no es comparteixi o en variables d'entorn.

### 8.6.2. L'injecció d'SQL

Imagina un programa que demana un municipi i mostra els alumnes que hi viuen. La manera més òbvia de fer-ho és construir la consulta enganxant-hi el text de l'usuari:

```python
def cerca_insegura(municipi):
    consulta = f"SELECT nom, correu FROM alumnes WHERE municipi = '{municipi}'"
    cursor.execute(consulta)
    return cursor.fetchall()
```

Funciona amb `cerca_insegura("Inca")`. Però mira què passa si l'usuari escriu `x' OR '1'='1`. La consulta que s'executa és:

```sql
SELECT nom, correu FROM alumnes WHERE municipi = 'x' OR '1'='1'
```

Com que `'1'='1'` sempre és cert, la consulta retorna **tots** els alumnes amb els seus correus. L'usuari ha aconseguit modificar la consulta escrivint-hi SQL. Això és una **injecció d'SQL**, una de les vulnerabilitats més conegudes i més greus de les aplicacions web: segons com estigui programada l'aplicació, permet llegir dades privades, saltar-se una pantalla d'inici de sessió o modificar dades.

La solució és **no construir mai consultes enganxant textos**, sinó fer servir **consultes parametritzades**: s'escriu `%s` on va cada valor i els valors es passen a part, dins una tupla. El connector s'encarrega que cada valor es tracti sempre com una dada, mai com a codi SQL:

```python
def cerca_segura(municipi):
    consulta = "SELECT nom, correu FROM alumnes WHERE municipi = %s"
    cursor.execute(consulta, (municipi,))
    return cursor.fetchall()
```

Ara, `cerca_segura("x' OR '1'='1")` retorna una llista buida: cerca un municipi que es diu literalment `x' OR '1'='1`, i no n'hi ha cap.

!!! danger "Norma d'or"
    Les dades que venen de fora (del teclat, d'un formulari web, d'un fitxer) **mai** no s'enganxen dins una consulta amb `f"…"`, `+` o `format`. Sempre es passen com a paràmetres.

!!! warning "`(municipi,)` i no `(municipi)`"
    Els paràmetres van dins una tupla. Una tupla d'un sol element necessita la coma final: `(municipi)` és només un text entre parèntesis.

### 8.6.3. Modificar dades

Quan el programa fa un `INSERT`, un `UPDATE` o un `DELETE`, el connector obre una transacció: els canvis no són definitius fins que es crida `connexio.commit()`. Si hi ha un error, es pot desfer amb `connexio.rollback()`:

```python
import mysql.connector

connexio = mysql.connector.connect(host="localhost", user="alumne",
                                   password="alumne", database="institut")
cursor = connexio.cursor()

alumne_id = int(input("Identificador de l'alumne: "))
assignatura_id = int(input("Identificador de l'assignatura: "))
nota = float(input("Nota: "))

try:
    cursor.execute(
        "INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (%s, %s, %s)",
        (alumne_id, assignatura_id, nota),
    )
    connexio.commit()
    print("Nota desada.")
except mysql.connector.Error as error:
    connexio.rollback()
    print("No s'ha pogut desar la nota:", error.msg)

cursor.close()
connexio.close()
```

Les restriccions de la base de dades continuen fent la seva feina: si s'introdueix una nota d'11, un alumne que no existeix o una nota que ja hi era, el gestor la rebutja i el programa mostra el missatge d'error en lloc d'aturar-se.

!!! info "I sense servidor?"
    Si no tens MySQL ni MariaDB instal·lats, pots fer tot aquest apartat amb **SQLite**, que Python ja porta incorporat. Ho veuràs a l'[apartat 8.7](#87-sqlite-una-base-de-dades-dins-un-fitxer).

!!! example "Exercici 8.5"
    1. Escriu un programa que demani el nom d'un grup i mostri la llista dels seus alumnes (llinatges i nom), ordenada per llinatges. Fes servir una consulta parametritzada. Prova'l amb `1BA` i amb `x' OR '1'='1`.
    2. Escriu una funció `mitjana_alumne(alumne_id)` que retorni la mitjana de les notes d'un alumne com un `float`, o `None` si no en té cap. Prova-la amb els alumnes 1 i 10.
    3. Quin problema de seguretat té aquesta línia? Reescriu-la correctament.

        ```python
        cursor.execute("DELETE FROM notes WHERE alumne_id = " + input("Alumne: "))
        ```

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()

        # 1
        grup = input("Grup: ")
        cursor.execute(
            """SELECT a.llinatges, a.nom
               FROM alumnes a
               JOIN grups g ON a.grup_id = g.grup_id
               WHERE g.nom = %s
               ORDER BY a.llinatges""",
            (grup,),
        )
        files = cursor.fetchall()
        if files:
            for llinatges, nom in files:
                print(f"{llinatges}, {nom}")
        else:
            print("No hi ha cap alumne en aquest grup.")


        # 2
        def mitjana_alumne(alumne_id):
            cursor.execute("SELECT AVG(nota) FROM notes WHERE alumne_id = %s", (alumne_id,))
            (mitjana,) = cursor.fetchone()
            return None if mitjana is None else float(mitjana)


        print(mitjana_alumne(1))
        print(mitjana_alumne(10))

        cursor.close()
        connexio.close()
        ```

        Amb `1BA` mostra Ferrer Pons, Aina; Mas Riera, Biel; i Vidal Bauzà, Carla. Amb `x' OR '1'='1` mostra «No hi ha cap alumne en aquest grup». `mitjana_alumne(1)` retorna `8.25` i `mitjana_alumne(10)`, `None`, perquè el Joan no té notes.

        `AVG` sempre retorna una fila, encara que no hi hagi notes; en aquest cas, el valor és `NULL`, que a Python arriba com a `None`. A més, el connector retorna els `DECIMAL` com a objectes `Decimal` de Python; per això es converteixen amb `float`.

        3. És vulnerable a la injecció d'SQL: si l'usuari escriu `1 OR 1=1`, s'esborren **totes** les notes. A més, faltaria el `commit`. Versió correcta:

        ```python
        alumne_id = int(input("Alumne: "))
        cursor.execute("DELETE FROM notes WHERE alumne_id = %s", (alumne_id,))
        connexio.commit()
        ```

## 8.7. SQLite: una base de dades dins un fitxer

Fins ara, la base de dades era a un **servidor** (MySQL o MariaDB) i el programa s'hi connectava. **SQLite** és un gestor relacional diferent: no té servidor, i tota la base de dades (taules, dades, vistes, *triggers*) és **un sol fitxer** (`institut.db`). És el gestor que fan servir per dins moltes aplicacions de mòbil i navegadors web, i Python el porta incorporat amb el mòdul `sqlite3`: no cal instal·lar res.

L'SQL que ja saps hi funciona quasi igual. Les diferències que trobaràs en aquesta unitat són aquestes:

| | MySQL / MariaDB | SQLite |
| --- | --- | --- |
| On són les dades | En un servidor | En un fitxer |
| Connector de Python | `mysql-connector-python` (cal instal·lar-lo) | `sqlite3` (inclòs a Python) |
| Marcador dels paràmetres | `%s` | `?` |
| Clau autonumèrica | `INT AUTO_INCREMENT PRIMARY KEY` | `INTEGER PRIMARY KEY` |
| Claus foranes | Sempre actives | S'han d'activar a cada connexió: `PRAGMA foreign_keys = ON` |
| Ajuntar textos | `CONCAT(a, b)` | `a || b` (les versions recents també accepten `CONCAT`) |
| Data d'avui | `CURDATE()` | `DATE('now')` |
| Vistes i *triggers* | Sí | Sí, amb una sintaxi una mica diferent i sense `DELIMITER` |
| Procediments emmagatzemats | Sí | No |

### 8.7.1. Crear la base de dades

L'script [`institut_sqlite.sql`](fitxers/institut_sqlite.sql) conté les mateixes taules i dades que `institut.sql`, adaptades a SQLite. Desa'l a la carpeta del programa i executa:

```python
import sqlite3

connexio = sqlite3.connect("institut.db")      # si el fitxer no existeix, el crea
with open("institut_sqlite.sql", encoding="utf-8") as fitxer:
    connexio.executescript(fitxer.read())
connexio.close()
print("Base de dades creada.")
```

```text
Base de dades creada.
```

`connect` obre el fitxer i, si no existeix, el crea. `executescript` executa un script sencer, amb moltes instruccions separades per `;`. Si tornes a executar el programa, l'script esborra les taules i les torna a crear: és la manera de tornar a les dades originals.

!!! tip "Veure el fitxer per dins"
    Un fitxer `.db` no es pot obrir amb un editor de text. Per veure'n les taules sense programar, hi ha programes lliures com [DB Browser for SQLite](https://sqlitebrowser.org/).

### 8.7.2. Consultar i modificar

Les passes són les mateixes que amb MySQL (connexió, `execute` amb paràmetres, recollir els resultats), però amb `?`:

```python
import sqlite3

connexio = sqlite3.connect("institut.db")
connexio.execute("PRAGMA foreign_keys = ON")
cursor = connexio.cursor()

municipi = input("Municipi: ")
cursor.execute(
    "SELECT nom, llinatges FROM alumnes WHERE municipi = ? ORDER BY llinatges",
    (municipi,),
)
for nom, llinatges in cursor.fetchall():
    print(f"{llinatges}, {nom}")

connexio.close()
```

```text
Municipi: Inca
Oliver Serra, Dani
```

El mòdul `sqlite3` té dues dreceres útils:

- `connexio.execute(…)` crea el cursor tot sol; el resultat es pot recórrer directament amb un `for`.
- Amb `connexio.row_factory = sqlite3.Row`, cada fila es pot llegir **pel nom de la columna**, com un diccionari:

```python
import sqlite3

connexio = sqlite3.connect("institut.db")
connexio.row_factory = sqlite3.Row

for fila in connexio.execute("SELECT nom, municipi FROM alumnes WHERE grup_id = ?", (1,)):
    print(fila["nom"], "-", fila["municipi"])

connexio.close()
```

```text
Aina - Palma
Biel - Marratxí
Carla - Palma
```

### 8.7.3. Transaccions amb `with`

Amb `sqlite3`, un bloc `with connexio:` és una **transacció**: si tot va bé, en acabar el bloc fa `commit()` tot sol; si hi ha una excepció, fa `rollback()`. (Compte: no tanca la connexió, només la transacció.)

```python
import sqlite3

connexio = sqlite3.connect("institut.db")
connexio.execute("PRAGMA foreign_keys = ON")

try:
    with connexio:
        connexio.execute("INSERT INTO notes VALUES (?, ?, ?)", (10, 1, 7.5))
        connexio.execute("INSERT INTO notes VALUES (?, ?, ?)", (10, 2, 12))
    print("Notes desades.")
except sqlite3.IntegrityError as error:
    print("No s'ha desat res:", error)

(quantes,) = connexio.execute("SELECT COUNT(*) FROM notes WHERE alumne_id = 10").fetchone()
print("Notes del Joan:", quantes)

try:
    with connexio:
        connexio.execute("INSERT INTO notes VALUES (?, ?, ?)", (99, 1, 5))
except sqlite3.IntegrityError as error:
    print("Error:", error)
connexio.close()
```

```text
No s'ha desat res: CHECK constraint failed: nota BETWEEN 0 AND 10
Notes del Joan: 0
Error: FOREIGN KEY constraint failed
```

La primera nota era correcta, però la segona (un 12) no compleix el `CHECK`: el `with` ho desfà tot i el Joan continua sense notes. El darrer `INSERT` falla perquè l'alumne 99 no existeix; sense el `PRAGMA foreign_keys = ON` del principi, SQLite l'hauria acceptat (exercici B8.36 del banc).

!!! example "Exercici 8.6. L'institut amb SQLite"
    Crea `institut.db` amb el programa de l'apartat 8.7.1 i, en un altre programa:

    1. Escriu la funció `alumnes_grup(grup)`, que retorni la llista de llinatges i noms dels alumnes d'un grup (pel nom del grup), ordenada per llinatges. Prova-la amb `1BB` i amb `x' OR '1'='1`.
    2. Escriu la funció `posa_nota(alumne_id, assignatura_id, nota)`, que insereixi la nota dins un `with connexio:` i retorni `True` si s'ha desat o `False` si no, mostrant el motiu. Prova-la amb aquestes crides, en aquest ordre: `(10, 5, 7.5)`, `(10, 5, 8)`, `(10, 4, 12)` i `(50, 1, 6)`.

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        connexio.execute("PRAGMA foreign_keys = ON")


        def alumnes_grup(grup):
            return connexio.execute(
                """SELECT a.llinatges, a.nom
                   FROM alumnes a JOIN grups g ON a.grup_id = g.grup_id
                   WHERE g.nom = ?
                   ORDER BY a.llinatges""",
                (grup,),
            ).fetchall()


        def posa_nota(alumne_id, assignatura_id, nota):
            try:
                with connexio:
                    connexio.execute(
                        "INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (?, ?, ?)",
                        (alumne_id, assignatura_id, nota),
                    )
                return True
            except sqlite3.IntegrityError as error:
                print("No s'ha pogut desar:", error)
                return False


        print(alumnes_grup("1BB"))
        print(alumnes_grup("x' OR '1'='1"))
        print(posa_nota(10, 5, 7.5))
        print(posa_nota(10, 5, 8))
        print(posa_nota(10, 4, 12))
        print(posa_nota(50, 1, 6))
        connexio.close()
        ```

        ```text
        [('Garcia Ramis', 'Elena'), ('Oliver Serra', 'Dani')]
        []
        True
        No s'ha pogut desar: UNIQUE constraint failed: notes.alumne_id, notes.assignatura_id
        False
        No s'ha pogut desar: CHECK constraint failed: nota BETWEEN 0 AND 10
        False
        No s'ha pogut desar: FOREIGN KEY constraint failed
        False
        ```

        La segona crida falla perquè l'alumne 10 ja té nota de l'assignatura 5 (clau primària), la tercera pel `CHECK` i la quarta per la clau forana. Els missatges d'error són els de SQLite, en anglès.

## 8.8. De la base de dades als fitxers

A la unitat 7 vas aprendre a escriure CSV i JSON a partir de llistes i diccionaris. Ara aquestes llistes surten d'una consulta: és el que fan moltes aplicacions per **exportar** dades a un full de càlcul o per passar-les a una web. Aquest programa crea `grups.json` amb cada grup i la llista dels seus alumnes:

```python
import json
import sqlite3

connexio = sqlite3.connect("institut.db")
connexio.row_factory = sqlite3.Row

grups = []
for grup in connexio.execute("SELECT grup_id, nom, curs FROM grups ORDER BY nom"):
    alumnes = connexio.execute(
        "SELECT nom, llinatges FROM alumnes WHERE grup_id = ? ORDER BY llinatges",
        (grup["grup_id"],),
    ).fetchall()
    grups.append({
        "grup": grup["nom"],
        "curs": grup["curs"],
        "alumnes": [dict(alumne) for alumne in alumnes],
    })

connexio.close()

with open("grups.json", "w", encoding="utf-8") as fitxer:
    json.dump(grups, fitxer, ensure_ascii=False, indent=2)

print(len(grups), "grups exportats")
```

```text
4 grups exportats
```

```json
[
  {
    "grup": "1BA",
    "curs": "1r de Batxillerat",
    "alumnes": [
      {
        "nom": "Aina",
        "llinatges": "Ferrer Pons"
      },
      {
        "nom": "Biel",
        "llinatges": "Mas Riera"
      },
      {
        "nom": "Carla",
        "llinatges": "Vidal Bauzà"
      }
  …
]
```

Fixa't en `dict(alumne)`: amb `sqlite3.Row`, cada fila es converteix en un diccionari, que `json.dump` ja sap escriure. També es pot fer el camí contrari, **importar** un CSV a una taula amb `executemany` (exercici B8.48 del banc). Al projecte del 3r trimestre faràs un pas més: convertir les dades en una **pàgina web**.

!!! example "Exercici 8.7. Les mitjanes, a un full de càlcul"
    Escriu un programa que exporti a `mitjanes.csv` el grup, el nom, els llinatges i la mitjana (dos decimals) de cada alumne amb notes, ordenat per grup i llinatges. Fes servir el punt i coma com a separador i la coma decimal, perquè el fitxer s'obri bé amb un full de càlcul configurat en català. En acabar, el programa ha de mostrar el contingut del fitxer.

    ??? success "Solució"
        ```python
        import csv
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        files = connexio.execute(
            """SELECT g.nom, a.nom, a.llinatges, ROUND(AVG(n.nota), 2)
               FROM alumnes a
               JOIN grups g ON a.grup_id = g.grup_id
               JOIN notes n ON n.alumne_id = a.alumne_id
               GROUP BY a.alumne_id
               ORDER BY g.nom, a.llinatges"""
        ).fetchall()
        connexio.close()

        with open("mitjanes.csv", "w", encoding="utf-8", newline="") as fitxer:
            escriptor = csv.writer(fitxer, delimiter=";")
            escriptor.writerow(["grup", "nom", "llinatges", "mitjana"])
            for grup, nom, llinatges, mitjana in files:
                escriptor.writerow([grup, nom, llinatges, f"{mitjana:.2f}".replace(".", ",")])

        print(len(files), "alumnes exportats")
        with open("mitjanes.csv", encoding="utf-8") as fitxer:
            print(fitxer.read(), end="")
        ```

        ```text
        9 alumnes exportats
        grup;nom;llinatges;mitjana
        1BA;Aina;Ferrer Pons;8,25
        1BA;Biel;Mas Riera;5,42
        1BA;Carla;Vidal Bauzà;8,88
        1BB;Elena;Garcia Ramis;8,13
        1BB;Dani;Oliver Serra;4,92
        2BA;Fèlix;Roig Coll;9,00
        2BA;Gemma;Sastre Pujol;4,25
        4EA;Hug;Bennàssar Vich;6,50
        4EA;Irene;Fiol Torres;8,25
        ```

        La consulta fa el càlcul (`ROUND(AVG(…), 2)`) i Python només escriu. `f"{mitjana:.2f}"` assegura que totes les mitjanes tenguin dos decimals (`9,00` i no `9,0`) abans de canviar el punt per la coma.

## 8.9. Més enllà: altres clients, PostgreSQL i el núvol

> **Vídeo:** [lliçó 20, «Otros clientes SQL»](https://youtu.be/OuJerKzV5T0?t=21641) · [lliçó 21, «PostgreSQL»](https://youtu.be/OuJerKzV5T0?t=22070) · [lliçó 22, «Despliegue en la nube»](https://youtu.be/OuJerKzV5T0?t=23214)

Les darreres lliçons del vídeo mostren que el que has après no depèn de MySQL:

- **Altres clients.** Hi ha molts programes per connectar-se a una base de dades, a més de Workbench i phpMyAdmin, i molts funcionen amb diversos SGBD alhora.
- **PostgreSQL** és un altre SGBD relacional lliure, molt utilitzat. L'SQL bàsic (`SELECT`, `JOIN`, `GROUP BY`, `INSERT`…) és pràcticament igual; canvien detalls com els tipus autoincrementals o algunes funcions.
- **El núvol.** Les aplicacions reals no tenen la base de dades a l'ordinador del programador, sinó en un servidor accessible per internet. El vídeo en mostra el desplegament en un servei al núvol. Connectar-s'hi des de Python funciona igual que en local, però amb una altra adreça, usuari i contrasenya.

!!! warning "Les credencials, fora del codi"
    Una base de dades al núvol és accessible des de qualsevol lloc d'internet. Si les seves credencials apareixen dins un fitxer de codi publicat, qualsevol persona hi pot entrar. Quan publiquis un projecte, revisa que no hi hagi contrasenyes en cap fitxer, ni tan sols dins un comentari.

## 8.10. Repte

!!! example "Repte 8.1. Una aplicació de consola per a la biblioteca"
    Programa en Python una aplicació de consola per a la base de dades `biblioteca` amb aquest menú:

    ```text
    1. Cercar llibres per títol
    2. Veure els préstecs pendents
    3. Registrar un préstec
    4. Registrar una devolució
    0. Sortir
    ```

    Requisits:

    - Totes les consultes han de ser **parametritzades**.
    - La cerca per títol ha de trobar els llibres que **contenen** el text introduït. Pista: el paràmetre pot ser `f"%{text}%"`, i la consulta, `WHERE titol LIKE %s`. Això no és enganxar text dins la consulta: el text va com a paràmetre.
    - Per registrar un préstec es demanen l'identificador de l'exemplar i el de l'usuari. Si el *trigger* de l'exercici 8.3 el rebutja, el programa ha de mostrar-ne el missatge sense aturar-se.
    - Registrar una devolució és posar la data d'avui (`CURDATE()`) a `data_retorn` del préstec indicat, només si encara estava pendent.
    - Organitza el codi en **funcions**, una per opció del menú.

    Ampliació: crea una vista `v_prestecs_pendents` i fes-la servir a l'opció 2; afegeix una opció que mostri els préstecs de més de 15 dies (funció `DATEDIFF`).

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="biblioteca")
        cursor = connexio.cursor()


        def cercar_llibres():
            text = input("Text del títol: ")
            cursor.execute(
                "SELECT llibre_id, titol, any_publicacio FROM llibres WHERE titol LIKE %s ORDER BY titol",
                (f"%{text}%",),
            )
            files = cursor.fetchall()
            if not files:
                print("No s'ha trobat cap llibre.")
            for llibre_id, titol, any_publicacio in files:
                print(f"[{llibre_id}] {titol} ({any_publicacio})")


        def veure_pendents():
            cursor.execute(
                """SELECT p.prestec_id, CONCAT(u.nom, ' ', u.llinatges), l.titol, p.data_prestec
                   FROM prestecs p
                   JOIN usuaris u ON p.usuari_id = u.usuari_id
                   JOIN exemplars e ON p.exemplar_id = e.exemplar_id
                   JOIN llibres l ON e.llibre_id = l.llibre_id
                   WHERE p.data_retorn IS NULL
                   ORDER BY p.data_prestec"""
            )
            for prestec_id, usuari, titol, data in cursor.fetchall():
                print(f"[{prestec_id}] {data}  {usuari}: {titol}")


        def registrar_prestec():
            exemplar_id = int(input("Exemplar: "))
            usuari_id = int(input("Usuari: "))
            try:
                cursor.execute(
                    "INSERT INTO prestecs (exemplar_id, usuari_id) VALUES (%s, %s)",
                    (exemplar_id, usuari_id),
                )
                connexio.commit()
                print("Préstec registrat.")
            except mysql.connector.Error as error:
                connexio.rollback()
                print("No s'ha pogut registrar:", error.msg)


        def registrar_devolucio():
            prestec_id = int(input("Préstec: "))
            cursor.execute(
                "UPDATE prestecs SET data_retorn = CURDATE() WHERE prestec_id = %s AND data_retorn IS NULL",
                (prestec_id,),
            )
            connexio.commit()
            if cursor.rowcount == 1:
                print("Devolució registrada.")
            else:
                print("No hi ha cap préstec pendent amb aquest número.")


        opcions = {
            "1": cercar_llibres,
            "2": veure_pendents,
            "3": registrar_prestec,
            "4": registrar_devolucio,
        }

        while True:
            print("\n1. Cercar llibres per títol\n2. Veure els préstecs pendents")
            print("3. Registrar un préstec\n4. Registrar una devolució\n0. Sortir")
            opcio = input("Opció: ")
            if opcio == "0":
                break
            elif opcio in opcions:
                try:
                    opcions[opcio]()
                except ValueError:
                    print("Cal escriure un número.")
            else:
                print("Opció no vàlida.")

        cursor.close()
        connexio.close()
        ```

        Alguns detalls:

        - El diccionari `opcions` associa cada tecla a una funció. Així el bucle principal no necessita una cadena llarga d'`elif`.
        - El `try`/`except ValueError` del bucle captura els errors de conversió de tots els `int(input(…))`.
        - Al préstec no s'indica la data: la posa el `DEFAULT (CURRENT_DATE)` de la taula.
        - `cursor.rowcount` diu quantes files ha modificat l'últim `UPDATE`. Si és 0, el préstec no existia o ja s'havia retornat.

## 8.11. Exercicis de repàs

Més exercicis per repassar la unitat; n'hi ha 50 més al [banc d'exercicis de la unitat 8](u8-exercicis.md). Parteix sempre de les dades originals de [`institut.sql`](fitxers/institut.sql): torna-la a carregar abans de començar i quan acabis. Les solucions s'han provat amb MariaDB 10.11, MySQL 8.0 i Python; on el missatge d'error de MySQL és diferent, el [banc d'exercicis](u8-exercicis.md) ho indica.

!!! example "Repàs 8.1. Per a què serveix?"
    Relaciona cada necessitat amb l'eina que la resol: vista, procediment, *trigger*, índex o transacció.

    1. Les cerques d'alumnes pels llinatges són lentes, perquè n'hi ha milers.
    2. Cada vegada que algú esborra una nota, se n'ha de guardar una còpia en una altra taula.
    3. El personal de secretaria escriu sempre la mateixa consulta de cinc taules.
    4. Moure un alumne de grup implica tres `UPDATE` que s'han de fer tots o cap.
    5. Es vol una «funció» que rebi un grup i retorni el seu informe de notes.

    ??? success "Solució"
        1. Índex. 2. *Trigger* (`AFTER DELETE`). 3. Vista. 4. Transacció. 5. Procediment.

!!! example "Repàs 8.2. Una vista sense dades personals"
    Crea la vista `v_alumnes_public`, que mostri només l'identificador, el nom i el nom del grup de cada alumne (sense llinatges, data de naixement ni correu), i fes-la servir per veure els alumnes del grup 1BA.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_alumnes_public AS
        SELECT a.alumne_id, a.nom, g.nom AS grup
        FROM alumnes a LEFT JOIN grups g ON a.grup_id = g.grup_id;
        SELECT * FROM v_alumnes_public WHERE grup = '1BA';
        ```

        Resultat: Aina, Biel i Carla. Una vista així permet donar accés a una part de les dades sense mostrar la informació personal de la taula completa.

!!! example "Repàs 8.3. Una vista amb agregats"
    Crea la vista `v_resum_assignatures`, amb el nom de cada assignatura, quantes notes té i la mitjana arrodonida a dos decimals. Després, consulta-la per veure les assignatures amb una mitjana inferior a 7.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_resum_assignatures AS
        SELECT s.nom AS assignatura, COUNT(n.nota) AS notes, ROUND(AVG(n.nota), 2) AS mitjana
        FROM assignatures s LEFT JOIN notes n ON n.assignatura_id = s.assignatura_id
        GROUP BY s.assignatura_id, s.nom;
        SELECT * FROM v_resum_assignatures WHERE mitjana < 7;
        ```

        Resultat: Matemàtiques I (4 notes, 6,00) i Programació i Tractament de Dades II (2 notes, 6,63). Fixa't que una vista amb `GROUP BY` es filtra amb `WHERE` des de fora, com si fos una taula.

!!! example "Repàs 8.4. Un procediment amb paràmetre"
    Crea el procediment `p_alumnes_municipi`, que rebi el nom d'un municipi i mostri el nom i els llinatges dels alumnes que hi viuen, ordenats pels llinatges. Prova'l amb Marratxí.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_alumnes_municipi(IN p_municipi VARCHAR(50))
        BEGIN
            SELECT nom, llinatges FROM alumnes WHERE municipi = p_municipi ORDER BY llinatges;
        END//
        DELIMITER ;
        CALL p_alumnes_municipi('Marratxí');
        ```

        Resultat: Hug Bennàssar Vich i Biel Mas Riera.

!!! example "Repàs 8.5. Un procediment que valida"
    Crea el procediment `p_posa_nota`, que rebi un alumne, una assignatura i una nota, i insereixi la nota. Si la nota no és entre 0 i 10, ha de llançar un error amb un missatge en català. Prova'l posant un 6,5 a l'alumne 10 a l'assignatura 1, i després un 11 a l'assignatura 2.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_posa_nota(IN p_alumne INT, IN p_assignatura INT, IN p_nota DECIMAL(4,2))
        BEGIN
            IF p_nota < 0 OR p_nota > 10 THEN
                SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'La nota ha de ser entre 0 i 10';
            END IF;
            INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (p_alumne, p_assignatura, p_nota);
        END//
        DELIMITER ;
        CALL p_posa_nota(10, 1, 6.5);
        SELECT * FROM notes WHERE alumne_id = 10;
        ```

        `CALL p_posa_nota(10, 1, 6.5);` insereix la nota; `CALL p_posa_nota(10, 2, 11);` dona l'error «La nota ha de ser entre 0 i 10». La taula ja té un `CHECK` que ho impediria, però així el missatge és més clar per a qui fa servir el procediment.

!!! example "Repàs 8.6. Un *trigger* que neteja les dades"
    Crea un *trigger* que, abans d'inserir un alumne, elimini els espais del principi i del final del municipi i, si queda buit, el deixi a `NULL`. Comprova'l inserint un alumne amb el municipi `'  Sóller '` i un altre amb `'   '`.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE TRIGGER tg_municipi_net
        BEFORE INSERT ON alumnes
        FOR EACH ROW
        BEGIN
            SET NEW.municipi = TRIM(NEW.municipi);
            IF NEW.municipi = '' THEN
                SET NEW.municipi = NULL;
            END IF;
        END//
        DELIMITER ;
        INSERT INTO alumnes (nom, llinatges, municipi, grup_id) VALUES ('Kai', 'Pou Salom', '  Sóller ', 4), ('Lia', 'Riera Vives', '   ', 4);
        SELECT nom, CONCAT('[', IFNULL(municipi, 'NULL'), ']') AS municipi FROM alumnes WHERE alumne_id > 10;
        ```

        En un *trigger* `BEFORE`, es pot **modificar** `NEW` abans que la fila es guardi. El primer alumne queda amb `Sóller`, i el segon, amb `NULL`.

!!! example "Repàs 8.7. Un *trigger* que impedeix una operació"
    En una revisió d'examen, una nota només pot pujar. Crea un *trigger* que impedeixi qualsevol `UPDATE` que baixi una nota. Comprova'l pujant la nota del Biel a PTD I (alumne 2, assignatura 1) de 4,75 a 5 i després intentant baixar-la a 3.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE TRIGGER tg_no_baixar
        BEFORE UPDATE ON notes
        FOR EACH ROW
        BEGIN
            IF NEW.nota < OLD.nota THEN
                SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Una revisió no pot baixar la nota';
            END IF;
        END//
        DELIMITER ;
        UPDATE notes SET nota = 5 WHERE alumne_id = 2 AND assignatura_id = 1;
        SELECT nota FROM notes WHERE alumne_id = 2 AND assignatura_id = 1;
        ```

        El primer `UPDATE` s'accepta. El segon, `UPDATE notes SET nota = 3 WHERE alumne_id = 2 AND assignatura_id = 1;`, dona l'error «Una revisió no pot baixar la nota».

!!! example "Repàs 8.8. Quins índexs ja hi ha?"
    Executa `SHOW INDEX FROM notes;`. Quins índexs té la taula, si no n'has creat cap? Per què hi són?

    ??? success "Solució"
        Hi ha l'índex `PRIMARY`, sobre `alumne_id` i `assignatura_id` (la clau primària composta), i un índex sobre `assignatura_id`, que el gestor ha creat automàticament per a la clau forana. No n'hi cal un altre sobre `alumne_id`, perquè és la primera columna de la clau primària i aquell índex ja serveix per cercar-hi.

!!! example "Repàs 8.9. Una instrucció és una unitat"
    Volem pujar un punt totes les notes de l'assignatura 1 amb `UPDATE notes SET nota = nota + 1 WHERE assignatura_id = 1;`.

    1. Prova-ho. Què passa? Quantes notes han canviat?
    2. Com ho faries perquè cap nota passi de 10?

    ??? success "Solució"
        1. Dona un error de la restricció `CHECK`: la Carla té un 9,75 i passaria a 10,75. **No canvia cap nota**, ni tan sols les que podien pujar sense problemes. Una sola instrucció ja es comporta com una transacció: o es fa sencera o no es fa.
        2. Amb la funció `LEAST`, que retorna el valor més petit:

        ```sql
        UPDATE notes SET nota = LEAST(nota + 1, 10) WHERE assignatura_id = 1;
        ```

        Ara les notes passen a 5,75, 7,25, 8,50, 9,50 i 10,00.

!!! example "Repàs 8.10. Detecta la injecció"
    Quines d'aquestes línies són vulnerables a la injecció d'SQL? Corregeix-les.

    ```python
    cursor.execute("SELECT * FROM alumnes WHERE nom = '" + nom + "'")
    cursor.execute("SELECT * FROM alumnes WHERE nom = %s", (nom,))
    cursor.execute(f"DELETE FROM notes WHERE alumne_id = {id}")
    cursor.execute("SELECT * FROM alumnes WHERE municipi = '{}'".format(municipi))
    ```

    ??? success "Solució"
        Són vulnerables la primera, la tercera i la quarta: totes construeixen la consulta enganxant-hi el text. Només la segona és segura. Correccions:

        ```python
        cursor.execute("SELECT * FROM alumnes WHERE nom = %s", (nom,))
        cursor.execute("DELETE FROM notes WHERE alumne_id = %s", (id,))
        cursor.execute("SELECT * FROM alumnes WHERE municipi = %s", (municipi,))
        ```

        A més, el `DELETE` necessita `connexio.commit()` perquè el canvi sigui definitiu.

!!! example "Repàs 8.11. Funcions que consulten"
    Escriu dues funcions de Python:

    - `alumnes_de(municipi)`, que retorni una llista de tuples amb el nom i els llinatges dels alumnes d'un municipi.
    - `suspeses_de(alumne_id)`, que retorni el nom de les assignatures que té suspeses un alumne i la nota.

    Prova-les amb Marratxí, Sóller i els alumnes 4 i 1.

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()


        def alumnes_de(municipi):
            cursor.execute(
                "SELECT nom, llinatges FROM alumnes WHERE municipi = %s ORDER BY llinatges",
                (municipi,),
            )
            return cursor.fetchall()


        def suspeses_de(alumne_id):
            cursor.execute(
                """SELECT s.nom, n.nota
                   FROM notes n
                   JOIN assignatures s ON n.assignatura_id = s.assignatura_id
                   WHERE n.alumne_id = %s AND n.nota < %s""",
                (alumne_id, 5),
            )
            return cursor.fetchall()


        print(alumnes_de("Marratxí"))
        print(alumnes_de("Sóller"))
        print(suspeses_de(4))
        print(suspeses_de(1))

        cursor.close()
        connexio.close()
        ```

        Resultats: `[('Hug', 'Bennàssar Vich'), ('Biel', 'Mas Riera')]`, una llista buida per a Sóller, `[('Matemàtiques I', Decimal('3.50'))]` i una llista buida per a l'alumne 1. Fins i tot el 5 de la condició es passa com a paràmetre.

!!! example "Repàs 8.12. Exportar a CSV"
    Escriu un programa que exporti totes les notes, amb el nom i els llinatges de l'alumne i el nom de l'assignatura, a un fitxer `notes_institut.csv` amb una fila de capçalera. Fes servir el mòdul `csv` de Python. Després, obre el fitxer amb un full de càlcul.

    ??? success "Solució"
        ```python
        import csv
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()

        cursor.execute(
            """SELECT a.nom, a.llinatges, s.nom, n.nota
               FROM notes n
               JOIN alumnes a ON n.alumne_id = a.alumne_id
               JOIN assignatures s ON n.assignatura_id = s.assignatura_id
               ORDER BY a.llinatges, s.nom"""
        )
        files = cursor.fetchall()

        with open("notes_institut.csv", "w", newline="", encoding="utf-8") as fitxer:
            escriptor = csv.writer(fitxer)
            escriptor.writerow(["nom", "llinatges", "assignatura", "nota"])
            for fila in files:
                escriptor.writerow(fila)

        print(len(files), "notes exportades")

        cursor.close()
        connexio.close()
        ```

        Mostra «17 notes exportades». El paràmetre `newline=""` evita que a Windows aparegui una línia en blanc entre fila i fila.

---

!!! quote "Fonts"
    Unitat elaborada a partir del curs en vídeo [«Hello SQL»](https://youtu.be/OuJerKzV5T0) de Brais Moure (MoureDev), al qual s'enllaça per lliçons, i del seu repositori de codi [mouredev/hello-sql](https://github.com/mouredev/hello-sql) ([llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)). Canvis respecte del repositori: no se'n reprodueix el codi literalment; els exemples s'han reescrit per a les bases de dades `institut` i `biblioteca`, amb comentaris en català; la comparació del *trigger* s'ha fet segura davant els `NULL`, i l'exemple d'injecció d'SQL és propi. Els apartats 8.7 i 8.8 (SQLite i exportació a fitxers) són de material propi i segueixen la documentació oficial del mòdul [`sqlite3`](https://docs.python.org/3/library/sqlite3.html) de Python (Python Software Foundation, [llicència PSF](https://docs.python.org/3/license.html)) i la de [SQLite](https://www.sqlite.org/lang.html) (domini públic). Els scripts `biblioteca.sql` i `institut_sqlite.sql` són adaptacions pròpies de les bases de dades de la unitat 6. Són propis: les explicacions, els exercicis, el repte i totes les solucions, provades amb MariaDB 10.11, MySQL 8.0 i Python 3.13; les dades són inventades.
