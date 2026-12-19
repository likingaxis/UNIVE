We should offer something like that. I don't know what it is. I'm so sorry for that. I will try to talk loud. And that's it. Okay. So as you know, today we will do the the second test. The test related to this part. But the day is organized as follows. First of all, we will conclude the theoretical part, specifically the chapter about the inter-domain routing.

And we will also start looking at some security aspects of Border Gateway Protocol. And after the break, we will do the test. Okay. Consider that the same rules as for the first two tests apply. Meaning the time has been set the same. It will release maximum one bonus point.

There are ten questions with multiple choice, multiple choices. Only one right answer, of course, not penalty, of course, because it's just a bonus test, so it doesn't make sense to penalize mistakes. And that's it, okay. And of course, you will have to use your own device, either laptop, tablet, or smartphone. For today, is fine. So save your battery or charge it. Sorry, I cannot save mine.

As a different stuff. Okay, as always, let's start this lecture with a quick recap of the topics that we have seen in the previous lecture. I mean, last Friday, because on Monday instead we had the NANEX seminar that has introduced the the topic of Internet Exchange Point. I hope that you enjoyed that seminar. Going to publish the recording that we had very soon, also for students that unfortunately couldn't join in presence.

By the way, we are talking about inter-domain routing that we have seen is essentially the problem of finding a sequence of autonomous systems to go from a specific source prefix up to a destination prefix. So this problem is solved through a vector vectoring based protocol, which means that no one has a global view of the network graph.

And is basically based on the sending of BGP advertisement between speakers, BGP speakers. I remind you that BGP speakers are two routers belonging to different autonomous systems. So imagine that this is a first autonomous system, and this is a second autonomous system.

And the idea is that this router R one it belongs to autonomous system one, while this router here, which is R two, it belongs instead of autonomous system two. These two nodes will start BGP session, meaning that they will establish TCP connection on top of which they will start sending BGP messages.

Among the different messages that we have introduced, there is one that is called update that is used by autonomous system to either advertise or withdraw a specific route. I remind you that a BGP update is composed of two main ingredients. One is a prefix. Imagine that this autonomous system wants to let everybody else know that this prefix P exists and it can be reached.

By sending messages to autonomous system one, what it does is to advertise it through an update. So it will specify that the prefix p is reachable, and then it will specify a set of attributes. Some attributes are optional, like the local preference that we have introduced in the previous lecture. Some other instead, they are mandatory. Okay.

Like the AS part, and specifically, since this prefix belongs to autonomous system one, we will say that AS one is the origin AS. So the AS part will look like this. Autonomous system one is the owner. So this message is sent hop by hop toward the other autonomous system, and at the end, after a transition period, at the end, everybody should know how to reach the the prefix.

But we also mentioned that in inter-domain routing, it's particularly important to give two autonomous systems the possibility to enforce routing policies, because we know that the different relationships that arise between neighboring autonomous systems can be of two different types. On one hand, we have customer-provider relationships.

In which a transit provider, or also known as upstream provider, sells transit services to a customer network. The common use case is an access provider that buys transit services through a, let's say, more Extended the network infrastructure, extended the in the sense of geographical extension. Okay, but there are also other type of relationships that instead are peering, we call them peering, and in general, as during the NANEX seminar has been told, we can think as the internet as organized into a hierarchy, where different internet service provider belong to different hierarchy, and when two entities of the same hierarchical level connects together, this is called peering relationship. It's still a commercial agreement. Most of the time, it doesn't require the payment of of a fee.

And it is intended for exchanging only local traffic, meaning that if the relationship we are looking at in this example is a peering relationship, only packets exchanged by prefixes belonging to a S one or a S two should be seen or. Let's say flying over this connection. Okay, so this is a peering relationship. How can we enforce these these policies into BGP path selection? We have introduced different mechanisms. The first one is the policy that is generally adopted to select the best route. It can be based on different BGP attributes such as the local preference, the AS_PATH length, and there are others.

But these are the two most relevant ones. Or eventually, we can also decide to use filtering. I remind you that filters are used to say delimit the propagation of advertisement. Because, for instance, if we are looking at a peering connection, in this example.

We shouldn't forward toward toward our peer an advertisement for a prefix P1 that is not local. Maybe it's a faraway prefix. So at this point, if we are looking at a peering relationship, this advertisement shouldn't be sent over that peering connection. How we can do that by applying filtering, and we have introduced import rules and export rules.

Just to give you a reminder of what we are talking about, remember this example, in which this gray square represents the routing information base of of a specific autonomous system, and what it does is to send to to forward toward peering neighbors only routes that are learned from customers because this one is intended as local traffic, as well as routes that.

Allows to reach prefixes that are local to the autonomous system represented here in gray. But for example, we don't see into this. Let's say we don't propagate to a peer routes that are learned from the provider. This would be a mistake because otherwise, we would enable a peer connection to transport also.

Traffic that is not local but is destined to far faraway prefixes. Finally, we have discussed how to propagate routing information into an autonomous system. Meaning that BGP, as we have seen, is intended to propagate reachability information between neighboring autonomous systems. But what about internal routers, meaning routers of a single autonomous system? As an example, autonomous system one internally.

Could have a topology like this, and in our example, this one could be the router one, the border router. This router, for sure, it receives BGP updates from the neighboring autonomous system. So that router, it will have in its own routing table and also in the forwarding table an entry to reach a prefix that is advertised by the BGP update considered in the example.

