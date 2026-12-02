---
tags:
  - web-security
  - authentication
  - cookies
  - jwt
  - code-review
---

# 🔐 Web 01 – Sessioni, Cookie e JWT

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Comprendere come le applicazioni web mantengono lo stato di autenticazione attraverso cookie, sessioni firmate (es. Flask) e JSON Web Token (JWT), individuando in sede di code review gli errori di verifica della firma, gestione delle chiavi e configurazione dei flag di sicurezza.

---

## 1. Segnali nel codice o negli artefatti

Durante l'audit del codice sorgente o l'ispezione del traffico HTTP, presta attenzione ai seguenti indicatori:

- **Configurazione dei segreti nel sorgente:**
  - `app.secret_key = "..."` hardcoded nel codice, stringhe brevi o prevedibili (es. `"dev"`, `"secret"`, valori dipendenti dal timestamp di avvio).
  - Chiavi di firma JWT passate senza vincolare esplicitamente gli algoritmi accettati.
- **Gestione dei cookie (`Set-Cookie`):**
  - Assenza dei flag `HttpOnly`, `Secure` e `SameSite` nell'impostazione dei cookie di sessione.
  - Dati sensibili o privilegi di autorizzazione (`role`, `is_admin`) salvati in chiaro o in semplice Base64 senza firma crittografica (MAC) né cifratura autenticata.
- **Uso di librerie JWT (`PyJWT`, `jsonwebtoken`):**
  - Chiamate a funzioni di sola decodifica (`jwt.decode(..., options={"verify_signature": False})`) usate erroneamente al posto della verifica.
  - Assenza del parametro `algorithms=[...]` nella chiamata di verifica o accettazione di più algoritmi asimmetrici/simmetrici indistintamente.
  - Utilizzo di header non validati come `kid` (Key ID) o `jku`/`x5u` per caricare chiavi dinamicamente.

---

## 2. Meccanismo tecnico

Il protocollo HTTP è *stateless*: per riconoscere un utente tra richieste successive esistono due approcci architetturali principali.

### Sessioni Server-Side vs Client-Side (Signed Cookies)
1. **Sessioni Server-Side:** il cookie trasporta solo un identificativo opaco e casuale (`session_id`). I dati della sessione (utente, ruolo, scadenza) risiedono sul server (memoria, Redis, DB). Se il `session_id` ha sufficiente entropia, il client non può alterare né leggere i dati di stato.
2. **Sessioni Client-Side firmate (es. Flask default):** lo stato viene serializzato (JSON compresso), codificato in Base64url e accompagnato da una firma HMAC-SHA1/SHA256 calcolata con `SECRET_KEY`.
   - **Proprietà fondamentale:** una sessione *firmata* garantisce l'**integrità** (il client non può modificarla senza la chiave), ma **non la confidenzialità**: chiunque può decodificare il payload in Base64url e leggerne il contenuto.

### JSON Web Token (JWT)
Un JWT JWS è composto da tre segmenti separati da `.` in Base64url: `header.payload.signature`.
- **Header:** dichiara metadati come `typ` (`"JWT"`) e `alg` (es. `HS256` simmetrico con HMAC, oppure `RS256`/`ES256` asimmetrico con coppia chiave privata/pubblica).
- **Payload (Claims):** contiene asserzioni standard (`sub`, `iat`, `exp`, `iss`) e applicative (`role`). Anche nei JWT standard, il payload è leggibile da chiunque.
- **Signature:** garantisce che header e payload non siano stati alterati. La sicurezza dipende interamente dal fatto che il server:
  1. **Verifichi** sempre la firma prima di leggere qualsiasi claim.
  2. **Imponga lato server** l'algoritmo atteso, ignorando scelte arbitrarie dichiarate dal client nell'header (come `"alg": "none"` o il passaggio da `RS256` a `HS256`).
  3. **Verifichi** i claim temporali (`exp`, `nbf`) e l'identità dell'emittente (`iss`, `aud`).

---

## 3. Flusso di analisi

