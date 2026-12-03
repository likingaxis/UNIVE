# CR LESSON 1 - Transcription

## Parte 1

I'm Daniela Turi. I will be teaching the Italian course and these are a few logistic information about about this course. Okay, so you find my webpage then and yeah, there is a teaching session section and then you will find all the information about this course. Okay.

So a few logistic information. So I will not follow like a single book in this course. I mean there are like like a mix of different references. But there is one book that covers like I would say maybe around 90% of what we will need. Okay. And and then the course I will teach the course like using the notes, okay, using the blackboard. Okay, now the digital blackboard. Okay, so I will I will then publish the notes and add them on the website of the course for your reference, okay.

Hey, I wouldn't pretend to say that this is official teaching material for the course. Okay, so you didn't think of it that way, but you see, they are useful. Uh, for welcome to to you. Okay. Okay. So, so a few more information about the exam. So the exam.

For this course is entirely in written, okay. So the time is written, and it is made of typically like three parts. Three parts. Okay, each part is only different kind of part of the course, okay. And each part for each part. Each part consists of one exercise plus one kind of theory question. Okay, so you will see many example, many example of exercises during the course. Okay, so okay, so this is one of the contents of this kind of course we're One thing is to understand, and again, the theory, the definitions, what what's going on, and another thing is like to actually learn how to do exercises. So there are like two different things. Okay, the fact that you understand the the concept underneath, it doesn't automatically imply that you understand the exact aspect. So I encourage you to actually start doing the exercises for this course very soon.

Like in particular, week by week, not just wait for the last month or so and say, okay, now I will learn how to do encryption. This is an approach that that is used usually. Okay, I encourage you not to follow this approach. Let's see what else. I think, yeah, this is more or less for the logistic part of the course. I mean, of course, this course I will now say a little bit about what the course is about.

So before I start, let me just check a little bit about the ground of the class. So how many people from computer science? Okay. Okay. Subject security. Okay. Yes. Yes. Yes. Okay. And Mark. Okay. Great. Yes. And and you get which is which is yeah she was just squishy ah okay not computer science and computer engineering anybody okay okay sounds good okay.

I mean, it is just like curiosity. Yeah, I mean, of course, you can follow this course coming from all these backgrounds that you find. So in particular, there are no real regulations for this course, okay? Like just a little bit of maturity, okay? That you should have reached, and you are now like.

Like postgraduate, like graduate students, so you should have reached like a certain level of maturity about certain things and are common denominators for computer science, engineering, mathematics. Okay. Good. So let's talk a little bit about. What the course is about. Okay, so so the goal of this course is to kind of give you like a brush up on.

Crypto. Okay, so we'll cover the basics of cryptography. Okay, and we do this with a focus with a focus on so-called provable security. So what's provability? Provability is the modern approach to do cryptography. Okay, so this is the modern, the modern approach to modern approach to crypto. Okay, so what do I say modern? Okay, so I mean.

I'm telling like a little bit of. It's starting that complex, okay? So why, why this course? It starts in the way it is, okay? Because crypto is one of the subjects that changed dramatically in the last 15 years, okay? So the field, the field has changed.

Dramatic, I think. Since 1950, okay. Okay. So in fact, household, okay, like before 1950, okay, kind of like trial and error. Okay, after 1950, science. Okay, it's a big change now. Okay, so this for here. So until 1950, the way people did the cryptography was kind of really trial and error. Okay, like cryptography is very old. Okay, cryptography existed.

Since the ancient Romans, even even before that, okay, okay. So why? Because it responds to a need, no? That people have. When, for instance, they need to communicate secretly, secretly during war. What the reason why photography was born in the first place? I think photography today is much more than that, but.

Until Second World War, really, was only okay. So how did they do crypto before 1950? At the time of the ancient Roman, not very crypto, okay? In this kind of similar. So the idea is like somebody smart comes with an idea and says, I got a new idea to do a good, secure block cipher, secure cipher, secure whatever, okay?

And and then why is this good? Why why should we buy? Why should we use it? Okay, I mean there is basically no answer to that except for the fact that it's a program. Okay, so until it's a program, it's good. When it's broken, it's a problem. Yes, and then we need to change it. Okay, so this is what I mean by trial and error. Okay, like you start with an idea.

And then you use it for some time, and then at some point you realize this idea sucks, and you need to do something else. And then maybe you change something, and you go from that idea, but this again sucks. And historically, okay, and this paradigm kind of goes on and on and on for centuries. Okay, okay, and it really applies if you look historically.

At real world security systems, many, so many were broken. Okay, until in 1950, somebody came and said, okay, we should change the way we do this maybe. Maybe we can do it in a better way. Okay, and the cryptography begins after. So, so science like about like who are the seniority?

So precisely the the same meaning as provable security. Was that we should define, we should have like precise definitions, precise definitions of what of what. Secure, meet. Okay. First of all, we should have like a clean model, okay, like a clean abstraction, as we do it. Everybody doesn't study. We never study. You start with abstracting things to the minimum level that allows you to say something.

Okay, and the first element will be understand what security means. Okay, from a precise point of view, mathematical point of view. Okay, so that until we leave this young memory of what security means, it is impossible that somebody comes and say I am broke in your system. What do you mean you are broke? My system is secure. I have a proof that my system is secure. Okay, so.

Should have a definition and then follow, then also security proof. Okay, good. Now security proof. Let me have maybe under maybe maybe under some assumptions. Okay, so as you will see, not of course the best thing we can hope for is that you have assumed the finisher, then you can strap this team and say this team is safe and we are done. Oh, check. You will see that in some sense you can do this, but just to be clear.

And then the price we pay for actually practical efficiency will be assumptions. You will have to put on the table assumptions. You will have to choose assumptions carefully. And of course, because because once we put on the table assumptions, my assumption will also be my scheme is secure. Then then right, it's it's a proof. Like assuming my scheme is secure, my scheme is secure. That is the truth.

Okay, so you need to be careful, right? When you, when you, when you put assumptions on the table, yes. But if you use it, there is a very nice and robust way to put on the table assumptions which we believe are like so solid. An example of an assumption that we believe is so solid, for instance, p not equal m p.

If you follow the any computer theoretical computer science course or theory of computation, if you follow theory of computation, then you know what is P, what is NP. Right, you know it's one of the most important problems in theoretical computer science. If you don't know, it's not important. We we will say what is important when we actually need it. But this is to say.

They are examples of assumptions or of computational tasks, right? That are believed to be very hard to solve, and that people are studying for many, many, many, many, many. So this is an assumption which is more robust than just you know designing a crypto system and saying my crypto system is.

Okay, okay, we will see later. When we discuss, okay, of course, we need to go into a little bit more details in order to see when I discuss, okay. Okay, so, okay, starting from the 50s, cryptography became a scientific subject, and this has improved. And it was, it is still.

Kind of a revolution that is still happening today. Okay, is not is not finished yet. I think. Okay, in particular for the first maybe, but the first milestone was 90 bits. Okay, and we'll tell you more about this milestone in the first couple of lectures. Okay, and then there was silence for like 30 years. Nothing new at all.

Until some people actually came and started to put on the table a subject, and these people are among these people. There is Sidney Wiesenthal and Shafi Goldwasser, like two famous cryptographers, maybe the most famous cryptographers. They got the Nobel Prize for this. So these are ideas. So the ideas that we teach in this course are some of the ideas. Are ideas that led to the Nobel Prize.

Of the subject, really important and impactful idea. In fact, so impactful that although these ideas, no, at the beginning, of course, they were important only in the academic community. Now these ideas play a role in the world. To the extent that today, today, when we design new cryptographic algorithms.

No, in a way that actually is standard. Okay, not like mean that I invent a new crypto system and then nobody uses it. Okay, you know, like there are certain protocols, certain cryptographic protocols that use TLS, but there's one, maybe the most prominent example is TLS protocol. So everybody knows HTTPS.

