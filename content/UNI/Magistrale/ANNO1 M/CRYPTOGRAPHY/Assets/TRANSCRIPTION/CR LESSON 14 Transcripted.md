# CR LESSON 14 - Transcription

## Parte 1

Okay, so we have we have seen the definition of the definition of collision resistant function, right? And then we were studying how to build collision resistant functions. Okay, so and then we we saw the first the the first idea that we saw was this Merkle Damgård transformation. Okay, so this Merkle Damgård transformation allows to go from.

From a compression function. Okay, so you have you have a fixed level of compression. For for instance, you have a function somehow that already compresses from two to two n bits into into n bits, no? And then you want to build this hash function for much longer inputs, so with much with much larger compression, ah. Okay, and then we said that.

Right, so this was the was actually the metal dumb structure on which Chateau is made, and yeah, you start compressing the input block by block, right? Starting with the all zero string in the all zeros, and then you keep compressing until you reach the last value, which is your final output. Okay.

So then we prove the last time that indeed, if if this is a compression function, okay, assuming that the compression function is secure, then of course we will need to construct the compression function. Then the Mac and Tangger construction is also secure for inputs of fixed size n times t, okay, and that's what we proved in the last lecture.

Yes, okay. So let's continue from there. So unfortunately, though this construction is not secure for variable input lengths. Okay, so unfortunately, the construction is not secure in general. For variable input lengths. Okay, why? For instance, consider consider the following compression function. Okay, compression function. Consider a compression function f and commas.

Compression, which sits as of zero to n plus one equals zero to the n. Okay, so say that there is such a compression function such that if you hash all zeros. Okay, so n plus one is actually wrong. It should be like zero to to two n. No, because we said the compression function takes two n in our case.

Okay. So say that this compression function is such that if you compress the all zero string, you still get the all zero string. Okay. I mean, of course, like for an existing compression function, this could be false. But on the other end, if a compression function satisfies this property, and Could still be a secure compression. Right? Okay. So this does not contradict any property of the compression function. Okay, but it breaks the construction. Okay, why? Because because then right, you can just pretend a block of zeros to any input and you find the collision.

In this case, in this case, for any x, then the hash Merkel DAGs right of x would be equal to the hash with the same seeds Merkel DAG of zero to the n appended x. Right, see the points. No, this is like it would be like x one, x two, right? And then zero to the n. So this is the this is the beginning of the computation, no?

Right, and then it keeps continuing. So, so that's the hash of x. Yeah. So, but now if you append like here, you append this here. You append zero to the n, right? Okay. So then you have like one more compression here, and you you would have again zero to the n, right? And zero to the n, zero to the two n, the compression zero to the two n is zero to the n.

Okay, so then then the outputs can be safe, no? Yes. Okay. See the problem. So this is this is not secure. Okay. In fact, we can find the collision, but for two inputs of different length, they have different length, right? Okay. So if the input have the same length, instead, it's hard to find a collision. What we proved the last time, okay?

Okay, so in general, what's the problem with this input in particular? Okay, it is the fact that basically this there are two inputs. Okay, there are two inputs which are both valid. Okay, valid in the sense that well, I mean all the inputs are valid here. But okay, so they are legal.

Okay, because until now every input is legal. Every every input we didn't put any restriction on the input formats. Okay, so any input is legal. So in particular, these two inputs are legal, and one input is a suffix of another input. You see, like this X is a suffix of the string zero to the end appended X. Okay, whenever this happens, you have a problem with disconnection. Okay, so how do you avoid this? You avoid this by making not all inputs legal. Okay, so you encode the input such that it can never happen that the input is a suffix of another input.

Okay, this is called the suffix-free encoding. Okay, what we need here need is like a suffix-free encoding. Okay, so that no legal input, legal input is suffixes. Of another input. Okay, so that's what we need into you to avoid this attack. Okay, we need to encode the input such that it cannot be that the x is a x. These two inputs are not legal. They are not.

One the suffixes, okay. So what is the simplest suffix-free encoding? The simplest suffix-free encoding is to just append at the end the length of the input encoded in the last block. Okay, so you just you just take right so that inputs of different length we just add.

Different encoder, yeah, and then because the encoding will be different, the the encoded inputs are never suffixes of another encoded inputs. Okay, so we need to avoid that string can be a suffix of another string. Okay, so what we do? We just add at the end the length. Okay.

So the simplest to fix pre encoding is just this. You do X one, X two, X three. Okay, and then. You append the the length of the thing. Um, what do you actually put here? Well, okay. So you add here the length. Let's call it L. Until here. So now this will be y b plus one. Okay, what is this l? Is the length? This is the length, length of x, encoded.

With encoded with and yeah, but I think that is why this stuff cannot be one of the secrets of the art. Yeah, because if they have different, like look at the previous two things. Okay, for instance. Okay, so the thing was like X, and then. So look, and now look. Uh, yeah. So I mean, the answer is simple because strings of different length, we have the last block different, right? So they will right because the length is different. The last block is going to be different. They are not one the suffix of the other. The encoded strings are not suffix one of the other. Yes, composed only of ones.

And the latter in binary is different, but it's composed only of ones, like one one one and one one one one one. They get mapped on since all ones, so they are not distinguishable. I'm not sure I understand. Okay, can you give me like so you you want to pick? Give me an X. So what's your X? So how many blocks? Like three blocks. Three blocks. Okay. So like it's like this. Okay, one and then one and then one. Okay, and each of them is so which is like one to the n, one to the n, one to the n, right? Okay, and now.

What's your what's one one is three minus no what do you mean yes so now the encoded thing would be like right so the number of bits in this axis like three n right and then I'm making an example with only for one of the specific but trying to pick a different one I just need the number but it just yeah whatever no I mean like here you have n like x Append L, okay. It will just be like equal to X appended this encoding of three N. Yeah, the encoding of three N is made of one one. Doesn't matter. It's whatever. It's just another block. Yes. So now what? Like so, if you pick another F, okay.

So the point is, whenever you append something, the last block is going to be different for sure because it's the length is different. How can it be the same? Right? I mean this value here, the L, the encoding in of the length. Yes, in order to be the same, it means that the things are the same length. Not the length of the block. Oh, that's a good question. Yeah. So now of course you need the length of the thing fits in the in the in the in the block. Okay. But the block is like a.

120 bits, so you will have more than two to the 120 plus. Doesn't matter. Yeah, of course it's two. It's not. You cannot actually only accommodate a finite number of. But these numbers like so big. Yeah, in practice it doesn't matter. Okay, so if if you look at this at this example of before now, like where you have x.

So consider consider again x and zero to the n appended x right? It was like this. So now after encoding it would be like this. Not like it will be x concatenated l and and then zero to the n concatenated x concatenated. And that's why, because you have the one block, so if you encode it, now, yes, okay. Which means that this this attack would not work anymore. This attack here. So it's the number of blocks, and it could be number of blocks or number of bits. Yeah, I think it's the same. Yes, also number of blocks. It's okay.

Maybe that yeah number of us yes okay yes so you see that the attack doesn't work. Are you convinced the attack doesn't work? Everybody is convinced. Atul still awake? Yes yes. Yes. Okay. Okay. Okay. Okay. So you didn't understand. So we just look at like look at how this attack works. Was okay. Like you see, this was the attacker, and then if you append this initial zeros.

