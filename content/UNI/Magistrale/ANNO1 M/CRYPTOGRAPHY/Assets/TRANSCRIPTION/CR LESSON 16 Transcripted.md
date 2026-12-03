# CR LESSON 16 - Transcription

## Parte 1

Number theoretic assumptions to get different kinds of different kinds of cryptographic primitives, right? So we have seen that at least from at least from the other assumptions, it's very easy to get like. To the analysis, to the function, and attack. Yes. Okay. So all this is more likely. What? Because of course in practice, all these primitives they follow from more kind of heuristic constructions and attacks. Okay. Although they are based on this.

On the design that we studied in this course, right? Okay, but then they depart from it in some, some component, and only actually get a little bit security. Okay, so instead, in order to actually see this assumption to their full power, we need to move to public key cryptography. Okay, public key. Let's start to speak a little bit about public key cryptography.

Okay, we will start to understand along the way. Okay, in fact, we are post one to answer. We will see them along the way. Okay, so let's start to put into practice what we have learned already now. Okay, so the public key cryptography is that with. Yeah. So we will see, we will see, and finally, two main applications. Okay. So one is of course publicly encryption. Okay. Public encryption.

Means Alice, Bob here, and Bob has a public key and a secret key. Yes, and Alice only knows the public key of Bob. Okay, so this will be the first shenanigan. So then Alice will encrypt and and Bob will decrypt, as usual in encryption. Right, and the public key will be the key that is used for encryption. Okay, so around with the message, and then will be secret. Right, so that the.

Okay, so there is the cipher text, no, and then there is the secret key. Okay, so that's public key encryption. Okay, and the adversary is here. Okay, so of course the Eve knows the cipher text. Okay, of course Eve could also try to inject some ciphertext. That would be exactly the same as we studied in symmetric cryptography, like active party security, which means chosen plaintext attack, or active security, which means chosen ciphertext attack. It's exactly the same. Although the definitions will be adapted to the public setting. Okay, so that's one thing. This is public key.

The second thing are digital signatures, right, which is kind of opposite or different goal. Okay, so there is Bob again here, and Bob this time knows. The public E of S and S knows the secret key and the public E. So it's kind of a C man. And in the case of Caesar, S knows the secret key. Or we could swap there also. S the public, who's the sender, who's the receiver? Who is the receiver? The same thing. Okay. And then to sign a message, of course, you can only do it if you know the secret key, right?

You get sigma. Then the sigma is sent like the E here. Sigma is sent along with the message here, as we did for message authentication codes. So then, and sigma here would be changed by the adversary, of course. Right? This could be called a prime sigma, right?

This could also become secret. And then is the indication out to zero one, and only the adversary puts to the public key. So in order to verify the secret, you only need to know the public key. And in order to sign, you also need to know. You also need to know and then the secret.

谁？谁？嗯。零还是？对。哦， zero or one。 silicon。 silicon。 Sigma. D O P. Sigma. D O P. Sigma अपडीयों में. M लिखो ना. M. Fix like symbol. Fix like symbol. Sigma. Okay. This is Sigma. Okay, okay. So that's more or less the two primitives that we would like to study now. Okay, so this is now Alice can encrypt. So yeah, this concept was was invented by Diffie and Elman. So like Diffie and Elman, they invented the Diffie-Hellman key exchange. But they also proposed the concept of public encryption as a concept. I also need that.

Okay, so the the concept. Okay, but the idea is all the same. So you, what what they they did know was how to exchange a key. So you can exchange a key. After you exchange a key, but then interactively, right? Then you can use it to encrypt it using AES and to tag it using HMAC or whatever you want, right?

What whatever we have, yes, but you need to first exchange. And this is we are exchanging energy. Don't exchange energy apparently. Okay, but there is a bit there is a bit the assumption here. Okay, which is hidden in the the picture. Okay, so implicit, necessary.

Okay. Which is Alice, Bob, and here Bill. Okay, so this is like super important. So in this picture here, I say yes. Like Alice has the public key and and she knows this is the public key of Bob. Right, and then she encrypts to Bob. Okay, so of course, if this assumption holds, like everything is lost. Because if Eve can fool Alice that PK is the public key of Bob, but it's actually the public key of Eve. Eve is also allowed to have the public key. Then Alice thinks that she's encrypting to Bob, but she's encrypting to Eve. She has no way to.

To deceive the two cases, yes. So without some framework that allows us to authenticate public key, we cannot do anything with it. Okay. So it's very important that public keys are authenticated. Okay. And in the other case, also of course. Right. So Bob, we find the signature and we accept it.

As coming from Alice and she believes that P K is the public key of Eve. If Eve replaces the public key of Alice with a wrong public key, then Bob will think it's from Alice, but it's actually from Eve. Okay, same thing. So, somehow we need to trust the public keys. Okay, how? So public keys.

Accept this one. By Albert. Okay, this is called this is the public key infrastructure. Okay, here. Okay, so how do we authenticate public keys? Like surprise, we just sign them. So how do we how do we authenticate? Like so, technically, technically, technically, certify.

Certify means the authority signs it. Okay. So what do we mean that you know that we find who do we mean? Sign is the public key of the. Not the secret key of the other. No, no, it's not the signing secret key of the other. I mean, I mean. So the thing is, the other thing is we have a secret key. This is just a, and you would use this to sign the public key. So what means verify this signature? The public key of the of the.

And and then so now, how can we be sure that there was a key of a chain? A chain. Yeah, but the chain doesn't change things, right? I mean, listen. Sure, I mean the chain is just like more a way to make it more practical, okay? But I mean the problem remains that it is like similar, okay? So like right, so.

Okay, because I don't know, I don't know how to believe. Who's this public key? I need that, and I've got to need that. Say this is the public key of Amazon. Okay, Amazon does business in the internet, and then they have a public key which is certified by certification authority. Okay, so why do I believe? I believe just because because my operating system says so.

Okay, so or why do we trust again? Because I need to believe. Of course, like the same problem that I had for the public key of Bob, I also had for the public key of the certification authority. Okay, okay. So basically, we are just moving the problem of believing the keys of arbitrary people to the problem of believing one. Okay, in here.

Okay. Then of course one key as a scheme, so there are multiple authors. But but that's the that's the thing. Okay. So and and who certifies certifies the public key of the author? Hardware, in the browser, in the operating system, or web browser. Okay, so then just one authority. Okay, and then.

For the basic, okay, and the popular algorithms are like, so we just need to know these algorithms, okay. Of course, then one one algorithm is kind of bad now because it's a single point of failure. If this algorithm, no, gets compromised, then we are lost. So what what we do is we try to kind of disempower, using a bunch of algorithms.

Okay, so it's not the case that everybody needs to go to one point and say, please, certify my public key. No, I have an authority which is close to me, and that authority is certified by an authority which is at the level up in the hierarchy, and so on. Okay, and then there is the roots. Authority. Okay, so you can start the list of methods to do maybe a verification, the so-called expire nine verification.

