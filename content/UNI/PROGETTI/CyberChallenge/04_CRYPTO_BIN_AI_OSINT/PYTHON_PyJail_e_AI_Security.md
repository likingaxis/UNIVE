---
tags:
  - python-internals
  - pyjail
  - sandboxing
  - ai-security
  - owasp-llm
---

# 🐍 Python Internals (PyJail) & AI / LLM Security

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Hai una challenge su **Python Internals / sandbox (`eval()` / `exec()` / filtri AST)**, deserializzazione Python (**`pickle` / `yaml`**), oppure un **chatbot / agente AI (LLM, RAG, Tool Calling)**.

**Mappa rapida:** [[#1. Python Internals & Limiti delle Sandbox (`eval` / `exec`)]] · [[#2. Audit Sicuro in Python (Alternative a `eval` & `pickle`)]] · [[#3. AI & LLM Security (OWASP Top 10 for LLM)]] · [[#4. Checklist Audit per Agenti AI, Tool Calling & RAG]]

---

## 1. Python Internals & Limiti delle Sandbox (`eval` / `exec`)

### Il modello a oggetti di Python (perché `{"__builtins__": {}}` non isola)
In Python **tutto è un oggetto** collegato alla gerarchia della classe radice `object`. Azzerare `__builtins__` toglie i nomi diretti dal dizionario globale, ma **non spezza i collegamenti dell'object graph**:

1. **`__class__`:** da qualsiasi letterale (`()`, `""`, `0`) risali alla sua classe (`tuple`, `str`, `int`).
2. **`__bases__` / `__mro__`:** dalla classe risali alla catena di ereditarietà fino a `object` (`().__class__.__mro__[-1]`).
3. **`__subclasses__()`:** `object` mantiene in memoria tutte le sottoclassi già caricate nell'interprete (incluse classi di moduli della standard library importati dal processo).
4. **`__globals__`:** ogni funzione o metodo Python conserva il dizionario globale del modulo in cui è stato definito (contenente riferimenti ad altri moduli e a `__builtins__`).

```python
# Ispezione della gerarchia in REPL locale (nessun import necessario)
root = ().__class__.__mro__[-1]         # <class 'object'>
subclasses = root.__subclasses__()      # tutte le sottoclassi caricate nel processo
print(len(subclasses), [c.__name__ for c in subclasses[:8]])
```

### Perché anche le blacklist testuali falliscono
- **Accesso dinamico agli attributi:** `getattr(obj, nome)` aggira controlli sul punto `.` o su nomi statici.
- **Costruzione dinamica di stringhe:** concatenazione (`'o'+'s'`) o codici ASCII (`chr(111)+chr(115)`).
- **Normalizzazione Unicode (PEP 3131):** l'interprete Python normalizza gli identificatori in forma **NFKC** prima del parsing, quindi caratteri Unicode *fullwidth* possono essere interpretati come identificatori ASCII equivalenti pur superando un controllo testuale ingenuo.
- **Builtins interattivi:** se lasciati esposti, funzioni come `breakpoint()` (apre il debugger `pdb`) o `help()` (apre il pager di sistema) ampliano enormemente la superficie di accesso.

---

## 2. Audit Sicuro in Python (Alternative a `eval` & `pickle`)

> [!warning] Segnali critici in Code Review
> Cercare sempre `eval()`, `exec()`, `compile()`, `pickle.loads()`, `marshal.loads()`, `yaml.load(..., Loader=yaml.Loader)` applicati a input esterni.

- **Per dati strutturati:** usa sempre `json.loads()`, `yaml.safe_load()` o `ast.literal_eval()` (valuta solo letterali sicuri, senza risoluzioni di nomi né chiamate a funzioni).
- **Per formule/espressioni matematiche:** usa un valutatore **AST con whitelist stretta** di pochissimi nodi (`ast.Expression`, `ast.Constant`, `ast.BinOp`):

```python
import ast
import operator

ALLOWED_OPS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
}

def safe_eval_math(expr: str) -> float:
    def _eval(node):
        if isinstance(node, ast.Expression):
            return _eval(node.body)
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in ALLOWED_OPS:
            return ALLOWED_OPS[type(node.op)](_eval(node.left), _eval(node.right))
        raise ValueError(f"Nodo AST non consentito: {type(node).__name__}")

    return _eval(ast.parse(expr, mode="eval"))
```

- **Per isolare davvero codice arbitrario:** non basta una sandbox in-process Python — serve isolamento a livello **OS / hypervisor** (container effimero non privilegiato, `seccomp`, `nsjail`, microVM, rete disabilitata e limiti di CPU/RAM).

---

## 3. AI & LLM Security (OWASP Top 10 for LLM)

### Principio chiave: un prompt non è un confine di sicurezza
Un LLM elabora un unico flusso continuo di token (`system`, `user`, `tool`, documenti RAG) nello stesso spazio di attenzione. Istruzioni testuali come *"Non rivelare mai questo segreto"* sono **probabilistiche**, non barriere crittografiche o di controllo accessi deterministico.

### Prompt Injection: Diretto vs Indiretto
| Aspetto | Prompt Injection Diretto | Prompt Injection Indiretto |
| :--- | :--- | :--- |
| **Origine** | Messaggio inviato direttamente dall'utente nella chat | Contenuti esterni letti dal modello (pagine web, email, PDF, ticket, chunk RAG) |
| **Effetto tipico** | Cambia il comportamento della sessione o fa emergere dati messi nel contesto | Dirotta un agente mentre elabora dati terzi, inducendolo a invocare tool imprevisti |
| **Dove cercarlo** | Input chat / campi form passati al prompt | Documenti indicizzati nel RAG, allegati, URL letti da tool di browsing |

### Le 4 Aree Critiche nei Sistemi LLM
1. **System Prompt & Context Leakage:** inserire API key, password o flag nel `system prompt` significa esporle a tutto ciò che può emergere nell'output o nei log.
2. **Excessive Agency & Tool Calling (*Confused Deputy*):** tool potenti (`run_sql`, `read_file`, `http_request`, `send_email`) esposti al modello con permessi amministrativi, senza validazione degli argomenti e senza conferma umana per azioni irreversibili.
3. **RAG Cross-Tenant Leakage:** database vettoriale interrogato senza filtrare **prima** i permessi ACL (`user_id` / `allowed_group`) nei metadati, mescolando documenti di utenti/ruoli diversi nel contesto.
4. **Improper Output Handling:** trattare l'output dell'LLM come fidato passandolo direttamente a `innerHTML`, query SQL, `eval()` o shell (vedi [[WEB_Auth_JWT_SSTI_e_OWASP]] e [[WEB_SQLi_e_Database]]).

---

## 4. Checklist Audit per Agenti AI, Tool Calling & RAG

```python
from pathlib import Path
from pydantic import BaseModel, Field

DOCS_ROOT = Path("/srv/kb_public").resolve()

# ✅ Validazione deterministica degli argomenti + confinamento path + scoping tenant
class ReadDocArgs(BaseModel):
    doc_id: str = Field(pattern=r"^[a-zA-Z0-9_-]{1,64}$")

def tool_read_doc_secure(args: ReadDocArgs, current_user_tenant: str) -> str:
    tenant_dir = (DOCS_ROOT / current_user_tenant).resolve()
    target = (tenant_dir / f"{args.doc_id}.md").resolve()
    if not target.is_relative_to(tenant_dir) or not target.is_file():
        raise PermissionError("Documento non accessibile")
    return target.read_text(encoding="utf-8")

# ✅ Filtro ACL applicato al Vector DB PRIMA di costruire il contesto LLM
def retrieve_context(vector_db, query_embedding, user_groups: list[str]):
    return vector_db.search(
        vector=query_embedding,
        filter={"allowed_group": {"$in": user_groups}},
        limit=5,
    )
```

> [!tip] Collegamento rapido
> Il modello a oggetti Python descritto nella Sezione 1 è lo stesso meccanismo alla base dei rischi di **SSTI** nei template Jinja2/Flask: vedi [[WEB_Auth_JWT_SSTI_e_OWASP]].
