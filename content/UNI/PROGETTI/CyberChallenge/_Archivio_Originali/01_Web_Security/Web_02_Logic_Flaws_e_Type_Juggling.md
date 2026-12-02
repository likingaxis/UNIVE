---
tags:
  - web-security
  - logic-flaws
  - php
  - race-condition
  - code-review
---

# ⚖️ Web 02 – Logic Flaws e Type Juggling

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Comprendere le vulnerabilità logiche che non dipendono da errori di sintassi ma da assunzioni errate sul linguaggio o sulla concorrenza: confronti deboli (`==` vs `===`) in PHP, macchine a stati incoerenti e race condition (TOCTOU).

---

## 1. Segnali nel codice o negli artefatti

Durante la lettura del codice sorgente, questi pattern indicano potenziali difetti logici:

- **In codice PHP:**
  - Uso di `==` o `!=` al posto di `===` o `!==` nel confronto di hash, password, token CSRF o ruoli.
  - Chiamate a `in_array($val, $arr)` o `array_search($val, $arr)` senza il terzo parametro `$strict = true`.
  - Funzioni su stringhe (`strcmp`, `strlen`, `hash_hmac`) applicate a input `$_GET`/`$_POST`/JSON senza aver prima verificato `is_string($input)`.
  - Costrutti `switch ($var)` (che in PHP usano internamente il confronto debole `==`).
- **Nella logica di business e gestione dello stato:**
  - Operazioni multi-step (es. carrello → sconto → pagamento) in cui il prezzo o lo stato provengono da parametri client anziché essere ricalcolati lato server.
  - Pattern **Check-Then-Act** senza transazioni o lock: lettura di un saldo/quantità (`SELECT balance...`), verifica in memoria applicativa (`if balance >= amount`), e successivo aggiornamento (`UPDATE...`).
  - Flussi a più passaggi dove è possibile chiamare direttamente lo step finale saltando gli step intermedi.

---

## 2. Meccanismo tecnico

### Type Juggling in PHP (`==` vs `===`)
In PHP esistono due famiglie di operatori di confronto:
- **Confronto debole (`==`):** se i due operandi hanno tipi diversi (o sembrano numeri), PHP applica regole di conversione implicita (*type juggling*) prima di confrontarli.
- **Confronto stretto (`===`):** confronta **sia il tipo sia il valore**, senza alcuna conversione.

Due comportamenti storici rendono pericoloso `==` nelle verifiche di sicurezza:
1. **Stringhe interpretate come numeri in notazione scientifica:** se una stringa inizia con `0e` seguita esclusivamente da cifre decimali (`0-9`), PHP la converte nel numero `0 × 10^n = 0`. Di conseguenza, due stringhe diverse che iniziano con `0e` e contengono solo cifre risultano uguali sotto `==` (`"0e123..." == "0e456..."` → `true`).
2. **Tipi inattesi da query string o JSON:** un parser query string (`?param[]=val`) o `json_decode` (`{"token": true}` / `{"token": 0}`) può passare array, booleani o interi al codice.
   - Funzioni come `strcmp($a, $b)` o `md5($a)` se ricevono un `array` emettono un warning e restituiscono `NULL`; in PHP `NULL == 0` e `NULL == false` sono valutati `true` (comportamento in parte mitigato da `TypeError` a partire da PHP 8.0, ma ancora critico su codice legacy PHP 7.x).
   - Un booleano `true` confrontato con `==` rispetto a qualsiasi stringa non vuota restituisce `true`.

### Race Condition (TOCTOU – Time-of-Check to Time-of-Use)
Una race condition nasce quando due o più thread/richieste concorrenti accedono a una risorsa condivisa senza mutua esclusione o atomicità.
Nel classico schema **Check-Then-Act**:
1. La richiesta A legge `saldo = 100`.
2. Prima che A aggiorni il database, la richiesta B legge anch'essa `saldo = 100`.
3. Entrambe superano il controllo `saldo >= 80`.
4. Entrambe eseguono l'operazione, portando lo stato applicativo a violare gli invarianti (es. doppio riscatto di un coupon monouso o prelievo superiore al saldo).

---

## 3. Flusso di analisi