Okay, so what I mean, this is just like a you know, more like a system problem than the cryptographic problem. From the cryptographic viewpoint, essentially it's just a simple, not only exactly a simple, yes. So then it's just a practical problem of which to use trust better.

In this public key and and what is the infrastructure? How it does exactly does it implement from from a cryptographic point of view? More like a system thing. Yeah. Why digital signatures? So so why digital signatures? What different from basic? Ah, well the difference with the with digital signatures is the fact that in order to verify you do not need the signature.

In the dark, in the second dark, the same. Yeah. But but it's asymmetric because in producing we use the secret key, but to verify, but to verify you need a public key, okay? Which in particular also means like Alice cannot deny that she has signed something because anybody can verify the signature, and this is proof.

This is a proof that okay, so this is the opposite of zero knowledge. So you cannot deny that this is a zero knowledge theorem. Okay, so like in this, like the signature is kind of like a proof of knowledge of your secret key, right? Because the only way you could produce it is by Well, you must have produced it. You're the only one. Any, you're the only one. Okay. So, for example, after I get such a signal, I learned something that I didn't know before, which is a signal, and I cannot compute it by myself. I cannot compute because I talked to Eve, and at the end of the night, this is exactly the opposite of the round.

Okay, so this is more or less more or less the thing. Okay, so in fact, I mean people usually say that the real bottleneck in public key cryptography is not so much the number theory and the assumptions and the complexity of these keys, while actually more the implementation. So.

For instance, like certificate must have associated the validity interval. Okay, so how do I know that the certificate has been revoked? Okay, and it's been valid. And how do I revoke it? So if you studied this a little bit again, I guess you guys studied it. I think it's beautiful. So, right. So like you know that like certificate revocation list or this thing.

They are potent, okay. Like I give a certificate, even though I can't see it, I need to check that the certificate is still valid. Okay, and the only way that I do this is like I go to some server and I and I check that it's not blacklisted or something. So they are potent, okay. Yeah, certificates. Yeah. Do we move from the?

Yeah. Yeah, because you don't want to share the key with everyone. It seems to be very high. It seems to be what? Weaker. Well, what do we mean weaker? Well, it's got to be from here on. Well, I mean, yeah. So it has this problem. The thing to be, yeah, is is the public infrastructure.

But I would say it's weaker. So I mean, it's kind of different assumption. I mean, also it's part of the sharing key kind of thing. So I think the two assumptions are kind of comparable. But the advantage is that yeah, you don't need to share a key. You could possibly do it over a public channel. But again, okay, to share a key over a public channel, okay, that's also the same kind of problem. You also need the key.

Okay, so because like I mean we didn't discuss as much when we discussed the Diffie-Hellman problem. That we said this problem is only possible theory. So in fact, I'm pleased to see that this problem is proven by many many people because this problem is completely unappealing. Okay, so it's possible.

The adversary could be, he then either like to say, like he sends G to the X, I send to Bob G to the X prime, yeah, and I know X prime. Then Bob sends G to the Y. Bob is not clever, like he sends G to the X prime from Alice to me. So, if you got them, the channels are authenticated. Then Bob sends G to the Y, and Eve says, okay, let's replace this with G to the Y prime.

So what they thought, they thought this thing. And this means that she is shepherding Bob, but she is shepherding Eve. And Bob thinks she is you, but she is shepherding Eve. And Eve knows it. Yeah? See the point? No, it's impossible. So what's the only way to make it authenticate? I mean, I need to know that the message comes from Eve.

And what is the only way? Message integrity. There is no. There is no other way. So the only way is that we need an authentication channel. And I will repeat the authentication channel using a key. And where does this key come from? We want to share a key. No? See the problem. Okay. But but this is exactly important. Like I mean.

This is something like our key exchange protocol. There are the so-called master secrets, so a key which is a long-term secret that I use in order to to authenticate my messages. Okay, like Amazon has a secret key and a password, and the secret key she can use to sign. This is a long-term.

See, okay, but then when Alice wants to meet the secret channel, the secure channel, she just like uses a session, just like all the flag come up with the key, and then and then use it for the session. When the session is over, just throw it away, don't use it. Yes, and it's the same for other protocols like Signal WhatsApp, same. And all in the fact, the sessions are like kind of more long-lived.

Right, in WhatsApp you can have a session that holds for for many many days or weeks or even more. Okay, so then there you have like all the problems. But I mean, and the longer the attack, okay, or at least the initial attack, so signal is also case of the eternal problem. Okay, but it's a bit different.

Bit different because you want, in particular, like in messaging applications, you really want that because the sessions are like really long, okay. You really care about this part. That's not one session is compromised, yes. And then you want that if the adversary loses access to to the machine, then my phone, okay, my phone is secure again. Then after a few rounds, the protocol kind of keys.

And then everything looks random again from that point of view. Okay, this healing thing is the main, the main thing of signal. Okay, so they they kind of repeat the same protocol many times. We always know randomness such a way. So even if one end of the link is compromised, after putting that, it's still okay.

That's the basic intuition here. Okay, so, so, okay, so the main bottleneck. So, so let me make the comment on this. Fact, the main bottleneck. Yeah. Have the certificate, okay? As a managing infrastructure, okay? Okay, so and why do we need a certificate? Okay, why do we need a certificate? We need a certificate because the public key of Amazon is completely distinguishable from the public key of Eve in the set letter. The public key.

As we are going to see, it's just another group element in a group. Okay, now the random element in a group, or like a random element such that the energy was three times two. Okay, and you cannot even remember this number, right? And nobody can read it. No human can read it. It is like a two thousand bit long integer. Okay, so if I look at it, it says nothing about Amazon or e.

Okay, which is the reason why you need this algorithm. Okay, so there was another idea by Shamir in the 80s. Shamir, this was around like 84, proposed something called identity-based encryption. Okay, so let let me just briefly tell you what this is about. I mean, I'm not sure we will have time to study this here, but I just want to tell you a little bit because this is one of the kind of milestones of more modern cryptographic encryption. Now it's kind of like at least the cutting edge encryption is going towards.

Some content that is really rooted in the identity verification. So identity verification means, like, what if the identity, what if the public key is not just some structured strange number, but it's anything that can be a part of the public key, okay? Anything. In particular, the identity itself can be the public key.

The identity of Amazon can be the only thing. Whatever is, whatever identity we need. Just like the size of some system where we have unique identifiers for each person. Sounds like social security number. Social security number is impossible. So we don't get the social security number, and this is something that is.

Uniquely associated to some of them, right? So what can make encryption scheme where your public key is your social media, so that if I want to encrypt to you, I will just use it as your public key, and immediately. Okay, that's an example. There you are. Or Shafi today was there your Shafi in in '84. It took like 15 years.

