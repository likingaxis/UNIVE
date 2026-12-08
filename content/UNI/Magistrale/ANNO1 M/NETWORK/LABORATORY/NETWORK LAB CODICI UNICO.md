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

## Configurazione firewall e NAT (`iptables`)

### Sintassi di una regola e parametri principali
Una regola di `iptables` combina condizioni di **match** (tutto ciò che precede `-j`) con un'azione finale chiamata **target** (ciò che segue `-j`). Ad esempio:
```bash
# Consente traffico TCP in ingresso su eth1 diretto alla porta 22 del nodo locale
iptables -A INPUT -p tcp --dport 22 -i eth1 -j ACCEPT

# Consente traffico TCP in transito dalla subnet 192.168.1.0/24 verso la porta 22
iptables -A FORWARD -s 192.168.1.0/24 -p tcp --dport 22 -j ACCEPT
```
- `-A INPUT` / `-A FORWARD`: aggiunge (*append*) la regola in coda alla chain scelta (`INPUT` per il traffico diretto al nodo locale, `FORWARD` per il traffico in transito).
- `-s 192.168.1.0/24`: filtra per indirizzo IP o subnet sorgente.
- `-p tcp`: seleziona solo il protocollo **TCP**.
- `--dport 22`: seleziona la **porta di destinazione `22`** (es. SSH).
- `-i eth1`: limita il match ai pacchetti **in ingresso sull'interfaccia `eth1`**.
- `-j ACCEPT`: stabilisce il **target** (*jump*) da applicare in caso di corrispondenza.

> [!info] Tabella di default (`-t`)
> Quando non viene specificata alcuna tabella, `iptables` inserisce la regola nella tabella **`filter`** per default. Per operare su un'altra tabella è necessario indicarla esplicitamente con `-t` (es. `iptables -t nat ...`).

![[net-lab-iptables-cheatsheet.svg|620]]

### Ordine delle regole e policy di default
Le regole di una chain vengono valutate **dall'alto verso il basso** e il processamento si arresta alla prima regola che fa match con un target terminale (`ACCEPT`, `DROP`, `REJECT`).
Per questo occorre posizionare **prima le regole più specifiche e poi quelle più generali**.

Ad esempio, il seguente ordine è **errato** perché `10.0.0.20` rientra in `10.0.0.0/24` e viene scartato dalla prima regola prima ancora che la seconda venga valutata:
```bash
# Ordine errato: la seconda regola non viene mai raggiunta
iptables -A INPUT -s 10.0.0.0/24 -j DROP
iptables -A INPUT -s 10.0.0.20 -j ACCEPT
```
Invertendo l'ordine si autorizza prima il singolo host e poi si blocca il resto della subnet:
```bash
# Ordine corretto: prima l'eccezione specifica, poi la regola generale
iptables -A INPUT -s 10.0.0.20 -j ACCEPT
iptables -A INPUT -s 10.0.0.0/24 -j DROP
```
Per inserire una regola in una posizione precisa invece che in coda (`-A`), usare `-I <CHAIN> <pos>` con indice a partire da `1` (es. `iptables -I FORWARD 1 ...` inserisce la regola in cima alla chain `FORWARD`).

> [!attention] Policy di default (`-P`)
> Se un pacchetto attraversa l'intera chain senza fare match con alcuna regola, si applica la **policy di default**, configurabile con `-P`:
> ```bash
> iptables -P FORWARD DROP
> ```

### Firewall stateful (`-m state`)
Per consentire automaticamente il traffico di ritorno di connessioni già autorizzate si utilizza il modulo di *connection tracking* `-m state` insieme a `--state`:
```bash
iptables -A FORWARD -m state --state ESTABLISHED,RELATED -j ACCEPT
```
- `-m state`: abilita il matching sullo stato della connessione tracciata da Netfilter.
- `--state ESTABLISHED,RELATED`: seleziona i pacchetti appartenenti a flussi già stabiliti o correlati a connessioni esistenti.

> [!example] Esempio stateful: accesso controllato LAN → DMZ
> ![[net-lab-iptables-dmz-example.svg|600]]
> ```bash
> # 1. Consente il traffico appartenente a connessioni già aperte o correlate
> iptables -A FORWARD -m state --state ESTABLISHED,RELATED -j ACCEPT
>
> # 2. Consente nuove connessioni TCP dalla LAN (eth0) verso la DMZ (eth1) solo su porte 22 e 80
> iptables -A FORWARD -i eth0 -o eth1 -p tcp \
>     -m multiport --dports 22,80 \
>     -m state --state NEW -j ACCEPT
>
> # 3. Blocca per default tutto il resto del traffico in transito (incluse nuove connessioni DMZ -> LAN)
> iptables -P FORWARD DROP
> ```

