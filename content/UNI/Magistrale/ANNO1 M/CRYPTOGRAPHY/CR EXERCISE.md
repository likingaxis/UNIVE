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


Quello quello che tu mi hai detto prima è molto interessante perché il tuo ragionamento è stato: forse se la chiave non è esplicita all'interno dello schema, significa che noi possiamo fare una proof che non è basata su attacco diretto, comunque facendo una controprova matematica, bensì dobbiamo comunque strutturare un game. Tu tu questo mi hai detto, questo è un pattern che potrebbe effettivamente esserci. Cioè, tipo noi, ad esempio, in questo esercizio qui abbiamo Fk, dove K è appunto non associato direttamente a quella che è la crittazione.


Cioè in teoria la nostra costruzione di h0 e h1 era comunque basata sul mods of operation. Cioè tu prendevi il mods of operation e gli sostituivi semplicemente la funzione con una random function, ok? Ma quello è diverso da mettere una random function e basta con l'esi sampling.Rimaneva la stessa, quindi tipo in questo caso noi abbiamo FK di N più I più Mi, no? Ok. La costruzione rimane la stessa, solo che tu sostituisci FK con R. Giusto? Ok. Questo cosa significa? Che noi non abbiamo la certezza che anche quello, tra virgolette, sia sicuro, ok? O comunque che sia indistinguishable se scegli il messaggio 0 rispetto al messaggio 1. Perché magari è una random function che dà una una precedenza a uno rispetto all'altro, capito? Cioè perché perché tu non c'hai R di X, ok? Tu c'hai R che poi viene applicato all'oxor di altra roba, ad esempio lì in quel caso, giusto? Quindi tu che fai? Per dimostrare che H0 è circa S mi pare, rispetto ad H1, tu a chi a chi ti devi fare riferimento? Una volta che hai finito le random function con l'ESI sampling, Per forza di cose devi salire al livello successivo e ci devi buttare una roba semplata e basta. Capito?