The hash is the same. That's why they are secure. Yes, because it was a collision. Yeah, but now, now it's different. Okay, so in the orange part, right? In the orange part, I would have also the encoding of the length. Yes. So, in the in the orange, drawing, at the last block. So if you want, I can also draw it again. So like I would have like X one.

Okay, x two, and then I would have x d. Okay, and then I would have I would have like I don't know encoding of it. Okay, okay, number of blocks or number of bits doesn't matter. Okay, so okay, so and that's that's the final output. Okay, this is the final output. That's a hash. Yeah.

But in the other chain now, look at the other chain. Okay. So the other chain would be zero to the n, x one, x two, x d, and then d plus one. Right? Because now there are there are d plus one blocks. Yes. So the two hash are not the same. Into the yeah. Okay, so indeed, I mean this is not just a coincidence that this attack doesn't work. Okay, the construction is actually secure. Okay, so this is called a the strengthened, strengthened and the construction.

It's collision resistant or variable input length. Okay, so this this construction becomes now collision resistant even if even if an adversary tries to find collisions for inputs of different lengths. Okay, okay, and the proof is very simple. Okay. So let x equal x one, x d, and x equal x prime. Sorry, x prime, and x prime equal x one prime.

X prime, T prime, yes, B, equation, in the method Damgert construction, yes. Okay, so now there are two cases. One, T prime is equal to T. Okay, so the same length. Okay, but it's already secure. It was already secure before. Same proof as before. Yes, okay. Case two, d prime is different from d. Oh, but then the last block is going to be different. A collision, but right? The final output is the same, right? Right. So, is if this is a collision, orange and green are equal at the end.

And in the last block, they have something different, but that's a collision in the compression part. Impossible. How can this be? Right? If an adversary asks a collision like this, I can find the collision for the compression part by just looking at the last block. Okay. Okay. But then.

Compression, or like what would be like YD? Sorry, what's the other way? Like zero? Sorry, encoding of D, right? Append this YD would be the same as the compression. Oh, d prime, y prime, d prime, right? Which this y d and y prime d prime are these values here? This is y prime. We just call it like okay. This was the zero thing.

Yeah, I mean let's call this y, okay, and this is y. Okay, the prime is of course the one relative to x prime. Okay, yeah. Okay, so that's a that's a contradiction, and then the construction is always secure. Okay, so method down there is secure. Yes.

That as it is described, that the attacker would be that the zero must be zero. Hmm. Hmm. That was just a counter example, right? I mean, this counter example shows that, right? In general, if the compression function would be like this, right, then the construction would be insecure. So, right?

I mean, which means like there is no hope to prove that for every compression function that starts with secure. Because I showed you there exists a compression function for which it becomes insecure. Okay, but now the theorem says for every compression function that is collision resistant, this is going to be secure. Okay, so it doesn't matter like the all zeros. Even if we start with, even if we have the property that all zeros are compressed into all zeros, this is secure. But it's secure for every compression function.

As long as the compression function is secure, perfect. Okay, okay. As I said, this is what they do in MD5. Okay, and SHA one and SHA two. Okay, okay. But then, how do we build this compression function? So then, this is the heuristic step. Okay, how do we build?

The compression function, the compression function. Okay, so this is heuristic. In practice, of course. Okay, in theory, we will soon soon see that. You can construct compression functions, for instance, from complete problems, a complete mathematical problems. Okay. Yes. So in theory, maybe let me comment on this because there is an important distinction in theory. Either from complete.

Assumptions. We will start to study these assumptions today. Okay, factoring, discrete log, and more, more, okay, many more. Okay, so that's the usual thing. Okay, in theory, either you use a concrete assumption, okay, or what we studied until now, right? We said, okay, if you are given a one-way function, then you can do everything, right? Remember.

Right, like what we studied so far is that if I have a one-way function, which is basically like kind of morally the same as assuming p not equal to p, standard, not not really, but the closest we can be to that, we can be to that. Then if I have a one-way function, I can do a PRG, I can do a PRF, I can do everything. Unfortunately, one-way functions are not sufficient for doing other things. Okay, and this is actually not okay.

Unfortunately, unfortunately, it's impossible to build collision-resistant functions generically from one-way functions. Okay, that's impossibility. I'm not gonna. We're not studying this. What is impossible? Okay, I mean, I mean it's kind of like some kind of restricted kind of impossibility. It's like in particular, like all the constructions that we studied so far are black boxes. Okay, like means, give me a one-way function. Right then, I do not need to know look how the one-way function looks inside of it. I can have a construction that just calls the one-way function and be like a PRG, a PRF, whatever.

So no construction of this kind is possible. No black box construction. No black box. I think it's not excluded, but anyway, nobody knows how to beat. So, okay, we do not know how to beat our functions from all functions. Impossible. You need more structured kind of hardness. Okay, kind of hardness that we kind of like pushing towards information. Kind of, although it's not really there. It's kind of in the middle. So.

It's a bit weird. Okay, anyway, we will not study on that. It's just a theoretical thing. I mean, just for you to know, do not expect a construction of collision-resistant functions from one-way functions. It's impossible. Okay, on the other end, didn't matter so much. Okay, to take any concrete assumption from which you can do public-key cryptography, you can do collision-resistant functions very easily. Okay, however, this is going to be more inefficient than what they do in the real world. Okay, in France. Okay, rather they do in the standards. Okay, and this is the reason why the standards get broken anyway. Then show one broken and verify it, and only because the operation part was risky.

Yes, so that's the price to pay for for being one. Sometimes, okay? Okay, sounds good. So, so euristically, so here is an example. Euristically, we can use AES kind of. So this is like a standard way to extract compression functions from AES, for instance.

You define this compression function of s comma x to be AES with the key s of x, xor x, and that's that's a standard way to do it. For instance, so you take AES and. Okay, so I mean, of course, like I'm kind of cheating here. I mean, this is only a risk because I mean, indeed, if this would work for for the abstract property of AES, like this would be a black box construction of a collision resistant function from one way functions because AES is a PRF and PRF can construct one way functions. But I already told you, like, it's impossible to construct collision resistant functions from one way function. So it would be impossible to prove the security of this construction. So this construction is not provably secure. In fact, it's only a heuristic. Okay, so why? What is the intuition? Why this heuristic? So the intuition is.

That, uh, I mean, like you should think of it like this, no? I mean, if if uh, if this uh, yes, imagine to the plane, say yes, with truly random permutation, okay? Yeah. So like this huge table such that every input is mapped to something else. Yes, well, but then I mean this is like for every input I have a random string, right? Okay, so I mean basically like when I do x plus a random string, right? And I get a random string. So this is basically like a random function, okay? Like, so it's a random function, which of course is collision resistant, yeah? Okay, but what's the tricky thing to do? Okay, that.

If you would like to prove this, okay, it would be impossible to prove it, okay, because we, I mean, in order to switch from the, so that's what we always do in the security proofs, right? So when we use a PRF, what do we do in the security proof? We replace the PRF with a with a random table, yeah. But I mean, this step of the proof requires, of course, that the adversary does not know the key, otherwise.

That that's the whole magic, right? So the adversary doesn't know the key. Then a yes is indistinguishable from from a random table. But in this case, the key is publicly can chosen by the adversary. See the problem? Okay, so there is no hope. You never prove this. Okay, so very hard to prove to prove security.

