# Unitat 8. Banc d'exercicis d'SQL avançat i accés des de Python

Aquest banc completa els exercicis de la [unitat 8](u8-sql-avancat.md) amb **50 exercicis més**, ordenats per tipus i, dins de cada tipus, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una instrucció de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees (vista + agregació, *trigger* + condició, Python + transacció…) o trobar un error. |
| ★★★ | Repte | Pensar abans d'escriure: dades redundants, punts de retorn, programes que ajunten fitxers i bases de dades. |

| Apartat | Exercicis | Quants |
| --- | --- | --- |
| A. Llegeix i preveu (sense ordinador) | B8.1 a B8.8 | 8 |
| B. Vistes | B8.9 a B8.14 | 6 |
| C. Procediments | B8.15 a B8.19 | 5 |
| D. *Triggers* | B8.20 a B8.25 | 6 |
| E. Índexs i transaccions | B8.26 a B8.30 | 5 |
| F. Troba l'error | B8.31 a B8.37 | 7 |
| G. Python amb MySQL o MariaDB | B8.38 a B8.42 | 5 |
| H. Python amb SQLite | B8.43 a B8.47 | 5 |
| I. Programes complets | B8.48 a B8.50 | 3 |

Els apartats A i F són els que més s'assemblen a la part teòrica de l'examen; la resta, a la part pràctica.

!!! tip "Com treure'n profit"
    - **Torna a carregar les dades originals abans de cada exercici**: [`institut.sql`](fitxers/institut.sql) i, per als exercicis de la biblioteca, [`biblioteca.sql`](fitxers/biblioteca.sql). Les sortides de les solucions corresponen sempre a les dades originals. Si un exercici crea una vista, un procediment o un *trigger*, també desapareix en tornar a carregar l'script.
    - Per als exercicis amb SQLite, crea `institut.db` amb [`institut_sqlite.sql`](fitxers/institut_sqlite.sql) (apartat 8.7 de la unitat) i torna'l a crear abans de cada exercici. Per a l'exercici B8.48 necessites també [`notes.csv`](fitxers/notes.csv) de la unitat 7.
    - Als programes amb MySQL o MariaDB, canvia l'usuari i la contrasenya (`alumne`/`alumne` a les solucions) pels del teu ordinador.
    - Totes les dades són inventades. Les solucions s'han executat amb MariaDB 10.11, `mysql-connector-python` i Python 3.13 (amb el mòdul `sqlite3`), i els resultats que s'hi mostren són els obtinguts. A les sortides dels programes que llegeixen el teclat, el que hi ha escrit després de la pregunta és el que va introduir l'usuari. S'han tornat a comprovar amb MySQL 8.0: els resultats són els mateixos i, on el missatge d'error canvia (B8.26, B8.28, B8.29, B8.33, B8.37 i B8.41), s'hi indica el de MySQL.

## A. Llegeix i preveu (sense ordinador)

Respon primer a paper, sense executar res. Després, si l'exercici té codi, comprova la resposta a l'ordinador.

