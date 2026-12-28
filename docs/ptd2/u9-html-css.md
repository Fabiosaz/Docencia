# Unitat 9. HTML i CSS per publicar dades

A les unitats 7 i 8 has tret dades d'una base de dades i les has desades en CSV i JSON. Són formats per a programes. Si les ha de llegir una persona, el format més còmode és una **pàgina web**: s'obre a qualsevol navegador, en qualsevol dispositiu, i no cal instal·lar res. En aquesta unitat aprendràs el mínim imprescindible d'**HTML** (l'estructura) i de **CSS** (l'aspecte) per fer pàgines correctes i accessibles i, sobretot, per **generar-les amb Python** a partir de les dades. És just el que necessitaràs al [projecte del 3r trimestre](projecte-3t-informe-web.md).

| Fitxa de la unitat | |
| --- | --- |
| **Nivell** | PTD II |
| **Requisits previs** | Python: funcions, cadenes *f-string*, fitxers ([unitat 7](u7-fitxers-formats.md)) i consultes amb `sqlite3` ([unitat 8](u8-sql-avancat.md#87-sqlite-una-base-de-dades-dins-un-fitxer)) |
| **Entorn** | Visual Studio Code amb l'extensió **Live Server** (de Ritwick Dey) i un navegador |
| **Durada orientativa** | 3 sessions: 9.1-9.2 · 9.3 · 9.4-9.5 |
| **Per anar més enfora** | Aquesta és la **versió condensada**. Els mòduls complets d'[HTML](../materials/web/html.md) i de [CSS](../materials/web/css.md) expliquen amb més detall cada apartat, amb captures i més exercicis: cada apartat d'aquí hi enllaça |

!!! info "Com està organitzada"
    Cada apartat acaba amb exercicis graduats: ★ bàsic, ★★ mitjà, ★★★ repte. Els exercicis de Python fan servir els mateixos fitxers de les unitats anteriors: [`institut_sqlite.sql`](fitxers/institut_sqlite.sql) (per crear `institut.db`, com a l'[apartat 8.7.1](u8-sql-avancat.md#871-crear-la-base-de-dades)) i [`notes.csv`](fitxers/notes.csv). Totes les dades són inventades.

## 9.1. Una pàgina web és un fitxer de text

Un fitxer `.html` és text pla amb **etiquetes** que diuen al navegador què és cada part del contingut. HTML no és un llenguatge de programació (no té variables ni bucles): és un **llenguatge de marques**. Un **element** sol tenir etiqueta d'obertura, contingut i etiqueta de tancament; alguns, com `<img>` o `<meta>`, no en tenen de tancament.

```html
<p class="nota">Aquest és un paràgraf amb un <strong>mot important</strong>.</p>
<!-- ^ etiqueta  ^ atribut="valor"                          etiqueta de tancament ^ -->
```

Tota pàgina té la mateixa estructura bàsica. A VS Code, en un fitxer `.html` buit, escriu `!` i prem ++tab++ per obtenir-la:

```html
<!DOCTYPE html>
<html lang="ca">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes del grup 1BA</title>
  <link rel="stylesheet" href="estil.css">
</head>
<body>
  <h1>Notes del grup 1BA</h1>
  <p>Informe generat a partir de la base de dades.</p>
</body>
</html>
```

| Línia | Per a què serveix |
| --- | --- |
| `<!DOCTYPE html>` | Diu al navegador que és HTML actual (HTML5) |
| `<html lang="ca">` | Element arrel. `lang` indica l'idioma: el lector de pantalla el llegirà amb pronúncia catalana |
| `<head>` | Informació **sobre** la pàgina, que no es veu dins la finestra |
| `<meta charset="utf-8">` | Codificació dels caràcters: sense això, «Sóller» pot sortir com «SÃ³ller» (ja ho vares veure a la [unitat 7](u7-fitxers-formats.md)) |
| `<meta name="viewport" …>` | Fa que al mòbil la pàgina no es vegi com una pàgina d'ordinador en miniatura |
| `<title>` | Text de la pestanya i del resultat als cercadors |
| `<link rel="stylesheet">` | Enllaça el full d'estil CSS (apartat 9.3) |
| `<body>` | El contingut que es veu |

Els elements van **niats** uns dins altres, i formen un arbre: `html` conté `head` i `body`, `body` conté `h1` i `p`… La regla d'or és que **es tanquen en ordre invers al que s'han obert**: `<p><strong>…</strong></p>`, mai `<p><strong>…</p></strong>`.

> **Més detall:** [mòdul d'HTML, apartats 3 i 4](../materials/web/html.md#3-elements-i-etiquetes).

### Exercicis de l'apartat 9.1

!!! example "E9.1 ★ Les parts d'un element"
    A `<a href="https://www.caib.es">Govern</a>`, quina és l'etiqueta, quin l'atribut, quin el valor de l'atribut i quin el contingut?

    ??? success "Solució"
        Etiqueta: `a` (obertura `<a …>` i tancament `</a>`). Atribut: `href`. Valor: `https://www.caib.es`. Contingut: `Govern`, que és el text que es veu i on es fa clic.

!!! example "E9.2 ★ On va cada cosa?"
    Digues si cada element va dins `<head>` o dins `<body>`: `<title>`, `<h1>`, `<meta charset="utf-8">`, `<table>`, `<link rel="stylesheet" href="estil.css">`, `<p>`.

    ??? success "Solució"
        `<head>`: `<title>`, `<meta>` i `<link>` (informació sobre la pàgina). `<body>`: `<h1>`, `<table>` i `<p>` (contingut que es veu).

!!! example "E9.3 ★★ Troba els errors"
    Aquesta pàgina té quatre errors. Troba'ls i corregeix-los.

    ```html
    <html>
    <head>
      <title>Horari</title>
    <body>
      <h1>Horari de 2n</h1>
      <p>Dilluns: <strong>PTD II</p></strong>
    </body>
    </html>
    ```

    ??? success "Solució"
        1. Falta `<!DOCTYPE html>` a la primera línia.
        2. Falta `lang="ca"` a `<html>` (i, a dins el `head`, `<meta charset="utf-8">`).
        3. No es tanca `</head>` abans de `<body>`.
        4. `<strong>` i `<p>` es tanquen en ordre equivocat: ha de ser `<p>Dilluns: <strong>PTD II</strong></p>`.

        Els navegadors són tolerants i sovint mostren la pàgina igualment, però endevinant què volies dir. Un validador (apartat 9.5) troba aquests errors.

!!! example "E9.4 ★★ Per què `charset`?"
    Una alumna genera una pàgina amb Python i, al navegador, «Bauzà» surt com «BauzÃ ». Dóna dues causes possibles i com les comprovaries.

    ??? success "Solució"
        1. El fitxer s'ha escrit sense `encoding="utf-8"` a l'`open` de Python (a Windows, la codificació per defecte pot ser una altra). Comprovació: mirar l'`open` del programa.
        2. La pàgina no té `<meta charset="utf-8">` i el navegador interpreta els bytes amb una altra codificació. Comprovació: mirar el `head` del fitxer generat.

        Per evitar-ho sempre: totes dues coses alhora.

!!! example "E9.5 ★★★ Dibuixa l'arbre"
    Dibuixa l'arbre (qui conté qui) d'aquest fragment i digues quants elements fills directes té `<body>`.

    ```html
    <body>
      <h1>Grups</h1>
      <ul>
        <li>1BA</li>
        <li>2BA <em>(nou)</em></li>
      </ul>
      <p>Dades inventades</p>
    </body>
    ```

    ??? success "Solució"
        ```text
        body
        ├── h1
        ├── ul
        │   ├── li
        │   └── li
        │       └── em
        └── p
        ```

        `<body>` té **tres** fills directes: `h1`, `ul` i `p`. Els `li` són fills de `ul` (néts de `body`), i `em` és fill del segon `li`.

## 9.2. Les etiquetes que necessitaràs

No cal saber-les totes. Per publicar dades, amb aquestes en tens prou:

| Per a… | Etiquetes | Recorda |
| --- | --- | --- |
| Títols | `<h1>` … `<h6>` | Un sol `<h1>` per pàgina, i sense botar nivells (de `h1` a `h2`, no a `h4`) |
| Text | `<p>`, `<strong>`, `<em>` | `strong` vol dir «important», no «negreta»: l'aspecte el decideix el CSS |
| Enllaços | `<a href="…">` | Text que digui on porta: «Notes del 1BA», no «clica aquí» |
| Imatges | `<img src="…" alt="…">` | `alt` descriu el que aporta la imatge; buit (`alt=""`) si és decorativa |
| Llistes | `<ul>`, `<ol>`, `<li>` | `ol` si l'ordre importa (un rànquing), `ul` si no |
| Parells nom-valor | `<dl>`, `<dt>`, `<dd>` | Per a fitxes: «Grup: 1BA», «Alumnes: 3» |
| Taules | `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th scope="col">`, `<td>` | Només per a dades tabulars, mai per maquetar |
| Estructura | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Etiquetes **semàntiques**: diuen què és cada zona i ajuden els lectors de pantalla a moure-s'hi |

### 9.2.1. Taules de dades

Les dades d'una consulta SQL són, gairebé sempre, una taula. Una taula ben feta té títol (`caption`), capçalera i cos:

```html
<table>
  <caption>Alumnes per grup</caption>
  <thead>
    <tr><th scope="col">Grup</th><th scope="col">Curs</th><th scope="col">Alumnes</th></tr>
  </thead>
  <tbody>
    <tr><td>1BA</td><td>1r de Batxillerat</td><td>3</td></tr>
    <tr><td>1BB</td><td>1r de Batxillerat</td><td>2</td></tr>
  </tbody>
</table>
```

`<th scope="col">` indica que la cel·la és la capçalera de la seva **columna**: un lector de pantalla, en arribar a «3», pot dir «Alumnes: 3».

### 9.2.2. Enllaços i rutes relatives

Quan generis diverses pàgines dins una mateixa carpeta, s'enllacen amb **rutes relatives** (respecte del fitxer on és l'enllaç):

| Des de `web/index.html` vols anar a… | `href` |
| --- | --- |
| `web/animals.html` | `animals.html` |
| `web/grups/1BA.html` | `grups/1BA.html` |
| des de `web/grups/1BA.html` a `web/index.html` | `../index.html` |
| una web externa | `https://…` (ruta absoluta) |

Amb rutes relatives, la carpeta sencera es pot copiar a un altre ordinador o pujar a un servidor i els enllaços continuen funcionant. Una ruta com `C:\Users\aina\web\index.html` només funciona a l'ordinador de l'Aina.

> **Més detall:** [mòdul d'HTML](../materials/web/html.md#5-elements-de-text): elements de text, enllaços, imatges, rutes, llistes, taules i formularis.

### Exercicis de l'apartat 9.2

!!! example "E9.6 ★ Quina etiqueta?"
    Tria l'etiqueta més adequada per a cada contingut: (a) el títol principal de la pàgina; (b) els cinc voluntaris amb més minuts, del primer al cinquè; (c) els municipis on viuen els alumnes, sense ordre; (d) la fitxa d'un animal amb «Espècie: ca», «Sexe: femella»…; (e) el menú amb els enllaços a les altres pàgines; (f) les notes de tots els alumnes en totes les assignatures.

    ??? success "Solució"
        (a) `<h1>`; (b) `<ol>`, perquè l'ordre importa; (c) `<ul>`; (d) `<dl>` amb `<dt>` i `<dd>`; (e) `<nav>` amb una `<ul>` d'enllaços a dins; (f) `<table>` amb capçaleres `<th scope="col">`.

!!! example "E9.7 ★ Bons enllaços"
    Millora el text d'aquests enllaços: (a) `Per veure les notes, <a href="notes.html">clica aquí</a>.`; (b) `<a href="https://www.sqlite.org">https://www.sqlite.org</a>`.

    ??? success "Solució"
        (a) `Consulta les <a href="notes.html">notes per assignatura</a>.` (b) `<a href="https://www.sqlite.org">web oficial de SQLite</a>`. Un usuari de lector de pantalla sovint salta d'enllaç en enllaç: «clica aquí», fora de context, no diu res, i una adreça llarga es llegeix lletra per lletra.

!!! example "E9.8 ★★ Rutes relatives"
    L'estructura és aquesta:

    ```text
    web/
    ├── index.html
    ├── estil.css
    ├── img/logo.svg
    └── grups/
        ├── 1BA.html
        └── 2BA.html
    ```

    Escriu l'`href` o l'`src` per anar: (a) d'`index.html` a `grups/2BA.html`; (b) de `1BA.html` a `2BA.html`; (c) de `1BA.html` a `index.html`; (d) el `<link>` del CSS dins `1BA.html`; (e) el logotip dins `1BA.html`.

    ??? success "Solució"
        (a) `grups/2BA.html`; (b) `2BA.html` (són a la mateixa carpeta); (c) `../index.html`; (d) `<link rel="stylesheet" href="../estil.css">`; (e) `<img src="../img/logo.svg" alt="…">`. L'error més freqüent és oblidar el `../` a les pàgines de dins `grups/`: la pàgina surt sense estil.

!!! example "E9.9 ★★ Escriu la taula"
    Escriu l'HTML d'una taula amb títol «Minuts de passejada», capçalera Voluntari i Minuts, i dues files: Marga 255 i Toni 175.

    ??? success "Solució"
        ```html
        <table>
          <caption>Minuts de passejada</caption>
          <thead>
            <tr><th scope="col">Voluntari</th><th scope="col">Minuts</th></tr>
          </thead>
          <tbody>
            <tr><td>Marga</td><td>255</td></tr>
            <tr><td>Toni</td><td>175</td></tr>
          </tbody>
        </table>
        ```

!!! example "E9.10 ★★ Estructura semàntica"
    Reescriu aquest esquelet amb etiquetes semàntiques en lloc de `div`:

    ```html
    <div class="capcalera">Protectora · <div class="menu">Inici | Animals</div></div>
    <div class="contingut"><h1>Animals</h1> …</div>
    <div class="peu">Dades inventades</div>
    ```

    ??? success "Solució"
        ```html
        <header>
          <p>Protectora</p>
          <nav>
            <ul>
              <li><a href="index.html">Inici</a></li>
              <li><a href="animals.html">Animals</a></li>
            </ul>
          </nav>
        </header>
        <main>
          <h1>Animals</h1>
          …
        </main>
        <footer>
          <p>Dades inventades</p>
        </footer>
        ```

        Visualment pot quedar igual, però ara el navegador i els lectors de pantalla saben quina zona és el menú i quina el contingut principal (i poden botar-hi directament).

!!! example "E9.11 ★★★ Textos alternatius"
    Una pàgina de resultats té tres imatges: (a) un gràfic de barres amb els minuts de cada voluntari; (b) una petja de ca que només decora el títol; (c) el logotip de la protectora, que és també l'enllaç a la pàgina d'inici. Escriu un `alt` adequat per a cada una.

    ??? success "Solució"
        (a) Ha de dir la informació, no «gràfic»: `alt="Minuts de passejada per voluntari: Marga 255, Toni 175, Sara 100, Nil 75 i Paula 0"` (si les dades també són en una taula a la mateixa pàgina, n'hi ha prou amb `alt="Gràfic dels minuts per voluntari; les dades són a la taula següent"`). (b) `alt=""`, perquè és decorativa. (c) Ha de dir on porta l'enllaç: `alt="Protectora d'animals: pàgina d'inici"`.

## 9.3. CSS: l'aspecte

El **CSS** (*Cascading Style Sheets*) decideix colors, lletres, mides i distribució. L'HTML diu **què és** cada cosa; el CSS, **com es veu**. Es posa en un fitxer a part (`estil.css`) enllaçat des de cada pàgina amb `<link>`: així totes comparteixen el mateix aspecte i, si canvies un color, canvia a tot arreu. Quan generis pàgines amb Python, el CSS l'escriuràs **a mà**, una sola vegada.

### 9.3.1. Regles i selectors

Una **regla** té un **selector** (a qui s'aplica) i una o més **declaracions** `propietat: valor;`:

```css
h1 {                      /* selector d'element: tots els h1 */
  color: #166534;
  font-size: 2rem;
}

.suspes {                 /* selector de classe: class="suspes" */
  color: #b91c1c;
  font-weight: bold;
}

#resum {                  /* selector d'identificador: id="resum" (un sol element) */
  border: 1px solid #d1d5db;
}

nav a {                   /* descendent: els a que són dins un nav */
  text-decoration: none;
}

th, td {                  /* grup: th i td amb el mateix estil */
  padding: 0.5rem;
}
```

Si dues regles diuen coses diferents al mateix element, guanya la més **específica**: identificador (`#`) > classe (`.`) > element. Si tenen la mateixa especificitat, guanya **la darrera** que apareix al fitxer. Això és la «cascada» del nom.

### 9.3.2. El model de caixa

Cada element és una caixa amb quatre capes:

<figure markdown="span">
  ![Quatre rectangles concèntrics: contingut al centre, envoltat de padding, border i margin](img/u9-model-caixa.svg){ width="560" }
  <figcaption>El model de caixa: contingut, farciment (<code>padding</code>), vora (<code>border</code>) i marge (<code>margin</code>).</figcaption>
</figure>

Per defecte, `width` és només l'amplada del **contingut**, i el farciment i la vora s'hi sumen. Amb `box-sizing: border-box`, en canvi, `width` és l'amplada total visible, que és molt més fàcil de calcular. Per això molts fulls d'estil comencen amb:

```css
* { box-sizing: border-box; }
```

### 9.3.3. Unitats, colors i lletra

| Què | Recomanació | Per què |
| --- | --- | --- |
| Mida de lletra | `rem` (1rem = la mida de lletra que l'usuari té configurada) | Respecta qui necessita lletra més grossa |
| Amplades | `%` o `max-width` en `rem` | La pàgina s'adapta al mòbil |
| Colors | Hexadecimal `#166534` | És el format que fan servir els comprovadors de contrast |
| Lletra | `font-family: system-ui, sans-serif;` | La lletra del sistema: no cal descarregar res |

El **contrast** entre text i fons ha de ser almenys **4,5:1** per al text normal (criteri 1.4.3 de les pautes WCAG 2.1, nivell AA). No s'endevina: es comprova amb un comprovador de contrast o amb les eines del navegador (++f12++).

### 9.3.4. Posar coses una al costat de l'altra: `flex`

Per defecte, els elements de bloc (`p`, `ul`, `li`, `table`…) s'apilen un davall l'altre. Amb `display: flex`, els **fills** d'un element es col·loquen en fila:

```css
nav ul {
  display: flex;
  gap: 1rem;            /* separació entre elements */
  list-style: none;     /* sense pics */
  padding: 0;
}

.xifres {
  display: flex;
  flex-wrap: wrap;      /* si no hi caben, passen a la fila següent */
  gap: 1rem;
}

.xifres li {
  flex: 1 1 10rem;      /* cada caixa mesura com a mínim uns 10rem i creix si hi ha lloc */
}
```

Amb `flex-wrap: wrap`, en un mòbil les caixes passen soles a la línia següent. És la manera més senzilla de fer una pàgina que s'adapti a pantalles estretes sense escriure res més.

> **Més detall:** [mòdul de CSS](../materials/web/css.md#5-selectors): selectors, pseudoclasses com `:hover`, el model de caixes, propietats de text, taules i formularis, i *frameworks* de CSS.

### Exercicis de l'apartat 9.3

!!! example "E9.12 ★ Selectors"
    Escriu el selector per a: (a) tots els paràgrafs; (b) els elements amb `class="destacat"`; (c) l'element amb `id="peu"`; (d) les cel·les `td` que són dins d'una `table`; (e) els `th` i els `td` alhora.

    ??? success "Solució"
        (a) `p`; (b) `.destacat`; (c) `#peu`; (d) `table td`; (e) `th, td`.

!!! example "E9.13 ★ Enllaçar el full d'estil"
    Una alumna ha escrit `<link href="estil.css">` a la capçalera i la pàgina surt sense estil. El fitxer és a la mateixa carpeta. Què hi falta?

    ??? success "Solució"
        L'atribut `rel="stylesheet"`: `<link rel="stylesheet" href="estil.css">`. Sense `rel`, el navegador no sap que aquell fitxer és un full d'estil. (Si el `rel` hi és, la segona causa més freqüent és que el nom no coincideixi exactament: `Estil.css` i `estil.css` són fitxers diferents en un servidor.)

!!! example "E9.14 ★★ Qui guanya?"
    Amb aquest HTML i aquest CSS, de quin color surt el text? Respon també què passaria si s'esborrés la regla `#avis`.

    ```html
    <p id="avis" class="important">Lliurament divendres</p>
    ```

    ```css
    #avis { color: red; }
    .important { color: green; }
    p { color: blue; }
    ```

    ??? success "Solució"
        **Vermell**: `#avis` és la regla més específica (identificador), encara que n'hi hagi d'altres després. Sense `#avis`, sortiria **verd**: una classe és més específica que un element. L'ordre al fitxer només decideix quan l'especificitat és la mateixa.

!!! example "E9.15 ★★ Mesures de la caixa"
    Una caixa té `width: 300px; padding: 20px; border: 5px solid; margin: 10px;`. Quina amplada **visible** té (de vora a vora)? I quin espai ocupa en total? Respon-ho amb el comportament per defecte i amb `box-sizing: border-box`.

    ??? success "Solució"
        | | Visible (vora a vora) | Espai total amb marges |
        | --- | --- | --- |
        | Per defecte (`content-box`) | 300 + 2·20 + 2·5 = **350 px** | 350 + 2·10 = **370 px** |
        | `border-box` | **300 px** (el contingut queda en 300 − 40 − 10 = 250 px) | 300 + 20 = **320 px** |

!!! example "E9.16 ★★ Contrast"
    Calculades amb la fórmula de les WCAG, aquestes combinacions tenen el contrast que s'indica. Quines es poden fer servir per al text normal d'una pàgina?

    | Text | Fons | Contrast |
    | --- | --- | --- |
    | `#166534` (verd fosc) | `#f8fafc` | 6,81:1 |
    | `#9ca3af` (gris clar) | `#ffffff` | 2,54:1 |
    | `#ffffff` | `#22c55e` (verd viu) | 2,28:1 |
    | `#4b5563` (gris fosc) | `#f8fafc` | 7,22:1 |

    ??? success "Solució"
        Només la primera i la quarta superen el mínim de 4,5:1. El gris clar i el blanc sobre verd viu són molt freqüents en pàgines d'alumnes i són difícils de llegir per a moltes persones (i per a tothom amb el sol damunt la pantalla del mòbil).

!!! example "E9.17 ★★ Una fila de caixes"
    Tens `<ul class="xifres">` amb quatre `<li>`. Escriu el CSS perquè surtin en fila, separades 1rem, sense pics, i que a un mòbil passin a dues files o més.

    ??? success "Solució"
        ```css
        .xifres {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          list-style: none;
          padding: 0;
        }

        .xifres li {
          flex: 1 1 10rem;
        }
        ```

        `display: flex` es posa al **pare** (`ul`), no als fills. `flex-wrap: wrap` és el que permet passar a la fila següent.

!!! example "E9.18 ★★★ Una taula llegible"
    Escriu el CSS perquè les taules: ocupin tota l'amplada; no tenguin doble línia entre cel·les; tenguin una línia gris clar davall cada fila; la capçalera tengui un fons de color suau; les files canviïn de fons en passar-hi el ratolí; i les notes amb `class="suspes"` surtin en vermell fosc i negreta.

    ??? success "Solució"
        ```css
        table {
          width: 100%;
          border-collapse: collapse;    /* una sola línia entre cel·les */
        }

        th, td {
          padding: 0.5rem;
          text-align: left;
          border-bottom: 1px solid #d1d5db;
        }

        th {
          background: #dcfce7;
        }

        tbody tr:hover {
          background: #f0fdf4;
        }

        .suspes {
          color: #b91c1c;
          font-weight: bold;
        }
        ```

        `:hover` és una **pseudoclasse**: s'aplica només mentre el ratolí és damunt l'element. El vermell `#b91c1c` sobre blanc té un contrast superior a 4,5:1; un vermell viu com `#ff0000`, no.

## 9.4. De Python a HTML

Un fitxer HTML és text, i Python sap escriure text. Generar una pàgina és, per tant, **construir una cadena** i desar-la amb `open(…, "w", encoding="utf-8")`. Les eines són les que ja coneixes: *f-strings*, `"\n".join(…)` i bucles.

### 9.4.1. Construir HTML amb cadenes

```python
from html import escape

municipis = ["Palma", "Inca", "Sóller"]
elements = "\n".join(f"  <li>{escape(m)}</li>" for m in municipis)
html = f"<ul>\n{elements}\n</ul>"
print(html)
```

```text
<ul>
  <li>Palma</li>
  <li>Inca</li>
  <li>Sóller</li>
</ul>
```

### 9.4.2. Escapar sempre: `html.escape`

Alguns caràcters tenen significat especial en HTML: `<` i `>` obren i tanquen etiquetes, i `&` comença una entitat. Si una dada els conté i l'escrius tal qual, el navegador la interpretarà com a codi. La funció `escape` del mòdul `html` els substitueix per **entitats**:

```python
from html import escape

print(escape("Tom & Jerry"))
print(escape("<script>alert('hola')</script>"))
print(escape('Diu "bon dia"'))
```

```text
Tom &amp; Jerry
&lt;script&gt;alert(&#x27;hola&#x27;)&lt;/script&gt;
Diu &quot;bon dia&quot;
```

El navegador mostra `&amp;` com a `&` i `&lt;` com a `<`: l'usuari veu el text original, però ja no s'executa res. És la mateixa idea que els paràmetres `?` de l'[apartat 8.6.2](u8-sql-avancat.md#862-linjeccio-dsql): **les dades no s'han de poder convertir mai en codi**. Aquí l'atac s'anomena ***cross-site scripting*** (XSS). Regla pràctica: tot el que surt de la base de dades o d'un fitxer passa per `escape()` abans d'anar a l'HTML.

### 9.4.3. Una pàgina completa a partir d'una consulta

Aquest programa crea `grups.html` amb el nombre d'alumnes de cada grup de la base de dades `institut.db`:

```python
import sqlite3
from html import escape

connexio = sqlite3.connect("institut.db")
files = connexio.execute(
    """SELECT g.nom, g.curs, COUNT(a.alumne_id)
       FROM grups g
       LEFT JOIN alumnes a ON g.grup_id = a.grup_id
       GROUP BY g.grup_id, g.nom, g.curs
       ORDER BY g.nom"""
).fetchall()
connexio.close()

linies = []
for nom, curs, alumnes in files:
    linies.append(f"<tr><td>{escape(nom)}</td><td>{escape(curs)}</td><td>{alumnes}</td></tr>")
cos_taula = "\n".join(linies)

pagina = f"""<!DOCTYPE html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Grups de l'institut</title>
<link rel="stylesheet" href="estil.css">
</head>
<body>
<main>
<h1>Grups de l'institut</h1>
<table>
<thead>
<tr><th scope="col">Grup</th><th scope="col">Curs</th><th scope="col">Alumnes</th></tr>
</thead>
<tbody>
{cos_taula}
</tbody>
</table>
</main>
</body>
</html>
"""

with open("grups.html", "w", encoding="utf-8") as fitxer:
    fitxer.write(pagina)
print("Creat grups.html amb", len(files), "grups")
```

```text
Creat grups.html amb 4 grups
```

El cos de la taula generada és aquest (fixa't en l'apòstrof de «4t d'ESO», escapat):

```html
<tr><td>1BA</td><td>1r de Batxillerat</td><td>3</td></tr>
<tr><td>1BB</td><td>1r de Batxillerat</td><td>2</td></tr>
<tr><td>2BA</td><td>2n de Batxillerat</td><td>2</td></tr>
<tr><td>4EA</td><td>4t d&#x27;ESO</td><td>2</td></tr>
```

Obre `grups.html` amb **Live Server** (botó dret → *Open with Live Server*) i, cada vegada que tornis a executar el programa, la pàgina s'actualitzarà sola.

!!! tip "Tres consells per no perdre-t'hi"
    1. **Primer escriu a mà** una pàgina d'exemple amb dues files i comprova que es veu bé. Després fes que Python la generi: així saps quin ha de ser el resultat.
    2. Fes una **funció** per a cada tros que es repeteix (la plantilla de la pàgina, una taula, el menú): ho veuràs a l'[exemple del projecte](projecte-3t-informe-web.md#p4-exemple-resolt-la-web-de-la-protectora).
    3. Les cadenes de triple cometa (`"""…"""`) permeten escriure HTML de moltes línies. Dins una *f-string*, les claus `{ }` són per a Python: si necessites una clau literal (per exemple, CSS dins l'HTML), s'escriu doble, `{{ }}`. Per això el CSS va millor en un fitxer a part.

### Exercicis de l'apartat 9.4

!!! example "E9.19 ★ Una llista ordenada"
    Amb un bucle, escriu per pantalla una `<ol>` amb els elements de la llista `["Python", "Java", "SQL", "HTML", "CSS"]`.

    ??? success "Solució"
        ```python
        from html import escape

        llenguatges = ["Python", "Java", "SQL", "HTML", "CSS"]
        print("<ol>")
        for llenguatge in llenguatges:
            print(f"  <li>{escape(llenguatge)}</li>")
        print("</ol>")
        ```

        ```text
        <ol>
          <li>Python</li>
          <li>Java</li>
          <li>SQL</li>
          <li>HTML</li>
          <li>CSS</li>
        </ol>
        ```

!!! example "E9.20 ★ Què escriu `escape`?"
    Sense executar-ho, escriu el resultat de `escape("5 < 7 & 7 > 5")`, `escape("L'Aina")` i `escape("Res a escapar")`. Després comprova-ho.

    ??? success "Solució"
        ```text
        5 &lt; 7 &amp; 7 &gt; 5
        L&#x27;Aina
        Res a escapar
        ```

        Per defecte, `escape` també converteix les cometes (`"` → `&quot;`, `'` → `&#x27;`), perquè una dada no pugui tancar el valor d'un atribut com `alt="…"`. Si no hi ha cap caràcter especial, la cadena queda igual.

!!! example "E9.21 ★★ Una funció per a les files"
    Escriu una funció `fila(valors, etiqueta="td")` que torni una cadena `<tr>` amb una cel·la per valor, escapada. Ha de funcionar amb números. Prova-la amb `fila(["Nom", "Nota"], "th")`, `fila(["Aina", 8.5])` i `fila(["Biel & Carla", 7])`.

    ??? success "Solució"
        ```python
        from html import escape


        def fila(valors, etiqueta="td"):
            celes = "".join(f"<{etiqueta}>{escape(str(v))}</{etiqueta}>" for v in valors)
            return f"<tr>{celes}</tr>"


        print(fila(["Nom", "Nota"], "th"))
        print(fila(["Aina", 8.5]))
        print(fila(["Biel & Carla", 7]))
        ```

        ```text
        <tr><th>Nom</th><th>Nota</th></tr>
        <tr><td>Aina</td><td>8.5</td></tr>
        <tr><td>Biel &amp; Carla</td><td>7</td></tr>
        ```

        `escape` només accepta cadenes: per això cal `str(v)` abans. Sense, `escape(8.5)` dona un error `AttributeError`.

!!! example "E9.22 ★★ Una fitxa amb `<dl>`"
    Converteix el diccionari `{"Projecte": "Hort escolar", "Grup": "2BA", "Durada": "8 sessions & demostració"}` en una llista de definicions `<dl>`.

    ??? success "Solució"
        ```python
        from html import escape

        fitxa = {"Projecte": "Hort escolar", "Grup": "2BA", "Durada": "8 sessions & demostració"}
        print("<dl>")
        for clau, valor in fitxa.items():
            print(f"  <dt>{escape(clau)}</dt>")
            print(f"  <dd>{escape(valor)}</dd>")
        print("</dl>")
        ```

        ```text
        <dl>
          <dt>Projecte</dt>
          <dd>Hort escolar</dd>
          <dt>Grup</dt>
          <dd>2BA</dd>
          <dt>Durada</dt>
          <dd>8 sessions &amp; demostració</dd>
        </dl>
        ```

!!! example "E9.23 ★★ Del CSV a una taula"
    Llegeix [`notes.csv`](fitxers/notes.csv) (separat per `;`, amb comes decimals) i escriu una taula amb el nom, el grup i la nota de PTD amb un decimal. Les notes per davall de 5 han de dur `class="suspes"`. Al final, mostra quants suspesos hi ha.

    ??? success "Solució"
        ```python
        import csv
        from html import escape

        linies = []
        with open("notes.csv", encoding="utf-8", newline="") as fitxer:
            for fila in csv.DictReader(fitxer, delimiter=";"):
                nota = float(fila["ptd"].replace(",", "."))
                classe = ' class="suspes"' if nota < 5 else ""
                linies.append(f"<tr><td>{escape(fila['nom'])}</td>"
                              f"<td>{escape(fila['grup'])}</td>"
                              f"<td{classe}>{nota:.1f}</td></tr>")

        print("<table>")
        print('<tr><th scope="col">Nom</th><th scope="col">Grup</th><th scope="col">PTD</th></tr>')
        print("\n".join(linies))
        print("</table>")
        print(sum("suspes" in l for l in linies), "suspesos")
        ```

        La sortida comença i acaba així (12 files en total):

        ```text
        <table>
        <tr><th scope="col">Nom</th><th scope="col">Grup</th><th scope="col">PTD</th></tr>
        <tr><td>Aina</td><td>2nA</td><td>8.5</td></tr>
        <tr><td>Biel</td><td>2nA</td><td>6.0</td></tr>
        <tr><td>Carla</td><td>2nA</td><td>9.5</td></tr>
        <tr><td>Dani</td><td>2nA</td><td class="suspes">4.5</td></tr>
        …
        <tr><td>Hug</td><td>2nB</td><td class="suspes">3.5</td></tr>
        …
        <tr><td>Marc</td><td>2nB</td><td>5.5</td></tr>
        </table>
        2 suspesos
        ```

        Per mostrar la nota amb coma decimal, com al fitxer original, es pot escriure `f"{nota:.1f}".replace(".", ",")`.

!!! example "E9.24 ★★ I si no escapam?"
    Un programa escriu `f"<td>{nom}</td>"` sense `escape`. A la base de dades, algú ha posat com a nom d'un alumne `<b>Joan</b>`, i un altre, `Pere <Peret>`. Què es veurà al navegador en cada cas? Per què és un problema de seguretat, i no només d'aspecte?

    ??? success "Solució"
        El primer es veurà «**Joan**» en negreta, sense les etiquetes: el navegador ha interpretat `<b>` com a codi. El segon es veurà «Pere», i `<Peret>` desapareixerà, perquè el navegador el pren per una etiqueta desconeguda. És un problema de seguretat perquè, si es pot posar `<b>`, també es pot posar `<script>…</script>` i executar JavaScript a l'ordinador de qui obri la pàgina (XSS). Amb `escape(nom)` tots dos noms es veurien exactament com estan escrits.

!!! example "E9.25 ★★★ Una pàgina per grup"
    Amb `institut.db`, genera una pàgina `grup_<nom>.html` per a cada grup, amb la llista dels seus alumnes ordenats per llinatges i un enllaç a `index.html`; i una pàgina `index.html` amb un enllaç a cada grup i el nombre d'alumnes. Fes servir una plantilla comuna amb `str.format`.

    ??? success "Solució"
        ```python
        import sqlite3
        from html import escape

        PLANTILLA = """<!DOCTYPE html>
        <html lang="ca">
        <head>
        <meta charset="utf-8">
        <title>{titol}</title>
        </head>
        <body>
        <main>
        <h1>{titol}</h1>
        {contingut}
        </main>
        </body>
        </html>
        """

        connexio = sqlite3.connect("institut.db")
        grups = connexio.execute("SELECT grup_id, nom FROM grups ORDER BY nom").fetchall()

        enllacos = []
        for grup_id, nom in grups:
            alumnes = connexio.execute(
                "SELECT nom, llinatges FROM alumnes WHERE grup_id = ? ORDER BY llinatges",
                (grup_id,),
            ).fetchall()
            elements = "\n".join(f"<li>{escape(n)} {escape(l)}</li>" for n, l in alumnes)
            fitxer = f"grup_{nom}.html"
            contingut = f'<ul>\n{elements}\n</ul>\n<p><a href="index.html">Tots els grups</a></p>'
            with open(fitxer, "w", encoding="utf-8") as f:
                f.write(PLANTILLA.format(titol=f"Grup {escape(nom)}", contingut=contingut))
            enllacos.append(f'<li><a href="{fitxer}">{escape(nom)}</a> ({len(alumnes)} alumnes)</li>')

        connexio.close()

        with open("index.html", "w", encoding="utf-8") as f:
            f.write(PLANTILLA.format(titol="Grups", contingut="<ul>\n" + "\n".join(enllacos) + "\n</ul>"))
        print("Creades", len(grups) + 1, "pàgines")
        ```

        ```text
        Creades 5 pàgines
        ```

        `grup_1BA.html` conté Aina Ferrer Pons, Biel Mas Riera i Carla Vidal Bauzà. L'alumne sense grup (Joan) no surt a cap pàgina: per mostrar-lo caldria una consulta amb `WHERE grup_id IS NULL`. Fixa't que la consulta dels alumnes fa servir el paràmetre `?`, com a la unitat 8, encara que el valor vengui de la mateixa base de dades.

!!! example "E9.26 ★★★ Mitjanes amb avís"
    Genera una taula amb títol (`caption`) «Nota mitjana per assignatura», ordenada de més a menys, amb el nombre de notes i la mitjana amb dos decimals. Les files amb mitjana inferior a 7 han de dur `class="baixa"`. Escriu també la regla CSS per a aquesta classe.

    ??? success "Solució"
        ```python
        import sqlite3
        from html import escape

        connexio = sqlite3.connect("institut.db")
        files = connexio.execute(
            """SELECT s.nom, COUNT(n.nota), ROUND(AVG(n.nota), 2)
               FROM assignatures s
               JOIN notes n ON s.assignatura_id = n.assignatura_id
               GROUP BY s.assignatura_id, s.nom
               ORDER BY 3 DESC"""
        ).fetchall()
        connexio.close()

        print("<table>")
        print("<caption>Nota mitjana per assignatura</caption>")
        print('<tr><th scope="col">Assignatura</th><th scope="col">Notes</th><th scope="col">Mitjana</th></tr>')
        for nom, quantes, mitjana in files:
            classe = ' class="baixa"' if mitjana < 7 else ""
            print(f"<tr{classe}><td>{escape(nom)}</td><td>{quantes}</td><td>{mitjana:.2f}</td></tr>")
        print("</table>")
        ```

        ```text
        <table>
        <caption>Nota mitjana per assignatura</caption>
        <tr><th scope="col">Assignatura</th><th scope="col">Notes</th><th scope="col">Mitjana</th></tr>
        <tr><td>Tecnologia</td><td>2</td><td>7.38</td></tr>
        <tr><td>Programació i Tractament de Dades I</td><td>5</td><td>7.35</td></tr>
        <tr><td>Llengua Catalana i Literatura I</td><td>4</td><td>7.25</td></tr>
        <tr class="baixa"><td>Programació i Tractament de Dades II</td><td>2</td><td>6.63</td></tr>
        <tr class="baixa"><td>Matemàtiques I</td><td>4</td><td>6.00</td></tr>
        </table>
        ```

        ```css
        tr.baixa {
          background: #fef3c7;   /* groc suau: no depèn només del color del text */
        }
        ```

        Una millora d'accessibilitat: el color no ha de ser l'única manera de donar la informació. Es pot afegir un text, per exemple una columna «Avís» o un `<span>` amb «(per davall de 7)».

## 9.5. Comprovar la pàgina

Una pàgina que «es veu bé» al teu ordinador pot tenir errors. Abans de donar-la per acabada:

| Què | Com |
| --- | --- |
| **HTML vàlid** | El validador del W3C, [validator.w3.org](https://validator.w3.org/), pestanya *Validate by File Upload*: puja-hi el fitxer generat (no el programa Python) |
| **Inspeccionar** | ++f12++ al navegador → *Elements* (o *Inspector*): mostra l'arbre real i quines regles CSS s'apliquen a cada element, i quines han perdut a la cascada |
| **Mòbil** | Les eines del navegador (++f12++) tenen un mode de dispositiu: prova una amplada de 360 px. No hi ha d'haver desplaçament horitzontal (excepte, si cal, dins una taula ampla) |
| **Contrast** | L'inspector de colors del navegador mostra la ràtio de contrast de cada text |
| **Teclat** | Recorre la pàgina amb ++tab++: s'ha de veure on és el focus i s'ha de poder arribar a tots els enllaços |
| **Enllaços** | Clica'ls tots. Una pàgina sense estil sol voler dir que la ruta del `<link>` és incorrecta |

!!! tip "Taules amples en un mòbil"
    Una taula amb moltes columnes no hi cap en 360 px. La solució més senzilla és posar-la dins un contenidor que es pugui desplaçar: `<div class="taula" tabindex="0">…</div>` amb `.taula { overflow-x: auto; }`. El `tabindex="0"` permet desplaçar-la també amb el teclat.

### Exercicis de l'apartat 9.5

!!! example "E9.27 ★ Diagnòstic"
    Relaciona cada símptoma amb la causa més probable: (1) la pàgina surt sense colors ni estil; (2) surten caràcters com «Ã©»; (3) un enllaç porta a una pàgina «no trobada»; (4) el text de l'alumne «Tom & Jerry» fa que el validador doni un avís.

    (a) Falta `escape()`; (b) ruta relativa incorrecta a l'`href`; (c) ruta incorrecta o `rel` absent al `<link>`; (d) falta `encoding="utf-8"` o `<meta charset>`.

    ??? success "Solució"
        1 → c; 2 → d; 3 → b; 4 → a.

!!! example "E9.28 ★★ Llegir el validador"
    El validador mostra missatges com aquests: *«Error: End tag `p` seen, but there were open elements»* i *«Warning: Consider adding a `lang` attribute to the `html` start tag»*. Explica cada missatge i com el corregiries. Si la pàgina l'ha generada un programa, on s'ha de corregir: al fitxer HTML o al programa?

    ??? success "Solució"
        El primer vol dir que s'ha tancat un `</p>` mentre hi havia un altre element obert a dins (per exemple, `<p><strong>…</p>`): s'ha de tancar primer l'element de dins. El segon és un avís: falta `lang="ca"` a `<html>`. Totes dues coses s'han de corregir **al programa** (a la plantilla o a la funció que escriu aquell tros): si es corregís el fitxer HTML, el canvi es perdria la pròxima vegada que s'executàs el programa.

!!! example "E9.29 ★★★ Revisió completa"
    Revisa aquesta pàgina generada i fes una llista de tots els problemes d'estructura, accessibilitat i seguretat que hi vegis.

    ```html
    <html>
    <head><title>notes</title></head>
    <body>
    <h3>NOTES</h3>
    <table>
    <tr><td><b>Nom</b></td><td><b>Nota</b></td></tr>
    <tr><td>Aina</td><td style="color:#ff9999">4.5</td></tr>
    <tr><td><i>Joan</i></td><td>7</td></tr>
    </table>
    <a href="C:\Users\aina\projecte\index.html">clica aquí</a>
    </body>
    </html>
    ```

    ??? success "Solució"
        1. Falten `<!DOCTYPE html>`, `lang="ca"`, `<meta charset="utf-8">` i `<meta name="viewport">`.
        2. El `<title>` no diu res útil («Notes de PTD II, grup 2BA» seria millor).
        3. Comença per `<h3>`: el títol principal ha de ser `<h1>`.
        4. Les capçaleres de la taula són `td` amb `b`: han de ser `<th scope="col">`, dins un `<thead>`. Falta un `<caption>`.
        5. El suspès es marca només amb un color (rosa clar sobre blanc), que no arriba al contrast mínim i no es veu si no distingeixes colors. Millor una classe (`class="suspes"`) definida al CSS, amb un color fosc i algun altre senyal (negreta, un text).
        6. `<i>Joan</i>`: o bé la dada de la base de dades conté etiquetes i el programa no fa `escape()` (problema de seguretat), o bé el programa afegeix format sense sentit.
        7. L'enllaç fa servir una ruta absoluta de Windows (només funciona a l'ordinador de l'Aina) i el text «clica aquí» no diu on porta.
        8. No enllaça cap full d'estil: l'aspecte està barrejat dins l'HTML (`style=`, `<b>`).

!!! example "E9.30 ★★★ Del projecte del 2T a la web"
    Escriu, sense programar-les, les **cinc preguntes** de la base de dades del teu projecte del 2n trimestre que t'agradaria mostrar en una web, i per a cada una digues quin element HTML faries servir (taula, llista ordenada, xifra destacada, fitxa `<dl>`…) i per què.

    ??? success "Orientació"
        No hi ha una única solució. Exemple amb la protectora: «quants animals esperen adopció» → una **xifra destacada**; «quins animals esperen i des de quan» → **taula** ordenada per data d'entrada; «quins són els tres que fa més temps que esperen» → **llista ordenada** `<ol>`; «fitxa de cada animal» → `<dl>` en una pàgina per animal; «minuts per voluntari» → **taula**, ordenada de més a menys. Aquest exercici és la fase 1 del [projecte del 3r trimestre](projecte-3t-informe-web.md).

---

!!! quote "Fonts i llicència"
    Unitat elaborada per a aquesta web com a versió condensada dels mòduls d'[HTML](../materials/web/html.md) i de [CSS](../materials/web/css.md), que adapten materials de Lope González Vázquez ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca)); vegeu-ne les fonts detallades al final de cada mòdul. Els apartats 9.4 i 9.5 són de material propi i segueixen la documentació oficial del mòdul [`html`](https://docs.python.org/3/library/html.html) de Python (Python Software Foundation, [llicència PSF](https://docs.python.org/3/license.html)). El llindar de contrast de 4,5:1 és el del criteri d'èxit 1.4.3 de les [WCAG 2.1](https://www.w3.org/TR/WCAG21/) (W3C). Són propis: les explicacions, l'esquema del model de caixa, els exercicis i totes les solucions; els programes s'han executat amb Python 3 i les pàgines generades s'han comprovat amb un analitzador HTML5 estricte. Les dades són inventades. Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
