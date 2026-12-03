# CR LESSON 15 - Transcription

With regard to subtraction, right? So we have seen mainly two things. Okay, like one thing was arithmetic mod n, right? And for that, the most important setting for us is going to be when n is a product of two large primes. Okay. Okay, so we have seen that it is possible to efficiently generate large primes.

And we can define n as the product of these two primes, and then we have seen the assumption that nobody knows how to factor in polynomial time such an integer. Okay, the first sort of argument which can be used in order to boost the cryptography, and it's used in many real-world implementation that guarantee indistinguishability. So factoring. Okay.

Factoring is one problem, so in our language this is just to say factoring is a one function, okay, and that's an assumption. Uh, yes. So about modular arithmetic, mod n, remember the most important thing that you must remember is this Euler theorem, which we proved in the last lecture, right? Which is the fact that if you take integers mod n with respect to the problem, it's not every element is invertible, but only the elements that coprime again are invertible, and the number of elements that coprime again, its multiple of n, is called phi of n.

Right, which is a function that you can compute as a function of the factors of n, and phi n is the order of this of this group. Okay, the group. Then start with multiplication. So, particularly, if you take any element and raise it to the power of phi n, you get one, which is the definition of order. Okay.

These are the most important facts. Okay, that you need to remember. For arithmetic mod n. Okay, then there is arithmetic mod p, which is a special case. Okay, in this case p is a prime, right? And this prime is going to be public. Okay, so see the difference. And the secret is.

The problem, the factorization of it, because that's what it does to compute even n. Okay, if n is equal to p prime, it's called a prime number. Factorizing makes it n, which is prime. But on the other hand, mod p, right? First of all, the order is p minus one in this case, because every element smaller than p is coprime.

Since 80s, right. And moreover, also that this. So for this reason, of course, all elements are going to be invertible except the. And in fact, this third result is a second group, which is another important thing that we have mentioned in the last lecture. Namely, there exists a generator which generates the entire group by repeating the basic operation how many times? Well, as many as the order of the group. The order of the group is p minus one.

G to the zero, G to the one, G to the two, G to the p minus two. Right? Until the origin, G to the p minus one, because again one by the Euler theorem or Fermat. Okay. Yes. So that's the other important thing. Okay. All the operations in these groups, in these structures, are efficiently computable. Okay. There exist at least, see, there exist polynomial time algorithms.

To compute the inverse when it exists, to compute addition, multiplication, right, inverse, no, and modular squaring, which is most important. Remember, squaring, multiplying. I believe that we have seen in the last lecture as well. Okay, so what is the hard problem in that style? The hard problem in that style was this discrete log problem. Okay, so which is?

Every element can be written uniquely as g to the x for some x, okay? And x is unique, right? So this is basically a bijection, okay? From from all the elements that we start to the exponent for every element, just one exponent, yeah. And if I pick a random x.

Right and I compute the g to the x mod p and Alice computes x and this is called the discrete log problem. Okay, given y random, right? Compute the unique x such x such that g to the x is equal to y. Yeah, this is called the discrete log because also the.

X would be the logarithm of y with respect to the base g. Okay, but it's discrete, no? Because there are only there are only possible values zero, one, up to prime, so no. Okay. Next, of course, by brute force you can find x, but nobody knows how to find x in polynomial time, and it is another well-studied problem by mathematicians. Okay, and the best algorithms take sub-exponential time. Classical algorithms.

Everything classic, you know. Okay, so this was the summary, more or less. So we kind of start to see that from these problems we have some sorts of hardness. Okay, so for instance I can do this. I can take a random x, compute g to the x, and I can publish g to the x to the world. Then nobody can compute the secret key. Okay, this already start to sound like kind of public key crypto, right? Because I can.

Compute something, which is a function of my secret key, and I can publish it to the world, and everybody can use it, but nobody can compute the secret key. Sounds kind of useful, okay? And these ideas were the main ideas behind the development of public key cryptography, okay? And in fact, the first application of public key cryptography was the Diffie-Hellman protocol, which is what we were discussing at the end of the last.

Lecture. Okay, so Diffie-Hellman was the first to propose key exchange. In fact, okay, so key exchange came before public encryption. Okay, public encryption we didn't define yet, but we'll define it soon. I mean, you can think of public encryption as I can encrypt by just using the public key of the receiver. Okay, so in order to encrypt, I do not need A shared key, but I can just use the public key of any, and the the the security can degrade. Okay, so this came after. It came. It came after in the history of public key cryptography. So we should be able to compute the x given just the number g. Did you have some trouble with log right?

Given G and G P N, G of course everybody knows. The group is not secret. Okay, no security by security. Everybody knows P, everybody knows G, and everybody knows the group. Okay, the only thing you don't know is N. Exactly, and N is actually computable even if I give you what. Okay, what is G P N? I give you what. That's the important thing. Okay, okay. So the Diffie, okay. So they proposed this like a different idea. Okay, so they proposed like an immediate application of number theory to crypto, but with a slightly different purpose than what we considered until now, of course. Okay.

Which is the problem of like how do we check? We all know that all good symmetric crypto can can help us to build as a huge challenge, as we have studied in this course very well. No, now of course the problem is if we have like a huge number of people that communicate over the internet, how can we communicate securely without sharing the key with everybody? No, which would be like impossible, right? So.

