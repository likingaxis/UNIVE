# DS Lesson 22 — Byzantine Reliable Broadcast, Firme Digitali e Impossibilità del Byzantine Agreement

> [!info] Nota di preparazione per la lezione di oggi (King Algorithm)
> Questa nota è una sintesi AI-assisted basata sulla trascrizione della Lezione 22 e sulle slide ufficiali (`DS-2223-Byzantine_broadcast.pdf`, pp. 48–71; `DS-2223-Byzantine_agreement.pdf`, pp. 1–28). Il professore si è fermato alla **slide 28** di *Byzantine Agreement*, subito dopo il teorema di impossibilità per $n \le 3f$: la lezione di oggi ripartirà dalla **slide 29** con il **King Algorithm**.

## Cosa ti serve ricordare per seguire la lezione di oggi

Prima di entrare nei dettagli della Lezione 22, ecco i quattro punti fissi su cui si appoggerà oggi il **King Algorithm**:

1. **Modello di sistema**: sistema **sincrono a round** (ogni messaggio inviato da un corretto al round $r$ arriva entro la fine del round $r$) con **canali autenticati tramite MAC**, ma **senza firme digitali**.
2. **Soglia di resilienza**: senza firme digitali serve necessariamente $f < n/3$, cioè $n \ge 3f + 1$ (dimostrato nella seconda metà della Lezione 22).
3. **Validità usata nel Byzantine Agreement**: non si usa la validità dei crash (*any-input*), ma la **All-same validity (Weak validity)**: se tutti i processi corretti propongono lo stesso valore $v$, la decisione deve essere $v$.
4. **Confronto chiave**: con i guasti *crash* in un sistema sincrono si poteva tollerare qualsiasi numero di guasti ($f < n$, ad esempio con lo *Hierarchical Consensus*); con i guasti *bizantini* e soli MAC il limite scende a $f < n/3$. Oggi vedrai come adattare l'idea dello *Hierarchical Consensus* al modello bizantino tramite fasi con un "Re" (*King*) a turno.

---

## 1. Byzantine Reliable Broadcast (BRB) — Authenticated Double-Echo

