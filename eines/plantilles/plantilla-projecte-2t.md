---
title: "Projecte del 2n trimestre · Document de disseny"
subtitle: "PTD II · Una base de dades per a un cas real"
---

<!--
PLANTILLA DEL DOCUMENT DE DISSENY
- Substituïu tot el que va entre [claudàtors] i esborrau aquests comentaris.
- No esborreu cap apartat: si un no s'aplica al vostre cas, escriviu-ho i explicau per què.
- En acabar, exportau-lo a PDF. Les dades han de ser inventades (correus amb el domini exemple.cat).
-->

| | |
| --- | --- |
| **Membres de la parella** | [Nom i llinatges] · [Nom i llinatges] |
| **Grup** | [2n Batx X] |
| **Cas** | [Nom del cas] |
| **Nom de la base de dades** | [nom_del_projecte] |
| **Data de lliurament** | [dd-mm-aaaa] |

# 1. Anàlisi (sessió 1)

## 1.1. Descripció del cas

[Un paràgraf: què fa l'organització, qui farà servir la base de dades i per a què.]

## 1.2. Entitats i atributs

| Entitat | Atributs | Pot ser nul? | No es pot repetir? |
| --- | --- | --- | --- |
| [Entitat 1] | [atribut, atribut, …] | [quins] | [quins] |
| [Entitat 2] | | | |
| [Entitat 3] | | | |
| [Entitat 4] | | | |
| [Entitat 5] | | | |

## 1.3. Les deu preguntes que ha de respondre la base de dades

1. [Pregunta]
2. [Pregunta]
3. [Pregunta]
4. [Pregunta]
5. [Pregunta]
6. [Pregunta]
7. [Pregunta]
8. [Pregunta]
9. [Pregunta]
10. [Pregunta]

## 1.4. Regles de l'organització

| Regla | Es pot garantir amb el disseny? Com? |
| --- | --- |
| [Ex.: «una bicicleta no es pot llogar si està en reparació»] | [Sí: CHECK / UNIQUE / clau forana… · No: ho ha de controlar l'aplicació] |
| [Regla] | |
| [Regla] | |

# 2. Diagrama E-R (sessió 2)

[Inseriu aquí la imatge del diagrama, amb notació de peu de gall. Han de sortir totes les entitats, atributs, relacions i cardinalitats.]

## 2.1. Lectura de les relacions

| Relació | Lectura en els dos sentits | Tipus | Atributs propis |
| --- | --- | --- | --- |
| [Equip – Jugador] | [Cada equip té un o molts jugadors; cada jugador és d'un sol equip] | [1:N] | [—] |
| [Relació] | | | |
| [Relació] | | | |

**Vistiplau del professor al diagrama:** [data] · **Canvis fets després** (què i per què): [—]

# 3. Model relacional i normalització (sessió 3)

## 3.1. Taules

Repetiu aquesta taula per a cada taula de la base de dades.

**Taula `[nom]`**

| Columna | Tipus | Clau | Restriccions |
| --- | --- | --- | --- |
| [id_…] | [INT] | [PK] | [AUTO_INCREMENT] |
| [columna] | [VARCHAR(n) / DATE / DECIMAL(p,d)…] | [FK → taula(columna)] | [NOT NULL / UNIQUE / CHECK (…) / DEFAULT …] |

## 3.2. Justificació de la normalització

- **1FN**: [Per què no hi ha llistes ni grups repetits dins les cel·les.]
- **2FN**: [A les taules amb clau composta, per què cap atribut depèn només d'una part de la clau. Si no n'hi ha, digau-ho.]
- **3FN**: [Per què cap atribut depèn d'un altre atribut que no sigui la clau.]

## 3.3. Decisions de disseny

[Dues o tres decisions que heu pres i per què (com a l'exemple de la protectora): per què una dada és una taula i no una columna, per què una relació és N:M, quina columna pot ser nul·la…]

# 4. Script i dades (sessions 4 i 5)

| | |
| --- | --- |
| **Fitxer** | [nom_del_projecte.sql] |
| **Taules** | [nombre] |
| **Files inserides per taula** | [taula: n · taula: n · …] |
| **Casos especials de les dades** | [valors nuls, registres sense relació…] |

## 4.1. Proves de les restriccions

Aquestes proves **no** van al fitxer `.sql` final.

| Restricció provada | Ordre que l'incompleix | Error que dona el SGBD |
| --- | --- | --- |
| [CHECK …] | [INSERT …] | [Error … copiat tal qual] |
| [FOREIGN KEY …] | [INSERT …] | [Error …] |
| [UNIQUE …] | [INSERT …] | [Error …] |

# 5. Consultes (sessions 6 i 7)

| Núm. | Pregunta | Tipus (WHERE, GROUP BY, JOIN, LEFT JOIN, CASE, UPDATE…) | Comprovada a mà? |
| --- | --- | --- | --- |
| C01 | [Pregunta] | [Tipus] | [Sí / No] |
| C02 | | | |
| C03 | | | |
| C04 | | | |
| C05 | | | |
| C06 | | | |
| C07 | | | |
| C08 | | | |
| C09 | | | |
| C10 | | | |
| C11 | | | |
| C12 | | | |
| C13 | | | |
| C14 | | | |
| C15 | | | |

**Comprovació a mà** (almenys tres consultes): [Per a cada una, com heu comprovat que el resultat és correcte comptant o mirant les dades.]

# 6. Declaració d'ús de la intel·ligència artificial

[Si no l'heu feta servir, escriviu: «No hem fet servir cap eina d'intel·ligència artificial en aquest projecte.» Recordau que fer el diagrama, el model relacional o les consultes amb IA no està permès.]

| Eina | Per a què | Què li vàrem demanar (una frase) | Què vàrem canviar del que va respondre |
| --- | --- | --- | --- |
| [Nom de l'eina] | [Dades de prova / explicar un error / revisar la redacció] | [Petició] | [Canvis] |

# 7. Llista de comprovació

- [ ] L'script `.sql` s'executa sencer i sense errors en una connexió on no existeix la base de dades.
- [ ] Hi ha entre 5 i 8 taules, totes amb clau primària, i almenys una relació N:M.
- [ ] Hi ha almenys tres restriccions diferents a part de les claus.
- [ ] Les dades són inventades i inclouen nuls i registres sense relació.
- [ ] El diagrama E-R coincideix amb les taules creades (mateixos noms i cardinalitats).
- [ ] Hi ha 15 consultes o més, numerades i amb la pregunta en un comentari, que cobreixen tots els tipus de la taula de requisits.
- [ ] Heu comprovat a mà el resultat d'almenys tres consultes.
- [ ] El document justifica la 3FN i recull les proves de les restriccions.
- [ ] Hi ha la declaració d'ús de la IA.

<!-- Plantilla del projecte del 2n trimestre de PTD II. Llicència CC BY-NC-SA 4.0. -->
