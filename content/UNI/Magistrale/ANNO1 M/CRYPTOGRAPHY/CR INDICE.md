reference:
https://dventuri83.github.io/teaching/1_crypto/
vecchie lezioni:
https://github.com/dventuri83/dventuri83.github.io/tree/master/assets/pdf

## Preparazione all'esame 2026/27

- [Metodo di studio](Assets/Cryptography_Study_Method_Charter.md), [roadmap v2](Assets/Cryptography_Exam_Roadmap_v2.md) e [indice degli esercizi](Assets/Cryptography_Exam_Exercise_Index.md).
- [Compendio unificato L1–L20 + coda provvisoria](<crittografia unico.md>) e i file divisi per limiti di contesto ChatGPT: [Compendio L1–L13](crittografia_L1_L13.md), [Compendio L14–L20](crittografia_L14_L20.md) e [Coda provvisoria post-L20](crittografia_post_L20.md) *(i precedenti [L14–L16](crittografia_L14_L16.md), [Post-L16](crittografia_post_L16.md) e [Post-L13](crittografia_post_L13.md) restano conservati su disco come riferimenti storici)*. I riferimenti per singola lezione raccolgono slide, trascrizioni e appunti già disponibili.

- [CR UNICO](<CR UNICO.md>) raccoglie la sintesi personale, scritta a parole proprie, e gli schemi delle dimostrazioni da ricostruire.
- [CR Exercises](<CR Exercises.md>) raccoglie esercizi risolti e controesempi scritti con lo stesso stile personale di sintesi.

## Materiale per lo studio — lezione 1

I materiali vengono raccolti in `Assets` una lezione o un blocco alla volta.

