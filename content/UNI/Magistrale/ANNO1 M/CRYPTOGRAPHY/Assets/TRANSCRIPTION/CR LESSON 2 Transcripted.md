# CR LESSON 2 - Transcription

Are there any questions? So far so good. Okay, great. So what did we do last time? We defined this security property for symmetric encryption. So we are starting to study symmetric encryption, and we defined our first security property, which was perfect secrecy.

Due to Shannon, right? As we said, this is the first attempt to formally classify security of any crypto. Okay, and and then we discussed like several equivalent ways to phrase this definition, right? And the application to this was. The fact that the the one-time pad, which was which is a a cipher used in the real world, as I said, is perfectly secret. So we have a perfectly secret symmetric encryption, which is good. But unfortunately, we observed that for this particular encryption, there are some limitations. Okay, so like in particular, the fact that the key must be As long as the message, and you know that the key can only be used once because if you use it twice with the same key, you can start to get new information about the messages that you might not have known before. Okay, so as I said, the actual important results by Shannon is the fact that these two limitations are actually inherent. Okay, so like whenever you have a perfectly secret.

And this is what we're going to start with to play, okay? So Shannon, every every perfectly secret. Secret key picture, master. Okay, the above limitations. Okay, so any effort. Okay, okay, no matter how hard that we are gonna try, we will never be able to.

To do better than this, in particular for every perfectly secret encryption scheme, the key must be as long as the ciphertext of the message. Okay, and this is what we're going to prove now. Okay, so like I will prove just the first limitation. You can also prove that the second limitation is inherent in the fact that one key for one message. The proof is a bit more involved and I will just skip it. Okay, but.

I mean, the first limitation by itself is already enough for actually asking for a kind of paradigm change. Okay, so we should do something differently. I mean, things are done differently in the algorithm. Although I think quantum still uses some, because it's particularly okay. So in particular, like like these people in the military, right, or where they where they care a lot about quantum.

Security, okay. Now, these days, what they do is that they do kind of post quantum key exchange. Okay, so there is some way to exchange the key. If you do not share it already, we are assuming now that we already share the key. Okay, in distributed systems, you cannot always assume this, right? You need to share the key first. So they share it in a way that is kind of post quantum, okay.

Maybe using the quantum information theory, or maybe using some of the stuff that we are actually going to study in this course. But after that, they do one-time pad, and that's of course post one-time pad is perfect, even the computation model doesn't matter, as I as I told you in the last lecture. Okay, for for one-time pad. Okay, so so this is what we can apply.

It's a simple, simple theorem which says that for every, if for any, for any key with perfect secrecy, again perfect secrecy, then what it goes is that the size of the key space. Must be at least the size of the message space. So there needs to be at least as many keys as messages. Yes. So basically, means like the number of bits that you need in order to represent the keys at least the number of bits that you need in order to represent the message. Yes. Which means the key is as long as the message. Okay.

Yes. Yes. Um, you said that the key must be longer than the message, right? At least in this case. But if the key is longer than the message, we couldn't have a secret perfect eavesdropper because we can. No. Okay. It's okay. I mean, like if the key is twice as long as the message, you can have perfect perfectivity. Like for instance, what you can do is that you can even off the second half of the of the key and then just do one-time pad and that's perfectivity. That's okay. Maybe you can do better, but well, of course, what you can do, of course, with the key. But the fact is that.

Can know the size of the key? Yes. Doesn't matter. Perfect secrecy. The size of the key is known. The size of the message is known. The intruder is not trying to hide the length of anything, right? But yet, perfect secrecy says that even if we know actually even what the algorithms are doing, the algorithms are public.

No security by obscurity, what we said last time. Then every ciphertext that you get to see is compatible with every possible message. Basically, what perfectivity means. If you look at the ciphertext, you learn nothing. Every message is possible, right? Consistently, what you know a priori. Yes. Okay.

Okay, so the proof is okay. The proof is simple, okay. It's just a combinatorics thing. So, so how do we prove it? Okay, we prove it by contradiction, okay. So we prove that if indeed it would be the case that this doesn't happen, okay. So if the size of the key space is strictly less than the size of the message space, then the scheme, whatever the scheme is, okay.

It cannot be perfectly secret, okay? Yes. So in particular, no. So let let pi be any scaling, okay? We need to prove it for that. A fixed, a particular. I don't know how to say. It could be something clever, okay? Maybe more clever than what I know. Something clever, and and then we will fix.

The uniform uniform distribution over the message space. Okay. Okay. So, right. Perfect secrecy says that for every message distribution, the equation should hold. Right. So, in particular, if you want to contradict perfectivity, it's sufficient that you do it for one distribution.

Yeah, for instance, where the message is uniform. Okay, so we take the uniform distribution over M, and then also we take any c in C such that the probability that c is c is at least strictly larger than zero. Okay, so fix any ciphertext. That is not always. I mean, pick any possible cipher. Another way to say it. Okay, they must be at least possible. Otherwise, what do you use? Yes. Okay. So take any cipher text for which the probability that C is equal to C is at least one bit. Okay. So now, consider this set. Okay. Consider the following. Consider the following sets which are called M prime. M prime is the set.

