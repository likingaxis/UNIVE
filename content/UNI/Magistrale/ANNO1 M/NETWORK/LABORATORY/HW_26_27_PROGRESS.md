# Katharà Homework 2026/27 — Diario Operativo

**Traccia:** `C:\Users\Luca\Desktop\homework_26_27.pdf` (16 punti, consegna `<matricola>.zip` via Google Form)  
**Ambiente VM verificato (2026-12-11):**
- SSH: `ssh -p 3022 user@127.0.0.1` (`kathara`, chiave `id_ed25519` autorizzata)
- Katharà: `3.8.0`
- Immagine default: `pietrospadaccino/networkinfrastructures:latest`
- Stack nel container: `/etc/quagga` (no FRR), `OpenVPN 2.4.7` (OpenSSL `1.1.1n`), Easy-RSA v3 (`/usr/share/easy-rsa`), `dh2048.pem` di esempio presente, `iptables v1.8.2`, `isc-dhcp-server`, `sshd`, `nc` (`v1.10-41.1`), `tcpdump`, `net.ipv4.ip_forward = 1`
- Cartella lab sulla VM: `/home/user/homework_26_27`

> [!warning] Regola consegna pulita
> Questo file resta **solo in Obsidian**. La cartella del lab sulla VM deve contenere esclusivamente i file canonici del corso (`lab.conf`, `.startup`, cartelle nodi, `shared/*.pcap`, `commands.txt`).

---

## Avanzamento per Fasi

- [x] **Fase 0** — Lettura traccia, tabella IP/CD e verifica ambiente VM via SSH
- [x] **Fase 1** — Topologia `lab.conf`, cartelle, IP statici e DHCP (Punti 1–2, `+1.5 pt`)
- [ ] **Fase 2** — OSPF area `0.0.0.0` su `r1`–`r8` + `blackhole` RFC1918 su `r2, r3, r5, r6` (Punto 3, `+1 pt`) *(in corso)*
- [ ] **Fase 3** — NAT/FW su `r1, r4, r8` + regole supernet e TCP `8080` su `r7` (Punti 4–7, `+2.5 pt`)
- [ ] **Fase 4** — CA/PKI, OpenVPN (`s1`, `pc1`, `pc2`, `r4`), DNAT `r8`, SNAT `tun0` su `r4`, `capture_debug.pcap` e SNAT `eth0` su `s1` (Punti 8–11, `+8 pt`)
- [ ] **Fase 5** — SSH `ubuntu@s2` (solo pubkey da `ws2`), `nc -l -s 100.0.1.1 -p 8080` su `r7`, tunnel `-NL` + `commands.txt` + `capture_1.pcap`, `ip link` down `r6-r7` + `capture_2.pcap` (Punti 12–14, `+3 pt`)
- [ ] **Fase 6** — Clean boot (`lclean` → `lstart`), audit anti-slop, verifica `.pcap` e creazione `<matricola>.zip`

---

## Tabella di Riferimento — Topologia e Indirizzamento (sincronizzata con `lab.conf`)

