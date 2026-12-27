 # Cryptography — Exam Roadmap v2
**6 dicembre 2026 · Copertura aggiornata il 22 dicembre · Sapienza, Prof. Daniele Venturi · Appello 12 gennaio 2027**

## 1. Obiettivo e vincoli
- Al 6 dicembre: M3 blocco 6 su 12; M0–M2 già affrontati; M1–M2: teoria compresa, pochi esercizi (T dichiarato, P/E da verificare). Tempo medio per microblocco non ancora noto. I microblocchi vengono generati dinamicamente, non sono unità temporali equivalenti.
- Fonti per i moduli — [compendio L1–20](<../crittografia unico.md>), [indice e fonti L21–23](<../CR INDICE.md>), [metodo](Cryptography_Study_Method_Charter.md) e [esercizi](Cryptography_Exam_Exercise_Index.md).
- Al 22 dicembre L21 ha slide locali e attende la trascrizione. Per L22–23 è disponibile il programma del docente. La Parte VII del compendio resta una fonte secondaria del 2025/26.
**Priorità al 22 dicembre 2026.** Lo studente ha spostato Network a febbraio 2027, con giorno da confermare. Fino allo scritto del 12 gennaio la priorità è Cryptography. In caso di conflitto proteggere prima le prove A, i tentativi B e le due simulazioni.

- Massimo 5 ore di studio al giorno senza lezioni, inclusi sabato e domenica; 24,25,31 dicembre e 1 gennaio completamente liberi. Dal 22 dicembre al 13 gennaio non sono previste attività di Network.
- Termine studio **4 gennaio**: teoria, giochi, prove fondamentali e almeno un esercizio rappresentativo per famiglia principale già affrontati. Dal 5 all'11 soltanto ripasso, esercizi nuovi su temi già visti e simulazioni.
- Esame scritto: tre parti, un esercizio e una domanda teorica per parte; 3h secondo roadmap precedente.

## 2. Moduli e priorità
| Modulo | Lezioni / fonte | Competenza essenziale | Quesiti indice |
|---|---|---|---|
| M3 | L4–5, Part I §4 | negligible, PPT, OWF, indistinguishability e riduzione | E03 |
| M4 | L5–6, Part II | PRG, hybrid stretch, OWP route, hard-core, PRG-OTP | E04, E05 extra |
| M5 | L7 | PRF, lazy sampling, CPA, nonce collisions | E06–07 |
| M6 | L8 | GGM e multiple PRG lemma, proof skeleton | E08, solo dopo verifica |
| M7 | L9–10 | PRP, attacchi Feistel, 3-round, CTR | E09–10 |
| M8 | L11 | UF-CMA, PRF-MAC, CBC-MAC FIL/VIL | E11–12 |
| M9 | L12–13 | CCA, AUTH, EtM, due riduzioni; attacchi | E13–14 |
| M10 | L13–14, Part IV | collision resistance, FIL e strengthened VIL MD | E15–16, quest'ultimo dopo DL |
| M11 | L14–16, Part V | number theory, DL/CDH/DDH, RSA/TDP, ElGamal CPA e attacco CCA | E17–21 |
| M12 | L17–18, Parte V §4 e L18–19, Parte VI §1 | HPS, PKE IND-CCA e Cramer–Shoup. Dalla slide 13 di L18, firme UF-CMA, RSA, FDH e ROM | E27 per HPS, E23 o E22 per firme |
| M13 | L19 slide 6–14 e L20, Parte VI §§2–3 | Identificazione, protocolli Σ, Fiat–Shamir, HVZK, special soundness e Schnorr | E24 dopo verifica, primo passo della prova di sicurezza passiva |
| M14 | L21–23, dettaglio provvisorio | L21 reticoli, SIS/LWE, Regev e Fujisaki–Okamoto. L22 esercitazione. L23 trapdoor per reticoli, applicazioni e ZK per NP | Preferire una traccia pertinente di L22 quando disponibile. E26 solo dopo verifica |

### 2.1 Come preparare le dimostrazioni

Queste priorità di studio derivano dalle sezioni A–C del [compendio](<../crittografia unico.md>) e dall’[indice degli esercizi](Cryptography_Exam_Exercise_Index.md). Una prova omessa a lezione può comunque servire all’esame. Le lettere descrivono il lavoro da fare e restano separate dalla valutazione T/P/E e dagli stati delle fonti nell’indice.