But the point is that what about the internal nodes? Because also those nodes they need to install a forwarding rule into the filter. Because otherwise they shouldn't, they wouldn't know how to reach the remote prefix. And we have seen that BGP also implement a redistribution technique to to redistribute prefixes that are learned from external.

BGP sessions toward the internal routers, and we have called these BGP sessions established between routers belonging to the same autonomous system IBGP internal BGP. So this is the the way all the routers of an autonomous system can become aware of a path to reach a a remote prefix, a prefix that is not local.

Then we discussed the the full mesh problem and we had to use the root reflector, which has been also mentioned during the AMEX seminar. But in that case, to solve another full mesh problem on the eBGP sessions, in that case we talk about root servers, but this is a different story. We also discussed the possibility to use MPLS, meaning that at this point, when packets travel into the autonomous system, the IP addresses are hidden by the MPLS labels. At this point, the only need we need to have is a full mesh. Sorry, not really a full mesh, but A set of label switched path to go from an ingress node to an egress node, as we did in the case of a virtual private network. Okay, this more or less summarizes what we did. Ah, grazie. And poi un'altra coperta. Qui adesso ho aperto il telecomando, lì mi sono trovato. Sto andando adesso.

Okay, so at this point we can continue from where we left in the previous lecture. Specifically, we were facing the problem of traffic engineering. I remind you that traffic engineering is a technique that allows an operator to distribute the traffic according to a certain objective.

The objective that we have considered in the previous lecture was to establish a primary connection and a backup connection toward toward a customer. But in general, the objective could be different, like different, like load balancing the traffic on incoming in connections, or to perform some other optimization in my signal latency.

Maximizing the throughput, so okay. What does it mean to do traffic engineering in the context of inter-domain routing? Well, it means basically to define different routing policies for incoming traffic. So traffic that I'm receiving from external providers, even other networks.

And the traffic I am sending out of my administrative domain, which instead is the outbound traffic, okay? To control, to control the way we receive traffic from external networks, we have to play with outbound routes. It's a matter of how do we advertise our prefixes toward the customers, toward other members, not customers.

But toward other networks. So you see that in general, if we want to control traffic going in a specific direction, coming from a specific direction, we should play with the way BGP updates are sent in the opposite direction. And the same if instead we want to have control on the outbound traffic. So the way we send traffic out from our domain, it's a matter of how do we select the routes that we learn from neighbors.

Okay, the first use case that we have seen is this one, in which we want to we have two different autonomous systems. You see, there are two different BGP sessions going on between these two. One is a provider and the other one is that is a customer. So this ES one is the provider.

It is we want to have control on the outbound traffic, which means that is the traffic generated by local devices that is sent toward the internet, okay? And the goal is just an example is to make this connection to be the primary, while this other one instead is a backup connection.

In case the primary link fails, we want to reroute the traffic as fast as possible on the backup link. Okay. Always remember that even though we see that there is a link, in order to see traffic flowing on it, all the routers needs to have a route, a valid route that passes over that link. Okay. Because otherwise we couldn't see any packet. So imagine.

That there is a street, highway that is not advertised, no car would pass on it. Okay, that that's the idea. We receive different updates from these two different sessions for the same prefix. Okay, imagine that there is a local prefix. How can we force the nodes of this of our autonomous system to prefer?

The routes that are learned from the primary link, well, we have mainly two different possibilities. The possibility number one is we simply drop filter all the updates that we receive from the backup link, so that the only route that is actually known by all the routers of this autonomous system are those discovered and learned through the primary link.

Okay, this is a first possibility. So at the end we realize our goal that the traffic is actually passing on the primary link, but the side effect is that no one knows that this link exists. So nobody has a backup route that passes over the backup link. In case the primary link fails, it will take.

Long time to converge to make the routing converge, and thus the traffic passing over this link. Why? Well, because if the primary link fails, this router will first of all have to withdraw all the routes learned from this BGP session, and it takes time. And after that, we have to remove the filter here. So there is also a human intervention that has to understand that this link now is not any more available, and we need to modify the filters that we have here.

And after that, we have to wait for a new update for remote prefixes, and let everybody select the new best route. So it will take long time, a matter of seconds, minutes, hours, depending on on how fast the network administrator react. So this option, of course, is on the table, but we don't like that.

Di other possibilità di instead isture l'hai a un BGP mechanism, and specifically the local preference. Local preference in the best route selection process is the attribute having the highest priority. So it's the one that accounts most in the selection process. As the name suggests, is a local parameter, meaning that.

It doesn't make sense to send BGP advertisement toward a customer, toward an external autonomous system, indicating our local preference because it doesn't care at all about it. Okay, it's a local parameter. Instead, it's quite useful and it's propagated into eBGP sessions because in that case we are forwarding BGP messages between within our autonomous system. Okay, in that case, is forwarded.

And it is simple. The higher the the local preference is, the better the route. Okay, so we prefer routes labelled with a higher local preference. In this situation, as you see here, we have 100, here we have 50. So all the routers will select as a best route. And I remind you that the best route is also the one that is installed into the FIB.

Those that are learned from the primary link, but at the same time, all the rules that we discover through the backup link, they are cached into the RIP, so the routing information based, and that's the way we can realize this example. Same situation as before.

This is a special case. So instead of having two BGP session toward the same provider, here we have an example of multi-homed customer. In this example, the customer instead of starting two BGP sessions toward the same upstream provider, it instead has two different upstream provider. This is a quite common situation.

Because it allows, you know, to to be more resilient in case we have problems with autonomous system one, we can also we can always afford on autonomous system three. Imagine a small access provider that is buying services either from Tim and from India, okay.

