# Unitat 4. Banc d'exercicis d'electrònica digital

Aquest banc completa la [unitat 4](u4-electronica-digital.md) amb 43 exercicis més i una pràctica amb simulador. Estan ordenats per temes i, dins de cada tema, per dificultat:

| Marca | Nivell | Què demana |
| --- | --- | --- |
| ★ | Bàsic | Aplicar directament una regla de la unitat. |
| ★★ | Mitjà | Combinar dues o tres idees (taula de veritat + expressió, propietats de Boole…). |
| ★★★ | Repte | Passar d'un enunciat en paraules a un circuit, o resoldre un cas amb quatre variables. |

Els exercicis es diuen **E4.n** per no confondre'ls amb els «Exercici 4.n» de la unitat. Tots es fan amb llapis i paper; al final hi ha una [pràctica](#e46-practica-de-lenunciat-al-simulador) per comprovar-ne uns quants en un simulador.

!!! tip "Com treure'n profit"
    Fes primer els ★ de cada apartat. Si te surten sense mirar la solució, passa als ★★. Abans d'obrir la solució d'un exercici de taules de veritat, comprova't tu mateix: amb 3 entrades la taula **sempre** té 8 files, i les entrades es compten en binari (000, 001, 010… 111).

## E4.1. Sistemes de numeració

!!! example "E4.1 ★ De binari a decimal"
    Passa a decimal: 110₂ · 1001₂ · 10110₂ · 111000₂ · 10000000₂

    ??? success "Solució"
        | Binari | Suma de posicions | Decimal |
        | --- | --- | --- |
        | 110₂ | 4 + 2 | **6** |
        | 1001₂ | 8 + 1 | **9** |
        | 10110₂ | 16 + 4 + 2 | **22** |
        | 111000₂ | 32 + 16 + 8 | **56** |
        | 10000000₂ | 128 | **128** |

!!! example "E4.2 ★ De decimal a binari"
    Passa a binari amb divisions successives: 13 · 37 · 64 · 99 · 150

    ??? success "Solució"
        - 13 = **1101₂** (8 + 4 + 1)
        - 37 = **100101₂** (32 + 4 + 1)
        - 64 = **1000000₂** (és una potència de 2: un 1 i sis zeros)
        - 99 = **1100011₂** (64 + 32 + 2 + 1)
        - 150 = **10010110₂** (128 + 16 + 4 + 2)

        Comprova sempre el resultat fent la conversió a l'inrevés.

!!! example "E4.3 ★ Quants de bits?"
    1. Quantes combinacions diferents es poden fer amb 5 bits?
    2. Quin és el nombre més gran que es pot escriure amb 6 bits?
    3. Quants de bits calen, com a mínim, per donar un número diferent a cada un dels 100 alumnes de 4t?
    4. I per a 1000 alumnes?

    ??? success "Solució"
        1. 2⁵ = **32** combinacions (del 0 al 31).
        2. 2⁶ − 1 = **63** (111111₂). Hi ha 64 combinacions, però la primera és el 0.
        3. Amb 6 bits hi ha 64 combinacions (no basten); amb 7, 128 (basten): **7 bits**.
        4. Amb 9 bits hi ha 512 (no basten); amb 10, 1024 (basten): **10 bits**.

!!! example "E4.4 ★ Compta en binari"
    Escriu els nombres del 0 al 15 amb 4 bits (de 0000 a 1111). Després, mira cada columna de dalt a baix: cada quantes files canvia el bit de la dreta? I el següent? I el de l'esquerra?

    ??? success "Solució"
        0000, 0001, 0010, 0011, 0100, 0101, 0110, 0111, 1000, 1001, 1010, 1011, 1100, 1101, 1110, 1111.

        El bit de la dreta canvia **a cada fila** (0, 1, 0, 1…); el segon, **cada 2 files**; el tercer, **cada 4**; i el de l'esquerra, **cada 8**. Aquest patró és el que fas servir per omplir les entrades d'una taula de veritat sense deixar-te cap combinació.

!!! example "E4.5 ★★ Hexadecimal"
    Passa aquests nombres hexadecimals a decimal i a binari: 1F₁₆ · A0₁₆ · FF₁₆ · 3C₁₆

    ??? success "Solució"
        Cada xifra hexadecimal són 4 bits, i la xifra de l'esquerra val 16 vegades la seva xifra.

        | Hex | Càlcul | Decimal | Binari |
        | --- | --- | --- | --- |
        | 1F | 1 · 16 + 15 | **31** | 0001 1111 |
        | A0 | 10 · 16 + 0 | **160** | 1010 0000 |
        | FF | 15 · 16 + 15 | **255** | 1111 1111 |
        | 3C | 3 · 16 + 12 | **60** | 0011 1100 |