!!! example "B8.1. ★ Quina eina fa falta?"
    Per a cada situació, tria l'eina més adequada: **vista**, **procediment**, ***trigger***, **índex**, **transacció**, **consulta parametritzada** o **SQLite**.

    1. Una botiga vol saber, sense que ningú se n'hagi de recordar, qui ha canviat cada preu i quan.
    2. Una aplicació de mòbil ha de guardar les dades al mateix telèfon, sense cap servidor.
    3. La mateixa consulta de quatre taules apareix a tres pantalles diferents d'una aplicació.
    4. La cerca d'usuaris pel correu tarda molt, perquè n'hi ha mig milió.
    5. Matricular un alumne vol dir inserir-lo i inserir-li cinc notes: o tot o res.
    6. Un programa demana un nom per teclat i el cerca a la base de dades.

    ??? success "Solució"
        1. *Trigger* (`AFTER UPDATE` sobre la taula de productes, que insereixi una fila en una taula d'historial).
        2. SQLite: la base de dades és un fitxer dins el mateix dispositiu.
        3. Vista.
        4. Índex sobre la columna del correu (si és `UNIQUE`, ja en té un).
        5. Transacció.
        6. Consulta parametritzada: el nom va com a paràmetre, mai enganxat dins el text de la consulta.

!!! example "B8.2. ★ La vista es queda enrere?"
    Què mostra la darrera consulta? Pensa-ho abans d'executar-ho.

    ```sql
    CREATE VIEW v_palma AS
    SELECT alumne_id, nom, llinatges FROM alumnes WHERE municipi = 'Palma';

    UPDATE alumnes SET municipi = 'Inca' WHERE alumne_id = 1;

    SELECT COUNT(*) AS alumnes_palma FROM v_palma;
    ```

    ??? success "Solució"
        | alumnes_palma |
        | --- |
        | 4 |

        A l'origen hi ha cinc alumnes de Palma (Aina, Carla, Elena, Gemma i Irene). Com que una vista **no guarda dades** i torna a executar la consulta cada vegada, ja no hi compta l'Aina, que ara és d'Inca. Torna a carregar `institut.sql` abans del següent exercici.

!!! example "B8.3. ★ `NEW` i `OLD`"
    Completa la taula amb «sí» o «no»: dins un *trigger*, quines files es poden fer servir en cada tipus d'operació?

    | Operació | `OLD` | `NEW` |
    | --- | --- | --- |
    | `INSERT` | | |
    | `UPDATE` | | |
    | `DELETE` | | |

    Dins quin tipus de *trigger* (`BEFORE` o `AFTER`) es pot **canviar** un valor de `NEW` amb `SET`?

    ??? success "Solució"
        | Operació | `OLD` | `NEW` |
        | --- | --- | --- |
        | `INSERT` | no (la fila encara no existia) | sí |
        | `UPDATE` | sí (com era) | sí (com quedarà) |
        | `DELETE` | sí | no (la fila desapareix) |

        `NEW` només es pot modificar dins un *trigger* `BEFORE`: quan s'executa un `AFTER`, la fila ja s'ha guardat.

!!! example "B8.4. ★★ `BEFORE` o `AFTER`?"
    Per a cada *trigger*, digues si ha de ser `BEFORE` o `AFTER` i per què.

    1. Passa a majúscules el nom d'un grup abans de guardar-lo (`'2bb'` → `'2BB'`).
    2. Guarda una còpia de cada nota esborrada a la taula `notes_esborrades`.
    3. Impedeix un préstec si l'exemplar ja és en préstec.
    4. Suma 1 al comptador de préstecs d'un llibre cada vegada que se'n registra un.

    ??? success "Solució"
        1. `BEFORE`: només abans de guardar la fila es pot modificar `NEW`.
        2. `AFTER`: la còpia es guarda només si l'esborrat s'ha fet. També funcionaria amb `BEFORE`, però és més natural registrar el que ja ha passat.
        3. `BEFORE`: s'ha d'aturar l'operació (amb `SIGNAL`) abans que es faci.
        4. `AFTER`: el comptador només ha de pujar si el préstec s'ha inserit de veres (si un altre *trigger* `BEFORE` el rebutja, l'`AFTER` no s'executa).

!!! example "B8.5. ★★ Què queda després del `ROLLBACK`?"
    Quants resultats retorna cada `SELECT`? Fixa't bé en què està dins una transacció i què no.

    ```sql
    START TRANSACTION;
    UPDATE notes SET nota = 10 WHERE alumne_id = 1;
    DELETE FROM notes WHERE alumne_id = 2;
    ROLLBACK;
    SELECT COUNT(*) AS notes, SUM(nota = 10) AS deus FROM notes;

    UPDATE notes SET nota = 10 WHERE alumne_id = 1 AND assignatura_id = 1;
    ROLLBACK;
    SELECT nota FROM notes WHERE alumne_id = 1 AND assignatura_id = 1;
    ```

    ??? success "Solució"
        | notes | deus |
        | --- | --- |
        | 17 | 0 |

        | nota |
        | --- |
        | 10.00 |

        El primer `ROLLBACK` desfà els dos canvis: tornen a ser 17 notes i cap no és un 10. El segon `UPDATE` és **fora** de cap transacció: amb *autocommit*, es confirma tot sol en acabar, i el `ROLLBACK` posterior ja no té res per desfer. La nota de l'Aina queda en 10. (`SUM(nota = 10)` funciona perquè a MySQL i MariaDB una comparació val 1 si és certa i 0 si és falsa.)

!!! example "B8.6. ★★ Val la pena un índex?"
    Una aplicació de secretaria fa servir la taula `alumnes` amb 30.000 files. Per a cada columna, digues si hi crearies un índex i per què:

    1. `alumne_id`
    2. `correu`
    3. `municipi`, que es fa servir a quasi tots els informes per filtrar
    4. `data_naixement`, que només es consulta en un informe a final de curs
    5. `grup_id`

    I si la taula només tengués 25 files?

    ??? success "Solució"
        1. No: és la clau primària i ja té índex.
        2. No: és `UNIQUE` i ja en té un.
        3. Sí: es fa servir sovint per filtrar, i a 30.000 files es nota.
        4. Probablement no: es consulta poc, i l'índex s'hauria d'actualitzar a cada inserció i modificació.
        5. No: és clau forana i MySQL i MariaDB ja hi creen un índex automàticament.

        Amb 25 files, cap índex nou: revisar-les totes és immediat, i el gestor sovint ni tan sols faria servir l'índex.

!!! example "B8.7. ★★ Quina propietat ACID?"
    Relaciona cada situació amb la propietat ACID que la garanteix.

    1. Després del `COMMIT` se'n va el corrent; quan torna, la venda continua registrada.
    2. Mentre una professora corregeix notes dins una transacció, el tutor no veu les notes a mitges.
    3. Falla el segon `INSERT` d'una matrícula; el primer també es desfà.
    4. Una transacció no pot deixar una nota d'11, perquè la taula té un `CHECK`.

    ??? success "Solució"
        1. Durabilitat. 2. Isolament. 3. Atomicitat. 4. Consistència.

!!! example "B8.8. ★★ Quina consulta s'executa de veres?"
    Aquest programa és **vulnerable**. Si l'usuari escriu `Palma' OR municipi = 'Inca`, quina consulta s'envia al gestor? Quantes files mostra?

    ```python
    municipi = input("Municipi: ")
    cursor.execute(f"SELECT nom FROM alumnes WHERE municipi = '{municipi}'")
    print(len(cursor.fetchall()), "alumnes")
    ```

    ??? success "Solució"
        Per veure-ho, el programa pot mostrar la consulta abans d'executar-la:

        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()

        municipi = input("Municipi: ")
        consulta = f"SELECT nom FROM alumnes WHERE municipi = '{municipi}'"
        print(consulta)
        cursor.execute(consulta)
        print(len(cursor.fetchall()), "alumnes")

        cursor.close()
        connexio.close()
        ```

        ```text
        Municipi: Palma' OR municipi = 'Inca
        SELECT nom FROM alumnes WHERE municipi = 'Palma' OR municipi = 'Inca'
        6 alumnes
        ```

        Les cometes que escriu l'usuari tanquen el text i hi afegeixen una condició nova: surten els cinc alumnes de Palma i el d'Inca. Amb `cursor.execute("… WHERE municipi = %s", (municipi,))` sortirien 0 alumnes, perquè cap municipi no es diu així.

## B. Vistes

Base de dades `institut`. Recorda: `DROP VIEW nom;` esborra una vista, i `CREATE OR REPLACE VIEW` la torna a crear si ja existeix.

!!! example "B8.9. ★ Assignatures i professorat"
    Crea la vista `v_assignatures`, amb el nom de cada assignatura, les hores setmanals i el nom complet del professor o professora. Han de sortir **totes** les assignatures, també les que no tenen professor. Després, mostra la vista ordenada per hores, de més a menys.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_assignatures AS
        SELECT s.nom AS assignatura,
               s.hores_setmana,
               CONCAT(p.nom, ' ', p.llinatges) AS professor
        FROM assignatures s
        LEFT JOIN professors p ON s.professor_id = p.professor_id;

        SELECT * FROM v_assignatures ORDER BY hores_setmana DESC, assignatura;
        ```

        Resultat:

        | assignatura | hores_setmana | professor |
        | --- | --- | --- |
        | Matemàtiques I | 4 | Pere Llull Sureda |
        | Programació i Tractament de Dades I | 4 | Marta Coll Ripoll |
        | Programació i Tractament de Dades II | 4 | Xavier Ramon Alzina |
        | Llengua Catalana i Literatura I | 3 | Laura Bonnín Font |
        | Tecnologia | 3 | NULL |

        Amb `LEFT JOIN`, Tecnologia surt amb `NULL` al professor; amb `JOIN`, hauria desaparegut.

!!! example "B8.10. ★ Alumnes per curs"
    Crea la vista `v_alumnes_grup`, amb el nom complet de cada alumne, el nom del grup i el curs. Després, fes servir **la vista** per comptar quants alumnes hi ha a cada curs.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_alumnes_grup AS
        SELECT CONCAT(a.nom, ' ', a.llinatges) AS alumne, g.nom AS grup, g.curs
        FROM alumnes a
        LEFT JOIN grups g ON a.grup_id = g.grup_id;

        SELECT curs, COUNT(*) AS alumnes
        FROM v_alumnes_grup
        GROUP BY curs
        ORDER BY curs;
        ```

        Resultat:

        | curs | alumnes |
        | --- | --- |
        | NULL | 1 |
        | 1r de Batxillerat | 5 |
        | 2n de Batxillerat | 2 |
        | 4t d'ESO | 2 |

        El Joan no té grup i surt en una fila amb el curs `NULL`. Si no el volguessis comptar, afegiries `WHERE curs IS NOT NULL`.

!!! example "B8.11. ★★ Les mitjanes, a punt"
    Crea la vista `v_mitjanes`, amb l'identificador, el nom complet, el nombre de notes i la mitjana (dos decimals) de cada alumne que té alguna nota. Fent servir la vista, mostra els alumnes amb una mitjana de 7 o més, de la més alta a la més baixa.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_mitjanes AS
        SELECT a.alumne_id,
               CONCAT(a.nom, ' ', a.llinatges) AS alumne,
               COUNT(*) AS notes,
               ROUND(AVG(n.nota), 2) AS mitjana
        FROM alumnes a
        JOIN notes n ON n.alumne_id = a.alumne_id
        GROUP BY a.alumne_id, a.nom, a.llinatges;

        SELECT alumne, notes, mitjana
        FROM v_mitjanes
        WHERE mitjana >= 7
        ORDER BY mitjana DESC;
        ```

        Resultat:

        | alumne | notes | mitjana |
        | --- | --- | --- |
        | Fèlix Roig Coll | 1 | 9.00 |
        | Carla Vidal Bauzà | 2 | 8.88 |
        | Irene Fiol Torres | 1 | 8.25 |
        | Aina Ferrer Pons | 3 | 8.25 |
        | Elena Garcia Ramis | 2 | 8.13 |

        Des de fora, la vista es filtra amb `WHERE` encara que per dins tengui un `GROUP BY`: no fa falta `HAVING`.

!!! example "B8.12. ★★ De número a qualificació"
    Crea la vista `v_qualificacions`, amb l'alumne (nom), l'assignatura, la nota i la qualificació en text: *Insuficient* (menys de 5), *Suficient* (de 5 a menys de 6), *Bé* (de 6 a menys de 7), *Notable* (de 7 a menys de 9) i *Excel·lent* (9 o més). Després, compta quantes notes hi ha de cada qualificació.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_qualificacions AS
        SELECT a.nom AS alumne, s.nom AS assignatura, n.nota,
               CASE
                   WHEN n.nota < 5 THEN 'Insuficient'
                   WHEN n.nota < 6 THEN 'Suficient'
                   WHEN n.nota < 7 THEN 'Bé'
                   WHEN n.nota < 9 THEN 'Notable'
                   ELSE 'Excel·lent'
               END AS qualificacio
        FROM notes n
        JOIN alumnes a ON n.alumne_id = a.alumne_id
        JOIN assignatures s ON n.assignatura_id = s.assignatura_id;

        SELECT qualificacio, COUNT(*) AS notes
        FROM v_qualificacions
        GROUP BY qualificacio
        ORDER BY MIN(nota);
        ```

        Resultat:

        | qualificacio | notes |
        | --- | --- |
        | Insuficient | 3 |
        | Suficient | 2 |
        | Bé | 3 |
        | Notable | 6 |
        | Excel·lent | 3 |

        `CASE` prova les condicions en ordre i es queda amb la primera certa; per això no cal escriure `n.nota >= 5 AND n.nota < 6`. `ORDER BY MIN(nota)` ordena les qualificacions de la més baixa a la més alta.

!!! example "B8.13. ★★ Qui no té notes?"
    Crea la vista `v_sense_notes`, amb el nom complet i el grup dels alumnes que **no tenen cap nota**. Comprova-la. Després, posa una nota al primer alumne que hi surti i torna a consultar la vista.

    ??? success "Solució"
        ```sql
        CREATE VIEW v_sense_notes AS
        SELECT CONCAT(a.nom, ' ', a.llinatges) AS alumne, g.nom AS grup
        FROM alumnes a
        LEFT JOIN notes n ON n.alumne_id = a.alumne_id
        LEFT JOIN grups g ON a.grup_id = g.grup_id
        WHERE n.alumne_id IS NULL;

        SELECT * FROM v_sense_notes;
        INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (10, 5, 7.00);
        SELECT * FROM v_sense_notes;
        ```

        Resultat:

        | alumne | grup |
        | --- | --- |
        | Joan Amengual Mir | NULL |

        *(cap fila)*

        Només el Joan no té notes. Quan n'hi posam una, la vista queda buida tota sola: és el patró `LEFT JOIN … WHERE … IS NULL` de la unitat 6, guardat amb un nom.

!!! example "B8.14. ★★★ Es pot modificar a través d'una vista?"
    Algunes vistes senzilles (una sola taula, sense `GROUP BY`, sense `DISTINCT`) deixen fer `UPDATE` a través seu, i el canvi es fa a la taula original. Prova-ho:

    1. Crea la vista `v_palma` de l'exercici B8.2 i, a través de la vista, canvia el nom de l'alumne 3 per `Carla Maria`. Comprova la taula `alumnes`.
    2. Crea la vista `v_per_municipi`, amb cada municipi i el nombre d'alumnes, i intenta canviar-hi un municipi. Què passa? Per què?

    ??? success "Solució"
        ```sql
        CREATE VIEW v_palma AS
        SELECT alumne_id, nom, llinatges FROM alumnes WHERE municipi = 'Palma';
        UPDATE v_palma SET nom = 'Carla Maria' WHERE alumne_id = 3;
        SELECT alumne_id, nom, municipi FROM alumnes WHERE alumne_id = 3;

        CREATE VIEW v_per_municipi AS
        SELECT municipi, COUNT(*) AS alumnes FROM alumnes GROUP BY municipi;
        UPDATE v_per_municipi SET municipi = 'Ciutat' WHERE municipi = 'Palma';
        ```

        Resultat:

        | alumne_id | nom | municipi |
        | --- | --- | --- |
        | 3 | Carla Maria | Palma |

        ```text
        ERROR 1288 (HY000): The target table v_per_municipi of the UPDATE is not updatable
        ```

        La primera vista és «actualitzable»: cada fila de la vista correspon exactament a una fila d'`alumnes`, i el gestor sap quina ha de canviar. A la segona, cada fila és un **resum** de moltes files i el gestor no pot saber què vol dir canviar-la. En la pràctica, les vistes es fan servir sobretot per **consultar**; les modificacions es fan a les taules.

## C. Procediments

Base de dades `institut`. Recorda `DELIMITER` a la consola i a Workbench (a phpMyAdmin, el camp **Delimitador**).

!!! example "B8.15. ★ Grups i alumnes"
    Crea el procediment `p_grups`, **sense paràmetres**, que mostri el nom de cada grup, el curs i el nombre d'alumnes, també dels grups que no en tenguin. Crida'l.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_grups()
        BEGIN
            SELECT g.nom AS grup, g.curs, COUNT(a.alumne_id) AS alumnes
            FROM grups g
            LEFT JOIN alumnes a ON a.grup_id = g.grup_id
            GROUP BY g.grup_id, g.nom, g.curs
            ORDER BY g.nom;
        END//
        DELIMITER ;

        CALL p_grups();
        ```

        Resultat:

        | grup | curs | alumnes |
        | --- | --- | --- |
        | 1BA | 1r de Batxillerat | 3 |
        | 1BB | 1r de Batxillerat | 2 |
        | 2BA | 2n de Batxillerat | 2 |
        | 4EA | 4t d'ESO | 2 |

        Un procediment sense paràmetres es declara i es crida amb els parèntesis buits. `COUNT(a.alumne_id)`, i no `COUNT(*)`, perquè un grup sense alumnes doni 0.

!!! example "B8.16. ★ Notes d'una assignatura"
    Crea el procediment `p_notes_assignatura`, que rebi el **nom** d'una assignatura i mostri el nom complet dels alumnes i la nota, de la més alta a la més baixa. Prova'l amb `'Matemàtiques I'`.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_notes_assignatura(IN p_assignatura VARCHAR(80))
        BEGIN
            SELECT CONCAT(a.nom, ' ', a.llinatges) AS alumne, n.nota
            FROM notes n
            JOIN alumnes a ON n.alumne_id = a.alumne_id
            JOIN assignatures s ON n.assignatura_id = s.assignatura_id
            WHERE s.nom = p_assignatura
            ORDER BY n.nota DESC;
        END//
        DELIMITER ;

        CALL p_notes_assignatura('Matemàtiques I');
        ```

        Resultat:

        | alumne | nota |
        | --- | --- |
        | Carla Vidal Bauzà | 8.00 |
        | Aina Ferrer Pons | 7.00 |
        | Biel Mas Riera | 5.50 |
        | Dani Oliver Serra | 3.50 |

        Posar el prefix `p_` als paràmetres evita confondre'ls amb les columnes: si el paràmetre es digués `nom`, `WHERE s.nom = nom` seria ambigu.

!!! example "B8.17. ★★ Un procediment que retorna un valor"
    Un procediment també pot **retornar** valors amb paràmetres `OUT`. Crea `p_compta_suspeses(IN p_assignatura INT, OUT p_total INT)`, que guardi a `p_total` quantes notes inferiors a 5 té l'assignatura. Crida'l per a les assignatures 1 i 2 guardant el resultat en una **variable de sessió** (`@total`) i mostra-la.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_compta_suspeses(IN p_assignatura INT, OUT p_total INT)
        BEGIN
            SELECT COUNT(*) INTO p_total
            FROM notes
            WHERE assignatura_id = p_assignatura AND nota < 5;
        END//
        DELIMITER ;

        CALL p_compta_suspeses(1, @total);
        SELECT @total AS suspeses_ptd1;
        CALL p_compta_suspeses(2, @total);
        SELECT @total AS suspeses_mates;
        ```

        Resultat:

        | suspeses_ptd1 |
        | --- |
        | 1 |

        | suspeses_mates |
        | --- |
        | 1 |

        Les variables que comencen per `@` són de la sessió: duren fins que tanques la connexió. `SELECT … INTO` guarda el resultat en una variable en lloc de mostrar-lo.

!!! example "B8.18. ★★ Canviar de grup, amb validació"
    Crea `p_canvia_grup(IN p_alumne INT, IN p_grup VARCHAR(20))`, que posi l'alumne al grup amb aquest **nom**. Si el grup no existeix, ha de donar l'error «Aquest grup no existeix» i no canviar res. Prova'l posant el Joan (alumne 10) a `2BA` i, després, a `3BX`.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_canvia_grup(IN p_alumne INT, IN p_grup VARCHAR(20))
        BEGIN
            DECLARE v_grup INT;
            SELECT grup_id INTO v_grup FROM grups WHERE nom = p_grup;
            IF v_grup IS NULL THEN
                SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Aquest grup no existeix';
            END IF;
            UPDATE alumnes SET grup_id = v_grup WHERE alumne_id = p_alumne;
        END//
        DELIMITER ;

        CALL p_canvia_grup(10, '2BA');
        SELECT a.nom, g.nom AS grup FROM alumnes a JOIN grups g ON a.grup_id = g.grup_id WHERE a.alumne_id = 10;
        CALL p_canvia_grup(10, '3BX');
        ```

        Resultat:

        | nom | grup |
        | --- | --- |
        | Joan | 2BA |

        ```text
        ERROR 1644 (45000): Aquest grup no existeix
        ```

        Si el `SELECT … INTO` no troba cap fila, la variable es queda a `NULL` (MariaDB i MySQL hi afegeixen un avís, no un error). El `SIGNAL` atura el procediment abans de l'`UPDATE`.

!!! example "B8.19. ★★★ Arrodonir els quatre i mig"
    Un departament ha decidit que les notes d'entre 4,50 i 4,99 d'una assignatura s'arrodoneixen a 5. Crea `p_arrodoneix(IN p_assignatura INT)`, que ho faci i, en acabar, mostri quantes notes ha canviat amb la funció `ROW_COUNT()`. Prova'l amb les assignatures 1 i 2 i comprova les notes de PTD I.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE PROCEDURE p_arrodoneix(IN p_assignatura INT)
        BEGIN
            UPDATE notes
            SET nota = 5
            WHERE assignatura_id = p_assignatura AND nota >= 4.5 AND nota < 5;
            SELECT ROW_COUNT() AS notes_canviades;
        END//
        DELIMITER ;

        CALL p_arrodoneix(1);
        CALL p_arrodoneix(2);
        SELECT alumne_id, nota FROM notes WHERE assignatura_id = 1 ORDER BY nota;
        ```

        Resultat:

        | notes_canviades |
        | --- |
        | 1 |

        | notes_canviades |
        | --- |
        | 0 |

        | alumne_id | nota |
        | --- | --- |
        | 2 | 5.00 |
        | 4 | 6.25 |
        | 5 | 7.50 |
        | 1 | 8.50 |
        | 3 | 9.75 |

        A PTD I només el Biel tenia un 4,75. A Matemàtiques I, el Dani té un 3,50 i no s'arrodoneix. `ROW_COUNT()` diu quantes files ha modificat la darrera instrucció, com `cursor.rowcount` a Python.

## D. *Triggers*

Els exercicis B8.20 a B8.22 són sobre `institut`, i els B8.23 a B8.25, sobre `biblioteca` (carrega [`biblioteca.sql`](fitxers/biblioteca.sql)). Per veure els *triggers* que hi ha: `SHOW TRIGGERS;`. Per esborrar-ne un: `DROP TRIGGER nom;`.

!!! example "B8.20. ★ Una paperera de notes"
    Crea la taula `notes_esborrades` (alumne, assignatura, nota i data i hora de l'esborrat) i un *trigger* que hi guardi cada nota que s'esborri de `notes`. Esborra les notes del Dani (alumne 4) i mira la paperera.

    ??? success "Solució"
        ```sql
        CREATE TABLE notes_esborrades (
            alumne_id INT,
            assignatura_id INT,
            nota DECIMAL(4,2),
            esborrada DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        DELIMITER //
        CREATE TRIGGER tg_paperera
        AFTER DELETE ON notes
        FOR EACH ROW
        BEGIN
            INSERT INTO notes_esborrades (alumne_id, assignatura_id, nota)
            VALUES (OLD.alumne_id, OLD.assignatura_id, OLD.nota);
        END//
        DELIMITER ;

        DELETE FROM notes WHERE alumne_id = 4;
        SELECT alumne_id, assignatura_id, nota FROM notes_esborrades;
        ```

        Resultat:

        | alumne_id | assignatura_id | nota |
        | --- | --- | --- |
        | 4 | 1 | 6.25 |
        | 4 | 2 | 3.50 |
        | 4 | 3 | 5.00 |

        El `DELETE` esborra tres files i el *trigger* s'executa tres vegades (`FOR EACH ROW`). Dins un `DELETE` només hi ha `OLD`. La columna `esborrada` agafa la data i l'hora del moment, que no es mostren aquí perquè canvien a cada execució.

!!! example "B8.21. ★ Noms de grup en majúscules"
    Crea un *trigger* que, abans d'inserir un grup, passi el nom a majúscules i en llevi els espais del principi i del final. Insereix el grup `' 2bb '` (2n de Batxillerat) i comprova-ho.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE TRIGGER tg_grup_majuscules
        BEFORE INSERT ON grups
        FOR EACH ROW
        BEGIN
            SET NEW.nom = UPPER(TRIM(NEW.nom));
        END//
        DELIMITER ;

        INSERT INTO grups (nom, curs) VALUES (' 2bb ', '2n de Batxillerat');
        SELECT grup_id, CONCAT('[', nom, ']') AS nom FROM grups WHERE grup_id = 5;
        ```

        Resultat:

        | grup_id | nom |
        | --- | --- |
        | 5 | [2BB] |

        Els claudàtors serveixen per veure que no hi ha quedat cap espai.

!!! example "B8.22. ★★ Un correu que sembli un correu"
    Crea un *trigger* que impedeixi inserir un alumne amb un correu que no contengui `@`, amb el missatge «Correu no vàlid». Un correu `NULL` s'ha d'acceptar. Prova-ho amb tres alumnes nous del grup 4: un amb `kai.pou@exemple.cat`, un sense correu i un amb `lia.riera.exemple.cat`.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE TRIGGER tg_correu_valid
        BEFORE INSERT ON alumnes
        FOR EACH ROW
        BEGIN
            IF NEW.correu IS NOT NULL AND NEW.correu NOT LIKE '%@%' THEN
                SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Correu no vàlid';
            END IF;
        END//
        DELIMITER ;

        INSERT INTO alumnes (nom, llinatges, correu, grup_id) VALUES ('Kai', 'Pou Salom', 'kai.pou@exemple.cat', 4);
        INSERT INTO alumnes (nom, llinatges, correu, grup_id) VALUES ('Mar', 'Vives Coll', NULL, 4);
        INSERT INTO alumnes (nom, llinatges, correu, grup_id) VALUES ('Lia', 'Riera Vives', 'lia.riera.exemple.cat', 4);
        SELECT nom, correu FROM alumnes WHERE alumne_id > 10;
        ```

        Resultat:

        ```text
        ERROR 1644 (45000): Correu no vàlid
        ```

        | nom | correu |
        | --- | --- |
        | Kai | kai.pou@exemple.cat |
        | Mar | NULL |

        Sense la condició `NEW.correu IS NOT NULL`, `NULL NOT LIKE '%@%'` donaria `NULL` i el `IF` tampoc no s'executaria: el resultat seria el mateix. Però escriure-ho deixa clar que els `NULL` s'accepten a posta. Aquesta comprovació és molt simple: només mira que hi hagi una `@`.

!!! example "B8.23. ★★ Un exemplar no es pot prestar dues vegades"
    A l'exercici 8.3 de la unitat quedava una pregunta: el *trigger* no comprovava si l'exemplar ja estava prestat. Crea `tg_exemplar_lliure`, que impedeixi inserir un préstec d'un exemplar que té un préstec **pendent**. Prova-ho amb l'exemplar 4 (pendent) i amb l'exemplar 1 (retornat).

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE TRIGGER tg_exemplar_lliure
        BEFORE INSERT ON prestecs
        FOR EACH ROW
        BEGIN
            IF EXISTS (SELECT 1 FROM prestecs
                       WHERE exemplar_id = NEW.exemplar_id AND data_retorn IS NULL) THEN
                SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Aquest exemplar ja és en préstec';
            END IF;
        END//
        DELIMITER ;

        INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec) VALUES (4, 2, '2026-11-02');
        INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec) VALUES (1, 2, '2026-11-02');
        SELECT prestec_id, exemplar_id, usuari_id, data_prestec FROM prestecs WHERE data_retorn IS NULL;
        ```

        Resultat:

        ```text
        ERROR 1644 (45000): Aquest exemplar ja és en préstec
        ```

        | prestec_id | exemplar_id | usuari_id | data_prestec |
        | --- | --- | --- | --- |
        | 2 | 4 | 1 | 2026-10-20 |
        | 3 | 2 | 2 | 2026-10-22 |
        | 5 | 3 | 3 | 2026-10-28 |
        | 6 | 1 | 2 | 2026-11-02 |

        `EXISTS (subconsulta)` és cert si la subconsulta retorna alguna fila; és més clar que comptar-les quan només importa si n'hi ha o no. Si a la mateixa base de dades ja tens el *trigger* `tg_maxim_prestecs` de l'exercici 8.3, n'hi haurà dos de `BEFORE INSERT` sobre `prestecs`. Les versions actuals de MySQL i MariaDB ho permeten (comprovat amb MariaDB 10.11 i MySQL 8.0: els dos *triggers* es creen i cadascun fa la seva comprovació); en una versió antiga que no ho accepti, ajunta les dues comprovacions en un sol *trigger*.

!!! example "B8.24. ★★ Una devolució no es desfà"
    Un cop un préstec té data de retorn, no s'ha de poder canviar. Crea un *trigger* que impedeixi qualsevol `UPDATE` que modifiqui `data_retorn` si ja tenia valor. Prova-ho tornant el préstec 2 avui i, després, intentant canviar la data de retorn del préstec 1.

    ??? success "Solució"
        ```sql
        DELIMITER //
        CREATE TRIGGER tg_retorn_fix
        BEFORE UPDATE ON prestecs
        FOR EACH ROW
        BEGIN
            IF OLD.data_retorn IS NOT NULL AND NOT (OLD.data_retorn <=> NEW.data_retorn) THEN
                SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Aquest préstec ja estava retornat';
            END IF;
        END//
        DELIMITER ;

        UPDATE prestecs SET data_retorn = '2026-11-03' WHERE prestec_id = 2;
        UPDATE prestecs SET data_retorn = '2026-11-03' WHERE prestec_id = 1;
        SELECT prestec_id, data_prestec, data_retorn FROM prestecs WHERE prestec_id IN (1, 2);
        ```

        Resultat:

        ```text
        ERROR 1644 (45000): Aquest préstec ja estava retornat
        ```

        | prestec_id | data_prestec | data_retorn |
        | --- | --- | --- |
        | 1 | 2026-10-01 | 2026-10-15 |
        | 2 | 2026-10-20 | 2026-11-03 |

        El préstec 2 estava pendent (`OLD.data_retorn` era `NULL`) i s'accepta. El préstec 1 conserva la data original. Fixa't en l'operador `<=>`, que ja vas veure a la unitat: permet comparar també amb `NULL`, i així el *trigger* també impedeix tornar a posar la data a `NULL`.

!!! example "B8.25. ★★★ Un comptador automàtic"
    La bibliotecària vol veure ràpidament quantes vegades s'ha prestat cada llibre.

    1. Afegeix a `llibres` la columna `prestecs_totals INT NOT NULL DEFAULT 0` i omple-la amb els préstecs que ja hi ha (pista: `UPDATE` amb una subconsulta).
    2. Crea un *trigger* que hi sumi 1 cada vegada que s'insereix un préstec d'un exemplar del llibre.
    3. Insereix un préstec de l'exemplar 1 i mostra els llibres amb el comptador.
    4. Aquesta columna és una dada **redundant** (es podria calcular). Quin avantatge i quin perill té?

    ??? success "Solució"
        ```sql
        ALTER TABLE llibres ADD prestecs_totals INT NOT NULL DEFAULT 0;

        UPDATE llibres l
        SET prestecs_totals = (SELECT COUNT(*)
                               FROM prestecs p
                               JOIN exemplars e ON p.exemplar_id = e.exemplar_id
                               WHERE e.llibre_id = l.llibre_id);

        DELIMITER //
        CREATE TRIGGER tg_compta_prestecs
        AFTER INSERT ON prestecs
        FOR EACH ROW
        BEGIN
            UPDATE llibres
            SET prestecs_totals = prestecs_totals + 1
            WHERE llibre_id = (SELECT llibre_id FROM exemplars WHERE exemplar_id = NEW.exemplar_id);
        END//
        DELIMITER ;

        INSERT INTO prestecs (exemplar_id, usuari_id, data_prestec) VALUES (1, 2, '2026-11-04');
        SELECT titol, prestecs_totals FROM llibres ORDER BY prestecs_totals DESC;
        ```

        Resultat:

        | titol | prestecs_totals |
        | --- | --- |
        | La plaça del Diamant | 4 |
        | Mort de dama | 1 |
        | Nosaltres, els valencians | 1 |

        4. **Avantatge**: consultar el comptador és immediat, sense `JOIN` ni `COUNT`. **Perill**: si algú esborra un préstec o el modifica directament, el comptador ja no quadra (caldria un altre *trigger* per a `DELETE`). És una **desnormalització** conscient: la unitat 5 recomanava evitar dades que es poden calcular, i aquí s'hi renuncia per velocitat. Una vista amb `COUNT` seria l'alternativa sense redundància.

## E. Índexs i transaccions

Base de dades `institut`.

!!! example "B8.26. ★ `EXPLAIN` abans i després"
    Executa `EXPLAIN` sobre la consulta `SELECT nom FROM alumnes WHERE municipi = 'Inca';`. Crea un índex sobre `municipi` i torna-ho a executar. Mira les columnes `type`, `possible_keys` i `key`. Què ha canviat?

    ??? success "Solució"
        ```sql
        EXPLAIN SELECT nom FROM alumnes WHERE municipi = 'Inca';
        CREATE INDEX idx_municipi ON alumnes(municipi);
        EXPLAIN SELECT nom FROM alumnes WHERE municipi = 'Inca';
        ```

        Resultat:

        | id | select_type | table | type | possible_keys | key | key_len | ref | rows | Extra |
        | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
        | 1 | SIMPLE | alumnes | ALL | NULL | NULL | NULL | NULL | 10 | Using where |

        | id | select_type | table | type | possible_keys | key | key_len | ref | rows | Extra |
        | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
        | 1 | SIMPLE | alumnes | ref | idx_municipi | idx_municipi | 203 | const | 1 | Using index condition |

        Abans: `type` = `ALL` (recorre totes les files) i cap índex possible. Després: el gestor fa servir `idx_municipi` (`key`), amb un accés de tipus `ref` (va directament a les files que tenen aquest valor). La columna `rows` és una **estimació** del gestor, no un recompte exacte. Amb deu files no hi ha cap diferència de temps, però amb milers sí. Segons la versió i les dades, el gestor pot decidir no fer servir l'índex en taules molt petites; no és cap error. La taula de més amunt és la de MariaDB. MySQL 8 hi afegeix dues columnes (`partitions`, buida, i `filtered`, un percentatge estimat) i, després de crear l'índex, a `Extra` posa `NULL` en lloc de `Using index condition`; `type`, `possible_keys`, `key` i `rows` coincideixen.

!!! example "B8.27. ★★ L'ordre de les columnes d'un índex"
    Es crea l'índex compost `CREATE INDEX idx_mun_llin ON alumnes(municipi, llinatges);`. Funciona com una guia telefònica ordenada primer per municipi i, dins cada municipi, per llinatges. Quines d'aquestes consultes el poden aprofitar?

    1. `… WHERE municipi = 'Palma'`
    2. `… WHERE municipi = 'Palma' AND llinatges = 'Vidal Bauzà'`
    3. `… WHERE llinatges = 'Vidal Bauzà'`
    4. `… WHERE municipi = 'Palma' ORDER BY llinatges`

    ??? success "Solució"
        1, 2 i 4. La 3 no: és com cercar un llinatge en una guia ordenada per municipis, s'han de mirar tots els municipis. Un índex compost serveix per a les consultes que fan servir les seves columnes **començant per la primera**. A la 4, a més, les files de Palma ja surten ordenades pels llinatges.

!!! example "B8.28. ★★ Un índex que no deixa repetir"
    Crea un índex únic sobre el nom i els llinatges dels professors, perquè no es pugui donar d'alta dues vegades la mateixa persona. Intenta inserir de nou la Marta Coll Ripoll i, després, la Marta Coll Mas.

    ??? success "Solució"
        ```sql
        CREATE UNIQUE INDEX idx_professor_unic ON professors(nom, llinatges);

        INSERT INTO professors (nom, llinatges, departament) VALUES ('Marta', 'Coll Ripoll', 'Tecnologia');
        INSERT INTO professors (nom, llinatges, departament) VALUES ('Marta', 'Coll Mas', 'Música');
        SELECT professor_id, nom, llinatges FROM professors WHERE nom = 'Marta';
        ```

        Resultat:

        ```text
        ERROR 1062 (23000): Duplicate entry 'Marta-Coll Ripoll' for key 'idx_professor_unic'
        ```

        Amb MySQL 8, el missatge diu el nom de l'índex precedit del de la taula: `for key 'professors.idx_professor_unic'`.

        | professor_id | nom | llinatges |
        | --- | --- | --- |
        | 6 | Marta | Coll Mas |
        | 1 | Marta | Coll Ripoll |

        La unicitat és de la **combinació**: es poden repetir noms i es poden repetir llinatges, però no tots dos alhora. És el mateix que fa una restricció `UNIQUE (nom, llinatges)` en crear la taula.

!!! example "B8.29. ★★ Un error no desfà la transacció tot sol"
    Què queda guardat després d'aquest script? Executa'l i comprova-ho.

    ```sql
    START TRANSACTION;
    UPDATE alumnes SET grup_id = 3 WHERE alumne_id = 10;
    INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (10, 4, 11);
    COMMIT;
    ```

    ??? success "Solució"
        ```sql
        START TRANSACTION;
        UPDATE alumnes SET grup_id = 3 WHERE alumne_id = 10;
        INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (10, 4, 11);
        COMMIT;
        SELECT nom, grup_id FROM alumnes WHERE alumne_id = 10;
        SELECT COUNT(*) AS notes_joan FROM notes WHERE alumne_id = 10;
        ```

        Resultat:

        ```text
        ERROR 4025 (23000): CONSTRAINT `notes.nota` failed for `institut`.`notes`
        ```

        | nom | grup_id |
        | --- | --- |
        | Joan | 3 |

        | notes_joan |
        | --- |
        | 0 |

        L'`INSERT` falla pel `CHECK`, però **l'`UPDATE` queda guardat**: el gestor rebutja la instrucció que falla, no la transacció sencera, i el `COMMIT` confirma el que s'havia fet bé. Qui decideix si cal desfer-ho tot és el programa, amb `ROLLBACK`. Per això, a Python, el `rollback()` va dins l'`except` (exercici B8.41). El text de l'error és el de MariaDB; MySQL 8 dona `ERROR 3819 (HY000): Check constraint 'notes_chk_1' is violated.`, i el resultat és el mateix: el Joan queda al grup 3 i sense notes.

!!! example "B8.30. ★★★ Punts de retorn"
    Dins una transacció, `SAVEPOINT nom` marca un punt, i `ROLLBACK TO nom` desfà només el que s'ha fet després d'aquell punt. Executa aquest script i explica el resultat:

    ```sql
    START TRANSACTION;
    INSERT INTO grups (nom, curs) VALUES ('2BB', '2n de Batxillerat');
    SAVEPOINT grup_creat;
    UPDATE alumnes SET grup_id = 5 WHERE grup_id = 3;
    ROLLBACK TO grup_creat;
    COMMIT;
    ```

    ??? success "Solució"
        ```sql
        START TRANSACTION;
        INSERT INTO grups (nom, curs) VALUES ('2BB', '2n de Batxillerat');
        SAVEPOINT grup_creat;
        UPDATE alumnes SET grup_id = 5 WHERE grup_id = 3;
        ROLLBACK TO grup_creat;
        COMMIT;
        SELECT grup_id, nom FROM grups WHERE grup_id >= 3;
        SELECT nom, grup_id FROM alumnes WHERE alumne_id IN (6, 7);
        ```

        Resultat:

        | grup_id | nom |
        | --- | --- |
        | 3 | 2BA |
        | 4 | 4EA |
        | 5 | 2BB |

        | nom | grup_id |
        | --- | --- |
        | Fèlix | 3 |
        | Gemma | 3 |

        El grup 2BB queda creat (era abans del punt de retorn), però el Fèlix i la Gemma continuen al grup 3, perquè l'`UPDATE` es va desfer amb `ROLLBACK TO`.

## F. Troba l'error

Cada programa té **un** error. Troba'l, explica'l i corregeix-lo. La sortida que es mostra és la que dona de veres el programa amb l'error.

!!! example "B8.31. ★ La tupla que no és una tupla"
    ```python
    municipi = input("Municipi: ")
    cursor.execute("SELECT nom FROM alumnes WHERE municipi = %s", (municipi))
    print(cursor.fetchall())
    ```

    ??? success "Solució"
        Sortida amb l'error (l'`except` només serveix per mostrar-lo):

        ```text
        Municipi: Inca
        ProgrammingError - Could not process parameters: str(Inca), it must be of type list, tuple or dict
        ```

        `(municipi)` és només el text entre parèntesis, no una tupla, i el connector no sap com repartir-lo entre els `%s`. El missatge exacte pot canviar segons la versió del connector. Correcció: `(municipi,)`, amb la coma.

!!! example "B8.32. ★ Desat… o no?"
    El programa diu «Nota desada», però en tornar a obrir la base de dades la nota no hi és.

    ```python
    cursor.execute("INSERT INTO notes VALUES (%s, %s, %s)", (10, 5, 6.5))
    print("Nota desada.")
    cursor.close()
    connexio.close()
    ```

    ??? success "Solució"
        Sortida, comprovant-ho després amb una connexió nova:

        ```text
        Nota desada.
        Notes del Joan: 0
        ```

        Falta `connexio.commit()` abans de tancar. El connector obre una transacció i, si la connexió es tanca sense confirmar-la, el gestor la desfà.

!!! example "B8.33. ★★ Massa cometes"
    Aquest programa dona un error, encara que el nom existeixi:

    ```python
    nom = input("Nom: ")
    cursor.execute("SELECT llinatges FROM alumnes WHERE nom = '%s'", (nom,))
    print(cursor.fetchall())
    ```

    ??? success "Solució"
        ```text
        Nom: Aina
        mysql.connector.errors.ProgrammingError: 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near 'Aina''' at line 1
        ```

        Amb MySQL 8, el missatge és el mateix, però diu «your MySQL server version». El connector ja posa les cometes al valor. Amb `'%s'`, la consulta que arriba al gestor és `… WHERE nom = ''Aina''`: dues cometes buides, la paraula `Aina` solta i dues cometes més, que no és SQL vàlid. Correcció: `WHERE nom = %s`, sense cometes.

!!! example "B8.34. ★★ El marcador d'un altre gestor"
    Un programa que funcionava amb MySQL s'ha passat a SQLite i ara falla:

    ```python
    import sqlite3

    connexio = sqlite3.connect("institut.db")
    cursor = connexio.cursor()
    cursor.execute("SELECT nom FROM alumnes WHERE municipi = %s", ("Inca",))
    print(cursor.fetchall())
    ```

    ??? success "Solució"
        ```text
        sqlite3.OperationalError: near "%": syntax error
        ```

        SQLite fa servir `?` com a marcador, no `%s`. Correcció: `"… WHERE municipi = ?"`. És la diferència més habitual en passar d'un gestor a l'altre.

!!! example "B8.35. ★★ El segon recorregut"
    La segona llista surt buida. Per què?

    ```python
    cursor.execute("SELECT nom FROM grups ORDER BY nom")
    print("Grups:", cursor.fetchall())
    print("Un altre cop:", cursor.fetchall())
    ```

    ??? success "Solució"
        Sortida (amb SQLite; amb MySQL passa el mateix):

        ```text
        Grups: [('1BA',), ('1BB',), ('2BA',), ('4EA',)]
        Un altre cop: []
        ```

        El cursor llegeix els resultats **una sola vegada**: el primer `fetchall()` els recull tots i, després, no en queda cap. Si els necessites dues vegades, guarda'ls en una variable (`grups = cursor.fetchall()`) o torna a executar la consulta.

!!! example "B8.36. ★★ La clau forana que no vigila"
    A SQLite, aquest programa insereix una nota per a l'alumne 99, que no existeix, i no dona cap error. Què hi falta?

    ```python
    import sqlite3

    connexio = sqlite3.connect("institut.db")
    with connexio:
        connexio.execute("INSERT INTO notes VALUES (?, ?, ?)", (99, 1, 5))
    print("Inserida")
    ```

    ??? success "Solució"
        Sortida del programa i, a continuació, de la versió corregida:

        ```text
        Inserida
        Error: FOREIGN KEY constraint failed
        ```

        A SQLite, les claus foranes **no es comproven** si no s'activen a cada connexió amb `PRAGMA foreign_keys = ON`. L'script `institut_sqlite.sql` les activa, però només per a la connexió que l'executa.

!!! example "B8.37. ★★ El procediment tallat"
    En executar aquest script a la consola de MariaDB, dona un error de sintaxi. Per què?

    ```sql
    CREATE PROCEDURE p_total_alumnes()
    BEGIN
        SELECT COUNT(*) AS alumnes FROM alumnes;
    END;
    ```

    ??? success "Solució"
        Error que dona (el client envia el text fins al primer `;`):

        ```text
        ERROR 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '' at line 3
        ```

        ```text
        ERROR 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near 'END' at line 1
        ```

        Amb MySQL 8, els dos missatges són iguals, però diuen «your MySQL server version». Falta `DELIMITER`. El client talla la instrucció al primer `;`, just després de `FROM alumnes`, i envia un `CREATE PROCEDURE` a mitges. Correcció:

        ```sql
        DELIMITER //
        CREATE PROCEDURE p_total_alumnes()
        BEGIN
            SELECT COUNT(*) AS alumnes FROM alumnes;
        END//
        DELIMITER ;
        ```

## G. Python amb MySQL o MariaDB

Programes amb `mysql-connector-python` sobre `institut`. Canvia l'usuari i la contrasenya pels del teu ordinador.

!!! example "B8.38. ★ Qui fa cada assignatura"
    Escriu un programa que mostri cada assignatura amb el seu professor o professora en aquest format, i «(sense professor)» si no en té:

    ```text
    Llengua Catalana i Literatura I: Laura Bonnín Font
    ```

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()

        cursor.execute(
            """SELECT s.nom, p.nom, p.llinatges
               FROM assignatures s
               LEFT JOIN professors p ON s.professor_id = p.professor_id
               ORDER BY s.nom"""
        )
        for assignatura, nom, llinatges in cursor.fetchall():
            if nom is None:
                print(f"{assignatura}: (sense professor)")
            else:
                print(f"{assignatura}: {nom} {llinatges}")

        cursor.close()
        connexio.close()
        ```

        Sortida:

        ```text
        Llengua Catalana i Literatura I: Laura Bonnín Font
        Matemàtiques I: Pere Llull Sureda
        Programació i Tractament de Dades I: Marta Coll Ripoll
        Programació i Tractament de Dades II: Xavier Ramon Alzina
        Tecnologia: (sense professor)
        ```

        Els `NULL` de l'SQL arriben a Python com a `None`.

