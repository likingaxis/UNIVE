# Brief di Audit Esterno — Katharà Homework 2026/27 (`2149056`)

Questo file è il punto di ingresso per eseguire un **audit indipendente, critico e pulito** sull'homework Katharà di Network Infrastructures (A.A. 2026/27, prof. Pietro Spadaccino, matricola **`2149056`**).

---

## 1. Obiettivi Espliciti dello Studente

1. **Massimo punteggio (16/16):** verificare il rispetto letterale di tutti i **14 punti** della traccia aggiornata **`v1`** e delle istruzioni di consegna (`2149056.zip`), senza errori logici, regressioni al clean boot o edge case scoperti.
2. **Zero tracce "AI slop" / "AI-generated":** ogni file dentro `/home/user/homework_26_27` deve apparire **100% autentico, minimale, scritto da uno studente del corso** e coerente con i laboratori reali del prof. In particolare, controllare e segnalare qualsiasi elemento sospetto o difforme dalla didattica:
   - **Configurazioni (`lab.conf`, `interfaces`, `dhcpd.conf`, `quagga/*`, `server.conf`, `client.conf`, `sshd_config`):** nessuna direttiva fuori programma, legacy deprecata o superflua rispetto ai template reali del corso.
   - **Script `.startup`:** solo comandi sequenziali puliti. Zero bash difensivo (`set -euo pipefail`, `|| true`, `[ -c ... ]`, `id ... >/dev/null`, `chpasswd`, cicli/funzioni), zero commenti verbosi o "didattici".
   - **Comandi SSH e `commands.txt`:** sintassi semplice e naturale del corso (es. `ssh -N -L ...`). Zero flag esotici da script automatico (`-o StrictHostKeyChecking=no`, `-o UserKnownHostsFile=/dev/null`, `-o IdentitiesOnly=yes`, `-o ExitOnForwardFailure=yes`, `-o ServerAliveInterval=...`, ecc.).
   - **Catture `.pcap` (`shared/*.pcap`):** pacchetti puliti, interfaccia corretta, niente traffico spurio, niente payload artificiali o "robotici" (es. `capture_1.pcap` contiene un semplice messaggio naturale tipo `"ciao come va"`).
   - **Pulizia directory e zip:** nessun file estraneo (`.md`, appunti, script di test, file vuoti, `.DS_Store`), fine riga **LF** ovunque, nessuna `ca.key` nei container o in `shared/`.

---

## 2. File di Riferimento in questa Cartella

Leggere in quest'ordine prima di giudicare scelte o sintassi:

1. **Traccia ufficiale aggiornata (`v1`):** [homework_26_27_v1.pdf](assets/homeworks/homework_26_27_v1.pdf) *(copia identica di `C:\Users\Luca\Desktop\QUICKSHARE\homework_26_27_v1.pdf` — attenzione al fix `v1` al Punto 3: `r4` **non** usa OSPF ma una static default route via `r5` per evitare conflitto con OpenVPN al Punto 11)*.
2. **Regole operative, whitelist/blacklist e anti-slop:** [KATHARA_HW_CONTEXT.md](KATHARA_HW_CONTEXT.md).
3. **Template reali estratti da `labs.zip` del docente:** [LABS_REFERENCE_TEMPLATES.md](assets/LABS_REFERENCE_TEMPLATES.md).
4. **Stato corrente e tabella IP/CD:** [HW_26_27_PROGRESS.md](../HW_26_27_PROGRESS.md).

---

## 3. Accesso SSH alla VM VirtualBox e Note Operative

- **Comando SSH (Windows → VirtualBox VM, chiave `id_ed25519` già autorizzata):**
  ```bash
  ssh -p 3022 -o BatchMode=yes user@127.0.0.1
  ```
  *(Se richiesto interattivamente: utente `user`, password `user`.)*
- **Cartella del lab sulla VM:** `/home/user/homework_26_27`
- **Ambiente verificato sulla VM:** `kathara 3.8.0`, immagine `pietrospadaccino/networkinfrastructures:latest`, Quagga (`/etc/quagga`), OpenVPN `2.4.7`, Easy-RSA v3, `iptables 1.8.2`, `isc-dhcp-server`, `sshd`, `nc`, `tcpdump`.

### Quirk della VM da conoscere
- Il flag corretto di Katharà 3.8.0 è `kathara lstart --noterminals` (**senza** trattino tra `no` e `terminals`).
- `kathara exec <nodo> ping -c 1 ...` fallisce su questa VM perché il wrapper Nuitka intercetta `-c`. Per lanciare comandi non interattivi nei container via SSH, usare:
  ```bash
  docker exec $(docker ps -qf "name=_<nodo>_") <comando>
  ```
