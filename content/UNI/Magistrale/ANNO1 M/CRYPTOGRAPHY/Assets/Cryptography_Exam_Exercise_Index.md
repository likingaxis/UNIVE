# Cryptography — Exam Exercise Index
**Versione 1.1 · 22 dicembre 2026 · Appello 12 gennaio 2027**

## Come usare l'indice
Questo catalogo è un indice di lavoro, non una raccolta di soluzioni. Riferisce i quesiti al modulo della roadmap v2 e identifica le fonti da aprire durante la sessione. Le stime (S 15–25 min, M 25–45, L 45–75) sono tempi di primo tentativo, non tempi misurati; la correzione richiede ulteriore tempo.
- **C** — contenuto confermato nel compendio L1–20 o nel PDF di giugno 2026.
- **P**: testo riconoscibile da OCR parziale; verificare sempre il testo originale prima di somministrarlo, soprattutto formule e sottopunti.
- **R**: classificazione precedente della roadmap, non confermata dalla lettura della scansione; non assegnare senza verifica.
- **Blocked** — manca un prerequisito o la conferma del tema. Lo stato P della scansione resta indipendente dalla copertura del corso.
- In presenza di duplicati, mantenere un solo tentativo primario; cambiare variante solo per richiami o lacune. Non usare soluzioni prima del tentativo.

## A. Esercizi primari, selezionati per modulo
| ID | Modulo | Fonte e quesito (descrizione, non soluzione) | Tipo | Durata | Stato / uso |
|---|---|---|---|---|---|
| E01 | M1 | L10 Ex. 1: uniform ciphertexts vs perfect secrecy | Counterexample | M | C, recall |
| E02 | M2 | L2–L3: impossibilità MAC con epsilon=0; min-entropy e collision bound | Proof | S | C, recall |
| E03 | M3 | L4–L5: negligible closures e triangle inequality della computational indistinguishability | Proof | S | C, primario |
| E04 | M4 | L10 Ex. 2a: stretch n→2n PRG implies OWF | Reduction | M | C, difficoltà d'esame dichiarata |
| E05 | M4 | L10 Ex. 2b: n→n+1 PRG implies OWF | Reduction | L | C, extra, più difficile |
| E06 | M5 | L10 Ex. 3: quattro candidate PRF constructions | Prove/disprove | L | C, selezionare 1–2 varianti |
| E07 | M5 | L10 Ex. 4: impossibilità di SKE CPA-secure contro avversario illimitato | Proof | M | C, extra |
| E08 | M6 | crypto_esami_08.png, Pseudorandomness: GGM variants e original construction proof | Prove/disprove, teoria | L | P, verificare formule |
| E09 | M7 | L10 CTR Step 1: PRF reduction + proof CPA | Reduction, teoria | M | C, primario |
| E10 | M7 | 2023-07-05.png §1: modalità basata su PRP e one-time security | Prove/disprove | M | P, verificare formula |
| E11 | M8 | L11 slide 22: raw CBC-MAC su messaggi di lunghezza fissa | UF-CMA proof | M | C, primario |
| E12 | M8 | june2026_matteo_solutions.pdf Ex. 1.1: due MAC a blocchi basati su PRF | Prove/disprove | M | C, primario |
| E13 | M9 | L12 slide 6: PRF-OTP fails CCA | Attack | M | C, primario |
| E14 | M9 | L12 slide 13: break MAC-then-Encrypt in general | Attack | M | C, primario |
| E15 | M10 | june2026_matteo_solutions.pdf Ex. 2.1: hash monotona in ordine lessicografico | CR proof/attack | M | C, extra: soluzione non certificata |
| E16 | M10/M11 | 2023-07-05.png §2: hash in gruppo ciclico, collision resistance da DL | Reduction | L | P, solo dopo DL |
| E17 | M11 | L14: extended Euclid (14,10), generatori in Z_7* | Math/recall | S | C, primario |
| E18 | M11 | L15: attacco DDH in Z_p* tramite residui quadratici | Attack | M | C, primario |
| E19 | M11 | L16: attacco CCA a ElGamal tramite rerandomization | Attack | M | C, primario |
| E20 | M11 | june2026_matteo_solutions.pdf Ex.3.1: ElGamal per due destinatari con randomness condivisa | CPA model/reduction | L | C, primario; soluzione da verificare |
| E21 | M11 | 2023-07-05.png §3: anonymous PKE, ElGamal e RSA | Definition/prove/disprove | L | P, extra |
| E22 | M12 | 2025-01-13.png §3, derandomizing signatures e RSA in ROM | Reduction/theory | L | P, variante dopo FDH |
| E23 | M12 | crypto_esami_09.png §3, derived signature con due firme e randomness | Prove/disprove | M | P, prima scelta dopo UF-CMA |
| E24 | M13 | crypto_esami_08.png, identification, special soundness/HVZK, deterministic prover | Proof/attack | L | P, dopo L20. Verificare che la traccia sia completa |
| E25 | M12 + M8/M10/M11 | 2025-09-08.png, ROM PRF da DDH e prefix-MAC vs Merkle–Damgård | Reduction/attack | L | P, ripasso misto facoltativo dopo ROM |
| E26 | M14 | crypto_esami_03.png §3, modified LWE distributions | Reduction | L | P, LWE confermato in L21. OCR incompleto, verificare la traccia prima di assegnarla |
| E27 | M12 | [L18, Parte V §4](<../crittografia unico.md>), esercizio sul passaggio da G₁ a G₂ nella prova IND-CCA da HPS | Reduction | M | C, dopo la sequenza dei giochi. Primo tentativo senza consultare lo svolgimento |