Again, you're using again, yes. So inside the HTTPS, they basically they're all taken to the military discourse. And okay, and TLS is one of these protocols that has really tough luck. I mean, because it's used so much now, like 90% of the servers in the world they use TLS.

Imagine that. In fact, most breaking TLS and other. In fact, TLS was broken many many times. In fact, the protocol. In fact, the way that TLS was designed is exactly the opposite of provable security. TLS was not designed with provable security in mind. It was designed when certain certain things were not clear. As we will learn in this course, now these things are very clear.

Big. Okay. And in fact, the last version of the TLS, which is the TLS 1.3, that was standardized a few years ago. Now it's already widespread around the internet. It was designed. People said, okay, we should ask the developers to do something. Maybe we should ask them. And now, in fact, it's proven to be secure. The TLS 1.3 is proven.

In a game model, everybody believes it. It's based on sound and robust assumption. Okay, there are many other examples. So, for instance, you might have heard of post quantum cryptography. You might know that the National Institute of Standards, which is the standard in charge of standardizing cryptographic algorithms, few years ago started the process to standardize new cryptosystems that retain security.

If a quantum computer will ever be built, okay. So among the requirements of this protocol was provable security. Actually, if you propose something that is not provable security, you don't even look at it, okay. So this is to say, this revolution is still happening, but it's now part of the real world. So this is the reason why I believe.

It is very difficult to teach cryptography with a modern perspective, not with the trial and error perspective. Okay. Okay. Any questions so far? You mean? Okay. Great. So more, more in detail. Okay. So more in detail, what the course is about? So, my dear, okay. What do we do? We will aim for secure communication, okay? Secure communication really is the birth and bone of the country, okay? Secure communication.

Okay, how does it look like a secure communication? Okay, secure communication looks like this. Alice. Okay, so now we start to abstract away. Okay, like to to have kind of clean problem that we can try to solve. Okay, so we have Alice and Bob. Okay, this is the typical setting in cryptography. Okay, Alice and Bob are the good guys.

In the in crypto, and Alice and Bob want to communicate securely. Okay, you can think Alice is your smartphone and Bob is the other. You want. Okay, so they want to communicate, and in particular in this course, as I said, we will speak mainly about secure communication. Okay, so secure communication is made of two properties. One property is message privacy, message secrecy.

Confidentiality, which is this. Alice wants to send a message to Bob. Okay, and the message. Okay, however, Alice and Bob they do not have to chat. They just speak over the air, or maybe they write letters to each other. No, it's not means of communication, but it means of communication is complete security.

Okay, so what do I mean by confidentiality? That there is an adversary, Eve. Okay, Eve is that person, and whatever Alice and Bob say, Eve can listen. Okay, so in the case of secure communication, Eve, if Alice sends a message M to Bob, also Eve, also Eve.

This is this message. Okay. Okay. Okay. So this is a problem. Okay. So we would like that Alice and Bob can communicate secret. Because maybe Alice is sending a credit card to the Amazon server and we don't want Eve to read the credit card number. Okay.

To make money, yes, or maybe during war, right? People try to communicate, see, okay. But the enemy is overhearing, okay, right? So, this is the first one, okay. So this is called confidentiality, okay. This is the first, the first thing, okay. The second thing is completely orthogonal, okay, completely independent and different, okay. And it's almost like it. Alice will get this message to Bob, okay. But now, now Eve plays like a different kind of role. Okay, before it was just listening, okay. So now Eve again is more kind of active, okay, in the sense that maybe.

Even gets this method, okay? So this m, right? Then it goes to it is like goes to e, and now we say change this m to m prime. Okay. Okay. So I don't know. m is a trans a transaction to Bob or on the blockchain. She writes I'm paying five bitcoins to Bob. Yes.

And now you don't want that e to change it from 500 points to 5,000 points or something like that. Yes. Or maybe like during war, the message is let's attack tomorrow, and then it becomes let's attack in two years. No. Okay. So okay, this is another problem, right? Like completely another problem. Okay, in fact, this is integrity. Okay, integrity of the message.

In fact, for for integrity, we do not care at all about the secrecy of the message. The message could be could be pub. Yet, we do not want that Eve is able to change the message. Okay, for the first case, we do not care about Eve changing the message. We just care that the message is seen.

Okay, and then you realize you want to do both at the same time. Yes. Okay. So in this course, you will learn about the basic tools that allow you to do this to solve these problems. If you put these tools together, you can easily, for instance, understand what's going on in the electrical.

For this one, you cannot understand much. Okay, so this is really the bare bones of crypto. Okay, the first thing you must learn is this. Then of course today it is much more. Okay, there are many passwords that are and that start also play a role in digital world. But we do not have time to to cover to cover those. Okay, you might have a zero knowledge proof.

Blockchains or other things, other respect things. Yes, to understand those, you firstly need to understand the cryptography. But I am sure there are other courses that, if you are interested into crypto, there are other courses that will allow you to go in much greater detail. And in fact, I have a friend which is professor, which continues, you know, the name.

He will come in the next lecture. I think because I'm here today, he was busy and he will present some of the courses that we teach as optional courses, where he will tell you briefly what the courses are about and how they go beyond the tutorial courses. But it's just optional. Okay. So these courses, yes, yes. So we we will.

About authenticity, yes. Integrity and authenticity, yes. Not only that, yeah. That's a good point. Bob doesn't only want to be sure that the message did not change, but also he also wants to be sure that the message comes from Alice. Yes, yes. Of course, we talk about it. Integrity, authenticity. It's integrity of the message, but also integrity of the source.

Okay, that's two key points. Yeah, we will get into more of it. Okay, so so we try to keep kind of a focus on mostly. So I definitely like, I thought we will follow the modern approach. Okay, so we will have definitions. There will be definitions, precise definitions. There will be concrete assumptions that we will use to build efficient and provably secure cryptosystems.

And three, we will look inside the inner working of crypto. Okay, to a certain level of detail, we will really understand why things are designed in certain ways, why should this and not that, and really think for the for the semester, from the perspective of the crypto. Okay, maybe.

In the future, you are not going to be a cryptographer, but most likely you are going to work in the cybersecurity sector. And I think that everybody that works in cybersecurity must understand crypto. Even though maybe in ten years or five years you are going to use crypto as a black box and you will forget everything that I am teaching you, remember? Still, I think it's important. Let's go through each of these.

Please. Because it's important. They use it so much. Okay. Okay. Sounds good. Great. Okay. At this point, we get started with the first. We will start by attacking the first goal. Okay. So I mean, indeed, there are two main techniques to achieve these two goals. Okay.

Which maybe you have already heard about. If not, doesn't matter for me. The two ways are secret key cryptography and public key cryptography. Secret key cryptography was is the thing that was known before 1950. In fact, until 1980. Until 1980, we only know one way to do both these things, which is secret key cryptography. What does it mean? Secret key cryptography means end-to-end share a secret key.

We will define this more precisely in a second. Starting with the A in there, okay. Now there is also public key storage, which means Alice and Bob do not need to share a key upfront. They can come up with only a key pair. This is kind of maybe the the biggest revolution in centuries of cryptography. So old.

But one of the most important achievement in crypto is only 90s, remarkable. Okay, thousands of years of history in crypto, but the first real revolution happened only 50 years ago. That's why it's field is changing so much in the last in the last years, because it's relatively new, at least.

In the first that I told about. Okay. So we start with of course secret key cryptography because it's much easier, more well understood and then we turn to public key cryptography, which is completely okay. So already have heard these names: public key, secret key, both of those.

If you don't, do not worry. We will, of course, go through it. Okay. Okay. So, I think now, when we need to start, okay, like in order to understand this approach, this mindset, okay, of provable security definitions, what we can do, what we cannot. It is impossible to avoid.