- **A · Da ricostruire** — Chiudi gli appunti e scrivi ipotesi, tesi e passaggi decisivi. Controlla dove usi ciascuna ipotesi.
- **B · Da tentare** — Parti dalla consegna senza leggere la soluzione. La colonna comprende esercizi del docente e richiami consigliati per il ripasso.
- **C · Enunciato e intuizione** — Spiega il risultato, le condizioni e a cosa serve. Rinvia i dettagli tecnici della prova.
- **D · Approfondimento** — Recupera i dettagli solo se servono per un esercizio o se il docente li richiede.
- **Pending · Da verificare** — Manca una fonte per stabilire il livello richiesto. Un trattino indica che non è stata individuata una voce specifica.

| Modulo | A · Ricostruire | B · Tentare | C · Enunciato e intuizione | D · Approfondimento |
|---|---|---|---|---|
| M0 · Prerequisiti | — | Richiamo di probabilità condizionata e XOR se necessario | — | — |
| M1 · Segretezza perfetta | Sicurezza di OTP e limite di Shannon sulla dimensione della chiave | Equivalenza con il gioco di L2 ed E01 | Equivalenza probabilistica di L1, Thm. 1.1, e secondo limite di Shannon | — |
| M2 · MAC statistici ed estrattori | MAC da indipendenza a coppie e Leftover Hash Lemma | E02 e confronto tra le due definizioni di MAC one-time | Limite sulla chiave dei MAC t-time | Refresh ed estrattori multi-source |
| M3 · Fondamenti | Struttura di una riduzione e transitività dell’indistinguibilità | E03 sulle funzioni trascurabili e la disuguaglianza triangolare | Modello PPT | Formalismo delle macchine di Turing |
| M4 · PRG | Costruzione da OWP e predicato hard-core, estensione ibrida e PRG-OTP | L10, esercizio 2a prima di 2b | Teorema generale OWF → PRG e proprietà hard-core di Goldreich–Levin | — |
| M5 · PRF | Prova CPA con funzione casuale e gestione delle collisioni dei nonce | L7 e quesiti PRF di L10 | Limite della costruzione black-box di PKE da PRF | — |
| M6 · GGM | Lemma sui PRG multipli e argomento ibrido GGM | Ricostruire il Claim 8.1 | — | — |
| M7 · PRP e modalità | Lemma sui due round, prova PRP a tre round e CPA di CTR | Primo passaggio della prova CTR di L10 | Sicurezza CPA di CBC, CFB e OFB nelle condizioni viste | Prova SPRP a quattro round |
| M8 · MAC computazionali | Sicurezza UF-CMA di PRF-MAC | CBC-MAC a lunghezza fissa, slide 22 di L11 | Risultato su E-CBC-MAC a lunghezza variabile | — |
| M9 · Cifratura autenticata | Le due riduzioni di Encrypt-then-MAC | E13–14 | Distinguere il risultato generale dai casi particolari | — |
| M10 · Hash | Merkle–Damgård a lunghezza fissa e variabile con rafforzamento | E15 dopo controllo del testo | Resistenza alle collisioni degli alberi di Merkle e risultato su Davies–Meyer | Protocollo di inclusione negli alberi di Merkle |
| M11 · Chiave pubblica | Relazioni tra le ipotesi DH e prova CPA di ElGamal | E17 e un esercizio pertinente tra E18–20 | Risultati di teoria dei numeri usati nel corso e costruzione PKE a un bit da TDP | Dettagli sulle curve ellittiche e FHE |
| M12 · HPS e firme | Sequenza dei giochi IND-CCA da HPS e prova UF-CMA di FDH nel ROM | E27, poi E23 o E22 dopo verifica | Ruolo delle condizioni di universalità e significato della perdita nella riduzione FDH | Analisi concreta dettagliata della perdita |
| M13 · Identificazione | Prova di Fiat–Shamir, proprietà di Schnorr e primo passo della sicurezza passiva | Generalizzare il passaggio ibrido di L20. E24 se verificato | Ruolo di HVZK e special soundness | Identificazione attiva e formalismo generale degli estrattori di conoscenza |
| M14 · L21–23 | Pending | Tracce L22 da acquisire. E26 solo dopo verifica | Prima lettura di L21 su reticoli, SIS/LWE, Regev e Fujisaki–Okamoto | — |

**L1 e L2.** Nella [trascrizione di L1](<TRANSCRIPTION/CR LESSON 1 Transcripted.md>) alle righe 415–421 il docente indica che non proporrebbe la dimostrazione del Thm. 1.1 come domanda teorica. L’equivalenza con il gioco assegnata in L2 resta un esercizio B.

**Pending al 22 dicembre.** Per M8 verificare le indicazioni orali di L11, mantenendo l’esercizio della slide 22. Per M13 cercare il completamento della prova tramite rewinding. Per M14 confrontare L21 con la trascrizione, identificare gli esercizi di L22 e verificare quali prove su trapdoor e ZK per NP siano svolte in L23. Riclassificare solo le voci documentate. M0 è un richiamo trasversale, senza un nuovo blocco in agenda.

