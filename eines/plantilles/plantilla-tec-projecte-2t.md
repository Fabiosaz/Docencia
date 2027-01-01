---
title: "Projecte del 2n trimestre · Dossier"
subtitle: "Tecnologia 4t ESO · Una maqueta domòtica amb micro:bit"
---

<!--
PLANTILLA DEL DOSSIER (unes 6-8 pàgines un cop omplerta)
- Substituïu tot el que va entre [claudàtors] i esborrau aquests comentaris.
- No esborreu cap apartat. Cada apartat diu a quina sessió s'omple: no ho deixeu tot per a la sessió 6.
- Si afegiu funcions, afegiu files a les taules.
- En acabar, exportau-lo a PDF i lliurau-lo amb els dos programes (.hex de MakeCode o .py de l'Editor de Python).
-->

| | |
| --- | --- |
| **Membres del grup** | [Nom i llinatges] · [Nom i llinatges] · [Nom i llinatges] |
| **Grup** | [4t ESO X] |
| **Encàrrec** | [Número i nom de l'encàrrec del P.3, o «proposta pròpia»] |
| **Editor** | [MakeCode (blocs) · Editor de Python de la micro:bit] |
| **Grup de ràdio** | [Número assignat pel professor, del 0 al 255] |
| **Fitxers lliurats** | [maqueta.hex / maqueta.py · central.hex / central.py] |
| **Data de lliurament** | [dd-mm-aaaa] |

# 1. L'encàrrec (sessió 1)

**El problema, amb les nostres paraules**: [Un paràgraf: quin espai representa la maqueta, qui l'usaria i què ha de fer el sistema per ajudar-lo. Escriviu-lo com si ho contàssiu a algú que no ha llegit l'enunciat.]

**Condicions que ha de complir** (les del P.2 i les que hi afegim nosaltres):

| Tipus de condició | En el nostre projecte |
| --- | --- |
| Funcional (què ha de fer) | [Ex.: encendre el llum de l'aparador quan es fa fosc] |
| De seguretat | [Ex.: tot funciona amb piles; res de 230 V] |
| De materials i mides | [Ex.: maqueta de cartó de 30 × 20 cm com a màxim] |
| Econòmica | [Ex.: només components del taller] |
| De temps | [7 sessions] |

**Repartiment de rols** (cada membre ha de saber explicar tot el sistema):

| Membre | Rol principal | També s'ocupa de… |
| --- | --- | --- |
| [Nom] | [Construcció] | [—] |
| [Nom] | [Programa de la maqueta] | [—] |
| [Nom] | [Central i dossier] | [—] |

# 2. La taula de funcions (sessions 1-2)

Almenys tres funcions (R1). Escriviu cada regla com a «si… llavors…», amb els llindars en nombres.

| # | Funció | Sensor | Actuador | Regla (si… llavors…) | Tipus |
| --- | --- | --- | --- | --- | --- |
| F1 | [Ex.: Ventilació] | [Temperatura] | [LED blau al pin 1] | [Si t > 26 °C, engegar; si t < 24 °C, aturar] | [Confort · Seguretat · Estalvi · Accessibilitat] |
| F2 | | | | | |
| F3 | | | | | |
| F4 | | | | | |

**Quina funció té histèresi (R2) i quins són els dos llindars**: [Funció · llindar per encendre · llindar per apagar · per què els hem triat]

**Quina regla combina dues condicions (R3)**: [Regla, escrita també com a funció lògica amb `and`/`or` o amb · i +]

**Vistiplau del professor a la taula de funcions**: [data] · **Canvis fets després** (què i per què): [—]

# 3. Esquema de connexions i càlcul de resistències (sessió 2)

[Inseriu aquí l'esquema de connexions (fet a mà i fotografiat, o amb un programa de dibuix). Hi ha de sortir cada component, el pin on va connectat i la connexió a GND. Recordau: el pin 0 el fa servir el so.]

| Component | Pin | Tensió (V) | Corrent triat | Càlcul de R | R triada | Corrent real |
| --- | --- | --- | --- | --- | --- | --- |
| [Ex.: LED vermell] | [P1] | [2,0 V] | [10 mA] | [(3,3 − 2,0) / 0,010 = 130 Ω] | [150 Ω] | [8,7 mA] |
| | | | | | | |
| | | | | | | |

**Motors, servos o altres components** (com s'alimenten i qui ho ha revisat): [—]

# 4. Esbós de la maqueta (sessió 2)

[Inseriu aquí l'esbós o el croquis acotat de la maqueta (mides en cm), amb la posició de la micro:bit, dels sensors i dels actuadors. Indicau el material triat i per què.]

| Material | Per a què | D'on surt |
| --- | --- | --- |
| [Ex.: cartó ploma de 5 mm] | [Parets i base] | [Taller] |
| | | |

# 5. Diagrama de flux (sessió 3)

[Inseriu aquí el diagrama de flux del programa de la maqueta. Ha de mostrar el bucle llegir → decidir → actuar, la decisió de cada funció i l'enviament per ràdio. Si la central fa alguna cosa més que mostrar i avisar, feis-ne també un diagrama petit.]

**Constants amb nom (R7)** (copiades del programa):

| Constant o variable | Valor | Per a què serveix |
| --- | --- | --- |
| [Ex.: `T_ENCEN_VENT`] | [26] | [Temperatura per damunt de la qual s'engega la ventilació] |
| [`GRUP_RADIO`] | [—] | [Grup de ràdio del nostre equip] |
| | | |

# 6. Requisits: on es compleix cada un (sessions 3-5)

Indicau la línia de Python o el bloc (i l'esdeveniment on és) on es compleix cada requisit.

| # | Requisit | On es compleix |
| --- | --- | --- |
| R1 | Almenys tres funcions automàtiques diferents | [F1, F2, F3 · blocs o línies] |
| R2 | Una funció en llaç tancat amb histèresi | [Funció · línies / blocs] |
| R3 | Una regla amb dues condicions (`and` / `or`) | [Línia / bloc] |
| R4 | Un actuador extern connectat a un pin | [Component · pin] |
| R5 | Un mode manual activat amb un botó | [Botó · línies / blocs] |
| R6 | Dades per ràdio a una central que les mostra i avisa | [Missatges enviats · què fa la central] |
| R7 | Llindars i grup de ràdio com a constants amb nom | [Vegeu l'apartat 5] |
| R8 | Maqueta construïda i acabada | [Vegeu les fotos de l'apartat 7] |

**Missatges de ràdio que fem servir**:

| Missatge | Qui l'envia i quan | Què fa la central en rebre'l |
| --- | --- | --- |
| [Ex.: `T23`] | [La maqueta, cada 5 s] | [Mostra 23; si passa de 30, creu i so] |
| | | |

# 7. Construcció (sessió 4)

[Dues o tres fotos de la maqueta: una de fora, una de dins (cables i placa) i, si n'hi ha, una del procés. Davall de cada foto, una frase que expliqui què s'hi veu.]

**Problemes que hem tengut en construir-la i com els hem resolt**: [—]

# 8. Taula de proves (sessió 6)

Almenys dues proves per funció: una de normal i una de límit (just al llindar). Per a la funció amb histèresi, afegiu-ne una que ho demostri (el mateix valor amb resultats diferents segons d'on ve).

| # | Funció | Tipus | Què feim | Resultat esperat | Resultat obtingut | Correcte? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [F1] | [Normal] | [—] | [—] | [—] | [Sí / No] |
| 2 | [F1] | [Límit] | | | | |
| 3 | [F1] | [Histèresi] | | | | |
| 4 | [F2] | [Normal] | | | | |
| 5 | [F2] | [Límit] | | | | |
| 6 | [F3] | [Normal] | | | | |
| 7 | [F3] | [Límit] | | | | |
| 8 | [Ràdio] | [Normal] | | | | |

**Errors trobats i com els hem corregit**: [Per a cada prova que ha fallat: què passava, per què i què hem canviat.]

# 9. Pressupost (sessió 6)

Preus del taller o d'una botiga, amb la font. Cal la base imposable, l'IVA (21 %) i el total.

| Concepte | Quantitat | Preu unitari | Import | Font del preu (botiga i data) |
| --- | --- | --- | --- | --- |
| [Ex.: placa micro:bit V2] | [2] | [—] | [—] | [—] |
| [LED i resistència] | | | | |
| [Material de la maqueta] | | | | |
| | | **Base imposable** | [—] | |
| | | **IVA (21 %)** | [—] | |
| | | **Total** | [—] | |

# 10. Avaluació i millores (sessió 6)

**Compleix les condicions de l'apartat 1?** [Per a cada condició: sí, no o en part, i per què.]

**Què milloraríem amb més temps o més pressupost**: [Almenys dues propostes concretes.]

# 11. Declaració d'ús de la intel·ligència artificial

[Si no l'heu feta servir, escriviu: «No hem fet servir cap eina d'intel·ligència artificial en aquest projecte.» Recordau que demanar el programa sencer, la taula de funcions o el càlcul de les resistències no està permès, i que un ús permès no declarat compta com a no permès.]

| Eina | Per a què | Què li vàrem demanar (una frase) | Què vàrem canviar o comprovar del que va respondre |
| --- | --- | --- | --- |
| [Nom de l'eina] | [Idees de funcions / explicar un error / idees de proves o materials / redacció] | [Petició] | [Canvis i comprovacions a la placa] |

# 12. Llista de comprovació

- [ ] La maqueta funciona amb les dues plaques i les piles (sense l'ordinador).
- [ ] Es compleixen els vuit requisits i l'apartat 6 diu on.
- [ ] Cada LED extern té la seva resistència i el càlcul és a l'apartat 3.
- [ ] El nostre grup de ràdio és el que ens ha assignat el professor.
- [ ] La taula de proves té almenys dues proves per funció, amb casos de límit i d'histèresi.
- [ ] El pressupost té la font de cada preu, l'IVA i el total.
- [ ] Hi ha la declaració d'ús de la IA.
- [ ] Tots els membres del grup sabem explicar totes les parts: la taula de funcions, les connexions, el programa i la central.

<!-- Plantilla del projecte del 2n trimestre de Tecnologia 4t ESO. Llicència CC BY-NC-SA 4.0. -->