Was like I mean that was well understood, but at the beginning was confusing. People did not do so. So let me just sketch. Let me let me sketch. Okay, Alice here and then Bob. Okay. So but now it's time when Alice encrypts. The message. She will specify some identifier, some ID, okay, which is kind of a social security or something, or maybe or name, I don't know, something, okay. Yes.

And there is, okay. Once weapons, social engineering number is in place, I do not need any solution. Okay. So then I increase, okay. And now both these two people, okay, there it comes the problem. Okay. So here, unfortunately, comes the problem. So this is not valid in public key trading yet, but the.

The problem is nobody here. So, here I need to put some secret key. That only Bob knows. Okay. But now the problem is that now, that if they get your box, it's like after anybody knows, and each box compute alone, compute the secret key from inside and the everybody knows.

Right? Bob can do it, everything, because Bob doesn't have the privilege now to use the Bob's key. The idea is the same. We cannot choose it along with the secret as Bob can do, huh? Okay. So what we need another one. Okay, so yeah, Christine is right. So this is called now a key generation center. Key generation center. Okay.

Okay, so and then it kind of like now makes it worse in a sense, okay, but worse, but in an incomparable kind of way, yeah, in the sense that Bob will we have to go to this to this authority, okay, and say, so look, I'm Bob, okay, and the key generation center will give the secret key, and we generate the secret key using some kind of master secret key.

Okay, so that's a method, secret key. So Bob cannot generate the secret key on its own. So somebody else needs to generate it for Bob. Okay, and this is an ability that there's the master secret key. Okay, what does it mean now that they've got to use the secret key? Okay, which is kind of bad, of course. Like, are they this bad? Because this doesn't happen in public key cryptography.

In public key encryption, it does that because I generate the public key and the secret key. Secret key I keep for myself, and I ask the other to authenticate my public key. My secret key never goes to the to the other. Okay? Here instead, the other generates it for me. At least in the naive form, I pretend it. Of course, you you you you can think about many extensions of this. Just let's start on the base.

They are only getting the keys, or they are only nothing, and they are only encrypting everything. Okay, so now need to be like a little bit careful, like where when you are going to use this. Maybe it's a company like this, okay? Your boss can do it, or I don't know, can't do it, okay? But I mean, but I mean, so why is it important? So.

We will not study these in details. There are many extensions. Also, it doesn't need to be related that the algorithm. I mean, this is kind of the naive way. Okay, maybe my generation will give me the key. Okay, but of course, if you do more fancy interactions, you can actually avoid this. For instance, Bob could run a protocol with the key generation server. Okay.

And at the end of this protocol, he learns the secret key without the authority learning anything. Yes, it's called multi-party computation. This is an example of multi-party computation. It's possible, but yes, but identity-based encryption is not used much as of today. Not for sure, not as a replacement for public key encryption. While it's still is relevant, identity-based encryption.

Because asymmetric encryption is the first step towards kind of a more advanced form of encryption, in which there is kind of a fine-grained form of access to the to the message, or to the yeah to the message. Okay, so the person is like in public key encryption, right? I encrypt the message, okay, and now it's like this.

If I encrypt it with your company, there are two cases. Case one is that you know the secret key, and then you can get the entire message, okay. And if you do not know the secret key, then you don't know anything, okay. So it's like all for nothing, okay. Can we have an encryption scheme where instead it's like kind of like more kind of blurred, no, like the I don't know. Maybe I can learn the message only if something happens, or maybe I can only learn something about the message, not all the all of the message. Yes. So like I don't know. Imagine like this hospital for example. So there is like a hospital and then like records of patients. Yes. And of course, these are all encrypted now. Okay. And then the doctor will then see the key.

But now the doctor maybe doesn't need to access the entire record of the patient. Maybe wants to just like run a statistic, or just wants to know some data, which is really much for what kind of medicine, you know, the doctor is expert about. See the point? So can we have a encryption where access to the data is fine-grain? Okay, I can decrypt it only by the doctor.

And if I'm a nurse, I cannot. Yeah. So you take between identity between encryption, and you either need a secret key and automatically you can encrypt the message or not. Yes, it's also kind of all or nothing, right? But you that is a match, not between. So there is a match. Yeah, it goes. Yeah. But there is a match between the identity that you put. I put the identity in the ciphertext.

Right, and you can decrypt only if you got a key that corresponds to the same identity. So it's one one to one. Okay, but this is, as I said, the first step towards more complicated forms of the future. But for this, like I don't know, what I put in the ciphertext is not the identity of Bob, but it's an attribute. Okay, so like.

Yes, so it's an attitude, okay? It's an attitude which would be like I don't know, computer stuff. And now you can you can the kids decide if it's only if you if you have a better game that is the that matches the attitude. Like if you have a degree in computer.

H D computer science, so he's very good. So he's very knowledgeable, and that's what I think. How do we, in general, like do the security check, that they can see that it can be cryptographically secure, that it's secure? Yeah, it's not easy to explain. I mean, I mean, in some sense, like.

The master secret key, right kind of, is used in order to construct the thing that depends both on the master secret key and the secret key of Bob. But I mean the way this is done is like really different for every scheme. So I don't know, Letty. I mean if we have time, sometimes at the end of the course I manage to explain a little bit of identity encryption. Identity encryption is cool. I mean it's a it's a really like the first step towards.

And the future of of encryption, I think, and also it has like interesting applications in standard publication. So what one proof has been shown that a very weak form of identification implies publication, which shows a type of attackability, just to say one thing, which is a non trivial to to establish. Okay, so it has interesting applications. Regardless of the fact that we live in the in the modern, okay, key generation century, but we live in the information century.

So maybe I will be able to show some some examples. Yeah, but it took like 20 years to be done. So as I said, it was it was in '84 and then the first construction around 2000 and it was by Boneh and it was the first construction using a practical course in cryptography in an essential manner based on these results.

Okay, okay, so okay, I think enough motivation. So now we want to construct it, and in order to construct it, we need kind of some structured, we need structured arguments. Okay, so where do we start? Okay, so maybe let's start like let's follow kind of the history, and let's start from what I said.

Okay. Perhaps the most natural thing. So let's kind of follow. So let's follow. Follow. Listen. So the first key. Was as therefore, a event of Shamir and Alice. Okay, so he came after and he came after Dieter. Okay, Dieter left because of a problem, and then the first the solid were a event of Shamir and Alice.

Rivest Shamir Adleman is a magician, and so he was the one that was like creating all the proposals for Rivest Shamir. Until they found one that nobody did, okay. And you will see this will be kind of related to factoring, but we will not be the same. So this is based on factoring.

Okay. Hey, by the way, I accept that if Patrick is still standing at the end of this course, what do you guys think? Because we're running out of time, so it's crazy. Crazy. Okay, so basic part here, and yeah, so what? So let me do an idea that is very important of idea, the main idea. We will not be like to do well. I didn't talk even the final description, but I will do it after proposing the main idea. Okay, so we propose an idea that is like directly into curves.

