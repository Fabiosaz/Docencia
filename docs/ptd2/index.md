# Programació i Tractament de Dades II · 2n Batxillerat

Al primer trimestre fem el salt de Python a **Java**, un llenguatge compilat i amb tipus estàtics, i hi aprenem la programació orientada a objectes. A partir del segon trimestre ens endinsam en el tractament de dades: dissenyam bases de dades, les consultam amb SQL i hi accedim des dels programes.

<figure markdown="span" class="capcalera-materia">
  ![Una classe amb atributs i mètodes, una base de dades en forma de cilindre i una taula amb files i columnes](../img/materies/ptd2.svg){ width="720" }
  <figcaption>Objectes, bases de dades i taules: programar i tractar dades.</figcaption>
</figure>

## Els cursos en vídeo

Les unitats segueixen dos cursos en vídeo de Brais Moure (MoureDev). Cada unitat indica, al principi, quines lliçons li corresponen i hi enllaça al minut exacte.

| Curs | Unitats |
| --- | --- |
| [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI), d'unes nou hores | 1 a 4 |
| [«Hello SQL»](https://youtu.be/OuJerKzV5T0) | 5, 6 i 8 |

<div class="video">
<iframe src="https://www.youtube-nocookie.com/embed/JOAqpdM36wI" title="Curs de Java i POO de MoureDev" loading="lazy" allowfullscreen></iframe>
</div>

| Unitat | Lliçons del curs de Java |
| --- | --- |
| 1. De Python a Java, part I | 1 a 34 |
| 1. De Python a Java, part II | 35 a 50 |
| 2. Funcions, recursivitat i llibreries | 51 a 55 |
| 3. Programació orientada a objectes I | 56 a 60 |
| 4. Programació orientada a objectes II | 61 a 73 |

Les lliçons 74 i 75 («Extras») es fan servir on cal: la lectura de teclat amb `Scanner` a la unitat 1 i les variables `static` i les constants a la unitat 3.

## Unitats

<div class="grid cards unitats" markdown>

-   :material-language-java: Unitat 1

    [De Python a Java](u1-java-primers-passos.md)

    Primers passos, variables, operadors i cadenes; a la [part II](u1-java-control.md), condicionals, col·leccions i bucles.

-   :material-function-variant: Unitat 2

    [Funcions, recursivitat i llibreries](u2-funcions-recursivitat.md)

    Mètodes, sobrecàrrega, llibreries de Java, recursivitat i estratègies de resolució de problemes.

-   :material-cube-outline: Unitat 3

    [Programació orientada a objectes I](u3-poo-classes.md)

    Classes, objectes, encapsulació, membres `static` i diagrames de classes UML. Amb un [banc de 32 exercicis més](u3-exercicis.md).

-   :material-cube-scan: Unitat 4

    [Programació orientada a objectes II](u4-poo-herencia.md)

    Herència, polimorfisme, abstracció i composició; a la [part II](u4-poo-excepcions.md), excepcions i depuració, amb un [banc de 30 exercicis més](u4-exercicis.md).

-   :material-relation-many-to-many: Unitat 5

    [Model entitat-relació i normalització](u5-model-er.md)

    Model relacional, claus, diagrames E-R, integritat i formes normals.

-   :material-database-search-outline: Unitat 6

    [SQL](u6-sql-consultes.md)

    Consultar i modificar dades, crear taules i combinar-les amb `JOIN`. En dues parts, amb el curs «Hello SQL» de MoureDev, i un [banc de 57 exercicis més](u6-exercicis.md).

-   :material-database-cog-outline: Projecte · 2n trimestre

    [Una base de dades per a un cas real](projecte-2t-base-de-dades.md)

    De l'anàlisi a les consultes: diagrama E-R, script SQL, dades de prova i 15 consultes, amb un exemple resolt i 18 exercicis de preparació.

-   :material-file-delimited-outline: Unitat 7

    [Fitxers i formats de dades](u7-fitxers-formats.md)

    Tornam a Python: llegir i escriure fitxers de text, CSV i JSON, convertir formats i netejar dades. Amb 24 exercicis i un [banc de 39 més](u7-exercicis.md).

-   :material-database-arrow-right-outline: Unitat 8

    [SQL avançat i accés des de Python](u8-sql-avancat.md)

    Vistes, procediments, *triggers*, índexs i transaccions; consultes segures des de Python amb MySQL i SQLite, i exportació a CSV i JSON. Amb un [banc de 50 exercicis més](u8-exercicis.md).

-   :material-language-html5: Unitat 9

    [HTML i CSS per publicar dades](u9-html-css.md)

    Versió condensada d'HTML i CSS i, sobretot, com generar pàgines web amb Python a partir d'una base de dades. Amb 30 exercicis.

-   :material-web: Projecte · 3r trimestre

    [De la base de dades a la web](projecte-3t-informe-web.md)

    Un programa en Python que llegeix la base de dades del 2n trimestre i en genera un petit lloc web, amb un exemple resolt i 9 exercicis de preparació.

-   :material-code-json: Ampliació opcional

    [Bases de dades no relacionals: JSON i MongoDB](../materials/bd/nosql.md)

    Per a qui acaba abans o vol anar més enfora després de les unitats 7 i 8: models NoSQL, documents i consultes a MongoDB. Amb un repte i 26 exercicis de repàs.

</div>

## Aplicacions per practicar

Aplicacions interactives relacionades amb aquestes unitats. S'obren al navegador, també al mòbil, i no guarden cap dada. [Totes les aplicacions :octicons-arrow-right-24:](../aplicacions/index.md)

<div class="grid cards unitats" markdown>

-   :material-database-search-outline: Unitat 6 · App

    [Visualitzador de JOIN](../aplicacions/visualitzador-join.md)

    Segueix fila a fila un `JOIN`, un `LEFT JOIN` o un `RIGHT JOIN` amb les taules de la base de dades `institut`.

</div>

---

!!! quote "Fonts"
    Els cursos en vídeo són de Brais Moure (MoureDev): [«Curso de Java y POO desde cero»](https://youtu.be/JOAqpdM36wI), amb el repositori [mouredev/hello-java](https://github.com/mouredev/hello-java), i [«Hello SQL»](https://youtu.be/OuJerKzV5T0), amb el repositori [mouredev/hello-sql](https://github.com/mouredev/hello-sql), tots dos repositoris amb [llicència Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Cada unitat detalla les seves fonts al final.
