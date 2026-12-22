# Cryptography — Verified 2026/27 Continuation (Lectures 14–20)

> **Scope:** Synced directly from `crittografia unico.md` (Prof. Daniele Venturi, Sapienza University of Rome, A.Y. 2026/27). Covers **Part IV §4** (L14 opening: VIL Strengthened Merkle–Damgård & compression heuristics), **Part V** (L14–L18 first half: Number Theory, `DL`/`CDH`/`DDH`, $\mathrm{QR}_p$, Elliptic Curves, DDH/DL primitives, RSA/TDPs/ElGamal PKE, Hash Proof Systems & Cramer–Shoup CCA-Secure PKE), and **Part VI** (L18 second half–L20: Digital Signatures, Textbook RSA attacks, Full-Domain Hash & ROM, Identification Schemes, $\Sigma$-Protocols, Fiat–Shamir, HVZK, Special Soundness, and Schnorr). Pair with `crittografia_L1_L13.md` (Parts I–IV §§1–3 + full Exam Guide) and `crittografia_post_L20.md` (provisional remainder).

### Quick Scope & Notation (Lectures 14–20)

- **Omitted / Deferred (`L14–20`):** OWF $\not\to$ CRH & OWF $\not\to$ KE/PKE impossibilities, Davies–Meyer ICM proof, PNT, AKS/Miller–Rabin details, Lagrange, $\mathbb{Z}_p^*$ cyclicity, general Bézout back-substitution, active MitM KE, EC group law, tight DDH random self-reducibility (possible future exercise), Naor–Reingold GGM proof, multi-bit PKCS #1 v1.5 CPA proof, $\mathrm{FACTORING} \implies \mathrm{RSA}$, formal TDP-to-PKE reduction, FHE, general publicly verifiable NIZKs, CRHF seed / full Cramer–Shoup assembly details, concrete $1/q_H$ tightness, active/MitM ID security, formal PoK/extractor & stateful prover $(P_1, P_2)$ definitions, lattice FDH/PQC, and Step 2 ($G_1 \to \mathrm{SS}$ rewinding, deferred to L21; provisional Bianco version in `crittografia_post_L20.md`).
- **Classroom Exercises (`L14–20`):** Extended Euclidean $(14,10)$ (`L14`), $\mathbb{Z}_7^*$ generator test (`L14`), breaking DDH in $\mathbb{Z}_p^*$ via $\mathrm{QR}_p$ (`L15`), tight DDH-PRG reduction (`L15`, possible future exercise), breaking ElGamal CCA via re-randomization & homomorphism (`L16`), optional reduction $G_1 \approx_c G_2$ from membership indistinguishability (`L18`), worked HVZK hybrid reduction $G_0 \approx_c H_1$ (`L20`).
- **Key Symbols:** $\mathbb{Z}_n^*$, $\varphi(n)$, $\mathrm{QR}_p$, $(\mathbb{G}, g, q) \gets \mathsf{GGen}(1^\lambda)$, $\mathrm{DL}/\mathrm{CDH}/\mathrm{DDH}$, $\mathrm{TDP}$, $\mathrm{HPS}\ (\mathsf{Setup}, \mathsf{Prove}, \mathsf{Ver})$, $\mathsf{Samp}/\overline{\mathsf{Samp}}$, $\mathcal{L}_{\mathrm{DDH}}$, $\mathrm{ROM}$, $\mathrm{FDH}$, $q_H, q_S$, $\Sigma$-protocol $(\alpha, \beta, \gamma)$, $\mathcal{B}_{\lambda, pk}$, $\mathrm{HVZK}$, $\mathrm{SS}$, $\Pi_{\mathrm{FS}}$.

---

## 4. Variable-Input-Length Merkle–Damgård and Compression Heuristics (Lecture 14, Slides 1–6)

### 4.1 Why Plain Merkle–Damgård Fails for Variable-Input-Length (VIL) Inputs

Theorem 3.4 applies only when both colliding strings share a fixed block count $d$. Once inputs can vary in length, plain unpadded Merkle–Damgård is **not** collision-resistant in general across all collision-resistant compression functions.

**Counterexample (Lecture 14, Slide 1):** Consider a compression function $\mathsf{cmps}_s : \{0,1\}^{2n} \to \{0,1\}^n$ satisfying $\mathsf{cmps}_s(0^{2n}) = 0^n$ (having a fixed point at $0^{2n}$ does not contradict collision resistance of $\mathsf{cmps}_s$ itself). Because $H^{\mathrm{MD}}_s$ initializes $y_0 = 0^n$, prepending a $0^n$ block keeps the chaining state stuck at $\mathsf{cmps}_s(0^n, 0^n) = 0^n$, so for **every** $x \in (\{0,1\}^n)^d$:

$$
H^{\mathrm{MD}}_s(x) = H^{\mathrm{MD}}_s(0^n \parallel x).
$$

As Venturi clarified in Q&A, this counterexample does not claim every compression function satisfies $\mathsf{cmps}_s(0^{2n}) = 0^n$; rather, it rules out proving a *generic* theorem for all CR compression functions without encoding input lengths. The structural flaw is that one legal input ($x$) is a **suffix** of another legal input ($0^n \parallel x$), so their chains coincide from the point where $x_1$ enters.

### 4.2 The Strengthened Merkle–Damgård Transform

To block cross-length collisions, restrict valid inputs using a **suffix-free encoding** so that no legal encoded input is ever a suffix of another legal encoded input.

> **Definition 4.1 (Strengthened Merkle–Damgård Transform).** Let $\{\mathsf{cmps}_s : \{0,1\}^{2n} \to \{0,1\}^n\}_{s \in \{0,1\}^\lambda}$ be a compression-function family. Given a message $x = (x_1, \dots, x_d) \in (\{0,1\}^n)^d$ (assuming the encoded length fits in $n$ bits, e.g., $n \ge 128 \implies d < 2^{128}$), form the $(d+1)$-block sequence $x_1, \dots, x_d, \langle \ell \rangle$ where $\langle \ell \rangle \in \{0,1\}^n$ encodes the input length in bits (or equivalently the block count $\langle d \rangle$—both ensure distinct lengths yield distinct final blocks), initialize $y_0 = 0^n$, iterate $y_i = \mathsf{cmps}_s(x_i, y_{i-1})$ for $i = 1, \dots, d$, and output
>
> $$
> H^*_s(x) = y_{d+1} = \mathsf{cmps}_s(\langle d \rangle \parallel y_d) \in \{0,1\}^n.
> $$

*(Classroom Q&A: even if $x = 1^n \parallel 1^n \parallel 1^n$ yields $x \parallel \langle 3n \rangle$ whose encoding bits happen to be all ones, inputs of different lengths still differ in their final block $\langle \ell \rangle$, so neither encoded string can be a suffix of the other. Returning to $x$ vs. $0^n \parallel x$ now produces $x_1, \dots, x_d, \langle d \rangle$ versus $0^n, x_1, \dots, x_d, \langle d+1 \rangle$.)*

> **Theorem 4.2 (VIL Collision Resistance of Strengthened Merkle–Damgård).** If $\{\mathsf{cmps}_s : \{0,1\}^{2n} \to \{0,1\}^n\}_{s \in \{0,1\}^\lambda}$ is collision-resistant, then the strengthened Merkle–Damgård family $\{H^*_s\}$ is collision-resistant for variable-input-length inputs.