You will, you should be able to see why, and then I will define the security and tell you a bit about what you want all this security about. So, the main idea is the textbook idea. This is called textbook idea. You have a teacher. Key generation algorithm. So these outputs like public key, which is n and some value e, and the secret key, which is n and some value d. Okay. So what is n? So n is.

Yes, n is prime. Okay, p and q are primes. Okay, so what are these? So as I told you already in previous lecture, RSA is based on the famous Fermat's little theorem. So it is, is what are p and q? Okay. E equals e because the encryption is for it, and d equals d because the decryption is for it. Okay, and they are important. Okay, and they satisfy the following the following equation. E times d is equal to one mod phi n. Okay, so remember that phi n is equal to p minus one.

Times two minus one, and represents the number of values that are invertible, that are less than invertible model. Okay. Okay. So this is it. Okay. So how do you pick usually? How do you pick E and D usually? Doesn't matter. Like. Like Eve could be random, or Eve could be just fixed. Okay, doesn't doesn't matter to be random. Eve then, the only property that matters is called modular. So that it doesn't matter the distribution. Just and of course Eve can compute. Eve, Eve can compute everything. Yes.

Okay, so I mean, ultimately, ultimately, this problem, as I said, is really based on factoring. Okay, I mean, as you can see, no, I mean, like the fact that, of course, I mean, these secret keys would be like pretty important for the, I mean, in fact, you see, it doesn't even bother us to be in key in the key. In fact, P and Q are actually not in in the secret key. Unless we want to kind of like speed up.

The operations, but that doesn't matter so much. So, like this, this would still work if I do not. I forget. I just throw away the key. It would still work. Yeah. So, so which kind of suggests, of course, that I mean, this should be hard to compute, also because I'm sure you also use it, but I'm just here. You should definitely be hard to compute. I put n also in there.

In the secret key, we should have some kind of strength. Because I mean, just because syntactically the encryption doesn't take the public key, so the encryption needs an, because it needs to be operation on. But then we put an in fact, everyone understand. So the only secret. So and of course now, if I get factored, I get a computer key. I get a computer key. I get a computer square.

Let's see here the problem. The finding is not easy to compute. If it would be, then of course I can compute. Yes. So that kind of looking at why factoring how far comes into picture. Okay. Encryption. Encryption of m. M will be represented as an element in Z n. And.

Is the public key, okay? So what is it? Is it just, is just c equal to m to the e mod n? Modular exponentiation, mod n, where e is the public key. So I get e and I do m to the and I do mod n. Okay. So then? From today, so we need a man in the big screen to represent the scenario we're calling. Yeah. Okay. Yes. Okay. So then, how do you do it?

And here is where this formality, that you, that you kicks in, okay. See, you are exactly. You want to take interest to this C to the D model. Okay, so that's it. So what was the question? This is the T model, of course, every model. So what is C to the T model? C to the T is an M to the E to the D model.

Okay, let's try more than the other. M to the e to the d, right? And what's the point now? How do you relate e and d? E times c is equal to one, not by one. What does it mean? It means that the e times c is a multiple of five n plus one. Yes. So this is the same as like m to the t times five n.

Plus one, which is the same as m to the five n to the t times m. Yes. Now, what is m to the five n? What? All that to a to the five to the all that to all that to all that to one times m, which is equal to m mod Okay, so so that was the idea why I said, okay, so I say want to use padding, okay, then little tweak probably, so then you come up with this, okay.

And and then you get kind of another right like then another like we have this e and d right that what d looks kind of hard to compute given e right it is and and you do this m to the e right and then c to the c and you can invert so it's correct it's correct encryption.

By by by. Okay. But not secure. Okay, sure. But not IND-CPA secure. What? It's not secret. P2P. The first one, okay, empty, is it? Then you are not me. You can throw. Nobody else. No, of course, yes. You need to keep them safe, but you don't need to keep them to the to Bob. Yeah, Bob doesn't need.

Sure, they have a reason, right? So that's what I said, right? So I mean, of course, of course, no. So the security of this somehow, I mean, I don't know if it's not secure, but I mean, for sure, whatever we do, no, the security of this thing is going to rely on factor. This for sure, because I mean, if you get factor, and this is factor, if you get factor, you can compute factor.

And if you get computer faster, you get computer D. And if you get computer D, you get computer better. Right? So, of course, factors matter. But I mean, in the case security, factors. That's the part of the question. I mean, I gave these just to go, whatever, not really. So why?

Yes. Remember that they use something like timing to understand how much time. But this is very fun. So this timing thing actually matters even for the secure version. So maybe we touch up on that later. Not not because of this. Yeah. Yes. Exactly. It's within me.

No encryption can ever be defeated, never, never. Lesson one, crypto lesson one. No encryption can be defeated, right? Okay, unless it's some kind of advanced encryption. Like for instance, something we don't study this course, but it's also actually quite cool. Like for instance, people like try to encrypt credit card numbers. For instance, they see, look, credit card numbers.

Because it's like so important, like because you know, like I don't know, like I have a data piece of credit card and I have sources to the cloud, right? And then the P2P application checks if it's a valid credit card number. Yes. So then now I use the credit card. But if I change it, doesn't because it's not random. Doesn't even fit to the space of this table. Then it's a red flag.

So, so what we we rely for the big application? Nobody does it. So, so you want you want to have encryption, but you have to find big technical number. It is still encryption. And what? Okay, but that must be the key. So and the conditions are kind of inherent there, but you must live with it. So that's important. It's called one-time key derivation. We have to say this, but it's also standardized. It has been standardized in several forms. There, the key can be generated. Okay, but for the key communication, it's done in this course like long messages.

And strong security, then yeah, no encryption can be the solution. Okay. So, okay. So, well, I mean that's maybe like a good good moment to to recall the security definition of encryption. I mean we are doing the fight CPA security for public encryption, and you basically already know the definition.

So it's it's just the natural thing that you would expect. Okay, so remember game, game part, game CPA, not the B. This is how we find it. A, C. So this is the adaptation to the. So the public key, okay? Basic. Caesar is an encryption. Right. So, another chosen plaintext attack. Okay. So when we when we when we define chosen plaintext attacks, we do. What we see here, which is what it was exactly like this. The adversary picks the messages and picks one of the two, and then we must distinguish between them. But also, we call it a chosen plaintext attack because the adversary can choose any message and any decrypted.

Yes, then what? Then is why it's called chosen plaintext attack. Okay. But in the public key setting, chosen plaintext plaintext attack, they are the same. I give you the public key, you don't need an ID, just encrypt what you like. See the point? The public key allows you to encrypt anything. Yes. So there is no difference between.