- Quando si invia uno script in pipe da Windows PowerShell via SSH, rimuovere sempre i CRLF: `... | ssh -p 3022 -o BatchMode=yes user@127.0.0.1 "tr -d '\r' | bash -s"`.
- In Quagga su interfacce broadcast la convergenza completa OSPF dopo `kathara lstart --noterminals` richiede **~50–55 secondi** (Wait Time = 40s).

### Regole di Sicurezza durante l'Audit
- **Partire in sola lettura (read-only):** ispezionare tutti i file, le regole live e i `.pcap` e presentare a Luca un report chiaro prima di modificare qualsiasi file sulla VM.
- **NON sovrascrivere** i 3 `.pcap` in `/home/user/homework_26_27/shared/` (`capture_debug.pcap`, `capture_1.pcap`, `capture_2.pcap`) a meno che Luca non approvi esplicitamente di rigenerarne uno.
- **MAI** scrivere file `.md`, log, script temporanei o backup dentro `/home/user/homework_26_27/`. Tutto ciò che è documentazione resta in Obsidian.

---

## 4. Cosa Verificare nell'Audit

1. **Conformità punto per punto (Punti 1–14 di `homework_26_27_v1.pdf`):**
   - Topologia, collision domain (`A`–`N`), IP statici, subnetting `/23`, `/24`, `/31`, `/16`, DHCP `.50–.100` (`r1`, `r4`).
   - OSPF area `0.0.0.0` (`r1, r2, r3, r5, r6, r7, r8`), `r4` static default via `r5` (`v1`), `blackhole` RFC1918 (`r2, r3, r5, r6`), nessun leak delle LAN private.
   - NAT/Firewall su `r1`, `r4`, `r8` (attenzione: su `r8` `eth0`=WAN, `eth1`=LAN), regola supernet unica `174.89.148.0/22` su `r7` (Punto 6), regola TCP `8080` su `r7` (Punto 7 — recentemente passata allo stile 2 righe `ACCEPT` + `DROP`, **da verificare con un clean boot completo**).
   - PKI Easy-RSA (`CN=2149056`, passphrase `ca.key` = `2149056`), OpenVPN (`s1`, `pc1`, `pc2`, `r4`, non avviata a startup), DNAT + `FORWARD` UDP `1194` su `r8`, SNAT `-o tun0` su `r4`, SNAT `-s 10.10.0.0/24 -o eth0` su `s1`.
   - SSH su `s2` (`ubuntu`, `PasswordAuthentication no`, solo pubkey da `ws2`), `commands.txt`, forwarding `-N -L 8080:100.0.1.1:8080` verso `r7:8080`.
2. **Controllo Anti-Slop e Stile del Docente:**
   - Confrontare ogni file con [LABS_REFERENCE_TEMPLATES.md](assets/LABS_REFERENCE_TEMPLATES.md) segnalando qualsiasi riga, flag, commento o scelta che sembri innaturale o "AI-generated".
   - Ispezionare i 3 `.pcap` con `tcpdump -nn -r` (e payload `-A` su `capture_1.pcap`) per verificare che dimostrino esattamente quanto richiesto ai punti 11, 13 e 14 senza rumore o stringhe artificiali.
3. **Punti aperti da confermare prima dello zip `2149056.zip`:**
   - Inclusione e permessi della cartella `ca/` (`ca.crt`, `ca.key` cifrata) nella root del lab (fuori dai container e fuori da `shared/`).
   - Scelta `INTERFACESv4="eth0"` in `r1`/`r4` (`/etc/default/isc-dhcp-server`) e stile `lab.conf` senza virgolette (`pc1[0]=A`).
   - Verifica fine riga LF, permessi file/chiavi, assenza file residui e struttura pulita dell'archivio `2149056.zip`.

---

## 5. Formato Atteso del Report di Audit

Organizza il responso in modo sintetico e azionabile:
1. **Bloccanti / Errori di punteggio** (se presenti — priorità massima).
2. **Segnali AI-slop / Difformità dallo stile del prof** (file, riga, perché stona, proposta minimale).
3. **Dettagli minori / Scelte opinabili** (es. `ca/`, `r7.startup`, `.pcap`) con raccomandazione chiara.
4. **Verdetto pronto/non pronto per clean boot finale e `2149056.zip`**.