To teach the very first master that was reached in in cryptography, which is 1950. Okay, and and this master is is about so called so called unconditional security. Okay, so that's the first thing. Additional, okay. So what we do? And conditionally, we need for both these two problems, okay. We start attacking the root of this problem from a very strong perspective, okay. In fact, kind of the holy grail, okay. The best of all four. Your dream projector, okay.

What is the best thing we look for? Is that indeed you you come up with a definition as I told you, know okay? In order to make to have a science, okay, you must start with a precise definition. And then the best thing we look for is that you prove that a scheme satisfies a definition unconditional, no conditions, no assumptions, okay? My scheme is secure period. Okay, now break.

No partner entry, yes? That's the best. Yeah. So we start with this. And this statement. So this is the statement. Statement. Two. Close share. Share. Okay. Sorry, the famous share. Might have heard the name already. We did many things. Among the things that we did is the first kind of improvement for secure treatment of crypto. Unfortunately, as we are going to discover in this lecture, in part of the next lecture, the outcome is mostly negative. So it's going to be negative, very kind of depressing.

Ah, you will learn something which is not possible. It will be kind of unethical again, which is kind of the motivation to go on with the course and do something beyond the limitations. There, there, there will be some limitations which will be kind of, okay, valid conditions. Okay. Okay. So.

The first thing that we need to define, formalize, in order to in order to understand a conditional security, is the cryptographic primitive that achieves message confidentiality. Okay, what is the cryptographic primitive that achieves message confidentiality? Is encryption.

Okay, and in particular, we start as I said with Caesar's key. Okay, so this is an idea that was already used in the early, in the ancient Roman times. Okay, so like for instance, Caesar, the famous Caesar, invented the cipher. Okay, among other things, he also invented the cipher. Okay, because he wanted to solve this problem of communicating securely. Okay.

And this Caesar was kind of naive, but it was used for for some time. And it's like very simple to explain. So first of all, I need to both agree on a secret key. Caesar was saying, right? We need somehow to communicate securely. We need to use something that Eve doesn't know. Okay. So let this be some secret. So there is some secret.

And the secret procedure was just take the alphabet and shift it by a fixed amount of positions. Okay, like that. A becomes G, B becomes H, and so on. Okay, that I shift the alphabet, yes. And we agree on the number of positions that the alphabet is shifted. So now, when I need to encrypt the message or the letter, I shift. Some letter I shift, and then in the end I get like something.

Something that looks like garbage. I think if we dish on him, Eve will look at it and say, "Wow, I don't know what's going on." Yeah. So that's the first example of a cipher. A cipher is a process that takes a message and a key and creates something that is unintended to perform Eve. Okay. So the first question we should ask is.

Is this a good cipher? What is it? Is this a good cipher? Why not? What why not? Anyone who knows about the cipher, even if they don't know the key, could break it in a limited number. Yes, obviously. You simply try every possible change. There's 26 possible. Right, right. So what is the number of positions that we can shift the alphabet? Well, there are only 26 letters. Okay, 25 or whatever.

So then you know it's one good. Let's try them all. Yeah, at some point you are going to find the message that makes sense. You know, and we have proven these stuff. Okay, so this is an example. I was like, but it's not simple. Okay, if then somebody comes and says, no, I have a better idea how to do it. Okay, maybe like the entire history of these things. I think that was the beginning. Okay, again, maybe do something different and so on and so forth. All these scientists got proven wrong.

Sooner or later, okay, you might get a enigma, or maybe you watch the action movie, of course. And so, you see, also enigmas grow. So that's why we need to do cryptography differently. Okay, and this is the first the first person that tried to do this is Claude. Okay, so let me draw this picture.

With the particular PMP, okay, Alice, girl, Alice, and we have Bob. Okay, and as I said, now we are kind of making assumption. This is kind of an assumption, and that's something that the. And then both share a key, okay. So there is a key here, which is just an element of some state. Okay. So the capital K, capital K is the set, right, of all possible keys. Little k is one of this key, and they share, okay. Come on. And they both share a key, okay. So there are two things that there would be kind of two attacks, okay.

I said no assumptions, but I mean these assumptions are kind of okay. They are not like assumptions that are hard. The assumption that when they share the key, key is not zero. I mean, if key is zero, they should know that. Then there is not much we can do. The other assumption that the key should be a pretty important one, because I mean, if you always share the key, which is always zero, then And that is meant to deliver the modern key. So they keep masquerading, and masquerading on the way. That's the minimum you can expect. Okay, so but let let's go back to the discussion of the assumption, the secret key, in a second. Okay, so there will be an algorithm here. Okay, so this is our encryption, and this is our decryption algorithm. Okay.

Which are two boxes, okay? Whatever, like icon code, it's my card, whatever you like. Okay, for me it's just an algorithm. I don't care how you implement. Okay, but it should be efficient, possible. And then, as I said, the encryption takes as input the message. The message also we will write like this, and it's in some space.

M of messages, right? The key is in some space of keys. Output is ciphertext. See, which is an element of ciphertext, and then the key goes here, right? And Bob gets the output. Okay. So this is kind of very simple definition of a semantic or secret key encryption.

For instance, Caesar cipher is an example. K is the number of positions that we shift the alphabet. E is the algorithm that takes the message and shifts the alphabet, and applies shift letter by letter. D is the algorithm that takes the cipher and shifts back to the original position. Yes. So this is the generator.

Definition, okay, of an object. Okay, this object is called crypto system, right? And usually crypto system is using a rather quite capital pi. This called capital pi is a is a pair of algorithms, okay, and sometimes you also find an algorithm for generating the key, okay. However, usually.

In symmetric cryptography, the key is uniform random. So I am not going to explicitly say that there is a manifold and the generator is the key. Just assume implicitly, okay? Assumption. This is what I said before. Assumption. K in K is uniform. Okay, so this is what I said, and also unknown. Okay, so the key must be random. Okay. Okay.

Random of some space. Okay. So for instance, if the space of all possible keys is all binary strings of length 256, classical example, then what does it mean to pick a key uniformly at random in the space? Is that what? Bits. Yes. Yes. So what's the probability of each key point? One hundred. One hundred. Right. Okay. So if we have 256 bits, so K bits, 10K bits, 20K.

The probability of each key will be two to the minus k, which is the best you can afford. Like this, you can't beat it. It means, for from the point of view of Eve, every key it works with the same probability because two. Okay. Right. Okay. Now, now of course there are two questions. Okay.

How they help generate a random key, and how they help how they help meet in a secret place and share the key without the eavesdropper. How we implement the assumption. The answer to this is for now we do not care. Later we might discuss ways how to actually do this. But in the world of symmetric crypto.

At least in the real world, when they did secret communication with the other, the key they agree secretly in their in their hotel. Maybe the enemy is not there, or maybe some spy. Okay, so that there are some. The key should be uniform, of course. This is the big problem. How to generate random numbers is very important problem.

You will see in this course that randomness is crucial. So crypto without randomness, you cannot do it. And not only for generating keys, okay, not only for generating keys. If you do not have randomness, you will soon realize that you are open. Randomness will be so important. Not only to generate the keys, okay, but even for actually doing stuff and.

You would think would be it would be very very yes, but he never talked about the lifespan of the secret key. Like, I mean, if we can, if someone can brute force the the key, like to the power of maybe five, I don't know, hundred fifty six. I don't know, maybe like hundred thousand years.

Can break it, but it's it's broken. Then, I mean, we care also about the lifespan of the message. Okay, so it depends a little bit. Okay, now of what we are talking about. I mean, of course, in general, it's like this that keys have a limited lifespan in an application. There are ways to update the keys, but but in a Common, commonly implemented secret key encryption, for instance, it would be okay to think that in the sense that brute forcing the key takes a lifespan, a time span that is so large that is larger than the time that the universe was born, was born, so large, this is like a never. The probability to guess this key.

