# Unitat 6. Banc d'exercicis d'SQL

Aquest banc completa els 43 exercicis de repàs de la unitat 6 ([part I](u6-sql-consultes.md#610-exercicis-de-repas) i [part II](u6-sql-taules.md#618-exercicis-de-repas)) amb **57 exercicis més**, tots sobre la base de dades [`institut.sql`](fitxers/institut.sql). Estan ordenats per tipus i, dins de cada tipus, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una instrucció de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees (filtre + agrupació, `JOIN` + `WHERE`…) o trobar un error. |
| ★★★ | Repte | Pensar la consulta abans d'escriure-la: diverses taules, `CASE` dins una agregació, «el que no té». |

| Apartat | Exercicis | Quants |
| --- | --- | --- |
| A. Llegeix i preveu (sense ordinador) | B6.1 a B6.8 | 8 |
| B. Troba l'error | B6.9 a B6.14 | 6 |
| C. Consultes sobre una taula | B6.15 a B6.23 | 9 |
| D. Agregar i agrupar | B6.24 a B6.31 | 8 |
| E. CASE i IFNULL | B6.32 a B6.36 | 5 |
| F. Modificar dades | B6.37 a B6.42 | 6 |
| G. Combinar taules amb JOIN | B6.43 a B6.53 | 11 |
| H. Crear i modificar taules, i UNION | B6.54 a B6.57 | 4 |

Els exercicis es diuen **B6.n** per no confondre'ls amb els «Repàs 6.n» de la unitat. Els dels apartats A i B es fan **sense ordinador** (primer) i són els que més s'assemblen a la part teòrica de l'examen; la resta són consultes per escriure i executar, com a la part pràctica.

!!! tip "Com treure'n profit"
    - **Torna a carregar `institut.sql`** quan un apartat ho digui: els resultats de les solucions corresponen a les dades originals. Els apartats F i H modifiquen la base de dades.
    - Escriu la consulta, executa-la i compara el resultat **fila per fila** amb el de la solució. Si el resultat coincideix però la consulta és diferent, no passa res: sovint hi ha més d'una manera correcta de resoldre-ho.
    - Si et surt un error, llegeix-ne el missatge: et diu la columna o la paraula on s'ha aturat el gestor.
    - Totes les solucions s'han executat amb MariaDB 10.11 i s'han tornat a comprovar amb MySQL 8.0 (mode per defecte, amb `ONLY_FULL_GROUP_BY`): els resultats són els mateixos. Només canvien el text d'alguns missatges d'error, que aquí s'expliquen amb paraules, i l'ordre de les files quan la consulta agrupa però no té `ORDER BY` (B6.9 i B6.35).

## A. Llegeix i preveu (sense ordinador)

Cada exercici et dona una consulta ja escrita. **Abans d'executar-la**, escriu a paper quin resultat donarà: quantes files, quines columnes i quins valors. Fes servir la [taula de dades de l'institut](u6-sql-consultes.md#612-les-dades-de-linstitut) i, si vols, el fitxer [`institut.sql`](fitxers/institut.sql) obert al costat. Després comprova-ho a l'ordinador. Són els exercicis que més s'assemblen a la part teòrica de l'examen.

!!! example "B6.1 ★ Comptar files i comptar valors"
    Quants de nombres retorna aquesta consulta, i quins són?

    ```sql
    SELECT COUNT(*) AS files, COUNT(correu) AS amb_correu
    FROM alumnes;
    ```

    ??? success "Solució"
        Resultat:

        | files | amb_correu |
        | --- | --- |
        | 10 | 8 |

        `COUNT(*)` compta **files** (deu alumnes); `COUNT(correu)` compta només els valors **no nuls** d'aquesta columna. En Dani i en Hug no tenen correu.

!!! example "B6.2 ★ Cursos sense repetir"
    Quantes files retorna?

    ```sql
    SELECT DISTINCT curs FROM grups;
    ```

    ??? success "Solució"
        Resultat:

        | curs |
        | --- |
        | 1r de Batxillerat |
        | 2n de Batxillerat |
        | 4t d'ESO |

        Hi ha quatre grups, però dos són del mateix curs: `DISTINCT` deixa una sola fila per a cada valor diferent.

!!! example "B6.3 ★ Dues condicions amb AND"
    Quins noms hi surten?

    ```sql
    SELECT nom FROM alumnes
    WHERE municipi = 'Palma' AND grup_id = 1;
    ```

    ??? success "Solució"
        Resultat:

        | nom |
        | --- |
        | Aina |
        | Carla |

        Han de complir **les dues** condicions: ser de Palma i ser del grup 1 (1BA). En Biel és de 1BA però és de Marratxí.

!!! example "B6.4 ★★ AND abans que OR"
    Un alumne ha escrit aquesta consulta per obtenir «els alumnes de Palma o de Marratxí que són del grup 4». Quins noms retorna de veritat? Corregeix-la perquè faci el que volia.

    ```sql
    SELECT nom FROM alumnes
    WHERE municipi = 'Palma' OR municipi = 'Marratxí' AND grup_id = 4;
    ```

    ??? success "Solució"
        Resultat:

        | nom |
        | --- |
        | Aina |
        | Carla |
        | Elena |
        | Gemma |
        | Hug |
        | Irene |

        Com a les matemàtiques, on la multiplicació va abans que la suma, a SQL `AND` s'avalua **abans** que `OR`. La consulta es llegeix així: `municipi = 'Palma' OR (municipi = 'Marratxí' AND grup_id = 4)`, i per això hi surten tots els alumnes de Palma, siguin del grup que siguin. La correcció necessita parèntesis:

        ```sql
        SELECT nom FROM alumnes
        WHERE (municipi = 'Palma' OR municipi = 'Marratxí') AND grup_id = 4;
        ```

        Ara només hi surten l'Irene (Palma) i en Hug (Marratxí). També es pot escriure `WHERE municipi IN ('Palma', 'Marratxí') AND grup_id = 4`.

!!! example "B6.5 ★★ Comparar amb NULL"
    Quantes files retorna? Per què?

    ```sql
    SELECT nom FROM alumnes WHERE correu = NULL;
    ```

    ??? success "Solució"
        Resultat: cap fila.

        **Cap fila.** `NULL` vol dir «no se sap», i qualsevol comparació amb `=` contra un valor desconegut dona un resultat desconegut, que `WHERE` no accepta. Per trobar els valors nuls cal `IS NULL`: `WHERE correu IS NULL` retorna en Dani i en Hug.

!!! example "B6.6 ★★ El grup que no és cap grup"
    Quantes files retorna? Hi ha alguna fila «estranya»?

    ```sql
    SELECT grup_id, COUNT(*) AS alumnes
    FROM alumnes
    GROUP BY grup_id;
    ```

    ??? success "Solució"
        Resultat:

        | grup_id | alumnes |
        | --- | --- |
        | NULL | 1 |
        | 1 | 3 |
        | 2 | 2 |
        | 3 | 2 |
        | 4 | 2 |

        Cinc files: una per a cada grup i una amb `grup_id` **NULL**, que correspon a en Joan, que no té grup. `GROUP BY` posa tots els nuls en un mateix grup.

!!! example "B6.7 ★★ JOIN o LEFT JOIN?"
    Les dues consultes només compten files. Quin nombre dona cadascuna? Per què no donen el mateix?

    ```sql
    SELECT COUNT(*) AS files
    FROM alumnes a
    JOIN notes n ON n.alumne_id = a.alumne_id;

    SELECT COUNT(*) AS files
    FROM alumnes a
    LEFT JOIN notes n ON n.alumne_id = a.alumne_id;
    ```

    ??? success "Solució"
        Resultat de la consulta 1:

        | files |
        | --- |
        | 17 |

        Resultat de la consulta 2:

        | files |
        | --- |
        | 18 |

        La primera dona **17**, una fila per a cada nota. La segona dona **18**: el `LEFT JOIN` conserva també els alumnes que no tenen cap nota (en Joan), amb les columnes de `notes` a `NULL`.

!!! example "B6.8 ★★★ WHERE i HAVING a la mateixa consulta"
    Explica amb paraules què calcula aquesta consulta i preveu-ne el resultat.

    ```sql
    SELECT assignatura_id, COUNT(*) AS aprovats
    FROM notes
    WHERE nota >= 5
    GROUP BY assignatura_id
    HAVING COUNT(*) >= 3;
    ```

    ??? success "Solució"
        Resultat:

        | assignatura_id | aprovats |
        | --- | --- |
        | 1 | 4 |
        | 2 | 3 |
        | 3 | 4 |

        L'ordre d'execució és: primer `WHERE` (es queden només les notes aprovades), després `GROUP BY` (s'agrupen per assignatura i es compten) i, finalment, `HAVING` (es queden les assignatures amb tres aprovats o més). L'assignatura 4 només té un aprovat i la 5 en té dos, per això no hi surten.

## B. Troba l'error

Cada consulta té un error: algunes no s'executen i unes altres s'executen però no fan el que es volia. Digues quin és l'error **abans** de provar-la i escriu-ne la versió correcta.

!!! example "B6.9 ★★ Filtrar un recompte"
    Es volen els municipis que tenen més d'un alumne.

    ```sql
    SELECT municipi, COUNT(*) AS alumnes
    FROM alumnes
    WHERE COUNT(*) > 1
    GROUP BY municipi;
    ```

    ??? success "Solució"
        El gestor dona un error: `WHERE` filtra **files** abans d'agrupar i, en aquell moment, encara no hi ha cap recompte. Una condició sobre una funció d'agregació va a `HAVING`:

        ```sql
        SELECT municipi, COUNT(*) AS alumnes
        FROM alumnes
        GROUP BY municipi
        HAVING COUNT(*) > 1;
        ```

        Resultat:

        | municipi | alumnes |
        | --- | --- |
        | Marratxí | 2 |
        | Palma | 5 |

        Sense `ORDER BY`, l'ordre de les files no està garantit: MariaDB les sol donar ordenades pel municipi i MySQL 8 pot treure primer Palma. Totes dues respostes són correctes; si vols un ordre fix, afegeix `ORDER BY municipi`.

!!! example "B6.10 ★ Un LIKE sense comodí"
    Es volen els alumnes el nom dels quals comença per A.

    ```sql
    SELECT nom FROM alumnes WHERE nom LIKE 'A';
    ```

    ??? success "Solució"
        La consulta s'executa però no retorna res: sense el comodí `%`, `LIKE 'A'` només troba els noms que són exactament «A».

        ```sql
        SELECT nom FROM alumnes WHERE nom LIKE 'A%';
        ```

        Resultat:

        | nom |
        | --- |
        | Aina |

!!! example "B6.11 ★★ Una columna ambigua"
    Es vol el nom de cada assignatura amb el nom del seu professor.

    ```sql
    SELECT nom, nom
    FROM assignatures
    JOIN professors ON assignatures.professor_id = professors.professor_id;
    ```

    ??? success "Solució"
        Les dues taules tenen una columna `nom` i el gestor no sap quina vols: dona l'error «columna ambigua». Cal posar davant de cada columna el nom de la taula (o un àlies) i, perquè el resultat s'entengui, donar un àlies a cada columna:

        ```sql
        SELECT s.nom AS assignatura, p.nom AS professor
        FROM assignatures s
        JOIN professors p ON s.professor_id = p.professor_id;
        ```

        Resultat:

        | assignatura | professor |
        | --- | --- |
        | Programació i Tractament de Dades I | Marta |
        | Matemàtiques I | Pere |
        | Llengua Catalana i Literatura I | Laura |
        | Programació i Tractament de Dades II | Xavier |

        L'assignatura Tecnologia no hi surt perquè no té professor assignat i el `JOIN` la descarta.

!!! example "B6.12 ★★ Un JOIN sense ON"
    Es vol cada alumne amb el nom del seu grup. Quantes files retorna aquesta consulta? Per què?

    ```sql
    SELECT a.nom, g.nom AS grup
    FROM alumnes a
    JOIN grups g;
    ```

    ??? success "Solució"
        MariaDB i MySQL l'executen, però retornen **40 files**: sense `ON`, cada un dels 10 alumnes es combina amb cadascun dels 4 grups (10 × 4), tenguin relació o no. Aquest resultat es diu *producte cartesià* i gairebé mai és el que es vol. Amb la condició d'unió:

        ```sql
        SELECT a.nom, g.nom AS grup
        FROM alumnes a
        JOIN grups g ON a.grup_id = g.grup_id;
        ```

        Resultat:

        | nom | grup |
        | --- | --- |
        | Aina | 1BA |
        | Biel | 1BA |
        | Carla | 1BA |
        | Dani | 1BB |
        | Elena | 1BB |
        | Fèlix | 2BA |
        | Gemma | 2BA |
        | Hug | 4EA |
        | Irene | 4EA |

        Nou files: en Joan no té grup.

!!! example "B6.13 ★★★ Un UPDATE perillós"
    Es volia apujar mig punt les notes de Matemàtiques I (assignatura 2) i s'ha escrit:

    ```sql
    UPDATE notes SET nota = nota + 0.5;
    ```

    Què passa quan s'executa? Corregeix la instrucció.

    ??? success "Solució"
        Sense `WHERE`, l'`UPDATE` intentaria canviar **totes** les notes de totes les assignatures. En aquest cas, a més, falla: la Carla té un 9,75 a PTD I, que passaria a 10,25, i la restricció `CHECK (nota BETWEEN 0 AND 10)` ho impedeix. Com que la instrucció falla, **no es modifica cap fila**, ni les que sí que haurien complit la restricció. Si cap nota passàs de 10, s'haurien modificat totes sense cap avís. Per això, abans d'un `UPDATE` o d'un `DELETE`, convé executar un `SELECT` amb el mateix `WHERE` per veure quines files canviaran.

        ```sql
        UPDATE notes SET nota = nota + 0.5
        WHERE assignatura_id = 2;
        ```

        Comprovació:

        ```sql
        SELECT alumne_id, nota FROM notes WHERE assignatura_id = 2 ORDER BY alumne_id;
        ```

        | alumne_id | nota |
        | --- | --- |
        | 1 | 7.50 |
        | 2 | 6.00 |
        | 3 | 8.50 |
        | 4 | 4.00 |

        Torna a carregar `institut.sql` abans de continuar.

!!! example "B6.14 ★★ Mitjana sense agrupar"
    Es vol la mitjana de cada alumne.

    ```sql
    SELECT alumne_id, AVG(nota) AS mitjana
    FROM notes;
    ```

    ??? success "Solució"
        Falta `GROUP BY`. Sense agrupar, `AVG` resumeix **tota** la taula en una sola fila i l'`alumne_id` que hi apareix no significa res. Segons la configuració del servidor, aquesta consulta dona un error o retorna un `alumne_id` qualsevol. MySQL 8, amb la configuració per defecte (`ONLY_FULL_GROUP_BY`), la rebutja amb l'error 1140 («In aggregated query without GROUP BY, expression #1 of SELECT list contains nonaggregated column…»); MariaDB, amb la seva configuració per defecte, l'executa i retorna una sola fila. En tots dos casos, el resultat no respon a la pregunta.

        ```sql
        SELECT alumne_id, ROUND(AVG(nota), 2) AS mitjana
        FROM notes
        GROUP BY alumne_id;
        ```

        Resultat:

        | alumne_id | mitjana |
        | --- | --- |
        | 1 | 8.25 |
        | 2 | 5.42 |
        | 3 | 8.88 |
        | 4 | 4.92 |
        | 5 | 8.13 |
        | 6 | 9.00 |
        | 7 | 4.25 |
        | 8 | 6.50 |
        | 9 | 8.25 |

## C. Consultes sobre una taula

Ara escriu tu la consulta. Fes servir `WHERE`, `LIKE`, `IN`, `BETWEEN`, `ORDER BY`, `LIMIT` i les funcions de l'[apartat 6.5](u6-sql-consultes.md#65-mes-eines-per-filtrar-i-presentar).

!!! example "B6.15 ★ Sense correu"
    Mostra el nom i els llinatges dels alumnes que no tenen correu.

    ??? success "Solució"
        ```sql
        SELECT nom, llinatges
        FROM alumnes
        WHERE correu IS NULL;
        ```

        Resultat:

        | nom | llinatges |
        | --- | --- |
        | Dani | Oliver Serra |
        | Hug | Bennàssar Vich |

!!! example "B6.16 ★ Assignatures per hores"
    Mostra totes les assignatures amb les seves hores setmanals, de més a menys hores i, amb les mateixes hores, per ordre alfabètic.

    ??? success "Solució"
        ```sql
        SELECT nom, hores_setmana
        FROM assignatures
        ORDER BY hores_setmana DESC, nom;
        ```

        Resultat:

        | nom | hores_setmana |
        | --- | --- |
        | Matemàtiques I | 4 |
        | Programació i Tractament de Dades I | 4 |
        | Programació i Tractament de Dades II | 4 |
        | Llengua Catalana i Literatura I | 3 |
        | Tecnologia | 3 |

!!! example "B6.17 ★ Nascuts el 2008"
    Mostra el nom i la data de naixement dels alumnes nascuts el 2008, del més gran al més jove.

    ??? success "Solució"
        ```sql
        SELECT nom, data_naixement
        FROM alumnes
        WHERE YEAR(data_naixement) = 2008
        ORDER BY data_naixement;
        ```

        Resultat:

        | nom | data_naixement |
        | --- | --- |
        | Fèlix | 2008-02-17 |
        | Gemma | 2008-09-04 |
        | Dani | 2008-12-30 |

!!! example "B6.18 ★ El primer semestre del 2009"
    Mostra el nom i la data de naixement dels alumnes nascuts entre l'1 de gener i el 30 de juny de 2009, tots dos inclosos. Fes servir `BETWEEN`.

    ??? success "Solució"
        ```sql
        SELECT nom, data_naixement
        FROM alumnes
        WHERE data_naixement BETWEEN '2009-01-01' AND '2009-06-30'
        ORDER BY data_naixement;
        ```

        Resultat:

        | nom | data_naixement |
        | --- | --- |
        | Aina | 2009-03-14 |
        | Joan | 2009-04-29 |
        | Elena | 2009-05-08 |

!!! example "B6.19 ★★ Nascuts a l'estiu"
    Mostra el nom i la data de naixement dels alumnes nascuts el juny, el juliol o l'agost de qualsevol any.

    ??? success "Solució"
        ```sql
        SELECT nom, data_naixement
        FROM alumnes
        WHERE MONTH(data_naixement) IN (6, 7, 8);
        ```

        Resultat:

        | nom | data_naixement |
        | --- | --- |
        | Biel | 2009-07-02 |
        | Irene | 2010-06-11 |

        La Gemma va néixer el setembre: no hi entra.

!!! example "B6.20 ★★ Els tres alumnes més joves de Palma"
    Mostra el nom i la data de naixement dels tres alumnes més joves que són de Palma.

    ??? success "Solució"
        ```sql
        SELECT nom, data_naixement
        FROM alumnes
        WHERE municipi = 'Palma'
        ORDER BY data_naixement DESC
        LIMIT 3;
        ```

        Resultat:

        | nom | data_naixement |
        | --- | --- |
        | Irene | 2010-06-11 |
        | Carla | 2009-11-23 |
        | Elena | 2009-05-08 |

        El més jove és el que va néixer **més tard**: per això l'ordre és descendent.

!!! example "B6.21 ★★ Notes en percentatge"
    Mostra l'`alumne_id`, l'`assignatura_id` i la nota de les notes de 8 o més, i una columna `percentatge` amb la nota sobre 100. Ordena-les de més alta a més baixa.

    ??? success "Solució"
        ```sql
        SELECT alumne_id, assignatura_id, nota,
               nota * 10 AS percentatge
        FROM notes
        WHERE nota >= 8
        ORDER BY nota DESC;
        ```

        Resultat:

        | alumne_id | assignatura_id | nota | percentatge |
        | --- | --- | --- | --- |
        | 3 | 1 | 9.75 | 97.50 |
        | 1 | 3 | 9.25 | 92.50 |
        | 6 | 4 | 9.00 | 90.00 |
        | 5 | 3 | 8.75 | 87.50 |
        | 1 | 1 | 8.50 | 85.00 |
        | 9 | 5 | 8.25 | 82.50 |
        | 3 | 2 | 8.00 | 80.00 |

!!! example "B6.22 ★★ Llinatges amb «ll»"
    Mostra el nom i els llinatges dels professors que tenen «ll» en algun lloc dels llinatges.

    ??? success "Solució"
        ```sql
        SELECT nom, llinatges
        FROM professors
        WHERE llinatges LIKE '%ll%';
        ```

        Resultat:

        | nom | llinatges |
        | --- | --- |
        | Marta | Coll Ripoll |
        | Pere | Llull Sureda |

        Els dos comodins `%` permeten que hi hagi qualsevol text (o cap) abans i després de «ll».

!!! example "B6.23 ★★★ Correus amb format"
    Mostra una sola columna, `fitxa`, amb el text `NOM LLINATGES <correu>` (el nom i els llinatges en majúscules i el correu entre `<` i `>`) per als alumnes que tenen correu, ordenats per llinatges.

    ??? success "Solució"
        ```sql
        SELECT CONCAT(UPPER(nom), ' ', UPPER(llinatges), ' <', correu, '>') AS fitxa
        FROM alumnes
        WHERE correu IS NOT NULL
        ORDER BY llinatges;
        ```

        Resultat:

        | fitxa |
        | --- |
        | JOAN AMENGUAL MIR &lt;joan.amengual@exemple.cat&gt; |
        | AINA FERRER PONS &lt;aina.ferrer@exemple.cat&gt; |
        | IRENE FIOL TORRES &lt;irene.fiol@exemple.cat&gt; |
        | ELENA GARCIA RAMIS &lt;elena.garcia@exemple.cat&gt; |
        | BIEL MAS RIERA &lt;biel.mas@exemple.cat&gt; |
        | FÈLIX ROIG COLL &lt;felix.roig@exemple.cat&gt; |
        | GEMMA SASTRE PUJOL &lt;gemma.sastre@exemple.cat&gt; |
        | CARLA VIDAL BAUZÀ &lt;carla.vidal@exemple.cat&gt; |

        Si no hi poses `WHERE correu IS NOT NULL`, els alumnes sense correu hi surten amb `NULL`: `CONCAT` amb un valor nul dona tot el resultat nul.

## D. Agregar i agrupar

Funcions d'agregació (`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`), `GROUP BY` i `HAVING`. Recorda: el que va a `SELECT` al costat d'una funció d'agregació ha d'anar també a `GROUP BY`.

!!! example "B6.24 ★ Resum de PTD I"
    Mostra, per a l'assignatura 1 (PTD I), la nota més alta, la més baixa i la mitjana arrodonida a dos decimals.

    ??? success "Solució"
        ```sql
        SELECT MAX(nota) AS maxima, MIN(nota) AS minima,
               ROUND(AVG(nota), 2) AS mitjana
        FROM notes
        WHERE assignatura_id = 1;
        ```

        Resultat:

        | maxima | minima | mitjana |
        | --- | --- | --- |
        | 9.75 | 4.75 | 7.35 |

!!! example "B6.25 ★ Hores setmanals en total"
    Quantes hores setmanals sumen totes les assignatures? I quantes n'hi ha?

    ??? success "Solució"
        ```sql
        SELECT SUM(hores_setmana) AS hores, COUNT(*) AS assignatures
        FROM assignatures;
        ```

        Resultat:

        | hores | assignatures |
        | --- | --- |
        | 18 | 5 |

!!! example "B6.26 ★★ Alumnes per municipi"
    Mostra quants d'alumnes hi ha de cada municipi, de més a menys i, amb el mateix nombre, per ordre alfabètic.

    ??? success "Solució"
        ```sql
        SELECT municipi, COUNT(*) AS alumnes
        FROM alumnes
        GROUP BY municipi
        ORDER BY alumnes DESC, municipi;
        ```

        Resultat:

        | municipi | alumnes |
        | --- | --- |
        | Palma | 5 |
        | Marratxí | 2 |
        | Calvià | 1 |
        | Inca | 1 |
        | Llucmajor | 1 |

!!! example "B6.27 ★★ Alumnes per any de naixement"
    Mostra quants d'alumnes van néixer cada any, ordenat per any.

    ??? success "Solució"
        ```sql
        SELECT YEAR(data_naixement) AS any_naixement, COUNT(*) AS alumnes
        FROM alumnes
        GROUP BY YEAR(data_naixement)
        ORDER BY any_naixement;
        ```

        Resultat:

        | any_naixement | alumnes |
        | --- | --- |
        | 2008 | 3 |
        | 2009 | 5 |
        | 2010 | 2 |

        Es pot agrupar pel resultat d'una funció, no només per una columna.

!!! example "B6.28 ★★ Alumnes amb mitjana de notable"
    Mostra l'`alumne_id` i la mitjana (amb dos decimals) dels alumnes que tenen una mitjana de 7 o més, de la més alta a la més baixa.

    ??? success "Solució"
        ```sql
        SELECT alumne_id, ROUND(AVG(nota), 2) AS mitjana
        FROM notes
        GROUP BY alumne_id
        HAVING AVG(nota) >= 7
        ORDER BY mitjana DESC, alumne_id;
        ```

        Resultat:

        | alumne_id | mitjana |
        | --- | --- |
        | 6 | 9.00 |
        | 3 | 8.88 |
        | 1 | 8.25 |
        | 9 | 8.25 |
        | 5 | 8.13 |

        A `HAVING` és millor posar `AVG(nota)` i no l'àlies arrodonit: una mitjana de 6,996 s'arrodoniria a 7,00 i entraria a la llista sense arribar a 7.

!!! example "B6.29 ★★ Hores de cada professor"
    Mostra, per a cada `professor_id` de la taula `assignatures`, quantes hores setmanals fa en total. Hi ha d'haver també una fila per a les hores que encara no tenen professor.

    ??? success "Solució"
        ```sql
        SELECT professor_id, SUM(hores_setmana) AS hores
        FROM assignatures
        GROUP BY professor_id
        ORDER BY professor_id;
        ```

        Resultat:

        | professor_id | hores |
        | --- | --- |
        | NULL | 3 |
        | 1 | 4 |
        | 2 | 4 |
        | 3 | 3 |
        | 4 | 4 |

        La fila amb `professor_id` nul són les 3 hores de Tecnologia. A MariaDB i MySQL, en ordre ascendent, els nuls surten primer.

!!! example "B6.30 ★★★ Aprovats i suspesos de cada assignatura"
    Mostra, per a cada `assignatura_id`, el nombre total de notes, el nombre d'aprovats i el nombre de suspesos. Pista: dins `SUM` hi pots posar un `CASE` que valgui 1 o 0.

    ??? success "Solució"
        ```sql
        SELECT assignatura_id,
               COUNT(*) AS notes,
               SUM(CASE WHEN nota >= 5 THEN 1 ELSE 0 END) AS aprovats,
               SUM(CASE WHEN nota < 5 THEN 1 ELSE 0 END) AS suspesos
        FROM notes
        GROUP BY assignatura_id;
        ```

        Resultat:

        | assignatura_id | notes | aprovats | suspesos |
        | --- | --- | --- | --- |
        | 1 | 5 | 4 | 1 |
        | 2 | 4 | 3 | 1 |
        | 3 | 4 | 4 | 0 |
        | 4 | 2 | 1 | 1 |
        | 5 | 2 | 2 | 0 |

        Per a cada fila, el `CASE` val 1 si la nota compleix la condició i 0 si no; sumant-los, es compten les que la compleixen.

!!! example "B6.31 ★★★ Percentatge d'aprovats"
    A partir de l'exercici anterior, mostra per a cada `assignatura_id` el percentatge d'aprovats amb un decimal, del més alt al més baix.

    ??? success "Solució"
        ```sql
        SELECT assignatura_id,
               ROUND(100 * SUM(CASE WHEN nota >= 5 THEN 1 ELSE 0 END) / COUNT(*), 1) AS percentatge
        FROM notes
        GROUP BY assignatura_id
        ORDER BY percentatge DESC, assignatura_id;
        ```

        Resultat:

        | assignatura_id | percentatge |
        | --- | --- |
        | 3 | 100.0 |
        | 5 | 100.0 |
        | 1 | 80.0 |
        | 2 | 75.0 |
        | 4 | 50.0 |

## E. CASE i IFNULL

Columnes calculades que depenen d'una condició, com un `if` de Python dins la consulta.

!!! example "B6.32 ★ Aprovat o suspès"
    Mostra l'`alumne_id`, l'`assignatura_id`, la nota i una columna `resultat` que digui «Aprovat» o «Suspès», per a l'assignatura 1.

    ??? success "Solució"
        ```sql
        SELECT alumne_id, assignatura_id, nota,
               CASE WHEN nota >= 5 THEN 'Aprovat' ELSE 'Suspès' END AS resultat
        FROM notes
        WHERE assignatura_id = 1;
        ```

        Resultat:

        | alumne_id | assignatura_id | nota | resultat |
        | --- | --- | --- | --- |
        | 1 | 1 | 8.50 | Aprovat |
        | 2 | 1 | 4.75 | Suspès |
        | 3 | 1 | 9.75 | Aprovat |
        | 4 | 1 | 6.25 | Aprovat |
        | 5 | 1 | 7.50 | Aprovat |

!!! example "B6.33 ★ Sense professor"
    Mostra el nom de cada assignatura i el seu `professor_id`; on no n'hi hagi, ha de sortir el text «Per assignar».

    ??? success "Solució"
        ```sql
        SELECT nom, IFNULL(professor_id, 'Per assignar') AS professor
        FROM assignatures;
        ```

        Resultat:

        | nom | professor |
        | --- | --- |
        | Programació i Tractament de Dades I | 1 |
        | Matemàtiques I | 2 |
        | Llengua Catalana i Literatura I | 3 |
        | Programació i Tractament de Dades II | 4 |
        | Tecnologia | Per assignar |

        Funciona, però la columna barreja nombres i textos. Quan facis la consulta amb `JOIN`, és millor mostrar el **nom** del professor (exercici B6.45).

!!! example "B6.34 ★★ Palma i part forana"
    Mostra quants d'alumnes són de Palma i quants de la part forana (la resta de municipis de Mallorca). El resultat ha de tenir dues files.

    ??? success "Solució"
        ```sql
        SELECT CASE WHEN municipi = 'Palma' THEN 'Palma' ELSE 'Part forana' END AS zona,
               COUNT(*) AS alumnes
        FROM alumnes
        GROUP BY zona;
        ```

        Resultat:

        | zona | alumnes |
        | --- | --- |
        | Palma | 5 |
        | Part forana | 5 |

        Es pot agrupar per una columna calculada amb `CASE`. MariaDB i MySQL accepten l'àlies (`zona`) a `GROUP BY`; en alguns altres gestors, cal repetir-hi tot el `CASE`.

!!! example "B6.35 ★★ Tenen correu?"
    Mostra quants d'alumnes tenen correu i quants no en tenen, en dues files amb els textos «Amb correu» i «Sense correu».

    ??? success "Solució"
        ```sql
        SELECT CASE WHEN correu IS NULL THEN 'Sense correu' ELSE 'Amb correu' END AS correu,
               COUNT(*) AS alumnes
        FROM alumnes
        GROUP BY CASE WHEN correu IS NULL THEN 'Sense correu' ELSE 'Amb correu' END;
        ```

        Resultat:

        | correu | alumnes |
        | --- | --- |
        | Amb correu | 8 |
        | Sense correu | 2 |

        Aquí hem repetit el `CASE` a `GROUP BY` perquè l'àlies `correu` es diu igual que una columna de la taula: si hi posàssim l'àlies, el gestor agruparia per la columna original i sortirien nou files. Com que no hi ha `ORDER BY`, MySQL 8 pot mostrar primer «Sense correu»: l'ordre de les files no forma part de la resposta.

!!! example "B6.36 ★★★ Edat a final de curs"
    Mostra el nom de cada alumne i una columna `etapa` que digui «Major d'edat» si ja ha fet els 18 anys el 18 de juny de 2027 (darrer dia de curs) i «Menor d'edat» si no. Ordena per data de naixement.

    Pista: ha fet els 18 anys si va néixer el 18 de juny de 2009 o abans.

    ??? success "Solució"
        ```sql
        SELECT nom, data_naixement,
               CASE WHEN data_naixement <= '2009-06-18' THEN 'Major d''edat'
                    ELSE 'Menor d''edat'
               END AS etapa
        FROM alumnes
        ORDER BY data_naixement;
        ```

        Resultat:

        | nom | data_naixement | etapa |
        | --- | --- | --- |
        | Fèlix | 2008-02-17 | Major d'edat |
        | Gemma | 2008-09-04 | Major d'edat |
        | Dani | 2008-12-30 | Major d'edat |
        | Aina | 2009-03-14 | Major d'edat |
        | Joan | 2009-04-29 | Major d'edat |
        | Elena | 2009-05-08 | Major d'edat |
        | Biel | 2009-07-02 | Menor d'edat |
        | Carla | 2009-11-23 | Menor d'edat |
        | Hug | 2010-01-21 | Menor d'edat |
        | Irene | 2010-06-11 | Menor d'edat |

        Dins un text entre cometes simples, l'apòstrof s'escriu doble: `'Major d''edat'`. Comparar dates és més segur que restar anys: `2027 - YEAR(data_naixement)` no té en compte si l'aniversari ja ha passat.

## F. Modificar dades

Abans de començar aquest apartat, torna a carregar [`institut.sql`](fitxers/institut.sql). Fes els exercicis **en ordre**: cada un parteix del resultat de l'anterior. Executa la consulta de comprovació després de cada instrucció.

!!! example "B6.37 ★ Un alumne nou"
    Ha arribat un alumne nou: Lluc Mir Cerdà, nascut el 10 d'octubre de 2009, de Sóller, sense correu i del grup 1BB (`grup_id` 2). Insereix-lo i comprova quin `alumne_id` li ha donat el gestor.

    ??? success "Solució"
        ```sql
        INSERT INTO alumnes (nom, llinatges, data_naixement, municipi, correu, grup_id)
        VALUES ('Lluc', 'Mir Cerdà', '2009-10-10', 'Sóller', NULL, 2);
        ```

        Comprovació:

        ```sql
        SELECT alumne_id, nom, llinatges, grup_id FROM alumnes WHERE nom = 'Lluc';
        ```

        | alumne_id | nom | llinatges | grup_id |
        | --- | --- | --- | --- |
        | 11 | Lluc | Mir Cerdà | 2 |

        No hem donat cap `alumne_id`: com que és `AUTO_INCREMENT`, el gestor li ha assignat el següent, l'11.

!!! example "B6.38 ★★ Les notes del nou alumne"
    Insereix, amb una sola instrucció, les notes d'en Lluc (l'alumne 11): un 6,5 a PTD I (assignatura 1) i un 7,25 a Matemàtiques I (assignatura 2).

    ??? success "Solució"
        ```sql
        INSERT INTO notes (alumne_id, assignatura_id, nota)
        VALUES (11, 1, 6.5), (11, 2, 7.25);
        ```

        Comprovació:

        ```sql
        SELECT * FROM notes WHERE alumne_id = 11;
        ```

        | alumne_id | assignatura_id | nota |
        | --- | --- | --- |
        | 11 | 1 | 6.50 |
        | 11 | 2 | 7.25 |

!!! example "B6.39 ★★ En Joan ja té grup"
    En Joan Amengual (alumne 10) passa al grup 1BB (`grup_id` 2). Fes el canvi i mostra quants d'alumnes té ara cada grup.

    ??? success "Solució"
        ```sql
        UPDATE alumnes SET grup_id = 2
        WHERE alumne_id = 10;
        ```

        Comprovació:

        ```sql
        SELECT grup_id, COUNT(*) AS alumnes FROM alumnes GROUP BY grup_id;
        ```

        | grup_id | alumnes |
        | --- | --- |
        | 1 | 3 |
        | 2 | 4 |
        | 3 | 2 |
        | 4 | 2 |

        Ja no hi ha cap fila amb `grup_id` nul, i el grup 2 té quatre alumnes: en Dani, n'Elena, en Lluc i en Joan.

!!! example "B6.40 ★★ Esborrar les notes molt baixes"
    S'han d'esborrar les notes inferiors a 4 perquè l'alumne farà un examen de recuperació. Abans d'esborrar, escriu un `SELECT` per veure quines files s'esborraran; després, esborra-les.

    ??? success "Solució"
        ```sql
        SELECT * FROM notes WHERE nota < 4;

        DELETE FROM notes WHERE nota < 4;
        ```

        Resultat:

        | alumne_id | assignatura_id | nota |
        | --- | --- | --- |
        | 4 | 2 | 3.50 |

        Comprovació:

        ```sql
        SELECT COUNT(*) AS notes FROM notes;
        ```

        | notes |
        | --- |
        | 18 |

        Només s'esborra el 3,50 d'en Dani a Matemàtiques I. Hi havia 19 notes (17 i les 2 d'en Lluc); ara n'hi ha 18.

!!! example "B6.41 ★★★ Quines instruccions fallen?"
    Torna a carregar `institut.sql`. Sense executar-les, digues quines d'aquestes quatre instruccions funcionen i quines no, i per què. Després, comprova-ho executant-les una a una.

    ```sql
    INSERT INTO notes VALUES (10, 1, 7.00);   -- a
    INSERT INTO notes VALUES (1, 1, 6.00);    -- b
    INSERT INTO notes VALUES (3, 3, 10.50);   -- c
    INSERT INTO notes VALUES (12, 1, 5.00);   -- d
    ```

    ??? success "Solució"
        - **a** funciona: l'alumne 10 i l'assignatura 1 existeixen, en Joan encara no té nota de PTD I i el 7 és entre 0 i 10.
        - **b** falla per la **clau primària**: l'Aina (1) ja té nota a l'assignatura 1, i la parella `(alumne_id, assignatura_id)` no es pot repetir.
        - **c** falla pel **`CHECK`**: 10,50 no és entre 0 i 10.
        - **d** falla per la **clau forana**: no hi ha cap alumne amb `alumne_id` 12.

        Les tres restriccions protegeixen la base de dades d'errors que, si no, s'haurien de detectar a mà.

!!! example "B6.42 ★★★ Esborrar un grup"
    Torna a carregar `institut.sql`. Es vol esborrar el grup 4EA (`grup_id` 4). Què passa si s'executa `DELETE FROM grups WHERE grup_id = 4;`? Escriu les instruccions necessàries perquè es pugui esborrar el grup deixant els seus alumnes sense grup.

    ??? success "Solució"
        El primer `DELETE` falla: en Hug i l'Irene tenen `grup_id` 4, i la clau forana d'`alumnes` no permet que una fila apunti a un grup que no existeix. Primer s'ha de deixar sense grup (o canviar de grup) els seus alumnes; després ja es pot esborrar:

        ```sql
        UPDATE alumnes SET grup_id = NULL WHERE grup_id = 4;
        DELETE FROM grups WHERE grup_id = 4;
        ```

        Comprovació:

        ```sql
        SELECT nom, grup_id FROM alumnes WHERE grup_id IS NULL;
        ```

        | nom | grup_id |
        | --- | --- |
        | Hug | NULL |
        | Irene | NULL |
        | Joan | NULL |

        En Joan ja no tenia grup abans de començar. Torna a carregar `institut.sql` en acabar.

## G. Combinar taules amb JOIN

Parteix de les dades originals de `institut.sql`. Pensa primer **quines taules** necessites i **per quines columnes** es relacionen; després, si has de fer servir `JOIN` o `LEFT JOIN`.

!!! example "B6.43 ★ Assignatures i professors"
    Mostra el nom de cada assignatura amb el nom i els llinatges del seu professor en una sola columna, `professor`. Només les que en tenen.

    ??? success "Solució"
        ```sql
        SELECT s.nom AS assignatura,
               CONCAT(p.nom, ' ', p.llinatges) AS professor
        FROM assignatures s
        JOIN professors p ON s.professor_id = p.professor_id;
        ```

        Resultat:

        | assignatura | professor |
        | --- | --- |
        | Programació i Tractament de Dades I | Marta Coll Ripoll |
        | Matemàtiques I | Pere Llull Sureda |
        | Llengua Catalana i Literatura I | Laura Bonnín Font |
        | Programació i Tractament de Dades II | Xavier Ramon Alzina |

!!! example "B6.44 ★ Les notes de la Carla"
    Mostra el nom de les assignatures i les notes de la Carla (alumne 3).

    ??? success "Solució"
        ```sql
        SELECT s.nom AS assignatura, n.nota
        FROM notes n
        JOIN assignatures s ON n.assignatura_id = s.assignatura_id
        WHERE n.alumne_id = 3;
        ```

        Resultat:

        | assignatura | nota |
        | --- | --- |
        | Programació i Tractament de Dades I | 9.75 |
        | Matemàtiques I | 8.00 |

!!! example "B6.45 ★★ Totes les assignatures amb professor o sense"
    Repeteix l'exercici B6.43 perquè hi surtin **totes** les assignatures. Si no tenen professor, ha de sortir «Per assignar».

    ??? success "Solució"
        ```sql
        SELECT s.nom AS assignatura,
               IFNULL(CONCAT(p.nom, ' ', p.llinatges), 'Per assignar') AS professor
        FROM assignatures s
        LEFT JOIN professors p ON s.professor_id = p.professor_id;
        ```

        Resultat:

        | assignatura | professor |
        | --- | --- |
        | Programació i Tractament de Dades I | Marta Coll Ripoll |
        | Matemàtiques I | Pere Llull Sureda |
        | Llengua Catalana i Literatura I | Laura Bonnín Font |
        | Programació i Tractament de Dades II | Xavier Ramon Alzina |
        | Tecnologia | Per assignar |

!!! example "B6.46 ★★ Alumnes de Palma amb el seu curs"
    Mostra el nom, els llinatges, el grup i el curs dels alumnes de Palma, ordenats per grup.

    ??? success "Solució"
        ```sql
        SELECT a.nom, a.llinatges, g.nom AS grup, g.curs
        FROM alumnes a
        JOIN grups g ON a.grup_id = g.grup_id
        WHERE a.municipi = 'Palma'
        ORDER BY g.nom, a.llinatges;
        ```

        Resultat:

        | nom | llinatges | grup | curs |
        | --- | --- | --- | --- |
        | Aina | Ferrer Pons | 1BA | 1r de Batxillerat |
        | Carla | Vidal Bauzà | 1BA | 1r de Batxillerat |
        | Elena | Garcia Ramis | 1BB | 1r de Batxillerat |
        | Gemma | Sastre Pujol | 2BA | 2n de Batxillerat |
        | Irene | Fiol Torres | 4EA | 4t d'ESO |

!!! example "B6.47 ★★ Alumnes sense cap nota"
    Mostra el nom i els llinatges dels alumnes que no tenen cap nota.

    ??? success "Solució"
        ```sql
        SELECT a.nom, a.llinatges
        FROM alumnes a
        LEFT JOIN notes n ON n.alumne_id = a.alumne_id
        WHERE n.alumne_id IS NULL;
        ```

        Resultat:

        | nom | llinatges |
        | --- | --- |
        | Joan | Amengual Mir |

        El `LEFT JOIN` posa `NULL` a les columnes de `notes` dels alumnes que no en tenen cap; el `WHERE ... IS NULL` es queda només amb aquests. És la manera de trobar «el que no té» sense subconsultes.

!!! example "B6.48 ★★ La mitjana de cada municipi"
    Mostra, per a cada municipi, el nombre de notes dels seus alumnes i la mitjana, amb dos decimals, de la més alta a la més baixa.

    ??? success "Solució"
        ```sql
        SELECT a.municipi, COUNT(*) AS notes, ROUND(AVG(n.nota), 2) AS mitjana
        FROM alumnes a
        JOIN notes n ON n.alumne_id = a.alumne_id
        GROUP BY a.municipi
        ORDER BY mitjana DESC;
        ```

        Resultat:

        | municipi | notes | mitjana |
        | --- | --- | --- |
        | Llucmajor | 1 | 9.00 |
        | Palma | 9 | 7.92 |
        | Marratxí | 4 | 5.69 |
        | Inca | 3 | 4.92 |

        Calvià no hi surt: el seu únic alumne, en Joan, no té cap nota.

!!! example "B6.49 ★★ La mitjana de cada departament"
    Mostra la mitjana de les notes (dos decimals) de les assignatures de cada departament. Necessites tres taules.

    ??? success "Solució"
        ```sql
        SELECT p.departament, COUNT(*) AS notes, ROUND(AVG(n.nota), 2) AS mitjana
        FROM notes n
        JOIN assignatures s ON n.assignatura_id = s.assignatura_id
        JOIN professors p ON s.professor_id = p.professor_id
        GROUP BY p.departament
        ORDER BY mitjana DESC;
        ```

        Resultat:

        | departament | notes | mitjana |
        | --- | --- | --- |
        | Llengua catalana | 4 | 7.25 |
        | Tecnologia | 7 | 7.14 |
        | Matemàtiques | 4 | 6.00 |

        Les dues notes de Tecnologia (assignatura 5) no compten: l'assignatura no té professor i, per tant, tampoc departament. El departament de Tecnologia hi surt per les notes de PTD I i PTD II.

!!! example "B6.50 ★★★ El butlletí de 1BA"
    Fes el butlletí del grup 1BA: el nom complet de cada alumne, l'assignatura, la nota i la qualificació (Insuficient < 5, Suficient < 6, Bé < 7, Notable < 9, Excel·lent), ordenat per llinatges i per assignatura. Necessites quatre taules.

    ??? success "Solució"
        ```sql
        SELECT CONCAT(a.nom, ' ', a.llinatges) AS alumne,
               s.nom AS assignatura,
               n.nota,
               CASE
                   WHEN n.nota < 5 THEN 'Insuficient'
                   WHEN n.nota < 6 THEN 'Suficient'
                   WHEN n.nota < 7 THEN 'Bé'
                   WHEN n.nota < 9 THEN 'Notable'
                   ELSE 'Excel·lent'
               END AS qualificacio
        FROM alumnes a
        JOIN grups g ON a.grup_id = g.grup_id
        JOIN notes n ON n.alumne_id = a.alumne_id
        JOIN assignatures s ON n.assignatura_id = s.assignatura_id
        WHERE g.nom = '1BA'
        ORDER BY a.llinatges, s.nom;
        ```

        Resultat:

        | alumne | assignatura | nota | qualificacio |
        | --- | --- | --- | --- |
        | Aina Ferrer Pons | Llengua Catalana i Literatura I | 9.25 | Excel·lent |
        | Aina Ferrer Pons | Matemàtiques I | 7.00 | Notable |
        | Aina Ferrer Pons | Programació i Tractament de Dades I | 8.50 | Notable |
        | Biel Mas Riera | Llengua Catalana i Literatura I | 6.00 | Bé |
        | Biel Mas Riera | Matemàtiques I | 5.50 | Suficient |
        | Biel Mas Riera | Programació i Tractament de Dades I | 4.75 | Insuficient |
        | Carla Vidal Bauzà | Matemàtiques I | 8.00 | Notable |
        | Carla Vidal Bauzà | Programació i Tractament de Dades I | 9.75 | Excel·lent |

!!! example "B6.51 ★★★ Qui té alguna assignatura suspesa?"
    Mostra el nom complet dels alumnes que tenen almenys una nota suspesa i quantes en tenen, sense repetir alumnes.

    ??? success "Solució"
        ```sql
        SELECT CONCAT(a.nom, ' ', a.llinatges) AS alumne, COUNT(*) AS suspeses
        FROM alumnes a
        JOIN notes n ON n.alumne_id = a.alumne_id
        WHERE n.nota < 5
        GROUP BY a.alumne_id, a.nom, a.llinatges;
        ```

        Resultat:

        | alumne | suspeses |
        | --- | --- |
        | Biel Mas Riera | 1 |
        | Dani Oliver Serra | 1 |
        | Gemma Sastre Pujol | 1 |

        Agrupar per `alumne_id` evita que dos alumnes amb el mateix nom quedin junts.

!!! example "B6.52 ★★★ Qui ho té tot aprovat?"
    Mostra el nom complet dels alumnes que tenen **totes** les seves notes aprovades, amb el nombre de notes que tenen. Els alumnes sense notes no hi han de sortir.

    ??? success "Solució"
        ```sql
        SELECT CONCAT(a.nom, ' ', a.llinatges) AS alumne, COUNT(*) AS notes
        FROM alumnes a
        JOIN notes n ON n.alumne_id = a.alumne_id
        GROUP BY a.alumne_id, a.nom, a.llinatges
        HAVING SUM(CASE WHEN n.nota < 5 THEN 1 ELSE 0 END) = 0
        ORDER BY a.llinatges;
        ```

        Resultat:

        | alumne | notes |
        | --- | --- |
        | Hug Bennàssar Vich | 1 |
        | Aina Ferrer Pons | 3 |
        | Irene Fiol Torres | 1 |
        | Elena Garcia Ramis | 2 |
        | Fèlix Roig Coll | 1 |
        | Carla Vidal Bauzà | 2 |

        La idea és comptar els suspesos de cada alumne i quedar-se amb els que en tenen zero. En Biel, en Dani i la Gemma no hi surten.

!!! example "B6.53 ★★★ Té nota de PTD I però no de Llengua"
    Mostra el nom dels alumnes que tenen nota a PTD I (assignatura 1) però no en tenen a Llengua Catalana (assignatura 3).

    Pista: fes dos `JOIN` amb la taula `notes`, amb àlies diferents. Al segon, que ha de ser `LEFT JOIN`, posa també la condició de l'assignatura dins l'`ON`.

    ??? success "Solució"
        ```sql
        SELECT a.nom
        FROM alumnes a
        JOIN notes n1 ON n1.alumne_id = a.alumne_id AND n1.assignatura_id = 1
        LEFT JOIN notes n3 ON n3.alumne_id = a.alumne_id AND n3.assignatura_id = 3
        WHERE n3.alumne_id IS NULL;
        ```

        Resultat:

        | nom |
        | --- |
        | Carla |

        Si la condició `n3.assignatura_id = 3` anàs al `WHERE`, el `LEFT JOIN` perdria l'efecte: les files amb `n3` nul no la complirien i no sortiria ningú. Amb subconsultes (unitat 8) es pot resoldre d'una manera més directa.

## H. Crear i modificar taules, i UNION

Torna a carregar `institut.sql` abans de començar. Aquests exercicis canvien l'estructura de la base de dades.

!!! example "B6.54 ★★ Una aula per a cada grup"
    Afegeix a la taula `grups` una columna `aula` de fins a 10 caràcters. Assigna l'aula «A-12» a 1BA, «A-13» a 1BB i «B-01» a 2BA, i mostra la taula. Després, canvia el nom de la columna a `aula_referencia`.

    ??? success "Solució"
        ```sql
        ALTER TABLE grups ADD aula VARCHAR(10);

        UPDATE grups SET aula = 'A-12' WHERE nom = '1BA';
        UPDATE grups SET aula = 'A-13' WHERE nom = '1BB';
        UPDATE grups SET aula = 'B-01' WHERE nom = '2BA';

        SELECT * FROM grups;

        ALTER TABLE grups RENAME COLUMN aula TO aula_referencia;
        ```

        Resultat:

        | grup_id | nom | curs | aula |
        | --- | --- | --- | --- |
        | 1 | 1BA | 1r de Batxillerat | A-12 |
        | 2 | 1BB | 1r de Batxillerat | A-13 |
        | 3 | 2BA | 2n de Batxillerat | B-01 |
        | 4 | 4EA | 4t d'ESO | NULL |

        El grup 4EA té l'aula a `NULL`, perquè no se n'ha assignada cap.

!!! example "B6.55 ★★★ Les faltes d'assistència"
    Crea una taula `faltes` per registrar les faltes d'assistència: un identificador automàtic, l'alumne (clau forana), la data (obligatòria) i si és justificada (`BOOLEAN`, que MySQL guarda com a 0 o 1, per defecte fals). Insereix-hi aquestes faltes: Biel el 7 i el 8 de gener de 2027, justificada només la segona; Dani el 7 de gener, sense justificar, i Gemma l'11 de gener, justificada. Després mostra, per a cada alumne amb faltes, el nom, el total de faltes i quantes en té de justificades.

    ??? success "Solució"
        ```sql
        CREATE TABLE faltes (
            falta_id INT AUTO_INCREMENT PRIMARY KEY,
            alumne_id INT NOT NULL,
            data DATE NOT NULL,
            justificada BOOLEAN DEFAULT FALSE,
            FOREIGN KEY (alumne_id) REFERENCES alumnes(alumne_id)
        );

        INSERT INTO faltes (alumne_id, data, justificada) VALUES
        (2, '2027-01-07', FALSE),
        (2, '2027-01-08', TRUE),
        (4, '2027-01-07', FALSE),
        (7, '2027-01-11', TRUE);

        SELECT a.nom, COUNT(*) AS faltes, SUM(f.justificada) AS justificades
        FROM faltes f
        JOIN alumnes a ON f.alumne_id = a.alumne_id
        GROUP BY a.alumne_id, a.nom
        ORDER BY a.nom;
        ```

        Resultat:

        | nom | faltes | justificades |
        | --- | --- | --- |
        | Biel | 2 | 1 |
        | Dani | 1 | 0 |
        | Gemma | 1 | 1 |

        Com que `justificada` val 0 o 1, `SUM(f.justificada)` compta directament les justificades. Les dates i els alumnes de les faltes són inventats, com totes les dades d'aquesta base de dades.

!!! example "B6.56 ★★ Una llista de persones amb UNION"
    Mostra en una sola llista el nom complet i el tipus («Professor» o «Alumne») dels professors del departament de Tecnologia i dels alumnes de 2BA (`grup_id` 3), ordenada pel nom complet.

    ??? success "Solució"
        ```sql
        SELECT CONCAT(nom, ' ', llinatges) AS persona, 'Professor' AS tipus
        FROM professors
        WHERE departament = 'Tecnologia'
        UNION
        SELECT CONCAT(nom, ' ', llinatges), 'Alumne'
        FROM alumnes
        WHERE grup_id = 3
        ORDER BY persona;
        ```

        Resultat:

        | persona | tipus |
        | --- | --- |
        | Fèlix Roig Coll | Alumne |
        | Gemma Sastre Pujol | Alumne |
        | Marta Coll Ripoll | Professor |
        | Xavier Ramon Alzina | Professor |

        Les dues consultes han de tenir el mateix nombre de columnes. Els noms de les columnes del resultat són els de la primera consulta.

!!! example "B6.57 ★★★ Noms de professors i d'alumnes"
    Aquesta consulta retorna una llista de noms propis. Quantes files dona amb `UNION`? I si canvies `UNION` per `UNION ALL`?

    ```sql
    SELECT nom FROM professors
    UNION
    SELECT nom FROM alumnes;
    ```

    ??? success "Solució"
        Totes dues donen **14 files**: 4 professors i 10 alumnes, perquè cap professor no té el mateix nom que un alumne. `UNION` elimina les files repetides i `UNION ALL` les conserva, però aquí no n'hi ha cap de repetida. Si afegeixes un alumne que es digui Marta, amb `UNION` continuaran sortint 14 files i amb `UNION ALL`, 15.

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats, solucions i explicacions propis), com a complement de la unitat 6 ([part I](u6-sql-consultes.md) i [part II](u6-sql-taules.md)), que segueix el curs en vídeo [«Hello SQL»](https://youtu.be/OuJerKzV5T0) de Brais Moure (MoureDev). La base de dades `institut` i les dades que s'hi afegeixen als exercicis (l'alumne Lluc Mir, les faltes d'assistència, les aules) són inventades. Totes les consultes s'han executat amb MariaDB 10.11 sobre `institut.sql` i els resultats que es mostren són els que dona el gestor. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