I mean, like PRF security requires a secret key s, but here s is public and also adversarial. Okay, so you will need like some kind of like super strong property of a block cipher, which is kind of saying, not only this is a PRF, but actually it is a PRF for every choice of the key, not just for a random choice of the key. This is very strong. It's a non-standard property that, anyway, we don't want to know how to achieve.

Provable means okay, so this is just obvious okay. So that, but that's like a kind of common approach to build hash functions, and this is used in all the hash functions. Okay, I mean all the hash functions somehow build compression from arbitrary length to compression from fixed length. This is true also for SHA-3, although SHA-3 doesn't use this method, but it is something slightly different.

But it's the same principle. They also need a kind of overconfession. Actually, they need like three rounds of permutation in it, like even stronger. Okay, okay. So that's more or less what I wanted to tell you about hash functions. I think. Okay, and this is more or less how far we can go.

Without introducing complicated assumptions. Okay, so until now, we never, we know the only kind of assumption that we used was kind of the most minimal thing that one would happen exists at least on a high level. Then, under this assumption, we were able to build everything. Okay. In practice, the minimal assumptions just that yes is secure. If you believe that yes is secure.

Then you beat everything. In theory, you can beat AES from any moment. What was it? Okay, but now you cannot go farther than that. Okay. Okay. So in order to go farther than that, and indeed to actually reach public key cryptography, we start to need to use now assumptions. Okay, real assumptions, like concrete assumptions. Okay, not just p not equal p.

But concrete problems that are hard and that we can use to build crypto, okay, which is also what is done in the real world for public key. It's the only way to do public key cryptography. Okay, okay, yeah, it's not really really accurate what I said. Because like usually public key cryptography, we mean public key encryption.

And digital signatures, so it turns out the digital signatures can be built from all functions. So there's nobody, but the constructions are rather inefficiently. So in fact, nobody really knows how to build a signature scheme from AES kind. Okay, although it's possible, yeah. So to construct the signature from only one function, I will try to give you an idea about this when we study digital signatures later. Okay, but this is not very efficient. Okay, so in practice, in this case, although you can, so this is like a little bit of an exception because until now, what we said, everything that you can build from one function, you can actually build more efficiently, empirically using AI.

Yeah, this is not for 14. Okay, so for 14, you can be signatures from a function, but this is so impractical. And in fact, the most efficient constructions of signatures they use anyway the same assumptions of public key crypto. So signatures of public key crypto same assumption. Although in theory you only need a modular function for signatures. Okay, so that's more or less the state of affairs. Okay, so in in this course, so we need to introduce now assumptions. Okay, so in this course we will study two kind of assumptions.

Well, a bit more than two actually, but I mean two kind of two branch of mathematics that yield assumptions that are used in real world constructions and real world protocols like TLS, IPsec, and whatever any network protocol, Signal, WhatsApp, they all use these assumptions. So, the first one is.

Number two, okay. Number two, okay. So this is the the main, this is the main sorts of the main sorts of concrete problems. Okay. Yes. So these days, number theory is like a little bit in trouble because of this quantum business and and I mean, like they build all the they build all the concrete hardness assumptions, out of which public crypto was built for like since.

Early days since the 80s, no. Today starting to be like a little bit deprecated, a little bit. I mean, in the sense that now there are new constructions that you said are post quantum. So, so most of these assumptions, most. Although this is not really true. I mean, actually there are post quantum.

Many of those quantum constructions that are based on number theory, but more advanced form of number theory, not the classical ones. Most of these assumptions are theoretically broken by quantum computers. Okay, so I say do it at home because the quantum computers that we have now are pretty far from breaking these assumptions. Okay, super far. It's like there is an algorithm that is polynomial time, but the break is a assumption. But I mean, no real world implementation. This, unless you, you, I think the record, as I told you, is that you can factor twenty one with a quantum computer. Okay, so it's super far. Okay.

Seems to be far, and I mean, actually there are even people that believe this will never. I mean, not random people. People know one information theory better than I do. So, yes, okay. So I mean, with this I don't want to say it was quite too theoretical and useless. I mean, of course you don't know, right? It's it's something kind of cutting edge.

So the ceiling is gonna fall. And so the NSA is misleading, like bad advertising of quantum standards. No, so no. I mean, it's of course it's pretty cool, right? Like exciting times. No, and it's an opportunity also to study new crypto, crypto structures.

But anyway, okay. So like people are ever half-time predicting when the quantum computer will be released, okay? If ever, so you know the joke now that in quantum the next the quantum computer is coming in five years. They already say like this is terminated. For real, okay. So yes, maybe we can. Maybe in fifteen or twenty or sixty, I don't know. So but anyway, like.

Better take that's all, okay. So, and it takes like so long to actually, you know, even if constructions are known in theory, right? Before they become a standard, and they become practical, and they become widespread and used in all the servers that you see less, it takes years. So better start now, okay.

Which makes sense, okay. I mean, and then the other argument, of course, that they always say about this is the fact that okay, two, maybe the quantum computer comes in 50 years, but I mean the quantum attack would be already happening because what they always say is like all the communication is now protected already against classical machines, no? So what I would do is like I store a ciphertext now, and then I decrypt it in 50 years. This this is what they call like harvest now, decrypt later.

So, or maybe like you know, like I forged a signature on Bitcoin in 50 years and then I double spent 50. You know, right? So it's maybe time to to move on. Okay. Okay, but I mean on the other end, it's not that we should forget about number theory because of this, okay?

Even because the ideas, I mean, you do not understand number theory anyway. You cannot understand the stuff of cryptography. Okay, so we still need to understand the basic things because, because, because anyway, like even these post quantum assumptions are based on concepts that come or are related to number theory. Okay, so without having a brush up on this, we will not be able to.

To understand because quantum, okay. Plus the classical ones are still used as of today. Okay, so so we should we should understand both. Okay, so let's try to understand both in this course a little bit at least. Okay, okay. So we need to kind of study a little bit of two things. Okay, one is number theory as I said. The other is Lattices, which is the main one of the main candidates for post-quantum schemes. In fact, most of the post-quantum schemes that are already standardised, they come from lattices. Then there are a bunch more that are not yet standardised, but they are competing for the next round of standardisation, which is happening now. And then based on other things, but lattices.

Even more complicated. Okay, so this we will not study. Okay, but we try to study what is already standardised. Okay, lattices and numbers. Okay, okay. So of course, understanding this will require a little bit of math. Okay, it's gonna be like a little bit painful maybe, but we try to make it not too.

On the other end, I mean, I do not want to kind of like I want to like kind of believe anything blindly without trying to understand what is going on. So I'm gonna try to kind of introduce things, okay, and then prove whatever is simple, okay, and then well, I cannot prove everything because of course otherwise this would become a math course, okay.

So some stuff you guys will have to believe, but I try to kind of give you the main intuition and and try to do what I can, at least the simple things, so that we can understand what's going on. Okay, and again, like the ideas, I'm going to explain ideas that behind these are anyway like behind all the schemes, even the post quantum ones. Okay, like modular arithmetic is something that is behind everything. So we need to understand it a little bit. Okay.

