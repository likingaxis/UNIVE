# Cryptography — Verified 2026/27 Continuation (Lectures 14–16)

> **Scope:** Synced directly from `crittografia unico.md` (Prof. Daniele Venturi, Sapienza University of Rome, A.Y. 2026/27). Covers **Part IV §4** (Lecture 14 opening: VIL Strengthened Merkle–Damgård & compression heuristics) and **Part V** (Lectures 14–16: Number Theory, `DL`/`CDH`/`DDH`, $\mathrm{QR}_p$, Elliptic Curves, DDH/DL primitives, and Public-Key Encryption with RSA, TDPs, and ElGamal). Pair with `crittografia_L1_L13.md` (Parts I–IV §1–3) and `crittografia_post_L16.md` (provisional remainder).

### Quick Scope & Notation (Lectures 14–16)

- **Omitted / Deferred (`L14–16`):** OWF $\not\to$ CRH black-box impossibility, Davies–Meyer ICM proof, PNT, AKS/Miller–Rabin details, Lagrange's theorem, $\mathbb{Z}_p^*$ cyclicity, general Bézout back-substitution, active MitM-secure KE, EC group-law proof, tight DDH random self-reducibility, Naor–Reingold GGM proof, multi-bit PKCS #1 v1.5 CPA proof, $\mathrm{FACTORING} \implies \mathrm{RSA}$, formal TDP-to-PKE reduction, and FHE.
- **Classroom Exercises (`L14–16`):** Extended Euclidean $(14,10)$ (`L14`), $\mathbb{Z}_7^*$ generator test (`L14`), breaking DDH in $\mathbb{Z}_p^*$ via $\mathrm{QR}_p$ (`L15`), breaking ElGamal CCA via re-randomization and multiplicative homomorphism (`L16`).
- **Key Symbols:** $\mathbb{Z}_n^*$, $\varphi(n)$, $\mathrm{QR}_p$, $(\mathbb{G}, g, q) \gets \mathsf{GGen}(1^\lambda)$, $\mathrm{DL}/\mathrm{CDH}/\mathrm{DDH}$, $\mathrm{TDP}\ (\mathsf{KGen}, f, f^{-1})$.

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
> The black-box separation $\mathrm{OWF} \not\to \mathrm{CRH}$ and any formal Ideal Cipher Model (ICM) proof of Davies–Meyer are omitted in class (*"we will not study this"*; see Part VI §1 for the provisional ICM/ROM summary).

---

# Part V — Number Theory, Diffie–Hellman, and Public-Key Encryption (Lectures 14–16)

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
- **Digital Signatures (DSIG):** Alice holds $(sk, pk)$, signs $\sigma \gets \mathsf{Sign}(sk, m)$, and anyone verifies $\mathsf{Vrfy}(pk, m, \sigma) \in \{0, 1\}$ (Accept/Reject) using only $pk$—providing non-repudiation (in contrast to zero-knowledge). *(Formal DSIG security is covered later; Part VI §4 contains the provisional Bianco treatment.)*

**Implicit necessary assumption — Public-Key Infrastructure (PKI, Slide 2):** Both primitives silently assume Alice and Bob **trust that $pk$ actually belongs to its claimed owner**; otherwise Eve substitutes her own $pk_E$ in a MitM attack (just as unauthenticated DH falls to MitM unless messages are authenticated). In practice, **Certificate Authorities (CAs)** *certify* public keys by signing `(identity, pk)` bindings, forming certificate chains anchored in root CA public keys hardwired into operating systems and browsers (with certificate expiration and revocation lists CRLs/OCSP forming the primary practical bottleneck).