**L22** è un’esercitazione nel [programma del docente](https://dventuri83.github.io/teaching/1_crypto/). Il 22 dicembre il PDF risultava inaccessibile. Prima di assegnare nuovi ID, verificare testi, prerequisiti e possibili duplicati.

Non tutti i quesiti della tabella vanno svolti: per il calendario scegliere un primario per ciascuna famiglia, poi una variante solo se il primo evidenzia lacune. Gli esercizi C del compendio sono immediatamente utilizzabili. Un esercizio P richiede apertura e controllo visivo dell'originale.

## B. Altri quesiti e riferimenti candidati
| Fonte | Contenuti riconoscibili | Stato |
|---|---|---|
| 2025-01-13.png | §1 semantic security per random messages, CTR; §2 MAC con domain separation e CBC-MAC; §3 signatures | P |
| 2023-02-08.png | §1 PRGs e complexity; §2 CPA-to-CCA PKE e MAC; §3 derandomizing signatures | P, incompleto; possibile mock |
| 2025-06-09.png | Passaggi su strong binding di firme e anonymous PKE | P, OCR molto incompleto; non usare come mock finché verificato |
| 2025-02-03.png | OWF da tre funzioni, OWP→PRG (vecchia roadmap) | R |
| 2025-11-05.png | ROM/prefix-MAC secondo vecchia roadmap | R: OCR assente |
| 2025-09-08.png | CTR e variante CPA, signatures, ROM; numerazione non affidabile | P |
| crypto_esami_08.png e crypto_esami_09.png | GGM, PKE e signatures; §2 continua probabilmente tra le due immagini | P, verificare continuità |
| crypto_esami_06.png | PKE con randomness condivisa e CCA | P, possibile duplicato di giugno 2026 |
| crypto_esami_03.png | CCA, VIL hash e LWE | P, OCR incompleto |
| crypto_esami_05.png | Frammento DLOG/equivalenza | P, non classificabile con sicurezza |
| 2022-10-24.png, crypto_esami_01/02/04/07.png | Originali reperiti, testo non estratto | Non classificati; controllo visivo necessario |

**Audit:** 8 immagini datate, 9 immagini numerate e un PDF di soluzioni reperiti. Non sono 18 compiti distinti: alcune immagini sono frammenti o duplicati. L'OCR ha prodotto testo incompleto in più casi. La vecchia roadmap attribuiva alcuni quesiti a date che non concordano con il testo riconoscibile; non propagare quelle attribuzioni senza rileggere gli originali. In particolare 2023-07-05 mostra anonymous PKE/CR/PRP, non è verificato il precedente abbinamento Search-LWE.

## C. Simulazioni
Riservare due compiti completi mai affrontati individualmente, preferibilmente di anni diversi. Candidati non ancora assegnati: 2023-02-08.png e 2025-11-05.png; verificare che siano integrali, distinti e coerenti con programma/formato. Fallback: 2022-10-24.png se leggibile, oppure comporre due prove da quesiti autentici non usati (3 esercizi + 3 domande teoriche, specificando che sono assemblate e non appelli originali). Non guardare testi o soluzioni in anticipo. Se un candidato è stato già visto, sostituirlo.

## D. Tracker per entrambi gli studenti
| ID | Tentativo A (min) | Tentativo B (min) | Autonomia A/B | Errore principale | Richiamo |
|---|---|---|---|---|---|
| | | | | | |

Valutazione: T (theory), P (proof), E (exam). Lo stato E richiede un quesito nuovo senza appunti. In correzione: gioco, query consentite, distribuzione/simulazione, vantaggio/probabilità, conclusione, inglese tecnico. Soluzioni Matteo non ufficiali: verificare logicamente, in particolare l'argomento lessicografico e gli ibridi ElGamal; non usarle come answer key automatica.
