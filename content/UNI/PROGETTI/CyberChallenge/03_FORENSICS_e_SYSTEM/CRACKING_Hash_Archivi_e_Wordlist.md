---
tags:
  - password-cracking
  - john
  - hashcat
  - hydra
  - hashid
  - wordlists
---

# 🔓 Cracking – Hash (`john`/`hashcat`), Archivi, Wordlist & Hydra

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Devi **identificare e crackare un hash** (`john` / `hashcat`), aprire un **`.zip` o `.7z` protetto da password**, **generare una wordlist mirata** (`cewl`, `crunch`, regole `john`), oppure fare **bruteforce di login (`hydra`)**.
>
> *Consiglio pratico:* applica sempre prima gli attacchi/regole più veloci, poi quelli più pesanti.

**Mappa rapida:** [[#1. Wordlist Utili su Kali / Linux]] · [[#2. Identificazione Hash (`hashid` & `/etc/shadow`)]] · [[#3. `john`, `hashcat` & Archivi Protetti (`.zip` / `.7z` / `shadow`)]] · [[#4. Generazione Wordlist & Custom Rules (`crunch`, `cewl`, `john`)]] · [[#5. Bruteforce Servizi & Form HTTP (`hydra`)]]

---

## 1. Wordlist Utili su Kali / Linux

- `/usr/share/wordlists/rockyou.txt` *(se è `.gz`, decomprimila con `gunzip`)*
- `/usr/share/seclists/Discovery/Web-Content/common.txt`
- `/usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt`

---

## 2. Identificazione Hash (`hashid` & `/etc/shadow`)

```bash
hashid <hashcode>
hashid -j <file_hash>                      # suggerisce direttamente il formato per John
john --list=formats | grep -i <nome_hash>  # cerca il nome esatto del formato in John
```
> *Tip:* Un hash esadecimale di 32 char tutto in **MAIUSCOLO** in ambiente Windows spesso indica **NTLM**.

### Prefissi standard in `/etc/shadow`
| Prefisso | Algoritmo |
| :--- | :--- |
| `$1$` | MD5 |
| `$2a$` / `$2y$` | Blowfish (bcrypt) |
| `$5$` | SHA-256 |
| `$6$` | SHA-512 |
| `$y$` | yescrypt |

---

## 3. `john`, `hashcat` & Archivi Protetti (`.zip` / `.7z` / `shadow`)

### Hash standard
```bash
# Cracking con formato specifico e wordlist
john --format=Raw-MD5 --wordlist=/usr/share/wordlists/rockyou.txt hash.txt

# Modalità single (prova varianti basate sullo username, veloce per password banali)
john --single hashList

# Filtro per lunghezza della password
john --min-length=3 --max-length=5 --wordlist=wordlist.txt hash.txt

# Mostra le password già trovate per quel file hash
john --show --format=Raw-MD5 hash.txt
```

### `hashcat` rapido (alternativa GPU/CPU a `john`)
```bash
hashcat -m 0 hash.txt /usr/share/wordlists/rockyou.txt      # MD5
hashcat -m 100 hash.txt /usr/share/wordlists/rockyou.txt    # SHA1
hashcat -m 1000 hash.txt /usr/share/wordlists/rockyou.txt   # NTLM (Windows)
hashcat -m 1400 hash.txt /usr/share/wordlists/rockyou.txt   # SHA256
```

### File `.zip` e `.7z` protetti
```bash
# ZIP
zip2john secret.zip > secret.zip.hash
john --wordlist=/usr/share/wordlists/rockyou.txt secret.zip.hash
# Alternativa diretta per ZIP:
fcrackzip -u -D -p /usr/share/wordlists/rockyou.txt secret.zip

# 7Z
7z2john backup.7z > backup.7z.hash
john --wordlist=/usr/share/wordlists/rockyou.txt backup.7z.hash
# Estrazione con password trovata:
7z x backup.7z -p'<PASSWORD>'
```

### `/etc/passwd` + `/etc/shadow` (`unshadow`)
Ricorda il formato di `/etc/passwd`: `nome:passhash:uid:gid:commento:/home:/bin/bash` (es. `root:x:0:0:root:/root:/bin/bash`).
```bash
unshadow passwd.txt shadow.txt > unshadowed.txt
john --wordlist=/usr/share/wordlists/rockyou.txt unshadowed.txt
```

---

## 4. Generazione Wordlist & Custom Rules (`crunch`, `cewl`, `john`)

```bash
# Combinazioni di caratteri (lunghezza da 7 a 10 usando solo A e B)
crunch 7 10 AB

# Estrae parole da un sito web (-d profondità, -m lunghezza minima)
cewl https://www.target.xyz -d 1 -m 5 -w targetWL.txt

# Genera varianti di username a partire da nome/cognome
username-anarchy -i names.txt > usernames.txt
```

### Regole Custom in `john` (`.conf`)
Crea un file `rules.conf`:
```ini
[List.Rules:E04]
c Az"202[0123456][!@#$%^&*]"
```
**Sintassi rapida regole John:**
- `c` = prima lettera maiuscola | `r c r` = ultima lettera maiuscola
- `A0"str"` = prefisso all'inizio | `Az"str"` = suffisso alla fine
- `^x` = aggiungi carattere `x` all'inizio | `$x` = aggiungi carattere `x` alla fine
- `[xyz]` = prova ognuno dei caratteri in quella posizione | `sXY` = sostituisci `X` con `Y`

```bash
# Esporta la wordlist generata applicando la regola:
john --wordlist=seasons.txt --config=rules.conf --rules=E04 --stdout > E04_passwords.list

# Oppure cracka direttamente applicando la regola:
john --wordlist=/path/to/wordlist --rules=Myrule <hashes_file>
```

---

## 5. Bruteforce Servizi & Form HTTP (`hydra`)

**Flag essenziali:** `-l` (singolo user) / `-L` (lista user) | `-p` (singola pass) / `-P` (lista pass) | `-t 4` (thread) | `-vV` (verbose) | `-s <porta>` | `-c 1` (1 connessione alla volta).

```bash
# Servizi standard (POP3, FTP, SSH)
hydra -L userlist.txt -P passwordfile.txt 192.168.20.10 pop3
hydra -t 4 -l EdoMan000 -P /usr/share/wordlists/rockyou.txt -vV 10.10.10.6 ftp

# HTTP POST Form (^USER^ e ^PASS^ sono i placeholder; F= stringa di errore login)
hydra -L users.txt -P passwords.txt target.lab -s 5000 http-post-form "/login:user=^USER^&pass=^PASS^:F=Login Failed" -V -c 1

# HTTP GET Form (credenziali nei parametri URL)
hydra -L users.txt -P passwords.txt target.lab -s 5000 http-get-form "/login?user=^USER^&pass=^PASS^:F=Login Failed" -V -c 1

# HTTP Basic/Digest Auth (senza form)
hydra -L users.txt -P passwords.txt target.lab -s 5000 http-get /loginpage -V -c 1
```