And the mechanism is the same, still relying on local preference. And the outbound traffic will primary primarily flow over the primary link, and backups there on link if the primary fails. Okay. So outbound traffic engineering is somehow easy, meaning that a network operator has full control on the way he is sending out traffic from its autonomous system.

The problem instead is much more complex. To instead, but for the same for inbound traffic, I remind you that inbound traffic is the traffic that we receive from external network and is destined to to our network essentially. So that's the way external networks reaches our premises.

Why is more challenging? Imagine that the objective is still the same. We want to create, we want to use this connection as primary, and this other one as a backup. Okay, at this point, it's not anymore a matter of it's not anymore a matter of our policy, but it's the the root selection is a matter of the policy adopted by our neighbor, because at the end.

Is the neighbor that decides how to send traffic toward our prefixes. Okay. A possibility. Local preference here here it doesn't account at all. Doesn't account because it's a local parameter as I was mentioning. In these situations, we can try to let the the The upstream provider to prefer the route that we wish it it will use how by treating okay essentially for instance a common a common mechanism that is exploited is I can make the AS path appear to be longer than actually it is.

How performing the so-called prepending? Prepending means to write into the AS path multiple times my ASN. So, you see in this example for the same prefix 192.0.0/24. In one hand, we are advertising an AS path that is the actual one. So, just two autonomous system two appears only once.

So the AS path length here is one, and on the backup connection, instead to force, I mean to not to force, but to convince the upstream provider that this route is better than the other, what we are doing is tweaking the AS path, prepending many times our ASN. So you see.

Now the AS path has a length of three, and it's saying two, two, two. At the end, we know that there is only one autonomous system to reach the prefix, but we are tweaking this attribute so that the provider, luckily, has more chances to prefer this over route. Let me say that it doesn't always work. Why?

Because the the local preference still has a higher priority in the route best route selection process. So if the upstream provider has set a higher local preference on this on the updates received by this node at this point, even though we are doing prepending, the AS_PATH is less relevant. Local preference at this point we will see the traffic.

Flowing over this link. This is an example reported in this last, in this last slide, in which we see that we are doing prepending, you see prepending, also massive prepending, repeating many times our autonomous system number. But since the autonomous system three here has set a local preference on this node that is higher than the the other one, at this point this is the the path that is used, okay.

Okay, so do you have questions on these? So we can jump on the last topic of the course, which is BGP routing security. Not sure that we will able to cover all the material. So let's do like this. We will try to do as much as we can now, and of course when the time is over we will stop. And in the January and February exam sessions, you will find in the in the exam only the topics that we cover during the lecture. Okay, starting from March on in schedule since I will publish the.

The notebook, so the teaching material for studying yourself those topics from March on, you will might be asked also about topics that eventually we don't cover during this lecture. Okay. Okay. So. This presentation comes from RIPE and CC. RIPE is the European Internet Registry, and there is an online course, also with interactive labs, that you can, in case you are interested, go through and so.

A nice, nice class, and it also releases your certificate at the end if you conclude successfully the test. So I think it's a good, a good thing. So I encourage you to to go from this material. Is I I will here the the link. Okay. The presentation is divided into three main parts. The first one is trying to understand what are the main security concerns.

About interdomain routing and BGP in general. In the second part, instead, we will analyze the main threats that there are, and also the attacks, common attacks on on BGP. And finally, we will see a set of countermeasures and security mechanisms that allows operator to mitigate those attacks and eventually to prevent.

So let's start from understanding what is the problem, the security problem when we talk about BGP. All the examples reported in the slides refer to IPv6, so that's why you see IP prefixes reported in that format. I don't know if you are familiar with IPv6, but for us it's not. I mean, important to master the topic. The only thing is that this is a common IPv6 address. It is in hexadecimal format. It's much longer, four times longer than an IPv4 address. And in general, prefixes are slash 48. The the Longest prefix that we find in general is a slash 64. Okay, for us only those things are relevant. Okay, so don't be scared in case you don't know. So, as we have seen, BGP is mainly based on sending of advertisement. There is someone that says, "Look, that through me you can reach a prefix." Okay.

And in this example, we see that autonomous system one maybe is the owner of that prefix is sending BGP updates in which it claims, look, that through me you can reach this prefix. Okay, so BGP will converge, and everybody will have a route to reach the prefix. Now the point is that BGP is based on trust, so we trust that everybody will will comply with the protocol and only will advertise.

Through these actual things, okay, but in reality, what it can happen is that autonomous system three and autonomous system two can start advertising the same prefix as autonomous system one, even though they don't have a route to reach that prefix. Okay, so you see.

Everybody is claiming to be the owner of the same prefix, and of course this raise security concern. Okay, why? Let's see this example. So here we have two different autonomous system, one and two. Another system two, you see, is the owner of this prefix slash forty eight, and there is this server, maybe it's running an important service that is allocated into this prefix. Okay, and another system two, of course, we will generate BGP updates, telling to advertising to everybody this reachable information. Through me, you can reach this prefix.

And indeed, there is a remote autonomous system, this AS one, that in its own BGP table, as installed in the this is the real what we have called real BGP table, as installed a router in which the AS path is the following AS two. So maybe they are peering or transit relationship.

This is instead the the flip, so the route that is considered to send the the packets, data packets, and you see that this prefix is still reachable through AS. So the traffic at the beginning is going this direction. Now, when you see this notation, the asterisk here, it means That this is the best route, okay, and the best route is also installed into the feed. At a certain point, there is an autonomous system three, which is an attacker that starts announcing. You see a more specific route. What does it mean? More specific.

