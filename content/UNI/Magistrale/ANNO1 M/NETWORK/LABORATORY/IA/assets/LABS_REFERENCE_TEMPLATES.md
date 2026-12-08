# Template Verificati dai Laboratori Ufficiali (`labs.zip`)

Questo file raccoglie gli estratti esatti dei file di configurazione originali del corso (*Network Infrastructures*, prof. Pietro Spadaccino), ispezionati direttamente dall'archivio `labs.zip` (Lab I–VI). Serve all'IA come riferimento sintattico canonico per scrivere configurazioni semplici, fedeli al docente e coerenti con le immagini Katharà del corso.

> [!note] Refusi nei file originali del docente
> I file ufficiali contengono alcuni piccoli refusi ereditati da copia-incolla (segnalati esplicitamente sotto). Vanno conosciuti per non riprodurli negli homework.

---

## 1. Struttura base e indirizzamento statico (`Lab IV/lab_exe`)

### `lab.conf`
```text
pc1[0]=A
pc2[0]=A
r1[0]=A

r1[1]=B
r2[0]=B

r2[1]=C
r3[0]=C

r3[1]=D
s1[0]=D

r3[2]=E
s2[0]=E
```

### Host statico (`pc1/etc/network/interfaces` e `pc1.startup`)
```ini
auto eth0
iface eth0 inet static
	address 192.168.1.100/24
	gateway 192.168.1.1
```
```bash
/etc/init.d/networking restart
```
*(In alternativa il docente usa talvolta `address` + `netmask` su righe separate, come in `lab_ssh` e `lab_ospf_areas`; entrambe le forme sono valide con `ifupdown`, ma non vanno mescolate sulla stessa interfaccia.)*

### Router con rotte statiche (`r1`, `r2`, `r3` in `lab_exe`)
```ini
# r2/etc/network/interfaces
auto eth0
iface eth0 inet static
	address 10.0.0.3/31

auto eth1
iface eth1 inet static
	address 10.0.0.4/31
```
```bash
# r1.startup
/etc/init.d/networking restart
ip route add default via 10.0.0.3
```
```bash
# r2.startup (core router: nessuna default route, rotta aggregata)
/etc/init.d/networking restart
ip route add 192.168.1.0/24 via 10.0.0.2
ip route add 10.0.8.0/24 via 10.0.0.5
```

### Configurazione solo `iproute2` in `.startup` (`Lab I/my_first_lab`)
Usata quando la traccia chiede esplicitamente di configurare IP e rotte via `iproute2` negli startup script (es. `s1`/`s2` nei First Midterm):
```bash
ip addr add 192.168.1.100/24 dev eth0
ip route add default via 192.168.1.1
```

### `shared.startup` (`Lab VI/lab_iptables` e `lab_iptables_exe`)
Un file `shared.startup` nella root del lab viene eseguito automaticamente su **tutti** i container prima del rispettivo `<nodo>.startup`:
```bash
/etc/init.d/networking restart
```

---

## 2. DHCP (`Lab IV/lab_dhcp`)

### Server DHCP (`r1`)
```ini
# r1/etc/network/interfaces
auto eth0
iface eth0 inet static
	address 192.168.1.1/24

auto eth1
iface eth1 inet static
	address 10.0.1.1/24
```
```conf
# r1/etc/dhcp/dhcpd.conf
default-lease-time 3600;
option domain-name-servers 8.8.8.8;

subnet 192.168.1.0 netmask 255.255.255.0 {
	range 192.168.1.50 192.168.1.100;
	option routers 192.168.1.1;
}

subnet 10.0.1.0 netmask 255.255.255.0 {
	range 10.0.1.150 10.0.1.200;
	option routers 10.0.1.1;
}
```
```bash
# r1.startup
/etc/init.d/networking restart
/etc/init.d/isc-dhcp-server start
```
*(In `Lab III/lab_ssh_remote_forward/r1.startup` compare anche `/etc/init.d/isc-dhcp-server restart`; entrambi funzionano. Se servono restrizioni sulle interfacce di ascolto, usare `/etc/default/isc-dhcp-server` con `INTERFACESv4="eth0"`.)*

### Client DHCP (`pc1`, `pc2`)
```ini
# pc1/etc/network/interfaces
auto eth0
iface eth0 inet dhcp
```
```bash
# pc1.startup
/etc/init.d/networking restart
```

---

## 3. OSPF con Quagga (`Lab IV/lab_ospf_small_manual-cost` e `lab_ospf_areas`)

### Startup del router Quagga (`rX.startup`)
```bash
/etc/init.d/networking restart
/etc/init.d/quagga restart
```

### `rX/etc/quagga/daemons`
```conf
zebra=yes
bgpd=no
ospfd=yes
ospf6d=no
ripd=no
ripngd=no
isisd=no
ldpd=no
```

### `rX/etc/quagga/zebra.conf`
Nei laboratori ufficiali `zebra.conf` replica gli indirizzi delle interfacce (mantenendoli identici a `/etc/network/interfaces`) e aggiunge `link-detect` sui link tra router:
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
*(Refuso nei file originali: `lab_ospf_areas/r7/etc/quagga/zebra.conf` ha `hostname r1` per copia-incolla; usare sempre il nome del router reale.)*