For all possible decryption under the key k of c, yes, for k in the key space. Okay. So I'm defining the set M prime. What is the set M prime? It's a collection of plaintexts. Okay, not just called M, but it's called M prime. Okay, this is going to be different from M. M is the set of all possible. Okay. Now I'm fixing a particular guy in the ciphertext space.

Yeah, and I say okay, decrypt to this guy on the all possible keys. Yeah, so you are gonna get a set of messages, which are called m prime. Okay, yeah, so m prime in all possible ways to decrypt to this guy C. Yeah, now, we by contradiction assume that cardinality of K is strictly less.

Then cardinality of n. But since, since of course, what can I say about the cardinality of n prime? Okay, I mean the cardinality of n prime is the way to create this set, this system. And for every possible k, I create. Yes. How many elements are gonna be in this set at most? What?

Okay, right. Because in the in the past is that I will I will have a different message for every for every key, right? Maybe two keys will lead to lead to the same message. Then so this is an upper bound, right? On on this, right? This of course true, right? Yes. Okay, but but now by assumption, this cardinality is strictly less than the cardinality. Okay.

Yes, which means, which means that that this cardinality of m prime is strictly less than the cardinality of m. Yes, by our contradiction logic, because we assumed that the cardinality of p is strictly less than the cardinality of m, it follows that the cardinality of m prime is strictly less than the cardinality of m.

So what does mean? It means that something like this, that if you have the m here, then m prime is like something like here, yeah, because it strictly contained, strictly less, okay? Yes. So because of this, there exists a guy here. So then there exists there is there is we call it here m which is an element of m minus m prime. Okay, so take any guy there. Okay, such a guy does not exist. Okay, so now now look. Okay, so now.

What is the probability? What is the probability that M is equal to m prime? Apparently, oh, yes, one over percent. Yeah, right. We said let them let let us assume that M is uniform, right? We started with I've been taking the uniform distribution of the message space.

No, this is the guy in the in the picture. This is him. What? Yes, that's him. Oh. Oh, good. Or not? What? Ah, sorry. Why did I look here? I didn't plan. I planned in the next season. So m equal m. I call it m prime in the equation. It's of course m, right? I mean there was no m prime there. So m is this guy there. And what's the probability a priori that the message there is of course one over cardinality. For sure. Yes. Why not one on cardinality of m minus cardinality of m first? Oh, because because m the random variable capital m yes is uniformly distributed over This entire thing. Yeah, but because another part about m inside first. Oh, but that doesn't matter, right? Because this m prime, okay. So m prime depends on the encryption, okay? Of course, because I picked the cipher text, then I decrypted in all possible ways, yes. But m has nothing to do with encryption. Okay, m the distributional method.

Yeah, the encryption doesn't exist, okay. M exists independently of encryption, okay. It's a distribution over a space, and the space is capital capital graph M, and I'm saying M is uniform over capital graph M, so I don't care what what the prime is, okay, for sure. Like I defined it to be uniform, it must be the case that the probability of every polynomial is one over something. Yes.

But on the other end, on the other end now, what is instead the probability that m is equal to m given that t is equal to c? Zero. Zero. Yeah. Who said? Yeah. Why is it zero? But because it's not an oracle. Right? Yeah. Make sense? Right. So M prime contains all possible descriptions of C, okay? And M is outside. So if if you condition on the ciphertext being C, the probability that the message is M is zero. Can't be because it's outside the set of all possible descriptions. Yep. Okay. So now.

So now we've got perfect, yeah. Because we have information about we know the message can't be M. Yes. So perfect secrecy means for every distribution, these two probabilities must be equal. But now we found a distribution for which these two probabilities are different. One is strictly positive and the other one is zero. Okay. So that contradicts perfectly. It cannot be.

Absolutely. Any questions? Yes. It may be a trivial question for my mathematical background. The theorem talks about the cardinality of sets. Yes. But before we talked about length. Yes. But a priori, I don't know how sets are made. How can I link the cardinality and the length? Yes. Ah, the the question is how these objects are. Yes. So it doesn't actually matter. Okay. So like, I mean, usually when we talk about key length, right, it's always going to be like a binary length. Okay. So the only important thing is that the set is finite. Okay. It has a finite number of elements. It will be always like this. Okay. It will not be infinite sets. Okay.

If a set is finite, I can always represent it with a fixed with a finite number of bits. Yeah. So because like I just take basically like number of bits is like log base two of the cardinality of set. So I mean if this set is like as eight elements, I need the three bit, right? Which is log of eight. Yeah. So that is how you map. You go from size of the set.

Length of the key. For instance, by yes, good. Okay, okay. So I mean, this kind of already says a lot. So take away, but as I said, okay. Like actually, Shannon proves like something slightly stronger than this. Okay, not only this too. But in fact, the key must be used only once. If you use it twice, you always get some information about the message. This is, I think, it is more involved. I think it's enough. I think, I think we are convinced that no, that there are strong limitations. So we should do something completely different. Yeah. Okay.