So public key totally wants to solve this problem. Yes. So how do you solve this problem? You try by sharing the key over each other. Remember, this is crypto man. Crypto man, I think is in fact, nobody knows how to do this without without assuming one function. So the assumptions needed in order to build.

Key change and public key crypto are beyond what we have seen so far. So you cannot just assume what happened. This is a negative fact, which we are not going to prove, but but it's a fact. It's hopeless. Nobody can construct a public encryption from a function. It's just impossible. So you need something more. You need some kind of more structured hardness. Yes. In fact, like what number theory is a source of structured hardness. It's not just the function is impossible, but there is also a way to kind of yeah to kind of invert it given a secret key. So I will tell you like a little bit with more details what is the kind of general hardness that we need in order to do public key cryptography.

But before that, I wanted to finish the discussion on this Diffie-Hellman protocol. Okay, so Diffie-Hellman protocol. Okay, it was like yeah. So because this this catalog is idle, what do they do? Alice and Bob. They share each of them send a message. Okay, it's an interactive protocol. Alice sends due to the X, and Bob sends due to the Y. Well, X and Y are chosen at random. Yes. So then they they define the shared key to be key to be X.

Why? In the expo, yes. They they can compute this in an arithmetic way. Alice computes G to the y to the x because she knows x and Bob computes G to the x to the y because he knows y. Yes. And he doesn't know x. Okay. Okay. So that's the entire idea. Okay. And I mean.

Most of the assumptions that are using modern cryptographic systems, or at least one of the most famous and important and broad family of assumptions, is the discrete log problem. Okay, but actually not really the discrete log problem, at least for what is using practical in practical systems. So let's try to follow the principles that we try to understand, like the real world crypto.

Of course, crypto is very broad. You can you can construct crypto from different problems. Okay, but let's try to kind of follow the guideline that we really want to understand what is used in the real world. Yes. So and then other factor in the in the real world the crypto systems that for instance are based on discrete log, okay, they are not really based on discrete log. They are based on other problems, which are not the same as discrete log. Yes. When did this problem come from? From the Diffie-Hellman exchange problem.

Okay, they are very related to cryptography, and that's why people believe they are, but they are not the same. And the same is true for factoring. Okay, factoring is a hard problem. Okay, but the people that invented that say they did not succeed in constructing an encryption scheme which is as secure as factoring. They only succeeded in finding an encryption scheme which is as secure as some other structure, which is not secure than factoring.

Okay, if you see this in a segment, this is the normal. There are many, many, many, many, many more. Okay, at this time, of course, to explore all of them, but I will try to kind of touch upon the ones that are used in practice. Okay, so many questions. So now the question: What kind of assumption you want, you need, if to show that the problem is secure?

Okay, so that's kind of like kind of reverse engineering approach. Okay, so the other protocol it looks kind of interesting, no? Because we can exchange this yet. Yes. You calculate the mod p. Of course. So I I do not write here, but if you want, I can write it here. Just for brevity, I always forget to brevity.

Of course, every operation is done in the group, in the group, and then we do all the operations in that group. In this case, it's just multiplication. Yeah. Okay. Okay. So then, then sure. Okay. So of course, like the security of this problem is related to the discrete log problem, because if you can solve There is a lot of problems. You can break this product. That's for sure. That's a fact. Yes. Because if given C to the S, I can compute S. Then even if I'm passive, right? So we are just talking about passive here. Then I can I can compute K. Okay. So this gets a lot as to say something about the security of this product. Yes. Okay. But then.

On the other end, like if you start from the other edge, like so, what is security? What is security? Security is, I don't know, hardness of computing the key, right? Which was this what we started to define in the last session? The key should be hard to compute. I mean, of course, if the key is easy to compute, what do we do with this key exchange problem? Uses, okay? So what does it mean the key is hard to compute? Just look at the problem. I mean, from a passive adversary, passive adversary cannot compute the key. What does it mean?

Given G to the x, H to the y, you should not be able to compute G to the x. Yes? Of course. Again, if I can solve discrete log, I can compute the key. But is computing the key the same as solving discrete log? Right? Nobody knows. So this is just another assumption, okay? Which is called the computational Diffie-Hellman assumption. Okay.

Students, given students, G2Y compute students. Assumption: no probabilistic polynomial time adversary can solve this problem except with negligible probability. Okay, so now we have a new assumption. And then, of course, you can now keep going, keep asking the more, more and more. No, yes, okay. It's hard to compute the key now. But what if I compute half of the key?

What if I can compute the first ten bit of the key? Then the key is not uniform, and the entire crypto that we study until now is based on uniform random key. Yes, so all of you. So computing hardness of computing the key is probably not the right definition. The right definition is more the key should be random. Okay.

So what does it mean that it is random? Again, just look at the problem. Given g to the x and g to the y, the key which is g to the x y to be distinguished from random. What does it mean? Random in a group g to the z for a random z. Yeah. Sorry. No. Of course. Again, if the discrete log problem is easy, of course I can distinguish the key from random because I can compute g to the x y. If I can't compute, then I cannot distinguish.

Yes, but is this the same as the discrete log problem? Okay, is it the same? And the answer is no. This time we know. In general, it's not. Okay. In fact, as I was mentioning, the very last line, the last lecture, there are mathematical straights. Okay, like in fact, the simplest straights that we start until now and that we start.