Okay, so the main ingredient, indeed, the main ingredient, is modular arithmetic. Okay, so what does it mean? Modular arithmetic, like for instance, you take Z n, okay, which are the integers mod n. Yes, so like zero, one, and minus one. Okay, what is an with addition? Modular. Hey, you guys know modular arithmetic, right? Okay, so right. So this means that if you get a number which is larger than n, you're gonna take the reminder with the division with n.

Okay, so now then, with addition, model is a group. Okay, so that's the first important thing. Okay, is a group. Okay, so you know the word group. Okay, is the thing that you studied the some years ago for sure in algebra. Okay, so a group has a bunch of properties, and I'm not going to define these properties now. Okay, you guys refresh your your knowledge about groups. Okay.

But I mean, basically, this just means now that the usual common things that happen for instance over the integers, the the usual properties that happen over the integers, they are satisfied, right? Like for instance, this addition is commutative, you know, and there exists like an identity element, right? Okay, and also this addition is invertible, also, not there exists the inverse.

It's very important. So in a group, the operation admits inverses. This is very important. And right. Okay. Okay. Another important observation is that even if any future, because we work with huge n, like an enormous length in bits, but huge, it could be like two to the.

Would be two thousand bits. Yes. Well, in part the observation is that even though this number is huge, right, you can compute efficiently addition there by just using the algorithms that you studied. So, and this is actually also true for multiplication.

Okay, and also division. So the complexity of the algorithms is like polynomial in the length, in the binary length of the. And you need the bit representation in order to do the addition. You do not need to do two to the two thousand forty eight steps. Okay, if the number is two thousand forty eight bits, you need two thousand steps, not two to the two thousand. Okay, because scales polynomially with the input length.

Okay, yes. Okay, fantastic. So plus is empty. Okay, the other operation is product. So on the other end, on the other end, then we product. This is not a group in general. Not a group in general. In general, okay. Why? Because inverse, the inverse does not always exist, okay. Okay, so and this I can prove. It's the same problem. So lemma, okay.

So, if, if the GCD between a and n is larger than one, then a in the end not invert, not invertible. Okay, so that's a simple, very simple proof. Okay, so I claim that not every element is invertible. Mod n, yes, with the product. With the addition, for every element there is an inverse. For the product, not true. Okay. Not is always that you know groups are closed, right? So like if an expert exists, it must be an element of the group, right?

Okay. And again, that in fact, whenever the GCD between a and n is larger than one, okay, then this number is not invertible. Okay. So prove. Assume a invertible. Invertible, then there exists b in the set such that a times b is equal to one or them. One is the is the identity element, right? So, so what does it mean? So this means.

This means that the a times b is equal to one plus two times n. Okay, two is the quotient, for example. Yeah, right. Because one is the remainder of the division with that. Okay, so which means that I can write a b as a multiple of n plus one. One is the remainder, no? Okay.

But then, but then, GCD between a the GCD between a and n right divides a b. Minus qn f equal one. So the GCD between a and divided one, so it's one. So the GCD is one, contradiction. So GCD of a and equal one, and this is a contradiction. Okay. So you see that if a GCD is larger than one, is not invertible.

In fact, we see that the contrary, the other direction is also true. That if instead the GCD is one, a is invertible. Okay, and in fact, it will also be possible to efficiently compute the inverse. Okay, as you will see in a second. I'm going to show you in a second that when the inverse exists, not only it exists, but can also compute it efficiently.

Okay. Okay. So this fact, now that not every element is invertible, it kind of gives us a perspective on Zn. Okay, we can divide Zn in two subsets. Okay, the elements that are invertible and the elements that are not invertible. Yes, so the restriction of the N to the elements that are invertible is called the N star. That's a famous structure that is used a lot in cryptography. So, N and this motivates the following definition. This motivates motivates Z N star. What is it? It is the set of elements.

The set of elements a in Zn such that gcd between a and is one. Okay, so these are the set the number of ele the set of elements that are smaller than n and coprime with it. GCD equal one means they are coprime. Yes, there go. Yeah, how many of them? Okay, how many of them?

Somebody studied this question in general, and there is an name for this, which is called the Euler function. So Euler studied this thing, and he said like, okay, let's call phi n the cardinality of Z n star. Okay, so Euler knows how to compute this number. We don't know, but Euler does. Okay, so now actually we know. So like, for instance, it is possible to compute phi n if you know the factorization of n.

This is a a standard thing. We will not, of course, now start to prove stuff about how to compute phi of n, but we know that it's possible to compute it. So for us, what what matters for us, for us, it's just only matter two pages anyway, okay. For us, n is going to be p times q, p q primes, okay. In this case, phi of n happens to be p minus one times q minus one.

Okay, these are not. These young guys must believe. I do the proof of concept for them. You can count how many elements are are there, and you will see that this matches this value. Okay, and. Yeah. Okay. So the other case that happens for us, the the methods for us is n equal p. He said, okay, that's also very important. Okay. So all the cryptos based on to these two cases. Okay. Modern and post quantum crypto, but even post quantum crypto relies on modular arithmetic. So anyway. So n equal p, p prime. In this case, he said it's actually easy. Anything. Phi of p is equal to p minus one.

That's any trivial question. That's because if p is prime, every element which is more than p is coprime with p. When p is prime, all the elements which are more than p are coprime. How many? P plus. Yes. Okay. So these are the only two cases that matter for us.

Okay, so now the next thing I I want to show you how to compute the inverse. Okay, because I said yes, when the GCD is one, the inverse exists and I can compute it. Okay, so let me show you how you can compute the inverse. This is the famous Euclid algorithm that you probably studied. Sometimes when you did the programming, okay. So one of the things that you learn when you program for the first program that you write.

Sometimes I don't know what it was, but at least for me it was like this. So I remember this every algorithm when I was so so okay. And this is the the theorem. Okay, the main theorem is this. Okay, it says given a b, given a b. We can compute. We can compute the GCD between a and b in polynomial time. In poly time, we can also find u b.

Integers such that a u plus b v is equal to GCD between a and b. Okay, and this is called the so-called the Bezout identity. Okay, so I will show you the proof of this here. It's very simple. It's just every day the everyday argument. It's very simple because it's a simple mathematical problem.

I'm gonna prove it in a second. Corollary of this is this that if gcd corollary of this is that if in this gcd between a and n is one, then a is then in fact actually I can write then. Okay, so I want to say then A is invertible, is invertible. Modell. Okay, so indeed, indeed, right? If I would get that A times U plus B.

Times b is equal to one. Uh, sorry. Um, yes, it should be n. B should be n, right? Okay. Uh, b, right? Yes. So b then. No, no. Okay. So a times u plus n times b is equal to one. Yes. Which means that mod n, if I take it mod n now, right? A times u is equal to one mod n.

Which means that u is equal to a inverse. Okay. So this theorem gives you, in fact, u. Okay. It gives you the u. Okay. So the proof of this theorem, sorry, it uses the fact. That you can compute the GCD regrettably, no. That the GCD between a and b. So assume a larger than b, larger than zero. Okay. So GCD between a and b is equal to the GCD of b and a mod. You know this. You guys have seen this already.

Okay, so this is very simple fact. Okay, simple fact. I mean, the common divisors are just the same, basically. Okay, if you just write it, the common divisors of a, b are the same as b and a modulo. For this, you just write a mod b, and then you will see it's just like very simple observation. Okay, so now what's the point? That you can recast, like if you want to compute the GCD between a and b, you just recast because this is the same. Maybe a and b are very large, but then this is the same as the GCD between b and a mod b, and a mod b is smaller than b. Okay, and then you can do the same.