So, take away, take away it. We should do something different. Okay. And indeed, this is what we're now doing. So, I mean, when we started to study computationally efficient, I mean, why different? Because our goal is Murphy. Our goal here is Alice and Bob, Alice and Bob share one key, okay, of Length independent of length of the message. Okay, so this is our, I mean this is actually our symmetric encryption working perfectly, except the military and except like some small, very small use case.

Okay, kind of symmetric encryption standardized and used all over in the world. Like if you have a smart card that does symmetric encryption, it uses a technology there where there is just one key in the smart card and gone. You're never going to change it, never ever. And you can and this key overall is of length which is a super short thing. Like I don't know the key is like 256 bits, then you can use this key to encrypt the messages of 5 gig.

Yes, this is our goal. Okay, to do this, to achieve this goal, we need to go away from Shannon. Okay, because Shannon already we know that we cannot overcome this limitation, so we need to move away from Shannon. To move away from Shannon, we need to kind of introduce computational. We need to kind of fix a model of computation.

So we need to say okay, Shannon is like too strong, and this adversary in Shannon is like doesn't even matter, right? Like so powerful, so we should we should actually say no, the adversary is limited somehow. And then yeah, that's it. Okay, so this is what I've got later. Okay.

Okay. Great. Okay, I leave you an exercise. It's like a nice exercise. I leave you an exercise. Okay, exercise. Consider alternatives. An alternative. Definition of perfect secrecy. Okay, so this is I think a very useful exercise. Okay, and it goes more kind of along along the lines of what actual definitions in this course will look like. Okay, so as I said, Shannon is like kind of special. Okay, the things that we do at the beginning of this course are kind of special because they are so strong that they only.

Require probability theory. Okay, understood? It's just a statistical, okay? In case it's so perfect that it doesn't matter, the adversary, it's just a statistical problem, okay? And we will do now the same for message authentication, okay? But as I told you later in this course, is that the adversary and the computational model will be very important, okay? So towards this direction, let me give an alternative definition of perfectiveness that now actually involves an adversary.

Okay, so that I will make the adversary now apart. Okay, in this definition, but the definition is just the same. So nothing. So we would define like this. Okay. So we define. We define a so-called game. Okay, so we call it game. Sometimes it's also called experiment.

Okay, so many definitions of the setup will look like this later. Okay, so I have this first. This game is played by two entities. Okay, like an adversary A and a challenger. Okay, so this guy is the adversary here, and then challenger. Okay, and okay. So this game, I don't know how I should call it. Maybe I call it game. Game. Game.

It will just depend on on a value b, okay. So game of b, where b is a bit, okay, is either zero or one, okay. So actually there are two games. In other words, say this is that there are two games, game zero and game one. So game zero and game one, or game b, okay, for any, okay. So and the game looks like this that.

This game actually also depend on two messages. Okay, maybe actually I should I should add the messages here. Okay, so m0, m1 are any two messages. Okay, the message length is fixed again. So I have a game, okay. Now, which is parameterized by three things, okay. Okay, message zero, a message one, and a key. Yes. So now this game looks like this. That so this challenger here, he knows the key, okay. So that's the key of Alice and Bob, right? And then he gives to them something, C.

Which is m of k and b. Okay. Okay. So the challenger picks a random key. Okay. And then it encrypts either the message zero in the game zero. Okay. In the world, in the experiment zero. Okay. And in the experiment one, it encrypts the message one. Okay. The message is zero and one for now, actually. Okay.

So I have two any two methods. Yes. Okay. So kind of the goal of the adversary, the goal of the adversary, the adversary, you can think of the adversary, he knows that the challenger does this. Either he encrypts M zero or he encrypts M one, and he knows both M zero and M one. Okay. So the only goal of the adversary is to distinguish what the fuck did you encrypt. Okay, like it was it like M zero or M one. Okay, don't be wrong.

Yeah, so p prime is is a bit also. Yeah, and you should think of p prime as right the guess of the adversary on which word he lives in. Okay, so. Okay, so then we say we say that pi is perfectly secret now. Secret. Okay, if for all adversaries, okay, because for all adversaries. Okay, so now you see in the definition there is that word.

Yeah, and adversary is any adversary, okay. No restriction on the model, okay. Quantum, non-quantum, exponential time, polynomial time, it doesn't make any difference. The resources do not matter for every thing, and also for every pair of messages, even one. Okay, so also doesn't matter which message.

Yes. Then the following is true that the probability that p prime is one. Okay, in this game, this game, the game depends on a of course, and then the game zero. Okay. Zero and zero and one. Okay, minus the probability that the prime is one in the game one zero. Okay, in absolute one, this is a zero.