Nella lezione precedente avevamo costruito il **Byzantine Consistent Broadcast** (algoritmo *Authenticated Echo*, basato su fasi `SEND` ed `ECHO` con quorum bizantino $> \frac{N+f}{2}$). Quella primitiva garantisce la **Consistency** (due processi corretti non possono mai consegnare messaggi diversi $m \neq m'$), ma non garantisce la **Totality**: se il mittente $s$ è bizantino, può inviare `SEND` e `ECHO` in modo selettivo così che un processo corretto superi la soglia $> \frac{N+f}{2}$ e consegni $m$, mentre altri processi corretti non raggiungono mai la soglia e restano bloccati senza consegnare nulla.

Il **Byzantine Reliable Broadcast (BRB)** risolve questa partizione aggiungendo la proprietà di **Totality**: *se almeno un processo corretto consegna un messaggio $m$, allora tutti i processi corretti devono consegnare $m$*. Insieme alla *Consistency* e alla *Validity*, ciò impone una semantica "tutto o niente": se $s$ è corretto, tutti consegnano $m$; se $s$ è bizantino, o consegnano tutti lo stesso $m$, oppure non consegna nessuno.

### L'idea della fase READY e delle due soglie

Per ottenere la *Totality* (in un sistema **asincrono** con canali autenticati MAC e $N > 3f$), l'algoritmo **Authenticated Double-Echo** (Bracha, `Byzantine_broadcast.pdf`, p. 61) mantiene intatte le fasi `SEND` ed `ECHO`, ma sostituisce la consegna finale della fase `ECHO` con l'invio di un messaggio `[READY, m]` a tutti i processi.

A questo punto entrano in gioco **due soglie distinte** sui messaggi `READY` ricevuti per uno stesso messaggio $m$:

- **Soglia di amplificazione $T_A = f + 1$** (`> f` messaggi `[READY, m]`): poiché i processi bizantini sono al più $f$, ricevere almeno $f + 1$ messaggi `READY` per $m$ dimostra che **almeno uno dei mittenti è un processo corretto**. Un processo corretto che non aveva raggiunto il quorum nella fase `ECHO` può quindi unirsi in sicurezza e inviare a sua volta `[READY, m]` a tutti (*amplificazione*).
- **Soglia di consegna $T_D = 2f + 1$** (`> 2f` messaggi `[READY, m]`): un processo consegna $m$ (`brb-Deliver`) solo quando vede almeno $2f + 1$ messaggi `READY` per $m$. Poiché al più $f$ di questi provengono da nodi bizantini, almeno $f + 1$ provengono da processi corretti, i quali hanno inviato `[READY, m]` a tutti. Di conseguenza, ogni altro processo corretto riceverà almeno $f + 1$ messaggi `READY`, attiverà l'amplificazione e invierà a sua volta `[READY, m]`. Poiché i processi corretti sono $N - f$ e per ipotesi $N \ge 3f + 1$, si ottiene $N - f \ge 2f + 1$: ogni processo corretto riceverà quindi almeno $2f + 1$ `READY` e consegnerà $m$.

![[ds-l22-brb-thresholds.svg|800]]

### Pseudocodice compatto (Algorithm 3.18)

Ogni processo mantiene tre flag booleani (`sentecho`, `sentready`, `delivered`, inizialmente `FALSE`) e due array `echos[1..N]` e `readys[1..N]` (inizialmente $\bot$) che registrano **solo il primo** `ECHO` e il primo `READY` ricevuti da ciascun mittente, impedendo a un bizantino di votare più volte.

```text
// 1. Fase SEND (solo il mittente s)
upon event <brb, Broadcast | m>:
    forall q in Π do send [SEND, m] to q

// 2. Fase ECHO (identica al Consistent Broadcast)
upon receiving [SEND, m] from s with sentecho == FALSE:
    sentecho := TRUE
    forall q in Π do send [ECHO, m] to q

upon receiving [ECHO, m] from p:
    if echos[p] == ⊥ then echos[p] := m

// Linea L1: ingresso nella fase READY tramite quorum bizantino
upon exists m != ⊥ such that #{p | echos[p] == m} > (N + f)/2 and sentready == FALSE:
    sentready := TRUE
    forall q in Π do send [READY, m] to q

// 3. Fase READY: raccolta, amplificazione (T_A) e consegna (T_D)
upon receiving [READY, m] from p:
    if readys[p] == ⊥ then readys[p] := m

// Linea L2: amplificazione (soglia T_A = f + 1)
upon exists m != ⊥ such that #{p | readys[p] == m} > f and sentready == FALSE:
    sentready := TRUE
    forall q in Π do send [READY, m] to q

// Linea L3: consegna (soglia T_D = 2f + 1)
upon exists m != ⊥ such that #{p | readys[p] == m} > 2f and delivered == FALSE:
    delivered := TRUE
    trigger <brb, Deliver | s, m>
```

### Correttezza e complessità

- **Validity**: se il mittente $s$ è corretto, tutti gli $N - f$ corretti inviano `[ECHO, m]`. Poiché $N > 3f \implies N - f > \frac{N+f}{2}$, tutti i corretti eseguono la linea `L1` e inviano `[READY, m]`. Essendo $N - f \ge 2f + 1$, ogni corretto raggiunge la soglia `L3` e consegna $m$.
- **No duplication & Integrity**: garantite rispettivamente dal flag `delivered` e dai canali autenticati.
- **Consistency**: nessun paio di processi corretti può inviare `READY` per due messaggi diversi $m \neq m'$. Alla linea `L1` ciò è impossibile per l'intersezione dei quorum bizantini (come nel Consistent Broadcast: due insiemi di taglia $> \frac{N+f}{2}$ si intersecano in almeno $f+1$ nodi, quindi almeno un corretto). Per la linea `L2`, si procede per induzione sul **primo processo corretto** che amplifica: avendo visto almeno $f+1$ `READY`, almeno uno proviene da un corretto che ha eseguito `L1`, quindi amplifica esattamente lo stesso messaggio $m$; per induzione vale per tutti i successivi. Poiché per consegnare alla linea `L3` servono $2f + 1$ `READY` (di cui almeno $f + 1$ corretti), due corretti non possono consegnare messaggi diversi.
- **Totality**: segue dalla catena illustrata nella figura sopra (`L3` $\implies \ge f+1$ corretti inviano `READY` $\implies$ tutti raggiungono `L2` e amplificano $\implies \ge N-f \ge 2f+1$ `READY` $\implies$ tutti raggiungono `L3`).
- **Complessità**: la complessità in messaggi rimane $O(N^2)$ (ogni corretto invia al più un broadcast `ECHO` e un broadcast `READY`). Quanto alla latenza in round asincroni, nel caso senza guasti bastano 3 passi (`SEND`, `ECHO`, `READY`), ma in presenza di bizantini il numero di passi può crescere formando una **catena di amplificazioni** (i bizantini consegnano messaggi selettivamente per far scattare la soglia $f+1$ a un corretto per volta).

---

## 2. Canali Autenticati (MAC) vs Firme Digitali in Sincrono

Con soli **MAC** (canali autenticati punto-punto), il limite di resilienza $f < N/3$ è necessario sia in asincrono sia in sincrono. Un MAC dimostra solo a chi riceve un pacchetto che esso proviene dal mittente dichiarato, ma non può essere inoltrato a terzi come prova non falsificabile: un processo malizioso potrebbe inventare un pacchetto affermando di averlo ricevuto da $s$.

Se invece il sistema è **sincrono a round** e dispone di **firme digitali** (crittografia a chiave pubblica, dove nessuno può falsificare la firma $\sigma_s$ del mittente $s$), emergono due proprietà che aumentano drasticamente la resilienza fino a $f < N$:

1. **Rilevazione del silenzio**: in un sistema sincrono, se un processo doveva inviare un messaggio al round $r$ e non lo fa, è sicuramente bizantino. (Ricorda che nel modello bizantino un *crash* è un caso particolare di guasto bizantino e consuma lo stesso budget $f$).
2. **Proof of equivocation**: l'*equivocation* è il comportamento di un mittente bizantino che invia messaggi diversi a destinatari diversi. Con le firme digitali, due messaggi distinti $m \neq m'$ entrambi firmati validamente da $s$ costituiscono una prova crittografica verificabile da chiunque che $s$ è bizantino.

### Consistent Broadcast sincrono a 2 round con firme ($f < N$)

- **Round 1 (`SEND`)**: il mittente $s$ firma il proprio messaggio $m$ e invia `[SEND, m, σ_m]` a tutti. Ogni processo salva quanto ricevuto in una variabile locale `RCVD`.
- **Round 2 (`ECHO`)**: ogni processo fa broadcast di un messaggio `ECHO` contenente il pacchetto `SEND` firmato che ha ricevuto al Round 1. Alla fine del Round 2, un processo **consegna `RCVD` solo se non ha ricevuto alcun `ECHO` contenente un `SEND` valido firmato da $s$ con un messaggio diverso da `RCVD`**.

La **Consistency** è immediata: se due processi corretti $p_1$ e $p_2$ ricevessero due messaggi diversi $m \neq m'$ al Round 1, al Round 2 se li scambierebbero entrambi (grazie alla sincronia), rileverebbero l'equivocation e nessuno dei due consegnerebbe. Questo vale anche se ci sono solo due processi corretti su $N$ ($f < N$).

Tuttavia, **questo algoritmo a 2 round NON è Reliable**: viola la *Totality*. Un mittente bizantino può infatti inviare lo stesso `[SEND, m, σ_m]` a tutti i corretti al Round 1, ma poi al Round 2 inviare un secondo messaggio validamente firmato `[ECHO, m', σ_m']` **solo a un sottoinsieme** dei corretti. Chi riceve anche $m'$ vede l'equivocation e scarta, mentre gli altri consegnano $m$. Come osservato a lezione, per renderlo *Reliable* servirebbero $f + 1$ round aggiuntivi di inoltro, così da garantire che almeno un round propaghi l'eventuale prova di equivocation a tutti i corretti.

![[ds-l22-signed-equivocation.svg|800]]

---

## 3. Byzantine Agreement: Specifiche e Scelta della Validità

Passando dal broadcast al **consenso bizantino** (*Byzantine Agreement*, `Byzantine_agreement.pdf`, pp. 1–9), ci poniamo in un sistema **sincrono a round con canali autenticati (MAC) e senza firme digitali**. (In un sistema puramente asincrono il consenso deterministico è impossibile già con un solo crash per il teorema FLP, e quindi a maggior ragione con un bizantino; in *eventually synchronous* si usano invece algoritmi come **PBFT**, *Practical Byzantine Fault Tolerance*).

Nel consenso con guasti *crash* la proprietà di **Validity** richiedeva: *"se un processo decide $v$, allora $v$ è stato proposto da qualche processo"* (**Any-input validity**). In presenza di processi bizantini questa definizione può essere inadeguata: se pensiamo a un insieme di altimetri su un aereo, decidere il valore falsato proposto dal sensore guasto causerebbe un incidente.

Verrebbe naturale sostituirla con una **Correct-input validity** (*"il valore deciso deve essere stato proposto da un processo corretto"*), ma **questa proprietà è impossibile da implementare**: un processo bizantino può infatti modificare il proprio valore di proposta iniziale (ad esempio sostituire `10` con `7`) e poi eseguire il protocollo alla lettera come un processo corretto, risultando completamente indistinguibile.

Si adotta quindi una versione più debole ma implementabile e utile nei sistemi di sensori: la **All-same validity (o Weak validity)**.

### Specifica formale del Byzantine Agreement

Ogni processo invoca `Propose(v)` e produce `Decide(v)` soddisfacendo quattro proprietà:

| Proprietà | Definizione |
| :--- | :--- |
| **Termination** | Ogni processo corretto alla fine decide un valore. |
| **All-same validity (Weak validity)** | Se **tutti** i processi corretti propongono lo stesso valore $v$, allora l'unica decisione possibile è $v$. |
| **Integrity** | Nessun processo corretto decide più di una volta. |
| **Agreement** | Nessuna coppia di processi corretti decide valori diversi (non si può imporre la variante *uniform* perché un bizantino può decidere arbitrariamente). |

---

## 4. Impossibilità del Byzantine Agreement per $n \le 3f$ (senza firme)

L'obiettivo della seconda parte della lezione (`Byzantine_agreement.pdf`, pp. 10–28) è dimostrare il seguente teorema:

> **Teorema (`Byzantine_agreement.pdf`, p. 28)**: *Anche in un sistema sincrono con canali autenticati (senza firme digitali), non esiste alcun algoritmo che risolva il Byzantine Agreement con all-same validity se un terzo o più dei processi sono bizantini ($n \le 3f$). Pertanto $f < n/3$ (cioè $n \ge 3f + 1$) è una condizione necessaria.*

La dimostrazione procede in due fasi: prima si dimostra l'impossibilità per il caso base **$n = 3, f = 1$** mediante uno **Scenario Argument**, poi si estende il risultato a qualsiasi **$n = 3f$**.

### Passo 1: Impossibilità per $n = 3, f = 1$ (Anello $S$ a 6 processi)

Supponiamo per assurdo che esista un algoritmo corretto $A$ che risolve il Byzantine Agreement su un triangolo di **3 processi** ($P_1, P_2, P_3$) tollerando **1 bizantino**.

Poiché $A$ è semplicemente codice eseguibile, possiamo lanciare $A$ su un **sistema ausiliario $S$ composto da 6 processi tutti corretti disposti ad anello** (due copie per ciascun identificatore):
- sul lato sinistro dell'anello (nodi **grigi**) collochiamo $P_1, P_2, P_3$ che propongono tutti `0`;
- sul lato destro dell'anello (nodi **blu**) collochiamo $P_2, P_3, P_1$ che propongono tutti `1`.

Poiché $A$ non è stato progettato per 6 processi, un comportamento anomalo su $S$ non viola di per sé la correttezza di $A$. La forza della dimostrazione sta però nell'**indistinguibilità tramite tagli**: qualunque coppia di nodi adiacenti in $S$ può essere inserita in un sistema valido da 3 processi ($B, B', B''$) dove il terzo nodo è un **processo bizantino** che simula in memoria (come 4 macchine virtuali collegate tra loro) gli altri 4 processi dell'anello $S$, inoltrando sui due link verso i corretti gli stessi identici messaggi negli stessi identici istanti.

