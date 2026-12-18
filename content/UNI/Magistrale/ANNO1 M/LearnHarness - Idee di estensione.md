# LearnHarness — Idee di estensione

**Contesto di progetto aggiornato il 18 dicembre 2026** · [LearnHarness Desktop 0.9.2](https://github.com/amosblomqvist/learnharness/tree/v0.9.2) · Windows · Gemini tramite Antigravity

> [!summary] Da dove ripartire
> SVG Tutor 1.5.0 è installato. L'analisi di fattibilità è conclusa. **Il prossimo passo è personalizzare il ritmo del tutor e provarlo su una lezione reale con Gemini.** Questa parte non è ancora implementata. Manteniamo LearnHarness originale, usando le impostazioni native e, dove servono, plugin indipendenti.

## Come voglio studiare

Uso **una sessione Teaching per modulo**, con teoria, dubbi, tentativi e relativi esercizi nella stessa conversazione. Per esempio, E06 rimane nella chat di M5. Riservo conversazioni separate alle simulazioni e agli esercizi che attraversano più moduli. Così ogni chat conserva il ragionamento pertinente senza trascinarsi dietro tutto il corso.

Quando inizio un modulo posso aprire manualmente **New session** e scrivere «Continuiamo con il modulo M5 di crittografia». Se la chat esiste già, preferisco riaprirla. L'obiettivo è evitare di dover riallegare quattro documenti e ricostruire ogni volta il punto raggiunto. Il riconoscimento automatico del corso e il recupero dei materiali da questa sola frase sono ancora da realizzare.

**Due funzionalità non sono necessarie:** l'avvio automatico di nuove chat e la sincronizzazione perfetta della mappa nativa. L'indicatore può restare su *Planning* fino alla prima domanda associata a un nodo. Non aggiungere quiz per far avanzare la mappa. Nessuno dei due limiti giustifica un fork.

## Metodo didattico da preservare

Il riferimento è la conversazione ChatGPT su M4, Pseudorandom Generators, mostrata nello screenshot del 18 dicembre. Un **microblocco** è una spiegazione coerente dentro una sessione. Può includere più passaggi, esempi e figure.

1. All'inizio recuperare l'ultima difficoltà e fare una breve diagnosi solo se cambia il punto di partenza. Presentare una panoramica del modulo una volta sola.
2. Spiegare in inglese, partendo dall'intuizione e arrivando a definizioni, ipotesi e prove rigorose. Seguire la notazione del professore. Usare SVG quando chiariscono un passaggio.
3. Lasciare scorrere i passaggi brevi. Chiedere una risposta quando serve a verificare un prerequisito, far emergere un errore o applicare il concetto. Un blocco può terminare con una semplice indicazione del seguito, senza quiz né richieste rituali di conferma.
4. Attendere il mio tentativo, anche in foto. Se mi blocco, individuare il primo passaggio mancante, dare un indizio e lasciarmi riprovare. Correggere anche l'inglese tecnico quando utile.
5. Dopo la correzione fermarsi. Scrivo personalmente su CR UNICO dopo un microblocco abbastanza ampio oppure dopo averne accumulati alcuni. Riprendo con «go on» o con una domanda.

**Esempio di calibrazione.** In M4 avevo calcolato il vantaggio del distinguisher e mi mancava la giustificazione formale della non trascurabilità di 1/2. Il tutor ha chiarito quel punto e ha aspettato il mio «go on» prima di passare all'avversario illimitato. Questo è il tipo di intervento che voglio mantenere.

Preferisco questo stile come impostazione ordinaria. Sono aperto a sperimentare un ritmo più socratico quando mi aiuta. Per prove con più tentativi usare la conversazione normale. Il *Free Recall* nativo mostra la risposta di riferimento dopo l'invio e si presta meglio a richiami brevi.

## Cryptography come primo corso

| Documento | Come usarlo |
|---|---|
| [crittografia unico](<CRYPTOGRAPHY/crittografia unico.md>) | Compendio per l'AI, aggiornato con lezioni, trascrizioni e slide. Recuperare le sezioni pertinenti e verificare eventuali discrepanze sulle fonti originali. |
| [CR UNICO](<CRYPTOGRAPHY/CR UNICO.md>) | Appunti che scrivo io. LearnHarness può consultarli **solo in lettura** per capire come ragiono. Nessuna modifica automatica. |
| [Study Method Charter](CRYPTOGRAPHY/Assets/Cryptography_Study_Method_Charter.md) | Metodo, rigore, gerarchia delle fonti e criteri di avanzamento. |
| [Exam Roadmap V2](CRYPTOGRAPHY/Assets/Cryptography_Exam_Roadmap_v2.md) | Versione di riferimento al 18 dicembre. A me servono soprattutto la tabella del §2 e il calendario. Il resto guida l'AI. |
| [Exam Exercise Index](CRYPTOGRAPHY/Assets/Cryptography_Exam_Exercise_Index.md) | Selezionare i quesiti autentici, verificarne il testo e i prerequisiti. Tenere nascoste le soluzioni fino al tentativo. |

Il compendio distingue L1–16 dal materiale provvisorio successivo. Nella V2 **M12–M14 sono provvisori**. Alcuni riferimenti nello spazio di studio puntano ancora alla roadmap di novembre. Quando arriverà una nuova versione, verificare i cambiamenti e conservare lo storico dei tentativi. I numeri di modulo citati qui sono esempi, non una certificazione del punto raggiunto.

## Piano di lavoro

### 1. Tutor e lezione pilota — prossima attività

Usare le [personalizzazioni native dei prompt](https://github.com/amosblomqvist/learnharness/blob/v0.9.2/src/agent/prompts/README.md#overrides-and-defaults). Salvare la configurazione precedente e rendere semplice il ripristino. Intervenire prima su `teacher/20-teaching.md` e `teacher/28-predictions.md`, poi verificare la coerenza con metodo e pianificazione. Le modifiche valgono per ruolo anche nelle altre chat. Tenere le istruzioni specifiche di Crypto nel contesto del corso.

La prova simulata ha confermato che l'app accetta due spiegazioni senza quiz, una verifica, il solo feedback e la ripresa al messaggio successivo. **Resta da verificare il comportamento di Gemini.** Ripetere il caso M4 in una sessione di prova separata, senza aggiornare i progressi. Controllare la qualità delle spiegazioni, la pausa per gli appunti, gli indizi senza anticipazioni e la ripresa dopo aver riaperto la chat.

Codex si occupa di configurazione, implementazione, backup e verifiche tecniche. A me interessa valutare soprattutto se il ritmo della lezione è naturale. [Analisi tecnica completa sul PC](<file:///C:/Users/Luca/Documents/LearnHarness/Fattibilita%20-%20LearnHarness%20e%20metodo%20di%20studio.md>).

### 2. Course Manager — proposto

Solo dopo la prova didattica, associare corso, modulo, fonti e chat. **Continue studying** dovrebbe riaprire la conversazione e recuperare l'ultimo microblocco, il tentativo, gli aiuti ricevuti, gli errori aperti e il prossimo passo. Conservare riferimenti alle evidenze, evitando di reinviare l'intero compendio a ogni turno.

Distinguere teoria, ricostruzione delle prove e autonomia negli esercizi d'esame (T/P/E). Il Knowledge Graph descrive concetti e collegamenti. Per valutare l'autonomia servono i tentativi effettivi. Progettare questa parte in modo da poter aggiungere Network, Distributed Systems e corsi futuri.

### 3. Roadmap e calendario — proposti

Mostrare una tabella leggibile dei moduli, un calendario e una proposta per la giornata. Posso sempre scegliere un'attività diversa. In caso di ritardo, proporre una ricalibrazione basata sul tempo effettivo e sui risultati, senza segnare automaticamente come completate le attività pianificate.

## Schemi SVG nella chat

**Realizzato — [SVG Tutor 1.5.0](<file:///C:/Users/Luca/Documents/LearnHarness/svg-tutor>).** Il tutor riceve istruzioni per generare SVG quando utili, ispirati agli schemi di CR UNICO. Il plugin valida gli SVG, mostra solo l'immagine in chat e apre lo zoom con un clic. In *Settings → SVG Tutor* un cursore regola l'anteprima dal 50% al 175%. Il 100% è la misura intermedia.

Per Obsidian uso **Ctrl+C** o **Copia immagine** nella vista ingrandita e poi **Ctrl+V** nella nota. La copia è in PNG ad alta risoluzione. **Scarica SVG** conserva il vettoriale. Il drag and drop è stato rimosso. L'opzione TikZ di [Rich Code Blocks](https://github.com/amosblomqvist/learnharness/blob/v0.9.2/plugins/rich-code-blocks/README.md) è stata disattivata per evitare istruzioni contrastanti.

## Condivisione della sessione in diretta

**Priorità secondaria, rinviata.** Seguiamo la stessa spiegazione, poi ciascuno tenta l'esercizio individualmente. Solo dopo confrontiamo le risposte. Un'eventuale gestione dei tentativi dovrà mantenere separati aiuti ed evidenze dei due studenti.

Io conduco la lezione e rispondo al tutor dal mio PC. Un amico apre un link privato nel browser e segue in sola lettura la conversazione, comprese le domande, gli schemi e il testo mentre viene generato.

Un prototipo via plugin potrebbe leggere a brevi intervalli lo stato della sessione aperta e inoltrare solo il contenuto visibile al partecipante. Per seguire direttamente il flusso della sessione anche quando cambio schermata, si potrebbe aggiungere un’API pubblica a LearnHarness. [API dei plugin](https://github.com/amosblomqvist/learnharness/blob/main/docs/plugin-authoring.md#custom-top-bar-controls) · [Architettura dello streaming](https://github.com/amosblomqvist/learnharness/blob/main/docs/architecture.md#storage-and-notifications)

Per collegarsi da casa, l’amico potrebbe raggiungere la pagina ospitata sul mio PC tramite una rete privata oppure usare un link web servito da un servizio esterno che inoltra gli aggiornamenti. In entrambi i casi il tutor gira sul mio PC e LearnHarness resta aperto durante la lezione.