Okay. Okay. So this is this is a complicated way to say. So alternative. Okay. In alternative. In alternative. What I'm saying is that the distribution game of a zero and zero and one. Okay. Right. This is completely identical to the distribution a a one and zero. Okay, so I'm looking now. Like game is this, this, this is game. Okay, sorry. Okay, you can think of game as just basically what the challenger sends to the adversary.

Yeah, so the distribution of this experiment where the challenger inputs zero is completely identical to the distribution where the challenger inputs one, and this is true for every substitution and for every message one. Okay, or like the equation above is is the same. Okay, like the probability. So on the one hand, we consider the probability that the adversary sees one.

In the word zero, okay, and you compare it with the probability that the adversary says one in the word one. Okay, the choice of one, the prime number one, is completely arbitrary. Okay, I can say the probability that the adversary says zero. Okay, I mean I don't know what the prime means. Okay, like this is like a common thing that will that will appear also later. Okay, like of course I don't know what the adversary thinks. Okay, the adversary could have his own strange way.

To interpret the zero and one, but I mean that is not like for simplicity you can say like the adversary says zero if he thinks is is in experiment zero and adversary says one if he thinks is in experiment one. So the question is the probability he thinks the experiment is zero when the experiment is zero is exactly the same when he says zero when the experiment is one. Okay.

One, one, one, two. That's my example. Okay. Okay. So the example is prove that this is this equivalent. So equal, equal, perfect. So I mean, what you need to do is to show if the encryption scheme is perfectly secret, then these two, this equation holds. That no adversary can distinguish. This is another way to say, okay, equation means no adversary can distinguish. Okay, because it's different there. It's different there. It's basically you can think of it as the advantage, like the difference in the probability that you can tell apart the two worlds. Okay.

Yes, for example, if this difference would be large, okay, like one half, three or four, it will be so so bad, okay, because this adversary can see which bit is really three or four. If it's in experiment zero or in experiment one, okay, for some messages, okay, for some, yes.

Okay, so intuitively, really, this experiment kind of captures the fact that the encryption reveals nothing about the message. Okay, because for instance, this definition should hold for every message, every message in zero and every message in one. So for instance, it should hold when m zero and m one are all equal, but they only differ in the first bit. For instance.

Which means the encryption hides the first bit of the message, right? Yes, because I mean if the encryption would reveal only the first bit of the message, you can always decrypt. Yeah, this definition doesn't hold if the encryption reveals the first bit of the message. Agree on this? Yeah, but also for for the second bit is true. Also for the third, also for the fourth.

Okay, so actually for any predicate, so this kind of captures the fact that the encryption is perfectly secret because the ciphertext has nothing. It's a different way to look at it. Okay, but I mean it will be much more, much more. You will be, you will get very familiar with this way of thinking. Okay, okay, and I mean.

Looking at this is kind of the definition that we come and will pass it actually for for computational security. So in the definition that we come later, you will see this definition later when we get back to this. And there, the adversary now is not going to be any adversary. The adversary is going to be a computation bounded adversary.

And moreover, this advantage, this distinguishing advantage, is not going to be zero. It's going to be like 10 times. Maybe there is some small probability that the adversary can distinguish. Learn the first bit of the message, you know. But this probability is so small that it's like smaller than the probability that the hurt is canceled by a star tomorrow. Then we go, okay.

Yes. Sorry. Yes. So in this paradigm, once that adversary knows less with respect to the other one, that we show that that's more likely. What's the difference between the two adversaries? Is that maybe separated the role of the adversary and challenger or something else? Well, in the previous definition, there was one. Sorry. In the perfect secrecy definition, the adversary doesn't appear.

Here it appears, and I'm I'm making it appear in this way. That the adversary knows that the challenger is encrypting one or two messages, and he knows the two messages. You can think of this as the a priori information that I know about the message. For instance, I know that the message is only displayed in the first bit, or in the second, over there. Okay, and now the only thing I need to do is to distinguish if he encrypted the first message or the second message. Okay.

Because this definition holds for every adversary, for every pair of messages, intuitively it says nothing is revealed about the message. Still a point, okay? This is kind of a formal way to capture in a different way the fact that nothing is revealed about the message. Okay? But now I'm bringing the adversary explicitly there. Okay? Not that this is needed for something. Okay? For perfect secrecy, it's not needed.

But later it will be needed. So it's a kind of step towards computational security, which will be very important. Okay. Okay. So, yes. So, yes. Basically, these are two different ways to say the same thing. Okay. Like one way is to. So whenever I see the equation, the game of the game.

Of zero and zero M one, it basically means the distribution of the ciphertext, right, in the experiment where we sample a random key and we encrypt empty. That's one distribution. The other distribution is the distribution of the ciphertext when we when we when we choose a random key and encrypt a word.

This two distributions say. Another way to say that these two distributions say is to say that whatever adversary is a question holder. Okay, so lots of thoughts. Okay, so I encourage you to try. Okay, sounds good. So let's move to. To another segment, okay. Like so, what we are gonna do next, okay? So now we kind of studied symmetric encryption, and then we said you can get symmetric encryption with perfect secrecy, okay? But this is costly, okay? So the the other goal that we wanted want to study in this course is message authentication, you know, any source authentication, right? So let's now.

