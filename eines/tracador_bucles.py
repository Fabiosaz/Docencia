"""Genera les traces del «Traçador de bucles» (docs/javascripts/tracador-bucles-dades.js).

Cada programa s'executa de veritat amb Python i sys.settrace: a cada línia es
guarda quina línia s'executarà, les variables i la sortida acumulada. Així les
traces de la web no s'inventen: són el que fa Python.

Ús:  python3 eines/tracador_bucles.py
"""
import itertools
import json
import pathlib
import sys

PROGRAMES = [
    {
        "id": "while-comptador",
        "titol": "Comptador amb while",
        "unitat": "5.2",
        "ancora": "52-el-bucle-while",
        "idea": "El while comprova la condició abans de cada volta. Quan és falsa, surt.",
        "params": {"limit": [0, 1, 3, 5]},
        "defecte": {"limit": 5},
        "codi": """limit = {limit}
comptador = 0
while comptador < limit:
    print(comptador)
    comptador = comptador + 1
print("Fi")""",
    },
    {
        "id": "for-range",
        "titol": "for amb range()",
        "unitat": "5.1.1",
        "ancora": "511-la-funcio-range",
        "idea": "range() genera els valors un a un; el valor final mai no s'inclou.",
        "params": {"rang": ["5", "5, 7", "5, 11, 2", "9, 2, -2", "0, 10, 3", "5, 2"]},
        "defecte": {"rang": "5, 11, 2"},
        "codi": """for i in range({rang}):
    print(i, end=" ")
print()
print("Fi")""",
    },
    {
        "id": "suma",
        "titol": "Acumulador: suma fins a n",
        "unitat": "5.3",
        "ancora": "53-comptadors-i-acumuladors",
        "idea": "L'acumulador comença a 0 i a cada volta hi sumam el valor nou.",
        "params": {"n": [1, 3, 5, 6]},
        "defecte": {"n": 5},
        "codi": """n = {n}
suma = 0
for i in range(1, n + 1):
    suma += i
print(f"La suma de l'1 al {{n}} és {{suma}}")""",
    },
    {
        "id": "factorial",
        "titol": "Acumulador de productes: factorial",
        "unitat": "5.3",
        "ancora": "53-comptadors-i-acumuladors",
        "idea": "Per multiplicar, l'acumulador comença a 1, no a 0.",
        "params": {"n": [0, 1, 4, 5]},
        "defecte": {"n": 5},
        "codi": """n = {n}
factorial = 1
for i in range(2, n + 1):
    factorial *= i
print(f"{{n}}! = {{factorial}}")""",
    },
    {
        "id": "fibonacci",
        "titol": "Fibonacci fins a un límit",
        "unitat": "5.3",
        "ancora": "53-comptadors-i-acumuladors",
        "idea": "L'assignació múltiple a, b = b, a + b calcula la dreta abans de canviar res.",
        "params": {"limit": [0, 5, 13, 30]},
        "defecte": {"limit": 13},
        "codi": """limit = {limit}
a, b = 0, 1
while a <= limit:
    print(a, end=" ")
    a, b = b, a + b
print()""",
    },
    {
        "id": "dividir",
        "titol": "Dividir per 2 mentre…",
        "unitat": "5.7",
        "ancora": "57-exercicis-de-repas",
        "idea": "La variable que canvia dins el bucle és la que farà falsa la condició.",
        "params": {"n": [3, 7, 20, 100]},
        "defecte": {"n": 20},
        "codi": """n = {n}
while n > 3:
    n = n // 2
    print(n, end=" ")
print()""",
    },
    {
        "id": "break",
        "titol": "Sortir amb break",
        "unitat": "5.4",
        "ancora": "54-instruccions-de-salt-break-i-continue",
        "idea": "break acaba el bucle de cop, encara que range() tingui més valors.",
        "params": {"atura": [0, 3, 5, 12]},
        "defecte": {"atura": 5},
        "codi": """for numero in range(8):
    if numero == {atura}:
        break
    print(numero, end=" ")
print()
print("Fi")""",
    },
    {
        "id": "continue",
        "titol": "Botar una volta amb continue",
        "unitat": "5.4",
        "ancora": "54-instruccions-de-salt-break-i-continue",
        "idea": "continue bota la resta del bloc i torna a la capçalera del for.",
        "params": {"bota": [0, 3, 5, 12]},
        "defecte": {"bota": 3},
        "codi": """for numero in range(8):
    if numero == {bota}:
        continue
    print(numero, end=" ")
print()
print("Fi")""",
    },
    {
        "id": "niats",
        "titol": "Bucles niats: taula de multiplicar",
        "unitat": "5.5",
        "ancora": "55-bucles-niats",
        "idea": "Per cada volta del bucle exterior, l'interior es fa sencer.",
        "params": {"files": [1, 2, 3], "columnes": [1, 2, 3]},
        "defecte": {"files": 3, "columnes": 3},
        "codi": """for fila in range(1, {files} + 1):
    for columna in range(1, {columnes} + 1):
        print(fila * columna, end=" ")
    print()""",
    },
]

