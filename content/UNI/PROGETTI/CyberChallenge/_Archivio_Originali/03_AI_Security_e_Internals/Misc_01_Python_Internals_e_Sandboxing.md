---
tags:
  - python-internals
  - sandboxing
  - mro
  - code-review
---

# 🐍 Misc 01 – Python Internals e Limiti del Sandboxing

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Comprendere il modello a oggetti di Python (**MRO**, `__class__`, `__bases__`, `__subclasses__`, `__globals__`, namespace e `__builtins__`) per capire perché l'esecuzione di espressioni non fidate protetta da semplici blacklist di nomi o funzioni è architetturalmente fragile.

---

## 1. Segnali nel codice o negli artefatti

In sede di code review, questi costrutti segnalano un tentativo di confinamento debole attorno all'esecuzione dinamica di codice Python:

- **Valutazione dinamica di input esterni:**
  - Chiamate a `eval(user_input)`, `exec(user_input)`, `compile(...)` su stringhe provenienti da rete, file o CLI.
- **Tentativi di "sandbox" basati su namespace ridotti o blacklist:**
  - `eval(expr, {"__builtins__": {}})` oppure `eval(expr, {"__builtins__": None})`.
  - Filtri testuali sul codice sorgente come `if "import" in code or "os" in code or "open" in code: raise ...`.
  - Uso di `pickle.loads()`, `yaml.load(..., Loader=yaml.Loader)` o `marshal.loads()` su dati provenienti da sorgenti non fidate.

---

## 2. Meccanismo tecnico

In Python **tutto è un oggetto** (interi, stringhe, tuple, funzioni, classi e moduli sono istanze di `type`/`object`) e gli oggetti mantengono riferimenti espliciti alla propria gerarchia di ereditarietà e al proprio ambiente di esecuzione.

### Il modello a oggetti e l'introspezione
1. **`__class__`:** dato qualsiasi oggetto (anche un semplice letterale come `""`, `()` o `0`), l'attributo `obj.__class__` restituisce il riferimento alla sua classe (`str`, `tuple`, `int`).
2. **`__bases__` e `__mro__` (Method Resolution Order):** ogni classe espone le proprie classi base e l'intera catena di ereditarietà fino alla radice comune `object` (`tuple.__mro__` → `(tuple, object)`).
3. **`__subclasses__()`:** la classe radice `object` mantiene in memoria l'elenco di tutte le sottoclassi attualmente caricate nell'interprete Python (`object.__subclasses__()`). Poiché librerie standard come `os`, `io`, `warnings`, `subprocess` o `importlib` vengono caricate all'avvio o importate da altri moduli del processo, molte loro classi sono già registrate in questa lista.
4. **Namespace e `__globals__`:** ogni funzione o metodo Python definito in un modulo conserva in `__globals__` il dizionario del namespace globale del modulo in cui è stato definito, che a sua volta contiene i riferimenti ad altri moduli importati e a `__builtins__`.

### Perché `{"__builtins__": {}}` e le Blacklist falliscono
Azzerare `__builtins__` rimuove solo i nomi diretti dal dizionario globale passato a `eval`/`exec`, ma **non rimuove i collegamenti dell'object graph**:
- Partendo da un qualunque letterale (`()`), è comunque possibile navigare verso `object` tramite `__class__` e `__mro__` senza mai nominare `import`, `open` o `os` nel codice sorgente.
- Anche una blacklist di stringhe (es. bloccare la parola `"__class__"`) è fragile rispetto alle caratteristiche dinamiche di Python: accesso tramite `getattr`, codifiche/concatenazioni di stringhe, normalizzazione Unicode degli identificatori Python (PEP 3131, es. identificatori NFKC) o attributi alternativi della gerarchia.

---

## 3. Flusso di analisi

Quando auditi un componente che valuta espressioni dinamiche o deserializza oggetti Python:

1. **Identifica l'obiettivo funzionale:** chiediti *perché* l'applicazione usa `eval`/`exec`/`pickle` (es. valutazione di formule matematiche, parsing di dizionari JSON, configurazione).
2. **Verifica i confini di esecuzione:** il codice utente gira nello stesso processo Python dell'applicazione principale? Ha accesso al filesystem o alla rete del container/host?
3. **Controlla il meccanismo di restrizione:**
   - È un parser dedicato (es. `json.loads`, `ast.literal_eval`) oppure una blacklist su `eval`/`exec`?
   - Nel caso di `eval` con AST filtering (`ast.parse` + `ast.NodeVisitor`), verifica se vengono bloccati **tutti** gli attributi dunder (`__...__`), le chiamate arbitrarie e l'accesso agli attributi non strettamente whitelistati.

---

## 4. Esempi didattici / Comandi di ispezione

### Ispezione innocua del modello a oggetti in Python (in REPL locale)
```python
# 1. Ogni valore letterale è un oggetto collegato alla gerarchia di 'object'
sample = ()
print("Classe:", sample.__class__)
print("MRO:", sample.__class__.__mro__)  # (<class 'tuple'>, <class 'object'>)

# 2. La radice 'object' conosce tutte le sottoclassi caricate nel processo corrente
root_cls = sample.__class__.__mro__[-1]
subclasses = root_cls.__subclasses__()
print(f"Numero di sottoclassi attualmente caricate in memoria: {len(subclasses)}")
print("Prime 5 sottoclassi:", [cls.__name__ for cls in subclasses[:5]])
```

### Alternative sicure a `eval()` e `pickle`
```python
import ast
import json

# ❌ ERRATO: usare eval() (anche con builtins vuoti) per parsare dati o espressioni
def parse_config_insecure(raw_text: str):
    return eval(raw_text, {"__builtins__": {}})

# ✅ CORRETTO per strutture dati (dict, list, str, int, bool, None):
def parse_literal_secure(raw_text: str):
    # ast.literal_eval valuta solo letterali sicuri, senza risoluzione di nomi né chiamate
    return ast.literal_eval(raw_text)

# ✅ PREFERIBILE per interscambio dati: formato standard non eseguibile
def parse_json_secure(raw_text: str):
    return json.loads(raw_text)
```

### Valutazione sicura di espressioni aritmetiche con `ast` (Whitelist stretta di nodi)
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

    tree = ast.parse(expr, mode="eval")
    return _eval(tree)
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** usare `eval()` per comodità invece di scrivere un piccolo parser o usare `ast.literal_eval` / `json.loads`.
  - **Buona pratica:** non passare mai input utente a `eval()`, `exec()`, `pickle.loads()` o `yaml.unsafe_load()`. Usare `json.loads()`, `yaml.safe_load()`, `ast.literal_eval()` o un valutatore AST basato su **whitelist esplicita** di pochissimi nodi.
- **Errore comune:** credere che una sandbox a livello di linguaggio Python (`RestrictedPython` o filtri regex in-process) offra lo stesso isolamento di una sandbox OS/kernel.
  - **Buona pratica:** se è davvero necessario eseguire codice Python arbitrario di utenti terzi, l'isolamento va fatto a livello di **sistema operativo / hypervisor** (container effimeri senza privilegi, `seccomp`, `nsjail`, microVM Firecracker, rete disabilitata e timeout/limiti di memoria rigorosi).

> [!info] Collegamento con Web Security
> Questo stesso meccanismo di introspezione sull'object graph spiega perché le vulnerabilità **SSTI** in motori come Jinja2 (vedi [[Web_05_OWASP_Web_Moderno]]) siano così critiche quando il template espone oggetti Python al contesto valutato.
