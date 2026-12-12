# Katharà Homework 2026/27 — Diario Operativo e Stato Completo

**Traccia attiva:** `C:\Users\Luca\Desktop\QUICKSHARE\homework_26_27_v1.pdf` (16 punti, consegna `2149056.zip` via Google Form; v1 del 2026-12-12: `r4` usa static default via `r5` invece di OSPF)  
**Matricola:** `2149056`  
**Ambiente VM verificato:**
- SSH: `ssh -p 3022 user@127.0.0.1` (`kathara`, chiave `id_ed25519` autorizzata)
- Cartella lab sulla VM: `/home/user/homework_26_27`
- Katharà: `3.8.0`, immagine default `pietrospadaccino/networkinfrastructures:latest`
- Stack nel container: `/etc/quagga`, `OpenVPN 2.4.7` (OpenSSL `1.1.1n`), Easy-RSA v3 (`/usr/share/easy-rsa`), `dh2048.pem` di esempio presente, `iptables v1.8.2`, `isc-dhcp-server`, `sshd`, `nc` (`v1.10-41.1`), `tcpdump`, `net.ipv4.ip_forward = 1`

> [!warning] Regola consegna pulita
> Questo file resta **solo in Obsidian**. La cartella `/home/user/homework_26_27` contiene esclusivamente i file canonici del lab.

---

## Avanzamento per Fasi

- [x] **Fase 0** — Lettura traccia (`v0` + aggiornamento `v1`), tabella IP/CD e verifica ambiente VM via SSH
- [x] **Fase 1** — Topologia `lab.conf`, cartelle, IP statici e DHCP (Punti 1–2, `+1.5 pt`)
- [x] **Fase 2** — OSPF area `0.0.0.0` su `r1, r2, r3, r5, r6, r7, r8` + static default su `r4` via `r5` (`v1`) + `blackhole` RFC1918 su `r2, r3, r5, r6` (Punto 3, `+1 pt`)
- [x] **Fase 3** — NAT/FW su `r1, r4, r8` + regole supernet e TCP `8080` su `r7` (Punti 4–7, `+2.5 pt`)
- [x] **Fase 4** — CA/PKI (`CN=2149056`, passphrase `2149056`), OpenVPN (`s1`, `pc1`, `pc2`, `r4`), DNAT/eccezione `r8`, SNAT `tun0` su `r4`, `capture_debug.pcap` e SNAT `eth0` su `s1` (Punti 8–11, `+8 pt`)
- [x] **Fase 5** — SSH `ubuntu@s2` (solo pubkey da `ws2`), `nc -l -s 100.0.1.1 -p 8080` su `r7`, tunnel `-N -L` + `commands.txt` + `capture_1.pcap`, `ip link` down `r6-r7` + `capture_2.pcap` (Punti 12–14, `+3 pt`)
- [x] **Fase 6** — Doppio audit indipendente (post-`/compact` + GPT 6.3 Astra: 0 bloccanti, 0 AI-slop), pulizia permessi (`ca/` `700`, `.crt` `644`), clean boot finale post-edit `r7.startup` verificato 100%, `kathara lclean` e consegna `2149056.zip` pronta (VM `/home/user/2149056.zip` + Windows `C:\Users\Luca\Desktop\2149056.zip`)

---

## Tabella di Riferimento — Topologia e Indirizzamento (sincronizzata con `lab.conf`)

