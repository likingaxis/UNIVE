## Modelli di rete: OSI vs TCP/IP
Confronto di riferimento tra i 7 livelli del modello OSI e i 4 livelli dello stack TCP/IP:

![[Pasted image 20261128105921.png|360]]

## Indirizzamento IPv4, Subnetting e Domini di Collisione
![[net-lab-ipv4-subnetting.svg|640]]

- **Subnetting:** processo di suddivisione di una rete IPv4 ($32$ bit) in sottoreti più piccole, spostando bit dalla parte *host* alla parte *network*.
  Con $h$ bit dedicati alla parte host si ottengono $2^h$ indirizzi totali, di cui gli indirizzi assegnabili ai dispositivi sono:
  $$2^h - 2$$
  escludendo il **Network ID** (tutti i bit host a `0`) e il **Broadcast** (tutti i bit host a `1`), salvo nelle subnet punto-punto `/31` in cui entrambi i $2$ indirizzi sono assegnabili.
- **Netmask:** maschera a $32$ bit formata da $N$ bit `1` contigui per la parte network/subnet e $32 - N$ bit `0` per la parte host (espressa anche in formato CIDR, es. `/24`).
  Applicata in **AND bit a bit** a un indirizzo IP qualsiasi della rete restituisce il relativo **Network ID**:
  $$\text{Network ID} = \text{IP} \mathbin{\&} \text{Netmask}$$
- **Subnet:** sottoinsieme di host con lo stesso Network ID (`IP AND Netmask` identico), che formano un unico dominio di broadcast e comunicano direttamente a Livello 2.
  Per raggiungere host appartenenti ad altre subnet è invece necessario un router (Livello 3).
- **Dominio di collisione:** insieme di interfacce che comunicano sullo stesso mezzo trasmissivo al Livello 2 OSI (Data Link), per cui se trasmettono contemporaneamente provocano una collisione.
  I router separano i domini di collisione perché predispongono una porta dedicata per ciascun collegamento; in Katharà i domini di collisione corrispondono alle lettere definite in `lab.conf`.
- **Gateway:** interfaccia del router appartenente alla stessa subnet dell'host che gli consente di comunicare con dispositivi di altre subnet.

### Topologia multi-subnet di riferimento (`lab_ospf_small`)
In una rete con percorsi ridondati tra due LAN (`10.10.1.0/24` e `10.10.2.0/24`), ciascun collegamento tra router o verso una LAN definisce un dominio di collisione e una subnet distinta:

![[net-lab-ospf-topology.svg|620]]

## Classificazione delle rotte (Routing Classification)
Ogni voce della routing table si classifica in base a due criteri: come la rotta è stata appresa (*Static*, *Dynamic* via protocollo, *Directly connected*) e quali destinazioni copre (*Specific* per un prefisso preciso oppure *Default* `0.0.0.0/0` come fallback):

![[net-lab-route-classification.svg|640]]

## NAT (Network Address Translation)
Meccanismo utilizzato dal router per riscrivere gli indirizzi (e, nel caso di PAT/NAPT, anche le porte TCP/UDP) nell'intestazione dei pacchetti in transito, così da inoltrarli con un altro indirizzo IP ad esempio verso un server esterno.
Quando arrivano le risposte, il router esegue la traduzione inversa e recapita i pacchetti all'host richiedente.

## Protocolli di controllo: ICMP
**ICMP** (*Internet Control Message Protocol*) è un protocollo del **Livello Network / Internet** (Livello 3 OSI, Livello 2 TCP/IP), distinto dai protocolli di trasporto **TCP** e **UDP** (Livello 4 OSI, Livello 3 TCP/IP).
Pur essendo incapsulato all'interno di un pacchetto IP, non utilizza porte né trasporta traffico applicativo, ma serve a inviare messaggi di controllo ed errore tra dispositivi (come nei comandi `ping` e `traceroute`).

## IP Forwarding e Routing Table
- **IP forwarding:** abilita il router a inoltrare pacchetti ricevuti non destinati a sé stesso.
  Si verifica lo stato e lo si abilita tramite:
  ```bash
  sysctl net.ipv4.ip_forward
  sysctl -w net.ipv4.ip_forward=1
  ```
- **Routing table:** tabella presente in ogni dispositivo che stabilisce verso quale interfaccia e quale eventuale next hop inoltrare un pacchetto.
  Si aggiungono rotte statiche manuali con:
  ```bash
  ip route add <dest_network>/<netmask> via <next_hop_ip>
  ```

