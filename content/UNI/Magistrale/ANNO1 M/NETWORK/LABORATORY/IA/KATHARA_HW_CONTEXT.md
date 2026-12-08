# Katharà Labs — Documento di Contesto Operativo per gli Homework

**Corso:** Network Infrastructures (MSc Cybersecurity, Sapienza — prof. Pietro Spadaccino)  
**Scopo:** punto di riferimento operativo per l'assistente AI durante la progettazione, scrittura e verifica degli homework Katharà. Garantisce che ogni configurazione, script `.startup` e comando proposto rispetti **esattamente lo stile, gli strumenti e la semplicità di uno studente del corso**, senza inventare comandi complessi o tecnologie fuori programma.

---

## 1. Regole d'Oro per l'Assistente AI (Stile Studente)

Quando lo studente ti sottopone una nuova traccia di homework (PDF, testo o topologia), segui rigorosamente questi principi:

1. **Priorità delle fonti:** traccia dell'homework corrente → file forniti dal docente per quel lab → [LABS_REFERENCE_TEMPLATES.md](assets/LABS_REFERENCE_TEMPLATES.md) (file reali estratti da `labs.zip`) → [[NETWORK LAB CODICI UNICO]] e slide ufficiali → [[NETWORK LAB TEORIA UNICO]].
2. **Ragiona e scrivi come uno studente del corso:** proponi configurazioni **corte, leggibili e idiomatiche**, riconoscibili come scritte a mano a partire dai laboratori del prof. Evita script bash difensivi "da sysadmin", one-liner incomprensibili, regex elaborate, catene `iptables` sovradimensionate o flag superflui.
3. **Niente invenzioni fuori programma:** usa esclusivamente gli strumenti della whitelist qui sotto. Se l'immagine Katharà del container presenta una differenza reale (es. versione OpenVPN o presenza di `/etc/frr` invece di `/etc/quagga`), segnalalo prima e adatta solo la singola riga incompatibile.
4. **Leggi tutto prima di scrivere un solo file:** ricostruisci sempre una tabella completa (nodo, interfaccia, collision domain, subnet, IP, gateway/next hop, area OSPF/AS, servizi) controllando ogni regola di indirizzamento della traccia. Se un IP o un collegamento nella figura è illeggibile o ambiguo, chiedi conferma prima di ipotizzarlo.
5. **Esplicita sempre quattro cose per ogni passaggio:**
   - **Dove** si agisce (PC host nella cartella del lab oppure terminale del container `X`; file persistente oppure comando live).
   - **Perché** serve (collega l'azione al percorso del pacchetto in andata e ritorno).
   - **Se va in `.startup` o manuale** (rispetta i vincoli negativi della traccia, ad esempio *"The VPN should not be run at startup"*).
   - **Come verificarlo** con un test positivo (deve funzionare) e, quando ha senso, un test negativo (deve fallire).
6. **Procedi un blocco alla volta:** non riversare 16 nodi in un unico muro di testo se lo studente sta lavorando passo dopo passo, a meno che non chieda esplicitamente tutti i file insieme. Non dichiarare mai una configurazione "testata" o "funzionante" finché lo studente non ne osserva l'output nel proprio Katharà.
7. **Lingua:** spiega in italiano chiaro e conciso, mantenendo in inglese i termini tecnici originali (`collision domain`, `forwarding`, `push route`, `pubkey`, ecc.). Non ripetere lunghe lezioni di teoria: lo studente ha già i suoi appunti in [[NETWORK LAB TEORIA UNICO]].

### Whitelist vs Blacklist (Cosa usare e cosa NON inventare)

| Categoria | USARE (Stile del corso) | NON INVENTARE / NON SOSTITUIRE |
|---|---|---|
| **Rete Linux** | `ip addr`, `ip link`, `ip route`, `ip neigh`, `/etc/network/interfaces`, `/etc/init.d/networking restart`, `shared.startup` | `ifconfig`, `route`, `arp`, `netplan`, `nmcli`, `systemd-networkd`, `systemctl` |
| **DHCP** | `isc-dhcp-server`, `/etc/dhcp/dhcpd.conf`, `iface eth0 inet dhcp`, `dhclient` | `dnsmasq`, `kea-dhcp4`, `udhcpd` |
| **Routing dinamico** | **Quagga** (`/etc/quagga/daemons`, `zebra.conf`, `ospfd.conf`, `bgpd.conf`, `/etc/init.d/quagga restart`, `telnet localhost ospfd`) | **FRR**/`vtysh` (usarlo *solo* se `ls /etc/frr` dimostra che l'immagine non ha Quagga), `bird`, `ospf router-id` o `passive-interface` non richiesti |
| **Firewall & NAT** | `iptables` (tabelle `filter` e `nat`, `-m state --state NEW/RELATED,ESTABLISHED`) | `nftables`, `ufw`, `firewalld`, `-m conntrack --ctstate`, `INVALID` o custom chain non richieste, `iptables-persistent` |
| **SSH** | `ssh`, `sshd`, `/etc/ssh/sshd_config`, `ssh-keygen`, `authorized_keys`, `ssh -NL`, `ssh -NR`, `scp`, `ssh-copy-id` | `autossh`, `ProxyJump` (`-J`) non richiesto, flag esotici in consegna (`-o ExitOnForwardFailure=yes -o ServerAliveInterval=... -o IdentitiesOnly=yes -o StrictHostKeyChecking=no`) |
| **PKI & VPN** | **Easy-RSA v3** (`./easyrsa`), `openssl x509` / `verify` / `dhparam`, **OpenVPN** (`dev tun`, `ccd`, `push "route"`) | Easy-RSA v2 (`source ./vars`, `build-key`) su container v3, `WireGuard`, `IPsec`, `comp-lzo`, `ns-cert-type server`, `tap` |
| **Script `.startup`** | Comandi sequenziali puliti (`useradd u -m`, `echo -e 'pw\npw\n' \| passwd u`, `mkdir -p /dev/net`, `mknod ...`) | Bash difensivo (`set -euo pipefail`, `id u >/dev/null 2>&1 \|\| ...`, `[ -c /dev/net/tun ] \|\| ...`, `chpasswd`, `grep -Ev` regex complesse, script generatori non richiesti) |
| **Test & catture** | `ping`, `traceroute`, `nc`, `tcpdump -w /shared/...pcap`, `ss -lntp` / `ss -lnup`, `ps aux` | `nmap`, `hping3`, `socat` (se non esplicitamente concordato), `tshark` nei container |

---

## 2. Mappa dei Riferimenti nel Workspace

Prima di dubitare di una sintassi o di una regola di homework passato, consulta i file collegati:
- **Template reali estratti da `labs.zip`:** [LABS_REFERENCE_TEMPLATES.md](assets/LABS_REFERENCE_TEMPLATES.md)
- **Catalogo tracce passate (`23/24`, `24/25`, `25/26`, `hw1_A–E`, `20/21`):** [PAST_HOMEWORKS_CATALOG.md](assets/PAST_HOMEWORKS_CATALOG.md) e i PDF locali in `assets/homeworks/`
- **Audit della vecchia bozza ChatGPT:** [AUDIT_CHATGPT_CONTEXT.md](assets/AUDIT_CHATGPT_CONTEXT.md)
- **Appunti personali di Luca:** [[NETWORK LAB CODICI UNICO]] e [[NETWORK LAB TEORIA UNICO]]
- **Slide ufficiali del docente:** cartella `NETWORK/Assets/SLIDES/LAB/` (`Kathara intro & tools.pdf`, `Kathara ARP, IP addressing and routing.pdf`, `Kathara DHCP, OSPF.pdf`, `Kathara Firewalls.pdf`, `Kathara SSH.pdf`, `Kathara VPN.pdf`)

---

## 3. Comandi e Configurazioni Canoniche del Corso

Tutti i blocchi seguenti rispecchiano i file reali del docente in `labs.zip`. I valori `<...>` sono segnaposto da sostituire con quelli della traccia corrente.

### 3.1 Struttura del lab e comandi Katharà

```text
nome_homework/
├── lab.conf
├── shared.startup          # opzionale: eseguito su TUTTI i nodi prima di <nodo>.startup
├── pc1.startup
├── r1.startup
├── pc1/etc/network/interfaces
├── r1/etc/network/interfaces
├── r1/etc/quagga/          # solo sui router OSPF/BGP
├── r1/etc/dhcp/dhcpd.conf  # solo sui server DHCP
├── s3/root/                # file OpenVPN, chiavi, ccd/
├── shared/                 # montata in /shared dentro tutti i container (.pcap)
└── commands.txt            # comando SSH port forwarding (se richiesto)
```

- **Regole di base:** nomi dei container sempre **minuscoli**; file di testo salvati con fine riga **LF** (non CRLF); una riga `pc1[0]=A` collega `eth0` di `pc1` al collision domain `A`. Più nodi nella stessa LAN devono condividere la **stessa lettera** di collision domain (es. `pc2[0]=L`, `s2[0]=L`, `r9[1]=L`).
- **Comandi sull'host (dalla root del lab):**
  - `kathara lstart --no-terminals` (preferito con 10–16 nodi) oppure `kathara lstart`
  - `kathara connect <nodo>` (apre una shell nel container; ripetibile per aprire una seconda shell sullo stesso nodo)
  - `kathara list` / `kathara linfo`
  - `kathara lclean` (**attenzione:** prima di fare `lclean`, assicurarsi di aver salvato nelle cartelle host eventuali chiavi, certificati o configurazioni create dentro i container; `shared/` e le cartelle host vengono conservati).
- **Restart della rete:** in Katharà il demone di rete parte prima che vengano montati i file della cartella del nodo. Inserire sempre `/etc/init.d/networking restart` in `shared.startup` (come fa il prof in `lab_iptables`) oppure come prima riga di ogni `<nodo>.startup` (come in `lab_exe`, `lab_dhcp`, `lab_ospf_*`). **Non** avviare DHCP, Quagga, SSH o rotte prima del restart di rete.

### 3.2 Indirizzamento statico, subnetting e regole degli homework

File `<nodo>/etc/network/interfaces` (commenti `#` solo su righe separate):
```ini
# Host (PC o server)
auto eth0
iface eth0 inet static
	address 192.168.88.150/24
	gateway 192.168.88.1
```
```ini
# Router (tutte le interfacce; nessun gateway se instrada con statiche/OSPF)
auto eth0
iface eth0 inet static
	address 192.168.88.1/24

auto eth1
iface eth1 inet static
	address 151.0.45.1/31
```
Se la traccia richiede esplicitamente `iproute2` negli startup (come `s1`/`s2` nei First Midterm):
```bash
ip addr add 10.0.3.254/27 dev eth0
ip route add default via 10.0.3.228
```

#### Tabella subnetting rapido

| CIDR | Netmask | Indirizzi totali | Assegnabili | Nota pratica |
|---|---|---:|---:|---|
| `/16` | `255.255.0.0` | 65.536 | 65.534 | Es. `23.75.0.0/16` contiene `.100.10` e `.200.1` |
| `/19` | `255.255.224.0` | 8.192 | 8.190 | Blocchi da 32 sul 3° ottetto |
| `/23` | `255.255.254.0` | 512 | 510 | Es. `193.201.28.0/23` → lowest `.28.1`, highest `.29.254` |
| `/24` | `255.255.255.0` | 256 | 254 | `.1`–`.254` |
| `/25` | `255.255.255.128` | 128 | 126 | `.1`–`.126` oppure `.129`–`.254` |
| `/26` | `255.255.255.192` | 64 | 62 | Blocchi da 64 (`.0`, `.64`, `.128`, `.192`) |
| `/27` | `255.255.255.224` | 32 | 30 | Es. `145.97.4.96/27` → lowest `.97`, highest `.126`, bcast `.127` |
| `/30` | `255.255.255.252` | 4 | 2 | Blocchi da 4 |
| `/31` | `255.255.255.254` | 2 | **2** | Eccezione punto-punto: entrambi assegnabili (pari e dispari) |

- **Regola link tra due router:** controllare sempre la formulazione esatta della traccia. Di norma il router con **numero identificativo minore** prende l'indirizzo più basso assegnabile (pari su `/31`, lowest su `/23` o `/27`) e quello con numero maggiore prende l'indirizzo più alto (dispari su `/31`, highest su `/23` o `/27`). Verificare sempre i numeri reali (`r7 < r8` anche se disegnati in ordine inverso).

### 3.3 Routing statico

In `<router>.startup` (dopo `/etc/init.d/networking restart`):
```bash
ip route add 10.0.8.0/24 via 10.0.0.5
ip route add default via 10.0.0.3
```
- Usare sempre il **Network ID** corretto del prefisso destinazione e un `next_hop` raggiungibile direttamente su un link del router.
- Ricordare sempre il **percorso di ritorno**: un ping fallisce se manca la rotta di ritorno sull'altro lato.
- I router core (o quando richiesto *"no default"*) usano rotte specifiche/aggregate al posto della `default`. Aggregare solo se il prefisso più ampio non cattura altre subnet reali della topologia.
- I container Katharà hanno `net.ipv4.ip_forward=1` già attivo di default; se un nodo non inoltra (o se un host normale come `s3` deve fare da router/server VPN), verificare con `sysctl net.ipv4.ip_forward` e, se è `0`, aggiungere `sysctl -w net.ipv4.ip_forward=1` nel suo `.startup`.

### 3.4 DHCP (`isc-dhcp-server`)

Sul router DHCP (`r1`):
- `r1/etc/network/interfaces`: **deve** avere un IP statico sulla subnet servita (es. `192.168.1.1/24`).
- `r1/etc/dhcp/dhcpd.conf`:
```conf
default-lease-time 3600;
option domain-name-servers 8.8.8.8;

subnet 192.168.1.0 netmask 255.255.255.0 {
	range 192.168.1.50 192.168.1.100;
	option routers 192.168.1.1;
}
```
*(Escludere sempre dal `range` l'IP del router e qualsiasi IP statico della LAN. Se serve limitare l'ascolto a una sola interfaccia, creare `r1/etc/default/isc-dhcp-server` con `INTERFACESv4="eth0"`.)*
- `r1.startup`:
```bash
/etc/init.d/networking restart
/etc/init.d/isc-dhcp-server start
```
Sui client (`pc1`, `pc2`, `s2`):
- `<client>/etc/network/interfaces`:
```ini
auto eth0
iface eth0 inet dhcp
```
- `<client>.startup`: `/etc/init.d/networking restart` (se al boot il client parte prima del server DHCP e non riceve subito l'IP, aggiungere un breve `sleep 2` prima del restart oppure verificare live con `dhclient eth0`).

### 3.5 OSPF con Quagga

Usare i 3 file canonici del docente dentro `<router>/etc/quagga/` più il restart nel `.startup`:

1. **`<router>/etc/quagga/daemons`**: `zebra=yes`, `ospfd=yes`, tutti gli altri `=no` (`bgpd=yes` solo se fa anche BGP).
2. **`<router>/etc/quagga/zebra.conf`** (mantenere gli IP identici a `/etc/network/interfaces`):
```text
hostname r1
password zebra
enable password zebra

interface eth0
ip address 10.10.1.1/24

interface eth1
ip address 10.0.1.0/31
link-detect
```
3. **`<router>/etc/quagga/ospfd.conf`** (sintassi esatta dei lab del prof: `ospf hello-interval 2`, `ospf cost <N>`):
```text
hostname r3
password zebra

interface eth0
ospf hello-interval 2

interface eth1
ospf hello-interval 2
ospf cost 100

router ospf
network 10.0.2.0/31 area 0.0.0.0
network 10.0.4.0/31 area 0.0.0.0
```
- **Costi manuali:** impostare `ospf cost <N>` su **entrambi i router** alle estremità del link se si vuole penalizzare il collegamento in entrambe le direzioni.
- **Multi-area e ABR:** i router con interfacce in più aree diventano automaticamente ABR; per riassumere i prefissi di un'area verso le altre aggiungere `area 0.0.0.0 range <prefisso>/<mask>` dentro `router ospf`.
- **Regola anti-collisione:** **MAI** mettere un blocco `network` per una LAN privata dietro NAT (specialmente se due siti hanno entrambi `192.168.0.0/24` o `192.168.1.0/24`).
- **OSPF + statica al confine (es. HW 25/26 `50.0.0.0/24` via `r5`):** mettere `ip route add 50.0.0.0/24 via <ip_r4>` in `r5.startup` (prima di Quagga) e aggiungere `redistribute static` in `r5/etc/quagga/ospfd.conf` oppure configurare le rotte statiche sugli altri router OSPF, rispettando quanto richiesto dalla traccia.
- **`<router>.startup`**:
```bash
/etc/init.d/networking restart
/etc/init.d/quagga restart
```
- **Verifica:** `telnet localhost ospfd` (password `zebra`) → `show ip ospf neighbor`, `show ip ospf route`, `show ip ospf database`; nella shell Linux → `ip route`.

### 3.6 BGP con Quagga (solo se richiesto dalla traccia)

Se la traccia prevede peering eBGP tra due AS (stile HW 24/25 `r4` AS100 ↔ `r5` AS200):
- Abilitare `bgpd=yes` in `<router>/etc/quagga/daemons`.
- `<router>/etc/quagga/bgpd.conf`:
```text
hostname r4
password zebra
enable password zebra

router bgp 100
network 100.0.0.0/24
neighbor 193.201.29.254 remote-as 200
```
- **Regola chiave di BGP:** la direttiva `network <prefisso>` annuncia il prefisso al peer **solo se quella rotta esatta esiste già nella RIB/routing table**. Per annunciare un prefisso aggregato (es. `100.0.0.0/24` che copre più `/31` interne già raggiungibili) aggiungere in `<router>.startup`:
```bash
ip route add blackhole 100.0.0.0/24
```
- Per propagare i prefissi appresi via BGP dentro un AS che usa OSPF, aggiungere `redistribute bgp` nel blocco `router ospf` del border router (oppure rotte statiche sui router interni se richiesto).
- **Verifica:** `telnet localhost bgpd` (password `zebra`) → `show ip bgp summary`, `show ip bgp`.

### 3.7 Firewall e NAT (`iptables`)

Scrivere sempre regole corte e leggibili nell'ordine corretto (**prima le eccezioni specifiche, poi i blocchi generali**):

1. **SNAT (`MASQUERADE`) + blocco nuove connessioni verso la LAN:**
   - Con **un solo uplink WAN** (`eth1` = WAN, `eth0` = LAN):
     ```bash
     iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE
     iptables -A FORWARD -i eth1 -m state --state NEW -j DROP
     ```
   - Con **più uplink WAN** (es. `r1` con `eth1`, `eth2`, `eth3` WAN ed `eth0` LAN): applicare `MASQUERADE` su **ogni** interfaccia WAN e bloccare il traffico `NEW` in uscita verso la LAN (`-o eth0`):
     ```bash
     iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE
     iptables -t nat -A POSTROUTING -o eth2 -j MASQUERADE
     iptables -t nat -A POSTROUTING -o eth3 -j MASQUERADE
     iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
     iptables -A FORWARD -o eth0 -m state --state NEW -j DROP
     ```
2. **DNAT (esporre un servizio/server OpenVPN dietro NAT):**
   Ricordare che `PREROUTING` avviene **prima** di `FORWARD`, quindi la regola `FORWARD` deve usare l'**IP e la porta interni (post-DNAT)** ed essere messa **prima** del `DROP NEW` (oppure inserita in cima con `-I FORWARD 1`):
   ```bash
   iptables -t nat -A PREROUTING -i eth1 -p tcp --dport 7070 -j DNAT --to-destination 192.168.88.100:7070
   iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
   iptables -A FORWARD -i eth1 -d 192.168.88.100 -p tcp --dport 7070 -j ACCEPT
   iptables -A FORWARD -i eth1 -m state --state NEW -j DROP
   ```
3. **Whitelist stretta su router di bordo (es. solo TCP:22 e UDP:1194 dalla LAN `eth0`, stile HW 24/25 `r1`):**
   ```bash
   iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
   iptables -A FORWARD -i eth0 -p tcp --dport 22 -j ACCEPT
   iptables -A FORWARD -i eth0 -p udp --dport 1194 -j ACCEPT
   iptables -P FORWARD DROP
   ```
4. **Router censore ("blocca tutto il traffico inoltrato che non è SSH", es. `r2`/`r4`):**
   Agire **solo** su `FORWARD` (mai su `INPUT`, altrimenti si rompono OSPF e BGP). **Non** usare `-p tcp ! --dport 22 -j DROP` perché lascia passare UDP/ICMP e rompe i pacchetti di ritorno TCP. Usare invece:
   ```bash
   iptables -A FORWARD -p tcp --dport 22 -j ACCEPT
   iptables -A FORWARD -p tcp --sport 22 -m state --state ESTABLISHED -j ACCEPT
   iptables -P FORWARD DROP
   ```
   *(Questa forma a 3 righe accetta solo connessioni SSH in andata e ritorno e blocca subito qualsiasi altro traffico — inclusi tunnel OpenVPN già aperti prima del blocco.)*
5. **Isolamento stateful di un host o LAN dietro VPN (es. `sshserver` o `p_host`):**
   Blocca solo le connessioni `NEW` originate dall'interfaccia dell'host/LAN, senza rompere le risposte alle connessioni entrate dall'esterno:
   ```bash
   iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
   iptables -A FORWARD -i eth0 -m state --state NEW -j DROP
   # aggiungere anche su INPUT se l'host non deve contattare il router stesso:
   iptables -A INPUT -m state --state RELATED,ESTABLISHED -j ACCEPT
   iptables -A INPUT -i eth0 -m state --state NEW -j DROP
   ```
- **Verifica:** `iptables -L -n -v --line-numbers` e `iptables -t nat -L -n -v --line-numbers` (controllare i contatori `pkts`).

### 3.8 OpenSSH, chiavi pubbliche e port forwarding

- **Setup utente e server SSH (`s1.startup`):**
  ```bash
  /etc/init.d/networking restart
  /etc/init.d/ssh restart

  useradd ubuntu -m
  echo -e 'password\npassword\n' | passwd ubuntu

  mkdir -p /home/ubuntu/.ssh
  cp /root/id_rsa.pub /home/ubuntu/.ssh/authorized_keys
  chown -R ubuntu:ubuntu /home/ubuntu/.ssh
  chmod 700 /home/ubuntu/.ssh
  chmod 600 /home/ubuntu/.ssh/authorized_keys
  ```
- **Disabilitare login con password (`s1/etc/ssh/sshd_config`):**
  ```conf
  PasswordAuthentication no
  ```
  *(Verificare sempre l'accesso con chiave pubblica prima di disabilitare le password; controllare con `sshd -t` e riavviare `/etc/init.d/ssh restart`.)*
- **Chiavi persistenti nel lab (raccomandato negli HW recenti):**
  1. Generare una volta sola la coppia su `pc1`: `ssh-keygen -t rsa -N "" -f /root/.ssh/id_rsa`.
  2. Salvare `id_rsa` e `id_rsa.pub` sul PC host in `pc1/root/.ssh/` e copiare `id_rsa.pub` in `s1/root/id_rsa.pub` (e in `s2/root/id_rsa.pub` se la traccia richiede la stessa chiave su due server).
  3. In `pc1.startup` assicurare i permessi:
     ```bash
     chmod 700 /root/.ssh
     chmod 600 /root/.ssh/id_rsa
     ```
  *(Se invece una traccia impone la generazione a startup stile `lab_ssh` con `/shared`, **non** fare `rm /shared/id_rsa.pub` quando i server SSH sono più di uno.)*
- **Test autenticazione:**
  - `ssh ubuntu@<ip_s1>` → deve entrare senza chiedere password.
  - `ssh -o PubkeyAuthentication=no ubuntu@<ip_s1>` → deve fallire con `Permission denied (publickey)` se `PasswordAuthentication no` è attivo.
- **Port Forwarding (sintassi del corso):**
  - **Local (`-NL`)** — usato per bypassare il router censore (OpenVPN TCP-over-SSH):
    ```bash
    # Da pc1: apre porta locale 7070 e inoltra via bastion s1 verso r10:7070
    ssh -NL 7070:151.0.45.1:7070 ubuntu@23.75.100.10
    ```
    *(Se compare un warning IPv6 innocuo, usare `-4NL`. Salvare il comando esatto in `commands.txt` nella root del lab. Poi cambiare solo `remote 127.0.0.1 7070` in `pc1/root/client.conf`.)*
  - **Remote (`-NR`)** — espone un servizio locale su un server pubblico:
    ```bash
    ssh -NR 9000:localhost:8080 myuser@10.0.0.1
    ```
    *(Aggiungere `GatewayPorts yes` in `sshd_config` sul server solo se un terzo host deve collegarsi alla porta 9000 del server; **non** serve nella catena `-NR` + `-NL`.)*
- **Vincolo TCP:** `ssh -NL` e `-NR` inoltrano **solo TCP**, mai UDP. Se una traccia combina OpenVPN UDP e bypass SSH, segnalare subito il vincolo allo studente prima di procedere.

### 3.9 PKI (Easy-RSA v3) e OpenVPN (`dev tun`)

1. **Generazione PKI con Easy-RSA v3** (una volta sola dentro un container, controllando prima `ls /usr/share/easy-rsa`):
   ```bash
   cd /usr/share/easy-rsa
   ./easyrsa init-pki
   ./easyrsa build-ca
   ./easyrsa build-server-full vpn_server nopass
   ./easyrsa build-client-full vpn_client_1 nopass
   ./easyrsa build-client-full vpn_client_2 nopass
   openssl dhparam -out pki/dh.pem 2048
   ```
   - **Attenzione a `build-ca`:** leggere la traccia! Se richiede encryption password = matricola (es. HW 25/26), **non** aggiungere `nopass` a `build-ca` e inserire la matricola come passphrase e come CN. Usare `nopass` sui certificati server/client così OpenVPN non chiede passphrase all'avvio.
   - **Parametri DH:** se non è richiesta una generazione dedicata, è valido anche il file di esempio già presente nell'immagine (`/usr/share/doc/openvpn/examples/sample-keys/dh2048.pem`).
   - **Verifica rapida:**
     ```bash
     openssl x509 -in pki/ca.crt -noout -subject -issuer
     openssl verify -CAfile pki/ca.crt pki/issued/vpn_server.crt
     openssl verify -CAfile pki/ca.crt pki/issued/vpn_client_1.crt
     ```
2. **Distribuzione persistente sul PC host:**
   - **Server VPN (`<server>/root/`):** `ca.crt`, `vpn_server.crt`, `vpn_server.key`, `dh.pem` (se generato), `server.conf`, `ccd/<CN_client1>`, `ccd/<CN_client2>`.
   - **Ogni Client VPN (`<client>/root/`):** `ca.crt`, `<client>.crt`, `<client>.key`, `client.conf`.
   - **MAI** copiare `ca.key` sui client o sul server VPN; rimuovere eventuali copie temporanee delle chiavi da `/shared` dopo averle salvate nelle cartelle host dei nodi.
3. **Preparazione TUN nei `.startup` dei nodi VPN (server e client):**
   ```bash
   mkdir -p /dev/net
   mknod /dev/net/tun c 10 200
   chmod 600 /dev/net/tun
   chmod 600 /root/vpn_server.key   # adattare al nome reale del file .key sul nodo
   ```
   **Non** mettere `openvpn ...` nel `.startup` quando la traccia vieta l'avvio automatico della VPN.
4. **Configurazione `server.conf` (esempio TCP porta 7070 con `ccd`, `client-to-client` e `push "route"`):**
   ```conf
   port 7070
   proto tcp-server
   dev tun
   ca /root/ca.crt
   cert /root/vpn_server.crt
   key /root/vpn_server.key
   dh /root/dh.pem
   topology subnet
   server 10.10.0.0 255.255.255.0
   client-to-client
   client-config-dir /root/ccd
   push "route 192.168.88.0 255.255.255.0"
   keepalive 10 120
   cipher AES-256-CBC
   persist-key
   persist-tun
   status openvpn-status.log
   log openvpn.log
   verb 3
   ```
   *(Se la VPN usa **UDP**: mettere `proto udp` e aggiungere `explicit-exit-notify 1`. Se usa **TCP**: **non** mettere `explicit-exit-notify 1`. Non aggiungere direttive legacy `comp-lzo` o `ns-cert-type server`.)*
5. **File CCD** (`<server>/root/ccd/<CN_esatto>`):
   ```conf
   ifconfig-push 10.10.0.100 255.255.255.0
   ```
   Il nome del file **deve coincidere esattamente con il CN del certificato** (es. `vpn_client_1`, non `pc1`!).
6. **Configurazione `client.conf`:**
   ```conf
   client
   dev tun
   proto tcp-client
   remote 151.0.45.1 7070
   resolv-retry infinite
   nobind
   persist-key
   persist-tun
   ca /root/ca.crt
   cert /root/vpn_client_1.crt
   key /root/vpn_client_1.key
   cipher AES-256-CBC
   verb 3
   ```
   *(Se in fase di test OpenVPN segnalasse un errore di negoziazione cifrario su una versione nuova, verificare prima `openvpn --version` e solo allora aggiungere `data-ciphers AES-256-CBC` / `data-ciphers-fallback AES-256-CBC`.)*
7. **Avvio manuale e verifica:**
   - Server: `cd /root` poi `openvpn server.conf` (resta in foreground; aprire una seconda shell con `kathara connect <server>` per controllare `tail -n 30 /root/openvpn.log`, `ip addr show tun0`, `ss -lntp`).
   - Client: `cd /root` poi `openvpn client.conf` (cercare `Initialization Sequence Completed`, verificare `ip addr show tun0`, `ip route`, `ping 10.10.0.1`).
8. **Caso cruciale — Server VPN non-gateway con `push "route"` (es. `s3` dietro `r10` verso `pc3`):**
   - Su `s3`: verificare che `net.ipv4.ip_forward=1` sia attivo.
   - Per il **percorso di ritorno** da `pc3` (che ha default gateway `r10`, non `s3`) ci sono due opzioni pulite:
     - **Opzione A (routing, preserva l'IP VPN `10.10.0.100` nei `.pcap`):** aggiungere in `r10.startup` la rotta `ip route add 10.10.0.0/24 via 192.168.88.100` (e assicurarsi che il firewall di `r10` non droppi il traffico LAN→LAN tra `pc3` e `s3`, cioè lasciare `ACCEPT` per `eth_lan` → `eth_lan` se la policy `FORWARD` è `DROP`).
     - **Opzione B (`MASQUERADE` su `s3`):** aggiungere in `s3.startup` `iptables -t nat -A POSTROUTING -s 10.10.0.0/24 -o eth0 -j MASQUERADE` (non richiede modifiche su `r10`, ma riscrive l'IP sorgente in quello LAN di `s3`).
   - Scegliere **una sola** delle due opzioni in base a ciò che la traccia richiede nella cattura.

### 3.10 Netcat, `tcpdump`, `.pcap` e `commands.txt`

```bash
# Listener TCP / UDP sul ricevente
nc -l -p 8080
nc -u -l -p 9000

# Client TCP / UDP sul mittente
nc 10.10.0.100 8080
nc -u 10.0.3.254 9000

# Cattura sull'interfaccia richiesta (avviare PRIMA del traffico, fermare con Ctrl+C)
tcpdump -i eth1 -w /shared/capture_1.pcap

# Verifica del file salvato prima della consegna
tcpdump -nn -r /shared/capture_1.pcap
```
- **Quale interfaccia catturare:** per dimostrare la cifratura/incapsulamento esterno (prima OpenVPN, poi SSH), catturare sempre sull'**interfaccia fisica** del router attraversato (es. l'uplink attivo di `r1`, controllandolo prima con `ip route get <ip_dest>`), non su `tun0`.
- **Nomi e percorsi:** rispettare alla lettera nomi e cartelle richiesti (`shared/capture_1.pcap`, `commands.txt` nella root del lab).

---

## 4. Workflow Standard per Svolgere un Nuovo Homework

Seguire questo ordine a fasi dipendenti evita di fare debug al buio:

1. **Fase 0 — Analisi e tabella completa:** leggere tutta la traccia (inclusi punteggi e vincoli negativi sugli `.startup`). Scrivere la tabella completa di nodi, interfacce (`eth0`, `eth1`, ...), collision domain, subnet, IP, gateway, aree OSPF/AS e servizi.
2. **Fase 1 — Topologia, IP e DHCP:** creare `lab.conf`, cartelle dei nodi, `shared/`, `/etc/network/interfaces`, `shared.startup` (o `.startup` minimi) e `dhcpd.conf`. Avviare con `kathara lstart --no-terminals` e verificare `ip -br addr` e i ping sui link diretti.
3. **Fase 2 — Routing (statico / OSPF / BGP):** configurare il routing senza aver ancora applicato firewall restrittivi. Verificare adiacenze (`show ip ospf neighbor` / `show ip bgp summary`) e che ogni router pinghi **tutte** le interfacce non-private richieste.
4. **Fase 3 — NAT e Firewall di bordo:** aggiungere `MASQUERADE` su tutti gli uplink WAN e blocco `NEW` verso le LAN private. Testare sia uscita dalla LAN (deve funzionare) sia ingresso verso la LAN (deve fallire).
5. **Fase 4 — SSH & Pubkey Auth:** configurare utenti, `sshd_config` e chiavi persistenti. Testare accesso senza password e rifiuto password.
6. **Fase 5 — PKI, OpenVPN, DNAT e catture pre-blocco:** creare la CA con CN/passphrase richiesti, generare i certificati, distribuire i file nelle cartelle host, preparare `server.conf`, `client.conf`, `ccd/`, `/dev/net/tun` e DNAT+`FORWARD`. Avviare manualmente OpenVPN, verificare `tun0`, `client-to-client` e `push "route"`, quindi registrare le **catture pre-blocco** (`capture_1.pcap`, eventuale `capture_2.pcap`).
7. **Fase 6 — Router censore, Bypass SSH e cattura finale:** aggiungere il blocco "solo SSH" sul router censore, fermare i vecchi client VPN, verificare che la VPN diretta fallisca e che SSH verso il bastion funzioni. Avviare `ssh -NL ...` su `pc1`, aggiornare `remote` in `pc1/root/client.conf`, riconnettere OpenVPN, registrare l'ultima cattura (`capture_3.pcap`) e scrivere il comando esatto in `commands.txt`.
8. **Fase 7 — Clean boot e checklist di consegna:** verificare che tutte le modifiche fatte live siano state copiate nei file sul PC host, eseguire `kathara lclean` seguito da `kathara lstart --no-terminals` e ripetere i test essenziali **senza sovrascrivere i `.pcap` già validi**.

---

## 5. Playbook di Debug Rapido

Diagnosticare sempre dal basso verso l'alto (L2 → L3 → Routing → Firewall/NAT → Servizio → Tunnel):

| Sintomo | Comandi di verifica immediati | Cause tipiche |
|---|---|---|
| Interfaccia senza IP | `ip -br addr`, `cat /etc/network/interfaces` | Manca `/etc/init.d/networking restart` in `.startup` o `shared.startup`; file salvato in CRLF |
| Client DHCP senza IP | `ip addr`, `dhclient eth0`, `cat /var/lib/dhcp/dhcpd.leases` (server) | Server DHCP non partito o avviato prima di `networking restart`; client partito prima del server |
| Ping al vicino fallisce | `ip route get <ip>`, `ip neigh`, `tcpdump -nn -i eth0 arp` | Collision domain errato in `lab.conf`; subnet mask errata; inversione `/31` |
| Ping remoto fallisce | `ip route`, `traceroute <ip>`, `sysctl net.ipv4.ip_forward` | Manca rotta di ritorno; manca default gateway sull'host; `ip_forward=0` |
| OSPF senza rotte | `telnet localhost ospfd` → `show ip ospf neighbor`, `show ip ospf route` | `daemons` senza `ospfd=yes`; area diversa sui due lati; `zebra.conf` incoerente |
| BGP non annuncia prefisso | `telnet localhost bgpd` → `show ip bgp summary`, `show ip bgp` | Rotta esatta assente nella RIB (manca `blackhole` per aggregato) |
| DNAT / Firewall blocca | `iptables -L -n -v --line-numbers`, `iptables -t nat -L -n -v` | Regola `FORWARD` dopo `DROP NEW`; IP/porta pre-DNAT invece che post-DNAT; manca `MASQUERADE` su un secondo uplink WAN |
| SSH `Permission denied` | `ssh -v <user>@<ip>`, `ls -la /home/<user>/.ssh` | Permessi non `700`/`600`; ownership non dell'utente; chiave pubblica sbagliata in `authorized_keys` |
| OpenVPN non parte | `tail -n 30 /root/openvpn.log`, `ls -l /dev/net/tun` | Manca `mknod /dev/net/tun`; `explicit-exit-notify 1` lasciato in `proto tcp`; path file errato |
| VPN attiva ma ping fallisce | `ip addr show tun0`, `ip route`, `tcpdump -ni tun0 icmp` | File in `ccd/` non coincide col `CN`; manca `client-to-client`; manca rotta di ritorno su `r10` per `push "route"` |
| `.pcap` vuoto o sbagliato | `tcpdump -nn -r /shared/capture_1.pcap`, `ls -lh /shared/` | Interfaccia sbagliata (es. traffico uscito su un altro uplink); `tcpdump` non fermato con `Ctrl+C` |

---

## 6. Trappole Ricorrenti da Controllare Sempre Prima della Consegna

- [ ] Tutti i nomi dei container in `lab.conf` e le cartelle sono **minuscoli** e coincidono con la figura.
- [ ] I nodi nella stessa LAN (es. `pc2`, `s2`, `r9`) condividono lo **stesso collision domain**.
- [ ] Nessuna LAN privata NATtata (`192.168.x.0/24`) è annunciata in OSPF o BGP.
- [ ] Sui router multi-WAN (es. `r1` con 3 uplink) il `MASQUERADE` copre **tutti** gli uplink esterni.
- [ ] I costi OSPF richiesti su un link sono impostati su **entrambi** i router agli estremi.
- [ ] Le chiavi SSH e i certificati PKI sono salvati nelle cartelle host dei nodi (e `ca.key` **non** è copiata su server/client né lasciata esposta in `shared/`).
- [ ] I file in `/root/ccd/` hanno nome uguale al **CN** del certificato (non al nome del container).
- [ ] OpenVPN, `ssh -NL`, `nc` e `tcpdump` **non** sono avviati negli `.startup` se vietato dalla traccia.
- [ ] `commands.txt` nella root del lab contiene il comando esatto eseguito (nessun segnaposto).
- [ ] Tutti i `.pcap` richiesti stanno in `shared/` con i nomi esatti e non sono vuoti.
