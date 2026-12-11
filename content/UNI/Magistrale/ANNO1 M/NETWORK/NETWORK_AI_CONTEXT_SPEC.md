# Network Infrastructures — Specifica del Documento di Contesto AI (2026/27)

> **Stato:** Documento di **intenzioni e specifiche architetturali** (da NON eseguire ancora).  
> **Trigger di esecuzione:** Dopo la raccolta e trascrizione `qwen3-asr-1.7b` delle ultime lezioni del Modulo 2 (**L15 del 11/12/2026** e **L16 della settimana successiva**) e l'allineamento finale con la lavagna **L14 (`NI_L7-2026-12-04.pdf`)**.  
> **Mappa completa dei file:** [NET INDICE.md](NET%20INDICE.md)

---

## 1. Obiettivo del progetto

Costruire un **documento di contesto unificato per AI tutor** (estendendo l'approccio già avviato in [NET UNICO MODULE 2.md](<SECOND MODULE/NET UNICO MODULE 2.md>) anche al Modulo 1 e al resto del Modulo 2) che permetta a qualsiasi AI di spiegare e interrogare lo studente in modo **fedele al corso reale 2026/27** e **calibrato sul formato d'esame**.

Il problema che questo documento risolve è evitare i due errori tipici di un'AI lasciata alle sole slide:
1. **Sovra-approfondimento fuori programma**: trattare tutte le slide con lo stesso peso o scendere in dettagli matematici/implementativi/fisici che i docenti hanno esplicitamente saltato a voce.
2. **Perdita dei segnali didattici d'aula**: ignorare le frasi-chiave del professore nelle registrazioni (*"ragazzi questa è una domanda d'esame"*, *"questo non lo chiedo"*, *"questo lo chiedo"*, *"saltiamo questa architettura"*, *"ricordatevi questa distinzione"*) e i suoi esempi numerici/topologici fatti alla lavagna.

---

## 2. Gerarchia delle fonti e regole di filtraggio

Ogni informazione inclusa nel futuro documento dovrà seguire rigorosamente questa priorità:

| Livello | Fonti | Ruolo e regola d'uso |
| :--- | :--- | :--- |
| **1 — Autorità primaria (Perimetro, Enfasi, Esclusioni)** | Trascrizioni **`qwen3-asr-1.7b`** (`Assets/TRANSCRIPTION NETWORK/`, L01–L13 + future L15–L16), lavagne **`NI_L1`–`NI_L7`**, slide ufficiali **`01`–`04`** e **`NI00`–`NI04`** | Decidono **cosa entra**, **con quale profondità**, **cosa è esplicitamente escluso** e quali analogie/esempi numerici usano i docenti in aula. |
| **2 — Supporto esplicativo secondario (Solo filtrato dal Livello 1)** | **`NI_Notebook.pdf`** (Modulo 2) e **`Assets/Bible of Network Infrastructures-3.pdf`** (A.A. 2025/26, 180 pp.) | Usati per rendere fluide le spiegazioni, collegare i concetti e colmare buchi di registrazione (in particolare **L14 del 04/12**, senza audio ma con lavagna `NI_L7`). **Regola ferrea:** se un dettaglio compare in `Bible-3` o `NI_Notebook.pdf` ma è stato saltato o ridimensionato in aula (Livello 1), NON va espanso. |
| **3 — Calibrazione d'esame e trappole** | **`Assets/TESTEXAMSECC/`** (`Tests.pdf`, `secondIntermediateTest.md`, `Risposte QUIZ II Parte.pdf`, `test-optical-network-2023.pdf`, `Exam_-_questions-1...`, `Raccolta Domande...`) + annunci ufficiali in `L8`/`L12` | Usati per tarare stile delle domande, distrattori tipici e verifiche logiche. Eventuali conflitti storici (es. risposte errate in vecchi quiz vs feedback corretto Moodle o modifiche 2026/27) vanno risolti e segnalati esplicitamente. |
| **4 — Dubbi e bozze dello studente** | `FIRST MODULE/NET LESSON *.md`, `SECOND MODULE/NET LESSON *.md` / `LEZIONE 12.md`, `NET UNICO.md` | Usati per intercettare i punti ostici reali dello studente e le domande fatte in classe. |

---

## 3. Modalità d'esame estratte e calibrazione didattica

Le modalità seguenti sono estratte direttamente da [NI00 - TNet module introduction.pdf](<Assets/SLIDES/SECOND MODULE/NI00 - TNet module introduction.pdf>) (pp. 2–7) e dall'apertura della Lezione 8 ([network lesson 08 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 08 (qwen3).md>)), integrate con [Roadmap Modulo 2](Assets/Network_Infrastructures_Module2_Study_Roadmap.md) e [Method Charter](Assets/Network_Infrastructures_Module2_Study_Method_Charter.md):

### Struttura ufficiale dei punteggi (`NI00` p. 7 + `L08`)

| Componente | Finestra Jan/Feb 2027 | Da Marzo 2027 in poi | Dettagli verificati (`NI00` / `L08`) |
| :--- | :---: | :---: | :--- |
| **Intermediate quizzes** *(Access + Transport)* | **fino a +2 bonus** | *(non attivi)* | **Mod. 1 (Prof.ssa Cuomo):** 2 quiz intermedi. **Mod. 2 (Prof. Polverini):** 1 quiz di autovalutazione il **18 dicembre 2026** (in presenza su Moodle, **10 MCQ in 15 min**, max **+1 punto bonus** valido in Jan/Feb). |
| **Katharà Labs** | **max +16 punti** | **max +16 punti** | Homework di dicembre (max 16 pt, validi per il primo tentativo invernale) oppure prova pratica live da **1.5h** in sede d'esame (`L08`). |
| **Access Networks (Mod. 1)** | **max +6 punti** | **max +6 punti** | Domanda aperta scritta (condivide i **40 min totali** di teoria scritta con Transport). |
| **Transport Networks (Mod. 2)** | **max +6 punti** | **max +6 punti** | **1 domanda aperta** scritta, **limite stretto di 1 pagina**, **20 minuti consigliati** (`NI00` p. 3, `L08`). |
| **Katharà Quiz (teoria lab)** | **max +4 punti** | **max +4 punti** | Quiz teorico a risposta multipla sui concetti affrontati nelle sessioni Katharà. |

- **Appelli proposti (`NI00` p. 6, *To Be Confirmed*):** `14 January 2027`, `17 February 2027`, `14 June 2027`, `13 July 2027`, `16 September 2027`.
- **Esempi letterali forniti dal docente (`NI00` p. 3 & `L08`):**
  - *Domanda aperta:* *"What are the main differences between first- and second-generation optical networks? Address multiplexing, electronics, fiber types, light sources, and amplification."* (Mostra che il prof dà sotto-punti guida precisi e pretende sintesi completa entro 1 pagina / 20 min.)
  - *MCQ:* *"In an all-optical network, which function is not available? (a) wavelength conversion; (b) adding/dropping client signals; (c) wavelength multiplexing; (d) 1R regeneration."*

### Come calibrare le spiegazioni su questo formato

1. **Per la domanda aperta (`40 min` totali = `20 min` Mod. 1 + `20 min` Mod. 2, max 1 pagina):**
   - Per ogni macro-tema bisogna avere una **catena causale sintetica e ricostruibile** (`Problema → Motivazione → Architettura → Meccanismo → Vincoli → Trade-off`), capace di centrare tutti i sotto-punti richiesti dalla traccia senza perdersi in digressioni.
2. **Per i quiz MCQ (`10 MCQ in 15 min`, ~90 secondi a domanda, + Katharà Quiz `4 pt`):**
   - Evidenziare in blocchi dedicati **distinzioni nette, confini di visibilità tra layer e trappole tipiche da risposta multipla** (es. funzioni impossibili in all-optical, propagazione `FDI/BDI` tra sottoreti `O/E/O`, significato locale delle label MPLS su singolo link vs porta).
   - *Nota:* la parte pratica Katharà + quiz di laboratorio resta separata in `LABORATORY/NETWORK LAB CODICI UNICO.md` e `NETWORK LAB TEORIA UNICO.md` (richiamata solo come prerequisito minimo dove serve).
3. **Sistema di etichette di priorità e segnali d'aula:**
   - Ogni argomento/slide nel contesto dovrà riportare il livello di priorità (**`P1` Core / Da saper spiegare e applicare**, **`P2` Da riconoscere e riassumere**, **`P3` Solo contesto/intuizione**, **`OMITTED` Escluso esplicitamente**).
   - Sezione esplicita di **"Segnali d'aula e frasi chiave del docente"** estratta dalle trascrizioni `qwen3` (ogni *"domanda d'esame"*, *"non lo chiedo"*, *"questo lo chiedo"*, errori frequenti segnalati in aula).
4. **Lingua e terminologia:**
   - Terminologia tecnica, definizioni, domande modello e risposte d'esame in **inglese** (allineato a slide, esame e `NET UNICO.md`), con eventuali chiarimenti o tag di navigazione utili allo studio.

---

## 4. Criteri di selezione delle immagini e dei diagrammi ("Best-of-Breed")

Invece di accumulare tutte le immagini disponibili o appesantire il contesto con screenshot duplicati, il documento finale dovrà **selezionare solo l'immagine didatticamente più chiara** per ogni singolo meccanismo o topologia, seguendo questa scala di scelta:

1. **Figure pulite da `NI_Notebook.pdf` o dalle slide ufficiali (`01`–`04`, `NI00`–`NI04`)**:
   - Da preferire quando serve vedere con precisione **stack protocollari, architetture multi-layer, campi di header o schemi di dispositivi** (es. `OLT`/`OADM`/`OXC`, incapsulamento `OTN`, doppio piano `FIB/LFIB`, `L3VPN`).
2. **Lavagne del professore (`NI_L1`–`NI_L7`)**:
   - Da preferire quando lo schizzo d'aula cattura **l'esempio numerico o il ragionamento passo-passo esatto** su cui si baserà l'esame (es. triangolo `A–B–C`, banda orizzontale `ODU/OTU/OCh/OMS/OTS` e conteggio dei `129` allarmi, pipe annidate MPLS `S=0/1`, scenari BGP).
3. **Diagrammi SVG vettoriali ad alta leggibilità (`Assets/NET PIC/net-l*.svg`)**:
   - Da preferire quando la figura originale delle slide/lavagna è poco leggibile (screenshot scuri, testo piccolo, freccia ambigua) o quando un SVG dedicato sintetizza meglio il flusso causale.
4. **Diagrammi ASCII + tabelle compatte (per compatibilità multi-piattaforma)**:
   - Se si genera una versione *single-file* portabile per chat AI senza allegati immagine (stile `NET UNICO MODULE 2.md`), ogni figura chiave va accompagnata da una resa ASCII/tabellare autonoma, mantenendo comunque l'indice/link ai visual originali selezionati per lo studio in Obsidian.

**Regole di qualità per ogni immagine scelta:**
- **Una sola figura migliore per concetto** (niente duplicati dello stesso schema da slide + notebook + SVG).
- **Provenienza e scopo esplicito**: indicare sempre fonte (`slide / pagina notebook / lavagna + data`) e *che cosa deve saper leggere o dimostrare lo studente guardando quella figura*.
- **Verifica di leggibilità e fedeltà**: controllare visivamente che etichette, versi delle frecce, notazione e numeri coincidano con la versione 2026/27 (segnalando eventuali differenze tra anno precedente e quest'anno).

---

## 5. Piano operativo quando sarà il momento (Post-L16)

1. **Completamento input**: acquisire e trascrivere con `qwen3-asr-1.7b` le ultime registrazioni (**L15** dell'11/12 e **L16** della settimana successiva) e raccogliere eventuali nuove slide/lavagne (`NI_L8+`).
2. **Estrazione segnali dalle trascrizioni**: passare in rassegna sistematica `L01`–`L07` (Modulo 1) e `L08`–`L16` (Modulo 2) per estrarre esclusioni esplicite, *"domande d'esame"*, esempi numerici e priorità reali.
3. **Ricostruzione mirata di L14 (`04/12`)**: allineare `NI_L7-2026-12-04.pdf` + slide `NI03`/`NI04` + `NI_Notebook.pdf` / `Bible-3` (senza introdurre parti non confermate dalle lavagne/slide).
4. **Selezione visuale**: scegliere il set minimo ad alto valore didattico tra `NI_Notebook.pdf`, slide ufficiali, `NI_L1`–`NI_L7` e `Assets/NET PIC/*.svg`.
5. **Output finale**: produrre/aggiornare il contesto AI unificato (Modulo 1 + Modulo 2 completi), pronto per essere dato in pasto a qualsiasi tutor AI per spiegazioni calibrate e simulazioni d'esame mirate.