!!! example "E4.6 ★★ De decimal a hexadecimal"
    Passa a hexadecimal: 75 · 255 · 160

    ??? success "Solució"
        Es divideix entre 16: el quocient és la primera xifra i el residu, la segona.

        - 75 = 4 · 16 + 11 → **4B₁₆**
        - 255 = 15 · 16 + 15 → **FF₁₆**
        - 160 = 10 · 16 + 0 → **A0₁₆**

!!! example "E4.7 ★★ Els colors d'una pàgina web"
    A les pàgines web, un color s'escriu com `#RRGGBB`: dues xifres hexadecimals per a la quantitat de vermell (R), dues per a la de verd (G) i dues per a la de blau (B), cada una de 0 a 255.

    1. Quines quantitats de vermell, verd i blau té el color `#00FF80`?
    2. I el color `#FFA500`?
    3. Escriu en hexadecimal el color amb vermell 255, verd 255 i blau 0. Quin color creus que és?

    ??? success "Solució"
        1. `00` = 0 de vermell, `FF` = 255 de verd, `80` = 128 de blau: un verd amb una mica de blau.
        2. `FF` = 255 de vermell, `A5` = 165 de verd, `00` = 0 de blau: és un taronja.
        3. **`#FFFF00`**: vermell i verd al màxim, sense blau. En llum (síntesi additiva), vermell + verd = **groc**.

!!! example "E4.8 ★★ El sensor de 8 bits"
    Un sensor de llum envia la mesura com un nombre de 8 bits, on 00000000 vol dir fosc total i 11111111, llum màxima. Arriba la lectura **10110100**.

    1. Quin és el valor en decimal?
    2. Quin percentatge del màxim representa (arrodoneix a les dècimes)?

    ??? success "Solució"
        1. 128 + 32 + 16 + 4 = **180**.
        2. El màxim és 255: 180 / 255 · 100 ≈ **70,6 %**.

!!! example "E4.9 ★★★ Sumar en binari"
    Per sumar en binari es fa com en decimal, però **1 + 1 = 10₂** (escrius 0 i te'n duus 1) i **1 + 1 + 1 = 11₂** (escrius 1 i te'n duus 1). Fes aquestes sumes i comprova-les passant-les a decimal:

    1. 1011₂ + 0110₂
    2. 0101₂ + 0011₂
    3. 1111₂ + 1₂

    ??? success "Solució"
        1. 1011₂ + 0110₂ = **10001₂**. En decimal: 11 + 6 = 17. ✔
        2. 0101₂ + 0011₂ = **1000₂**. En decimal: 5 + 3 = 8. ✔
        3. 1111₂ + 1₂ = **10000₂**. En decimal: 15 + 1 = 16. ✔

        Fixa't en el tercer cas: el resultat té **5 bits**. Si el circuit només en té 4, el resultat «no hi cap» i es perd l'1 de l'esquerra: és un **desbordament** (*overflow*).

!!! example "E4.10 ★★★ Les imatges de la micro:bit"
    La pantalla de la micro:bit té 5 × 5 LED. Si cada LED només pot estar encès o apagat:

    1. Quants de bits calen per guardar una imatge?
    2. Quantes imatges diferents es poden fer?
    3. Quants de bytes ocupa la imatge? (Arrodoneix cap amunt.)

    ??? success "Solució"
        1. Un bit per LED: **25 bits**.
        2. 2²⁵ = **33 554 432** imatges diferents.
        3. 25 / 8 = 3,125 → calen **4 bytes** (amb 3 bytes només hi caben 24 bits).

## E4.2. Portes lògiques i taules de veritat

!!! example "E4.11 ★ Quina porta és?"
    Cada columna és la sortida d'una porta de dues entrades, amb les entrades en l'ordre habitual (00, 01, 10, 11). Digues quina porta és.

    | A | B | S₁ | S₂ | S₃ | S₄ |
    | --- | --- | --- | --- | --- | --- |
    | 0 | 0 | 0 | 1 | 0 | 1 |
    | 0 | 1 | 1 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 0 | 1 | 1 |
    | 1 | 1 | 1 | 0 | 0 | 0 |

    ??? success "Solució"
        - S₁: val 1 si almanco una entrada val 1 → **OR**.
        - S₂: val 1 només si totes dues valen 0 → **NOR**.
        - S₃: val 1 si les entrades són diferents → **XOR**.
        - S₄: val 0 només si totes dues valen 1 → **NAND**.

