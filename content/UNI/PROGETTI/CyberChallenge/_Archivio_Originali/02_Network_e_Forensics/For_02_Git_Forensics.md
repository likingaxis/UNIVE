---
tags:
  - digital-forensics
  - git
  - source-code-audit
  - artifacts
---

# 🌿 For 02 – Git Forensics

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Capire l'architettura interna della directory `.git/` (oggetti `blob`, `tree`, `commit`, `tag`, `HEAD`, `index` e `reflog`) e applicare i comandi forensi per ricostruire file modificati, eliminati, branch nascosti e oggetti `dangling`.

---

## 1. Segnali nel codice o negli artefatti

Durante un audit o un'analisi forense, la presenza di una directory `.git/` merita sempre un esame approfondito:

- **Cartella `.git/` inclusa in un archivio, container Docker o web root:** può contenere l'intera storia dei commit, file cancellati o credenziali committate per errore e poi rimosse con un commit successivo.
- **Cronologia apparentemente vuota o lineare:** la presenza di commit passati in altri branch, tag, stash o reflog non visibili con un semplice `git log`.
- **Riferimenti a commit non raggiungibili:** oggetti presenti in `.git/objects/` ma non puntati da nessun branch attivo (es. dopo `git reset --hard` o `git commit --amend`).

---

## 2. Meccanismo tecnico

Git è un **content-addressable filesystem**: ogni elemento è memorizzato in `.git/objects/` identificato dall'hash SHA-1 (o SHA-256) del proprio contenuto compresso con zlib.

### I quattro tipi di oggetti Git
1. **`blob`:** memorizza il contenuto puro di un file (senza nome né permessi).
2. **`tree`:** mappa nomi di file, permessi e riferimenti a `blob` o altri `tree` (rappresenta una directory).
3. **`commit`:** punta a un `tree` radice, contiene autore, data, messaggio e l'hash del/dei `commit` genitori (*parent*).
4. **`tag` (annotated):** punta a un oggetto (di solito un commit) aggiungendo nome, autore e messaggio del tag.

### Riferimenti e stato locale
- **`.git/HEAD`:** indica il branch corrente (es. `ref: refs/heads/main`) o un commit specifico (*detached HEAD*).
- **`.git/refs/`:** contiene i puntatori a branch (`heads/`), tag (`tags/`) e remoti (`remotes/`).
- **`.git/logs/` (`reflog`):** registro locale degli spostamenti di `HEAD` e dei branch (preziosissimo in forensics perché conserva gli hash precedenti anche dopo `rebase` o `reset`).
- **`.git/index`:** file binario della staging area (*Working Tree* vs *Index* vs *HEAD*).
- **`.git/objects/pack/`:** quando Git esegue `gc` o trasferisce oggetti, li comprime in file `.pack` con relativo indice `.idx`.

---

## 3. Flusso di analisi

1. **Verifica l'integrità e lavora in copia:** copia la directory `.git/` (o l'intero repo) prima di eseguire qualsiasi comando che potrebbe alterare reflog o index; verifica lo stato con `git status` e `git branch -a`.
2. **Esplora tutti i riferimenti visibili:** controlla tutti i branch, tag e stash (`git log --all --oneline`, `git tag`, `git stash list`).
3. **Analizza i diff storici:** cerca cosa è stato aggiunto e poi cancellato nei commit precedenti (`git log --all -p` o `git log --diff-filter=D --summary`).
4. **Ispeziona il reflog:** controlla spostamenti recenti non più visibili nei branch (`git reflog --all`).
5. **Cerca oggetti orfani (`dangling` / `unreachable`):** usa `git fsck --full --unreachable` per trovare commit, tree o blob non più referenziati ma ancora presenti in `.git/objects/`, e leggili con `git cat-file -p <hash>`.

---

## 4. Esempi didattici / Comandi di ispezione

### Esplorazione completa della cronologia e dei file eliminati
```bash
# 1. Grafico compatto di TUTTI i branch, tag e riferimenti
git log --all --graph --oneline --decorate

# 2. Mostra tutte le patch (diff) nella storia di tutti i branch
git log --all -p

# 3. Trova solo i commit che hanno eliminato file
git log --all --diff-filter=D --summary

# 4. Ispeziona un singolo commit o recupera una vecchia versione di un file
git show <commit_hash>
git show <commit_hash>:path/del/file.txt
```

### Analisi di oggetti interni, `reflog`, `stash` e oggetti `dangling`
```bash
# 5. Verifica stash salvati e reflog locale
git stash list
git reflog --all

# 6. Individua oggetti non referenziati (dangling blobs / commits)
git fsck --full --no-reflogs --unreachable --lost-found

# 7. Ispeziona tipo e contenuto di qualsiasi oggetto Git tramite il suo hash
git cat-file -t <hash>   # stampa il tipo: commit, tree, blob, tag
git cat-file -p <hash>   # stampa il contenuto leggibile (pretty-print)

# 8. Cerca una stringa in tutta la storia dei commit (pickaxe search)
git log --all -S "SECRET_KEY" -p
```

### Lettura di un `.pack` file (se gli oggetti non sono sciolti in `.git/objects/xx/`)
```bash
# Lista tutti gli oggetti contenuti dentro un packfile
git verify-pack -v .git/objects/pack/pack-*.idx
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** eseguire solo `git log` senza `--all`, perdendo così commit su altri branch, tag o rami orfani.
  - **Buona pratica:** usare sempre `git log --all` insieme a `git reflog --all` e `git fsck --unreachable`.
- **Errore comune (sviluppo):** rimuovere un segreto committato per errore semplicemente facendo un nuovo commit di cancellazione (`git rm segreto && git commit`).
  - **Buona pratica (mitigazione):** in Git i vecchi commit restano accessibili nella storia! Se un segreto viene committato e pushato, va **immediatamente revocato e ruotato**; per ripulire la storia locale prima della pubblicazione si usano strumenti dedicati come `git filter-repo` (non il vecchio `filter-branch`), seguiti da pulizia delle ref e garbage collection.
- **Errore comune (deployment):** includere la cartella `.git/` nelle immagini Docker di produzione o nella document root dei server web (`.gitignore` non blocca l'accesso web a `.git/`!).
  - **Buona pratica:** escludere `.git/` tramite `.dockerignore` e regole del web server (es. `location ~ /\.git { deny all; }` su Nginx) o pubblicare solo artefatti di build.
