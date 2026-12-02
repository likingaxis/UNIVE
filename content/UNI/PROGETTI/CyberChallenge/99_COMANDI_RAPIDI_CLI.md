---
tags:
  - cheatsheet
  - cli
  - python
  - quick-reference
---

# 🧰 99 – Comandi Rapidi CLI & Template Python

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Quando ti serve al volo la sintassi pulita di **`curl`**, **`tshark`**, **`sqlite3`**, **decoding rapido (Base64/Hex/URL/JSON)**, un ambiente **`venv`**, o uno scheletro Python pronto per `requests.Session` e `scapy`.

**Indice rapido:** [[#1. Ambiente Python, File & Ricerca Rapida]] · [[#2. Encoding & Decoding al Volo (CLI + Python)]] · [[#3. `curl` — Ispezione HTTP senza Browser]] · [[#4. `tshark` — Triage PCAP da Terminale]] · [[#5. File, Database SQLite & Git (Sola Lettura)]] · [[#6. Scheletro Python: Client HTTP (`requests.Session`)]] · [[#7. Scheletro Python: Lettura PCAP Streaming (`scapy`)]]

---

## 1. Ambiente Python, File & Ricerca Rapida

```bash
# Creazione e attivazione virtual environment in Linux
python3 -m venv .venv
source .venv/bin/activate

# Ricerca rapida di stringhe/flag in un progetto o cartella estratta
grep -rnEi "flag|ccit|secret|password|token" .
find . -maxdepth 3 -ls

# Confronto rapido fra due file o due versioni di codice
diff -u file_vecchio.py file_nuovo.py

# Server HTTP locale nella cartella corrente (utile per test o trasferimenti in rete locale)
python3 -m http.server 8000

# Download / copia file tra host
curl -s http://<HOST>:8000/file -o /tmp/file
wget -q http://<HOST>:8000/file -O /tmp/file
scp ./file utente@<IP>:/tmp/
```

---

## 2. Encoding & Decoding al Volo (CLI + Python)

```bash
# Base64 (standard e Base64url, utile per cookie e JWT)
echo "SGVsbG8=" | base64 -d
echo "<BASE64URL>" | tr '_-' '/+' | base64 -d 2>/dev/null

# Hex -> ASCII e viceversa
echo "48656c6c6f" | xxd -r -p
printf "Hello" | xxd -p

# Pretty-print JSON da risposta curl o file
cat data.json | python3 -m json.tool
cat data.json | jq .

# URL decode / encode al volo con Python
python3 -c 'import urllib.parse as u; print(u.unquote("a%20b%2Fc"))'
python3 -c 'import urllib.parse as u; print(u.quote("a b/c"))'
```

---

## 3. `curl` — Ispezione HTTP senza Browser

```bash
# Solo header di risposta (HEAD)
curl -I -s http://target:8000/

# Request + Response verbose senza seguire redirect (utile per vedere Set-Cookie e Location)
curl -v -s -o /dev/null http://target:8000/login

# Salva (-c) e riutilizza (-b) cookie in sessione, mostrando gli header (-i)
curl -i -s -c cookies.txt -b cookies.txt -H "Accept: application/json" http://target:8000/api/status

# Forza un Virtual Host specifico su un IP
curl -s -H "Host: admin.target.local" http://192.168.14.96/

# POST JSON e POST Form
curl -s -X POST http://target:8000/api -H "Content-Type: application/json" -d '{"user":"admin"}'
curl -s -X POST http://target:8000/login -d "user=admin&pass=1234"
```

---

## 4. `tshark` — Triage PCAP da Terminale

> Per la guida completa su filtri Wireshark, TLS `SSLKEYLOGFILE`, DNS/ICMP e USB HID apri [[PCAP_e_Wireshark]].

```bash
# Gerarchia dei protocolli nel PCAP (primo comando da lanciare)
tshark -r capture.pcapng -q -z io,phs

# Decifratura TLS con keylog e filtro HTTP/HTTP2
tshark -r capture.pcapng -o tls.keylog_file:sslkeylog.txt -Y "http || http2"

# Estrazione campi mirati in formato tabellare (TSV)
tshark -r capture.pcapng -Y "dns.flags.response == 0" -T fields -e frame.time_relative -e ip.src -e dns.qry.name

# Ricostruzione stream TCP #0 in ASCII
tshark -r capture.pcapng -q -z follow,tcp,ascii,0

# Esportazione automatica di tutti i file trasferiti via HTTP
tshark -r capture.pcapng --export-objects http,./exported_http/
```

---

## 5. File, Database SQLite & Git (Sola Lettura)

```bash
# --- FILE & METADATI ---
sha256sum artifact.bin                    # Hash di integrità
file artifact.bin                         # Tipo reale dai magic bytes
xxd -l 128 artifact.bin                   # Primi 128 byte in hex
strings -n 6 -t x artifact.bin | head     # Stringhe ASCII >= 6 char con offset hex
strings -e l -n 6 artifact.bin            # Stringhe UTF-16LE (artefatti Windows)
exiftool -a -u -g1 image_or_doc.png       # Tutti i metadati
binwalk artifact.bin                      # Cerca file incorporati
binwalk -e -C ./extracted artifact.bin    # Estrae in una cartella dedicata

# --- SQLITE3 (sempre in read-only URI per non alterare il file) ---
sqlite3 "file:database.db?mode=ro" ".tables"
sqlite3 "file:database.db?mode=ro" ".schema"
sqlite3 -header -column "file:database.db?mode=ro" "SELECT * FROM users LIMIT 20;"

# --- GIT ---
git log --all --graph --oneline --decorate
git log --all -p
git reflog --all
git fsck --full --unreachable
git cat-file -p <hash>
```

---

## 6. Scheletro Python: Client HTTP (`requests.Session`)

```python
import requests

def run(base_url: str) -> None:
    with requests.Session() as s:
        s.headers.update({"User-Agent": "CTFClient/1.0"})

        # 1. GET iniziale (allow_redirects=False per ispezionare Set-Cookie e Location)
        r = s.get(f"{base_url}/", timeout=10, allow_redirects=False)
        print(f"[GET /] {r.status_code} | Cookies:", s.cookies.get_dict())
        print("Headers:", dict(r.headers))

        # 2. POST JSON
        r2 = s.post(f"{base_url}/api/info", json={"action": "status"}, timeout=10)
        print(f"[POST] {r2.status_code} -> {r2.text[:300]}")

if __name__ == "__main__":
    run("http://localhost:8000")
```

---

## 7. Scheletro Python: Lettura PCAP Streaming (`scapy`)

```python
from scapy.all import PcapReader, IP, TCP, UDP, Raw

def read_pcap(pcap_path: str) -> None:
    count = 0
    with PcapReader(pcap_path) as packets:
        for idx, pkt in enumerate(packets, start=1):
            count += 1
            if not pkt.haslayer(IP):
                continue

            proto = "TCP" if pkt.haslayer(TCP) else ("UDP" if pkt.haslayer(UDP) else "OTHER")
            ports = ""
            if pkt.haslayer(TCP):
                ports = f"{pkt[TCP].sport}->{pkt[TCP].dport}"
            elif pkt.haslayer(UDP):
                ports = f"{pkt[UDP].sport}->{pkt[UDP].dport}"

            if pkt.haslayer(Raw):
                data = bytes(pkt[Raw].load)
                print(f"#{idx} [{proto}] {pkt[IP].src}->{pkt[IP].dst} ({ports}) | {len(data)}B")

    print(f"Pacchetti totali: {count}")

if __name__ == "__main__":
    read_pcap("capture.pcap")
```
