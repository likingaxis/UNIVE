---
tags:
  - ai-security
  - owasp-llm
  - architecture
  - code-review
---

# 🤖 AI 01 – OWASP Top 10 for LLM: Concetti Architetturali

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Analizzare i principali rischi architetturali nelle applicazioni basate su Large Language Models (OWASP Top 10 for LLM Applications): distinzione tra prompt injection diretto e indiretto, rischi del function/tool calling non validato e protezione dei dati nel contesto.

---

## 1. Segnali nel codice o negli artefatti

Durante l'audit di un'applicazione AI/RAG o di un agente basato su LLM, osserva questi pattern:

- **Concatenazione non delimitata del prompt:**
  - `system_prompt + "\n" + user_message + "\n" + retrieved_doc` senza separazione strutturale dei ruoli o meccanismi di validazione a valle.
- **Function / Tool Calling privo di controlli deterministici:**
  - Il modello genera argomenti JSON per funzioni critiche (es. `run_sql`, `send_email`, `read_file`, `http_request`) che vengono eseguiti direttamente senza validazione di schema, autorizzazione dell'utente o conferma umana (*Human-in-the-Loop*).
- **Output LLM inviato a sink sensibili (Improper Output Handling):**
  - La risposta testuale del modello viene inserita in `innerHTML`, query SQL, comandi shell o `eval()` fidandosi del fatto che provenga "dal modello".
- **Esposizione di segreti nel System Prompt o nel RAG:**
  - Chiavi API, password, regole di business riservate o documenti di altri utenti inseriti nel `system prompt` o recuperati da un vector DB privo di controlli di accesso per tenant.

---

## 2. Meccanismo tecnico

### Perché i modelli LLM non separano intrinsecamente "Istruzioni" e "Dati"
A differenza di un compilatore SQL con *prepared statements*, un LLM elabora un unico flusso continuo di token. Anche quando l'API distingue i messaggi per ruolo (`system`, `user`, `tool`), dal punto di vista del trasformatore tutto entra nello stesso spazio di attenzione (*context window*). Di conseguenza, un controllo basato solo su istruzioni testuali ("Non rivelare mai...") è **probabilistico**, mai una garanzia crittografica o di accesso deterministica.

### Prompt Injection: Diretto vs Indiretto
| Aspetto | Prompt Injection Diretto | Prompt Injection Indiretto |
| :--- | :--- | :--- |
| **Origine** | L'input esplicito inviato dall'utente finale nella chat | Dati esterni recuperati dal sistema (pagine web, email, PDF, chunk RAG, ticket) |
| **Obiettivo tipico** | Alterare il comportamento della sessione corrente dell'utente stesso | Influenzare l'agente mentre elabora documenti terzi, potenzialmente attivando tool non voluti dall'utente |
| **Rilevabilità** | Visibile nei log di input utente | Nascosto all'interno di contenuti di terze parti indicizzati o letti dal tool |

### Rischi del Function Calling ed Excessive Agency
Quando un LLM dispone di tool collegati a database, API o filesystem, tre fattori amplificano l'impatto architetturale:
1. **Eccesso di permessi:** il tool usa credenziali amministrative invece dei permessi minimi dell'utente chiamante (*confused deputy problem*).
2. **Mancanza di validazione degli argomenti:** il modello potrebbe generare un percorso fuori directory o una query troppo ampia se la funzione non applica controlli deterministici.
3. **Assenza di conferma per azioni irreversibili:** invio di email esterne, cancellazioni o modifiche finanziarie eseguite automaticamente senza approvazione dell'utente.

### Esposizione dei Dati di Contesto (Sensitive Information Disclosure)
- **System Prompt Leakage:** mettere segreti o chiavi dentro il prompt di sistema è architetturalmente errato; tutto ciò che entra nel contesto può emergere nell'output o nei log di telemetria.
- **RAG Cross-Tenant Leakage:** se l'indice vettoriale contiene documenti di utenti o gruppi diversi senza filtri metadati obbligatori (`user_id`, `role`) prima del retrieval, il modello può includere informazioni altrui nella risposta.