The GCD between a and b, and and then keep going until the GCD becomes becomes zero. Yeah, so the last non-zero value is the GCD. Yes, so so we can use it. We can use this. We can use this recursively. Okay, I finish this this proof and then we're gonna take a break. So we can use this recursively to to compute the GCD. No, so we just write like a is equal to b times q one plus r one. Okay, and zero r one is strictly smaller than b. No, and and now we have the GCD between a and b is equal to the GCD between b and r one. Yes.

And then again, b is equal to r1 times g2 plus r2, okay? And r2 is at most strictly smaller than r1, and the GCD between b and r1 is the same as the GCD between r1 and r2, no? Yes. Yes. So keep going, keep going until no, you get GCD between a, b, it equal to ta ta ta ta ta equal to the GCD between.

So you need to just do like a division, okay? And the cost of division is like, of course, polynomial. In fact, it's like a log square. One operation for every bit, and there are n log n operations, so log square. That's a bit more or less. So yes, one operation per step, okay? But still.

No, you need to argue that this is deterministic polynomial time, right? So we need to right, right? We need to prove that this algorithm is deterministic polynomial time, and this is not completely trivial. It's like simple, but not trivial. Why? Because yes, one step is polynomial, yes, and we also know that this sequence of reminders is like strictly decreasing. You see, like r one is strictly is smaller than b, and r two strictly smaller than r one. Yes, so this sequence is strictly decreasing.

Yes. However, if it increases like super slowly, like say one by one, yeah. So then this will take two to the two thousand steps, because R is like two to the two thousand. No, R is like two thousand bits. Think of R as two thousand bits. So it's a huge number, two trillion dollars. Okay.

So now, if no, you will need to make two to the two thousand divisions. You're screwed. Okay, agree on this. Okay, so in order to prove the discovery, it takes a long time. You need like kind of to study the sequence of reminders, how it decreases in a more accurate way. Okay, in fact, it's very easy to prove that the sequence of reminders.

Actually halves every two steps. Okay, so every two steps halves, which means you lose a bit every two steps, and then it takes like only four thousand steps or something. So this is also easy to prove. I can prove it. It's just one line. I think two lines. So let me prove this. So what's the number of steps? Okay, what what did Number of steps. Okay, so we claim that r i plus two is at most r i over two. Okay.

Whatever, hi. Okay, so which is what I said, like it alters every two steps. Yeah, and that's good. Okay, this is very good. Okay, because then, as I said, every two steps, you you lose a bit, like, and then there are only two thousand bits. So it's not a point of time. In fact, log cube, yeah, big O of log cube n security bound. Yes, makes sense. Okay, so we just need to prove this, no? So indeed, and the proof is two lines. So if R i plus one is at most is already smaller than R i over two. Then we are done. Then we are already done. We are done. As R i plus two strictly smaller than R i plus one, which is at most R i over two. Yeah. Okay. So that's easy case. So we can assume without loss of generality. So assume.

Assume not. So assume that I have like r i strictly larger than r i plus one, strictly larger than r i over two, right? So r i plus one is strictly larger than r i over two, okay? Right? And then of course r i is strictly larger than other person, yeah? Yes.

So then, just write the definition of what is r i plus two. R i plus two, what is it? It's just like my equation. It was like r i mod r i plus one. This was the equation which is equal to r i minus. Q i plus two should be Q i plus two R i plus one. Okay, so I mean this is just this equation, the one that we wrote here. You see, we just generalized for arbitrary i. Yeah, so this sequence of equations, break them from generic i. Yes, so you see, you have like R two and then R one and Q two. Okay, so that's the reason why you have Q i plus two R i plus one. Okay.

Yes. Okay. So and now this is at most right. This is at most. Oops. So it's at most ri minus ri plus one, right? Which is also at most ri. Minus r i alpha, which is equal to r i half. Yes, right. I use the fact that q i is at least zero, right? And then this other thing that r i plus one is at least r i half. So this is at most r i, and then I get r i. Okay, end of the proof. Okay, so so so running time.

It's gonna be like oh, I know yeah, oh, of log cube lambda. Okay, lambda here, lambda, lambda equal length of elements. Okay, maximum n letter. Lambda s, of course, or number. So it will be lambda times log squared lambda. Oh yeah. Yes. Yeah, so this should be A or something, no? Yes. So which will whatever that would like be like Poli Lala would be like for sure Poli Lala.

Only land the steps. Yeah. Okay. Okay. Okay. So what about this U and V? Okay. So this U and V, you to find to find U B, just reverse the steps, reverse the steps of the algorithm. Yes, to find U and V, you just reverse the steps of the algorithm. Okay, I'm not gonna now prove it in general. I mean, I just want to write like two manipulations, but I mean, just give you an example here. So, example. So here's an example. But I will show you also how to find U and V here. So, for instance, like take A to be fourteen, okay, and B to be ten, okay. So then.

Fourteen is equal to one times ten plus four. That's the first equation in the sequence. Okay, so then ten is equal to two times four plus two. Yes, and then four, four is equal to two times two plus zero. Which means that the GCD between fourteen and ten is actually two. Yes. So now I reverse the steps. Okay, I start from using by four.

Yeah, I reverse the steps. Like I start from the last reminder two, and now I reverse it. Okay, like two is like ten minus two times four. Yes, and one is four, is fourteen minus ten. Okay, like which is equal to ten minus two times four, and four is fourteen minus one times ten. So then what do I get? Then I get like minus two times fourteen plus three times ten.

Yes. By reversing the step, I can write all equations using only 10 and 14, right? Or using only a and b, and that's how I get u and v. Yes. So u is equal to minus c. B is equal to 3. N. Okay. So that's it for the division. Okay. So let's take a break.

## Parte 2

Okay, so what we are seeing is that we can do. Basic operations, modern. Okay, we can do addition, we can do multiplication, we can do division when when it exists, when the inverse exists, we can compute the inverse. Okay. Another important thing, which will be very important, especially in multiplicative groups, will be to compute the exponentiation. Okay. So how to compute? How to compute?

The exponentiation, like a to the b. Okay, so I mean, also here you need some kind of trick, right? Because again, b could be huge, right? And a could be huge, so you cannot just do a times a times a times a times a because if b is like two to the two thousand, then you cannot do two to the two thousand multiplication. Yes, okay. So you need some smart smart ideas. There are many. I mean, without introducing complicated tools, the most simple idea is the so-called the square and multiply. Square and multiply is an algorithm. Square and Multiply, multiply, which is based on the observation that you can write like a to the b using the binary decomposition of b, right? So if you write the binary decomposition of b, this would be something like this: b i times two to the i, yeah. So where b is like uh, so i equal one, two, three, and so on.

Bit after bit zero, no, bit zero is the least significant bit, so it should go from zero to two to the zero. Yeah, yes. Okay. So and right, and this is of course the product of. A to the bi, but I'm stupid. Yes, which is right. All of this is mod n, right? And when you have equality mod n, is the say congruent? The standard thing is congruent. Okay, so say these equations they all all the mod n, right? So then, right? So what is this? So this is basically like you can write it like this. Now it's like a to the b zero.

