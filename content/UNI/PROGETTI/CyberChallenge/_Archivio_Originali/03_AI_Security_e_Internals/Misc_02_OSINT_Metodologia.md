---
tags:
  - osint
  - methodology
  - digital-forensics
  - verification
---

# 🌍 Misc 02 – Metodologia OSINT (Open Source Intelligence)

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Definire un metodo rigoroso e verificabile per raccogliere e incrociare informazioni da fonti aperte pubbliche: uso degli archivi storici web, analisi dei metadati pubblici e verifica geografica (IMINT/GEOINT) di immagini.

---

## 1. Segnali nel codice o negli artefatti

Quando inizi un'indagine su fonti aperte (su un dominio, un documento pubblico o un'immagine), osserva subito questi elementi:

- **Siti web e risorse rimosse o modificate:** URL non più attivi (`404`), pagine modificate di recente, vecchi snapshot nei motori di ricerca o archivi storici.
- **Documenti e immagini pubblicati online:** file scaricati direttamente (PDF, immagini originali non ricompresse da social media) che conservano metadati su software, autore, fuso orario o dispositivo.
- **Indizi visivi in fotografie o video:** insegne stradali, targhe, lingua dei cartelli, segnaletica orizzontale, architettura, vegetazione, posizione del sole/ombre, modelli di pali elettrici o tralicci.
- **Correlazioni su repository e profili pubblici:** username ricorrenti, email nei commit Git pubblici, certificati TLS emessi nel tempo (Certificate Transparency logs).

---

## 2. Meccanismo tecnico

L'OSINT non consiste nel "cercare a caso su Google", ma nell'applicare il **ciclo dell'intelligence** basato su fonti pubblicamente accessibili e sulla **corroborazione incrociata** (triangolazione): un singolo indizio è un'ipotesi, due o più fonti indipendenti costituiscono una conferma.

### Tre pilastri principali dell'OSINT tecnico
1. **Archivi Storici Web & Infrastruttura Pubblica:**
   - Servizi come *Wayback Machine* (`web.archive.org`) memorizzano snapshot cronologici di pagine HTML, file `robots.txt`, `sitemap.xml` e script JavaScript storici.
   - I log di **Certificate Transparency** (es. `crt.sh`) registrano pubblicamente tutti i certificati TLS emessi dalle CA per un dominio, rivelando sottodomini storici o attuali.
2. **Analisi dei Metadati su Artefatti Pubblici:**
   - Documenti PDF/Office e immagini originali contengono spesso campi XMP/EXIF (`CreateDate`, `CreatorTool`, `GPSPosition`, `Author`). Molte piattaforme social rimuovono i tag EXIF durante l'upload, mentre siti personali, allegati email o repository spesso li preservano.
3. **Verifica Geografica (Geolocalizzazione / Chronolocation):**
   - **Geolocalizzazione:** restringere l'area progressivamente (*macro → meso → micro*): Paese (lingua, guida a destra/sinistra, segnaletica) → Regione/Città (toponimi, prefissi, skyline, trasporto pubblico) → Punto esatto (incrocio stradale, prospettiva su mappe satellitari / Street View).
   - **Chronolocation:** stimare l'ora o il periodo dello scatto tramite lunghezza e direzione delle ombre (calcolatori solari come *SunCalc*), eventi visibili, condizioni meteo storiche o targhe/modelli di veicoli.

---

## 3. Flusso di analisi

1. **Definisci l'obiettivo e i vincoli (Scope):** chiarisci quale entità o fatto devi verificare (un dominio, un autore, un luogo, una data) e mantieni traccia di ogni fonte consultata.
2. **Raccolta passiva iniziale (Pivot points):**
   - Annota identificativi univoci: domini, username, hash di immagini, stringhe esatte.
   - Esegui ricerche mirate con operatori avanzati (`site:`, `filetype:`, `"frase esatta"`).
3. **Analisi storica e infrastrutturale (se il target è un dominio):**
   - Consulta archivi web (`web.archive.org`) per confrontare versioni passate della pagina.
   - Verifica record DNS storici e log Certificate Transparency (`crt.sh`).
4. **Analisi di immagini e documenti:**
   - Scarica l'artefatto originale e ispeziona subito i metadati (`exiftool`).
   - Esegui **Reverse Image Search** (Google Lens, Yandex, Bing, TinEye) ritagliando eventualmente dettagli distintivi (edifici, loghi, monumenti).
   - Conferma la posizione tramite immagini satellitari e viste stradali (*OpenStreetMap / Overpass Turbo* per interrogazioni geometriche come "un ponte vicino a una chiesa e una ferrovia").
5. **Verifica e Documentazione:** verifica che l'evidenza finale sia coerente su tutti gli elementi visibili (non fermarti al primo risultato plausibile).

---

## 4. Esempi didattici / Comandi di ispezione

### Ispezione passiva su fonti pubbliche da CLI
```bash
# 1. Estrazione metadati da un'immagine o PDF scaricato pubblicamente
exiftool -a -u -g1 documento_pubblico.pdf

# 2. Interrogazione pubblica della Wayback Machine CDX API per elencare URL archiviati di un dominio
curl -s "https://web.archive.org/cdx/search/cdx?url=example.com/*&output=json&fl=timestamp,original,statuscode&collapse=urlkey&limit=20"

# 3. Consultazione pubblica Certificate Transparency (crt.sh) per i certificati di un dominio
curl -s "https://crt.sh/?q=%25.example.com&output=json" | python3 -m json.tool | head -n 40

# 4. Ricerca record DNS pubblici (TXT, MX, NS)
dig +short example.com TXT
dig +short example.com MX
```

### Esempio di query Overpass (OpenStreetMap) per verifica geografica
Quando conosci due caratteristiche vicine (es. una stazione ferroviaria entro 300 metri da un ponte specifico o da un tipo di edificio), puoi verificare l'area geografica su *Overpass Turbo* invece di scorrere la mappa manualmente:
```text
[out:json][timeout:25];
area["name"="Venezia"]->.searchArea;
node["railway"="station"](area.searchArea)->.stations;
way["bridge"="yes"](around.stations:300);
out geom;
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** fidarsi ciecamente dei metadati EXIF o di un solo match visivo.
  - **Buona pratica:** ricordare che i metadati possono essere manipolati o appartenere a un software di editing intermedio (`Photoshop` sovrascrive parte delle informazioni originali); verificare sempre la coerenza tra metadati, contenuto visivo e contesto temporale.
- **Errore comune:** cercare solo con un motore di Reverse Image Search.
  - **Buona pratica:** motori diversi indicizzano dataset diversi (es. Google Lens eccelle su monumenti/prodotti, Yandex su paesaggi ed edifici dell'Est/Europa, TinEye sulla ricerca esatta dell'immagine originale più vecchia).
- **Errore comune:** perdere la tracciabilità delle fonti durante un'indagine lunga.
  - **Buona pratica:** salvare URL esatti, timestamp UTC degli snapshot archiviati, hash dei file scaricati e screenshot delle mappe per rendere verificabile ogni conclusione.

> [!tip] Approfondimento sui metadati di file locali
> Per l'analisi tecnica dettagliata di header, magic bytes e metadati EXIF/XMP con `exiftool`, consulta [[For_01_Disk_Image_e_File_Forensics]].