It simply means that the prefix it is announcing is longer. Okay, longer indeed. You see here is a slash 64, while this autonomous system was advertising a slash 48. You see, if you check, this prefix is fully contained into this one. Okay. But of course, this is a fake information. It's not true that autonomous system three owns these prefixes. But the point is that, the point is that, since this is a more specific route, at this point, the autonomous system one will cache and select as a best route for this slash sixty four.

The route advertised by the attacker, and you see also the AS path. It will be send the traffic towards AS three. And at this point, if autonomous system one wants to reach the this server. It it won't because the traffic is redirected towards autonomous system three. Okay, now the possibility one is we are basically deny the service, so it might be a denial of service, or maybe we want just look into the packets and then redirect them to the destination. So at this point it would be a man in the middle. So but but in general is a security concern.

Okay. Okay. This slide is reminding us that the. All the problems that we have with BGP security problem are comes from the fact that is based on trust. So we trust information that we reach that we receive from neighbors without checking the correctness. Correctness that should be checked against of.

First of all, we should ask ourselves if what we are receiving is the same that has been sent, so integrity, basically, or someone has manipulated the message, altered it, or we don't ask ourselves if the message has actually been sent from the peer or by someone else. So we don't perform authentication of the source.

We don't mean that in the RFC that standardize the BGP protocol, there is no mechanism that is intended to check the integrity and the authenticity of the BGP messages that we receive. And there is also another point that there is no confidentiality. Okay, so messages are sent in plain text, not ciphered.

The only the other problem is that we do not check the authority of an autonomous system to advertise a specific prefix. If I go back on this example, the autonomous system three is claiming to possess, to be the owner of this slash sixty four prefix, while it is not.

So, he shouldn't be authorized to send out advertisement in which he declares that to be the owner of that prefix. There's no check in the basic BGP about the authority of of an autonomous system to announce a prefix. Finally, we do not check. The authenticity of the BGP attributes. For instance, the AS_PATH. Someone might modify it to to hijack the route, basically. Okay. So these are the different problems. What are then the different security problems that we might have concerning the the first point, so the lack of Integrity and authentication and also encryption. It means that whatever passes over this BGP session is not encrypted, so it can be read by everybody. But let me say that in this context, probably confidentiality is the less relevant security.

Service that we might want. On the other end, it's very relevant to check the authenticity, meaning that if we receive an update inside this relationship, in inside this BGP session, we would like to have guarantees. That the message has actually been sent and by the peer. So this is the the true peer, of these are the true peers of this BGP session that we are looking at. But it might be that on the other side there is an attacker and not the real peer. Okay, that that's the point. So we should check the authenticity.

And also the the correctness of the content of the message. So for what concern instead origin validation, it means once more that we should check that the autonomous system that is claiming to be the owner of a specific prefix actually is okay. Here we have the example. What's more, in which autonomous system two is telling, look that this is my prefix and and it is correct because the the RIR has assigned this prefix to AS two organization. On the other hand, we have an attacker that is telling the same. So I have the prefix, okay. This is a matter of Origin validation. We should check that who is generating the BGP update is actually the and the organization that owns that prefix. And finally, authentication of the BGP attributes. Here we have the example of.

The AS part that is the most immediate to be understood, in which we see that this prefix B that belongs to autonomous system two. So imagine that here there is a prefix B, and autonomous system two is sending out updates towards the upstream provider.

Saying, look at the AS path to reach this prefix P is AS two, AS three will forward it toward the AS one, and this is the the valid, true BGP update. So at this point, we expect that the path followed by autonomous system one to get to the prefix is this one. Okay.

But at a certain point, there is an attacker that start sending BGP updates toward autonomous system one, in which the AS path for the prefix p is the following one. So AS five and then AS two. So it's claiming that to know a path that is like this. Okay. Now, first thing to notice is the difference between this case, origin validation, meaning that in this example.

The BGP updates would look like this. Prefix P. Prefix P. Autonomous system path is AS2. And here instead we are sending a BGP update in which the prefix P is reachable through AS let me put two and a hat to remind us that is an attacker. Okay, so it's not the real AS2.

So in this case we call it origin because it's the first AS number in the AS path. Okay. In the second example, instead the attacker is not the first element as you see, but is in the in in the middle or at the end of the AS path. So this is the distinction. In one hand we talk about origin, and in the second instead we are only altering the AS path.

What is the effect of doing this? There are two two main effects, as we were discussing before. The option one is that the part that I have drawn in blue it doesn't exist. So it means that there is no connection between AS five and AS two. At this point, we are blackholing the traffic, creating a black hole. Why? Because once the packet reaches AS five, there is no an actual path to get to the destination. At this point, all the packets are dropped. If we want to disrupt a service, This is a very good way. Imagine you want to perform a denial of service attack over a very important service, a cloud service. Maybe we want to to make ChatGPT not usable by by users. We have two options. We have many options actually. But a potential option would be okay. Let's do a classical DOS attack, meaning that.

We want to exhaust some physical resources of the serving machine, but can you imagine how much power an attacker should have to do that? It's basically unphysical. The second option is simply to, let's say, make that service not being reachable because no one has a valid route to to reach the service, and which with much less computational power we can get the same effect, but in a more effective way. So that's why it's very critical. Let me say that many times along the years has happened that there has been a service disruption.

