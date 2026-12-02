---
tags:
  - osint
  - methodology
  - geolocation
  - archives
---

# 🌍 OSINT – Metodologia, Archivi Storici & Geolocalizzazione

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Devi indagare su **un dominio o sito storico**, un **profilo/username/email**, un **documento pubblico (PDF/DOCX)** oppure **geolocalizzare / datare una fotografia** (IMINT / GEOINT).

**Mappa rapida:** [[#1. Pipeline Rapida per Tipo di Indizio]] · [[#2. Fonti Storiche, Infrastruttura & Documenti (CLI)]] · [[#3. Ricerca Avanzata, Profili & Reverse Image Search]] · [[#4. Geolocalizzazione (Macro → Meso → Micro) & Chronolocation]] · [[#5. Regola di Verifica]]

---

## 1. Pipeline Rapida per Tipo di Indizio

| Cosa ti dà la challenge | Dove guardare per prima cosa |
| :--- | :--- |
| **Un dominio o sito web** | `dig` (TXT/MX/NS), **crt.sh** (sottodomini nei certificati TLS), **Wayback Machine** (versioni passate), `/robots.txt` e `/sitemap.xml` |
| **Un documento o file originale** | `exiftool -a -u -g1` (autore, software, date, coordinate GPS, commenti nascosti) |
| **Uno username / email / profilo** | Ricerca esatta tra virgolette `"username"`, GitHub/GitLab (email nei commit pubblici), social e forum |
| **Una foto di un luogo (GEOINT)** | Prima `exiftool` (magari ha GPS!), poi **Reverse Image Search** multi-motore su dettagli ritagliati, poi metodo **Macro → Meso → Micro** + **Overpass Turbo** |
| **Una foto da datare (Chronolocation)** | Metadati, orologi/manifesti/eventi visibili, **direzione/lunghezza ombre** (*SunCalc*), archivi meteo storici |

---

## 2. Fonti Storiche, Infrastruttura & Documenti (CLI)

```bash
# 1. Wayback Machine CDX API — elenca gli URL storici archiviati di un dominio
curl -s "https://web.archive.org/cdx/search/cdx?url=example.com/*&output=json&fl=timestamp,original,statuscode&collapse=urlkey&limit=25"

# 2. Certificate Transparency (crt.sh) — scopre sottodomini dai certificati TLS emessi
curl -s "https://crt.sh/?q=%25.example.com&output=json" | python3 -m json.tool | head -n 50

# 3. Record DNS pubblici (spesso TXT contiene indizi, token di verifica o vecchi servizi)
dig +short example.com TXT
dig +short example.com MX
dig +short example.com NS

# 4. Metadati completi di file, immagini o PDF scaricati
exiftool -a -u -g1 documento_pubblico.pdf
```

---

## 3. Ricerca Avanzata, Profili & Reverse Image Search

### Operatori di Ricerca (Dorks)
- `site:dominio.it` — limita i risultati a un dominio o sottodominio.
- `filetype:pdf` / `filetype:xlsx` — cerca documenti pubblici indicizzati.
- `"frase esatta"` — forza corrispondenza letterale (ottimo per username, citazioni, codici).
- `inurl:admin` / `intitle:"index of"` — restringe a percorsi o titoli specifici.

### Repository & Profili
- Controlla gli **snapshot storici** su `web.archive.org` anche per pagine eliminate, `robots.txt` e `sitemap.xml`.
- Nei repository Git pubblici (GitHub/GitLab), aggiungi `.patch` alla fine dell'URL di un commit per vedere subito l'indirizzo email dell'autore negli header Git.

### Reverse Image Search (usa sempre più motori!)
- **Google Lens:** fortissimo su monumenti, edifici noti, insegne, loghi, prodotti.
- **Yandex Images:** spesso il migliore su paesaggi, strade generiche, edifici europei/dell'Est e volti/architettura.
- **Bing Visual Search / TinEye:** utili per trovare la **prima apparizione cronologica** o versioni non ritagliate della stessa foto.
- **Trucco fondamentale:** non cercare solo la foto intera — **ritaglia un singolo elemento distintivo** (un'insegna, un campanile, uno stemma, un ponte, un mezzo pubblico).

---

## 4. Geolocalizzazione (Macro → Meso → Micro) & Chronolocation

Procedi sempre **dal generale al particolare**, restringendo l'area passo dopo passo:

1. **Macro (Paese / Continente):**
   - Lingua e alfabeto su cartelli e insegne.
   - Lato di guida (destra/sinistra), stile e colori delle targhe auto.
   - Segnaletica stradale, strisce pedonali, forma dei pali elettrici, prese, vegetazione e clima.
2. **Meso (Regione / Città):**
   - Toponimi, dialetti, prefissi telefonici sulle insegne, livrea di autobus/treni/taxi, loghi comunali, architettura tipica, orografia (montagne/mare sullo sfondo).
3. **Micro (Punto esatto di scatto):**
   - Incrocia i dettagli su **Google Maps / Street View**, immagini satellitari storiche (Google Earth) e **OpenStreetMap** tramite **Overpass Turbo** quando conosci due elementi vicini (es. un ponte a meno di 300m da una stazione):
     ```text
     [out:json][timeout:25];
     area["name"="Venezia"]->.searchArea;
     node["railway"="station"](area.searchArea)->.stations;
     way["bridge"="yes"](around.stations:300);
     out geom;
     ```
4. **Chronolocation (Data e Ora dello scatto):**
   - Determina l'orientamento geografico (Nord/Sud) da mappa/Street View, osserva **direzione e lunghezza delle ombre** e usa **SunCalc** per stimare fascia oraria/stagione.
   - Incrocia con lavori stradali, stagionalità della vegetazione, cartelloni di eventi o archivi meteo storici.

---

## 5. Regola di Verifica

> [!tip] Regola d'oro dell'OSINT
> Un singolo indizio è solo un'**ipotesi**, mai una prova: prima di consegnare coordinate, date o identità, conferma sempre il risultato con **almeno due riscontri indipendenti** (es. insegna + incrocio stradale + sagoma edificio su Street View).
