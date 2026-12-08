# Catalogo degli Homework Passati (Pattern, Regole e Trappole)

Questo file raccoglie le specifiche e i pattern ricorrenti delle prove pratiche di *Network Infrastructures* per orientare l'analisi delle nuove tracce. **Non** assumere che il prossimo homework replichi gli stessi IP o gli stessi vincoli: leggere sempre la nuova traccia prima di scrivere qualunque file.

---

## 1. Homework recenti — Formato attuale (A.A. 2023/24, 2024/25, 2025/26)

Tutte e tre le tracce recenti del prof. Pietro Spadaccino seguono una **catena di 5 fasi** su topologie da 13 a 16 container:
1. **Topologia + L3 ibrido:** accesso sinistro a diamante (`pc1`, `r1`–`r4`), core centrale magliato (`r5`–`r8` con diagonali `A`/`B`) + bastion SSH pubblico (`s1`/`s2`), uno o due siti remoti (`r9`, `r10`) con LAN private omonime dietro NAT.
2. **NAT & Firewall di bordo:** `MASQUERADE` su tutti gli uplink WAN + blocco nuove connessioni verso le LAN private + eventuali whitelist di porta (es. `r1` nel 24/25).
3. **SSH & Public-Key Authentication:** accesso da `pc1` al bastion SSH pubblico con chiave pubblica.
4. **PKI & OpenVPN (`dev tun`) + DNAT:** nuova CA (con CN/passphrase = matricola), `client-to-client`, IP fissi via `ccd/<CN>`, eventuale `push "route"` verso LAN dietro server non-gateway, DNAT sul router davanti al server VPN, traffico `netcat`/`ping` e catture pre-blocco.
5. **Router censore ("solo SSH") + Bypass `ssh -NL`:** un router intermedio (`r2` o `r4`) blocca tutto il `FORWARD` tranne SSH → `pc1` apre `ssh -NL` tramite il bastion, aggiorna solo `remote` in `client.conf`, genera la cattura finale e salva il comando in `commands.txt`.

### Tabella comparativa (`23/24` vs `24/25` vs `25/26`)

| Aspetto | 2023/24 (`10 pt`) | 2024/25 (`18 pt`) | 2025/26 (`16 pt`) |
|---|---|---|---|
| **Container** | 13 (`r1`–`r9`, `pc1`–`pc2`, `s1`–`s2`) | 13 (`r1`–`r9`, `pc1`–`pc2`, `s1`–`s2`) | 16 (`r1`–`r10`, `pc1`–`pc3`, `s1`–`s3`) |
| **Regola link tra router** | `/31`: router minore = IP pari | `/31`: minore = pari; `/23` (`r4`–`r5`): `r4` lowest, `r5` highest | **Unificata su tutti i link tra router** (`/31`, `/23`, `/27`): minore = lowest assignable, maggiore = highest assignable |
| **IP host / DHCP** | Tutti statici in `interfaces` | Tutti statici in `interfaces` | **DHCP** su `r1` e `r9` (`192.168.1.0/24`); altri statici in `interfaces` |
| **Routing** | OSPF multi-area (`1.1.1.1`, `0.0.0.0`, `2.2.2.2`) | OSPF `0.0.0.0` su `r5`–`r9` (`r5`–`r7` cost `100`), statico `r1`–`r3`, **eBGP `r4`–`r5`** (`3.5 pt`) | OSPF `0.0.0.0` su `r5`–`r8` + statica `50.0.0.0/24` via `r5`; statico su `r1`–`r4`, `r9`, `r10` |
| **NAT & Firewall** | `r1`, `r9` (LAN `192.168.0.0/24` omonime) | `r1`, `r6` (LAN `192.168.0.0/24` omonime); **`r1` solo TCP:22 o UDP:1194** | `r1`, `r9` (LAN `192.168.1.0/24` omonime), `r10` (`192.168.88.0/24`) |
| **SSH Bastion** | `s1` (`myuser1`) e `s2` (`myuser2`), **stessa chiave** | `s2` (`myuser2`) | `s1` (`ubuntu`) |
| **CA & Certificati** | Nuova CA; CN `myserver`, `pc1`, `pc2` | CA CN = matricola; CN `vpn_server`, `client_1`, `client_2` | CA CN **e passphrase** = matricola; CN `vpn_server`, `vpn_client_1`, `vpn_client_2` |
| **OpenVPN** | `s2`, **TCP:5000**, `10.0.0.0/24`, `.100`/`.200`, `client-to-client` | `s1`, **UDP:7000**, `10.0.0.0/24`, `.100`/`.200`, `client-to-client` | `s3`, **TCP:7070**, `10.10.0.0/24`, `.100`/`.200`, `client-to-client`, **`push "route 192.168.88.0/24"`** |
| **DNAT** | `r9` TCP:1194 → `s2`:5000 | `r6` UDP:1194 → `s1`:7000 (porta esterna obbligata dal filtro di `r1`) | `r10` TCP → `s3`:7070 |
| **Router censore** | `r2` | `r4` | `r4` |
| **Catture in `/shared/`** | `capture_1.pcap` (`r1`), `capture_2.pcap` (`s2` SSH) | `capture_1.pcap` (`r1`), `capture_2.pcap` (`r1`) | `capture_1.pcap` (`r1` nc), `capture_2.pcap` (`s3` ping `pc1→pc3`), `capture_3.pcap` (`r1` nc via SSH) |
| **`commands.txt`** | Comando `-NL` punto 10 | Comando `-NL` punto 13 | Comando `-NL` punto 13 |
| **Vincoli negativi startup** | Chiavi SSH, `-NL`, VPN, CA non obbligatori allo startup | **VPN, catture e netcat NON allo startup**; chiavi/cert/`-NL` non obbligatori allo startup | **VPN, catture e netcat NON allo startup**; chiavi/cert/`-NL` non obbligatori allo startup |

