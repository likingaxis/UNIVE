---
tags:
  - web-security
  - sqli
  - database
  - sqlite
  - mysql
  - code-review
---

# 🗄️ Web 04 – SQL Injection: Analisi nel Codice

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Capire la radice architetturale della SQL Injection (mescolanza tra codice SQL e dati utente), classificare le varianti concettuali (error-based, boolean-based, time-based) e saperle individuare e prevenire durante la code review su **SQLite** e **MySQL**.

---

## 1. Segnali nel codice o negli artefatti

Durante l'auditing del codice sorgente, presta attenzione a qualsiasi costruzione dinamica di stringhe SQL:

- **Interpolazione o concatenazione diretta:**
  - Python: f-string `f"SELECT * FROM users WHERE name = '{username}'"`, `.format()`, operatore `+` o `%` passato a `cursor.execute(...)`.
  - PHP: `"SELECT * FROM users WHERE id = " . $_GET['id']` con `mysqli_query()` o `$pdo->query()` invece di `prepare()`.
  - Node.js: template literal `` `SELECT ... WHERE id = ${req.params.id}` ``.
- **Punti dove i prepared statement NON proteggono automaticamente:**
  - Nomi di tabelle, nomi di colonne, clausole `ORDER BY <colonna>` o `ASC/DESC`: i placeholder (`?` / `%s`) rappresentano solo **valori letterali**, non identificatori SQL. Se costruiti da input utente, richiedono una whitelist esplicita.
- **Segnali nei log o nelle risposte HTTP:**
  - Stack trace o errori del motore DB restituiti al client (`sqlite3.OperationalError`, `You have an error in your SQL syntax`).

---

## 2. Meccanismo tecnico

Una SQL Injection si verifica quando l'interprete SQL riceve una singola stringa in cui **la struttura sintattica della query** (keyword, operatori, delimitatori) e **i dati forniti dall'utente** sono indistinguibili.

### Perché le Query Parametrizzate (Prepared Statements) risolvono il problema
Con una query parametrizzata:
1. L'applicazione invia al motore database il **template della query** con segnaposto (`?` in SQLite/PDO, `%s` in MySQL-connector/psycopg).
2. Il database **compila l'albero sintattico (AST)** della query prima ancora di leggere i parametri.
3. I valori utente vengono inviati separatamente e trattati esclusivamente come **dati letterali** nei nodi foglia dell'AST: non possono mai alterare la grammatica del comando SQL, indipendentemente dai caratteri contenuti (`'`, `"`, `;`, `--`).

### Panoramica concettuale delle tipologie di SQLi
| Tipologia | Condizione osservabile | Meccanismo di inferenza |
| :--- | :--- | :--- |
| **In-band (Error-based)** | Il server mostra i messaggi di errore SQL nella risposta HTTP | Un errore sintattico o di conversione rivela struttura del DB o frammenti di dati |
| **In-band (Union-based)** | I risultati della query sono renderizzati nella pagina | L'operatore `UNION` permette di accodare un secondo `SELECT` compatibile per numero e tipo di colonne |
| **Blind Boolean-based** | Nessun dato o errore stampato, ma la pagina cambia comportamento (es. `200` vs `404` o testo diverso) | Condizioni vere/false nella query modificano in modo osservabile la risposta applicativa |
| **Blind Time-based** | Risposta identica in ogni caso | Funzioni di ritardo lato DB (es. `SLEEP()` in MySQL) alterano il tempo di risposta in base a una condizione logica |

---

## 3. Flusso di analisi