Forget about the first and for the second, okay. And let's actually go work towards the second goal, okay. And then we will show like a similar, okay. We will show that also this goal is that it is possible to do information theoretic without any computational assumption, okay. Except like Shannon, but then we will show that is also like open, okay, not crappy.

So, which kind of gives a complete picture what we want to do in this course, but now we want to do better. Okay, we will be very motivated to actually do it efficiently. Okay, yes. Okay. Because we know that we cannot do better than that. Yes. We kind of set the boundaries of what we can do. Okay, so then we can start doing it. Yes. Okay. So let's talk a little bit about message authentication code. Okay.

Okay, not the implication. Okay, so this also sometimes just just write MAC. Not the implication. Okay, so what is MAC? Okay, so if you think of the MAC as the symmetric primitive that corresponds to the goal of message integrity instead of Message secrecy. So I get, we're gonna have Alice, no, remember? We're gonna have Bob, right? And they would share a key K, okay, with some set of keys, exactly like we did until now, right? And Alice would like to send a message to Bob, yes. So now the difference is gonna be that Alice is not gonna encrypt the message you would say, okay, but it's going to authenticate it.

Okay, so it's a form of encryption. It will she will authenticate. And this of course is just like Java. Okay, so how does she encrypt it? There will be an algorithm, okay, which we call tag. Okay, because tag is a way to kind of put a tag on a message, okay, and say I produced it. Okay, yeah. So the goal of the adversary is to kind of remove the tag.

And from the bottom to accept the element, yes. Okay. So there is a key here, right? And goes into the tag, and this tag outputs tau. It's a tag on a set of t of tags. Okay. So this, in other words, the tag function goes from the key space, message space to the tag. Okay.

Yes. Okay. So now what? Now, now, because we want to actually only talk about message authenticity, okay? And we we don't want to mix this up with message secrecy. Yeah, we want to keep the two things separately. Okay, because otherwise it gets kind of confusing. Then then we don't know what we're doing.

So what we do, we do this that when Alice send to Bob, okay, she's gonna send the tag, okay, but she will also send the message in the clear, so you see M in the clear, okay. So, why is that should be clear? Because we are not trying to protect the secret. So this is a part now that we do not care about the message secrecy. I mean, then of course in practice we would like to achieve both properties. I mean, this is what what you need whenever you establish kind of like secure channel, like in TLS.

Yes. We are going to do this much later. Okay. So for now, just first understand secrecy, then understand authenticity, then hopefully understand how to do both the things at the same time. Yeah. Okay. Okay. So what Bob going to do here? Okay. We get right here. So Bob receives a message M. Okay. Yes.

So now, because this function is deterministic, I mean everything until now is actually deterministic. All the algorithms are deterministic, deterministic. Okay, which means if I fix the key and I fix the message, we will get the same output. So then Bob can just recompute the tag. So Bob here, the Bob guy here, is just going to say okay. So this is M.

Maybe I get polytime proof. Okay. Or maybe just put here. Take m, okay, and target again, right? Target m using this pk, right? And then get some output and ask the question: Is this actually tau? Okay. So Bob receives a pair, okay. Of course, you have to prove that m is the same that Alice sent. Yes, but we will just let's go to that. Okay, so then you will just try, just re-tag m, and then okay, it says okay, what is the tag here that is out? Is it the same tag that I received on the channel? If yes, okay, everything is good. If not, reject. Yes.

Okay, so I just need one algorithm for for doing it, because the tag is deterministic. I just need one algorithm. Okay, so the message authentication code, basically, if you if you know already a little bit of crypto, is just the same of digital signature. You know digital signature? Yeah, digital signature, but symmetric.

Okay, the difference is that often the digital signatures, well, because the digital signatures are asymmetric, right? If you know what they are, okay. If not, forget about the same point. If you know digital signatures, these are good parallel, no? In the digital signatures case, you need to have two algorithms, okay? Because it's asymmetric, then. One, there is a secret key and a public key, so they need to do different things, okay?

But here the key is the same, okay, and they know both the key, so they can do the same thing. Just one, okay. Okay, so of course we will have the correctness, right? I mean, what we want. Oh, the correctness. We don't actually need to define it here, right? Because for the encryption, we define the correctness, right? Because there were two algorithms. So if you encrypt and then decrypt, you get the same message. Here, there is not into the fine. I mean, like if Alice is honest, then Bob is honest, the Bob is correct.

Oh, because target is deterministic. No, probably you're right. No error, okay? Okay. Good. Yes. Okay. So now we want to capture security. Okay, so we want to understand how to define security. Okay. Security. Okay. Um. So what kind of security means here? Okay, so well, it means that remember now the adversary, what we discussed in the first lecture. Okay, so the adversary cannot be in the middle, no. And now the goal of the adversary is not to learn the message because she knows the message already sent in the clear, but the adversary will try to change the message to something different. Okay, and the adversary does nothing.