For which the discrete log problem is really tough and nobody knows something, but the DH problem is easy. Okay, so we want to do if we are man, we need a key exchange. Okay, only with passive security for now. Okay, we need to change the structure. So we cannot do this protocol as a direct step. This protocol is not secure, not secure in the, not even passive. It's security in the sense of the key is in this English book from.

Okay, so let me show you now why this is the case. Okay, let me show you. Yes. So you say that this protocol we have here is, is not hard to be stealing the secret key around. Yeah, it is. Yeah, I agree. Then, you know, although it will be kind of still, still secure. Okay, the only thing you need to do is to change the group. You just need to change the group. Everything what we said, we remain true.

Yes, so DHC DH, they are. I can define them in any group, so long as the group is cyclic. Yes, I can define and it's multiplicative, right? So then I can define this group and I can define DH and I can define DH. Yes, the only thing we need is to find a group where we believe this is that. Yes, unfortunately, as I'll show you now, this is not that either.

But there are many examples where people believe this. Okay. Okay. So of course now, right? I mean this is like kind of like a lot of like questions. I mean, okay. So so you see, like we were trying to do things, but then we realized that we need to change and introduce more stuff.

Which is maybe like a kind of anomaly. So I mean, you would like maybe to do crypto based on problems that are more robust. So this problem exists from the 1978. AES exists since 2000. That's a different so it's a kind of different kind of assumption. I mean, maybe this assumption is like more related than to kind of problems that people really studied carefully, you know. But it's a new assumption.

Of course, in theory, it's like a super important question to say like can we do this just assuming D N? Can we do crypto from D N? Only D N, not C D H, not D H. Can we do crypto from factoring? Can we do crypto from all the problems that have been studied for thousands of years?

Yeah, so it would be yes, we can, we can, but okay. So what do we want to study in this course? Okay, so let's study what people use. Okay, so that we need to make a choice. Okay, okay, great. So, so factor. This thing that is institutional. That factor.

Ddh DDT in that picture. Okay, Ddh DDT in that picture. So let so in order to show it, not to prove it. So the reason why Ddh DDT. It's because because of the following definition, which is called the quadratic residues. Consider consider the quadratic quadratic residues. What are these quadratic residues? In in that particular, the quadratic residues are the elements that admit a square root.

Modular square root. Okay, so right, I mean over integers you can compute the square root of any element, right? But no, modularly. The question is which element of that side has square root? Okay, an element that has square root, modular square root. Okay, which means why he was like square root of that in the group? Yeah, this is a fourth.

We go to the discrete. So we go to the discrete that q p. Okay, which are the elements y such that as I said, y is equal to x squared for x in the field. Okay, what does it mean? It means that. It means that because every element is g to something, no, in that pizza every element is g to something. It means that this something is not even. Okay. Okay. So the reason why DH is not secure in that pizza, it's not true hard in that pizza, is because of the distribution of the quadratic residues in that pizza, intuitively. Okay, and I will now show you.

So the first thing is, of course, we should not. We can test. So the first thing is, given p, we can test if Fermat meant is a is a quadratically crazy word. It is to test if if Fermat meant is a quadratically crazy word. So we can test. We can test. X in number what? Y in QRP.

Uh, by checking the following, y the p minus one alpha equal to one. Okay, so if it is one, it's a quadratic residue. If it's not one, it's not. Okay. Indeed, indeed. So let's say that y is g to the two z prime, okay, which means a quadratic equation. Yeah. So then, g is a y to the p minus one alpha.

Is equal to g to the to the z prime times p minus one, right? Yes. And so, what is g to the and what is it? What is it? What? It's why this one? P minus one is one. So this is the same as g to the p minus one to the z prime, which is one because this is one. Yes. So you see, if n is square, then that is true.

If y is not equal to g to the prime minus one, then g to the y to the p minus one up. What is it in this case? It is same as before, no? It is G. So it is G to the G to the two z prime plus one to the p minus one alpha, which is G to the p minus one alpha times.

One, which is different from one must be sense. Then because the power is less than g than g minus one. Yeah. Okay, so so you get that. Okay, so given an element, you email. So any in this database, and I can test it, it's correct or not. Okay, now the question, like, so what is the distribution of squares? Okay, so how many squares are there in fact, p minus one half. Okay, so like you can think of this.

Zp, which is made of p minus one elements, has been divided into two parts, two halves, the square and the non-square. Yes. And how many are the square? p minus one. Yes. And the other are also p minus one. What does it mean? If I pick random element, it's the square with probability.

Yes. So, if I pick a random x and I give you g to the x, this is going to be a square root probability. G to the one is going to be a square root probability. G to the d is going to be a square root probability. What about g to the x one? Yeah. Okay. See the point where I'm going. So, so what about what about?

G to the x y. Okay, so well, G to the x y is a square. Is a square is the power. G to the x y is even, no? Right, which means that this is true if either. Either g to the x or g to the y is equal, right? Right? Because two factors for either x or y could be even, or both. Yes, which is two by four.

Then, okay, so then you see this. This is Q now. So on the other hand, so so for random x y, g be x y, x squared. With probability three or four, no. And for random x, g to the x is a square, is a square. With probability one. Yes. Uh. Okay. Okay. So now, so then the link.

