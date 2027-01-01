## First model of a cryptographic scheme
Alice and Bob share a secret key $k$.
Alice uses this key to encrypt her message, and Bob uses the same key to recover it.
We have two important properties:
- **Correctness:** Bob must recover exactly the message that Alice has sent.
- **Confidentiality:** Eve should not learn information about the plaintext from the ciphertext.

![[CR_UNICO_ske_model.svg|640]]

## Formal definition of an encryption scheme
It has two algorithms:
$$\operatorname{Enc}: \mathcal{K}\times\mathcal{M} \rightarrow \mathcal{C}$$
$$\operatorname{Dec}: \mathcal{K}\times\mathcal{C} \rightarrow \mathcal{M}$$
where $\mathcal{K}$ is the key space, $\mathcal{M}$ is the message space, and $\mathcal{C}$ is the ciphertext space:
$$\boxed{\forall k\in\mathcal K,\ \forall m\in\mathcal M: \operatorname{Dec}(k,\operatorname{Enc}(k,m))=m}$$

### Contextualizing perfect secrecy
The ciphertext should not give information about the message to Eve, so if Alice sends `YES` or `NO` (as an example), the probability should remain the same before and after seeing the ciphertext.

**Formalizing perfect secrecy:** we introduce three random variables:
- $M$: the plaintext message
- $K$: the secret key, sampled uniformly and independently of $M$
- $C = \operatorname{Enc}(K,M)$: the ciphertext

The definition is:
$$\boxed{\Pr[M=m\mid C=c]=\Pr[M=m]}$$
This equality must hold for every distribution of $M$, every possible message $m\in\mathcal{M}$, and every ciphertext $c\in\mathcal{C}$ such that $\Pr[C=c]>0$.

#### Equivalent ciphertext distribution
This is used to express Shannon's definition using encryption-algorithm terms.
If an encryption scheme is perfectly secret, the distribution of its ciphertexts must not reveal which plaintext was encrypted.
The probability that a message $m$ outputs a ciphertext $c$ should be the same as for any other message, because we do not want any hint from it:
$$\boxed{\begin{aligned} \forall m_0,m_1\in\mathcal M,\ \forall c\in\mathcal C:\\ \Pr_K[\operatorname{Enc}(K,m_0)=c] = \Pr_K[\operatorname{Enc}(K,m_1)=c] \end{aligned}}$$

$P_0$ is the probability that the encryption of the plaintext $0$, given a random key from the set $\mathcal{K}$, outputs a ciphertext $0$; instead, $P_1$ is the same probability but with plaintext $1$ and ciphertext $0$.
What I notice is that if $\operatorname{Enc}(k,m)=m$ for all $k\in\mathcal{K}$ and all $m\in\mathcal{M}$, we can say that the probabilities are respectively $1$ for the first one (because $K$ does not affect the encryption algorithm) and $0$ for $P_1$ (because if we input plaintext $1$, we always get $1$ and not $0$).
The two probabilities are different, so perfect secrecy is not respected, because we want the probability distributions to be the same.

### Theorem 1.1: Equivalence of Perfect Secrecy
**Theorem statement.** Let $\Pi = (\operatorname{Enc},\operatorname{Dec})$ be a secret-key encryption scheme defined over finite key, message, and ciphertext spaces $(\mathcal{K},\mathcal{M},\mathcal{C})$. Let:
- $M$ be a random variable over $\mathcal{M}$, with an arbitrary probability distribution
- $K$ be uniformly distributed over $\mathcal{K}$, independently of $M$
- $C = \operatorname{Enc}(K,M)$ be the ciphertext random variable