Encryption without chosen plaintext and with chosen plaintext. It's just chosen plaintext. But unless you say that the adversary just knows the public key, but that makes no sense. Everybody knows the key. Okay, so so because the adversary knows the public key, he can encrypt for everybody. It doesn't need to ask anyone a challenge. If he wants to encrypt 2,000 times and zero times, he can do. Yes.

Which means encryption must be random, as it was already said when the adversary must ask the question. If it's not randomised, it's not going to be secure. So the scheme says game adversarial computation indistinguishable from game. For every adversary, the computational disadvantage against them is to break the scheme.

Okay, so all the real differenties, no encryption pay. So try to remember, how much you pay, only then you pay for it because it's for free. Okay, but it's not for free as encryption pay. Okay, so chosen cipher, attack, attack, so they are different things.

So, by the way, there is just that the adversary can ask also decryption questions, except that you cannot ask exactly the same as we did for for semantic. It seems that there is something to be unbounded. You cannot, never, because complicatedness exists piece by piece.

In general, if if the person has one, yeah, yes, yes. Show some types of attacks. Yeah. Say what? Show the types of attacks. I think yeah, you you just like in the CCA. So this is CCA. And. For CCA, CCA, it just adds that as a base to anything, anything different from zero. Okay, so you can explain Caesar, but you have an oracle that can decrypt any message, any sentence, before or after.

You ask for the challenge. It was the same in the in many examples. Only that there were also the different points in here that are not equivalent. This is it. Okay. Okay. So that that is it. That is the difference. Okay. So unfortunately, is yeah. Unfortunately, is yes. Before the break.

Okay. Yeah, it's just a projector. I'm speaking. There was anyone in the pan. Speaking. We are comparing. Okay, please. Leave. Leave. It's interesting, but. Okay, so okay, so let me finish to tell you like what is happens because I'll say it then, and then, and then we can see also all the complicated things. Okay, so I just say not super secure as it is. Okay, so how do we make it super secure? So how do we make it?

How to make that that that can be stand? So how to make how to make RSA CPA secure? And based on what assumption? Right. Okay. So that these are the big questions. And I mean, these questions actually went open for like many, many, many years. And yeah, and to certain extent they are still. So of course we need to make them light. So the The third idea is is let t equal to m for cardinal r the power of e mod n, where r is an okay. So I'm going to put this r.

So you just like encrypt a short message, okay, and you part it with the random garbage, okay. I mean this parting must be checked, probably. You need to like, of course, it must have a format such that you can you can remove some. So sorry, that's. Yeah, so we need so the actual formula, so the actual formula, the actual formula.

Is standard as PKCS number one version 1.5. That's a standard for CPA secure RSA encryption. So and all you did is just like a standard way to get the the the part of the message. And and also because like I was saying, we use both to do signature and encryption, so you can distinguish which modes are you using. I was saying, okay, but it's like irrelevant for for the security. It's completely irrelevant. You can think of it as like any invertible pairing that has some. Of course, you need to sacrifice some message space, and the rest is.

Also, that's an important question. I mean, how long these are? Okay, so so here is the stuff. This here is the state of things. Is the state of things? So first of all. One, karena itu should be should be on the level, like should be super low level, on the level, super low level. Why? Because And what is lambda? What is the size of what is one minute? Then, then you can just guess, right? So, and if it's stupid, or and if it's any kind of B O of log lambda bits, right? If it's like constant times log lambda, then you can think that the probability is negligible. Yeah. Oh my god! Oh my god! Lambda is the opposite.

Is the minimum length for which you can guess with no knowledge about probability? Right. So when you guess the string of length omega log lambda, your probability of guessing it is like two to the minus omega log lambda, which is negligible. Yeah. Doesn't it? Okay. So when I say it's negligible, I'm just saying all can be too short. If all is very short, in fact, it would be like your identity is good, but I'm Then you could guess it, and then so it must be secret, Lawrence. As he thought. Otherwise, he can guess it with non-interactive properties.

Okay. Yes. Okay. So okay, let's do your thing. So then the hope yesterday is long enough on the other end is going to be too much secure. But unfortunately, the answer is very unknown. We know very very little about the other thing. So what we know is like, in fact, if the answer one is one.

So if also again you're back, again you're back this one on your there. Okay, so if I just keep garbage and I just one, yeah, okay, then it's good. Then then it's provably secure. Then I would say it's provably secure. Yep. But not a single packet. One is the so-called RSA assumption. The new assumption.

The RSA assumption is basically the fact that the that modular that RSA encryption is a one-time that's basically if I want to say anything. So which is like RSA encryption, RSA encryption in the one-time. Okay, which means like like there's an adversary, there's a challenger, and then like the adversary receives like x, the e, x is under e, d, and like r, c. Then he must output x.

Right? Then he wins. If extracting that. Yes. So I I postulate a new assumption. I say, look, the RSA assumption holds if the RSA encryption is one way, which is kind of weak security property, one way function. So, to put it differently, there is a something like that. There is a different scheme. There is a different scheme. It is hard to recover the plaintext, assuming that the log was strong, which was X. So, which is more complicated? This is exactly more complicated.

Why we are not doing the update here? No. Wait. Okay. You get that? We are. We still not doing. They are not. They are not doing. So, like, okay. So you want to put me to here? No. Wait. So back then, people didn't care so much. I remember always at the same seminar.

CPA security in '84. This was invented before CPA. So maybe not so may be surprising, no? They did not do a very good job, no, because it first was invented, then people invented provable security, and then they spent like 50 years to prove. But these are these topics, so then on on the other end, it's.

It's still a thing, you know. I have still seen that. I think it will be deprecated starting from 2025, something. So it's for the next week. For the next week, I mean, next thing I love, but but yeah, who knows? Yeah. Okay. So anyway, it's like 30 years, so we shouldn't get into that. So.

Okay, so what I'm saying is, look, put yourself in the other extreme, and where the message is just a sequence, and then all this garbage. Okay, so you are just encrypting one bit, which can't be, of course. But can you prove to you then? And the answer is yes. Under what assumption? Under the assumption. That's it.

Okay, it's a bit complicated. So I would have to recommend it just like you would just be okay. Anyway, the biggest impact in practice, in the real, because in practice, in practice, of course, we don't have to be one-way street. In practice, I'm really let me just break it. I I very difficult question. Like of course, I still in practice happen.

If I'm assuming that there are these assumptions true, factoring must be hard, of course, because if it would not be hard, then I can compute t, and if we can compute t, I can also invert. Yes, this I say is a permutation fact. Okay, this is the one one-way permutation. The fact that it's a permutation because it's invertible. Okay, so so it's a one-way, maybe actually that permutation.

Okay, any factor, any factor, any factor. I would say is actually more than a one-way function, because not only it's a one-way function, but it's a one-way function that you can invert with the trapdoor. So if you know d, you can invert. That's called a trapdoor permutation. And it's a trapdoor permutation that the minimum sample is the public encryption. Okay, one sample is not enough. It's never the limit of trapdoor. You know that to do it. Without the trapdoor, you cannot do public key. Otherwise, you do public key encryption from one sample, and I already told you it's impossible. You cannot do public key encryption from one.