Right, so the distinguisher given x equal two to the x, y equal two to the y, and d, right, is going to test if d is a square or not. How does? Algorithm one: If you only d is a square. Okay, so now this is true, right? Because it is more likely that it is a square if the input is different, right? Because in one case it is square with probability three over four, in the other case with probability one half. The difference is not negligible.

Yes. See there. Okay. So you need to keep spotting. Just one. Yes. So the two sharers that I used the one out for probably when you upload yes the better. Yeah. Which is a lot. Should be negligible to be able to distinguish. Yes. Can we be only when numbers? Only squares. Only only odd numbers. For random access that Y be only odd. Yes, yes. So this will be kind of this will be really like so this solution is avoid this distinguishing between squares and non-squares. How everything is square. You will actually have to take everything is square.

Okay, so the fix, simple fix, simple fix. Okay, you need to be careful a little bit how you do it, right? Because you need to put yourself in a group which is still cyclic and of prime order. Okay, so so the way to to fix this is to say just only look at squares. Only look at Square. Okay, what do I mean by it? Let p equal to two q plus one for p q primes. Okay, which means that p is prime. Okay, as before. Okay, so then if I look at that bit done, that bit done, then alpha element square and alpha non square. How many are squares? P minus one over two.

Which is equal to q, and q is also prime, which makes this the subgroup cyclic. Okay, so then, then g, then g equal to q r b, q r b is still cyclic, and for order. Okay, here nobody knows, nobody knows how to solve. D H without breaking the. Okay, there is just no attack and nobody knows how to do it differently than breaking the. The only way they know is to break the. Okay. Okay. In fact, you can actually even prove that for some.

For some kind of restricted algorithms that cannot exploit the structure of the group, it is a little bit of a strange thing to define. But if if algorithms are generic, okay, so they cannot really like exploit in a strange way properties of the group, but they can only do generic things, then these two problems are actually equivalent. Okay, but in general, we do not know.

Okay. And in fact, the more structured, the less generic the algorithms are, the better the attack works. Okay, in fact, in practice, you try to define these problems in groups where all the generic algorithms are possible, all the generic attacks are possible.

Which is not arithmetic mod p, so this is another instantiation which is used in practice. So in practice there are two instantiations of this Diffie-Hellman and this key log, and for the entire cryptography it is implemented and standardized in the group. The first one is so which means Diffie-Hellman protocol.

So actually, g raised to the power q r p over the q. Okay, so what you really do is this. For instance, eh, for instance, you do you do it in QRP. So G is a generator QRP. Not that big. That's all it. So you just do the same protocol but in different room.

Yes, which has order q. Okay, which is the subgroup of the square. That's it. So good. It's almost correct. Okay, so this is the first example of a group where the DH is is being used. Okay, there are there are other examples we will understand to study in depth.

So there are more examples, and these are also used in the algorithm. There are all the examples, both related. Tutokond, Euclid code. Okay, we will not have time to study this. Okay, it's another branch of number theory. Okay, so basically, basically, you consider.

One considers the cubic, cubic, curve mod the prime. Okay, which is something like I don't know, like y equal to x cubed. Plus a x squared plus b x plus c. Okay, not like this. Okay, it's not really like this actually. For the actual choices, some of these a and b would be different. But this is a general equation of a good one. And we take it mod p, mod prime. Okay. And this is like a completely strange thing.

So I mean you have this code right. You can imagine this code over the integer kind of okay. So something like this. Okay. So and now you take the points of this of this thing right. This p, this q for example. Okay. So so like in order to define in order to define kind of a discrete log kind of assumption, you need a cipher. So that's all you need.

Okay, with some operation. Okay, so in practice there are different examples. So I did, I did use a popular one is elliptic curve. Okay, which means you take this curve, which of course is over a field, but then you just take the point mod p. Yes, so this is the set of points plus some other point which is kind of can denote, not parallel, that you need to kind of add it to the curve. Okay.

This is called the infinite point. Okay, and then you need to define innovation. Okay, what is innovation? Innovation looks completely weird. But somebody proved it's it's it obeys to the law of a group. Yeah. And the operation starts like this. I'm not gonna do it formally. So I just give you the intuition. You take the line between T and G.

So and then you take this point and you reflect it to x with the vector and this is P plus Q. Okay, so if you take a line, it will intersect in the general it will intersect with the curve in three points. Okay, then you take this third point and you reflect it with the spectrum, and this is your sum. Okay, that's the sum. In general, okay, of course there are edge cases. So the this line could be tangent and so on. Okay, but this is the most common case.

Of course, you need to take care of it. And then you can prove that this is a, this is indeed a group operation. Okay, the proof is kind of involved. I'm not gonna define it too good, and I'm not gonna prove it. But it's just to mention. Okay, another example. How does it look like? It looks okay, and this is implemented everywhere. TLS implements this, for instance.

Okay, why why people prefer elliptic curves over QAP usually? Because as I told you, like there are structures in which the generic, only the generic algorithms work. Okay, so the best algorithm for solving discrete log only works in arithmetic module. Yeah, if you change the loop, this particular algorithm which exploits specific properties of modular arithmetic does not work.

Okay, only other algorithms work in such a way because they are the the algorithms are lower. This means that for even security level that you desire, you can choose smaller parameters. Right? Because of course, intuitively, the larger the group, the more difficult the problem is.

