---
tags:
  - cheatsheet
  - cli
  - python
  - forensics
  - network-analysis
---

# 🧰 99 – CheatSheet Analisi CLI & Scheletri Python

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Riferimento rapido offline dei comandi CLI essenziali per l'ispezione di traffico di rete, header HTTP, file binari, database SQLite e repository Git, insieme a due scheletri Python puliti e riutilizzabili per analisi HTTP e PCAP.

---

## 1. Segnali nel codice o negli artefatti

Usa questa scheda come riferimento operativo immediato quando devi:
- Ispezionare header HTTP, redirect e cookie senza browser (`curl`).
- Interrogare statistiche o estrarre campi tabellari da `.pcap`/`.pcapng` (`tshark`).
- Verificare formato reale, metadati, stringhe e firme embedded in un file (`file`, `xxd`, `strings`, `exiftool`, `binwalk`).
- Leggere in sola lettura uno schema o una tabella di un database locale (`sqlite3`).
- Ispezionare cronologia e oggetti interni di un repository Git (`git`).

---

## 2. Meccanismo tecnico

I comandi riportati operano in **sola lettura** sugli artefatti (a eccezione di `binwalk -e` che scrive file estratti in una nuova directory di output). Separare la fase di ispezione passiva da quella di elaborazione automatizzata in Python riduce errori e garantisce la riproducibilità dell'analisi.

---

## 3. Flusso di analisi

1. **Triage rapido da CLI:** identifica tipo reale, metadati, protocolli o schema dati.
2. **Estrazione mirata:** filtra solo i campi o gli stream di interesse (`tshark -T fields`, `sqlite3`, `git show`).
3. **Automazione in Python:** quando servono statistiche personalizzate, decodifiche ripetitive o interazione strutturata con endpoint HTTP di test, parti dai due template sottostanti.

---

## 4. Esempi didattici / Comandi di ispezione

### 📡 Analisi di Rete (`tshark`) e Ispezione HTTP (`curl`)
```bash
# --- TSHARK ---
# Statistiche generali dei protocolli nel PCAP
tshark -r capture.pcapng -q -z io,phs

# Decifratura TLS con SSLKEYLOGFILE e filtro su richieste HTTP/HTTP2
tshark -r capture.pcapng -o tls.keylog_file:sslkeylog.txt -Y "http || http2"

# Estrazione campi specifici in TSV
tshark -r capture.pcapng -Y "dns.flags.response == 0" -T fields -e frame.time_relative -e ip.src -e dns.qry.name

# Ricostruzione di uno stream TCP in formato ASCII
tshark -r capture.pcapng -q -z follow,tcp,ascii,0

# Esportazione oggetti HTTP trasferiti
tshark -r capture.pcapng --export-objects http,./exported_http/

# --- CURL (ispezione header e diagnostica HTTP) ---
# Mostra solo gli header di risposta (HEAD request)
curl -I -s http://localhost:8000/

# Mostra richiesta completa, risposta, TLS handshake e header senza seguire redirect
curl -v -s -o /dev/null http://localhost:8000/login

# Visualizza header + body di una risposta JSON salvando eventuali cookie in un file
curl -i -s -c cookies.txt -b cookies.txt -H "Accept: application/json" http://localhost:8000/api/status
```

### 💾 File Forensics & Database (`exiftool`, `binwalk`, `strings`, `xxd`, `sqlite3`)
```bash
# --- FILE & METADATI ---
file artifact.bin                         # Identifica tipo reale dai magic bytes
xxd -l 128 artifact.bin                   # Dump esadecimale dei primi 128 byte
strings -n 6 -t x artifact.bin | head     # Stringhe ASCII >= 6 char con offset esadecimale
strings -e l -n 6 artifact.bin            # Stringhe UTF-16LE (comune su artefatti Windows)
exiftool -a -u -g1 image_or_doc.png       # Tutti i metadati raggruppati per categoria
binwalk artifact.bin                      # Cerca header di file incorporati
binwalk -e -C ./extracted artifact.bin    # Estrae firme rilevate in una cartella separata

# --- SQLITE3 (sola lettura) ---
sqlite3 "file:database.db?mode=ro" ".tables"
sqlite3 "file:database.db?mode=ro" ".schema"
sqlite3 -header -column "file:database.db?mode=ro" "SELECT * FROM users LIMIT 10;"
```