- [Slide ufficiali 2026/27 — lezione 1](Assets/SLIDES/crypto_lecture01_2627.pdf): riferimento principale; [fonte del professore](https://github.com/dventuri83/dventuri83.github.io/blob/master/assets/pdf/crypto_lecture01_2627.pdf), scaricato il 5 novembre 2026.
- [Appunti di Davide — lezione 1](<Assets/APPUNTI_DAVIDE/lez. 1.md>): copia del 5 novembre 2026 dalla [fonte](https://github.com/DavideLights/appunti/blob/main/1o%20anno%20M/cockgraphy/lez.%201.md), mantenuta senza modifiche; materiale secondario con aggiunte marcate `#gemini`, anno accademico non verificato. Le immagini incorporate non sono incluse nella copia locale.
- [Dispensa di Simone Bianco](Assets/MATERIALE_STUDENTI/Cryptography.pdf): copia del PDF fornito dallo studente, originale conservato sul Desktop. Per ora usare §2.1, pp. 4–8 stampate (pp. 7–11 del PDF), su SKE, segretezza perfetta e OTP. Materiale secondario, indicato dallo studente come dell'anno precedente; corrispondenza con il programma attuale non verificata integralmente.
- [Trascrizione della lezione 1](<Assets/TRANSCRIPTION/CR LESSON 1 Transcripted.md>), generata il 3 dicembre 2026 con Qwen3-ASR 1.7B dalle due parti della [registrazione](https://drive.google.com/drive/folders/1r6IolYpuZxfeXAMa68NelkBZDVzMwwjR). La trascrizione contiene errori di riconoscimento.

[Bozza personale già esistente](<CR LESSON 1.md>). L'importazione dei materiali non registra avanzamento nello studio.

## Materiale per lo studio — lezione 2

Preparato il 5 novembre 2026 su richiesta dello studente. Per la chat di studio allegare le slide e, come supporto facoltativo, gli appunti di Davide. La preparazione non attesta l'inizio o il completamento dello studio; la verifica finale della lezione 1 rimane da registrare.

- [Slide ufficiali 2026/27 — lezione 2](Assets/SLIDES/crypto_lecture02_2627.pdf): 8 pagine, [fonte del professore](https://github.com/dventuri83/dventuri83.github.io/blob/master/assets/pdf/crypto_lecture02_2627.pdf). Scaricate e controllate visivamente; riferimento principale per contenuto e ordine.
- [Trascrizione della lezione 2](<Assets/TRANSCRIPTION/CR LESSON 2 Transcripted.md>), generata il 3 dicembre 2026 con Qwen3-ASR 1.7B dalla [registrazione](https://drive.google.com/drive/folders/1RdwqDUjR-aAkssNBF8oyffScbWwO8i-F).
- [Appunti di Davide — lezione 2](<Assets/APPUNTI_DAVIDE/lez. 2.md>): copia invariata dalla [fonte](https://github.com/DavideLights/appunti/blob/main/1o%20anno%20M/cockgraphy/lez.%202.md), con aggiunte `#gemini`. Contengono anche suggerimenti/soluzioni agli esercizi: il tutor deve lasciar tentare prima lo studente. Immagini incorporate non incluse; anno accademico non verificato. L'esempio finale di hashing affine va oltre le slide della lezione 2.
- [Dispensa di Simone Bianco — supporto facoltativo](Assets/MATERIALE_STUDENTI/Cryptography.pdf): p. 8 stampata (p. 11 del PDF), dimostrazione del limite di Shannon; §2.2, pp. 8–10 stampate (pp. 11–13 del PDF), MAC e indipendenza a coppie. La dispensa tratta anche MAC t-time: per questa lezione concentrarsi sul caso one-time. La costruzione affine a p. 11 stampata è un eventuale approfondimento successivo. Fonte secondaria da confrontare con le slide, senza assumerne l'accuratezza integrale.

[Appunti della lezione 2](<CR LESSON 2.md>): studio riferito come concluso il 5 novembre 2026; revisione editoriale completata. La nota segnala di ripassare hashing e indipendenza a coppie prima della lezione 3.

Ordine della lezione:

1. Pagine 1–2: limite di Shannon e dimostrazione per assurdo.
2. Pagine 3–4: segretezza perfetta tramite un gioco di indistinguibilità; equivalenza da ricostruire come esercizio.
3. Pagine 5–6: MAC, tagging/verifica e definizione di sicurezza statistica one-time.
4. Pagina 7: tentativi autonomi sui tre esercizi del professore, senza anticipare le soluzioni.
5. Pagina 8: definizione di famiglia pairwise independent e idea di usarla come MAC; costruzioni ulteriori solo se necessarie.

### Messaggio storico per la sessione del 5 novembre

Per avviare una nuova sessione, usa la roadmap e il charter collegati sopra.

> Voglio studiare la lezione 2 di Cryptography usando le slide allegate come riferimento principale. Ho studiato la lezione 1 e scritto una prima bozza, ma la comprensione autonoma non è ancora verificata: inizia con 2–3 brevi domande su segretezza perfetta, probabilità condizionata e OTP, recuperando solo gli eventuali prerequisiti mancanti.
>
> Procedi un blocco alla volta nell'ordine delle slide: limite di Shannon e prova; definizione di segretezza perfetta tramite gioco ed esercizio di equivalenza; MAC e sicurezza statistica one-time; esercizi della pagina 7; introduzione all'indipendenza a coppie della pagina 8. Non anticipare il resto del programma.
>
> Alterna intuizione, definizioni precise e domande. Lasciami tentare dimostrazioni ed esercizi prima di dare indizi progressivi; non mostrare in anticipo le soluzioni presenti negli appunti secondari. Distingui gli spazi dalle variabili aleatorie, le cardinalità dalle lunghezze e le probabilità dalle operazioni deterministiche. Se una formula manoscritta è ambigua, segnalalo e chiariscila senza inventare cosa abbia detto il professore.
>
> Scriverò io le prime spiegazioni degli appunti. Gli appunti di Davide e la dispensa sono supporti da confrontare con le slide; segnala eventuali discrepanze. Alla fine prepara un breve report per Codex: parti effettivamente studiate, esiti delle verifiche, aiuti usati, esercizi tentati, difficoltà e prossima azione. Il tempo attivo va indicato soltanto se lo fornisco io.

## Materiale per lo studio — lezione 3

Materiali già presenti localmente, osservati il 10 novembre 2026; data di acquisizione non registrata. Nessun nuovo download durante la revisione.

- [Slide della lezione 3, 2026/27](<Assets/SLIDES/crypto_lecture03_2627 (1).pdf>): 19 pagine, da hashing affine e MAC one-time a estrattori e dimostrazione del Leftover Hash Lemma. La presenza della dimostrazione si sovrappone alla precedente mappatura degli argomenti della lezione 4; la numerazione dei file è conservata.
- [Trascrizione della lezione 3](<Assets/TRANSCRIPTION/CR LESSON 3 Transcripted.md>): supporto alle spiegazioni, con ripetizioni ed errori di trascrizione; non considerarla un verbale verificato.
- [Appunti della lezione 3](<CR LESSON 3.md>): revisione editoriale richiesta e completata il 10 novembre; esempi e passaggi delle prove conservati, due riquadri compattati e diagrammi salvati come allegati. Resta un richiamo da verificare sul riuso del seed. Tempo attivo sconosciuto; la revisione non attesta comprensione autonoma o completamento degli esercizi.

## Materiale per lo studio — lezione 4

Materiali già presenti localmente, osservati il 10 novembre 2026; data di acquisizione e verifica del download non registrate. Nessun nuovo download durante la revisione.

- [Slide della lezione 4, 2026/27](Assets/SLIDES/crypto_lecture04_2627.pdf): 10 pagine. La lezione apre con la prova del lemma ausiliario sulla probabilità di collisione (pp. 1–3), poi introduce sicurezza computazionale, riduzioni, OWF e funzioni trascurabili.
- [Trascrizione della lezione 4](<Assets/TRANSCRIPTION/CR LESSON 4 Transcripted.md>): supporto alle spiegazioni e al punto di separazione fra le lezioni; contiene errori di trascrizione.
- [Appunti di Davide — lezione 4](<Assets/APPUNTI_DAVIDE/lez. 4.md>): materiale secondario già presente, con aggiunte `#gemini`; acquisizione e anno accademico non verificati durante questa revisione.
- [Appunti della lezione 4](<CR LESSON 4.md>): revisione editoriale e figure richieste completate il 10 novembre. Come indicato nella bozza, la prova iniziale è integrata alla fine della lezione 3, mantenendo la provenienza dalla lezione 4. Revisione e disponibilità dei materiali non attestano completamento dello studio o prestazioni autonome.

## Materiale per lo studio — lezione 5

Materiali già presenti localmente, osservati l'11 novembre 2026; acquisizione e integrità del download non registrate. Nessun nuovo download durante la revisione.

- [Slide della lezione 5, 2026/27](Assets/SLIDES/crypto_lecture05_2627.pdf): 14 pagine; PRG e indistinguibilità, attacco non limitato, stretch polinomiale e prova per ibridi, introduzione ai predicati hard-core e alle permutazioni one-way.
- [Trascrizione della lezione 5](<Assets/TRANSCRIPTION/CR LESSON 5 Transcripted.md>): supporto secondario, con errori di trascrizione.
- [Appunti della lezione 5](<CR LESSON 5.md>): studio riferito come concluso l'11 novembre in circa due ore, stima approssimativa. Correzione editoriale e figure richieste completate; resta da studiare meglio l'ultima parte prima della lezione 6. Comprensione autonoma ed esercizi non verificati.

## Materiale per lo studio — lezione 6

Materiali già presenti localmente, osservati e consultati il 12 novembre 2026; acquisizione e integrità del download non registrate. Nessun nuovo download durante la revisione.

- [Slide della lezione 6, 2026/27](Assets/SLIDES/crypto_lecture06_2627.pdf): 8 pagine; controesempio al predicato hard-core universale, Goldreich–Levin, PRG-OTP, sicurezza computazionale one-time e prova per game hopping. La prova completa del predicato hard-core non viene svolta.
- [Trascrizione della lezione 6](<Assets/TRANSCRIPTION/CR LESSON 6 Transcripted.md>): supporto secondario con errori di trascrizione; termina dopo la prova di sicurezza one-time. PRF e cifratura con chiave riutilizzabile sono annunciate per la lezione successiva.
- [Appunti di Davide — lezione 6](<Assets/APPUNTI_DAVIDE/lez. 6.md>): supporto secondario già presente, con aggiunte `#gemini`; anno accademico e acquisizione non verificati.
- [Appunti della lezione 6](<CR LESSON 6.md>): studio riferito come concluso il 12 novembre in circa 120 minuti attivi, stima approssimativa. Revisione editoriale, fusione delle due spiegazioni della prima proprietà e sei allegati SVG completati; immagini originali conservate. Comprensione autonoma ed esercizi non verificati.

## Materiale per lo studio — lezione 7

Materiali locali osservati il 16–17 novembre 2026; data di acquisizione e verifica del download non registrate. Nessun nuovo download eseguito.

- [Slide della lezione 7, 2026/27](Assets/SLIDES/crypto_lecture07_2627.pdf): 13 pagine; PRF, giochi Real/Ideal, *lazy sampling*, esercizio contro avversari illimitati, costruzioni in pratica/teoria, sicurezza CPA, cifratura randomizzata da PRF e dimostrazione tramite Lemma 1 e Lemma 2.
- [Trascrizione della lezione 7](<Assets/TRANSCRIPTION/CR LESSON 7 Transcripted.md>): Parti 1 e 2, supporto secondario con errori di trascrizione.
- [Appunti di Davide — lezione 7](<Assets/APPUNTI_DAVIDE/lez. 7.md>): supporto secondario già presente, con aggiunte `#gemini`; anno accademico e acquisizione non verificati.
- [Appunti della lezione 7](<CR LESSON 7.md>): riscrittura completa e completamento fino alle dimostrazioni dei Lemmi 1 e 2 con otto allegati `CR_L7_*.svg` completati il 17 novembre; immagini originali conservate su disco. Durata dello studio, comprensione autonoma ed esercizi non verificati.

## Materiale per lo studio — lezione 8

Materiali locali osservati il 18 novembre 2026; data di acquisizione e verifica del download non registrate. Nessun nuovo download eseguito.

- [Slide della lezione 8, 2026/27](Assets/SLIDES/crypto_lecture08_2627.pdf): 12 pagine; costruzione GGM di una PRF da qualsiasi PRG che raddoppia la lunghezza, ostacolo del numero esponenziale di ibridi, lemma sui molteplici PRG con seed indipendenti e dimostrazione per induzione sulla lunghezza dell'input tramite tre giochi ($\mathrm{Game}_0, \mathrm{Game}_1, \mathrm{Game}_2$).
- [Trascrizione della lezione 8](<Assets/TRANSCRIPTION/CR LESSON 8 Transcripted.md>): supporto secondario con errori di trascrizione automatica.
- [Appunti di Davide — lezione 8](<Assets/APPUNTI_DAVIDE/lez. 8.md>): supporto secondario già presente, con aggiunte `#gemini`; anno accademico e acquisizione non verificati.
- [Appunti della lezione 8](<CR LESSON 8.md>): revisione editoriale, riorganizzazione in prosa continua e otto allegati `CR_L8_*.svg` completati il 18 novembre; screenshot originale conservato su disco. Durata dello studio, comprensione autonoma ed esercizi non verificati.

## Materiale per lo studio — lezione 11

Per questa lezione il riferimento sono le [slide ufficiali nel vault](Assets/SLIDES/crypto_lecture11_2627.pdf), confrontate con il [PDF del professore](https://dventuri83.github.io/assets/pdf/crypto_lecture11_2627.pdf) il 3 dicembre 2026. La [cartella delle registrazioni](https://drive.google.com/drive/folders/1UXWFOeRwDLUJ31Oz9DDMQR44lojX8OMx) risulta vuota.

## Materiale per lo studio — lezione 14

Slide scaricate localmente il 4 dicembre 2026 dalla [pagina ufficiale del corso](https://dventuri83.github.io/teaching/1_crypto/) e confrontate visivamente su tutte le 22 pagine insieme alla trascrizione automatica (generata il 3 dicembre 2026 con Qwen3-ASR 1.7B). Contenuto effettivo: controesempio VIL su Merkle–Damgård, *Strengthened Merkle–Damgård* e prova, barriera $\mathrm{OWF} \not\to \mathrm{CRH}$, euristica Davies–Meyer su AES, aritmetica modulare, $\mathbb{Z}_n^*$, algoritmo di Euclide esteso, *square-and-multiply*, PNT, primality testing (`AKS`/`Miller–Rabin`), assunzione `FACTORING`, teoremi di Eulero e Fermat, ciclicità di $\mathbb{Z}_p^*$, scambio chiavi Diffie–Hellman e gerarchia `DDH` / `CDH` / `DL`.

- [Slide ufficiali 2026/27 — lezione 14](Assets/SLIDES/crypto_lecture14_2627.pdf) (22 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture14_2627.pdf)).
- [Trascrizione della lezione 14](<Assets/TRANSCRIPTION/CR LESSON 14 Transcripted.md>) (contiene possibili errori ASR; le slide restano la fonte primaria per formule e notazione).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 15

Slide scaricate localmente il 4 dicembre 2026 e controllate visivamente su tutte le 9 pagine insieme alla trascrizione automatica. Contenuto effettivo: fallimento di `DDH` in $\mathbb{Z}_p^*$ tramite residui quadratici $\mathrm{QR}_p$ (criterio di Eulero e distinguisher con vantaggio $1/4$), gruppi sicuri ($\mathrm{QR}_p$ con primi sicuri $p = 2q+1$ e curve ellittiche), astrazione $\mathsf{GGen}(1^\lambda)$, PRG da `DDH` (con estensione dello stretch e nota sulla *tightness*), PRF di Naor–Reingold come GGM algebrico, e CRH da `DL` ($H_{g_1,g_2}(x_1,x_2) = g_1^{x_1} g_2^{x_2}$) con riduzione diretta.

- [Slide ufficiali 2026/27 — lezione 15](Assets/SLIDES/crypto_lecture15_2627.pdf) (9 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture15_2627.pdf)).
- [Trascrizione della lezione 15](<Assets/TRANSCRIPTION/CR LESSON 15 Transcripted.md>).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 16

Slide scaricate localmente il 4 dicembre 2026 e controllate visivamente su tutte le 17 pagine insieme alla trascrizione automatica (Parti 1 e 2). Contenuto effettivo: paradigma asimmetrico (PKE e DSIG), PKI e certificati CA, panoramica concettuale IBE (Shamir '84 / KGC), RSA *textbook*, definizioni `IND-CPA` e `IND-CCA` per PKE, padding randomizzato (`PKCS #1 v1.5`), assunzione `RSA` ($\mathrm{RSA} \implies \mathrm{FACTORING}$), *Trapdoor Permutations* (`TDP`) e PKE `IND-CPA` da bit hard-core, schema **ElGamal** con prova completa di `IND-CPA` sotto `DDH`, malleabilità per re-randomizzazione (`IND-CCA` violata), cifratura parzialmente omomorfa e cenno a FHE.

- [Slide ufficiali 2026/27 — lezione 16](Assets/SLIDES/crypto_lecture16_2627.pdf) (17 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture16_2627.pdf)).
- [Trascrizione della lezione 16](<Assets/TRANSCRIPTION/CR LESSON 16 Transcripted.md>).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 17

Slide locali del 18 dicembre 2026 controllate visivamente su tutte le 11 pagine insieme alla trascrizione automatica e integrate nei compendi il 22 dicembre 2026. Contenuto effettivo: Hash Proof Systems (`HPS`) come prove non interattive *designated-verifier* (Cramer–Shoup 2002), completezza e $t$-universalità (con confronto rispetto a NIZK/zero-knowledge e soundness), estensione con etichette $\mathcal{L}' = \mathcal{L} \parallel \{0,1\}^*$, *membership indistinguishability* ed esempio $\mathcal{L}_{\mathrm{DDH}}$ / $\overline{\mathcal{L}}_{\mathrm{DDH}}$, costruzione generale di PKE `IND-CCA` da HPS 1-universale $\Pi_1$ e 2-universale etichettato $\Pi_2$, e definizione della sequenza di giochi $G_0 \dots G_4$.

- [Slide ufficiali 2026/27 — lezione 17](Assets/SLIDES/crypto_lecture17_2627.pdf) (11 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture17_2627.pdf)).
- [Trascrizione della lezione 17](<Assets/TRANSCRIPTION/CR LESSON 17 Transcripted.md>).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 18

Slide locali del 18 dicembre 2026 controllate visivamente su tutte le 19 pagine insieme alla trascrizione automatica e integrate nei compendi il 22 dicembre 2026. Contenuto effettivo: completamento della prova `IND-CCA` per PKE da HPS ($G_0 \equiv G_1 \approx_c G_2 \approx_s G_3 \equiv G_4$, con esercizio sulla riduzione $G_1 \approx_c G_2$), istanziazione `DDH` di $\Pi_1$ (1-universale, matrice $2 \times 2$) e $\Pi_2$ (2-universale etichettato con CRH, matrice $4 \times 4$) che produce **Cramer–Shoup PKE**; introduzione alle **Digital Signatures** (`UF-CMA`), attacchi a Textbook RSA, **Full-Domain Hash (`FDH`)** da TDP e **Random Oracle Model (`ROM`)** (osservabilità, programmabilità e motivazione).

- [Slide ufficiali 2026/27 — lezione 18](Assets/SLIDES/crypto_lecture18_2627.pdf) (19 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture18_2627.pdf)).
- [Trascrizione della lezione 18](<Assets/TRANSCRIPTION/CR LESSON 18 Transcripted.md>).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 19

Slide locali del 18 dicembre 2026 controllate visivamente su tutte le 14 pagine insieme alla trascrizione automatica e integrate nei compendi il 22 dicembre 2026. Contenuto effettivo: dimostrazione completa di sicurezza `UF-CMA` di `FDH` nel ROM da TDP (con perdita $1/q_H$ e nota asintotico vs. concreto), **Identification Schemes** e sicurezza passiva, **$\Sigma$-protocols** (3 round *public-coin* + imprevedibilità/non-degenerazione di $\alpha$), **trasformata di Fiat–Shamir (`FS`)** e prova completa di `UF-CMA` per $\Pi_{\mathrm{FS}}$ nel ROM.

- [Slide ufficiali 2026/27 — lezione 19](Assets/SLIDES/crypto_lecture19_2627.pdf) (14 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture19_2627.pdf)).
- [Trascrizione della lezione 19](<Assets/TRANSCRIPTION/CR LESSON 19 Transcripted.md>).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 20

Slide locali del 18 dicembre 2026 controllate visivamente su tutte le 9 pagine insieme alla trascrizione automatica e integrate nei compendi il 22 dicembre 2026. Contenuto effettivo: costruzione di $\Sigma$-protocolli passivamente sicuri tramite **Honest-Verifier Zero-Knowledge (`HVZK`)** (includendo esplicitamente `sk` nelle distribuzioni) e **Special Soundness (`SS`)**, protocollo di **Schnorr** da `DL` con prove complete (completezza, `SS`, `HVZK` perfetto), e teorema $\mathrm{SS} + \mathrm{HVZK} \implies$ sicurezza passiva con passo 1 ($G_0 \approx_c G_1$ via ibridi e riduzione esplicita $G_0 \approx_c H_1$; passo 2 di *rewinding* rinviato alla lezione 21).

- [Slide ufficiali 2026/27 — lezione 20](Assets/SLIDES/crypto_lecture20_2627.pdf) (9 pagine, [fonte online](https://dventuri83.github.io/assets/pdf/crypto_lecture20_2627.pdf)).
- [Trascrizione della lezione 20](<Assets/TRANSCRIPTION/CR LESSON 20 Transcripted.md>).

L'importazione e l'integrazione nei compendi non attestano l'avanzamento o la comprensione nello studio.

## Materiale per lo studio — lezione 21 *(in attesa di trascrizione)*

- [Slide ufficiali 2026/27 — lezione 21](Assets/SLIDES/crypto_lecture21_2627.pdf) (15 pagine, scaricate il 18 dicembre 2026). Nessuna trascrizione locale ancora presente; integrazione nei compendi lasciata in sospeso su richiesta dello studente.

Il [programma del docente](https://dventuri83.github.io/teaching/1_crypto/) consultato il 22 dicembre 2026 indica per L21 reticoli, SIS, LWE, PKE di Regev e Fujisaki–Okamoto. Il compendio si ferma a L20. Per il seguito della prova sulla sicurezza passiva iniziata in L20, vedere L23.

## Lezioni 22 e 23 — programma pubblicato

- **L22, 21 dicembre 2026** — Esercitazione. [PDF locale, 10 pagine](Assets/SLIDES/crypto_lecture22_2627.pdf) · [Fonte ufficiale](https://dventuri83.github.io/assets/pdf/crypto_lecture22_2627.pdf).
- **L23, 22 dicembre 2026** — Dimostrazione che special soundness e HVZK implicano la sicurezza passiva degli schemi di identificazione, seguita da altri esercizi. [PDF locale, 13 pagine](Assets/SLIDES/crypto_lecture23_2627.pdf) · [Fonte ufficiale](https://dventuri83.github.io/assets/pdf/crypto_lecture23_2627.pdf).

Il 22 dicembre 2026 entrambi i link restituivano HTTP 404. I due PDF del 2026/27 sono stati scaricati e verificati il 1° gennaio 2027. Il [programma aggiornato del docente](https://dventuri83.github.io/teaching/1_crypto/) sostituisce la precedente descrizione di L23 su trapdoor e zero knowledge per NP. Per L21–23 mancano le trascrizioni locali e resta da verificare la disponibilità delle registrazioni.