So the goal of the adversary is to produce a a message and a tag that with full hope to think it comes from Alice, but actually it comes from the adversary. Yeah. Okay. So goal of the adversary here. So you see, again, now to give intuition, I'm speaking about the adversary. Okay. But in the definition, there will be no adversary again. Okay. Because it's just statistical. But again, equivalent, you can think there is an adversary. This is going to be the same thing. Okay.

As we need for perfecting. Okay, so goal, the goal of Eve is produce some ciphertext without knowing K, right? Without Okay, such that tau prime is the tag. Right? If Eve can do this, she will fool she will fool Bob because Bob will take other messages coming from Alice. Right?

Okay, so that's one thing that we want. Okay, one thing that we. So actually, we are going to make the definition slightly stronger. Okay, so how? In the sense that, okay, one thing is to say, okay, the adversary doesn't know the key, he can produce it up. Okay. Alice is going to send to Bob a tag.

A message, yes, and this channel is completely insecure. So, like, this adversary can listen, of course. So, what if the adversary gets to see a message tag computed by Eve? So, these two lines that I wrote there do not say anything about the situation. You just say, if you know nothing, okay, and if you don't know the key, you cannot forge a tag. So, this is called forging.

Of course, it's actual message and right. Okay, but what if you know already? Why do you know it? Because you just monitor the channel, and at some point, Alice is going to send it to Bob. So what if you know it? Okay, I mean of course, if you know it, you can reply. That's it. But can you do something to? Can you kind of modify it? Can you change it? Right? Such that Bob to convince Alice that the message was different.

Yeah. So what about what about what about Eve knows a valid pair, a valid pair M sub okay. Valid means. Mr. Tag of km is equal to tag. Okay, this is valid. Okay, then of course Eve can reply. But this is not an attack because it didn't change anything. Of course, reply attacks are also important in some applications. Then.

You need to deal with replay attacks in some way if you care about those. Okay, but for this, primarily we're discussing replay attacks will not be important. Yes. Okay, so this is kind of left to the application layer. If you care about replay, then make sure that the message is always fresh. So, and this is done in real world protocols. Okay, okay. So Eve knows the valid pair, and now the goal of Eve, so it should be hard, it should still be hard.

Should be hard, hard, too hard. So hard. Eh, tau prime valid. Respect to prime different from it. Make sense? Okay. So we want to, we want to give a precise definition of these terms. So we want to give a precise definition of these terms. Okay. With respect to, with respect to. You just read four. Okay.

So far so good. So I want to give now a precise definition. Okay. So again, the definition that we give will be purely statistical. Okay. So like for perfect secrecy, it's not purely statistical. But once again, okay, once again, you could define alternative definition where there is an adversary computationally unbounded.

Blah blah blah, thank you. Okay, exercise. I will give you the exercise. So let so let talk be an x over I don't know k and t. Okay, so we say. It is epsilon statistically secure. If, if, for every m and m prime in m, okay, and m is different from prime.

And for every and for every tau, tau prime, okay. So fix any message m and m prime, but m must be different from m prime. That's what we said in the intuition above. And fix any ciphertext. So then the probability that The probability that the tau prime is going to be the tag over k of m prime. Okay. This is the probability that the adversary wins, right? That's the probability that you can forge a tag, right? What we said before. Yes. And given that, given that.

Tau is the target of them, okay? Yes. So the probability that tau prime, the white target prime, as conditioning on the fact that tau, the white target, for every every branch tau prime, the probability is almost zero, okay? Yes. So I mean, this is to say, like it doesn't matter, like the adversary, okay, because because the equation holds, okay. It doesn't matter what Alice targets for. It doesn't matter. That's in the condition. It doesn't matter what's in the condition, okay. It doesn't matter which message the adversary wants to forge. Another one, because it holds for any prime.

Okay. Anyway, the probability that whatever the adversary outputs, the adversary will output some coprime, whatever this is doesn't matter. The probability that coprime is valid is epsilon. Yes, that's the intuition. Okay. So what is epsilon? Epsilon is parameter. Okay. And what do you think epsilon should be? Like.

Values of epsilon. I don't know, something like two to the minus eight, two to the minus hundred twenty. Okay, U T, U T, like different exponents. Okay, are we we set to do that? Okay, yes, yes. We get the probability like, should it be the probability of tau prime p equal to tau is less than, you know, like saying it like this is like, yeah, tau prime comes, we get from the function and from the tag function and tau and other things. Yeah, but I, we look at that tau and tau prime are equal. I mean, of course, like this adversary knows tau.

So the adversary can always output the two primes, but it's a valid tag. You can you can try to forge by keeping the tag the same, but this is not going to be our valid tag on the prime. It's a slight variation. So is it just equal to the probability of two primes themselves? I mean, it's just that the probability that the tag is valid.

