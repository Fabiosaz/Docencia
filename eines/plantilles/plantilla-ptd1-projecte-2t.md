---
title: "Projecte del 2n trimestre · Document del projecte"
subtitle: "PTD I · Un dispositiu que recull dades i les analitza"
---

<!--
PLANTILLA DEL DOCUMENT DEL PROJECTE (3-5 pàgines)
- Substituïu tot el que va entre [claudàtors] i esborrau aquests comentaris.
- No esborreu cap apartat. A l'apartat 6 deixau només la taula del vostre nivell.
- Ompliu cada apartat a la sessió que s'indica, no tot el darrer dia.
- En acabar, exportau-lo a PDF i lliurau-lo amb el programa (.hex, .mblock i, si n'hi ha, .py).
-->

| | |
| --- | --- |
| **Membres de la parella** | [Nom i llinatges] · [Nom i llinatges] |
| **Grup** | [1r Batx X] |
| **Dispositiu** | [micro:bit · dues micro:bit o més · mBot2] |
| **Editor** | [MakeCode · Editor de Python de la micro:bit · mBlock] |
| **Repte** | [Número i nom del repte, o «proposta pròpia»] |
| **Nivell** | [1. Blocs · 2. Blocs → Python · 3. Python directe] |
| **Fitxers lliurats** | [nom.hex / nom.mblock · nom.py] |
| **Data de lliurament** | [dd-mm-aaaa] |

# 1. El repte i com l'hem interpretat (sessió 1)

[Un paràgraf: què ha de fer el dispositiu, explicat amb les vostres paraules, com si ho contàssiu a algú que no ha llegit l'enunciat.]

| Part de l'esquema | En el nostre projecte |
| --- | --- |
| **Recollir**: què es llegeix i quan s'acaba el bucle | [Ex.: el sensor de llum cada 5 s, fins que es prem B] |
| **Decidir**: quin condicional de tres casos hi ha | [Ex.: fosc / normal / massa llum] |
| **Guardar**: què s'afegeix a la llista | [Ex.: cada mesura de llum] |
| **Analitzar**: quins resultats es calculen recorrent la llista | [Ex.: màxim i mitjana] |
| **Mostrar**: quin missatge final surt | [Ex.: `MAX 210 MITJANA 134`] |

**Decisions que hem pres** (llindars, nombre de rondes, què passa en els casos dubtosos): [—]

# 2. Diagrama de flux (sessió 2)

[Inseriu aquí la imatge del diagrama de flux (fet a mà i fotografiat, o amb draw.io, Diagrams.net o similar). Ha de tenir les tres parts: recollir, analitzar i mostrar.]

**Vistiplau del professor:** [data] · **Canvis fets després** (què i per què): [—]

# 3. Les dades de la llista (sessió 2)

| | |
| --- | --- |
| **Nom de la llista** | [ex.: `temps`] |
| **Què guarda cada element** | [ex.: el temps de reacció d'una ronda vàlida] |
| **Tipus i unitats** | [nombre enter en ms · text · …] |
| **On es crea buida** | [ex.: a **on start** / a la línia 5, abans del bucle] |
| **Quan s'hi afegeix un element** | [ex.: cada vegada que el jugador prem B després del cor] |
| **Nombre d'elements esperat** | [ex.: entre 0 i 5] |
| **Exemple real** (copiat d'una execució) | [ex.: `[320, 415, 290, 610]`] |

**Resultats que obtenim recorrent la llista** (almenys dos):

1. [Resultat i com es calcula: comptador, acumulador, màxim…]
2. [Resultat]
3. [Opcional]

# 4. Requisits: on es compleix cada un (sessions 3-5)

Indicau la línia de Python o el bloc (i l'esdeveniment on és) on es compleix cada requisit.

| # | Requisit | On es compleix |
| --- | --- | --- |
| R1 | No comença fins que es prem un botó i es pot acabar o aturar | [Línia / bloc] |
| R2 | Almenys un sensor o la ràdio | [Quin sensor · línia / bloc] |
| R3 | Un bucle amb condició (`while`) i un recorregut d'una llista (`for … in`) | [Línies / blocs] |
| R4 | Un condicional amb tres casos o més | [Línia / bloc] |
| R5 | Un comptador i un acumulador | [Noms de les variables] |
| R6 | Una llista amb dades recollides i dos resultats obtinguts recorrent-la | [Vegeu l'apartat 3] |
| R7 | Un missatge construït concatenant text i nombres | [Línia / bloc] |
| R8 | Constants amb nom en majúscules al principi | [Noms de les constants] |

# 5. Ampliació pròpia (sessió 5)

[Què hi heu afegit, per què és útil i com fa servir les dades de la llista. Si sou de nivell 2, aquesta és la part que heu escrit directament en Python.]

# 6. Taula de proves (sessió 6)

Almenys 6 proves: casos normals, extrems (cap dada, una sola dada, totes iguals) i límit (un valor just al llindar).

| # | Tipus | Què feim | Resultat esperat | Resultat obtingut | Correcte? |
| --- | --- | --- | --- | --- | --- |
| 1 | [Normal] | [—] | [—] | [—] | [Sí / No] |
| 2 | [Normal] | | | | |
| 3 | [Extrem] | | | | |
| 4 | [Extrem] | | | | |
| 5 | [Límit] | | | | |
| 6 | [Límit] | | | | |

**Errors trobats i com els hem corregit**: [Per a cada prova que ha fallat: què passava, per què i què hem canviat.]

# 7. Correspondència blocs ↔ Python (sessió 7)

<!-- Deixau només la taula del vostre nivell i esborrau les altres dues. -->

## Nivell 1. Blocs

Almenys 8 blocs, inclosos el bucle, el condicional de tres casos i les operacions amb la llista. El Python s'ha de copiar del **vostre** editor (pestanya Python de MakeCode o mBlock).

| Bloc | Python que genera l'editor | Què fa (amb paraules nostres) |
| --- | --- | --- |
| [ex.: **add value** `reaccio` **to end** de `temps`] | [`temps.append(reaccio)`] | [Afegeix el temps d'aquesta ronda al final de la llista] |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

## Nivell 2. Blocs → Python

La taula del nivell 1 per a la versió mínima feta amb blocs i, a més, l'ampliació escrita directament en Python:

| Línia nova de Python | Comentari (què fa) |
| --- | --- |
| [línia] | [comentari] |
| | |
| | |

## Nivell 3. Python directe

Programa sencer en Python, comentat (al fitxer `.py`), i almenys 5 línies amb el bloc que hi correspondria:

| Línia de Python | Bloc que hi correspondria | Categoria de l'editor |
| --- | --- | --- |
| [`for t in temps:`] | [**for element** `t` **of** `temps`] | [Loops] |
| | | |
| | | |
| | | |
| | | |

# 8. Declaració d'ús de la intel·ligència artificial

[Si no l'heu feta servir, escriviu: «No hem fet servir cap eina d'intel·ligència artificial en aquest projecte.» Recordau que demanar el programa, una part sencera o el diagrama de flux no està permès, i que un ús permès no declarat compta com a no permès.]

| Eina | Per a què | Què li vàrem demanar (una frase) | Què vàrem canviar o comprovar del que va respondre |
| --- | --- | --- | --- |
| [Nom de l'eina] | [Explicar un error / explicar una línia / idees de proves / redacció] | [Petició] | [Canvis i comprovacions] |

# 9. Llista de comprovació

- [ ] El programa es carrega al dispositiu i no comença fins que es prem el botó.
- [ ] Es compleixen els vuit requisits i l'apartat 4 diu on.
- [ ] La llista es crea buida una sola vegada i s'omple amb dades reals del dispositiu.
- [ ] El programa no falla si la llista queda buida.
- [ ] Hi ha una ampliació pròpia, explicada a l'apartat 5.
- [ ] La taula de proves té 6 proves o més, amb casos extrems i límit.
- [ ] La taula blocs ↔ Python és la del nostre nivell i fa servir el Python del nostre editor.
- [ ] Hi ha la declaració d'ús de la IA.
- [ ] Els dos membres de la parella sabem explicar totes les parts del programa.

<!-- Plantilla del projecte del 2n trimestre de PTD I. Llicència CC BY-NC-SA 4.0. -->
