---
tags:
  - network-forensics
  - wireshark
  - tshark
  - tls
  - pcap
---

# 📡 Net 01 – Wireshark, TLS e Analisi degli Stream

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Padroneggiare i filtri essenziali di **Wireshark** e **`tshark`**, la ricostruzione delle conversazioni TCP/UDP/HTTP, l'esportazione di oggetti trasferiti e la decifratura forense del traffico TLS tramite `SSLKEYLOGFILE`.

---

## 1. Segnali nel codice o negli artefatti

Quando apri un file `.pcap` o `.pcapng`, osserva subito questi indicatori:

- **Distribuzione dei protocolli:** traffico su porte standard (80, 443, 53, 21, 22) oppure servizi applicativi su porte insolite (es. HTTP su porta 8080/5000).
- **Handshake TLS:** presenza di `Client Hello`, `Server Hello`, `Application Data` cifrato e assenza di payload leggibili in chiaro.
- **File ausiliari nella stessa cartella dell'evidenza:** presenza di file `.log`, `.keys`, `sslkeylog.txt` (contenenti righe `CLIENT_RANDOM ...` o `CLIENT_HANDSHAKE_TRAFFIC_SECRET ...`) oppure chiavi `.pem`/`.key`.
- **Frammentazione e trasferimenti:** pacchetti `HTTP 200 OK` con `Content-Type` binari, upload `multipart/form-data`, sessioni FTP `RETR`/`STOR`, o stream TCP lunghi con pattern ripetuti.

---

## 2. Meccanismo tecnico

### Display Filter vs Capture Filter
- **Capture Filter (sintassi BPF, es. `tcp port 443`):** decide quali pacchetti scrivere durante l'acquisizione live (`tcpdump`).
- **Display Filter (sintassi Wireshark/tshark, es. `http.request.method == "POST"`):** filtra i pacchetti già catturati senza eliminare nulla dal file.

### Ricostruzione degli Stream
Un messaggio HTTP o un file trasferito via TCP viene spesso suddiviso in più segmenti IP/TCP (MTU ~1500 byte) e intercalato con pacchetti di altre connessioni.
- **Follow TCP / UDP / HTTP Stream:** Wireshark riassembla i segmenti in ordine di sequence number (gestendo ritrasmissioni e out-of-order) e presenta la conversazione applicativa continua (client in rosso, server in blu).
- Ogni stream ha un indice univoco (`tcp.stream eq 0`, `tcp.stream eq 1`, ...).

### Decifratura TLS con `SSLKEYLOGFILE`
Con le cipher suite moderne (TLS 1.2 con ECDHE e tutto TLS 1.3), la sola chiave privata RSA del server **non** permette di decifrare il traffico acquisito grazie alla *Perfect Forward Secrecy* (PFS).
Tuttavia, se il client o il server durante l'acquisizione hanno esportato i segreti effimeri di sessione nel formato standard NSS Key Log (`SSLKEYLOGFILE`), Wireshark può derivare le chiavi simmetriche di sessione per ogni `ClientRandom` e mostrare HTTP/2, WebSocket o JSON in chiaro.

---

## 3. Flusso di analisi

1. **Valuta il contesto globale:** apri *Statistics → Protocol Hierarchy* e *Statistics → Conversations* (o usa `capinfos capture.pcap`).
2. **Applica la chiave TLS se disponibile:**
   - In Wireshark: *Edit → Preferences → Protocols → TLS → (Pre)-Master-Secret log filename*.
   - In `tshark`: `-o tls.keylog_file:sslkeylog.txt`.
3. **Esporta gli oggetti trasferiti:** in Wireshark usa *File → Export Objects → HTTP* (o SMB/TFTP/IMF) per estrarre file completi già riassemblati.
4. **Isola gli stream rilevanti:** filtra per protocollo o porta, poi fai *Follow → HTTP/TCP Stream* per leggere richieste, header, cookie e body completi.
5. **Cerca pattern mirati:** usa `frame contains "parola"` o `tcp contains "keyword"` (case-sensitive) oppure `matches` con regex PCRE (`http.request.uri matches "(?i)admin|login"`).

---

## 4. Esempi didattici / Comandi di ispezione

### Filtri Wireshark essenziali
```text
# Solo richieste HTTP con metodo POST o GET verso un path specifico
http.request.method == "POST"
http.request.uri contains "/api/"

# Traffico su un singolo stream TCP
tcp.stream eq 3

# Escludere rumore di fondo (ARP, multicast DNS, SSDP)
!(arp || mdns || ssdp || nbns)

# Ricerca di stringhe nei pacchetti o negli stream decifrati TLS
frame contains "Authorization:"
http2.headers.path contains "/login"
```

### Comandi `tshark` per analisi da terminale
```bash
# 1. Riepilogo statistiche dei protocolli (Protocol Hierarchy Statistics)
tshark -r capture.pcapng -q -z io,phs

# 2. Lista delle conversazioni TCP ordinate per volume
tshark -r capture.pcapng -q -z conv,tcp

# 3. Decifratura TLS da CLI e lettura delle richieste HTTP/HTTP2
tshark -r capture.pcapng -o tls.keylog_file:sslkeylog.txt -Y "http or http2"

# 4. Ricostruzione di uno specifico stream TCP in ASCII
tshark -r capture.pcapng -q -z follow,tcp,ascii,3

# 5. Esportazione automatica di tutti gli oggetti HTTP in una cartella
tshark -r capture.pcapng --export-objects http,./exported_http/
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** cercare stringhe con `frame contains` su traffico compresso (`Content-Encoding: gzip`) o frammentato tra due pacchetti TCP.
  - **Buona pratica:** per contenuto compresso o spezzato tra segmenti, ricostruisci lo stream o esporta gli oggetti HTTP (Wireshark decomprime automaticamente `gzip`/`deflate` negli HTTP stream).
- **Errore comune:** confondere i filtri di cattura (`tcpdump`: `port 80`) con i display filter (`tshark -Y`: `tcp.port == 80`).
  - **Buona pratica:** ricordare che `-f` usa la sintassi BPF (cattura), mentre `-Y` usa la sintassi dei display filter di Wireshark.
- **Errore comune:** tentare di decifrare traffico TLS 1.3 con la sola chiave privata del server.
  - **Buona pratica:** verificare sempre prima il protocollo negoziato (`tls.handshake.version`) e cercare file `SSLKEYLOGFILE` se il cipher suite usa ECDHE/DHE.

> [!tip] Passo successivo
> Quando il traffico è troppo voluminoso o richiede correlazioni statistiche/decodifiche personalizzate, passa all'automazione descritta in [[Net_02_Analisi_PCAP_con_Python]].
