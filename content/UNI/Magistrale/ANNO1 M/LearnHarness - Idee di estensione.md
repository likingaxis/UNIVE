# LearnHarness — Idee di estensione

**Contesto di progetto aggiornato il 18 dicembre 2026** · [LearnHarness Desktop 0.9.2](https://github.com/amosblomqvist/learnharness/tree/v0.9.2) · Windows · Gemini tramite Antigravity

> [!summary] Da dove ripartire
> **Fasi 1–4 completate.** SVG Tutor, ritmo personalizzato e Course Manager 3.0 sono attivi. Per organizzare una materia apro una chat Teaching e inizio con «Gestione corsi». Per Cryptography posso iniziare con «Continuiamo con il modulo M5 di crittografia» in una nuova chat Teaching. Per riaprire una chat collegata uso Course Manager nella barra laterale.

## Come voglio studiare

Uso **una sessione Teaching per modulo**, con teoria, dubbi, tentativi e relativi esercizi nella stessa conversazione. Per esempio, E06 rimane nella chat di M5. Riservo conversazioni separate alle simulazioni e agli esercizi che attraversano più moduli. Così ogni chat conserva il ragionamento pertinente senza trascinarsi dietro tutto il corso.

Quando inizio un modulo posso aprire manualmente **New session** e scrivere «Continuiamo con il modulo M5 di crittografia». Se la chat esiste già, preferisco riaprirla. Il plugin riconosce corso e modulo all'inizio della chat e permette al tutor di richiamare le fonti pertinenti senza allegare ogni volta i quattro documenti.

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

### 1. Tutor e lezione pilota — completata

Sono attive quattro [personalizzazioni native dei prompt](https://github.com/amosblomqvist/learnharness/blob/v0.9.2/src/agent/prompts/README.md#overrides-and-defaults) in `data/prompts/teacher` per metodo, piano, spiegazioni e domande. Valgono per tutte le chat Teaching. La diagnosi iniziale e Practice sono invariate. Dopo la conferma del piano il tutor spiega in inglese, raggruppa passaggi collegati e lascia spazio per scrivere gli appunti dopo il feedback.

Prova tecnica in cinque turni con Gemini tramite Antigravity e l'agente Teacher di LearnHarness 0.9.2, in ambiente separato con piano già accettato. Su M4 Gemini ha generato un SVG, assegnato un esercizio senza soluzione, dato un indizio, corretto il nuovo tentativo e ripreso il tema successivo dopo la riapertura e «go on». Dopo una precisazione nelle istruzioni, una prova mirata ha verificato che distingue le ipotesi sul costo di accesso all'input. I tentativi erano simulati e non contano come progressi. Resta da valutare il ritmo nell'uso quotidiano con i documenti reali.

[Configurazione e backup](<file:///C:/Users/Luca/Documents/LearnHarness/Tutor-1>) · Per tornare al ritmo originale chiudere LearnHarness ed eseguire `Ripristina.cmd`. Il comando disattiva solo le quattro personalizzazioni. [Analisi tecnica sul PC](<file:///C:/Users/Luca/Documents/LearnHarness/Fattibilita%20-%20LearnHarness%20e%20metodo%20di%20studio.md>).

### 2. Course Manager — lezioni e fonti

[Plugin e test locali](<file:///C:/Users/Luca/Documents/LearnHarness/course-manager>) · LearnHarness originale, senza fork. Cryptography è preconfigurato. Gli altri corsi si aggiungono dalla chat (§4). Il pannello mostra M1–M2 come ripasso e M3–M14 dalla tabella della V2. M12–M14 restano provvisori. Quando cambia la versione della roadmap, aggiornare il riferimento in `sources.cjs` e verificare la corrispondenza tra moduli e lezioni prima di migrare.

- **Nuova lezione.** Aprire Teaching e indicare corso e modulo nei primi messaggi. Il pannello offre un messaggio da copiare. Per una conversazione precedente scegliere il modulo e «Collega una chat esistente». «Scollega chat» conserva la conversazione.
- **Fonti.** Il tutor può richiamare metodo, riga della roadmap, esercizi e sezioni del compendio. Gli estratti richiesti entrano nel contesto di Gemini. CR UNICO è consultabile in sola lettura per un confronto esplicito nelle sezioni mappate M1–M5. Il plugin non modifica il vault. Per E01, E04, E05, E06 ed E07 recupera i quesiti dal compendio, con formule e consegna parafrasata per E06. Per gli altri fornisce il riferimento e richiede il testo originale prima di assegnarli.
- **Ripresa.** «Riprendi lezione» apre l'ultima chat collegata. Il pannello recupera lo scambio recente. Quando Gemini registra un punto di ripresa, conserva argomento, tentativo, aiuto, lacuna e prossimo passo con riferimento al messaggio in `plugins/course-manager/data/sessions.json`. Le osservazioni T/P/E sono valutazioni del tutor, non certificazioni di autonomia. La registrazione dipende dalla chiamata dello strumento da parte del modello.
- **Verifiche.** Test isolati con l'host 0.9.2 su 14 moduli, separazione delle fonti e persistenza. Gemini ha richiamato il materiale M5 prima della diagnosi e ha identificato L7 nella prova di pianificazione. Nell'app sono stati verificati il pannello, le cinque fonti, M5 con E06–E07 e la lista delle chat collegabili. Nessuna chat di prova aggiunta ai progressi reali.

### 3. Roadmap e calendario — attivi

Dalla barra laterale apro **Course Manager**. In **Oggi** vedo il programma della V2, gli eventuali recuperi e l’ultima lezione collegata. Posso scegliere liberamente un altro modulo. In **Moduli** trovo le lezioni, le chat e gli esercizi. **Calendario** mostra una settimana per volta, con le ore di Crypto e, dove indicate, quelle di Network. Le date sono lette nel fuso di Roma. Il calendario della V2 copre il periodo dal 7 dicembre 2026 al 12 gennaio 2027, con 93 ore previste per Crypto. La data d’esame proviene dalla roadmap.

**Registro** raccoglie ciò che dichiaro di aver fatto. Posso inserire un’attività svolta, parziale o rinviata. Tengo distinti teoria, prove ed esercizi, tempo inizialmente stimato, minuti attivi, esito e assistenza. I tempi sono facoltativi. Se ho già un punto di ripresa del tutor, «Registra lezione» suggerisce modulo, ambito e argomento. Nella sintesi degli esercizi autonomi contano solo i quesiti che dichiaro nuovi, corretti e svolti senza aiuti. Nessun avanzamento deriva dal calendario o da una nota scritta.

**Recuperi.** Per un’attività parziale o rinviata indico il prossimo passo. Il plugin propone un blocco all’interno delle ore nominali di Crypto, sottraendo i minuti registrati e quelli già proposti. Usa la mia stima residua oppure, con almeno tre attività svolte dello stesso tipo con durata positiva, la mediana delle ultime sette. Altrimenti propone 30 minuti. Segnala l’eventuale parte che non entra nel blocco. Non sposta capitoli nella settimana di ripasso, non occupa i giorni liberi e protegge le simulazioni. Se riprendo un’attività uso «Registra seguito» per aggiornare il recupero. Posso annullare l’ultimo inserimento.

**Dati e limiti.** Il registro resta in `plugins/course-manager/data/agenda.json` nel profilo LearnHarness. Quando il tutor richiama il contesto iniziale, Gemini può ricevere la proposta del giorno e gli ultimi tre resoconti del modulo. Il plugin non riscrive il calendario di Obsidian, non attribuisce ore non dichiarate e non sincronizza le memorie di `_STUD2`. Una nuova roadmap richiederà la verifica delle date e delle tabelle. [Guida e ripristino](<file:///C:/Users/Luca/Documents/LearnHarness/course-manager/README.md>).

**Verifiche.** Test isolati su calendario, registro, recuperi, persistenza, annullamento, ripresa delle chat e passaggio di contesto a Gemini. Controlli dell’interfaccia in tema scuro e chiaro, a 1120 e 370 px. Nell’installazione reale sono state aperte le quattro sezioni senza creare progressi fittizi.

### 4. Gestione dei corsi dalla chat — attiva in Course Manager 3.0.0

Apro una nuova sessione **Teaching** per la pianificazione. Per distinguerla con certezza da una lezione inizio con **Gestione corsi**. Posso usare una sola conversazione di gestione per più materie. Da **Course Manager → Pianifica in chat** posso copiare gli esempi o riaprire la conversazione. La creazione della nuova chat e l’invio del primo messaggio rimangono manuali.

> Gestione corsi. Vorrei aggiungere il corso di Network Infrastructures. Guarda nella cartella NETWORK, individua indice, metodo, roadmap e slide. Distingui i moduli teorici dai laboratori e chiedimi soltanto ciò che serve per pianificare insieme.

> Gestione corsi. Venerdì non posso studiare. Riorganizziamo la settimana di Network e Cryptography, tenendo liberi i giorni di riposo e senza spostare le simulazioni. Mostrami cosa cambierebbe.

- **Materiali.** Il plugin riconosce le cartelle locali di Network, Cryptography e Distributed Systems tramite le scorciatoie `network`, `crypto` e `ds`. Per altre materie indico il percorso assoluto della cartella didattica nel mio profilo Windows. La sola allegazione in chat non garantisce un riferimento persistente. Per riusare i materiali nelle lezioni chiedo di collegare i file al corso e ai moduli. Testi Markdown, TXT e CSV vengono letti a pagine. Per PDF e immagini il tutor può utilizzare gli strumenti nativi disponibili. Un nome di file non certifica che il contenuto sia stato letto.
- **Proposte.** Posso concordare nome, alias, metodo, materiali, moduli, esercizi, data d’esame e giornate di studio. Una bozza comprende anche più corsi. Le modifiche successive nella stessa chat si accumulano e sostituiscono il vecchio codice. Per approvare scrivo in un messaggio separato **Confermo** seguito dal codice di sei caratteri mostrato da Gemini, senza aggiungere altro. Posso chiedere di scartare la bozza. Una bozza superata da una modifica in un’altra conversazione va scartata e ricreata.
- **Calendario.** La pianificazione usa una voce aggregata per corso e giorno, con minuti e obiettivo. Posso specificare orari nel testo. La vista **Tutti i corsi** somma le durate e avvisa oltre cinque ore. Non verifica le sovrapposizioni orarie. La quota Network della V2 è conteggiata quando manca una voce Network per quella data. Le ore previste non sono ore studiate.
- **Lezioni.** Dopo il salvataggio, scelgo il corso dal menu e apro una chat Teaching separata per il modulo, ad esempio «Continuiamo con il modulo M2 di Network». Per un corso appena creato uso il nome registrato o un alias. Se un modulo cambia argomento, mantengo l’ID per lo stesso contenuto oppure chiedo di archiviare il precedente e creare un nuovo ID.
- **Revisioni.** Posso chiedere «Mostrami le revisioni e proponi il ripristino della revisione 1». Il ripristino riguarda l’insieme dei piani e richiede una nuova conferma. Sono conservate le ultime 20 revisioni. Se un ripristino eliminerebbe corsi o moduli, il plugin lo blocca e posso chiedere modifiche mirate. Registri e chat restano separati dalle revisioni.
- **Dati.** La V2 di Crypto rimane la base. I cambiamenti approvati, le bozze e le revisioni sono locali in `plugins/course-manager/data/courses.json`. Le altre materie hanno un registro separato. Obsidian resta in sola lettura. Per rivedere il piano con Gemini possono entrare nella conversazione nomi dei file, estratti, calendario e resoconti pertinenti. I riferimenti aggiuntivi non sostituiscono automaticamente la struttura del compendio originale di Crypto.

**Verifica.** In ambiente isolato Gemini ha creato una bozza per un corso fittizio, spostato un’attività e applicato il piano dopo conferma. Test locali hanno coperto materiali di Network, isolamento dei corsi, codici errati, bozze superate, persistenza e ripristino. Nell’app sono stati aperti i nuovi controlli senza aggiungere corsi o attività di prova al profilo reale.

## Schemi SVG nella chat

**Realizzato — [SVG Tutor 1.5.0](<file:///C:/Users/Luca/Documents/LearnHarness/svg-tutor>).** Il tutor riceve istruzioni per generare SVG quando utili, ispirati agli schemi di CR UNICO. Il plugin valida gli SVG, mostra solo l'immagine in chat e apre lo zoom con un clic. In *Settings → SVG Tutor* un cursore regola l'anteprima dal 50% al 175%. Il 100% è la misura intermedia.

Per Obsidian uso **Ctrl+C** o **Copia immagine** nella vista ingrandita e poi **Ctrl+V** nella nota. La copia è in PNG ad alta risoluzione. **Scarica SVG** conserva il vettoriale. Il drag and drop è stato rimosso. L'opzione TikZ di [Rich Code Blocks](https://github.com/amosblomqvist/learnharness/blob/v0.9.2/plugins/rich-code-blocks/README.md) è stata disattivata per evitare istruzioni contrastanti.

## Condivisione della sessione in diretta

**Priorità secondaria, rinviata.** Seguiamo la stessa spiegazione, poi ciascuno tenta l'esercizio individualmente. Solo dopo confrontiamo le risposte. Un'eventuale gestione dei tentativi dovrà mantenere separati aiuti ed evidenze dei due studenti.

Io conduco la lezione e rispondo al tutor dal mio PC. Un amico apre un link privato nel browser e segue in sola lettura la conversazione, comprese le domande, gli schemi e il testo mentre viene generato.

Un prototipo via plugin potrebbe leggere a brevi intervalli lo stato della sessione aperta e inoltrare solo il contenuto visibile al partecipante. Per seguire direttamente il flusso della sessione anche quando cambio schermata, si potrebbe aggiungere un’API pubblica a LearnHarness. [API dei plugin](https://github.com/amosblomqvist/learnharness/blob/main/docs/plugin-authoring.md#custom-top-bar-controls) · [Architettura dello streaming](https://github.com/amosblomqvist/learnharness/blob/main/docs/architecture.md#storage-and-notifications)

Per collegarsi da casa, l’amico potrebbe raggiungere la pagina ospitata sul mio PC tramite una rete privata oppure usare un link web servito da un servizio esterno che inoltra gli aggiornamenti. In entrambi i casi il tutor gira sul mio PC e LearnHarness resta aperto durante la lezione.