1. **Trova tutti i sink DB:** cerca `execute(`, `executemany(`, `executescript(`, `query(`, `raw(`, ORM `text()`.
2. **Verifica la separazione codice/dati:** controlla che ogni input utente passi come tupla/dizionario di parametri (`cursor.execute(sql, (val,))`) e **non** formattato nella stringa `sql`.
3. **Controlla identificatori dinamici:** per ordinamenti (`ORDER BY`), paginazione o filtri su colonne dinamiche, verifica l'esistenza di una **whitelist** lato server (`ALLOWED_SORT_COLS`).
4. **Esamina la gestione degli errori:** verifica che le eccezioni del DB vengano catturate, registrate nei log interni e mai esposte al client.
5. **Controlla i privilegi dell'utente DB:** verifica con quali permessi si connette l'applicazione (principio del minimo privilegio: sola lettura/scrittura sulle tabelle applicative, niente accesso amministrativo o filesystem).

---

## 4. Esempi didattici / Comandi di ispezione

### Confronto SQLite (Python `sqlite3`)
```python
import sqlite3

# ❌ VULNERABILE: f-string costruisce la query prima del parsing SQL
def get_user_insecure(conn: sqlite3.Connection, username: str):
    query = f"SELECT id, role FROM users WHERE username = '{username}'"
    return conn.execute(query).fetchone()


# ✅ CORRETTO: placeholder '?' (stile qmark di sqlite3)
def get_user_secure(conn: sqlite3.Connection, username: str):
    query = "SELECT id, role FROM users WHERE username = ?"
    return conn.execute(query, (username,)).fetchone()


# ✅ CORRETTO per identificatori dinamici (es. ORDER BY): whitelist obbligatoria
ALLOWED_COLUMNS = {"username": "username", "created_at": "created_at"}

def list_users_sorted(conn: sqlite3.Connection, sort_key: str):
    safe_col = ALLOWED_COLUMNS.get(sort_key, "username")
    query = f"SELECT id, username FROM users ORDER BY {safe_col} ASC"
    return conn.execute(query).fetchall()
```

### Confronto MySQL (Python `mysql-connector` / PHP `PDO`)
```php
<?php
// ❌ VULNERABILE: concatenazione diretta
$stmt = $pdo->query("SELECT id, email FROM users WHERE id = " . $_GET['id']);

// ✅ CORRETTO: PDO prepared statement (con emulazione disabilitata!)
$pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
$stmt = $pdo->prepare("SELECT id, email FROM users WHERE id = :id");
$stmt->execute(['id' => (int) $_GET['id']]);
$user = $stmt->fetch();
```

### Ispezione di un database SQLite locale (per analisi forense/audit)
```bash
# Mostra lo schema delle tabelle e degli indici senza modificare il file (read-only URI)
sqlite3 "file:app.db?mode=ro" ".schema"
sqlite3 "file:app.db?mode=ro" "SELECT name, sql FROM sqlite_master WHERE type='table';"
```

---

## 5. Errori comuni e buone pratiche

### Differenze chiave tra SQLite e MySQL in sede di audit
| Aspetto | SQLite | MySQL / MariaDB |
| :--- | :--- | :--- |
| **Placeholder Python standard** | `?` (`qmark`) o `:nome` (`named`) | `%s` (`pymysql`, `mysql-connector`) |
| **Esecuzione query multiple (Stacked Queries)** | `execute()` accetta una sola istruzione; `executescript()` ne esegue multiple (alto rischio!) | Dipende dal driver e dai flag (`MULTI_STATEMENTS` disabilitato di default in molti driver moderni) |
| **Catalogo metadati** | `sqlite_master` / `sqlite_schema` | `information_schema` (`tables`, `columns`) |
| **Funzione Sleep nativa** | Non ha `SLEEP()` nativo (ritardi solo tramite query pesanti o UDF) | `SLEEP(n)` nativo |
| **Confronto e tipi** | Tipizzazione dinamica (*type affinity*) | Tipizzazione più rigida, ma con conversioni implicite se non si usa strict mode |

> [!tip] Attenzione agli ORM
> Anche usando ORM sicuri come SQLAlchemy o Django ORM, le vulnerabilità ricompaiono quando si usano escape hatch come `.raw()`, `text()`, `extra()` o `literal_column()` con stringhe concatenate. Controlla sempre tutti gli utilizzi di SQL raw nell'intero codebase.