!!! example "E4.12 ★ Calcula la sortida"
    Si A = 1 i B = 0, quina és la sortida de cada porta? AND · OR · NAND · NOR · XOR · NOT A

    ??? success "Solució"
        AND = **0** · OR = **1** · NAND = **1** · NOR = **0** · XOR = **1** (són diferents) · NOT A = **0**.

!!! example "E4.13 ★ Portes a la vida real"
    Quina porta (o combinació) descriu cada situació?

    1. La rentadora només comença si la porta està tancada **i** s'ha premut el botó d'inici.
    2. El timbre de casa sona si es prem el polsador del carrer **o** el de l'escala.
    3. El llum de la nevera s'encén quan la porta **no** està tancada.
    4. L'avís del cinturó del cotxe sona si el motor està engegat (M) i el cinturó **no** està cordat (C).

    ??? success "Solució"
        1. **AND** (dos interruptors en sèrie).
        2. **OR** (dos interruptors en paral·lel).
        3. **NOT**: S = T̄, on T = 1 vol dir «porta tancada».
        4. Una **NOT** per a C i una **AND**: S = M · C̄.

!!! example "E4.14 ★ Files de la taula"
    Quantes files té la taula de veritat d'un circuit amb 2 entrades? I amb 3? I amb 4? I amb 6? Escriu la regla general.

    ??? success "Solució"
        2 entrades → 4 files; 3 → 8; 4 → 16; 6 → 64. Regla: amb **n entrades** hi ha **2ⁿ files**, el mateix que el nombre de combinacions de n bits.

!!! example "E4.15 ★★ Taula de veritat a partir de l'expressió (I)"
    Fes la taula de veritat de **S = Ā · B + C**. Afegeix columnes intermèdies per a Ā i Ā · B.

    ??? success "Solució"
        | A | B | C | Ā | Ā · B | S |
        | --- | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 1 | 0 | 0 |
        | 0 | 0 | 1 | 1 | 0 | 1 |
        | 0 | 1 | 0 | 1 | 1 | 1 |
        | 0 | 1 | 1 | 1 | 1 | 1 |
        | 1 | 0 | 0 | 0 | 0 | 0 |
        | 1 | 0 | 1 | 0 | 0 | 1 |
        | 1 | 1 | 0 | 0 | 0 | 0 |
        | 1 | 1 | 1 | 0 | 0 | 1 |

!!! example "E4.16 ★★ Taula de veritat a partir de l'expressió (II)"
    Fes la taula de veritat de **S = (A + B) · C̄**.

    ??? success "Solució"
        | A | B | C | A + B | C̄ | S |
        | --- | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 | 1 | 0 |
        | 0 | 0 | 1 | 0 | 0 | 0 |
        | 0 | 1 | 0 | 1 | 1 | 1 |
        | 0 | 1 | 1 | 1 | 0 | 0 |
        | 1 | 0 | 0 | 1 | 1 | 1 |
        | 1 | 0 | 1 | 1 | 0 | 0 |
        | 1 | 1 | 0 | 1 | 1 | 1 |
        | 1 | 1 | 1 | 1 | 0 | 0 |

        S val 1 quan **alguna** de A o B val 1 **i** C val 0.