La mappa segue le fonti disponibili al 22 dicembre. L20 documenta il primo passo della prova di sicurezza passiva. Verificare il rewinding nella registrazione prima di attribuirlo a L21. LPN e IBE restano da confermare.

## 3. Calendario — ore nominali effettive (pause escluse)

Dal 22 dicembre il calendario di Crypto segue la revisione 6 approvata in Study Kit. M12–M14 hanno priorità media. Per la copertura aggiornata usare il §2.

### 7–13 dicembre: Network prioritario
| Data | Crypto h | Attività |
|---|---:|---|
| Lun 7 | 0 | Network |
| Mar 8 | 2 | M3 blocchi dal punto raggiunto, active recall; misurare durata reale |
| Mer 9 | 0 | Network / lezioni |
| Gio 10 | 2 | M3, tentativo E03; misurare ritmo e ritarare M4–M7; se incompleto carry-over il 14–15 |
| Ven 11–dom 13 | 0 | Homework Network |
| Totale | 4 | M3 da chiudere se possibile |

### 14–21 dicembre: lezioni ancora in corso
| Data   | Crypto h | Obiettivo / esercizio                                                                                         |
| ------ | -------: | ------------------------------------------------------------------------------------------------------------- |
| Lun 14 |        1 | Recall M3 e carry-over                                                                                        |
| Mar 15 |        5 | M4 PRG, stretch, hybrid, E04                                                                                  |
| Mer 16 |        3 | M4 hard-core, OWP→PRG, PRG-OTP; prova autonoma                                                                |
| Gio 17 |        5 | M5 PRF, CPA e PRF-OTP; E06 (selezione)                                                                        |
| Ven 18 |        3 | M6 GGM, prova e E08 se verificato                                                                             |
| Sab 19 |        4 | M7 PRP/Feistel/CTR, E09                                                                                       |
| Dom 20 |        2 | Diagnosi M1–M2: E01 (perfect secrecy) ed E02 (MAC/LHL), proof skeletons e correzione; resto del giorno libero |
| Lun 21 |        1 | Checkpoint M3–M7, controllo ultime lezioni                                                                    |
| Totale |       24 | Fondazioni e parte principale SKE + recupero M1–M2                                                            |


### 22 dicembre–4 gennaio · Completamento del programma

| Data | Ore Crypto | Attività prevista |
|---|---:|---|
| Mar 22 dic | 5 | M8 UF-CMA, CBC-MAC. E11 o E12 |
| Mer 23 dic | 5 | Mattina, 3 h di M7 (L9–10) su PRP, Feistel e CTR con schema delle prove. Pomeriggio, 1 h di M6 per E08 (iii), prova GGM senza appunti e correzione, poi 1 h di M9 per le definizioni di CCA e AUTH e l’introduzione a EtM |
| Gio 24 dic | 0 | Riposo |
| Ven 25 dic | 0 | Riposo |
| Sab 26 dic | 4 | M10 CRH, fixed/variable MD e riduzione. E15 solo se tempo |
| Dom 27 dic | 4 | M11 number theory, gruppi, moduli, E17. Verifica M6–M7, ricostruisci GGM e CTR e annota i punti aperti |
| Lun 28 dic | 5 | M11 DL/CDH/DDH, QR, KE e E18. Ripeti senza appunti una prova A di M11 e confrontala con le fonti |
| Mar 29 dic | 5 | M11 RSA/TDP/ElGamal, CPA/CCA. E19 e/o E20. Correggi il tentativo M11 e ripeti il passaggio più debole |
| Mer 30 dic | 5 | M12 HPS e Cramer–Shoup, E27, poi introduzione alle firme. Correggi E27 e prepara lo schema di FDH per il 2 gennaio |
| Gio 31 dic | 0 | Riposo |
| Ven 1 gen | 0 | Riposo |
| Sab 2 gen | 5 | M12 FDH nel ROM, E23 se verificato. M13 identificazione, Fiat–Shamir e Schnorr, E24 se verificato. Ricostruisci una prova A di M13 e registra le lacune |
| Dom 3 gen | 5 | M14 L21 reticoli e PKE, L23 trapdoor e ZK per NP secondo fonti disponibili. Pratica L22 o E26 se verificati. Consolida M14 sulle fonti disponibili e annota i punti da verificare |
| Lun 4 gen | 5 | 4 h di M9 per completare CCA e AUTH, ricostruire le due riduzioni EtM e svolgere una selezione di E13–14. 1 h per la verifica mista e il bilancio T/P/E prima dei mock |
| **Totale** | **48** | Verifica della copertura entro il 4 gennaio |