Whatever it is, yeah, doesn't matter how you compute it. Okay, the probability is going to be valid, conditioning on the fact that you know random pair. What is the definition of being valid? Well, what I said before. Definition of being valid is the fact that that tau prime is the tag of k with the same key k. Right, k is the same. Of course. Oh, I'm sorry. There is one key here.

Yeah. Yeah. Does this probability depend on the way Eve could? There is no Eve, right? No Eve. Eve is not in the definition. So the probability over what? Here. I didn't write the probability space. What the probability over what here? Indeed, a question.

Okay, okay, just okay. It's just a basic thing. Like we we we sample a random key because everything is fixed in this definition. We fix the message m, fix the message m prime, fix the target tau, fix tau prime. The only rule is that m prime is different from m. Now we sample the key and this probability is okay. Intuitively, right? The statistical property says.

No adversary can compute the forgery even if they know the tag. I mean, indeed, this is an exercise. I leave you other exercises. It's a good way to to to think about this. Okay, exercise. Okay, I leave you three three exercises. Okay, so many, okay, three exercises. Exercise one, first of all.

Epsilon security is impossible, or epsilon equivariant. Okay, that's the first thing. I claim this is impossible for epsilon. Okay. Ah, I'll explain. One-time pads is insecure here. It's actually insecure. Okay, so like tag of K M equal tau equal M. Okay, let's say we do it like this.

The one-time pad. Yeah. Assume that I compute the tag as in the one-time pad. Okay. That's insecure. Prove it. Okay. Yes. Yes. Yes. Impossible corruption with zero. One-time pad is insecure. Okay. What? Is there the example? Okay, which is consider a game. Okay, consider a game as before, as before, where now the game looks like this. Okay, there is the adversary, there is a challenger, there is a key. Yes.

And maybe even the adversary can choose m, okay, m in m, so the adversary can choose a message, and then he gets to see the tag of this message, okay, and now. Is adversary outputs m prime, tau prime. Yes. So the adversary chooses a message. So choose a message. Then we have to see the tag. And now they say that the they find the following event, win, which is like m prime different from m, and two, this is valid. That.

Okay, m prime is equal to tau prime. Okay. Okay. Then probability of win, the probability of win in this game for every adversary, that for every adversary, the probability of win is at most epsilon. Okay, that's my definition. Different definition, eh?

We play a game. There is a key. I don't know the key. I choose a message, any message. I get to see the target. Okay. Why the adversary chooses the message? Okay. In practice, Alice sends the message to Bob, right? It looks kind of weird, okay. But in crypto, you always need to think like worst case, okay. So that that that even if the person who chooses, like the message that Alice sends to Bob, is not able to forge another message for another message.

It's always good to to to be pessimistic if you if you are a cryptography. Be pessimistic. The worst is fine. So then the probability win when win is this event. That should be different, and then the tag should be valid again. Identical. Okay, that's the same action of the other definition. Okay, the two definitions are completely identical. Okay, one definition or the other definition.

Is the same thing. Okay, only that this way of thinking only came after the 80s, okay, and the previous way of thinking was a kind of boring, popular in the 50s, I mean. So it's it's a completely different. The intuition again being the fact that it doesn't matter the adversary because there is no adversary by definition, okay? It doesn't matter the fact that the adversary can choose the message because choosing based on what the adversary knows nothing.

Any fact that the definition holds for every message, okay? It doesn't make any. And now you need to forge. But we know that whatever we output, whatever it is, the probability is almost zero, right? It's intuitively the same thing. Just a matter of proving. Yeah. Question for exercise one: Do we assume that the message is plaintext?

It's it's fine. Yeah, yeah, yeah, yeah, yeah. And in the second, we use the same key for every tag, right? Okay. So again, watch out. Yeah, yeah. But I mean, but I mean, the second exercise is about this definition. Okay. So this definition, I mean, I should maybe stress this more prominently. It is also called one-time sometimes because.

Why do I say one time? Okay, because it's kind of sham, no? Perfect secret, perfect secret is one time. Why? Because it only speaks about one message and one time. Yeah, this definition only speaks about the situation where Alice sends one target to Bob, and the adversary cannot forge another target. Okay, if Alice with the same key sends two targets.

The definition seems hardy, okay? Like all bets are off, yeah. Then of course you can ask, can I send the two messages? Can I send the three messages? Can I send two messages? The answer would be yes, you can, but you would have to pay a price, and the price is so high that in practice you're not going to. Okay, I mean in particular I can like spoil you to.

Like what what what happens is that if you want to tag the t messages, the size of the key is gonna grow with the number of messages that you tag. Okay, so if if the the key is like 156 bit, you can tag one message, but then you need 512 for tagging two messages, and you need right and so on, 1024 and so on.

So, which state again? And then Bob cannot just meet in the secret place and share a small key. No, if they plan to send each other 200 messages, they need to share a big key. Unless you know that with one key you can just tag one message. Maybe in some situation you do.