!!! example "E4.17 ★★ Del circuit a l'expressió (I)"
    Escriu l'expressió i la taula de veritat d'aquest circuit.

    <figure markdown="span">
      ![Circuit amb una porta NAND que rep A i B; la seva sortida i l'entrada C van a una porta OR que dona S](img/u4-ex-circuit-1.svg){ width="360" }
      <figcaption>Circuit de l'exercici E4.17. Esquema propi.</figcaption>
    </figure>

    ??? success "Solució"
        La NAND dona (A · B)‾ i la OR hi suma C: **S = (A · B)‾ + C**.

        | A | B | C | (A · B)‾ | S |
        | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 1 | 1 |
        | 0 | 0 | 1 | 1 | 1 |
        | 0 | 1 | 0 | 1 | 1 |
        | 0 | 1 | 1 | 1 | 1 |
        | 1 | 0 | 0 | 1 | 1 |
        | 1 | 0 | 1 | 1 | 1 |
        | 1 | 1 | 0 | 0 | 0 |
        | 1 | 1 | 1 | 0 | 1 |

        Només hi ha un 0: quan A i B valen 1 i C val 0.

!!! example "E4.18 ★★ Del circuit a l'expressió (II)"
    Escriu l'expressió i la taula de veritat d'aquest circuit.

    <figure markdown="span">
      ![Circuit amb una porta XOR que rep A i B i una porta NOT que rep C; les dues sortides van a una porta AND que dona S](img/u4-ex-circuit-2.svg){ width="360" }
      <figcaption>Circuit de l'exercici E4.18. Esquema propi.</figcaption>
    </figure>

    ??? success "Solució"
        **S = (A ⊕ B) · C̄**

        | A | B | C | A ⊕ B | C̄ | S |
        | --- | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 | 1 | 0 |
        | 0 | 0 | 1 | 0 | 0 | 0 |
        | 0 | 1 | 0 | 1 | 1 | 1 |
        | 0 | 1 | 1 | 1 | 0 | 0 |
        | 1 | 0 | 0 | 1 | 1 | 1 |
        | 1 | 0 | 1 | 1 | 0 | 0 |
        | 1 | 1 | 0 | 0 | 1 | 0 |
        | 1 | 1 | 1 | 0 | 0 | 0 |

!!! example "E4.19 ★★ Del circuit a l'expressió (III)"
    Escriu l'expressió d'aquest circuit, fes-ne la taula de veritat i simplifica-la amb un mapa de Karnaugh. Quantes portes estalvies?

    <figure markdown="span">
      ![Circuit amb una OR de A i B i una NOT de C que entren en una AND; una segona AND rep A i C; les sortides de les dues AND van a una OR final que dona S](img/u4-ex-circuit-3.svg){ width="420" }
      <figcaption>Circuit de l'exercici E4.19. Esquema propi.</figcaption>
    </figure>

    ??? success "Solució"
        **S = (A + B) · C̄ + A · C**

        | A | B | C | S |
        | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 |
        | 0 | 0 | 1 | 0 |
        | 0 | 1 | 0 | 1 |
        | 0 | 1 | 1 | 0 |
        | 1 | 0 | 0 | 1 |
        | 1 | 0 | 1 | 1 |
        | 1 | 1 | 0 | 1 |
        | 1 | 1 | 1 | 1 |

        | C \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **0** | 0 | 1 | 1 | 1 |
        | **1** | 0 | 0 | 1 | 1 |

        - Columnes AB = 11 i 10 (A = 1), grup de 4 → **A**.
        - Columnes 01 i 11 amb C = 0, grup de 2 → **B · C̄**.

        **S = A + B · C̄**: una NOT, una AND i una OR (3 portes) en lloc de 5.

!!! example "E4.20 ★★★ La NAND ho fa tot"
    Les portes NAND són **universals**. Comprova-ho amb taules de veritat:

    1. Una NAND amb les dues entrades unides (totes dues reben A) es comporta com una NOT.
    2. Una NAND seguida d'una altra NAND amb les entrades unides es comporta com una AND.
    3. Si negues A i B amb dues NAND (com a l'apartat 1) i les dues sortides entren en una tercera NAND, obtens una OR.

    ??? success "Solució"
        1. (A · A)‾ = Ā: si A = 0, dona 1; si A = 1, dona 0. És una **NOT**.
        2. La primera NAND dona (A · B)‾ i la segona la nega: ((A · B)‾)‾ = A · B. Sortides per a 00, 01, 10, 11: **0, 0, 0, 1** → **AND**.
        3. La tercera NAND fa (Ā · B̄)‾, que per De Morgan és A + B. Sortides: **0, 1, 1, 1** → **OR**.

        Per això els fabricants poden fer qualsevol circuit amb un sol tipus de xip, com el 74HC00 (quatre NAND).

!!! example "E4.21 ★★★ La XOR amb portes bàsiques"
    La XOR es pot escriure com **S = Ā · B + A · B̄**. Dibuixa el circuit només amb portes NOT, AND i OR. Quantes portes necessites? Comprova amb la taula de veritat que dona el mateix que la XOR.

    ??? success "Solució"
        Calen **5 portes**: dues NOT (per a Ā i B̄), dues AND (Ā · B i A · B̄) i una OR.

        | A | B | Ā · B | A · B̄ | S |
        | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 | 0 |
        | 0 | 1 | 1 | 0 | 1 |
        | 1 | 0 | 0 | 1 | 1 |
        | 1 | 1 | 0 | 0 | 0 |

        La columna S és 0, 1, 1, 0: la mateixa que la XOR. Per això surt a compte tenir la XOR com a porta pròpia.

## E4.3. Àlgebra de Boole

!!! example "E4.22 ★ Aplica una propietat"
    Simplifica cada expressió i digues quina propietat has fet servir:

    A · 1 &nbsp;·&nbsp; A + 1 &nbsp;·&nbsp; A · 0 &nbsp;·&nbsp; A + Ā &nbsp;·&nbsp; A · Ā &nbsp;·&nbsp; A + A &nbsp;·&nbsp; (Ā)‾

    ??? success "Solució"
        | Expressió | Resultat | Propietat |
        | --- | --- | --- |
        | A · 1 | **A** | Element neutre |
        | A + 1 | **1** | Element absorbent |
        | A · 0 | **0** | Element absorbent |
        | A + Ā | **1** | Complementació |
        | A · Ā | **0** | Complementació |
        | A + A | **A** | Idempotència |
        | (Ā)‾ | **A** | Doble negació |

!!! example "E4.23 ★ Quina propietat s'ha fet servir?"
    1. A · B + A · C = A · (B + C)
    2. A + A · B = A
    3. (A · B)‾ = Ā + B̄
    4. B · A = A · B

    ??? success "Solució"
        1. **Distributiva** (treure factor comú).
        2. **Absorció**.
        3. **Teorema de De Morgan**.
        4. **Commutativa**.

!!! example "E4.24 ★★ Simplifica"
    1. S = A · B · C + A · B · C̄
    2. S = Ā · B̄ + Ā · B
    3. S = A · (Ā + B)
    4. S = (A + B) · (A + B̄)
    5. S = A · B + A · B̄ + Ā · B

    ??? success "Solució"
        1. A · B · (C + C̄) = A · B · 1 = **A · B**.
        2. Ā · (B̄ + B) = Ā · 1 = **Ā**.
        3. A · Ā + A · B = 0 + A · B = **A · B**.
        4. Per la distributiva al revés, A + B · B̄ = A + 0 = **A**.
        5. Els dos primers termes donen A (com a l'exercici 4.3 de la unitat): A + Ā · B. I A + Ā · B = **A + B** (vegeu l'E4.26). Ho pots comprovar amb un mapa de Karnaugh: hi ha 1 a 01, 10 i 11.

!!! example "E4.25 ★★ De Morgan"
    Aplica els teoremes de De Morgan fins que cap negació no tapi més d'una variable:

    1. (A + B + C)‾
    2. (A · B̄)‾
    3. (Ā + B̄)‾

    ??? success "Solució"
        1. **Ā · B̄ · C̄** (el teorema també val per a tres variables).
        2. Ā + (B̄)‾ = **Ā + B**.
        3. (Ā)‾ · (B̄)‾ = **A · B**.

!!! example "E4.26 ★★ Comprova-ho amb una taula"
    Demostra amb una taula de veritat que **A + Ā · B = A + B**.

    ??? success "Solució"
        | A | B | Ā · B | A + Ā · B | A + B |
        | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 | 0 |
        | 0 | 1 | 1 | 1 | 1 |
        | 1 | 0 | 0 | 1 | 1 |
        | 1 | 1 | 0 | 1 | 1 |

        Les dues darreres columnes són iguals en totes les files: les expressions són **equivalents**. Una taula de veritat és la manera més segura de comprovar una simplificació.

!!! example "E4.27 ★★★ Suma de productes i simplificació"
    Una funció val 1 només en les combinacions ABC = 100, 101 i 111.

    1. Escriu-la com a suma de productes.
    2. Simplifica-la amb àlgebra de Boole.

    ??? success "Solució"
        1. **S = A · B̄ · C̄ + A · B̄ · C + A · B · C**
        2. Els dos primers termes: A · B̄ · (C̄ + C) = A · B̄. Queda S = A · B̄ + A · B · C = A · (B̄ + B · C). Com que B̄ + B · C = B̄ + C (és la mateixa regla de l'E4.26), **S = A · B̄ + A · C** = A · (B̄ + C).

!!! example "E4.28 ★★★ Troba l'error"
    Un alumne ha escrit: «A + B · C = (A + B) · C». Té raó? Si no en té, troba una combinació de A, B i C que ho demostri i escriu la igualtat correcta.

    ??? success "Solució"
        **No en té.** Amb A = 1, B = 0, C = 0: A + B · C = 1 + 0 = **1**, però (A + B) · C = 1 · 0 = **0**. (També falla amb A = 1, B = 1, C = 0.)

        La igualtat correcta és la propietat distributiva de la suma: **A + B · C = (A + B) · (A + C)**. És la que més costa, perquè en l'àlgebra dels nombres no existeix.

## E4.4. Mapes de Karnaugh

En tots els mapes, les columnes segueixen l'ordre **00, 01, 11, 10**: entre dues caselles veïnes només canvia una variable.

!!! example "E4.29 ★ L'ordre de les columnes"
    1. Per què les columnes d'un mapa de Karnaugh s'ordenen 00, 01, 11, 10 i no 00, 01, 10, 11?
    2. En un mapa de tres variables, quines caselles són veïnes de la casella ABC = 000?

    ??? success "Solució"
        1. Perquè entre dues columnes veïnes només ha de canviar **una** variable. De 01 a 10 en canviarien dues, i llavors els grups no permetrien eliminar cap variable.
        2. La 001 (mateixa columna, canvia C), la 010 (columna del costat, canvia B) i la **100** (la darrera columna, perquè el mapa és circular: canvia A).

!!! example "E4.30 ★ Mapa de dues variables"
    Una funció val 1 a les combinacions AB = 01 i 11. Fes el mapa i simplifica-la.

    ??? success "Solució"
        | B \ A | 0 | 1 |
        | --- | --- | --- |
        | **0** | 0 | 0 |
        | **1** | 1 | 1 |

        Els dos 1 formen un grup on A canvia i B val sempre 1: **S = B**. La variable A no influeix.

!!! example "E4.31 ★★ Tres variables (I)"
    Simplifica la funció que val 1 a ABC = 000, 001, 010 i 011.

    ??? success "Solució"
        | C \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **0** | 1 | 1 | 0 | 0 |
        | **1** | 1 | 1 | 0 | 0 |

        Un grup de 4 amb A = 0 sempre: **S = Ā**.

!!! example "E4.32 ★★ Tres variables (II): el mapa és circular"
    Simplifica la funció que val 1 a ABC = 000, 001, 100 i 101.

    ??? success "Solució"
        | C \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **0** | 1 | 0 | 0 | 1 |
        | **1** | 1 | 0 | 0 | 1 |

        Les columnes 00 i 10 són veïnes (el mapa es tanca com un cilindre). Al grup de 4, A i C canvien i B val sempre 0: **S = B̄**.

!!! example "E4.33 ★★ Tres variables (III)"
    Simplifica la funció que val 1 a ABC = 000, 010, 100 i 110.

    ??? success "Solució"
        | C \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **0** | 1 | 1 | 1 | 1 |
        | **1** | 0 | 0 | 0 | 0 |

        Tota la fila C = 0: **S = C̄**.

!!! example "E4.34 ★★ Tres variables (IV)"
    Simplifica la funció que val 1 a ABC = 001, 010, 011, 110 i 111.

    ??? success "Solució"
        | C \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **0** | 0 | 1 | 1 | 0 |
        | **1** | 1 | 1 | 1 | 0 |

        - Columnes 01 i 11, grup de 4 → **B**.
        - La casella 001 s'agrupa amb la 011 (columnes 00 i 01, C = 1) → **Ā · C**.

        **S = B + Ā · C**

!!! example "E4.35 ★★★ Quatre variables (I): els cantons"
    En un mapa de quatre variables, les files són CD i les columnes AB, totes dues en l'ordre 00, 01, 11, 10. Simplifica la funció que val 1 a ABCD = 0000, 0010, 1000 i 1010.

    ??? success "Solució"
        | CD \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **00** | 1 | 0 | 0 | 1 |
        | **01** | 0 | 0 | 0 | 0 |
        | **11** | 0 | 0 | 0 | 0 |
        | **10** | 1 | 0 | 0 | 1 |

        Els quatre cantons són veïns entre ells (el mapa és circular en les dues direccions). Al grup, A i C canvien; B i D valen sempre 0: **S = B̄ · D̄**.

!!! example "E4.36 ★★★ Quatre variables (II)"
    Simplifica la funció que val 1 a ABCD = 0001, 0011, 0101, 0111, 1101 i 1111.

    ??? success "Solució"
        | CD \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **00** | 0 | 0 | 0 | 0 |
        | **01** | 1 | 1 | 1 | 0 |
        | **11** | 1 | 1 | 1 | 0 |
        | **10** | 0 | 0 | 0 | 0 |

        - Columnes 00 i 01, files 01 i 11 (grup de 4): A = 0 i D = 1 → **Ā · D**.
        - Columnes 01 i 11, files 01 i 11 (grup de 4): B = 1 i D = 1 → **B · D**.

        **S = Ā · D + B · D** = D · (Ā + B).

!!! example "E4.37 ★★★ Quatre variables (III)"
    Simplifica la funció que val 1 a ABCD = 0000, 0100, 0101, 0110, 0111, 1000, 1100, 1101, 1110 i 1111.

    ??? success "Solució"
        | CD \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **00** | 1 | 1 | 1 | 1 |
        | **01** | 0 | 1 | 1 | 0 |
        | **11** | 0 | 1 | 1 | 0 |
        | **10** | 0 | 1 | 1 | 0 |

        - Columnes 01 i 11 senceres (grup de 8) → **B**.
        - Fila 00 sencera (grup de 4) → **C̄ · D̄**.

        **S = B + C̄ · D̄**. Sense simplificar eren 10 productes de 4 variables!

## E4.5. De l'enunciat al circuit

Segueix els cinc passos de l'apartat 4.5 de la unitat: entrades i sortides, taula de veritat, funció, simplificació i circuit.

!!! example "E4.38 ★★ El dipòsit d'aigua"
    Un dipòsit té dos sensors de nivell: un a baix (B) i un a dalt (A). Cada sensor val 1 si està cobert d'aigua. La bomba (P) ha d'omplir el dipòsit quan el sensor de baix **no** està cobert. A més, si el sensor de dalt està cobert però el de baix no (cosa impossible si funcionen bé), s'ha d'encendre un llum d'avaria (E).

    ??? success "Solució"
        | A | B | P | E |
        | --- | --- | --- | --- |
        | 0 | 0 | 1 | 0 |
        | 0 | 1 | 0 | 0 |
        | 1 | 0 | 1 | 1 |
        | 1 | 1 | 0 | 0 |

        **P = B̄** (una NOT) i **E = A · B̄** (la mateixa NOT i una AND). En la pràctica, en cas d'avaria seria més prudent aturar la bomba; pots provar de redissenyar P perquè no s'engegui quan E = 1: P = Ā · B̄.

!!! example "E4.39 ★★ La porta del garatge"
    La porta d'un garatge s'obre (S = 1) si es prem el comandament (C) **o** el polsador interior (P), però **mai** si la cèl·lula fotoelèctrica detecta un obstacle (O = 1).

    ??? success "Solució"
        | C | P | O | S |
        | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 |
        | 0 | 0 | 1 | 0 |
        | 0 | 1 | 0 | 1 |
        | 0 | 1 | 1 | 0 |
        | 1 | 0 | 0 | 1 |
        | 1 | 0 | 1 | 0 |
        | 1 | 1 | 0 | 1 |
        | 1 | 1 | 1 | 0 |

        **S = (C + P) · Ō**: una OR, una NOT i una AND.

!!! example "E4.40 ★★★ El comparador d'1 bit"
    Dissenya un circuit que compari dos bits A i B i tengui tres sortides: **M** (A és major que B), **I** (són iguals) i **N** (A és menor que B).

    ??? success "Solució"
        | A | B | M | I | N |
        | --- | --- | --- | --- | --- |
        | 0 | 0 | 0 | 1 | 0 |
        | 0 | 1 | 0 | 0 | 1 |
        | 1 | 0 | 1 | 0 | 0 |
        | 1 | 1 | 0 | 1 | 0 |

        - **M = A · B̄**
        - **N = Ā · B**
        - **I = (A ⊕ B)‾**: és una XNOR (XOR negada). També es pot fer com I = (M + N)‾, amb una NOR de les altres dues sortides.

!!! example "E4.41 ★★★ El semisumador"
    Un **semisumador** suma dos bits A i B i dona dos resultats: el bit de la suma (S) i el bit que «te'n duus» (R, de *ròssec*). Recorda que 1 + 1 = 10₂. Fes la taula de veritat i troba les dues funcions.

    ??? success "Solució"
        | A | B | R | S |
        | --- | --- | --- | --- |
        | 0 | 0 | 0 | 0 |
        | 0 | 1 | 0 | 1 |
        | 1 | 0 | 0 | 1 |
        | 1 | 1 | 1 | 0 |

        **S = A ⊕ B** (una XOR) i **R = A · B** (una AND). Encadenant sumadors com aquest, el processador d'un ordinador fa sumes de 8, 32 o 64 bits.

!!! example "E4.42 ★★★ El detector de nombres primers"
    Un circuit rep un nombre de 0 a 7 en binari (A és el bit de més pes, després B i C). La sortida S ha de valer 1 si el nombre és **primer** (2, 3, 5 o 7). Fes la taula, el mapa de Karnaugh i el circuit.

    ??? success "Solució"
        Els primers 2, 3, 5 i 7 són 010, 011, 101 i 111.

        | C \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **0** | 0 | 1 | 0 | 0 |
        | **1** | 0 | 1 | 1 | 1 |

        - Columna 01 (grup de 2): A = 0 i B = 1 → **Ā · B**.
        - Columnes 11 i 10 amb C = 1 (grup de 2): A = 1 i C = 1 → **A · C**.

        **S = Ā · B + A · C**

!!! example "E4.43 ★★★ La premsa segura"
    Una premsa del taller només baixa (S = 1) si la reixa de protecció està tancada (P = 1) i, a més, l'operari prem **amb les dues mans** els polsadors A i B (així no les pot tenir davall la premsa). El personal de manteniment té una clau (M) que permet fer-la baixar sense els polsadors, però **també** amb la reixa tancada. Fes la taula de veritat (16 files), simplifica la funció i dibuixa el circuit.

    ??? success "Solució"
        S val 1 a les combinacions ABPM = 0011, 0111, 1011, 1110 i 1111.

        | PM \ AB | 00 | 01 | 11 | 10 |
        | --- | --- | --- | --- | --- |
        | **00** | 0 | 0 | 0 | 0 |
        | **01** | 0 | 0 | 0 | 0 |
        | **11** | 1 | 1 | 1 | 1 |
        | **10** | 0 | 0 | 1 | 0 |

        - Fila PM = 11 sencera (grup de 4) → **P · M**.
        - Columna AB = 11, files 11 i 10 (grup de 2) → **A · B · P**.

        **S = P · M + A · B · P = P · (A · B + M)**: una AND per a A i B, una OR amb M i una AND final amb P. Fixa't que P apareix com a condició obligatòria per a tots els casos: és la manera de fer que la seguretat **no es pugui saltar**.

## E4.6. Pràctica: de l'enunciat al simulador

**Objectiu**: comprovar en un simulador que els circuits que has dissenyat a mà funcionen.

**Material**: un simulador de circuits digitals. Recomanam **CircuitVerse** (circuitverse.org), que funciona al navegador sense instal·lar res; també serveix **Logisim Evolution** si el teniu instal·lat a l'aula.

**Durada**: 2 sessions.

### Passos

1. **Muntatge guiat: la votació.** Munta el circuit de l'exercici 4.5 de la unitat (tres jutges, S = A · B + B · C + A · C) amb tres entrades, tres portes AND, una porta OR de tres entrades i una sortida (un LED o un indicador).
2. **Comprova la taula.** Canvia les entrades una a una seguint l'ordre 000, 001, 010… 111 i apunta la sortida. Compara-la amb la taula de la solució. Si no coincideix, revisa les connexions abans de canviar res més.
3. **Tria tres circuits del banc**, un de cada nivell:
    - ★★: E4.16, E4.18 o E4.39.
    - ★★★ de 3 variables: E4.19 (munta l'original i el simplificat), E4.34 o E4.42.
    - ★★★ amb més d'una sortida o de 4 variables: E4.40, E4.41 o E4.43.
4. Per a cada circuit, **munta'l i comprova la taula de veritat completa**. Al circuit de l'E4.19, comprova que l'original i el simplificat donen la mateixa sortida per a les 8 combinacions.
5. **Ampliació**: CircuitVerse i Logisim Evolution tenen una eina d'anàlisi combinacional que genera la taula de veritat i l'expressió d'un circuit. Si la trobes a la teva versió, fes-la servir per comprovar les teves simplificacions (però fes primer el càlcul a mà: a l'examen no tindràs el simulador).

!!! tip "Opció al taller"
    Si hi ha xips de la família 74HC, podeu muntar el semisumador (E4.41) en una placa de proves amb un 74HC86 (XOR) i un 74HC08 (AND), dos polsadors amb resistència i dos LED amb resistència. Consultau el *datasheet* de cada xip per saber quines potes corresponen a cada porta.

### Què s'ha de lliurar

Un document amb, per a cada circuit: l'enunciat, la taula de veritat feta a mà, l'expressió simplificada, una captura del circuit al simulador i la taula comprovada al simulador.

| Criteri | 2 punts | 1 punt | 0 punts |
| --- | --- | --- | --- |
| Circuit de la votació | Funciona en les 8 combinacions | Falla en alguna combinació | No s'ha muntat |
| Circuit ★★ | Taula, expressió i circuit correctes | Un error | Diversos errors o no s'ha fet |
| Circuit ★★★ (3 variables) | Taula, simplificació i circuit correctes | Un error | Diversos errors o no s'ha fet |
| Circuit ★★★ (més sortides o 4 variables) | Taula, simplificació i circuit correctes | Un error | Diversos errors o no s'ha fet |
| Presentació | Captures clares i taules comprovades per a tots els circuits | Falta alguna captura o taula | Desordenat o incomplet |

---

!!! quote "Fonts i llicència"
    Banc d'exercicis elaborat per a aquesta web (enunciats i solucions propis), com a complement de la [unitat 4](u4-electronica-digital.md). Totes les conversions, taules de veritat i simplificacions s'han comprovat amb un programa en Python (biblioteca [SymPy](https://www.sympy.org/)) abans de publicar-les. Esquemes de circuits elaborats amb [Schemdraw](https://schemdraw.readthedocs.io/). Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