Like so small, but of course, then right? Possibly not. If the adversary has enough resources, enough time, the adversary can anyway break all the crypto that is implemented. So what he says too, he certainly says, if I have enough time to put on the table, but it takes so big. But if I delay, then we won't be there.

But there are some things that the attack can't interfere with. And you will see. But for Shannon, instead for Shannon, it doesn't matter. Shannon is so strong that even if you run for a very long time on the computer, you are not going to break the encryption. The encryption is so strong. Although, but you will see.

But it's unconditional, okay? So this will not matter. The resources are not going to matter now for this problem, and even the modular computation will not matter. Like you have a supercomputer, a laptop, an abacus, or a quantum computer, doesn't make a difference for Sham. Sham's so simple, doesn't care about quantum power. It's very powerful, okay?

Okay, great. Great. So we have three hours today. I'm gonna probably make a break in fifteen minutes or so. Okay. Okay. So first one one remark. Okay, one one small remark. The small remark is why do we need the key? Because I mean, now I said that there is a key. I define like this. Okay, but I mean in principle, I would say, you know what, there is no key. Okay, I mean of course there needs to be some secret because if Eve knows everything, then Bob know. You understand? Okay, right? And then Bob, there's some other problem here. But maybe we don't need the key. You know what? Alice and Bob meet at the secret place.

And they decide secretly that they are going to use a certain encryption and a certain encryption algorithm. So they, or in other words, the key is the algorithm itself. The secret is the algorithm itself. Because the algorithm is secret, hopefully we can do crypto under this assumption. Okay.

It could be like something reasonable, except that you shouldn't have to do that. Okay, like and this is a painting. Okay, this is one of the kind of you know like rules written in stone. Okay, like you never do crypto like this. And there are like all these connections about this. This is called the Kerckhoff's principle. The Kerckhoff's principle, unshaded military life. But sometimes the slogan for this is like a no security by obscurity. Okay.

Okay, very kind of bold name, slogan. It's a bold slogan. So what does it mean? Not security by speed. That the way that you do encryption, the way that you do decryption, should be completely public. Okay, everybody. We are not hiding the way we encrypt and the way we decrypt. So, this encryption box is implemented in Python and is made of 10,000 lines. Everybody knows these 10,000 lines.

What they don't know is the input. Of course, the input is this machine. Okay, why that? Why? Because, as I said, like can you really think that something stays a secret forever? Like schemes and stuff get broken every day. For for so many reasons. Okay, like you should always remember that crypto is for absolute.

Like the most important part of security. Without the secret is dead. What do you want, right? But then, even if the secret is so strong, right, everybody can break it. So many ways. Right? Because around crypto there are so many things, algorithms, implementations, right, coding, right, things that are beyond the scope of crypto. If you screw up with those.

But then again, right? So can you make sure that something is secure forever? So probably not. I mean, like maybe you know the person goes mad and reveals the key, right? Yeah, I think my wife. Right. So now you should think that, and you will you will see like that in a fun lecture. You will see that building egg and deck, okay, coming up with good definitions and constructions on the egg and deck.

It's a pain, super hard. It could take fifteen years, man. I mean, if you look at the process of standardizing crypto systems, you need ten years. It doesn't take like one year or five months. It's ten years because it's so hard, okay? And you need so many. And even before that, okay, like the ideas that go to the standard, they were around twenty-five years before.

Right, so it takes to really make like a standard which is robust and based on good principle, it takes me 50 years of research. Okay, and if you would make this the secret, it would be like a drama. Maybe somebody goes mad and says, I publish now the way we encrypt and the way we decrypt. So what do you do? Design a new encrypt, design a new decrypt.

Go ahead with it. It could take so long, maybe never possible, right? So that's why we need it because the other stuff, that's the harder stuff. We know how to do it and we proved it works. You know, if a key gets leaked, we just send for another key. What can we do? Yes, wait.

Okay, so and in said that, I think I can give you the definition now of Shannon, and then explain it all very quickly. Okay, so as I said, now Shannon gives a definition of of security for symmetric symmetric encryption that you've already defined. Okay.

So, I mean, first of all, maybe you want like a very low key, but I mean, anchor formally, okay, like kind of kind of more kind of mathematical point of view. In the above, you know, anchor is a map between the key space to the cipher text, and dec is a map from the key space to the cipher text space to the message space. Okay.

So this is kind of the syntax of the of the algorithms, right? I mean, and the first thing you want, possibly, right, is that which is maybe I don't even call it as a definition, but I mean, if you have to design, if you have to design an encryption scheme, before even speaking about something.

To speak about correct, what is correct? Correct is if Alice encrypts the message m, and Bob decrypts this ciphertext using the same key, he gets the message m. Okay, not something else. That's the first thing. So, and I mean now, of course, with this notation that we set up, we can define this very easily. Okay, that for every k in the key space, right, for every message in the message space.

We will have that if we encrypt with the key k the message m and then we decrypt to this ciphertext using that we have got x theta. Okay, take point out and this holds for every possible key and for every possible message. Okay, that's it. Most secure, okay. Okay, but of course this is not enough, right? Because there are three kind of different schemes that are correct for. I'm not secure. For instance, the identity function, like I ask you the message, that's correct. But of course that shouldn't be secure, right? Okay. So now the entire matter is to understand how to define secure. So this is going to be kind of.

Not so simple, and in fact, I mean now of course it's very clear. And but I mean the first time you study it, you soon understand that that it's kind of a bristle tail. It's not so easy to put forward the definition that is very strong and etc. So it takes some attempts to actually get to the right definition, to the definition that is used today.

Which is also the definition that is in the standard, okay? As I said, every standard, but despite this definition, so the first attempt was by Shannon. So as I said, Shannon kind of took a very kind of strong perspective. In fact, you will see now the definition of Shannon. So the definition of Shannon, why is it so strong?

Because in fact the definition doesn't care about that method. Okay, one way in mind that the word that matters doesn't appear in the definition. That's why it doesn't matter. Like the adversary doesn't matter. Yeah, it gives you the apparent from the definition. Yeah, okay. And in fact, the the definition of Shannon is purely statistical. It only has to do with probability. Okay, it's purely probabilistic.

So let me first write the definition. Then I will comment. Okay, so definition. So this is called perfect secrecy. Okay. Okay, and the definition starts like this. Okay, it says let m. Okay, so notice this is a different M than all the other M's that I draw until now. Okay, so we have three M's. One is the little M, which is the actual message that is sent from Bob. Another M was the calibrated M, that the set of all possible messages. This is the third M, the capital M, the different capital M, capital letter, using probability distribution. So M is a probability distribution.

Distribution. Random variable. We call it as reference. Okay. So M is is the probability. Actually, let's say later what this is. And let M be any distribution, distribution, an distribution. On n, okay, the uniform, and k, the uniform, as I said before, the uniform distribution on k, okay.

Capital K is the key from the distribution. Because we said it is a box shared random. Capital M is a strange bit, because the distribution of the message is the very sensitive stuff. Okay, this is basic. I have no clue how to do that. Okay, because you know this distribution is kind of like saying if tomorrow Alice wakes up at 7 a.m.

She sends the message one with probability one half, the message two with probability one third, I don't know, and the message four with probability zero. Okay, what the hell? I mean, what is this? I am not. Okay, this I don't know what Alice is going to do tomorrow or in two days or in five days, right? I am not. The good news is it doesn't matter because in fact we started proving. Let M be any distribution.

Doesn't matter. The definition we know the randomness of M, yeah. If we know it for all distributions, so it will not be important to understand how M looks like, but it's a distribution, okay? Okay. Okay. So then, C notice that T, which is n of k M, is a distribution.

Okay, and this is the trivial thing. So like, because K is distribution, M is distribution. Also C, I can define C. C is simply M of K M. M is a deterministic function. It takes the key and the message and makes correspond the ciphertext. But because now the key is distribution, the message is distribution.

