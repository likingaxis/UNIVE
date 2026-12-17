# Cryptography — Exam Roadmap v2
**6 dicembre 2026 · Sapienza, Prof. Daniele Venturi · Appello 12 gennaio 2027**

## 1. Obiettivo e vincoli
- Al 6 dicembre: M3 blocco 6 su 12; M0–M2 già affrontati; M1–M2: teoria compresa, pochi esercizi (T dichiarato, P/E da verificare). Tempo medio per microblocco non ancora noto. I microblocchi vengono generati dinamicamente, non sono unità temporali equivalenti.
- Fonti: crittografia unico(5).md (L1–16 verificate nel compendio, non audit matematico indipendente); Study Method Charter; Exam Exercise Index; originali del professore.
- L17–20 circa ancora attese. Non considerare le tematiche di anni precedenti come già confermate.
- Network: 7–10 dicembre preparazione; homework 11–13 dicembre; scritto 14 gennaio. Lezioni fino al 21 dicembre: lun 10–12 e 16–19, mer 17–19, ven 8–11; martedì/giovedì a casa.
- Massimo 5 ore di studio al giorno senza lezioni, inclusi sabato e domenica; 24,25,31 dicembre e 1 gennaio completamente liberi. Le ore di Network sotto indicate sono incluse nel limite, non extra.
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
| M12 | Post-L16 provvisorio | digital signatures, UF-CMA, RSA-FDH, eventuali CCA constructions | E22–23 |
| M13 | Post-L16 provvisorio | ROM, identification, special soundness/HVZK, Fiat–Shamir | E24–25 |
| M14 | Post-L16 provvisorio | LWE/SIS/LPN, PQC, eventuale IBE e rimanenti argomenti | E26, da confermare |

Le prove esplicitamente omesse dal professore: enunciato, ipotesi e intuizione, salvo necessità specifica. Non saltare prove assegnate come esercizio. Priorità a riduzioni, prove e attacchi riutilizzabili. Recuperare M1–M2 mediante prove ed esercizi (E01–E02), non rilettura integrale; verificare autonomamente P/E.

## 3. Calendario — ore nominali effettive (pause escluse)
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


### 22 dicembre–4 gennaio: studio prevalente, Network distribuito
| Data      | Crypto h | Network h | Obiettivo / esercizio                                                                 |
| --------- | -------: | --------: | ------------------------------------------------------------------------------------- |
| Mar 22    |        5 |         0 | M8 UF-CMA, CBC-MAC; E11 o E12                                                         |
| Mer 23    |        5 |         0 | M9 CCA/AUTH/EtM, E13–14 (selezione)                                                   |
| Gio 24    |        0 |         0 | Riposo                                                                                |
| Ven 25    |        0 |         0 | Riposo                                                                                |
| Sab 26    |        4 |         1 | M10 CRH, fixed/variable MD e riduzione; E15 solo se tempo                             |
| Dom 27    |        3 |         1 | M11 number theory, gruppi, moduli, E17                                                |
| Lun 28    |        4 |         1 | M11 DL/CDH/DDH, QR, KE e E18                                                          |
| Mar 29    |        4 |         1 | M11 RSA/TDP/ElGamal, CPA/CCA; E19 e/o E20                                             |
| Mer 30    |        4 |         1 | M12 firme, E22/23 se confermate                                                       |
| Gio 31    |        0 |         0 | Riposo                                                                                |
| Ven 1 gen |        0 |         0 | Riposo                                                                                |
| Sab 2     |        4 |         1 | M13 ROM/identification, E24/25 se confermati                                          |
| Dom 3     |        4 |         1 | M14 nuovi temi effettivamente trattati; E26 se pertinente                             |
| Lun 4     |        4 |         1 | Buffer, completamento e checkpoint misto; mini prova 90–120m se copertura sufficiente |
| Totale    |       41 |         8 | Scadenza studio 4 gennaio                                                             |

**Disponibilità di preparazione:** 69h Crypto + 8h Network = 77h programmate (non includono lezioni/homework). La teoria Network non è stata diagnosticata: 8 ore sono un minimo di mantenimento proposto, non garanzia di copertura. Rivalutare il carico dopo il 13 dicembre. Se servono più ore Network, sottrarle ai blocchi meno prioritari o scegliere consapevolmente un altro appello; non superare automaticamente il limite.