**Identity-Based Encryption overview (Shamir 1984, Slide 3):** To eliminate certificates (since a raw 2000-bit `pk` reveals no human identity), Shamir proposed using an arbitrary identifier such as $\mathrm{ID}_{\mathrm{Bob}}$ (email, SSN) directly as Bob's public key. Because anyone knows $\mathrm{ID}_{\mathrm{Bob}}$, Bob cannot generate his matching secret key alone; a central **Key Generation Center (KGC)** holding a master secret key `MSK` issues $\mathrm{SK}_{\mathrm{Bob}}$. IBE trades PKI management for **key escrow** (the KGC can decrypt all ciphertexts unless decentralized via MPC) and leads toward fine-grained **Attribute-Based Encryption** *(context only in L16; see Part VI §7 for provisional formalizations)*.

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
   - **Practical lengths ($|m| \approx |r|$):** CPA security of PKCS #1 v1.5 padding under the RSA assumption alone remains **unproven** (CCA-secure OAEP in the ROM is left in provisional Part VI §4.1).

### 3.4 Trapdoor Permutations (`TDP`) and `IND-CPA` PKE from Any `TDP`

Plain OWFs/OWPs cannot yield PKE via black-box constructions; what RSA exemplifies is a **trapdoor permutation (TDP)** (Slides 9–11):

> **Definition 3.2 (Trapdoor Permutation — `TDP`).** A **trapdoor permutation** is a triple of PPT algorithms $\Pi = (\mathsf{KGen}, f, f^{-1})$ where $(pk, sk) \gets \mathsf{KGen}(1^\lambda)$, $f_{pk} : \mathcal{X} \to \mathcal{X}$ is an efficiently computable permutation, $f^{-1}_{sk}(f_{pk}(x)) = x$ for all $x \in \mathcal{X}$, and $f_{pk}$ is one-way given only $pk$.

In RSA, $f_{pk}(x) = x^e \bmod n$ and $f^{-1}_{sk}(y) = y^d \bmod n$ over $\mathcal{X} = \mathbb{Z}_n^*$, which is one-way under the `RSA` assumption.

> **Theorem 3.3 (`TDP`s Imply `IND-CPA` PKE).** If trapdoor permutations exist, then `IND-CPA`-secure PKE exists for messages of arbitrary polynomial length.

**Proof sketch (Lecture 16, Slides 10–11).** By Goldreich–Levin (or specific predicates like RSA's LSB), every one-way permutation $f_{pk}$ admits a hard-core predicate $h_{pk} : \mathcal{X} \to \{0, 1\}$. For 1-bit messages $m \in \{0, 1\}$, define
$$
\mathsf{Enc}(pk, m) = \bigl(f_{pk}(r),\ h_{pk}(r) \oplus m\bigr) \qquad (r \gets \mathcal{X}),
$$
with decryption $\mathsf{Dec}(sk, (c_0, c_1)) = c_1 \oplus h_{pk}(f^{-1}_{sk}(c_0))$. Given $f_{pk}(r)$, $h_{pk}(r) \approx_c U_1$ masks $m$ just like OTP (see Part VI Problem 6.1 for the formal reduction). Multi-bit messages $m \in \{0, 1\}^n$ can be encrypted bit-by-bit using independent randomness $r_1, \dots, r_n$, yielding long ciphertexts. $\qquad \square$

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
1. **$\forall b \in \{0, 1\},\ G(\lambda, b) \approx_c H(\lambda, b)$:** Build a PPT reduction $\mathcal{B}$ against the `DDH` challenger $\mathcal{C}$ giving $(\mathbb{G}, g, q, X = g^x, Y = g^r, Z)$ (where $Z = g^{rx}$ or $Z = g^z$):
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
  an encryption of the product $m \cdot m'$ (which both enables another CCA attack via multiplying by an encryption of a known $m' \neq 1$, and provides useful **partial multiplicative homomorphism** for privacy-preserving computation). Going further to **Fully Homomorphic Encryption (FHE)**—evaluating *arbitrary* functions $f$ on encrypted data without decrypting—remained an open problem for decades until Craig Gentry's breakthrough construction *(mentioned for context)*.

---