### Trappole critiche osservate nelle tracce recenti
- **Multi-WAN su `r1` e `r6`:** nel 24/25 e 25/26, `r1` ha **3 uplink WAN** (`r2`, `r3`, `r4`)! Mettere `MASQUERADE` su un solo uplink rompe i pacchetti che escono dagli altri.
- **Trappola visiva `r7`–`r8`:** nel core magliato `r7 < r8`, quindi `r7` prende l'indirizzo minore (`.2`) e `r8` il maggiore (`.3`), anche se graficamente può sembrare invertito.
- **Server VPN non-gateway (25/26):** `s3` (`192.168.88.100`) espone `192.168.88.0/24` con `push "route"`, ma `pc3` (`192.168.88.150`) ha default gateway `r10` (`192.168.88.1`). Senza rotta di ritorno `10.10.0.0/24 via 192.168.88.100` su `r10` (o `MASQUERADE` su `s3` verso la LAN), il ping `pc1 → pc3` non torna indietro.
- **Conflitto UDP + `ssh -NL` (24/25):** `ssh -NL` trasporta solo TCP; se una traccia richiede OpenVPN UDP e poi bypass SSH, verificare se è consentito passare a TCP o se serve esplicitamente un meccanismo diverso — non assumere mai che `ssh -NL` inoltri UDP.
- **Blocco "solo SSH" su `r4`:** `iptables -A FORWARD -p tcp ! --dport 22 -j DROP` **non** blocca UDP/ICMP e rompe le risposte TCP. Usare sempre la policy stateful corretta su `FORWARD` (e mai su `INPUT`, per non rompere OSPF/BGP).

---

## 2. First Midterm (`hw1_A` – `hw1_E`) — PDF locali

I 5 PDF copiati in `assets/homeworks/` ([hw1_A.pdf](homeworks/hw1_A.pdf), [hw1_B.pdf](homeworks/hw1_B.pdf), [hw1_C.pdf](homeworks/hw1_C.pdf), [hw1_D.pdf](homeworks/hw1_D.pdf), [hw1_E.pdf](homeworks/hw1_E.pdf)) sono 5 varianti della stessa prova base da **5 punti** (solo L2/L3 + DHCP + `nc`/`tcpdump`):

- **Topologia (8 nodi):** `pc1`, `pc2`, `r1`, `r2`, `r3`, `r4`, `s1`, `s2`. `pc1`, `pc2` e `r1` condividono lo stesso collision domain.
- **Task fissi (variano solo i prefissi IP e i range DHCP tra A–E):**
  1. `+0.5 pt`: `lab.conf` corretto, nomi lowercase, cartelle nodi + `shared/`.
  2. `+1 pt`: configurare `s1` (highest assignable della sua `/27`) e `s2` (lowest assignable della sua `/27`) **con `iproute2` nei `.startup`**.
  3. `+1 pt`: DHCP su `r1` per la `/25` di `pc1`/`pc2` con il range indicato (es. `.20`–`.50` in A).
  4. `+0.5 pt`: IP statici di `r1`–`r4` via `/etc/network/interfaces` (regola `/31`: router minore = pari).
  5. `+1 pt`: rotte statiche di `r1`–`r4` con `iproute2` nei `.startup`.
  6. `+0.5 pt`: `nc -u` stringa `"hi_udp"` su UDP `9000` da `pc1` a `s1`, cattura in `shared/udp.pcap`.
  7. `+0.5 pt`: `nc` stringa `"hi_tcp"` su TCP `8080` da `pc2` a `s2`, cattura in `shared/tcp.pcap`.
  8. Richiesto *"Restart of all the daemons is required."*

---

## 3. Tracce storiche (A.A. 2020/21 e Netkit) — Solo consultazione

I 3 PDF storici copiati in `assets/homeworks/` ([first_a.pdf](homeworks/first_a.pdf), [homework_2A_visibile.pdf](homeworks/homework_2A_visibile.pdf), [4_6037137233918561012.pdf](homeworks/4_6037137233918561012.pdf)) appartengono a edizioni precedenti del corso (Netkit / Katharà 2020/21) e **non** rappresentano le convenzioni attuali su alcuni punti:
- Chiedevano interfacce `TAP` verso Internet su `r2` (non più usate nei lab attuali).
- Chiedevano OpenVPN con coppie `/30` senza `topology subnet` (oggi si usa sempre `topology subnet`).
- Chiedevano di avviare VPN e SSH port forwarding **allo startup** (oggi è esplicitamente vietato per VPN/catture).
- Restano comunque utili come esercizi extra su OSPF multi-area, costi forzati su un cammino specifico (`R7-R3-R4-R1-R6`), e `push "route"` con `MASQUERADE` selettivo.
