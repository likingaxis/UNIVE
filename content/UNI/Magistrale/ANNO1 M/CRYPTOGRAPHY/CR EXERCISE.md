## Proof by contradiction

We want to prove that if the underlying primitive is secure ($H$), then the construction we build from it is secure ($T$).

We **keep $H$** and temporarily **assume $\neg T$**.
In other words, suppose an efficient attacker $A$ can break the construction.

**How could we use $A$ to break the primitive?**


The **reduction** $B$ is an algorithm that uses $A$ to attack the primitive.
In a typical security game, $B$ receives a challenge for the primitive and uses it to simulate the game that $A$ expects.
It then uses $A$’s output to answer the original challenge.
![[BERSW_contradiction.svg|575]]
For the reduction to work, we must show that $B$ runs in probabilistic polynomial time and achieves a non-negligible advantage whenever $A$ does.

**Where is the contradiction?**

The hypothesis $H$ rules out an attacker like $B$, yet assuming $\neg T$ allowed us to build one.
Since $H$ is given, we reject $\neg T$ and conclude that the construction is secure under $H$.


1. \(\mathcal B\) perfectly simulates the experiment expected by \(\mathcal A\).
2. \(\mathcal B\) outputs exactly the bit returned by \(\mathcal A\).