We have three statements that are equivalent:
- **(i) Perfect secrecy (Shannon's definition):** for every distribution of $M$, every message $m\in\mathcal{M}$, and every ciphertext $c\in\mathcal{C}$ such that $\Pr[C=c]>0$:
$$\boxed{\Pr[M=m\mid C=c]=\Pr[M=m]}$$
- **(ii) Statistical independence of plaintext and ciphertext:** for every distribution of $M$, the random variables $M$ and $C$ are statistically independent:
$$\boxed{\Pr[M=m,C=c] = \Pr[M=m]\Pr[C=c]}$$
for every $m\in\mathcal M$ and $c\in\mathcal C$.
- **(iii) Identical ciphertext distributions:** for every pair of messages $m_0,m_1\in\mathcal{M}$ and every ciphertext $c\in\mathcal{C}$:
$$\boxed{\begin{aligned} \forall m_0,m_1\in\mathcal M,\ \forall c\in\mathcal C:\\ \Pr_K[\operatorname{Enc}(K,m_0)=c] = \Pr_K[\operatorname{Enc}(K,m_1)=c] \end{aligned}}$$

![[CR_UNICO_perfect_secrecy_eq.svg|640]]

#### Part 1: Prove $(i) \implies (ii)$
By the definition of perfect secrecy, for $\Pr[C=c]>0$ we know that:
$$\Pr[M=m\mid C=c]=\Pr[M=m]$$
We apply conditional probability (using `,` instead of intersection):
$$\Pr[M=m\mid C=c] = \frac{\Pr[M=m,C=c]}{\Pr[C=c]}$$
Substituting perfect secrecy:
$$\frac{\Pr[M=m,C=c]}{\Pr[C=c]} = \Pr[M=m]$$
Multiplying both sides by $\Pr[C=c]$:
$$\boxed{\Pr[M=m,C=c] = \Pr[M=m]\Pr[C=c]}$$
If $\Pr[C=c]=0$, because $\{M=m,C=c\}$ is contained in $\{C=c\}$, both sides have the same probability (equal to $0$).
$$\boxed{(i)\implies(ii)}\qquad\square$$

#### Part 2: Prove $(ii) \implies (iii)$
**Assumption:** $M$ and $C$ are statistically independent for every distribution of $M$.

We want to prove that encrypting any two plaintexts produces identical ciphertext distributions. Fix arbitrary messages $m_0,m_1\in\mathcal{M}$ and a ciphertext $c\in\mathcal{C}$. If $m_0=m_1$, the equality is immediate.

$M$ and $C$ are independent by assumption:
$$\Pr[C=c\mid M=m_0]=\Pr[C=c]$$
and we know that $C=\operatorname{Enc}(K,M)$. Therefore:
$$\Pr[C=c\mid M=m_0]=\Pr[\operatorname{Enc}(K,M)=c\mid M=m_0]$$
The key remains uniformly distributed because $K$ and $M$ are independent, and conditioning on $M=m_0$ fixes the plaintext:
$$\Pr[C=c\mid M=m_0] = \Pr_K[\operatorname{Enc}(K,m_0)=c]$$
Applying the same argument to $m_1$:
$$\Pr_K[\operatorname{Enc}(K,m_1)=c]=\Pr[C=c]$$
Consequently:
$$\boxed{\Pr_K[\operatorname{Enc}(K,m_0)=c] = \Pr_K[\operatorname{Enc}(K,m_1)=c]}$$
Since $m_0,m_1$, and $c$ were arbitrary, the condition holds for all plaintext pairs and ciphertexts.
$$\boxed{(ii)\implies(iii)}\qquad\square$$

#### Part 3: Prove $(iii) \implies (i)$
Every pair of plaintexts induces identical ciphertext distributions. We prove Shannon's secrecy definition by assuming that:
$$\boxed{\Pr_K[\operatorname{Enc}(K,m_0)=c] = \Pr_K[\operatorname{Enc}(K,m_1)=c]}$$
Fix an arbitrary distribution of $M$, a message $m\in\mathcal{M}$, and a ciphertext $c\in\mathcal{C}$ such that $\Pr[C=c]>0$.

By assumption (iii), we know there exists a probability $p_c$ which depends only on $c$ such that:
$$\forall m'\in\mathcal M: \Pr_K[\operatorname{Enc}(K,m')=c]=p_c$$
Since $K$ and $M$ are independent, for every message $m'$ with positive prior probability:
$$\Pr[C=c\mid M=m']=p_c$$

**Step 1.** We apply the law of total probability:
$$\Pr[C=c] = \sum_{\substack{m'\in\mathcal M\\\Pr[M=m']>0}} \Pr[C=c\mid M=m']\Pr[M=m']$$
Then we can substitute the common probability $p_c$:
$$\Pr[C=c] = \sum_{\substack{m'\in\mathcal M\\\Pr[M=m']>0}} p_c\Pr[M=m']$$
Since $p_c$ does not depend on $m'$, we can factor it out, and we also know that the sum of probabilities is $1$. Therefore:
$$\boxed{\Pr[C=c]=p_c}$$

**Step 2.** Applying Bayes' theorem: assuming $\Pr[M=m]>0$, by Bayes' theorem:
$$\Pr[M=m\mid C=c] = \frac{\Pr[C=c\mid M=m]\Pr[M=m]}{\Pr[C=c]}$$
We know that $\Pr[C=c\mid M=m]=p_c$ and $\Pr[C=c]=p_c$. Substituting:
$$\begin{aligned} \Pr[M=m\mid C=c] &=\frac{p_c\Pr[M=m]}{p_c}\\[5pt] &=\Pr[M=m] \end{aligned}$$

**Step 3.** We now just need to handle the zero-probability message case. If $\Pr[M=m]=0$, then $\Pr[M=m,C=c]=0$, so:
$$\Pr[M=m\mid C=c]=0=\Pr[M=m]$$
Thus, the equality holds in this case as well:
$$\boxed{\Pr[M=m\mid C=c]=\Pr[M=m]}$$
This is Shannon's definition of perfect secrecy.
$$\boxed{(iii)\implies(i)}\qquad\square$$

$$(i)\implies(ii),\qquad (ii)\implies(iii),\qquad (iii)\implies(i)$$
$$\boxed{\text{Theorem 1.1 is proved.}\quad\blacksquare}$$

### One-Time Pad
We want not only to define perfect secrecy, but also to build an encryption scheme. The One-Time Pad (OTP) has the objective of being both correct and perfectly secret.

![[CR_UNICO_otp_xor.svg|540]]

The encryption algorithm works with:
$$\operatorname{Enc}(k,m)=k\oplus m$$
and decryption is:
$$\operatorname{Dec}(k,c)=k\oplus c$$

#### Correctness proof
For a fixed message length $\ell$, the OTP uses:
$$\mathcal{K} = \mathcal{M} = \mathcal{C} = \{0,1\}^{\ell}$$
We want to prove that:
$$\boxed{\forall k\in\mathcal K,\ \forall m\in\mathcal M: \operatorname{Dec}(k,\operatorname{Enc}(k,m))=m}$$
We know that $\operatorname{Enc}(k,m)=k\oplus m$ and $\operatorname{Dec}(k,c)=k\oplus c$, so substituting gives:
$$\operatorname{Dec}(k,\operatorname{Enc}(k,m)) = k\oplus(k\oplus m)$$

> [!tip]- XOR properties
> ![[CR_UNICO_xor_properties.svg|540]]

Let $\Pi=(\operatorname{Enc},\operatorname{Dec})$ be the One-Time Pad scheme over $\{0,1\}^{\ell}$.
For every $k,m\in\{0,1\}^{\ell}$, we have:
$$\begin{aligned} \operatorname{Dec}(k,\operatorname{Enc}(k,m)) &= k\oplus(k\oplus m)\\ &= (k\oplus k)\oplus m\\ &= 0^\ell\oplus m\\ &= m \end{aligned}$$
The second equality follows from associativity, the third from the self-inverse property, and the fourth from the identity property of XOR.
Since the equality holds for arbitrary $k$ and $m$, the One-Time Pad satisfies correctness. $\square$

#### OTP perfect secrecy proof strategy
Because we know that perfect secrecy can also be demonstrated using statement **(iii)** of Theorem 1.1:
$$\forall m_0,m_1\in\mathcal M,\ \forall c\in\mathcal C: \qquad \Pr_K[\operatorname{Enc}(K,m_0)=c] = \Pr_K[\operatorname{Enc}(K,m_1)=c]$$
in the One-Time Pad we have $C = K \oplus M$, where $K$ is chosen uniformly at random from $\{0,1\}^{\ell}$, independently of $M$.

Let $m_0,m_1\in\{0,1\}^{\ell}$ be arbitrary plaintexts and let $c\in\{0,1\}^{\ell}$ be an arbitrary ciphertext.
For each plaintext $m_i$, the equation $K\oplus m_i=c$ holds exactly when $K=c\oplus m_i$.
Since $K$ is uniformly distributed over $\{0,1\}^{\ell}$, we obtain:
$$\begin{aligned} \Pr_K[\operatorname{Enc}(K,m_0)=c] &= \Pr_K[K=c\oplus m_0]\\ &= 2^{-\ell} \end{aligned}$$
Similarly:
$$\begin{aligned} \Pr_K[\operatorname{Enc}(K,m_1)=c] &= \Pr_K[K=c\oplus m_1]\\ &= 2^{-\ell} \end{aligned}$$
Therefore:
$$\boxed{\Pr_K[\operatorname{Enc}(K,m_0)=c] = \Pr_K[\operatorname{Enc}(K,m_1)=c]}$$
Since the equality holds for every $m_0,m_1,c$, Theorem 1.1 ($(iii) \implies (i)$) implies that the OTP provides perfect secrecy, assuming a uniformly random key independent of the plaintext and used for a single encryption. $\blacksquare$

#### Limitations of the One-Time Pad
Even though OTP achieves perfect secrecy, it has two practical limitations:
1. **The key must be as long as the message:** $|k| = |m| = \ell$, because encryption applies XOR bit by bit.
2. **Why can't we reuse an OTP key?** Suppose Alice encrypts two messages $m_1, m_2 \in \{0,1\}^{\ell}$ with the same key $k$, generating two ciphertexts:
$$c_1 = k\oplus m_1, \qquad c_2 = k\oplus m_2$$
Eve intercepts both ciphertexts and computes their XOR:
$$c_1\oplus c_2 = (k\oplus m_1)\oplus(k\oplus m_2) = (k\oplus k)\oplus(m_1\oplus m_2)$$
$$\boxed{c_1\oplus c_2 = m_1\oplus m_2}$$
This does not necessarily reveal either plaintext individually; however, it reveals $m_1 \oplus m_2$, a relationship between the two plaintexts that should have remained secret.

![[CR_UNICO_otp_security.svg|640]]

### Theorem 2.1: Shannon's Key-Length Lower Bound
Every perfectly secret secret-key encryption scheme must satisfy **Shannon's key-length bound**, which proves that the key space cannot be smaller than the message space:
$$\boxed{|\mathcal{K}| \ge |\mathcal{M}|}$$

> [!example]- Concrete intuition: why fewer keys than messages breaks secrecy
> Suppose there are $8$ possible plaintexts and only $4$ possible secret keys. Given a ciphertext $c$, Eve can try decrypting $c$ with every possible key, obtaining at most $4$ candidate plaintexts. While she may not recover the unique plaintext, observing $c$ cuts the set of possible messages from $8$ down to at most $4$, which leaks information that she did not have before seeing $c$.

#### Proof of Theorem 2.1
Assume for contradiction that $|\mathcal{K}| < |\mathcal{M}|$.
Fix the **uniform distribution over $\mathcal{M}$** (so $\Pr[M=m] = \frac{1}{|\mathcal{M}|} > 0$ for every $m\in\mathcal{M}$), and fix any ciphertext $c\in\mathcal{C}$ that can occur, i.e. $\Pr[C=c] > 0$.

![[CR_UNICO_shannon_bound.svg|640]]

**Step 1 — Cardinality argument on reachable plaintexts.**
Define the set of plaintexts obtained by decrypting $c$ under every key in $\mathcal{K}$:
$$\boxed{\mathcal{M}_c = \{\operatorname{Dec}(k,c) \mid k\in\mathcal{K}\}}$$
For this fixed $c$, every key $k\in\mathcal{K}$ produces exactly one plaintext $\operatorname{Dec}(k,c)$, and different keys may map to the same plaintext.
Therefore, the number of distinct plaintexts in $\mathcal{M}_c$ cannot exceed the number of keys:
$$\boxed{|\mathcal{M}_c| \le |\mathcal{K}| < |\mathcal{M}|}$$
Since $|\mathcal{M}_c| < |\mathcal{M}|$, there exists at least one message $m^* \in \mathcal{M} \setminus \mathcal{M}_c$.
By definition of $\mathcal{M}_c$, no key decrypts $c$ to $m^*$:
$$\forall k\in\mathcal{K},\quad \operatorname{Dec}(k,c) \neq m^*$$

**Step 2 — Show that $m^*$ can never encrypt to $c$.**
Suppose temporarily for contradiction that there exists a key $k^* \in \mathcal{K}$ such that $\operatorname{Enc}(k^*, m^*) = c$.
By the correctness of the encryption scheme:
$$\operatorname{Dec}(k^*, \operatorname{Enc}(k^*, m^*)) = m^*$$
Substituting our temporary assumption $\operatorname{Enc}(k^*, m^*) = c$ gives $\operatorname{Dec}(k^*, c) = m^*$.
However, Step 1 established that $\operatorname{Dec}(k,c) \neq m^*$ for every $k\in\mathcal{K}$:
$$\underbrace{\operatorname{Dec}(k^*,c) \neq m^*}_{\text{Step 1}} \qquad\text{and}\qquad \underbrace{\operatorname{Dec}(k^*,c) = m^*}_{\text{Temporary assumption + correctness}}$$
Both cannot hold, so the temporary assumption is false.
Thus, no key encrypts $m^*$ to $c$:
$$\boxed{\forall k\in\mathcal{K},\quad \operatorname{Enc}(k, m^*) \neq c}$$

**Step 3 — Contradiction with perfect secrecy.**
Because no key produces ciphertext $c$ from $m^*$, the posterior probability is $\Pr[M=m^*\mid C=c] = 0$.
Under the uniform distribution on $\mathcal{M}$, however, the prior probability is $\Pr[M=m^*] = \frac{1}{|\mathcal{M}|} > 0$:
$$\underbrace{\Pr[M=m^*\mid C=c]}_{0} \neq \underbrace{\Pr[M=m^*]}_{\frac{1}{|\mathcal{M}|} > 0}$$
This contradicts Shannon's definition of perfect secrecy, which requires $\Pr[M=m\mid C=c]=\Pr[M=m]$ for every message distribution, every $m\in\mathcal{M}$, and every $c\in\mathcal{C}$ with $\Pr[C=c]>0$.
Hence the assumption $|\mathcal{K}| < |\mathcal{M}|$ is false, proving Shannon's theorem:
$$\boxed{|\mathcal{K}| \ge |\mathcal{M}|}\qquad\blacksquare$$

> [!summary]- My logical roadmap of the proof
> 1. We want to prove $|\mathcal{K}| \ge |\mathcal{M}|$ for any perfectly secret scheme by contradiction, assuming $|\mathcal{K}| < |\mathcal{M}|$ and fixing a uniform distribution over $\mathcal{M}$ and a valid ciphertext $c$ ($\Pr[C=c]>0$).
> 2. Decrypting $c$ under all keys defines the subset $\mathcal{M}_c = \{\operatorname{Dec}(k,c) \mid k\in\mathcal{K}\} \subseteq \mathcal{M}$.
> 3. Since each key yields one plaintext (possibly with collisions), $|\mathcal{M}_c| \le |\mathcal{K}| < |\mathcal{M}|$.
> 4. Hence some $m^* \in \mathcal{M} \setminus \mathcal{M}_c$ satisfies $\operatorname{Dec}(k,c) \neq m^*$ for every $k\in\mathcal{K}$.
> 5. Assuming $\operatorname{Enc}(k^*,m^*)=c$ for some $k^*$ and applying correctness would force $\operatorname{Dec}(k^*,c)=m^*$, contradicting step 4; thus $\operatorname{Enc}(k,m^*) \neq c$ for all $k\in\mathcal{K}$.
> 6. Therefore $\Pr[M=m^*\mid C=c] = 0$, whereas $\Pr[M=m^*] = \frac{1}{|\mathcal{M}|} > 0$, contradicting perfect secrecy and forcing $|\mathcal{K}| \ge |\mathcal{M}|$.

### Game-Based Perfect Secrecy
In modern cryptography, instead of only measuring what an adversary learns about a message after seeing a ciphertext, we often frame security as an **indistinguishability game (experiment)** $\operatorname{GAME}_{\mathcal{A}}(b, m_0, m_1)$ between a Challenger $\mathcal{C}$ and an Adversary $\mathcal{A}$:
- For any fixed pair of messages $m_0, m_1 \in \mathcal{M}$ and challenge bit $b \in \{0,1\}$, we compare two worlds:
  - **Game 0 ($b=0$):** the challenger samples $K \gets \mathcal{K}$ uniformly and sends $c = \operatorname{Enc}(K, m_0)$ to $\mathcal{A}$.
  - **Game 1 ($b=1$):** the challenger samples $K \gets \mathcal{K}$ uniformly and sends $c = \operatorname{Enc}(K, m_1)$ to $\mathcal{A}$.
- After receiving $c$, the adversary $\mathcal{A}$ outputs a guess bit $b' \in \{0,1\}$.

![[CR_UNICO_game_perfect_secrecy.svg|640]]

An encryption scheme $\Pi = (\operatorname{Enc}, \operatorname{Dec})$ satisfies **game-based perfect secrecy** if for every adversary $\mathcal{A}$ and every pair of messages $m_0, m_1 \in \mathcal{M}$, the adversary's **distinguishing advantage** between Game 0 and Game 1 is zero:
$$\boxed{\operatorname{Adv}_{\mathcal{A}} = \left| \Pr[\mathcal{A}(\operatorname{Enc}(K, m_1)) = 1] - \Pr[\mathcal{A}(\operatorname{Enc}(K, m_0)) = 1] \right| = 0}$$
Equivalently, the output distributions $\operatorname{GAME}_{\mathcal{A}}(0, m_0, m_1)$ and $\operatorname{GAME}_{\mathcal{A}}(1, m_0, m_1)$ are identical.
If the advantage is zero, $\mathcal{A}$ cannot distinguish which of $m_0$ or $m_1$ was encrypted.

> [!example]- Concrete intuition: building a distinguisher when distributions differ
> Suppose there exists a ciphertext $c^*$ such that $\Pr[\operatorname{Enc}(K, m_0) = c^*] = 0.2$ while $\Pr[\operatorname{Enc}(K, m_1) = c^*] = 0.7$, violating Theorem 1.1(iii).
> An adversary $\mathcal{A}$ that already knows $c^*$ can simply define:
> $$\mathcal{A}(c) = \begin{cases} 1 & \text{if } c = c^* \\ 0 & \text{if } c \neq c^* \end{cases}$$
> Then $\mathcal{A}$ outputs $1$ with probability $0.2$ in Game 0 and $0.7$ in Game 1, achieving a non-zero distinguishing advantage of $|0.7 - 0.2| = 0.5 > 0$.

#### Theorem 2.2: Equivalence of Shannon and Game-Based Perfect Secrecy
We prove a biconditional equivalence using **Theorem 1.1(iii)** (identical ciphertext distributions) as the bridge:
$$\boxed{\text{Shannon Perfect Secrecy} \iff \text{Theorem 1.1(iii)} \iff \text{Game-Based Perfect Secrecy}}$$

#### Part 1: Shannon Perfect Secrecy $\implies$ Game-Based Perfect Secrecy
Assume Shannon perfect secrecy holds.
By Theorem 1.1(iii), for every pair $m_0, m_1 \in \mathcal{M}$ and every $c \in \mathcal{C}$:
$$\Pr_K[\operatorname{Enc}(K, m_0) = c] = \Pr_K[\operatorname{Enc}(K, m_1) = c]$$
This means the ciphertext distributions $\operatorname{Enc}(K, m_0)$ and $\operatorname{Enc}(K, m_1)$ in Game 0 and Game 1 are **identical** ($\operatorname{Enc}(K, m_0) \equiv \operatorname{Enc}(K, m_1)$).
Because any adversary $\mathcal{A}$ runs the same algorithm on identically distributed inputs in both games, its output distributions are also identical:
$$P_0 := \Pr[\mathcal{A}(\operatorname{Enc}(K, m_0)) = 1] = \Pr[\mathcal{A}(\operatorname{Enc}(K, m_1)) = 1] =: P_1$$
Consequently, the distinguishing advantage is zero for every adversary $\mathcal{A}$:
$$\boxed{\operatorname{Adv}_{\mathcal{A}} = |P_1 - P_0| = 0}$$
Hence the scheme satisfies game-based perfect secrecy. $\square$

#### Part 2: Game-Based Perfect Secrecy $\implies$ Shannon Perfect Secrecy
We prove the contrapositive.
Suppose Shannon perfect secrecy fails, so Theorem 1.1(iii) does not hold.
Then there exist messages $m_0, m_1 \in \mathcal{M}$ and a ciphertext $c^* \in \mathcal{C}$ such that:
$$\Pr_K[\operatorname{Enc}(K, m_0) = c^*] \neq \Pr_K[\operatorname{Enc}(K, m_1) = c^*]$$
Construct the indicator adversary $\mathcal{A}$ that tests whether the received ciphertext equals $c^*$:
$$\mathcal{A}(c) = \begin{cases} 1 & \text{if } c = c^* \\ 0 & \text{if } c \neq c^* \end{cases}$$
Its probability of outputting $1$ in Game $b$ is precisely $\Pr_K[\operatorname{Enc}(K, m_b) = c^*]$, so its distinguishing advantage is:
$$\operatorname{Adv}_{\mathcal{A}} = \left| \Pr_K[\operatorname{Enc}(K, m_1) = c^*] - \Pr_K[\operatorname{Enc}(K, m_0) = c^*] \right| > 0$$
This contradicts game-based perfect secrecy, which requires $\operatorname{Adv}_{\mathcal{A}} = 0$ for every adversary.
Therefore, game-based perfect secrecy implies Theorem 1.1(iii), and hence Shannon perfect secrecy. $\blacksquare$

## Message Authentication Codes (MACs)
We have already seen the One-Time Pad and perfect secrecy.
Neither of them ensures **integrity** (protection against modifications by Eve); they only provide **confidentiality** (Eve cannot decipher the message).
To achieve integrity, we need a **Message Authentication Code (MAC)**.
The MAC construction we study here is deterministic.

A MAC works using a tag computed from a secret key shared between Alice and Bob.
Notice that both the message $m$ and the tag $\tau$ are sent **in the clear** (publicly), because here we care only about integrity, not confidentiality.
Formally, a MAC is defined by a tagging algorithm:
$$\boxed{\operatorname{Tag}: \mathcal{K} \times \mathcal{M} \rightarrow \mathcal{T}}$$
Alice computes $\tau = \operatorname{Tag}(k, m)$ and sends $(m, \tau)$.
Bob receives $(m', \tau')$, recomputes $\operatorname{Tag}(k, m')$, and accepts if and only if $\operatorname{Tag}(k, m') = \tau'$.
They carry primes ($'$) because Eve may have altered them on the channel.

![[CR_UNICO_mac_model.svg|640]]

### Forgery attack on an OTP-based MAC
Suppose we try to build a MAC using the One-Time Pad operation:
$$\operatorname{Tag}(k, m) = k \oplus m$$
Then an adversary $\mathcal{A}$ can forge a valid tag after seeing a single message-tag pair $(m, \tau)$:
1. $\mathcal{A}$ obtains a valid pair $(m, \tau)$, where $\tau = k \oplus m$, and recovers the secret key:
$$k = \tau \oplus m$$
2. $\mathcal{A}$ chooses any new message $m' \neq m$ and computes its valid tag:
$$\tau' = k \oplus m'$$
Thus $\mathcal{A}$ produces a valid forgery $(m', \tau')$ with $\Pr[\mathcal{A} \text{ wins}] = 1$.
Does this mean MACs in general are insecure?
No: it only means the One-Time Pad is not a valid construction for a MAC.

### One-time $\varepsilon$-statistical MAC security
Regarding forgery, no deterministic MAC can be completely unforgeable ($\varepsilon = 0$).
There is always at least a small probability that Eve guesses a valid tag $\tau'$ such that $\tau' = \operatorname{Tag}(k, m')$.
Therefore, we cannot require $\varepsilon = 0$; instead, we use a small error parameter $\varepsilon$ to define **one-time $\varepsilon$-statistical security**.

Formally, consider a deterministic MAC $\operatorname{Tag}: \mathcal{K} \times \mathcal{M} \rightarrow \mathcal{T}$ where $K$ is uniformly distributed over $\mathcal{K}$.
The MAC is **one-time $\varepsilon$-statistically secure** if, for every pair of distinct messages $m, m' \in \mathcal{M}$ ($m \neq m'$) and every pair of tags $\tau, \tau' \in \mathcal{T}$ for which the conditioning event has positive probability:
$$\boxed{\Pr_K\left[ \underbrace{\operatorname{Tag}(K,m')=\tau'}_{\text{successful forgery}} \;\middle|\; \underbrace{\operatorname{Tag}(K,m)=\tau}_{\text{known information}} \right]\leq\varepsilon}$$
This conditional probability asks: given that Eve already knows $\operatorname{Tag}(K, m) = \tau$, what is the probability that $\tau'$ is a valid tag for $m'$?
Eve attempts to produce a valid tag $\tau'$ for a new message $m' \neq m$.
She does not necessarily try to recover the secret key; however, because she does not know which secret key $K$ was sampled by the challenger, her success probability depends on the remaining uncertainty about $K$.

### Expressing MAC security as a game
![[CR_UNICO_mac_game.svg|640]]

Equivalently, a MAC construction is **one-time $\varepsilon$-statistically secure** if, for **every computationally unbounded** adversary $\mathcal{A}$:
$$\boxed{\Pr[\mathcal{A}\text{ wins}]\leq\varepsilon}$$
where $\mathcal{A}$ wins if it outputs $(m', \tau')$ such that $m' \neq m$ and $\operatorname{Tag}(k, m') = \tau'$.

### Pairwise-independent hash families
After defining MAC security formally, we want to construct a MAC that achieves the optimal security bound:
$$\varepsilon=\frac{1}{|\mathcal T|}$$

Let $\mathcal{H} = \{h_k : \mathcal{M} \rightarrow \mathcal{T}\}_{k\in\mathcal{K}}$ be a family of deterministic hash functions indexed by a key $k \in \mathcal{K}$.
We say that $\mathcal{H}$ is **pairwise independent** if, for every pair of distinct messages $m, m' \in \mathcal{M}$ ($m \neq m'$) and every pair of tags $\tau, \tau' \in \mathcal{T}$:
$$\boxed{\Pr_{K\gets\mathcal K}\big[h_K(m)=\tau \land h_K(m')=\tau'\big] = \frac{1}{|\mathcal T|^2}}$$
where $K$ is sampled uniformly at random over $\mathcal{K}$ and each $h_k$ is deterministic.
This suggests defining the MAC simply as $\operatorname{Tag}(k, m) = h_k(m)$.

> [!info]- Another way to view pairwise independence with conditional probability
> $$\Pr_K[h_K(m')=\tau'\mid h_K(m)=\tau] = \Pr_K[h_K(m')=\tau'] = \frac{1}{|\mathcal T|}$$

#### Theorem 2.3: Pairwise independence $\implies$ one-time MAC security
Define $\operatorname{Tag}(k, m) = h_k(m)$, where $\mathcal{H} = \{h_k : \mathcal{M} \rightarrow \mathcal{T}\}_{k\in\mathcal{K}}$ is pairwise independent:
$$\Pr_K\big[h_K(m)=\tau \land h_K(m')=\tau'\big] = \frac{1}{|\mathcal T|^2}$$
We want to prove the conditional forgery bound for every distinct $m, m' \in \mathcal{M}$ and every $\tau, \tau' \in \mathcal{T}$:
$$\Pr_K\big[h_K(m')=\tau' \mid h_K(m)=\tau\big] \le \frac{1}{|\mathcal T|}$$

**Proof.**
Apply the definition of conditional probability:
$$\Pr_K\big[h_K(m')=\tau' \mid h_K(m)=\tau\big] = \frac{\Pr_K\big[h_K(m')=\tau' \land h_K(m)=\tau\big]}{\Pr_K\big[h_K(m)=\tau\big]}$$
For the numerator, pairwise independence directly gives:
$$\Pr_K\big[h_K(m')=\tau' \land h_K(m)=\tau\big] = \frac{1}{|\mathcal T|^2}$$
For the denominator, fix $m$ and $\tau$ and marginalize (sum) over all possible outputs $\tau' \in \mathcal{T}$ of $h_K(m')$ on the distinct message $m' \neq m$:
$$\Pr_K\big[h_K(m)=\tau\big] = \sum_{\tau'\in\mathcal T} \Pr_K\big[h_K(m)=\tau \land h_K(m')=\tau'\big] = \sum_{\tau'\in\mathcal T} \frac{1}{|\mathcal T|^2} = |\mathcal T|\cdot\frac{1}{|\mathcal T|^2} = \frac{1}{|\mathcal T|}$$
Since $\frac{1}{|\mathcal{T}|} > 0$, the conditioning event has positive probability.
Substituting numerator and denominator yields:
$$\begin{aligned} \Pr_K\big[h_K(m')=\tau'\mid h_K(m)=\tau\big] &= \frac{\Pr_K\big[h_K(m')=\tau'\land h_K(m)=\tau\big]}{\Pr_K\big[h_K(m)=\tau\big]}\\[6pt] &= \frac{1/|\mathcal T|^2}{1/|\mathcal T|}\\[6pt] &= \frac{1}{|\mathcal T|} \end{aligned}$$
Therefore, a pairwise-independent hash family defines a one-time statistically secure MAC with the optimal bound:
$$\boxed{\varepsilon=\frac{1}{|\mathcal T|}}\qquad\square$$
Visually, in the joint distribution table over all pairs $(\tau,\tau') \in \mathcal T^2$, conditioning fixes a single row $\tau$ (whose sum equals the marginal $1/|\mathcal T|$) and selects one cell $1/|\mathcal T|^2$ inside it:
![[CR_UNICO_marginalization_grid.svg|640]]

### Affine hashing
We have not yet defined a concrete hash family.
An example is **affine hashing** over $\mathbb{Z}_p$, where $p$ is a public prime number:
$$\begin{aligned} \mathcal M &= \mathbb Z_p\\ \mathcal T &= \mathbb Z_p\\ \mathcal K &= \mathbb Z_p^2 \end{aligned}$$
The secret key belongs to $\mathbb{Z}_p^2$ because it is a pair:
$$k = (a, b)$$
and the hash function is defined as:
$$\boxed{h_{a,b}(m) = (am + b) \bmod p}$$
where $a$ and $b$ are sampled independently and uniformly from $\mathbb{Z}_p$.

> [!example]- Concrete intuition: key uncertainty after observing one tag ($p=5$)
> Knowing one message-tag pair $(m,\tau)$ gives $am + b \equiv \tau \pmod p$, i.e. $b \equiv \tau - am \pmod p$, so every choice of $a$ fixes a unique $b$.
> For $p=5$, $m=2$, and $\tau=3$, Eve knows $2a+b\equiv 3\pmod 5$:
>
> | Possible $a$ | Corresponding $b$ | Candidate key $(a,b)$ |
> | --- | --- | --- |
> | $0$ | $3$ | $(0,3)$ |
> | $1$ | $1$ | $(1,1)$ |
> | $2$ | $4$ | $(2,4)$ |
> | $3$ | $2$ | $(3,2)$ |
> | $4$ | $0$ | $(4,0)$ |
>
> Out of $p^2=25$ keys, one observed tag leaves $p=5$ equally likely candidates (matching our conditional-probability analysis of uncertainty about the key).

> [!info]- Key uncertainty vs. tag uncertainty after observing one tag ($25 \to 5$ vs. $5 \to 5$)
> Although observing $(m, \tau)$ rules out $20$ of the $25$ keys in $\mathbb{Z}_5^2$, the remaining $5$ candidate keys still map bijectively onto all $5$ possible tags in $\mathcal{T} = \mathbb{Z}_5$ for any fresh message $m' \neq m$.
> Therefore, Eve's probability of guessing the **key** rises from $1/25$ to $1/5$, while her probability of guessing the **new tag** remains unchanged at $1/5$:
>
> | Quantity ($p=5$) | Before observing $\tau$ | After observing $\tau$ |
> | --- | --- | --- |
> | Possible keys | $25$ | $5$ |
> | Possible tags for $m'$ | $5$ | $5$ |
> | Probability of guessing the key | $1/25$ | $1/5$ |
> | Probability of guessing the tag | $1/5$ | $1/5$ |
>
> ![[CR_UNICO_key_vs_tag_uncertainty.svg|640]]
>
> In terms of pairwise independence, observing $\tau = h_K(m)$ does not change the conditional distribution of $h_K(m')$:
> $$\underbrace{\Pr_K[h_K(m')=\tau'\mid h_K(m)=\tau]}_{\text{After observing }(m,\tau)} = \underbrace{\Pr_K[h_K(m')=\tau']}_{\text{Before observing }(m,\tau)} = \frac{1}{|\mathcal T|}$$

#### Lemma 2.1: Affine hashing is pairwise independent
We want to prove that the affine hash family is pairwise independent.
Assume:
$$h_{a,b}(m) = (am + b) \bmod p$$
where $p$ is prime and $(a,b)$ is sampled uniformly from $\mathbb{Z}_p^2$.
We must prove that for every pair of distinct messages $m \neq m'$ in $\mathbb{Z}_p$ and every pair of tags $\tau, \tau' \in \mathbb{Z}_p$:
$$\Pr_{a,b}\big[h_{a,b}(m)=\tau \land h_{a,b}(m')=\tau'\big] = \frac{1}{|\mathcal T|^2}$$

**Proof.**
We start by considering both equations simultaneously:
$$\begin{cases} am + b \equiv \tau \pmod p\\ am' + b \equiv \tau' \pmod p \end{cases}$$
To isolate $a$, subtract the second equation from the first:
$$(am + b) - (am' + b) \equiv \tau - \tau' \pmod p$$
Simplifying gives:
$$\boxed{a(m - m') \equiv \tau - \tau' \pmod p}$$
Since $m \neq m'$ in $\mathbb{Z}_p$, we have $m - m' \not\equiv 0 \pmod p$.
Because $p$ is prime, every nonzero element in $\mathbb{Z}_p$ has a unique multiplicative inverse modulo $p$, so we can solve uniquely for $a$:
$$\boxed{a \equiv (\tau - \tau')(m - m')^{-1} \pmod p}$$
Substituting $a$ into the first equation uniquely fixes $b$ as well:
$$\boxed{b \equiv \tau - am \pmod p}$$
Thus, for any fixed distinct messages $m, m'$ and tags $\tau, \tau'$, the system has **exactly one** solution $(a,b) \in \mathbb{Z}_p^2$.
Since the key space is $\mathcal{K} = \mathbb{Z}_p^2$, its size is:
$$|\mathcal K| = p^2$$
All keys are ***equally likely*** (uniformly distributed), so:
$$\begin{aligned} \Pr_{a,b}\big[h_{a,b}(m)=\tau \land h_{a,b}(m')=\tau'\big] &= \frac{\text{Number of satisfying keys}}{\text{Total number of keys}}\\[6pt] &= \frac{1}{p^2}\\[6pt] &= \frac{1}{|\mathcal T|^2} \end{aligned}$$
Therefore, the affine hash family is pairwise independent. $\square$

To conclude that the resulting MAC $\operatorname{Tag}((a,b), m) = h_{a,b}(m)$ is one-time statistically secure, we apply **Theorem 2.3**, giving the optimal bound:
$$\boxed{\varepsilon = \frac{1}{|\mathcal T|} = \frac{1}{p}}\qquad\blacksquare$$

#### Failure of two-time security of affine hashing
Suppose an adversary $\mathcal{A}$ observes two valid message-tag pairs $(m_1,\tau_1)$ and $(m_2,\tau_2)$ under the same key $(a,b)$, where $m_1 \neq m_2$.
Using the same reasoning as in the proof of Lemma 2.1, $\mathcal{A}$ subtracts the second equation from the first to eliminate $b$:
$$a(m_1 - m_2) \equiv \tau_1 - \tau_2 \pmod p$$
Since $p$ is prime and $m_1 - m_2 \not\equiv 0 \pmod p$, the multiplicative inverse of $m_1 - m_2$ modulo $p$ exists.
Therefore, $\mathcal{A}$ recovers $a$:
$$a \equiv (\tau_1 - \tau_2)(m_1 - m_2)^{-1} \pmod p$$
Substituting $a$ back into the first equation lets $\mathcal{A}$ recover $b$:
$$b \equiv \tau_1 - am_1 \pmod p$$
$\mathcal{A}$ now knows the entire secret key $(a,b)$, chooses any fresh message $m_3 \notin \{m_1, m_2\}$, and computes a valid forgery tag:
$$\tau_3 = (am_3 + b) \bmod p$$
Since the forged tag is always valid:
$$\boxed{\Pr[\mathcal A\text{ wins}] = 1}$$
Therefore, affine hashing is **not** two-time $\varepsilon$-statistically secure for any $\varepsilon < 1$. $\square$

![[CR_UNICO_affine_1_vs_2_tags.svg|640]]

### Two-time statistically secure MAC: quadratic hashing
To prevent Eve from recovering the secret key after observing two tags, we increase the number of secret key components from $2$ to $3$.
Moving from $2$ to $3$ coefficients changes the evaluation from a linear polynomial to a **quadratic polynomial**.

![[CR_UNICO_affine_vs_quadratic.svg|640]]

Let $p$ be a public prime number with $p \ge 3$, and define:
$$\begin{aligned} \mathcal M &= \mathbb Z_p\\ \mathcal T &= \mathbb Z_p\\ \mathcal K &= \mathbb Z_p^3 \end{aligned}$$
The secret key is a triple sampled uniformly from $\mathbb{Z}_p^3$:
$$k = (a, b, c)$$
and the quadratic hash / tagging function is:
$$\boxed{h_{a,b,c}(m) = (am^2 + bm + c) \bmod p}$$

![[CR_UNICO_two_time_mac_game.svg|640]]

#### Quadratic hashing is two-time $1/p$-statistically secure
We prove two-time $\frac{1}{p}$-statistical security of $\operatorname{Tag}((a,b,c), m) = h_{a,b,c}(m)$ in two steps:
- first showing **3-wise independence**,
- then bounding the conditional forgery probability after two queries.

**Step 1 — 3-wise independence.**
For any pairwise distinct $m_1, m_2, m_3 \in \mathbb{Z}_p$ and any $\tau_1, \tau_2, \tau_3 \in \mathbb{Z}_p$, the equations $h_{a,b,c}(m_i) \equiv \tau_i \pmod p$ form a linear system in $(a, b, c) \in \mathbb{Z}_p^3$:
$$\begin{pmatrix} m_1^2 & m_1 & 1 \\ m_2^2 & m_2 & 1 \\ m_3^2 & m_3 & 1 \end{pmatrix} \begin{pmatrix} a \\ b \\ c \end{pmatrix} \equiv \begin{pmatrix} \tau_1 \\ \tau_2 \\ \tau_3 \end{pmatrix} \pmod p$$
Its matrix is Vandermonde (with decreasing columns $m_i^2, m_i, 1$, swapping columns $1$ and $3$ of the standard $1, m_i, m_i^2$ form and flipping only the sign):
$$\det = (m_1 - m_2)(m_1 - m_3)(m_2 - m_3) \not\equiv 0 \pmod p$$
Because $m_1, m_2, m_3$ are distinct and $p$ is prime, $\det$ is invertible in $\mathbb{Z}_p$, so **exactly one** key $(a,b,c) \in \mathbb{Z}_p^3$ solves the system.
Since $|\mathcal{K}| = p^3$ and all keys are ***equally likely***:
$$\Pr_{a,b,c}\big[h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2 \land h_{a,b,c}(m_3)=\tau_3\big] = \frac{1}{p^3} = \frac{1}{|\mathcal T|^3}$$

**Step 2 — Conditional forgery bound.**
Let $m_1 \neq m_2$ be the queried messages with tags $\tau_1, \tau_2 \in \mathbb{Z}_p$, and let $m_3 \notin \{m_1, m_2\}$ (which exists since $p \ge 3$) have candidate tag $\tau_3 \in \mathbb{Z}_p$.
By definition of conditional probability:
$$\Pr_{a,b,c}\big[h_{a,b,c}(m_3)=\tau_3 \mid h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2\big] = \frac{\Pr_{a,b,c}\big[h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2 \land h_{a,b,c}(m_3)=\tau_3\big]}{\Pr_{a,b,c}\big[h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2\big]}$$
From Step 1, the numerator is $\frac{1}{p^3}$.
We find the denominator by marginalizing over all $|\mathcal{T}| = p$ tags $\tau_3$ at $m_3$:
$$\Pr_{a,b,c}\big[h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2\big] = \sum_{\tau_3\in\mathcal T} \Pr_{a,b,c}\big[h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2 \land h_{a,b,c}(m_3)=\tau_3\big] = p \cdot \frac{1}{p^3} = \frac{1}{p^2}$$
Since $\frac{1}{p^2} > 0$, substituting both back yields:
$$\Pr_{a,b,c}\big[h_{a,b,c}(m_3)=\tau_3 \mid h_{a,b,c}(m_1)=\tau_1 \land h_{a,b,c}(m_2)=\tau_2\big] = \frac{1/p^3}{1/p^2} = \frac{1}{p}$$
Thus quadratic hashing achieves two-time statistical security:
$$\boxed{\varepsilon = \frac{1}{p}}\qquad\blacksquare$$

### $t$-wise independence and $t$-time MACs
We can generalize the same idea from $t=1$ (affine) and $t=2$ (quadratic) to any integer $t \ge 1$.
Let $p$ be a prime number with $p > t$.
Define the key space as:
$$\mathcal K = \mathbb Z_p^{t+1}$$
and sample the secret key uniformly:
$$k = (a_0, a_1, \ldots, a_t)$$
The tagging algorithm evaluates a degree-$t$ polynomial modulo $p$:
$$\boxed{\operatorname{Tag}(k,m) = \left(\sum_{i=0}^{t} a_i m^i\right)\bmod p}$$
Because any $t+1$ distinct inputs and tags uniquely fix a polynomial of degree at most $t$ over $\mathbb{Z}_p$, this family is **$(t+1)$-wise independent** and achieves $t$-time $\frac{1}{p}$-statistical security.

#### Theorem 2.4: $t$-Time Statistical MAC Key-Length Bound
The ***downside*** is that key length grows linearly with $t$, so unconditional security cannot support an unbounded number of messages with one short fixed key.
For any $t$-time $2^{-\lambda}$-statistically secure MAC (with integer $\lambda \ge 1$) over a message space with at least $t+1$ distinct messages:
$$\boxed{\log_2|\mathcal K| \ge (t+1)\lambda}$$
Our degree-$t$ polynomial MAC matches this scaling, since $|\mathcal K| = p^{t+1}$ gives:
$$\log_2|\mathcal K| = (t+1)\log_2 p$$

## Randomness Extraction
So far, we have always assumed that secret keys are sampled uniformly at random, such as $K \gets U_n$ (the uniform distribution over $\{0,1\}^n$) in an $n$-bit One-Time Pad.
How does a computer actually obtain this randomness?
Because a computer is deterministic, it must harvest randomness from physical sources such as thermal noise.
The problem is that these physical sources are imperfect and may produce bits that are:
- **Biased:** some values are more likely than others.
- **Correlated:** the value of one bit may depend on another.
- **Partially predictable:** some information may be known to an adversary.

In practice, randomness generation follows a multi-stage pipeline:
1. **Extract (current focus):** convert an imperfect physical source $X$ into short, nearly uniform random bits using information-theoretic techniques.
2. **Expand (later lectures, via PRGs):** stretch that short seed deterministically into a long pseudorandom stream under computational assumptions.
3. **Refresh (omitted in this course):** periodically mix fresh physical entropy into the state so future outputs stay unpredictable.

![[CR_UNICO_randomness_pipeline.svg|640]]

> [!example]- Why a biased key breaks OTP perfect secrecy
> Consider the $1$-bit One-Time Pad $\operatorname{Enc}(k, m) = k \oplus m$ over $\mathcal{K} = \mathcal{M} = \mathcal{C} = \{0,1\}$, where $K$ is biased:
> $$\Pr[K=0] = 0.8, \qquad \Pr[K=1] = 0.2$$
> By Theorem 1.1(iii), perfect secrecy requires $\Pr_K[\operatorname{Enc}(K, m_0) = c] = \Pr_K[\operatorname{Enc}(K, m_1) = c]$ for all $m_0, m_1 \in \mathcal{M}$ and $c \in \mathcal{C}$.
> Choosing $m_0 = 0$, $m_1 = 1$, and $c = 0$ gives:
> $$\begin{aligned} \Pr_K[\operatorname{Enc}(K,0)=0] &= \Pr[K=0] = 0.8\\ \Pr_K[\operatorname{Enc}(K,1)=0] &= \Pr[K=1] = 0.2 \end{aligned}$$
> Since $0.8 \neq 0.2$, ciphertext $0$ leaks information about which plaintext was encrypted, so perfect secrecy fails. $\square$

### Von Neumann Extractor
The Von Neumann extractor transforms independent outputs from a biased source into uniformly random bits.
Suppose we have a biased coin $B \in \{0,1\}$ such that:
$$\Pr[B=0]=p, \qquad \Pr[B=1]=1-p$$
where the bias $p$ is unknown, with $0 < p < 1$.
We sample pairs of **independent, identically distributed** tosses $(B_1, B_2)$ from $B$:
- discard $(0,0)$ and $(1,1)$ (and draw a fresh pair until a bit is produced),
- output $Y = 1$ on $(0,1)$,
- output $Y = 0$ on $(1,0)$.

![[CR_UNICO_von_neumann_extractor.svg|640]]

#### Why the output is uniform
Because $B_1$ and $B_2$ are independent, the probability of a pair factors into the product of the individual toss probabilities:
$$\begin{aligned} \Pr[(B_1,B_2)=(0,1)] &= p(1-p)\\ \Pr[(B_1,B_2)=(1,0)] &= (1-p)p \end{aligned}$$
Let $E$ be the event that a pair is accepted:
$$E = \{B_1 \neq B_2\}$$
Since $(0,1)$ and $(1,0)$ are disjoint and $0 < p < 1$:
$$\Pr[E] = 2p(1-p) > 0$$
Using conditional probability, the accepted output bit $Y$ is uniform:
$$\Pr[Y=1 \mid E] = \frac{\Pr[(B_1,B_2)=(0,1)]}{\Pr[E]} = \frac{p(1-p)}{2p(1-p)} = \frac{1}{2}$$
Similarly:
$$\Pr[Y=0 \mid E] = \frac{\Pr[(B_1,B_2)=(1,0)]}{\Pr[E]} = \frac{(1-p)p}{2p(1-p)} = \frac{1}{2}$$

**Why independence is essential.**
Independence is what allows us to multiply the individual toss probabilities.
Without independence, we cannot generally guarantee that:
$$\Pr[B_1=0, B_2=1] = p(1-p)$$
or that $(0,1)$ and $(1,0)$ remain equally likely, so the Von Neumann extractor cannot handle correlated sources.

### Min-Entropy
Min-entropy measures how unpredictable a discrete source $X$ is in the worst case.
Let $X$ be a discrete random variable; its **min-entropy** is defined in general as:
$$\boxed{H_\infty(X) = -\log_2\left(\max_x \Pr[X=x]\right)}$$
Equivalently, in lower-bound form:
$$H_\infty(X) \ge k \iff \max_x \Pr[X=x] \le 2^{-k}$$
Intuitively, we track the single most probable outcome.
The probability $p_{\text{guess}}$ that an adversary guesses $X$ in one attempt (by choosing its most probable value) satisfies:
$$p_{\text{guess}} = \max_x \Pr[X=x]$$
Inverting $-\log_2$ gives this guessing probability directly in terms of min-entropy:
$$\boxed{\max_x \Pr[X=x] = p_{\text{guess}} = 2^{-H_\infty(X)}}$$

> [!important]- Concrete example ($128$-bit string): $H_\infty(X) = 32$ does not mean $32$ random bits and $96$ fixed bits
> Having min-entropy $H_\infty(X) = 32$ bits (guessing probability $p_{\text{guess}} = 2^{-32}$) on a $128$-bit string does **not** mean that $32$ individual bits are chosen uniformly while the remaining $96$ bits are deterministically fixed constants.
> The value $2^{-32}$ is the probability of guessing the **entire** $128$-bit string in one attempt, not the probability of guessing only $32$ bit positions.
> For example, if $R \gets \{0,1\}^{32}$ is repeated four times ($X = R \parallel R \parallel R \parallel R$), guessing all $128$ bits requires guessing only $R$ ($p_{\text{guess}} = 2^{-32}$), yet no single bit position is fixed to a constant.
> ![[CR_UNICO_min_entropy_spread.svg|580]]

#### Theorem 3.1: Impossibility of universal deterministic extractors
**General statement (arbitrary $n \ge 1$).**
Suppose an imperfect source $X \in \{0,1\}^n$ has min-entropy satisfying:
$$H_\infty(X) \ge n - 1$$

> [!hint]- Intuition: at least $n-1$ bits of worst-case unpredictability
> Even though $X$ is an $n$-bit string retaining at least $n-1$ bits of min-entropy, no fixed deterministic rule can guarantee one uniform output bit for every such source.

We want to prove that there does **not** exist a universal deterministic function:
$$\operatorname{Ext} : \{0,1\}^n \rightarrow \{0,1\}$$
that outputs **one perfectly uniform bit** for every source $X$ with $H_\infty(X) \ge n - 1$.

**General proof (arbitrary $n \ge 1$).**
Fix an arbitrary deterministic function $\operatorname{Ext} : \{0,1\}^n \to \{0,1\}$.
Let $A_0 = \operatorname{Ext}^{-1}(0)$ and $A_1 = \operatorname{Ext}^{-1}(1)$ be the preimages of $0$ and $1$.
Because $A_0$ and $A_1$ partition $\{0,1\}^n$:
$$|A_0| + |A_1| = 2^n$$
Applying the **pigeonhole principle** ensures that for some bit $b \in \{0,1\}$, the **larger** preimage $A_b$ contains at least half of all $n$-bit strings:
$$|A_b| \ge \frac{2^n}{2} = 2^{n-1}$$
This pigeonhole lower bound $|A_b| \ge 2^{n-1}$ is specifically why we can guarantee $H_\infty(X_{\text{bad}}) \ge n - 1$ when we construct our counterexample on $A_b$ below.

> [!question]- Why we cannot choose the smaller preimage instead
> The pigeonhole principle only guarantees $|A_b| \ge 2^{n-1}$ for the **larger** preimage $A_b$; whenever $|A_0| \neq |A_1|$, the smaller preimage has size $|A_{1-b}| < 2^{n-1}$, so a uniform source over it violates the hypothesis $H_\infty(X_{\text{bad}}) \ge n - 1$.
> For example, when $n = 3$ (where Theorem 3.1 requires $H_\infty(X_{\text{bad}}) \ge 3 - 1 = 2$), the smaller preimage $A_1$ has size $|A_1| = 3$.
> Making $X_{\text{bad}}$ uniform on $A_1$ gives probability $\frac{1}{3}$ on each string in $A_1$ and min-entropy:
> $$H_\infty(X_{\text{bad}}) = -\log_2\left(\frac{1}{3}\right) = \log_2 3 < 2$$
> so it fails Property 1 and is not a valid counterexample source.

> [!example] Concrete example ($n = 3$): preimage partition
> Any $\operatorname{Ext} : \{0,1\}^3 \to \{0,1\}$ splits the $8$ input strings into $A_0$ and $A_1$; here $b = 0$ gives the larger preimage ($|A_0| = 5 \ge 2^{3-1} = 4$), while $|A_1| = 3$:
> ![[CR_UNICO_ext_preimage_partition.svg|520]]

To show that $\operatorname{Ext}$ fails on at least one valid source, we construct a tailored source $X_{\text{bad}}$ satisfying two properties:
- **Property 1 (high input min-entropy):** $H_\infty(X_{\text{bad}}) \ge n - 1$,
- **Property 2 (completely predictable output):** $\operatorname{Ext}(X_{\text{bad}}) = b$ with probability $1$.

To force $\operatorname{Ext}$ to always output $b$, define $X_{\text{bad}}$ to be uniformly distributed over the larger preimage $A_b$:
$$\Pr[X_{\text{bad}}=x] = \begin{cases} \frac{1}{|A_b|} & x \in A_b \\[4pt] 0 & x \notin A_b \end{cases}$$

> [!example] Concrete example ($n = 3$): $X_{\text{bad}} \sim U(A_0)$
> Putting all probability mass uniformly on $A_0$ ($\frac{1}{5}$ on each string in $A_0$, $0$ on $A_1$) forces $\operatorname{Ext}(X_{\text{bad}}) = 0$ with probability $1$:
> ![[CR_UNICO_ext_xbad_distribution.svg|540]]

**1. Verify Property 1 (min-entropy bound, general $n$).**
Computing $H_\infty(X_{\text{bad}})$ using $|A_b| \ge 2^{n-1}$ gives:
$$\begin{aligned} H_\infty(X_{\text{bad}}) &= -\log_2\left(\max_x \Pr[X_{\text{bad}}=x]\right) \\ &= -\log_2\left(\frac{1}{|A_b|}\right) \\ &= \log_2|A_b| \\ &\ge \log_2(2^{n-1}) = n - 1 \end{aligned}$$
Thus $X_{\text{bad}}$ satisfies Property 1 ($H_\infty(X_{\text{bad}}) \ge n - 1$).

**2. Verify Property 2 (output probability contradiction, general $n$).**
By definition of $A_b = \operatorname{Ext}^{-1}(b)$:
$$\forall x \in A_b:\ \operatorname{Ext}(x) = b$$
Because $X_{\text{bad}}$ takes values exclusively in $A_b$:
$$\Pr[\operatorname{Ext}(X_{\text{bad}}) = b] = 1$$
However, extracting a perfectly uniform bit requires:
$$\Pr[\operatorname{Ext}(X_{\text{bad}}) = b] = \frac{1}{2}$$
Since $1 \neq \frac{1}{2}$, the candidate deterministic extractor fails on $X_{\text{bad}}$ even though $H_\infty(X_{\text{bad}}) \ge n - 1$. $\blacksquare$

### Seeded Extractors
After proving that no single fixed deterministic extractor exists (because once $\operatorname{Ext}$ is fixed, an adversary can tailor a counterexample source $X_{\text{bad}}$ to break it), we overcome this barrier by introducing an additional input: a uniformly random **seed** $S$ independent of the source $X$.
Instead of one fixed function, $S$ selects a function from a **family of extractors** $\{\operatorname{Ext}_s\}_{s \in \{0,1\}^d}$.

![[CR_UNICO_seeded_extractor_family.svg|640]]

Formally, a seeded extractor is a deterministic function:
$$\operatorname{Ext} : \{0,1\}^d \times \{0,1\}^n \rightarrow \{0,1\}^{\ell}$$
where the first input is the $d$-bit seed and the second input is the $n$-bit source.
We assume the seed is uniformly distributed over $\{0,1\}^d$ and independent of the imperfect source $X$:
$$S \sim U_d, \qquad S \perp X$$
and that the source has at least $k$ bits of min-entropy:
$$H_\infty(X) \ge k$$
We do not want to simply output $S$ itself; rather, $S$ acts as a short catalyst to distill more randomness from $X$ (ideally $\ell > d$), and we require the seed to be **public** (visible to the adversary).

Naturally, the parameters satisfy:
$$n \ge k > \ell \qquad (\text{and in particular } n > \ell)$$
Intuitively, if a source has min-entropy at least $k$, we can only extract fewer than $k$ bits to ensure that the output is close to uniformly distributed.

> [!warning]- Hidden seed vs. public seed
> Saying that the seed is **public** does not merely mean its distribution is known; it means the **actual sampled value** $s$ is revealed to the adversary.
> With a **hidden** seed, the adversary knows only the uniform distribution $U_d$ (guessing probability $2^{-d}$, e.g., $12.5\%$ for $d = 3$); with a **public** seed, the adversary sees the exact sampled string $s$ ($100\%$ known).
>
> ![[CR_UNICO_hidden_vs_public_seed.svg|640]]

Therefore, we require an extractor whose output $Y = \operatorname{Ext}(S, X)$ remains close to uniform **even when the seed $S$ is revealed**.

![[CR_UNICO_bad_vs_ideal_seed_output.svg|600]]

For example, in the ideal $3$-bit case, for every $y \in \{0,1\}^3$:
$$\Pr[Y = y \mid S = 101] = \Pr[Y = y] = \frac{1}{8}$$

#### Statistical Distance
In general, we cannot guarantee that a seeded extractor produces *perfectly* uniform randomness, so we instead require its output to be **statistically close** to uniform.
For example, consider comparing a uniform $2$-bit variable $Y$ against a biased variable $X$:

![[CR_UNICO_statistical_distance_bars.svg|600]]

To quantify how close two distributions are, we use **statistical distance**.
Let $X$ and $Y$ be two discrete random variables over the same finite domain $\mathcal{Z}$.
Their **statistical distance** is defined as:
$$\boxed{\operatorname{SD}(X; Y) = \frac{1}{2} \sum_{z \in \mathcal{Z}} \left|\Pr[X=z] - \Pr[Y=z]\right|}$$
The factor $\frac{1}{2}$ normalizes $\operatorname{SD}(X; Y)$ into $[0, 1]$: every probability excess where $\Pr[X=z] > \Pr[Y=z]$ is matched by an equal deficit where $\Pr[X=z] < \Pr[Y=z]$, so summing absolute differences counts the total shifted probability mass twice.

| Statistical distance | Meaning |
| --- | --- |
| $\operatorname{SD}(X; Y) = 0$ | Identical distributions |
| $\operatorname{SD}(X; Y) = 1$ | Completely disjoint supports |
| $\operatorname{SD}(X; Y) \le \varepsilon$ | The distributions are $\varepsilon$-close |

We use the shorthand notation $\approx_\varepsilon$ to write $\varepsilon$-closeness:
$$X \approx_\varepsilon Y \iff \operatorname{SD}(X; Y) \le \varepsilon$$

#### Statistical distance as distinguishing advantage
Equivalently, we can view $\operatorname{SD}(X; Y)$ as a distinguishing game in which an unbounded adversary $\mathcal{A}$ receives a single sample $z$ drawn from either $X$ (World 0) or $Y$ (World 1) and tries to guess which distribution was used.

![[CR_UNICO_sd_distinguisher_game.svg|580]]

The optimal distinguishing advantage over all computationally unbounded adversaries equals the statistical distance:
$$\boxed{\operatorname{SD}(X; Y) = \max_{\mathcal A} \left| \Pr[\mathcal A(X) = 1] - \Pr[\mathcal A(Y) = 1] \right|}$$
Thus, bounding $\operatorname{SD}(X; Y) \le \varepsilon$ means that no adversary—even an unbounded one—can distinguish $X$ from $Y$ with advantage greater than $\varepsilon$.

#### Strong Seeded Extractors
We want the **Real World** joint distribution $(S, \operatorname{Ext}(S, X))$ (using the public seed $S$ and the imperfect source $X$) to be statistically close to the **Ideal World** joint distribution $(S, U_\ell)$ (where $U_\ell$ is a fresh uniform $\ell$-bit string independent of $S$).
Formally, a deterministic function:
$$\operatorname{Ext} : \{0,1\}^d \times \{0,1\}^n \rightarrow \{0,1\}^{\ell}$$
is a **$(k, \varepsilon)$-strong seeded extractor** if, for every source $X$ over $\{0,1\}^n$ satisfying:
$$H_\infty(X) \ge k$$
and for a uniform seed $S \sim U_d$ independent of $X$, we have:
$$\operatorname{SD}\big((S, \operatorname{Ext}(S, X)); (S, U_\ell)\big) \le \varepsilon$$
Written compactly:
$$\boxed{(S, \operatorname{Ext}(S, X)) \approx_\varepsilon (S, U_\ell)}$$
where $U_\ell$ is uniformly distributed over $\{0,1\}^\ell$ and independent of $S$.

![[CR_UNICO_strong_extractor_worlds.svg|640]]

> [!info]- Weak vs. strong extractor requirement
> The key difference is whether the public seed $S$ is included in the joint distribution:
> - **Weak (output-only) requirement:**
> $$\operatorname{Ext}(S, X) \approx_\varepsilon U_\ell$$
> - **Strong requirement:**
> $$(S, \operatorname{Ext}(S, X)) \approx_\varepsilon (S, U_\ell)$$
> The strong requirement additionally guarantees that the output remains close to uniform *even given $S$* (ruling out trivial constructions like $\operatorname{Ext}(S, X) = S$).

> [!example]- Optimal distinguisher against the trivial extractor $\operatorname{Ext}(S, X) = S$
> For $d = \ell = 1$ and $\operatorname{Ext}(S, X) = S$, compare the Real World $(S, S)$ and the Ideal World $(S, U_1)$:
>
> | Outcome $(s, y)$ | Real: $(S, S)$ | Ideal: $(S, U_1)$ |
> | --- | --- | --- |
> | $(0, 0)$ | $1/2$ | $1/4$ |
> | $(0, 1)$ | $0$ | $1/4$ |
> | $(1, 0)$ | $0$ | $1/4$ |
> | $(1, 1)$ | $1/2$ | $1/4$ |
>
> Computing the statistical distance gives $\operatorname{SD}\big((S, S); (S, U_1)\big) = \frac{1}{2}\big(\frac{1}{4} + \frac{1}{4} + \frac{1}{4} + \frac{1}{4}\big) = \frac{1}{2}$.
> Defining $\mathcal{A}(s, y) = 1$ if $s = y$ and $0$ otherwise achieves this exact bound:
>
> ![[CR_UNICO_strong_ext_adversary_example.svg|600]]

### Leftover Hash Lemma (LHL)
To build a concrete strong seeded extractor, we reuse the same **pairwise-independent hash families** introduced for statistical MACs, replacing the secret MAC key $K$ with the public random seed $S$.

![[CR_UNICO_hash_mac_vs_extractor.svg|600]]

Let:
$$\mathcal H = \{h_s : \{0,1\}^n \rightarrow \{0,1\}^{\ell}\}_{s \in \{0,1\}^d}$$
be a pairwise-independent hash family.
The **Leftover Hash Lemma (LHL)** states that defining:
$$\operatorname{Ext}(s, x) = h_s(x)$$
yields a **$(k, \varepsilon)$-strong seeded extractor** whenever:
$$\boxed{k \ge \ell + 2\log_2\left(\frac{1}{\varepsilon}\right) - 2}$$
Equivalently, solving for the maximum extractable output length $\ell$:
$$\boxed{\ell \le k - 2\log_2\left(\frac{1}{\varepsilon}\right) + 2}$$

> [!info]- Understanding the parameters $k$, $\ell$, $\varepsilon$, and entropy loss
> Here $k$ is the source's input min-entropy, $\varepsilon$ is the target statistical error, and $\ell$ is the length of the extracted near-uniform output.
> Making $\varepsilon$ **smaller** (demanding stronger closeness to uniform) increases the **entropy loss** $2\log_2(1/\varepsilon) - 2$, which **decreases** the number of extractable bits $\ell$:
>
> ![[CR_UNICO_lhl_entropy_loss.svg|600]]
>
> In short, the entropy loss is the portion of $X$'s min-entropy spent to guarantee statistical closeness $\varepsilon$ rather than extracted into $\ell$.

#### Collision Probability
Directly bounding the statistical distance $\operatorname{SD}\big((S, h_S(X)); (S, U_\ell)\big)$ in the LHL proof is cumbersome because of the absolute values in the sum.
Instead, we introduce **collision probability** as an intermediate tool that is easier to compute and then converts into a bound on $\operatorname{SD}$.

Let $X$ be a discrete random variable over $\mathcal{X}$, and let $X'$ be an independent, identically distributed copy of $X$.
The **collision probability** of $X$ is defined as:
$$\boxed{\operatorname{Col}(X) = \Pr[X = X']}$$
Equivalently, summing over all $x \in \mathcal{X}$:
$$\boxed{\operatorname{Col}(X) = \sum_{x \in \mathcal X} \Pr[X = x]^2}$$
We can square each probability because $X$ and $X'$ are independent and identically distributed:
$$\begin{aligned} \Pr[X = x \land X' = x] &= \Pr[X = x]\Pr[X' = x]\\ &= \Pr[X = x]^2 \end{aligned}$$

![[CR_UNICO_collision_probability_coin.svg|640]]

##### Min-Entropy Bound on Collision Probability
For every discrete random variable $X$ over $\mathcal{X}$, if $H_\infty(X) \ge k$, then:
$$\boxed{\operatorname{Col}(X) \le 2^{-k}}$$
To prove this general property, we use the equivalent definition of min-entropy:
$$\forall x \in \mathcal{X}, \qquad \Pr[X = x] \le 2^{-k}$$
Expanding the collision probability and bounding the second factor by $2^{-k}$:
$$\begin{aligned} \operatorname{Col}(X) &= \sum_{x \in \mathcal{X}} \underbrace{\Pr[X = x]}_{\text{first factor}} \underbrace{\Pr[X = x]}_{\le\, 2^{-k}} \\ &\le \sum_{x \in \mathcal{X}} \Pr[X = x] \cdot 2^{-k} \\ &= 2^{-k} \sum_{x \in \mathcal{X}} \Pr[X = x] \\ &= 2^{-k} \cdot 1 = 2^{-k} \end{aligned}$$
Since $2^{-k}$ is a constant, we pull it out of the sum, and the remaining probabilities sum to $1$.
This gives an immediate upper bound on collision probability directly from the source's min-entropy, without having to compute individual outcome probabilities.

##### Auxiliary Collision-Probability Lemma
Recall that we want to bound the statistical distance $\operatorname{SD}$ without computing the exact probability of every possible extractor output.
Collision probability lets us bridge that gap.

Let $Y$ be a random variable over a finite domain $\mathcal{Y}$, and let $U_{\mathcal{Y}}$ be uniformly distributed over $\mathcal{Y}$.
If:
$$\boxed{\operatorname{Col}(Y) \le \frac{1 + 4\varepsilon^2}{|\mathcal{Y}|}}$$
then:
$$\boxed{\operatorname{SD}(Y; U_{\mathcal{Y}}) \le \varepsilon}$$

Notice that this is a **sufficient condition**, not a necessary one: if the inequality holds, then $\operatorname{SD}(Y; U_{\mathcal{Y}}) \le \varepsilon$ is guaranteed; if it fails, we cannot conclude anything from this lemma alone.

**Proof.**
Since $\operatorname{Col}(U_{\mathcal{Y}}) = \frac{1}{|\mathcal{Y}|}$, we can also read the hypothesis as:
$$\operatorname{Col}(Y) \le \operatorname{Col}(U_{\mathcal{Y}})(1 + 4\varepsilon^2)$$
Our goal is to rewrite $\operatorname{SD}(Y; U_{\mathcal{Y}})$ using the **Cauchy–Schwarz inequality** so that $\operatorname{Col}(Y)$ appears and we can plug in the hypothesis.

> [!info]- Cauchy–Schwarz inequality explained
> Given two real vectors $\mathbf{a} = (a_1, \dots, a_N)$ and $\mathbf{b} = (b_1, \dots, b_N)$, the Cauchy–Schwarz inequality states:
> $$\boxed{|\langle \mathbf{a}, \mathbf{b} \rangle| \le \|\mathbf{a}\| \cdot \|\mathbf{b}\|}$$
> Expanding the scalar (dot) product and Euclidean norms gives:
> $$\left|\sum_{i=1}^{N} a_i b_i\right| \le \sqrt{\sum_{i=1}^{N} a_i^2}\,\sqrt{\sum_{i=1}^{N} b_i^2}$$

Start from the definition of statistical distance to uniform:
$$\operatorname{SD}(Y; U_{\mathcal{Y}}) = \frac{1}{2} \sum_{y \in \mathcal{Y}} \left|\Pr[Y = y] - \frac{1}{|\mathcal{Y}|}\right|$$
Introduce the deviation variable:
$$q_y = \Pr[Y = y] - \frac{1}{|\mathcal{Y}|}$$
so that:
$$\operatorname{SD}(Y; U_{\mathcal{Y}}) = \frac{1}{2} \sum_{y \in \mathcal{Y}} |q_y|$$
Next, introduce the sign variable:
$$s_y = \begin{cases} +1 & \text{if } q_y \ge 0 \\ -1 & \text{if } q_y < 0 \end{cases}$$
For every $y \in \mathcal{Y}$, multiplying by $s_y$ reproduces the absolute value:
$$\boxed{q_y s_y = |q_y|}$$
This lets us rewrite $\operatorname{SD}(Y; U_{\mathcal{Y}})$ as a scalar product:
$$\begin{aligned} \operatorname{SD}(Y; U_{\mathcal{Y}}) &= \frac{1}{2} \sum_{y \in \mathcal{Y}} |q_y| \\ &= \frac{1}{2} \sum_{y \in \mathcal{Y}} q_y s_y \\ &= \frac{1}{2} \langle \mathbf{q}, \mathbf{s} \rangle \end{aligned}$$
Applying Cauchy–Schwarz ($\langle \mathbf{q}, \mathbf{s} \rangle \le \|\mathbf{q}\| \cdot \|\mathbf{s}\|$) yields:
$$\boxed{\operatorname{SD}(Y; U_{\mathcal{Y}}) \le \frac{1}{2} \sqrt{\sum_{y \in \mathcal{Y}} q_y^2}\,\sqrt{\sum_{y \in \mathcal{Y}} s_y^2}}$$

Let $p_y = \Pr[Y = y]$ and $N = |\mathcal{Y}|$.
For the second radical, every $s_y \in \{+1, -1\}$ satisfies $s_y^2 = 1$, so $\sum_{y \in \mathcal{Y}} s_y^2 = N$ and $\sqrt{\sum_{y \in \mathcal{Y}} s_y^2} = \sqrt{N}$.
For the first radical, expand $q_y^2 = \left(p_y - \frac{1}{N}\right)^2 = p_y^2 - \frac{2 p_y}{N} + \frac{1}{N^2}$ and sum over all $y \in \mathcal{Y}$:
$$\sum_{y \in \mathcal{Y}} q_y^2 = \underbrace{\sum_{y \in \mathcal{Y}} p_y^2}_{\operatorname{Col}(Y)} - \underbrace{\frac{2}{N} \sum_{y \in \mathcal{Y}} p_y}_{2/N} + \underbrace{\sum_{y \in \mathcal{Y}} \frac{1}{N^2}}_{1/N}$$
Combining the three terms gives:
$$\boxed{\sum_{y \in \mathcal{Y}} q_y^2 = \operatorname{Col}(Y) - \frac{1}{N}}$$
Substituting both sums back into our Cauchy–Schwarz bound:
$$\operatorname{SD}(Y; U_{\mathcal{Y}}) \le \frac{1}{2}\sqrt{N\left(\operatorname{Col}(Y) - \frac{1}{N}\right)}$$
Finally, plug in the hypothesis $\operatorname{Col}(Y) \le \frac{1 + 4\varepsilon^2}{N}$:
$$\begin{aligned} \operatorname{SD}(Y; U_{\mathcal{Y}}) &\le \frac{1}{2}\sqrt{N\left(\operatorname{Col}(Y) - \frac{1}{N}\right)} \\ &\le \frac{1}{2}\sqrt{N\left(\frac{1 + 4\varepsilon^2}{N} - \frac{1}{N}\right)} \\ &= \frac{1}{2}\sqrt{4\varepsilon^2} \\ &= \varepsilon \end{aligned}$$
Therefore:
$$\boxed{\operatorname{SD}(Y; U_{\mathcal{Y}}) \le \varepsilon} \quad \square$$

#### Proof of the Leftover Hash Lemma
To prove that $\operatorname{Ext}(s, x) = h_s(x)$ is a strong seeded extractor, we combine three ingredients: the **min-entropy bound on collision probability**, **pairwise independence** of $\mathcal{H}$, and the **Auxiliary Collision-Probability Lemma**.

![[CR_UNICO_lhl_proof_skeleton.svg|680]]

**Hypotheses.**
Let $\mathcal{H} = \{h_s : \{0,1\}^n \to \{0,1\}^\ell\}_{s \in \{0,1\}^d}$ be a pairwise-independent hash family.
We assume:
$$H_\infty(X) \ge k, \qquad S \sim U_d, \qquad S \perp X, \qquad k \ge \ell + 2\log_2\!\left(\frac{1}{\varepsilon}\right) - 2$$
We want to prove that $\operatorname{Ext}(s, x) = h_s(x)$ is a $(k, \varepsilon)$-strong seeded extractor, i.e.:
$$\operatorname{SD}\big((S, h_S(X)); (S, U_\ell)\big) \le \varepsilon$$

**Proof.**
**1. Define the joint distribution.**
Let:
$$Y = (S, h_S(X)) \in \mathcal{Y} = \{0,1\}^d \times \{0,1\}^\ell$$
Its domain has size:
$$\boxed{|\mathcal{Y}| = 2^{d+\ell}}$$
Note that the ideal joint distribution $(S, U_\ell)$ is simply the uniform distribution $U_{\mathcal{Y}}$ over $\mathcal{Y}$.
To compute $\operatorname{Col}(Y)$, introduce an independent, identically distributed copy:
$$Y' = (S', h_{S'}(X'))$$
Here $(S', X')$ has the same distribution as $(S, X)$ and is independent of $(S, X)$ (with $S, S' \sim U_d$ independent of $X, X'$).

**2. Factor out the seed collision.**
By definition of collision probability:
$$\begin{aligned} \operatorname{Col}(Y) &= \Pr[Y = Y'] \\ &= \Pr[S = S' \land h_S(X) = h_{S'}(X')] \\ &= \Pr[S = S'] \cdot \Pr[h_S(X) = h_{S'}(X') \mid S = S'] \end{aligned}$$
For the first factor, since $S$ and $S'$ are independent and uniform over $\{0,1\}^d$:
$$\Pr[S = S'] = \sum_{s \in \{0,1\}^d} \Pr[S = s]\Pr[S' = s] = 2^d \cdot 2^{-2d} = 2^{-d}$$
Conditioned on $S = S'$, both hashes use the same seed $S$ (independent of $X, X'$), so:
$$\boxed{\operatorname{Col}(Y) = 2^{-d} \Pr[h_S(X) = h_S(X')]}$$

**3. Split the hash collision into two disjoint cases.**

![[CR_UNICO_lhl_collision_cases.svg|640]]

By the law of total probability over the disjoint events $X = X'$ and $X \neq X'$:
$$\begin{aligned} \Pr[h_S(X) = h_S(X')] &= \Pr[h_S(X) = h_S(X') \land X = X'] \\ &\quad + \Pr[h_S(X) = h_S(X') \land X \neq X'] \end{aligned}$$

- **Case 1 ($X = X'$ — identical inputs):**
  Whenever $X = X'$, the deterministic function $h_S$ always produces the same output, so $\Pr[h_S(X) = h_S(X') \mid X = X'] = 1$.
  Using the min-entropy bound $\operatorname{Col}(X) \le 2^{-k}$ from $H_\infty(X) \ge k$:
  $$\Pr[h_S(X) = h_S(X') \land X = X'] = \Pr[X = X'] \cdot 1 = \operatorname{Col}(X) \le 2^{-k}$$

- **Case 2 ($X \neq X'$ — distinct inputs):**
  When $x \neq x'$, the outputs match only if the hash function $h_S$ produces a true collision:

  ![[CR_UNICO_lhl_distinct_collision.svg|580]]

  By pairwise independence of $\mathcal{H}$, for any fixed $x \neq x'$ and any $a, b \in \{0,1\}^\ell$:
  $$\Pr_S[h_S(x) = a \land h_S(x') = b] = \frac{1}{2^{2\ell}}$$
  Setting $a = b = z$ and summing over all $2^\ell$ possible output values $z \in \{0,1\}^\ell$:
  $$\Pr_S[h_S(x) = h_S(x')] = \sum_{z \in \{0,1\}^\ell} \Pr_S[h_S(x) = z \land h_S(x') = z] = \sum_{z \in \{0,1\}^\ell} \frac{1}{2^{2\ell}} = 2^\ell \cdot 2^{-2\ell} = 2^{-\ell}$$
  Since $S \perp (X, X')$, this holds for every pair $x \neq x'$, and multiplying by $\Pr[X \neq X'] \le 1$ turns the equality into an upper bound for the joint event:
  $$\Pr[h_S(X) = h_S(X') \land X \neq X'] = \underbrace{\Pr[X \neq X']}_{\le\, 1} \cdot \underbrace{\Pr[h_S(X) = h_S(X') \mid X \neq X']}_{=\, 2^{-\ell}} \le 2^{-\ell}$$

**4. Combine the two cases and factorize.**
Adding Cases 1 and 2 into $\operatorname{Col}(Y) = 2^{-d}\Pr[h_S(X) = h_S(X')]$ gives:
$$\boxed{\operatorname{Col}(Y) \le 2^{-d}(2^{-k} + 2^{-\ell})}$$
To match the Auxiliary Lemma's requirement $\operatorname{Col}(Y) \le \frac{1 + 4\varepsilon^2}{|\mathcal{Y}|}$, factor out $2^{-\ell}$:
$$\begin{aligned} 2^{-k} + 2^{-\ell} &= 2^{-\ell}\left(\frac{2^{-k}}{2^{-\ell}} + 1\right) \\ &= 2^{-\ell}(2^{\ell - k} + 1) \end{aligned}$$
Therefore:
$$\boxed{\operatorname{Col}(Y) \le \frac{1 + \textcolor{#4338ca}{2^{\ell - k}}}{2^{d+\ell}}}$$
Comparing with $\frac{1 + \textcolor{#2a9d8f}{4\varepsilon^2}}{2^{d+\ell}}$, it suffices to show:
$$\boxed{\textcolor{#4338ca}{2^{\ell - k}} \le \textcolor{#2a9d8f}{4\varepsilon^2}}$$

**5. Exploit the LHL hypothesis.**
From the hypothesis $k \ge \ell + 2\log_2(1/\varepsilon) - 2$, isolate $\ell - k$:
$$\begin{aligned} \ell - k &\le 2 - 2\log_2\!\left(\frac{1}{\varepsilon}\right) \\ &= 2 + 2\log_2(\varepsilon) \\ &= \log_2(4\varepsilon^2) \end{aligned}$$
Exponentiating both sides in base $2$:
$$\begin{aligned} 2^{\ell - k} &\le 2^{\log_2(4\varepsilon^2)} \\ &= 4\varepsilon^2 \end{aligned}$$
Therefore:
$$\boxed{2^{\ell - k} \le 4\varepsilon^2}$$

**6. Apply the Auxiliary Collision-Probability Lemma.**
Substituting $2^{\ell - k} \le 4\varepsilon^2$ back into our bound on $\operatorname{Col}(Y)$:
$$\begin{aligned} \operatorname{Col}(Y) &\le \frac{1 + 2^{\ell - k}}{2^{d+\ell}} \\ &\le \frac{1 + 4\varepsilon^2}{2^{d+\ell}} \\ &= \frac{1 + 4\varepsilon^2}{|\mathcal{Y}|} \end{aligned}$$
By the Auxiliary Collision-Probability Lemma applied to $Y = (S, h_S(X))$ and $U_{\mathcal{Y}} = (S, U_\ell)$:
$$\boxed{\operatorname{SD}\big((S, h_S(X)); (S, U_\ell)\big) \le \varepsilon} \quad \square$$

## Computational Foundations
So far, we have studied several cryptographic constructions—such as the One-Time Pad, statistical MACs, and randomness extractors—that impose no limits on the adversary's memory, running time, or computational power.
To overcome information-theoretic barriers such as Shannon's key-length bound for perfect secrecy, we move to a computationally bounded model.
Instead of requiring security against every possible adversary, we require security only against every **computationally efficient** adversary.

![[CR_UNICO_info_vs_comp_security.svg|640]]

The goal is to establish that no efficient adversary can break the relevant security property with a significant probability or advantage.

### Security parameter
We introduce a **security parameter** $\lambda \in \mathbb{N}$ that governs the security level of the scheme (for example, as a variable key length).
It allows us to study how the computational cost of both legitimate operations and attacks scales as we increase $\lambda$.
In complexity analysis, we distinguish between **polynomial** growth (such as $\lambda^2$) and **exponential** growth (such as $2^\lambda$):

![[CR_UNICO_poly_vs_exp_growth.svg|600]]

An algorithm runs in **polynomial time** if there exists a constant $c > 0$ such that its running time $T(\lambda)$ is bounded by:
$$T(\lambda) = O(\lambda^c)$$

> [!attention]
> Whenever we refer to **efficient computation**, we mean **polynomial time** in the security parameter $\lambda$.

#### Probabilistic Polynomial Time (PPT)
A **PPT** adversary stands for **Probabilistic Polynomial-Time** adversary.
This means that the adversary $\mathcal{A}$:
- can generate and use random bits during its execution,
- has a running time bounded by a polynomial in the security parameter $\lambda$.

Formally, for a PPT adversary $\mathcal{A}$, there exists a polynomial $p$ such that its running time satisfies:
$$T_{\mathcal{A}}(\lambda) \le p(\lambda)$$

### $P$ vs. $NP$
Recall the two fundamental complexity classes of decision problems:
- **$P$:** the set of decision problems that can be solved in deterministic polynomial time.
- **$NP$:** the set of decision problems whose positive solutions (certificates/witnesses) can be verified in deterministic polynomial time.

![[CR_UNICO_p_vs_np.svg|600]]

We do not know whether $P = NP$; however, even $P \neq NP$ is **not sufficient** to establish the existence of secure cryptographic constructions based on one-way functions.
The condition $P \neq NP$ guarantees only **worst-case hardness**—meaning that no polynomial-time algorithm solves *every* instance, so at least some hard instances exist (even though their certificates can be verified in polynomial time).
Cryptography, by contrast, requires **average-case hardness** on randomly sampled instances.
To see why, imagine a problem with many possible instances in which only $1\%$ are hard to solve (so $99\%$ are easy).
An adversary intercepting a randomly generated key or ciphertext would have a **$99\%$ chance** of hitting an easy instance and breaking it immediately.

![[CR_UNICO_worst_vs_avg_case.svg|600]]

### Negligible functions
We need a formal way to bound the probability that a PPT adversary succeeds in inverting a one-way function or breaking a scheme.
A constant error bound is not enough, because repeating an attack over polynomially many independent attempts amplifies a non-negligible success probability.
Therefore, we define a **negligible function** to bound the adversary's success probability so that it remains tiny even after polynomially many independent attempts.

A non-negative function:
$$\varepsilon : \mathbb{N} \rightarrow \mathbb{R}_{\ge 0}$$
is **negligible** ($\varepsilon \in \operatorname{negl}$) if it decreases faster than the inverse of every positive polynomial:
$$\boxed{\forall c > 0,\ \exists \lambda_0 \in \mathbb{N} \text{ such that } \forall \lambda \ge \lambda_0, \quad \varepsilon(\lambda) < \frac{1}{\lambda^c}}$$

#### Closure properties of negligible functions
1. **Closure under addition:** if $\varepsilon_1$ and $\varepsilon_2$ are negligible functions, then their sum $\varepsilon(\lambda) = \varepsilon_1(\lambda) + \varepsilon_2(\lambda)$ is also negligible:
$$\boxed{\varepsilon_1(\lambda) + \varepsilon_2(\lambda) \in \operatorname{negl}}$$

> [!idea]- Proof of closure under addition
> Let $c > 0$ be arbitrary.
> Applying the definition of a negligible function with exponent $c + 1$, there exist $\lambda_1, \lambda_2 \in \mathbb{N}$ such that:
> $$\forall \lambda \ge \lambda_1, \quad \varepsilon_1(\lambda) < \frac{1}{\lambda^{c+1}}$$
> $$\forall \lambda \ge \lambda_2, \quad \varepsilon_2(\lambda) < \frac{1}{\lambda^{c+1}}$$
> Set $\lambda_0 = \max(\lambda_1, \lambda_2, 2)$.
> Then, for every $\lambda \ge \lambda_0$ (using $\lambda \ge 2 \implies \frac{2}{\lambda} \le 1$):
> $$\varepsilon_1(\lambda) + \varepsilon_2(\lambda) < \frac{1}{\lambda^{c+1}} + \frac{1}{\lambda^{c+1}} = \frac{2}{\lambda^{c+1}} \le \frac{1}{\lambda^c}$$
> Since $c > 0$ was arbitrary, $\varepsilon_1 + \varepsilon_2$ is negligible. $\square$

2. **Closure under polynomial scaling:** if $\varepsilon(\lambda)$ is negligible and $p(\lambda)$ is a positive polynomial, then:
$$\boxed{p(\lambda) \cdot \varepsilon(\lambda) \in \operatorname{negl}}$$

> [!info]- Proof of closure under polynomial scaling
> Let $c > 0$ be arbitrary.
> Since $p$ is a positive polynomial, there exist a constant $d > 0$ and $\lambda_1 \in \mathbb{N}$ such that:
> $$\forall \lambda \ge \lambda_1, \quad p(\lambda) \le \lambda^d$$
> Since $\varepsilon$ is negligible, applying the definition with exponent $c + d$ gives $\lambda_2 \in \mathbb{N}$ such that:
> $$\forall \lambda \ge \lambda_2, \quad \varepsilon(\lambda) < \frac{1}{\lambda^{c+d}}$$
> Choose $\lambda_0 = \max(\lambda_1, \lambda_2, 1)$.
> Then, for every $\lambda \ge \lambda_0$:
> $$p(\lambda)\varepsilon(\lambda) \le \lambda^d \varepsilon(\lambda) < \lambda^d \cdot \frac{1}{\lambda^{c+d}} = \frac{1}{\lambda^c}$$
> Since $c > 0$ was arbitrary:
> $$\boxed{p(\lambda)\varepsilon(\lambda) \in \operatorname{negl}} \quad \square$$

### One-Way Functions (OWFs)
Until now, we have studied schemes that no adversary can break even with unlimited computational power.
In the computational model, breaking a scheme becomes theoretically possible, yet computationally infeasible for any efficient adversary.

A family of deterministic functions:
$$f = \{f_\lambda : \mathcal{X}_\lambda \rightarrow \mathcal{Y}_\lambda\}_{\lambda \in \mathbb{N}}$$
with efficiently samplable input domains $\mathcal{X}_\lambda$ is a **one-way function (OWF)** if it satisfies two properties:
- **Efficient computability:** there exists a deterministic polynomial-time algorithm that computes $f_\lambda(x)$ for every $\lambda \in \mathbb{N}$ and every $x \in \mathcal{X}_\lambda$.
- **Hardness of inversion:** no PPT adversary $\mathcal{A}$ can invert $f_\lambda$ with non-negligible probability, meaning that for every PPT adversary $\mathcal{A}$:
$$\boxed{\Pr\left[\operatorname{Game}^{\mathrm{OWF}}_{\mathcal{A}, f}(\lambda) = 1\right] \le \operatorname{negl}(\lambda)}$$
Requiring the winning probability to be $\le \operatorname{negl}(\lambda)$ means that for every constant $c > 0$ and all sufficiently large $\lambda$, the adversary's inversion probability falls below $\frac{1}{\lambda^c}$ (smaller than the inverse of any polynomial in $\lambda$).

![[CR_UNICO_one_way_function.svg|640]]

#### Security game for One-Way Functions
We formalize the "hard to invert on average" property via the inversion security game $\operatorname{Game}^{\mathrm{OWF}}_{\mathcal{A}, f}(\lambda)$ between a Challenger $\mathcal{C}$ and a PPT adversary $\mathcal{A}$:

![[CR_UNICO_owf_game.svg|600]]

1. The challenger samples $x \gets \mathcal{X}_\lambda$ uniformly, computes $y = f_\lambda(x)$, and sends the unary security parameter $1^\lambda$ together with $y$ to $\mathcal{A}$.
2. The PPT adversary $\mathcal{A}$ computes and returns a candidate preimage $x'$.
3. $\mathcal{A}$ wins if and only if $x'$ is a valid domain element that maps to $y = f_\lambda(x)$ (it need not equal the original $x$):
$$\boxed{\operatorname{WIN} \iff x' \in \mathcal{X}_\lambda \land f_\lambda(x') = f_\lambda(x)}$$

We must assume the existence of one-way functions as a computational hypothesis, because their existence implies $P \neq NP$:
$$\boxed{\text{OWFs exist} \implies P \neq NP}$$
whereas the converse implication ($P \neq NP \implies \text{OWFs exist}$) has not been proven.

![[CR_UNICO_owf_worst_vs_avg.svg|640]]

This reflects Impagliazzo's key observation: worst-case hardness is not sufficient for cryptography, so we need **average-case hardness**:
- **Worst-case hardness ($P \neq NP$):** guarantees only that *at least one* hard instance exists for every efficient algorithm, even if $99\%$ of inputs are trivial to solve.
- **Average-case hardness (OWFs):** measures the adversary's success probability over a uniformly random input $x \gets \mathcal{X}_\lambda$; requiring this probability to be $\le \operatorname{negl}(\lambda)$ forces $f_\lambda$ to be hard across almost the entire domain, leaving at most a negligible fraction of easy instances.

## Computational Indistinguishability
We now revisit the distinguishing problem in which a distinguisher receives a single sample drawn either from distribution $X_\lambda$ or from distribution $Y_\lambda$.
Unlike statistical distance (where the distinguisher had unlimited computational power), here the distinguisher $\mathcal{D}$ is a **PPT (Probabilistic Polynomial-Time) distinguisher**.
The distinguisher knows both distributions, but does not know which one generated the given sample $z$.

![[CR_UNICO_comp_indist_setup.svg|600]]

### Distinguishing game and formal definition
We model computational indistinguishability through a distinguishing game between a Challenger $\mathcal{C}$ and a PPT distinguisher $\mathcal{D}$:

![[CR_UNICO_comp_indist_game.svg|600]]

We require that any PPT distinguisher's improvement over random guessing ($1/2$) is negligible:
$$\left|\Pr[b' = b] - \frac{1}{2}\right| \le \operatorname{negl}(\lambda)$$
Equivalently, we can state the definition directly in terms of the probability of outputting $1$ in each world (the two bounds differ only by a constant factor of $1/2$).

Let $X = \{X_\lambda\}_{\lambda \in \mathbb{N}}$ and $Y = \{Y_\lambda\}_{\lambda \in \mathbb{N}}$ be two **probability ensembles** (families of probability distributions indexed by $\lambda \in \mathbb{N}$).
They are **computationally indistinguishable**, denoted by:
$$X \approx_c Y$$
if, for every PPT distinguisher $\mathcal{D}$, there exists a negligible function $\varepsilon(\lambda) = \operatorname{negl}(\lambda)$ such that:
$$\boxed{\left|\Pr[\mathcal{D}(1^\lambda, X_\lambda) = 1] - \Pr[\mathcal{D}(1^\lambda, Y_\lambda) = 1]\right| \le \varepsilon(\lambda)}$$
The quantity inside the absolute value is called the **distinguishing advantage** of $\mathcal{D}$.

### Statistical vs. computational indistinguishability
Statistical indistinguishability implies computational indistinguishability:
$$\boxed{X \approx_s Y \implies X \approx_c Y}$$
This holds because $X \approx_s Y$ bounds *every* distinguisher, including computationally unbounded ones, whereas $X \approx_c Y$ restricts attention to polynomial-time (PPT) distinguishers.
The converse does **not** hold in general ($X \approx_c Y \nRightarrow X \approx_s Y$).

> [!example]- Distinguishing $X_\lambda = U_\lambda$ from $Y_\lambda = 0 \parallel U_{\lambda-1}$ with a PPT distinguisher
> To show that two ensembles $X$ and $Y$ are **not** computationally indistinguishable ($X \not\approx_c Y$), it suffices to construct a single PPT distinguisher $\mathcal{D}$ with non-negligible advantage.
> Consider $X_\lambda = U_\lambda$ (uniform $\lambda$-bit strings) versus $Y_\lambda = 0 \parallel U_{\lambda-1}$ (strings whose first bit is fixed to $0$ and whose remaining $\lambda - 1$ bits are uniform).
> Formally, given $z \in \{0,1\}^\lambda$, define the $O(1)$-time PPT distinguisher:
> $$\mathcal{D}(1^\lambda, z) = \begin{cases} 0 & \text{if } z_1 = 0 \\ 1 & \text{if } z_1 = 1 \end{cases}$$
>
> ![[CR_UNICO_comp_indist_first_bit.svg|620]]
>
> Since $\mathcal{D}$ outputs $1$ with probability $\frac{1}{2}$ on $X_\lambda$ and $0$ on $Y_\lambda$, its advantage is $\left|\frac{1}{2} - 0\right| = \frac{1}{2}$, which is a non-negligible constant; therefore $X \not\approx_c Y$.

### Closure properties of computational indistinguishability
Computational indistinguishability satisfies two fundamental closure properties:
1. **Transitivity:** for any three probability ensembles $X, Y, Z$:
$$\boxed{X \approx_c Y \land Y \approx_c Z \implies X \approx_c Z}$$

> [!info] Proof of transitivity
> Fix an arbitrary PPT distinguisher $\mathcal{D}$, and define its probabilities of outputting $1$ on the three ensembles:
> $$p_X = \Pr[\mathcal{D}(1^\lambda, X_\lambda) = 1], \qquad p_Y = \Pr[\mathcal{D}(1^\lambda, Y_\lambda) = 1], \qquad p_Z = \Pr[\mathcal{D}(1^\lambda, Z_\lambda) = 1]$$
> We want to prove that:
> $$|p_X - p_Z| \le \operatorname{negl}(\lambda)$$
> Adding and subtracting $p_Y$ and applying the triangle inequality together with our assumptions $X \approx_c Y$ and $Y \approx_c Z$:
> $$|p_X - p_Z| = |(p_X - p_Y) + (p_Y - p_Z)| \le \underbrace{|p_X - p_Y|}_{\le\, \varepsilon_1(\lambda)} + \underbrace{|p_Y - p_Z|}_{\le\, \varepsilon_2(\lambda)}$$
> where $\varepsilon_1$ and $\varepsilon_2$ are negligible functions.
> Because the sum of two negligible functions is negligible, $|p_X - p_Z| \le \operatorname{negl}(\lambda)$, and therefore:
> $$\boxed{X \approx_c Z} \qquad \square$$

2. **Closure under efficient transformations:** if $X \approx_c Y$ and $g$ is PPT-computable, then:
$$\boxed{g(X) \approx_c g(Y)}$$

> [!info] Proof of closure under efficient transformations
> Assume for contradiction that there exists a PPT distinguisher $\mathcal{A}$ that distinguishes $g(X)$ from $g(Y)$ with non-negligible advantage $\varepsilon(\lambda)$.
> We construct a PPT distinguisher (reduction) $\mathcal{B}$ that attacks the original ensembles $X$ and $Y$: given $(1^\lambda, z)$ from the challenger, $\mathcal{B}$ computes $g(z)$, runs $\mathcal{A}(1^\lambda, g(z))$ as a black box, and outputs whatever $\mathcal{A}$ outputs.
> Because both $g$ and $\mathcal{A}$ run in polynomial time, $\mathcal{B}$ is also a PPT distinguisher.
>
> ![[CR_UNICO_comp_indist_reduction.svg|580]]
>
> By construction, $\mathcal{B}$ on $X_\lambda$ induces the exact same output distribution as $\mathcal{A}$ on $g(X_\lambda)$, and likewise for $Y_\lambda$:
> $$\Pr[\mathcal{B}(1^\lambda, X_\lambda) = 1] = \Pr[\mathcal{A}(1^\lambda, g(X_\lambda)) = 1]$$
> $$\Pr[\mathcal{B}(1^\lambda, Y_\lambda) = 1] = \Pr[\mathcal{A}(1^\lambda, g(Y_\lambda)) = 1]$$
> Computing $\mathcal{B}$'s distinguishing advantage gives:
> $$\begin{aligned} \operatorname{Adv}_{\mathcal{B}}(\lambda) &= \big|\Pr[\mathcal{B}(1^\lambda, X_\lambda) = 1] - \Pr[\mathcal{B}(1^\lambda, Y_\lambda) = 1]\big| \\ &= \big|\Pr[\mathcal{A}(1^\lambda, g(X_\lambda)) = 1] - \Pr[\mathcal{A}(1^\lambda, g(Y_\lambda)) = 1]\big| \\ &= \operatorname{Adv}_{\mathcal{A}}(\lambda) \end{aligned}$$
> Since $\mathcal{A}$ has non-negligible distinguishing advantage, $\mathcal{B}$ achieves the same non-negligible advantage against $X$ and $Y$, contradicting the assumption $X \approx_c Y$.
> Therefore:
> $$\boxed{g(X) \approx_c g(Y)} \qquad \square$$

## Pseudorandom Generators (PRGs)

### What is a PRG and why we need it
In practice, we often need a very large number of random bits, yet we only have access to a small source of true randomness.
To bridge this gap, we use a **pseudorandom generator (PRG)**: a deterministic polynomial-time algorithm $G$ that stretches a short, uniformly random seed into a longer output string.
Because $G$ is deterministic, running it on the same seed always produces the exact same output; however, $G$ does **not** need to be injective (two distinct seeds may map to the same output string).

![[CR_UNICO_prg_expansion.svg|600]]

We want the stretched output to look truly random to any efficient observer.
In a distinguishing game where a challenger sends a challenge string $z$ drawn either from World 0 ($G$ applied to a uniform seed) or from World 1 (direct uniform sampling of the same output length), no PPT adversary $\mathcal{A}$ should be able to distinguish the two worlds with non-negligible advantage.

![[CR_UNICO_prg_game.svg|620]]

### Formal definition of a PRG
Let $\lambda \in \mathbb{N}$ be the security parameter and let $\ell(\lambda) > 0$ be an efficiently computable stretch function.
A deterministic polynomial-time function:
$$G : \{0,1\}^{\lambda} \longrightarrow \{0,1\}^{\lambda+\ell(\lambda)}$$
is a **secure pseudorandom generator (PRG)** if it satisfies two properties:
1. **Expansion:** the output is strictly longer than the input for every seed $s \in \{0,1\}^\lambda$:
$$|G(s)| = \lambda + \ell(\lambda) > \lambda$$
2. **Pseudorandomness:** the generator's output on a uniform seed is computationally indistinguishable from a truly uniform string of length $\lambda + \ell(\lambda)$:
$$G(U_\lambda) \approx_c U_{\lambda+\ell(\lambda)}$$
Explicitly, for every PPT adversary $\mathcal{A}$, its distinguishing advantage must be negligible:
$$\boxed{\operatorname{Adv}^{G}_{\mathcal A}(\lambda) = \Big|\Pr[\mathcal A(G(U_\lambda)) = 1] - \Pr[\mathcal A(U_{\lambda+\ell(\lambda)}) = 1]\Big| \le \operatorname{negl}(\lambda)}$$

> [!example]- How to show that an advantage of $1/2$ is not negligible
> Suppose we compute an adversary's advantage $\varepsilon(\lambda) = \frac{1}{2}$ (or $\varepsilon(\lambda) \ge \frac{1}{2}$) and want to prove it is not negligible.
> Recall that a negligible function must satisfy $\varepsilon(\lambda) < \frac{1}{\lambda^c}$ for every $c > 0$ and all sufficiently large $\lambda$.
> Choosing $c = 1$, for every $\lambda \ge 2$ we have $\frac{1}{2} \ge \frac{1}{\lambda}$ (and strictly $\frac{1}{2} > \frac{1}{\lambda}$ for all $\lambda > 2$), so no threshold $\lambda_0$ can make the inequality hold; hence $\frac{1}{2}$ is **not** negligible.
> Note that to break a PRG, this alone is not enough: we must also check that the adversary $\mathcal{A}$ runs in **polynomial time (PPT)**.

### Why PRGs fail against computationally unbounded adversaries
Consider any deterministic generator:
$$G : \{0,1\}^{\lambda} \longrightarrow \{0,1\}^{\lambda+\ell(\lambda)}$$
with stretch $\ell = \ell(\lambda) \ge 1$.
Because the seed space $\{0,1\}^\lambda$ contains only $2^\lambda$ strings while the output space $\{0,1\}^{\lambda+\ell}$ contains $2^{\lambda+\ell} \ge 2 \cdot 2^\lambda$ strings, $G$ cannot cover every possible output.
Its image $\operatorname{Im}(G) = \{G(s) \mid s \in \{0,1\}^\lambda\}$ has cardinality at most $2^\lambda$ (and strictly less if $G$ is not injective), leaving at least half of all strings in $\{0,1\}^{\lambda+\ell}$ completely unreachable.
By contrast, a truly uniform string $z \gets U_{\lambda+\ell}$ can land on any string in $\{0,1\}^{\lambda+\ell}$ with equal probability, including those outside $\operatorname{Im}(G)$.

![[CR_UNICO_prg_image_coverage.svg|600]]

We exploit this coverage gap by constructing a computationally unbounded adversary $\mathcal{A}$: given a challenge $z \in \{0,1\}^{\lambda+\ell}$, $\mathcal{A}$ tries every seed $s \in \{0,1\}^\lambda$, computes $G(s)$, and checks whether any output matches $z$:
$$\mathcal A(z) = \begin{cases} 1 & \text{if } \exists s \in \{0,1\}^\lambda : G(s) = z \\ 0 & \text{otherwise} \end{cases}$$
Equivalently, $\mathcal{A}(z) = 1 \iff z \in \operatorname{Im}(G)$.

![[CR_UNICO_prg_unbounded_adversary.svg|600]]

We now compute $\mathcal{A}$'s distinguishing advantage across the two worlds:
- **World 0 ($z \gets G(U_\lambda)$):** because $z$ was generated by evaluating $G$ on some seed $s \in \{0,1\}^\lambda$, exhaustive search is guaranteed to find a match, so $\mathcal{A}$ outputs $1$ with probability $1$:
$$\boxed{\Pr[\mathcal A(G(U_\lambda)) = 1] = 1}$$
- **World 1 ($z \gets U_{\lambda+\ell}$):** every specific output string in $\{0,1\}^{\lambda+\ell}$ is sampled with probability $\frac{1}{2^{\lambda+\ell}}$.
Since $\mathcal{A}$ tests all possible seeds and outputs $1$ if and only if $z$ falls among the strings reachable by $G$, the probability of outputting $1$ equals the size of the image $|\operatorname{Im}(G)|$ multiplied by the probability $\frac{1}{2^{\lambda+\ell}}$ of drawing any single specific output—that is, the fraction of the output space covered by $\operatorname{Im}(G)$.
Using $|\operatorname{Im}(G)| \le 2^\lambda$:
$$\begin{aligned} \Pr[\mathcal A(U_{\lambda+\ell}) = 1] &= |\operatorname{Im}(G)| \cdot \frac{1}{2^{\lambda+\ell}} \\ &= \frac{|\operatorname{Im}(G)|}{2^{\lambda+\ell}} \\ &\le \frac{2^\lambda}{2^{\lambda+\ell}} \\ &= \boxed{2^{-\ell}} \end{aligned}$$

Combining both worlds, for any stretch $\ell \ge 1$ (so $2^{-\ell} \le \frac{1}{2}$), the distinguishing advantage satisfies:
$$\begin{aligned} \operatorname{Adv}_{\mathcal A}^{G}(\lambda) &= \left|1 - \Pr[\mathcal A(U_{\lambda+\ell}) = 1]\right| \\ &\ge 1 - 2^{-\ell} \\ &\ge \frac{1}{2} \end{aligned}$$

This attack does **not** contradict the definition of a secure PRG, because $\mathcal{A}$ enumerates all $2^\lambda$ seeds and therefore requires at least exponential computational time ($\Omega(2^\lambda)$)—it is not a PPT adversary.
Instead, it proves that no PRG can be statistically secure against computationally unbounded adversaries, showing why pseudorandomness is an inherently computational notion. $\square$

### Stretch Amplification
How can we achieve an arbitrary polynomial stretch starting from a generator with minimal expansion?
Suppose we already have a secure $1$-bit-stretch PRG:
$$G : \{0,1\}^{\lambda} \longrightarrow \{0,1\}^{\lambda+1}$$
We can iterate $G$ on its own output to produce as many pseudorandom bits as we need.

Starting from a uniformly random initial seed $s_0 \in \{0,1\}^\lambda$, we evaluate $G(s_0)$ and split the $(\lambda + 1)$-bit output into two parts:
$$G(s_0) = s_1 \parallel b_1$$
where $s_1 \in \{0,1\}^\lambda$ and $b_1 \in \{0,1\}$.
We collect the single bit $b_1$ to build the stretched output, and we feed $s_1$ into the next iteration—which is valid because $s_1$ again has length $\lambda$.

![[CR_UNICO_prg_stretch_step.svg|580]]

For example, running $3$ iterations ($\ell = 3$) collects $b_1, b_2, b_3$ along the way and appends the final seed $s_3$ at the end, yielding $\lambda + 3$ bits:

![[CR_UNICO_prg_stretch_chain.svg|640]]

In general, for any efficiently computable polynomial stretch $\ell = \ell(\lambda) > 0$, we iterate $G$ for $\ell$ steps:
$$\begin{aligned} (s_1, b_1) &= G(s_0) \\ (s_2, b_2) &= G(s_1) \\ (s_3, b_3) &= G(s_2) \\ &\;\;\vdots \\ (s_\ell, b_\ell) &= G(s_{\ell-1}) \end{aligned}$$
and define the amplified generator by concatenating the $\ell$ collected bits with the final $\lambda$-bit seed:
$$\boxed{G^\ell(s_0) = b_1 \parallel \cdots \parallel b_\ell \parallel s_\ell}$$
Because $\ell(\lambda)$ is polynomial in $\lambda$ and $G$ runs in polynomial time, $G^\ell$ is also deterministic and runs in polynomial time, outputting $\lambda + \ell(\lambda)$ bits.

#### Theorem 5.2: Stretch Amplification
If $G : \{0,1\}^\lambda \to \{0,1\}^{\lambda+1}$ is a secure $1$-bit-stretch PRG and $\ell(\lambda) > 0$ is an efficiently computable polynomial stretch function, then the iterated generator:
$$G^\ell : \{0,1\}^{\lambda} \longrightarrow \{0,1\}^{\lambda+\ell(\lambda)}$$
is also a secure PRG; in particular:
$$\boxed{G^\ell(U_\lambda) \approx_c U_{\lambda+\ell(\lambda)}}$$

> [!attention] Why intermediate seeds must remain hidden
> We **must not** reveal the intermediate seeds $s_1, \dots, s_{\ell-1}$.
> If an intermediate seed $s_i$ were revealed, a PPT adversary could evaluate the public deterministic function $G$ on $s_i$ to compute $(s_{i+1}, b_{i+1})$ (and all subsequent outputs) and check whether they match the remaining bits of the challenge.
> This relation always holds in the pseudorandom world, whereas in the truly uniform random world it almost never holds, allowing the adversary to distinguish the two worlds immediately.

#### The Hybrid Argument
We introduce hybrids to prove that $\ell$ consecutive applications of $G$ remain pseudorandom:
$$G^\ell(U_\lambda) \approx_c U_{\lambda+\ell}$$
assuming only the $1$-bit-stretch hypothesis:
$$G(U_\lambda) \approx_c U_{\lambda+1}$$

Comparing $G^\ell(U_\lambda)$ and $U_{\lambda+\ell}$ directly in a single reduction step does not work, because a challenger for $G$ gives us only one $(\lambda + 1)$-bit output, whereas an adversary against $G^\ell$ expects $\lambda + \ell$ bits coming from $\ell$ chained calls.
To bridge this gap, we introduce a chain of intermediate distributions (**hybrids**) $H_0, H_1, \dots, H_\ell$ that replace calls to $G$ with uniform randomness one step at a time:

![[CR_UNICO_hybrid_chain.svg|640]]

For each index $i \in \{0, 1, \dots, \ell\}$, we define the hybrid distribution $H_i$ as follows:
1. Sample $i$ independent uniform bits $b_1, \dots, b_i \gets U_1$ and a fresh uniform seed $s_i \gets U_\lambda$ (all independent).
2. Iterate $G$ for the remaining $\ell - i$ steps to reach length $\lambda + \ell$:
$$(s_j, b_j) = G(s_{j-1}) \qquad \text{for } j = i + 1, \dots, \ell$$
3. Output the concatenation:
$$H_i = b_1 \parallel \cdots \parallel b_\ell \parallel s_\ell$$

At the two endpoints, we recover the exact distributions we want to compare:
$$\boxed{H_0 \equiv G^\ell(U_\lambda)}, \qquad \boxed{H_\ell \equiv U_{\lambda+\ell}}$$
Here $\equiv$ denotes **identical probability distributions** (not equality of underlying sets or deterministic strings).

> [!info] Reading the index $i$ in $H_i$
> The index $i$ counts how many prefix bits $b_1, \dots, b_i$ are sampled uniformly at random before injecting a fresh uniform seed $s_i \gets U_\lambda$ and running $G$ for the remaining $\ell - i$ steps.

For example, when $\ell = 5$, all six hybrids progress step by step from $H_0 \equiv G^5(U_\lambda)$ down to $H_5 \equiv U_{\lambda+5}$:

![[CR_UNICO_hybrid_progression_l5.svg|660]]

#### Proof of Theorem 5.2 via the Hybrid Argument
We prove $G^\ell(U_\lambda) \approx_c U_{\lambda+\ell}$ from the hypothesis that $G$ is a secure $1$-bit-stretch PRG ($G(U_\lambda) \approx_c U_{\lambda+1}$) by contradiction, using a reduction between an adversary $\mathcal{A}$, a reduction $\mathcal{B}$, and the PRG challenger $\mathcal{C}$ for $G$.
Assume for contradiction that $G^\ell$ is **not** a secure PRG.

> [!info]- Remember: secure vs. insecure in terms of advantage
> - **Secure:** every PPT adversary has **negligible** distinguishing advantage ($\le \operatorname{negl}(\lambda)$).
> - **Insecure:** there exists a PPT adversary with **non-negligible** (i.e., significantly larger) distinguishing advantage.

Then there exists a PPT adversary $\mathcal{A}$ with non-negligible distinguishing advantage $\varepsilon(\lambda)$, which we rewrite using the endpoint hybrids $H_0 \equiv G^\ell(U_\lambda)$ and $H_\ell \equiv U_{\lambda+\ell}$:
$$\begin{aligned} \varepsilon(\lambda) &= \Big|\Pr[\mathcal A(G^\ell(U_\lambda)) = 1] - \Pr[\mathcal A(U_{\lambda+\ell}) = 1]\Big| \\ &= \Big|\Pr[\mathcal A(H_0) = 1] - \Pr[\mathcal A(H_\ell) = 1]\Big| \end{aligned}$$
Recall that each hybrid $H_i$ uses $i$ uniform bits $b_1, \dots, b_i \gets U_1$, a fresh uniform seed $s_i \gets U_\lambda$, and $\ell - i$ iterations of $G$.
For each $i \in \{0, 1, \dots, \ell\}$, define:
$$p_i = \Pr[\mathcal A(H_i) = 1]$$
which is the probability that $\mathcal{A}$ outputs $1$ when given a sample from hybrid $H_i$.
In this notation, the endpoint gap equals $\mathcal{A}$'s advantage:
$$|p_0 - p_\ell| = \varepsilon(\lambda)$$

Because $\mathcal{A}$ expects a $(\lambda + \ell)$-bit input while the challenger $\mathcal{C}$ for $G$ sends a single $(\lambda + 1)$-bit challenge:
$$z \gets \begin{cases} G(U_\lambda) & \text{in the PRG world} \\ U_{\lambda+1} & \text{in the random world} \end{cases}$$
we construct a PPT **reduction** $\mathcal{B}$ that embeds $z$ into a randomly chosen position and runs $\mathcal{A}$:
1. Sample an index $I \gets \{0, 1, \dots, \ell - 1\}$ uniformly at random.
2. Sample $I$ independent uniform bits $b_1, \dots, b_I \gets U_1$.
3. Parse the $(\lambda + 1)$-bit challenge $z$ as:
$$z = s_{I+1} \parallel b_{I+1}$$
where $s_{I+1} \in \{0,1\}^\lambda$ and $b_{I+1} \in \{0,1\}$.
4. Starting from $s_{I+1}$, iterate $G$ for the remaining $\ell - I - 1$ steps:
$$(s_j, b_j) = G(s_{j-1}) \qquad \text{for } j = I + 2, \dots, \ell$$
collecting every generated bit $b_{I+2}, \dots, b_\ell$ and the final $\lambda$-bit seed $s_\ell$.
5. Assemble the $(\lambda + \ell)$-bit challenge:
$$z' = b_1 \parallel \cdots \parallel b_I \parallel b_{I+1} \parallel b_{I+2} \parallel \cdots \parallel b_\ell \parallel s_\ell$$
pass $z'$ to $\mathcal{A}$, and output whatever bit $\mathcal{A}(z')$ outputs.

![[CR_UNICO_hybrid_reduction.svg|540]]

> [!info] Quick check: why $z \gets G(U_\lambda)$ gives $H_i$ and $z \gets U_{\lambda+1}$ gives $H_{i+1}$
> - **Length & edge case:** prefix $b_1, \dots, b_I$ ($I$ bits) plus challenge $z = s_{I+1} \parallel b_{I+1}$ ($\lambda + 1$ bits) give $\lambda + 1 + I$ bits, so $\mathcal{B}$ runs $G$ only $\ell - I - 1$ more times (and **$0$ times** when $I = \ell - 1$).
> - **If $z \gets G(U_\lambda)$ (PRG world):** $(s_{i+1}, b_{i+1})$ came from $G$ on a uniform seed $s_i$, so only $b_1, \dots, b_i$ are uniform $\implies z' \sim H_i$.
> - **If $z \gets U_{\lambda+1}$ (random world):** $b_{i+1}$ and $s_{i+1}$ are truly uniform (not from $G$), so $i + 1$ prefix bits plus seed $s_{i+1}$ are uniform $\implies z' \sim H_{i+1}$ (hence $z \gets U_{\lambda+1}$ can **never** produce $H_0$).

Therefore, conditioned on $I = i \in \{0, \dots, \ell - 1\}$:
$$\Pr[\mathcal B(G(U_\lambda)) = 1 \mid I = i] = p_i$$
and:
$$\Pr[\mathcal B(U_{\lambda+1}) = 1 \mid I = i] = p_{i+1}$$

Applying the Law of Total Probability over the uniform choice of $I \gets \{0, 1, \dots, \ell - 1\}$ (where $\Pr[I = i] = \frac{1}{\ell}$):
$$\Pr[\mathcal B(G(U_\lambda)) = 1] = \sum_{i=0}^{\ell-1} \Pr[I = i]\,\Pr[\mathcal B(G(U_\lambda)) = 1 \mid I = i] = \frac{1}{\ell}\sum_{i=0}^{\ell-1} p_i$$
$$\Pr[\mathcal B(U_{\lambda+1}) = 1] = \sum_{i=0}^{\ell-1} \Pr[I = i]\,\Pr[\mathcal B(U_{\lambda+1}) = 1 \mid I = i] = \frac{1}{\ell}\sum_{i=0}^{\ell-1} p_{i+1}$$

Computing $\mathcal{B}$'s distinguishing advantage against $G$, all intermediate terms $p_1, \dots, p_{\ell-1}$ cancel in a **telescoping sum**:
$$\begin{aligned} \operatorname{Adv}_{\mathcal B}^{G}(\lambda) &= \left|\Pr[\mathcal B(G(U_\lambda)) = 1] - \Pr[\mathcal B(U_{\lambda+1}) = 1]\right| \\ &= \left|\frac{1}{\ell}\sum_{i=0}^{\ell-1} p_i - \frac{1}{\ell}\sum_{i=0}^{\ell-1} p_{i+1}\right| \\ &= \frac{1}{\ell}\left|\sum_{i=0}^{\ell-1} (p_i - p_{i+1})\right| \\ &= \frac{|p_0 - p_\ell|}{\ell} \\ &= \boxed{\frac{\varepsilon(\lambda)}{\ell(\lambda)}} \end{aligned}$$

Finally, we check that $\mathcal{B}$ breaks the security of $G$:
- **$\mathcal{B}$ is PPT:** $\mathcal{B}$ samples $I$ and at most $\ell(\lambda)$ bits, invokes the polynomial-time algorithm $G$ at most $\ell(\lambda)$ times, and runs the PPT adversary $\mathcal{A}$ once; since $\ell(\lambda) = \operatorname{poly}(\lambda)$, $\mathcal{B}$ runs in polynomial time.
- **$\mathcal{B}$'s advantage is non-negligible:** if $\frac{\varepsilon(\lambda)}{\ell(\lambda)}$ were negligible, then multiplying by the polynomial $\ell(\lambda)$ would make $\varepsilon(\lambda) = \ell(\lambda) \cdot \frac{\varepsilon(\lambda)}{\ell(\lambda)}$ negligible (by closure under polynomial scaling), contradicting that $\varepsilon(\lambda)$ is non-negligible.

Thus $\mathcal{B}$ is a PPT adversary that distinguishes $G(U_\lambda)$ from $U_{\lambda+1}$ with non-negligible advantage, contradicting our hypothesis that $G$ is a secure PRG (which requires every PPT adversary's advantage against $G$ to be negligible).
Therefore, $G^\ell$ is a secure PRG:
$$\boxed{G^\ell(U_\lambda) \approx_c U_{\lambda+\ell(\lambda)}} \qquad \blacksquare$$

### Hard-Core Predicates
Hard-core predicates solve a fundamental limitation of one-way functions.
A one-way function $f$ is easy to evaluate yet computationally hard to invert completely (finding a full valid preimage); however, one-wayness does **not** prevent an adversary from recovering individual bits of the preimage.

> [!example]- A one-way function that leaks its first input bit
> Suppose $g$ is a secure one-way function, and construct:
> $$f(b \parallel x) = b \parallel g(x)$$
>
> ![[CR_UNICO_owf_bit_leak.svg|540]]
>
> The function $f$ is still one-way because recovering the entire preimage $(b, x)$ requires inverting $g(x)$; nevertheless, an adversary can read the first input bit $b$ directly from $f(b \parallel x)$ with probability $1$.

To capture a single bit of $x$ that remains hidden even given $f(x)$, we consider a deterministic polynomial-time **predicate** (a function returning a single bit):
$$h : \{0,1\}^{\lambda} \longrightarrow \{0,1\}$$
Formally, let $f$ be an efficiently computable function and let $h : \{0,1\}^\lambda \to \{0,1\}$ be a deterministic polynomial-time predicate.
We say that $h$ is a **hard-core predicate for $f$** if, for every PPT adversary $\mathcal{A}$, there exists a negligible function $\varepsilon(\lambda) = \operatorname{negl}(\lambda)$ such that, for all sufficiently large $\lambda$:
$$\boxed{\Pr_{x \gets U_\lambda}\big[\mathcal A(f(x)) = h(x)\big] \le \frac{1}{2} + \varepsilon(\lambda)}$$
The baseline $\frac{1}{2}$ appears because any trivial adversary can guess a uniformly random bit and already succeed with probability $50\%$; the definition requires that no PPT adversary can beat this $\frac{1}{2}$ baseline by more than a negligible margin.

![[CR_UNICO_hardcore_game.svg|580]]

> [!info]- Equivalence: prediction $\iff$ distinguishing
> Unpredictability of $h(x)$ given $f(x)$ is equivalent to computational indistinguishability of $(f(x), h(x))$ from $(f(x), u)$ (where $u \gets U_1$ is independent of $x$):
> - **Prediction $\implies$ Distinguishing:** given a PPT predictor $\mathcal{A}$ that guesses $h(x)$ from $f(x)$ with probability $\frac{1}{2} + \varepsilon(\lambda)$, build a distinguisher $\mathcal{D}(y, b)$ that runs $\mathcal{A}(y)$ and outputs $1$ if and only if $\mathcal{A}(y) = b$. On $(f(x), h(x))$ it outputs $1$ with probability $\frac{1}{2} + \varepsilon(\lambda)$, whereas on $(f(x), u)$ it outputs $1$ with probability $\frac{1}{2}$, achieving advantage $\varepsilon(\lambda)$.
> - **Distinguishing $\implies$ Prediction:** given a PPT distinguisher $\mathcal{D}$ with advantage $\varepsilon(\lambda)$ (say $\Pr[\mathcal{D}(f(x), h(x)) = 1] - \Pr[\mathcal{D}(f(x), u) = 1] = \varepsilon(\lambda)$), build a predictor $\mathcal{A}(y)$ that samples $b \gets \{0,1\}$, queries $\mathcal{D}(y, b)$, and outputs $b$ if $\mathcal{D}(y, b) = 1$ or $1 - b$ if $\mathcal{D}(y, b) = 0$. This predicts $h(x)$ with probability $\frac{1}{2} + \frac{\varepsilon(\lambda)}{2}$.

In distributional form, the hard-core property states that for $x \gets U_\lambda$ and an independent uniform bit $u \gets U_1$:
$$\boxed{(f(x), h(x)) \approx_c (f(x), u)}$$

> [!attention] Inversion probability vs. prediction probability
> A one-way function bounds the adversary's **inversion probability** by $\operatorname{negl}(\lambda)$, whereas a hard-core predicate bounds the adversary's **prediction probability** by $\frac{1}{2} + \operatorname{negl}(\lambda)$.

> [!example] Having a hard-core predicate does not imply that $f$ is one-way
> Consider the function $f(x_1 \parallel \dots \parallel x_{\lambda-1} \parallel x_\lambda) = x_1 \parallel \dots \parallel x_{\lambda-1}$ that outputs the first $\lambda - 1$ bits of $x$ and drops the last bit, together with the predicate $h(x) = x_\lambda$:
>
> ![[CR_UNICO_hardcore_not_owf.svg|560]]
>
> - **$f$ is not a OWF:** given $y = f(x)$, an adversary simply appends $0$ (or $1$) to output $y \parallel 0$, which always satisfies $f(y \parallel 0) = y = f(x)$:
> $$\Pr\big[f(\mathcal A(f(x))) = f(x)\big] = 1$$
> - **$h$ is still hard-core for $f$:** because $f(x)$ completely discards $x_\lambda$, no adversary can do better than random guessing:
> $$\Pr\big[\mathcal A(f(x)) = h(x)\big] = \frac{1}{2} \le \frac{1}{2} + \operatorname{negl}(\lambda)$$

### Constructing a 1-Bit-Stretch PRG from a One-Way Permutation (OWP)
In Theorem 5.2 (Stretch Amplification), we assumed that a secure $1$-bit-stretch PRG exists without constructing one explicitly.
We can now build a concrete $1$-bit-stretch PRG by combining two ingredients:
1. **A one-way permutation (OWP)** $f : \{0,1\}^\lambda \to \{0,1\}^\lambda$: a one-way function that is **bijective** (both injective and surjective), so every element of the codomain has exactly one preimage.
Because $f$ is a bijection over $\{0,1\}^\lambda$, applying it to a uniform input preserves uniformity—the distributions are **identical**:
$$\boxed{f(U_\lambda) \equiv U_\lambda}$$
At the same time, $f$ retains the hardness-of-inversion property of a OWF.

![[CR_UNICO_owp_bijection.svg|660]]

2. **A hard-core predicate** $h : \{0,1\}^\lambda \to \{0,1\}$ for $f$.

Combining these two components yields the $1$-bit-stretch generator:
$$\boxed{G(s) = f(s) \parallel h(s)}$$

![[CR_UNICO_owp_prg_construction.svg|600]]

Keep in mind that $G(U_\lambda)$ is **not** identically distributed to $U_{\lambda+1}$ ($G(U_\lambda) \not\equiv U_{\lambda+1}$): it is only **computationally indistinguishable** from $U_{\lambda+1}$ ($G(U_\lambda) \approx_c U_{\lambda+1}$).

#### Theorem 5.3: OWP + Hard-Core Predicate $\implies$ 1-Bit-Stretch PRG
Let $f : \{0,1\}^\lambda \to \{0,1\}^\lambda$ be a one-way permutation and let $h : \{0,1\}^\lambda \to \{0,1\}$ be a hard-core predicate for $f$.
Then the construction:
$$G(s) = f(s) \parallel h(s)$$
is a secure $1$-bit-stretch PRG ($G : \{0,1\}^\lambda \to \{0,1\}^{\lambda+1}$).

**Proof.**
We verify both defining properties of a secure PRG:
1. **Efficiency and expansion:**
Because both $f$ and $h$ are deterministic and computable in polynomial time, $G$ is also deterministic and computable in polynomial time.
Moreover, for every seed $s \in \{0,1\}^\lambda$, $|f(s)| = \lambda$ and $|h(s)| = 1$, so:
$$|G(s)| = \lambda + 1 > \lambda$$
satisfying the expansion requirement $\ell(\lambda) = 1 > 0$.
2. **Pseudorandomness ($G(U_\lambda) \approx_c U_{\lambda+1}$):**
Let $s \gets U_\lambda$ and let $u \gets U_1$ be an independent uniform bit.
- **Step 2a (Hard-core property):** since $h$ is hard-core for $f$, the distributional definition directly gives:
$$(f(s), h(s)) \approx_c (f(s), u)$$
where the left-hand side is $G(U_\lambda)$.
- **Step 2b (Permutation property):** since $f$ is a bijection, $f(U_\lambda) \equiv U_\lambda$.
Because $u \gets U_1$ is independent of $s$, it is also independent of $f(s)$, so:
$$(f(s), u) \equiv (U_\lambda, U_1) \equiv U_{\lambda+1}$$

Combining Steps 2a and 2b yields:
$$\underbrace{(f(s), h(s))}_{G(U_\lambda)} \;\underbrace{\approx_c}_{\text{Hard-core property}}\; (f(s), u) \;\underbrace{\equiv}_{\text{Permutation property}}\; U_{\lambda+1}$$
Therefore:
$$\boxed{G(U_\lambda) \approx_c U_{\lambda+1}} \qquad \blacksquare$$

> [!info] Roles of the two ingredients
> The **one-way permutation** $f$ guarantees that the first $\lambda$ bits $f(s)$ are truly uniformly distributed ($f(U_\lambda) \equiv U_\lambda$), while the **hard-core predicate** $h$ guarantees that the extra bit $h(s)$ looks computationally uniform even given those first $\lambda$ bits.

Theorem 5.3 tells us which kind of function we can use—a bijective one-way permutation $f$—to build a $1$-bit-stretch PRG; however, we have still only assumed that a hard-core predicate $h$ exists for $f$ without constructing one explicitly.
Before constructing one, a natural question arises: can a single fixed predicate $h$ be hard-core for *every* one-way function?

> [!tip] Exam pattern — Theorem 6.1: Why there is no universal hard-core predicate
> No single predicate $h$ can be hard-core for every OWF, because we can start from any OWF $f$ and build a modified function $f_{\mathrm{bad}}$ that explicitly leaks $h(x)$ while remaining one-way.
> Let $f : \{0,1\}^\lambda \to \{0,1\}^\lambda$ be a OWF and let $h : \{0,1\}^\lambda \to \{0,1\}$ be any deterministic polynomial-time predicate.
> Define $f_{\mathrm{bad}} : \{0,1\}^\lambda \to \{0,1\}^{\lambda+1}$ by:
> $$\boxed{f_{\mathrm{bad}}(x) = f(x) \parallel h(x)}$$
>
> **1. Why $h$ is not hard-core for $f_{\mathrm{bad}}$:**
> Construct a predictor $\mathcal{P}$ that simply returns the last bit of its input:
> $$\mathcal P(y \parallel b) = b$$
> For $x \gets U_\lambda$, since $f_{\mathrm{bad}}(x) = f(x) \parallel h(x)$, $\mathcal{P}$ predicts $h(x)$ with probability $1$:
> $$\Pr_{x \gets U_\lambda}\big[\mathcal P(f_{\mathrm{bad}}(x)) = h(x)\big] = 1$$
>
> **2. Why $f_{\mathrm{bad}}$ is still a OWF:**
> Assume for contradiction that there exists a PPT inverter $\mathcal{A}$ that inverts $f_{\mathrm{bad}}$ with non-negligible probability:
> $$\varepsilon(\lambda) = \Pr_{x \gets U_\lambda}\big[f_{\mathrm{bad}}(\mathcal A(f_{\mathrm{bad}}(x))) = f_{\mathrm{bad}}(x)\big]$$
> We construct a PPT reduction $\mathcal{B}$ that inverts $f$: given a challenge $y = f(x)$ from the OWF challenger $\mathcal{C}$, $\mathcal{B}$ cannot compute $h(x)$, so it guesses an independent uniform bit $b \gets U_1$, sends $y \parallel b$ to $\mathcal{A}$, and forwards $\mathcal{A}$'s answer $x'$ back to $\mathcal{C}$.
>
> ![[CR_UNICO_Universal_Predicate.svg|600]]
>
> Because $b$ is independent of $x$, $\mathcal{B}$ guesses $b = h(x)$ with probability $\frac{1}{2}$, and conditioning on $b = h(x)$ leaves $x$ uniformly distributed.
> When $b = h(x)$, $\mathcal{A}$ receives a genuine challenge $y \parallel b = f_{\mathrm{bad}}(x)$ and succeeds with probability $\varepsilon(\lambda)$, outputting $x'$ such that $f(x') \parallel h(x') = f(x) \parallel h(x)$, which implies $f(x') = f(x) = y$.
> Even when the guess is wrong, $\mathcal{A}$ might still happen to return a valid preimage of $y$, giving the lower bound:
> $$\Pr[\mathcal B\text{ wins}] \ge \Pr[b = h(x)] \cdot \Pr[\mathcal A\text{ wins} \mid b = h(x)] = \frac{1}{2}\varepsilon(\lambda)$$
> $$\boxed{\Pr[\mathcal B\text{ wins}] \ge \frac{\varepsilon(\lambda)}{2}}$$
> Since $\mathcal{B}$ runs $\mathcal{A}$ once and samples one bit, $\mathcal{B}$ is PPT; dividing by the positive constant $2$ preserves non-negligibility, contradicting the one-wayness of $f$.
> Hence $f_{\mathrm{bad}}$ is a OWF, while $h$ is not hard-core for $f_{\mathrm{bad}}$. $\square$
>
> **Exam technique:** whenever a reduction $\mathcal{B}$ is missing $k$ bits to form $\mathcal{A}$'s challenge, guessing them uniformly costs a factor of $2^{-k}$ in the success bound (which stays non-negligible as long as $2^k$ is polynomially bounded in $\lambda$).

### The Goldreich–Levin Theorem
Since no universal hard-core predicate works for every OWF, we instead construct an explicit hard-core predicate by augmenting any given OWF with an independent random string $r$.
Let $f : \{0,1\}^\lambda \to \{0,1\}^\lambda$ be a OWF (assumed one-way by hypothesis).
Sample $x \gets U_\lambda$ and an independent random string $r \gets U_\lambda$, and define $g : \{0,1\}^{2\lambda} \to \{0,1\}^{2\lambda}$ by:
$$\boxed{g(x, r) = f(x) \parallel r}$$
Notice that $f$ is one-way by hypothesis, whereas whether $g$ is also one-way is not assumed—we must prove it.

Define the candidate hard-core predicate $h : \{0,1\}^{2\lambda} \to \{0,1\}$ as the **binary dot product (inner product modulo $2$)** of the bit vectors $x$ and $r$—multiplying corresponding coordinates $x_i r_i$ and XORing the results:
$$\boxed{h(x, r) = \langle x, r \rangle = \bigoplus_{i=1}^{\lambda} x_i r_i = \left(\sum_{i=1}^{\lambda} x_i r_i\right) \bmod 2}$$

![[CR_UNICO_GL_Construction.svg|600]]

#### Theorem 6.2: Goldreich–Levin
Assuming $f : \{0,1\}^\lambda \to \{0,1\}^\lambda$ is a OWF, the construction above satisfies two properties:
1. $g(x, r) = f(x) \parallel r$ is also a OWF.
2. $h(x, r) = \langle x, r \rangle$ is a hard-core predicate for $g$ (even though $r$ is visible in the output of $g$).

**Proof of Property 1 ($g$ is a OWF; the proof of Property 2 is omitted in the course).**
Assume for contradiction that there exists a PPT inverter $\mathcal{A}$ that inverts $g$ with non-negligible probability $\varepsilon(\lambda)$.
We build a PPT reduction $\mathcal{B}$ that inverts $f$ using the same structure as in Theorem 6.1, with one crucial difference: in Theorem 6.1, $\mathcal{B}$ had to guess $h(x)$ (which depended on unknown $x$) and lost a factor of $\frac{1}{2}$, whereas here $r$ is **independent of $x$**.
Therefore, given $y = f(x)$ from $\mathcal{C}$, $\mathcal{B}$ simply samples $r \gets U_\lambda$ itself, sends $y \parallel r$ to $\mathcal{A}$ (which matches a real $g$-challenge **exactly**, with zero guessing loss), receives $(x', r')$, and forwards $x'$ to $\mathcal{C}$.

![[CR_UNICO_GL_Inversion.svg|600]]

Whenever $\mathcal{A}$ succeeds in inverting $g$, we have:
$$\begin{aligned} g(x', r') &= g(x, r) \\ f(x') \parallel r' &= f(x) \parallel r \end{aligned}$$
Comparing the two halves gives:
$$f(x') = f(x) \quad\land\quad r' = r$$
Thus every successful inversion of $g$ yields a valid preimage $x'$ of $y = f(x)$, with no guessing loss:
$$\boxed{\Pr[\mathcal B\text{ wins}] \ge \varepsilon(\lambda)}$$
Since $\mathcal{A}$ is PPT and $\mathcal{B}$ adds only sampling $r \gets U_\lambda$, $\mathcal{B}$ is PPT and inverts $f$ with non-negligible probability, contradicting the one-wayness of $f$.
Hence $g$ is a OWF. $\square$

### PRG-Based One-Time Pad
Recall the original One-Time Pad:
$$c = k \oplus m$$
Although it achieves perfect secrecy, it requires sharing a truly uniform key $k$ as long as the message $m$.
To encrypt a $2\lambda$-bit message using only a short $\lambda$-bit secret key, we expand $k$ into a $2\lambda$-bit pseudorandom pad using a secure PRG:
$$G : \{0,1\}^{\lambda} \longrightarrow \{0,1\}^{2\lambda}$$

![[CR_UNICO_PRG_OTP.svg|600]]

**Construction 6.1 (PRG-OTP).**
For message and ciphertext spaces $\mathcal{M} = \mathcal{C} = \{0,1\}^{2\lambda}$ and key space $\mathcal{K} = \{0,1\}^\lambda$, define the secret-key encryption scheme $\Pi = (\operatorname{Gen}, \operatorname{Enc}, \operatorname{Dec})$:
$$\begin{aligned} \operatorname{Gen}(1^\lambda) &: k \gets U_\lambda,\ \text{return } k \\ \operatorname{Enc}(k, m) &= G(k) \oplus m \\ \operatorname{Dec}(k, c) &= G(k) \oplus c \end{aligned}$$

**Correctness.**
Because both Alice and Bob compute the same pad $G(k)$, the two copies cancel under XOR:
$$\begin{aligned} \operatorname{Dec}(k, \operatorname{Enc}(k, m)) &= G(k) \oplus (G(k) \oplus m) \\ &= (G(k) \oplus G(k)) \oplus m \\ &= 0^{2\lambda} \oplus m = m \end{aligned}$$

#### One-Time Computational Security
Because the key space has size $|\mathcal{K}| = 2^\lambda < 2^{2\lambda} = |\mathcal{M}|$, Shannon's key-length bound rules out perfect secrecy.
We therefore define **one-time computational security** against PPT adversaries using two distinguishing games $\operatorname{Game}_0$ ($b = 0$) and $\operatorname{Game}_1$ ($b = 1$):
- The PPT adversary $\mathcal{A}$ chooses two equal-length messages $m_0, m_1 \in \mathcal{M}$ and sends them to the challenger $\mathcal{C}$.
- In $\operatorname{Game}_b$, $\mathcal{C}$ runs $k \gets \operatorname{Gen}(1^\lambda)$, computes $c \gets \operatorname{Enc}(k, m_b)$, and sends $c$ to $\mathcal{A}$.
- $\mathcal{A}$ outputs a guess bit $b' \in \{0,1\}$.

![[CR_UNICO_PRG_OTP_Game.svg|600]]

**Definition 6.1 (One-Time Computational Security).**
An encryption scheme $\Pi = (\operatorname{Gen}, \operatorname{Enc}, \operatorname{Dec})$ is **one-time computationally secure** if, for every PPT adversary $\mathcal{A}$, its output distributions in $\operatorname{Game}_0$ and $\operatorname{Game}_1$ are computationally indistinguishable:
$$\boxed{\Big|\Pr[\operatorname{Game}_0 = 1] - \Pr[\operatorname{Game}_1 = 1]\Big| \le \operatorname{negl}(\lambda)}$$
(equivalently, $\big|\Pr[b' = 1 \mid b = 0] - \Pr[b' = 1 \mid b = 1]\big| \le \operatorname{negl}(\lambda)$).
Notice that to break security, $\mathcal{A}$ does **not** need to recover the full plaintext: distinguishing $m_0$ from $m_1$ (even by learning a single bit) is already enough.

#### Theorem 6.3: One-Time Security of PRG-OTP
If $G : \{0,1\}^\lambda \to \{0,1\}^{2\lambda}$ is a secure PRG, then PRG-OTP is one-time computationally secure.

**Proof.**
Fix an arbitrary PPT adversary $\mathcal{A}$.
Let $R_0$ and $R_1$ denote $\mathcal{A}$'s output bit in the two real games ($\operatorname{Game}_0$ and $\operatorname{Game}_1$), where $\mathcal{C}$ encrypts $m_b$ using the pseudorandom pad $G(k)$ with $k \gets U_\lambda$.
We introduce two hybrid games $H_0$ and $H_1$ identical to $R_0$ and $R_1$, except that $\mathcal{C}$ replaces $G(k)$ with an independent truly uniform pad $z \gets U_{2\lambda}$ and returns $c = z \oplus m_b$.
We prove $R_0 \approx_c R_1$ in two steps:
- **Step 1:** prove $H_0 \equiv H_1$ using the perfect secrecy of the One-Time Pad.
- **Step 2:** prove $R_b \approx_c H_b$ for each fixed $b \in \{0,1\}$ by reducing to the security of $G$.

![[CR_UNICO_PRG_OTP_Hybrids.svg|600]]

**Step 1 — Prove $H_0 \equiv H_1$ (uniform pad hides the message).**
In $H_b$, the pad $z \gets U_{2\lambda}$ is uniformly random and independent of $\mathcal{A}$'s messages.
For any fixed message $m_b$ chosen by $\mathcal{A}$ and any ciphertext $c \in \{0,1\}^{2\lambda}$, there is exactly one pad $z = c \oplus m_b$ satisfying $z \oplus m_b = c$, so:
$$\Pr_{z \gets U_{2\lambda}}[z \oplus m_b = c] = \Pr_{z \gets U_{2\lambda}}[z = c \oplus m_b] = \frac{1}{2^{2\lambda}}$$
Because this ciphertext distribution is uniform regardless of whether $m_0$ or $m_1$ was encrypted (perfect secrecy of the OTP), $\mathcal{A}$'s output distributions in $H_0$ and $H_1$ are identical:
$$\boxed{H_0 \equiv H_1}$$

**Step 2 — Prove $R_b \approx_c H_b$ for each fixed $b \in \{0,1\}$.**
Fix $b \in \{0,1\}$ (choosing which real-vs-hybrid pair we want to prove), and assume for contradiction that $\mathcal{A}$ distinguishes $R_b$ from $H_b$ with non-negligible advantage:
$$\varepsilon_b(\lambda) = \big|\Pr[R_b = 1] - \Pr[H_b = 1]\big|$$
We construct a PPT PRG distinguisher (reduction) $\mathcal{B}_b$ against $G$ that receives a challenge $w \in \{0,1\}^{2\lambda}$ from the PRG challenger $\mathcal{C}$:
$$w \gets \begin{cases} G(U_\lambda) & \text{in the PRG world} \\ U_{2\lambda} & \text{in the uniform world} \end{cases}$$
Once $\mathcal{A}$ sends $(m_0, m_1)$, $\mathcal{B}_b$ encrypts the fixed message $m_b$ in both worlds by computing:
$$c = w \oplus m_b$$
sends $c$ to $\mathcal{A}$, and forwards $\mathcal{A}$'s output bit $b'$ back to $\mathcal{C}$.

![[CR_UNICO_PRG_OTP_Reduction.svg|600]]

By construction, $\mathcal{B}_b$ simulates both worlds exactly:
- If $w = G(k)$ for $k \gets U_\lambda$, then $c = G(k) \oplus m_b$, exactly as in $R_b$, so $\Pr[\mathcal{B}_b(G(U_\lambda)) = 1] = \Pr[R_b = 1]$.
- If $w \gets U_{2\lambda}$, then $c = w \oplus m_b$, exactly as in $H_b$, so $\Pr[\mathcal{B}_b(U_{2\lambda}) = 1] = \Pr[H_b = 1]$.

Therefore, $\mathcal{B}_b$'s distinguishing advantage against $G$ is:
$$\begin{aligned} \operatorname{Adv}^{G}_{\mathcal B_b}(\lambda) &= \Big|\Pr[\mathcal B_b(G(U_\lambda)) = 1] - \Pr[\mathcal B_b(U_{2\lambda}) = 1]\Big| \\ &= \big|\Pr[R_b = 1] - \Pr[H_b = 1]\big| \\ &= \varepsilon_b(\lambda) \end{aligned}$$
Because $\mathcal{B}_b$ runs $\mathcal{A}$ once and performs one XOR, $\mathcal{B}_b$ is PPT.
Achieving a non-negligible advantage $\varepsilon_b(\lambda)$ contradicts the hypothesis that $G$ is a secure PRG.
Hence $R_b \approx_c H_b$ for both $b = 0$ and $b = 1$.

**Combining the four games (triangle inequality).**
Following the hybrid chain:
$$R_0 \;\approx_c\; H_0 \;\equiv\; H_1 \;\approx_c\; R_1$$
and applying the triangle inequality gives:
$$\begin{aligned} \big|\Pr[R_0 = 1] - \Pr[R_1 = 1]\big| &\le \underbrace{\big|\Pr[R_0 = 1] - \Pr[H_0 = 1]\big|}_{\le\,\operatorname{negl}_0(\lambda)} + \underbrace{\big|\Pr[H_0 = 1] - \Pr[H_1 = 1]\big|}_{=\,0} + \underbrace{\big|\Pr[H_1 = 1] - \Pr[R_1 = 1]\big|}_{\le\,\operatorname{negl}_1(\lambda)} \\ &\le \operatorname{negl}_0(\lambda) + 0 + \operatorname{negl}_1(\lambda) \end{aligned}$$
The middle term vanishes by $H_0 \equiv H_1$, and the sum of two negligible functions is negligible.
Therefore:
$$\boxed{R_0 \approx_c R_1} \qquad \blacksquare$$
which proves that PRG-OTP is one-time computationally secure.

## Pseudorandom Functions (PRFs)
PRG-OTP is secure only for a **single** message: encrypting two messages $m_1, m_2$ under the same key $k$ reuses the exact same pseudorandom pad $G(k)$:
$$\begin{aligned} c_1 &= G(k) \oplus m_1 \\ c_2 &= G(k) \oplus m_2 \end{aligned}$$
Consequently, XORing the two ciphertexts cancels the pad and leaks a relation between the plaintexts:
$$c_1 \oplus c_2 = m_1 \oplus m_2$$

To generate many independent-looking outputs from a single short secret key, we introduce a **keyed function**:
$$F_k(x) = F(k, x)$$
By varying the input $x$, we obtain different outputs without changing the secret key $k$.

(compact and translate this advanced and improved explaination of the using of PRFs)
Il vero legame tra OTP e PRF è invece che la PRF serve a **generare tanti "pad" indipendenti** a partire da una sola chiave corta $k$: invece di passare il messaggio $m$ come input $x$, si passa un valore fresco $r$ (un _nonce_ o un contatore) e si usa l'output $F_k(r)$ come maschera in stile OTP:
$$c = \big(r,\; F_k(r) \oplus m\big)$$

> [!info] Determinism and collisions
> A keyed function $F_k$ **need not be injective**, so collisions ($F_k(x_1) = F_k(x_2)$ for $x_1 \neq x_2$) may occur.
> However, for a fixed key $k$, $F_k$ is **deterministic**: querying the same input $x$ always produces the exact same output $F_k(x)$.

### Formal definition and the ideal random function space
Let $n = n(\lambda) = \operatorname{poly}(\lambda)$, and consider a **function family**:
$$\boxed{\mathcal F = \left\{ F_k : \{0,1\}^{n} \longrightarrow \{0,1\}^{n} \right\}_{k \in \{0,1\}^{\lambda}}}$$
This family $\mathcal{F}$ is **efficiently computable** if there exists a deterministic polynomial-time algorithm $F$ such that $F(k, x) = F_k(x)$ for every key $k \in \{0,1\}^\lambda$ and every input $x \in \{0,1\}^n$.

Intuitively, a **pseudorandom function (PRF)** $F_k$ (with a uniform secret key $k \gets U_\lambda$) imitates a uniformly random function $R$.
To formalize that ideal benchmark, define the set of **all** functions mapping $n$-bit strings to $n$-bit strings:
$$\mathcal R(n, n) = \left\{ R : \{0,1\}^{n} \longrightarrow \{0,1\}^{n} \right\}$$
Because there are $2^n$ possible inputs and each input can be mapped independently to any of the $2^n$ possible outputs, the cardinality of this set is:
$$\boxed{|\mathcal R(n, n)| = (2^n)^{2^n} = 2^{n \cdot 2^n}}$$
Sampling a uniformly random function from this set:
$$R \gets \mathcal R(n, n)$$
fixes a deterministic function whose outputs remain unchanged on repeated inputs, while being independently and uniformly distributed across distinct inputs.

### PRF Security Game and Definition
We define a **secure PRF** via an interactive distinguishing game between a PPT adversary $\mathcal{A}$ and a challenger $\mathcal{C}$, who secretly fixes one of two worlds:
- **World 0 (Real):** $\mathcal{C}$ samples $k \gets U_\lambda$ and provides oracle access to $\mathcal{O} = F_k$, returning $y = F_k(x)$ on each query $x \in \{0,1\}^n$.
- **World 1 (Ideal):** $\mathcal{C}$ samples $R \gets \mathcal{R}(n, n)$ uniformly and provides oracle access to $\mathcal{O} = R$, returning $y = R(x)$ on each query $x \in \{0,1\}^n$.

During the game, $\mathcal{A}(1^\lambda)$ adaptively chooses an input $x \in \{0,1\}^n$, queries $\mathcal{O}(x)$, receives $y = \mathcal{O}(x)$, and may repeat this polynomially many times before outputting a guess bit $b' \in \{0,1\}$ for which world it interacted with.

![[CR_UNICO_prf_game.svg|620]]

An efficiently computable function family $\mathcal{F}$ is a **secure PRF** if, for every PPT adversary $\mathcal{A}$, there exists a negligible function $\operatorname{negl}(\lambda)$ such that:
$$\boxed{\left| \Pr_{k \gets U_\lambda}\big[\mathcal A^{F_k}(1^\lambda) = 1\big] - \Pr_{R \gets \mathcal R(n,n)}\big[\mathcal A^R(1^\lambda) = 1\big] \right| \le \operatorname{negl}(\lambda)}$$

> [!example]- Exercise: distinguishing a genuine random function $R$ from a stateless random oracle $R'$
> Suppose someone incorrectly implements the ideal oracle $R'$ so that it samples a fresh independent uniform output $y \gets U_n$ on **every query**, even on repeated inputs (note that we cannot write $R' \gets \mathcal{R}(n, n)$, because $R'$ does not behave as a mathematical function).
> Given access to **one unknown oracle** $\mathcal{O}$ (either $R$ or $R'$), define a two-query PPT distinguisher $\mathcal{A}^{\mathcal{O}}(1^\lambda)$ that queries the same arbitrary input $x \in \{0,1\}^n$ twice ($y_1 \gets \mathcal{O}(x)$, $y_2 \gets \mathcal{O}(x)$) and outputs:
> $$\mathcal A^{\mathcal O}(1^\lambda) = \begin{cases} 1 & \text{if } y_1 = y_2 \\ 0 & \text{otherwise} \end{cases}$$
> - **World 0 ($\mathcal{O} = R$):** once sampled, $R$ is deterministic, so $y_1 = y_2$ always holds and $\Pr[\mathcal{A}^R(1^\lambda) = 1] = 1$.
> - **World 1 ($\mathcal{O} = R'$):** $y_1, y_2 \gets U_n$ are independent; whatever value $y_1$ takes, exactly one of the $2^n$ values of $y_2$ matches it, so $\Pr[\mathcal{A}^{R'}(1^\lambda) = 1] = 2^{-n}$ *(watch out: $2^{-n} \cdot 2^{-n}$ would be the probability that both outputs equal one **predetermined** string, whereas here we only require $y_1 = y_2$)*.
> - **Advantage:** for any $n \ge 1$, the distinguishing advantage is non-negligible:
> $$\operatorname{Adv}_{\mathcal A}(\lambda) = \left|1 - \frac{1}{2^n}\right| = 1 - \frac{1}{2^n} \ge \frac{1}{2}$$

### Lazy Sampling
In the ideal world of the PRF game, we would also like the challenger to run in polynomial time (PPT).
However, sampling a random function upfront:
$$R \gets \mathcal R(n, n)$$
requires specifying its entire truth table: $2^n$ possible inputs, each paired with an $n$-bit output, which takes:
$$\boxed{n \cdot 2^n \text{ bits}}$$
For $n = \lambda$ (or any $n = \omega(\log \lambda)$), this table has exponential size, so the naive ideal challenger is unbounded rather than PPT.

Because the adversary $\mathcal{A}$ is PPT, it can make at most polynomially many queries $q(\lambda) = \operatorname{poly}(\lambda)$, so it can never read the whole table.
Instead of generating every entry in advance, we build a **PPT lazy-sampling simulator** $\mathcal{C}'$ that samples outputs on demand as queries arrive.

![[CR_UNICO_lazy_sampling.svg|620]]

The simulator $\mathcal{C}'$ initializes an empty lookup table:
$$T \gets \emptyset$$
Whenever $\mathcal{C}'$ receives a query $x \in \{0,1\}^n$, it answers according to:
$$\boxed{\begin{cases} \text{return } T[x] & \text{if } x \in \operatorname{dom}(T) \\ y \gets U_n;\ T[x] \gets y;\ \text{return } y & \text{otherwise} \end{cases}}$$
This procedure guarantees both defining properties of a uniformly random function $R \gets \mathcal{R}(n, n)$:
1. Outputs associated with distinct inputs are sampled independently and uniformly from $\{0,1\}^n$.
2. Repeating any previously queried input always returns the exact same stored output.

Hence $\mathcal{C}'$ reproduces the **exact** output distribution of the ideal oracle $R \gets \mathcal{R}(n, n)$.
Moreover, $\mathcal{C}'$ runs in polynomial time (PPT): if $\mathcal{A}$ makes at most $q(\lambda) = \operatorname{poly}(\lambda)$ queries, then $T$ stores at most $q(\lambda)$ pairs $(x, y)$ of $2n$ bits each, so the memory usage is:
$$O\big(q(\lambda) \cdot n\big)$$
Each linear lookup in $T$ takes $O(q(\lambda) \cdot n)$ time, so across all $q(\lambda)$ queries the total running time is:
$$O\big(q(\lambda)^2 \cdot n\big) = \operatorname{poly}(\lambda)$$
Therefore, $\mathcal{C}'$ is a PPT simulator for the ideal world.

### Why PRFs Fail Against Unbounded Adversaries
Just as for PRGs, the security of a PRF relies fundamentally on the adversary being computationally bounded.
Consider a function family:
$$\mathcal F = \left\{ F_k : \{0,1\}^n \longrightarrow \{0,1\}^n \right\}_{k \in \{0,1\}^\lambda}$$
satisfying $n \cdot 2^n \ge \lambda + 1$.
Compare the sizes of the two worlds:
- **World 0 (Real):** $F_k$, selected by sampling a uniform key $k \gets U_\lambda$, giving at most $2^\lambda$ distinct functions.
- **World 1 (Ideal):** $R$, sampled uniformly from $\mathcal{R}(n, n)$, which has cardinality $|\mathcal{R}(n, n)| = (2^n)^{2^n} = 2^{n \cdot 2^n}$.

Because the adversary $\mathcal{A}$ knows the public family $\mathcal{F}$ (though not the secret key $k$), a computationally unbounded adversary can enumerate every candidate key in $\{0,1\}^\lambda$ and check whether any key is consistent with the oracle's answers:
1. Choose $t$ distinct inputs $x_1, \dots, x_t \in \{0,1\}^n$ and query the oracle $\mathcal{O}$ on all of them to obtain the output tuple $(y_1, \dots, y_t)$.
2. Enumerate every key $k \in \{0,1\}^\lambda$, evaluate the tuple $\big(F_k(x_1), \dots, F_k(x_t)\big)$, and output:
$$\boxed{\mathcal A^{\mathcal O}(1^\lambda) = \begin{cases} 1 & \text{if } \exists k \in \{0,1\}^\lambda : \forall i \in \{1, \dots, t\},\ F_k(x_i) = y_i \\ 0 & \text{otherwise} \end{cases}}$$

![[CR_UNICO_prf_unbounded_adversary.svg|620]]

Let $S = \left\{\big(F_k(x_1), \dots, F_k(x_t)\big) \;\middle|\; k \in \{0,1\}^\lambda\right\} \subseteq (\{0,1\}^n)^t$ be the set of all $t$-tuples reachable by some key in $\{0,1\}^\lambda$.
Each key $k \in \{0,1\}^\lambda$ fixes a single deterministic tuple $\big(F_k(x_1), \dots, F_k(x_t)\big)$ (and distinct keys could yield the same tuple), so $|S| \le 2^\lambda$.
We now evaluate $\mathcal{A}$ in both worlds:
- **World 0 ($\mathcal{O} = F_{k^*}$):** the oracle's output tuple was generated by the true key $k^* \in \{0,1\}^\lambda$, so exhaustive search always finds at least one matching key:
$$\Pr\big[\mathcal A^{F_k}(1^\lambda) = 1\big] = 1$$
- **World 1 ($\mathcal{O} = R$):** because $x_1, \dots, x_t$ are distinct, the random tuple $\big(R(x_1), \dots, R(x_t)\big)$ is uniformly distributed over $(\{0,1\}^n)^t$, which has size $(2^n)^t = 2^{nt}$ ($n$ output bits across each of the $t$ queries).
  $\mathcal{A}$ outputs $1$ if and only if this uniform tuple lands inside $S$, which occurs with probability:
$$\Pr\big[\mathcal A^R(1^\lambda) = 1\big] = \frac{|S|}{2^{nt}} \le \frac{2^\lambda}{2^{nt}}$$

Subtracting the two probabilities bounds $\mathcal{A}$'s distinguishing advantage:
$$\boxed{\operatorname{Adv}_{\mathcal A}(\lambda) = \left|1 - \Pr\big[\mathcal A^R(1^\lambda) = 1\big]\right| \ge 1 - \frac{2^\lambda}{2^{nt}}}$$
To guarantee $\operatorname{Adv}_{\mathcal{A}}(\lambda) \ge \frac{1}{2}$, we solve for the required number of queries $t$:
$$1 - \frac{2^\lambda}{2^{nt}} \ge \frac{1}{2}$$
$$\begin{aligned} 2^{\lambda - nt} &\le 2^{-1} \\ \lambda - nt &\le -1 \\ nt &\ge \lambda + 1 \\ t &\ge \frac{\lambda + 1}{n} \end{aligned}$$
Choosing $t = \left\lceil \frac{\lambda + 1}{n} \right\rceil$ is valid because the assumption $n \cdot 2^n \ge \lambda + 1$ ensures $t \le 2^n$ (so $t$ distinct inputs in $\{0,1\}^n$ exist), yielding $\operatorname{Adv}_{\mathcal{A}}(\lambda) \ge \frac{1}{2}$, which is non-negligible.
This attack does not contradict PRF security because enumerating all $2^\lambda$ keys requires exponential time $\Omega(2^\lambda)$ rather than polynomial time; it proves that no PRF family can be secure against computationally unbounded adversaries. $\square$

## Chosen-Plaintext Attack (CPA) Security
We define **Chosen-Plaintext Attack (CPA) security** to capture when a secret-key encryption scheme $\Pi = (\operatorname{Enc}, \operatorname{Dec})$ lets us encrypt **multiple** messages under the same secret key without leaking information about the encrypted plaintexts.
Unlike the OTP and PRG-OTP—where reusing the same key even twice immediately reveals $m_1 \oplus m_2$—a CPA-secure scheme remains secure even when the adversary observes ciphertexts of many plaintexts of its own choice.

We model CPA security via an interactive game $G_b = \operatorname{Game}^{\mathrm{cpa}}_{\Pi, \mathcal{A}}(\lambda, b)$ (for a fixed hidden bit $b \in \{0,1\}$) between a PPT adversary $\mathcal{A}$ and a challenger $\mathcal{C}$:
1. **Setup:** $\mathcal{C}$ samples a secret key $k \gets \mathcal{K}$ and keeps $k$ fixed throughout the entire game.
2. **Encryption queries (before challenge):** $\mathcal{A}$ has oracle access to $\mathcal{O}(m) = \operatorname{Enc}(k, m)$ and may adaptively submit polynomially many plaintexts $m \in \mathcal{M}$ (including repeating the same message $m$ as many times as it wants), receiving $c \gets \operatorname{Enc}(k, m)$ for each query.
3. **Challenge phase:** $\mathcal{A}$ sends two equal-length challenge messages:
$$m_0^*, m_1^* \in \mathcal M$$
and $\mathcal{C}$ returns the challenge ciphertext encrypted under the fixed bit $b \in \{0,1\}$:
$$\boxed{c^* \gets \operatorname{Enc}(k, m_b^*)}$$
4. **Encryption queries (after challenge):** $\mathcal{A}$ may continue making polynomially many adaptive encryption queries to $\mathcal{O}(m) = \operatorname{Enc}(k, m)$ (including querying $m_0^*$ or $m_1^*$).
5. **Guess:** $\mathcal{A}$ outputs a guess bit $b' \in \{0,1\}$.

![[CR_UNICO_cpa_game.svg|600]]
 
The two choices $b = 0$ and $b = 1$ define two experiments:
$$G_0 = \operatorname{Game}^{\mathrm{cpa}}_{\Pi, \mathcal A}(\lambda, 0), \qquad G_1 = \operatorname{Game}^{\mathrm{cpa}}_{\Pi, \mathcal A}(\lambda, 1)$$
An encryption scheme $\Pi = (\operatorname{Enc}, \operatorname{Dec})$ is **CPA-secure** if, for every PPT adversary $\mathcal{A}$, the two experiments are computationally indistinguishable ($G_0 \approx_c G_1$):
$$\boxed{\Big|\Pr[G_0 = 1] - \Pr[G_1 = 1]\Big| \le \operatorname{negl}(\lambda)}$$

### Why Deterministic Encryption Cannot Be CPA-Secure
No deterministic (correct) encryption scheme over a message space with $|\mathcal{M}| \ge 2$ can be CPA-secure, because encrypting the same plaintext twice under the same key always produces the exact same ciphertext.

**Proof.**
Construct a PPT adversary $\mathcal{A}$ that picks two distinct equal-length plaintexts:
$$m_0^* \neq m_1^*$$
1. $\mathcal{A}$ queries its encryption oracle on $m_0^*$ and receives:
$$c_0 = \operatorname{Enc}(k, m_0^*)$$
2. $\mathcal{A}$ submits the challenge pair $(m_0^*, m_1^*)$ and receives:
$$c^* = \operatorname{Enc}(k, m_b^*)$$
3. $\mathcal{A}$ compares $c^*$ with $c_0$ and outputs:
$$\boxed{b' = \begin{cases} 0 & \text{if } c^* = c_0 \\ 1 & \text{otherwise} \end{cases}}$$

We evaluate $\mathcal{A}$'s output probability in both games:
- **In $G_0$ ($b = 0$):** because $\operatorname{Enc}$ is deterministic and uses the same key $k$, we always have $c^* = \operatorname{Enc}(k, m_0^*) = c_0$, so $\mathcal{A}$ always outputs $b' = 0$:
$$\Pr[G_0 = 1] = 0$$
- **In $G_1$ ($b = 1$):** $c^* = \operatorname{Enc}(k, m_1^*)$.
  Because $m_1^* \neq m_0^*$ and the scheme is correct ($\operatorname{Dec}(k, \operatorname{Enc}(k, m)) = m$), $\operatorname{Enc}(k, \cdot)$ must be injective for every fixed key $k$, so $c^* \neq c_0$ always holds and $\mathcal{A}$ always outputs $b' = 1$:
$$\Pr[G_1 = 1] = 1$$

Therefore, $\mathcal{A}$ runs in polynomial time (making just one encryption query) and achieves distinguishing advantage $1$:
$$\boxed{\operatorname{Adv}_{\mathcal A}^{\mathrm{CPA}}(\lambda) = |0 - 1| = 1}$$
Since $1$ is non-negligible, no deterministic encryption scheme can be CPA-secure; consequently, **$\operatorname{Enc}$ must be randomized** for CPA security. $\square$

### PRF-OTP Construction
To build a randomized, CPA-secure encryption scheme from any secure PRF family:
$$\mathcal F = \left\{ F_k : \{0,1\}^n \longrightarrow \{0,1\}^n \right\}_{k \in \{0,1\}^\lambda}$$
(with $n = n(\lambda) = \operatorname{poly}(\lambda)$ large enough that $2^{-n} = \operatorname{negl}(\lambda)$, e.g., $n \ge \lambda$), define $\Pi = (\operatorname{Enc}, \operatorname{Dec})$ over key space $\mathcal{K} = \{0,1\}^\lambda$, message space $\mathcal{M} = \{0,1\}^n$, and ciphertext space $\mathcal{C} = \{0,1\}^n \times \{0,1\}^n$:
- **Key generation:** sample a secret key $k \gets U_\lambda$.
- **Encryption (randomized):** given a message $m \in \{0,1\}^n$, sample a fresh random **nonce** $r \gets U_n$ (*number used once*, a one-time random string drawn independently for each encryption), compute the pseudorandom pad $F_k(r)$, and return:
$$\boxed{\operatorname{Enc}(k, m; r) = \big(r,\ F_k(r) \oplus m\big)}$$
- **Decryption (deterministic):** parse the ciphertext into two parts $c = (c_1, c_2) \in \{0,1\}^n \times \{0,1\}^n$ and recover the plaintext by computing:
$$\boxed{\operatorname{Dec}\big(k, (c_1, c_2)\big) = F_k(c_1) \oplus c_2}$$

![[CR_UNICO_prf_otp_construction.svg|600]]

**Correctness.**
For every $k \in \{0,1\}^\lambda$, every $m \in \{0,1\}^n$, and every nonce $r \in \{0,1\}^n$:
$$\begin{aligned} \operatorname{Dec}\big(k, \operatorname{Enc}(k, m; r)\big) &= \operatorname{Dec}\big(k, (r, F_k(r) \oplus m)\big) \\ &= F_k(r) \oplus \big(F_k(r) \oplus m\big) \\ &= \big(F_k(r) \oplus F_k(r)\big) \oplus m \\ &= 0^n \oplus m \\ &= \boxed{m} \end{aligned}$$
Thus decryption always recovers $m$. $\square$

### Proving CPA Security of PRF-OTP
We prove that if $\mathcal{F}$ is a secure PRF family (with $2^{-n} = \operatorname{negl}(\lambda)$), then the PRF-OTP scheme $\Pi = (\operatorname{Enc}, \operatorname{Dec})$ is CPA-secure.
We use a hybrid argument across four games:
$$\boxed{G_0 \approx_c H_0 \approx_s H_1 \approx_c G_1}$$
For each fixed challenge bit $b \in \{0,1\}$ (which fixes whether $m_0^*$ or $m_1^*$ is encrypted during the challenge phase of the CPA game):
- **$G_b = \operatorname{Game}^{\mathrm{cpa}}_{\Pi, \mathcal{A}}(\lambda, b)$ (Real game):** the challenger encrypts every query and the challenge $m_b^*$ using the PRF $F_k$ as $\big(r, F_k(r) \oplus m\big)$.
- **$H_b$ (Ideal hybrid game):** identical to $G_b$, except that $F_k$ is replaced by a uniformly random function $R \gets \mathcal{R}(n, n)$, so every encryption returns $\big(r, R(r) \oplus m\big)$.

We prove CPA security in two phases:
- **Phase 1:** prove $G_b \approx_c H_b$ for each fixed $b \in \{0,1\}$ by reduction to PRF security.
- **Phase 2:** prove $H_0 \approx_s H_1$ by bounding the probability of a nonce collision.

#### Phase 1: Computational Indistinguishability ($G_b \approx_c H_b$)
Assume $\mathcal{F}$ is a secure PRF family, and fix $b \in \{0,1\}$.
Suppose for contradiction that there exists a PPT CPA adversary $\mathcal{A}$ distinguishing $G_b$ from $H_b$ with non-negligible advantage:
$$\left|\Pr[G_b = 1] - \Pr[H_b = 1]\right| = \varepsilon(\lambda)$$

We construct a PPT distinguisher (reduction) $\mathcal{B}^{\mathcal{O}}(1^\lambda)$ against the PRF security of $\mathcal{F}$.
The PRF challenger $\mathcal{C}$ grants $\mathcal{B}$ oracle access to $\mathcal{O}$, where:
$$\mathcal O = F_k \qquad \text{or} \qquad \mathcal O = R$$
$\mathcal{B}$ runs $\mathcal{A}$ internally and answers its queries using $\mathcal{O}$:
1. **Ordinary encryption queries (before and after the challenge):** whenever $\mathcal{A}$ sends a plaintext $m \in \{0,1\}^n$, $\mathcal{B}$ samples a fresh nonce $r \gets U_n$, queries $z = \mathcal{O}(r)$ from $\mathcal{C}$, and returns:
$$\boxed{c = (r,\ z \oplus m)}$$
2. **Challenge phase:** when $\mathcal{A}$ submits $(m_0^*, m_1^*)$, $\mathcal{B}$ samples $r^* \gets U_n$, queries $z^* = \mathcal{O}(r^*)$, and returns $c^* = (r^*, z^* \oplus m_b^*)$ using the fixed bit $b$.
3. **Output:** when $\mathcal{A}$ outputs its guess bit $b'$, $\mathcal{B}$ forwards the exact same bit $b'$ to $\mathcal{C}$.

![[CR_UNICO_prf_otp_cpa_reduction.svg|640]]

From $\mathcal{A}$'s point of view, $\mathcal{B}$ perfectly simulates $G_b$ when $\mathcal{O} = F_k$ and perfectly simulates $H_b$ when $\mathcal{O} = R$; meanwhile, $\mathcal{B}$ interacts with $\mathcal{C}$ as a valid PRF distinguisher.
Because $\mathcal{B}$ outputs the same bit as $\mathcal{A}$, the output probabilities match identically in both worlds:
$$\boxed{\Pr\big[\mathcal B^{F_k}(1^\lambda) = 1\big] = \Pr[G_b = 1]}, \qquad \boxed{\Pr\big[\mathcal B^{R}(1^\lambda) = 1\big] = \Pr[H_b = 1]}$$
Computing $\mathcal{B}$'s PRF distinguishing advantage gives:
$$\begin{aligned} \operatorname{Adv}_{\mathcal B}^{\mathrm{PRF}}(\lambda) &= \Big|\Pr\big[\mathcal B^{F_k}(1^\lambda) = 1\big] - \Pr\big[\mathcal B^{R}(1^\lambda) = 1\big]\Big| \\ &= \big|\Pr[G_b = 1] - \Pr[H_b = 1]\big| \\ &= \boxed{\varepsilon(\lambda)} \end{aligned}$$
Since $\mathcal{B}$ runs the PPT adversary $\mathcal{A}$ once and performs only polynomially many oracle queries, uniform nonce samplings, and XOR operations, $\mathcal{B}$ is PPT.
Achieving a non-negligible advantage $\varepsilon(\lambda)$ contradicts the hypothesis that $\mathcal{F}$ is a secure PRF.
Consequently, for each fixed $b \in \{0,1\}$:
$$\boxed{G_b \approx_c H_b} \qquad \square$$

#### Phase 2: Statistical Indistinguishability ($H_0 \approx_s H_1$)
In both $H_0$ and $H_1$, every encryption uses the same uniformly random function $R \gets \mathcal{R}(n, n)$; the only difference between the two games is whether the challenge encrypts $m_0^*$ or $m_1^*$.
Because $R$ assigns independent uniform pads to distinct inputs, the adversary can learn information about $m_b^*$ only if the challenge nonce $r^*$ coincides with the nonce $r_i$ used in some ordinary encryption query (either before or after the challenge).

![[CR_UNICO_prf_otp_bad_event.svg|640]]

Let $q = q(\lambda) = \operatorname{poly}(\lambda)$ be an upper bound on the total number of encryptions (all ordinary encryption queries plus the challenge encryption).
Define the **bad event** that the challenge nonce $r^*$ collides with at least one ordinary query nonce $r_i$:
$$\boxed{\mathrm{BAD} := \big\{\exists i : r_i = r^*\big\}}$$

- **When $\mathrm{BAD}$ does not occur ($\overline{\mathrm{BAD}}$):** no ordinary encryption query ever uses $r^*$.
  Because $R$ is uniformly random and $r^*$ is distinct from every ordinary nonce, the challenge pad:
$$z^* = R(r^*) \sim U_n$$
  is completely uniform and independent of all other pads observed by $\mathcal{A}$.
  In the challenge ciphertext component:
$$c_2^* = z^* \oplus m_b^*$$
  once we fix the message $m_b^*$ and any target string $w \in \{0,1\}^n$, the only free random variable is the uniform pad $z^*$, and exactly one value ($z^* = w \oplus m_b^*$) produces $w$.
  Therefore, for every $w \in \{0,1\}^n$, the challenge distribution is identical regardless of $b$:
$$\begin{aligned} \Pr[c_2^* = w \mid \overline{\mathrm{BAD}},\, b = 0] &= 2^{-n} \\ \Pr[c_2^* = w \mid \overline{\mathrm{BAD}},\, b = 1] &= 2^{-n} \end{aligned}$$
  Thus, conditioned on $\overline{\mathrm{BAD}}$, the two games behave identically ($H_0 \equiv H_1$).

Because $H_0$ and $H_1$ can differ only when $\mathrm{BAD}$ occurs, their statistical distance—and hence the advantage of any adversary (even unbounded, as long as it makes at most $q$ queries)—is bounded by $\Pr[\mathrm{BAD}]$:
$$\boxed{\big|\Pr[H_0 = 1] - \Pr[H_1 = 1]\big| \le \operatorname{SD}(H_0; H_1) \le \Pr[\mathrm{BAD}]}$$

To bound $\Pr[\mathrm{BAD}]$, consider all $q$ nonces sampled independently from $U_n$.
For any specific pair of distinct indices $i < j$, the probability that $r_i$ and $r_j$ collide is $\Pr[r_i = r_j] = 2^{-n}$.
Counting all possible unordered pairs among the $q$ sampled nonces gives:
$$\binom{q}{2} = \frac{q(q - 1)}{2}$$
Applying the union bound over all pairs (since a collision with $r^*$ is a special case of *some* pair colliding):
$$\begin{aligned} \Pr[\mathrm{BAD}] &\le \Pr\big[\exists\, 1 \le i < j \le q : r_i = r_j\big] \\ &\le \sum_{1 \le i < j \le q} \Pr[r_i = r_j] \\ &= \boxed{\binom{q}{2} \cdot 2^{-n}} \end{aligned}$$
Since $q = \operatorname{poly}(\lambda)$ (so $\binom{q}{2} = \operatorname{poly}(\lambda)$) and $2^{-n} = \operatorname{negl}(\lambda)$ by hypothesis, closure of negligible functions under polynomial scaling yields:
$$\boxed{\Pr[\mathrm{BAD}] \le \operatorname{negl}(\lambda)}$$
Therefore:
$$\boxed{H_0 \approx_s H_1} \qquad \square$$

#### Combining the Hybrid Chain
Combining Phases 1 and 2 (using $H_0 \approx_s H_1 \implies H_0 \approx_c H_1$) gives the full chain:
$$\boxed{G_0 \approx_c H_0 \approx_s H_1 \approx_c G_1}$$
Applying the triangle inequality:
$$\begin{aligned} \big|\Pr[G_0 = 1] - \Pr[G_1 = 1]\big| &\le \underbrace{\big|\Pr[G_0 = 1] - \Pr[H_0 = 1]\big|}_{\text{PRF security}} + \underbrace{\big|\Pr[H_0 = 1] - \Pr[H_1 = 1]\big|}_{\text{Nonce collision bound}} + \underbrace{\big|\Pr[H_1 = 1] - \Pr[G_1 = 1]\big|}_{\text{PRF security}} \\ &\le \operatorname{negl}_0(\lambda) + \operatorname{negl}_{\mathrm{stat}}(\lambda) + \operatorname{negl}_1(\lambda) \\ &= \operatorname{negl}(\lambda) \end{aligned}$$
Since the sum of three negligible functions is negligible:
$$\boxed{\Pi \text{ is CPA-secure}} \qquad \blacksquare$$

## GGM Construction: Building a PRF from a PRG
So far we have assumed that secure PRFs exist without constructing one explicitly.
The **Goldreich–Goldwasser–Micali (GGM) construction** transforms any doubling pseudorandom generator:
$$G : \{0,1\}^\lambda \longrightarrow \{0,1\}^{2\lambda}$$
into a secure PRF family:
$$\mathcal F = \left\{ F_k : \{0,1\}^m \longrightarrow \{0,1\}^\lambda \right\}_{k \in \{0,1\}^\lambda}$$
for any polynomial input length $m = m(\lambda) = \operatorname{poly}(\lambda)$.
This completes the foundational theoretical chain:
$$\boxed{\text{OWF} \longrightarrow \text{PRG} \longrightarrow \text{PRF}}$$

> [!danger] Why two naive PRG-to-PRF ideas fail
> 1. **Precomputing one giant PRG output of length $2^m \cdot \lambda$:** stretch $k$ into a single long string $G'(k) \in \{0,1\}^{2^m \cdot \lambda}$ and use $x \in \{0,1\}^m$ as an index to select the $x$-th $\lambda$-bit block.
>    Why $2^m \cdot \lambda$ bits? Because an $m$-bit input $x$ has $2^m$ possible values, and each value needs its own $\lambda$-bit output block concatenated side by side (for example, when $m = 3$, there are $2^3 = 8$ blocks of $\lambda$ bits: $\text{block}(000) \parallel \text{block}(001) \parallel \cdots \parallel \text{block}(111)$).
>    As soon as $m = \lambda$, generating or indexing $2^\lambda \cdot \lambda$ bits takes **exponential time**, so $F_k$ is not efficiently computable.
> 2. **Evaluating $G$ directly on the input ($F_k(x) = G(x)$):** this ignores the secret key $k$ altogether, leaving a completely public deterministic function that anyone can evaluate and distinguish from a random function immediately.

Instead of building all $2^m$ outputs upfront, GGM splits the $2\lambda$-bit output of $G(s)$ into two $\lambda$-bit halves:
$$G(s) = \big(G_0(s),\ G_1(s)\big), \qquad G_0(s), G_1(s) \in \{0,1\}^\lambda$$
where $G_0(s)$ is the first $\lambda$ bits and $G_1(s)$ is the last $\lambda$ bits.
Starting from the root seed $k \in \{0,1\}^\lambda$, we iterate $G_0$ and $G_1$ down a conceptual binary tree of depth $m$, following the bits of the input $x = x_1 x_2 \cdots x_m \in \{0,1\}^m$ one bit at a time:
$$\boxed{F_k(x) = G_{x_m}\!\Big(G_{x_{m-1}}\!\big(\cdots G_{x_1}(k) \cdots\big)\Big)}$$
Crucially, evaluating $F_k(x)$ computes only the **single root-to-leaf path** specified by $x$, requiring only $m = \operatorname{poly}(\lambda)$ calls to $G$ (never materializing the $2^m$ leaves).

![[CR_UNICO_ggm_tree.svg|640]]

### Multiple-PRG Lemma
Before proving the security of the GGM PRF construction, we prove a helper lemma showing that polynomially many independent evaluations of a secure PRG remain computationally indistinguishable from independent uniform strings.
*(In the GGM proof below, we will need this lemma to replace polynomially many fresh PRG outputs with independent uniform strings simultaneously.)*

**Lemma statement.**
Let $G : \{0,1\}^\lambda \to \{0,1\}^{2\lambda}$ be a secure PRG.
Then, for every polynomial $t = t(\lambda) = \operatorname{poly}(\lambda)$:
$$\boxed{\big(G(k_1), G(k_2), \dots, G(k_t)\big) \approx_c \big(U_{2\lambda}, U_{2\lambda}, \dots, U_{2\lambda}\big)}$$
where $k_1, \dots, k_t \gets U_\lambda$ are sampled independently, and the $t$ copies of $U_{2\lambda}$ on the right-hand side are independent.

**Proof.**
We replace the $t$ PRG outputs with independent uniform $2\lambda$-bit strings one slot at a time via $t + 1$ hybrid distributions $H_0, H_1, \dots, H_t$:
$$\begin{aligned} H_0 &\equiv \big(G(k_1), G(k_2), \dots, G(k_t)\big) \\ H_1 &\equiv \big(U_{2\lambda}, G(k_2), \dots, G(k_t)\big) \\ H_i &\equiv \big(\underbrace{U_{2\lambda}, \dots, U_{2\lambda}}_{i \text{ copies}},\ G(k_{i+1}), \dots, G(k_t)\big) \\ H_t &\equiv \big(U_{2\lambda}, U_{2\lambda}, \dots, U_{2\lambda}\big) \end{aligned}$$
For every $i \in \{1, \dots, t\}$, adjacent hybrids $H_{i-1}$ and $H_i$ differ **only in slot $i$**: $H_{i-1}$ places $G(k_i)$ in slot $i$, whereas $H_i$ places an independent uniform string $u_i \gets U_{2\lambda}$ in slot $i$.

Assume for contradiction that there exists a PPT distinguisher $\mathcal{A}$ that distinguishes $H_0$ from $H_t$ with non-negligible advantage:
$$\varepsilon(\lambda) = \Big|\Pr\big[\mathcal A(H_0) = 1\big] - \Pr\big[\mathcal A(H_t) = 1\big]\Big|$$
*(Here `"= 1"` simply denotes $\mathcal{A}$ outputting bit $1$; because of the absolute value, it makes no difference whether $\mathcal{A}$ associates output $1$ with $H_0$ or with $H_t$.)*

We construct a PPT PRG distinguisher (reduction) $\mathcal{B}$ attacking $G$.
Given a single challenge $z \in \{0,1\}^{2\lambda}$ from the PRG challenger $\mathcal{C}$ (where either $z = G(k)$ for $k \gets U_\lambda$, or $z \gets U_{2\lambda}$):
1. Sample an index $I \gets \{1, \dots, t\}$ uniformly at random.
2. Sample $I - 1$ independent uniform strings $u_1, \dots, u_{I-1} \gets U_{2\lambda}$ for the left slots, and $t - I$ independent uniform seeds $k_{I+1}, \dots, k_t \gets U_\lambda$ for the right slots.
3. Assemble the $t$-tuple $\big(u_1, \dots, u_{I-1}, z, G(k_{I+1}), \dots, G(k_t)\big)$, pass it to $\mathcal{A}$, and forward $\mathcal{A}$'s output bit $b' \in \{0,1\}$ back to $\mathcal{C}$.

![[CR_UNICO_multi_prg_reduction.svg|640]]

Conditioned on $I = i$, $\mathcal{B}$ reproduces the adjacent hybrids exactly:
- If $z = G(k)$ with $k \gets U_\lambda$, the tuple is distributed identically to $H_{i-1}$ *(the index label $k_i$ is only a name: since all seeds are sampled independently and uniformly from $U_\lambda$, placing the challenger's uniform $k$ in slot $i$ yields the exact same distribution as $H_{i-1}$)*.
- If $z \gets U_{2\lambda}$, slot $i$ is also an independent uniform $2\lambda$-bit string, so the tuple is distributed identically to $H_i$.

For each $j \in \{0, 1, \dots, t(\lambda)\}$, define $p_j = \Pr[\mathcal{A}(H_j) = 1]$.
Applying the Law of Total Probability over the uniform choice of $I \gets \{1, \dots, t(\lambda)\}$ (where $\Pr[I = i] = \frac{1}{t(\lambda)}$):
$$\Pr\big[\mathcal B(G(U_\lambda)) = 1\big] = \frac{1}{t(\lambda)} \sum_{i=1}^{t(\lambda)} p_{i-1}, \qquad \Pr\big[\mathcal B(U_{2\lambda}) = 1\big] = \frac{1}{t(\lambda)} \sum_{i=1}^{t(\lambda)} p_i$$
Taking their difference, we factor out the constant $\frac{1}{t(\lambda)}$ and all intermediate terms cancel in a telescoping sum:
$$\begin{aligned} \operatorname{Adv}_{\mathcal B}^{G}(\lambda) &= \Big|\Pr\big[\mathcal B(G(U_\lambda)) = 1\big] - \Pr\big[\mathcal B(U_{2\lambda}) = 1\big]\Big| \\ &= \left|\frac{1}{t(\lambda)} \sum_{i=1}^{t(\lambda)} p_{i-1} - \frac{1}{t(\lambda)} \sum_{i=1}^{t(\lambda)} p_i\right| \\ &= \frac{1}{t(\lambda)} \left|\sum_{i=1}^{t(\lambda)} (p_{i-1} - p_i)\right| \\ &= \frac{|p_0 - p_t|}{t(\lambda)} \\ &= \boxed{\frac{\varepsilon(\lambda)}{t(\lambda)}} \end{aligned}$$

Because $t(\lambda) = \operatorname{poly}(\lambda)$, $\mathcal{B}$ samples at most $t(\lambda)$ strings, evaluates the polynomial-time generator $G$ at most $t(\lambda) - 1$ times, and runs $\mathcal{A}$ once; hence $\mathcal{B}$ is PPT.
Moreover, since $\varepsilon(\lambda)$ is non-negligible and $t(\lambda) = \operatorname{poly}(\lambda)$, the ratio $\frac{\varepsilon(\lambda)}{t(\lambda)}$ remains non-negligible (by closure of negligible functions under polynomial scaling), contradicting the hypothesis that $G$ is a secure PRG.
Therefore:
$$\boxed{H_0 \approx_c H_t} \qquad \square$$

### Proving Security of the GGM PRF Construction
We want to prove that given a secure length-doubling PRG:
$$G : \{0,1\}^\lambda \longrightarrow \{0,1\}^{2\lambda}$$
the GGM construction yields a secure PRF family:
$$F_k : \{0,1\}^m \longrightarrow \{0,1\}^\lambda$$
for any polynomial input length $m = m(\lambda) = \operatorname{poly}(\lambda)$, where:
$$\boxed{F_k(x) = G_{x_m}\!\Big(G_{x_{m-1}}\!\big(\cdots G_{x_1}(k) \cdots\big)\Big)}$$
(undistinguishable function add the random function circa c)
Fk circa c R

We prove security by **induction on the input length $m$** (the depth of the GGM tree), letting $P(i)$ denote the statement that the GGM construction is a secure PRF on $i$-bit inputs:

![[CR_UNICO_ggm_induction.svg|640]]

#### Base Case ($m = 1$)
For $m = 1$, the tree has depth $1$: there is a single seed $k \gets U_\lambda$ and only two possible inputs ($0$ and $1$):
$$\begin{aligned} F_k(0) &= G_0(k) \\ F_k(1) &= G_1(k) \end{aligned}$$
Even if the adversary $\mathcal{A}$ queries both inputs, the full truth table it can observe is:
- **Real world ($\mathcal{O} = F_k$):**
$$F_k(0) \parallel F_k(1) = G_0(k) \parallel G_1(k) = G(k)$$
- **Ideal world ($\mathcal{O} = R$):**
$$R(0) \parallel R(1) = r_0 \parallel r_1 \sim U_{2\lambda}$$

Because $G$ is a secure PRG:
$$G(U_\lambda) \approx_c U_{2\lambda}$$
no PPT adversary can distinguish the two worlds with more than **negligible** advantage.
Thus the base case $P(1)$ holds. $\square$

#### Inductive Step ($m - 1 \implies m$)
Assume by the inductive hypothesis $P(m - 1)$ that the GGM construction on $(m - 1)$-bit inputs, denoted $F'_k$, is a secure PRF:
$$F'_k : \{0,1\}^{m-1} \longrightarrow \{0,1\}^\lambda, \qquad \boxed{F'_k \approx_c R'}$$
where $R' \gets \mathcal{R}(m - 1, \lambda)$ is a uniformly random function.

Split every $m$-bit input to $F_k$ into two parts, written as $(x, y) \in \{0,1\} \times \{0,1\}^{m-1}$:
- $y \in \{0,1\}^{m-1}$: the path through the first $m - 1$ levels of the tree,
- $x \in \{0,1\}$: the last bit, which selects the final branch ($G_0$ or $G_1$).

With this notation, the $m$-bit GGM function can be written recursively as:
$$\boxed{F_k(x, y) = G_x\big(F'_k(y)\big)}$$
We must prove that $F_k$ is computationally indistinguishable from a uniformly random function $R \gets \mathcal{R}(m, \lambda)$:
$$\boxed{G_x\big(F'_k(y)\big) \approx_c R(x, y)}$$
To bridge the two, we introduce three games and prove two reductions:
$$\begin{aligned} \mathsf{Game}_0 &: G_x\big(F'_k(y)\big) \\ &\quad \downarrow\ \text{Reduction 1 — Inductive hypothesis} \\ \mathsf{Game}_1 &: G_x\big(R'(y)\big) \\ &\quad \downarrow\ \text{Reduction 2 — Multiple-PRG Lemma} \\ \mathsf{Game}_2 &: R(x, y) \end{aligned}$$

#### First Reduction: $\mathsf{Game}_0 \approx_c \mathsf{Game}_1$
We prove:
$$G_x\big(F'_k(y)\big) \approx_c G_x\big(R'(y)\big)$$
The only difference between $\mathsf{Game}_0$ and $\mathsf{Game}_1$ is the intermediate $\lambda$-bit seed fed into $G_x$: in $\mathsf{Game}_0$ it comes from the $(m - 1)$-bit PRF $F'_k(y)$, whereas in $\mathsf{Game}_1$ it comes from the truly random function $R'(y)$.

Assume for contradiction that there exists a PPT adversary $\mathcal{A}$ distinguishing $\mathsf{Game}_0$ from $\mathsf{Game}_1$ with non-negligible advantage:
$$\left|\Pr\big[\mathsf{Game}_0^{\mathcal A}(\lambda) = 1\big] - \Pr\big[\mathsf{Game}_1^{\mathcal A}(\lambda) = 1\big]\right| = \varepsilon(\lambda)$$
We construct a PPT reduction $\mathcal{B}^{\mathcal{O}}$ attacking the PRF security of $F'_k$.
The challenger $\mathcal{C}$ provides $\mathcal{B}$ with oracle access to $\mathcal{O} : \{0,1\}^{m-1} \to \{0,1\}^\lambda$, where:
$$\mathcal O = \begin{cases} F'_k & \text{Real world} \\ R' & \text{Random world} \end{cases}$$
Whenever $\mathcal{A}$ submits a query $(x, y) \in \{0,1\} \times \{0,1\}^{m-1}$:
1. $\mathcal{B}$ forwards only $y$ to its oracle $\mathcal{O}$ and receives $s = \mathcal{O}(y) \in \{0,1\}^\lambda$.
2. $\mathcal{B}$ evaluates $G_x(s) = G_x(\mathcal{O}(y))$ and returns it to $\mathcal{A}$.
3. When $\mathcal{A}$ outputs its decision bit $b' \in \{0,1\}$, $\mathcal{B}$ forwards the exact same $b'$ to $\mathcal{C}$.

![[CR_UNICO_ggm_red1.svg|640]]

Because $\mathcal{B}$ simulates $\mathsf{Game}_0$ perfectly when $\mathcal{O} = F'_k$ and $\mathsf{Game}_1$ perfectly when $\mathcal{O} = R'$, the output probabilities match identically:
$$\Pr\big[\mathcal B^{F'_k}(1^\lambda) = 1\big] = \Pr\big[\mathsf{Game}_0^{\mathcal A}(\lambda) = 1\big], \qquad \Pr\big[\mathcal B^{R'}(1^\lambda) = 1\big] = \Pr\big[\mathsf{Game}_1^{\mathcal A}(\lambda) = 1\big]$$
Therefore, $\mathcal{B}$'s PRF distinguishing advantage against $F'$ is:
$$\begin{aligned} \operatorname{Adv}^{\mathrm{PRF}}_{F'}(\mathcal B) &= \Big|\Pr\big[\mathcal B^{F'_k}(1^\lambda) = 1\big] - \Pr\big[\mathcal B^{R'}(1^\lambda) = 1\big]\Big| \\ &= \Big|\Pr\big[\mathsf{Game}_0^{\mathcal A}(\lambda) = 1\big] - \Pr\big[\mathsf{Game}_1^{\mathcal A}(\lambda) = 1\big]\Big| \\ &= \varepsilon(\lambda) \end{aligned}$$
Since $\mathcal{A}$ is PPT and $\mathcal{B}$ adds only one oracle query and one evaluation of $G$ per query of $\mathcal{A}$, $\mathcal{B}$ is PPT.
Achieving a non-negligible advantage $\varepsilon(\lambda)$ contradicts the inductive hypothesis that $F'_k$ is a secure PRF.
Hence:
$$\boxed{\mathsf{Game}_0 \approx_c \mathsf{Game}_1} \qquad \square$$

#### Second Reduction: $\mathsf{Game}_1 \approx_c \mathsf{Game}_2$
We now prove:
$$G_x\big(R'(y)\big) \approx_c R(x, y)$$
by reducing to the **Multiple-PRG Lemma**: for any polynomial $t = t(\lambda)$ and independently sampled uniform seeds $s_1, \dots, s_t \gets U_\lambda$:
$$\boxed{\big(G(s_1), \dots, G(s_t)\big) \approx_c \big(U_{2\lambda}^{(1)}, \dots, U_{2\lambda}^{(t)}\big)}$$

Although $y \in \{0,1\}^{m-1}$ has $2^{m-1}$ possible values, any PPT adversary $\mathcal{A}$ makes at most polynomially many queries $q(\lambda) = \operatorname{poly}(\lambda)$, so it can visit at most $q(\lambda)$ distinct prefixes $y$.
We therefore invoke the Multiple-PRG Lemma with:
$$\boxed{t(\lambda) = q(\lambda) = \operatorname{poly}(\lambda)}$$

Assume for contradiction that a PPT adversary $\mathcal{A}$ (making at most $q(\lambda)$ queries) distinguishes $\mathsf{Game}_1$ from $\mathsf{Game}_2$ with non-negligible advantage $\varepsilon(\lambda)$.
We construct a PPT distinguisher $\mathcal{B}$ against the Multiple-PRG Lemma.
Here the challenger $\mathcal{C}$ does not answer adaptive oracle queries; instead, $\mathcal{C}$ sends $\mathcal{B}$ a single vector of $q(\lambda)$ strings upfront:
$$(z_1, z_2, \dots, z_q), \qquad z_i \in \{0,1\}^{2\lambda}$$
drawn from one of two worlds:
- **Pseudorandom world:** $(z_1, \dots, z_q) = \big(G(s_1), \dots, G(s_q)\big)$ with independent uniform seeds $s_1, \dots, s_q \gets U_\lambda$.
- **Random world:** $(z_1, \dots, z_q) \gets (U_{2\lambda})^q$ independently and uniformly.

$\mathcal{B}$ splits each $2\lambda$-bit string $z_i$ into two $\lambda$-bit halves:
$$z_i = \underbrace{z_i^0}_{\lambda \text{ bits}} \parallel \underbrace{z_i^1}_{\lambda \text{ bits}}$$
In the pseudorandom world, $(z_i^0, z_i^1) = \big(G_0(s_i), G_1(s_i)\big)$ are the two children of a GGM node with uniform seed $s_i$; in the random world, $z_i^0$ and $z_i^1$ are two independent uniform $\lambda$-bit strings.

To answer $\mathcal{A}$'s adaptive queries consistently, $\mathcal{B}$ maintains an initially empty lookup table $T$ that maps each distinct prefix $y$ to an index $i \in \{1, \dots, q\}$ (so $y$ acts purely as a lookup index into the challenge vector).
Whenever $\mathcal{A}$ sends a query $(x, y) \in \{0,1\} \times \{0,1\}^{m-1}$:
1. If $y$ has never been queried before, assign it the next unused index $i$ and set $T[y] \gets i$.
2. Otherwise, retrieve its previously assigned index $i = T[y]$.
3. Return the $\lambda$-bit half $z_i^x$ to $\mathcal{A}$ (which equals $G_x(s_i)$ in the pseudorandom world, or an independent uniform string in $U_\lambda$ in the random world).

Once $\mathcal{A}$ outputs its decision bit $b'$, $\mathcal{B}$ forwards $b'$ to $\mathcal{C}$.

![[CR_UNICO_ggm_red2.svg|640]]

> [!example]- Quick trace of how $\mathcal{B}$ uses table $T$
> | Query $(x, y)$ | Table operation | Answer |
> | --- | --- | --- |
> | $(0, 101)$ | Assign $T[101] = 1$ | $z_1^0$ |
> | $(1, 011)$ | Assign $T[011] = 2$ | $z_2^1$ |
> | $(1, 101)$ | Retrieve $T[101] = 1$ | $z_1^1$ |
> | $(0, 110)$ | Assign $T[110] = 3$ | $z_3^0$ |
> | $(0, 101)$ | Retrieve $T[101] = 1$ | $z_1^0$ |

We check that $\mathcal{B}$ simulates both games identically:
- **Pseudorandom world $\big(z_i = G(s_i)\big)$:** every distinct prefix $y$ is bound via lazy sampling to an independent uniform seed $s_i \gets U_\lambda$, and repeated queries with the same $y$ reuse the same $s_i$, so $\mathcal{B}$ simulates $R'(y)$ exactly and returns:
$$\boxed{z_i^x = G_x(s_i) \equiv G_x\big(R'(y)\big)}$$
  which is **$\mathsf{Game}_1$**.
- **Random world $\big(z_i \gets U_{2\lambda}\big)$:** each pair splits into two independent uniform $\lambda$-bit strings:
$$z_i = \underbrace{z_i^0}_{\gets U_\lambda} \parallel \underbrace{z_i^1}_{\gets U_\lambda}$$
  Every distinct query $(x, y)$ receives a fresh independent uniform $\lambda$-bit output (even when $(0, y)$ and $(1, y)$ share the same prefix $y$, they receive the two independent halves $z_i^0$ and $z_i^1$), while repeating the same $(x, y)$ returns the exact same $z_i^x$.
  Thus $\mathcal{B}$ simulates a uniformly random function $R : \{0,1\}^m \to \{0,1\}^\lambda$ via lazy sampling, which is **$\mathsf{Game}_2$**.

Since both simulations are exact:
$$\begin{aligned} \Pr\big[\mathcal B(G(s_1), \dots, G(s_q)) = 1\big] &= \Pr\big[\mathsf{Game}_1^{\mathcal A}(\lambda) = 1\big] \\ \Pr\big[\mathcal B(U_{2\lambda}^{(1)}, \dots, U_{2\lambda}^{(q)}) = 1\big] &= \Pr\big[\mathsf{Game}_2^{\mathcal A}(\lambda) = 1\big] \end{aligned}$$
Consequently, $\mathcal{B}$'s distinguishing advantage against the Multiple-PRG Lemma is:
$$\begin{aligned} \operatorname{Adv}^{\mathrm{MultiPRG}}_G(\mathcal B) &= \Big|\Pr\big[\mathsf{Game}_1^{\mathcal A}(\lambda) = 1\big] - \Pr\big[\mathsf{Game}_2^{\mathcal A}(\lambda) = 1\big]\Big| \\ &= \varepsilon(\lambda) \end{aligned}$$
Because $\mathcal{B}$ runs $\mathcal{A}$ once and performs at most $q(\lambda) = \operatorname{poly}(\lambda)$ table lookups/insertions, $\mathcal{B}$ is PPT.
A non-negligible $\varepsilon(\lambda)$ contradicts the Multiple-PRG Lemma; hence:
$$\boxed{\mathsf{Game}_1 \approx_c \mathsf{Game}_2} \qquad \square$$

#### Combining the Steps and Concluding the Induction
Putting both reductions together gives:
$$\begin{array}{c} \mathsf{Game}_0 : \quad G_x\big(F'_k(y)\big) \\ \underbrace{\approx_c}_{\text{Inductive hypothesis}} \\ \mathsf{Game}_1 : \quad G_x\big(R'(y)\big) \\ \underbrace{\approx_c}_{\text{Multiple-PRG Lemma}} \\ \mathsf{Game}_2 : \quad R(x, y) \end{array}$$
Writing $p_i = \Pr[\mathsf{Game}_i^{\mathcal{A}}(\lambda) = 1]$ and applying the triangle inequality:
$$|p_0 - p_2| \le \underbrace{|p_0 - p_1|}_{\text{First reduction}} + \underbrace{|p_1 - p_2|}_{\text{Second reduction}}$$
Both terms are negligible, and the sum of two negligible functions is negligible, so:
$$\boxed{\mathsf{Game}_0 \approx_c \mathsf{Game}_2}$$
which establishes the inductive step:
$$\boxed{P(m - 1) \Longrightarrow P(m)}$$

Finally, because $m(\lambda) = \operatorname{poly}(\lambda)$, unrolling this induction across all levels incurs only a polynomial security loss: each additional level costs at most $q(\lambda)$ single-PRG hybrid transitions (via the Multiple-PRG Lemma), giving at most $m(\lambda) \cdot q(\lambda) = \operatorname{poly}(\lambda)$ single-PRG transitions overall.
A polynomial number of hybrid transitions preserves computational indistinguishability, proving that the GGM construction is a secure PRF. $\blacksquare$

## Pseudorandom Permutations (PRPs)
We previously studied PRFs, which in general need not be bijective and therefore cannot always be inverted (even given the secret key $k$).
In many constructions (such as block ciphers like AES and DES), we want keyed functions that remain computationally indistinguishable from truly random ones while also being **bijective and efficiently invertible** with the secret key.
To capture this, we introduce **pseudorandom permutations (PRPs)**.

Let $\mathcal{P}(n, n)$ be the set of all permutations (bijections) $P : \{0,1\}^n \to \{0,1\}^n$.
Its cardinality is:
$$\boxed{|\mathcal P(n, n)| = (2^n)!}$$
Let $n = n(\lambda) = \operatorname{poly}(\lambda)$, and consider a family of keyed functions:
$$\mathcal P = \left\{ P_k : \{0,1\}^n \longrightarrow \{0,1\}^n \right\}_{k \in \{0,1\}^\lambda}$$
We say that $\mathcal{P}$ is a **pseudorandom permutation (PRP)** if it satisfies three properties:
1. **Bijectivity:** for every key $k \in \{0,1\}^\lambda$, the function $P_k$ is a permutation (on the finite set $\{0,1\}^n$, injectivity implies bijectivity):
$$\forall x_1, x_2 \in \{0,1\}^n : \quad x_1 \neq x_2 \implies P_k(x_1) \neq P_k(x_2)$$
2. **Efficient computability and invertibility:** there exist deterministic polynomial-time algorithms computing both $P_k(x)$ and its inverse $P_k^{-1}(y)$ for every $k \in \{0,1\}^\lambda$ and every $x, y \in \{0,1\}^n$, satisfying:
$$\forall k \in \{0,1\}^\lambda,\ \forall x \in \{0,1\}^n : \quad P_k^{-1}\big(P_k(x)\big) = x$$
3. **Pseudorandomness:** for every PPT adversary $\mathcal{A}$, the following two games are computationally indistinguishable:
   - **Game 0 (Real):** sample $k \gets U_\lambda$ and provide oracle access to $\mathcal{O}(\cdot) = P_k(\cdot)$.
   - **Game 1 (Ideal):** sample a uniformly random permutation $P \gets \mathcal{P}(n, n)$ and provide oracle access to $\mathcal{O}(\cdot) = P(\cdot)$.

   Explicitly, every PPT adversary $\mathcal{A}$ must have negligible distinguishing advantage:
$$\boxed{\left|\Pr_{k \gets U_\lambda}\big[\mathcal A^{P_k(\cdot)}(1^\lambda) = 1\big] - \Pr_{P \gets \mathcal P(n, n)}\big[\mathcal A^{P(\cdot)}(1^\lambda) = 1\big]\right| \le \operatorname{negl}(\lambda)}$$

### Strong Pseudorandom Permutations (SPRPs)
A **Strong Pseudorandom Permutation (SPRP)** strengthens the PRP definition by giving the adversary oracle access to **both** the forward permutation and its inverse:
- **Game 0 (Real):** $\mathcal{O}_1 = P_k(\cdot)$ and $\mathcal{O}_2 = P_k^{-1}(\cdot)$.
- **Game 1 (Ideal):** $\mathcal{O}_1 = P(\cdot)$ and $\mathcal{O}_2 = P^{-1}(\cdot)$.

$\mathcal{P}$ is a secure **SPRP** if, for every PPT adversary $\mathcal{A}$:
$$\boxed{\left|\Pr_{k \gets U_\lambda}\big[\mathcal A^{P_k, P_k^{-1}}(1^\lambda) = 1\big] - \Pr_{P \gets \mathcal P(n, n)}\big[\mathcal A^{P, P^{-1}}(1^\lambda) = 1\big]\right| \le \operatorname{negl}(\lambda)}$$
Notice that $\text{SPRP} \implies \text{PRP}$ (any PRP adversary is a special case of an SPRP adversary that ignores the inverse oracle $\mathcal{O}_2$), whereas the converse does not hold in general ($\text{PRP} \nRightarrow \text{SPRP}$).

> [!info] Proving vs. disproving computational security
> - **To prove security**, we must show that *every* PPT adversary has negligible advantage:
> $$\forall \mathcal A \in \mathrm{PPT}, \quad \operatorname{Adv}_{\mathcal A}(\lambda) \le \operatorname{negl}(\lambda)$$
> - **To disprove security**, it suffices to construct a *single* PPT adversary with non-negligible advantage:
> $$\exists \mathcal A \in \mathrm{PPT} \quad \text{such that} \quad \operatorname{Adv}_{\mathcal A}(\lambda) \text{ is non-negligible}$$

### PRP/PRF Switching Lemma
We now prove that an ideal random function $R \gets \mathcal{R}(m, m)$ and an ideal random permutation $P \gets \mathcal{P}(m, m)$ have negligible statistical distance against any adversary making polynomially many queries.

**Lemma statement.**
Let $m = m(\lambda)$ be the block length, and sample:
$$R \gets \mathcal R(m, m), \qquad P \gets \mathcal P(m, m)$$
For every adversary $\mathcal{A}$—even a **computationally unbounded** one—that makes at most $q = q(\lambda)$ queries to its oracle:
$$\boxed{\operatorname{SD}\!\left(\mathcal A^{R(\cdot)}(1^\lambda),\ \mathcal A^{P(\cdot)}(1^\lambda)\right) \le \binom{q}{2} \cdot 2^{-m}}$$
In particular, whenever $q(\lambda) = \operatorname{poly}(\lambda)$ and $2^{-m} = \operatorname{negl}(\lambda)$, the two oracles are statistically indistinguishable ($R \approx_s P$).

**Proof.**
Without loss of generality, assume $\mathcal{A}$ makes at most $q$ **distinct** queries:
$$z_1, z_2, \dots, z_q \in \{0,1\}^m$$
(since both $R$ and $P$ are deterministic, repeating an earlier query adds no new information—$\mathcal{A}$ can simply record previous answers).

We implement both ideal oracles via **lazy sampling** and pair their executions using a **coupling**:
- Both worlds share the same uniform draw $w_i \gets U_m$ on each fresh query $z_i$ as long as no output repeats.
- Because a permutation is bijective and cannot output the same value twice, $P$ must exclude $\{w_1, \dots, w_{i-1}\}$: if $w_i$ collides with a previously sampled output, $R$ keeps $w_i$ while $P$ resamples uniformly from $\{0,1\}^m \setminus \{w_1, \dots, w_{i-1}\}$.

![[CR_UNICO_prp_prf_switching.svg|640]]

> [!example] Coupling trace: identical answers until the first collision
> In this $m = 3$ trace, both oracles return identical answers on the first three queries and diverge only on $z_4$, when the shared sample $011$ repeats $w_2$:
>
> | Query | Shared draw $w_i \gets U_3$ | Random function $R$ | Random permutation $P$ |
> | --- | --- | --- | --- |
> | $z_1$ | $101$ | $101$ | $101$ |
> | $z_2$ | $011$ | $011$ | $011$ |
> | $z_3$ | $110$ | $110$ | $110$ |
> | $z_4$ | $011$ | $011$ | Resample from unused, e.g. $000$ |

Define the **collision event** in the random-function world:
$$\mathrm{COL} := \left\{\exists\, 1 \le i < j \le q : R(z_i) = R(z_j)\right\}$$
Under the coupling, $\mathcal{A}^R$ and $\mathcal{A}^P$ receive identical transcripts whenever $\mathrm{COL}$ does not occur, so their outputs can differ only if $\mathrm{COL}$ occurs:
$$\begin{aligned} \operatorname{SD}\big(\mathcal A^R, \mathcal A^P\big) &\le \Pr\big[\mathcal A^R \neq \mathcal A^P\big] \\ &\le \Pr[\mathrm{COL}] \end{aligned}$$

To bound $\Pr[\mathrm{COL}]$, let $\mathrm{COL}_i$ be the event that the $i$-th output $w_i \gets U_m$ collides with one of the previous $i - 1$ outputs $\{w_1, \dots, w_{i-1}\}$.
Since $\{w_1, \dots, w_{i-1}\}$ contains at most $i - 1$ distinct values:
$$\Pr[\mathrm{COL}_i] \le \frac{i - 1}{2^m}$$
Applying the union bound over all $q$ queries (using the identity $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$ with $n = q - 1$, which counts all unordered pairs among $q$ queries):
$$\begin{aligned} \Pr[\mathrm{COL}] &= \Pr\!\left[\bigcup_{i=1}^{q} \mathrm{COL}_i\right] \\ &\le \sum_{i=1}^{q} \Pr[\mathrm{COL}_i] \\ &\le \sum_{i=1}^{q} \frac{i - 1}{2^m} \\ &= \frac{1}{2^m} \sum_{i=1}^{q} (i - 1) \\ &= \frac{q(q - 1)}{2} \cdot 2^{-m} \\ &= \binom{q}{2} \cdot 2^{-m} \end{aligned}$$
Therefore:
$$\boxed{\operatorname{SD}\big(\mathcal A^R, \mathcal A^P\big) \le \Pr[\mathrm{COL}] \le \binom{q}{2} \cdot 2^{-m} \le q^2 \cdot 2^{-m}}$$
When $q(\lambda) = \operatorname{poly}(\lambda)$ and $2^{-m} = \operatorname{negl}(\lambda)$, their product is negligible, proving:
$$\boxed{R \approx_s P} \qquad \square$$

**Corollary: every secure PRP is also a secure PRF.**
Suppose $\mathcal{P}$ is a secure PRP with block length $m$ large enough that $2^{-m} = \operatorname{negl}(\lambda)$.
Combining PRP security with the Switching Lemma ($P \approx_s R \implies P \approx_c R$):
$$\underbrace{P_k \approx_c P}_{\text{PRP security}} \qquad \text{and} \qquad \underbrace{P \approx_s R}_{\text{Switching Lemma}}$$
By transitivity of computational indistinguishability:
$$\boxed{P_k \approx_c R}$$
Hence every secure PRP with sufficiently large block length is also a secure PRF. $\square$

### Luby–Rackoff: Constructing a Secure PRP from a Secure PRF
By the Switching Lemma, a secure PRF already looks indistinguishable from a random permutation when the block length is large enough; however, it still lacks the two structural properties of a PRP:
- **Bijectivity**,
- **Efficient invertibility** (using the secret key).

To add invertibility without requiring the underlying function to be invertible, we use **Feistel networks**.
First, ignore keys and let:
$$F : \{0,1\}^n \longrightarrow \{0,1\}^n$$
be **any** function (not necessarily invertible—it could even be a constant function).
We build a permutation on doubled block length:
$$\psi_F : \{0,1\}^{2n} \longrightarrow \{0,1\}^{2n}$$
by splitting the $2n$-bit input into two $n$-bit halves $(x, y) \in \{0,1\}^n \times \{0,1\}^n$ and defining the **one-round Feistel function** as:
$$\boxed{\psi_F(x, y) = \big(y,\ x \oplus F(y)\big)}$$
Writing the output pair as $(x', y')$:
$$\begin{cases} x' = y \\ y' = x \oplus F(y) \end{cases}$$

![[CR_UNICO_feistel_one_round.svg|540]]

**Invertibility and bijectivity.**
Define the candidate inverse $\psi_F^{-1} : \{0,1\}^{2n} \to \{0,1\}^{2n}$ by:
$$\boxed{\psi_F^{-1}(x', y') = \big(y' \oplus F(x'),\ x'\big)}$$
Crucially, computing $\psi_F^{-1}$ only evaluates $F$ in the **forward** direction (it never needs $F^{-1}$).
Composing $\psi_F^{-1}$ with $\psi_F$ recovers $(x, y)$ via XOR cancellation:
$$\begin{aligned} \psi_F^{-1}\big(\psi_F(x, y)\big) &= \psi_F^{-1}\big(y,\ x \oplus F(y)\big) \\ &= \big((x \oplus F(y)) \oplus F(y),\ y\big) \\ &= (x, y) \end{aligned}$$
Because $\psi_F$ is invertible on the finite set $\{0,1\}^{2n}$, it is bijective—hence a permutation—for every function $F$. $\square$

**Multi-round Feistel networks.**
One round is not pseudorandom (its left output half $x' = y$ directly exposes the right input half), so we compose $r$ rounds using independent keyed functions from a secure PRF family $\mathcal{F} = \{F_k\}_{k \in \{0,1\}^\lambda}$ with independent keys:
$$k_1, k_2, \dots, k_r \gets U_\lambda$$
The **$r$-round Feistel network** is defined by function composition (applying the rightmost round $\psi_{F_{k_1}}$ first and feeding its output into each subsequent round to the left):
$$\boxed{\Psi_{k_1, \dots, k_r} = \psi_{F_{k_r}} \circ \cdots \circ \psi_{F_{k_1}}}$$
Since any composition of bijections is a bijection, $\Psi_{k_1, \dots, k_r}$ remains a permutation and is efficiently invertible by applying the inverse rounds in reverse order ($\psi_{F_{k_1}}^{-1} \circ \cdots \circ \psi_{F_{k_r}}^{-1}$).

### Luby–Rackoff Theorem: 3 Rounds (PRP) vs. 4 Rounds (SPRP)
Assuming $\mathcal{F}$ is a secure PRF family (with $2^{-n} = \operatorname{negl}(\lambda)$), $3$ independent Feistel rounds yield a secure **PRP**, and $4$ independent Feistel rounds yield a secure **SPRP**.

We prove the **3-round PRP theorem**, showing that:
$$\boxed{\Psi_{k_1, k_2, k_3} \approx_c P}$$
where $P \gets \mathcal{P}(2n, 2n)$ is a uniformly random permutation over $\{0,1\}^{2n}$.
To structure the proof, define four oracle systems:
- **$T$:** the real $3$-round Feistel network with independently keyed PRFs ($\Psi_{k_1, k_2, k_3} = \psi_{F_{k_3}} \circ \psi_{F_{k_2}} \circ \psi_{F_{k_1}}$).
- **$S$:** a $3$-round Feistel network with three independent uniformly random functions $F'', F, F' \gets \mathcal{R}(n, n)$ ($\psi_{F'} \circ \psi_F \circ \psi_{F''}$).
- **$R$:** a uniformly random function $R \gets \mathcal{R}(2n, 2n)$.
- **$P$:** a uniformly random permutation $P \gets \mathcal{P}(2n, 2n)$.

We establish the chain:
$$\boxed{T \approx_c S \approx_s R \approx_s P}$$
so that transitivity yields $T \approx_c P$.

![[CR_UNICO_luby_rackoff_chain.svg|640]]

Before proving the $3$-round step $S \approx_s R$, we first prove an intermediate lemma for a **2-round** ideal Feistel system $S_2 = \psi_{F'} \circ \psi_F$ (distinct from the $3$-round system $S = S_2 \circ \psi_{F''}$) under an extra $y$-uniqueness condition.

#### Lemma: Two-Round Feistel under $y$-Uniqueness ($S_2 \approx_s R$)
Given $q$ queries $(x_1, y_1), \dots, (x_q, y_q) \in \{0,1\}^n \times \{0,1\}^n$, we say the queries are **$y$-unique** if all right halves are pairwise distinct:
$$\forall i \neq j : \quad y_i \neq y_j$$
(Notice that this is stronger than merely asking for distinct pairs $(x_i, y_i) \neq (x_j, y_j)$.)

Sample two independent uniformly random functions $F, F' \gets \mathcal{R}(n, n)$, and compare two oracle systems over $\{0,1\}^{2n}$:
- **System $S_2$ (Two-round ideal Feistel):**
$$\begin{aligned} S_2(x, y) &= \psi_{F'}\big(\psi_F(x, y)\big) \\ &= \Big(x \oplus F(y),\ y \oplus F'\big(x \oplus F(y)\big)\Big) \end{aligned}$$
  For the $i$-th query $(x_i, y_i)$, write the $2n$-bit output as $(u_i, v_i) \in \{0,1\}^n \times \{0,1\}^n$:
  - $u_i = x_i \oplus F(y_i)$ is the output of the **first** round (which becomes the input to $F'$ in the second round),
  - $v_i = y_i \oplus F'(u_i) = y_i \oplus F'(x_i \oplus F(y_i))$ is the output of the **second** round.
- **System $R$ (Random function):** $R \gets \mathcal{R}(2n, 2n)$.

**Lemma statement.**
For every (even computationally unbounded) adversary $\mathcal{A}$ making at most $q = q(\lambda)$ adaptive **$y$-unique** queries:
$$\boxed{\operatorname{SD}\!\left(\mathcal A^{S_2},\ \mathcal A^R\right) \le \binom{q}{2} \cdot 2^{-n}}$$
In particular, when $q(\lambda) = \operatorname{poly}(\lambda)$ and $2^{-n} = \operatorname{negl}(\lambda)$, we obtain $S_2 \approx_s R$.

**Proof.**
Define $q + 1$ hybrid experiments $H_0, H_1, \dots, H_q$ fixed at the start of the game: in hybrid $H_i$, the challenger answers the **first $i$ queries** using the two-round Feistel oracle $S_2$ and the **remaining $q - i$ queries** using the random function $R$.
Thus $H_0 \equiv \mathcal{A}^R$ and $H_q \equiv \mathcal{A}^{S_2}$.

![[CR_UNICO_feistel_two_round_hybrids.svg|640]]

Adjacent hybrids $H_{i-1}$ and $H_i$ behave identically on every query except the $i$-th query $(x_i, y_i)$:
- **In $H_i$ (uses $S_2$ on query $i$):** the answer is $\big(x_i \oplus F(y_i),\ y_i \oplus F'(x_i \oplus F(y_i))\big)$.
  Because the queries are **$y$-unique**, $y_i$ has never been queried before, so $F(y_i)$ is a fresh uniform $n$-bit value independent of all previous answers; we can replace $F(y_i)$ with a fresh uniform $r \gets U_n$.
- **In $H_{i-1}$ (uses $R$ on query $i$):** since $y$-uniqueness implies $(x_i, y_i)$ is distinct from all earlier queries, $R(x_i, y_i)$ is a fresh uniform $2n$-bit string, which can be written equivalently as $(x_i \oplus r,\ y_i \oplus r')$ for independent uniform $r, r' \gets U_n$.

Comparing the $i$-th output $(u_i, v_i)$ in both hybrids (with $u_i = x_i \oplus r$):
$$\begin{aligned} H_{i-1} &: \quad (x_i \oplus r,\ y_i \oplus r') \\ H_i &: \quad \big(x_i \oplus r,\ y_i \oplus F'(x_i \oplus r)\big) \end{aligned}$$
Define the bad event that the first-round output $u_i$ collides with an earlier first-round output $u_j$:
$$\mathrm{BAD}_i := \left\{\exists j < i : u_i = u_j\right\}$$
- **If $\overline{\mathrm{BAD}_i}$ occurs:** $u_i$ was never previously fed into $F'$, so $F'(u_i)$ is a fresh independent uniform string in $U_n$ just like $r'$; hence $H_{i-1}$ and $H_i$ produce **identical** distributions.
- **If $\mathrm{BAD}_i$ occurs ($u_i = u_j$ for some $j < i$):** in $H_i$, $F'(u_i) = F'(u_j)$ is reused and cancels under XOR, forcing $v_i \oplus v_j = y_i \oplus y_j \neq 0^n$ (in particular $v_i \neq v_j$ deterministically), whereas in $H_{i-1}$ the fresh uniform $r'$ imposes no such constraint on $v_i = y_i \oplus r'$.

Because $r \gets U_n$ is fresh and independent of the previous $i - 1$ values $u_1, \dots, u_{i-1}$, for each fixed $j < i$ we have $\Pr[u_i = u_j] = \Pr[x_i \oplus r = u_j] = 2^{-n}$.
By coupling and the union bound:
$$\operatorname{SD}(H_{i-1}, H_i) \le \Pr[\mathrm{BAD}_i] \le \sum_{j=1}^{i-1} \frac{1}{2^n} = \frac{i - 1}{2^n}$$
Applying the triangle inequality across all $q$ hybrid transitions:
$$\begin{aligned} \operatorname{SD}\big(\mathcal A^R, \mathcal A^{S_2}\big) &= \operatorname{SD}(H_0, H_q) \\ &\le \sum_{i=1}^{q} \operatorname{SD}(H_{i-1}, H_i) \\ &\le \sum_{i=1}^{q} \frac{i - 1}{2^n} \\ &= \frac{1}{2^n} \sum_{i=1}^{q} (i - 1) \\ &= \frac{q(q - 1)}{2} \cdot 2^{-n} \\ &= \binom{q}{2} \cdot 2^{-n} \\ &\le q^2 \cdot 2^{-n} \end{aligned}$$
Since $q(\lambda) = \operatorname{poly}(\lambda)$ and $2^{-n} = \operatorname{negl}(\lambda)$:
$$\boxed{S_2 \approx_s R} \qquad \square$$

#### Step 2: Three-Round Random Feistel ($S \approx_s R$)
The PRP security game does **not** force the adversary's queries to be $y$-unique.
To remove that restriction, we prepend a **preliminary Feistel round** $\psi_{F''}$ before the two-round system $S_2 = \psi_{F'} \circ \psi_F$, obtaining $S = \psi_{F'} \circ \psi_F \circ \psi_{F''}$ with three independent random functions $F'', F, F' \gets \mathcal{R}(n, n)$.

Let $\mathcal{A}$ be any (even unbounded) adversary making at most $q = \operatorname{poly}(\lambda)$ distinct queries $(x_1, y_1), \dots, (x_q, y_q)$ (with $(x_i, y_i) \neq (x_j, y_j)$ for all $i \neq j$, since both $S$ and $R$ are deterministic).
The preliminary round transforms each query $(x_i, y_i)$ into:
$$(x_i'', y_i'') = \big(y_i,\ x_i \oplus F''(y_i)\big)$$
Define the event that the outputs of this preliminary round are $y$-unique:
$$\mathrm{UNIQUE} := \left\{\forall i \neq j : y_i'' \neq y_j''\right\}$$
Fix any pair of distinct queries $i < j$ (so $(x_i, y_i) \neq (x_j, y_j)$).
There are two cases:
1. **$y_i = y_j$:** then necessarily $x_i \neq x_j$.
   Since $F''$ is deterministic, $F''(y_i) = F''(y_j)$, so $y_i'' = x_i \oplus F''(y_i) \neq x_j \oplus F''(y_j) = y_j''$, giving $\Pr[y_i'' = y_j''] = 0$.
2. **$y_i \neq y_j$:** the collision condition $y_i'' = y_j''$ is equivalent to:
$$F''(y_i) \oplus F''(y_j) = x_i \oplus x_j$$
   Because $y_i \neq y_j$ and $F'' \gets \mathcal{R}(n, n)$ is uniformly random, $F''(y_i)$ and $F''(y_j)$ are independent uniform $n$-bit strings, so their XOR $F''(y_i) \oplus F''(y_j)$ is uniform over $\{0,1\}^n$ and equals the fixed string $x_i \oplus x_j$ with exact probability $2^{-n}$.

Combining both cases:
$$\Pr[y_i'' = y_j''] = \begin{cases} 0 & \text{if } y_i = y_j \\ 2^{-n} & \text{if } y_i \neq y_j \end{cases}$$
so $\Pr[y_i'' = y_j''] \le 2^{-n}$ in every case.
Applying the union bound over all $\binom{q}{2}$ pairs $1 \le i < j \le q$:
$$\Pr[\neg \mathrm{UNIQUE}] = \Pr\big[\exists\, 1 \le i < j \le q : y_i'' = y_j''\big] \le \sum_{1 \le i < j \le q} \Pr[y_i'' = y_j''] \le \binom{q}{2} \cdot 2^{-n}$$

Conditioned on $\mathrm{UNIQUE}$, the inputs $(x_i'', y_i'')$ entering the last two rounds $S_2 = \psi_{F'} \circ \psi_F$ are $y$-unique, so the Two-Round Lemma applies (even for adaptive adversaries, yielding the same bound):
$$\begin{aligned} \operatorname{SD}\big(\mathcal A^S, \mathcal A^R\big) &\le \underbrace{\Pr[\neg \mathrm{UNIQUE}]}_{\text{Preliminary round}} + \underbrace{\binom{q}{2} \cdot 2^{-n}}_{\text{Two-round lemma}} \\ &\le 2\binom{q}{2} \cdot 2^{-n} \\ &\le 2q^2 \cdot 2^{-n} \\ &= \operatorname{negl}(\lambda) \end{aligned}$$
Therefore:
$$\boxed{S \approx_s R} \qquad \square$$

#### Step 1: Replacing PRFs with Random Functions ($T \approx_c S$)
We now show that replacing the three keyed PRFs in $T$ with three independent random functions in $S$ is computationally indistinguishable:
$$\underbrace{\psi_{F_{k_3}} \circ \psi_{F_{k_2}} \circ \psi_{F_{k_1}}}_{T} \approx_c \underbrace{\psi_{F'} \circ \psi_F \circ \psi_{F''}}_{S}$$
Assuming $\mathcal{F} = \{F_k\}$ is a secure PRF family ($F_k \approx_c R$), define four hybrid systems $T_0, T_1, T_2, T_3$ that replace one round function at a time:

| Hybrid | First round | Second round | Third round |
| --- | --- | --- | --- |
| $T_0 \equiv T$ | $F_{k_1}$ | $F_{k_2}$ | $F_{k_3}$ |
| $T_1$ | $F''$ | $F_{k_2}$ | $F_{k_3}$ |
| $T_2$ | $F''$ | $F$ | $F_{k_3}$ |
| $T_3 \equiv S$ | $F''$ | $F$ | $F'$ |

We prove $T_0 \approx_c T_1 \approx_c T_2 \approx_c T_3$ by contradiction, using a PPT PRF reduction $\mathcal{B}^{\mathcal{O}}$ for each adjacent pair (where $\mathcal{C}$ provides $\mathcal{O} = F_k$ in the real world or $\mathcal{O} = R$ in the random world):
- **$T_0 \approx_c T_1$:** assume a PPT adversary $\mathcal{A}$ distinguishes $T_0$ from $T_1$ with non-negligible advantage.
  $\mathcal{B}$ samples $k_2, k_3 \gets U_\lambda$ itself and places its challenge oracle $\mathcal{O}$ in Round $1$.
  On each query $(x, y)$ from $\mathcal{A}$, $\mathcal{B}$ computes $\psi_{F_{k_3}} \circ \psi_{F_{k_2}} \circ \psi_{\mathcal{O}}(x, y)$:
$$\begin{aligned} u &= x \oplus \mathcal O(y) && \text{(Round 1)} \\ v &= y \oplus F_{k_2}(u) && \text{(Round 2)} \\ w &= u \oplus F_{k_3}(v) && \text{(Round 3)} \end{aligned}$$
  and returns $(v, w)$ to $\mathcal{A}$, finally forwarding $\mathcal{A}$'s guess bit $b'$ to $\mathcal{C}$.
  When $\mathcal{O} = F_k$, $\mathcal{B}$ simulates $T_0$ identically; when $\mathcal{O} = F''$, $\mathcal{B}$ simulates $T_1$ identically.
  Since $\mathcal{B}$ is PPT and inherits $\mathcal{A}$'s non-negligible advantage, this contradicts PRF security of $\mathcal{F}$; hence $T_0 \approx_c T_1$.
- **$T_1 \approx_c T_2$:** $\mathcal{B}$ simulates Round $1$'s random function $F''$ via **lazy sampling** (maintaining a lookup table for queried $y$ values), places its oracle $\mathcal{O}$ in Round $2$ (querying $\mathcal{O}(u)$), and samples $k_3 \gets U_\lambda$ for Round $3$:
$$\begin{aligned} u &= x \oplus F''(y) \\ v &= y \oplus \mathcal O(u) \\ w &= u \oplus F_{k_3}(v) \end{aligned}$$
  By the same contradiction against PRF security, $T_1 \approx_c T_2$.
- **$T_2 \approx_c T_3$:** $\mathcal{B}$ simulates both $F''$ (Round $1$) and $F$ (Round $2$) via two independent lazy-sampling tables, and places its oracle $\mathcal{O}$ in Round $3$:
$$\begin{aligned} u &= x \oplus F''(y) \\ v &= y \oplus F(u) \\ w &= u \oplus \mathcal O(v) \end{aligned}$$
  By the same contradiction against PRF security, $T_2 \approx_c T_3$.

Applying the triangle inequality for every PPT adversary $\mathcal{A}$:
$$\begin{aligned} \Big|\Pr\big[\mathcal A^{T_0} = 1\big] - \Pr\big[\mathcal A^{T_3} = 1\big]\Big| &\le \sum_{i=1}^{3} \Big|\Pr\big[\mathcal A^{T_{i-1}} = 1\big] - \Pr\big[\mathcal A^{T_i} = 1\big]\Big| \\ &\le \operatorname{negl}_1(\lambda) + \operatorname{negl}_2(\lambda) + \operatorname{negl}_3(\lambda) \\ &= \operatorname{negl}(\lambda) \end{aligned}$$
Therefore:
$$\boxed{T \approx_c S} \qquad \square$$

#### Step 3: Random Function to Random Permutation ($R \approx_s P$)
Applying the **PRP/PRF Switching Lemma** directly to $R \gets \mathcal{R}(2n, 2n)$ and $P \gets \mathcal{P}(2n, 2n)$ over $2n$-bit blocks:
$$\begin{aligned} \operatorname{SD}\big(\mathcal A^R, \mathcal A^P\big) &\le \binom{q}{2} \cdot 2^{-2n} \\ &\le q^2 \cdot 2^{-2n} \\ &= \operatorname{negl}(\lambda) \end{aligned}$$

Combining Steps 1, 2, and 3 (since $\approx_s \implies \approx_c$):
$$\boxed{T \approx_c S \approx_s R \approx_s P}$$
By transitivity of computational indistinguishability:
$$\boxed{T \approx_c P} \qquad \blacksquare$$

> [!attention] 4-round SPRP proof
> The $4$-round **SPRP** proof is marked as **priority D** and can be revisited later.

## Modes of Operation (Domain Extension)

**Modes of operation** (also called **domain extension** schemes) specify how to build a symmetric-key encryption scheme from a fixed-length primitive such as a PRP or PRF:
$$F_k : \{0,1\}^n \to \{0,1\}^n$$
Using a block primitive directly has two fundamental limitations:
- **Fixed input length:** $F_k$ only accepts single $n$-bit blocks.
- **Determinism:** applying a deterministic permutation directly to a plaintext cannot be CPA-secure, because identical messages (or messages queried to the encryption oracle) always produce identical ciphertexts, leaking plaintext equality.

To extend the domain to arbitrarily long messages, we split the plaintext into $t$ blocks of equal length $n$:
$$m = m_1 \parallel m_2 \parallel \cdots \parallel m_t, \qquad m_i \in \{0,1\}^n, \quad t = \operatorname{poly}(\lambda)$$
An encryption scheme supporting arbitrary polynomial block lengths $t$ is called **variable input length (VIL)**.
In the **VIL-CPA** security game, the adversary may query encryption oracle messages of different lengths, whereas the two challenge messages $m_0^*, m_1^*$ must have the **same length** ($t^*$ blocks):
$$|m_0^*| = |m_1^*| = t^* \cdot n$$
Without this restriction, an adversary could trivially distinguish the two challenge plaintexts just by inspecting the ciphertext length.

Below we review five classical modes of operation.

### 1. Electronic Codebook (ECB)

In **ECB** mode, Alice splits the message into $n$-bit blocks and encrypts each block independently using a PRP $F_k : \{0,1\}^n \to \{0,1\}^n$.
For every $i \in \{1, \ldots, t\}$:
$$\boxed{c_i = F_k(m_i)}$$
Alice outputs $c = (c_1, \ldots, c_t)$.

Because $F_k$ is a PRP, Bob decrypts each block using the inverse permutation $F_k^{-1}$:
$$\boxed{m_i = F_k^{-1}(c_i)}$$
Correctness follows immediately from invertibility:
$$F_k^{-1}(c_i) = F_k^{-1}(F_k(m_i)) = m_i$$

**Security flaw:** because ECB is deterministic and processes every block independently, equal plaintext blocks always map to equal ciphertext blocks ($m_i = m_j \implies c_i = c_j$), and encrypting the same message twice produces the exact same ciphertext.
Consequently, ECB is **not CPA-secure** (and should never be used in practice), even though both encryption and decryption are fully parallelizable.

### 2. Cipher Block Chaining (CBC)

In **CBC** mode, the encryption of each block is chained to the previous ciphertext block so that identical plaintext blocks no longer map to identical ciphertext blocks.

![[CR_UNICO_ecb_vs_cbc.svg|660]]

Alice first samples a uniform random string $r \gets U_n$ and sets $c_0 = r$.
This value $c_0 = r$ is called the **initialization vector (IV)**: it is sent publicly as part of the ciphertext, whereas the key $k$ remains secret.
For every $i \in \{1, \ldots, t\}$, Alice computes:
$$\boxed{c_i = F_k(m_i \oplus c_{i-1})}$$
and returns the ciphertext:
$$c = (c_0, c_1, \ldots, c_t)$$

Because $m_i$ is fed inside $F_k$, CBC requires $F_k$ to be a secure **PRP** (so $F_k^{-1}$ exists).
To decrypt, Bob computes for every $i \in \{1, \ldots, t\}$:
$$\boxed{m_i = c_{i-1} \oplus F_k^{-1}(c_i)}$$
Correctness holds for every block $i$:
$$\begin{aligned}
c_{i-1} \oplus F_k^{-1}(c_i) &= c_{i-1} \oplus F_k^{-1}\big(F_k(m_i \oplus c_{i-1})\big) \\
&= c_{i-1} \oplus m_i \oplus c_{i-1} \\
&= m_i
\end{aligned}$$

**Parallelism:**
- **Encryption is sequential**, because computing $c_i$ requires the previous ciphertext block $c_{i-1}$.
- **Decryption is parallelizable**, because once Bob receives $(c_0, c_1, \ldots, c_t)$, every block $c_{i-1} \oplus F_k^{-1}(c_i)$ can be evaluated independently.

**Security intuition:**
First, because $F$ is a secure **PRP**, we replace $F_k$ with a truly random permutation $P \gets \mathcal{P}(n)$.
Next, by the **PRP/PRF switching lemma**, we replace $P$ with a truly random function $R \gets \mathcal{R}(n, n)$ at a negligible statistical cost for polynomially many blocks, giving:
$$c_i = R(m_i \oplus c_{i-1})$$
By **lazy sampling**, every time $R$ is queried on a fresh input $m_i \oplus c_{i-1}$, it returns a new independent uniform string in $\{0,1\}^n$.
Over polynomially many blocks, the probability of an input collision $m_i \oplus c_{i-1} = m_j \oplus c_{j-1}$ is negligible, so all ciphertext blocks look uniformly random.
Crucially, a fresh random IV $c_0 = r \gets U_n$ must be sampled *independently for each encryption* (and *after* the message is chosen), so that an adversary cannot adaptively choose a plaintext block $m_1$ based on a predictable IV to force an input collision.

### 3. Cipher Feedback (CFB)

In **CFB** mode, Alice again samples a random public IV $c_0 = r \gets U_n$, and for every $i \in \{1, \ldots, t\}$ computes:
$$\boxed{c_i = F_k(c_{i-1}) \oplus m_i}$$
returning $c = (c_0, c_1, \ldots, c_t)$.

![[CR_UNICO_cfb_mode.svg|640]]

Conceptually, CFB resembles CBC, except that the message block $m_i$ is XORed *outside* $F_k$ rather than inside it.
Because $m_i$ is never fed into $F_k$, Bob does **not** need the inverse $F_k^{-1}$ to decrypt, so a secure **PRF** $F_k : \{0,1\}^n \to \{0,1\}^n$ suffices (no PRP is required).
To decrypt block $i$, Bob evaluates $F_k(c_{i-1})$ and XORs it with $c_i$:
$$F_k(c_{i-1}) \oplus c_i = F_k(c_{i-1}) \oplus \big(F_k(c_{i-1}) \oplus m_i\big) = m_i$$

**Security intuition:**
Since $F$ is a secure PRF, we directly replace $F_k$ with a truly random function $R \gets \mathcal{R}(n, n)$:
$$c_i = R(c_{i-1}) \oplus m_i$$
As long as no ciphertext block $c_{i-1}$ repeats across polynomial queries (collision probability is negligible), each value $R(c_{i-1})$ acts as an independent uniform one-time pad masking $m_i$.

**Parallelism:**
- **Encryption is sequential**, because $c_{i-1}$ is needed as input to $F_k$ to produce $c_i$.
- **Decryption is parallelizable**, because Bob already has $(c_0, c_1, \ldots, c_t)$ and can evaluate $F_k(c_{i-1}) \oplus c_i$ for all blocks simultaneously.

### 4. Output Feedback (OFB)

In **OFB** mode, instead of feeding the ciphertext block $c_{i-1}$ back into $F_k$, Alice feeds back only the previous output of $F_k$ to build a message-independent keystream of pads $q_1, \ldots, q_t$.
She samples $r \gets U_n$, sets $q_0 = c_0 = r$, and for every $i \in \{1, \ldots, t\}$ computes:
$$\boxed{\begin{aligned}
q_i &= F_k(q_{i-1}) \\
c_i &= q_i \oplus m_i
\end{aligned}}$$
returning $c = (c_0, c_1, \ldots, c_t)$.

![[CR_UNICO_ofb_mode.svg|640]]

The pads form a sequential chain starting from $q_0 = r$:
$$q_0 \xrightarrow{F_k} q_1 \xrightarrow{F_k} q_2 \xrightarrow{F_k} \cdots \xrightarrow{F_k} q_t$$
Again, only a secure **PRF** is needed (no $F_k^{-1}$).
To decrypt, Bob reconstructs $q_1, \ldots, q_t$ starting from $q_0 = c_0$ and XORs each pad with $c_i$:
$$q_i \oplus c_i = q_i \oplus (q_i \oplus m_i) = m_i$$

**Parallelism and precomputation:**
- Because each pad satisfies $q_i = F_k(q_{i-1})$, generating the keystream chain is **sequential**, so neither full encryption nor full decryption is parallelizable.
- However, because the pads $q_1, \ldots, q_t$ depend **only** on $(k, r)$ and not on the plaintext or ciphertext, both Alice and Bob can **precompute** the keystream offline before the message arrives; once $q_1, \ldots, q_t$ are ready, the final blockwise XORs ($q_i \oplus m_i$ or $q_i \oplus c_i$) can be performed immediately in parallel.

**Security intuition:**
Replacing $F_k$ with a truly random function $R \gets \mathcal{R}(n, n)$ turns $q_1, \ldots, q_t$ into a uniformly random pad stream (a stream cipher / one-time pad), provided that no input $q_i$ collides with an earlier pad across queries—an event whose probability is negligible for polynomially many blocks.

### 5. Counter Mode (CTR)

**CTR** mode eliminates the sequential chain of OFB by evaluating a secure **PRF** $F_k : \{0,1\}^n \to \{0,1\}^n$ on a random initial counter $r \gets U_n$ incremented modulo $2^n$:
$$\begin{aligned}
q_1 &= F_k(r), \\
q_2 &= F_k(r + 1), \\
q_3 &= F_k(r + 2), \\
&\;\;\vdots \\
q_t &= F_k(r + t - 1)
\end{aligned}$$
where every addition $r + j$ is taken modulo $2^n$.

![[CR_UNICO_ofb_vs_ctr.svg|660]]

> [!example] Concrete example (modulo-$2^n$ wrap-around for $n = 4$, $r = 13$)
> With $n = 4$ (so addition is modulo $2^4 = 16$) and starting counter $r = 13 = 1101_2$, the counter wraps back to $0$ after $15$:
>
> | Block | Counter | Decimal | Binary |
> | :---: | :---: | :---: | :---: |
> | $1$ | $r$ | $13$ | `1101` |
> | $2$ | $r+1$ | $14$ | `1110` |
> | $3$ | $r+2$ | $15$ | `1111` |
> | $4$ | $r+3$ | $0$ | `0000` |
> | $5$ | $r+4$ | $1$ | `0001` |

To encrypt $m = (m_1, \ldots, m_t)$, Alice samples $r \gets U_n$, sets $c_0 = r$, and for every $i \in \{1, \ldots, t\}$ computes:
$$\boxed{c_i = F_k(r + i - 1) \oplus m_i}$$
where addition is modulo $2^n$, and returns $c = (c_0, c_1, \ldots, c_t)$.

Only a secure **PRF** is required (no $F_k^{-1}$).
To decrypt block $i$, Bob computes:
$$\operatorname{Dec}(k, c)_i = F_k(r + i - 1) \oplus c_i = F_k(r + i - 1) \oplus \big(F_k(r + i - 1) \oplus m_i\big) = m_i$$

**Key properties of CTR mode:**
- **Fully parallelizable:** both encryption and decryption are completely parallelizable because every counter $r + i - 1$ is known directly from $r$ and $i$.
- **Precomputation:** once $r$ is chosen, the entire keystream $q_1, \ldots, q_t$ can be precomputed before the message arrives.
- **Random access:** Bob can decrypt any single block $i$ directly without processing earlier blocks (for example, to decrypt only block $749$, he evaluates $F_k(r + 748) \oplus c_{749}$).
- **Length bound ($t \le 2^n$):** we must keep $t \le 2^n$, because if $t > 2^n$ the modulo-$2^n$ counter wraps around and repeats an earlier counter $r + j$, reusing the same pad $F_k(r + j)$.
  Thus a single message can have at most $n \cdot 2^n$ bits before wrap-around (and in the asymptotic CPA security model, $t = \operatorname{poly}(\lambda) \ll 2^n$).

> [!info]- Modes of Operation — Summary Table
>
> | Mode | CPA-secure¹ | Needs $F_k^{-1}$ | Parallel Enc | Parallel Dec | Precompute |
> | :--- | :---: | :---: | :---: | :---: | :---: |
> | **ECB** | ❌ | Yes (PRP) | ✅ | ✅ | — |
> | **CBC** | ✅ | Yes (PRP) | ❌ | ✅ | ❌ |
> | **CFB** | ✅ | No (PRF) | ❌ | ✅ | ❌ |
> | **OFB** | ✅ | No (PRF) | ❌ | ❌ | ✅ |
> | **CTR** | ✅ | No (PRF) | ✅ | ✅ | ✅ |
>
> ¹ Assuming a fresh uniform random IV $r \gets U_n$ per encryption and an underlying secure PRP (for CBC) or secure PRF (for CFB, OFB, CTR).

### CPA Security of CTR Mode

**Theorem (VIL-CPA Security of CTR Mode).**
Let $\mathcal{F} = \{F_k : \{0,1\}^n \to \{0,1\}^n\}_{k \in \{0,1\}^\lambda}$ be a secure PRF family with block length $n = n(\lambda)$ such that $2^{-n} = \operatorname{negl}(\lambda)$.
Then **CTR mode** with fresh uniform initial counters $r \gets U_n$ is a **VIL-CPA-secure** encryption scheme: for every PPT adversary $\mathcal{A}$,
$$G_0 := \mathsf{Game}^{\mathrm{CPA}}_{\mathrm{CTR},\mathcal{A}}(\lambda, 0) \approx_c \mathsf{Game}^{\mathrm{CPA}}_{\mathrm{CTR},\mathcal{A}}(\lambda, 1) =: G_1$$
Here $\lambda$ is the security parameter, from which the block length $n(\lambda)$ and polynomial query/message lengths $t(\lambda)$ are parameterized.

**Proof.**
To prove $G_0 \approx_c G_1$, we introduce three intermediate hybrids $H_0, H_2, H_1$ forming the chain:
$$\boxed{G_0 \approx_c H_0 \approx_s H_2 \approx_s H_1 \approx_c G_1}$$

#### Hybrid Definitions

- **Real game $G_b$ ($b \in \{0,1\}$):**
  The challenger $\mathcal{C}$ samples $k \gets U_\lambda$.
  The adversary $\mathcal{A}$ may issue adaptive encryption queries for variable-length messages $m = (m_1, \ldots, m_t)$ with $t = \operatorname{poly}(\lambda)$.
  For each query, $\mathcal{C}$ samples a fresh uniform counter $r \gets U_n$ and returns:
  $$c_0 = r, \qquad c_1 = F_k(r) \oplus m_1, \qquad \ldots, \qquad c_t = F_k(r + t - 1) \oplus m_t$$
  where all additions are modulo $2^n$.
  For the challenge query, $\mathcal{A}$ submits two messages of the **same** block length $t^*$:
  $$\begin{aligned}
  m_0^* &= (m_{0,1}^*, \ldots, m_{0,t^*}^*), \\
  m_1^* &= (m_{1,1}^*, \ldots, m_{1,t^*}^*).
  \end{aligned}$$
  The challenger samples $r^* \gets U_n$ and encrypts $m_b^*$ using $c_0^* = r^*$ and $c_i^* = F_k(r^* + i - 1) \oplus m_{b,i}^*$.
  Afterward, $\mathcal{A}$ may continue making adaptive encryption queries and finally outputs a guess $b' \in \{0,1\}$.
- **Ideal-function hybrid $H_b$ ($b \in \{0,1\}$):**
  Identical to $G_b$, except that $F_k$ is replaced by a single truly random function $R \gets \mathcal{R}(n, n)$ (implemented via lazy sampling).
  Ordinary encryption queries receive $c_i = R(r + i - 1) \oplus m_i$, and the challenge query receives $c_i^* = R(r^* + i - 1) \oplus m_{b,i}^*$.
  Because the **same** function $R$ answers both the ordinary queries and the challenge query, counter collisions between them can trigger an **overlap** (analyzed in Step 2).
- **Random-challenge hybrid $H_2$:**
  Identical to $H_0$ and $H_1$ on all ordinary encryption queries (using $R \gets \mathcal{R}(n, n)$), except that on the challenge query it ignores $(m_0^*, m_1^*)$ and outputs a completely uniform random ciphertext:
  $$c^* = (c_0^*, c_1^*, \ldots, c_{t^*}^*) \gets U_{n(t^*+1)}$$
  Notice that $H_2$ does not depend on the bit $b$ at all.

#### Step 1: $G_b \approx_c H_b$ (PRF Security)

Fix $b \in \{0,1\}$ in advance (before the game begins).
We want to show $G_b \approx_c H_b$ assuming $\mathcal{F}$ is a secure PRF ($F_k \approx_c R$).

Suppose for contradiction that there exists a PPT adversary $\mathcal{A}$ with non-negligible distinguishing advantage:
$$\big|\Pr[G_b = 1] - \Pr[H_b = 1]\big| = \varepsilon(\lambda)$$
We construct a PPT reduction $\mathcal{B}^{\mathcal{O}}(1^\lambda)$ against the PRF challenger $\mathcal{C}$, whose oracle is either $\mathcal{O} = F_k$ ($k \gets U_\lambda$) or $\mathcal{O} = R$ ($R \gets \mathcal{R}(n, n)$):
1. $\mathcal{B}$ fixes $b \in \{0,1\}$ before starting $\mathcal{A}$ and runs $\mathcal{A}$ internally.
2. Whenever $\mathcal{A}$ makes an encryption query $m = (m_1, \ldots, m_t)$, $\mathcal{B}$ samples a fresh $r \gets U_n$, sets $c_0 = r$, queries $\mathcal{O}(r + i - 1 \bmod 2^n)$ for every $i \in \{1, \ldots, t\}$, sets $c_i = m_i \oplus \mathcal{O}(r + i - 1)$, and returns $c = (c_0, c_1, \ldots, c_t)$.
3. When $\mathcal{A}$ submits the challenge pair $(m_0^*, m_1^*)$ of length $t^*$, $\mathcal{B}$ samples $r^* \gets U_n$, sets $c_0^* = r^*$, computes for every $i \in \{1, \ldots, t^*\}$:
   $$c_i^* = m_{b,i}^* \oplus \mathcal{O}(r^* + i - 1)$$
   and returns $c^* = (c_0^*, c_1^*, \ldots, c_{t^*}^*)$.
4. When $\mathcal{A}$ outputs its guess $b' \in \{0,1\}$, $\mathcal{B}$ forwards the same bit $b'$ to $\mathcal{C}$.

![[CR_UNICO_ctr_cpa_reduction.svg|660]]

By construction, $\mathcal{B}$ simulates $G_b$ perfectly when $\mathcal{O} = F_k$, and simulates $H_b$ perfectly when $\mathcal{O} = R$:
$$\Pr\big[\mathcal{B}^{F_k}(1^\lambda) = 1\big] = \Pr[G_b = 1], \qquad \Pr\big[\mathcal{B}^{R}(1^\lambda) = 1\big] = \Pr[H_b = 1]$$
Therefore, $\mathcal{B}$'s advantage in the PRF game is:
$$\boxed{\operatorname{Adv}^{\mathrm{PRF}}_{\mathcal{F},\mathcal{B}}(\lambda) = \big|\Pr\big[\mathcal{B}^{F_k}(1^\lambda) = 1\big] - \Pr\big[\mathcal{B}^{R}(1^\lambda) = 1\big]\big| = \varepsilon(\lambda)}$$
Because $\mathcal{A}$ is PPT (making polynomially many queries of polynomial block length), $\mathcal{B}$ performs only polynomially many counter draws, oracle calls, and XORs, so $\mathcal{B}$ is also PPT.
Since $\varepsilon(\lambda)$ is non-negligible, $\mathcal{B}$ breaks the PRF security of $\mathcal{F}$, a contradiction.
Hence $G_b \approx_c H_b$ for each $b \in \{0,1\}$ (the same reduction works for either choice of $b$ fixed beforehand).

#### Step 2: $H_b \approx_s H_2$ (Overlap Analysis)

Now consider an adversary $\mathcal{A}$ that may be **computationally unbounded**, restricted only to making at most $q = \operatorname{poly}(\lambda)$ ordinary encryption queries of polynomial block lengths $t_1, \ldots, t_q$ and a challenge query of block length $t^*$.
Define the common polynomial upper bound:
$$Q(\lambda) := \max\{q, t^*, t_1, \ldots, t_q\} = \operatorname{poly}(\lambda)$$
For each ordinary encryption query $i \in \{1, \ldots, q\}$ with initial counter $r_i \gets U_n$ and block length $t_i$, let $S_i$ be its set of counter inputs (modulo $2^n$):
$$S_i := \{r_i, r_i + 1, \ldots, r_i + t_i - 1\}$$
Similarly, for the challenge query with initial counter $r^* \gets U_n$ and block length $t^*$, define:
$$S^* := \{r^*, r^* + 1, \ldots, r^* + t^* - 1\}$$
Define the bad event $\mathrm{OVERLAP}$ as the event that at least one ordinary encryption query shares a counter input with the challenge query:
$$\boxed{\mathrm{OVERLAP} := \big\{\exists i \in \{1, \ldots, q\} : S_i \cap S^* \neq \emptyset\big\}}$$

> [!example] Why different starting counters can still collide
> Even when $r_i \neq r^*$, incrementing counters modulo $2^n$ can cause two queries to land on the exact same input to $R(\cdot)$ at different block positions.
> For instance, if ordinary query $i$ starts at $r_i = 10$ (length $6$) and the challenge starts at $r^* = 14$, then **block $5$ of query $i$** ($r_i + 4 = 14$) and **block $1$ of the challenge** ($r^* = 14$) feed the exact same input $14$ into $R$.
> Both blocks therefore reuse the same pad $R(14)$:
> $$c_{i,5} = R(14) \oplus m_{i,5}, \qquad c_1^* = R(14) \oplus m_{b,1}^*$$
> XORing the two ciphertext blocks cancels $R(14)$ and yields $c_{i,5} \oplus c_1^* = m_{i,5} \oplus m_{b,1}^*$, immediately exposing $m_{b,1}^*$ (just like one-time pad key reuse).

![[CR_UNICO_ctr_overlap_window.svg|660]]

**Coupling argument:**
Couple $H_b$ and $H_2$ so that both experiments share the exact same internal randomness for $\mathcal{A}$, the same initial counters $(r_1, \ldots, r_q, r^*)$, and the same lazy-sampled evaluations of $R$ on all ordinary encryption queries.
Since $t^* \le Q < 2^n$ (for sufficiently large $\lambda$), all $t^*$ counters inside $S^*$ are mutually distinct.
Whenever $\overline{\mathrm{OVERLAP}}$ occurs, none of the challenge inputs $r^*, r^* + 1, \ldots, r^* + t^* - 1$ is ever queried in any ordinary encryption query, so lazy sampling draws fresh independent uniform pads:
$$R(r^*), R(r^* + 1), \ldots, R(r^* + t^* - 1) \sim U_{n \cdot t^*}$$
XORing $m_{b,j}^*$ with an independent uniform pad produces an independent uniform block $c_j^* \sim U_n$ (together with $c_0^* = r^* \sim U_n$), making the joint view of $\mathcal{A}$ in $H_b$ identical to its view in $H_2$.
By the coupling lemma:
$$\boxed{\operatorname{SD}(H_b, H_2) \le \Pr[\mathrm{OVERLAP}]}$$

**Bounding $\Pr[\mathrm{OVERLAP}]$:**
Since $t_i \le Q$ and $t^* \le Q$, enlarging every counter set to the full length-$Q$ window can only increase the chance of intersection:
$$\tilde{S}_i := \{r_i, r_i + 1, \ldots, r_i + Q - 1\}, \qquad \tilde{S}^* := \{r^*, r^* + 1, \ldots, r^* + Q - 1\}$$
Let $\mathrm{OVERLAP}_i := \{\tilde{S}_i \cap \tilde{S}^* \neq \emptyset\}$.
Two consecutive windows of length $Q$ modulo $2^n$ intersect if and only if $r_i$ starts within $Q - 1$ steps before or after $r^*$:
$$\mathrm{OVERLAP}_i \iff r_i \in \{r^* - (Q - 1), \ldots, r^* + (Q - 1)\} \pmod{2^n}$$
Counting the bad starting values around $r^*$:
$$\underbrace{(Q - 1)}_{\text{before } r^*} + \underbrace{1}_{r^*} + \underbrace{(Q - 1)}_{\text{after } r^*} = 2Q - 1$$
Assuming $2Q \le 2^n$ (equivalently $Q \le 2^{n-1}$, i.e., each window spans at most half the counter space, which holds for all sufficiently large $\lambda$ since $Q = \operatorname{poly}(\lambda)$ and $2^{-n} = \operatorname{negl}(\lambda)$), these $2Q - 1$ residues modulo $2^n$ are distinct and strictly fewer than $2^n$.
Whether query $i$ occurs before the challenge (so $r^*$ is sampled uniformly given $r_i$) or after the challenge (so $r_i$ is sampled uniformly given $r^*$), the freshly sampled uniform counter lands in the $2Q - 1$ bad positions with probability:
$$\boxed{\Pr[\mathrm{OVERLAP}_i] \le \frac{2Q - 1}{2^n}}$$
Applying the union bound over all $q$ ordinary encryption queries (and using $q \le Q$ and $2Q - 1 < 2Q$):
$$\Pr[\mathrm{OVERLAP}] \le \sum_{i=1}^{q} \Pr[\mathrm{OVERLAP}_i] \le \frac{q(2Q - 1)}{2^n} \le \frac{2Q^2}{2^n}$$
Because $Q(\lambda) = \operatorname{poly}(\lambda)$ and $2^{-n} = \operatorname{negl}(\lambda)$, the bound $\frac{2Q^2}{2^n}$ is negligible:
$$\boxed{\operatorname{SD}(H_b, H_2) \le \Pr[\mathrm{OVERLAP}] \le \frac{2Q^2}{2^n} = \operatorname{negl}(\lambda)}$$
Therefore:
$$\boxed{H_b \approx_s H_2}$$

#### Putting Everything Together

Combining Step 1 (for $b = 0$ and $b = 1$) and Step 2 (noting that $|\Pr[H_b = 1] - \Pr[H_2 = 1]| \le \operatorname{SD}(H_b, H_2)$) via the triangle inequality:
$$\begin{aligned}
\big|\Pr[G_0 = 1] - \Pr[G_1 = 1]\big| &\le \big|\Pr[G_0 = 1] - \Pr[H_0 = 1]\big| \\
&\quad + \big|\Pr[H_0 = 1] - \Pr[H_2 = 1]\big| \\
&\quad + \big|\Pr[H_2 = 1] - \Pr[H_1 = 1]\big| \\
&\quad + \big|\Pr[H_1 = 1] - \Pr[G_1 = 1]\big| \\
&\le \operatorname{negl}_1(\lambda) + \frac{2Q^2}{2^n} + \frac{2Q^2}{2^n} + \operatorname{negl}_2(\lambda) \\
&= \operatorname{negl}(\lambda)
\end{aligned}$$
Hence:
$$\boxed{G_0 \approx_c G_1} \qquad \blacksquare$$
Therefore, **CTR mode is VIL-CPA-secure** under the PRF security assumption.

## Computational MACs and UF-CMA Security

Recall the three core security goals in cryptography:
- **Confidentiality:** only authorized parties can read the message.
- **Integrity:** the received message has not been altered in transit.
- **Authenticity:** the message genuinely originates from a party holding the secret key.

Earlier we studied **Message Authentication Codes (MACs)** in the information-theoretic setting to guarantee integrity and authenticity.
Alice and Bob share a secret key $K \in \mathcal{K}$.
To authenticate a message $m \in \mathcal{M}$, Alice computes a tag $\tau \gets \operatorname{Tag}(K, m)$ and sends $(m, \tau)$ to Bob.
Bob receives $(m', \tau')$ (primed because an adversary may have modified them on the channel) and runs the verification algorithm:
$$\operatorname{Vrfy}(K, m', \tau') \in \{0,1\}$$
(for example, recomputing $\operatorname{Tag}(K, m')$ and checking whether it equals $\tau'$).
**Correctness** requires that every honestly generated tag is always accepted:
$$\Pr\big[\operatorname{Vrfy}(K, m, \operatorname{Tag}(K, m)) = 1\big] = 1 \qquad \forall K \in \mathcal{K}, \; \forall m \in \mathcal{M}$$

### Weak UF-CMA Security

To model realistic active attackers in the computational setting, we define **UF-CMA** (**existential unforgeability under chosen-message attack**).
"Existential" means that the adversary wins as soon as it can forge a valid tag for **even a single fresh message** $m^* \notin Q$ of its own choice.

Let $\Pi = (\operatorname{Tag}, \operatorname{Vrfy})$ be a MAC scheme with key space $\mathcal{K}$, message space $\mathcal{M}$, and tag space $\mathcal{T}$ parameterized by the security parameter $\lambda$.
Consider the security game $\mathsf{Game}^{\mathrm{ufcma}}_{\Pi,\mathcal{A}}(\lambda)$ between a PPT adversary $\mathcal{A}$ and a challenger $\mathcal{C}$:
1. $\mathcal{C}$ samples a secret key $K \gets \mathcal{K}$ and initializes the query set $Q \gets \emptyset$.
2. $\mathcal{A}$ gets oracle access to $\operatorname{Tag}(K, \cdot)$ and makes $q = \operatorname{poly}(\lambda)$ adaptive queries: on each query $m_i \in \mathcal{M}$, $\mathcal{C}$ returns $\tau_i \gets \operatorname{Tag}(K, m_i)$ and updates $Q \gets Q \cup \{m_i\}$.
3. In the forgery phase, $\mathcal{A}$ outputs a pair $(m^*, \tau^*) \in \mathcal{M} \times \mathcal{T}$.
4. The game outputs $1$ ($\mathcal{A}$ wins) if and only if both conditions hold:
$$\underbrace{\operatorname{Vrfy}(K, m^*, \tau^*) = 1}_{\text{Validity}} \quad\land\quad \underbrace{m^* \notin Q}_{\text{Freshness}}$$

![[CR_UNICO_ufcma_game.svg|640]]

**Definition (Weak UF-CMA Security).**
A MAC scheme $\Pi = (\operatorname{Tag}, \operatorname{Vrfy})$ is **UF-CMA secure** if for every PPT adversary $\mathcal{A}$ there exists a negligible function $\operatorname{negl}(\cdot)$ such that:
$$\boxed{\Pr\Big[\mathsf{Game}^{\mathrm{ufcma}}_{\Pi,\mathcal{A}}(\lambda) = 1\Big] \le \operatorname{negl}(\lambda)}$$

**Two key remarks:**
- **No $\frac{1}{2}$ guessing baseline:** unlike CPA or PRF indistinguishability games (where guessing a single bit succeeds with probability $1/2$), forging a tag requires guessing an entire valid tag string in $\mathcal{T}$ (e.g., probability $1/2^\lambda$ for a unique $\lambda$-bit tag), which is already negligible.
- **No protection against replay attacks:** UF-CMA does *not* stop an adversary from resending a previously observed valid pair $(m, \tau)$—for example, replaying *"transfer \$100"* ten times—because $m$ was already authenticated. Replay prevention must be handled at the application layer (e.g., with sequence numbers or nonces).

> [!attention] Multiple valid tags increase the guessing probability
> If a scheme admits $r$ distinct valid tags for a single message out of a tag space of size $2^\lambda$, a random guess succeeds with probability:
> $$\Pr[\text{success}] = \frac{r}{2^\lambda}$$
> Thus, allowing too many valid tags per message degrades unforgeability.

### Strong UF-CMA Security

The previous definition is called **Weak UF-CMA** because freshness only forbids reusing a queried *message* $m^*$.
In **Strong UF-CMA**, the challenger records message–tag *pairs* on every query:
$$\tau_i \gets \operatorname{Tag}(K, m_i), \qquad Q_{\mathrm{pairs}} \gets Q_{\mathrm{pairs}} \cup \{(m_i, \tau_i)\}$$
and the adversary wins if and only if it produces a valid **fresh pair** (even for a previously queried message $m^* = m_i$, as long as $\tau^* \neq \tau_i$):
$$\boxed{\operatorname{Vrfy}(K, m^*, \tau^*) = 1 \quad\land\quad (m^*, \tau^*) \notin Q_{\mathrm{pairs}}}$$

Every weak forgery ($m^* \notin Q_{\mathrm{messages}}$) automatically satisfies $(m^*, \tau^*) \notin Q_{\mathrm{pairs}}$, so any adversary winning the weak game also wins the strong game ($\Pr[\text{win weak}] \le \Pr[\text{win strong}]$).
Therefore:
$$\boxed{\text{Strong UF-CMA} \implies \text{Weak UF-CMA}}$$

#### Deterministic MACs with Canonical Verification

Note that a deterministic $\operatorname{Tag}(K, \cdot)$ need **not** be bijective (different messages may map to the same tag); determinism only ensures that each fixed $(K, m)$ has a single tag output.
Suppose $\Pi$ is a **deterministic MAC** with **canonical verification**:
$$\operatorname{Vrfy}(K, m, \tau) = 1 \iff \tau = \operatorname{Tag}(K, m)$$
Then for every fixed key $K$ and message $m$, there exists **exactly one** valid tag.
In this case, both notions coincide:
$$\boxed{\text{Weak UF-CMA} \iff \text{Strong UF-CMA}}$$

**Proof ($\text{Weak} \implies \text{Strong}$).**
We already know $\text{Strong} \implies \text{Weak}$.
For the reverse direction, we show that every winning forgery in the Strong UF-CMA game is also a winning forgery in the Weak UF-CMA game.
Suppose an adversary outputs $(m^*, \tau^*)$ winning the Strong UF-CMA game:
$$(m^*, \tau^*) \notin Q_{\mathrm{pairs}} \qquad\text{and}\qquad \operatorname{Vrfy}(K, m^*, \tau^*) = 1$$
We want to show that $m^* \notin Q_{\mathrm{messages}}$.
Assume for contradiction that $m^* \in Q_{\mathrm{messages}}$; then there was a previous query $m_i = m^*$ for which the challenger returned:
$$\tau_i = \operatorname{Tag}(K, m_i)$$
Because $\operatorname{Tag}$ is deterministic and verification is canonical, validity of $(m^*, \tau^*)$ forces:
$$\tau^* = \operatorname{Tag}(K, m^*) = \operatorname{Tag}(K, m_i) = \tau_i$$
Consequently:
$$(m^*, \tau^*) = (m_i, \tau_i) \in Q_{\mathrm{pairs}}$$
which contradicts $(m^*, \tau^*) \notin Q_{\mathrm{pairs}}$.
Thus $m^* \notin Q_{\mathrm{messages}}$, so every strong forgery is already a weak forgery. $\square$

### Constructing MACs from PRFs

Ideally, we would authenticate messages using a truly random function $R : \{0,1\}^n \to \{0,1\}^n$ via $\tau = R(m)$: every fresh message $m^* \notin Q$ would have a completely independent random tag that no adversary could predict, while previously queried messages remain deterministic.
Because storing a truly random function takes exponential space, we replace $R$ with a **secure PRF**.

#### Construction

Let $\mathcal{F} = \{F_K : \{0,1\}^n \to \{0,1\}^n\}_{K \in \{0,1\}^\lambda}$ be a secure PRF family with $n = n(\lambda)$ such that $2^{-n} = \operatorname{negl}(\lambda)$.
Define the fixed-input-length MAC scheme $\Pi = (\operatorname{Tag}, \operatorname{Vrfy})$ with:
- **Key space:** $\mathcal{K} = \{0,1\}^\lambda$ (key sampled as $K \gets U_\lambda$)
- **Message space:** $\mathcal{M} = \{0,1\}^n$
- **Tag space:** $\mathcal{T} = \{0,1\}^n$

Tag generation and canonical verification are defined by:
$$\boxed{\operatorname{Tag}(K, m) = F_K(m)}$$
$$\operatorname{Vrfy}(K, m, \tau) = \begin{cases} 1 & \text{if } F_K(m) = \tau, \\ 0 & \text{otherwise.} \end{cases}$$

#### Theorem: PRF-MAC is UF-CMA Secure

**Theorem.**
If $\mathcal{F} = \{F_K : \{0,1\}^n \to \{0,1\}^n\}_{K \in \{0,1\}^\lambda}$ is a secure PRF family with $2^{-n} = \operatorname{negl}(\lambda)$, then $\Pi = (\operatorname{Tag}, \operatorname{Vrfy})$ with $\operatorname{Tag}(K, m) = F_K(m)$ is **UF-CMA secure** (and hence also **Strong UF-CMA secure**).

**Proof.**
Fix any PPT adversary $\mathcal{A}$, and define two games:
- **Real game $G(\lambda) := \mathsf{Game}^{\mathrm{ufcma}}_{\Pi,\mathcal{A}}(\lambda)$:** the challenger answers tag queries with $F_K(\cdot)$ and accepts $(m^*, \tau^*)$ iff $m^* \notin Q \land F_K(m^*) = \tau^*$.
- **Hybrid game $H(\lambda)$:** identical to $G(\lambda)$, except that $F_K(\cdot)$ is replaced by a truly random function $R \gets \mathcal{R}(n, n)$, so the challenger accepts $(m^*, \tau^*)$ iff $m^* \notin Q \land R(m^*) = \tau^*$.

We prove the theorem in two steps:
1. Bound the forgery probability in the ideal game: $\Pr[H(\lambda) = 1] \le 2^{-n} = \operatorname{negl}(\lambda)$ (even for a computationally unbounded adversary).
2. Show computational indistinguishability of the two games: $G(\lambda) \approx_c H(\lambda)$ by reduction to PRF security.

**Step 1: Forgery probability in the hybrid game $H(\lambda)$.**
Consider any adversary $\mathcal{A}$ (even computationally unbounded) interacting with $R \gets \mathcal{R}(n, n)$ in $H(\lambda)$.
Since winning requires $m^* \notin Q$, the challenger has never revealed $R(m^*)$ during the query phase.
Because $R$ is a truly random function, the value $R(m^*)$ is uniformly distributed over $\{0,1\}^n$ and completely independent of all previous oracle answers $\{R(m_i)\}_{m_i \in Q}$.
Even if $\mathcal{A}$ queried every other message in $\{0,1\}^n \setminus \{m^*\}$, its best strategy is a blind guess of $R(m^*)$, so:
$$\boxed{\Pr[H(\lambda) = 1] \le 2^{-n} = \operatorname{negl}(\lambda)}$$

**Step 2: Indistinguishability $G(\lambda) \approx_c H(\lambda)$ via PRF reduction.**
- **Hypothesis:** $\mathcal{F}$ is a secure PRF family, so for every PPT distinguisher $\mathcal{B}$, $\big|\Pr[\mathcal{B}^{F_K}(1^\lambda) = 1] - \Pr[\mathcal{B}^{R}(1^\lambda) = 1]\big| \le \operatorname{negl}(\lambda)$.
- **Thesis:** $G(\lambda) \approx_c H(\lambda)$.

Suppose for contradiction that there exists a PPT UF-CMA adversary $\mathcal{A}$ whose winning probabilities in $G(\lambda)$ and $H(\lambda)$ differ by a non-negligible amount:
$$\big|\Pr[G(\lambda) = 1] - \Pr[H(\lambda) = 1]\big| = \varepsilon(\lambda)$$
We construct a PPT reduction $\mathcal{B}^{\mathcal{O}}(1^\lambda)$ against the PRF challenger $\mathcal{C}$, whose oracle is:
$$\mathcal{O}(\cdot) = \begin{cases} F_K(\cdot) & \text{in the Real world } (K \gets U_\lambda), \\ R(\cdot) & \text{in the Random world } (R \gets \mathcal{R}(n, n)). \end{cases}$$
$\mathcal{B}$ runs $\mathcal{A}$ internally as follows:
1. Initialize $Q \gets \emptyset$ and start $\mathcal{A}(1^\lambda)$.
2. Whenever $\mathcal{A}$ adaptively queries a message $m_i \in \{0,1\}^n$, $\mathcal{B}$ sends $m_i$ to $\mathcal{O}$, receives $\tau_i = \mathcal{O}(m_i)$, updates $Q \gets Q \cup \{m_i\}$, and returns $\tau_i$ to $\mathcal{A}$.
3. When $\mathcal{A}$ outputs its forgery $(m^*, \tau^*)$, $\mathcal{B}$ queries $\mathcal{O}(m^*)$ once to verify the tag and outputs:
$$\mathcal{B}^{\mathcal{O}}(1^\lambda) = \begin{cases} 1 & \text{if } m^* \notin Q \land \mathcal{O}(m^*) = \tau^*, \\ 0 & \text{otherwise.} \end{cases}$$

![[CR_UNICO_prf_mac_reduction.svg|660]]

By construction, $\mathcal{B}$ simulates the tagging oracle and winning check perfectly in both worlds:
- When $\mathcal{O} = F_K$, $\mathcal{A}$'s view and $\mathcal{B}$'s output match $G(\lambda)$ exactly, so $\Pr[\mathcal{B}^{F_K}(1^\lambda) = 1] = \Pr[G(\lambda) = 1]$.
- When $\mathcal{O} = R$, $\mathcal{A}$'s view and $\mathcal{B}$'s output match $H(\lambda)$ exactly, so $\Pr[\mathcal{B}^{R}(1^\lambda) = 1] = \Pr[H(\lambda) = 1]$.

Therefore, $\mathcal{B}$'s advantage in the PRF game is:
$$\boxed{\operatorname{Adv}^{\mathrm{PRF}}_{\mathcal{F},\mathcal{B}}(\lambda) = \big|\Pr[\mathcal{B}^{F_K}(1^\lambda) = 1] - \Pr[\mathcal{B}^{R}(1^\lambda) = 1]\big| = \big|\Pr[G(\lambda) = 1] - \Pr[H(\lambda) = 1]\big| = \varepsilon(\lambda)}$$
Moreover, $\mathcal{B}$ is **PPT** because $\mathcal{A}$ is PPT and $\mathcal{B}$ performs at most $q(\lambda) + 1 = \operatorname{poly}(\lambda)$ oracle queries (the $q(\lambda)$ adaptive tag queries plus $1$ verification query for $m^*$).
Since $\varepsilon(\lambda)$ is non-negligible, $\mathcal{B}$ breaks the PRF security of $\mathcal{F}$, a contradiction.
Hence:
$$\boxed{G(\lambda) \approx_c H(\lambda)}$$

**Conclusion.**
Combining Step 1 ($\Pr[H(\lambda) = 1] \le 2^{-n}$) and Step 2 ($\big|\Pr[G(\lambda) = 1] - \Pr[H(\lambda) = 1]\big| \le \operatorname{negl}_1(\lambda)$):
$$\Pr[G(\lambda) = 1] \le \Pr[H(\lambda) = 1] + \big|\Pr[G(\lambda) = 1] - \Pr[H(\lambda) = 1]\big| \le 2^{-n} + \operatorname{negl}_1(\lambda) = \operatorname{negl}(\lambda)$$
Since the sum of two negligible functions is negligible:
$$\boxed{\operatorname{Tag}(K, m) = F_K(m) \text{ is UF-CMA secure}}$$
Because this construction is deterministic with canonical verification (every $(K, m)$ has a unique valid tag), it is also **Strong UF-CMA secure**. $\blacksquare$

### Authenticating Long Messages (Hash-then-PRF)

So far we authenticated single-block messages of length $n$.
Now suppose we want to authenticate a **long** fixed-input-length (FIL) message of length $N > n$, split into $d$ blocks of $n$ bits each:
$$m = m_1 \parallel m_2 \parallel \cdots \parallel m_d, \qquad N = n \cdot d, \quad d \in \mathbb{N}, \quad m_i \in \{0,1\}^n \;\; \forall i \in [d]$$
Given a secure PRF $F_K : \{0,1\}^n \to \{0,1\}^n$, the clean and secure **Hash-then-PRF** paradigm works in two steps:
1. **Compress** the $N$-bit message into an $n$-bit digest using a keyed hash function $h_s$.
2. **Authenticate** the resulting $n$-bit digest using the secure PRF $F_K$.

#### Almost Universal Hash Families ($\varepsilon$-AU)

Let $\mathcal{H} = \{h_s : \{0,1\}^N \to \{0,1\}^n\}_{s \in \mathcal{S}}$ be a family of keyed hash functions.
We say $\mathcal{H}$ is **$\varepsilon$-almost universal ($\varepsilon$-AU)** if for every pair of distinct inputs $x \neq x'$ in $\{0,1\}^N$:
$$\boxed{\forall x, x' \in \{0,1\}^N, \quad x \neq x' : \quad \Pr_{s \gets \mathcal{S}}\big[h_s(x) = h_s(x')\big] \le \varepsilon}$$

Sampling $K \gets U_\lambda$ and $s \gets \mathcal{S}$ independently and sharing $(K, s)$ between Alice and Bob defines the composed function family $\mathcal{F}(\mathcal{H}) = \{F_K(h_s(\cdot))\}_{K,s}$ and the resulting MAC:
$$\boxed{\operatorname{Tag}((K, s), m) = F_K(h_s(m))}$$

Why do we need a keyed family instead of a single fixed compression function?
Because $h_s : \{0,1\}^N \to \{0,1\}^n$ is a **shrinking function** ($N > n$): by the pigeonhole principle, $h_s$ can never be injective, so for every fixed seed $s$ collisions necessarily exist:
$$m \neq m' \quad\land\quad h_s(m) = h_s(m')$$
Almost universality ensures that for any fixed distinct pair $(x, x')$, a random hidden seed $s \gets \mathcal{S}$ causes them to collide only with small probability $\le \varepsilon$.

> [!attention] Almost universal vs. perfectly universal
> A hash family $\mathcal{H} = \{h_s : \mathcal{X} \to \mathcal{Y}\}_{s \in \mathcal{S}}$ is **perfectly universal** (or simply **universal**) if for all distinct $x \neq x'$:
> $$\boxed{\Pr_{s \gets \mathcal{S}}\big[h_s(x) = h_s(x')\big] \le \frac{1}{|\mathcal{Y}|}}$$
> An **$\varepsilon$-almost universal** family relaxes the threshold from $1/|\mathcal{Y}|$ to a larger (but still negligible) bound $\varepsilon = \operatorname{negl}(\lambda)$.

#### Theorem: Hash-then-PRF is a Secure PRF

**Theorem.**
- **Hypotheses:** Let $\mathcal{F} = \{F_K : \{0,1\}^n \to \{0,1\}^n\}_{K \in \{0,1\}^\lambda}$ be a secure PRF family and let $\mathcal{H} = \{h_s : \{0,1\}^N \to \{0,1\}^n\}_{s \in \mathcal{S}}$ be an $\varepsilon$-almost universal hash family with $\varepsilon = \operatorname{negl}(\lambda)$, where $N = n \cdot d$ with $d = \operatorname{poly}(\lambda)$, and $K, s$ are sampled independently.
- **Thesis:** The composed family $\mathcal{F}(\mathcal{H}) = \{F_K \circ h_s : \{0,1\}^N \to \{0,1\}^n\}_{K,s}$ is a **secure PRF family** over $\{0,1\}^N \to \{0,1\}^n$.

> [!important] Corollary (Long-Message UF-CMA MAC)
> If $2^{-n} = \operatorname{negl}(\lambda)$, then $\operatorname{Tag}((K, s), m) = F_K(h_s(m))$ is a **UF-CMA secure** (and Strong UF-CMA secure) MAC for $N$-bit messages, because we already proved above that any secure PRF with negligible $2^{-n}$ yields a UF-CMA secure MAC.

**Proof.**
We must show that no PPT distinguisher can distinguish oracle access to $F_K(h_s(\cdot))$ from a truly random function $R' \gets \mathcal{R}(N, n)$:
$$F_K(h_s(\cdot)) \approx_c R'(\cdot)$$
Introduce three hybrid games (notice $R$ and $R'$ have different domains: $R : \{0,1\}^n \to \{0,1\}^n$, whereas $R' : \{0,1\}^N \to \{0,1\}^n$):
- **$H_0$ (Real):** oracle answers each $N$-bit query $x$ with $F_K(h_s(x))$.
- **$H_1$ (Hybrid):** replace $F_K$ with $R \gets \mathcal{R}(n, n)$, answering each $x$ with $R(h_s(x))$.
- **$H_2$ (Ideal):** replace the entire composition with $R' \gets \mathcal{R}(N, n)$, answering each $x$ with $R'(x)$.

We prove:
$$\boxed{H_0 \approx_c H_1 \approx_s H_2}$$

![[CR_UNICO_hash_then_prf_hybrids.svg|660]]

**Step 1: $H_0 \approx_c H_1$ (PRF security).**
Suppose for contradiction that there exists a PPT distinguisher $\mathcal{A}$ with non-negligible distinguishing advantage between $H_0$ and $H_1$:
$$\big|\Pr[H_0 = 1] - \Pr[H_1 = 1]\big| = \varepsilon'(\lambda)$$
We build a PPT reduction $\mathcal{B}^{\mathcal{O}}(1^\lambda)$ against the PRF security of $\mathcal{F}$ (where $\mathcal{O} \in \{F_K, R\}$):
1. $\mathcal{B}$ samples a seed $s \gets \mathcal{S}$ once at the beginning (selecting $h_s$) and runs $\mathcal{A}$.
2. On each $N$-bit query $x$ from $\mathcal{A}$, $\mathcal{B}$ computes the $n$-bit digest $z = h_s(x)$, queries its oracle $\mathcal{O}(z)$, and returns $y = \mathcal{O}(h_s(x))$ to $\mathcal{A}$.
3. When $\mathcal{A}$ outputs its bit $b'$, $\mathcal{B}$ outputs the same $b'$.

$\mathcal{B}$ simulates $H_0$ perfectly when $\mathcal{O} = F_K$ and $H_1$ perfectly when $\mathcal{O} = R$:
$$\Pr\big[\mathcal{B}^{F_K}(1^\lambda) = 1\big] = \Pr[H_0 = 1], \qquad \Pr\big[\mathcal{B}^{R}(1^\lambda) = 1\big] = \Pr[H_1 = 1]$$
Hence $\mathcal{B}$'s PRF advantage is:
$$\operatorname{Adv}^{\mathrm{PRF}}_{\mathcal{F},\mathcal{B}}(\lambda) = \big|\Pr[\mathcal{B}^{F_K} = 1] - \Pr[\mathcal{B}^{R} = 1]\big| = \big|\Pr[H_0 = 1] - \Pr[H_1 = 1]\big| = \varepsilon'(\lambda)$$
Because $\mathcal{A}$ is PPT and $h_s$ is efficiently computable, $\mathcal{B}$ is PPT and achieves non-negligible advantage $\varepsilon'(\lambda)$, contradicting the PRF security of $\mathcal{F}$.
Therefore $H_0 \approx_c H_1$.

**Step 2: $H_1 \approx_s H_2$ (statistical indistinguishability).**
We show that for any adversary $\mathcal{A}$ making at most $q = q(\lambda) = \operatorname{poly}(\lambda)$ **distinct** queries (since both oracles are deterministic once sampled, repeated queries reveal nothing new):
$$\boxed{\operatorname{SD}\big(H_1(\lambda), H_2(\lambda)\big) \le \operatorname{negl}(\lambda)}$$
In $H_2$, every distinct query receives a fresh independent uniform string in $\{0,1\}^n$ (for example, with three distinct queries: $y_1 = R'(x_1)$, $y_2 = R'(x_2)$, $y_3 = R'(x_3)$ are mutually independent uniform $n$-bit strings).
In $H_1$, the input to $R$ is $h_s(x_i)$, so we likewise get a fresh uniform answer whenever the hash digest $h_s(x_i)$ has not appeared before.

What happens if two distinct queries collide under $h_s$?
Define the collision event over the $q$ distinct queries:
$$\mathsf{BAD} := \big\{\exists\, 1 \le i < j \le q : h_s(x_i) = h_s(x_j)\big\}$$

**Why the two games behave identically until the first collision:**
Run $\mathcal{A}$ with the same internal random coins in both games and couple the oracle answers using **shared randomness**.
As long as each $h_s(x_j)$ is fresh, both $R$ and $R'$ are queried on a new input, so we sample one shared uniform $n$-bit string $u_j \gets U_n$ and return it in both games.
Since $\mathcal{A}$ sees identical answers, it issues the exact same next query in both games—even if its queries are adaptive.

Suppose the first collision occurs at query $x_j$, so $h_s(x_j) = h_s(x_i)$ for some $i < j$ with $x_j \neq x_i$:
- In $H_1$, $R$ receives the repeated input $h_s(x_j) = h_s(x_i)$, so it must return the earlier answer $R(h_s(x_j)) = R(h_s(x_i)) = y_i$.
- In $H_2$, $R'$ receives the fresh input $x_j$ directly, so $R'(x_j)$ is sampled independently and uniformly (it equals $y_i$ only by chance).

This is the first point at which the two transcripts can diverge.
Because the queries agree up to and including this first collision, we can check for $\mathsf{BAD}$ using the queries of $H_2$ alone; by the **identical-until-bad principle**:
$$\operatorname{SD}(H_1, H_2) \le \Pr_{H_2}[\mathsf{BAD}]$$

**Why we bound $\Pr[\mathsf{BAD}]$ in $H_2$ (and not directly in $H_1$):**
To apply $\varepsilon$-almost universality ($\forall x \neq x'$, $\Pr_{s \gets \mathcal{S}}[h_s(x) = h_s(x')] \le \varepsilon$), the two distinct messages must be fixed **independently of $s$**.
- In $H_1$, even though $\mathcal{A}$ does not know $s$, its adaptive queries depend on previous answers—for instance $x_2 = f(y_1) = f(R(h_s(x_1)))$—so we cannot immediately assume the query sequence is independent of $s$.
- In $H_2$, the same strategy gives $x_2 = f(R'(x_1))$: the queries are still adaptive, but $R'$ **never uses $s$**, so the entire query sequence $(x_1, \ldots, x_q)$ is completely independent of $s$.

Therefore, in $H_2$ we can run the entire interaction first to fix the distinct queries $x_1, \ldots, x_q$, and only *then* sample $s \gets \mathcal{S}$ to check whether any pair collides.
For each unordered pair $1 \le i < j \le q$, let $E_{i,j} := \{h_s(x_i) = h_s(x_j)\}$.
Because $x_i \neq x_j$ are fixed independently of $s$, $\varepsilon$-almost universality gives $\Pr_s[E_{i,j}] \le \varepsilon$.
Since $\mathsf{BAD} = \bigcup_{1 \le i < j \le q} E_{i,j}$, applying the union bound over all $\binom{q}{2}$ unordered pairs yields:
$$\begin{aligned}
\Pr_{H_2}[\mathsf{BAD}] &= \Pr\left[\bigcup_{1 \le i < j \le q} E_{i,j}\right] \\
&\le \sum_{1 \le i < j \le q} \Pr[E_{i,j}] \\
&\le \sum_{1 \le i < j \le q} \varepsilon \\
&= \binom{q}{2} \varepsilon = \frac{q(q - 1)}{2} \varepsilon \le q^2 \varepsilon
\end{aligned}$$
Because $q = \operatorname{poly}(\lambda)$ and $\varepsilon = \operatorname{negl}(\lambda)$, $q^2 \varepsilon$ is negligible, so:
$$\operatorname{SD}(H_1, H_2) \le \Pr_{H_2}[\mathsf{BAD}] \le \binom{q}{2}\varepsilon \le \operatorname{negl}(\lambda)$$
Consequently:
$$\boxed{H_1 \approx_s H_2}$$

**Conclusion.**
Since statistical indistinguishability implies computational indistinguishability ($H_1 \approx_s H_2 \implies H_1 \approx_c H_2$), transitivity gives $H_0 \approx_c H_1 \approx_c H_2$, so $F_K(h_s(\cdot))$ is a secure PRF.
By the PRF-MAC theorem proved above, assuming $2^{-n} = \operatorname{negl}(\lambda)$, it follows immediately that:
$$\boxed{\operatorname{Tag}((K, s), m) = F_K(h_s(m)) \text{ is UF-CMA secure}} \qquad \blacksquare$$

### Constructing Universal Hash Families

We introduce two concrete constructions of universal hash families over finite fields:
- **Inner-product hashing** (perfectly universal, seed length $n \cdot d$ bits).
- **Polynomial hashing** (almost universal, seed length only $n$ bits).

> [!info] Finite fields and the Galois Field $\operatorname{GF}(2^n)$
> A **finite field** $\mathbb{F}$ is a finite set equipped with addition and multiplication satisfying the usual field axioms.
> In cryptography we commonly work over the **Galois Field** $\mathbb{F} = \operatorname{GF}(2^n)$ of size $|\mathbb{F}| = 2^n$, identifying each $n$-bit block with a polynomial of degree $< n$ over $\mathbb{F}_2$:
> $$(b_{n-1}, \ldots, b_0) \longleftrightarrow \sum_{r=0}^{n-1} b_r X^r$$
> For example, with $n = 4$, the block $m_1 = 0101$ corresponds to $0 X^3 + 1 X^2 + 0 X^1 + 1 X^0 = X^2 + 1$.
> Three key arithmetic properties hold in $\operatorname{GF}(2^n)$:
> - **Addition is bitwise XOR:** coefficients are added in $\mathbb{F}_2$ (where $1 + 1 = 0$), e.g., $0101 + 0011 = 0110$.
> - **Multiplication is modulo an irreducible polynomial of degree $n$** (a polynomial that cannot be factored into lower-degree polynomials over $\mathbb{F}_2$). For instance, $P(X) = X^2 + X + 1$ has $P(0) = 1 \neq 0$ and $P(1) = 1 + 1 + 1 = 1 \neq 0$; having degree $2$ and no roots in $\mathbb{F}_2$, it is irreducible.
> - **Multiplicative inverses exist:** reduction modulo an irreducible polynomial guarantees that every nonzero element has a unique multiplicative inverse:
> $$\forall \delta \in \mathbb{F} \setminus \{0\}, \quad \exists \delta^{-1} \in \mathbb{F} : \quad \delta \cdot \delta^{-1} = 1$$

#### Construction 1: Inner-Product Hashing

Write the $N = n \cdot d$ bit message as a vector of $d$ field elements $m = (m_1, \ldots, m_d) \in \mathbb{F}^d$, where $\mathbb{F} = \operatorname{GF}(2^n)$.
Sample the secret seed as $d$ uniform field elements:
$$s = (a_1, \ldots, a_d) \gets \mathbb{F}^d$$
and define the hash function as the inner product over $\mathbb{F}$:
$$\boxed{h_{a_1, \ldots, a_d}(m_1, \ldots, m_d) = \sum_{i=1}^{d} a_i \cdot m_i}$$
where all additions and multiplications are performed in $\mathbb{F}$.

![[CR_UNICO_inner_product_hash.svg|660]]

> [!example] Concrete example ($d = 3$ blocks)
> For a $3$-block message $m = (m_1, m_2, m_3) \in \mathbb{F}^3$ and secret seed $s = (a_1, a_2, a_3) \gets \mathbb{F}^3$:
> $$h_s(m) = a_1 m_1 + a_2 m_2 + a_3 m_3 = \langle s, m \rangle$$
> The function takes an $n \cdot d$-bit message and an $n \cdot d$-bit secret seed and compresses them into an $n$-bit digest.

**Theorem (Perfect Universality of Inner-Product Hashing).**
For every pair of distinct messages $m, m' \in \mathbb{F}^d$ ($m \neq m'$):
$$\boxed{\Pr_{s \gets \mathbb{F}^d}\big[h_s(m) = h_s(m')\big] = 2^{-n}}$$

**Proof.**
Fix two distinct messages $m = (m_1, \ldots, m_d)$ and $m' = (m'_1, \ldots, m'_d)$ in $\mathbb{F}^d$, and define the blockwise differences:
$$\delta_i := m'_i - m_i \qquad \forall i \in \{1, \ldots, d\}$$
Since $m \neq m'$, there exists at least one index $j$ such that $\delta_j \neq 0$.
Without loss of generality, assume $j = 1$, so $\delta_1 \neq 0$ (the argument is identical for any coordinate $j$).

A collision occurs if and only if $h_s(m) = h_s(m')$, that is:
$$\sum_{i=1}^{d} a_i m_i = \sum_{i=1}^{d} a_i m'_i$$
Moving everything to one side and factoring out $a_i$:
$$\sum_{i=1}^{d} a_i (m'_i - m_i) = 0 \iff \sum_{i=1}^{d} a_i \delta_i = 0$$
Isolating the first term $a_1 \delta_1$ (whose coefficient $\delta_1$ is guaranteed to be nonzero):
$$a_1 \delta_1 = -\sum_{i=2}^{d} a_i \delta_i$$
Because $\delta_1 \neq 0$, its multiplicative inverse $\delta_1^{-1}$ exists in $\mathbb{F}$, giving:
$$\boxed{a_1 = \delta_1^{-1}\left(-\sum_{i=2}^{d} a_i \delta_i\right)}$$

Now fix any choice of the remaining seed coefficients $(a_2, \ldots, a_d) \in \mathbb{F}^{d-1}$ (remember $m$ and $m'$ are already fixed).
Because the equation is linear (degree $1$) in $a_1$ with $\delta_1 \neq 0$, there is **exactly one** value of $a_1 \in \mathbb{F}$ that causes a collision.
Since $a_1$ is sampled uniformly from $\mathbb{F}$ independently of $(a_2, \ldots, a_d)$:
$$\Pr_{a_1 \gets \mathbb{F}}\big[h_s(m) = h_s(m') \;\big|\; a_2, \ldots, a_d\big] = \Pr_{a_1 \gets \mathbb{F}}\left[a_1 = \delta_1^{-1}\left(-\sum_{i=2}^{d} a_i \delta_i\right)\right] = \frac{1}{|\mathbb{F}|} = \frac{1}{2^n}$$
Because this equals $2^{-n}$ for every choice of $(a_2, \ldots, a_d)$, averaging over all $(a_2, \ldots, a_d)$ gives:
$$\boxed{\Pr_{s \gets \mathbb{F}^d}\big[h_s(m) = h_s(m')\big] = 2^{-n}} \qquad \square$$
Thus the inner-product hash family is **perfectly universal**.

**Main limitation:** inner-product hashing requires a secret seed of length $n \cdot d$ bits—as long as the entire message itself.