Due to let's say a BGP in incident accident, okay. Most of the time they are not really cyber attacks. They are accident because an operator by mistake misconfigured one of its devices. But the effect is very bad. I remind you a few years ago. Facebook has undergone an attack like an attack, an accident like this, because there was a router that started sending withdrawing messages. So it started to withdraw a prefix where many Facebook servers were located, and a large portion of European users were unable were unable to reach Facebook services. And it took time to restore.

To restore the service, also because it's quite difficult to understand what is going on. I remember, don't remember actually what year it was, two, three years ago maybe. But I was talking about this fact with Flavio Luciani, which is the CEO of NANEX. And once the problem was discovered, he made a tweet. It was still Twitter.

About it and saying, of course, nobody could reach these prefixes because there was a BGP withdraw message, so nobody could reach it. And after few minutes, the service, he said, he called him to ask why do you know those things, and he explained. Okay, but understand.

Meaning to let you know, the how relevant is the management of the inter-domain routing. We can really disrupt a big portion of the internet with a single command line that is wrong. Okay, so we must be very careful. So blackholing is the first side effect. The second, of course, is man in the middle.

Meaning that we are redirecting the traffic toward an unintended, an unintended network infrastructure. Okay, and here you can imagine how many possibilities there are. Okay. Yes, as I was saying, most of the time they are accident. Simply misconfiguration is the common case. Maybe a filter that is not well designed it may propagate a route that was intended to not be propagated, or maybe can drop an update that instead should be sent. So these are common.

Common errors, but some other times instead they are malicious, malicious actions. And specifically among the, sorry, among the malicious actions, we can find these three. The first one is classical attack on the TCP/IP stack. Always remember that BGP messages are sent.

Inside TCP connections, so whatever attack that can be performed on TCP sessions, connections, or in IP layer, it is valid. Okay, so it can be pursued. The second is the so-called root manipulation attack. Root manipulation, as the examples that we have seen, which we play with the AS path to to.

To reroute basically the the user traffic. And the third one, instead, is a protocol manipulation attack, meaning that this time, this type of attacks they try to exploit the BGP mechanisms, so playing, modifying the attribute, the BGP attributes, so that to to generate an unwanted let's say behavior.

Okay, concerning concerning the attacks on TCP/IP stack, we have the mean the classical ones, so IP spoofing, session hijacking, and SYN flood attack. These are just a subset of meaningful examples. Let's see some of them. I'm gonna use this example. I don't want to spend too much time on this, so I'm going fast. So imagine that these are two BGP speakers, and they have established a TCP connection.

And on top of this connection, we see BGP messages going on. Okay, the goal of the attacker could be, for instance, to inject to inject fake BGP messages inside inside this connection. Okay, what should the attacker be able to do? First of all, you should spoof the IP address of one of the two peers. That's quite easy to to do. Okay. The second thing, you should inject those messages by being compliant with the sequence number and ACK numbers that are going on into the session. Okay. I don't know if I'm going too fast. This is a protocol that you are familiar with, right?

Okay, so you know that it uses port numbers to specify the address of the different sockets and and to perform reliable data transfer, it relies on sequence numbers and ack numbers. Of course, if the attacker inject a message that is not aligned with the current numbering sequence or ack number, at this point it would be basically dropped. Okay, because it's not it's malformed basically.

So if the attacker is able to know what are the sequence number and ACK numbers going on or over this session at this point, it can inject TCP segments that are accepted by both the peers. Okay, so that that's the point. And at this point, it can create BGP messages to make whatever it wants.

Okay. Syn flood attack is another common type of attacks in the context of TCP. It's a sort of denial of service and it tries to exhaust the physical resources of the TCP server by making it to open many TCP connections because every TCP connection that is opened.

There is a socket that must be allocated to every connection. A socket it consumes CPU and RAM basically, so these two physical resources. Always remember that when we talk about BGP, the speakers in general are routers. So on one end, router is a powerful machine. We have seen in the Nokia seminar, one thousand euro, one hundred thousand euro. It can cost. So we we.

Think of it as a very powerful machine, but in general, all the cost, all the let's say power, is put on packet processing, which is performed with specific chip. On the contrary, the CPU in general is quite limited. Also, the RAM is quite limited because the operating system that runs into the router is lightweight, so it doesn't require to have a powerful CPU and lots of a lot of RAM. So, performing a flood attack on a router to let it crash.

It's much easier than doing it with my laptop, basically, because the amount of resources is much more limited in case of a router. And the idea is very simple. So the attack, the attacker starts sending a very high number of SYN TCP messages. You know that to open a TCP connection, we have to perform the three-way handshake, and the very first message that is sent is a SYN message.

Which basically ask to the to the receiver to start opening a connection. As soon as a SYN message is received here at this point two, you have to think that the server reserves some physical resources, CPU and RAM, this are the two, for the specific incoming connection.

And if we send a big number of those messages at this point, we can eventually let the server crash because it goes out of resources. Okay, so these are common attacks that can be performed on whatever implementation of the TCP/IP stack. So also on. On TCP sessions, connections that carry BGP sessions. Okay, so that's why I was going fast. It's something that is not really relevant to TCP. Route manipulation attack instead. It's much more let's say focused on TCP.

Especially, these are the common goals that an attacker might want to do. First of all, is blackholing. So we may already mentioned, basically letting a service not be accessible anymore, so denial of service. IP spoofing is another possibility to perform traffic analysis, since we are, you know, in the In this era, in which quantum computing is putting pressure on cryptography, you might think that if traffic is redirected somewhere, and then it is stored, this raises concern about the possibility that in future this traffic would be decrypted.