So, so somehow this cannot just be a one-way computation. It should be more. And in fact, it has more structure. If I give a trapdoor, it can invert the one-way function. Doesn't have this property. It's just one-way, but it can invert. It has more structure. And the first point you said that many times in mind should at least around.

Sir, yes. How do we make adversary to hide this message without having something which is written? The entire encryption is already done. But you can't imagine it has to hide something random. Yes. Anyway, the way this is done is quite complicated. So that person knows what is part in there, how it looks like. So and if that person wants to keep the message, he will just choose some random value in case. And it just doesn't have any chance of being caught. It just increases with the decay and sending all the time. Well, no, no, but the person doesn't send any ciphertext to the channel.

Right, because it's like a complete passive security, yeah. So what are you worried about, right? Of course, in a certain amount of time, it actually dies. That's always the case. And of course, in a certain amount of time, you can just just drop the answer and just put all zeros. But it's completely reliable for CCA security because CCA security is just passive security, yeah. So what I think is maybe more reliable for CCA security. I would say not CCA security.

Yeah, we we get that in a second. Okay, so okay, so I say it's possible for sure. Yes, but does possible? We buy anything? Okay, we buy anything? Please. Okay. So unfortunately, you cannot prove what I say. Nobody can prove. This is really what I say. From at most you can prove this is really what I say. From let us say something. And also not linear. Okay, only for very short time. So in practice, in practice, I don't. In practice.

Like cardinalio m, the next one is cardinalio a, right? And no one knows how to do it. Okay. So, not very beautiful, right? Beautiful, but nevertheless, used for so many years, so important. We cannot just ignore. Okay, so it got solved. Of course, there are much better solutions. So, and I mean, some of them now made the news.

We will see some of them. Very important, much more. So what else do I say? Yeah, I think I think what I say is is all. Yeah, we can ask something. So I will suggest we can wait and then I will show you also the picture from this slide.

## Parte 2

We have seen how RSA works, okay. So other other subjecting basically, RSA is so called. What kind of encryption? What is that? EDP. Okay, what is this EDP? EDP is basically, we can call it like key gen. A function f and a function f inverse. Okay. Equation, Alice's public key and secret key. And then f pk. Okay. It's a map from some x into some x. The function is a permutation. It's a permutation. And we've better even.

This is it. Okay, so f of k of f pk of x. If you want to x square x. Yes. So. Okay, so the trust of reputation, as I was suggesting, is a reputation that you make. Computer, given the public key, the forward direction, and you can invert, given the secret key, and the computer in the backward direction, which is exactly what I say that the public key is e, the secret key is d.

And f pk, so I mean I cannot imagine. For other sake, it was expected f pk of x is equal to x to the e on it, and f inverse fk of y is equal to y to the e on it. And n e is the public key, the n d is the. It's exactly the other side part, exactly. Yes, and moreover, the security property, which is the fact that if you know only the public key, it's actually hard to to invert. Okay.

If you only know the the property is that kind of, and this is exactly the adversary assumption. Yes. Yes. My adversary assumption. Yes, boss. Is uh, is one way, is one, okay? Let's start with Alice says. If you know the public, if you know n and e, you cannot invert the RSA. Okay.

Okay, so that that would be the textbook. Are safer. They are the same definition. In fact, every time you have the cryptography definition, you can create a new definition by just saying that the S is the new definition and S squared is the definition. But of course, this is not going to be CPA secure because it's the same. Okay.

I would say the ecosystem fixes this by adding the random data. I mean, in general, it's also very easy to actually show that, that in fact, data preputation, this is a simple result, data preputation. In plain, public key, with IND CPA. Okay, that that very easy to show. A proof sketch, proof sketch. I will just sketch it. Because it's very simple. Understand? I'm not give a full proof for anything too formal. Okay, just a motivation.

So by that, of course, the number of permutations stuff is increasing. Okay, because of the permutation. But but but you know, the end of every function, remember, is something which is called a hardcore bit. Remember this? So as we studied, as we studied.

Any one-way function s a called periodic h from x into zero. And in fact, if h is a permutation, also it has the hard property. That the only level level and periodic words possible functions are periodic. Okay, so we suggest this suggestion that we should encrypt like this, and so PK and SK is our keys. Okay, as before. Okay, so now what the idea?

Yeah, yeah. What What is it? Arthroped, yeah. Arthroped is information, the data to compute about. If I give you a photograph, okay. So this is just the following discussion. Pick an answer. Yes, and then this is not going to be the the and then pass it to the f. Okay, so like do f pk of our Alice random Alice random. Let's call it x. This space, okay.

So, right? So now, of course, we know that f pk of I does not hide any information about I. Okay? In fact, f pk of the message will not be secure as encryption. Okay? Because it doesn't hide any possible information. Of course, it hides the entire I. Nobody can compute our identity, but this doesn't say that that it would not compute some middle output. However, what is not compute is the output. Yes. So given f pk of our, what information do you need to compute about them? Yeah, compute our. Yes. In fact, we saw two definitions of our compute.

One was saying if you go to two volumes, and the other one was saying the adversary is the distinguisher program. So if it's the distinguisher program, then the adversary is going to hide the message. So you h pk also depend on pk of r plus n. So, okay, apa ni guys? I invest. Eh, begini awal. Akan awal, dia kau tuh. Eh, begini awal. Iksol, kita sambil. Saya negatif. Iksol, kita sambil faham. Iksol. Iya. Yes. Yes. So, intuisi, kan? Intuisi.

Key F P K, okay? H P K, okay? This computation is initial from U. U, where U is U. Then M E. That's it, okay. So studying these is a lot. It will be like five hours. It is not very complicated, okay. I'm not gonna. I don't. I'm not like any. This will be practical, right? But I mean, I'm not even compared with that. I say, if you want to do security, I say you can only do it for one week. And this is also one week.

It's just one. Yeah, the message is just one. Sorry, one message or even one bit of the message is enough. Yes, because it's one time pad. If I get a case H B A R, with a uniform view, independent of everything, yes. Then this is what happened. U plus n is what happened. The part you see. Yes, that's right. It seems to me like he's missing the whole message in the second position, except for that one D which must be. Which.

It seems to me it includes like the second part of the yes, the whole message is only one bit because each bit is one one bit yeah sure so you create the plaintext message is only one bit so the plaintext message is one the plaintext the plaintext message is one bit and ah yeah.

Okay, of course, and of course, if I want to give more than one, okay, then I'll talk. So what is by multiple? I mean, of course, I'm not saying this is the interpretation, but just we are winding up and understanding like our big public education. So what? What is for m? Is I don't know zero one n.