## 4. Ripasso 5–11 gennaio
| Data | Crypto h | Network h | Attività |
|---|---:|---:|---|
| Mar 5 | 4 | 1 | Mock A: 3h senza aiuti, 1h correzione |
| Mer 6 | 3 | 1 | Error log e ripetizione mirata dei quesiti deboli |
| Gio 7 | 4 | 1 | Definizioni, proof skeletons, esercizio nuovo mirato |
| Ven 8 | 4 | 1 | Mock B: 3h senza aiuti, 1h correzione |
| Sab 9 | 4 | 1 | Correzioni e problemi misti |
| Dom 10 | 3 | 1 | Active recall e prove essenziali |
| Lun 11 | 2 | 1 | Ripasso leggero, stop anticipato |
| Totale | 24 | 7 | Nessun nuovo capitolo Crypto |

12 gennaio: esame Cryptography. 13 gennaio: fino a 5h Network, ripasso e verifica teorica; 14 gennaio esame Network. Totale Crypto da 8 dic a 11 gen = 93h. Network 15h prima del 12 gennaio + 5h disponibili il 13 (esclusi laboratorio e lezioni).

## 5. Come rendere fattibile il programma
- Prima di ogni sessione caricare solo il modulo pertinente e generare microblocchi dinamici, non un numero fisso di spiegazioni.
- Tempo indicativo sessione 4–5h: 10% recall/log, 35–40% intuizione/definizioni, 20–25% dimostrazione, 30–35% esercizi/correzione. Nei giorni brevi ridurre il numero di quesiti, non azzerare il tentativo autonomo.
- In coppia: tentativo individuale, poi confronto, hint progressivi e correzione. Risposte tecniche in inglese; niente soluzione prima del tentativo.
- Esercizi: un quesito rappresentativo per famiglia, più domanda teorica; usare gli ID E01–26. Non pretendere tutti gli extra. Recuperare i prerequisiti essenziali prima di assegnare un problema misto.
- Calibrazione 8–10 dicembre: registrare separatamente minuti di spiegazione, tentativo e correzione per ogni microblocco, argomento e difficoltà; usare il tempo reale per stimare i moduli successivi, non il mero numero di microblocchi. Se M1–M2 rivelano lacune, usare recall iniziali e buffer del 4 gennaio per un nuovo tentativo.
- Checkpoint 10, 18/21, 26, 30 dicembre e 4 gennaio: ciascuno aggiorna T/P/E, ore reali e carry-over. Se un blocco sfora >60–90m, ricalibrare entro la giornata; ridurre ripetizioni o dimostrazioni omesse, non saltare intere famiglie.
- Il 21 dicembre sostituire M12–M14 provvisori con lezioni effettive; se L17+ aggiungono temi sostanziali, ribilanciare subito; anche IBE va incluso se confermato.
- Entro 4 gennaio, obiettivo minimo: copertura del programma confermato, giochi scritti senza appunti, proof skeletons per le prove core, esercizi autentici rappresentativi affrontati e almeno una verifica mista. Se non raggiunto, rendere esplicito il deficit: una scadenza non equivale a preparazione acquisita. Conservare 5–11 gennaio per consolidamento; valutare la fattibilità dell'appello senza promettere un esito.

## 6. Prompt di sessione
We are following Cryptography Exam Roadmap v2 and Study Method Charter. Today is [date], module [M], remaining [block(s)], available [hours]. Use the latest verified compendium sections. Generate only the next useful microblock, explain in English, intuition before formalization. Require my own attempt and give progressive hints. Select the assigned professor/exam exercise from the Exam Exercise Index, verify its original wording before showing it, do not disclose solutions. End with T/P/E readiness for each student, errors, real hours and next task. Protect the January review week.

## 7. Stato e limiti
Roadmap operativa v2 aggiornata dopo conferma di disponibilità nei weekend, ritmo incerto e preparazione teorica M1–M2, non versione definitiva immutabile. Il monte ore è vincolato ma la durata delle lezioni non è uniforme; in particolare M11 e post-L16 sono a rischio. L'indice degli esami contiene verifiche parziali per le scansioni con OCR incompleto. Due mock saranno scelti dopo controllo integrità e non-duplicazione, senza anticiparne gli esercizi. Aggiornare il 21 dicembre dopo le ultime lezioni. Questa roadmap sostituisce quella di novembre come calendario, non modifica il metodo didattico.
