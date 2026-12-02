---
tags:
  - cyberchallenge
  - docker
  - setup
  - quick-reference
---

# 🐳 Avviare una Challenge con Docker

← Torna a [[00_INDEX_GARA]]

> [!info] Quando usare questa guida
> Solo quando l'archivio `.zip` della challenge contiene un file `docker-compose.yml` (tipico di sfide Web, servizi di rete locali o ambienti multi-container). Per sfide basate su singoli file (`.pcap`, immagini disco, binari, script Python, OSINT) **non** serve Docker.

> [!warning] Regola importante di gara
> Mantieni il **registry locale** configurato nei file allegati delle challenge: non modificarlo né rimuoverlo dal `docker-compose.yml` o dal `Dockerfile`.

---

## ⚡ Sequenza Rapida (3 Passi)

### 1. Estrai l'archivio e avvia il servizio
Apri il terminale nella cartella in cui si trova `docker-compose.yml`:

```bash
# Avvio in primo piano (vedi subito i log in tempo reale)
docker compose up --build

# Oppure avvio in background (lascia il terminale libero)
docker compose up --build -d
```

> [!tip] Come trovare la porta locale
> Apri `docker-compose.yml` e guarda la sezione `ports:` (es. `"5000:80"` significa che il servizio risponde sul tuo browser/terminale a `http://localhost:5000`).

### 2. Verifica stato e log (se qualcosa non risponde)
```bash
docker ps                        # Container attivi e porte mappate
docker compose logs -f           # Log in tempo reale (Ctrl+C per uscire)
docker compose exec <servizio> sh  # Apri una shell dentro il container (per debug locale)
```

### 3. Spegni tutto prima di passare alla sfida successiva
```bash
# Ferma e rimuove i container (libera RAM ed evita conflitti di porte)
docker compose down

# Se la challenge ha volumi o dati sporchi da azzerare del tutto
docker compose down -v
```