One way. So I I need a hard prepared for multiple bits that is multiple bits that chunky uniform. Okay, the golden lining that means. And that's how we get the adversarial attack to generate. A cryptographic that are not like a function that outputs like some number bits, but not so many. Okay, so for instance, under discrete log you can construct the cryptographic that is tailored to discrete log. It's not like it goes in game. Goes in game works for any function. You can also cryptographic for discrete log, cryptographic for factoring, cryptographic for.

Okay. So for this, like I mentioned, one, the fact of the assumption, the list is giving us a bit of a takeoff of understanding. Okay, that's something not very hard to do. Okay, it's just one bit, you know. And you can't stand like this, like log many bits or something like this. Or you assume around the world that you can count how many are perfectly honest. This With everything. Okay, so either you have a bad age, but it's hard. On the other hand, the good news is if I want to encrypt many bits, I just encrypt each bit independently. That works. Just encrypt, just encrypt each bit.

Okay, so it takes a second, then it takes a second. So I use R one for the first bit, R two for the second bit, R three for the third bit. It's like very long, so the size of the ciphertext grows up, right? But but I can do it. So this is just the same. Okay, if in theory.

Give me any trapdoor permutation, I can do public key encryption for any number of it. CPA, that's a fact. Okay, so even if fact factor is proven tomorrow, so long as there is a trapdoor permutation, we have to be good. Okay, so if I get a trapdoor permutation, that means I have something to do public key encryption. Yes.

Okay, of course it's something different. So if you want to do something more practical, then we need to rely on specific assumption. RSA was kind of an attempt to do this, however, the proof of security of RSA is not well understood at all. For for practical length of the message, we don't know to say how to say much about the security of RSA. We should kind of maybe not mention something, but it's a fact which is still in the world for many years.

And this is the set of things. We will use this if we, if we wish assumption, and then we start to study the space of this. Because we have a machine. So luckily. So, I think we can do much better. At least under the indiation assumption. Okay. So now the day is also actually getting much better, and this is called the Elgamal. So this is Elgamal. Okay, so this is also used in many real-world standards. So it goes like this.

So, you have you have a group, no? A tiny group, right? From the other side, is group G of generated key and order, no? You know, like the H, like the Diffie-Hellman. Yes. And then, so you can think of this. You can think of this group has been publicly available for very long. It existed and it standardizes the idea. We should use the elliptic curve problem. And then this is the order of this curve, but this is a general. And then the public key.

So the public key. Okay, so these parameters, of course, everybody knows all these parameters. Yes, shared across all the implementations all over the world. Okay, I will I will just avoid to write the specifics of the type. So then the public key is going to be g to the x. Okay, equal h for engagement.

And the secret key is going to be x in Z. X is the okay. So I pick an x. So I do the encryption. So I pick an x. And that's my secret key. And then I publish y to yes, which is my public key. And of course, I have to compute the secret key from yes. Let me say more. Yes. So then, if I want to please with the public PK, the message M, which will be a group element. Okay. I will do this without proof. G to the R, and then H to the R times message.

Okay, when I, there are no DES. Okay, so this is my intuition. I take round one and I do key to R, and then I do H to R times message. Okay, so once again, what the intuition here? Intuition is. I am hiding the message with a random mask. It's always the same. What is the random mask? Is HPR. What do I need in order to compute HPR? Just the public key, which is H, and R, which I pick myself. Okay, there will be enough for hiding the message. Okay. However, I also need to be bothered with the chances that.

Bob and Alice. That the reason why there is also CPA. If CPA is not there, Bob and Alice. In fact, how does Bob get it? The picture of Sk c1 c2, let's call it. Okay, so this is c1 c2. This picture is just Equal to c u. Divide by one to the s. Like all the operations, they all happen in the group G, of course. Remember, I have not write this explicitly. If G, the congruent class is small p, then it's small p. But if it's elliptic curve, then it's over elliptic curve, whatever it means. Anytime in the group, whatever is the group operation, you just do the operation in the group, yeah.

So you do c2 over c1, yes, okay. Which means you compute c1 power x, then you invert it and then you multiply it. Okay, that's the thing. So y is what? Because this is h to the r times message, and this is g to the r to the x. Yes, which is also G to the x to the r, which is also h to the r. Yes. Hey, G to the x is h.

Yes. Okay. So the encryption is very simple. So first of all, yes. So and this here the message is going to be like very very long because the message is in the group. So this means that we just need to compute different with the group in the group and you are done. And the message is already many many.

Doesn't need to be, and not doesn't need any hardware. Be then basically be independent. Okay, that is not needed. And directly it motivates encryption. Okay, so this is it, and the whole thing is much better. The whole thing is much better. For this, this was many years ago, kind of 84 or something.

Is the base of many many award standards. Pre quantum computers. So the security is much better, although no, the security is still not exactly the description of the attack. It will require a new technique. And another description of the new technique is not the same.

The 10 standard cryptographic standard. The 10, they know the best. They are less efficient. They just understand that the 10 is actually the most efficient. Okay, so what's the intuition for this? It's actually really simple. Okay, so the idea is you know that to prove security, we require that the message is hidden.

Okay, so what is a way to argue that the message is hidden? That H trivial is uniform. Okay, so that that is the basic argument. So like the main idea is that if HDR is uniform, then m is even. Okay. However, it will not be true that HDR is uniform. We are doing computation, okay? That's what we're saying.

But actually, it's really nothing. Another computation, nothing. Okay, that's one. So why is HDR computation is still important? That's the next one. And that's the deep again. Like this is just the educated guess. So, so you need to ask yourself, what does the adversary know? So remember, we are starting with CDE, yeah, CDE. So the adversary only knows the public key and the so there is no anything. So the public key is.

G to the h, h, G to the h, right? What what we call the h, G to the h, and the ciphertext is G to the r, no? And h to the r times the message, yes, only the r. Okay, so so we need to ask a character. What does the character know about h to the r? Given g to the x and g to the y, that means h to the y is g to the x times i. In other words, g to the x, g to the y, and g to the x are are indiscernible. And what do we know about indiscernible? Well, this is useful from before we understood.

So, no, by the way, just after the message is e, okay, that's it. That's it. We just need to formalize this theorem. Okay, here. Okay, under. The eighth assumption. I come out satisfied. I did it. Okay, proof. We just let. G achieves that game CPA by a lambda b to b G of lambda, okay? And then which player looks like it now? What what I showed before? Adversary challenger H.

Okay, you get the page. This is what you should get. Okay, and then the adversary chooses two messages m zero and m one, and then we get this c one star, c two star, which is. So one star is g to the r, and two star is g to the r, h to the r times s star b. Yes, this is g, this is g, not b. Yes, it's just that now the professor needs to think. Okay, we want to show that for every person, the distinguish in advance is different.

Yeah, no adversary. So, we need a big one. So then we move to this other table, which is c star. We only change c star to be g to the z times and star b. Yes, and now. Correctly, then G lambda p is computationally indistinguishable from H. No, how do you prove this?