### 🌿 Ispezione Repository Git (`git`)
```bash
git log --all --graph --oneline --decorate   # Mappa completa di tutti i branch e tag
git log --all -p                             # Cronologia completa delle modifiche
git reflog --all                             # Spostamenti recenti di HEAD e branch
git fsck --full --unreachable                # Individua oggetti dangling/non referenziati
git cat-file -t <hash>                       # Tipo di oggetto (commit, tree, blob, tag)
git cat-file -p <hash>                       # Contenuto leggibile dell'oggetto
```

### 🐍 Scheletro Python 1: Client HTTP con `requests.Session()`
```python
"""Scheletro generico per ispezione e interazione HTTP con mantenimento di sessione."""

import requests


def inspect_service(base_url: str) -> None:
    # Session riutilizza le connessioni TCP e conserva automaticamente i cookie tra richieste
    with requests.Session() as session:
        session.headers.update({
            "User-Agent": "AuditClient/1.0",
            "Accept": "application/json, text/html;q=0.9",
        })

        # 1. Richiesta iniziale GET (verifica status, header e cookie ricevuti)
        resp = session.get(f"{base_url}/", timeout=10, allow_redirects=False)
        print(f"[GET /] Status: {resp.status_code}")
        print("Headers:", dict(resp.headers))
        print("Cookies in sessione:", session.cookies.get_dict())

        # 2. Esempio di richiesta POST con payload JSON
        payload = {"action": "status"}
        post_resp = session.post(f"{base_url}/api/info", json=payload, timeout=10)
        print(f"[POST /api/info] Status: {post_resp.status_code}")
        print("Body preview:", post_resp.text[:300])


if __name__ == "__main__":
    inspect_service("http://localhost:8000")
```

### 🐍 Scheletro Python 2: Lettura e Analisi PCAP con `scapy`
```python
"""Scheletro generico in streaming (memoria costante) per leggere un file .pcap con scapy."""

from scapy.all import PcapReader, IP, TCP, UDP, Raw


def read_pcap(pcap_path: str) -> None:
    packet_count = 0

    with PcapReader(pcap_path) as packets:
        for idx, pkt in enumerate(packets, start=1):
            packet_count += 1

            if not pkt.haslayer(IP):
                continue

            src_ip = pkt[IP].src
            dst_ip = pkt[IP].dst
            proto = "OTHER"
            ports = ""

            if pkt.haslayer(TCP):
                proto = "TCP"
                ports = f"{pkt[TCP].sport}->{pkt[TCP].dport}"
            elif pkt.haslayer(UDP):
                proto = "UDP"
                ports = f"{pkt[UDP].sport}->{pkt[UDP].dport}"

            payload_len = len(pkt[Raw].load) if pkt.haslayer(Raw) else 0
            if payload_len > 0:
                print(f"#{idx} [{proto}] {src_ip} -> {dst_ip} ({ports}) | {payload_len} bytes")

    print(f"Analisi completata. Pacchetti totali letti: {packet_count}")


if __name__ == "__main__":
    read_pcap("capture.pcap")
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** eseguire `sqlite3 database.db` senza `?mode=ro` su un'evidenza forense, rischiando di alterare timestamp o journal WAL/SHM.
  - **Buona pratica:** aprire sempre i database forensi con l'URI `"file:database.db?mode=ro"` su una copia dell'evidenza.
- **Errore comune:** usare `requests.get()` senza `timeout=` negli script di audit.
  - **Buona pratica:** impostare sempre un `timeout` esplicito (es. `timeout=10`) per evitare blocchi infiniti su socket aperti.
- **Errore comune:** estrarre file con `binwalk -e` direttamente nella cartella di lavoro corrente mescolando evidenze e output.
  - **Buona pratica:** specificare sempre una directory dedicata con `-C ./extracted`.

> [!tip] Approfondimenti correlati
> - Per filtri avanzati di rete e decifratura TLS: [[Net_01_Wireshark_TLS_e_Stream]] e [[Net_02_Analisi_PCAP_con_Python]]
> - Per analisi filesystem e magic bytes: [[For_01_Disk_Image_e_File_Forensics]]
> - Per analisi interna di repository: [[For_02_Git_Forensics]]