### NAT: `SNAT`, `MASQUERADE` e `DNAT`
Le regole di traduzione degli indirizzi vanno inserite nella tabella `nat` (`-t nat`), nella chain `POSTROUTING` per tradurre la sorgente in uscita oppure `PREROUTING` per tradurre la destinazione in ingresso:
```bash
# SNAT (IP pubblico fisso): riscrive il Source IP della LAN verso l'esterno
iptables -t nat -A POSTROUTING -s 192.168.1.0/24 -o eth2 -j SNAT --to-source 203.0.113.5

# MASQUERADE (IP di uscita dinamico): usa automaticamente l'IP dell'interfaccia eth2
iptables -t nat -A POSTROUTING -s 192.168.1.0/24 -o eth2 -j MASQUERADE

# DNAT (port forwarding): inoltra il traffico verso 203.0.113.5:8080 al server interno 10.0.1.10:80
iptables -t nat -A PREROUTING -i eth2 -d 203.0.113.5 -p tcp --dport 8080 -j DNAT --to-destination 10.0.1.10:80
```

> [!important] Le regole `nat` traducono ma non autorizzano il traffico
> La tabella `nat` si limita a riscrivere indirizzi IP e porte; affinché i pacchetti attraversino effettivamente il router, devono comunque essere consentiti dalle regole (o dalla policy) della tabella `filter` (ad esempio nella chain `FORWARD`).

### Ispezione delle regole attive
- `iptables -S`: stampa le regole correnti della tabella `filter` (default) in formato comando.
- `iptables -t nat -S`: stampa le regole correnti della tabella `nat`.
- `iptables -L -v -n --line-numbers`: mostra le regole attive in forma tabellare suddivise per chain:
  - `-L`: elenca (*list*) le regole attive per ogni chain (aggiungere `-t nat` per la tabella NAT).
  - `-v`: output dettagliato (*verbose*), che mostra anche i contatori `pkts` e `bytes` dei pacchetti transitati per ciascuna regola.
  - `-n`: formato numerico (*numeric*), stampa IP e porte come numeri (es. `22` invece di `ssh`) evitando risoluzioni DNS.
  - `--line-numbers`: aggiunge la numerazione progressiva delle regole (`1, 2, ...`), utile per modificarle o inserirle per indice con `-I` o rimuoverle con `-D`.


## Configurazione e comandi SSH

### Processi e chiavi SSH
Occorre distinguere i due processi coinvolti in una connessione SSH:
- `ssh`: client utilizzato per avviare la connessione verso un server remoto (`ssh utente@destinazione`).
- `sshd`: demone server che resta in ascolto (di default su TCP porta `22`) e gestisce le connessioni in ingresso.

Generazione di una coppia di chiavi (salvate per default nella directory `~/.ssh/`, es. `/root/.ssh/id_rsa` per la chiave privata e `/root/.ssh/id_rsa.pub` per quella pubblica):
```bash
ssh-keygen -t rsa -N "" -f /root/.ssh/id_rsa
```
- `-t rsa`: specifica l'algoritmo crittografico (**RSA**).
- `-N ""`: imposta una **passphrase vuota** per la chiave privata (evita la richiesta interattiva della passphrase).
- `-f /root/.ssh/id_rsa`: specifica il percorso e il nome file di destinazione (viene creato anche il corrispettivo `.pub`).

Per copiare la chiave pubblica del client nel file `~/.ssh/authorized_keys` dell'utente remoto sul server `s1`:
```bash
ssh-copy-id ssh_user@s1
```

### Metodi di autenticazione e configurazione di `sshd`
Dal client è possibile forzare un metodo di autenticazione specifico (chiave pubblica oppure password):
- `ssh -o PreferredAuthentications=publickey ssh_user@s1`: forza l'autenticazione tramite **coppia di chiavi** (*public-key authentication*).
- `ssh -o PubkeyAuthentication=no ssh_user@s1`: disabilita l'autenticazione a chiave pubblica per quella sessione, forzando l'accesso via **password**.

Per disabilitare definitivamente l'accesso via password lato server, modificare `/etc/ssh/sshd_config`:
```text
PubkeyAuthentication yes
PasswordAuthentication no
```
Prima e dopo ogni modifica alla configurazione di `sshd`:
- `sshd -t`: verifica la sintassi di `/etc/ssh/sshd_config` (non produce output se la configurazione è valida; segnala eventuali errori altrimenti).
- `/etc/init.d/ssh restart`: riavvia il demone `sshd` per applicare le modifiche.