### `rX/etc/quagga/ospfd.conf` — Single-area con costo manuale (`r3` in `lab_ospf_small_manual-cost`)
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
**Nota sintattica fondamentale:** nei file reali di Quagga del corso si usa `ospf hello-interval 2` e `ospf cost 100` (senza prefisso `ip`, senza `ospf router-id` e senza `passive-interface`). Per modificare il costo di un link in entrambe le direzioni, impostare `ospf cost <valore>` su entrambi gli estremi (`r3` e `r4` nel lab).

### `rX/etc/quagga/ospfd.conf` — Multi-area ABR con aggregazione (`r1` in `lab_ospf_areas`)
```text
hostname r1
password zebra

interface eth0
ospf hello-interval 2

interface eth1
ospf hello-interval 2

interface eth2
ospf hello-interval 2

interface eth3
ospf hello-interval 2

router ospf
network 1.0.10.2/31 area 0.0.0.0
network 1.0.10.8/31 area 0.0.0.0
network 1.0.10.12/31 area 0.0.0.0
area 0.0.0.0 range 1.0.10.0/24
network 1.0.10.18/31 area 1.1.1.1
```

---

## 4. OpenSSH e Port Forwarding (`Lab III`)

### Autenticazione a chiave pubblica (`Lab III/lab_ssh`)
```bash
# pc1.startup (versione del lab con generazione automatica al boot)
/etc/init.d/networking restart
echo "10.0.0.50	s1" > /etc/hosts
echo -e '\n\n\n' | ssh-keygen
cp /root/.ssh/id_rsa.pub /shared
```
```bash
# s1.startup
/etc/init.d/networking restart
/etc/init.d/ssh restart

useradd ssh_user -m
echo -e 'ilovessh\nilovessh\n' | passwd ssh_user

mkdir /home/ssh_user/.ssh
touch /home/ssh_user/.ssh/authorized_keys
chown ssh_user:ssh_user /home/ssh_user/.ssh
chmod 700 /home/ssh_user/.ssh
chown ssh_user:ssh_user /home/ssh_user/.ssh/authorized_keys
chmod 600 /home/ssh_user/.ssh/authorized_keys

while ! [ -e /shared/id_rsa.pub ]; do
	echo Waiting for public key...
	sleep 1
done

cat /shared/id_rsa.pub > /home/ssh_user/.ssh/authorized_keys
rm /shared/id_rsa.pub
```
```conf
# s1/etc/ssh/sshd_config
PasswordAuthentication no
```
**Attenzione negli homework:** se la traccia usa la stessa chiave su 2+ server (es. HW 23/24 su `s1` e `s2`), **non** fare `rm /shared/id_rsa.pub` altrimenti il secondo server resta bloccato nel loop. Negli homework recenti in cui *"It is not mandatory to create the SSH key at startup"*, conviene generare la chiave una volta sola, salvare `id_rsa`/`id_rsa.pub` in `pc1/root/.ssh/` e copiare la pubblica direttamente nella cartella del server (es. `s1/root/id_rsa.pub`), installandola in `s1.startup` senza dipendere da `/shared`.

### Remote Port Forwarding (`Lab III/lab_ssh_remote_forward`)
```conf
# s1/etc/ssh/sshd_config (solo se altri host devono connettersi alla porta aperta su s1)
GatewayPorts yes
```
```bash
# Su pc1 (dietro NAT, espone localhost:8080 sulla porta 9000 di s1):
ssh -NR 9000:localhost:8080 myuser@10.0.0.1
```

### Local Port Forwarding (`Lab III/lab_ssh_local_forward`)
```bash
# Su pc1 (apre porta locale 9000 e inoltra via pc2 verso 10.0.3.5:8080):
ssh -NL 9000:10.0.3.5:8080 myuser@10.0.2.100
```

### Combinazione `-NR` + `-NL` (`Lab III/lab_ssh_forward_exercise`)
```bash
# Su pc2:
ssh -NR 9000:localhost:22 s1user@10.0.1.1
# Su pc1 (terminale 1):
ssh -NL 8000:localhost:9000 s1user@10.0.0.1
# Su pc1 (terminale 2):
ssh -p 8000 pc2user@localhost
```

---

## 5. PKI e OpenVPN (`Lab V`)

### Creazione dispositivo TUN in `.startup` (`lab_vpn` e `lab_vpn_pushroute`)
```bash
mkdir -p /dev/net
mknod /dev/net/tun c 10 200
chmod 600 /dev/net/tun
```
*(Refuso nei file originali: `lab_vpn_pushroute/r_server_vpn.startup` ha `chmod 600 /root/server.key`, ma il file si chiama `vpn_server.key`; usare sempre il nome reale del file `.key`.)*