## 4. Ripasso 5–11 gennaio

| Data | Ore Crypto | Attività prevista |
|---|---:|---|
| Mar 5 gen | 5 | Simulazione A, 3h senza aiuti, 1h correzione. Classifica gli errori del mock A e scegli due quesiti da rifare |
| Mer 6 gen | 4 | Error log e ripetizione mirata dei quesiti deboli. Rifai senza aiuti una prova o un esercizio fallito nel mock A |
| Gio 7 gen | 5 | Definizioni, proof skeletons, esercizio nuovo mirato. Rispondi a tempo a una domanda teorica per ciascuna delle tre parti |
| Ven 8 gen | 5 | Simulazione B, 3h senza aiuti, 1h correzione. Confronta gli errori dei due mock e individua quelli ricorrenti |
| Sab 9 gen | 5 | Correzioni e problemi misti. Rifai a tempo il quesito più debole del mock B |
| Dom 10 gen | 4 | Active recall e prove essenziali. Ripeti a voce le prove A ancora incerte e prepara la lista per il ripasso finale |
| Lun 11 gen | 2 | Ripasso leggero, stop anticipato |
| **Totale** | **30** | Due simulazioni e ripasso senza nuovi capitoli |

**12 gennaio 2027 — scritto di Cryptography.** Dal 22 dicembre all’11 gennaio sono previste 78 ore di Crypto, rispetto alle 65 originarie. Delle 13 ore aggiuntive, 7 sono dedicate al completamento del programma e 6 al ripasso. Sono stime di lavoro, da confrontare con i tempi effettivi.

## 5. Come rendere fattibile il programma
- Prima di ogni sessione caricare solo il modulo pertinente e generare microblocchi dinamici, non un numero fisso di spiegazioni.
- Tempo indicativo sessione 4–5h: 10% recall/log, 35–40% intuizione/definizioni, 20–25% dimostrazione, 30–35% esercizi/correzione. Nei giorni brevi ridurre il numero di quesiti, non azzerare il tentativo autonomo.
- In coppia: tentativo individuale, poi confronto, hint progressivi e correzione. Risposte tecniche in inglese; niente soluzione prima del tentativo.
- Scegliere un quesito rappresentativo per famiglia tra E01–E27 e una domanda teorica. Verificare i prerequisiti prima di assegnare un problema misto.
- Calibrazione 8–10 dicembre: registrare separatamente minuti di spiegazione, tentativo e correzione per ogni microblocco, argomento e difficoltà; usare il tempo reale per stimare i moduli successivi, non il mero numero di microblocchi. Se M1–M2 rivelano lacune, usare i richiami iniziali per un nuovo tentativo.
- Checkpoint 10, 18/21, 26, 30 dicembre e 4 gennaio: ciascuno aggiorna T/P/E, ore reali e carry-over. Se un blocco sfora >60–90m, ricalibrare entro la giornata; ridurre ripetizioni o dimostrazioni omesse, non saltare intere famiglie.
- Al checkpoint del 30 dicembre verificare quanto resta di M12 prima di passare a M13. Se manca tempo, rimandare le varianti E22/E25. Conservare il tentativo su HPS e controllare il materiale di L22–23 prima di chiudere M14.
- Entro 4 gennaio, obiettivo minimo: copertura del programma confermato, giochi scritti senza appunti, proof skeletons per le prove core, esercizi autentici rappresentativi affrontati e almeno una verifica mista. Se non raggiunto, rendere esplicito il deficit: una scadenza non equivale a preparazione acquisita. Conservare 5–11 gennaio per consolidamento; valutare la fattibilità dell'appello senza promettere un esito.

## 6. Prompt di sessione
We are following Cryptography Exam Roadmap v2 and Study Method Charter. Today is [date], module [M], remaining [block(s)], available [hours]. Use the latest verified compendium sections and §2.1. Prioritize A and independent B attempts. Keep C concise, defer D and check Pending against new sources. Generate only the next useful microblock, explain in English, intuition before formalization. Require my own attempt and give progressive hints. Select the assigned professor/exam exercise from the Exam Exercise Index, verify its original wording before showing it, do not disclose solutions. End with T/P/E readiness for each student, errors, real hours and next task. Protect the January review week.

## 7. Stato e limiti
La v2 sostituisce il calendario di novembre. Il rischio principale è concentrare la fine di M12, M13 e M14 nelle dieci ore del 2–3 gennaio. Il 4 gennaio è dedicato al completamento di M9 e alla verifica mista. Non resta margine per altri recuperi. Le scansioni parziali richiedono controllo. Riservare due prove integre e distinte per le simulazioni.