This I just started. Okay, so now we are in place to define perfect secrecy. Okay, okay, so we say that pi, okay, which was n to the n, is perfect secrecy. Perfect secrecy. If for every m, so I told you, no, for every m, m doesn't matter, for every m, and for every little m in m, yes, for any distribution and for any actual message.

That Alice is going to send it to Bob, and also for every possible t, okay. So we we we have all of them, yes. The following odds, and and this is it. Just one equation like that, okay. The probability that m is equal to n. So what is it? The probability that is equal to one. This is the a priori probability that for a fixed m, Alice wakes up tomorrow at 7 a.m. and says m. Okay, it's a value. The probability. Okay, you can think of it that the a priori probability that the adversary knows about m because the distribution m is known. Okay.

For example, the message is written in English, okay? So then certain m are possible, certain certain m are not possible. The adversary knows the probability of them, okay? So the adversary in general might have some a priori probabilities on m before even Alice waking up, okay? That's the left side of the equation. There is no encryption. It's just what I already know about the message a priori.

Okay. Okay. And now the captain sees. Okay. So what Shannon says. Okay. You know what? After then Shannon asked the question. After you see the ciphertext. What did you learn about m? Okay. This is the question. And the answer by Shannon is no. Okay. So the probability.

That the message m is equal is equal to the probability a posteriori given that you have seen the ciphertext. Yes. Okay. So the probability of m equals m condition on c equals c. Okay. So everybody is all familiar with conditional probability. This is like maybe the only prerequisite for this.

Okay, this conversation. I guess you are. So you know what is the condition of the problem. Okay, so yes. So the meaning is that if we if we know the key, we can actually use them. Well, no, this is not right because the key it actually not something.

When when you know only the cipher, you know the key. You may be wrong. No, right. Even if you know the ciphertext, it's completely useless. What did you learn after seeing the ciphertext? Nothing. What you learned before is the same. Okay. Whatever you knew about the message after you is the same that you know after you see the cipher.

Yes, and this also for every message. First, for every distribution which is possible to model, about the message because it's for every. And it holds for every possible cipher that I can see. Yes? There are just samples that the key is important and unknown to that person, but there is no one perfect. So there are only real samples. Of course.

Of course, there is no adversary, but you can always think of the adversary being hidden in the definition. So, like the adversary is trying to learn something more about the message that he didn't know before, and he learns this by looking only at the ciphertext. In the condition, it's not just that. So you can think of what is in the condition as what the adversary knows.

Yes. Any question? Does this come with an algorithm or is this? So what? Does this come with an algorithm or is it just a definition? It's a theorem. Yes, yes, of course. Or now it's just a definition. Because I said the first thing is a definition. Okay. Then is an algorithm that satisfies the definition. Right. To to define.

And this is the general, okay. So what we are going to do now, okay? So this is the definition, okay. So first of all, we should be convinced that this is the good definition, okay. Okay, as you see, it's very, very strong, okay, because it's the best possible thing you can think of, okay. Even statistically, okay, from a statistical point of view, the ciphertext reveals zero information about the message, okay. Shannon captures this using probability study, study.

So it's very strong. It doesn't matter if the adversary runs time, memory space, modular computation, quantum machines, new machines that doesn't exist today but will exist tomorrow. Doesn't make any difference for sure. Doesn't even appear in the definition. This definition is going to hold. Period. Okay.

So the next thing that we are going to do is to show that this definition is possible to postulate. Okay, there is an argument. There is, there is that satisfies this definition. This might come as a surprise, I think, but it's not a surprise. In fact, we're known. And I will show now. I mean, this will take a little bit of probabilities going around, so we should get ready a little bit to.

Kind of professional probability, your probability background, but it will not take so long, and I will give you by doing this an example of an encryption scheme which is efficient, computationally efficient, and that satisfies Shannon limit. This we will do after the break. Okay. Unfortunately, you will see that this by the way.

This scheme is also used in the world. It was used in the Second World War. It's called the one-time pad. If you heard about it, it was used in the Second World War, and it's still used for military communication. Still, but why we don't use it and stop the course today? The course is over. We are done already. Well, because you will see that.

These encryption schemes, remember, comes with the very severe limitation, okay, which makes it completely impractical. Even though in some situations you may still use it, paying the high price, but maybe there the information that you want to protect is so important that you are you are okay paying these high price. It comes with the high price, okay. Not only that, okay, that's the The depressing thing, Shannon proved that no encryption scheme can overcome limitations. Okay, so not only the one-time pad has some limitations, and there really are just a few. There are really, if I think hard, after five days, I come up with a new encryption that is perfectly secret that doesn't have limitations. As I said, impossible. Okay, Shannon said.

Forget what, yeah. So then there were like 30 years of depression. After that season, we got a game and everything changed. Okay, so let's have a 15 minutes break.

## Parte 2

Okay, the counts are really high, right? Okay, so and I will I will give like a simple statement for this. Okay, so our first our first goal will be to show that it's possible to realize the perfect that seeds. Okay, so in order to do that, we will need, as I said, to play a little bit with the definition in such a way that the proof for this very simple idea.

And I will show you becomes very important. Okay, but in order to make it simple, we need to kind of manipulate the original definition of SHA. Okay, so this is the purpose of the next what we're gonna do next. So we're gonna prove a theorem, first theorem, which is the theorem says that the following things are equivalent. The following Okay, so these are different equivalent ways to to define perfectity. Okay, so in fact, if either one is perfective, either two.

Is M, C are independent, and distribution independent. Okay, sometimes this also in another way can write this. That the mutual information between M and C is actually zero. Yes, right. If you study mutual information, okay. If you didn't study mutual information, doesn't matter. M and C are independent means they are independent distribution.

Depending on the key, and then three. It is, this is the most useful. Okay, for every m and m prime in the message, for every couple of messages, okay, and for every ciphertext. Yes, then the forward equations two. The the probability that the the encryption under k of little m is equal to c is exactly the same as the probability that the encryption with the key k of n prime is also equal to c. Okay, so what does it say? In words, it says they can calculate.

And take any pair of messages, then the probability that C is the encryption of M is the same as the probability C is the decryption of M. Or in other words, any ciphertext could hide any plaintext because the probability is the encryption of M or the encryption of M prime. Okay, so this inclusion says.

This cipher text, that we have nothing about the the message, because when you look at this cipher text, every message is possible. Okay, in another way to say, okay, we prove that they are the same. Yeah, they are just different ways to say the same thing. Okay, they are all the same. Okay, so one one question, just to see we are on the same page. In this equation, right, let's write properly.

The probability is taken over what? Over what? Okay. Okay. So, okay. When you write the probability, you should always ask yourself, what is the probability space? Yes. In this equation, you see m is fixed, little m. It means it's fixed. Little t is fixed. K is random. Okay. So the probability is over the choice of k.

Over the choice of the random key, the probability that when we encrypt m, we get c, exactly same that when we encrypt a random m, yes. Okay. Okay. So we will prove this theorem. Okay. Now, this will be every time the probability over c or. For instance, it is not encryption, right? It is not encryption, right? The probability is also over M, for instance. On the left, the probability is over M. On the right, also over M. Okay.

But in this case, and it's fixed, so yeah, great. Okay, so I want to put this here. Okay, it's mostly like the application of basic probability. Okay, so it's probably I don't know, maybe before, maybe it's not like so deep, I would say. But I think it's a good exercise to kind of like understand the definition. Okay, how do you understand the definition? It's a bit too deep.

You display it in different ways. You show that different ways are equivalent. Possibly this leads to better understanding of the definition. Yes, but but maybe before actually doing that, let me show you what is the application of this theorem. As I said, our goal is to start back to the secure encryption. I will show you that given this theorem, it follows.