And you know the attacker could get advantage. Specifically, what are the things that the attacker can do? Inject fake routes, so can create fake BGP updates, and let's say to to to make routers to install bogus routes. Route packets, as we have seen, and finally prevent the the reception of messages. This is the classification of the different attacks that we might undergo. So the first one is the origin hijacking. The second one is the path hijacking. So two different forms of reroute, basically, and the third one instead is the so-called root leak.

The first two we have already explained, but let's quickly go through again. So you see here there is a prefix that is owned by autonomous system one, which is advertising it. So autonomous system one for this prefix is the origin AS. This prefix has been allocated to AS one. It is paid for for it for every bit.

The update is propagated and is received by autonomous system four. Here instead, there is an attacker which is claiming to be the owner of the same prefix. Okay, this is origin hijacking. And once more, very first problem is that the prefix is not any more accessible. Here we could have a fake service. So for doing phishing, even though there are easier techniques to do phishing, but imagine that users find the exact same service behind this.

Behind this attacker, of course, is a big problem. At least for reputation, reputation of who, of this organization, of the owner of the prefix. A jacking on origin jacking. Is basically focused on pretending to be the owner of a resource that is not yours. Okay, imagine the the IP addressing space. Okay, is the set of all the IP addresses that that exist in IPv four would be.

The set of the two power 32 binary strings that represent the IPv4 addresses and the same would hold for for IPv6 with 128, of course. At this point, you know that IP addresses are scarce resources, also very precious. Valuable and there are organizations that are in charge of assigning IP addresses. The the RIIR so Regional Internet Registry. Regional Internet Registry, and a portion of the IP address space has been allocated by the RIIRs, meaning that there were customers asking for prefixes and those prefixes has been allocated.

Allocated space, and some other prefixes. Instead, they have not been allocated, meaning that are there. If someone needs a new prefix, the RIR would select a prefix falling in this allocated space. Let me say that inside an allocated space, there are also special prefixes. For instance, you know, classful address.

Class E is special for special cases. A reserved class. Those prefixes are not assigned to to customers. Basically, so those prefixes shouldn't be announced on the internet, as well as the no, the loopback prefixes, shouldn't be propagated into the into the internet. These are examples of special special addresses which falls into this allocated space.

Now, originating can target one of these three subset of things. I mean, at the moment I presented just two. One, it can target allocated address in space, or it might, let's say, target unallocated address address in space. The address allocated address in space is further divided into classes.

One is the set of prefixes that has been allocated and that are also announced through BGP. Okay, imagine that I have got a prefix for my organization. I put there some services I want that those services are accessible from everywhere. So at this point, I start to announce the existence of this prefix through BGP, and at this point, this prefix will be.

Allocated and announced. In some other situations, instead, the RIR has given to me a prefix that is bigger of my needs. So I I have done subletting maybe and I have divided this prefix into subnetworks or subprefixes. And at this point, maybe some of the allocated space is actually used. So this is the Set of prefixes that I want to advertise, and so on. Instead, since there is no machine in that prefix, is unannounced simply because there is no need to announce a prefix in which there there is no computer connected. Okay, so we can have assigned allocated addresses which are announced, and so on. Instead, that are unannounced. Okay.

Now the attacker in this case it can target either announced or unannounced or eventually unallocated addressing space. If the attacker origin hijacking targets the announced prefixes, at this point we got the I mean the problems we were talking about before, meaning one end we can.

Disrupt the service because behind that announced prefix there should be some destination, some service, which we make inaccessible, or eventually we are simply diverting the traffic from the original route to a to another one to blame an individual. Okay. If instead the attack targets unannounced addresses, it means that we are kind of stealing a resource that at the moment is not in use.

For sure, we are not disrupting any service, but we might potentially lead the reputation of the organization at which that address has been allocated. Okay, because of course, if we do something like this, it's for bad reasons, for for for I don't know, for doing spam or for doing other things.

Negative things, and of course there will be. I mean, first of all, I'm stealing something that is not mine. First problem. Second problem. I also can create damages to the to the company that actually owns that resource. And the very bad thing is that while in one hand, I mean, detecting that there is an attack on announced prefixes is somehow.

I mean, easier is not easy at all, but it's easier because there is an evidence, a service that was reachable now is not prefix that was reachable with a certain performance now performance has decreased. So somehow we have sign signals that allows us to infer that there has been a problem, so we can eventually detect.

Here instead, nobody is using that service. It's like someone enters in an empty house. I mean, when family goes on vacation and someone else enters the the house, nobody detect until up to the moment the family come back. Okay, but the the point is then, if a resource is not used.

It's much more difficult to detect that there is an attack going on, and even worse, the situation in which the attacker targets an allocated space, because at this point, not only the resource is not in use, but nobody owns it. So at this point, it's even more challenging.

Okay. Well, that was origin hijacking. Path hijacking. We have already introduced it, but let me clarify it once more. Is the situation in which the attacker at this point is not pretending to be the owner of the prefix, but is simply pretending to know a route to reach that prefix, as you see in this example. Indeed, the AS five is not the first in the AS path, meaning that it's not claiming to be the origin. It's just an intermediate node.

And what's more, it might be that there is, it exists a path to go to the prefix that passes through five, and at this point we are just doing, you know, maybe in the middle, or eventually that path it doesn't exist, and at this point is a service disruption. So these are the two options. Why?