!!! example "B8.39. ★ Cerca per llinatge"
    Escriu un programa que demani un tros de llinatge i mostri els alumnes que el contenen (nom complet i municipi). Fes servir `LIKE` amb un paràmetre. Prova'l amb `er` i amb `ER`.

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()


        def cerca(tros):
            cursor.execute(
                "SELECT nom, llinatges, municipi FROM alumnes WHERE llinatges LIKE %s ORDER BY llinatges",
                (f"%{tros}%",),
            )
            files = cursor.fetchall()
            for nom, llinatges, municipi in files:
                print(f"{nom} {llinatges} ({municipi})")
            print(len(files), "alumnes trobats")


        for vegada in range(2):
            cerca(input("Llinatge (o una part): "))

        cursor.close()
        connexio.close()
        ```

        Sortida:

        ```text
        Llinatge (o una part): er
        Aina Ferrer Pons (Palma)
        Biel Mas Riera (Marratxí)
        Dani Oliver Serra (Inca)
        3 alumnes trobats
        Llinatge (o una part): ER
        Aina Ferrer Pons (Palma)
        Biel Mas Riera (Marratxí)
        Dani Oliver Serra (Inca)
        3 alumnes trobats
        ```

        Els `%` del `LIKE` van **dins el valor del paràmetre**, no a la consulta. Surten els alumnes que tenen «er» en qualsevol posició dels llinatges. Amb `ER` surten els mateixos: amb la configuració habitual, les comparacions de text de MySQL i MariaDB no distingeixen majúscules i minúscules.

!!! example "B8.40. ★★ Donar d'alta i saber el número"
    Escriu una funció `afegeix_alumne(nom, llinatges, municipi, grup_id)` que insereixi un alumne, confirmi el canvi i **retorni l'identificador** que li ha donat la base de dades (pista: `cursor.lastrowid`). Prova-la amb dos alumnes del grup 4 i mostra'n els números.

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()


        def afegeix_alumne(nom, llinatges, municipi, grup_id):
            cursor.execute(
                "INSERT INTO alumnes (nom, llinatges, municipi, grup_id) VALUES (%s, %s, %s, %s)",
                (nom, llinatges, municipi, grup_id),
            )
            connexio.commit()
            return cursor.lastrowid


        print(afegeix_alumne("Kai", "Pou Salom", "Sóller", 4))
        print(afegeix_alumne("Lia", "Riera Vives", "Inca", 4))

        cursor.close()
        connexio.close()
        ```

        Sortida:

        ```text
        11
        12
        ```

        Hi havia deu alumnes, i l'`AUTO_INCREMENT` dona l'11 i el 12. `lastrowid` és la manera de saber-ho sense fer una altra consulta, per exemple per inserir-li les notes tot d'una.

