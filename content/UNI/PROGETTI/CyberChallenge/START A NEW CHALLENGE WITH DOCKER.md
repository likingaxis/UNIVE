---
tags:
  - docker
  - cyberchallenge
  - workflow
  - quick-reference
---

# 🐳 Avviare una Challenge con Docker

← Torna a [[00_INDEX_GARA]]

> [!info] Quando usare questa guida
> Solo quando l'archivio `.zip` della challenge contiene un `docker-compose.yml` (Web, servizi di rete locali, multi-container). Per sfide basate su singoli file (`.pcap`, immagini disco, binari, script Python, OSINT) **non** serve Docker.

> [!warning] Regole critiche Docker in gara
> - **Non rimuovere** la configurazione del **registry locale** dai file allegati delle challenge.
> - **Non lanciare `docker system prune -a`** se vuoi conservare in cache le immagini già scaricate.

---

## ⚡ Sequenza Rapida (3 Passi)

### 1. Entra nella cartella estratta e avvia la sfida
```bash
# Se usa immagini già pronte dal registry locale:
docker compose up

# Se include un Dockerfile locale da compilare:
docker compose up --build

# Aggiungi -d alla fine per avviare in background lasciando il terminale libero:
docker compose up --build -d
```

> [!tip] Come trovare la porta locale
> Apri `docker-compose.yml` e guarda `ports:` (es. `"5000:80"` → il servizio risponde su `http://localhost:5000`).

### 2. Controlla stato e log (se qualcosa non risponde)
```bash
docker compose ps                  # Container attivi e porte mappate
docker compose logs -f             # Log in tempo reale (Ctrl+C per uscire)
docker compose exec <servizio> sh  # Shell dentro il container per debug locale
```

### 3. Spegni tutto prima di passare alla sfida successiva
```bash
# Ferma i container, rimuove volumi temporanei, libera RAM ed evita conflitti di porta
docker compose down -v
```
