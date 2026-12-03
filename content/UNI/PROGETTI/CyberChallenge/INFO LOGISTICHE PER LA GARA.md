---
tags:
  - ctf
  - smd-cyber-challenge-2026
  - logistica
---

# 🏁 SMD Cyber Challenge 2026 — Info & Credenziali

← Torna a [[00_INDEX_GARA]]

> [!danger] Regole critiche (rischio squalifica)
> - **OBS Studio obbligatorio:** su macchina **host** (non VM), **intero schermo**, **orario di sistema visibile**, avviato **prima delle 10:00** e fermato **dopo le 15:00**.
> - **Hash SHA256 entro 10 minuti dalla fine (15:10):** caricare subito il file con l'hash sul link personale.
> - **Zero AI esterne:** vietati chatbot esterni, Copilot/estensioni AI, AI mode nei browser. Non espandere/abusare dell'AI Overview nei motori di ricerca. Unica AI consentita: il **chatbot dedicato** dell'evento.
> - **VPN & Credenziali:** profilo WireGuard strettamente personale (1 dispositivo alla volta — non attivarlo insieme su host e VM). Non condividere credenziali fuori dal team e **non fare `git push` pubblico di questo file**.
> - **Docker:** usare il **registry locale** configurato nei file allegati delle challenge (non rimuoverlo).

---

## 👥 Team & Orari

| Campo | Dettaglio |
| :--- | :--- |
| **Nome Team** | `Gli Struffoli 2.0` |
| **Numero Team** | `55` *(ID area riservata: `1055`)* |
| **Location** | Centro Selezione dell'Aeronautica Militare — Guidonia |
| **Come arrivare** | https://smdcyberchallenge.cybersecnatlab.it/come-arrivare |
| **Ultima navetta** | **09:00** dalla stazione di Guidonia Montecelio |
| **Registrazione** | Ritiro badge + buono pasto al banco |
| **Gara** | **10:00 – 15:00** (5 ore) |
| **Upload SHA256** | **Entro le 15:10** |
| **Premiazione & Ritorno** | Dopo le 15:00 — fine max **18:00** (navette disponibili al termine) |

---

## 📶 Rete & VPN

### Wi-Fi di gara
- **SSID:** `SMDCC 2026`
- **Password:** `H4ve_fun!`

### WireGuard VPN
- **Download/Install:** https://www.wireguard.com/install/
- **Test connessione (dopo aver attivato la VPN):** https://check.challs.smdcyberchallenge.cybersecnatlab.it/

```bash
# Linux — attivazione/disattivazione dalla cartella del file profile.conf
chmod 600 ./profile.conf
sudo wg-quick up ./profile.conf
sudo wg-quick down ./profile.conf
```

---

## 🔐 Piattaforme & Credenziali

> [!info] Accesso disponibile solo con **Wi-Fi `SMDCC 2026` + VPN attiva**.

### Piattaforma CTF (condivisa col Team 55)
- **URL:** https://ctf.smdcyberchallenge.cybersecnatlab.it
- **Email:** `team55.smdcyberchallenge@cybersecnatlab.it`
- **Password:** `355a409c1e53e087ebc8`

### Chatbot AI dedicato (personale)
- **URL:** https://chat.smdcyberchallenge.cybersecnatlab.it/
- **Email:** `luca.gugliotta567@gmail.com`
- **Password:** `34e470271a3afb3a190c`

---

## 🎥 Procedura OBS & Upload SHA256

- **Link personale di caricamento (solo da Wi-Fi locale):**
  https://cloud.smdcyberchallenge.cybersecnatlab.it/s/REQHWrNMsmHRW3Y

### Sequenza alle 15:00
1. Ferma la registrazione OBS **solo dopo le 15:00**.
2. Calcola subito l'hash SHA256 del file video:

```powershell
# Windows (PowerShell)
(Get-FileHash -Path ".\nome_video.mkv" -Algorithm SHA256).Hash | Out-File -FilePath "hash.txt" -Encoding ascii
```

```cmd
:: Windows (CMD alternativo — attenzione: stampa 3 righe con testo extra, preferisci PowerShell sopra)
certutil -hashfile "nome_video.mkv" SHA256 > hash.txt
```

```bash
# Linux
sha256sum nome_video.mkv > hash.txt
```

3. Carica `hash.txt` sul link personale **entro le 15:10**.
4. Carica il file video allo stesso link **solo quando l'organizzazione annuncia il tuo batch**.

---

## 🆘 Supporto & Discord

- **Server Discord:** https://discord.gg/haYNvxEyN
- **Canale auth:** `#🎫-auth-token`
- **Token personale:** `62f79368ba548f3b589c64c0806b4d67`
- **Ticket:** `#🆘-tickets`
- **Email alternativa:** `smdcyberchallenge@cybersecnatlab.it`