!!! example "B8.41. ★★ Matricular: o tot o res"
    Escriu una funció `matricula(alumne_id, grup_id, notes)`, on `notes` és una llista de parelles `(assignatura_id, nota)`. Ha de posar l'alumne al grup i inserir-li totes les notes **dins una transacció**: si alguna falla, no s'ha de guardar res. Ha de retornar `True` o `False`. Prova-la amb el Joan (alumne 10): primer amb les notes `[(4, 7.5), (5, 11)]` i després amb `[(4, 7.5), (5, 8)]`.

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor()


        def matricula(alumne_id, grup_id, notes):
            try:
                cursor.execute("UPDATE alumnes SET grup_id = %s WHERE alumne_id = %s",
                               (grup_id, alumne_id))
                for assignatura_id, nota in notes:
                    cursor.execute(
                        "INSERT INTO notes (alumne_id, assignatura_id, nota) VALUES (%s, %s, %s)",
                        (alumne_id, assignatura_id, nota),
                    )
                connexio.commit()
                return True
            except mysql.connector.Error as error:
                connexio.rollback()
                print("Error:", error.msg)
                return False


        def estat(alumne_id):
            cursor.execute("SELECT grup_id FROM alumnes WHERE alumne_id = %s", (alumne_id,))
            (grup,) = cursor.fetchone()
            cursor.execute("SELECT COUNT(*) FROM notes WHERE alumne_id = %s", (alumne_id,))
            (quantes,) = cursor.fetchone()
            print(f"Grup: {grup} · Notes: {quantes}")


        print(matricula(10, 3, [(4, 7.5), (5, 11)]))
        estat(10)
        print(matricula(10, 3, [(4, 7.5), (5, 8)]))
        estat(10)

        cursor.close()
        connexio.close()
        ```

        Sortida:

        ```text
        Error: CONSTRAINT `notes.nota` failed for `institut`.`notes`
        False
        Grup: None · Notes: 0
        True
        Grup: 3 · Notes: 2
        ```

        Al primer intent, l'`UPDATE` i la primera nota ja s'havien fet, però el `rollback()` ho desfà tot: el Joan continua sense grup (`None`) i sense notes. Compara-ho amb l'exercici B8.29, on ningú no feia `ROLLBACK`. Amb MySQL 8, la primera línia és `Error: Check constraint 'notes_chk_1' is violated.`; la resta de la sortida és igual.

!!! example "B8.42. ★★ Files com a diccionaris"
    Amb `connexio.cursor(dictionary=True)`, cada fila arriba com un diccionari en lloc d'una tupla. Escriu un programa que mostri les notes de l'Aina (alumne 1) amb el nom de l'assignatura, accedint a les columnes pel nom (`fila["assignatura"]`). Per què és més còmode que una tupla quan la consulta té moltes columnes?

    ??? success "Solució"
        ```python
        import mysql.connector

        connexio = mysql.connector.connect(host="localhost", user="alumne",
                                           password="alumne", database="institut")
        cursor = connexio.cursor(dictionary=True)

        cursor.execute(
            """SELECT s.nom AS assignatura, n.nota
               FROM notes n JOIN assignatures s ON n.assignatura_id = s.assignatura_id
               WHERE n.alumne_id = %s
               ORDER BY n.nota DESC""",
            (1,),
        )
        for fila in cursor.fetchall():
            print(f'{fila["assignatura"]}: {fila["nota"]}')

        cursor.close()
        connexio.close()
        ```

        Sortida:

        ```text
        Llengua Catalana i Literatura I: 9.25
        Programació i Tractament de Dades I: 8.50
        Matemàtiques I: 7.00
        ```

        Amb tuples s'ha de recordar la posició de cada columna; amb diccionaris, el codi diu el nom de la dada i no s'espatlla si canvia l'ordre de les columnes del `SELECT`. Els diccionaris són també el pas natural cap a JSON (unitat 7).

## H. Python amb SQLite

Programes amb el mòdul `sqlite3` sobre `institut.db`, que pots crear amb l'script [`institut_sqlite.sql`](fitxers/institut_sqlite.sql) com a l'apartat 8.7. No cal instal·lar res.

!!! example "B8.43. ★ Quantes files té cada taula?"
    Escriu un programa que mostri quantes files té cada taula d'`institut.db`. Pots posar el nom de la taula amb un paràmetre `?`?

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        taules = ["grups", "alumnes", "professors", "assignatures", "notes"]
        for taula in taules:
            (files,) = connexio.execute(f"SELECT COUNT(*) FROM {taula}").fetchone()
            print(f"{taula:<13}{files:>3}")
        connexio.close()
        ```

        Sortida:

        ```text
        grups          4
        alumnes       10
        professors     4
        assignatures   5
        notes         17
        ```

        **No**: els paràmetres només poden substituir **valors**, mai noms de taules o de columnes. Aquí l'`f"…"` és segur perquè els noms surten d'una llista escrita dins el programa, no de l'usuari. Si el nom vingués de fora, s'hauria de comprovar que és dins la llista abans de fer-lo servir.

