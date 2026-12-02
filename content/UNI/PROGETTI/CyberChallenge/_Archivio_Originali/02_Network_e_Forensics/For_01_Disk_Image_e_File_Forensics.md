---
tags:
  - digital-forensics
  - disk-image
  - sleuthkit
  - metadata
  - magic-bytes
---

# 💾 For 01 – Disk Image e File Forensics

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Apprendere i principi di acquisizione e analisi non distruttiva di immagini disco (mount read-only e **The Sleuth Kit** `fls`/`icat`), ispezione dei metadati (`exiftool`), struttura binaria dei file (header, chunk, magic bytes) con `file`, `xxd` e `binwalk`.

---

## 1. Segnali nel codice o negli artefatti

Durante l'analisi di un file singolo o di un'immagine disco (`.dd`, `.raw`, `.img`, `.E01`):

- **Mismatch tra estensione e formato reale:** file `.jpg` o `.bin` che in realtà contengono archivi ZIP, script o PDF.
- **Dimensioni anomale:** un'immagine di pochi pixel che pesa diversi megabyte può contenere dati accodati dopo il marcatore di fine file (`EOF` / `IEND` / `EOI`) o chunk extra.
- **Metadati ricchi:** campi `Author`, `Software`, `Comment`, `GPSLatitude`/`GPSLongitude`, date di creazione/modifica incoerenti.
- **File cancellati su filesystem:** file assenti in un `ls` dopo il mount ma ancora presenti nelle tabelle degli inode o nello spazio non allocato (*unallocated space*).

---

## 2. Meccanismo tecnico

### Integrità delle evidenze e Mount Read-Only
In digital forensics vige il principio di **immutabilità della prova**:
1. Si calcola l'hash crittografico (`sha256sum`) del file originale.
2. Si lavora su una copia oppure montando l'immagine con opzioni che impediscono qualsiasi scrittura sul filesystem (`-o ro,noexec,nodev,nosuid,noload` per ext4, dove `noload` evita persino il replay del journal su disco).

### The Sleuth Kit (TSK)
TSK consente di analizzare filesystem (ext2/3/4, FAT, NTFS) **senza doverli montare**, leggendo direttamente strutture come partizioni, superblock e tabelle inode:
- `mmls`: mostra la tabella delle partizioni (MBR/GPT) e l'offset di inizio (in settori) di ciascuna partizione.
- `fsstat`: mostra dettagli del filesystem (dimensione blocco, tipo, volumi).
- `fls`: elenca file e directory, inclusi quelli cancellati (marcati con `*`).
- `icat`: estrae su stdout il contenuto grezzo associato a uno specifico inode (anche se cancellato, finché i blocchi dati non vengono sovrascritti).

### Header, Magic Bytes e Struttura dei File
I sistemi operativi Unix e gli analizzatori identificano i file tramite i **magic bytes** iniziali e la struttura interna dei container:
| Formato | Magic Bytes iniziali (Hex) | Note strutturali chiave |
| :--- | :--- | :--- |
| **PNG** | `89 50 4E 47 0D 0A 1A 0A` | Composto da chunk (`IHDR`, `IDAT`, `tEXt`, `IEND`). I chunk hanno lunghezza + tipo + dati + CRC32 |
| **JPEG** | `FF D8 FF` | Segmenti marcati `FF xx` (`APP0`/`APP1` EXIF), termina con `FF D9` (`EOI`) |
| **PDF** | `25 50 44 46 2D` (`%PDF-`) | Struttura a oggetti (`obj ... endobj`), stream compressi (`FlateDecode`), `xref` e `%%EOF` |
| **ZIP / DOCX / JAR** | `50 4B 03 04` (`PK\x03\x04`) | Local file headers + Central Directory finale (`PK\x01\x02` / `PK\x05\x06`) |
| **ELF (Linux bin)** | `7F 45 4C 46` (`\x7fELF`) | Header ELF seguito da program/section headers |

---

## 3. Flusso di analisi

1. **Hashing iniziale:** calcola `sha256sum artifact` per verificare l'integrità.
2. **Identificazione del tipo:** esegui `file artifact` e ispeziona i primi byte con `xxd artifact | head`.
3. **Analisi file singolo:**
   - Estrai metadati completi: `exiftool -a -u -g1 artifact`.
   - Cerca file concatenati o compressi all'interno: `binwalk artifact` (e `binwalk -e` se emergono firme multiple).
   - Cerca stringhe leggibili ASCII/UTF-16: `strings -n 6 artifact`.
4. **Analisi immagine disco:**
   - Verifica se l'immagine contiene una tabella delle partizioni (`mmls disk.img`) o direttamente un filesystem (`file disk.img`).
   - Se partizionata, annota il settore di partenza (`Start`) della partizione e passa `-o <Start>` ai tool TSK oppure calcola `offset = Start * 512` per il `mount -o loop,ro,offset=...`.
   - Elenca tutti i file (inclusi eliminati) con `fls -r -p` ed estrai quelli d'interesse con `icat`.

---

## 4. Esempi didattici / Comandi di ispezione

### Analisi di un'immagine disco con SleuthKit e Mount Read-Only
```bash
# 1. Calcolo hash e ispezione tabella partizioni
sha256sum evidence.img
mmls evidence.img

# Supponiamo che la partizione Linux inizi al settore 2048 (settori da 512 byte)
# 2. Lista ricorsiva di tutti i file, inclusi quelli cancellati (*)
fls -o 2048 -r -p evidence.img

# 3. Solo file cancellati
fls -o 2048 -r -d -p evidence.img

# 4. Estrazione di un file tramite il suo numero di inode (es. inode 1542)
icat -o 2048 evidence.img 1542 > recovered_file.bin

# 5. Mount sicuro in sola lettura (2048 * 512 = 1048576)
mkdir -p /mnt/forensic_ro
sudo mount -o loop,ro,noexec,nodev,nosuid,offset=1048576 evidence.img /mnt/forensic_ro
```

### Ispezione file, header e chunk (PNG/ZIP/PDF)
```bash
# Tipo file e primi 128 byte in esadecimale
file mystery.bin
xxd -l 128 mystery.bin

# Metadati dettagliati per gruppo
exiftool -a -u -g1 mystery.png

# Scansione firme interne senza estrarre subito
binwalk mystery.png

# Verifica integrità struttura chunk PNG (se disponibile pngcheck)
pngcheck -v mystery.png
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** montare un'immagine disco in lettura/scrittura (`mount -o loop`) alterando timestamp `atime` o eseguendo replay del journal `ext4`.
  - **Buona pratica:** usare sempre `-o ro,noexec,nodev,nosuid` (e `noload` su ext3/4), oppure preferire tool userspace non intrusivi come **The Sleuth Kit**.
- **Errore comune:** fermarsi quando `file` dice `data` a causa dei primi byte corrotti.
  - **Buona pratica:** ispezionare con `xxd` sia l'inizio che la fine del file (es. un PNG senza magic byte iniziale avrà comunque `IHDR` al byte 12 e `IEND` alla fine; uno ZIP avrà la Central Directory `PK` in fondo).
- **Errore comune:** fidarsi del risultato di `binwalk` senza verificare i falsi positivi.
  - **Buona pratica:** controllare sempre l'entropia e gli offset riportati da `binwalk`: sequenze casuali o dati compressi possono generare occasionali falsi match di firme brevi.

> [!tip] Approfondimento sui repository
> Se dentro un'immagine disco o un server web trovi una cartella `.git/`, consulta [[For_02_Git_Forensics]] per l'analisi della cronologia e degli oggetti interni.
