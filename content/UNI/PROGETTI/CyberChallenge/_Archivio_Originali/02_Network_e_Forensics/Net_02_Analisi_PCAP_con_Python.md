---
tags:
  - network-forensics
  - python
  - tshark
  - scapy
  - pcap
---

# 🐍 Net 02 – Analisi PCAP con Python (`tshark` & `scapy`)

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Imparare a estrarre campi mirati, statistiche e serie temporali da file `.pcap`/`.pcapng` combinando la velocità di parsing di `tshark -T fields` con la flessibilità di analisi programmatica offerta da **Scapy** in Python.

---

## 1. Segnali nel codice o negli artefatti

L'analisi programmatica diventa la scelta migliore quando in un `.pcap` osservi:

- **Volumi elevati:** migliaia o milioni di pacchetti impossibili da leggere manualmente in Wireshark.
- **Protocolli custom o campi ripetuti:** sequenze di payload binari in pacchetti UDP/TCP, header personalizzati o codifiche proprietarie da riaggregare.
- **Correlazioni temporali:** necessità di calcolare intervalli fra pacchetti (*inter-arrival time*), ordinare query per timestamp o rilevare pattern periodici (beaconing).
- **Frammenti sparsi:** parti di un dato distribuite su campi specifici di molti pacchetti (es. lunghezze, porte sorgente, campi DNS o ICMP).

---

## 2. Meccanismo tecnico

### Approccio 1: `tshark -T fields` (Pipeline veloce basata sul dissector Wireshark)
`tshark` sfrutta gli oltre migliaia di dissector già presenti in Wireshark (HTTP2, TLS, DNS, USB, SMB). Con `-T fields -e <campo>`, estrae solo le colonne richieste in formato TSV/CSV o JSON (`-T json`), pronte per essere elaborate in Bash o Python (`csv` / `pandas`).
- **Vantaggio:** velocissimo su file grandi e supporta automaticamente la decifratura TLS (`-o tls.keylog_file:...`) e il riassemblaggio TCP.

### Approccio 2: `scapy` (`rdpcap` vs `PcapReader`)
Scapy modella ogni pacchetto come una pila di livelli (`Ether / IP / TCP / Raw`).
- **`rdpcap("file.pcap")`:** carica **tutti** i pacchetti in RAM come lista Python. Comodo su catture piccole/medie (< 100 MB), lento e pesante su catture grandi.
- **`PcapReader("file.pcap")` (o `PcapNgReader`):** legge i pacchetti **in streaming** uno alla volta con consumo di memoria costante $O(1)$, ideale per file di grandi dimensioni.

---

## 3. Flusso di analisi

1. **Identifica i nomi esatti dei campi Wireshark:** in Wireshark clicca su un campo nel pannello *Packet Details* e leggi il suo nome nella barra di stato in basso (es. `dns.qry.name`, `ip.src`, `tcp.len`).
2. **Estrai un dataset tabellare con `tshark`:** filtra prima con `-Y` e stampa solo i campi necessari con `-T fields`.
3. **Quando serve logica personalizzata (decodifiche bitwise, riassemblaggio custom, analisi statistica):** passa a uno script Python con `scapy` filtrando i livelli con `pkt.haslayer(TCP)`.
4. **Ottimizza le prestazioni:** se usi Scapy su catture grandi, usa `PcapReader` oppure pre-filtra il `.pcap` con `tshark -Y "<filtro>" -w subset.pcap` prima di darlo in pasto a Python.

---

## 4. Esempi didattici / Comandi di ispezione

### Estrazione strutturata con `tshark -T fields`
```bash
# Estrae timestamp relativo, IP sorgente, IP destinazione e lunghezza TCP in formato CSV/TSV
tshark -r capture.pcapng \
  -Y "tcp && tcp.len > 0" \
  -T fields \
  -E header=y -E separator=, -E quote=d \
  -e frame.time_relative -e ip.src -e ip.dst -e tcp.dstport -e tcp.len > tcp_summary.csv

# Estrae payload applicativi grezzi in esadecimale da pacchetti UDP su porta 9000
tshark -r capture.pcapng -Y "udp.port == 9000" -T fields -e data.data
```

### Script Python con `scapy` in modalità streaming (`PcapReader`)
```python
from collections import Counter
from scapy.all import PcapReader, IP, TCP, UDP, Raw

def analyze_pcap_stats(filepath: str) -> None:
    src_counter = Counter()
    dst_ports = Counter()
    total_packets = 0

    # PcapReader legge un pacchetto alla volta senza saturare la RAM
    with PcapReader(filepath) as reader:
        for pkt in reader:
            total_packets += 1
            if pkt.haslayer(IP):
                src_counter[pkt[IP].src] += 1

            if pkt.haslayer(TCP):
                dst_ports[("TCP", pkt[TCP].dport)] += 1
            elif pkt.haslayer(UDP):
                dst_ports[("UDP", pkt[UDP].dport)] += 1

    print(f"Totale pacchetti analizzati: {total_packets}")
    print("Top 5 IP sorgente:", src_counter.most_common(5))
    print("Top 5 porte destinazione:", dst_ports.most_common(5))

if __name__ == "__main__":
    analyze_pcap_stats("capture.pcap")
```

### Combinare `tshark` e Python (`subprocess`)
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

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** chiamare `rdpcap()` su un `.pcap` da 500 MB bloccando la macchina o esaurendo la RAM.
  - **Buona pratica:** usare sempre `PcapReader` (per `.pcap`) o `PcapNgReader` (per `.pcapng`), oppure ridurre prima la cattura con `tshark -Y ... -w filtered.pcap`.
- **Errore comune:** accedere a `pkt[TCP].payload` ottenendo altri layer Scapy invece dei byte applicativi, o crashare se manca un layer.
  - **Buona pratica:** verificare sempre `if pkt.haslayer(Raw): data = bytes(pkt[Raw].load)` per estrarre in sicurezza i byte del payload applicativo.
- **Errore comune:** in `scapy`, dimenticare che `rdpcap` su `.pcapng` con link-layer misti (es. USB o cooked Linux SLL) richiede l'ispezione di `pkt.layers()` per conoscere i nomi esatti dei layer presenti.
  - **Buona pratica:** stampare sempre `pkt.summary()` e `pkt.show()` sul primo pacchetto di esempio prima di scrivere il parser completo.