Actually, if you think about before, no, so right. So the the the worse, the worse the algorithm perform, the smaller the parameters can be. The smaller the parameters can be, the more efficient the construction is going to be. No, so one thing is to say we need to do modular operations over a 2000 bit.

Number, right. Another thing is to say you just need a 600 bit prime. Yes. So these are kind of the order of mind to them. So for RSA factoring, you need the 2048 bit number. Yes. For discrete log, you need over elliptic curves something around like 300 bits, 340.

Much much nicer. Okay, so that's why people today prefer elliptic curves. Okay. Okay. So yes. So for the purpose of what we we are going to use, we just take like kind of a more abstract point. Okay. Whatever. We saw that there are a couple of groups where this problem is very hard. From now on, we just assume a generic group.

So whenever we want to do crypto on this set, longer we will say there is a group which is cyclic, and it has prime order q, and in this group the D H S algorithm works. Okay, and then we just take from there. Okay. Okay. So far so good. Okay. So. Let's put it into action. So let's see. Thank you. What can we do with it? So let's. Before, I mean, there are still a few things that we will need, but but these are the main kind of at least yeah. So these are the main assumptions that we're now using in the rest of the course. So kind of part three.

But not really factoring, as we will see. Something related to factor, which we I'm not, we didn't define yet, and we define specifically when we talk about RSA. So let's. I don't want to start with RSA because then the questions like the assumption even like more strange. So let's start with discrete log. I think discrete log is very very Okay, so then also we want to bring at some point a little bit of post quantum post quantum assumptions, so that we need kind of different assumptions. We didn't we didn't even use them yet. They are not very hard to define, even just to define what happens to to understand why they are really hard. I will try to give you some information about that. Okay.

Yeah, but let's do this later. Okay, so let's do things like step by step. Okay, I don't want to like do five lectures of assumptions. Okay, so let's so let's let's start to put them in action. Okay, so like let's see some applications. Let's see some applications. Okay, one application we already saw. It's kind of the Diffie-Hellman key exchange.

Yes. So the Diffie-Hellman key exchange, of course. I mean, this is kind of the core. This is the core of the Diffie-Hellman key exchange. But the real world of the Diffie-Hellman key exchange, of course, is not just this. Okay. And it's also kind of a complicated topic. Okay. How to design a security exchange protocol is not an easy thing.

And right, this is the core because it's only passive security. Okay, but I mean, actually, key exchange protocols must be active. Okay, so right, which means they should be secure even if there is a man in the middle that changes the message that is sent from Alice to Bob. Yes.

Okay, and the way to do active security exchange is to in fact use another particular primitive, the Diffie-Hellman. Which is digital signature. Okay, so maybe when we find digital signatures, we can discuss a little bit about active security of the Diffie-Hellman protocol. Okay, but this is the core. Okay, so like just take away, just standard way to make Diffie-Hellman active secure. This is TLS 1.3.

Okay. Although the definition is very complicated, so key exchange is kind of complicated thing because it's not like you know, they are not sending this sort like Alice and Bob. Alice sends a message to Bob. That key exchange is like a mess, not so there are like tons of users that do key exchange.

Okay, and then an adversary can like corrupt the users and learn some of this thing. Can tap the session with Bob and take the message from that session and put it in another session. You want to model this thing, which makes the definition kind of complicated. It took like I think over 50 years before people really understand how to do it. That was kind of well understood.

And indeed, this letter to the ultimate letter to the last one point. But it took like a very long journey. So I will change to give you some information about this also later. But because we will need digital signatures, let's postpone. Okay. So for now, let's be happy with passive security. That's already enough. But it's not very easy to see that.

Most of the assumptions that we introduced so far, in particular this case, no longer they easily give us all the crypto that we study in Argentina. Okay, so so let's let's redo all the crypto we did in Argentina. Okay. In five minutes. Okay. Okay. I mean, just as a warm-up, yeah. So because of course, these very simple ideas and these very simple ideas are also the main ideas that we have in public key talks. Okay. Okay. So of course, I mean, of course, I'm just joking. It's not really five minutes. Because so what I would say is five minutes. We rely on things that we have proved with with that work.

Okay, that's good. So, so what did we do again? Now, wait, wait, what was that? Okay, this, this thing. Just yeah, this one. So, but then we did PRG, and then we did get, and then we know we can do PRFs, we can do that. Right. So we are going to show other PRGs and PRFs. Okay.

Okay, so PH is it's also new because DDH is basically just already DH. So PH, so DDH basically gives PH. You need like so you take. So this is the standard notation that we are going to use. As I said, too many abstract. We will assume that there is a group gen algorithm that generates the description of a group G, which is cyclic, which is generated by G and prime order, elliptic or or the subgroup of squares, not yeah. Okay. In practice, in daily work, actually these groups are just like standardised by the name. Okay. So the name is the same.

If you want to do this particular base, you have to use a linking code, blah blah blah. Okay, and everybody knows this could be specific. Everybody knows it. Yes. Okay. For the for a for a particular choice of the parameters. Yeah. At the end, understand the location of. This is gem. Say what? At the end, understand the location of GGM. Yeah. So I mean, I want to kind of abstract things away. Yes.