Applicando questo principio di simulazione a tre tagli diversi di $S$, si ottengono quattro fatti in sequenza:

1. **Fact 1 (Terminazione su $S$)**: ogni processo in $S$ deve terminare e decidere un valore. Se ad esempio $P_2$ grigio non terminasse su $S$, allora nel sistema ridotto $B$ formato da $\{P_2\text{ grigio}, P_3\text{ grigio}, \text{Byz}\}$ (dove `Byz` simula gli altri 4 nodi) $P_2$ riceverebbe esattamente gli stessi messaggi e non terminerebbe nemmeno in $B$, violando la *Termination* di $A$ su 3 nodi. Lo stesso argomento vale per ogni nodo di $S$.
2. **Fact 2 ($P_2$ e $P_3$ grigi decidono `0` su $S$)**: nel taglio verde (sistema $B$ con $P_2$ e $P_3$ grigi + `Byz`), entrambi i processi corretti propongono `0`. Per **All-same validity**, in $B$ devono decidere `0`. Poiché dal loro punto di vista $S$ è indistinguibile da $B$, $P_2$ e $P_3$ grigi devono decidere `0` anche in $S$.
3. **Fact 3 ($P_3$ e $P_1$ blu decidono `1` su $S$)**: analogamente, nel taglio blu (sistema $B'$ con $P_3$ e $P_1$ blu + `Byz`), entrambi i processi corretti propongono `1`. Per **All-same validity**, in $B'$ devono decidere `1`, e quindi decidono `1` anche in $S$.
4. **Contraddizione (Violazione di Agreement su $B''$)**: consideriamo infine il taglio arancione che isola $\{P_3\text{ grigio}, P_1\text{ blu}\}$ e costruiamo il sistema ridotto $B''$ da 3 nodi in cui `Byz` simula i 4 nodi restanti (`P2(0) — P1(0) — P2(1) — P3(1)`). Anche $B''$ è indistinguibile da $S$ per i due processi corretti: dunque $P_3$ grigio decide `0` (per Fact 2) e $P_1$ blu decide `1` (per Fact 3). Ma $B''$ è un sistema valido da 3 nodi con 1 solo bizantino, quindi $A$ viola la proprietà di **Agreement**! Assurdo.

![[ds-l22-impossibility-ring.svg|800]]

> [!tip] Perché servono proprio 6 nodi e tutti corretti in $S$?
> Come chiarito dal professore rispondendo alle domande in aula: servono tutti e 6 i nodi (due copie per ogni ID, una con input `0` e una con input `1`) per poter costruire i tagli indipendentemente dagli ID e garantire la terminazione di ogni copia (Fact 1). Inoltre, in $S$ tutti i processi sono corretti perché **il sistema $S$ serve a definire esattamente il codice che il processo `Byz` esegue in memoria** nei sistemi ridotti $B, B', B''$.

### Passo 2: Estensione da $n = 3, f = 1$ a $n = 3f$ (Riduzione tramite Supernodi)

Una volta dimostrato che $n = 3, f = 1$ è impossibile, l'impossibilità per qualsiasi $n = 3f$ con $f$ bizantini (es. $n=6, f=2$; $n=9, f=3$) segue per riduzione diretta:

Supponiamo per assurdo che esista un algoritmo $A$ capace di risolvere il Byzantine Agreement con $n = 3f$ processi tollerando $f$ bizantini. Possiamo allora prendere **3 server fisici** ($S_1, S_2, S_3$) di cui al più 1 bizantino, e far girare su ciascun server fisico **$f$ macchine virtuali** che eseguono l'algoritmo $A$ (per un totale di $3f$ processi virtuali). Se un server fisico è bizantino, al più le sue $f$ macchine virtuali si comportano in modo bizantino; poiché $A$ deve tollerare qualsiasi sottoinsieme di $f$ bizantini, a maggior ragione deve funzionare anche in questo caso. Avremmo così risolto il consenso su 3 server fisici con 1 bizantino, contraddicendo il Passo 1.

![[ds-l22-supernode-reduction.svg|800]]

---

## 5. Ponte verso la lezione di oggi: il King Algorithm (slide 29+)

Ora hai tutti i prerequisiti per seguire subito la continuazione di oggi:
- Sappiamo che senza firme digitali $n \ge 3f + 1$ è il minimo indispensabile.
- Da **slide 29**, il professore mostrerà che $n \ge 3f + 1$ è anche **sufficiente** in un sistema sincrono con MAC, presentando il **King Algorithm**: l'algoritmo esegue $f + 1$ fasi (in modo da garantire almeno una fase con un *King* corretto), ciascuna divisa in 3 round (*Vote*, *Propose*, *King*). I primi due round proteggono l'*All-same validity* (se tutti i corretti hanno già lo stesso valore, nessuno cambia idea neanche se il King è bizantino), mentre quando il King è corretto forza tutti i corretti a convergere sullo stesso valore.

---

> [!note]- Esercizio finale svolto in aula (Registri 1-N Regular e Atomic su anello)
> Negli ultimi 15 minuti della Lezione 22 il professore ha discusso un esercizio di ripasso (con processi tutti corretti e link punto-punto perfetti disposti ad anello, dove ogni processo conosce $N$):
>
> 1. **Registro 1-N Regular su anello**: ogni processo mantiene una variabile locale (inizialmente $\bot$). Per scrivere $v$, il *writer* aggiorna la propria variabile e invia un messaggio `WRITE(v)` lungo l'anello; ogni nodo aggiorna la propria variabile locale e inoltra il messaggio. Quando il messaggio torna al *writer*, la `write` termina. Per leggere, ogni *reader* restituisce semplicemente il proprio valore locale: durante la scrittura può leggere il valore vecchio o il nuovo (lecito per un registro *regular*), mentre dopo la fine della `write` il giro completo garantisce che tutti abbiano già il nuovo valore.
> 2. **Registro 1-N Atomic su anello (due soluzioni)**: la lettura puramente locale viola l'atomicità (durante una scrittura, un nodo già aggiornato può leggere il valore nuovo e subito dopo un nodo non ancora raggiunto legge il valore vecchio).
>    - *Soluzione A (proposta in aula, più semplice)*: solo il *writer* conserva il valore; la `write` è locale sul *writer*. Per leggere, un *reader* invia un messaggio lungo l'anello; quando il messaggio raggiunge il *writer*, questo vi inserisce il valore corrente e lo lascia proseguire fino al *reader*. Ogni lettura iniziata dopo il ritorno di una lettura precedente raggiunge il *writer* in un istante successivo e vede quindi un valore uguale o più recente.
>    - *Soluzione B (doppio giro con lock, proposta dal professore)*: la `write` fa due giri dell'anello. Nel primo giro scrive il nuovo valore su tutti i nodi ma imposta un flag `can_read := FALSE` (le letture locali attendono finché il flag è falso); nel secondo giro sblocca `can_read := TRUE` su tutti i nodi e al ritorno termina la `write`. Così nessun nodo può restituire il nuovo valore prima che tutti i nodi lo abbiano già salvato in memoria.

---

## Fonti

- **Trascrizione**: [[DS LESSON 22 TRANSCRIPT]] (`DS LEZIONE 22.m4a`, 138.5 min).
- **Slide Byzantine Broadcast**: `Assets/SLIDES/DS-2223-Byzantine_broadcast.pdf` (pp. 48–64: Byzantine Reliable Broadcast e Algorithm 3.18; pp. 65–71: MAC vs firme digitali e Consistent Broadcast sincrono a 2 round).
- **Slide Byzantine Agreement**: `Assets/SLIDES/DS-2223-Byzantine_agreement.pdf` (pp. 1–9: specifica e *all-same validity*; pp. 10–28: dimostrazione di impossibilità per $n = 3, f = 1$ ed estensione a $n = 3f$; da p. 29: *King Algorithm*, lezione successiva).
- **Diagrammi SVG (AI-authored da slide/trascrizione)**: `ds-l22-brb-thresholds.svg`, `ds-l22-signed-equivocation.svg`, `ds-l22-impossibility-ring.svg`, `ds-l22-supernode-reduction.svg` in `Assets/DS PIC/`.
