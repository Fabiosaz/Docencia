"""Genera les dades del «Visualitzador de JOIN» (docs/javascripts/visualitzador-join-dades.js).

Carrega docs/ptd2/fitxers/institut_sqlite.sql (la base de dades de les unitats 6 i 8
de PTD II) en una base de dades SQLite en memòria i executa de veritat cada consulta.
Per saber de quines files surt cada fila del resultat, la consulta s'executa una
segona vegada amb els rowid de les dues taules al davant; es comprova que la resta
de columnes coincideix fila per fila amb la consulta que es mostra a la web.

Ús:  python3 eines/visualitzador_join.py
"""
import json
import pathlib
import sqlite3

ARREL = pathlib.Path(__file__).resolve().parent.parent
SQL = ARREL / "docs" / "ptd2" / "fitxers" / "institut_sqlite.sql"
DESTI = ARREL / "docs" / "javascripts" / "visualitzador-join-dades.js"

PARELLES = [
    {
        "id": "alumnes-grups",
        "titol": "alumnes i grups",
        "idea": "Cada alumne té (o no) un grup. El Joan té grup_id a NULL.",
        "esq": {"taula": "alumnes", "alias": "a", "cols": ["alumne_id", "nom", "grup_id"]},
        "dre": {"taula": "grups", "alias": "g", "cols": ["grup_id", "nom"]},
        "clau": ["grup_id", "grup_id"],
        "select": ["a.nom", "a.grup_id", "g.grup_id", "g.nom"],
    },
    {
        "id": "professors-assignatures",
        "titol": "professors i assignatures",
        "idea": "Cada assignatura la fa un professor. Tecnologia encara no en té (professor_id a NULL).",
        "esq": {"taula": "professors", "alias": "p", "cols": ["professor_id", "nom", "departament"]},
        "dre": {"taula": "assignatures", "alias": "s", "cols": ["assignatura_id", "nom", "professor_id"]},
        "clau": ["professor_id", "professor_id"],
        "select": ["p.nom", "p.professor_id", "s.professor_id", "s.nom"],
    },
    {
        "id": "alumnes-notes",
        "titol": "alumnes i notes",
        "idea": "Un alumne pot tenir moltes notes (relació 1:N): les seves dades es repeteixen a cada nota.",
        "esq": {"taula": "alumnes", "alias": "a", "cols": ["alumne_id", "nom"]},
        "dre": {"taula": "notes", "alias": "n", "cols": ["alumne_id", "assignatura_id", "nota"]},
        "clau": ["alumne_id", "alumne_id"],
        "select": ["a.alumne_id", "a.nom", "n.alumne_id", "n.assignatura_id", "n.nota"],
    },
]

TIPUS = ["inner", "left", "right", "sense", "creu"]


def sql_de(p, tipus):
    e, d = p["esq"], p["dre"]
    ce, cd = p["clau"]
    on = f"ON {e['alias']}.{ce} = {d['alias']}.{cd}"
    cap = "SELECT " + ", ".join(p["select"])
    de = f"FROM {e['taula']} {e['alias']}"
    if tipus == "inner":
        cos = [f"JOIN {d['taula']} {d['alias']} {on}"]
    elif tipus == "left":
        cos = [f"LEFT JOIN {d['taula']} {d['alias']} {on}"]
    elif tipus == "right":
        cos = [f"RIGHT JOIN {d['taula']} {d['alias']} {on}"]
    elif tipus == "sense":
        cos = [f"LEFT JOIN {d['taula']} {d['alias']} {on}", f"WHERE {d['alias']}.{cd} IS NULL"]
    else:
        cos = [f"CROSS JOIN {d['taula']} {d['alias']}"]
    return cap, de, cos


def valor(v):
    # Les notes són REAL: es mostren amb dos decimals com a la unitat (8.50), la resta tal qual.
    if isinstance(v, float):
        return f"{v:.2f}"
    return v


def main():
    con = sqlite3.connect(":memory:")
    con.executescript(SQL.read_text(encoding="utf-8"))
    dades = {"sqlite": sqlite3.sqlite_version, "parelles": []}
    for p in PARELLES:
        e, d = p["esq"], p["dre"]
        taules = {}
        rowids = {}
        for costat in (e, d):
            files = con.execute(f"SELECT rowid, {', '.join(costat['cols'])} FROM {costat['taula']} ORDER BY rowid").fetchall()
            rowids[costat["alias"]] = {f[0]: i for i, f in enumerate(files)}
            taules[costat["alias"]] = [[valor(v) for v in f[1:]] for f in files]
        out = {k: p[k] for k in ("id", "titol", "idea", "clau")}
        out["esq"] = e | {"files": taules[e["alias"]]}
        out["dre"] = d | {"files": taules[d["alias"]]}
        out["cols"] = p["select"]
        out["consultes"] = {}
        for t in TIPUS:
            cap, de, cos = sql_de(p, t)
            text = "\n".join([cap, de] + cos) + ";"
            visibles = con.execute(text).fetchall()
            amb_id = con.execute("\n".join([f"SELECT {e['alias']}.rowid, {d['alias']}.rowid, " + cap[7:], de] + cos)).fetchall()
            assert [f[2:] for f in amb_id] == visibles, (p["id"], t)
            out["consultes"][t] = {
                "sql": text,
                "files": [[valor(v) for v in f] for f in visibles],
                "orig": [[rowids[e["alias"]].get(f[0]), rowids[d["alias"]].get(f[1])] for f in amb_id],
            }
        # Parelles reals segons la condició ON (de l'INNER JOIN), per marcar-les pas a pas
        parells = out["consultes"]["inner"]["orig"]
        out["coincE"] = [[j for i2, j in parells if i2 == i] for i in range(len(out["esq"]["files"]))]
        out["coincD"] = [[i for i, j2 in parells if j2 == j] for j in range(len(out["dre"]["files"]))]
        dades["parelles"].append(out)
    DESTI.write_text(
        "/* Resultats obtinguts executant cada consulta amb SQLite sobre institut_sqlite.sql"
        " (eines/visualitzador_join.py). No editar a mà. */\n"
        "window.VISUALITZADOR_JOIN = " + json.dumps(dades, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8")
    print(f"{DESTI}: {DESTI.stat().st_size} bytes")
    for p in dades["parelles"]:
        print(p["id"], {t: len(c["files"]) for t, c in p["consultes"].items()})


if __name__ == "__main__":
    main()