And I want to say there is an algorithm that can efficiently generate the description of a group. Okay, could be like an elliptic curve, or could be just, or could be just a generator of QRP, for example. Generate a random prime along with the generator of QRP. That's one example. Okay, in practice, though, because this is public information, okay, you do not really need to run, you do not really need to run this algorithm, okay, because they need to validate, okay, and everybody takes what they need. It's a recommendation. Okay, the list is a recommendation.

What to do? This is log-based crypto. I recommend that easier you use this group, this prime, and so on and so forth. Yeah. Okay. You might have read that some of these algorithms were backdoored. Have you read about this? Sorry, what? Lambda is the security parameter. The security parameter. Yes. So I mean, this is like a little more complicated, not in the sense that yeah. So this is kind of abstract notation. Like it's not really like this that there is a one-to-one mapping with the length of q and the security parameter that you want. Okay. So lambda is kind of more measuring like how much security you want, which means.

What should be the probability or the number of steps required by the best algorithm? So lambda is like I don't know 80, okay. But if I want 80 bits of security, I'm not going to take Q which is 80 bits, okay? Because the complexity of the best algorithm is not just corresponding bit by bit with the length of the modulus. You take the index calculus, which is the most efficient algorithm for solving discrete log, and then.

That algorithm, we know that if we set the key to be 300 bits, no, then the algorithm takes two today days. So it's basically the log n plus the complexity. Yeah. Okay. Yes. Yes. Exactly. Yes. Yes. Indeed. Okay. And this work is, however, done by Denis. For you. Okay. So let.

At least in this in this case where the the structure is public, okay. Of course, if you need to generate another safe key or like you use factory, then you need to generate yourself the primes because they are secrets. Okay, you need to think for yourself. But this part is just public, so then it's not okay. Okay, so then okay, so then you hope that this is secure. But as I was saying earlier, in the past, for instance.

It was evident that for some of this of this topic, choice of parameters, they need generated by holding the secret information. I mean, it was not exactly this thing. It was more actually it was like related to elliptic curves. So you can think of it like this. So like.

There is actually another generator that needs not just a generator g, but also like an initial part of the group, an element h, which is g to the x, for times. Okay, so in order to generate, to to say everybody should use this generator. Okay, this generator depends on public point, on a public element of the group, which is h. And what is h? H is g to the x.

Okay, X nobody needs. You should just forget it. Except that if you do not forget, if you keep it, then you can predict the output of the generator from now until the end of the day. So, so you can predict what the generator is going to output in the future if you keep it. Nobody knows X except the user that actually generated the key along there.

No, and he kept it. Okay, and then because generators can be used in order to stay in secret, as we studied. If you can predict the output of the generators, the key, and then they need like rating or whatever people were saying around the world. So this was revealed by Snowden some years. The algorithms can be better. So this X is better. That if you keep it, you can break crypto.

Yeah. So G and Q are the generators in this case. Say what? So G and Q are the generators. Now Q is the order. Right. G is the generator. Yes. Okay. Okay. So now this this PRG. Okay. I'm going to say. So you can think of it like this. So that the generator G.

Kind of hard y is g and q, okay, and it takes as input x and y, okay, and it outputs g to the x, g to the y, and g to the x y, okay, which is in g cube. Okay, so it takes. This is like an element of Z cubed squared. Okay, so this kind of takes like two parameters or two exponents to be more precise, and it it gives you three elements. Okay, so it stretches. Okay, so this stretches.

Okay, so it matches, and any the P R G over G cube by this G. Let's put this P R G because G to the X, G to the Y, G to the X Y is distinguishable from G to the X, G to the Y, G to the X Y. Okay, so the P R G over G cube. Okay, so of course, in most of the applications that we studied till now, like symmetric crypto was more kind of like binary, no? So, like P H G over C two is not necessarily P H G over B, right? So, and this is also true for the U F I protocol, no? So in the U F I protocol.

When they, when they, yeah, when they, when they exchange the key, right? In the end, they, they, we said that by the digital signature they end up with a secret key, which is random, random what? Random with G, yes? See, see the point. They exchange a key, which is random, random more than what? Random more than G.

Like this, we are going to start with just in the English on Fernando, Fernando. What's over G? Okay, over G. Okay, in practice, in practice, it depends. I mean, in practice, of course, like you encrypt bits, okay, of course, and also because the computer uses bits mostly. But bits can be used in order to represent all the text, for example.

So usually it's not a problem. Like you start with bit and you end up with group element. The most tricky question is when you have group element you need to turn into bit, right? And it could be worth taking up because for instance it's not guaranteed that if I have a uniform random group element as a bit string, it is a uniform random bit string. So any tool must do post processing, yeah? Usually.

For public cryptography, it will not matter, okay, because plaintexts are gonna be from bits to group elements, yes, and then from group elements to bits, yeah. But when we intend to want to say that something is uniform and you want to turn it into group into a binary string, right? You need to do it in a way that kind of preserves the pseudorandomness or the randomness. I mean, the For Diffie-Hellman, in the in the real Diffie-Hellman protocol, okay, I just said this is not the real Diffie-Hellman protocol, it's just a passive secure version. But one of the things that you need to do in the Diffie-Hellman protocol is to extract, because in this this is a pseudorandom key over the group, which means that because pseudorandom, in two degrees, we have like lots of minutes.

