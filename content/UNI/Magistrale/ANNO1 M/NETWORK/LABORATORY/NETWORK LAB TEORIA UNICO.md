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

### Firewall stateless vs stateful
I firewall si distinguono in due categorie:
- **Stateless:** esamina ogni pacchetto in modo isolato, confrontandone i campi dell'intestazione con le regole senza tenere traccia dei pacchetti precedenti.
- **Stateful:** correla i pacchetti alle connessioni già osservate tramite il meccanismo di **connection tracking**, identificando ciascun flusso TCP o UDP attraverso la **5-tupla**: *Source IP*, *Destination IP*, *Source port*, *Destination port* e *Transport protocol*.

| Stato | Significato |
| --- | --- |
| `NEW` | Flusso per cui non è ancora stato osservato traffico bidirezionale (es. primo pacchetto `SYN` di una connessione TCP). |
| `ESTABLISHED` | Flusso per cui è già stato osservato traffico in entrambe le direzioni (es. dal `SYN-ACK` in poi). |
| `RELATED` | Traffico che avvia un nuovo flusso o messaggio strettamente associato a una connessione già esistente (es. un messaggio ICMP di errore riferito a una connessione attiva, oppure il canale dati secondario di FTP legato al canale di controllo già `ESTABLISHED`). |
| `INVALID` | Pacchetto non associabile in modo valido ad alcuna connessione tracciata. |

![[net-lab-stateful-conntrack.svg|600]]

