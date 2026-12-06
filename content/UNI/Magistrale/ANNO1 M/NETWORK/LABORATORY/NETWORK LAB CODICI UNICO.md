## Struttura base di un laboratorio Katharà
- `lab.conf`: file di configurazione nella cartella del laboratorio che specifica topologia, interfacce dei nodi (`eth0`, `eth1`, ...) e domini di collisione.
- `dispositivo/etc/network/interfaces`: file di configurazione delle interfacce di rete del dispositivo (montato in `/etc/network/interfaces` all'avvio del container).
- `dispositivo.startup`: script con i comandi eseguiti automaticamente all'avvio del dispositivo (uno per riga).
- **Convenzione per subnet tra router (es. `/31`):** il router con il numero identificativo inferiore riceve l'indirizzo IP inferiore.

### Riavvio della rete in `.startup`
Inserire sempre questo comando nel file `.startup` di ogni dispositivo:
```bash
/etc/init.d/networking restart
```
All'avvio di un container Katharà, il demone di rete parte prima che vengano montati i file della cartella del dispositivo.
Eseguire il restart forza il processo `ifupdown` a rileggere `/etc/network/interfaces` e a far rispettare la configurazione scelta.
`ifupdown` non applica direttamente i parametri al kernel, ma orchestra e lancia i comandi della suite **`iproute2`** (`ip addr`, `ip link`, `ip route`).

## Configurazione statica delle interfacce (`/etc/network/interfaces`)
Configurazione tipica di esempio in `dispositivo/etc/network/interfaces` per un indirizzo IPv4 statico (in `interfaces`, i commenti `#` vanno sempre su righe separate e non a fine riga):
```ini
# Attivazione automatica di eth0 al boot
auto eth0
# inet indica IPv4 con indirizzo statico
iface eth0 inet static
    # IP dell'interfaccia (in alternativa: netmask 255.255.255.0 su riga separata)
    address 10.10.1.100/24
    # Default gateway per il traffico fuori subnet
    gateway 10.10.1.1
```

## Routing statico (`ip route add`)
Il comando `ip route add` aggiunge manualmente una rotta nella routing table per inoltrare pacchetti verso una rete remota:
```bash
ip route add <dest_network>/<netmask> via <next_hop_ip>
```
Si inserisce quando la destinazione appartiene a una subnet diversa da quella locale, specificando l'intero **Network ID** della subnet di destinazione (es. `10.0.8.64/27`).
Se il destinatario si trova nella stessa subnet dell'interfaccia locale, la rotta via next hop non serve perché il pacchetto viene consegnato direttamente a Livello 2.

## Configurazione DHCP

### Lato server (`/etc/dhcp/dhcpd.conf`)
La configurazione del server DHCP va scritta in `dispositivodhcpserver/etc/dhcp/dhcpd.conf`:
```text
default-lease-time 3600;              # Durata del lease in secondi
option domain-name-servers 8.8.8.8;   # Server DNS comunicato ai client

# Subnet gestita dal DHCP: intervallo assegnabile e default gateway (può differire dall'IP del server DHCP)
subnet 192.168.1.0 netmask 255.255.255.0 {
    range 192.168.1.50 192.168.1.100;
    option routers 192.168.1.1;
}
```
Per avviare il server DHCP automaticamente al boot, inserire `/etc/init.d/isc-dhcp-server start` nel file `.startup` del server.

> [!important] Ordine di avvio in `.startup`
> Rispettare l'ordine dei comandi: prima riavviare le interfacce di rete (`/etc/init.d/networking restart`) e solo dopo avviare il server DHCP (`/etc/init.d/isc-dhcp-server start`), così il demone trova gli indirizzi delle interfacce già configurati.

> [!info] Limitare le interfacce di ascolto del server DHCP
> Per mettere il server DHCP in ascolto solo su determinate interfacce, configurare il file `dispositivodhcpserver/etc/default/isc-dhcp-server` (montato in `/etc/default/isc-dhcp-server`), impostando la variabile d'ambiente letta dallo script di avvio:
> ```bash
> INTERFACESv4="eth0"
> ```

### Lato client (`/etc/network/interfaces`)
Nel file `dispositivo/etc/network/interfaces` dei dispositivi che non hanno un IP statico, si dichiara l'interfaccia in modalità DHCP:
```ini
auto eth0
iface eth0 inet dhcp
```
In questo modo il processo `ifupdown` sa di dover richiedere dinamicamente la configurazione tramite DHCP.

Per rilasciare manualmente l'indirizzo corrente e forzare una nuova richiesta DHCP da terminale:
- `dhclient -r eth0`: rilascia l'indirizzo IP assegnato su `eth0`.
- `dhclient -v eth0`: richiede una nuova configurazione DHCP mostrando i dettagli dell'operazione (`-v` = *verbose*).

## Configurazione OSPF con Quagga

### Demoni attivi (`/etc/quagga/daemons`)
Nel file `router/etc/quagga/daemons` abilitare soltanto `zebra=yes` e `ospfd=yes`, lasciando disattivati gli altri demoni non utilizzati.

### Configurazione di `zebra` (`router/etc/quagga/zebra.conf`)
Le prime tre righe impostano il nome del router e le password per accedere alla shell interattiva.
Configurare qui gli indirizzi IP delle interfacce evita duplicazioni o conflitti con `/etc/network/interfaces` (sui router Quagga conviene gestire gli indirizzi direttamente in `zebra.conf`).
La direttiva `link-detect` permette di monitorare lo stato del collegamento per attivare il failover in caso di caduta del link:
```text
hostname r1
password zebra
enable password zebra

interface eth0
 ip address 10.10.1.1/24

interface eth1
 ip address 10.0.1.0/31
 link-detect

interface eth2
 ip address 10.0.2.0/31
 link-detect
```

### Configurazione di `ospfd` (`router/etc/quagga/ospfd.conf`)
Imposta le credenziali di accesso alla console di `ospfd`, i parametri delle interfacce (timer e costi) e i prefissi annunciati dal processo OSPF:
- `ospf hello-interval 2`: invia un pacchetto *Hello* ogni `2` secondi sull'interfaccia (valore usato negli esempi di laboratorio per velocizzare la convergenza; il default OSPF standard su Ethernet è `10` secondi).
- `ospf dead-interval <sec>`: definisce dopo quanti secondi di assenza di pacchetti *Hello* considerare morto (*Down*) il router collegato a quell'interfaccia (in genere `4 × hello-interval`).
- `ip ospf cost <costo>`: imposta manualmente il costo OSPF in uscita di una singola interfaccia, inserendo la direttiva sotto il relativo blocco `interface <iface>` (es. `ip ospf cost 50`).
- Blocco `router ospf`: specifica con `network <prefisso>/<mask> area <id>` quali interfacce locali partecipano al processo OSPF nell'area indicata (es. la backbone `0.0.0.0`), attivando su di esse l'invio degli *Hello*.
  La direttiva effettua il matching su tutti gli IP locali del router che rientrano nel blocco specificato (incluse eventuali subnet più specifiche con maschera `>=` di quella indicata, ad esempio `network 10.0.10.0/24 area 0.0.0.0` attiva OSPF anche su interfacce `/26`, `/30`, `/31` o `/32` contenute in `10.0.10.0/24`).
  Non vanno dichiarate soltanto le subnet tra router OSPF, ma anche le subnet delle LAN collegate (es. `10.10.1.0/24`), così gli altri router OSPF sanno come raggiungerle:
```text
hostname r1
password zebra

interface eth1
 ospf hello-interval 2
 ip ospf cost 50

interface eth2
 ospf hello-interval 2

router ospf
 network 10.10.1.0/24 area 0.0.0.0
 network 10.0.1.0/31 area 0.0.0.0
 network 10.0.2.0/31 area 0.0.0.0
```

#### Aggregazione dei prefissi sugli ABR (`area ... range`)
In configurazioni OSPF **multi-area**, all'interno del blocco `router ospf` degli **ABR** si può affiancare a `network ... area ...` la direttiva `area <id> range <prefisso>/<mask>`:
```text
router ospf
 area 0.0.0.0 range 1.0.10.0/24
```
A differenza di `network ... area ...` (che attiva OSPF sulle interfacce locali ma continua ad annunciare ciascuna subnet effettiva), `area ... range` **non attiva interfacce**: permette invece all'ABR di **aggregare** le subnet dell'area indicata (es. le singole `/31` della backbone) in un unico prefisso riassuntivo annunciato alle altre aree tramite **LSA Type 3**.

![[net-lab-ospf-area-range.svg|580]]

### Gestione del servizio e console interattiva
- `/etc/init.d/quagga restart`: riavvia Quagga; conviene inserirlo come ultimo comando nel file `.startup` per avviare i demoni con la configurazione montata.
- `/etc/init.d/quagga status`: verifica se il servizio Quagga è attivo.
- `/etc/init.d/quagga stop`: arresta il servizio Quagga.
- `telnet localhost ospfd` (oppure `telnet localhost zebra`): apre la shell interattiva del demone scelto.
  Comandi utili nella console `ospfd`:
  - `show ip ospf neighbor`: mostra gli indirizzi IP dei vicini che hanno inviato pacchetti *Hello* e lo stato della loro adiacenza.
  - `show ip ospf database`: mostra l'**LSDB** del router; `Link Count` indica quanti collegamenti dichiara il router nel proprio LSA (`Type 1` = *Router Link States*, `Type 2` = *Net Link States*, `Type 3` = *Summary Net Link States*, presenti in configurazioni multi-area).
  - `show ip ospf route`: mostra le rotte migliori calcolate da OSPF con il relativo costo e next hop, ad esempio:
    ```text
    N  10.0.3.0/31    [20] area: 0.0.0.0
                      via 10.0.1.1, eth1
    ```
    Significa che per raggiungere la subnet `10.0.3.0/31`, `r1` deve passare attraverso `10.0.1.1` (`r2`), utilizzando l'interfaccia `eth1`, con un costo complessivo di `20`.
    In configurazioni multi-area possono comparire anche voci marcate `IA`, che identificano le rotte **inter-area** apprese tramite gli LSA Type 3 degli ABR.

## Comandi di verifica e cattura da terminale
- `ip route`: mostra le voci presenti nella routing table dell'host.
- `ip link set <iface> up` / `ip link set <iface> down` (es. `ip link set eth2 down`): attiva o disattiva un'interfaccia di rete (utile in laboratorio per simulare il guasto di un link e verificare il failover OSPF).
- `traceroute <ip>`: mostra la sequenza degli **hop (router)** attraversati e i relativi **tempi di risposta (RTT)** lungo il percorso verso l'indirizzo IP specificato (utile per verificare quale cammino viene scelto; per leggere i costi OSPF usare invece `show ip ospf route` in `ospfd`).
- `tcpdump -i eth0 -n -v 'udp port 67 or udp port 68'`: cattura il traffico che transita sull'interfaccia usando i seguenti parametri:
  - `-i eth0`: specifica l'interfaccia su cui catturare (`eth0`).
  - `-n`: evita la risoluzione DNS degli indirizzi IP in hostname.
  - `-v`: abilita l'output dettagliato (*verbose*).
  - `'udp port 67 or udp port 68'`: filtro di cattura (*capture filter*) per isolare i soli pacchetti DHCP (porta `67` lato server, `68` lato client).

	