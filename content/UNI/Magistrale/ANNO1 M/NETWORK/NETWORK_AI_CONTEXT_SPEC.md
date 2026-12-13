# Network Infrastructures — Specifica del Documento di Contesto AI (2026/27)

> **Specifica storica, superata il 13 dicembre 2026.** La versione operativa è [l’incarico unico per Carbon](CLAUDE_HANDOFF_NEW_CHAT.md). Il testo sotto documenta la proposta precedente.
> **Copertura audio `qwen3` attuale:** `L01`–`L13` + `L15 (11/12)` completi; **L14 (`04/12`)** senza audio (da ricostruire da `NI_L7-2026-12-04.pdf` + `NI03`/`NI04` + `NI_Notebook.pdf` + `Bible-3`); **L16** (seminario NAMEX `14/12` + lezione finale `18/12`) in arrivo.
> **Mappa completa dei file:** [NET INDICE.md](NET%20INDICE.md) | **Handoff nuova chat:** [CLAUDE_HANDOFF_NEW_CHAT.md](CLAUDE_HANDOFF_NEW_CHAT.md)

---

## 1. Obiettivo del progetto

Costruire un **documento di contesto unificato per AI tutor** (estendendo l'approccio già avviato in `NET UNICO MODULE 2.md` anche al Modulo 1 e al resto del Modulo 2) che permetta a ChatGPT (o qualsiasi altra AI) di spiegare passo-passo e personalizzare il ripasso sulle difficoltà dello studente, rimanendo **fedele al corso reale 2026/27** e **calibrato sul formato d'esame**.

Il problema che questo documento risolve è evitare i due errori tipici di un'AI lasciata alle sole slide:
1. **Sovra-approfondimento fuori programma**: trattare tutte le slide con lo stesso peso o scendere in dettagli matematici/implementativi/fisici che i docenti hanno esplicitamente saltato a voce.
2. **Perdita dei segnali didattici d'aula**: ignorare le frasi-chiave del professore nelle registrazioni (*"ragazzi questa è una domanda d'esame"*, *"questo non lo chiedo"*, *"questo lo chiedo"*, *"saltiamo questa architettura"*, *"ricordatevi questa distinzione"*) e i suoi esempi numerici/topologici fatti alla lavagna.

---

## 2. Gerarchia delle fonti e regole di filtraggio

Ogni informazione inclusa nel futuro documento dovrà seguire rigorosamente questa priorità:

| Livello | Fonti | Ruolo e regola d'uso |
| :--- | :--- | :--- |
| **1 — Autorità primaria (Perimetro, Enfasi, Esclusioni)** | Trascrizioni **`qwen3-asr-1.7b`** (`Assets/TRANSCRIPTION NETWORK/`, L01–L13, L15 + futura L16), lavagne **`NI_L1`–`NI_L7`**, slide ufficiali **`01`–`04`** e **`NI00`–`NI04`** | Decidono **cosa entra**, **con quale profondità**, **cosa è esplicitamente escluso** e quali analogie/esempi numerici usano i docenti in aula. |
| **2 — Supporto esplicativo secondario (Solo filtrato dal Livello 1)** | **`NI_Notebook.pdf`** (Modulo 2) e **`Assets/Bible of Network Infrastructures-3.pdf`** (A.A. 2025/26, 180 pp.) | Usati per rendere fluide le spiegazioni, collegare i concetti e colmare buchi di registrazione (in particolare **L14 del 04/12**, senza audio ma con lavagna `NI_L7`). **Regola ferrea:** se un dettaglio compare in `Bible-3` o `NI_Notebook.pdf` ma è stato saltato o ridimensionato in aula (Livello 1), NON va espanso. |
| **3 — Calibrazione d'esame e trappole** | **`Assets/TESTEXAMSECC/`** (`Tests.pdf`, `secondIntermediateTest.md`, `Risposte QUIZ II Parte.pdf`, `test-optical-network-2023.pdf`, `Exam_-_questions-1...`, `Raccolta Domande...`) + annunci ufficiali in `L8`/`L12`/`L15` | Usati per tarare stile delle domande, distrattori tipici e verifiche logiche. Eventuali conflitti storici (es. risposte errate in vecchi quiz vs feedback corretto Moodle o modifiche 2026/27) vanno risolti e segnalati esplicitamente. |
| **4 — Dubbi e bozze dello studente** | `FIRST MODULE/NET LESSON *.md`, `SECOND MODULE/NET LESSON *.md` / `LEZIONE 12.md`, `NET UNICO.md` | Usati per intercettare i punti ostici reali dello studente e le domande fatte in classe. |

---

## 3. Modalità d'esame estratte e calibrazione didattica

Le modalità seguenti sono estratte direttamente da [NI00 - TNet module introduction.pdf](<Assets/SLIDES/SECOND MODULE/NI00 - TNet module introduction.pdf>) (pp. 2–7) e dalle trascrizioni `qwen3` (`L07`, `L08`, `L15`), integrate con [Roadmap Modulo 2](Assets/Network_Infrastructures_Module2_Study_Roadmap.md) e [Method Charter](Assets/Network_Infrastructures_Module2_Study_Method_Charter.md):

### Struttura ufficiale dei punteggi (`NI00` p. 7 + `L07`/`L08`/`L15`)

| Componente | Finestra Jan/Feb 2027 | Da Marzo 2027 in poi | Dettagli verificati (`NI00` / `L07` / `L08` / `L15`) |
| :--- | :---: | :---: | :--- |
| **Intermediate quizzes** *(Access + Transport)* | **fino a +2 bonus** | *(non attivi)* | **Mod. 1 (Prof.ssa Cuomo):** 2 quiz intermedi (`0.5` pt ciascuno per `L07`, tot. `1` pt). **Mod. 2 (Prof. Polverini):** 1 quiz di autovalutazione **venerdì 18 dicembre 2026** a fine ultima lezione (in presenza su Moodle con laptop, stessa struttura di Mod. 1; copre tutto fino a **L15**, **escluso** quanto spiegato il 18/12 — `L15` righe 9–13). |
| **Katharà Labs** | **max +16 punti** | **max +16 punti** | Homework di dicembre (max 16 pt, validi per il primo tentativo invernale) oppure prova pratica live da **1.5h** in sede d'esame (`L08`). |
| **Access Networks (Mod. 1)** | **max +6 punti** | **max +6 punti** | Domanda aperta scritta (condivide i **40 min totali** di teoria scritta con Transport). |
| **Transport Networks (Mod. 2)** | **max +6 punti** | **max +6 punti** | **1 domanda aperta** scritta, **limite stretto di 1 pagina**, **20 minuti consigliati** (`NI00` p. 3, `L08`). |
| **Katharà Quiz (teoria lab)** | **max +4 punti** | **max +4 punti** | Quiz teorico a risposta multipla sui concetti affrontati nelle sessioni Katharà. |

- **Calendario finale semestre (`L15` righe 9–13):** lunedì **14 dicembre** seminario NAMEX (public peering / route server); venerdì **18 dicembre** ultima lezione del semestre + quiz intermedio Mod. 2 a fine lezione; lunedì **21 dicembre** nessuna lezione.
- **Appelli proposti (`NI00` p. 6, *To Be Confirmed*):** `14 January 2027`, `17 February 2027`, `14 June 2027`, `13 July 2027`, `16 September 2027`.
- **Esempi letterali forniti dal docente (`NI00` p. 3 & `L08`):**
  - *Domanda aperta:* *"What are the main differences between first- and second-generation optical networks? Address multiplexing, electronics, fiber types, light sources, and amplification."* (Mostra che il prof dà sotto-punti guida precisi e pretende sintesi completa entro 1 pagina / 20 min.)
  - *MCQ:* *"In an all-optical network, which function is not available? (a) wavelength conversion; (b) adding/dropping client signals; (c) wavelength multiplexing; (d) 1R regeneration."*

### Architettura e formato del contesto per ChatGPT (Tutor Interattivo Adattivo)

1. **Separazione Modulo 1 / Modulo 2 (limiti di contesto ChatGPT):**
   - Non creare un singolo file gigantesco da >150 KB: produrre **due contesti principali** (es. `MOD1_AI_CONTEXT.md` per Access Networks e `MOD2_AI_CONTEXT.md` evolvendo `NET UNICO MODULE 2.md` per Transport Networks), preceduti ciascuno da un blocco breve (~30 righe) con le regole di tutoring adattivo per ChatGPT (spiega passo-passo, approfondisci dove lo studente fa domande, ferma sui limiti `OMITTED`, proponi varianti numeriche).
2. **Template fisso ad alta densità per ogni micro-blocco didattico:**
   - **Header & Scope Tag:** `[P1/P2/P3/OMITTED]` + fonti esatte (`Lxx`, `NI0x slide y`, `NI_Lz p. w`).
   - **Catena causale densa (in inglese tecnico d'esame):** `Problem → Motivation → Architecture → Mechanism → Constraints → Trade-offs`.
   - **Segnali d'aula & trappole MCQ:** citazioni/riassunti delle frasi del docente dalle trascrizioni `qwen3` (*"domanda d'esame"*, *"skip"*, *"forget"*) e confini netti tra layer.
   - **Esempio canonico svolto:** esatto scenario numerico o topologico della lavagna (riutilizzabile da ChatGPT per esercizi con numeri cambiati).
   - **Mini-check d'esame:** 1 domanda aperta (calibrata su max 1 pagina / 20 min) + 2–3 MCQ calibrate su `TESTEXAMSECC/`.
3. **Per la domanda aperta (`40 min` totali = `20 min` Mod. 1 + `20 min` Mod. 2, max 1 pagina):**
   - Ogni blocco `P1` deve avere i sotto-punti chiave pronti per costruire una risposta concisa senza digressioni fuori programma.
4. **Per i quiz MCQ (`10 MCQ in 15 min`, ~90 secondi a domanda, + Katharà Quiz `4 pt`):**
   - Evidenziare in blocchi dedicati **distinzioni nette, confini di visibilità tra layer e trappole tipiche da risposta multipla** (es. funzioni impossibili in all-optical, propagazione `FDI/BDI` tra sottoreti `O/E/O`, significato locale delle label MPLS su singolo link vs porta).
   - *Nota:* la parte pratica Katharà + quiz di laboratorio resta separata in `LABORATORY/NETWORK LAB CODICI UNICO.md` e `NETWORK LAB TEORIA UNICO.md` (richiamata solo come prerequisito minimo dove serve).
5. **Lingua e terminologia:**
   - Terminologia tecnica, definizioni, domande modello e risposte d'esame in **inglese** (allineato a slide, esame e `NET UNICO.md`), con eventuali chiarimenti o tag di navigazione utili allo studio.

---

## 4. Criteri di selezione delle immagini e Piano Visuale/SVG ("Best-of-Breed")

Il contesto dovrà gestire la parte visiva su **due livelli complementari** (uno per ChatGPT in chat testuale, uno per lo studio visivo e i futuri SVG in Obsidian):

1. **Livello A — Dentro i contesti per ChatGPT:** ogni figura concettuale importante va resa con **diagrammi ASCII e tabelle compatte**, così ChatGPT legge topologie, versi delle frecce e stack protocollari direttamente dal testo senza perdere nulla.
2. **Livello B — Tabella "Visual & SVG Plan" (per Obsidian e creazione SVG):** per ogni concetto chiave si sceglie **una sola figura migliore** secondo questa scala, indicando anche cosa resta da disegnare:
   - **1ª scelta (`NI_Notebook.pdf` / slide `01`–`04`, `NI00`–`NI04`):** quando serve precisione su stack protocollari, campi di header o schemi di dispositivi (`OLT`/`OADM`/`OXC`, `OTN`, `FIB/LFIB`, `L3VPN`).
   - **2ª scelta (Lavagne `NI_L1`–`NI_L7`):** quando lo schizzo d'aula cattura l'esempio numerico/topologico esatto d'esame (triangolo `A–B–C`, banda `ODU/OTU/OCh/OMS/OTS` e `129` allarmi, pipe annidate MPLS `S=0/1`, topologie BGP).
   - **3ª scelta (`Assets/NET PIC/*.svg` già esistenti o `[TODO SVG]` da creare):** quando la figura originale è scura, troppo piccola o ambigua; in tal caso la tabella segna esplicitamente **`[TODO SVG]`** specificando nodi, layer, frecce, etichette e scopo didattico.

**Regole di qualità per ogni immagine scelta o pianificata:**
- **Una sola figura migliore per concetto** (niente duplicati dello stesso schema da slide + notebook + SVG).
- **Provenienza e scopo esplicito**: indicare sempre fonte (`slide / pagina notebook / lavagna + data`) e *che cosa deve saper leggere o dimostrare lo studente guardando quella figura*.
- **Verifica di leggibilità e fedeltà**: controllare visivamente che etichette, versi delle frecce, notazione e numeri coincidano con la versione 2026/27 (segnalando eventuali differenze rispetto a `Bible-3`).

---

## 5. Piano operativo (Bozza fino a L15 → Integrazione L16)

1. **Fase 1 (Ora — fino a L15):**
   - Passare in rassegna `L01`–`L07` (Mod. 1) e `L08`–`L13`, `L15` (Mod. 2) usando i segnali già estratti in [CLAUDE_HANDOFF_NEW_CHAT.md](CLAUDE_HANDOFF_NEW_CHAT.md) per fissare esclusioni, *"domande d'esame"* ed esempi numerici.
   - Ricostruire **L14 (`04/12`)** allineando `NI_L7-2026-12-04.pdf` + `NI03`/`NI04` + `NI_Notebook.pdf` / `Bible-3` (e verificando il ponte iniziale fatto in `L15`).
   - Produrre la **bozza completa** (`MOD1_AI_CONTEXT.md` + aggiornamento/estensione `MOD2` di `NET UNICO MODULE 2.md`) + il **Visual & SVG Plan** (`figure scelte` + `[TODO SVG]`).
2. **Fase 2 (Post-L16, 14–18 dicembre):**
   - Trascrivere con `qwen3-asr-1.7b` il seminario NAMEX (`14/12`) e la lezione finale (`18/12`) e integrare i relativi blocchi e segnali finali senza riscrivere da zero la bozza.
