---
tags:
  - cybersecurity
  - moc
  - study-guide
  - code-review
  - forensics
---

# 📚 Guida di Studio e Riferimento – Cybersecurity, Code Review & Forensics

> [!info] Scopo della guida
> Questa raccolta è progettata come riferimento offline per lo studio dei meccanismi interni della sicurezza applicativa, dell'analisi di rete e della digital forensics. L'approccio è orientato all'**auditing del codice sorgente**, alla **comprensione architetturale delle vulnerabilità** e all'**analisi metodica degli artefatti**.

---

## 🗺️ Map of Content (MOC)

### 1. Web Security & Code Auditing (`01_Web_Security/`)
- [[Web_01_Sessioni_Cookie_JWT]] — Architettura di cookie, sessioni firmate (Flask) e JWT; verifica della firma e gestione delle chiavi.
- [[Web_02_Logic_Flaws_e_Type_Juggling]] — Confronti deboli in PHP, gestione incoerente dello stato e race condition.
- [[Web_03_File_Upload_e_Path_Handling]] — Gestione dei file caricati, normalizzazione dei percorsi, MIME validation e prevenzione del path traversal.
- [[Web_04_SQL_Injection_Analisi]] — Concatenazione vs query parametrizzate (SQLite/MySQL), analisi delle varianti e individuazione nel sorgente.
- [[Web_05_OWASP_Web_Moderno]] — Analisi architetturale di XSS, CSRF, SSTI (Jinja2), IDOR e SSRF nei framework moderni.

### 2. Network Analysis & Digital Forensics (`02_Network_e_Forensics/`)
- [[Net_01_Wireshark_TLS_e_Stream]] — Filtri Wireshark/`tshark`, decifratura TLS con `SSLKEYLOGFILE`, oggetti HTTP e stream TCP/UDP.
- [[Net_02_Analisi_PCAP_con_Python]] — Estrazione campi con `tshark -T fields` e analisi programmatica con `scapy`.
- [[Net_03_Analisi_DNS_e_Anomalie_Traffico]] — Anomalie nei log DNS, traffico ICMP insolito e decodifica di acquisizioni USB HID.
- [[For_01_Disk_Image_e_File_Forensics]] — Mount read-only, SleuthKit (`fls`/`icat`), metadati (`exiftool`), header e magic bytes (`xxd`, `file`, `binwalk`).
- [[For_02_Git_Forensics]] — Struttura interna di `.git`, ispezione della cronologia e recupero di oggetti `dangling`.

### 3. AI Security, Internals & Metodologia (`03_AI_Security_e_Internals/`)
- [[AI_01_OWASP_LLM_Concetti]] — OWASP Top 10 for LLM Applications: prompt injection diretto/indiretto, tool calling e contesto.
- [[Misc_01_Python_Internals_e_Sandboxing]] — Modello a oggetti di Python (MRO, `__class__`, `__subclasses__`, namespace) e limiti del sandboxing basato su blacklist.
- [[Misc_02_OSINT_Metodologia]] — Metodologia di verifica su fonti aperte: archivi storici web, metadati e geolocalizzazione.

### 4. Riferimento Rapido CLI & Template
- [[99_CheatSheet_Analisi_CLI]] — Comandi CLI essenziali e scheletri Python generici (`requests.Session` e `scapy`).

---

## ✅ Checklist Metodologica di Analisi Iniziale

Prima di scendere nei dettagli tecnici di un artefatto, segui un processo ordinato per raccogliere contesto ed evitare ipotesi affrettate.

### 🌐 1. Ispezione di un'Applicazione Web (Code Review & HTTP)
- [ ] **Mappa i punti di ingresso (Attack Surface):** identifica route, endpoint API, form, header letti dal server, cookie e parametri query/JSON.
- [ ] **Identifica stack e configurazione:** verifica framework (Flask, Express, PHP, FastAPI), versioni, modalità debug e file di configurazione (`requirements.txt`, `package.json`, `composer.json`, `.env.example`).
- [ ] **Traccia i confini di fiducia (Trust Boundaries):** distingui ciò che proviene dal client (sempre non fidato) da ciò che risiede lato server (database, filesystem, segreti).
- [ ] **Controlla autenticazione e autorizzazione:** verifica dove vengono emessi e validati cookie/token, come vengono gestiti i ruoli e se ogni endpoint sensibile controlla sia *chi sei* (AuthN) sia *cosa puoi fare* (AuthZ).
- [ ] **Segui il flusso dei dati verso i sink critici:** query SQL, template engine, chiamate a filesystem, client HTTP interni, `eval`/`exec` o comandi di sistema.

> [!tip] Regola pratica per la Code Review
> Leggi prima i file di routing e i middleware di autenticazione: capire come una richiesta entra e viene autorizzata riduce drasticamente il tempo speso su funzioni secondarie.

### 📡 2. Ispezione di un File `.pcap` / `.pcapng`
- [ ] **Panoramica statistica:** controlla durata dell'acquisizione, numero di pacchetti, endpoint principali e gerarchia dei protocolli (*Statistics → Protocol Hierarchy* o `capinfos`).
- [ ] **Verifica presenza di chiavi o segreti allegati:** controlla se nel contesto dell'analisi esiste un file `SSLKEYLOGFILE` o una chiave privata RSA per il traffico TLS.
- [ ] **Isola i protocolli ad alto valore informativo:** filtra per DNS, HTTP, FTP, SMTP, SMB o traffico su porte non standard.
- [ ] **Ricostruisci i flussi:** usa *Follow TCP/UDP Stream* per leggere le conversazioni applicative complete invece dei singoli pacchetti frammentati.
- [ ] **Controlla i trasferimenti di file e i payload anomali:** verifica oggetti esportabili (HTTP/SMB) e dimensioni o frequenze insolite in protocolli di servizio (DNS, ICMP).

### 💾 3. Ispezione di un'Immagine Disco, File o Repository Git
- [ ] **Preserva l'integrità dell'evidenza:** calcola sempre l'hash (`sha256sum`) prima di iniziare e opera su una copia o in modalità **sola lettura** (`ro,noexec,nodev`).
- [ ] **Identifica il formato reale:** non fidarti dell'estensione; verifica magic bytes e struttura con `file`, `xxd` o `mmls`/`fsstat` per immagini partizionate.
- [ ] **Analizza metadati e stringhe:** ispeziona EXIF/XMP/PDF metadata (`exiftool`) e stringhe leggibili (`strings`) prima di ricorrere a tool complessi.
- [ ] **Verifica file nascosti, cancellati o cronologia:** in filesystem controlla inode non allocati (`fls -r -d`); in repository Git ispeziona tutti i branch, il `reflog` e il database degli oggetti `.git/objects`.
- [ ] **Documenta ogni passaggio:** annota offset, hash, filtri e comandi eseguiti per garantire riproducibilità dell'analisi forense.

> [!example] Collegamento rapido al riferimento operativo
> Per la sintassi esatta dei comandi citati nella checklist, consulta [[99_CheatSheet_Analisi_CLI]].