### Local e Remote Port Forwarding (`-L` / `-R`) e `GatewayPorts`
Per aprire tunnel cifrati senza avviare una shell remota si usa l'opzione `-N` (*no remote command*):
- **Local Port Forwarding (`-L`):** apre la porta locale `5000` su `PC1` (`127.0.0.1:5000`) e inoltra le connessioni attraverso il tunnel SSH verso `127.0.0.1:8080` **visto dal server `s1`** (cioè il servizio in ascolto su `s1:8080`):
  ```bash
  ssh -N -L 5000:127.0.0.1:8080 ssh_user@s1
  ```
- **Remote Port Forwarding (`-R`):** chiede a `sshd` sul server `s1` di aprire la porta `5000` in ascolto e inoltrare le connessioni attraverso il tunnel SSH verso `127.0.0.1:8080` **sul client `PC1`** (esponendo su `s1` un servizio locale di `PC1`):
  ```bash
  ssh -N -R 5000:127.0.0.1:8080 ssh_user@s1
  ```
- **Gestire `GatewayPorts`:** per default OpenSSH usa `GatewayPorts no`, quindi con `-R` il demone `sshd` fa bind solo su `127.0.0.1:5000` (raggiungibile solo da `s1`). Per esporre la porta inoltrata anche verso altri host esterni (`0.0.0.0:5000`), aggiungere in `/etc/ssh/sshd_config` su `s1`:
  ```text
  GatewayPorts yes
  ```
  quindi verificare con `sshd -t` e riavviare con `/etc/init.d/ssh restart`.

#### Tunneling SSH dietro NAT (combinazione `-R` + `-L`)
Quando `PC1` e `PC2` si trovano in due LAN private separate dietro NAT (senza accesso diretto) ma entrambi possono raggiungere un server pubblico `S1`, è possibile collegarsi in SSH da `PC1` a `PC2` combinando Remote e Local Port Forwarding (senza dover abilitare `GatewayPorts yes` su `S1`):

![[net-lab-ssh-double-nat-tunnel.svg|620]]

1. **Da `PC2` — Remote Port Forwarding verso `S1`:** espone il server SSH di `PC2` (`127.0.0.1:22`) sulla porta `127.0.0.1:5000` di `S1`:
   ```bash
   ssh -N -R 5000:127.0.0.1:22 s1user@IP_S1
   ```
2. **Da `PC1` — Local Port Forwarding verso `S1`:** con `GatewayPorts no` (default), la porta `5000` su `S1` è in ascolto solo sul loopback `127.0.0.1`, quindi `PC1` non può raggiungerla direttamente; il tunnel `-L` mappa `127.0.0.1:6000` di `PC1` su `127.0.0.1:5000` di `S1`:
   ```bash
   ssh -N -L 6000:127.0.0.1:5000 s1user@IP_S1
   ```
3. **Da `PC1` (in un secondo terminale) — connessione SSH verso `PC2`:** ci si collega alla porta locale `6000`, che attraverso i due tunnel (`-L` poi `-R`) raggiunge `sshd` su `PC2:22`:
   ```bash
   ssh -p 6000 pc2user@127.0.0.1
   ```

> [!attention] Tunneling SSH e restrizioni dei firewall
> Il port forwarding incapsula il traffico applicativo all'interno di una connessione SSH cifrata su **TCP porta `22`**. Il firewall intermedio vede soltanto la connessione SSH esterna verso la porta `22`, mentre le porte di inoltro (es. `5000` e `6000`) restano locali sugli host. Di conseguenza, un filtraggio basato solo sulle porte non è sufficiente a impedire il trasporto di altro traffico applicativo attraverso un tunnel SSH consentito.

## Configurazione PKI e OpenVPN

### File della PKI e gestione con Easy-RSA / OpenSSL
OpenVPN con autenticazione mutua (*mutual authentication*, in cui sia client sia server verificano la reciproca identità) impiega sei file principali:
- `ca.crt` / `ca.key`: certificato pubblico e chiave privata della **CA**.
- `server.crt` / `server.key`: certificato e chiave privata del **VPN Server**.
- `client.crt` / `client.key`: certificato e chiave privata del **VPN Client**.

In laboratorio gli strumenti di gestione della PKI si trovano in `/usr/share/easy-rsa` tramite l'eseguibile `./easyrsa`:
- `./easyrsa init-pki`: inizializza la struttura di directory `pki/` per gestire la PKI sulla CA.
- `./easyrsa build-ca`: genera il certificato (`pki/ca.crt`) e la chiave privata (`pki/private/ca.key`) della CA.