---

## 3. Flusso di analisi

1. **Mappa il flusso dati (Data Flow Diagram):** identifica cosa entra nel prompt (`user input`, `RAG docs`, `tool outputs`, `system prompt`) e verso quali sink esce (`UI browser`, `tool execution`, `DB`, `API esterne`).
2. **Verifica i confini di fiducia deterministici:** controlla dove il sistema impone regole **nel codice applicativo** anziché delegarle al testo del prompt.
3. **Esamina i tool registrati:** per ogni funzione invocabile dal modello, verifica:
   - Validazione rigorosa di tipi e valori (es. `Pydantic` / allowlist).
   - Eredità dei permessi dell'utente autenticato (mai token di servizio globali per operazioni per-utente).
   - Conferma esplicita prima di operazioni distruttive o con effetti esterni.
4. **Controlla il Vector Store / RAG:** verifica se i permessi ACL vengono applicati *prima* di passare i documenti al contesto del modello.
5. **Audit dell'output:** tratta l'output dell'LLM esattamente come **input utente non fidato** prima di renderizzarlo o passarlo ad altri parser.

---

## 4. Esempi didattici / Comandi di ispezione

### Pattern errato vs Pattern sicuro nel Tool Calling (Python)
```python
from pathlib import Path
from pydantic import BaseModel, Field

DOCS_ROOT = Path("/srv/kb_public").resolve()

# ❌ VULNERABILE: il tool esegue direttamente qualsiasi parametro generato dal modello
def tool_read_doc_insecure(filename: str) -> str:
    # Nessun controllo sul path né sui permessi dell'utente corrente
    return open(f"/srv/kb_public/{filename}").read()


# ✅ CORRETTO: schema validato + confinamento deterministico + scoping utente
class ReadDocArgs(BaseModel):
    doc_id: str = Field(pattern=r"^[a-zA-Z0-9_-]{1,64}$")

def tool_read_doc_secure(args: ReadDocArgs, current_user_tenant: str) -> str:
    tenant_dir = (DOCS_ROOT / current_user_tenant).resolve()
    target = (tenant_dir / f"{args.doc_id}.md").resolve()

    # Controllo deterministico nel codice: il modello non può uscire dalla directory del tenant
    if not target.is_relative_to(tenant_dir) or not target.is_file():
        raise PermissionError("Documento non accessibile")
    return target.read_text(encoding="utf-8")
```

### Controllo ACL nel Retrieval (RAG)
```python
# ✅ CORRETTO: filtraggio dei metadati applicato al database vettoriale PRIMA del contesto LLM
def retrieve_context(vector_db, query_embedding, user_groups: list[str]):
    return vector_db.search(
        vector=query_embedding,
        filter={"allowed_group": {"$in": user_groups}},  # Enforcement deterministico
        limit=5,
    )
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** inserire API key, password o logica di controllo accessi nel *System Prompt*.
  - **Buona pratica:** non mettere mai segreti nei prompt; l'autenticazione e l'autorizzazione devono risiedere esclusivamente nel codice applicativo a monte e a valle del modello.
- **Errore comune:** tentare di risolvere il prompt injection solo aggiungendo un altro LLM "guardrail" o una blacklist di parole.
  - **Buona pratica:** i guardrail aiutano come difesa in profondità, ma la vera sicurezza deriva dal **principio del minimo privilegio** sui tool, dalla separazione dei contesti e dalla validazione deterministica degli argomenti e degli output.
- **Errore comune:** passare l'output del modello direttamente al DOM (`dangerouslySetInnerHTML`) o a `sqlite3.execute()` senza escaping/parametrizzazione.
  - **Buona pratica:** applicare le stesse regole di [[Web_04_SQL_Injection_Analisi]] e [[Web_05_OWASP_Web_Moderno]] anche alle stringhe generate da un LLM.