## DHCP (Dynamic Host Configuration Protocol)
Protocollo che permette di distribuire automaticamente agli host i parametri di configurazione di rete:
- Indirizzi IP
- Subnet mask
- Default gateway
- Eventualmente DNS server

Un host che si connette alla rete privo di IP comunica in **broadcast** alla ricerca di un server DHCP tramite **UDP**, usando la porta `68` lato **DHCP Client** e la porta `67` lato **DHCP Server**.
L'assegnazione segue la procedura **DORA** (*Discover, Offer, Request, Acknowledge*):

![[net-lab-dhcp-dora.svg|500]]

Un'ulteriore caratteristica da ricordare è il **Lease Time**: un indirizzo IP non viene mai assegnato in modo permanente, ma per un intervallo di tempo limitato.
Il client può rinnovare il lease prima della scadenza per evitare di cambiare indirizzo.

## OSPF (Open Shortest Path First)
Protocollo di routing dinamico introdotto per superare i tre limiti principali dello static routing:
- **Scalabilità:** apprendimento automatico delle rotte senza configurazione manuale su ogni router.
- **Reliability (affidabilità):** rilevamento automatico dei guasti e ricalcolo dei percorsi ridondanti.
- **Heterogeneity (eterogeneità):** interoperabilità tra router di produttori e sistemi operativi diversi tramite uno standard comune.

OSPF presenta quattro caratteristiche chiave:
- **IGP (*Interior Gateway Protocol*):** opera all'interno di un singolo **Autonomous System (AS)**, cioè un insieme di reti e router gestiti da un'unica autorità amministrativa.
- **Link-State:** ogni router mantiene la mappa esatta e identica di tutti i nodi, dei collegamenti e dei relativi costi all'interno della propria area (salvata nell'**LSDB**).
- **Shortest Path First:** applica l'algoritmo di **Dijkstra** per dare priorità ai percorsi con costo totale minimo.
- **Dynamic:** le rotte si aggiornano automaticamente quando cambia la topologia della rete.

### Funzionamento in cinque fasi
1. **Scoperta dei vicini (*Hello packets*):** i router inviano periodicamente pacchetti *Hello* (in multicast `224.0.0.5`, spesso descritti in laboratorio come annunci verso tutti i vicini sul link) per verificare quali router OSPF sono attivi; questa fase gira in loop continuo, mentre gli aggiornamenti topologici successivi sono *event-driven*.
2. **Scambio degli LSA (*Link-State Advertisements*):** ogni router propaga nella propria area tramite **flooding** il proprio Router ID, i vicini scoperti e le metriche/costi dei propri link connessi.
3. **Costruzione dell'LSDB (*Link-State Database*):** database locale di ogni router che raccoglie tutti gli **LSA** ricevuti, rappresentando la mappa topologica completa **della propria area** (identica per tutti i router della stessa area).
4. **Calcolo SPF (Dijkstra):** sull'LSDB visto come grafo pesato viene eseguito l'algoritmo di Dijkstra per ricavare i cammini a costo minimo verso ogni destinazione.
5. **Popolamento della Routing Table:** i percorsi ottimali calcolati vengono installati nella routing table locale del router.

> [!info] Flooding selettivo degli LSA
> La propagazione tramite **flooding** riguarda gli **LSA** (annunci di stato dei link) attraverso l'intera area, mentre i pacchetti *Hello* restano confinati ai singoli link tra router direttamente adiacenti.

OSPF non si limita a comunicare ai router quali destinazioni sono raggiungibili: **distribuisce informazioni sulla topologia affinché ogni router possa calcolare autonomamente i propri percorsi.**

### Control Plane vs Data Plane
Quando si analizza una rete è fondamentale separare il livello decisionale da quello di inoltro dei pacchetti:

![[net-lab-control-vs-data-plane.svg|640]]

