---
tags:
  - web-security
  - file-upload
  - path-traversal
  - code-review
---

# 📁 Web 03 – File Upload e Path Handling

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Analizzare i rischi legati al caricamento di file e alla costruzione di percorsi sul filesystem (Path Traversal, esecuzione non intenzionale di script caricati, bypass dei controlli su MIME type ed estensione), concentrandosi su auditing e strategie architetturali sicure.

---

## 1. Segnali nel codice o negli artefatti

Cerca questi campanelli d'allarme quando ispezioni endpoint di upload, download o lettura file:

- **Uso diretto del nome file fornito dal client:**
  - `file.filename` passato direttamente a `os.path.join(UPLOAD_DIR, file.filename)` o `move_uploaded_file(..., $dir . $_FILES['f']['name'])`.
  - Attenzione anche a Python: se il secondo argomento di `os.path.join("/app/uploads", "/etc/passwd")` inizia con `/`, Python **scarta completamente** il prefisso `/app/uploads`!
- **Controlli deboli sul tipo di file:**
  - Validazione basata sull'header `Content-Type` (`$_FILES['f']['type']` o `file.content_type`) invece che sul contenuto reale: quell'header è interamente dichiarato dal client.
  - Filtri a **blacklist** sulle estensioni (es. bloccare `.php` dimenticando varianti o configurazioni del web server).
  - Uso di `str_replace("../", "", $path)` in modo non ricorsivo invece della canonicalizzazione del percorso.
- **Servizio dei file caricati dalla stessa document root:**
  - File salvati dentro una directory pubblica dove il web server (Apache/Nginx/PHP-FPM) interpreta automaticamente script lato server.

---

## 2. Meccanismo tecnico

### Path Traversal e Canonicalizzazione
Un percorso di file può contenere sequenze relative (`.`, `..`), separatori multipli o link simbolici. Se un'applicazione concatena input utente a una directory base senza risolvere il percorso reale, l'accesso può uscire dalla directory prevista (*directory confinement failure*).

La verifica corretta richiede due passaggi inderogabili:
1. **Risoluzione canonica** del percorso base e del percorso finale (risolvendo `..` e symlink, es. `Path.resolve()` in Python o `realpath()` in PHP).
2. **Confronto strutturale di prefisso** sui path risolti (es. `target.is_relative_to(base_dir)` in Python 3.9+ o `os.path.commonpath`), **non** un semplice controllo testuale su stringhe come `startswith` senza separatore finale (che fallirebbe distinguendo `/app/uploads` da `/app/uploads_privati`).