Three, okay. It would follow so easy. So let's first show before proving it. Not let's first apply it. Okay. Let's first apply it. How do I apply? By an algorithm, as I said, the one-time pad. One-time pad is this encryption scheme which achieves the perfect secrecy and is used in the world. As I said, it was used in the in the world, in the Second World War, used to protect military communication. So again, again, it's my interest. Okay.

So let's say that k is equal to m and t. Okay, they are all like strings of length of length n. Okay. Okay. So everything is binary now, and so then angle of km. It is simply k xor m, and then of k c is k xor c. Okay, k xor c is also k xor k xor m, which is equal. Okay, so it's correct.

Yes. Okay. So I take the key and I encrypt the message. The key I take, decide the next, and I encrypt. That's my key. Okay. So far so good. Okay. These pictures are physical. The proof now is basic. Okay. We're all ready of the voting. Then the one and the one, and is perfect. Okay, so let's prove. So and we need to so to prove it, it will be particularly convenient to use the definition of a primitive.

Is the definition, yeah? So we will follow this definition. The other said all the idea of the mathematics. Okay? So, so for any m, right? And for any c, right? What is the probability that m of k m? Is equal to c. Thank you. It is this. What is the first? There are the left side of the equation, right? The probability. Okay. The end. Okay, and you want to see. Yes, that's the left left side. Yes. So let's come. But now you know what this is now. What this is the probability that k xor m is equal to c.

Yes, which is also the probability that k is equal to c xor m, right? Right, and what is the probability? What is the probability? To the one itself. Yes, exactly. Why is that? Because k is. What? K is. What? Uniformly. Yes. K is uniformly random, right? C is constant, m is constant, c so m is constant. What's the probability that k is constant? To the one itself.

Yes. So far so good. Okay. Now, what is it? What is the probability that m of k and prime is equal to c? Fix now fix m prime in m. Okay. Also, what is the probability that m of k and prime is equal to c? What do you think? Same, same, you see? Because I I did not do the same matter. There will be the same, the probability that k is equal to six or a prime, whatever. It's a constant. What's the probability that k is a constant? Two to the minus n. Oh, so they are equal. So it's perfectly okay. There you go.

Di mana tiada? Mengapa? Adakah itu? Ia cukup? Sederhana? Okay. Okay. Okay. So kita left to do the experiment. Before we do the experiment. Okay. Your question. Okay. Ah, I was saying that. There are communications, okay. So let's see what the limitations are, okay. This will be so fast now that we know that you can do what I'm doing. The limitations will be super fast, okay. The limitation. Yeah, the limitation. What? Okay. Let. Okay.

Same as length of embed. Okay. So if you look at one embed, okay, the length okay is the same as the length of. Okay. Right. Well, this kind of starts. No, I mean if Alice wants to send to Bob one embed or another. We need to store it, and only on one terabyte key. Okay, not so much. Okay, not very much, right? That's one thing for sure. To keep the key, okay, only.

Okay, not only the key is as long as the message, but I claim, okay, the key should only be used once. Okay, so why? Let me. This of course sucks even more. Okay, not only we need to share one parameter key. Also, can use it just one, then just throw the word. So why this? Well, first of all, one reason, okay, the first reason is the fact that look at the shell in the future, the shell in the future. How many types of fish are around? What?

The equation, the equation is one side. Okay. This equation doesn't say anything about the situation where you use the same key for encrypting two sides. Fair enough. But it doesn't say right. Shannon doesn't care. Right. I mean, if you ask Shannon, then you use your definition to encrypt two sides. You can say do whatever, but I don't know. My definition doesn't speak about this.

Situation. Okay, all that are not. You do whatever you want, but who knows if it's working? Okay, the definition doesn't work. Actually, even worse. Not only that, if you will do that, for one method, it's actually broken. Okay, so look at one method now, okay? For one method now.

You think about c1, which is k plus n1, and you think about c2, which is k about x2. Yes, with same k, same k, right? But it's same k or two k. But then z1, sorry, c2 is equal to m1. So I'm two, right? Because if I XOR this ciphertext with key, I'm done. So now, given two ciphertexts, I can compute the XOR of the messages, right? I can compute. Mega priority, I don't know what is XOR. Right? Before seeing this ciphertext, I didn't know.

Now, so I learned something that I didn't know before, so that's not bad. See, can because I learned something that I didn't know. Yes, I have. So, I have to ask. To, yeah, one in the other page. Yes. Why two? Why two? There is two. Yeah. Because the space is binary. I said that the space is zero one power l. So it is all bit strings of length l. Ah, okay. Okay. Okay. And the other in the right page.

In the page, yeah. Why is z x r c equals to m x r m? Oh, yeah, because if you x r c one and c two, by definition, c one is k plus n one, and c two is k plus n two. And if you xor, k plus k is zero. K xor k is zero. Which means kings of kings. If you do exam, so everybody was excited. Sorry, sorry. Zero blood. Yeah. What was funny, dear? Ah. So, ah. Yes. Through these.

Yeah. Yes. So. So if you have k or k, it will be it will be l. Whatever k. Right? Because if you. You xor it bit by bit, so you xor the first bit of K with the first bit of K. Whatever it is, zero xor zero, zero xor one is zero, so you always get zero. So if I xor two strings, I will get the same thing. So why we talk about CCM and well?

Eh, here, six or six, six or. Yes. Yes. I can solve. I'm getting birthday now. Okay, I'm getting birthday. Yes. I see. I solve it. If I discover, I get the sort of thing. Okay. He looks very bad. Anybody else in the question? Are we good? Okay. He looks very bad. Okay. So, nevertheless, as I said, one cipher is useful. Was useful in the Second World War.

So in fact, if you look at even the Wikipedia page, you would see some story about using a robot like that. The way they were using it in the 17th world was they have a tiny booklet. This booklet contains all the keys. Like you use one key and then cancel it. The next key cancel it. So one key, one time. Very expensive. Yes. I have a question. In a practical.

How can a packet know that we use the same key for two messages? Oh, that's a bad choice. And usually we want to do that. Okay, so remember, no security by mistake. Like the adversary knows that then Bob is going to use the same key for because that's the only practical way to do it. He's not going to change the the key every time. And assuming again, no security by mistake.

So, the adversary knows what is involved with it. The only thing he doesn't know is the key. Okay, and I'm postulating can they use the same key? Better not. Yes. How can I don't understand how can now we didn't agree that one side of this is a perfect physical? Okay. Yeah, I don't know why. Okay, because look, it wasn't here, and we say.

Perfect secrecy is equivalent to the following: they broke down to this third equation, number three. Yeah, you get this number three. You got it. Okay, so that's what I use to prove the theorem. There you go. Okay. So to prove that what I'm saying is perfect secrecy, I prove that it satisfies property three. Okay. Okay. So what I need to do? I need to compute the probability that n of k m c, where n is fixed at m and n is fixed at c. Okay. Yeah, but this probability is just the probability that k equals.

By definition, because n of k m is k plus n, n is constant, k is constant, so the probability k is constant. A k uniform. The probability k uniform is always the same. It is a limitation, the one that keeps us from like having the k small little less.

Smaller than the message. Can we have a key that is like half the length of the message and we apply the same key to the different part of the message? No. I mean, I will not be participating because it's like you apply the same key but shorter to encrypt the message. It's the same. It will be the same. If I did not and use the same key, it will be the same as using a shorter key and encrypting the message.

Then I can learn the XOR of the first part and the seventh part. So that's the second limitation. The second limitation, yeah, the second limitation, yes. So both limitations apply to one experiment. Yeah, yeah. So was one person? I don't know. It's not clear. No, M one solution. What information can we retrieve from that? Because I I tried that. Doesn't seem to have a correlation with the two messages. It depends, right? I mean, like.