MAX_PASSOS = 400


def blocs(linies):
    """Per a cada capçalera de bucle (línia 1-based), el conjunt de línies del seu cos."""
    cos = {}
    for i, text in enumerate(linies):
        s = text.strip()
        if s.startswith(("for ", "while ")):
            sagnat = len(text) - len(text.lstrip())
            j, membres = i + 1, set()
            while j < len(linies) and (len(linies[j]) - len(linies[j].lstrip()) > sagnat):
                membres.add(j + 1)
                j += 1
            cos[i + 1] = membres
    return cos


def repr_py(v):
    return repr(v)


def executa(codi):
    linies = codi.split("\n")
    passos, sortida = [], []

    def print_(*args, sep=" ", end="\n"):
        sortida.append(sep.join(str(a) for a in args) + end)

    globals_ = {"__builtins__": {"print": print_, "range": range}}
    compilat = compile(codi, "<programa>", "exec")

    def traca(frame, event, arg):
        if frame.f_code.co_filename != "<programa>":
            return None
        if event == "line":
            vars_ = {k: v for k, v in frame.f_globals.items() if k != "__builtins__"}
            passos.append({"l": frame.f_lineno, "v": {k: repr_py(v) for k, v in vars_.items()},
                           "_raw": dict(vars_), "s": "".join(sortida)})
            if len(passos) > MAX_PASSOS:
                raise RuntimeError("massa passos")
        return traca

    sys.settrace(traca)
    try:
        exec(compilat, globals_)
    finally:
        sys.settrace(None)
    vars_ = {k: v for k, v in globals_.items() if k != "__builtins__"}
    passos.append({"l": 0, "v": {k: repr_py(v) for k, v in vars_.items()}, "_raw": dict(vars_),
                   "s": "".join(sortida)})
    explica(passos, linies)
    for p in passos:
        del p["_raw"]
    return passos


def explica(passos, linies):
    cos = blocs(linies)
    for k, p in enumerate(passos):
        if p["l"] == 0:
            p["e"] = "El programa s'ha acabat."
            continue
        seg = passos[k + 1]
        text = linies[p["l"] - 1].strip()
        canvis = [n for n in seg["v"] if p["v"].get(n) != seg["v"][n]]
        nova = seg["s"][len(p["s"]):]
        frases = []
        if text.startswith("while "):
            cond = text[len("while "):-1]
            val = eval(cond, {"__builtins__": {}}, dict(p["_raw"]))
            frases.append(f"Comprova la condició {cond}: és {val}. "
                          + ("Entra al bucle." if val else "Surt del bucle."))
        elif text.startswith("if "):
            cond = text[len("if "):-1]
            val = eval(cond, {"__builtins__": {}}, dict(p["_raw"]))
            frases.append(f"Comprova la condició {cond}: és {val}. "
                          + ("Executa el bloc de l'if." if val else "No l'executa."))
        elif text.startswith("for "):
            var = text[len("for "):text.index(" in ")]
            if seg["l"] in cos[p["l"]]:
                frases.append(f"El for dona el valor següent: {var} = {seg['v'][var]}. Entra al bucle.")
            else:
                frases.append("No queden més valors: el for s'acaba.")
            canvis = []
        elif text == "break":
            frases.append("break: surt del bucle immediatament.")
        elif text == "continue":
            frases.append("continue: bota la resta del bloc i torna a la capçalera del for.")
        for n in canvis:
            if n in p["v"]:
                frases.append(f"{n} passa de {p['v'][n]} a {seg['v'][n]}.")
            else:
                frases.append(f"Es crea la variable {n} = {seg['v'][n]}.")
        if nova:
            mostra = nova.replace("\n", "↵")
            frases.append(f"Mostra «{mostra}» a la sortida.")
        if not frases:
            frases.append("Executa la línia.")
        p["e"] = " ".join(frases)


def main():
    dades = []
    for prog in PROGRAMES:
        noms = list(prog["params"])
        traces = {}
        for combinacio in itertools.product(*(prog["params"][n] for n in noms)):
            valors = dict(zip(noms, combinacio))
            clau = "|".join(str(valors[n]) for n in noms)
            codi = prog["codi"].format(**valors)
            traces[clau] = {"codi": codi, "passos": executa(codi)}
        dades.append({k: prog[k] for k in ("id", "titol", "unitat", "ancora", "idea", "params", "defecte")}
                     | {"ordre": noms, "traces": traces})
    desti = pathlib.Path(__file__).resolve().parent.parent / "docs" / "javascripts" / "tracador-bucles-dades.js"
    desti.write_text(
        "/* Traces generades executant cada programa amb Python (eines/tracador_bucles.py). No editar a mà. */\n"
        "window.TRACADOR_BUCLES = " + json.dumps(dades, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8")
    total = sum(len(t["passos"]) for d in dades for t in d["traces"].values())
    print(f"{desti}: {desti.stat().st_size} bytes, {total} passos")


if __name__ == "__main__":
    main()
