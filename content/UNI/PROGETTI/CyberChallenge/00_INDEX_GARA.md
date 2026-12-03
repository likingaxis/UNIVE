---
tags:
  - cyberchallenge
  - ctf
  - index
  - moc
---

# 🚩 CyberChallenge – Indice Rapido da Gara

> [!tip] Come usare questa cartella durante la gara
> Non perdere tempo a sfogliare file uno per uno: guarda **che artefatto o indizio hai davanti** nella tabella qui sotto e apri subito l'unica scheda corrispondente. Tutte le note sono pensate per lettura verticale veloce: *quando aprirla → triage in 30 secondi → comandi e contesto*.

> [!warning] Checklist Pre-Gara (prima delle 10:00)
> Controlla [[INFO LOGISTICHE PER LA GARA]]: **OBS attivo sull'host** (schermo intero + orologio visibile), **Wi-Fi + VPN WireGuard** verificati, nessuna estensione AI attiva, e script pronto per l'**hash SHA256 entro le 15:10**.

---

## ⚡ Mappa Istantanea: "Cosa vedi? → Cosa apri"

| Artefatto / Indizio nella Challenge                               | Apri subito questa scheda             | Cosa trovi dentro                                                                                               |
| :---------------------------------------------------------------- | :------------------------------------ | :-------------------------------------------------------------------------------------------------------------- |
| **Logistica, Wi-Fi, VPN, Credenziali, OBS, SHA256**               | [[INFO LOGISTICHE PER LA GARA]]       | Team 55, password Wi-Fi/CTF/Chat, check VPN, comandi hash video                                                 |
| **Archivio con `docker-compose.yml`**                             | [[START A NEW CHALLENGE WITH DOCKER]] | `docker compose up` / `--build`, `ps`, `logs -f`, `down -v`, regola registry                                    |
| **Comandi generici al volo / `curl` / Encoding / `venv`**         | [[99_COMANDI_RAPIDI_CLI]]             | `curl`, `tshark`, `sqlite3`, `jq`, Base64/Hex, `venv`, template Python                                          |
| **File `.pcap` / `.pcapng` / Catture rete, USB o 2FA**            | [[PCAP_e_Wireshark]]                  | Wireshark, TLS `SSLKEYLOGFILE`, `tshark`, DNS/ICMP/USB Tastiera & Mouse, `pyotp`, `tcpdump`, `scapy`            |
| **File `.php` / Upload / `?page=` / `==` / `extract` / `intval`** | [[WEB_PHP_Upload_LFI_e_TypeJuggling]] | Type Juggling (`0e...`, array/JSON), `preg_match`/`intval`, Upload, LFI, PHP wrappers                           |
| **Web app, Cookie/JWT, `{{ }}`, GraphQL, XXE, Bot, Race**         | [[WEB_Auth_JWT_SSTI_e_OWASP]]         | Discovery, Cookie/JWT, SSTI, XSS/SSRF/IDOR, HPP, Race (`ThreadPoolExecutor`), GraphQL, XXE, Prototype Pollution |
| **Login form / Errori SQL / `ORDER BY` / File `.db` `.sqlite`**   | [[WEB_SQLi_e_Database]]               | `sqlite3` read-only, UNION/`group_concat`, Sorting Oracle, Blind Python, `sqlmap`, bypass filtri                |
| **IP, Porte TCP/UDP, DNS, HTTPS SNI, Tunnel & Proxy**             | [[NET_Recon_DNS_e_PortForwarding]]    | `nmap` TCP/UDP, `ss`, `curl --resolve`, `dig` (`TXT`/`AXFR`), `nc`, SSH `-L`/`-R`/`-D`, `socat`                 |
| **Immagini, Audio, PDF, Memory Dump, Disk/DVD, `.git/`**          | [[FORENSICS_File_Disk_Stego_e_Git]]   | Magic bytes, `exiftool`, `binwalk`, stego, PDF (`pdftotext`/`qpdf`), `Volatility 3`, SleuthKit/`lsdvd`, `git`   |
| **Hash, `.zip`/`.7z` protetti, Wordlist, Regole**                 | [[CRACKING_Hash_Archivi_e_Wordlist]]  | `hashid`, `/etc/shadow`, `john`, `hashcat`, archivi protetti, regole `.conf`, wordlist, `hydra`                 |
| **Shell su macchina Linux / Permessi / Servizi locali**           | [[LINUX_Enumeration_e_Privesc]]       | Enumeration sistematica, SUID, capabilities, cron/`pspy64`, SSH, permessi                                       |
| **Testi cifrati, Encoding, XOR, RSA, AES, Random**                | [[CRYPTO_RSA_AES_e_XOR]]              | Riconoscimento rapido, XOR, RSA (incl. `n`+`phi`), AES ECB/CBC/CTR, PRNG                                        |
| **Binario ELF / `.exe` / `.pyc` / `.jar` / `.NET`**               | [[BIN_Reverse_e_Pwn]]                 | Triage, Ghidra, GDB/`pwndbg`, `z3-solver`, `pwntools`, Format String, Ret2Libc, Integer Overflow                |
| **Python `eval()` / PyJail / Chatbot / Agente LLM**               | [[PYTHON_PyJail_e_AI_Security]]       | Modello a oggetti Python (`__mro__`, `ast`), Playbook CTF LLM/Prompt/Tool Calling, audit RAG                    |
| **Domini, Profili, Foto da geolocalizzare o datare**              | [[OSINT_Metodologia]]                 | Wayback Machine, `crt.sh`, `dig`, Reverse Image Search, Overpass Turbo                                          |

