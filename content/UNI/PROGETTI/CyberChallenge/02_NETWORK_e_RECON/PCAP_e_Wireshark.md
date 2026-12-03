---
tags:
  - network-forensics
  - pcap
  - wireshark
  - tshark
  - scapy
  - tls
  - dns
  - usb-hid
---

# 📡 PCAP, Wireshark, `tshark` & Analisi Traffico (`scapy`)

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Hai davanti un file **`.pcap` o `.pcapng`** (traffico HTTP, HTTPS/TLS, DNS, ICMP, USB tastiera/mouse, oppure migliaia di pacchetti da analizzare con Python). Qui trovi **triage immediato, comandi pronti e contesto** per non perderti mai.

**Mappa rapida:** [[#1. Decision Matrix: "Cosa vedi nel PCAP? → Cosa fai"]] · [[#2. Triage Immediato in Wireshark (GUI)]] · [[#3. `tshark` da Terminale (Veloce & Scriptabile)]] · [[#4. Traffico Anomalo: DNS, ICMP & USB HID (Tastiera & Mouse)]] · [[#5. Analisi Programmatica in Python (`scapy` & `tshark`)]] · [[#6. Errori Comuni & Extra Rapidi (2FA, `tcpdump`)]]

---

## 1. Decision Matrix: "Cosa vedi nel PCAP? → Cosa fai"

| Quello che noti nel PCAP | Prima mossa concreta |
| :--- | :--- |
| **Traffico TLS/HTTPS cifrato** (`Client Hello` / `Application Data`) | Cerca nella cartella file `.log` / `.keys` / `sslkeylog.txt` e caricalo in Wireshark (*Preferences → TLS*) o `tshark -o tls.keylog_file:...` |
| **Trasferimenti HTTP / FTP / SMB** (file, immagini, ZIP) | *File → Export Objects → HTTP/SMB* oppure `tshark --export-objects http,./out/` e `ftp-data,./out/` |
| **Conversazioni testuali, login, API, FTP, SMTP, WebSocket** | Tasto destro → **Follow → TCP/HTTP Stream** oppure loop `tshark` su tutti gli stream (Sezione 3) |
| **Tantissime query DNS lunghe o strane** | Estrai `dns.qry.name`, ordina per lunghezza, cerca sottodomini in Hex/Base32/Base64 (Sezione 4A) |
| **Tanti pacchetti ICMP (`ping`)** | Controlla se `data.data` cambia tra pacchetti invece di essere padding fisso (Sezione 4B) |
| **Pacchetti USB (`URB_INTERRUPT in`) — Tastiera o Mouse** | Controlla `bInterfaceProtocol` (`0x01` tastiera 8B, `0x02` mouse 4B), estrai `usbhid.data`/`usb.capdata` e usa gli script in Sezione 4C |
| **Migliaia di pacchetti o protocollo custom** | Pre-filtra con `tshark -Y "..." -w subset.pcap`, poi analizza con `tshark -T fields` o `scapy` (`PcapReader`) |
| **Binario difficile da reversare che fa traffico di rete** | Cattura direttamente mentre lo esegui: `sudo tcpdump -i any -w out.pcap` |

---

## 2. Triage Immediato in Wireshark (GUI)

1. **Controlla subito file ausiliari nella cartella** (`sslkeylog.txt`, `keylog.log`, `.keys`):
   - *Edit → Preferences → Protocols → TLS → (Pre)-Master-Secret log filename*.
   - *Perché:* con TLS 1.2 ECDHE e TLS 1.3 (*Perfect Forward Secrecy*) la sola chiave privata del server non basta, ma il file `SSLKEYLOGFILE` decifra tutto automaticamente (incluso HTTP/2 e WebSocket).
2. **Panoramica in 5 secondi:**
   - *Statistics → Protocol Hierarchy* (quali protocolli ci sono?)
   - *Statistics → Conversations* (quali host scambiano più dati?)
   - Da terminale: `capinfos capture.pcapng` per numero pacchetti, durata e tipo di link-layer.
3. **Esporta file trasferiti al volo:**
   - *File → Export Objects → HTTP / SMB / TFTP / IMF* (Wireshark riassembla i segmenti TCP e decomprime `gzip`/`deflate` in automatico).
4. **Leggi conversazioni complete:**
   - Tasto destro su un pacchetto → **Follow → TCP Stream** (o **HTTP Stream** / **UDP Stream**). Client in rosso, server in blu.
5. **Ricerca stringhe (`Ctrl+F`):**
   - Imposta *String* + *Packet bytes* (o *Packet details*) e cerca `CCIT`, `flag`, `password`, `Authorization`.

### Display Filter Wireshark Più Utili
```text
# Richieste HTTP / HTTP2 e contenuti specifici
http.request.method == "POST"
http.request.uri contains "/api/"
http2.headers.path contains "/login"

# Isolare un singolo stream TCP
tcp.stream eq 0

# Cercare stringhe (case-sensitive) o regex PCRE (case-insensitive)
frame contains "flag"
http.request.uri matches "(?i)admin|login"

# Rimuovere rumore di fondo (ARP, mDNS, SSDP, NetBIOS)
!(arp || mdns || ssdp || nbns)
```

> [!tip] Come scoprire il nome esatto di un campo per `tshark` o i filtri
> In Wireshark clicca su qualsiasi campo nel pannello *Packet Details* e leggi il suo identificatore nella barra di stato in basso a sinistra (es. `dns.qry.name`, `tcp.len`, `http.cookie`).

---

## 3. `tshark` da Terminale (Veloce & Scriptabile)

```bash
# 1. Statistiche generali dei protocolli (Protocol Hierarchy)
tshark -r capture.pcapng -q -z io,phs

# 2. Conversazioni TCP ordinate per traffico
tshark -r capture.pcapng -q -z conv,tcp

# 3. Decifratura TLS con SSLKEYLOGFILE + filtro HTTP/HTTP2
tshark -r capture.pcapng -o tls.keylog_file:sslkeylog.txt -Y "http || http2"

# 4. Ricostruzione di uno specifico stream TCP in ASCII (es. stream #0)
tshark -r capture.pcapng -q -z follow,tcp,ascii,0

# 5. Esportazione automatica di tutti gli oggetti trasferiti (HTTP, FTP-DATA, SMB)
tshark -r capture.pcapng --export-objects http,./exported_http/
tshark -r capture.pcapng --export-objects ftp-data,./exported_ftp/

# 6. Estrazione campi specifici in CSV (pronto per Python/pandas)
tshark -r capture.pcapng -Y "tcp && tcp.len > 0" \
  -T fields -E header=y -E separator=, -E quote=d \
  -e frame.time_relative -e ip.src -e ip.dst -e tcp.dstport -e tcp.len > tcp_summary.csv

# 7. Estrazione payload grezzi in hex su una porta UDP custom
tshark -r capture.pcapng -Y "udp.port == 9000" -T fields -e data.data

# 8. Ridurre un PCAP enorme salvando solo i pacchetti utili
tshark -r huge.pcapng -Y "tcp.port == 8080" -w subset.pcap

# 9. Dump rapido di TUTTI gli stream TCP presenti nel PCAP
for s in $(tshark -r capture.pcapng -T fields -e tcp.stream | sort -nu); do
  echo "=== STREAM $s ==="; tshark -r capture.pcapng -q -z follow,tcp,ascii,$s
done

# 10. Filtri rapidi per FTP / SMTP / WebSocket
tshark -r capture.pcapng -Y "ftp || ftp-data || smtp || websocket"
```

---

## 4. Traffico Anomalo: DNS, ICMP & USB HID (Tastiera & Mouse)

### A. DNS Tunneling / Dati nei Sottodomini
- **Segnali:** sottodomini molto lunghi o ad alta entropia in Hex/Base32/Base64 (`4a6f686e...example.com`), tante query `TXT`/`NULL`/`CNAME`/`AAAA` verso un unico dominio padre, `NXDOMAIN` frequenti o TTL `0`/`1`.
- **Controlla i falsi positivi:** non confondere servizi legittimi (CDN, DKIM/SPF, telemetria, `_ldap._tcp`) con traffico anomalo; controlla sempre dominio padre e ordine temporale.

```bash
# Solo richieste DNS (esclude risposte) con numero frame e tipo record
tshark -r capture.pcapng -Y "dns.flags.response == 0" -T fields -e frame.number -e dns.qry.type -e dns.qry.name

# Ordina i domini per lunghezza (evidenzia subito eventuali payload nei sottodomini)
tshark -r capture.pcapng -Y "dns" -T fields -e dns.qry.name | awk '{print length, $0}' | sort -nr | head -n 20
```

### B. ICMP Data Hiding
- **Segnali:** `ping` standard ripete un pattern fisso (`abcdef...` su Windows, `0x10..0x37` su Linux) e request (`type 8`) e reply (`type 0`) hanno byte identici. Se il campo dati varia fra pacchetti o ha dimensioni anomale, contiene dati nascosti.
```bash
# Estrai numero frame e payload hex di tutte le Echo Request
tshark -r capture.pcapng -Y "icmp.type == 8" -T fields -e frame.number -e data.data
```

### C. Catture USB HID (`usbpcap` / `usbmon` — Tastiera & Mouse)
- **Identificazione:** controlla i descrittori iniziali (`GET DESCRIPTOR Response`): `bInterfaceClass = 0x03` è HID (`bInterfaceProtocol = 0x01` tastiera, `0x02` mouse).
- **Formato Boot Keyboard (8 byte) nei pacchetti `URB_INTERRUPT in`:**
  - **Byte 0:** modificatori (`0x02` Left Shift, `0x20` Right Shift, `0x01` Left Ctrl).
  - **Byte 1:** riservato (`0x00`).
  - **Byte 2..7:** HID Usage ID (**non** sono codici ASCII: `0x04` = `a`, `0x28` = `Enter`, `0x2A` = `Backspace`).

```bash
# Estrai i report HID in ingresso (direction == 1 filtra fuori i pacchetti LED OUT)
tshark -r usb_capture.pcapng \
  -Y "usb.transfer_type == 0x01 && usb.endpoint_address.direction == 1" \
  -T fields -e usbhid.data -e usb.capdata > hid.txt
```

**Decoder Python pronto per Tastiera USB HID (layout US):**
```python
HID_KEYMAP = {
    0x04: ("a", "A"), 0x05: ("b", "B"), 0x06: ("c", "C"), 0x07: ("d", "D"),
    0x08: ("e", "E"), 0x09: ("f", "F"), 0x0A: ("g", "G"), 0x0B: ("h", "H"),
    0x0C: ("i", "I"), 0x0D: ("j", "J"), 0x0E: ("k", "K"), 0x0F: ("l", "L"),
    0x10: ("m", "M"), 0x11: ("n", "N"), 0x12: ("o", "O"), 0x13: ("p", "P"),
    0x14: ("q", "Q"), 0x15: ("r", "R"), 0x16: ("s", "S"), 0x17: ("t", "T"),
    0x18: ("u", "U"), 0x19: ("v", "V"), 0x1A: ("w", "W"), 0x1B: ("x", "X"),
    0x1C: ("y", "Y"), 0x1D: ("z", "Z"),
    0x1E: ("1", "!"), 0x1F: ("2", "@"), 0x20: ("3", "#"), 0x21: ("4", "$"),
    0x22: ("5", "%"), 0x23: ("6", "^"), 0x24: ("7", "&"), 0x25: ("8", "*"),
    0x26: ("9", "("), 0x27: ("0", ")"),
    0x28: ("\n", "\n"), 0x2C: (" ", " "), 0x2D: ("-", "_"), 0x2E: ("=", "+"),
    0x2F: ("[", "{"), 0x30: ("]", "}"), 0x31: ("\\", "|"), 0x33: (";", ":"),
    0x34: ("'", '"'), 0x36: (",", "<"), 0x37: (".", ">"), 0x38: ("/", "?"),
}

def decode_hid_reports(lines: list[str]) -> str:
    out = []
    for line in lines:
        clean = line.replace(":", "").strip()
        if len(clean) < 16:
            continue
        report = bytes.fromhex(clean)
        mod, key = report[0], report[2]
        if key == 0x00:
            continue  # rilascio tasto (ignora)
        if key == 0x2A:  # Backspace
            if out:
                out.pop()
            continue
        shift = bool(mod & 0x22)  # Left Shift (0x02) o Right Shift (0x20)
        if key in HID_KEYMAP:
            out.append(HID_KEYMAP[key][1 if shift else 0])
    return "".join(out)
```

**Decoder Python rapido per Mouse USB HID (disegno / firma / flag tracciata col mouse):**
Report standard da 4 byte (`buttons, dx, dy, wheel`), dove `dx` e `dy` sono interi con segno (`int8`):
```python
import struct
import matplotlib.pyplot as plt

xs, ys = [], []
x, y = 0, 0

for line in open("hid.txt"):
    clean = line.replace(":", "").strip()
    if len(clean) < 8:
        continue
    buttons, dx, dy = struct.unpack("Bbb", bytes.fromhex(clean)[:3])
    x += dx
    y -= dy  # asse Y sullo schermo è invertito rispetto al piano cartesiano
    if buttons & 1:  # tasto sinistro premuto (oppure rimuovi l'if per tracciare tutto)
        xs.append(x)
        ys.append(y)

plt.scatter(xs, ys, s=5)
plt.axis("equal")
plt.savefig("mouse_trace.png")
```

---

## 5. Analisi Programmatica in Python (`scapy` & `tshark`)

> Usa `PcapReader` (per `.pcap`) o `PcapNgReader` (per `.pcapng`) per leggere in streaming $O(1)$ RAM. Evita `rdpcap()` su file grandi (> 100 MB).

### A. Pipeline `tshark` + Python (`subprocess`) — La più veloce
```python
import subprocess

cmd = [
    "tshark", "-r", "capture.pcapng",
    "-Y", "http.request",
    "-T", "fields", "-e", "http.host", "-e", "http.request.uri"
]
output = subprocess.check_output(cmd, text=True)
for line in output.splitlines():
    host, uri = (line.split("\t") + [""])[:2]
    print(f"{host}{uri}")
```

### B. Parsing Streaming con `scapy`
```python
from collections import Counter
from scapy.all import PcapReader, IP, TCP, UDP, Raw

def inspect_pcap(filepath: str) -> None:
    srcs = Counter()
    dports = Counter()

    with PcapReader(filepath) as reader:
        for pkt in reader:
            if pkt.haslayer(IP):
                srcs[pkt[IP].src] += 1
            if pkt.haslayer(TCP):
                dports[("TCP", pkt[TCP].dport)] += 1
            elif pkt.haslayer(UDP):
                dports[("UDP", pkt[UDP].dport)] += 1

            # Estrazione sicura dei byte grezzi (evita crash se manca Raw)
            if pkt.haslayer(Raw):
                payload = bytes(pkt[Raw].load)
                if b"flag" in payload.lower() or b"ccit" in payload.lower():
                    print("Match:", payload[:120])

    print("Top IP:", srcs.most_common(5))
    print("Top Porte:", dports.most_common(5))
```

> [!tip] Debug rapido in Scapy su catture strane (USB / Linux SLL)
> Stampa `pkt.summary()`, `pkt.layers()` e `pkt.show()` sul primo pacchetto prima di scrivere lo script completo, così conosci i nomi esatti dei layer presenti.

---

## 6. Errori Comuni & Extra Rapidi (2FA, `tcpdump`)

### Errori comuni da evitare
- **`frame contains` non trova la flag:** se HTTP è compresso (`Content-Encoding: gzip`) o spezzato su due pacchetti TCP, `frame contains` fallisce. Usa **Follow → HTTP Stream** o **Export Objects → HTTP**.
- **Confondere Display Filter e Capture Filter:** `tshark -Y` usa sintassi Wireshark (`tcp.port == 80`), mentre `tcpdump` / `-f` usa BPF (`tcp port 80`).
- **USB HID con caratteri doppi o sbagliati:** verifica di aver filtrato la direzione IN (`usb.endpoint_address.direction == 1`), ignorato i report di rilascio (`key == 0x00`), gestito `Backspace` e controllato se il layout è US o IT.

### Extra rapidi utili in gara
- **2FA / TOTP trovato nel PCAP:** se estrai un QR code o URI `otpauth://totp/...?secret=BASE32` da un flusso HTTP, genera subito il codice:
  ```bash
  python3 -c "import pyotp; print(pyotp.TOTP('BASE32').now())"
  ```
- **Catturare il traffico di un binario locale invece di reversarlo:**
  ```bash
  sudo tcpdump -i any -w out.pcap
  ```