!!! example "B8.44. ★ La mitjana d'una assignatura"
    Escriu una funció `mitjana_assignatura(assignatura_id)` que retorni la mitjana de les notes arrodonida a dos decimals, o `None` si no en té. Prova-la amb les assignatures 1, 4 i 6.

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("institut.db")


        def mitjana_assignatura(assignatura_id):
            (mitjana,) = connexio.execute(
                "SELECT AVG(nota) FROM notes WHERE assignatura_id = ?", (assignatura_id,)
            ).fetchone()
            return None if mitjana is None else round(mitjana, 2)


        for assignatura in (1, 4, 6):
            print(assignatura, mitjana_assignatura(assignatura))
        connexio.close()
        ```

        Sortida:

        ```text
        1 7.35
        4 6.62
        6 None
        ```

        L'assignatura 6 no existeix: `AVG` d'un conjunt buit és `NULL`, que arriba com a `None`. A SQLite les notes són `REAL`, i `AVG` retorna un `float` de Python directament (a MySQL era un `Decimal`).

        Compte amb l'arrodoniment: la mitjana de l'assignatura 4 és exactament 6,625. El `ROUND` de MySQL la deixa en 6,63 (repàs 8.3 de la unitat), però el `round` de Python dona 6,62, perquè en els empats arrodoneix cap al nombre parell («arrodoniment bancari»). Si necessites el mateix resultat que a l'SQL, arrodoneix a la consulta: `SELECT ROUND(AVG(nota), 2) …`, que a SQLite també dona 6,63.

!!! example "B8.45. ★★ Una base de dades nova per al taller"
    Crea, des de Python, el fitxer `taller.db` amb la taula `eines` (`eina_id` autonumèric, `nom` obligatori i únic, `quantitat` entera no negativa). Insereix-hi aquestes eines d'una vegada amb `executemany`: tornavís 12, alicates 4, soldador 2, multímetre 1 i serra 6. Després, mostra les que tenen menys de 3 unitats.

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("taller.db")
        with connexio:
            connexio.execute("DROP TABLE IF EXISTS eines")
            connexio.execute(
                """CREATE TABLE eines (
                       eina_id INTEGER PRIMARY KEY,
                       nom TEXT NOT NULL UNIQUE,
                       quantitat INTEGER NOT NULL CHECK (quantitat >= 0)
                   )"""
            )
            connexio.executemany(
                "INSERT INTO eines (nom, quantitat) VALUES (?, ?)",
                [("tornavís", 12), ("alicates", 4), ("soldador", 2), ("multímetre", 1), ("serra", 6)],
            )

        for nom, quantitat in connexio.execute(
                "SELECT nom, quantitat FROM eines WHERE quantitat < ? ORDER BY quantitat", (3,)):
            print(nom, quantitat)
        connexio.close()
        ```

        Sortida:

        ```text
        multímetre 1
        soldador 2
        ```

        `executemany` executa la mateixa instrucció una vegada per a cada tupla de la llista. `with connexio:` confirma tot el bloc en acabar (o el desfà si hi ha un error). `DROP TABLE IF EXISTS` permet tornar a executar el programa sense errors.