### NAT in `iptables`: `SNAT`, `DNAT`, `MASQUERADE` e `PAT`
Oltre al filtraggio nella tabella `filter`, `iptables` gestisce la traduzione degli indirizzi nella tabella `nat`, intervenendo in due chain diverse a seconda della direzione del traffico:
- **`SNAT` (*Source Network Address Translation*):** modifica l'**indirizzo IP sorgente** dei pacchetti in uscita nella chain **`POSTROUTING`** (dopo la decisione di routing). Consente agli host della LAN con indirizzi privati (es. `192.168.1.10`) di accedere a Internet presentandosi con un indirizzo IP pubblico fisso del router (es. `203.0.113.5`).
- **`MASQUERADE`:** variante dinamica di `SNAT` (sempre in **`POSTROUTING`**): invece di specificare un IP sorgente fisso, utilizza automaticamente l'indirizzo corrente dell'interfaccia di uscita (utile quando l'IP pubblico viene assegnato dinamicamente).
- **`DNAT` (*Destination Network Address Translation*):** modifica l'**indirizzo IP di destinazione** (e opzionalmente la porta, *port forwarding*) dei pacchetti in ingresso nella chain **`PREROUTING`** (prima della decisione di routing, così il router può inoltrare il pacchetto verso il server interno). Permette di esporre verso Internet un servizio ospitato su un server interno/DMZ con IP privato (`10.0.1.10`) tramite l'IP pubblico del router (`203.0.113.5`).

![[net-lab-nat-snat-dnat.svg|620]]

#### PAT (*Port Address Translation*)
Quando più client della LAN accedono contemporaneamente a Internet condividendo lo stesso IP pubblico del router NAT — perfino usando la stessa porta sorgente locale (es. `50000`) — il router applica il **PAT** (*Port Address Translation*, o *NAPT*), riscrivendo anche la **porta sorgente** con valori distinti (`50000` per Client A, `50001` per Client B) per distinguere i due flussi e recapitare correttamente le risposte di ritorno.

![[net-lab-nat-pat.svg|620]]

## SSH (*Secure Shell*)
Protocollo applicativo che consente di stabilire una connessione cifrata e autenticata tra un client e un server (di default su **TCP porta `22`**).

### Fasi della connessione e gestione delle chiavi
Una connessione SSH si articola in **tre fasi principali**:
1. **Key exchange:** client e server negoziano le **chiavi di sessione** usate per cifrare il traffico della sessione.
2. **Server authentication:** il server dimostra la propria identità con la propria *Host key* e il client la verifica confrontandola con quelle salvate localmente.
3. **User authentication:** il client dimostra l'identità dell'utente al server (via password oppure via coppia di chiavi).

![[net-lab-ssh-phases.svg|620]]

I file e le chiavi coinvolti sui due lati sono:
- **Host key (sul server):** coppia di chiavi identificativa del server SSH.
- **`known_hosts` (sul client):** file contenente le chiavi pubbliche dei server SSH già conosciuti dal client, usato per autenticare il server.
- **`authorized_keys` (sul server):** file contenente le chiavi pubbliche degli utenti autorizzati ad accedere al server.
- **Private key (sul client):** chiave segreta del client usata per dimostrare l'identità dell'utente. **Non viene mai trasmessa in rete**: il client prova di possederla tramite una firma crittografica verificata dal server con la corrispondente chiave pubblica in `authorized_keys`, mentre la cifratura del canale usa le chiavi di sessione negoziate nel *Key exchange*.

![[net-lab-ssh-keys.svg|620]]

### Local e Remote Port Forwarding
SSH permette di incapsulare traffico TCP all'interno di un tunnel cifrato in due direzioni opposte (i relativi comandi completi sono raccolti in [[NETWORK LAB CODICI UNICO]]):
- **Local Port Forwarding (`-L`):** serve ad **accedere da `PC1` a un servizio remoto su `S1`** (es. un server HTTP in ascolto su `127.0.0.1:8080` di `S1`). Il client SSH apre una porta locale su `PC1` (es. `127.0.0.1:5000`); collegandosi a quella porta locale, il traffico attraversa il tunnel cifrato fino a `sshd` su `S1`, che lo recapita al servizio remoto sulla porta `8080`.
- **Remote Port Forwarding (`-R`):** serve a **rendere accessibile su `S1` un servizio locale in esecuzione su `PC1`** (es. un server HTTP su `127.0.0.1:8080` di `PC1`). È sempre `PC1` ad avviare la connessione SSH verso `S1`, chiedendo a `sshd` di aprire automaticamente una porta in ascolto su `S1` (es. `:5000`): chi si collega alla porta `5000` di `S1` viene inoltrato attraverso il tunnel verso `PC1:8080`.

![[net-lab-ssh-port-forwarding.svg|620]]

### `GatewayPorts`
Quando si attiva un **Remote Port Forwarding** (`-R`), OpenSSH imposta per default `GatewayPorts no`: il demone `sshd` su `S1` effettua il bind della porta inoltrata solo sul loopback (`127.0.0.1:5000`).
In questa configurazione la porta è raggiungibile soltanto da applicazioni locali su `S1`, mentre ogni connessione proveniente da altri host della rete (es. `S2`) viene rifiutata.
Abilitando `GatewayPorts yes` in `/etc/ssh/sshd_config` sul server `S1`, `sshd` mette la porta in ascolto su tutte le interfacce (`0.0.0.0:5000`), consentendo anche a dispositivi esterni di raggiungere il servizio esposto tramite il tunnel.

![[net-lab-ssh-gatewayports.svg|620]]

## PKI (*Public Key Infrastructure*) e Diffie-Hellman

Nei sistemi che impiegano chiavi pubbliche (come SSH o TLS) occorre un modo affidabile per verificare che una determinata chiave pubblica appartenga realmente al soggetto dichiarato.
La **PKI (*Public Key Infrastructure*)** risolve questo problema attraverso una o più **CA (*Certification Authority*)**, entità fidate che certificano il legame tra un'identità e la sua chiave pubblica:
- ogni CA dispone di una propria coppia di chiavi (pubblica e privata);
- approva le richieste di certificazione firmandole con la propria **chiave privata**;
- rilascia un certificato digitale (in formato **X.509**) che contiene:
  - il nome del proprietario (**CN**, *Common Name*);
  - la chiave pubblica del proprietario;
  - l'identità della CA che ha emesso il certificato;
  - il periodo di validità;
  - la **firma digitale della CA**.

Un certificato X.509 è leggibile in chiaro, ma viene considerato autentico solo dopo la verifica rispetto al certificato fidato della CA (`ca.crt`): ad esempio, quando il server invia `server.crt` al client, è il **client** a utilizzare la chiave pubblica contenuta nel proprio `ca.crt` per verificare che la firma digitale della CA su `server.crt` sia valida (e analogamente, in autenticazione mutua, il server usa `ca.crt` per verificare `client.crt`).

> [!info] Chain of trust
> In una PKI strutturata, la **Root CA** può delegare l'emissione a una o più **CA intermedie**, formando una catena di fiducia (*chain of trust*).
> Se un'entità possiede un certificato firmato da una CA intermedia mentre chi verifica si fida solo della Root CA, chi si presenta invia insieme al proprio certificato anche i certificati `.crt` delle CA intermedie, così che il verificatore possa risalire la catena di firme fino alla Root CA fidata.

### Scambio di chiavi Diffie-Hellman (DH)
Accanto ai certificati per l'autenticazione, il setup TLS/OpenVPN richiede i parametri **Diffie-Hellman** (`dh.pem`).
**Diffie-Hellman (DH)** è un protocollo crittografico che permette a due parti di **accordarsi su una chiave segreta condivisa** comunicando su un canale insicuro (come Internet), senza mai trasmettere tale chiave in chiaro.

## VPN e OpenVPN

### Architettura di una VPN
Una **VPN (*Virtual Private Network*)** crea una rete logica privata sopra una rete fisica pubblica (o non fidata) combinando **autenticazione**, **cifratura**, **packet encapsulation** e **routing**.
In OpenVPN la comunicazione segue un modello **client-server** tra **VPN Client** e **VPN Server**, estendendo la LAN aziendale privata al client remoto attraverso un tunnel cifrato (i comandi e i file di configurazione sono raccolti in [[NETWORK LAB CODICI UNICO]]):

![[net-lab-vpn-architecture.svg|600]]

### Negoziazione TLS e autenticazione mutua (OpenVPN)
Prima di inoltrare traffico IP nel tunnel, VPN Client e VPN Server stabiliscono la sessione tramite una **negoziazione TLS** con **autenticazione mutua (mTLS)**, in cui entrambi dimostrano la propria identità:
1. il client avvia l'handshake (`ClientHello`) proponendo i parametri crittografici;
2. il server risponde inviando il proprio certificato (`server.crt`), dimostrando tramite firma digitale il possesso di `server.key`, proponendo i parametri di scambio chiavi (DH) e richiedendo il certificato del client (`CertificateRequest`);
3. il client verifica `server.crt` tramite il certificato fidato `ca.crt`, poi invia `client.crt`, dimostra il possesso di `client.key` tramite firma (`CertificateVerify`) e completa lo scambio chiavi;
4. il server verifica `client.crt` tramite `ca.crt` (estraendo il **CN** del client, usato anche per configurazioni per-utente come la CCD);
5. entrambi derivano le **chiavi simmetriche di sessione** tramite Diffie-Hellman e avviano il tunnel cifrato.

Durante l'handshake vengono scambiati in rete solo i certificati `.crt` e le prove crittografiche (firme e parametri pubblici DH): le chiavi private (`client.key` e `server.key`) non vengono mai trasmesse, mentre `ca.crt` è pre-installato come ancoraggio di fiducia su entrambi gli endpoint.

![[net-lab-openvpn-tls-handshake.svg|620]]

### Packet Encapsulation
Il meccanismo fondamentale di una VPN è il **packet encapsulation**.
Ipotizziamo che un VPN Client (`10.0.0.100`) esegua `ping 10.0.0.1` per raggiungere il server aziendale come se si trovasse nella stessa rete locale:
1. lo stack IP Linux genera il pacchetto originale (`Src: 10.0.0.100`, `Dst: 10.0.0.1`, payload `ICMP`);
2. OpenVPN intercetta quel pacchetto, lo **cifra** e lo **incapsula** come payload dentro un nuovo pacchetto IP indirizzato all'IP fisico del VPN Server (`Src: 20.0.0.10`, `Dst: 30.0.0.20`), trasportato su **UDP** (di default porta `1194`) o **TCP**;
3. all'arrivo sul VPN Server, OpenVPN decapsula e decifra il payload, recuperando il pacchetto IP originale.

L'header IP esterno e l'header UDP/TCP rimangono visibili ai router intermedi per consentire l'instradamento su Internet, mentre il pacchetto IP interno resta protetto dalla cifratura:

![[net-lab-vpn-encapsulation.svg|620]]

### Interfacce virtuali `TUN` vs `TAP` e percorso sul client Linux
Per consegnare i pacchetti dal kernel Linux al processo OpenVPN esistono due tipi di interfacce virtuali:
- **`TUN` (Livello 3 — IP):** trasporta direttamente **pacchetti IP**; introduce un overhead ridotto ed è la modalità usata in laboratorio.
- **`TAP` (Livello 2 — Ethernet):** emula una scheda Ethernet e trasporta interi **frame Ethernet**, con maggiore overhead.

Sul client Linux il percorso di un pacchetto generato da un'applicazione (es. `ping`, `SSH` o `HTTP`) attraversa la routing table, viene indirizzato all'interfaccia virtuale `tun0`, letto da OpenVPN per essere cifrato e incapsulato, e infine reinserito nello stack IP Linux per uscire dall'interfaccia fisica `eth0` verso la rete fisica:

![[net-lab-vpn-tun-flow.svg|600]]

### Trasporto UDP vs TCP (*TCP-over-TCP meltdown*)
Il tunnel esterno di OpenVPN può usare **UDP** oppure **TCP**, con conseguenze diverse sulle prestazioni:
- **TCP over UDP (preferibile):** UDP non esegue handshake né ritrasmissioni; di conseguenza, ACK, ritrasmissioni e controllo della congestione sono gestiti solo dal protocollo TCP interno (quando il traffico incapsulato usa TCP, es. SSH o HTTP).
- **TCP over TCP (*TCP-over-TCP meltdown*):** usare TCP per il tunnel esterno introduce un doppio handshake e due meccanismi indipendenti di affidabilità e controllo della congestione (esterno e interno). In presenza di perdite o ritardi sulla rete fisica, entrambi i livelli TCP ritrasmettono e riducono la finestra in modo non coordinato, amplificando la latenza e degradando il throughput.

![[net-lab-vpn-tcp-over-tcp.svg|620]]
