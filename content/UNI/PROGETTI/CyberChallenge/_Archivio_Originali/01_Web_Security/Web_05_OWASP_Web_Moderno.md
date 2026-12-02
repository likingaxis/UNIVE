---
tags:
  - web-security
  - owasp
  - xss
  - csrf
  - ssti
  - idor
  - ssrf
  - code-review
---

# 🌐 Web 05 – OWASP Web Moderno (Architettura & Mitigazioni)

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Riepilogo architetturale di cinque vulnerabilità critiche nelle applicazioni web moderne (**XSS, CSRF, SSTI, IDOR e SSRF**): come nascono nei framework attuali (Flask, FastAPI, Express/Node.js), quali pattern cercare nel codice sorgente e come prevenirle strutturalmente.

---

## 1. Segnali nel codice o negli artefatti

- **XSS (Cross-Site Scripting):**
  - Disattivazione dell'auto-escaping nei template (`|safe` in Jinja2, `Markup(...)` in Flask, `dangerouslySetInnerHTML` in React, `v-html` in Vue, `innerHTML` in JS vanilla).
  - Assenza o debolezza della `Content-Security-Policy` (CSP).
- **CSRF (Cross-Site Request Forgery):**
  - Endpoint che modificano stato (`POST`, `PUT`, `DELETE`, o peggio `GET` con side-effect) autenticati tramite cookie senza token anti-CSRF e senza `SameSite=Lax/Strict`.
  - Configurazione CORS eccessivamente permissiva (`Access-Control-Allow-Origin: *` abbinato a `Access-Control-Allow-Credentials: true`, o riflessione cieca dell'header `Origin`).
- **SSTI (Server-Side Template Injection):**
  - Input utente concatenato direttamente nella stringa del template prima del rendering (`render_template_string(f"Ciao {name}")` in Flask/Jinja2).
- **IDOR / BOLA (Insecure Direct Object Reference / Broken Object Level Authorization):**
  - Query al DB basate su un ID passato dal client (`/api/orders/1042`) senza verificare `order.owner_id == current_user.id`.
- **SSRF (Server-Side Request Forgery):**
  - Chiamate HTTP server-side (`requests.get(url)`, `fetch(url)`, `axios.get(url)`) verso URL forniti o influenzati dall'utente (es. import avatar, preview link, webhook).

---

## 2. Meccanismo tecnico

### XSS (Reflected, Stored, DOM-based)
Accade quando dati non fidati finiscono in un contesto interpretato dal browser come codice eseguibile (HTML, attributi, `<script>`, `javascript:` URI).
- **Difesa architetturale:** *Context-aware output encoding* automatico (già attivo di default nei template engine moderni come Jinja2 e React JSX) + sanitizzazione HTML rigorosa (es. DOMPurify/Bleach) solo quando serve davvero rich-text + `HttpOnly` sui cookie e **CSP** restrittiva come difesa in profondità.

### CSRF
Sfrutta il fatto che il browser allega automaticamente i cookie di sessione alle richieste inviate verso un'origine, anche se la richiesta parte da una pagina su un sito terzo.
- **Difesa architetturale:** richiedere un segreto non inviato automaticamente dal browser (CSRF token legato alla sessione o double-submit cookie), usare verbi HTTP semanticamente corretti (`GET` solo read-only), impostare `SameSite=Lax/Strict` e validare `Origin`/`Referer` per API cookie-based.

### SSTI (focus su Jinja2 / Flask)
Un template engine separa **struttura del template** (codice fidato) e **contesto/variabili** (dati non fidati). Se l'input utente entra nella *stringa del template* anziché nel *dizionario delle variabili*, il motore lo compila ed esegue espressioni `{{ ... }}` / `{% ... %}` con accesso agli oggetti del contesto Python.
- Per capire perché l'accesso agli oggetti interni di Python rende pericolosa la valutazione di espressioni arbitrarie, vedi [[Misc_01_Python_Internals_e_Sandboxing]].

### IDOR / BOLA
È un difetto di **autorizzazione a livello di oggetto** (OWASP API1): l'autenticazione verifica *chi sei*, ma l'endpoint dimentica di controllare che la risorsa richiesta appartenga effettivamente al tuo utente o tenant. L'uso di UUID al posto di ID sequenziali riduce l'enumerabilità, ma **non sostituisce** il controllo di proprietà lato server.

### SSRF
Si verifica quando il server funge da proxy involontario effettuando richieste di rete verso destinazioni scelte dal client. Poiché la richiesta parte dall'interno dell'infrastruttura, può raggiungere servizi interni non esposti su Internet (`localhost`, reti private RFC 1918, endpoint di metadata cloud `169.254.169.254`).

---

## 3. Flusso di analisi

1. **Verifica la configurazione globale del framework:**
   - Controlla middleware CORS, impostazioni CSRF (`Flask-WTF`), auto-escaping e header di sicurezza (CSP, `X-Content-Type-Options`).
2. **Analizza ogni endpoint rispetto all'autorizzazione (IDOR):**
   - Per ogni route con parametri `:id` o body `user_id`, verifica che la query includa il vincolo sul proprietario autenticato (`WHERE id = ? AND user_id = ?`).
3. **Esamina i rendering HTML e template:**
   - Cerca `render_template_string`, `Template(...)`, `|safe`, `innerHTML` e verifica se raggiungono input utente.
4. **Esamina le chiamate di rete in uscita (SSRF):**
   - Cerca `requests`, `httpx`, `urllib`, `fetch`, `curl_*` e verifica se l'URL è fisso, selezionato da un'allowlist di domini o validato dopo la risoluzione DNS.

---

## 4. Esempi didattici / Comandi di ispezione

### SSTI in Flask / Jinja2: errato vs corretto
```python
from flask import Flask, request, render_template_string, render_template

app = Flask(__name__)

# ❌ VULNERABILE: l'input viene compilato come parte del template
@app.get("/greet_bad")
def greet_bad():
    name = request.args.get("name", "ospite")
    return render_template_string(f"<h1>Ciao {name}</h1>")


# ✅ CORRETTO: il template è statico, l'input è passato come variabile (con auto-escaping attivo)
@app.get("/greet_good")
def greet_good():
    name = request.args.get("name", "ospite")
    return render_template_string("<h1>Ciao {{ name }}</h1>", name=name)
    # Meglio ancora: file template esterno con render_template("greet.html", name=name)
```

### IDOR in FastAPI: controllo di proprietà
```python
from fastapi import Depends, HTTPException

# ❌ VULNERABILE: cerca la nota solo per ID
@app.get("/notes/{note_id}")
def read_note_insecure(note_id: int, current_user=Depends(get_current_user), db=Depends(get_db)):
    note = db.get_note(note_id)
    if not note:
        raise HTTPException(status_code=404)
    return note


# ✅ CORRETTO: verifica esplicita dell'appartenenza (object-level authorization)
@app.get("/notes/{note_id}")
def read_note_secure(note_id: int, current_user=Depends(get_current_user), db=Depends(get_db)):
    note = db.get_note_for_user(note_id=note_id, owner_id=current_user.id)
    if not note:
        raise HTTPException(status_code=404)
    return note
```

### Validazione difensiva contro SSRF in Python
```python
import ipaddress
import socket
from urllib.parse import urlparse

ALLOWED_HOSTS = {"api.example.com", "cdn.example.com"}

def validate_outbound_url(raw_url: str) -> str:
    parsed = urlparse(raw_url)
    if parsed.scheme not in {"https"}:
        raise ValueError("Solo protocollo HTTPS consentito")
    if parsed.hostname not in ALLOWED_HOSTS:
        raise ValueError("Host non presente in allowlist")

    # Verifica anche gli IP risolti per evitare rebinding/indirizzi interni
    for info in socket.getaddrinfo(parsed.hostname, 443, proto=socket.IPPROTO_TCP):
        ip = ipaddress.ip_address(info[4][0])
        if not ip.is_global:  # Scarta loopback, private (RFC1918), link-local (169.254.0.0/16), multicast
            raise ValueError("Risoluzione verso IP non pubblico bloccata")
    return raw_url
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune (XSS):** scrivere sanitizzatori custom con regex (`re.sub("<script>", "", s)`).
  - **Buona pratica:** affidarsi all'escaping nativo contestuale del framework; per HTML ricco usare librerie mantenute (es. `DOMPurify`) con whitelist di tag/attributi.
- **Errore comune (SSRF):** bloccare solo `127.0.0.1` e `localhost` tramite confronto su stringa dell'URL.
  - **Buona pratica:** usare un'allowlist di domini fidati, disabilitare i redirect automatici (`allow_redirects=False`), validare l'IP risolto controllando `ip.is_global` e preferire chiamate asincrone isolate senza accesso alla rete interna.
- **Errore comune (IDOR):** pensare che nascondere un ID nell'interfaccia o usare JWT renda sicuri gli endpoint.
  - **Buona pratica:** il JWT dimostra solo *chi* è l'utente; ogni query e azione deve comunque verificare l'autorizzazione sulla risorsa specifica.
- **Errore comune (CORS):** impostare `origins="*"` con `supports_credentials=True` in sviluppo e dimenticarlo in produzione.
  - **Buona pratica:** elencare esplicitamente solo le origini fidate e non riflettere mai ciecamente l'header `Origin` nella risposta.