I mean, remember that no, we in this definition, right? We are not we we are saying that by looking at the ciphertext, right? By looking at the ciphertext, we shouldn't learn anything new about the message. Yeah. And now there are two messages. Okay. So it could be that by looking, you don't know what is the XOR between messages. Maybe the messages are uniform.

Okay, the message is before. You don't know what they saw. But after you see the ciphertext, you learn what they saw. You learn one. So you learn something new. What do you do with this? I don't know. I mean, you're saying like Nicky would say, who cares? Like it is an attack. So, so this is kind of like an important lesson, like.

Like in cryptography, you should always think about the worst thing that can happen. I don't know. Like something maybe seems there is a weakness, but maybe cannot be exploited. That looks very dangerous. Okay, it should be known. Yeah. The length of the one-time pad should be the same as the length of the.

Yes. Sorry, I cannot really hear. Ah, that's a great question. Yes. In general, in general, is for now only. When we define symmetric encryption, like we said, there is a message space, there is a ciphertext space. So the adversary knows the message space, which means the adversary knows the length of the message.

Okay, we are not trying to hide the length of the message. And for now, the length of the message is also fixed. Okay, so of course, this is a very important question. Like, if I have a very long message, how am I going to encrypt it? We are going to see this later. Okay, but I mean in general, it's not the purpose of encryption to hide the length of the message. So it's okay. Another thing. So if the n one has.

The out length of M2. The out part of M2 is your text, and one cannot have after length of M2 because again the key is the same, which means that they are of the same length because we do the cipher. They are of the same length. I'm not trying to make the key shorter. I'm just saying if I encrypt twice with the same message, I get by XOR and decipher that I get the XOR of the data.

It could be better. I don't know what you do. Sorry, but it could be better. Even worse. Okay, let me tell you. Even worse. Okay, as you will see later that in real life there are the so-called chosen plaintext attacks. Okay, that chosen plaintext attacks are like the kind of the attack. Okay, if you design an encryption scheme, you should withstand chosen plaintext attacks. What does mean?

That the adversary might know that for encryption of m one is c one. Okay, so the adversary might know some pairs, encryption, message encryption. Yeah, yes. So in this case, if I know m one and now I know c one two, see, that's even more. Now I know c one two in the case. Yeah. Okay. So, again, chosen plaintext attacks are not part of Shannon definition.

Share the definition speaks about one encryption, okay, and it does so by chance, okay, it's not by coincidence, it's by choice, okay, and then again, if you want to two encryption, bad luck, okay, you you might lose perfect secrecy, okay, not only that, as I said, as I said, and I will prove using later.

Okay, as I said, these limitations are not about the one-time pad. Okay, unfortunately, okay, and that's the depressing news. Okay, Shannon as a negative thing. Okay, the main thing that Shannon shows is unfortunately every possible encryption, no matter how hard you are trying about it, yes, every possible.

Easy is perfect security. Okay, it will have elimination one, elimination two. It's solved. Okay, game over. Doesn't matter how much hard we are doing. We are lost. No way out. Okay, to do something better, and of course we will do something better. Okay, but to do something better, we need to change.

The way we go, it was a little bit this way, no. So how do we change it? Well, we change it fundamentally. Okay, and this is what one of the things that Shafi Goldwasser and Silvio Micali proposed and then was applied to the entire literature was one of the ideas that led to the notion of PRNG. What is the idea?

I mean, of course, there are many ideas. There were many ideas. But the initial idea was, send the definitions to the adversary. Why to the adversary? What does the adversary need the definition? No. So the adversary like can run for the entire time of the universe. In that matter, the model of computation. Come on, in real life, adversary. No, actually, human beings.

Running a machine like ours, or maybe stronger than ours, but still not as much. Okay, so in fact, the main idea of seeing your unsharpened water, well, let's pretend that the adversary is a Turing machine. Turing machine is this model of computation.

The standard model of computation, the model of computation that captures all possible computations in the world. Doesn't matter, GPU, like FPGA hardware, software, supercomputer. So long as it's classical, there is the Church-Turing thesis that says you cannot do it on a Turing machine. So simple and sharp, isn't it?

In the definition, they should be written. The scheme is secure as long as that verifier is a Turing machine, not only a Turing machine, an efficient one. Okay. Okay. Then come. Listen. I'm starting to lose my voice after six hours. I am teaching for six hours today. Okay. Okay. So I would say, let's prove the theorem now and then maybe we can stop the course. Okay. So then.

Okay, okay, um, so well, first proof that one implies two, okay? First proof one implies two, then prove two implies three, then prove three implies one, then the other. Okay, you need to prove one implies two. As I said, this will be mostly kind of a refreshment of basic things of probability, nothing that too.

To this, but see, I think it's a good exercise. So let's compute the probability of m equal m. Okay, then we know that this is the probability of m equal m. One zero, that's perfect zero. Okay, this is property one, perfect zero. It is a condition, exactly. Okay, but but what is this conditional probability? You can define it by the Bayes rule as a function of the joint distribution. So this is the probability m m n c c divided by the marginal probability of c c, right? Yes. Okay. So what do we guess?

We get that. What do we get that the probability that M is M C is the same as the probability M is M times the probability of C equals. Yes. Because, okay, I just take this and bring it on the left. Yeah. Okay, but that's the definition of independence. Independence means that the joint distribution is the thing of the product of the two marginal distributions. Yeah. The definition of independence. The mutual information is what we leave, or if you like.

So one plus six by simple, okay? So that was easy enough. Are we good? Any questions? So two times three was seven simple. Two times three, okay? Two times three. Okay, so let us take. So what we need to show? We need to show that if M and T are independent, then this equation three that we used in the one-time pad proof also holds. Okay, so let us compute this probability of event K M equal zero. Okay.

Right, we need to show that this probability is the same when we when we switch from M to K. Yeah, that was equation 10, definition. Okay, but what is the probability? What is this probability? And now we will write this probability as M of K comma capital M.

Equal to c, okay. I switch from little m to capital m, and then I condition on m equal little m. That's it, right? I I just I just brought it in terms of conditional probabilities, okay. Yeah, okay. So I put capital m on the left, but I condition now on capital m p.

So the two things are the same. And now, but now what is this? Okay, well, the probability, I mean, by definition, end of km, end of capital K, capital C, capital C. So the definition. So this is the probability that C is equal to C, km, m is equal to m.

Yes, by definition. Okay, and now we are going to use property two. Okay, we are showing two implies property three. So let's use property two. Property two says M C is independent. So the condition of property three, it says at the mark, it's like this equal to the probability that Z is equal to C.

You see that little A is a fairer. We see what the probability that A of any little A we see what we need to see. We just the probability of the the C and the D. Little A is a fair. Okay, if I do the same computation, in the time I have the same by by the same by the same steps.

Okay, the probability that n of k and prime is equal to c is also the probability that c is equal to zero. Would be the same computation, right? Because they are independent. So if I write them prime up there, it doesn't change. The condition is exactly the same. Yeah, also they are equal.

Which is probability, yes? Okay, so they are equal. So two probabilities are equal, which is what we wanted to show. They are both equal to the probability of C being received, when M is a random variable. Okay, questions. Okay, good. Yeah, but the distribution of c and therefore dependent to the k distribution. Not really. K independent or anything, right? It is too important. Yeah. So k independent by the way, almost. Yeah. L is also a priori doesn't depend on k, doesn't depend on m. C is a deterministic function of k.

So the only thing that depends here is c. c depends on k and m. Yeah, but but the little m disappears now. Yeah, in this thing there is no little m. That's why, see, they are the same regardless of what little m is, little m, little m prime, little m double prime, they have the same probability. Which is a strong probability.

Yeah. Okay. Right. So this is to say, it doesn't matter which method you are encrypting. The distribution of the ciphertexts are the important thing. That's pretty clear. Yeah. Okay. So that's good. Okay. So now it comes the last one. The last one is a little bit more involved. Okay. But not so much. Three implies one.

