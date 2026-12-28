"""Genera la web de la protectora a partir de la base de dades SQLite."""
import sqlite3
from datetime import date
from html import escape
import os

BASE_DADES = "protectora.db"
CARPETA = "web"
DATA_INFORME = date(2026, 12, 1)   # data fixa: els resultats no depenen del dia

PAGINES = [("index.html", "Inici"), ("animals.html", "Animals"),
           ("voluntaris.html", "Voluntaris")]


def menu(actual):
    """Torna el <nav> amb un enllaç a cada pàgina; marca la pàgina actual."""
    enllacos = []
    for fitxer, text in PAGINES:
        if fitxer == actual:
            enllacos.append(f'<li><a href="{fitxer}" aria-current="page">{text}</a></li>')
        else:
            enllacos.append(f'<li><a href="{fitxer}">{text}</a></li>')
    return "<nav>\n<ul>\n" + "\n".join(enllacos) + "\n</ul>\n</nav>"


def pagina(fitxer, titol, contingut):
    """Torna un document HTML complet amb la plantilla comuna."""
    return f"""<!DOCTYPE html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(titol)} · Protectora</title>
<link rel="stylesheet" href="estil.css">
</head>
<body>
<header>
<p class="marca">Protectora d'animals</p>
{menu(fitxer)}
</header>
<main>
<h1>{escape(titol)}</h1>
{contingut}
</main>
<footer>
<p>Dades inventades · Informe generat amb Python el {DATA_INFORME.strftime('%d/%m/%Y')}</p>
</footer>
</body>
</html>
"""


def taula(capcaleres, files):
    """Torna una <table> amb les capçaleres i les files donades (tot escapat).

    La taula va dins un <div> desplaçable perquè no desbordi al mòbil."""
    html = ['<div class="taula" tabindex="0">', "<table>", "<thead>", "<tr>"]
    for capcalera in capcaleres:
        html.append(f'<th scope="col">{escape(capcalera)}</th>')
    html += ["</tr>", "</thead>", "<tbody>"]
    for fila in files:
        celes = "".join(f"<td>{escape(str(valor))}</td>" for valor in fila)
        html.append(f"<tr>{celes}</tr>")
    html += ["</tbody>", "</table>", "</div>"]
    return "\n".join(html)


def desa(fitxer, text):
    with open(f"{CARPETA}/{fitxer}", "w", encoding="utf-8") as f:
        f.write(text)
    print("Creat", fitxer)


os.makedirs(CARPETA, exist_ok=True)   # crea la carpeta si no existeix
connexio = sqlite3.connect(BASE_DADES)

# --- Pàgina d'inici: xifres i animals que fa més temps que esperen ---
total = connexio.execute("SELECT COUNT(*) FROM animals").fetchone()[0]
adoptats = connexio.execute("SELECT COUNT(*) FROM adopcions").fetchone()[0]
minuts = connexio.execute("SELECT SUM(minuts) FROM passejades").fetchone()[0]
esperen = connexio.execute(
    """SELECT a.nom, e.nom, a.data_entrada
       FROM animals a
       JOIN especies e ON a.especie_id = e.especie_id
       LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
       WHERE ad.adopcio_id IS NULL
       ORDER BY a.data_entrada
       LIMIT 3"""
).fetchall()

xifres = f"""<ul class="xifres">
<li><strong>{total}</strong> animals acollits</li>
<li><strong>{adoptats}</strong> adopcions</li>
<li><strong>{total - adoptats}</strong> esperen família</li>
<li><strong>{minuts}</strong> minuts de passejada</li>
</ul>"""
llista = "\n".join(
    f"<li>{escape(nom)} ({escape(especie).lower()}), aquí des del "
    f"{date.fromisoformat(entrada).strftime('%d/%m/%Y')}</li>"
    for nom, especie, entrada in esperen
)
desa("index.html", pagina("index.html", "La protectora en xifres",
     xifres + "\n<h2>Els que fa més temps que esperen</h2>\n<ol>\n" + llista + "\n</ol>"))

# --- Pàgina d'animals: tots, amb el seu estat ---
files = []
for nom, especie, sexe, entrada, adopcio in connexio.execute(
    """SELECT a.nom, e.nom, a.sexe, a.data_entrada, ad.data_adopcio
       FROM animals a
       JOIN especies e ON a.especie_id = e.especie_id
       LEFT JOIN adopcions ad ON a.animal_id = ad.animal_id
       ORDER BY e.nom, a.nom"""
):
    if adopcio is None:
        dies = (DATA_INFORME - date.fromisoformat(entrada)).days
        estat = f"En espera ({dies} dies)"
    else:
        estat = "Adopció: " + date.fromisoformat(adopcio).strftime("%d/%m/%Y")
    files.append((nom, especie, "Mascle" if sexe == "M" else "Femella",
                  date.fromisoformat(entrada).strftime("%d/%m/%Y"), estat))
desa("animals.html", pagina("animals.html", "Animals",
     taula(["Nom", "Espècie", "Sexe", "Entrada", "Estat"], files)))

# --- Pàgina de voluntaris: passejades i minuts (també qui no n'ha fet cap) ---
files = connexio.execute(
    """SELECT v.nom, COUNT(p.animal_id), IFNULL(SUM(p.minuts), 0)
       FROM voluntaris v
       LEFT JOIN passejades p ON v.voluntari_id = p.voluntari_id
       GROUP BY v.voluntari_id, v.nom
       ORDER BY 3 DESC"""
).fetchall()
desa("voluntaris.html", pagina("voluntaris.html", "Voluntaris",
     taula(["Voluntari", "Passejades", "Minuts"], files)))

connexio.close()