### Quagga (`ospfd` + `zebra`)
Implementazione reale di OSPF su Linux basata sulla cooperazione tra due demoni principali:
- `ospfd`: implementa il protocollo OSPF (pacchetti *Hello*, scambio LSA, costruzione dell'LSDB e calcolo SPF con Dijkstra).
- `zebra`: fa da intermediario tra `ospfd` e il **kernel Linux**, aggiornando la routing table di sistema usata per il packet forwarding.

![[net-lab-quagga-architecture.svg|540]]

### Stati di un'adiacenza OSPF
Prima di raggiungere la sincronizzazione completa (`Full`), due router OSPF adiacenti attraversano sette stati progressivi:

![[net-lab-ospf-neighbor-states.svg|580]]

### Tipi di LSA e ruolo di DR / BDR
In laboratorio vengono analizzati tre tipi principali di **LSA** (*Link-State Advertisement*), che descrivono la topologia intra-area e la raggiungibilità inter-area:
- **LSA Type 1 (*Router LSA*):** generato da ogni router; descrive i collegamenti del router all'interno della propria area e i relativi costi.
- **LSA Type 2 (*Network LSA*):** descrive un segmento di transito condiviso (multi-accesso), la sua subnet mask e i router OSPF collegati.
  Viene generato dal **Designated Router (DR)** eletto sul segmento, affiancato da un **Backup Designated Router (BDR)** pronto a subentrare in caso di guasto, evitando che tutti i router debbano formare una *full mesh* di adiacenze tra loro.
- **LSA Type 3 (*Summary LSA*):** usato in configurazioni multi-area e generato dagli **ABR** (*Area Border Router*) per annunciare verso le altre aree la raggiungibilità e il costo delle subnet di ciascuna area.

![[net-lab-ospf-dr-bdr.svg|640]]

### Transit Network vs Stub Network
- **Transit network (*rete di transito*):** sottorete che può essere attraversata dal traffico per raggiungere altre destinazioni (collega più router).
- **Stub network (*rete terminale*):** sottorete terminale (ad esempio una LAN collegata a un solo router) che non porta ad altre reti oltre sé stessa.

![[net-lab-transit-vs-stub.svg|640]]

### Costi OSPF ed ECMP
In `ospfd.conf` è possibile assegnare manualmente un costo a ciascuna interfaccia (tramite `ip ospf cost <costo>`).
Il costo complessivo di un percorso $P$ dalla sorgente alla destinazione è la somma dei costi $c(e)$ delle singole interfacce $e$ attraversate **in uscita** lungo il cammino:
$$\text{Cost}(P) = \sum_{e \in P} c(e)$$
OSPF confronta i cammini possibili e installa quello con costo totale minimo.
Nell'esempio seguente, per andare da `r1` a `r4`, il percorso superiore via `r2` (`eth1`) ha costo $65 + 10 = 75$, mentre quello inferiore via `r3` (`eth2`) ha costo $10 + 10 = 20$: `r1` sceglie quindi il percorso via `r3`.
Quando esistono più percorsi con lo stesso costo minimo, OSPF può installare e utilizzare più *next hop* contemporaneamente: questa proprietà si chiama **ECMP (*Equal-Cost Multipath*)**.

![[net-lab-ospf-cost.svg|600]]

### OSPF Multi-area
Quando una rete cresce, suddividerla in più **aree OSPF** limita l'estensione del flooding e riduce la dimensione dell'LSDB di ciascun router, diminuendo la complessità computazionale dei calcoli e ricalcoli SPF (Dijkstra) in caso di guasti o variazioni topologiche.

- **Area 0 (*Backbone Area*):** area centrale a cui si collegano le altre aree per scambiare traffico inter-area.
- **Backbone Router:** router che dispone di almeno un'interfaccia (es. `eth0`, `eth1`, ...) appartenente all'Area 0.
- **ABR (*Area Border Router*):** router che collega più aree OSPF (in pratica l'Area 0 e almeno un'altra area) e mantiene una **LSDB separata** per ciascuna area a cui appartiene.
  Il ruolo di ABR non si dichiara con un comando esplicito: un router lo assume automaticamente non appena ha interfacce configurate in almeno due aree distinte.
- **Scambio tra aree (LSA Type 3):** gli ABR non propagano i dettagli topologici interni di un'area verso le altre, ma comunicano raggiungibilità e costi delle subnet inter-area mediante **LSA Type 3** (*Summary LSA*), eventualmente aggregati in un unico prefisso con la direttiva `area <id> range <prefisso>/<mask>`.

![[net-lab-ospf-multiarea.svg|600]]

## Routing statico e dinamico: selezione delle rotte
Quando nella routing table coesistono rotte statiche e rotte apprese dinamicamente (ad esempio tramite OSPF), la scelta del percorso segue due regole distinte:
- **Prefissi di lunghezza diversa (*Longest Prefix Match*):** vince sempre la rotta con il **prefisso più lungo (più specifico)** rispetto all'IP di destinazione, indipendentemente dal fatto che sia statica o dinamica (es. una `/27` prevale su una `/24`, e una `/24` appresa via OSPF prevale su una default route `0.0.0.0/0`).
- **Stesso identico prefisso (*Administrative Distance*):** se una rotta statica e una rotta OSPF coprono esattamente lo stesso prefisso, decide la priorità della sorgente (in Quagga: *directly connected* `0` < *statica* `1` < *OSPF* `110`), quindi prevale la rotta statica.

> [!note] Indirizzo IP statico vs rotta statica
> Dichiarare `iface eth0 inet static` in `/etc/network/interfaces` configura un **indirizzo IP statico** sull'interfaccia (generando una rotta *directly connected* per la sua subnet e, se presente `gateway`, una default route `0.0.0.0/0`); le **rotte statiche** verso reti remote si aggiungono invece con `ip route add` (oppure `ip route` in `zebra.conf`).

## Netfilter e `iptables`
Oltre a decidere verso dove inoltrare un pacchetto consultando la routing table, un router Linux può filtrare il traffico (decidere se lasciar proseguire o scartare i pacchetti in transito o in ingresso) oppure riscrivere indirizzi IP e porte nell'intestazione (NAT).
Queste funzioni si basano su due componenti distinte:
- **Netfilter:** framework integrato nel **kernel Linux** che intercetta ed elabora i pacchetti in punti precisi dello stack di rete chiamati **hook**.
- **`iptables`:** strumento da riga di comando (*frontend* in spazio utente) con cui si definiscono le regole applicate da Netfilter ai pacchetti in ingresso, in transito e in uscita.

### Tabelle e chain predefinite
Le regole di `iptables` sono organizzate in **tabelle** e **chain** (catene):
- **Tabelle:** definiscono *cosa* fare con il pacchetto, cioè lo scopo della regola (filtraggio, NAT, modifica dell'header, gestione del *connection tracking*). Nei laboratori si utilizzano principalmente `filter` (controllo del traffico) e `nat` (traduzione di indirizzi e porte).

![[net-lab-iptables-tables.svg|600]]

- **Chain predefinite (*built-in*):** definiscono *quando* e *dove* intercettare il pacchetto lungo lo stack di rete del kernel, mappando i **5 hook di Netfilter**:
  - `PREROUTING`: intercetta i pacchetti in ingresso **prima** della decisione di routing (usata ad esempio in tabella `nat`).
  - `INPUT`: intercetta i pacchetti destinati al nodo stesso (processi locali), che non devono essere inoltrati ad altri nodi.
  - `FORWARD`: intercetta i pacchetti in semplice transito attraverso il nodo, destinati a un altro host o rete.
  - `OUTPUT`: intercetta i pacchetti generati localmente dai processi del nodo e diretti verso l'esterno.
  - `POSTROUTING`: intercetta **tutti** i pacchetti in uscita dal nodo **dopo** la decisione di routing.

Un pacchetto non attraversa tutte le chain: un pacchetto in transito verso un altro nodo salta `INPUT` e `OUTPUT`, seguendo direttamente il percorso `PREROUTING → Routing decision → FORWARD → POSTROUTING`; al contrario, un pacchetto generato localmente attraversa `OUTPUT → POSTROUTING`.

![[net-lab-netfilter-flow.svg|600]]

### Come si scrive una regola in `iptables`
Una regola combina una serie di criteri di matching con un'azione finale (*target*, introdotta da `-j`). Ad esempio:
```bash
iptables -A INPUT -p tcp --dport 22 -i eth1 -j ACCEPT
```
- `-A INPUT`: aggiunge (*append*) la regola in coda alla chain `INPUT` (pacchetti destinati al nodo locale).
- `-p tcp`: seleziona solo i pacchetti del protocollo **TCP**.
- `--dport 22`: seleziona i pacchetti con **porta di destinazione `22`** (es. SSH).
- `-i eth1`: limita il match ai pacchetti **in ingresso sull'interfaccia `eth1`**.
- `-j ACCEPT`: stabilisce l'azione (*jump*) da eseguire in caso di corrispondenza, ovvero **accettare** il pacchetto.

> [!info] Tabella di default (`-t`)
> Quando non viene specificata alcuna tabella, `iptables` inserisce la regola nella tabella **`filter`** per default. Per operare su un'altra tabella è necessario indicarla esplicitamente con l'opzione `-t` (es. `iptables -t nat ...`).