### `server.conf` moderno del corso (`Lab V/lab_vpn/s1/root/server.conf` + direttive `lab_vpn_pushroute`)
```conf
port 1194
proto udp
dev tun
ca /root/ca.crt
cert /root/myserver.crt
key /root/myserver.key
dh /usr/share/doc/openvpn/examples/sample-keys/dh2048.pem
topology subnet
server 10.8.0.0 255.255.255.0
client-to-client
client-config-dir /root/ccd
# opzionale, per esporre una LAN dietro al server VPN:
# push "route 192.168.0.0 255.255.255.0"
keepalive 10 120
cipher AES-256-CBC
persist-key
persist-tun
status openvpn-status.log
log openvpn.log
verb 3
explicit-exit-notify 1
```
**Variante TCP (es. HW 23/24 e 25/26):** cambiare `proto udp` in `proto tcp-server` (o `proto tcp`) e **rimuovere** `explicit-exit-notify 1` (valido solo per UDP).
**Direttive legacy da NON copiare da `lab_vpn_pushroute`:** `ns-cert-type server` e `comp-lzo` compaiono nel vecchio `lab_vpn_pushroute`, ma sono state rimosse nel più recente `lab_vpn` e nei template `openvpn-*-example.conf`. Non inserirle nelle nuove configurazioni.

### `client.conf` moderno del corso (`Lab V/lab_vpn/pc1/root/client.conf`)
```conf
client
dev tun
proto udp
remote 10.0.0.100 1194
resolv-retry infinite
nobind
persist-key
persist-tun
ca /root/ca.crt
cert /root/myclient1.crt
key /root/myclient1.key
cipher AES-256-CBC
verb 3
```
*(In modalità TCP usare `proto tcp-client` o `proto tcp`.)*

### CCD per IP fisso (`Lab V/lab_vpn_pushroute/r_server_vpn/root/ccd/vpn_client_1`)
Il nome del file in `/root/ccd/` deve coincidere **esattamente** con il Common Name (`CN`) del certificato del client:
```conf
ifconfig-push 192.168.100.101 255.255.255.0
```

---

## 6. Firewall e NAT (`Lab VI/lab_iptables` e `lab_iptables_exe`)

### NAT + blocco nuove connessioni entranti (`lab_vpn`, `lab_iptables_exe`)
```bash
iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE
iptables -A FORWARD -i eth1 -m state --state NEW -j DROP
```
*(In `lab_ssh_forward_exercise` il docente scrive la variante equivalente su interfaccia di uscita LAN: `iptables -A FORWARD -o eth0 -m state --state NEW -j DROP` + `iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT`, molto comoda quando il router ha 2 o 3 uplink WAN!)*

### Regole DMZ, ordine e `INPUT` (`Lab VI/lab_iptables/firewall.startup`)
```bash
iptables -t nat -F
iptables -t filter -F
iptables -P FORWARD DROP

iptables -A FORWARD -s 192.168.1.0/24 -j ACCEPT
iptables -A FORWARD -i eth2 -d 10.0.0.0/24 -j ACCEPT
iptables -A FORWARD -s 10.0.0.20 -d 192.168.1.0/24 -j ACCEPT

# Eccezione PRIMA del blocco
iptables -A INPUT -s 10.0.0.20 -j ACCEPT
iptables -A INPUT -s 10.0.0.0/24 -j DROP

# SNAT + DNAT + ritorno stateful
iptables -t nat -A POSTROUTING -o eth2 -j MASQUERADE
iptables -A FORWARD -i eth2 -m state --state NEW -j DROP
iptables -t nat -A PREROUTING -i eth2 -p tcp --dport 80 -j DNAT --to-destination 10.0.0.100:8080
iptables -A FORWARD -s 10.0.0.0/24 -o eth2 -p tcp --dport 22 -j ACCEPT
iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
```
*(Refuso nei file originali: le righe INPUT DNS/HTTP di `firewall.startup` usano `192.168.0.0/24` invece della LAN reale `192.168.1.0/24`.)*

### Doppio DNAT + isolamento stateful (`Lab VI/lab_iptables_exe`)
```bash
# home_r.startup
iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE
iptables -t nat -A PREROUTING -i eth1 -p tcp --dport 22 -j DNAT --to-destination 192.168.1.250:22
iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
iptables -A FORWARD -i eth1 -d 192.168.1.250 -p tcp --dport 22 -j ACCEPT
iptables -A FORWARD -i eth1 -m state --state NEW -j DROP
```
```bash
# raspberry.startup (DNAT verso sshserver + isolamento di sshserver su eth0)
iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE
iptables -t nat -A PREROUTING -i eth1 -p tcp --dport 22 -j DNAT --to-destination 172.16.0.100:22
iptables -A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
iptables -A FORWARD -i eth1 -d 172.16.0.100 -p tcp --dport 22 -j ACCEPT
iptables -A FORWARD -i eth1 -m state --state NEW -j DROP
iptables -A INPUT -i eth0 -m state --state NEW -j DROP
iptables -A FORWARD -i eth0 -m state --state NEW -j DROP
```
*(Nei lab `lab_iptables` e `lab_iptables_exe`, `/etc/init.d/networking restart` è già in `shared.startup`, quindi non serve ripeterlo nei singoli `.startup`.)*
