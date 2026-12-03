---
tags:
  - cryptography
  - rsa
  - aes
  - xor
  - prng
---

# 🔐 Crypto – RSA, AES, XOR & PRNG

← Torna a [[00_INDEX_GARA]]

> [!info] Quando aprire questo file
> Hai davanti **testi codificati o cifrati**, parametri **`n, e, c` (RSA)**, blocchi **AES (ECB / CBC / CTR)**, operazioni **XOR**, hash o **generatori pseudocasuali (`random`, LCG)**.

**Mappa rapida:** [[#1. Riconoscimento al Volo: "Cosa stai guardando?"]] · [[#2. Encoding & XOR (con Snippet Python)]] · [[#3. RSA – Tabella Casi Notevoli & Template Python]] · [[#4. AES & Cifrari a Blocchi / Flusso]] · [[#5. PRNG, Hash & Curve Ellittiche (ECC / DH)]]

---

## 1. Riconoscimento al Volo: "Cosa stai guardando?"

| Indizio nella challenge | Categoria probabile | Prima verifica |
| :--- | :--- | :--- |
| Stringa con `=` finali / alfabeto `A-Z a-z 0-9 + /` | **Base64** (o Base32 se solo `A-Z 2-7`) | CyberChef *Magic* o `base64 -d` |
| Solo caratteri `0-9 a-f` di lunghezza pari | **Hex** (possibile XOR o ciphertext AES/hash) | Verifica lunghezza: 32 hex = 16 byte (1 blocco AES / MD5) |
| Numeri interi enormi (`n`, `e`, `c`, magari `p`, `q`, `dp`) | **RSA** | Controlla subito dimensione di `n`, valore di `e` (es. `3`) e numero di ciphertext |
| Ciphertext multiplo di 16 byte (32 hex) + blocchi identici | **AES-ECB** | Conta blocchi ripetuti da 16 byte; cerca un oracle `input \|\| flag` |
| Ciphertext + IV da 16 byte + messaggi di errore diversi | **AES-CBC** | Verifica Bit-Flipping su `IV` / $C_{k-1}$ o Padding Oracle |
| Due ciphertext cifrati con stesso nonce / chiave | **CTR / ChaCha20 / XOR** | Calcola $C_1 \oplus C_2 = P_1 \oplus P_2$ (known-plaintext / crib-dragging) |
| Script che usa `random.getrandbits` / `random.randint` | **PRNG Python (MT19937)** | Raccogli 624 output a 32 bit o verifica se il `seed` è prevedibile (es. `int(time.time())`) |

---

## 2. Encoding & XOR (con Snippet Python)

- **Prima mossa per qualsiasi testo strano:** passa il campione su **CyberChef** (*Magic*, *From Base64*, *From Hex*, *From Binary*, *ROT13*, *XOR Brute Force*).
- **Proprietà fondamentale dello XOR:** $A \oplus B = C \implies A \oplus C = B$ e $A \oplus A = 0$.
  - **Known-Plaintext:** se conosci il prefisso della flag (`CCIT{` o `flag{`), fai XOR tra i primi byte del ciphertext e il prefisso noto per ricavare i primi byte della chiave!
  - **Single-byte XOR:** testa tutte le 256 chiavi cercando solo byte ASCII stampabili o il prefisso della flag.
  - **Repeating-key XOR:** stima la lunghezza della chiave (distanza di Hamming / indice di coincidenza), poi risolvi ciascuna colonna come single-byte XOR.

```python
from itertools import cycle

def xor_bytes(data: bytes, key: bytes) -> bytes:
    return bytes(a ^ b for a, b in zip(data, cycle(key)))

# 1) Single-byte XOR brute-force
ct = bytes.fromhex("...")
for k in range(256):
    pt = bytes(b ^ k for b in ct)
    if b"flag{" in pt.lower() or b"ccit{" in pt.lower():
        print(f"Key={k:#x} -> {pt}")

# 2) Known-plaintext per recuperare i primi byte di una chiave ripetuta
prefix = b"CCIT{"
recovered_key_prefix = xor_bytes(ct[:len(prefix)], prefix)
print("Prefisso chiave:", recovered_key_prefix)
```

---

## 3. RSA – Tabella Casi Notevoli & Template Python

**Formule base:** $c \equiv m^e \pmod n$, $n = p \cdot q$, $\varphi(n) = (p-1)(q-1)$, $d \equiv e^{-1} \pmod{\varphi(n)}$, $m \equiv c^d \pmod n$.

| Condizione nel sorgente / nei parametri | Caso classico | Strategia risolutiva |
| :--- | :--- | :--- |
| **`e` piccolo** (es. `e = 3`) e $m^e < n$ | **Low Public Exponent** | Nessun wrap modulo $n$: radice `e`-esima intera `gmpy2.iroot(c, e)` |
| **`e` piccolo**, stesso `m` cifrato con `e` moduli diversi | **Håstad's Broadcast** | Teorema Cinese del Resto (`CRT`) sui `(c_i, n_i)` + `iroot(..., e)` |
| **`n` piccolo** (< 512 bit) o noto | **Fattorizzazione diretta** | FactorDB (`factordb.com`), `yafu`, `msieve`, `cado-nfs` |
| **`p` e `q` molto vicini** (`abs(p - q)` piccolo) | **Fermat Factorization** | Parti da $a = \lceil\sqrt{n}\rceil$ finché $a^2 - n = b^2$ è quadrato perfetto |
| **`d` molto piccolo** ($d < \frac{1}{3} n^{1/4}$) | **Wiener's Attack** | Frazioni continue su $e/n$ (libreria `owiener`) |
| **Stesso `n` e `m`**, esponenti coprimi `e1`, `e2` | **Common Modulus** | Identità di Bézout: $a e_1 + b e_2 = 1 \implies m \equiv c_1^a c_2^b \pmod n$ |
| **Più moduli condividono un primo** (`gcd(n1, n2) > 1`) | **Shared Prime** | `p = math.gcd(n1, n2)`, poi `q = n1 // p` |
| **Multi-prime RSA** ($n = p \cdot q \cdot r \dots$) | **Più fattori primi** | $\varphi(n) = \prod (p_i - 1)$, poi `d = inverse(e, phi)` |
| **Noti $n$ e $\varphi(n)$ (o $p + q$)** | **Recupero fattori $p, q$** | $S = p + q = n - \varphi(n) + 1 \implies x^2 - Sx + n = 0$ |

### Template Python RSA (`pycryptodome` + `gmpy2`)
```python
import math
import gmpy2
from Crypto.Util.number import long_to_bytes, bytes_to_long, inverse

# 1) Decifratura standard (noti p, q, e, c)
phi = (p - 1) * (q - 1)
d = inverse(e, phi)
m = pow(c, d, n)
print(long_to_bytes(m))

# 2) Radice e-esima intera (e piccolo senza riduzione modulo n)
root, exact = gmpy2.iroot(c, e)
if exact:
    print(long_to_bytes(int(root)))

# 3) Fermat Factorization (p e q vicini)
a = gmpy2.isqrt(n) + 1
while not gmpy2.is_square(a * a - n):
    a += 1
b = gmpy2.isqrt(a * a - n)
p, q = int(a - b), int(a + b)

# 4) Common Modulus (stesso n, stesso m, gcd(e1, e2) == 1)
g, a, b = gmpy2.gcdext(e1, e2)
assert g == 1
m = (pow(c1, int(a), n) * pow(c2, int(b), n)) % n
print(long_to_bytes(m))

# 5) Recupero p, q da n e phi(n)
S = n - phi + 1
disc = gmpy2.isqrt(S * S - 4 * n)
p, q = int((S + disc) // 2), int((S - disc) // 2)
```

---

## 4. AES & Cifrari a Blocchi / Flusso

### AES-ECB (Electronic Codebook)
- **Difetto strutturale:** ogni blocco da 16 byte viene cifrato in modo indipendente senza IV → blocchi identici di plaintext danno blocchi identici di ciphertext (e i blocchi possono essere riordinati o copiati tra messaggi: *ECB Cut-and-Paste*).
- **ECB Byte-at-a-Time Oracle:** se il server cifra `tuo_input || segreto`, invia un prefisso di lunghezza `16 - 1 - (len(known) % 16)` per isolare esattamente 1 byte sconosciuto a fine blocco, poi prova i 256 valori confrontando il blocco cifrato.

### AES-CBC (Cipher Block Chaining)
- **Bit-Flipping:** in decifratura $P_k = D_K(C_k) \oplus C_{k-1}$ (per $k=0$ si usa l'`IV`). Modificando il byte `i` di $C_{k-1}$ di una maschera $\Delta$, il byte `i` di $P_k$ cambia esattamente di $\Delta$:
  $$\Delta = \text{char\_attuale} \oplus \text{char\_desiderato} \implies C'_{k-1}[i] = C_{k-1}[i] \oplus \Delta$$
  *(Effetto collaterale: $P_{k-1}$ risulterà corrotto, ma $P_k$ sarà controllato con precisione — utile su campi testuali o JSON).*
- **Padding Oracle:** se il server distingue tra *errore di padding PKCS#7* e *errore applicativo*, puoi decifrare l'intero messaggio blocco per blocco testando i 256 valori del byte precedente.

### CTR / ChaCha20 / Stream Cipher (Nonce Reuse)
- Se due messaggi riusano la stessa coppia `(key, nonce)`, lo stesso keystream $K$ viene messo in XOR con entrambi:
  $$C_1 \oplus C_2 = (P_1 \oplus K) \oplus (P_2 \oplus K) = P_1 \oplus P_2$$
- Con un pezzo noto di $P_1$ (crib-dragging) ricavi immediatamente la porzione corrispondente di $P_2$.

---

## 5. PRNG, Hash & Curve Ellittiche (ECC / DH)

- **Seed debole:** controlla sempre se `random.seed(...)` usa `int(time.time())` o un intero piccolo facilmente enumerabile.
- **LCG ($s_{n+1} = (a \cdot s_n + c) \pmod m$):** con poche uscite consecutive si ricava `m` tramite `gcd` delle differenze tra determinanti $t_{i+2} t_i - t_{i+1}^2$ (dove $t_i = s_{i+1} - s_i$), poi $a$ e $c$.
- **Mersenne Twister (`random` di Python):** osservando 624 output interi a 32 bit (`random.getrandbits(32)`), si ricostruisce l'intero stato interno con `randcrack` per predire tutti i valori futuri (e invertire quelli passati).
- **Hash Length Extension (`MD5` / `SHA1` / `SHA256`):** sulle costruzioni Merkle-Damgård `H(secret || message)` (senza HMAC), noti `len(secret)` e `H`, puoi calcolare `H(secret || message || padding || extra)` senza conoscere `secret` (`hashpump` / `hashpumpy`).
- **Diffie-Hellman / ECC:** verifica sempre l'ordine del gruppo o della curva: ordini *smooth* (fattori primi piccoli) si risolvono con **Pohlig-Hellman** (in SageMath `discrete_log`), curve singolari o anomale ($|E(\mathbb{F}_p)| = p$) riducono il logaritmo discreto a un problema facile.