!!! example "B8.46. ★★ Un *trigger* a SQLite"
    A SQLite també hi ha *triggers*, amb una sintaxi una mica diferent: no hi ha `DELIMITER` ni `SIGNAL`; per aturar l'operació es fa servir `SELECT RAISE(ABORT, 'missatge')`. Crea, des de Python, un *trigger* que impedeixi baixar una nota (com el del repàs 8.7) i prova'l pujant i baixant la nota del Biel a PTD I.

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        with connexio:
            connexio.execute(
                """CREATE TRIGGER tg_no_baixar
                   BEFORE UPDATE OF nota ON notes
                   WHEN NEW.nota < OLD.nota
                   BEGIN
                       SELECT RAISE(ABORT, 'Una revisió no pot baixar la nota');
                   END"""
            )

        for nota_nova in (5.0, 3.0):
            try:
                with connexio:
                    connexio.execute(
                        "UPDATE notes SET nota = ? WHERE alumne_id = ? AND assignatura_id = ?",
                        (nota_nova, 2, 1),
                    )
                print("Nota canviada a", nota_nova)
            except sqlite3.IntegrityError as error:
                print("Rebutjat:", error)

        print(connexio.execute("SELECT nota FROM notes WHERE alumne_id = 2 AND assignatura_id = 1").fetchone())
        connexio.close()
        ```

        Sortida:

        ```text
        Nota canviada a 5.0
        Rebutjat: Una revisió no pot baixar la nota
        (5.0,)
        ```

        A SQLite, la condició es pot posar a la clàusula `WHEN`, i el *trigger* només s'executa quan es compleix. `RAISE(ABORT, …)` arriba a Python com un `sqlite3.IntegrityError`.

!!! example "B8.47. ★★ Una vista a SQLite"
    Crea a `institut.db` la vista `v_notes` (alumne amb nom complet, assignatura i nota). A SQLite, els textos s'ajunten amb l'operador `||`. Després, mostra des de Python les notes de Matemàtiques I ordenades de més alta a més baixa.

    ??? success "Solució"
        ```python
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        with connexio:
            connexio.execute(
                """CREATE VIEW IF NOT EXISTS v_notes AS
                   SELECT a.nom || ' ' || a.llinatges AS alumne, s.nom AS assignatura, n.nota
                   FROM notes n
                   JOIN alumnes a ON n.alumne_id = a.alumne_id
                   JOIN assignatures s ON n.assignatura_id = s.assignatura_id"""
            )

        for alumne, nota in connexio.execute(
                "SELECT alumne, nota FROM v_notes WHERE assignatura = ? ORDER BY nota DESC",
                ("Matemàtiques I",)):
            print(f"{nota:5.2f}  {alumne}")
        connexio.close()
        ```

        Sortida:

        ```text
         8.00  Carla Vidal Bauzà
         7.00  Aina Ferrer Pons
         5.50  Biel Mas Riera
         3.50  Dani Oliver Serra
        ```

        `CREATE VIEW IF NOT EXISTS` evita l'error si executes el programa dues vegades. La vista queda guardada dins el fitxer `institut.db`.

## I. Programes complets

Programes que ajunten la unitat 7 (fitxers) i la unitat 8 (bases de dades). Són la base del projecte del 3r trimestre.

!!! example "B8.48. ★★ Del CSV a la base de dades"
    Importa el fitxer [`notes.csv`](fitxers/notes.csv) de la unitat 7 (separat per punt i coma, amb comes decimals) a una taula nova `notes_2n` d'`institut.db`, amb les columnes `nom`, `grup`, `ptd`, `matematiques` i `angles`. Després, mostra amb **una consulta SQL** la mitjana de PTD de cada grup i quants alumnes la tenen suspesa.

    ??? success "Solució"
        ```python
        import csv
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        with connexio:
            connexio.execute("DROP TABLE IF EXISTS notes_2n")
            connexio.execute(
                """CREATE TABLE notes_2n (
                       nom TEXT PRIMARY KEY,
                       grup TEXT NOT NULL,
                       ptd REAL, matematiques REAL, angles REAL
                   )"""
            )

        files = []
        with open("notes.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer, delimiter=";"):
                notes = [float(fila[c].replace(",", ".")) for c in ("ptd", "matematiques", "angles")]
                files.append((fila["nom"], fila["grup"], *notes))

        with connexio:
            connexio.executemany("INSERT INTO notes_2n VALUES (?, ?, ?, ?, ?)", files)
        print(len(files), "alumnes importats")

        consulta = """SELECT grup, ROUND(AVG(ptd), 2), SUM(ptd < 5)
                      FROM notes_2n GROUP BY grup ORDER BY grup"""
        for grup, mitjana, suspesos in connexio.execute(consulta):
            print(f"{grup}: mitjana {mitjana}, suspesos {suspesos}")
        connexio.close()
        ```

        Sortida:

        ```text
        12 alumnes importats
        2nA: mitjana 6.75, suspesos 1
        2nB: mitjana 6.83, suspesos 1
        ```

        `*notes` desplega la llista dins la tupla. Un cop les dades són a la base de dades, els càlculs que a la unitat 7 feies amb bucles i diccionaris es fan amb una sola consulta.

!!! example "B8.49. ★★★ Un informe JSON per assignatura"
    Genera el fitxer `informe.json` amb una llista d'assignatures. Cada assignatura ha de tenir el nom, el professor (o `null`), la mitjana (dos decimals, o `null`) i la llista de notes, cada una amb l'alumne i la nota, ordenades de més alta a més baixa. Mostra l'entrada de Tecnologia i la de PTD II.

    ??? success "Solució"
        ```python
        import json
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        connexio.row_factory = sqlite3.Row

        informe = []
        assignatures = connexio.execute(
            """SELECT s.assignatura_id, s.nom, p.nom || ' ' || p.llinatges AS professor
               FROM assignatures s LEFT JOIN professors p ON s.professor_id = p.professor_id
               ORDER BY s.assignatura_id"""
        ).fetchall()
        for s in assignatures:
            notes = connexio.execute(
                """SELECT a.nom || ' ' || a.llinatges AS alumne, n.nota
                   FROM notes n JOIN alumnes a ON n.alumne_id = a.alumne_id
                   WHERE n.assignatura_id = ?
                   ORDER BY n.nota DESC""",
                (s["assignatura_id"],),
            ).fetchall()
            valors = [n["nota"] for n in notes]
            informe.append({
                "assignatura": s["nom"],
                "professor": s["professor"],
                "mitjana": round(sum(valors) / len(valors), 2) if valors else None,
                "notes": [dict(n) for n in notes],
            })
        connexio.close()

        with open("informe.json", "w", encoding="utf-8") as fitxer:
            json.dump(informe, fitxer, ensure_ascii=False, indent=2)

        for entrada in informe[3:]:
            print(json.dumps(entrada, ensure_ascii=False))
        ```

        Sortida:

        ```text
        {"assignatura": "Programació i Tractament de Dades II", "professor": "Xavier Ramon Alzina", "mitjana": 6.62, "notes": [{"alumne": "Fèlix Roig Coll", "nota": 9.0}, {"alumne": "Gemma Sastre Pujol", "nota": 4.25}]}
        {"assignatura": "Tecnologia", "professor": null, "mitjana": 7.38, "notes": [{"alumne": "Irene Fiol Torres", "nota": 8.25}, {"alumne": "Hug Bennàssar Vich", "nota": 6.5}]}
        ```

        A SQLite, `NULL || 'text'` dona `NULL`: per això el professor de Tecnologia queda a `None`, que JSON escriu com a `null`. La mitjana es podria calcular també amb `AVG` a SQL; aquí es fa a Python perquè ja tenim les notes. Per això la de PTD II surt 6.62 i no 6.63: és l'arrodoniment de Python de l'exercici B8.44.

!!! example "B8.50. ★★★ De la base de dades a una pàgina web"
    Aquest és el primer pas del projecte del 3r trimestre. Escriu un programa que generi `notes.html`, una pàgina web amb una taula (`<table>`) de les notes de PTD I: alumne, nota i «Aprovat» o «Suspès». Fes servir `html.escape()` per escriure els textos que vénen de la base de dades. Obre el fitxer amb el navegador.

    ??? success "Solució"
        Sortida (les primeres files de la taula generada):

        ```python
        import html
        import sqlite3

        connexio = sqlite3.connect("institut.db")
        files = connexio.execute(
            """SELECT a.nom || ' ' || a.llinatges, n.nota
               FROM notes n JOIN alumnes a ON n.alumne_id = a.alumne_id
               WHERE n.assignatura_id = ?
               ORDER BY a.llinatges""",
            (1,),
        ).fetchall()
        connexio.close()

        linies = [
            "<!DOCTYPE html>",
            '<html lang="ca">',
            '<head><meta charset="utf-8"><title>Notes de PTD I</title></head>',
            "<body>",
            "<h1>Notes de PTD I</h1>",
            "<table>",
            "<tr><th>Alumne</th><th>Nota</th><th>Resultat</th></tr>",
        ]
        for alumne, nota in files:
            resultat = "Aprovat" if nota >= 5 else "Suspès"
            linies.append(f"<tr><td>{html.escape(alumne)}</td><td>{nota:.2f}</td><td>{resultat}</td></tr>")
        linies += ["</table>", "</body>", "</html>"]

        with open("notes.html", "w", encoding="utf-8") as fitxer:
            fitxer.write("\n".join(linies) + "\n")

        print("\n".join(linies[5:10]))
        print("…")
        ```

        ```text
        <table>
        <tr><th>Alumne</th><th>Nota</th><th>Resultat</th></tr>
        <tr><td>Aina Ferrer Pons</td><td>8.50</td><td>Aprovat</td></tr>
        <tr><td>Elena Garcia Ramis</td><td>7.50</td><td>Aprovat</td></tr>
        <tr><td>Biel Mas Riera</td><td>4.75</td><td>Suspès</td></tr>
        …
        ```

        `html.escape()` fa amb l'HTML el mateix que els paràmetres fan amb l'SQL: si un nom contengués `<` o `&`, es mostraria com a text i no es podria interpretar com a codi. A la unitat 9 aprendràs a donar estil a aquesta taula amb CSS.

---

!!! quote "Fonts"
    Banc d'exercicis de material propi, sobre les bases de dades `institut` i `biblioteca` de les unitats 6 i 8 (dades inventades) i el fitxer `notes.csv` de la unitat 7. La sintaxi segueix la documentació oficial de [MariaDB](https://mariadb.com/kb/en/documentation/) (vistes, procediments, *triggers*, índexs, transaccions i `SAVEPOINT`), del connector [MySQL Connector/Python](https://dev.mysql.com/doc/connector-python/en/) i dels mòduls de Python [`sqlite3`](https://docs.python.org/3/library/sqlite3.html) i [`html`](https://docs.python.org/3/library/html.html) (documentació de la Python Software Foundation, [llicència PSF](https://docs.python.org/3/license.html)), i la de [SQLite](https://www.sqlite.org/lang_createtrigger.html) per als *triggers* (domini públic). Les solucions s'han executat i les sortides que s'hi mostren són les obtingudes.