It takes like a little bit more time, but again, not very deep. But so let's do it slowly, okay? So I will now we show that property three holds, which is this this of the m and n, then first and second zero. Yes. Okay. So, um. Okay. So, we will we will first show. We will be writing. We will first show that the probability that uh uh c is equal to.

C condition on m is equal to m, okay, is equal to the probability of C equal to C, okay, that's the equaling ratio. This is not exactly perfectness, okay, okay, it's kind of swapped. Somebody asked this person, okay, so this is kind of swapped version of perfectness.

Because it's easy. The probability that somebody can see even the message itself is the probability that somebody can see that particular thing. Okay. Yeah. Okay. This is black proof. Okay. It's very easy to see. I will show it later. Okay. First, I will show this equation, and then I will use this equation to derive our proof. Because this is just basic. Basic. Yeah. I will look at the strategy of the proof. Okay.

So let's compute the probability. The hard part, the harder part, is to compute the probability of C equals to C. So I computed. I computed by summing over all possible n primes the probability that C is C and n is n prime. Okay. So this is like a non-hard in probability theory.

If you have a joint distribution, you can get you can get the marginal by summing over the values in the marginal distribution, right? Okay. And you continue to study the integral of the summation of this distribution. Okay. So you can find the marginal of the summation of the joint distribution. Okay. Because, in fact, in probability theory, I hope you have done this in a modular course.

Then let's apply this. So, sum over m prime of probability of c is equal to c conditional m equal m prime times the probability of m equal m prime. Right? I I applied Bayes. This is the rule, okay? Okay, so what's the rule? So now I'm going towards the direction of using this property three that I'm showing. Okay, so I'm trying to manipulate this thing such that I can use this property. Okay, so let's do it. If you remember in this property three, right, there is well, first of all here there is x.

C is angle K yang panjang, kan? Right? Kambing si, kambing si. By condition and okay done. This is it. But now again I can use this. So using this and okay capital m condition capital m equal to m prime. So if I can remove the condition, I remove the condition and I replace capital m with m prime because my condition is not capital m being m prime.

So, another way to write it is probability of k and prime equals zero. That's the probability, right? Equals and prime. Yeah. Okay. So now I'm in a position to finally apply property three because you see I wrote exactly. The left hand side of property two. What does it say? That I can switch and prime with any m. Yes, I can switch. It's the same, right? So I switch now. We are done.

Right, 4 a.m. Okay, 4 a.m. I can do this which. Yes. So what the next thing I want to do? Well, see. Now, it's probability of km equals zero depends on the time. No, no, the sum is over. I can switch m over and prime and prime over m. I don't touch the sum. The sum is over and prime, right? So, and summing over and prime the above expression, but by property three, the above expression is equal to the below expression.

So I feel some of them wrong, but I'm coming the same data, because probability says that the two things are the same, the two probabilities are the same. That's exactly probability. So now, because this probability is independent of each other, we can go outside, right? Like it's like this is going to be probability of n.

Km times the sum, K equals to c. K equals Km equal to c. That yes, exactly. Times the sum over an prime of the product. That m equal. What is it? One. That's one. Great. So I'm done now. I got probability of n. I can write it like this. K n equality condition on n equal, which is also probability of c equality condition on n equal. Other problems, okay? Yes. So again, I apply the same trick. Okay, I, I, there is little n inside the encryption. I make it become capital, and then a condition of capital n equal.

I did I did this before on the other way. Now I'm doing again. Why Why do it? Because if I do it, then I get C. And which is what I wanted to do. Okay, I said I wanted to prove something. That C is equal to C condition on any problem. It's the same as the probability of C was. Okay, the thing I promised I will prove and I.

Are we good? Yes. Why is one? Ah, well, because the the probability distribution by definition should be such that if I sample the values in the probability distribution, it's one. The one is not a probability distribution. Ah, that's not a probability.

So it's one because n is the probability. Oh, okay. It don't for every problem. Yes. I am question about first first time. First time. About here. And now then that probability of C C equals to the sum. That is the first inequality. Okay. And they probably are equal to C, but the sum over all the can we say that only because they are independent distributions, or? They don't depend. Even they are, even they are. I don't know. Holds only for the case.

Satisfaction won't end. What? Yeah. How can we translate to all the different regions? Yeah. So, what is? Are you ready? What? So you know. Okay. So the reality, I will say the reality is this. Here, are you ready to hear this? Proof of the reality. Because I told you, there is a scheme. Then it's perfectly possible. One day I was able to make such a statement, is because there is a theorem.

Now I mean you can choose, you can believe it here blindly, right? And that's what you probably will do for the rest of your life. But in this course, you will actually look inside the proof at least once in your life. And I think this is very important. Yeah. Is this what we're going to have to do in the exam? Oh. Like are we are we going to have to memorize all these proofs?

I mean, so I mean, this is of course part of whatever what the teaching is worth. But I mean, very, I think it never happened. Probably part of the exam. But I mean, this course will be all about definitions and proofs. Okay, not just this proof is just more kind of provability based, and the proofs that we will see later are less.

Of this style, okay. So usually I tend to like to put on the theoretical questions things that are more practical than it. Okay, but this will be proof, just different proof, different proof. Okay. So, but the proof will be very different, okay. So after that, okay, it will not be like. I mean, to me, this proof is not very deep, okay. So this will not.

Being part of a theoretical question, for example, because I think that this book doesn't teach much in most things. Yeah, but it's a good exercise because we are doing it as an exercise to refresh our knowledge of probability. Then, there will be tons of other books, but these other books that we will see later, they will be very different. Okay, we will not be about probability. It will be like a very different mindset. I would think about books. What what what does a book show?

You will be limited. In later, you will be you get to know it very well. It will not be like a standard mathematical proof like this. Okay, so. Okay, so I proved this. Okay, I proved. So, so, right? The probability that C C is equal to the probability that C C condition on M is M. Okay, that was what was I proved? Yeah.

Okay, that's what we just proved. Yeah. So now we need to prove part 15. Okay. So but then we just apply Bayes, as I said. Okay. The probability of what's the probability that M is equal to M conditional C is equal to C. Okay. So this is the probability that C is equal to C.

Times the probability of so that's actually that okay okay so the joint probability the joint probability m equal m m c equal c yeah I can write in two ways one is. By conditioning on C and the other one is by conditioning on M. So that the same, the probability that C is equal to C condition on M is equal to M times probability of M. Yeah. What does it mean? That now, as a consequence, the probability of M is equal to M.

Which is this idea here? And this again brings us the probability of n equal m condition on t equal t right divided divided by this probability divided by the probability. That t equal to t condition on m equal to n, okay? Yeah. So I just I just started from probably m equal to n, right? And then the factor there from the video t equal t condition m equal n I brought on the other side of the equation, right?

Yeah, I divided the first part by that part. Yeah. So what? Yeah, yeah, yeah. So of course, so of course, yes. So the first term is the one up there because yeah, times the product of c1, yeah, and then I divided by that part. Yeah. So and now what is this? Right, but this is the same as the probability of C equal C. That was what we proved before. Yeah, that's exactly what we proved. So this and this is the way. What we get? Probability of A equal M is probability of A equal C even C equals C. That's perfect.

Okay. Okay. So again, not very practical, I think. Still a good exercise to refresh the public theory and to play a little bit with the definition of empathy. So now we have many ways. To we have many ways to to describe perfect secrecy. We have seen that this is useful because one of them implies very simply that one-time pad is perfect secrecy. Okay. We have also said that the one-time pad has two limitations, right?

The length of the key is the same as the length of the message, and the key can be used only once. Okay, okay. So next time, I'm going to show that these limitations are inherent. Okay, as I said, for every that's one thing most important, the theorem by Shannon, the fact that no matter what encryption scheme you wanna invent.

Whatever it is, it will have to be. Are we proving the counter?