1. **Controlla tutti i punti di confronto critici:** cerca con grep `==`, `!=`, `strcmp`, `in_array`, `switch` in file di autenticazione o validazione token.
2. **Verifica la validazione dei tipi in ingresso:** chiediti cosa succede se un parametro HTTP atteso come `string` arriva come `array`, `int`, `bool` o `null`.
3. **Mappa le transizioni di stato:** disegna gli stati possibili di un'entità (es. `ordine: creato → pagato → spedito`) e verifica che ogni endpoint controlli che lo stato attuale consenta la transizione richiesta.
4. **Esamina l'atomicità delle operazioni su DB/file:** per ogni lettura seguita da una scrittura dipendente dal valore letto, verifica se esiste una transazione con isolamento adeguato, un lock (`SELECT ... FOR UPDATE`) o un aggiornamento atomico condizionato.

---

## 4. Esempi didattici / Comandi di ispezione

### PHP: confronto vulnerabile vs confronto sicuro
```php
<?php
// ❌ VULNERABILE: confronto debole e nessuna validazione del tipo in ingresso
function verifyTokenInsecure($userInput, string $expectedHash): bool {
    // Se $userInput è un array (es. da JSON o ?token[]=x), in PHP < 8 hash() restituisce NULL
    // Inoltre, con == due stringhe "0e..." solo numeriche vengono valutate come 0 == 0
    return md5($userInput) == $expectedHash;
}

// ✅ CORRETTO: validazione del tipo e confronto a tempo costante (timing-safe)
function verifyTokenSecure(mixed $userInput, string $expectedHash): bool {
    if (!is_string($userInput)) {
        return false;
    }
    $calculated = hash('sha256', $userInput);
    // hash_equals verifica lunghezza, tipo e confronta in tempo costante
    return hash_equals($expectedHash, $calculated);
}
```

### Race Condition su saldo/coupon: pattern errato vs atomico (SQL)
```python
# ❌ VULNERABILE (TOCTOU): finestra temporale tra lettura e scrittura
def redeem_coupon_insecure(db, user_id: int, coupon_code: str) -> bool:
    row = db.execute("SELECT used FROM coupons WHERE code = ?", (coupon_code,)).fetchone()
    if not row or row["used"] == 1:
        return False
    # Richieste simultanee possono arrivare entrambe qui prima dell'UPDATE
    db.execute("UPDATE coupons SET used = 1 WHERE code = ?", (coupon_code,))
    db.execute("UPDATE users SET credit = credit + 10 WHERE id = ?", (user_id,))
    db.commit()
    return True


# ✅ CORRETTO: aggiornamento atomico condizionato all'interno di una transazione
def redeem_coupon_secure(db, user_id: int, coupon_code: str) -> bool:
    with db:  # Transazione atomica
        cursor = db.execute(
            "UPDATE coupons SET used = 1 WHERE code = ? AND used = 0",
            (coupon_code,),
        )
        # Solo la richiesta che modifica effettivamente 1 riga procede
        if cursor.rowcount != 1:
            return False
        db.execute("UPDATE users SET credit = credit + 10 WHERE id = ?", (user_id,))
    return True
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune:** affidarsi a `===` per confrontare segreti/HMAC invece di `hash_equals()` (o `hmac.compare_digest()` in Python).
  - **Buona pratica:** per segreti, HMAC e token usare sempre confronti a tempo costante per evitare side-channel basati sui tempi di risposta.
- **Errore comune:** in PHP 8.0+ pensare che il type juggling sia scomparso del tutto.
  - **Buona pratica:** PHP 8 ha ridotto i casi più sorprendenti (es. `"abc" == 0` ora è `false`), ma `"0e123" == "0e456"` rimane `true` con `==` perché entrambe sono stringhe numeriche. Usare sempre `===` e `strict: true`.
- **Errore comune:** gestire la concorrenza con `time.sleep()` o controlli solo lato frontend (es. disabilitare il bottone JS).
  - **Buona pratica:** garantire la consistenza a livello di database mediante vincoli `UNIQUE`, `UPDATE ... WHERE stato_atteso`, o lock pessimistici (`SELECT ... FOR UPDATE` su PostgreSQL/MySQL InnoDB).

> [!example] Nota su SQLite vs MySQL nella concorrenza
> In **SQLite**, il lock di scrittura è a livello di intero file database (`BEGIN IMMEDIATE` acquisisce subito il lock esclusivo in scrittura). In **MySQL/PostgreSQL**, il lock di default è a livello di riga: per prevenire race condition su più passaggi occorre usare `SELECT ... FOR UPDATE` dentro una transazione esplicita o il livello di isolamento `SERIALIZABLE`.