Yes. What do you do in order to extract? Extract. And what is an extractor? A hash function. You take hash function. Hash function is a kind of analytic extractor. And you just shift. Okay. And then you take the output as a bit string and this is your key. Okay. So this is what is called a hash key derivation function.

You take something which is, which is just a computational extractor. Yeah, we have studied extractors in this course, right? So in practice, people just use Shafi as an heuristic computational extractor. It's heuristic; nobody can prove this to be to be a extractor. It's based on the assumption that Shafi is a random function.

Okay, so it has a factorization attack. Okay, so in practice this is what you need. Okay, but if you want to do it in theory, what you really need is a computational attack, which is something that attacks from millitary to kind of real entry bits. Yeah, so this can be done. Okay, so but.

Going back to this PAG, okay. So we, for now, just just be happy with this like being a PAG over over G, okay. Doesn't matter so much, okay. I I don't want to put like no so much emphasis to do this kind of practice, okay. Because anyway, like PAG is practice than what we studied before in this course is not like this, okay. Just just want to show you that these assumptions imply what we did in the theory, some extent, okay. So we have a PAG by definition. PAG is a PAG by definition.

Okay, it is less clear than to be a cipher factory much easier. Okay, but you can do that, and the way this is done, it's actually more related to the hardcore bits that we studied at the beginning of this course. Okay, but. But this is way more complicated. Okay, so DDH gives a trivial, gives a trivial BGG. So, and the stretch can also be improved actually. So we can also improve the stretch. We can easily improve the stretch. I can define it.

So what am I doing? I enlarge the system, but I reuse the same x. Okay, so then for every y, I get a random element, but reusing the same x, which improves the search, because I just use one x and many y. Okay, so I do basically like G to the x. G to the y1, G to the x y1, and then G to the y2, G to the x y2, same always the same x, you see? Like G to the yl, and then G to the x yl. This has much less stretch now. For every l, I can, I just need l plus one, l plus one exponent, right? Element of Q.

And I generate two L plus one repeats. Okay, so it's basically like, it's basically like a length doubling P L G, basically, because it goes from kind of L to two L. Yes. Okay, and the proof is just like proof. It's just a simple idea. I have done it. Simple. Just you can try to do it. Just replace pair by pair, to the x y one with the to the z one, and to the x y two with to the z two.

Okay, element by element until you reach 2 to the x, 2 to the 1 and 2 to the d1 and 2 to the d2. So everything is random, okay? It's very simple, I just want. Okay, so actually it's even better than this, okay? And these things also we do not study so much in this course, but actually they matter in practice, okay? So.

So, yes. So when we study, so when we crypto number theory, right? As I said above, um, kind of the security parameter dictates the efficiency of your cryptosystem. So you want a certain level of security, you need to choose to Q to be like I don't know, three hundred bits, and this decides how efficient you are. Okay, which is important, right?

So now, of course, if you design a crypto scheme, yes, and you say, okay, I believe that the DDH is epsilon hard, which means nobody can break DDH except with probability I don't know two to the minus H, yes. So you have your you know you have your security level in mind. And what, how many bits of security you want? This is like a more kind of practical viewpoint then.

Well then, you you you you would hope that, assuming the H is absent or not, your probability is absent of your like for instance, this assuming the H is absent or not, no, then this is a PRG where the advantage of the best distinguisher is also absent, no loss. That's important because in the end, I care about the security of the PRG.

Okay, but it's not always like this. No, like I mean, for example, like this hybrid argument cost a factor of cost a lot. For each switch that I do in this hybrid, I lose one epsilon, epsilon, epsilon, epsilon, epsilon. End time epsilon. What does it mean? No, I need to choose my prime. Yeah, I have that the security of this is two to the minus eighty. Better choose my prime big enough so that it accounts for this loss, no?

Yeah, okay. So this is called tightness of of a reduction. Yeah, which is of course very important in practice. I mean, of course it's not very important for this particular application. This is just a toy. But then, if you like deploy public key crypto at scale, this is super important. If you want to stand a valid, it's important. Yeah, the tightness of the reduction. Okay.

Okay, so this is this simple proof is very loose, just kind of loose. Okay, but actually with a more complicated proof, for instance, in this particular case, you can actually have a tight relation. I don't think I will have time to show it, but okay, maybe later on some exercises. It's not very complicated, okay.

So it is basically, it is basically the observation that given a DH tuple, yes, you can generate many tuples, even just one. Okay, so you do not need to do this kind of argument where you go one by one, but given one, you can kind of like amplify and generate directly many tuples, which are either uniform or Diffie-Hellman. Given the tuple, you don't know if it's uniform or Diffie-Hellman. You can generate many tuples that are either uniform or Diffie-Hellman.

In one go, okay, so no hybrid attack, which means tight reduction. Okay, this property is called random self reducibility. Again, it can be important in practice. If I have time, I will give you an example or more on this. It's not very complicated. You just need to do like a more smart reduction than just doing this hybrid attack. Okay.

Okay, so fine for now, it's okay like this. And then another example is PRS. Let's begin also PRS. So this is called the Naur, Naur, Ringot PRS, and so it's kind of simple. It looks like this. So it's a it's a function f. Which takes as input, okay. It's how do I have this q, this g, and then some? Think of it like as a vector a, and it defines. It takes as input n bits, okay. So this this function, so a is a vector in Z q n plus one.