| Nodo | Interfaccia | CD | Subnet | IP / Maschera | Ruolo / Note |
|---|---|---|---|---|---|
| `pc1` | `eth0` | `A` | `192.168.1.0/24` | DHCP (`r1`) | gw `192.168.1.1`, OpenVPN client `vpn_client_1` |
| `pc2` | `eth0` | `A` | `192.168.1.0/24` | DHCP (`r1`) | gw `192.168.1.1`, OpenVPN client `vpn_client_2` |
| `r1` | `eth0` | `A` | `192.168.1.0/24` | `192.168.1.1/24` | DHCP server, NAT + FW LAN privata |
| `r1` | `eth1` | `B` | `174.89.150.0/23` | `174.89.150.1/23` | OSPF `0.0.0.0` (solo `eth1`) |
| `r2` | `eth0` | `B` | `174.89.150.0/23` | `174.89.151.254/23` | OSPF `0.0.0.0` + `blackhole` RFC1918 |
| `r2` | `eth1` | `C` | `100.0.0.0/31` | `100.0.0.0/31` | link `r2-r3` |
| `r2` | `eth2` | `D` | `100.0.0.4/31` | `100.0.0.4/31` | link `r2-r5` |
| `r2` | `eth3` | `E` | `100.0.0.6/31` | `100.0.0.6/31` | link `r2-r6` |
| `r3` | `eth0` | `C` | `100.0.0.0/31` | `100.0.0.1/31` | OSPF `0.0.0.0` + `blackhole` RFC1918 |
| `r3` | `eth1` | `F` | `100.0.0.2/31` | `100.0.0.2/31` | link `r3-r7` (`capture_2.pcap`) |
| `r3` | `eth2` | `G` | `100.0.0.8/31` | `100.0.0.8/31` | link `r3-r5` |
| `ws1` | `eth0` | `H` | `192.168.1.0/24` | DHCP (`r4`) | gw `192.168.1.1`, trasparente alla VPN |
| `ws2` | `eth0` | `H` | `192.168.1.0/24` | DHCP (`r4`) | gw `192.168.1.1`, SSH client → `s2` + `-NL` → `r7:8080` |
| `r4` | `eth0` | `H` | `192.168.1.0/24` | `192.168.1.1/24` | DHCP server, NAT + FW LAN privata |
| `r4` | `eth1` | `I` | `174.89.149.0/24` | `174.89.149.1/24` | OSPF `0.0.0.0` (solo `eth1`), OpenVPN client `vpn_client_3` + SNAT `tun0` |
| `r5` | `eth0` | `D` | `100.0.0.4/31` | `100.0.0.5/31` | OSPF `0.0.0.0` + `blackhole` RFC1918 (link `r2-r5`) |
| `r5` | `eth1` | `G` | `100.0.0.8/31` | `100.0.0.9/31` | link `r3-r5` |
| `r5` | `eth2` | `I` | `174.89.149.0/24` | `174.89.149.254/24` | link `r4-r5` |
| `r5` | `eth3` | `J` | `100.0.0.10/31` | `100.0.0.10/31` | link `r5-r6` |
| `r6` | `eth0` | `E` | `100.0.0.6/31` | `100.0.0.7/31` | OSPF `0.0.0.0` + `blackhole` RFC1918 (link `r2-r6`) |
| `r6` | `eth1` | `J` | `100.0.0.10/31` | `100.0.0.11/31` | link `r5-r6` |
| `r6` | `eth2` | `K` | `100.0.0.12/31` | `100.0.0.12/31` | link `r6-r7` (down live al pt. 14) |
| `r6` | `eth3` | `L` | `174.89.147.0/24` | `174.89.147.1/24` | link `r6-r8` |
| `r7` | `eth0` | `F` | `100.0.0.2/31` | `100.0.0.3/31` | OSPF `0.0.0.0` (link `r3-r7`) |
| `r7` | `eth1` | `K` | `100.0.0.12/31` | `100.0.0.13/31` | link `r6-r7` |
| `r7` | `eth2` | `M` | `100.0.1.0/24` | `100.0.1.1/24` | OSPF `0.0.0.0` (anche `100.0.1.0/24`), FW pt. 6–7, `nc -l -s 100.0.1.1 -p 8080` |
| `s2` | `eth0` | `M` | `100.0.1.0/24` | `100.0.1.2/24` | gw `100.0.1.1`, SSH `ubuntu` (solo pubkey da `ws2`), `capture_1.pcap` |
| `s3` | `eth0` | `M` | `100.0.1.0/24` | `100.0.1.3/24` | gw `100.0.1.1` |
| `s4` | `eth0` | `M` | `100.0.1.0/24` | `100.0.1.4/24` | gw `100.0.1.1` |
| `r8` | `eth0` | `L` | `174.89.147.0/24` | `174.89.147.254/24` | WAN `r6-r8`, OSPF `0.0.0.0` (solo `eth0`) |
| `r8` | `eth1` | `N` | `10.50.0.0/16` | `10.50.0.1/16` | LAN privata `s1`, NAT + FW + DNAT/eccezione UDP `1194` → `s1` |
| `s1` | `eth0` | `N` | `10.50.0.0/16` | `10.50.0.100/16` | gw `10.50.0.1`, OpenVPN server (`10.10.0.0/24`, UDP `1194`) + SNAT `eth0` (pt. 11) |

---

## Deliverable e Vincoli da Verificare prima dello Zip

- [ ] `commands.txt` nella root del lab (comando `ssh -NL` del punto 13)
- [ ] `shared/capture_debug.pcap` (punto 11, link `r8-s1` prima della fix su `s1`)
- [ ] `shared/capture_1.pcap` (punto 13, su `s2` durante netcat via SSH tunnel verso `r7:8080`)
- [ ] `shared/capture_2.pcap` (punto 14, sul link `r3-r7` dopo `ip link` down su `r6-r7` e riconvergenza OSPF)
- [ ] Nessuna generazione traffico (`nc`/`ping`), cattura `tcpdump`, avvio VPN o `ip link down` negli `.startup`
- [ ] Verifica live su `r4`: comportamento OSPF (`100.0.1.0/24`) vs `push "redirect-gateway def1"` in Fase 4

---

## Log Verifiche
- **2026-12-11 — Fase 0:** connessione SSH alla VM verificata (`kathara 3.8.0`, immagine `pietrospadaccino/networkinfrastructures:latest`, Quagga, OpenVPN `2.4.7`, Easy-RSA v3, `ip_forward=1`).
- **2026-12-11 — Fase 1 (Punti 1–2):** completati `lab.conf` (16 nodi, 14 CD `A`–`N`), `shared.startup`, `interfaces` per tutti i nodi e DHCP su `r1`/`r4` (`INTERFACESv4="eth0"`). Verificato live con `kathara lstart --noterminals`: tutti gli IP statici corretti, lease DHCP + default gateway `192.168.1.1` ricevuti su `pc1` (`.51`), `pc2` (`.50`), `ws1` (`.50`), `ws2` (`.51`), default gateway presenti su `s1`–`s4`, 18/18 ping diretti OK su tutti i 14 collision domain.