**Proof (Lecture 14, Slide 4).** Given $s \gets \{0,1\}^\lambda$, suppose PPT adversary $A$ outputs distinct $x = (x_1, \dots, x_d)$ and $x' = (x'_1, \dots, x'_{d'})$ ($x \neq x'$) with $H^*_s(x) = H^*_s(x')$, and let $y_d, y'_{d'}$ denote the chaining values before the length block:
1. **Case 1 ($d' = d$):** Same proof as fixed-length MD (Theorem 3.4) over the $(d+1)$-block inputs $(x_1, \dots, x_d, \langle d \rangle)$ and $(x'_1, \dots, x'_d, \langle d \rangle)$: if $y_d \neq y'_d$, the final compression call already collides; if $y_d = y'_d$, scanning backward locates the largest $j \in \{1, \dots, d\}$ with $(x_j, y_{j-1}) \neq (x'_j, y'_{j-1})$ colliding under $\mathsf{cmps}_s$.
2. **Case 2 ($d' \neq d$):** Because $\langle d \rangle \neq \langle d' \rangle$, the inputs to the final compression call automatically differ while their outputs match:
   $$
   \mathsf{cmps}_s(\langle d \rangle \parallel y_d) = H^*_s(x) = H^*_s(x') = \mathsf{cmps}_s(\langle d' \rangle \parallel y'_{d'}),
   $$
   immediately yielding a collision for $\mathsf{cmps}_s$.

In both cases the reduction extracts a valid $\mathsf{cmps}_s$ collision with the same probability as $A$. $\qquad \square$

Real-world hash functions **MD5**, **SHA-1**, and **SHA-2** use this strengthened Merkle–Damgård structure.

### 4.3 Building Compression Functions: Theoretical Barrier vs. AES Davies–Meyer Heuristic

How is the underlying compression function $\mathsf{cmps}_s$ built (Step 1)?
- **Theoretical barrier (Lecture 14, Slide 5):** Unlike PRGs, PRFs, CPA/CCA encryption, and MACs (which all follow from OWFs), it is **impossible to construct CRHs generically (black-box) from OWFs**. *(Note by contrast that digital signatures can theoretically be built from OWFs, though impractically; in practice both CRHs and efficient signatures move beyond Minicrypt.)* Theoretical provable CRHs instead rely on concrete structured assumptions such as `FACTORING` or Discrete Logarithm (see Part V §2.3).
- **Practical heuristic (Davies–Meyer from AES, Slides 5–6):** Practical designs instantiate compression heuristically from a block cipher such as AES:
  $$
  \mathsf{cmps}(s, x) = \mathrm{AES}_s(x) \oplus x
  $$
  (using $s$ as the block-cipher key and feed-forward $\oplus x$ so knowing $s$ still does not let an attacker invert via $\mathrm{AES}_s^{-1}$). Crucially, **PRF security of AES does not prove collision resistance**: PRF security holds only when the key $s$ is **secret and uniformly random**, whereas in a CRH the seed $s$ is **public** and known/chosen by the adversary (removing the secret-key barrier that prevented inverting/replacing AES with a random table). Heuristic compression design is where historical standards such as MD5 and SHA-1 broke; **SHA-3** adopts a different permutation-based sponge approach (formal details skipped).

> ### ⚠️ [PROOF OMITTED / SCOPE — Lecture 14, Slides 5–6]
> The black-box separation $\mathrm{OWF} \not\to \mathrm{CRH}$ and any formal Ideal Cipher Model (ICM) proof of Davies–Meyer are omitted in class (*"we will not study this"*; see Part VII §1 for the provisional ICM summary).

---

# Part V — Number Theory, Diffie–Hellman, and Public-Key Encryption (Lectures 14–18 First Half)

Minicrypt relied on unstructured minimal assumptions ($\approx P \neq NP$, OWFs, or AES). Achieving **collision-resistant hashing** in theory, **key exchange** over public channels, and **public-key encryption** requires **structured concrete hardness assumptions**, drawn classically from **number theory** and post-quantumly from **lattices**. *(Classroom context: Shor's quantum algorithm breaks classical number-theoretic assumptions in quantum polynomial time, though current quantum hardware has only factored small integers such as $21$; nevertheless, "harvest now, decrypt later" motivates transitioning to post-quantum schemes, while number theory remains essential both for today's deployed standards and as mathematical foundation for lattices.)*

---

## 1. Modular Arithmetic, Factoring, and Diffie–Hellman Assumptions (Lecture 14, Slides 6–22)

### 1.1 Modular Arithmetic, $\mathbb{Z}_n^*$, and Euler's Totient

For modulus $n$, let $\mathbb{Z}_n = \{0, 1, \dots, n-1\}$ with arithmetic modulo $n$:
- **$(\mathbb{Z}_n, +)$ is an abelian group:** closed, associative, commutative, with identity $0$ and additive inverses $-a \bmod n$. Addition, multiplication, and Euclidean division modulo $n$ all run in polynomial time $\mathrm{poly}(\log n) = \mathrm{poly}(\lambda)$ in the binary length of $n$ (not exponential in $\log n$).
- **$(\mathbb{Z}_n, \cdot)$ is not a group in general:** multiplicative inverses do not always exist.

> **Lemma 1.1 (Non-Coprime Elements Are Not Invertible).** If $\gcd(a, n) > 1$, then $a \in \mathbb{Z}_n$ is not invertible modulo $n$.

**Proof (Lecture 14, Slides 7–8).** Assume toward a contradiction that $a$ is invertible, so there exists $b \in \mathbb{Z}_n$ with $a \cdot b \equiv 1 \pmod n$. Then $ab = 1 + qn$ for some integer $q \ge 0$, so $\gcd(a, n)$ divides both $ab$ and $qn$, hence divides $ab - qn = 1$. This forces $\gcd(a, n) = 1$, contradicting $\gcd(a, n) > 1$. $\qquad \square$

Conversely, as Corollary 1.2 shows next, $\gcd(a, n) = 1$ guarantees invertibility. This motivates the multiplicative group of units:

$$
\mathbb{Z}_n^* = \{ a \in \mathbb{Z}_n : \gcd(a, n) = 1 \}, \qquad \varphi(n) = \#\mathbb{Z}_n^* \text{ (Euler's totient function)}.
$$

Two special cases cover almost all of classical cryptography (stated without general proof on Slide 8):
1. **$n = p \cdot q$ for distinct primes $p, q$:** $\varphi(n) = (p - 1)(q - 1)$.
2. **$n = p$ prime:** every nonzero residue mod $p$ is coprime to $p$, so $\mathbb{Z}_p^* = \{1, \dots, p-1\}$ and $\varphi(p) = p - 1$.

### 1.2 Extended Euclidean Algorithm and Square-and-Multiply

> **Theorem 1.2 (Euclidean Algorithm & Bézout's Identity).** Given integers $a, b$, we can compute $\gcd(a, b)$ in polynomial time, and we can also find integers $u, v \in \mathbb{Z}$ such that $a u + b v = \gcd(a, b)$.
>
> **Corollary 1.2 (Efficient Modular Inversion).** If $\gcd(a, n) = 1$, then $a$ is invertible modulo $n$: finding $u, v$ with $a u + n v = 1$ gives $a u \equiv 1 \pmod n$, so $u \equiv a^{-1} \pmod n$.

**Proof of Theorem 1.2 (Lecture 14, Slides 10–13).** Assume $a \ge b > 0$. Because any common divisor of $(a, b)$ divides $a \bmod b$ and vice versa, $\gcd(a, b) = \gcd(b, a \bmod b)$. Setting $r_0 = a, r_1 = b$ and iterating Euclidean division $r_{i-1} = r_i q_i + r_{i+1}$ with $0 \le r_{i+1} < r_i$ preserves $\gcd(a, b) = \gcd(r_i, r_{i+1})$ until $r_{t+1} = 0$, returning $\gcd(a, b) = r_t$.

To prove polynomial running time (despite $a$ having $\lambda$ bits, so $O(a)$ steps would be exponential), we claim **remainders at least halve every two steps**: $r_{i+2} \le r_i / 2$ for all $0 \le i \le t - 2$:
- If $r_{i+1} \le r_i / 2$, then $r_{i+2} < r_{i+1} \le r_i / 2$ immediately.
- Otherwise $r_i > r_{i+1} > r_i / 2$. Since $q_{i+2} \ge 1$,
  $$
  r_{i+2} = r_i \bmod r_{i+1} = r_i - q_{i+2} r_{i+1} \le r_i - r_{i+1} < r_i - \frac{r_i}{2} = \frac{r_i}{2}.
  $$
Thus every two steps shrink the remainder by at least $1$ bit, terminating in $O(\log a) = O(\lambda)$ divisions and $O(\log^3 a) = \mathrm{poly}(\lambda)$ bit operations. To compute Bézout coefficients $(u, v)$, reverse the division equations starting from $r_t$ *(demonstrated by example rather than formal induction in class)*:

*Example ($a = 14,\ b = 10$, Slide 13):* $14 = 1 \cdot 10 + 4$, $10 = 2 \cdot 4 + 2$, $4 = 2 \cdot 2 + 0 \implies \gcd(14, 10) = 2$. Reversing:
$$
2 = 10 - 2 \cdot 4 = 10 - 2 \cdot (14 - 1 \cdot 10) = (-2) \cdot 14 + 3 \cdot 10 \implies u = -2,\ v = 3. \qquad \square
$$

#### Modular Exponentiation via Square-and-Multiply (Slide 14)

Computing $a^b \bmod n$ by multiplying $a$ by itself $b$ times would take exponential time when $b$ is $\lambda$-bit. Writing $b = (b_d, \dots, b_0)_2 = \sum_{i=0}^d b_i 2^i$ in binary decomposes
$$
a^b \equiv \prod_{i=0}^d a^{b_i 2^i} \equiv (a)^{b_0} \cdot (a^2)^{b_1} \cdot (a^4)^{b_2} \cdots (a^{2^d})^{b_d} \pmod n.
$$
Repeatedly squaring $a \mapsto a^2 \mapsto a^4 \mapsto \cdots \bmod n$ and multiplying by the current power whenever $b_i = 1$ requires $O(\log b) = \mathrm{poly}(\lambda)$ modular multiplications.

### 1.3 Prime Generation, Primality Testing, and `FACTORING`

Constructing RSA moduli requires generating random $\lambda$-bit primes efficiently:
- **Theorem (Prime Number Theorem — PNT, stated without proof):** Primes are infinite and the prime-counting function $\pi(x) = \#\{\text{primes} \le x\}$ satisfies $\pi(x) \ge x / \log x$. Consequently, sampling $x \gets [2^\lambda - 1]$ uniformly yields a prime with non-negligible probability
  $$
  \Pr[x \text{ prime} : x \in [2^\lambda - 1]] \ge \frac{(2^\lambda - 1)/\log(2^\lambda - 1)}{2^\lambda - 1} \approx \frac{1}{3\lambda}.
  $$
- **Fact (`PRIMES` $\in \mathbf{P}$, stated without proof):** Testing whether a candidate integer $n$ is prime runs in polynomial time—deterministically via **AKS** (theoretical, slow) and practically via the randomized PPT **Miller–Rabin** algorithm (which fixes the false positives of the Fermat test on **Carmichael numbers**). Repeating random sampling + primality testing $O(\lambda^2)$ times generates a $\lambda$-bit prime with overwhelming probability.

> **Assumption 1.3 (`FACTORING` Is a OWF).** Sampling random $\lambda$-bit primes $p, q$ and outputting $n = p \cdot q$ defines a one-way function: no PPT adversary given $(1^\lambda, n)$ recovers $(p, q)$ except with negligible probability.

The best classical factoring algorithm is the **Number Field Sieve**, which runs in sub-exponential time ($\approx 2^{n^\alpha}$ for $0 < \alpha < 1$, not polynomial); **Shor's algorithm** solves factoring in quantum polynomial time.

### 1.4 Euler's Theorem, Fermat's Little Theorem, and Cyclicity of $\mathbb{Z}_p^*$

> **Theorem 1.4 (Euler's Theorem & Fermat's Little Theorem).** For all $a \in \mathbb{Z}_n^*$:
> - **(i) Euler's Theorem:** $a^{\varphi(n)} \equiv 1 \pmod n$ (so $\varphi(n)$ is the order of $\mathbb{Z}_n^*$).
> - **(ii) Modular exponent reduction:** $a^b \equiv a^{b \bmod \varphi(n)} \pmod n$ for any integer $b \ge 0$.
> - **(iii) Fermat's Little Theorem:** When $n = p$ is prime, $a^{p-1} \equiv 1 \pmod p$ (so $p - 1$ is the order of $\mathbb{Z}_p^*$).

**Proof (Lecture 14, Slides 17–19).**
- `(i)` follows from **Lagrange's theorem** *(stated without proof)*: the cyclic subgroup $\{a^0, a^1, \dots, a^{d-1}\}$ generated by $a$ has multiplicative order $d$ dividing the group size $|\mathbb{Z}_n^*| = \varphi(n)$, so $\varphi(n) = d \cdot k$ and $a^{\varphi(n)} = (a^d)^k \equiv 1^k \equiv 1 \pmod n$.
- `(ii)` follows from `(i)`: writing $b = q \cdot \varphi(n) + (b \bmod \varphi(n))$ gives $a^b \equiv (a^{\varphi(n)})^q \cdot a^{b \bmod \varphi(n)} \equiv a^{b \bmod \varphi(n)} \pmod n$.
- `(iii)` follows from `(i)` by setting $n = p$ prime, where $\varphi(p) = p - 1$. $\qquad \square$

*(Remark on Slide 18: `(iii)` motivates the naive **Fermat primality test**—given $n$, check $a^{n-1} \bmod n$ for random bases $a$; if $\not\equiv 1$ then $n$ is definitely composite, whereas if $\equiv 1$ say "probably prime". Carmichael numbers are composite integers that pass for every coprime $a$, motivating Miller–Rabin.)*

**Cyclicity of $\mathbb{Z}_p^*$ (Slides 19–20):** For every prime $p$, the group $\mathbb{Z}_p^*$ is **cyclic** *(stated without proof; a generator can also be found efficiently)*: there exists a **generator** $g \in \mathbb{Z}_p^*$ whose powers enumerate the entire group,
$$
\{g^0, g^1, g^2, \dots, g^{p-2}\} = \mathbb{Z}_p^*.
$$
*Example in $\mathbb{Z}_7^* = \{1, 2, 3, 4, 5, 6\}$ (Slides 19–20):* $g = 3$ is a generator ($\{3^0, 3^1, 3^2, 3^3, 3^4, 3^5\} = \{1, 3, 2, 6, 4, 5\}$), whereas $2$ is **not** a generator because $2^0=1, 2^1=2, 2^2=4, 2^3=1 \pmod 7$ cycles at order $3$.

### 1.5 Diffie–Hellman Key Exchange and the DL / CDH / DDH Assumptions

Diffie and Hellman proposed sharing a secret key over a public channel observed by a **passive** eavesdropper Eve (initially over $\mathbb{G} = \mathbb{Z}_p^*$, though as Lecture 15 shows, $\mathbb{Z}_p^*$ itself fails DDH and must be replaced by a prime-order group):

```text
Alice (samples x <- Z_{p-1})                         Bob (samples y <- Z_{p-1})
                     X = g^x mod p
                  ------------------>    (Eve observes X, Y)
                     Y = g^y mod p
                  <------------------
SK = (g^y)^x = g^{xy} mod p                          SK = (g^x)^y = g^{xy} mod p
```

Analyzing passive security motivates three progressively stronger hardness assumptions (Slides 21–22):
- **Discrete Logarithm (`DL`) Assumption:** $f(x) = g^x \bmod p$ is a one-way function: given $g^x \bmod p$ for random $x$, no PPT adversary recovers $x$ except with negligible probability. The best classical algorithm is **Index Calculus** (sub-exponential time in $\mathbb{Z}_p^*$).
- **Computational Diffie–Hellman (`CDH`) Assumption:** Given $(g^x, g^y)$ for independent random $x, y$, no PPT adversary computes $g^{xy}$ with non-negligible probability (capturing that Eve cannot compute the DH session key $SK$).
- **Decisional Diffie–Hellman (`DDH`) Assumption:** Given $(g^x, g^y, Z)$ for independent random $x, y, z$, no PPT adversary distinguishes a real DH tuple from a random group element:
  $$
  (g^x,\ g^y,\ g^{xy}) \approx_c (g^x,\ g^y,\ g^z).
  $$
  `DDH` is needed in cryptography because downstream symmetric primitives (like AES or PRF-OTP) require a **pseudorandom** key, not merely one that is hard to compute in full.

**Assumption Hierarchy (Slide 22):**
$$
\mathrm{DDH} \implies \mathrm{CDH} \implies \mathrm{DL}.
$$
Indeed, an adversary breaking `DL` recovers $x$ and computes $(g^y)^x = g^{xy}$ (breaking `CDH`), while an adversary breaking `CDH` computes $g^{xy}$ and tests $Z \stackrel{?}{=} g^{xy}$ (breaking `DDH`). Conversely, **nobody knows whether $\mathrm{DL} \implies \mathrm{CDH}$**, and Lecture 15 proves that `DDH` **does not hold** in $\mathbb{Z}_p^*$ even though `DL` appears hard there.

---

## 2. DDH-Friendly Groups and Cryptographic Primitives from Number Theory (Lecture 15, Slides 1–9)

### 2.1 Why DDH Fails in $\mathbb{Z}_p^*$

> **Proposition 2.1 (`DDH` Is Easy in $\mathbb{Z}_p^*$).** For any odd prime $p$, the DDH problem in $\mathbb{Z}_p^* = \langle g \rangle$ is broken in polynomial time with advantage $1/4$.

**Proof (Lecture 15, Slides 1–3).** Define the set of **quadratic residues** modulo $p$:
$$
\mathrm{QR}_p = \{ y \in \mathbb{Z}_p^* : y = x^2 \text{ for } x \in \mathbb{Z}_p^* \} = \{ y : y = g^z,\ z \text{ even} \}.
$$
We can efficiently test whether $y \in \mathrm{QR}_p$ via **Euler's Criterion** ($y^{(p-1)/2} \equiv 1 \pmod p$):
- If $y = g^{2z'}$ (even exponent), then $y^{(p-1)/2} \equiv g^{z'(p-1)} = (g^{p-1})^{z'} \equiv 1 \pmod p$ by Fermat's Little Theorem.
- If $y = g^{2z'+1}$ (odd exponent), then $y^{(p-1)/2} \equiv (g^{2z'+1})^{(p-1)/2} = (g^{p-1})^{z'} \cdot g^{(p-1)/2} \equiv 1 \cdot g^{(p-1)/2} \not\equiv 1 \pmod p$, since $g$ has order $p - 1 > (p-1)/2$.

Thus half of $\mathbb{Z}_p^*$ are squares and half are non-squares. For random $x, y, z \gets \mathbb{Z}_{p-1}$:
- $g^z \in \mathrm{QR}_p$ with probability $1/2$ (since $z$ is even w.p. $1/2$).
- $g^{xy} \in \mathrm{QR}_p$ iff $xy$ is even, which happens iff $x$ is even or $y$ is even (or both), i.e. with probability $1 - \frac{1}{2}\cdot\frac{1}{2} = \frac{3}{4}$.

A PPT distinguisher given $(X = g^x,\ Y = g^y,\ Z)$ simply checks $Z^{(p-1)/2} \stackrel{?}{\equiv} 1 \pmod p$ and outputs $1$ iff $Z \in \mathrm{QR}_p$, achieving distinguishing advantage $|3/4 - 1/2| = 1/4$. $\qquad \square$

*(Classroom Q&A: restricting $x, y$ to be odd fails too—$g^x$ would no longer be uniform and $g^{xy}$ would always be a non-square while $g^z$ is a non-square w.p. $1/2$. The real fix is changing the group so every group element is a square.)*

### 2.2 DDH-Friendly Groups: Safe-Prime $\mathrm{QR}_p$, Elliptic Curves, and $\mathsf{GGen}$

Two standard group families restore `DDH` hardness (Slides 3–4):
1. **Quadratic residues modulo a safe prime:** Choose $p = 2q + 1$ where both $p$ and $q$ are prime. Then $\mathbb{G} = \mathrm{QR}_p$ is still **cyclic** and has **prime order** $q = (p-1)/2$. All elements are squares, no nontrivial subgroups exist, and no `DDH` attack faster than solving `DL` is known.
2. **Prime-order Elliptic Curves:** Consider a cubic curve modulo a prime $p$ (standard Weierstrass form $y^2 \equiv x^3 + ax + b \pmod p$ plus a formal identity point at infinity). Defining $P + Q = R$ geometrically by intersecting the line through $P, Q$ with the curve at $-R$ and reflecting across the $x$-axis gives an abelian group (group-law proof omitted). **Why Elliptic Curves are preferred in practice:** Index Calculus exploits modular arithmetic structure in $\mathbb{Z}_p^*/\mathrm{QR}_p$, whereas only slower generic algorithms work on elliptic curves; thus equivalent security needs ~300–340-bit EC parameters instead of ~2048-bit modular integers.

Going forward, abstract the group setup with a PPT generator $(\mathbb{G}, g, q) \gets \mathsf{GGen}(1^\lambda)$ outputting a cyclic group $\mathbb{G} = \langle g \rangle$ of prime order $q$ (with $|q|$ chosen for $\lambda$-bit security against best-known attacks). Three practical caveats noted in Lecture 15:
- **Active security (MitM):** Unauthenticated Diffie–Hellman is passive-secure only; defending against active tampering requires authenticating messages via digital signatures (deferred until signatures are introduced).
- **Group elements vs. random key bits:** A DDH-derived key $g^{xy}$ is pseudorandom in $\mathbb{G}$, not automatically a uniform bitstring; practical protocols (such as TLS 1.3) pass $g^{xy}$ through a **KDF / computational extractor** (heuristically SHA-2 / HKDF).
- **Parameter backdoors:** In standardized elliptic-curve PRGs (e.g., NIST Dual_EC revealed by Snowden), choosing a second public element $h = g^x$ while secretly retaining $x$ lets the parameter creator predict future PRG outputs.

### 2.3 Rebuilding PRGs, PRFs, and CRHs from Number Theory

Algebraic hardness yields all symmetric primitives—and also CRHs, overcoming the OWF black-box barrier (Slides 5–9):

1. **PRG from `DDH` (Slides 5–6):** For $(\mathbb{G}, g, q) \gets \mathsf{GGen}(1^\lambda)$,
   $$
   G_{g, q}(x, y) = (g^x,\ g^y,\ g^{xy}) \in \mathbb{G}^3 \qquad \bigl((x, y) \gets \mathbb{Z}_q^2\bigr)
   $$
   is immediately a PRG over $\mathbb{G}^3$ by `DDH`. Reusing $x$ improves stretch to length-doubling ($\mathbb{Z}_q^{\ell+1} \to \mathbb{G}^{2\ell+1}$):
   $$
   G_{g, q}(x, y_1, \dots, y_\ell) = (g^x,\ g^{y_1}, g^{xy_1},\ g^{y_2}, g^{xy_2},\ \dots,\ g^{y_\ell}, g^{xy_\ell}).
   $$
   A simple **hybrid argument** replaces $g^{xy_1}, \dots, g^{xy_\ell}$ with independent random $g^{z_1}, \dots, g^{z_\ell}$ one by one, losing a factor $\ell$ in distinguishing advantage ($\ell \cdot \varepsilon$). *(Remark on **reduction tightness**: random self-reducibility of `DDH` can amplify a single `DDH` challenge into $\ell$ tuples simultaneously, avoiding the $\ell$-factor loss—important when sizing real-world primes, though omitted in detail.)*

2. **Naor–Reingold PRF from `DDH` (Slides 6–8):** Let $\vec{a} = (a_0, a_1, \dots, a_n) \gets \mathbb{Z}_q^{n+1}$ be the secret key and $x = (x_1, \dots, x_n) \in \{0,1\}^n$. Define $F_{q, g, \vec{a}} : \{0,1\}^n \to \mathbb{G}$ by
   $$
   F_{q, g, \vec{a}}(x_1, \dots, x_n) = g^{\, a_0 \prod_{i=1}^n a_i^{x_i}}.
   $$
   As Slide 7 illustrates, this is **"GGM in disguise"**: place $g^{a_0}$ at the tree root; at level $i \in \{1, \dots, n\}$, apply the secret-keyed 2-way expander $G_{q, g, a_i}(g^b) = G_0(g^b) \parallel G_1(g^b) = (g^b,\ g^{a_i b})$ (left branch `0` keeps the exponent unchanged; right branch `1` multiplies the exponent by $a_i$). Security follows by the same level-by-level GGM induction under `DDH` (full proof left as an extension of Lecture 8).

3. **CRH from `DL` (Slides 8–9):** Over any cyclic group $\mathbb{G}$ of **prime order** $q$ with public elements $(g_1, g_2) \in \mathbb{G}^2$ (where $g_2 = g$ and $g_1 \gets \mathbb{G}$ is uniform), define $H_{g_1, g_2} : \mathbb{Z}_q^2 \to \mathbb{G}$ by
   $$
   H_{g_1, g_2}(x_1, x_2) = g_1^{x_1} \cdot g_2^{x_2}.
   $$

   > **Theorem 2.2 (Collision Resistance from `DL`).** If the `DL` assumption holds over prime-order $\mathsf{GGen}(1^\lambda)$, then $\{H_{g_1, g_2}\}$ is collision-resistant.

   **Proof (Lecture 15, Slides 8–9).** Given a PPT collision finder $A_{\mathrm{CR}}$ against $\{H_{g_1, g_2}\}$, build a PPT solver $A_{\mathrm{DL}}$ against the `DL` challenger $\mathcal{C}_{\mathrm{DL}}$ receiving $(\mathbb{G}, g, y = g^x, q)$:
   1. $A_{\mathrm{DL}}$ sets $g_2 = g$ and $g_1 = y$, and runs $A_{\mathrm{CR}}(\mathbb{G}, g_1, g_2, q)$.
   2. When $A_{\mathrm{CR}}$ returns a valid collision $(x_1, x_2) \neq (x'_1, x'_2)$ with $g_1^{x_1} g_2^{x_2} = g_1^{x'_1} g_2^{x'_2}$, rearranging gives
      $$
      g_1^{x_1 - x'_1} = g_2^{x'_2 - x_2}.
      $$
   3. Because $(x_1, x_2) \neq (x'_1, x'_2)$ and $g_2 = g \neq 1_{\mathbb{G}}$ has **prime order** $q$, we must have $x_1 - x'_1 \not\equiv 0 \pmod q$ (otherwise $1_{\mathbb{G}} = g_2^{x'_2 - x_2}$ would force $x_2 \equiv x'_2 \pmod q$, contradicting distinctness). Since $q$ is prime, $(x_1 - x'_1)^{-1} \bmod q$ always exists, so $A_{\mathrm{DL}}$ computes and outputs
      $$
      \log_g y = (x'_2 - x_2)(x_1 - x'_1)^{-1} \bmod q
      $$
      with the exact same probability that $A_{\mathrm{CR}}$ succeeds, contradicting `DL`. $\qquad \square$

---

## 3. Public-Key Encryption: RSA, Trapdoor Permutations, and ElGamal (Lecture 16, Slides 1–17)

### 3.1 The Asymmetric Paradigm, PKI, and Identity-Based Encryption Overview

Public-key cryptography removes the pre-shared key assumption and splits into two core primitives (Slide 1):
- **Public-Key Encryption (PKE):** Bob generates $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$ and publishes $pk$; Alice encrypts $c \gets \mathsf{Enc}(pk, m)$ using only $pk$, and Bob recovers $m = \mathsf{Dec}(sk, c)$ using $sk$.
- **Digital Signatures (DSIG):** Alice holds $(sk, pk)$, signs $\sigma \gets \mathsf{Sign}(sk, m)$, and anyone verifies $\mathsf{Vrfy}(pk, m, \sigma) \in \{0, 1\}$ (Accept/Reject) using only $pk$—providing non-repudiation (in contrast to zero-knowledge). *(Formally developed in Part VI §1.)*

**Implicit necessary assumption — Public-Key Infrastructure (PKI, Slide 2):** Both primitives silently assume Alice and Bob **trust that $pk$ actually belongs to its claimed owner**; otherwise Eve substitutes her own $pk_E$ in a MitM attack (just as unauthenticated DH falls to MitM unless messages are authenticated). In practice, **Certificate Authorities (CAs)** *certify* public keys by signing `(identity, pk)` bindings, forming certificate chains anchored in root CA public keys hardwired into operating systems and browsers (with certificate expiration and revocation lists CRLs/OCSP forming the primary practical bottleneck).

**Identity-Based Encryption overview (Shamir 1984, Slide 3):** To eliminate certificates (since a raw 2000-bit `pk` reveals no human identity), Shamir proposed using an arbitrary identifier such as $\mathrm{ID}_{\mathrm{Bob}}$ (email, SSN) directly as Bob's public key. Because anyone knows $\mathrm{ID}_{\mathrm{Bob}}$, Bob cannot generate his matching secret key alone; a central **Key Generation Center (KGC)** holding a master secret key `MSK` issues $\mathrm{SK}_{\mathrm{Bob}}$. IBE trades PKI management for **key escrow** (the KGC can decrypt all ciphertexts unless decentralized via MPC) and leads toward fine-grained **Attribute-Based Encryption** *(context only in L16; see Part VII §7 for provisional formalizations)*.

### 3.2 PKE Security Definitions: `IND-CPA` and `IND-CCA`

> **Definition 3.1 (`IND-CPA` and `IND-CCA` for PKE, Slides 5–6).** For a PKE scheme $\Pi = (\mathsf{KGen}, \mathsf{Enc}, \mathsf{Dec})$:
> - **$\mathsf{Game}^{\mathrm{cpa}}_{\Pi, A}(\lambda, b)$:** Challenger samples $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$ and sends $pk$ to $A$; $A$ outputs equal-length $(m^*_0, m^*_1)$; Challenger sends $c^* \gets \mathsf{Enc}(pk, m^*_b)$; $A$ outputs $b' \in \{0, 1\}$. $\Pi$ is **IND-CPA secure** if $\mathsf{Game}^{\mathrm{cpa}}_{\Pi, A}(\lambda, 0) \approx_c \mathsf{Game}^{\mathrm{cpa}}_{\Pi, A}(\lambda, 1)$ for all PPT $A$.
> - **$\mathsf{Game}^{\mathrm{cca}}_{\Pi, A}(\lambda, b)$:** Identical to CPA, except $A$ additionally has oracle access to $\mathsf{Dec}_{sk}(\cdot)$ before and after the challenge on any ciphertext $c \neq c^*$.

**Key consequence vs. SKE:** Because $A$ receives $pk$ upfront, $A$ can run $\mathsf{Enc}(pk, \cdot)$ locally without an encryption oracle. Consequently, **no deterministic PKE scheme can be `IND-CPA` secure** (given $c^*$, $A$ simply tests whether $\mathsf{Enc}(pk, m^*_0) = c^*$).

### 3.3 Textbook RSA, Randomized Padding, and the `RSA` Assumption

The first concrete PKE scheme (Rivest–Shamir–Adleman) builds on modular arithmetic mod $n = pq$ (Slides 4–5):
- **$\mathsf{KGen}(1^\lambda)$:** Sample random $\lambda$-bit primes $p, q$, set $n = p \cdot q$ and $\varphi(n) = (p-1)(q-1)$, pick $e, d$ satisfying $e \cdot d \equiv 1 \pmod{\varphi(n)}$ (e.g., fixed $e$ coprime to $\varphi(n)$ and $d = e^{-1} \bmod \varphi(n)$ via Extended Euclidean). Output $pk = (n, e)$, $sk = (n, d)$.
- **$\mathsf{Enc}_{pk}(m \in \mathbb{Z}_n^*)$:** $c = m^e \bmod n$.
- **$\mathsf{Dec}_{sk}(c)$:** $c^d \bmod n$.

**Correctness:** Since $ed = t \cdot \varphi(n) + 1$ for some integer $t$, Euler's theorem gives $c^d \equiv (m^e)^d \equiv (m^{\varphi(n)})^t \cdot m \equiv 1 \cdot m \equiv m \pmod n$.

**Security status of RSA (Slides 5, 7–9):**
1. **Textbook RSA is not `IND-CPA` secure** because $\mathsf{Enc}$ is deterministic.
2. **Randomized padding (`PKCS #1 v1.5` idea):** Define $c = (m \parallel r)^e \bmod n$ for random $r$ (plus structural formatting bits).
   - **Randomness length:** $|r|$ must be $\omega(\log \lambda)$; if $|r| = O(\log \lambda)$, $A$ can enumerate all $2^{|r|} = \mathrm{poly}(\lambda)$ candidates and test $(m^*_b \parallel r)^e \stackrel{?}{=} c^*$.
   - **1-bit messages ($|m| = 1$):** Provably `IND-CPA` secure—not from `FACTORING` directly, but under the **RSA Assumption** (given $(n, e)$ and $x^e \bmod n$ for $x \gets \mathbb{Z}_n^*$, no PPT adversary outputs $x$ except with negligible probability). Clearly $\mathrm{RSA} \implies \mathrm{FACTORING}$ (factoring $n$ reveals $\varphi(n)$ and $d = e^{-1} \bmod \varphi(n)$), whereas whether $\mathrm{FACTORING} \implies \mathrm{RSA}$ remains open.
   - **Practical lengths ($|m| \approx |r|$):** CPA security of PKCS #1 v1.5 padding under the RSA assumption alone remains **unproven** (CCA-secure OAEP in the ROM is left in provisional Part VII §4.1).

### 3.4 Trapdoor Permutations (`TDP`) and `IND-CPA` PKE from Any `TDP`

Plain OWFs/OWPs cannot yield PKE via black-box constructions; what RSA exemplifies is a **trapdoor permutation (TDP)** (Slides 9–11):

> **Definition 3.2 (Trapdoor Permutation — `TDP`).** A **trapdoor permutation** is a triple of PPT algorithms $\Pi = (\mathsf{KGen}, f, f^{-1})$ where $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$, $f_{pk} : \mathcal{X} \to \mathcal{X}$ is an efficiently computable permutation, $f^{-1}_{sk}(f_{pk}(x)) = x$ for all $x \in \mathcal{X}$, and $f_{pk}$ is one-way given only $pk$.

In RSA, $f_{pk}(x) = x^e \bmod n$ and $f^{-1}_{sk}(y) = y^d \bmod n$ over $\mathcal{X} = \mathbb{Z}_n^*$, which is one-way under the `RSA` assumption.

> **Theorem 3.3 (`TDP`s Imply `IND-CPA` PKE).** If trapdoor permutations exist, then `IND-CPA`-secure PKE exists for messages of arbitrary polynomial length.

**Proof sketch (Lecture 16, Slides 10–11).** By Goldreich–Levin (or specific predicates like RSA's LSB), every one-way permutation $f_{pk}$ admits a hard-core predicate $h_{pk} : \mathcal{X} \to \{0, 1\}$. For 1-bit messages $m \in \{0, 1\}$, define
$$
\mathsf{Enc}(pk, m) = \bigl(f_{pk}(r),\ h_{pk}(r) \oplus m\bigr) \qquad (r \gets \mathcal{X}),
$$
with decryption $\mathsf{Dec}(sk, (c_0, c_1)) = c_1 \oplus h_{pk}(f^{-1}_{sk}(c_0))$. Given $f_{pk}(r)$, $h_{pk}(r) \approx_c U_1$ masks $m$ just like OTP (see Part VII Problem 6.1 for the formal reduction). Multi-bit messages $m \in \{0, 1\}^n$ can be encrypted bit-by-bit using independent randomness $r_1, \dots, r_n$, yielding long ciphertexts. $\qquad \square$

### 3.5 ElGamal PKE, Full `IND-CPA` Proof, and `IND-CCA` Insecurity

Under `DDH`, **ElGamal PKE** encrypts entire group elements in a single compact ciphertext without bit-by-bit Goldreich–Levin (Slides 12–17):
- **$\mathsf{KGen}(1^\lambda)$:** Sample $(\mathbb{G}, g, q) \gets \mathsf{GGen}(1^\lambda)$ and $x \gets \mathbb{Z}_q$; set $pk = (\mathbb{G}, g, q, h = g^x)$ and $sk = x$.
- **$\mathsf{Enc}(pk, m \in \mathbb{G})$:** Sample $r \gets \mathbb{Z}_q$ and output $c = (c_1, c_2) = (g^r,\ h^r \cdot m)$.
- **$\mathsf{Dec}(sk, (c_1, c_2))$:** Output
  $$
  \frac{c_2}{(c_1)^x} = \frac{h^r \cdot m}{(g^r)^x} = \frac{h^r \cdot m}{(g^x)^r} = \frac{h^r \cdot m}{h^r} = m.
  $$

> **Theorem 3.4 (`IND-CPA` Security of ElGamal).** Under the `DDH` assumption for $\mathsf{GGen}$, ElGamal PKE is `IND-CPA` secure.

**Proof (Lecture 16, Slides 13–15).** Let $G(\lambda, b) = \mathsf{Game}^{\mathrm{cpa}}_{\Pi, A}(\lambda, b)$, where $A$ receives $pk = h = g^x$, submits $(m^*_0, m^*_1)$, and receives $(c^*_1 = g^r,\ c^*_2 = h^r \cdot m^*_b)$. Define hybrid $H(\lambda, b)$ identically except $c^*_2 = g^z \cdot m^*_b$ for an independent random $z \gets \mathbb{Z}_q$.
1. **$\forall b \in \{0, 1\},\ G(\lambda, b) \approx_c H(\lambda, b)$:** Build a PPT reduction $\mathcal{B}$ against the `DDH` challenger $\mathcal{C}$ giving $(\mathbb{G}, g, q, X = g^x, Y = g^r, Z)$ (where $Z = g^{rx}$ or $Z = g^z$). *(Note: for fixed $b$, the inner adversary $A$ distinguishes $G(\lambda, b)$ from $H(\lambda, b)$—not $G(\lambda,0)$ from $G(\lambda,1)$—and must receive $pk = X = g^x$ first.)*
   - $\mathcal{B}$ sends $pk = X$ to $A$, receives $(m^*_0, m^*_1)$, returns $(Y,\ Z \cdot m^*_b)$ to $A$, and forwards $A$'s output bit $b'$ to $\mathcal{C}$.
   - If $Z = g^{xr}$, then $(Y, Z \cdot m^*_b) = (g^r, X^r \cdot m^*_b)$, matching $A$'s view in $G(\lambda, b)$ identically.
   - If $Z = g^z$, then $(Y, Z \cdot m^*_b) = (g^r, g^z \cdot m^*_b)$, matching $A$'s view in $H(\lambda, b)$ identically.
   By `DDH`, no PPT $A$ distinguishes $G(\lambda, b)$ from $H(\lambda, b)$ (zero reduction loss).
2. **$H(\lambda, 0) \equiv H(\lambda, 1)$:** Since $z \gets \mathbb{Z}_q$ is independent of $(g, x, r, m^*_0, m^*_1)$, $g^z$ is uniform in $\mathbb{G}$ and hence $c^*_2 = g^z \cdot m^*_b$ is identically distributed to a uniform $V \gets \mathbb{G}$ independent of $b$. Thus $(c^*_1 = g^r,\ c^*_2 = g^z \cdot m^*_b) \equiv (c^*_1 = g^r,\ c^*_2 = V)$, giving $H(\lambda, 0) \equiv H(\lambda, 1)$.

By transitivity, $G(\lambda, 0) \approx_c H(\lambda, 0) \equiv H(\lambda, 1) \approx_c G(\lambda, 1)$. $\qquad \square$

#### Why ElGamal (and RSA) Fail `IND-CCA`: Re-Randomization & Partial Homomorphism (Slides 16–17)

Neither padded RSA nor ElGamal achieves `IND-CCA` security. Given any ElGamal challenge ciphertext $c^* = (c_1, c_2) = (g^r, h^r \cdot m)$:
- **Re-randomization attack (Slide 16):** Sample $\tilde{r} \gets \mathbb{Z}_q \setminus \{0\}$ and compute
  $$
  \tilde{c} = \bigl(c_1 \cdot g^{\tilde{r}},\ c_2 \cdot h^{\tilde{r}}\bigr) = \bigl(g^{r + \tilde{r}},\ h^{r + \tilde{r}} \cdot m\bigr) \neq c^*.
  $$
  Even without knowing $m$ or $sk$, the CCA adversary produces a fresh valid encryption of the *exact same* plaintext $m^*_b$, queries $\mathsf{Dec}_{sk}(\tilde{c})$, and recovers $m^*_b$ with probability $1$.
- **Partially homomorphic property (Slide 17):** Given two ciphertexts $c = (g^r, h^r \cdot m)$ and $c' = (g^{r'}, h^{r'} \cdot m')$, component-wise multiplication yields
  $$
  \tilde{c} = (c_1 \cdot c'_1,\ c_2 \cdot c'_2) = \bigl(g^{r + r'},\ h^{r + r'} \cdot (m \cdot m')\bigr),
  $$
  an encryption of the product $m \cdot m'$ (viewed negatively as **malleability** enabling another CCA attack via multiplying by an encryption of a known $m' \neq 1$, and viewed positively as **partial multiplicative homomorphism** for privacy-preserving computation). Going further to **Fully Homomorphic Encryption (FHE)**—evaluating *arbitrary* functions $f$ on encrypted data without decrypting—remained an open problem for decades until Craig Gentry's breakthrough construction *(mentioned for context)*.

---

## 4. Hash Proof Systems and Cramer–Shoup CCA-Secure PKE (Lectures 17 & 18, Slides 1–13)

Both randomized RSA (vulnerable in practice to Bleichenbacher's adaptive chosen-ciphertext attack in early TLS) and ElGamal fail `IND-CCA` security. **Cramer and Shoup** first constructed an explicit `IND-CCA`-secure PKE scheme from `DDH` in **1998** and then abstracted the paradigm into **Hash Proof Systems (HPS)** in **2002**, yielding a general modular recipe for CCA-secure PKE from multiple hardness assumptions (Lecture 17, Slide 1).

### 4.1 Hash Proof Systems: Syntax, Completeness, Universality, and Labels

Let $\mathcal{L} \subseteq \mathcal{NP}$ be an NP language defined by a polynomial-time relation $R : \{0,1\}^* \times \{0,1\}^* \to \{0,1\}$:
$$
\mathcal{L} = \bigl\{\, y \in \{0,1\}^* : \exists x \in \{0,1\}^* \text{ s.t. } R(x, y) = 1 \,\bigr\},
$$
where $y$ is a statement and $x$ is its witness (Slide 1). A **Hash Proof System (HPS)** is modeled as a special **designated-verifier non-interactive proof** for $\mathcal{L}$ consisting of three PPT algorithms $(\mathsf{Setup}, \mathsf{Prove}, \mathsf{Ver})$ with proof space $\mathcal{P}$ (Slide 2):
- **$\mathsf{Setup}(1^\lambda) \to (pk, sk)$:** Samples a reusable public/secret key pair (independent of the statement $y$).
- **$\mathsf{Prove}(pk, y, x) \to \pi$:** Given $pk$, statement $y \in \mathcal{L}$, and witness $x$, computes a proof $\pi \in \mathcal{P}$.
- **$\mathsf{Ver}(sk, y) \to \tilde{\pi}$:** Using $sk$ and $y$ alone (without $x$ or $\pi$), deterministically recomputes $\tilde{\pi} \in \mathcal{P}$ (defined for *all* $y$, including $y \notin \mathcal{L}$).

```text
Prove(pk, y, x)  -------- pi -------->  Ver(sk, y) -> pi_tilde   (accepts iff pi == pi_tilde)
```

> **Definition 4.1 (Completeness and $t$-Universality of an HPS — L17, Slides 2–4).**
> 1. **Completeness:** For every $(x, y)$ such that $R(x, y) = 1$,
>    $$
>    \Pr\bigl[\pi = \tilde{\pi} : (pk, sk) \gets \mathsf{Setup}(1^\lambda),\; \pi \gets \mathsf{Prove}(pk, y, x),\; \tilde{\pi} \gets \mathsf{Ver}(sk, y)\bigr] = 1.
>    $$
> 2. **$t$-Universality:** The HPS is **$t$-universal** if for every $t$ **distinct** false statements $y_1, \dots, y_t \notin \mathcal{L}$,
>    $$
>    \bigl(pk,\ \mathsf{Ver}(sk, y_1),\ \dots,\ \mathsf{Ver}(sk, y_t)\bigr) \equiv \bigl(pk,\ v_1,\ \dots,\ v_t\bigr),
>    $$
>    where $(pk, sk) \gets \mathsf{Setup}(1^\lambda)$ and $v_1, \dots, v_t \gets \mathcal{P}$ are independent and uniformly random.

**Zero knowledge vs. soundness intuition (L17, Slides 3–4):**
- In general publicly verifiable non-interactive zero-knowledge (NIZK) proofs, $\mathsf{Ver}(pk, y, \pi) \in \{0,1\}$ holds no $sk$, and zero knowledge demands a separate PPT trapdoor simulator $\mathsf{Sim}(pk, sk, y) \to \tilde{\pi}$ indistinguishable from $\mathsf{Prove}(pk, y, x)$. In an HPS, **$\mathsf{Ver}$ itself is the simulator**: because the verifier recomputes $\pi$ from $(sk, y)$ without $x$, completeness automatically guarantees $\pi$ reveals nothing about $x$. Thus an HPS acts like a key-exchange mechanism yielding two ways to derive the same shared value $\pi$—either via $(pk, x)$ or via $sk$.
- **$t$-Universality implies soundness:** For any $y \notin \mathcal{L}$, $\mathsf{Ver}(sk, y)$ is uniform over $\mathcal{P}$ given $pk$, so no adversary (even unbounded) can produce $\pi = \mathsf{Ver}(sk, y)$ with probability better than blind guessing $1/|\mathcal{P}|$ (negligible when $|\mathcal{P}|$ is super-polynomial).

**Extension to labeled HPS (L17, Slides 4–5):** To bind auxiliary data $l \in \{0,1\}^*$ to the proof, extend the language to
$$
\mathcal{L}' = \mathcal{L} \parallel \{0,1\}^* = \bigl\{\, (y, l) : \exists x \text{ s.t. } R(x, y) = 1,\; l \in \{0,1\}^* \,\bigr\}.
$$
Both $\mathsf{Prove}(pk, (y, l), x)$ and $\mathsf{Ver}(sk, (y, l))$ additionally take $l$. Completeness is unchanged, while **$t$-universality** now quantifies over all **$t$ distinct pairs** $(y_1, l_1), \dots, (y_t, l_t)$ with $y_i \notin \mathcal{L}$—crucially, two pairs may share the **same** false statement $y \notin \mathcal{L}$ as long as their labels differ ($l_1 \neq l_2$), which blocks malleability attacks that keep $y$ fixed and tamper with $l$.

### 4.2 Membership Indistinguishability and the `DDH` Language

> **Definition 4.2 (Membership Indistinguishability — L17, Slides 5–6).** A language $\mathcal{L} \subseteq \mathcal{NP}$ is **membership indistinguishable** (or **membership hard**) if there exists a language $\overline{\mathcal{L}}$ such that:
> 1. $\mathcal{L} \cap \overline{\mathcal{L}} = \emptyset$;
> 2. There exists a PPT sampler $\mathsf{Samp}(1^\lambda) \to (y, x)$ outputting $y \in \mathcal{L}$ together with a witness $x$ satisfying $R(x, y) = 1$;
> 3. There exists a PPT sampler $\overline{\mathsf{Samp}}(1^\lambda) \to y$ outputting $y \in \overline{\mathcal{L}}$ such that
>    $$
>    \bigl\{\, y : (y, x) \gets \mathsf{Samp}(1^\lambda) \,\bigr\} \approx_c \bigl\{\, y : y \gets \overline{\mathsf{Samp}}(1^\lambda) \,\bigr\}.
>    $$

**Running example — $\mathcal{L}_{\mathrm{DDH}}$ (L17, Slides 6–7):** Fix a prime-order cyclic group $(\mathbb{G}, q)$ and two public random generators $g_1, g_2 \in \mathbb{G}$ (say $g_1 = g$, $g_2 = g^x$). Define
$$
\mathcal{L}_{\mathrm{DDH}} = \bigl\{\, (y_1, y_2) \in \mathbb{G}^2 : \exists r \in \mathbb{Z}_q \text{ s.t. } y_1 = g_1^r,\; y_2 = g_2^r \,\bigr\},
$$
$$
\overline{\mathcal{L}}_{\mathrm{DDH}} = \bigl\{\, (y_1, y_2) \in \mathbb{G}^2 : \exists r_1, r_2 \in \mathbb{Z}_q \text{ s.t. } r_1 \neq r_2,\; y_1 = g_1^{r_1},\; y_2 = g_2^{r_2} \,\bigr\}.
$$
Properties (1) and (2) are immediate ($\mathsf{Samp}$ samples $r \gets \mathbb{Z}_q$ and outputs $((g_1^r, g_2^r), r)$; $\overline{\mathsf{Samp}}$ samples distinct $r_1 \neq r_2 \in \mathbb{Z}_q$ and outputs $(g_1^{r_1}, g_2^{r_2})$). Property (3) follows directly from `DDH`: writing $g_1 = g$ and $g_2 = g^x$, we have $(y_1, y_2) = (g^r, g^{xr})$ inside $\mathcal{L}_{\mathrm{DDH}}$, and $(g^x, g^r, g^{xr}) \approx_c (g^x, g^r, g^{r'})$ (noting that conditioning on $r_1 \neq r_2$ shifts $g_2^{r_2}$ from uniform over $\mathbb{G}$ by statistical distance $1/q = \operatorname{negl}(\lambda)$).

### 4.3 General CCA-Secure PKE from Hash Proof Systems

Given a membership-hard language $\mathcal{L}$, a **1-universal** HPS $\Pi_1 = (\mathsf{Setup}_1, \mathsf{Prove}_1, \mathsf{Ver}_1)$ for $\mathcal{L}$ (with proof space $\mathcal{P}_1$), and a **2-universal labeled** HPS $\Pi_2 = (\mathsf{Setup}_2, \mathsf{Prove}_2, \mathsf{Ver}_2)$ for $\mathcal{L} \parallel \{0,1\}^*$ (with proof space $\mathcal{P}_2$), where messages $m$ and proofs $\pi_1 \in \mathcal{P}_1$ belong to a common **multiplicative group**, define the PKE scheme $\Pi = (\mathsf{KGen}, \mathsf{Enc}, \mathsf{Dec})$ (L17, Slides 7–9):
- **$\mathsf{KGen}(1^\lambda)$:** Run $(pk_1, sk_1) \gets \mathsf{Setup}_1(1^\lambda)$ and $(pk_2, sk_2) \gets \mathsf{Setup}_2(1^\lambda)$; output $pk = (pk_1, pk_2)$, $sk = (sk_1, sk_2)$.
- **$\mathsf{Enc}(pk, m)$:** Sample $(y, x) \gets \mathsf{Samp}(1^\lambda)$, compute $\pi_1 \gets \mathsf{Prove}_1(pk_1, y, x)$, set label $l = \pi_1 \cdot m$, compute $\pi_2 \gets \mathsf{Prove}_2(pk_2, (y, l), x)$, and output $c = (c_1, c_2, c_3) = (y, l, \pi_2)$.
- **$\mathsf{Dec}(sk, c)$:** Parse $c = (y, l, \pi_2)$; compute $\tilde{\pi}_1 = \mathsf{Ver}_1(sk_1, y)$ and $\tilde{\pi}_2 = \mathsf{Ver}_2(sk_2, (y, l))$. If $\tilde{\pi}_2 \neq \pi_2$, output $\bot$; else return $m = l \cdot (\tilde{\pi}_1)^{-1}$.

*(Design intuition: $\Pi_1$ alone masks $m$ for `IND-CPA` security—without decryption queries one skips $\Pi_2$ and $G_3$ entirely, jumping $G_0 \to G_1 \to G_2 \to G_4$; $\Pi_2$ and $G_3$ exist strictly to handle CCA decryption queries by authenticating $(y, l)$ as a designated-verifier tag.)*

> **Theorem 4.1 (CCA Security of HPS-Based PKE — L17 Slide 9 & L18 Slides 1–4).** Assuming $\mathcal{L}$ is membership indistinguishable, $\Pi_1$ is 1-universal, and $\Pi_2$ is 2-universal with super-polynomial proof space $|\mathcal{P}_2| = 2^{\omega(\log\lambda)}$ (so $1/|\mathcal{P}_2| = \operatorname{negl}(\lambda)$), the PKE scheme above is `IND-CCA` secure.

**Proof (Game-Hopping Sequence — L17 Slides 10–11 & L18 Slides 1–4).** Fix challenge bit $b \in \{0,1\}$ and define five games $G_0(\lambda, b), \dots, G_4(\lambda, b)$, denoting the challenge ciphertext by $c = (y, l, \pi_2)$ and the $i$-th decryption query by $c^{(i)} = (y^{(i)}, l^{(i)}, \pi_2^{(i)})$ ($c^{(i)} \neq c$):
- **$G_0(\lambda, b)$:** The real `IND-CCA` game.
- **$G_1(\lambda, b)$:** Identical to $G_0$, except the challenge proofs are computed using the secret keys without the witness $x$: sample $(y, x) \gets \mathsf{Samp}(1^\lambda)$ and set $\pi_1 = \mathsf{Ver}_1(sk_1, y)$, $l = \pi_1 \cdot m_b$, and $\pi_2 = \mathsf{Ver}_2(sk_2, (y, l))$.
- **$G_2(\lambda, b)$:** Identical to $G_1$, except the challenge statement is sampled outside $\mathcal{L}$: $y \gets \overline{\mathsf{Samp}}(1^\lambda)$, with $\pi_1 = \mathsf{Ver}_1(sk_1, y)$, $l = \pi_1 \cdot m_b$, and $\pi_2 = \mathsf{Ver}_2(sk_2, (y, l))$.
- **$G_3(\lambda, b)$:** Identical to $G_2$, except the decryption oracle rejects all false statements: on query $c^{(i)} = (y^{(i)}, l^{(i)}, \pi_2^{(i)})$, **if $y^{(i)} \notin \mathcal{L}$, output $\bot$**; else answer honestly (output $\bot$ if $\pi_2^{(i)} \neq \mathsf{Ver}_2(sk_2, (y^{(i)}, l^{(i)}))$, else return $l^{(i)} \cdot (\tilde{\pi}_1^{(i)})^{-1}$). *(Notice $G_3$ is **not PPT** because deciding $y^{(i)} \notin \mathcal{L}$ may require exponential time; this is completely valid because the remaining hops $G_2 \approx_s G_3$ and $G_3 \equiv G_4$ are **information-theoretic**.)*
- **$G_4(\lambda, b)$:** Identical to $G_3$, except in the challenge ciphertext $\pi_1 \gets \mathcal{P}_1$ is sampled uniformly at random (with $y \gets \overline{\mathsf{Samp}}(1^\lambda)$, $l = \pi_1 \cdot m_b$, and $\pi_2 = \mathsf{Ver}_2(sk_2, (y, l))$ as before).

We prove each hop for every $b \in \{0,1\}$:

1. **Lemma 1 ($G_0(\lambda, b) \equiv G_1(\lambda, b)$):** Purely syntactical. For every $(y, x) \gets \mathsf{Samp}(1^\lambda)$, $R(x, y) = 1$, so by completeness of $\Pi_1$ and $\Pi_2$, $\mathsf{Prove}_1(pk_1, y, x) = \mathsf{Ver}_1(sk_1, y)$ and $\mathsf{Prove}_2(pk_2, (y, l), x) = \mathsf{Ver}_2(sk_2, (y, l))$ with probability $1$.

2. **Lemma 2 ($G_1(\lambda, b) \approx_c G_2(\lambda, b)$):** Follows by a direct reduction to membership indistinguishability of $\mathcal{L}$ (left as an exercise on L18 Slide 1 and solved below).

> ### 📝 [OPTIONAL EXERCISE — Lecture 18, Slide 1]
> **Exercise:** Write the formal reduction proving $G_1(\lambda, b) \approx_c G_2(\lambda, b)$ for all $b \in \{0,1\}$ from the membership indistinguishability of $\mathcal{L}$.
>
> **Solution:** Given a membership-indistinguishability challenge $y^*$ (either $y^* \gets \mathsf{Samp}(1^\lambda)$ or $y^* \gets \overline{\mathsf{Samp}}(1^\lambda)$), build a PPT distinguisher $\mathcal{B}(y^*)$:
> 1. Run $(pk_1, sk_1) \gets \mathsf{Setup}_1(1^\lambda)$ and $(pk_2, sk_2) \gets \mathsf{Setup}_2(1^\lambda)$, and send $pk = (pk_1, pk_2)$ to $A$.
> 2. Answer every decryption query $c^{(i)}$ honestly using $sk = (sk_1, sk_2)$ via $\mathsf{Dec}(sk, c^{(i)})$.
> 3. Upon receiving challenge messages $(m_0, m_1)$, compute $\pi_1 = \mathsf{Ver}_1(sk_1, y^*)$, $l = \pi_1 \cdot m_b$, and $\pi_2 = \mathsf{Ver}_2(sk_2, (y^*, l))$ using $(sk_1, sk_2)$—no witness is needed—and return $c = (y^*, l, \pi_2)$ to $A$.
> 4. Answer post-challenge decryption queries $c^{(i)} \neq c$ via $\mathsf{Dec}(sk, c^{(i)})$, and output $A$'s decision bit $b'$.
>
> If $y^*$ came from $\mathsf{Samp}(1^\lambda)$, $\mathcal{B}$ simulates $G_1(\lambda, b)$ identically; if $y^*$ came from $\overline{\mathsf{Samp}}(1^\lambda)$, $\mathcal{B}$ simulates $G_2(\lambda, b)$ identically. Thus $|{\Pr[G_1(\lambda, b) = 1] - \Pr[G_2(\lambda, b) = 1]}| \le \operatorname{negl}(\lambda)$. $\qquad \square$

3. **Lemma 3 ($G_2(\lambda, b) \approx_s G_3(\lambda, b)$ — the hardest step):** Games $G_2$ and $G_3$ can differ **only** on a decryption query $c^{(i)} = (y^{(i)}, l^{(i)}, \pi_2^{(i)})$ with $y^{(i)} \notin \mathcal{L}$: $G_3$ always returns $\bot$, whereas $G_2$ returns $\bot$ iff $\pi_2^{(i)} \neq \mathsf{Ver}_2(sk_2, (y^{(i)}, l^{(i)})) = \tilde{\pi}_2^{(i)}$. *(Note: L18 Slide 2 accidentally swapped the labels $G_2$ and $G_3$ in this sentence; corrected in class.)* Split into two cases relative to the challenge $c = (y, l, \pi_2)$:
   - **Case 1: $(y^{(i)}, l^{(i)}) = (y, l)$.** Because CCA forbids replaying the challenge ($c^{(i)} \neq c$), we must have $\pi_2^{(i)} \neq \pi_2 = \mathsf{Ver}_2(sk_2, (y, l)) = \mathsf{Ver}_2(sk_2, (y^{(i)}, l^{(i)}))$. Hence $G_2$ also returns $\bot$, matching $G_3$ identically.
   - **Case 2: $(y^{(i)}, l^{(i)}) \neq (y, l)$.** Define event $\mathrm{BAD}$: some query $i \in [q]$ has $y^{(i)} \notin \mathcal{L}$ and $\pi_2^{(i)} = \mathsf{Ver}_2(sk_2, (y^{(i)}, l^{(i)}))$. Up to the first query triggering $\mathrm{BAD}$, $A$ only knows $pk_2$ and at most one evaluation $\pi_2 = \mathsf{Ver}_2(sk_2, (y, l))$ on a false statement $y \notin \mathcal{L}$ (all true-statement decryption queries depend only on $pk_2$ via completeness). By **2-universality** of $\Pi_2$, since $(y^{(i)}, l^{(i)}) \neq (y, l)$ and both $y, y^{(i)} \notin \mathcal{L}$, $\mathsf{Ver}_2(sk_2, (y^{(i)}, l^{(i)}))$ is uniformly random over $\mathcal{P}_2$ independent of $(pk_2, \pi_2)$. Across $q = \mathrm{poly}(\lambda)$ queries (accounting even for repeated queries on the same $(y^{(i)}, l^{(i)})$ eliminating at most $q$ rejected candidates), a union bound gives
     $$
     \Pr[\mathrm{BAD}] \le \frac{q}{|\mathcal{P}_2| - q} \le \operatorname{negl}(\lambda),
     $$
     (or $q / |\mathcal{P}_2|$ for distinct pairs) since $|\mathcal{P}_2| = 2^{\omega(\log\lambda)}$ *(written shorthand as $\#\mathcal{P}_2 = \omega(\log\lambda)$ on L18 Slide 3)*. Because $G_2$ and $G_3$ are identical unless $\mathrm{BAD}$ occurs, $G_2(\lambda, b) \approx_s G_3(\lambda, b)$.

4. **Lemma 4 ($G_3(\lambda, b) \equiv G_4(\lambda, b)$ and $G_4(\lambda, 0) \equiv G_4(\lambda, 1)$):**
   - *$G_3(\lambda, b) \equiv G_4(\lambda, b)$:* In $G_3$, the decryption oracle evaluates $\tilde{\pi}_1^{(i)} = \mathsf{Ver}_1(sk_1, y^{(i)})$ **only** on true statements $y^{(i)} \in \mathcal{L}$ (rejecting all $y^{(i)} \notin \mathcal{L}$ upfront). By completeness of $\Pi_1$, $\mathsf{Ver}_1(sk_1, y^{(i)}) = \mathsf{Prove}_1(pk_1, y^{(i)}, x^{(i)})$, which depends **only on $pk_1$** and leaks zero additional information about $sk_1$. Therefore, by **1-universality** of $\Pi_1$, for the challenge $y \in \overline{\mathcal{L}}$ ($y \notin \mathcal{L}$), $\pi_1 = \mathsf{Ver}_1(sk_1, y)$ is uniformly distributed over $\mathcal{P}_1$ conditioned on $A$'s entire view, matching $G_4(\lambda, b)$ identically.
   - *$G_4(\lambda, 0) \equiv G_4(\lambda, 1)$:* Because $\pi_1 \gets \mathcal{P}_1$ is uniform and independent of everything else in the multiplicative group, $l = \pi_1 \cdot m_b$ is uniform independent of $m_b$ (one-time pad in a group).

Combining all four lemmas yields $G_0(\lambda, 0) \equiv G_1(\lambda, 0) \approx_c G_2(\lambda, 0) \approx_s G_3(\lambda, 0) \equiv G_4(\lambda, 0) \equiv G_4(\lambda, 1) \equiv G_3(\lambda, 1) \approx_s G_2(\lambda, 1) \approx_c G_1(\lambda, 1) \equiv G_0(\lambda, 1)$. $\qquad \square$

### 4.4 Instantiating $\Pi_1$ and $\Pi_2$ for $\mathcal{L}_{\mathrm{DDH}}$: Cramer–Shoup PKE (L18, Slides 5–13)

Fix prime-order group $(\mathbb{G}, q)$ with public generators $g_1, g_2 \in \mathbb{G}$ where $g_2 = g_1^\alpha$ ($\alpha \in \mathbb{Z}_q^*$), and language $\mathcal{L}_{\mathrm{DDH}} = \{(c_1, c_2) \in \mathbb{G}^2 : \exists r \in \mathbb{Z}_q \text{ s.t. } c_1 = g_1^r,\ c_2 = g_2^r\}$.

#### 1-Universal HPS $\Pi_1$ for $\mathcal{L}_{\mathrm{DDH}}$ (L18, Slides 5–8)
- **$\mathsf{Setup}_1(1^\lambda)$:** Sample $x_1, x_2 \gets \mathbb{Z}_q$; output $pk_1 = h_1 = g_1^{x_1} g_2^{x_2}$ and $sk_1 = (x_1, x_2)$.
- **$\mathsf{Prove}_1(pk_1, (c_1, c_2), r)$:** Output $\pi_1 = h_1^r$.
- **$\mathsf{Ver}_1(sk_1, (c_1, c_2))$:** Output $\tilde{\pi}_1 = c_1^{x_1} c_2^{x_2}$.

> **Theorem 4.2 ($\Pi_1$ is a 1-Universal HPS for $\mathcal{L}_{\mathrm{DDH}}$).** $\Pi_1$ satisfies completeness and 1-universality.

**Proof (L18, Slides 6–8).**
- *Completeness:* For $(c_1, c_2) = (g_1^r, g_2^r)$, $\pi_1 = h_1^r = (g_1^{x_1} g_2^{x_2})^r = (g_1^r)^{x_1} (g_2^r)^{x_2} = c_1^{x_1} c_2^{x_2} = \tilde{\pi}_1$.
- *1-Universality:* Fix any $(c_1, c_2) \notin \mathcal{L}_{\mathrm{DDH}}$, so $c_1 = g_1^{r_1}$ and $c_2 = g_2^{r_2} = g_1^{\alpha r_2}$ with $r_1 \neq r_2$. Consider $\mu(x_1, x_2) = (pk_1, \tilde{\pi}_1) = (g_1^{x_1} g_2^{x_2},\ c_1^{x_1} c_2^{x_2}) = (g_1^{x_1 + \alpha x_2},\ g_1^{r_1 x_1 + \alpha r_2 x_2})$. Taking base-$g_1$ discrete logarithms gives the linear map $\mu' : \mathbb{Z}_q^2 \to \mathbb{Z}_q^2$:
  $$
  \mu'(x_1, x_2) = \begin{pmatrix} z_1 \\ z_2 \end{pmatrix} = \begin{pmatrix} 1 & \alpha \\ r_1 & \alpha r_2 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}.
  $$
  Since $g_2 \neq 1$ ($\alpha \not\equiv 0 \pmod q$) and $r_1 \not\equiv r_2 \pmod q$, $\det = \alpha(r_2 - r_1) \not\equiv 0 \pmod q$. Thus $\mu'$ (and hence $\mu$) is injective—therefore bijective on the finite set $\mathbb{Z}_q^2$—so uniform $(x_1, x_2) \gets \mathbb{Z}_q^2$ maps to uniform $(pk_1, \tilde{\pi}_1) \in \mathbb{G}^2$. $\qquad \square$

#### 2-Universal Labeled HPS $\Pi_2$ for $\mathcal{L}_{\mathrm{DDH}}$ (L18, Slides 8–13)
Using a collision-resistant hash function $H : \{0,1\}^* \to \mathbb{Z}_q$ *(formally keyed with its seed included in $pk$)*:
- **$\mathsf{Setup}_2(1^\lambda)$:** Sample $x_3, x_4, x_5, x_6 \gets \mathbb{Z}_q$; output $pk_2 = (h_2, h_3) = (g_1^{x_3} g_2^{x_4},\ g_1^{x_5} g_2^{x_6})$ and $sk_2 = (x_3, x_4, x_5, x_6)$.
- **$\mathsf{Prove}_2(pk_2, ((c_1, c_2), l), r)$:** Set $\beta = H(c_1, c_2, l)$ and output $\pi_2 = h_2^r \cdot h_3^{\beta r}$.
- **$\mathsf{Ver}_2(sk_2, ((c_1, c_2), l))$:** Set $\beta = H(c_1, c_2, l)$ and output $\tilde{\pi}_2 = c_1^{x_3 + \beta x_5} \cdot c_2^{x_4 + \beta x_6}$.

> **Theorem 4.3 ($\Pi_2$ is a 2-Universal Labeled HPS for $\mathcal{L}_{\mathrm{DDH}}$).** Assuming $H$ is collision-resistant, $\Pi_2$ satisfies completeness and (computational) 2-universality *(see scope caveat below)*.

**Proof (L18, Slides 9–13).**
- *Completeness:* For $(c_1, c_2) = (g_1^r, g_2^r)$ and $\beta = H(c_1, c_2, l)$,
  $$
  \pi_2 = h_2^r \cdot h_3^{\beta r} = (g_1^{x_3} g_2^{x_4})^r (g_1^{x_5} g_2^{x_6})^{\beta r} = c_1^{x_3} c_2^{x_4} (c_1^{x_5} c_2^{x_6})^\beta = c_1^{x_3 + \beta x_5} c_2^{x_4 + \beta x_6} = \tilde{\pi}_2.
  $$
- *2-Universality:* Fix distinct pairs $((c_1, c_2), l) \neq ((c_1', c_2'), l')$ with $(c_1, c_2) = (g_1^{r_1}, g_2^{r_2}) \notin \mathcal{L}_{\mathrm{DDH}}$ ($r_1 \neq r_2$) and $(c_1', c_2') = (g_1^{r_1'}, g_2^{r_2'}) \notin \mathcal{L}_{\mathrm{DDH}}$ ($r_1' \neq r_2'$). Let $\beta = H(c_1, c_2, l)$ and $\beta' = H(c_1', c_2', l')$. Taking $\log_{g_1}$ of $\mu(x_3, x_4, x_5, x_6) = \bigl(h_2,\ h_3,\ \mathsf{Ver}_2(sk_2, (c_1, c_2), l),\ \mathsf{Ver}_2(sk_2, (c_1', c_2'), l')\bigr)$ yields the $4 \times 4$ linear system over $\mathbb{Z}_q$:
  $$
  \begin{pmatrix} z_1 \\ z_2 \\ z_3 \\ z_4 \end{pmatrix} =
  \begin{pmatrix}
  1 & \alpha & 0 & 0 \\
  0 & 0 & 1 & \alpha \\
  r_1 & \alpha r_2 & \beta r_1 & \alpha \beta r_2 \\
  r_1' & \alpha r_2' & \beta' r_1' & \alpha \beta' r_2'
  \end{pmatrix}
  \begin{pmatrix} x_3 \\ x_4 \\ x_5 \\ x_6 \end{pmatrix}.
  $$
  Computing the determinant gives
  $$
  \det = \alpha^2 (r_2 - r_1)(r_2' - r_1')(\beta - \beta').
  $$
  Because $\alpha \neq 0$, $r_2 \neq r_1$, $r_2' \neq r_1'$, and $\beta \neq \beta'$ (by collision resistance of $H$ on the distinct inputs $(c_1, c_2, l) \neq (c_1', c_2', l')$), we have $\det \not\equiv 0 \pmod q$, so the map is bijective on $\mathbb{Z}_q^4$ and the output quadruple is uniformly distributed in $\mathbb{G}^4$. $\qquad \square$

**Assembled Cramer–Shoup CCA-Secure PKE:** Plugging $\Pi_1$ and $\Pi_2$ into §4.3 gives $pk = (h_1, h_2, h_3)$ (3 group elements + CRH key), $sk = (x_1, \dots, x_6) \in \mathbb{Z}_q^6$, ciphertext $c = \bigl(c_1 = g_1^r,\ c_2 = g_2^r,\ l = h_1^r \cdot m,\ \pi_2 = h_2^r h_3^{\beta r}\bigr)$ where $\beta = H(c_1, c_2, l)$, and decryption checking $\pi_2 \stackrel{?}{=} c_1^{x_3 + \beta x_5} c_2^{x_4 + \beta x_6}$ before returning $m = l \cdot (c_1^{x_1} c_2^{x_2})^{-1}$.

> ### ⚠️ [PROOF OMITTED / SCOPE — Lectures 17–18]
> - **General publicly verifiable NIZKs** are out of scope in L17 (only contrasted briefly with HPS).
> - **CRHF subtlety in $\Pi_2$ (L18 Slides 8, 13):** Formally, the hash key/seed is part of $pk$ and ruling out $\beta = \beta'$ requires a computational reduction to collision resistance (or target collision resistance) inside the $G_2 \to G_3$ step rather than purely unconditional injectivity; Venturi explicitly glosses over the seed and leaves the full combined Cramer–Shoup assembly implicit (*"if you put everything together, you get the proof"*).

---

# Part VI — Digital Signatures, the Random Oracle Model, and $\Sigma$-Protocols (Lectures 18 Second Half – 20)

Whereas Public-Key Encryption requires structured algebraic assumptions outside Minicrypt, **Digital Signatures (DSIG)** theoretically live inside **Minicrypt** (they can be built from OWFs alone, though impractically). Practical and standardized signatures instead combine structured assumptions (RSA, DL, or post-quantum lattices) with hash functions modeled in the **Random Oracle Model (ROM)**.

---

## 1. Digital Signatures, Textbook RSA, Full-Domain Hash, and the Random Oracle Model (L18 Slides 13–19 & L19 Slides 2–5)

### 1.1 Syntax and `UF-CMA` Security (L18, Slides 13–14)

A **digital signature scheme** is a triple of PPT algorithms $\Pi = (\mathsf{KGen}, \mathsf{Sign}, \mathsf{Vrfy})$:
- $\mathsf{KGen}(1^\lambda) \to (pk, sk)$;
- $\mathsf{Sign}(sk, m) \to \sigma$ (message $m$ is sent in the clear alongside $\sigma$);
- $\mathsf{Vrfy}(pk, m, \sigma) \in \{0, 1\}$,

satisfying correctness: $\Pr[\mathsf{Vrfy}(pk, m, \mathsf{Sign}(sk, m)) = 1] = 1$ (or $\ge 1 - \operatorname{negl}(\lambda)$). Unlike symmetric MACs, signing uses $sk$ while anyone can verify using $pk$, so $\mathsf{Sign}$ and $\mathsf{Vrfy}$ are distinct algorithms.

> **Definition 1.1 (`UF-CMA` Security for Digital Signatures — L18, Slide 14).** In $\mathsf{Game}^{\mathrm{ufcma}}_{\Pi, A}(\lambda)$:
> 1. Challenger $\mathcal{C}$ samples $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$ and sends $pk$ to $A$.
> 2. $A$ adaptively makes $q_S = \mathrm{poly}(\lambda)$ signing queries $m_i$, receiving $\sigma_i \gets \mathsf{Sign}(sk, m_i)$.
> 3. $A$ outputs a forgery $(m^*, \sigma^*)$ and **wins** iff $\mathsf{Vrfy}(pk, m^*, \sigma^*) = 1$ and $m^*$ is **fresh** ($m^* \notin \{m_1, \dots, m_{q_S}\}$).
>
> $\Pi$ is **UF-CMA secure** if $\Pr[\mathsf{Game}^{\mathrm{ufcma}}_{\Pi, A}(\lambda) = 1] \le \operatorname{negl}(\lambda)$ for all PPT adversaries $A$.

### 1.2 Textbook RSA Signatures and Why They Fail (L18, Slides 14–15)

With RSA keys $pk = (N, e)$ and $sk = (N, d)$ ($N = p \cdot q$, $ed \equiv 1 \pmod{\varphi(N)}$), **Textbook RSA** sets $\mathsf{Sign}(sk, m) = m^d \bmod N$ and $\mathsf{Vrfy}(pk, m, \sigma) = 1[\sigma^e \equiv m \pmod N]$. It completely fails `UF-CMA` via three elementary attacks:
1. **Multiplicative 2-query forgery (Slide 14):** Query $m_1, m_2$ to obtain $\sigma_1 = m_1^d \bmod N$ and $\sigma_2 = m_2^d \bmod N$; output $m^* = m_1 \cdot m_2 \bmod N$ and $\sigma^* = \sigma_1 \cdot \sigma_2 \bmod N$, which verifies since $(\sigma_1 \sigma_2)^e \equiv (m_1 m_2)^{ed} \equiv m_1 m_2 \pmod N$. *(Can even forge a **chosen** target $m_1$ by picking $m_2 \in \mathbb{Z}_N^*$ with $m_1 \notin \{m_1 m_2, m_2^{-1}\} \bmod N$ and querying $m_1 m_2 \bmod N$ and $m_2^{-1} \bmod N$.)*
2. **Zero-query existential forgery (Transcript):** Pick any $\sigma^* \in \mathbb{Z}_N^*$, compute $m^* = (\sigma^*)^e \bmod N$, and output $(m^*, \sigma^*)$ without making a single signing query.
3. **Trivial forgery (Transcript):** $(m^*, \sigma^*) = (1, 1)$ always verifies since $1^e \equiv 1 \pmod N$ *(in practice implementations typically disallow $m = 1$)*.

### 1.3 Full-Domain Hash (`FDH`) and the Random Oracle Model (`ROM`) (L18, Slides 16–19)

**Hash-then-Sign:** Hashing the message first ($\sigma = H(m)^d \bmod N$, verify $\sigma^e \equiv H(m) \pmod N$) intuitively destroys both the multiplicative homomorphism and the zero-query attack—yet collision resistance of $H$ alone is **not** enough to prove `UF-CMA` security. Generalizing RSA to any **Trapdoor Permutation (TDP)** $(\mathsf{KGen}, f, f^{-1})$ with $f_{pk} : \mathcal{X} \to \mathcal{X}$, $f_{sk}^{-1} : \mathcal{X} \to \mathcal{X}$, and $f_{sk}^{-1}(f_{pk}(x)) = x$ yields **Full-Domain Hash (`FDH`)**:
- **$\mathsf{KGen}(1^\lambda)$:** Output $(pk, sk) \gets \mathsf{KGen}_{\mathrm{TDP}}(1^\lambda)$.
- **$\mathsf{Sign}(sk, m)$:** Output $\sigma = f_{sk}^{-1}(H(m))$.
- **$\mathsf{Vrfy}(pk, m, \sigma)$:** Accept iff $f_{pk}(\sigma) = H(m)$.

**The Random Oracle Model (`ROM` — L18, Slides 17–19):** Model $H : \{0,1\}^* \to \mathcal{X}$ as a truly random function sampled uniformly from all tables $\{0,1\}^* \to \mathcal{X}$, accessible to **every** algorithm (honest parties and adversary $A$) solely via oracle queries. *(Unlike a PRF, a hash function has no secret key, so it cannot be modeled as a keyed PRF; since a random table is exponentially large, $A$ can only access it by querying.)* In security proofs, the ROM grants any reduction $\mathcal{B}$ two super-powers unavailable in the standard model:
1. **Observability:** Whenever $A$ evaluates $H(m)$, $\mathcal{B}$ sees the query input $m$ (whereas in reality $A$ computes SHA-2/SHA-3 locally).
2. **Programmability:** $\mathcal{B}$ can choose each fresh response $H(m)$ adaptively as long as the resulting output distribution remains **uniform** over $\mathcal{X}$.

**Why study the ROM?** Standard-model proofs (also called **plain-model** proofs—with no random oracles) are stronger, yet often unknown or far less efficient. A ROM proof is vastly better than no proof (it validates the high-level protocol logic assuming no structural flaw in the hash function), and ROM schemes—including RSA-FDH, Fiat–Shamir, and modern post-quantum signature standards—are the ones standardized and deployed in practice.

### 1.4 Security Proof of Full-Domain Hash in the ROM (L19, Slides 2–5)

> **Theorem 1.1 (`FDH` is `UF-CMA` Secure in the ROM — L19, Slides 2–5).** If $(\mathsf{KGen}, f, f^{-1})$ is a trapdoor permutation and $H : \{0,1\}^* \to \mathcal{X}$ is modeled as a random oracle, then $\Pi_{\mathrm{FDH}}$ is `UF-CMA` secure.

**Proof.** Let $A$ be a PPT adversary breaking `UF-CMA` of $\Pi_{\mathrm{FDH}}$ with non-negligible probability $\varepsilon(\lambda) \ge 1/\mathrm{poly}(\lambda)$, making at most $q_H = \mathrm{poly}(\lambda)$ random-oracle queries. Without loss of generality (adding queries cannot decrease $A$'s advantage), assume:
1. $A$ never repeats a random-oracle query.
2. Whenever $A$ queries $\mathsf{Sign}(sk, m_i)$ (or outputs forgery $(m^*, \sigma^*)$), $A$ has already queried $m_i$ (respectively $m^*$) to $H$.

Build a PPT TDP inverter $\mathcal{B}$ against challenger $\mathcal{C}$ (which samples $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$, $x \gets \mathcal{X}$, and sends $(pk, y = f_{pk}(x))$ to $\mathcal{B}$):
- **(0) Setup & Guess:** $\mathcal{B}$ forwards $pk$ to $A$ and samples a uniform index $j \gets [q_H]$—a guess for which RO query will be $A$'s forgery message $m^*$.
- **(1) On the $i$-th RO query $m_i$:**
  - If $i \neq j$: sample $x_i \gets \mathcal{X}$, store $(m_i, x_i, y_i)$, and program $H(m_i) \stackrel{!}{=} y_i = f_{pk}(x_i)$.
  - If $i = j$: store $(m_j, \bot, y)$ and program $H(m_j) \stackrel{!}{=} y$ (the TDP challenge).
- **(2) On signing query $m_i$:** Look up $m_i$'s RO record. If $m_i = m_j$ (the $j$-th RO query), **ABORT**; otherwise return $\sigma_i = x_i$.
- **(3) On forgery $(m^*, \sigma^*)$:** If $m^* \neq m_j$, **ABORT**; otherwise output $\sigma^*$ to $\mathcal{C}$.

**Analysis (L19, Slide 5):**
- *Perfect simulation:* Because $f_{pk}$ is a permutation on $\mathcal{X}$ and $x_i, x \gets \mathcal{X}$ are uniform, every $y_i = f_{pk}(x_i)$ and $y = f_{pk}(x)$ is **uniform and independent** over $\mathcal{X}$. Moreover, $\mathcal{B}$ knows the exact pre-image $x_i = f_{sk}^{-1}(H(m_i)) = \sigma_i$ for every message except $m_j$.
- *Information-theoretic hiding of $j$:* Because the distribution of RO outputs is identical for $i = j$ and $i \neq j$, the guessed index $j$ is **information-theoretically hidden** from $A$ prior to any abort.
- *Success probability:* Whenever $A$ outputs a valid fresh forgery $(m^*, \sigma^*)$, $m^*$ was never queried to $\mathsf{Sign}$ (so if $m^* = m_j$, Step 2 never aborts) and $f_{pk}(\sigma^*) = H(m^*) = y \implies \sigma^* = f_{sk}^{-1}(y) = x$. Since $j$ matches $m^*$'s RO index with probability $1/q_H$ independently of $A$'s win,
  $$
  \Pr[\mathcal{B} \text{ wins}] \ge \frac{1}{\mathrm{poly}(\lambda)} \cdot \frac{1}{q_H} \ge \frac{1}{\mathrm{poly}(\lambda)},
  $$
  contradicting one-wayness of the TDP. $\qquad \square$

> ### 🎯 [EXAM CALIBRATION / PROOF ADVICE — Lectures 18–19]
> - **Never sample $y_i$ directly in FDH:** If $\mathcal{B}$ picks $y_i \gets \mathcal{X}$ directly for $i \neq j$, it has no trapdoor to invert $f_{pk}$ when $A$ asks to sign $m_i$. Sampling $x_i \gets \mathcal{X}$ first and setting $y_i = f_{pk}(x_i)$ keeps $y_i$ uniform *because $f_{pk}$ is a permutation* while handing $\mathcal{B}$ the signature $x_i$.
> - **Asymptotic vs. concrete tightness (L19):** Losing a factor $1/q_H$ is completely fine asymptotically (polynomial $\times$ polynomial = polynomial), though concretely the reduction is **non-tight** (in practice requiring larger moduli to compensate; concrete parameter sizing is out of scope).

---

## 2. Identification Schemes, $\Sigma$-Protocols, and the Fiat–Shamir Transform (Lecture 19, Slides 6–14)

### 2.1 Identification Schemes and Passive Security (L19, Slides 6–8)

An **Identification (ID) scheme** $\Pi = (\mathsf{KGen}, P, V)$ is an interactive protocol (analogous to a digital ID card or car key fob) in which prover $P(pk, sk)$ convinces verifier $V(pk)$ of its identity:
- $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$;
- $P(pk, sk) \rightleftarrows V(pk)$ exchanges messages forming a **transcript** $\tau$;
- At the end, $V(pk)$ outputs **Accept** ($1$) or **Reject** ($0$) (with correctness $\Pr[V \text{ accepts}] = 1$).

> **Definition 2.1 (Passive Security of an ID Scheme — L19, Slides 7–8).** In the passive impersonation game between adversary $A$ and challenger $\mathcal{C}$:
> 1. $\mathcal{C}$ samples $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$ and sends $pk$ to $A$.
> 2. **Transcript queries:** $A$ sends `"EMPTY"` polynomially many times to $\mathcal{C}$, receiving fresh honest transcripts $\tau \gets (P(pk, sk) \rightleftarrows V(pk))$.
> 3. **Impersonation phase:** $A$ interacts directly with $V(pk)$ run by $\mathcal{C}$ *(transcript queries may be interleaved with the impersonation phase)*.
>
> $A$ **wins** iff $V(pk)$ accepts in the impersonation phase. $\Pi$ is **passively secure** if no PPT $A$ wins except with $\operatorname{negl}(\lambda)$ probability.

*(Passive security is weak for standalone identification—it ignores active/MitM attacks—but it is sufficient to obtain full `UF-CMA` signatures via Fiat–Shamir.)*

### 2.2 $\Sigma$-Protocols and the Fiat–Shamir Transform (L19, Slides 8–9)

A **$\Sigma$-protocol** (named by Ron Cramer) is a special **3-move, public-coin** ID scheme:
```text
P(pk, sk)  -------- alpha (commitment) -------->  V(pk)
P(pk, sk)  <------- beta <- B_{lambda, pk} -----  V(pk)   [PUBLIC COIN]
P(pk, sk)  -------- gamma (response) ---------->  V(pk)   [Accept / Reject]
```
where the verifier's second message $\beta$ is simply a uniform random sample from a challenge space $\mathcal{B}_{\lambda, pk}$ (which may depend on $\lambda$ and $pk$, e.g. $\mathbb{Z}_q$).

> **Definition 2.2 (Unpredictability / Non-Degeneracy of $\alpha$ — L19, Slide 9).** A $\Sigma$-protocol is **non-degenerate** (has **unpredictable** commitments $\alpha$) if for every $sk$ and every fixed string $\hat{\alpha}$,
> $$
> \Pr\bigl[\alpha = \hat{\alpha}\bigr] \le \operatorname{negl}(\lambda),
> $$
> where $\alpha$ is the first message generated by $P(pk, sk)$.

**The Fiat–Shamir (`FS`) Transform (L19, Slide 9):** Given any $\Sigma$-protocol $\Sigma$ and a hash function $H : \{0,1\}^* \to \mathcal{B}_{\lambda, pk}$ modeled as a random oracle, construct the non-interactive signature scheme $\Pi_{\mathrm{FS}} = (\mathsf{KGen}, \mathsf{Sign}, \mathsf{Vrfy})$:
- **$\mathsf{KGen}(1^\lambda)$:** Same as $\Sigma.\mathsf{KGen}(1^\lambda)$.
- **$\mathsf{Sign}(sk, m)$:** Generate first message $\alpha$ via $P(pk, sk)$, compute challenge $\beta = H(\alpha, m)$, generate response $\gamma$ via $P(pk, sk)$ on $\beta$, and output $\sigma = (\alpha, \beta, \gamma)$.
- **$\mathsf{Vrfy}(pk, m, \sigma)$:** Parse $\sigma = (\alpha, \beta, \gamma)$ and accept iff $(\alpha, \beta, \gamma)$ is a **valid accepting transcript** for $V(pk)$ **and** $\beta = H(\alpha, m)$.

### 2.3 Security Proof of Fiat–Shamir in the ROM (L19, Slides 11–14)

> **Theorem 2.1 (Fiat–Shamir `UF-CMA` Security in the ROM — L19, Slides 11–14).** If $\Sigma$ is a passively secure and non-degenerate ($\alpha$ unpredictable) $\Sigma$-protocol and $H$ is modeled as a random oracle onto $\mathcal{B}_{\lambda, pk}$, then $\Pi_{\mathrm{FS}}$ is `UF-CMA` secure.

**Proof.** Let $A$ be a PPT adversary breaking `UF-CMA` of $\Pi_{\mathrm{FS}}$ with probability $\ge 1/\mathrm{poly}(\lambda)$, making $q_H = \mathrm{poly}(\lambda)$ RO queries and $q_S = \mathrm{poly}(\lambda)$ signing queries. Without loss of generality, assume:
- (i) $A$ never repeats queries;
- (ii) Since each signing query on $m_i$ returns $\sigma_i = (\alpha_i, \beta_i, \gamma_i)$ defining $\beta_i = H(\alpha_i, m_i)$, $A$ never queries $(\alpha_i, m_i)$ to the RO *afterwards* *(purely for bookkeeping: if $A$ did, $\mathcal{B}$ would simply return the recorded $\beta_i$)*;
- (iii) If $A$ outputs a forgery $(m^*, \sigma^* = (\alpha^*, \beta^*, \gamma^*))$, it queried the RO on $(\alpha^*, m^*)$ at some point.

Build a PPT adversary $\mathcal{B}$ against the passive security challenger $\mathcal{C}$ of $\Sigma$ (which sends $pk$ to $\mathcal{B}$):
- **(0) Setup & Pre-fetch:** $\mathcal{B}$ forwards $pk$ to $A$, sends $q_S$ `"EMPTY"` queries to $\mathcal{C}$ to obtain honest transcripts $\tau_1, \dots, \tau_{q_S}$ with $\tau_i = (\alpha_i, \beta_i, \gamma_i)$, and samples a random guess $i^* \gets [q_H]$ for the RO query index of $(\alpha^*, m^*)$.
- **(1) On the $j$-th RO query $(\alpha_j, m_j)$:**
  - If $j \neq i^*$: sample and return uniform $\beta_j \gets \mathcal{B}_{\lambda, pk}$.
  - If $j = i^*$: **start the impersonation phase with $\mathcal{C}$** by sending $\alpha^* = \alpha_j$ to $\mathcal{C}$, receive $\mathcal{C}$'s uniform challenge $\beta^* \gets \mathcal{B}_{\lambda, pk}$, and program $H(\alpha_j, m_j) \stackrel{!}{=} \beta^*$.
- **(2) On the $i$-th signing query $m_i$:** Take $\tau_i = (\alpha_i, \beta_i, \gamma_i)$. If $(\alpha_i, m_i)$ was **already queried to the RO earlier**, **ABORT**. Otherwise reply with $\sigma_i = \tau_i$ (implicitly programming $H(\alpha_i, m_i) \stackrel{!}{=} \beta_i$).
- **(3)+(4) On forgery $(m^*, \sigma^* = (\alpha^*, \beta^*, \gamma^*))$:** If $(\alpha^*, m^*)$ was not the $i^*$-th RO query, **ABORT**. Otherwise **finish the impersonation** by sending $\gamma^*$ to $\mathcal{C}$.

**Analysis (L19, Slide 14):**
- *Perfect simulation conditioned on no abort:* Every RO response ($\beta_j$, $\beta^*$, and programmed $\beta_i$) is uniform over $\mathcal{B}_{\lambda, pk}$, and each $\sigma_i = \tau_i$ is an honest accepting transcript satisfying $H(\alpha_i, m_i) = \beta_i$.
- *Bounding aborts:*
  1. **Step 2 abort (RO collision):** Because $\alpha_i$ comes from an independent fresh transcript $\tau_i$, by **unpredictability of $\alpha$**, for each signing query $i \in [q_S]$ the probability that $\alpha_i$ matches any of the at most $q_H$ earlier RO queries is at most $q_H \cdot \operatorname{negl}(\lambda) = \operatorname{negl}(\lambda)$. By a union bound over all $q_S$ signing queries, Step 2 aborts with probability at most $q_S \cdot \operatorname{negl}(\lambda)$.
  2. **Step 3 abort (wrong guess):** Because the distribution of RO responses is identical at $j = i^*$ and $j \neq i^*$, $i^*$ is information-theoretically hidden from $A$. Because $m^*$ is fresh, $(\alpha^*, m^*)$ was never programmed in Step 2, so by assumption (iii) it must be one of the $q_H$ explicit RO queries; thus $i^*$ hits it with probability $1/q_H$.
- *Conclusion:* Whenever $A$ wins and neither abort occurs, $(\alpha^*, \beta^*, \gamma^*)$ is an accepting transcript for $V(pk)$, so $\mathcal{B}$ wins the passive security game. On Slide 14 this is written as
  $$
  \Pr[\mathcal{B} \text{ wins}] \ge \Pr[\neg \mathrm{Abort}] \cdot \Pr[A \text{ wins}] \ge \frac{1}{q_H} \cdot \frac{1}{\mathrm{poly}(\lambda)} \cdot \bigl(1 - q_S \cdot \operatorname{negl}(\lambda)\bigr) \ge \frac{1}{\mathrm{poly}(\lambda)}
  $$
  *(more precisely, by a union bound without assuming independence of Step 2 aborts from $A$'s win, $\Pr[\mathcal{B} \text{ wins}] \ge \frac{1}{q_H}\bigl(\Pr[A \text{ wins}] - q_S \cdot \operatorname{negl}(\lambda)\bigr) \ge \frac{1}{\mathrm{poly}(\lambda)}$)*, contradicting passive security of $\Sigma$. $\qquad \square$

> ### ⚠️ [PROOF OMITTED / SCOPE — Lecture 19]
> - **Active / MitM security for standalone ID schemes** and **formal multi-algorithm interactive ID syntax** are intentionally omitted (*"complicated to model... we will not need it"*).
> - **Post-quantum (lattice) instantiations** of FDH and $\Sigma$-protocols are deferred to the PQC block at the end of the course.

---

## 3. Constructing $\Sigma$-Protocols: HVZK, Special Soundness, and Schnorr (Lecture 20, Slides 1–9)

With Theorem 2.1 established, constructing ROM signatures reduces purely to building **passively secure $\Sigma$-protocols** (no random oracle needed from here on). $\Sigma$-protocols are specialized interactive proofs for NP statements (statement $= pk$, witness $= sk$), characterized by two modular properties: **Honest-Verifier Zero-Knowledge (`HVZK`)** and **Special Soundness (`SS`)** (L20, Slide 1).

### 3.1 Honest-Verifier Zero-Knowledge (`HVZK`) and Special Soundness (`SS`)

> **Definition 3.1 (Honest-Verifier Zero-Knowledge — `HVZK`, L20, Slides 1–2).** A $\Sigma$-protocol satisfies **HVZK** if there exists a PPT simulator $\mathsf{Sim}$ such that
> $$
> \bigl\{\, pk,\ sk,\ P(pk, sk) \rightleftarrows V(pk) \,\bigr\} \approx_c \bigl\{\, pk,\ sk,\ \mathsf{Sim}(pk) \,\bigr\},
> $$
> where $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$. If the two distributions are identical ($\equiv$), the protocol satisfies **perfect HVZK**.

**Two crucial points (L20, Slide 2 & Transcript):**
1. **Why `Sim(pk)` does NOT break passive security:** `Sim(pk)` outputs an accepting transcript $(\alpha, \beta, \gamma)$ **all at once** without knowing $sk$ (e.g., choosing $\beta, \gamma$ first and solving for $\alpha$). By contrast, a passive-security attacker must commit to $\alpha^*$ **first** and then answer a fresh uniform challenge $\beta^* \gets \mathcal{B}_{\lambda, pk}$.
2. **Why `sk` MUST appear in both distributions:** Conditioning on $(pk, sk)$ requires the simulated transcript to remain indistinguishable even to a distinguisher who holds `sk`—this is **essential** for the hybrid reduction in §3.3 so $\mathcal{B}$ can simulate the remaining real transcripts $P(pk, sk) \rightleftarrows V(pk)$.

**Motivation for Special Soundness (L20, Slide 3):** Standard soundness says no prover can prove a *false* statement. In algebraic settings like cyclic groups, however, **every** public key $y \in \mathbb{G}$ has a corresponding secret key $x = \log_g y$, so there are no false statements. We therefore need a **proof of knowledge** guarantee: the prover must actually *know* $sk$. Rather than formalizing abstract knowledge extractors, we capture this via **Special Soundness**:

> **Definition 3.2 (Special Soundness — `SS`, L20, Slide 3).** A $\Sigma$-protocol satisfies **(computational) Special Soundness** if, given $pk$ from $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$, no PPT adversary $A$ can output a tuple $(\alpha, \beta, \gamma, \beta', \gamma')$ except with $\operatorname{negl}(\lambda)$ probability such that:
> 1. $\beta \neq \beta'$, and
> 2. Both $(\alpha, \beta, \gamma)$ and $(\alpha, \beta', \gamma')$ are **accepting** transcripts for $V(pk)$ *(note: $\gamma$ and $\gamma'$ need not be distinct)*.

### 3.2 Concrete Instantiation: The Schnorr $\Sigma$-Protocol (L20, Slides 3–6)

Let $(\mathbb{G}, g, q)$ be a cyclic group of **prime** order $q$ with generator $g$. Set $sk = x \gets \mathbb{Z}_q$ and $pk = y = g^x$, with challenge space $\mathcal{B}_{\lambda, pk} = \mathbb{Z}_q$:
1. **$P \to V$:** Sample $a \gets \mathbb{Z}_q$ (kept as secret state) and send $\alpha = g^a$.
2. **$V \to P$:** Sample and send $\beta \gets \mathbb{Z}_q$.
3. **$P \to V$:** Compute and send $\gamma = \beta x + a \bmod q$.
- **Verification:** $V(pk, \tau = (\alpha, \beta, \gamma)) = 1$ iff $g^\gamma = \alpha \cdot y^\beta$.

**Full verification of Schnorr's properties (L20, Slides 4–6):**
1. **Completeness:** $g^\gamma = g^{\beta x + a} = g^a \cdot (g^x)^\beta = \alpha \cdot y^\beta$ with probability $1$. *(Also non-degenerate: $\alpha = g^a$ is uniform in $\mathbb{G}$, so $\Pr[\alpha = \hat{\alpha}] = 1/q = \operatorname{negl}(\lambda)$.)*
2. **Special Soundness (under `DL`):** Given a `DL` challenge $(\mathbb{G}, g, q, y)$, feed $pk = y$ to a PPT `SS` adversary $A$ to obtain accepting $(\alpha, \beta, \gamma)$ and $(\alpha, \beta', \gamma')$ with $\beta \neq \beta'$. Both satisfy
   $$
   g^\gamma \cdot y^{-\beta} = \alpha = g^{\gamma'} \cdot y^{-\beta'} \implies g^{\gamma - \gamma'} = y^{\beta - \beta'}.
   $$
   Because $\beta \not\equiv \beta' \pmod q$ and $q$ is prime, $(\beta - \beta')^{-1} \bmod q$ exists, yielding
   $$
   y = g^{(\gamma - \gamma')(\beta - \beta')^{-1}} \implies x = (\gamma - \gamma')(\beta - \beta')^{-1} \pmod q,
   $$
   which breaks the `DL` assumption with the exact same probability as $A$. $\qquad \square$
3. **Perfect HVZK (unconditional):** Fix any $(pk = y, sk = x)$. In an honest execution, $\beta \gets \mathbb{Z}_q$ is uniform, $\gamma = \beta x + a \bmod q$ is uniform in $\mathbb{Z}_q$ independently of $\beta$ (masked by uniform $a \gets \mathbb{Z}_q$), and $\alpha$ is the unique group element making $V$ accept, namely $\alpha = g^\gamma \cdot y^{-\beta}$. Define $\mathsf{Sim}(y)$: sample $\beta, \gamma \gets \mathbb{Z}_q$, set $\alpha = g^\gamma \cdot y^{-\beta}$, and output $(\alpha, \beta, \gamma)$. Then $(pk, sk, P \rightleftarrows V) \equiv (pk, sk, \mathsf{Sim}(pk))$. $\qquad \square$

### 3.3 Main Theorem: $\mathrm{SS} + \mathrm{HVZK} \implies$ Passive Security (L20, Slides 6–9)

> **Theorem 3.1 ($\mathrm{SS} + \mathrm{HVZK} \implies$ Passive Security — L20, Slide 6).** Let $\Sigma$ be a $\Sigma$-protocol with super-polynomial challenge space $|\mathcal{B}_{\lambda, pk}| = 2^{\omega(\log\lambda)}$ *(written shorthand as $|\mathcal{B}_{\lambda, pk}| = \omega(\log\lambda)$ on Slide 6)*. If $\Sigma$ satisfies Special Soundness and HVZK, then $\Sigma$ is passively secure.

*(Why large challenge space is necessary: if $|\mathcal{B}_{\lambda, pk}| = 2$, an attacker could guess $\beta^*$ ahead of time and impersonate with probability $1/2$ despite `SS` and `HVZK`.)*

**Proof (Part 1 completed in L20, Slides 7–9; Part 2 deferred to L21).** Let $A$ be a PPT adversary making $q = \mathrm{poly}(\lambda)$ `"EMPTY"` transcript queries in the passive security game. Define two games:
- **$G_0(\lambda)$:** The real passive security game, where each `"EMPTY"` query is answered with a real transcript $\tau \gets (P(pk, sk) \rightleftarrows V(pk))$, followed by the impersonation phase $(\alpha^*, \beta^*, \gamma^*)$.
- **$G_1(\lambda)$:** Identical to $G_0(\lambda)$, except every `"EMPTY"` query is answered with a simulated transcript $\tau \gets \mathsf{Sim}(pk)$.

**Step 1 — Lemma ($G_0(\lambda) \approx_c G_1(\lambda)$, and $\equiv$ under perfect HVZK):** Define hybrids $H_0(\lambda), H_1(\lambda), \dots, H_q(\lambda)$, where $H_i(\lambda)$ answers the first $i$ `"EMPTY"` queries with $\mathsf{Sim}(pk)$ and the remaining $q - i$ queries with real transcripts $P(pk, sk) \rightleftarrows V(pk)$ ($H_0 = G_0$ and $H_q = G_1$):
```text
G_0(lambda) = H_0:  P <-> V,  P <-> V,  ...,  P <-> V
H_1(lambda):        Sim(pk),  P <-> V,  ...,  P <-> V
H_2(lambda):        Sim(pk),  Sim(pk),  ...,  P <-> V
   ...
G_1(lambda) = H_q:  Sim(pk),  Sim(pk),  ...,  Sim(pk)
```

> ### 📝 [ASSIGNED EXERCISE / HOMEWORK — Lecture 20, Slide 9 (In-Class Worked Reduction)]
> **Reduction for $G_0(\lambda) \approx_c H_1(\lambda)$ (and general $H_{i-1} \approx_c H_i$):** Given an HVZK challenge $(\tau^*, pk, sk)$ from $\mathcal{C}$ (where $\tau^*$ is either real $P(pk, sk) \rightleftarrows V(pk)$ or simulated $\mathsf{Sim}(pk)$), PPT reduction $\mathcal{B}$ sends $pk$ to $A$ and answers `"EMPTY"` queries as follows:
> - Queries $1, \dots, i-1$ (empty for $G_0$ vs. $H_1$): run $\mathsf{Sim}(pk)$ locally.
> - Query $i$ (1st query for $G_0$ vs. $H_1$): return $\tau^*$.
> - Queries $i+1, \dots, q$: **using $sk$ received from $\mathcal{C}$**, run the real interaction $P(pk, sk) \rightleftarrows V(pk)$ locally and return the resulting transcript.
> - Impersonation phase: run $V(pk)$ honestly against $A$ on $(\alpha^*, \beta^*, \gamma^*)$ and output $V$'s acceptance bit.
>
> If $\tau^*$ is real, $\mathcal{B}$ simulates $H_{i-1}(\lambda)$ identically; if $\tau^*$ is simulated, $\mathcal{B}$ simulates $H_i(\lambda)$ identically. By HVZK and a hybrid argument over $i = 1, \dots, q$, $G_0(\lambda) \approx_c G_1(\lambda)$. $\qquad \square$

> ### 🎯 [EXAM CALIBRATION / PROOF ADVICE — Lecture 20, Slide 9]
> **Critical Reduction Trap:** If $sk$ were omitted from the HVZK distributions, $\mathcal{B}$ would **fail** because it could not generate the real transcripts $P(pk, sk) \rightleftarrows V(pk)$ for queries $i+1, \dots, q$. Always verify that your HVZK definition explicitly includes **both $pk$ and $sk$**.

**Step 2 — No PPT $A$ can win $G_1(\lambda)$ (Deferred to Lecture 21):** In $G_1(\lambda)$, the adversary's transcript queries use only $\mathsf{Sim}(pk)$ (no $sk$ at all). Reducing a winner in $G_1(\lambda)$ to **Special Soundness** uses the **rewinding** technique (running $A$ twice from the same commitment $\alpha^*$ on two fresh challenges $\beta_0^*, \beta_1^*$ and applying Jensen's inequality)—deferred to Lecture 21. *(See Part VII §5 for the provisional Bianco proof of this rewinding step pending Lecture 21.)*

> ### ⚠️ [PROOF OMITTED / SCOPE — Lecture 20]
> - **Formal Proof-of-Knowledge / Extractor definitions** and **formal stateful prover notation $(P_1, P_2)$** are omitted as out of scope (*"very heavy language... beyond the scope of what we do"*).
> - **Completion of Theorem 3.1 (Step 2: $\Pr[G_1(\lambda) = 1] \le \operatorname{negl}(\lambda)$ via rewinding from `SS`)** is deferred to **Lecture 21** (provisional Bianco version preserved in Part VII §5).
