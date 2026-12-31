---
description: Laboratori de contrasenyes per a Digitalització de 4t d'ESO. Analitza una contrasenya inventada dins el navegador, sense enviar-la ni guardar-la.
---

# Laboratori de contrasenyes

Escriu una contrasenya **inventada** i l'aplicació et diu quants caràcters i quins tipus fa servir, quantes **combinacions** hauria de provar algú que les provàs totes i quins **punts febles** té. També pots fer una contrasenya amb el truc de la frase. És el que s'explica a l'apartat [Gestió de contrasenyes](../digitalitzacio/u5-seguretat-i-benestar.md#gestio-de-contrasenyes) de la unitat 5.

<div class="app-meta" markdown>
:material-laptop: **Digitalització · 4t ESO** · Unitat 5 · :material-clock-outline: 10 minuts · :material-shield-check-outline: No s'envia ni es guarda res
</div>

!!! warning "No escriguis cap contrasenya que facis servir de veres"
    L'aplicació funciona només dins el teu navegador: el que escrius **no s'envia enlloc ni es guarda**. Tot i així, practica sempre amb contrasenyes inventades. Una contrasenya real no s'escriu mai en una pàgina que no és la del servei on la fas servir.

<div class="app app-contra" id="app-contra">
  <label class="app-camp" for="app-contra-t">Contrasenya inventada</label>
  <div class="app-contra__fila">
    <input id="app-contra-t" class="app-entrada" type="password" value="" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="app-contra-ajuda">
    <button type="button" class="app-contra__mostra" aria-pressed="false" aria-controls="app-contra-t">Mostra-la</button>
  </div>
  <p id="app-contra-ajuda" class="app-contra__ajuda">Es comprova mentre escrius.</p>
  <div class="app-botons app-botons--exemples" role="group" aria-label="Exemples del repàs 5.5">
    <span>Exemples de la unitat:</span>
    <button type="button" data-exemple="123456">123456</button>
    <button type="button" data-exemple="maria2009">maria2009</button>
    <button type="button" data-exemple="Mallorca">Mallorca</button>
    <button type="button" data-exemple="EmcBm2gal8dv!">EmcBm2gal8dv!</button>
  </div>
  <div class="app-contra__veredicte" aria-live="polite"></div>
  <label class="app-camp" for="app-contra-v">Suposem que l'atacant prova… <span>(velocitat imaginada, per fer el càlcul)</span></label>
  <select id="app-contra-v" class="app-entrada">
    <option value="1000">mil combinacions per segon</option>
    <option value="1000000">un milió de combinacions per segon</option>
    <option value="1000000000" selected>mil milions de combinacions per segon</option>
  </select>
  <div class="app-contra__detall"></div>

  <h3>Fes-ne una amb una frase</h3>
  <p class="app-contra__ajuda">Escriu una frase que només entenguis tu: l'aplicació agafa la primera lletra de cada paraula i conserva els nombres i els signes, com a l'esquema de la unitat.</p>
  <label class="app-camp" for="app-contra-f">Frase</label>
  <input id="app-contra-f" class="app-entrada app-contra__frase" type="text" value="" autocomplete="off" spellcheck="false" placeholder="Per exemple: Els dimarts jugam 3 partides a l'hort!">
  <p class="app-contra__frase-sortida" aria-live="polite"></p>
</div>

## Com ho calcula

- **Possibilitats per lloc**: se sumen els tipus de caràcters que hi ha a la contrasenya: 26 minúscules, 26 majúscules, 10 xifres i 33 símbols i espais (els 32 signes d'un teclat anglès i l'espai). Les lletres amb accent o la `ç` compten com a lletres.
- **Combinacions**: possibilitats elevades a la longitud, com al [repàs 5.10](../digitalitzacio/u5-seguretat-i-benestar.md#a-seguretat-dels-dispositius) (un PIN de 4 xifres: 10⁴ = 10.000).
- **Temps**: combinacions dividides per la velocitat que triïs. La velocitat és una **suposició** per comparar contrasenyes entre si, no una mesura d'un atac real.
- **Nivell**: *Molt feble* si és una de les habituals de l'[exercici 5.2](../digitalitzacio/u5-seguretat-i-benestar.md#gestio-de-contrasenyes), té menys de 6 caràcters o és un número curt; *Feble* si és curta, d'un sol tipus de caràcter o té un patró (un any, una seqüència com `abc` o `123`, tecles seguides com `qwer`, un caràcter repetit); *Acceptable* amb 8 caràcters i tres tipus o 12 i dos; *Robusta* amb 12 caràcters i tres tipus o 16 i dos.
- No sap si la contrasenya és una paraula del diccionari, el teu nom o el del teu ca: això ho has de pensar tu.

!!! example "Prova-ho"
    1. Comprova amb l'aplicació les vuit contrasenyes del [repàs 5.5](../digitalitzacio/u5-seguretat-i-benestar.md#a-seguretat-dels-dispositius). Coincideix amb la solució de la unitat?
    2. Escriu `galetes`, després `galetes7` i després `Galetes7!`. Quantes possibilitats per lloc hi ha a cada una?
    3. Amb la velocitat de mil milions per segon, quant de temps es tarda a provar totes les combinacions de 8 minúscules? I de 12?

    ??? success "Solució"
        1. Sí: `123456`, `contrasenya`, `qwerty` i `admin` surten com a **molt febles** (són de les habituals); `maria2009` i `Mallorca`, com a **febles** (un any; només lletres); `EmcBm2gal8dv!` i `T4ul4-Verda;Pluja7`, com a **robustes**, amb l'avís que ja són públiques.
        2. `galetes`: **26** (només minúscules); `galetes7`: 26 + 10 = **36**; `Galetes7!`: 26 + 26 + 10 + 33 = **95**.
        3. 26⁸ = 208.827.064.576 combinacions: uns **3,5 minuts**. 26¹² ≈ 9,5 × 10¹⁶ combinacions: uns **3 anys**. Quatre lletres de més multipliquen el temps per 26⁴ = 456.976.

---

!!! quote "Fonts i llicència"
    Aplicació elaborada per a aquesta web (codi i textos propis), amb JavaScript sense biblioteques externes: no envia, no guarda i no consulta res fora del navegador. Les contrasenyes d'exemple i el truc de la frase són de la [unitat 5 de Digitalització](../digitalitzacio/u5-seguretat-i-benestar.md). Resultats comprovats amb proves automàtiques. Per ampliar: «[Gestió de contrasenyes segures](https://www.incibe.es/ciudadania/tematicas/contrasenas-seguras)», INCIBE (en castellà). Llicència: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