Per ispezionare un certificato X.509 o verificarne la validità rispetto alla CA fidata tramite `openssl`:
```bash
# Mostra il contenuto leggibile del certificato
openssl x509 -in pki/ca.crt -text -noout

# Verifica un certificato rispetto alla CA fidata
openssl verify -CAfile pki/ca.crt pki/issued/vpn_server.crt
```

#### Generazione certificati e parametri Diffie-Hellman
Esistono due modalità per emettere i certificati di server (o client, sostituendo `server` con `client`):
1. **Generazione diretta sulla CA** (senza passphrase grazie a `nopass`):
   ```bash
   ./easyrsa build-server-full vpn_server nopass
   ```
   Il comando esegue tre passaggi in sequenza:
   1. genera la coppia di chiavi del server (es. `vpn_server.key`);
   2. crea la richiesta formale di certificazione **CSR** (`vpn_server.req`);
   3. firma la CSR con la chiave privata della CA generando `vpn_server.crt`.
   Al termine occorre trasferire su `vpn_server`, attraverso un canale sicuro, la chiave privata (`vpn_server.key`), il certificato firmato (`vpn_server.crt`, che contiene la chiave pubblica) e `ca.crt`.

2. **Generazione distribuita (CSR creata sul server e firmata dalla CA):**
   ```bash
   # 1. Sul server: genera chiave privata e richiesta CSR (.req)
   ./easyrsa gen-req vpn_server nopass

   # 2. Sulla CA (dopo aver trasferito vpn_server.req): importa e firma la richiesta
   ./easyrsa import-req /percorso/vpn_server.req vpn_server
   ./easyrsa sign-req server vpn_server
   ```

Per generare i parametri **Diffie-Hellman** (2048 bit) necessari al server OpenVPN per lo scambio chiavi:
```bash
openssl dhparam -out pki/dh.pem 2048
```

### Preparazione dell'interfaccia `TUN` e configurazione OpenVPN
Prima di avviare OpenVPN con interfaccia virtuale `TUN` dentro un container Katharà, occorre creare la directory `/dev/net` e il *character device* `/dev/net/tun` con cui il processo OpenVPN scambia i pacchetti IP col kernel:
```bash
mkdir -p /dev/net
mknod /dev/net/tun c 10 200
chmod 600 /dev/net/tun
```
In `mknod /dev/net/tun c 10 200`, `c` indica un *character device*, `10` è il **major number** (identifica il driver `misc` del kernel) e `200` è il **minor number** (identifica lo specifico dispositivo virtuale `tun`).

I parametri di funzionamento vengono raccolti nei file di configurazione `/root/server.conf` (lato server) e `/root/client.conf` (lato client), dove si specificano:
- `dev tun`: abilita l'interfaccia virtuale di Livello 3 (`tun0`);
- `proto udp` (oppure `proto tcp`): seleziona il protocollo di trasporto del tunnel;
- `remote <ip_server> <porta>` (in `client.conf`): indica indirizzo e porta del VPN Server;
- i percorsi ai file della PKI (`ca`, `cert`, `key` e, lato server, `dh`);
- `client-to-client` (opzionale in `server.conf`): consente ai client VPN connessi di comunicare tra loro attraverso il server.

Per avviare OpenVPN con un file di configurazione:
```bash
openvpn /root/server.conf
# oppure lato client:
openvpn /root/client.conf
```

### IP statici ai client tramite CCD (*Client Configuration Directory*)
Per assegnare sempre lo stesso indirizzo IP VPN a un determinato client in base al **Common Name (`CN`)** del suo certificato durante la negoziazione TLS:
1. Aggiungere in `/root/server.conf`:
   ```text
   client-config-dir /root/ccd
   ```
2. Creare la directory sul VPN Server e ricavare il `CN` esatto dal certificato del client:
   ```bash
   mkdir -p /root/ccd
   openssl x509 -in /root/myclient1.crt -noout -subject
   ```
3. Creare dentro `/root/ccd/` un file con lo stesso nome del `CN` (es. `/root/ccd/myclient1`) contenente l'IP statico e la netmask da assegnare:
   ```text
   ifconfig-push 10.8.0.100 255.255.255.0
   ```

![[net-lab-openvpn-ccd.svg|580]]

### Routing verso la LAN del server e filtraggio del traffico
Un VPN Client può raggiungere anche dispositivi presenti nella LAN privata dietro il VPN Server (es. `p_host` nella subnet `192.168.0.0/24`) pur se questi dispositivi **non hanno OpenVPN installato**:

![[net-lab-openvpn-lan-routing.svg|600]]

