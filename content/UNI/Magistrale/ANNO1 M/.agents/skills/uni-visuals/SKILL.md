---
name: uni-visuals
description: >-
  Crea o verifica schemi e figure durante lo studio universitario personale o la revisione degli appunti. Esclude grafica generica, diagrammi di progetto e sviluppo del renderer.
---

# Rendere visibile il ragionamento

In Codex usa [Study Kit per Codex](../../../.codex/study-kit/README.md) e `render_diagram` con Typst. Mostra il PNG nel punto della spiegazione a cui serve. Per esplorare parametri o passaggi usa Visualize quando disponibile. Le modalità TikZ e SVG del visualizzatore descritte sotto riguardano Antigravity.

Scegli una relazione che il disegno deve rendere chiara. Se una formula o una frase è più leggibile, preferiscila salvo richiesta esplicita di figura. In chat usa `render_diagram` di `study-kit_mcp` passando `outputHtmlPath` nella cartella artefatti della conversazione (`<Artifact Directory Path>/diagram-<slug>.html`) e poi inserisci il tag `<agent-embed src="file:///..."></agent-embed>` restituito dal tool **esattamente nel punto del messaggio in cui serve** (anche tra due paragrafi):
- **`format: "typst"` (prima scelta — ~150 ms, auto-layout senza coordinate manuali):** la libreria `study-diagrams.typ` è già importata automaticamente (`tone`: `"blue"`, `"teal"`, `"amber"`, `"rose"`, `"indigo"`):
  - **Riduzioni / protocolli (Crypto):** `#reduction(title:, actors: ((name:, tone:), ...), steps: ((phase: [...], steps: (...)), (from: 0, to: 1, label: [...], dashed: false), (at: 1, note: [...])), verdict: [...])`
  - **Timeline / esecuzioni (DS):** `#timeline(title:, procs: ($p_1$, $p_2$), events: ((id: "e1", proc: 0, t: 0.2, label: [...]), ...), msgs: ((from: "e1", to: "e2", label: [...]), ...), crashes: ((proc: 0, t: 0.8), ...))`
  - **Stack / layer (Network):** `#layers(title:, items: ((name: [...], desc: [...], tone: "blue"), ...), note: [...])`
  - **Grafici di funzioni:** `#func-plot(title:, x-label:, y-label:, x-max:, y-max:, x-ticks:, y-ticks:, curves: ((fn: x => ..., name: [...], tone: "teal", end-label: [...]), ...))`
- **`format: "tikz"`:** quando serve un disegno libero complesso (topologie arbitrarie, alberi, grafi) con matematica LaTeX o macro `sk*`.
- **`format: "svg"`:** fallback per grafica vettoriale diretta fuori da Typst/TikZ.
Evita di stampare anche il sorgente in chat a meno che sia richiesto (è già ispezionabile dal pulsante `</>`).

- Network → verifica lavagna o slide disponibili, topologia, direzione, livello logico e fisico, etichette e visibilità. Indica quali dettagli sono incerti.
- DS → ordina eventi e messaggi, distingui processi e stato locale, verifica che le frecce rispettino la traccia.
- Confronti → allinea i casi, mantieni fissi simboli ed elementi comuni. Rendi evidente una differenza importante senza svelare la soluzione del quesito successivo.

Usa inglese tecnico e notazione del docente. Etichette brevi, simboli stabili, margini per le frecce e contrasto verificabile. Colore più forme o testo. Verifica valori e coerenza con la spiegazione, poi controlla la resa alla larghezza d'uso quando possibile. Se manca l'anteprima, non dichiarare di averla verificata.

Scegli liberamente la composizione. Dai risalto al passaggio da capire con spaziatura, allineamenti, pesi tipografici e pochi colori coerenti. Mantieni leggibili etichette e frecce anche nell'anteprima. In un esercizio evita anticipazioni anche nei metadati e nelle descrizioni.

Se utile, parti da una di queste palette e adattala al tema e alla notazione del docente.

- Chiara su fondo avorio `#FCFBF8` con testo `#1F2937`, indaco `#4338CA`, verde petrolio `#0F766E` e, per un contrasto importante, lampone `#BE123C`.
- Scura su fondo ardesia `#101827` con testo `#F1F5F9`, pervinca `#A5B4FC`, menta `#5EEAD4` e corallo `#FDA4AF`.

In chat preferisci un'anteprima intermedia e pulita. Offri ingrandimento, copia dell'immagine e file vettoriale soltanto se disponibili. Non promettere copia riuscita senza conferma. Non sovrascrivere figure né aggiungere allegati al vault automaticamente.

Per figure destinate alle note applica [AGENTS.md](../../../AGENTS.md), [Study Notes](../study-notes/SKILL.md), la [guida alle figure](../study-notes/references/svg-and-figures.md) e la procedura del corso pertinente. Mantieni originali e provenienza. Per figure personali di Crypto rispetta il tema chiaro previsto dalle note.