Product a square to the b one. Product a four to the b two. A two to the d to the b d. Yes. So this suggests the following algorithm. You square. Eight, eight squared, eight to the fourth, eight to the you just square, keep squaring. Then you look at the exponent, okay. And whenever the exponent is zero, you only square. But if the exponent is also is one, you multiply. Square and multiply, okay. How many steps? Logarithmic in the exponent side, sir.

So you start by right. In the worst case, you would just compute all squares and multiply them all, and that would be the worst case complexity of this thing. On average or whatever, like in other cases, you don't need to multiply them all because whenever bi zero, that that element is not in the product because eight to the zero is one.

Make sense? So you need to be a little bit careful because we are we are using huge numbers. Okay, so we can do all these operations. Okay, addition, multiplication. Okay, and basically like most of the crypto, I mean, okay, so maybe this is like not really true, but at least like the greatest part of crypto is based on these simple operations.

Okay, there are also more fancy things, but we will study them when they are cool. Okay. Okay. Great. So, what another important thing? Okay. Another important thing is prime numbers. Okay, prime numbers are another super important thing in crypto. Yeah, I mean indeed, I already told you. No, we already know that like probably the only one, the only problem that we already discussed is the factoring problem. No, and we said okay, what what is the factoring problem? You need to take a number which is the product of two primes. Okay, these primes need to be huge. And also need to be secret. Okay, so it's not that they are public primes. Okay, so if I want to generate my secret key, I need to generate super large primes.

And it will be like this, okay? In real world system, if I want to generate my key, often I will need to generate a huge prime. So how do I generate a prime which is random and also two thousand bit long? Okay, it's not like so trivial task. Okay, so it turns out that mathematicians have studied this problem for many, many years. So, and there is the famous theorem. This I'm not gonna prove.

This is called the prime number theorem. It's a famous theorem in number theory. It says that it says okay, the primes are infinite. First of all, there are the primes are infinite. Okay, so this was proven by Gauss. And and pi of x, which is the number of primes.

Between zero, okay, it's more than x, it's more than x, okay, is at least x, is a, yeah, is at least x over log. Okay. Okay. Okay. So this means, not only there are infinitely many primes, but the primes are dense. There are so many primes. Okay, so many because in fact, the number of primes is more than x. Right? It's not x. Okay, it's more than x, but it's just x over log x.

Yeah, which means that there are lots of primes. So we will not prove this theorem, but it's a famous theorem in mathematics. But we just use it, okay? And that's the way you how you generate primes, okay? So what do you do? You just take a random number and you hope it's prime, okay? Because there are many primes, it turns out that there is a good chance that.

That this number is not prime. The problem is that you must be certain that it's prime. Okay, so you need an additional ingredient. You need to test if an element is a prime. Okay, if you can test if an element is prime, then you can also generate efficiently large primes. Yes.

So, right. So, this means that the probability, so picking a random x, the probability that x is prime. Okay, x is now like a like a lambda bit number. Okay, so it's a number between zero and two to the lambda minus one. So this is at least it is at least basically the number of elements two to the lambda minus one right over number of primes and the number of primes is like whatever here like lambda seven.

Uh, yes. What? Uh, ah, yeah, yeah, of course, yeah. Yes, yes. So, is the number of times right, which is x over log x. Two. What the number here? Oh yes, yes. So it's like two to the lambda minus one. Yes, over three, over log of two to the lambda minus one. No, this is the number of primes. No, no. Yeah, sure. Divided by two to the lambda minus one. This is the number of primes, and the enumerator is the number of primes.

And at the denominator is like the the number of, and the probability is like number of primes divided by the number of all elements. So the number of primes is at least two to the lambda minus one over log two to the lambda. So this is approximately like one over three lambda. This is one over three lambda.

Okay, so so I mean this to say that if I pick if I pick if I pick a very large number, okay, which is lambda, yeah, then and I and I hope it's prime. This is gonna be prime with probability roughly one over. I don't know six thousand or something. If if you test two thousand bits, it's going to be one over six thousand. Okay, not very large. Okay, but also not very small. Okay, not negligible. Yeah, yes. So, so the only the the only thing I need, the only thing I need is a tester. Is to test.

To test if n is a prime. This is called primality testing. Primality testing. It's a famous mathematical problem that has been studied by mathematicians like Gauss and others. Okay, it turns out that this is efficiently solvable. Okay, so facts. I'm not going to prove this. Otherwise, we'll give you maybe some intuition later. So fact.

Primality testing is in P, actually. So that's a famous algorithm. There is a so this primality testing is like very important problem in mathematics and also in computer science. In fact, in fact, you know in computer science there is this big of a problem whether.

Whether, for every randomized algorithm, there is a deterministic algorithm that does as well as the randomized one, which is kind of the difference between the complexity classes P and BPP. Okay, that's a very famous question in theoretical computer science, and I mean, like experience kind of taught us that for many.

Thus, for which there was just a randomized algorithm, after some time, a deterministic algorithm has been discovered. Okay, but nobody can prove that P is equal to NP. But it's just maybe just a coincidence that for most of the problems, not all, but most of the problems for which there was a randomized algorithm, then a deterministic one. And this is the case, for instance, for primality testing. Primality testing as a very efficient randomized algorithm.

This is called the Miller-Rabin test, which is used in in in in practice. But that's the way it is actually. This is what is implemented in all implementations of crypto algorithms that needed to generate large primes. But actually, somebody proved later that primality testing is in P. Okay, so you can be solving the Miller-Rabin problem now.

By a more complicated algorithm, also slow, so kind of, I think this Miller-Rabin is like maybe log cube, and this this other algorithm which is called AKS, AKS, Agarwal Kayan and Saksen, Kayan and Saksen, the mathematicians that proved this prime prime to be in P, so this famous paper from Gargantu, which so prime is in P.

And this is over to the million lives. Yeah, I know that we assume that the million lives, the many hypotheses is true. Yes, yes, yes. This is true. Yes, yes, yes. And the proof of mathematical science, like the generalized, yes, many hypotheses, then actually the same even method there. Farther than.

Yes, yes, yes. Okay. So anyway, like practical implementation, they use this Miller-Rabin as of today. Um, we will not. I will not now explain Miller-Rabin. Although it's very simple. I mean, it's Miller-Rabin simple. AKA is very complicated, kind of complex. But Miller-Rabin is is simple. Um, but I will not have time to explain it. However, I will give you like.

Some intuition in a second, because in fact Miller-Rabin is based on another famous algorithm, which is not very good, which is called the Fermat test, which was like much before decided by Fermat, doesn't really work, and Miller-Rabin kind of fixes it. Okay, so okay, so by this thing, right, we can just do this. Now we just pick a random prime and then test if it's a prime.

If we just repeat this process sufficiently many times, it will not be very long until we find a prime. So we can generate, so we can generate p, q, random lambda p primes. And outputs, n equal to p times q. Yes? A function. Function is a one-to-one. Right, so I I can generate, right? So this is our first example of a one function based on a mathematical problem. Okay, so I I generate random p and q. I define n to be p times q. I give n to the adversary. Yes, and I ask him to find p and q. So this is an equilibration. Yes, and it turns out that the best so best algorithm.