1. **Identifica il meccanismo di stato:** osserva gli header `Set-Cookie` o `Authorization: Bearer ...` e cerca nel sorgente dove vengono generati e validati.
2. **Distingui encoding da crittografia:** verifica se il token è solo codificato (Base64/JSON/pickle), firmato (HMAC/RSA) o cifrato (JWE/Fernet).
3. **Controlla l'origine della chiave:** verifica da dove proviene `SECRET_KEY` o la chiave pubblica/privata (variabile d'ambiente sicura vs stringa statica o file pubblico).
4. **Esamina il percorso di verifica:** leggi riga per riga la funzione che valida il token/cookie:
   - Viene verificata la firma su ogni endpoint protetto?
   - L'elenco degli algoritmi ammessi è fissato (es. `algorithms=["HS256"]`)?
   - Se `kid` è presente nell'header, viene validato contro una whitelist o usato direttamente in query/percorsi file?
5. **Verifica la revoca e la scadenza:** controlla se il logout invalida davvero la sessione lato server o se un token firmato resta valido fino a `exp`.

---

## 4. Esempi didattici / Comandi di ispezione

### Ispezione passiva di cookie e JWT da CLI
```bash
# Visualizza gli header Set-Cookie restituiti dal server senza seguire redirect
curl -i -s http://localhost:5000/login | grep -i "set-cookie"

# Decodifica della parte payload (secondo campo) di un JWT per sola ispezione
echo "<PAYLOAD_BASE64URL>" | tr '_-' '/+' | base64 -d 2>/dev/null
```

### Confronto di codice: verifica JWT in Python (`PyJWT`)
```python
import os
import jwt

# ❌ ERRATO: disabilita la verifica o si fida dell'algoritmo dichiarato nell'header non verificato
def parse_token_insecure(token: str, public_key: str) -> dict:
    # Un token non verificato non garantisce autenticità né integrità
    return jwt.decode(token, options={"verify_signature": False})


# ✅ CORRETTO: chiave caricata da ambiente, algoritmo esplicito e verifica dei claim essenziali
JWT_PUBLIC_KEY = os.environ["JWT_PUBLIC_KEY"]

def parse_token_secure(token: str) -> dict:
    return jwt.decode(
        token,
        JWT_PUBLIC_KEY,
        algorithms=["RS256"],  # Lista chiusa: impedisce alg=none o downgrade a HS256
        options={"require": ["exp", "sub"]},
    )
```

### Configurazione sicura dei cookie in Flask
```python
from flask import Flask

app = Flask(__name__)
# Chiave ad alta entropia caricata esternamente, mai hardcoded nel repository
app.config["SECRET_KEY"] = os.environ["FLASK_SECRET_KEY"]

# Attributi di difesa per i cookie di sessione
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,   # Impedisce lettura via document.cookie (mitiga impatto XSS)
    SESSION_COOKIE_SECURE=True,     # Invio consentito solo su HTTPS
    SESSION_COOKIE_SAMESITE="Lax",  # Protezione predefinita contro CSRF su richieste cross-site
)
```

---

## 5. Errori comuni e buone pratiche

| Aspetto | Errore comune | Buona pratica |
| :--- | :--- | :--- |
| **Segreti nei cookie firmati** | Salvare password, API key o dati riservati dentro `session[...]` in Flask | Ricordare che i cookie firmati sono leggibili in chiaro dal client; salvare solo identificativi non sensibili |
| **Algoritmo JWT** | Leggere `alg` dal token prima di verificarlo o usare la stessa variabile per chiavi simmetriche e asimmetriche | Specificare sempre `algorithms=["RS256"]` (o `"HS256"`) lato server in modo statico |
| **Generazione `SECRET_KEY`** | Usare chiavi di test statiche (`"changeme"`) o rigenerate con seed deboli | Generare chiavi casuali crittografiche (almeno 256 bit, es. `secrets.token_hex(32)`) tramite secret manager |
| **Flag dei cookie** | Omettere `HttpOnly` e `SameSite` lasciando i default permissivi | Impostare sempre `HttpOnly`, `Secure` (in produzione HTTPS) e `SameSite=Lax` o `Strict` |
| **Logout su JWT stateless** | Eliminare il token solo lato browser pensando che sia revocato | Usare sessioni server-side o mantenere una denylist/rotazione dei refresh token lato server |

> [!tip] Approfondimento correlato
> La corretta gestione dei flag `HttpOnly` e `SameSite` si integra direttamente con le difese contro XSS e CSRF analizzate in [[Web_05_OWASP_Web_Moderno]].