Alivit. So what? Buy a ticket. Reduction to what? DDH. Yes, by reduction to DDH. Excellent. By reduction. Excellent. Reduction to DDH. Right. So I can do reduction to DDH where my reduction will use some like I have a birthday here that can distinguish between G and H. Right. And then I use the.

I pick the adversary here for DDH. Yes. So this adversary is gonna receive what x, y, and z. It is a tuple, okay? Which is either the Fiat-Matsumoto or the GBS GBS. So this is. G to the x, this is G to the y, and this is I'm going to just let me call it G to the r for for just making it actually a little more clear. And this is either G to the r x or G to the z. Yes, and I know we can't do it. I need to be safe.

If if it is if he is not good enough, so what do I do? What do I need to do? That's all. You you get you get what you get from that, huh? So what? So what do we do to the other side? First of all, the what? Yes, yes. What is that? Yeah. So I mean, for the public, yes. So the adversary first, the first thing that this adversary must see is the public. You see.

A public, but this adversary A now is not the adversary that distinguishes the blue game from the blue game before. No, the adversary is. But if it's a choice of B, distinguishes the blue game from the green game. Because we are proving G is distinguishable from H, whatever. Okay. So assume there exists an adversary that distinguishes blue from green.

Yeah. So, what is the first thing that you want to see? The public key. And what is the public key? In blue is G P S. In green, also G P S. And what we have G P S? So just so P K. P K is G P S. Is X. Okay. So now what? What do these guys mean here? And the what? Two M, exactly M zero time, M one time. Yes. And now what we need to send? We need to send C one time and C two time. Well, okay. Then what do we send? What we send? Ah? What what what is C one time?

Understood. Yeah. G is zero. G. Why? Exactly. M divided by M. So we said why. And then. What? Well, he is a message. Oh. What do we get? Yes. Yes. G times M R B, no? Okay, so simple. Okay, so if, now, so if, if Z is equal to G to the X R. Then the u of a is the same as g lambda b, right? And if d is different.

Then, a u is the same as h. Okay, so the distinguisher advantage will be the same as the one for breaking h. Okay. Finally, I mean, like C one equal G to the what G to the a comma C to star, which was now G to the z times. M r b, no. Dengan yang dihasilkan tu, c1 sama dengan r comma c2 sama dengan u. Beru uniform.

No, I tell you one thing. One thing that works in every group. So, so, but if this is the case, then distribution is independent of e. So, the distribution does not depend e disappears, which means h lambda zero is identical to h. Number one, and then the end of the room. Okay. Hey. Okay. So to summarize, we have seen public key. We have defined what is PKI. We have seen that we can construct the RSA.

However, this through with a little proof, assuming that you want to keep just a bit, okay, or you can do it from a different proposition. So as I say, assuming that using the golden theorem, or you can do much better, assuming that the DH assumption.

And that's kind of okay, which is kind of like a non-interactive version of this key exchange. You can call it that. Okay, so last remark to finish. Amazing. We will come back to this part maybe later. What about CCA security? We didn't say anything about it.

Okay, so unfortunately, so neither I say no, Elgamal, or CCA. Okay, and this base, which is c, for instance, for instance, let's say that you have c, which is equal to c one, c two, which is equal to g to the r, not h to the r, and n. Okay, so that's an example.

Yes, and now we find it is there to be g to the r times g to the r there, comma h to the r. What I should say? I should say t1 times g to the r there is two times h to the r there. For another article. So what they do? See this is g to the r plus article, h to the r plus article times n. See the problem?

I do not know that. I do not know that, but I did my own activity and multiply both sides of the components with just the activity and each the activity. And then what I get is that. So the question for you, what if I do the opposite? What? So if I do the opposite, what do you think I get? Ah? E.

So, we first have yeah, so the pattern. It is very easy. What what did we just do? Okay, I just yes, and I move, I I tap with the tablet, and I got another tablet, which is now different from the original tablet. Yes. So I can have the digital, right? It's okay. I can have the digital and ciphertext, which is not the challenge. But can you have the digital without having the message? This is the super pair. So this red, I red underline, red underline.

See, so I I I think I see. I don't know the answer, but I can change it and compute another encryption of the same message. In fact, there are no one. I can read out the message completely. Yes. Another way. Okay. So I said that for that because not this anymore.

Also, also Elgamal and these things also also for ourselves. So Elgamal is also is partially commutative. Commutative, commutative, commutative. For instance. If I do, if I have C which is g to the r h to the r times m, right? And I have C prime which is g to the r prime h to the r prime times m prime. What if I compute C T there? Okay, which is c1 times c1 prime comma c2 times c2 prime.

Yes. So this is what G to the r plus r prime H to the r plus r prime times m times m prime. And if I negate this, what do I get? m times m prime. Okay. So see. So what? I can compute on the side, right? Yeah. I don't know what's on the side. I compute this hyperb, and then I get a function applied to the plaintext, which is the program. In this case, okay, this is called. Depends how you want to see it. Okay, if you want to see that as a bad thing, it is called a malware. It's malware. Okay, if you want like a more positive take, you would say this is the algorithm. Okay, algorithm is positive. Okay, so why algorithm positive? Because sometimes you actually want this. Okay, for instance.

Like I I outsourced my my data to the cloud, okay, and then I have smartphone which is kind of like can only do small computations, and then I I go to Google and they compute this complicated function for me, right? But I don't want to send my data to Google. So what we do we encrypt my data, but now how how does Google encrypt my data? I compute my data, take it.

I learned something. Okay, so then Google can compute any function. So can Google compute any function of my data? Why I want to encrypt it? That that's the big question. Yeah, this is called fully homomorphic encryption. So fully homomorphic encryption, we this is not data, man. The data is much below. Fully homomorphic, fully or Okay, so this function, through marking, we can compute, we can evaluate any function.

On a particular day, okay, this is like would be exciting, okay. In fact, people that discovered public key encryption, they got really intrigued by this question. It was like a question posed by by Rivet. First of all, one was Rivet, and I mean for for many of us, we knew where.

Skills that are partially known. Okay, that Elgamal is partially known. RSA is also partially known. There are two more things interesting. Okay, one that you can evaluate any function on encrypted data, and this was a big, big open question. Okay, was the Goldwag or public key in 2012 or something? Okay, and this was later solved by Craig Gentry.

Which was PhD students of that one. So that one is a famous figure, and he gave. So when the student started, say okay, so there is this problem, nobody knows, no one is solving. You you want to give it a try, and then and then solve it for explanation. And I mean this is like a young man was one of the things that was like kind of breakthrough, and then it kind of open up the way to more efficient, a more efficient construction. So today all this is like available in libraries and and.

Going towards like practical deployment. It's still less efficient than RSA, but or ElGamal, of course. But that is down the line. Okay, so I will stop here for today. And if you have any questions, you can you can ask me. Have a good week.