| Nodo | Interfaccia | CD | Subnet | IP / Maschera | Ruolo / Note |
|---|---|---|---|---|---|
| `pc1` | `eth0` | `A` | `192.168.1.0/24` | DHCP (`r1`, `.50–.100`) | gw `192.168.1.1`, OpenVPN client `vpn_client_1` |
| `pc2` | `eth0` | `A` | `192.168.1.0/24` | DHCP (`r1`, `.50–.100`) | gw `192.168.1.1`, OpenVPN client `vpn_client_2` |
| `r1` | `eth0` | `A` | `192.168.1.0/24` | `192.168.1.1/24` | DHCP server (`INTERFACESv4="eth0"`), NAT + FW LAN privata |
| `r1` | `eth1` | `B` | `174.89.150.0/23` | `174.89.150.1/23` | OSPF `0.0.0.0` (solo `eth1`) |
| `r2` | `eth0` | `B` | `174.89.150.0/23` | `174.89.151.254/23` | OSPF `0.0.0.0` + 3 `blackhole` RFC1918 |
| `r2` | `eth1` | `C` | `100.0.0.0/31` | `100.0.0.0/31` | link `r2-r3` |
| `r2` | `eth2` | `D` | `100.0.0.4/31` | `100.0.0.4/31` | link `r2-r5` |
| `r2` | `eth3` | `E` | `100.0.0.6/31` | `100.0.0.6/31` | link `r2-r6` |
| `r3` | `eth0` | `C` | `100.0.0.0/31` | `100.0.0.1/31` | OSPF `0.0.0.0` + 3 `blackhole` RFC1918 |
| `r3` | `eth1` | `F` | `100.0.0.2/31` | `100.0.0.2/31` | link `r3-r7` (`capture_2.pcap`) |
| `r3` | `eth2` | `G` | `100.0.0.8/31` | `100.0.0.8/31` | link `r3-r5` |
| `ws1` | `eth0` | `H` | `192.168.1.0/24` | DHCP (`r4`, `.50–.100`) | gw `192.168.1.1`, trasparente alla VPN |
| `ws2` | `eth0` | `H` | `192.168.1.0/24` | DHCP (`r4`, `.50–.100`) | gw `192.168.1.1`, SSH client (`id_rsa`) → `s2` + `-N -L` → `r7:8080` |
| `r4` | `eth0` | `H` | `192.168.1.0/24` | `192.168.1.1/24` | DHCP server (`INTERFACESv4="eth0"`), NAT + FW LAN privata |
| `r4` | `eth1` | `I` | `174.89.149.0/24` | `174.89.149.1/24` | Static default via `r5` (`174.89.149.254`), OpenVPN client `vpn_client_3` + SNAT `-o tun0` |
| `r5` | `eth0` | `D` | `100.0.0.4/31` | `100.0.0.5/31` | OSPF `0.0.0.0` + 3 `blackhole` RFC1918 (link `r2-r5`) |
| `r5` | `eth1` | `G` | `100.0.0.8/31` | `100.0.0.9/31` | link `r3-r5` |
| `r5` | `eth2` | `I` | `174.89.149.0/24` | `174.89.149.254/24` | link `r4-r5` (annunciata in OSPF come stub) |
| `r5` | `eth3` | `J` | `100.0.0.10/31` | `100.0.0.10/31` | link `r5-r6` |
| `r6` | `eth0` | `E` | `100.0.0.6/31` | `100.0.0.7/31` | OSPF `0.0.0.0` + 3 `blackhole` RFC1918 (link `r2-r6`) |
| `r6` | `eth1` | `J` | `100.0.0.10/31` | `100.0.0.11/31` | link `r5-r6` |
| `r6` | `eth2` | `K` | `100.0.0.12/31` | `100.0.0.12/31` | link `r6-r7` (down live al pt. 14, poi ripristinato) |
| `r6` | `eth3` | `L` | `174.89.147.0/24` | `174.89.147.1/24` | link `r6-r8` |
| `r7` | `eth0` | `F` | `100.0.0.2/31` | `100.0.0.3/31` | OSPF `0.0.0.0` (link `r3-r7`) |
| `r7` | `eth1` | `K` | `100.0.0.12/31` | `100.0.0.13/31` | link `r6-r7` |
| `r7` | `eth2` | `M` | `100.0.1.0/24` | `100.0.1.1/24` | OSPF `0.0.0.0` (annunciata!), FW pt. 6–7, `nc -l -s 100.0.1.1 -p 8080` |
| `s2` | `eth0` | `M` | `100.0.1.0/24` | `100.0.1.2/24` | gw `100.0.1.1`, SSH `ubuntu` (`PasswordAuthentication no`, `id_rsa.pub` di `ws2`), `capture_1.pcap` |
| `s3` | `eth0` | `M` | `100.0.1.0/24` | `100.0.1.3/24` | gw `100.0.1.1` |
| `s4` | `eth0` | `M` | `100.0.1.0/24` | `100.0.1.4/24` | gw `100.0.1.1` |
| `r8` | `eth0` | `L` | `174.89.147.0/24` | `174.89.147.254/24` | WAN `r6-r8`, OSPF `0.0.0.0` (solo `eth0`) |
| `r8` | `eth1` | `N` | `10.50.0.0/16` | `10.50.0.1/16` | LAN privata `s1`, NAT + FW + DNAT/eccezione UDP `1194` → `10.50.0.100:1194` |
| `s1` | `eth0` | `N` | `10.50.0.0/16` | `10.50.0.100/16` | gw `10.50.0.1`, OpenVPN server (`10.10.0.0/24`, UDP `1194`) + SNAT `-s 10.10.0.0/24 -o eth0` |

---

## Inventario File nel Lab (`/home/user/homework_26_27`)