---

## 🧭 Triage in 60 Secondi (Primo Sguardo)

### 🌐 Se è una challenge Web
1. **Hai il codice sorgente?** Cerca subito: **routing**, **autenticazione/cookie/JWT**, **query DB**, **gestione file/upload**, **rendering template** e **`eval`/subprocess**.
2. **Non hai il sorgente?** Controlla `curl -I`, `/robots.txt`, `/sitemap.xml`, `/.git/`, commenti HTML (`Ctrl+U`), file JS e cookie in DevTools (`F12`).
3. Identifica lo stack (PHP → [[WEB_PHP_Upload_LFI_e_TypeJuggling]]; Flask/Node/API → [[WEB_Auth_JWT_SSTI_e_OWASP]]; DB/query → [[WEB_SQLi_e_Database]]).

### 📡 Se hai un `.pcap` / `.pcapng`
1. Guarda subito se nella cartella ci sono file `.log` / `.keys` (`SSLKEYLOGFILE`) per decifrare eventuale traffico TLS.
2. Lancia `tshark -r file.pcapng -q -z io,phs` (o *Statistics → Protocol Hierarchy* in Wireshark) per vedere cosa c'è dentro in 3 secondi.
3. Estrai subito eventuali file trasferiti (*File → Export Objects → HTTP*) e ispeziona i flussi principali (*Follow → TCP/HTTP Stream*).
4. Se vedi solo DNS, ICMP o USB, salta dritto alla sezione dedicata in [[PCAP_e_Wireshark]].

### 💾 Se hai un File strano, Immagine, Disco o `.git/`
1. **Non fidarti mai dell'estensione:** esegui `file`, `xxd -l 64`, `exiftool -a -u -g1` e `strings -n 6 | grep -iE "flag|ccit|pass"`.
2. Se sospetti file annidati o accodati dopo `EOF`: `binwalk` (poi `binwalk -e -C ./extracted`).
3. Se è un'immagine disco: lavora sempre in sola lettura (`mmls` → `fls` → `icat`) seguendo [[FORENSICS_File_Disk_Stego_e_Git]].

### ⚙️ Se hai un Binario o uno Script cifrato
1. **Binario:** `file`, `checksec`, `strings`, `nm`, `ltrace` → poi apri in Ghidra partendo da *Defined Strings* ([[BIN_Reverse_e_Pwn]]).
2. **Crypto / Testo strano:** identifica subito se è encoding (Base64/Hex/Base32), XOR, parametri RSA (`n, e, c`) o cifrario a blocchi ([[CRYPTO_RSA_AES_e_XOR]]).

---

## 🗂️ Struttura della Cartella

- **`01_WEB/`** — PHP & File Handling, Auth/JWT/SSTI/OWASP, SQLi & Database
- **`02_NETWORK_e_RECON/`** — PCAP/Wireshark/`tshark`/`scapy`, Network Recon/DNS/SSH
- **`03_FORENSICS_e_SYSTEM/`** — File/Stego/Disk/Git, Hash & Archivi, Linux Enumeration
- **`04_CRYPTO_BIN_AI_OSINT/`** — Crypto, Binary/Reverse, Python Internals & AI, OSINT
- **`_Archivio_Originali/`** — Backup integrale delle note originali e del vecchio `FILE UTILE PER LE ESERCITAZIONI.md`

---

## 📝 Template Rapido Writeup (durante/dopo la gara)

```markdown
### [Titolo Challenge] – *(Categoria · Punteggio)*
- **Traccia / Contesto:** ...
- **Artefatti / Triage iniziale:** ...
- **Analisi & Causa radice:** ...
- **Procedura / Script risolutivo:** ...
- **Flag & Takeaway:** `...` — cosa ricordare per la prossima volta.
```