There is this difference because I I could think that from your point of view between BGP hijacking and origin hijacking there is no particular difference because at the end the effects are the same. All we disrupt a service, all we play men in the middle. So the the motivation might be the same.

And to some extent, it's like both of them are targeting the AS path content, putting the AS number of the attacker into the AS path. So at the first glance, maybe you you cannot really distinguish between the two. It's just a technicality. But the point is that there is while a solution for addressing origin hijacking exists to address this other situation, path hijacking, it's much more complex. There are some remediations, but they don't work as good as.

The case of origin hijacking. So origin hijacking, it's easier, let's say, to be countered, okay, to be mitigated. Last type of attacks instead, it targets the protocol itself. Okay, protocol itself means that it tries to manipulate the BGP attributes so that the the neighbors, the other BGP speakers, are forced to take not wrong decisions, but at least decisions that.

Goes in favor of our own policy instead of the customer policy, or sometimes they they can still create some disruption. I give you an example of this MED attribute. First of all, I should explain what MED is. MED stands for multi Exit discriminator, or in short, method. It's still a BGP attributes, and in the let's say best route selection process.

It's an attribute that has a very marginal importance. Meaning that the first one is local preference, second is path length. There are others, and one of the least relevant attribute is the MED. But in case you know there is a tie break and we have to decide which route to to select as best, MED it can be definitely considered.

Is still an integer number, okay, and it's the opposite of the local preference. The lower the value, the better, meaning that prefer routes have low MED value. When it is used, we have seen an example before of two autonomous systems. AS one and AS two. These are the border routers of the two autonomous systems. Let's assume that this is a provider and this is a customer, and we want to perform. We want to perform.

Traffic engineering on inbound traffic, so traffic that we are receiving from a remote. Okay. We have seen that possibility could be to play with with AS path length by doing prepending. Another option is to set. The MED, the MED attribute. For instance, in our previous example, this link was intended to be the primary, and the other one was the backup. So at this point, we can assign a MED of ten to updates that are sent to the upstream provider, and a MED of one hundred to updates that are sent through the backup connection.

It's like we are telling to the provider that there are multiple point to enter my to enter my network, and I would prefer you to choose this one over the other one. Okay, so that's the the meaning of MED. And in this example, we see that the attacker could target the MED attribute by modifying it simply because.

There is no integrity check on the messages, so we can manipulate MED to alter the best route selection process and try to meet attacker objective. I would skip this other one. Okay, these are the different countermeasures. So so far we have introduced, let's say, security problems, and now let's talk about the countermeasures that have been put in place.

There are five different families of approaches. The first one is this one. So protection of the BGP speaker itself. This protects against the family of attacks that we haven't commented, but but any machine is, you know, vulnerable to this type of attack, which means.

That someone takes root privilege over our machine, okay. So in this case, we should protect the speaker itself. Meaning there should be you know privileged levels into the router configuration so that only authorized person can actually configure the router, okay.

So protection through password and things like this. Okay. Protection of the BGP session. This is meant to counter all the attacks on the BGP stack, so the SYN flood attack and to the insertion of messages into the BGP connections. Route filtering, we have already seen this mechanism. We have seen it in the flavor of applying routing policies of a specific autonomous system. But they are of course also good for countering security problems. Okay, because by limiting the set of Announcement that we accept, or that we can that we send to others, we can somehow mitigate some type of attacks. And finally, there are Internet Routing Registry and Resource Public Infrastructures or RPKI. Internet Routing Registry is still somehow related to filtering.

Okay, while RPKI RPKI instead is a method to prevent origin hijacking. Okay, so this two is more for path hijacking, and this one instead is mainly focused on security hijacking. And as I was telling you, this one instead counters either problems on the TCP connection in general, and also on the manipulation of.

The BGP attributes. So the the last family of attacks that we have seen. Okay. So let's have a quick look on the first. Sorry if I'm accelerating, but I would like to conclude. Let's talk about the first family of approach. You see those that target the protection of the BGP session. Okay, here we have mainly two different families of approaches. Some that uses cryptography to provide authentication and integrity of the messages.

So preventing that someone inject and spoof the identity of someone else, or one of the BGP speakers, or that someone alters the content of a BGP message, and the other one instead is to prevent the injection of of messages inside the BGP session. So these two. Let's look at the first one. It's based on cryptography.

So, it uses different shared secret keys. It uses symmetric cryptography. There is a master secret from which different session keys are derived. Each key is intended to protect different type of message. For instance, here we have traffic key for the TCP SYN messages.

For receiving, send messages for sending other type of messages and so on. Okay. So how does it work? First of all, sender and receiver, the two BGP speakers, imagine that this is a BGP session, transit relationship that has been established. Between two autonomous systems, they have to share a common configuration, meaning that, for instance, they have to agree, have to agree on the specific hashing algorithm that is used, to also have a secret password that is pre-configured on both the peers, and so on, so forth. So, agree on different parameters. Okay.

And after that, the mechanism it works as follows. It is simple. First of all, starting from the secret password that is shared between the two, out of band, of course, through manual configuration or through some other techniques, we generate a traffic key to protect one of the traffic key that we have seen before. Imagine that this is a normal TCP segment. It's not either the SYN or SYNACK or something else. It's just a TCP segment that carries a BGP message.

So by combining the secret password and some specific parameter of the connection, like the IP addresses of the peer, like the port numbers and so on, so forth, we can derive a secret key for the current session. This secret key applying the SHA algorithm.