1. **Annuncio della LAN al client (`server.conf`):** inserire la direttiva
   ```text
   push "route 192.168.0.0 255.255.255.0"
   ```
   All'avvio del tunnel, OpenVPN sul client aggiunge automaticamente questa rotta alla routing table Linux, instradando verso `tun0` (anziché verso il default gateway fisico) il traffico diretto a `192.168.0.0/24`.
2. **Inoltro sul VPN Server:** per trasferire i pacchetti decifrati da `tun0` verso l'interfaccia LAN (es. `eth0`), il VPN Server deve avere **IP forwarding** abilitato (`sysctl -w net.ipv4.ip_forward=1`):

   ![[net-lab-openvpn-packet-forwarding.svg|600]]

3. **Traffico di ritorno da `p_host` verso il VPN Client:**
   - Se il VPN Server è già il **default gateway** di `p_host`, le risposte tornano automaticamente al VPN Server e vengono reinoltrate nel tunnel.
   - Se invece `p_host` usa un altro default gateway che non conosce la subnet VPN, esistono due soluzioni:
     - aggiungere sul default gateway della LAN una rotta statica verso la subnet VPN tramite il VPN Server:
       ```bash
       ip route add 10.10.0.0/24 via 192.168.88.100
       ```
     - oppure abilitare il **Source NAT (`MASQUERADE`)** sul VPN Server (es. su interfaccia LAN `eth0`), così che i pacchetti arrivino a `p_host` con l'IP LAN del VPN Server stesso, che riceverà direttamente le risposte:
       ```bash
       iptables -t nat -A POSTROUTING -s 10.10.0.0/24 -o eth0 -j MASQUERADE
       ```

4. **Impedire connessioni avviate dalla LAN verso i VPN Client (`iptables` sul VPN Server):**
   Per consentire ai VPN Client di iniziare connessioni verso `p_host` (e riceverne le risposte) ma impedire che un host della LAN senza OpenVPN avvii nuove connessioni verso i VPN Client, si configurano due regole stateful nella chain `FORWARD`:

   ![[net-lab-openvpn-firewall.svg|600]]

   ```bash
   # 1. Consente il traffico di ritorno di connessioni già avviate o correlate
   iptables -A FORWARD -m state --state ESTABLISHED,RELATED -j ACCEPT

   # 2. Blocca le nuove connessioni provenienti dalla LAN (eth0) e dirette al tunnel (tun0)
   iptables -A FORWARD -i eth0 -o tun0 -m state --state NEW -j DROP
   ```

## Comandi di verifica e cattura da terminale
- `ip route`: mostra le voci presenti nella routing table dell'host.
- `ip -br addr`: mostra in formato compatto (*brief*) le interfacce di rete, il loro stato e gli indirizzi IP assegnati.
- `ip link set <iface> up` / `ip link set <iface> down` (es. `ip link set eth2 down`): attiva o disattiva un'interfaccia di rete (utile in laboratorio per simulare il guasto di un link e verificare il failover OSPF).
- `ping -c 2 -W 1 172.16.0.1`: invia esattamente `2` pacchetti ICMP (`-c 2`) con un timeout di `1` secondo per l'attesa della risposta di ciascun pacchetto (`-W 1`).
- `traceroute <ip>`: mostra la sequenza degli **hop (router)** attraversati e i relativi **tempi di risposta (RTT)** lungo il percorso verso l'indirizzo IP specificato (utile per verificare quale cammino viene scelto; per leggere i costi OSPF usare invece `show ip ospf route` in `ospfd`).
- `tcpdump -i eth0 -n -v 'udp port 67 or udp port 68'`: cattura il traffico che transita sull'interfaccia usando i seguenti parametri:
  - `-i eth0`: specifica l'interfaccia su cui catturare (`eth0`).
  - `-n`: evita la risoluzione DNS degli indirizzi IP in hostname.
  - `-v`: abilita l'output dettagliato (*verbose*).
  - `'udp port 67 or udp port 68'`: filtro di cattura (*capture filter*) per isolare i soli pacchetti DHCP (porta `67` lato server, `68` lato client).
- `ss -ltnp`: utilizza *Socket Statistics* per ispezionare le socket attive (utile ad esempio per verificare se una porta è in `LISTEN` su `127.0.0.1` o su `0.0.0.0` e quale processo l'ha aperta):
  - `-l`: mostra solo le socket in ascolto (`State` = `LISTEN`).
  - `-t`: filtra solo le socket **TCP**.
  - `-n`: mostra indirizzi IP e porte in formato numerico (senza risoluzione in nomi di servizio).
  - `-p`: mostra il processo associato a ciascuna socket (es. `sshd`, `python3`).