Right, so how do you factor? Right, so I mean, of course you can brute force, right? So you get triple primes, all primes smaller than square root of n, no? Because p and q are the same size, you need to just go until square root of n, no? But it takes like exponential. So the best algorithm, I mean, there is like a huge line of research on how to factor.

Even before crypto was born, okay, it's maybe mathematicians' favorite problem. Actually, studied by many mathematicians. The best algorithm is called the number field sieve. Number field sieve, classical algorithm. Person, okay, this is classical. And it has sub-exponential complexity. Okay, so which means it's like not two to the n, but it's like something like two to the n times alpha, where alpha is a constant smaller than one.

Yes, so this is not very cheap. It uses very fancy math, but it only can improve the cost function in export. Okay, in practice. Okay. So, but on the other end, you know, on a quantum machine, there exists a polynomial attack. Okay, sure, sure. It exists quantum poli time algo. Okay, it is based on quantum computing. Okay, great. So.

Okay, so to understand the most basic crypto structures, we need to understand. So, we will we will study and use mainly two structures. So the first one is Z n star with multiplication, products with multiplication mod n, and the other is let's say Z p star Z p Z p star.

Which is one, you mess up. More or less. Okay, this is not completely true. There are some variants that we will need to consider, but mainly, like most of the classical crypto is just based on this theorem. So we need to understand a little bit the structure of this of these groups. Okay, of this then start and then we start.

Okay, we need we need to understand a little bit better the the structure. So here is a famous for instance. So let's understand. Let's understand. The structure. A bit better. So. So here is the theorem. This says is that for all a, for all a in Z n star, we have that a to the power of n.

Is equal to one mod n. Okay. Also, that a to the b is equal to a to the b mod n. Big modular exponent, and a to the p minus one is one mod p. This is called also Fermat. Perman leadership. Eh. In other words, what does it mean that? In other words, no.

Phi of n is the order, the so-called order of seven star, right? What is the order? Is the minimum number of times that you need to repeat this operation before you get one? Because so if you do a to the phi of n, you get one. How many elements phi of n?

Right. Similarly, p minus one is the order of Zp star. Yes. And p minus one is the order of Zp star. Okay. Okay. So in fact, uh, otherwise, uh. Yes. So this is like a little bit of the structure of this of these groups. Okay. The Fermat, the theorem, this was proven by Fermat independently. And this, even the following thing as well is called Euler theorem. So I, this is Euler. And this is very important. So this Euler theorem. So please remember it because RSA is just an application of Euler theorem. So this will be very important to understand RSA.

E to the phi n is one, a modern. This is like a fundamental thing, and it's like super important if you want to understand how RSA works. Okay, so of course, mathematically, this theorem is just a is just a special case of Euler theorem, right? Because when n is equal to p p prime, phi n is p minus one. Yes, right. So, so if we call this property like a, I believe you should call it a like I.

And then II triple I, so then of course this triple I follows from I by and equal be the brand. Okay, it's a special case. So this was Fermat. This year, okay, not to be confused with the famous Fermat last year, which is something else, okay. Fermat last year, but no, because you know, this Fermat guy was used to playing things without proving them, and then some things turned out to be two, and some things turned out to be four, and then there was one particular thing which was the last thing that nobody could prove, and that was the Fermat last year.

That was proven by a mathematician called Andrew Wiles. Perma thought to have the elegant proof of this thing that was fitting in the margin of every book that he was reading. So for now, was like studying a math book and then he was studying his Pythagoras theorem, you know, and then you know Pythagoras like x squared plus y squared equal to z squared.

And then he was saying, well, actually, if you take any power which is larger than two, so like x to the n plus y to the n equal to z to the n, you can find integer solutions to this equation. And he claims to have proved it, but nobody can find the proof, nowhere. Okay. And this mathematician, like he took like the entire life to prove this theorem, and the proof was like kind of.

Under thesis. Okay, but accepted by mathematicians, correct? Everybody believes this proof is correct. Okay, so great. So let me tell you, like just so another thing important. Well, this Fermat's theorem is related to this Miller-Rabin and Fermat test, as I was saying before. Okay, so no, this that.

Not that three gives some kind of primality testing tester, which is this, right? So because this theorem says, look, take any a in Z and star, okay. So if indeed if n is a prime, right, a to the p minus one is equal to one mod p. So if I want to test if it's a prime, what do I do? I compute a to the n minus one, yes, and I check if it's one mod p. Okay. So if it's not one, if it's not one, I conclude that it's not a prime.

Okay, so okay, so given n, given n, compute a to the n minus one mod n, or rather a. Okay, if not one, so if not one. Then, and not prime. Okay, if one say probably prime, okay, probably prime. Okay, why not be prime? Because it turns out that there are these false positives. Okay, like it can be that actually, although the test says one, n is not prime. Okay, it turns out that this is just unfixable because there are there are values of n. Okay, so I mean maybe you could hope that you can fix this by just changing n.

Okay, just like a change another a, but unfortunately there are n values n that are that that for which the test that are not prime there are there are values n that are not prime for which the test. Wouldn't we say one? These are called the Carmichael numbers. Another number theory thing.

Okay, so this Miller-Rabin test basically fixes this. Okay, somehow with randomize the more complicated algorithm, but it's based on the same thing. Yeah, it's a way to to make it work somehow. Okay, and so maybe let me just prove this thing. I mean, this the proof of so yeah the proof.

Well, also is true that so the property three was following from one, and then also the fact that the property two, also, yeah, also I follow from two. What I yeah can we actually mix them up? It's actually the contra two follows from one. Sorry, I said one follows from two. No, that's because one follows from the Lagrange theorem. I would be taking two, then we take b equal to n. Yes. So a to the n equals a to zero.

So smart. Maybe. And that's why we need the regulation. Property number one. Come on, sorry. Yeah, so maybe that's the problem. Yeah, I think they have to keep me to that. But so, but I will improve then. Okay, so let's see. So my proof of this property two was this that a to the b, okay, is equal to a to the. I can. I thought this should be. Yeah, I can write it like this. No, like a to the q times 5n plus b mod 5n. Right, and this is now.

A to the five n to the q right times A to the b mod five n. So this maybe actually holds no, but this only holds more than no, right? This is A to the b mod five n, right? No. And I don't know. Maybe you're right. Like property one is trivial, but property one, yes.

Yeah. Yeah. So my proof of property one was this. One follows from the so-called Lagrange theorem. So the Lagrange theorem says that the subgroup, if I have a group, they they they can the sub any subgroup has an order that divides the cardinality of the group. Yes.

So, so like if I look at the subgroup of the powers, the subgroup, the subgroup of the powers, a to the zero, a to the one, a to the d minus one, right? As multiplicative order d, such that d times k is equal to phi n. Right, because must divide the order of the group, which is 5n, okay. Which means that if I do a to the 5n and do a to the d times k, and then it's one, okay. I'm actually not sure if you're correct, or maybe I'm missing something. Okay, sounds good. So anyway, so this was the proof of this of this theorem.

Okay, so this is one thing, yeah. So, it's basically like mostly everything that we need for understanding RSA. Yeah, I think it's everything what we need for understanding RSA. The other thing is, as I said, about this that this ZPI stuff. Okay, turning, turning.