And x is equal to x1, x n is binary string of length n. Okay, so this this PRF does this. It computes g to the a0 times sorry a0 times the product. Product from i one to n of a i to the x i. Okay, so in other words, in other words, what do you do? You have a secret key which is made of many exponents. How many? N plus one. Okay, n plus one because one element, one exponent you put always. Okay, so then then the output of the PRG is g to something. Okay.

Okay, well, this something is a selection of the a's. Yeah, a zero you always put. Yes, and then in the product you put the a's for which x is one. Right. So if x is one, you include a i in the product. If x i is zero, you do not include in the product. Yes, that the inclusion of the definition. Okay.

Okay, so why is this a secure PRF? Okay, so this yes. So x one to x n belongs to Q. No, zero one. R zero one. Zero one. It's a binary thing. Okay, so. And yeah, so why is it secure? Well, I mean the security is not. I mean if you would have to prove directly, it would not be super easy. But they could use that. This is just a special case of what we already did. This is just GGM in disguise. Okay, okay, sorry. So this is just this is just GGM.

In these guys, so like remember this GGN. No, you have like here you have G to the eight zero. That's the root of the three, okay. And then right, remember there are this zero and G one, right, which were kind of the the. The two halves of of a biancino. Remember, so we keep going like this and like this. Okay, and so what do we have here? We have got g to the eight zero, g to the eight zero, and g to the eight.

And when you go right, you add the G to the A one. So it's like in this layer here, there is just A two. In this layer here, there is A one. And in this layer here, there is A two. Okay. So then you do, for instance, this is G to the A zero, A one. A two, and this is G to the a zero a one. Okay, so this is G to the a zero a two. See? Okay, so.

So you can think of it like like depending on what is the input x, you end up in the leaf of one of these three, right? Which is decided by which bits of x are zero or one. Yes, makes sense. So, so it's basically like in every layer of this tree now there is a PRG. Okay, the only difference with what we did is that this PRG is like a different PRG for every layer.

Okay, so basically the P H G is it's like G of Q G A. It's kind of a secret key P H G. Okay, so in the sense that the computation of P H G depends on the secret A A thing, the password secret key over there. And the P H G does this like like G zero. Right, g one. Right, it needs to be left coming, and this is just g to the p, g to the a, yeah, which is exactly the same. It's like when you go left, you do not, you just output the same g to the zero, g to the zero, g to the zero. When you go right, you output g to the zero times the secret a of the corresponding layer, yes.

So it's a it's a secret key PRG which depends which depends on it. I mean, of course, a secret key PRG as itself doesn't make much sense. So it's because a PRG just takes the seeds. But I mean, if if if this function is like a family of function which is parameterized by a secret line, doesn't doesn't make any difference. And and it it comes up naturally in this construction when you use like a different secret line for everything.

So then it's just the same as Jujian. Because Jujian is secure. Okay. Okay. So from DH you can do PRG, you can do PRFs, and you can do also the last thing. And then we have done for today. Collision resistant function. Okay. Collision resistant function. That also figure from.

From DDH, so actually, actually this will be from the N. So from the N, please get up and. Over, but you need to log over over prime order group, okay? So like g equal to g cycle order of prime order cube, okay? So you cannot take really z star, right? Because z star as or p minus one, which is not prime. But for instance, if you take elliptic curves again, or you take like the same structures with DH, they have this property that all this time, and that's all you need for the security proof. Just assuming DL, not DH. And the hash function is H of.

Let's say p, g one, g two. Well, I mean I can mix these two. If I find it like this, I can actually mix the p, g h of g one, g two, x one, is just g one to the x one, g two to the x two, mod n g. Okay, this is called the g. So this goes from it goes from d cubed square into g into g. Okay, which means it's compressed, right? Right.

So, so why this collision? So, given any collision, given any collision, say x one, x two. And x1 prime, x2 prime. Yes, such that. So we have g1, sorry g1 to the x1, g2 to the x2 is equal to g1 to the x1 prime and g2 to the x2 prime. Right, which means that, which means that, yeah, and it's equal to one. Same, it's a collision.

So, so you get that, yeah. So you get that, for instance, y to the. Y to the x one minus so x one. Yes, so you get the G one, okay, G one. So the X one minus X one prime, right? It's equal to G two, yes. To the X two prime minus X two. Right. Yes. So, which means that G one. Right. So the this element here. That so G one is equal to G to the x two prime minus x two times x one minus x one prime.

Inverse, yes, and the inverse is always exist, right? Always exist, as q is prime. Okay, yes. So which means that the g one should be your so which means that the right given condition, given condition, x two prime minus x two times x one minus x one prime inverse is the discrete log of g one.

Yes, so so reduction to D L would use the challenge as g one, okay, and g two would be like any any random element, yes. So then, right? So then, given any adversary, the fact that I can find it, I can find it. What? Yes. So so this gives a direct reduction to D L. So given a collision, I can find the reduction to D L with the challenge.

Is going to be g1, which just g1 that I'm the component. Yes, so g1 is the random component, g2 is the random component. I can sample by myself and I will just in the reduction I will just take y and put it as g1. Can choose my own g2. This guy finds a collision, then the collision defines the discrete log of g1, which is.

You can just compute it using x one, x one prime, x two, and x four. Okay, we can stop for today, and next lecture we're going to see public keying.