I guess that you are all of you are familiar probably you know better than me how it works in practice, but we can derive a secret key to to create a message authentication code basically of the specific segment we are sending TCP segment. Okay, at this point, we have created this message authentication code that either protects the segment, TCP segment, from manipulations or providing integrity. Plus, it's also somehow providing a form of authentication of the peer because he is proving to know the secret, okay, the secret password. So we are getting these two.

This is what it is done on the sender side. Okay, what about the the receiver side? Well, first of all, there is the generation of the key, which follows the same process as for the sender. He has to create the traffic key, and once he receives the TCP segment and the message authentication code.

It simply performs once again the SHA algorithm and determines it's own local MAC and then it compares what it has computed, meaning the authentication code on the received segment and using the secret key, and if what it has calculated is the same that has been sent.

At this point, it can accept, meaning that less of collisions and other problems. The message was the the mac was created by someone that knows the password, and the DCP segment has not been altered. Okay, for instance, if someone has modified the MED attribute, as in the example we have seen.

This check would fail because we would go into this branch. Okay, so the the two men would be infected. Let's keep it. Second. Second. Mitigation technique is the following. No, I need to do a small scheme on the white. So once more, imagine that over this link there is a BGP session going on. How can how can An attacker inject fake BGP messages over that connection. There are basically three different possibilities. Possibility number one is that one of the two peers actually is the attacker. Okay, in this case, can always happen. Option two is that over this link, the attacker is able to perform a man-in-the-middle. So it means that he should have physical access on that link. But that is a point-to-point link on the underlying optical layer. There is a light, but establishing, you know, now the story is not that easy to physically stay in between the two. The other option is that.

To act from remote, so imagine that this artillery is an attacker, and it's many hops away from from the targeted BGP session, the session on which the attacker wants to inject a fake BGP message. So BGP by default is configured to send to exchange IP packets between peering nodes.

Having a time to live equal to one by default. Why this setting? Well, because these two nodes, from an IP layer perspective, they are neighboring nodes. We see the example. Okay. So time to live equal to one is perfect for delivering the messages. Okay. But the point is that.

A far away destination. And here I take the slides. It can compute the hop distance that there is between himself and the link he wants to attack. And in this example, the attacker is 14 hops away from the targeted BGP session. So what the attacker can do to bypass this time to live limit that there is, is to set a time to live equal to fifteen. So that when the packet will reach this node and will be sent over the last hop, the the time to live will be exactly one. And at this point, at this point.

The BGP speaker on the TCP on the session it will accept it. I mean accept looking with respect to the time. So that's possible. How to inject BGP message into a session even though we don't have physical access on the link that we want to attack. Okay. So this remediation, don't even remember the acronym what it stands, but by the way, it specifies it's not not cryptography, a very basic mechanism. It's simply to set the time to live to the highest value possible, so that at this point.

On the from the local peer, I will receive messages, IP packets having the highest time to live value. On the contrary, whatever remote attacker that tries to inject fake messages into the TCP connection will be received with a time to live that must be by Physics, let's say lower than the maximum one, because by hypothesis they attack the set list one two away from the link. Okay, at this point, no one is able to inject fake messages into these running BGP sessions unless it is physically collocated with one of the two speakers. Okay.

Okay, let's quickly see, and this is the last thing that we see. Then we do a break, and after that the test. Okay, what a root leak is is the last definition that I would like to give you, and and this concludes the theoretical program. We have already seen origin injecting and path injecting. Now I guess it is clear what it is, but we still haven't talked about root leaks. That is the the last and relevant problem. Is one of the Accident. Let me say that this is more targeted labeled as an accident that happens in interdomain routing. And to understand it, let's consider a situation like this. We have three autonomous system. One, two.

Entry. This is a customer, and these are providers. So this example we see a situation in which an access provider maybe is multi-homed with two different upstream providers. As I told you, is a quite common situation. Since these two AS two and three, they are upstream providers. It means that they are propagating, announcing towards the customer the full internet routing table or a default route. These are the two options. Why? Well, because they agreed that AS one can reach everybody else by passing through.

The provider infrastructure. Okay, so you can imagine that this red arrow here is modeling a BGP update. There will be not a single one, but many updates in which the AS provider is propagating toward the customer. The full internet routing table. Okay. Now, we talk about route leaks. Route leak. In the case the autonomous system one propagates this announcement, red announcement, that just received toward its provider AS three.

What is the effect of this situation? This is this effect. Just to simplify the example, let's assume that there is also a peering connection between AS two and three. Is that now the the autonomous system three? Ah, here there is an S missing. AS three.

Has learned that to reach everybody in the world, it can send its own traffic through the autonomous system one. Now, AS one is a customer. By hypothesis, in this example, is a network infrastructure with marginal physical resources. In my example, was an access provider, so a very small and limited capacity network.

And here we are kind of allowing an upstream provider to use my our infrastructure as a transit. There is, of course, an under dimensioning problem. Remember the Nanex seminar in which we have seen during peak hour days, peak hour traffic. We can easily reach throughput up to one terabit per second. So the AS one, pure AS one, probably is not dimensioned. It doesn't have capacity to handle such a big amount of traffic. So as a situation would will happen that this network will crash.

Okay, some devices will go out of resources, and AS three and a big portion of the internet, depending on how far the root leak propagates, is disconnected. Okay, so that that's a huge problem, and this is one of the things that happens very often. Okay. Would be nice to to introduce other things, but unfortunately we don't have time. It's 10:15, so I would stop here. First of all, asking you if you have questions. Anybody want to do the test? Okay. So at this point, we can have a 15 minute break.

And 10:30 we will start with the, okay.