On general matter. Okay. So what's the rule? Um. Sorry. So the exercise two. Yes. The adversary can issue some. Tag results check some key and the message is tagged. But the key not the adversary can now choose. And the the the adversary can only choose can choose the message and our message is tagged. Yes. Like in this case. If you if you like to think like with the adversary, it's okay. It's the same as I said. But I mean instead of the adversary, equivalently you can just choose.

You choose m prime and p prime and show that the equation, the definition here doesn't hold. The same thing. The adversary is not there. It's the same, the way you think about it. But yes, for for for showing that one-time pad is not secure, you are free to choose m prime and p prime. There. And also, right? You need to prove the fact that.

They exist for some m. They exist for some n prime. They exist for some tau. They exist for some prime, because the definition takes for all. So you need to find. Because we want. For the definition, just give an example of some values for which the definition does not hold. Okay, please.

So, I'll define one last property. Okay, I will now show you that it's actually very easy to to get this this table. Okay, so I will now define one property, and then I will next I will show that this property is sufficient to get this definition. Okay, and also it's very easy to get this property, this construction will be very easy.

But we do this next up. Okay, so I would just like kind of move to the foundations of this here. Okay, so so we we get we construct we construct math using some kind of hash function using some kind. Hash function. Although the hash functions are like different from the hash functions that we will see later in this course, because in this one they call SHA, some kind of hash function. In fact, this is basically a hash function. And SHA or MD5, that you most likely know, is a public key and a different kind of hash function.

But this function basically almost auto logically implies this message authentication code. Okay, you have a family, h, which is a family of functions, okay, h, k, from message to some tag, and k is the key, okay. So I'm defining, I look, take a family of functions. This function goes from the message space to the tag space, and every function is also indexed by a key, okay, which means.

There is a different function for every choice of this. Okay. Okay. Why am I using this LaTeX? Because later on, the input of this function is the message, the output is the target, and the key is the key. Like we need. Okay. So then, then this family H is called pairwise independent.

Equal, independent, and equal. For every m, m prime in the message space, and again m different from prime. Okay, then. Then the distribution we have the the distribution here h of k k that we write k m and h of k m prime okay k uniform. Over K, okay. As usual, the keys are uniform. And now look at take any two messages, okay? Take any two messages different, yes. And then consider the hash of the first message and the hash of the second message. Yeah. This is now a distribution, because K is a distribution. Yeah. Okay, this distribution is uniform. It is.

Is uniform over Tau square. Tau square. Tau. Okay. So if I pick a pair, this is a perfectly uniformly random over two Tau. But this also holds for m and m prime arbitrary but different. Yeah, of course they need to be different. Why do they need to be different? Because the hash is very specific. Yeah, yes. If they would be same, then then the hash would be same, right? Okay. So if the messages would be same, then the hash would be same. And if the hash are same, this pair is not uniformly random. It's not uniformly distributed.

But if they are different, okay, then it's uniform, the pair is uniform, okay. I mean because the pair is uniform and because this pair is just the top, right? I mean like moving guys, okay. So like this, and then I mean, so this suggests, this suggests to do.

Tag of k n is equal to h of k n. Okay, sometimes also h of k n is the same notation. Okay, sometimes I put the key as an input, sometimes I put it on below, right? But it's the same. Depends if you want to think about a fixed key or not. Okay, okay. These objects, these no. Okay, why these words? Well, because since for every pair it's uniform, the condition of probability is so long as the sample space is large enough, right? It's uniform, right? The probability of each pair is one over cardinality of space, right? Square.

And now the condition probably is just based theorem and then it follows the construction is secure. Okay, I'm gonna prove this next time. So next time I will prove this this theorem. Also next time I will show you that it's very easy to get unit independent function. Okay, so let me just give you an example here. I will I will do this next time. Example is this H of.

a b of m is equal to a times m plus b mod p, for instance. Okay, so let p be a prime, a large prime. Okay, for instance, lambda p. Okay, so now I'm saying I'm doing kind of modular arithmetic. Okay, so I'm taking I'm taking a large prime. Okay, it needs to be a prime for a good reason, and I'm going to discuss this later, but in the next lecture, okay. So, but take needs to be very large, okay. In fact, the number of bits for this prime is lambda. And then, what I do in order to hash, I just do a times n plus this. And this is the easy to see that this is very much independent, as always, for a secure hash, okay. I'm going to show this next time, okay. So, and you will see, like already in this construction, right, that in order to hash one message.

The key is like double the size of the message, yeah, in this abstraction, because the message is an element now of of Zp, right? It's an element of Zp. The key k, I didn't write a b are in Zp. A b is in Zp squared, which is equal to k. And m is in there, which is equal to m, which is also equal to n. Okay, so next time I will prove that this is true, which keeps us now a perfectly secure or a statistically secure MAC, but with a long key. And then I will argue that.

Again, this limitation is inherent. Okay, so while the definition only speaks about one time, you can make two times, three times, four times. But the key is going to be grow, grow, like larger and larger and larger. Okay, okay. So now I have a guess that this professor is going to hear that I from last time we say something about the offline court test that you can take if you are into cryptography and you want to.

And that will be all for today. Okay.
