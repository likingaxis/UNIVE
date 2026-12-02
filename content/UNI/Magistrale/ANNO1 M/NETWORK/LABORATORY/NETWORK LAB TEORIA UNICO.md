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
In laboratorio vengono analizzati due tipi principali di **LSA** (*Link-State Advertisement*), che insieme descrivono l'intera topologia dell'area:
- **LSA Type 1 (*Router LSA*):** generato da ogni router; descrive i collegamenti del router e i relativi costi.
- **LSA Type 2 (*Network LSA*):** descrive un segmento di transito condiviso (multi-accesso), la sua subnet mask e i router OSPF collegati.
  Viene generato dal **Designated Router (DR)** eletto sul segmento, affiancato da un **Backup Designated Router (BDR)** pronto a subentrare in caso di guasto, evitando che tutti i router debbano formare una *full mesh* di adiacenze tra loro.

![[net-lab-ospf-dr-bdr.svg|640]]

### Transit Network vs Stub Network
- **Transit network (*rete di transito*):** sottorete che può essere attraversata dal traffico per raggiungere altre destinazioni (collega più router).
- **Stub network (*rete terminale*):** sottorete terminale (ad esempio una LAN collegata a un solo router) che non porta ad altre reti oltre sé stessa.

![[net-lab-transit-vs-stub.svg|640]]