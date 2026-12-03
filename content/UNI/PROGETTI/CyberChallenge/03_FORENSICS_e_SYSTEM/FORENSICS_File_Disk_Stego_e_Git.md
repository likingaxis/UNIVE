---
tags:
  - digital-forensics
  - steganography
  - disk-image
  - memory-forensics
  - volatility
  - pdf-forensics
  - sleuthkit
  - git-forensics
  - magic-bytes
---

# 💾 Forensics – File, Stego, PDF, Memory Dump, Disk & Git

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Hai un **file sconosciuto o corrotto**, un'**immagine (`.png`/`.jpg`/`.bmp`)**, un **audio (`.wav`/`.mp3`)**, un **PDF sospetto**, un **memory dump (`.raw`/`.vmem`/`.dmp`)**, un'**immagine disco/DVD (`.img`/`.dd`/`.iso`)** o una cartella **`.git/`**.

**Mappa rapida:** [[#1. Che file hai davanti? (Routing Immediato)]] · [[#2. Triage File Singolo, Magic Bytes & Carving]] · [[#3. Steganografia (Immagini & Audio)]] · [[#4. PDF & Memory Forensics (`Volatility 3`)]] · [[#5. Immagini Disco & DVD ISO (SleuthKit & Mount Read-Only)]] · [[#6. Git Forensics (`.git/`)]] · [[#7. Errori Comuni da Evitare]]

---

## 1. Che file hai davanti? (Routing Immediato)

| Artefatto | Strumenti immediati in ordine |
| :--- | :--- |
| **File sconosciuto o `file` dice `data`** | `xxd -l 64` + `xxd \| tail` → confronta con la tabella Magic Bytes (header corrotto? dati dopo EOF?) |
| **Immagine `.png` / `.bmp`** | `exiftool` → `strings` → `pngcheck -v` → `binwalk` → `zsteg -a` |
| **Immagine `.jpg` / `.jpeg`** | `exiftool` → `strings` → `binwalk` → `steghide info` / `stegseek` |
| **Audio `.wav` / `.mp3`** | `exiftool` → `binwalk` → **Audacity / Sonic Visualiser** (vista *Spectrogram*) |
| **Documento `.pdf` sospetto** | `exiftool` → `pdftotext` → `pdfimages -all` → `qpdf --qdf` + `strings`/`grep` |
| **Memory dump `.raw`/`.vmem`/`.dmp`** | `vol -f mem.raw windows.pslist` → `cmdline` → `filescan` → `dumpfiles` |
| **Immagine disco `.img`/`.dd` o DVD `.iso`** | `file` → `mmls` → `fls -o <Start> -r -p` → `icat` (per DVD video: `lsdvd` / `mplayer`) |
| **Cartella `.git/`** | `git log --all --graph --oneline` → `git log --all -p` → `git reflog --all` → `git fsck --unreachable` |

---

## 2. Triage File Singolo, Magic Bytes & Carving

```bash
sha256sum mystery.bin                   # Integrità dell'evidenza originale
file mystery.bin                        # Tipo reale dedotto dai magic bytes
xxd -l 128 mystery.bin                  # Controlla i primi 128 byte in hex (header)
xxd mystery.bin | tail                  # Controlla dati accodati a fine file (dopo EOF)
exiftool -a -u -g1 mystery.png          # Tutti i metadati: commenti, autore, software, GPS
strings -n 6 mystery.png | grep -iE "flag|ccit|pass"
strings -e l -n 6 mystery.bin           # Stringhe UTF-16LE (artefatti Windows)
binwalk mystery.png                     # Cerca firme di file incorporati (senza estrarre subito)
binwalk -e -C ./extracted mystery.png   # Estrae file nascosti in una cartella dedicata
foremost -i mystery.bin -o ./out/       # File carving alternativo
pngcheck -v mystery.png                 # Verifica integrità e CRC dei chunk PNG
```

### Tabella Magic Bytes Essenziali (per riconoscere o riparare header corrotti)
| Formato | Magic Bytes iniziali (Hex) | Struttura & Indizi se l'header è corrotto |
| :--- | :--- | :--- |
| **PNG** | `89 50 4E 47 0D 0A 1A 0A` | Chunk `IHDR` al byte 12, poi `IDAT`/`tEXt`, termina con `IEND` |
| **JPEG** | `FF D8 FF` | Segmenti `FF xx` (`APP0`/`APP1` EXIF), termina con `FF D9` (`EOI`) |
| **GIF** | `47 49 46 38 39 61` (`GIF89a`) | Header ASCII leggibile (`GIF87a` o `GIF89a`), termina con `3B` |
| **PDF** | `25 50 44 46 2D` (`%PDF-`) | Oggetti `obj ... endobj`, `xref`, termina con `%%EOF` |
| **ZIP / DOCX / JAR** | `50 4B 03 04` (`PK\x03\x04`) | Central Directory finale (`PK\x01\x02` / `PK\x05\x06`) in fondo al file |
| **GZIP** | `1F 8B 08` | Spesso accodato o dentro stream compressi |
| **ELF (Linux bin)** | `7F 45 4C 46` (`\x7fELF`) | Header eseguibile Linux |

---

## 3. Steganografia (Immagini & Audio)

### Immagini PNG / BMP
```bash
# Analizza automaticamente tutti i bit-plane LSB (RGB/Alpha) e stringhe nascoste
zsteg -a image.png
```
- Controlla sempre se l'altezza nell'header `IHDR` del PNG è stata ridotta per nascondere la parte inferiore dell'immagine (`pngcheck -v` spesso segnala incongruenze di CRC o dimensioni).

### Immagini JPEG
```bash
steghide info image.jpg
steghide extract -sf image.jpg                        # Prova prima con password vuota (Invio)
stegseek image.jpg /usr/share/wordlists/rockyou.txt   # Verifica rapidissima con wordlist
```

### Audio WAV / MP3
- Apri il file in **Audacity** (menu traccia → *Spectrogram*) o **Sonic Visualiser**: spesso testi o flag sono disegnati nelle alte frequenze.
- Controlla comunque `exiftool` (tag ID3/commenti), `strings` e `binwalk` (file accodati).

---

## 4. PDF & Memory Forensics (`Volatility 3`)

### PDF Sospetti (testo bianco su bianco, immagini o stream compressi nascosti)
```bash
pdftotext doc.pdf -                                      # Estrae tutto il testo (anche nascosto/bianco)
pdfimages -all doc.pdf ./pdf_imgs/                       # Estrae tutte le immagini originali incorporate
qpdf --qdf --object-streams=disable doc.pdf out_qdf.pdf  # Decomprime stream PDF leggibili con grep/strings
```

### Memory Dump (`.raw` / `.vmem` / `.dmp`)
```bash
vol -f mem.raw windows.pslist                            # Lista processi attivi
vol -f mem.raw windows.cmdline                           # Argomenti CLI dei processi
vol -f mem.raw windows.filescan | grep -iE "flag|secret|desktop"
vol -f mem.raw windows.dumpfiles --virtaddr <OFFSET>
```

---

## 5. Immagini Disco & DVD ISO (SleuthKit & Mount Read-Only)

> [!warning] Regola forense: mai modificare l'immagine originale
> Lavora sempre su una **copia** oppure in **sola lettura (`ro`)**. Su `ext3`/`ext4` aggiungi `noload` per evitare il replay del journal. I tool di **The Sleuth Kit** (`mmls`, `fsstat`, `fls`, `icat`) leggono il filesystem direttamente senza montarlo.

```bash
# 1. Verifica se c'è una tabella partizioni (MBR/GPT) o direttamente un filesystem
file evidence.img
mmls evidence.img

# Supponiamo che la partizione inizi al settore 2048 (settori da 512 byte):
# 2. Dettagli del filesystem (tipo, dimensione blocchi, volume)
fsstat -o 2048 evidence.img

# 3. Lista ricorsiva di TUTTI i file (i file cancellati sono marcati con '*')
fls -o 2048 -r -p evidence.img

# 4. Lista SOLO i file cancellati
fls -o 2048 -r -d -p evidence.img

# 5. Estrai un file (anche cancellato) tramite il suo inode (es. inode 1542)
icat -o 2048 evidence.img 1542 > recovered_file.bin

# 6. Mount sicuro in sola lettura (offset in byte = Start * 512 = 2048 * 512 = 1048576)
mkdir -p /mnt/forensic_ro
sudo mount -o loop,ro,noexec,nodev,nosuid,offset=1048576 evidence.img /mnt/forensic_ro
# Su partizioni ext3/ext4 aggiungi noload:
# sudo mount -o loop,ro,noexec,nodev,nosuid,noload,offset=1048576 evidence.img /mnt/forensic_ro

# Se hai una ISO di un DVD con titoli/tracce video nascoste fuori dal menu:
lsdvd dvd.iso
mplayer dvd://4 -dvd-device dvd.iso    # (oppure VLC -> Riproduzione -> Titolo)
```

---

## 6. Git Forensics (`.git/`)

### Come funziona `.git/` in 10 secondi
Git salva tutto come oggetti identificati da hash dentro `.git/objects/`:
- **`blob`**: contenuto puro di un file (senza nome).
- **`tree`**: directory (mappa nomi file → hash di `blob`/altri `tree`).
- **`commit`**: punta a un `tree` + autore, messaggio e commit parent.
- **`reflog` (`.git/logs/`)**: registro locale di dove si è spostato `HEAD` (conserva vecchi commit anche dopo `git reset --hard` o `git commit --amend`!).

### Comandi Forensi Completi (in ordine)
```bash
# Lavora su una copia se vuoi stare tranquillo!
# 1. Mappa completa di TUTTI i branch, tag e stash (mai fare solo 'git log' senza --all!)
git log --all --graph --oneline --decorate
git branch -a
git tag
git stash list

# 2. Tutti i diff nella cronologia (rivela segreti committati e poi cancellati)
git log --all -p
git log --all --stat

# 3. Solo i commit che hanno eliminato file
git log --all --diff-filter=D --summary

# 4. Cerca una stringa ("flag", "SECRET_KEY", "password") in TUTTA la storia
git log --all -S "SECRET_KEY" -p

# 5. Ispeziona un commit specifico o recupera una vecchia versione di un file
git show <commit_hash>
git show <commit_hash>:percorso/del/file.txt

# 6. Reflog e oggetti orfani / dangling (non più puntati da alcun branch)
git reflog --all
git fsck --full --no-reflogs --unreachable --lost-found
git cat-file -t <hash>    # mostra tipo: commit, tree, blob, tag
git cat-file -p <hash>    # mostra contenuto leggibile

# 7. Se gli oggetti sono impacchettati in .pack invece che sciolti in .git/objects/xx/
git verify-pack -v .git/objects/pack/pack-*.idx
```

---

## 7. Errori Comuni da Evitare

- **Fermarsi se `file` stampa `data`:** controlla `xxd -l 64` e `xxd | tail` — spesso sono corrotti solo i primi 4–8 byte del magic header (es. manca `89 50 4E 47` ma c'è `IHDR` al byte 12).
- **Fidarsi ciecamente di `binwalk`:** dati compressi o casuali possono generare falsi positivi di firme brevi; verifica sempre offset e coerenza dei file estratti.
- **Fare `git log` senza `--all`:** perdi branch secondari, tag e commit staccati; controlla sempre anche `git stash list`, `git reflog --all` e `git fsck --unreachable`.