### Rischi nel File Upload
Quando un utente carica un file, possono verificarsi tre classi di problemi:
1. **Esecuzione di codice lato server (RCE):** se il file mantiene un'estensione eseguibile dal server web o da un interprete locale ed è accessibile via HTTP.
2. **Content Sniffing / Stored XSS:** file HTML, SVG (che supportano `<script>`) o XML serviti con `Content-Type` interpretabile dal browser sullo stesso dominio dell'applicazione.
3. **Sovrascrittura file o Zip Slip:** archivi ZIP/TAR estratti senza controllare che le entry interne non contengano `../` nel nome (sovrascrivendo file di sistema o configurazione durante l'estrazione).

---

## 3. Flusso di analisi

1. **Individua tutti i punti di I/O su filesystem:** cerca `open()`, `send_file()`, `readfile()`, `include`/`require`, `tarfile.extractall()`, `zipfile.extractall()`.
2. **Traccia l'origine del `filename` o `path`:** verifica se viene generato dal server (es. `uuid4()`) o derivato dall'input HTTP.
3. **Analizza l'ordine delle operazioni:**
   - I controlli avvengono prima del salvataggio definitivo su disco?
   - Il nome file viene sanificato prima di costruire il path?
4. **Controlla la configurazione del web server:** verifica file `.htaccess`, `nginx.conf` o regole di routing statico per capire quali estensioni vengono eseguite vs servite come byte grezzi.
5. **Verifica la gestione di archivi compressi:** se l'app scompatta `.zip` o `.tar`, controlla se valida ogni singolo membro prima di scriverlo su disco.

---

## 4. Esempi didattici / Comandi di ispezione

### Path Handling sicuro in Python (`pathlib`)
```python
from pathlib import Path
from flask import abort, send_file

BASE_DIR = Path("/srv/app/public_files").resolve()

def serve_document_secure(requested_name: str):
    # 1. Rifiuta nomi vuoti o percorsi assoluti espliciti
    if not requested_name or Path(requested_name).is_absolute():
        abort(400)

    # 2. Costruisci e risolvi il percorso canonico (include eventuali symlink)
    candidate = (BASE_DIR / requested_name).resolve()

    # 3. Verifica che il percorso risolto sia strettamente contenuto in BASE_DIR
    if not candidate.is_relative_to(BASE_DIR) or not candidate.is_file():
        abort(403)

    return send_file(candidate, as_attachment=True)
```

### Gestione sicura di un File Upload in Python
```python
import uuid
from pathlib import Path
from PIL import Image  # Esempio per verifica strutturale di un'immagine

UPLOAD_DIR = Path("/srv/app/uploads_isolated").resolve()
ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg"}

def save_uploaded_image_secure(file_storage) -> Path:
    original_ext = Path(file_storage.filename or "").suffix.lower()
    if original_ext not in ALLOWED_EXTENSIONS:
        raise ValueError("Estensione non consentita")

    # Genera un nome casuale lato server: elimina path traversal e collisioni
    safe_name = f"{uuid.uuid4().hex}{original_ext}"
    dest_path = (UPLOAD_DIR / safe_name).resolve()

    # Verifica contenuto reale del file (non solo Content-Type o magic bytes iniziali)
    try:
        img = Image.open(file_storage.stream)
        img.verify()  # Controlla integrità della struttura immagine
    except Exception as exc:
        raise ValueError("File non valido o corrotto") from exc

    file_storage.stream.seek(0)
    file_storage.save(dest_path)
    return dest_path
```

### Verifica rapida in PHP con `realpath`
```php
<?php
$baseDir = realpath('/var/www/storage');
$file = basename($_GET['file'] ?? ''); // Rimuove componenti di directory
$target = realpath($baseDir . DIRECTORY_SEPARATOR . $file);

if ($target === false || !str_starts_with($target, $baseDir . DIRECTORY_SEPARATOR)) {
    http_response_code(403);
    exit('Access denied');
}
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** usare una blacklist di estensioni (`[".php", ".exe"]`) o fidarsi di `Content-Type`.
  - **Buona pratica:** applicare sempre una **whitelist stretta** delle estensioni ammesse e validare il contenuto reale tramite parser dedicati o libreria `libmagic` (`python-magic`), idealmente ricodificando le immagini caricate (re-encoding elimina anche eventuali metadati o payload nascosti).
- **Errore comune:** conservare il nome originale del file sul filesystem locale.
  - **Buona pratica:** rinominare sempre i file con identificativi generati dal server (UUID), mantenendo il nome originale solo come metadato nel database.
- **Errore comune:** servire file utente sullo stesso dominio dell'app con permessi di esecuzione.
  - **Buona pratica:** salvare gli upload fuori dalla document root, servirli tramite endpoint dedicato con header `Content-Disposition: attachment` e `X-Content-Type-Options: nosniff`, oppure su un dominio separato / object storage (S3).
- **Errore comune:** usare `startswith()` su stringhe non terminate da `/` (es. `/uploads` matcha anche `/uploads_secret`).
  - **Buona pratica:** usare `Path.is_relative_to()` (Python 3.9+) o aggiungere sempre `os.sep` dopo aver risolto il percorso canonico.

> [!tip] Nota forense sugli header dei file
> Per distinguere il formato reale di un file dalla sua estensione dichiarata durante un'analisi forense, consulta [[For_01_Disk_Image_e_File_Forensics]].
