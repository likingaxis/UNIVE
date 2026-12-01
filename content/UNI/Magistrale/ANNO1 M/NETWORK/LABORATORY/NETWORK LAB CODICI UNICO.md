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
Configurazione tipica di esempio in `dispositivo/etc/network/interfaces` per un indirizzo IPv4 statico:
```ini
auto eth0                    # Attivazione automatica di eth0 al boot
iface eth0 inet static       # inet indica IPv4 con indirizzo statico
    address 10.10.1.100/24   # IP dell'interfaccia (in alternativa: netmask 255.255.255.0)
    gateway 10.10.1.1        # Default gateway per il traffico fuori subnet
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

# Subnet gestita dal DHCP: intervallo assegnabile e default gateway (puo differire dall'IP del server DHCP)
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

## Comandi di verifica e cattura da terminale
- `ip route`: mostra le voci presenti nella routing table dell'host.
- `tcpdump -i eth0 -n -v 'udp port 67 or udp port 68'`: cattura il traffico che transita sull'interfaccia usando i seguenti parametri:
  - `-i eth0`: specifica l'interfaccia su cui catturare (`eth0`).
  - `-n`: evita la risoluzione DNS degli indirizzi IP in hostname.
  - `-v`: abilita l'output dettagliato (*verbose*).
  - `'udp port 67 or udp port 68'`: filtro di cattura (*capture filter*) per isolare i soli pacchetti DHCP (porta `67` lato server, `68` lato client).