To that pizza, we will turn it. The fact that that pizza is cyclic, okay, so that's very important for most of crypto, which means there exists a special guy. A generator g in the group of g, which is the prime, such that it generates the entire group. So g to the zero, g to the one, g square up to g to the p minus two, right? Because g to the p minus one is one. Yeah, is equal to zero p.

Make sense? Example. Okay, and I mean it's always like this that a generator always exists. For example, it's also efficient in computable. It's also efficient to compute a generator. This is a little bit less trivial, but we are not going to see how to do it. But there's an algorithm to do this. Okay.

So example like for instance, if you take a Z seven star, okay, which is one, two, up to six, yeah, then g equal to three, is a generator. Indeed, three to the zero is one. Three to the one three, and so on. Three, then you have three to the two is two, right? Because nine is.

Two, one, seven, and so on. Okay, so you generate all of them like six, four, five. You can check. Yes, but not every element of ZP star is a generator, right? Because for instance, two is not a generator. Two not a generator. Like two to the zero is one, two to the one is two, and two to the two.

Is four, but two literally is one again. Yes, okay. So you see, some elements are generic, some are not. Okay. Great, fantastic. So what is the problem that we are going to consider hard in that pizza? And here is like where the entire public crypto was born. Okay.

So, so, yes. In 1978, Diffie-Hellman, consider this. Alice, Bob. They want to exchange a key, okay? Over a public channel, yes. And they do so using a group G. For now, let's say G is Zp star. Okay, actually, it's not going to be exactly Zp star, but for now, assume it is, okay? So then they take this. They take Alice picks x in Zp minus two, right? Sorry, Zp minus one, because it's between zero and p minus two, right? And Bob picks y in the Z minus one, and then they exchange g to the x and g to the y. Yes. Okay, so Alice picks random x and sends g to the x. Bob picks random y and sends g to the y. Now they define the secret key.

To be sk equal for Alice is going to be everything is done in the group right mod in this case would be mod p so I'm not branding it but it's like mod p here right mod p yeah so sk would be g to the y power x which is also g to the x y and Bob is going to compute g to the x power y which is also g to the x y so they exchange the same key yeah so they were yeah yeah the g g must be they are in this new group okay in practice like it is like this that in a standard guys because g is decided by the authority like the NIST says if you want to do the exchange you should use this group this prime or you should use this elliptic curve or you should use this dealer that and then the standards just pick the suggestion of the NIST okay so in TLS one point three there are a few options of g that you can use for instance you can use either this or this or that who said that the NIST and every year the NIST also kind of changes the length of the primes such that it matches the complexity of the best which are the attacks on the prime yeah.

Okay, so this was the basic idea. Okay, back in the '73. Okay, Diffie-Hellman proposed this. Okay, this was you know biggest revolution in crypto since the time of the ancient Romans. Let's compute a public. Let's share a key of a public channel by doing this. Okay, and now.

Why this is secure? What what does it mean that this is secure? So this is the problem that give rise to the majority of assumptions that are used in crypto today. Okay, so here is a so here is Eve. Okay, so Eve is she is completely passive. Okay, although active security is also important for the exchange protocols, but we will not study that one. So say that Eve is completely passive. Yeah.

So is she already obsessed? Yes. So if anyway, you need to understand this first, right? So what what what kind of assumption implies the security of this protocol, and what does it mean that this protocol is secure? Yes. Okay. So here is an observation. Observation. Given g to the x.

Must be. It should be hard to compute x. Okay, this is the famous discrete log problem. Discrete log. Okay, assumption the discrete log is a well function. Okay, indeed, like I pick a random x, I give you g to the x, and I ask you to compute x. There is only one x. For every element, there is only one x because the group is cyclic, right? And there are only p minus two possible x's. Of course, you can try them all, but this takes exponential time. Can you do better? The best algorithm takes sub-exponential time. This is for the index calculus, which is an algorithm to solve the discrete log.

Okay, so assumption. Another assumption, if the L problem, the L problem, is a one-way function, which is to say, no, we know that my adversary can solve the discrete log problem except with negligible probability, yeah. Okay, best algorithm. Algorithm is the index calculus and takes sub-exponential time. Okay.

Uh okay, okay. So, so unfortunately, though the yet problem is not everything. Okay, so indeed, like nobody knows how to prove the security of the if you are not protocol based on the discrete log assumption. Okay, so the discrete log assumption is necessary.

For the for the discrete log problem, because of course, if I can compute x, I can compute the key, okay, but but nobody knows how to prove that the key is hard to compute, assuming the discrete log problem is hard. In fact, the fact that the key is hard to compute is just an assumption, okay.

So there are two variants. I just tell you what the other one we are going to stop. You have two variants. Computational Diffie-Hellman. Okay, so it says given g to the x, g to the y, compute. G to the x y, okay, x y and random point. Yeah, that's another problem. Okay, is this problem here? So you can think of this computationally. If you have a problem, as to say, given that if you have a protocol, compute the secret key.

Yes. As you know, as we have studied in this course, no, the function, the security, a say, the key is hard to compute, the message is hard to compute, is a very weak definition, no. What we learned since one of the first lectures in this course, no, security of encryption is not the message that is computed. No, you can compute anything about the message, yeah. So what is the best security property for a key exchange protocol? Not only you cannot compute the key, the key is uniformly random.

Or use the keys uniformly. Once again, nobody knows how to prove this. Just this kind of assumption. This is just a non-erasable assumption. This is called the decisional Diffie-Hellman assumption, which is like g to the x, g to the y, g to the x y is computationally indistinguishable from g to the s, g to the y, g to the z for random and independent x y z.

Okay, so I'm putting forward the three assumptions. Yeah, the three assumptions they come naturally, they come naturally in the analysis of the Diffie-Hellman protocol. Okay, but the actual assumption, the mathematician, the mathematicians really studied even earlier than Diffie-Hellman is the discrete log problem. Yeah, discrete log problem is a standard mathematical problem that people have studied for.

Ciphers, okay. Computational Diffie-Hellman assumption, decision Diffie-Hellman assumption. They are born in the 70s along with this problem. Okay. Nobody knows how to prove that these assumptions are the same or not. Okay. So like, of course, DDH implies CDH implies DL, which means if I'm assuming DDH, for sure I'm also assuming CDH.

For sure, I'm also assuming DL. Why? Because if I can break CDH, then I can break DL. Because if I can break CDH, I can compute g to the xy. So then I can also distinguish it from other. Yes. If I can break DL, I can break CDH. Because if I can find x, I can compute g to the xy. Yes. Okay, but.

Nobody knows. Nobody, nobody knows if for this DL implies CDH. Okay, this nobody knows. Next next lecture. We see, we see that DDH does not hold in ZP star. Okay, so unfortunately, unfortunately, you would like to assume DDH. Okay, DDH is the best thing. Okay, because Under the DDH assumption, the Diffie-Hellman protocol has the strongest passive guarantee. The key is random. Yeah, unfortunately, we cannot prove DDH to follow from the L. Okay, we cannot prove that if the L holds, then the DDH holds. Not only that, there are actual groups for which the L is supposed to hold, the L holds in Zp. Nobody knows how to break the L in in Zp, but unfortunately.

DH does not, okay, which means that we cannot run the Diffie-Hellman protocol inside. Okay, so TLS 1.3 does not run DH as I draw. It it runs it in another group, for which DH is supposed to hold. Which group? We see next time. Okay.