- **Root:** `lab.conf`, `shared.startup`, `commands.txt`, `{r1..r8,s1,s2,pc1,pc2,ws2}.startup`, `shared/`, `ca/` *(da confermare se includere nello zip)*
- **`shared/`:**
  - `capture_debug.pcap` (`1.7 KB`, `12 pkt` — link `r8-s1` prima della fix su `s1`: `10.10.0.3`/`10.10.0.2 → 100.0.1.2` ICMP echo request senza reply)
  - `capture_1.pcap` (`50 pkt` — su `s2 eth0`: SSH `174.89.147.254 ↔ 100.0.1.2:22` + inoltrato `100.0.1.2 ↔ 100.0.1.1:8080` con payload `"ciao come va"`)
  - `capture_2.pcap` (`4.4 KB`, `42 pkt` — su `r3 eth1`, link `r3-r7` dopo `ip link` down `r6-r7` e riconvergenza OSPF in 1s: OSPF + ICMP `ws2 ↔ s2` + SSH)
- **`commands.txt`:** `ssh -N -L 8080:100.0.1.1:8080 ubuntu@100.0.1.2`
- **PKI/OpenVPN:** `s1/root/{ca.crt,vpn_server.crt,vpn_server.key,server.conf}`, `pc1/root/{ca.crt,vpn_client_1.{crt,key},client.conf}`, `pc2/root/{ca.crt,vpn_client_2.{crt,key},client.conf}`, `r4/root/{ca.crt,vpn_client_3.{crt,key},client.conf}`. **Zero `ca.key` in alcun container o in `shared/`.**
- **SSH:** `s2/etc/ssh/sshd_config` (`PasswordAuthentication no`), `s2/root/id_rsa.pub`, `ws2/root/.ssh/{id_rsa,id_rsa.pub}`.

---

## Punti da Valutare nell'Audit Finale (Stile Prof / Anti-Slop)

1. **Pulito durante Audit 1:** rimossi 13 file vuoti residui nella root (`100.0.0.1`, ecc.) creati per errore da un vecchio test di Fase 1. Fine riga verificati: `ALL_LF_CLEAN`.
2. **`ca/` nella root del lab:** contiene `ca.crt` e `ca.key` (cifrata con `2149056`). In `LECTURE 5.md` il prof sposta `pki/` sull'host tramite `/shared` e poi distribuisce solo i certificati ai nodi; tenere `ca/` nella root (fuori da tutti i container e fuori da `shared/`) lascia `shared/` solo con i 3 `.pcap`, non espone `ca.key` ai container e permette comunque al prof di verificare la passphrase = `2149056` del Punto 8.
3. **`r7.startup` Punto 7 (aggiornato):** passato allo stile a 2 righe di `Lab VI/lab_iptables` (come aveva impostato Luca): `ACCEPT` da `100.0.1.0/24` su `TCP:8080`, poi `DROP` su `TCP:8080`.
4. **`r1/etc/default/isc-dhcp-server` e `r4/etc/default/isc-dhcp-server` (`INTERFACESv4="eth0"`):** confermato da Luca (fatto in aula).
5. **`lab.conf` virgolette:** attualmente `pc1[0]=A` (senza virgolette, identico a `lab_exe` del prof). Verificare se va benissimo così.
6. **Clean boot finale post-edit `r7.startup` (2026-12-12) verificato 100%:**
   - DHCP + statici: 8/8 OK (`pc1 .51`, `pc2 .50`, `ws1 .51`, `ws2 .50`, `s1–s4` + gateway)
   - OSPF + `r4` statico: 168/168 ping router-to-router OK (dopo ~55s di convergenza OSPF)
   - `blackhole` RFC1918 su `r2, r3, r5, r6`: 3/3 su ciascuno
   - Pre-VPN NAT & FW: 7/7 OK (`pc1/ws1 → r8` PASS, `s1 → s2` PASS, `pc1/ws1 → s2` DROP, `r2/r6 → LAN` DROP)
   - `r7.startup` Punto 7 (2 righe `ACCEPT` + `DROP` su `INPUT TCP:8080`): `r6 → r7:8080` DROP, `s1 → r7:8080` DROP, `s2 → r7:8080` PASS (`PT7_RX=ok_from_s2`; contatori `5 ACCEPT`, `4 DROP`)
   - OpenVPN + `ws1/ws2`: 20/20 ping verso `s1, s2, s3, s4` OK + `client-to-client` (`pc1 → pc2`) OK
   - SSH pubkey `ws2 → ubuntu@100.0.1.2`: OK (`RC=0`), senza pubkey rifiutato (`RC=255`)
   - Tunnel `ssh -N -L 8080:100.0.1.1:8080` + `nc`: payload ricevuto su `r7` (`tunnel_ok`)
   - Integrità 3 `.pcap` invariata (SHA-256 verificato prima e dopo): `capture_debug.pcap` (12 pkt), `capture_1.pcap` (50 pkt, payload `"ciao come va"`), `capture_2.pcap` (42 pkt)
   - Archivio `2149056.zip`: `82` file (`64 KB`, `UNZIP_TEST=OK`, SHA-256 `f17337a637a049856362b6ae94ccc1b291744bedbefabf4b4cc63049f78bb2ee`), copiato su `C:\Users\Luca\Desktop\2149056.zip`
