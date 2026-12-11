## Parte 1 (00:00 - 35:36)

Quite slippery. Be careful. I asked the cleaning service to dry the the floor, but at the moment is a bit dangerous. So be careful. Okay. Today, some of your colleagues asked me about the homework. Honestly, I didn't remember that they. The homework was released. Generally, what Pietro does is to publish on Moodle, so the text on Moodle, and with all the details and explanations on how to ask for assistance and how to deliver the deliverable. So this is the way the homework will be released. So it will be announced by mail, and you will find the text on Moodle.

On Monday, next Monday, we will have a seminar. So, second seminar related to this subject that will be given by NANEX engineers. So, somehow related to the topic we are covering right now, so internet domain routing. NANEX is an internet exchange point.

Introduce the topic very quickly during the previous lecture, and it will give us an idea of what an IXP is and how it works and why it is fundamental for the internet ecosystem. It will be given, of course, at lecture time, so from 10 to 12, 11 and 12 actually, in the usual class. Okay.

I will send in any case a reminder. Okay. So after this announcement, ah, okay, and maybe last one. In any case, I will remind all the things by mail. The next week will be our last one, meaning in the context of this subject. Monday, twenty-first. Instead, we won't have class.

Okay, because the amount of hours that we had to cover is already covered with the lecture of Friday. So next Friday will be the last lecture of the semester for this subject. And at the very end of the lecture, we will have the second intermediate quiz about the topics that we have covered up to today. Okay, so the topics of today's lecture will be included in the second quiz.

Of course not. Those that we explained during the last Friday lecture. So this part is not part of the test. And the structure of the test will be the same as the first. Okay, so will be given by Moodle. So please bring your laptop. Right. And you will have I don't remember how much time Professor Komo gave to you, but by the way, I will copy and paste essentially her configuration. Simply insert in my test. So everything will be exactly as in case of the first quiz.

Okay, so question is of clarification about this. Okay, so now let's jump on the theoretical part. So going back to the problem that we have started talking about, and I remind you is inter-domain routing. And what we have said is that essentially, two hosts, in order to communicate, they need a path, so a sequence of hops that traffic has to pass through in order to be delivered at a specific destination.

We know that the ecosystem in which those packets will travel is composed by different entities, section portion of the infrastructure. We have at least access networks for the two, for the two hosts. So this is H one, H two, and this is access. It might be an HTTP, HTTP, sorry, access port for H one, H two might be connected on a mobile network or other things, and after that there will be at least one or even more transient provider.

Okay. So the routing problem, meaning the problem of finding an eventual path to deliver the packet, is decomposed into two different levels. The first one is the sequence of infrastructures that the packet will go through. This example is this one, assuming that this is the infrastructure A, B, C, and D. And the second one instead is the sequence of devices that from ingress to egress must be must be traversed to go from the ingress point to the egress point of every single router. So these are routers.

Those instead we have called them automorphic steps. Okay. So in our in our problem, the idea is that we want to determine the sequence of automorphic steps that our traffic has to go through. Okay, to be correctly delivered. After that, we have started kind of reviewing the different possibilities that we have, and we mentioned that routing can be either centralized or distributed. And in the centralized case, we rely on a central element, a server, a controller, a router.

That collects information from the infrastructure and after that computes the the route and finally pushes the different rules into the devices so that they know how to handle the incoming packets. Or the second option, that is the distributed one, is that every single device actively participates into the route computation, meaning that each device will have its own part of control plane. Okay.

And in this situation, of course, we somehow get an infrastructure, sorry, a control architecture that is, first of all, more scalable. Okay. And after, and secondly, is also more reliable. It's robust against failures because, as you might guess, in case of a single controller, if the controller fails at this point, the network is not any more controlled.

Serious concern about the correct function of infrastructure. We said that the Internet control plane, as you already know, is a distributed one, so it uses a distributed architecture. Then we have started investigating the different, the different routing solutions in the distributed architecture that there are. And essentially, we mentioned that the routing problem is mainly composed of two different things.

On one hand, there is the input that is considered and the way it is collected, so the routing protocol. And the second thing is that is the let's say the algorithmic part, the way the path is computed over the input. And here we have identified two main families. On one hand, we have global approaches, so in which we assume That the network topology is known, okay. So known, and after that, on top of this of this representation, which will be a graph, weighted graph, an algorithm is applied to to get the the path. The second option instead relies on a so-called vectoring approach, in which instead there is no global knowledge of the network, and at this point, what Each node can rely on is simply the communication with neighbor nodes, and by asking to neighbors to somehow talk about the relationship. They have we have seen that it is possible to determine what is the next hop that allows a router to forward packets over the shortest path.

We made also this distinction. In global approaches, the output will be the path, so the sequence, the actual sequence of hops that the packet will go through. In the vectoring approach, instead, we can only determine what is the next hop, and we have guarantees about the fact that the best path it will be used. But actually, the whole path is hidden, somehow hidden, meaning that the node doesn't know what will be the actual path.

We mentioned that inter-domain routing is based on vectoring approach, not global, and we spent some time trying to justify this choice. And we mentioned that essentially the main, the main two limitations are: first of all, global approaches are not scalable as the size of the infrastructure grows.

And of course, we are dealing with the whole internet, so it means that the overall graph will be quite big. And the second thing is that, even more important, is that global approaches do not support policy-based routing, which instead in an ecosystem in which every node is not belonging to the same infrastructure, but Is managed by different players at this point becomes a crucial, a crucial thing to to have. Okay, so policy-based routing, so the possibility for every single autonomous system to enforce its own local policy on incoming traffic. Okay, so this is the if you want a summary.

And after that, we have started introducing the BGP protocol, which is the let me say the only protocol we have in the context of interdomain routing. There are others that are coming rising right now, let's say, but at the moment are still not that widely used. So BGP is the current one, and the idea is that, based on we mentioned that.

First of all, the the internet is divided into autonomous system. We mentioned, and an autonomous system has at least one border router. We call it border router. So if this is AS one and this is AS two, those numbers I'm writing they are called AS numbers, so autonomous system numbers, unique identifiers. As for IP address, they must be public and globally unique.

So imagine that these two we mentioned that this is a logical connection, meaning that there is IP connectivity. IP addresses on these interfaces are configured in the same prefix, so the connection is up and running, but. As soon as we do not establish a BGP session on top of this link between these two routers, no traffic will pass. Okay, so we model this in this way. We have modeled already these two squares. They represent BGP DMP running on the two routers.

And the first thing that they will do after proper configuration, they will set up a BGP session. BGP session is nothing more than a TCP connection between these routers using a specific port that is reserved for BGP protocol, over which BGP messages are exchanged between.

Those border routers that are also named peer. Okay. Before going ahead, the last important element that I wish to remind you is that, differently from what you essentially have seen so far with intra-domain routing protocols, in which the graph Represents the the network topology in terms of routers and interconnection between the routers, in in the context of Internet routing means that we deal with a so-called AS graph, meaning that when we build the mathematical object that models the network is still a graph, so a composition of vertices and edges. But at this point, each vertex represents an autonomous system, so an entire infrastructure.

While the interconnection, they represent the so-called relationships, meaning up and running BGP sessions between neighboring autonomous systems. Okay, and we also we have also seen maybe this representation to better highlight what is the difference between AS graph and the underlying IP topology.

So here you see on the left there is the autonomous system graph composed of three different autonomous systems that have started BGP relationship to form a triangle topology essentially. You see, but the underlying infrastructure can be actually like this, where you see that this blue autonomous system has some routers that are, let's say, spread over a geographical area that is not contiguous.

Let's say so. You see, it might be, let's say, a mess, a real mess. Okay. Okay. So this were the recap of the previous lecture, and now let's introduce new new elements. So at the moment we are looking at a scheme that represents the BGP ecosystem, which we see that there are different autonomous systems interconnected between them. Autonomous system four. So let's add other definitions. So this autonomous system four here is the so-called stub domain.

Start domain. It means that in the AS graph, this autonomous system is a leaf. Okay, it can be source of traffic, can be destination of traffic, but we will never see any packet that doesn't belong to an element, a device of the of this autonomous system to travel over this network. I mean, if we configure everything properly.

On the contrary, on the contrary, here we see that there is another domain that is called transit. Transit why? Because if a tunnel system four wants to reach a destination that is out of of its own network, it will have to pass through. This autonomous system. Imagine that the destination is a prefix here, so there is a network that we want to reach prefix. So you see, autonomous system four, since is a stub AS, it can be only source or destination. In this case, is the source of traffic that is destined to this remote prefix.

That in my example belongs to autonomous system one. Okay, but the mention AS four is not directly connected with AS one. So it means that it will have to ask transit service to another autonomous system that is AS three. Okay. In general, in the internet, stub domains, stub networks are access networks. So all the access networks they are stub networks.

Wide transit domain, transit networks essentially so big, big backbone infrastructures that span over a wide geographical area that have the main aim of interconnecting, let's say, access networks that are spread over over a country. Okay. Here we have once more the definition, but we already see it of of border routers one and two, and of course there will be in each autonomous system, in each relationship, the endpoints will be routers, and this is the beginning section.

Okay. Other definitions: Internet service provider is essentially an autonomous system that is providing a service. All the autonomous systems are ISPs. Why? Because also the first of all, this transit domain is providing services. To its own customers, that in this case are access networks, and an access network is an access service provider because provides connectivity to end users. So all the all these autonomous systems can also be named ISB.

A BGP session. We mentioned that is a TCP connection established between two routers, two neighboring routers. On this port, one seventy nine. Okay, this is the TCP port reserved for TCP connection. So the very first thing that the two routers will do when you run the BGP daemon on both the peers.

And after you configure the IP address of your peering element, so imagine that those dots. Let me use the white one. So this is the router R one, and this is the router R two, and this is a peering connection, meaning that these routers belong to different autonomous systems.

The very first thing that we have to do on both the peer is to specify what is the IP address of our neighbor. Imagine that this network is the ten dot zero dot zero dot zero slash twenty-four. So here we specify the peer, assuming that this is the dot two and this is the dot one, is reachable at ten dot zero dot zero dot two.

Okay, and we will also specify you belong to autonomous system one and and other configuration. Okay, so there are many items that we can configure. Once we have introduced this configuration on the peer routers, what they will try to do is to open a TCP connection to this between these two IP addresses. Okay, and on top of that TCP connection.

Maybe this is the the connection, and inside this specific connection, BGP messages are exchanged. What BGP messages do we have? There are essentially four. Even though the most important one is the. We have okay, open to establish the connection, keep alive, as the name suggests. It's a message that periodically is exchanged between the two peers to keep the session alive. Notification to notify whatever relevant situation happens, and the most important one.

Is the update BGP update is the message that allows an autonomous system to specify to announce reachable information about its own prefixes. An announcement. We can do two things with an update. We can announce a prefix or we can withdraw a prefix. Okay.

So announcing it means that that our peer will probably install a route into his routing table related to the prefix we are announcing. What we do instead is something like I'm telling to my neighbors: Look, that the prefix you previously reached through me now is not reachable anymore.

So please remove the let's say the related routing entry from your table. Just to be more specific, even though I'm sure that you have already understood. Let me be more specific. We have these two options. Once more, router R1 and R2, and imagine that here there is a relevant prefix.

P. So the option one router one can send an update that is an announcement regarding the value P, and the effect it will be that after receiving this update, the router two. It's not necessarily true, but it will install in its routing table the previous IP. Okay. After a while, maybe because something changes, maybe there is a loss of connectivity or something else.

The router one wants to withdraw this rule, this route, because it's not any more available. And what it can does is to send a withdraw. And at this point, as an effect, the rule that was previously installed here it will be removed. Okay, this is. An announcement is generally composed of two main elements. The first one is a prefix, so a prefix that I want to make it reachable in the internet, and the second one is a set of attributes. Attributes we will explore them later on, but are some kind of extra information that is contained into the message and will help the peer to make his own routing decision. So when I was talking about policy, policy-based routing, or the policy is generally consider as input the different IP attributes. There are many, and we will introduce them.

One other time. Let me give you a bit more of context about this very simple example that I just presented. Imagine that these routers are one. It belongs to a specific autonomous system that is Sabiensa. And Sabiensa, if it wants to be accessible from everybody in the world, it must have public IP addresses. Okay. And recently, has installed new services for students.

Into a new prefix that was already assigned to Sabienza, but wasn't used at the moment. The prefix. It contains a new application for students for whatever service to book exams. Okay. Now, the service is up and running. All the machines in that network has been configured.

The last thing to make it reachable is to let everybody know, the rest of the world to know that this prefix exists and it belongs to Savienza essentially. Okay, so this is the classical case in which a BGP update is sent. Okay, through this update that is sent out.

Of the local autonomous system toward the so-called upstream provider, we are saying, look, that this prefix exists, and I want that it is reachable by everybody else. Okay. The opposite case is that we understand that these students don't like this application. Okay, so it's better to to remove it. Now this prefix is not anymore needed because the services were there now are not anymore exposed.

The rest of the internet. At this point, we need a mechanism to tell everybody: Look, that this was joking. This prefix is not anymore needed. At this point, we can use a withdraw. Okay. Okay. I have shown you in the previous lecture this figure that is showing the number of autonomous systems that there are globally in the internet, and was like sixty thousand.

What about prefixes? What about prefixes? Meaning the number of slash 24 IPv4 networks that are announced in the internet globally. It's over above 700,000. Okay, this is the number of Different prefixes that there are out there in the internet, and now we have. And since every of these prefixes aims to be reachable by everybody in the world, it means that all the routers need to have a rule into their own routing table to to get those prefixes. And there are two options.

A router can install can install a default route. Very simple. The default. So at this point, with the default route, with a single rule, routing rule, we reach every place. Okay, and number two is to install an entry for every possible prefix. Meaning that if you does if you do a dump of your routing table, you will find most than seventy thousand, seven hundred thousand entries. Okay, this is the so-called full Internet routing table.

Okay, and there are these two options. Some devices, some operators decide to work with default router. Some others, instead, they install the full internet router. Very simple example in which a default router is enough. Well, on a standard domain, this is the classical example in which the border router.

This element here is able to reach everybody else simply relying on a default route. Why? Because whatever destination you want to reach, the next hop it will always be the AS three. So there's no point to have many entries, many different entries, always specifying the same action, send the packet to.

To the AS3, okay. So in this situation, generally we can rely on on a default route. On the contrary, on the contrary, this router here, especially for the upstream traffic, so the one that goes in in this direction, it must have a full internet routing table, because depending on the prefix I want to reach.

The next offer could be AS six, or it could be AS five. Okay. Okay. So. Here is yet another example of BGP update message, a specifician announcement, in which we see that different neighbors are specifying I'm able to reach these specific prefixes. Okay, I build you an example to let you understand how the But is determined. Okay. What I'm drawing here is an is graph. Okay. Meaning that each of these nodes is actually an autonomous system. So this is one, two, three.

Four and five. Okay, yes, please. Now imagine that our goal is to let this prefix be be reachable in the internet. So.


---

## Parte 2 (continuo)

Be reachable in the internet. So what we need is to create, to generate a new announcement for this prefix, and this announcement it will look like this. Prefix p is reachable through, and this is an attribute that is called AS path. To one AS one, okay. So this is an update. In this situation, we generally refer to AS one as the origin AS.

Because it's the first one who generates the update, and is also the first element into the AS path. After that, this message is sent towards the AS two. Okay, a normal system two receives this message. First of all, it learns. That the prefix B exists and it can eventually be reached through autonomous system one. Okay, so it will populate its own routing table. So it finds. Okay, now I know how to get to this prefix, and after that, this message is propagated. In doing this, the AS two modifies the update by prepending its own autonomous system into the AS path attribute.

Okay. Let me be even more specific. Sorry. There is also another attribute that is called next hop. Okay. Next hop means in the AS graph. Okay. Next hop in the AS graph. Is the let's say the node at which you have to deliver send the packet if you want to reach that specific prefix, because the routing is still hop by hop. So at this point, AS two, when it receives this message, it needs BGP table.

Will cache an entry like this prefix p is accessible through the next top one, okay. So that I know that and I will also save the as part. Okay, these are the different information. And after that, we mentioned it is going to notify to update the others.

But before doing it, it modifies the update in this way. The prefix P is still the one I am announcing, but at this point the AS part is changed by preventing itself in the AS. Okay, so in this way, so it's putting his own AS number. And also the new next hop. It will be two. And this is done either for this connection and also for this other connection. So let me use a different color. P. Yes. After.

Is two and one, and the next two is okay. When the autonomous system three and four will receive this message, they will update their own BGP tables, installing also this route. Okay, now they have discovered this route. But look at the situation. Now there is a new update that is generated by three. Still for the basic speed, and the AS path is three, two, and one. And the next hop is the node three. And now the AS four will actually receive two different announcements.

For the same prefix, okay. Here is the classical situation in which we have to decide which announcement is better for us, okay. And there are different options depending from what, depending from the policy that the autonomous system four wants to enforce, okay.

At the moment, the simplest policy I can tell you is select the one having the shorter A S path. The situation, the announcement in blue. Okay. And here two things are done. First of all, the autonomous system four is selecting the so-called best router. Okay.

So bested, selected, according to. Local PS policy, and the best route is the one that is also installed in the so-called FIB, so forwarding information base, meaning that the packets will actually use this entry to forward the packets. Okay. What about the other the other route that is received? Will it be discarded? No, it will be cached into the PGP table.

Because it might be that the the best route at a certain moment becomes unavailable, and I have immediately a backup route to restore the service. So it simply cashed into the BGP table, but is not the best route, meaning that it is not installed into the FIB, meaning that is not considered, is not used to send the packets. Let me specify this distinction because maybe it's not clear for everybody.

But a router generally has two two tables. Imagine that this is a router. Make it this way. This is a router, and we know that a router is, from a logical point of view, divided into two different planes. There is the data plane. And there is the control plane. Now, routing tables and PGP tables. These are software tables that are cached into the control plane. So, routing table.

Or VJ table. These are data structures that are defined into the virtual plane and can contain many more entries with respect to those that are actually considered for sending the packet. On the contrary, in the data plane there is the so-called forward Information based, based or FIB. Okay, this is the one that is actually considered to send the packets. All the things that you know, applying the longest prefix matching and select the output interface. This is done in the FIB. Okay, according to the.

Rules that are installed into the filter, but the routing table as well as the BGP table, they again contain many more entries. If the router detects that the current entry into the filter becomes unavailable, maybe for an interface that goes out goes down, it can select a new locally available entry and install it in the table.

Making it to be active. So best route is selected, installed into the feed. The other one is cache, and only the best route is propagated to the rest of the internet. Meaning that, assuming that in our example the blue Update is the one that is chosen. At this point, only this router will be propagated toward five. Okay, and this announcement it will be for B.

So this announcement it will be propagated to five. Only this one, only the one related to the best loop. In this example, is the prefix p, and the s part it will be four. Two and one, okay. Let's see also this example because maybe it's more clear. That's just a repetition of what I have just said. I like this example because it uses either autonomous system numbers.

But I also use the name of the internet service provider. It is representing that gives us the feeling that we are talking about an infrastructure that is managed by a different entity. In Italy, it might be we have the Wind network, the TIM network, Vodafone network, Elyad network, and so on, so forth. Just to give you the idea, what could be the Italian, let's say, ecosystem. So you see here we have this AT&T research.

There is advertising. A new prefix is a slash sixteen in this example, and this is a stub network. You see, because it's connected only to a transit domain. Okay, the announcement it will contain different information. Here, the next hop is not represented, but it will put it will configure itself into the into the next hop.

So the prefix is this one, and the AS part at the moment is itself. What I don't like is that he's using big numbers to specify the AS part, which are difficult to to pronounce. By the way, these are the real autonomous system numbers for those networks. Okay.

So this AS at TNT it receives the update. It selects the best route that is only one, and after that it propagates this announcement toward the other providers. One is Sprint, where before doing it, we remember that it modifies the AS path and also the BGP next hop.

By prepending itself, so 78, you see, in the AS path, okay, either here and here, and after that, this update is forwarded towards the other elements. For instance, Sprint once more prevents its own autonomous system number and forwards it to this other provider, and the same process is also happening in this other branch of the graph.

Finally, we see that here there is a global access autonomous system 1129 that is receiving two different updates for the same prefix, original prefix, with two different autonomous system path. One it passes through three different providers, while the other it passes through four different providers.

Okay, which one it will select? Well, it is a matter of the local routing policy, and we will see it in a moment. At the moment, the easiest thing that you can imagine is that the one with the shortest autonomous system AS path is the one that will be selected. Okay, is the example clear?

Before showing you these these two examples, to allows us to understand what there is. To the main mechanism for setting a routing policy, let's introduce this concept of relationship. With this term, we refer to every. BGP session, okay. So it's a BGP session, and it can be of two different types. The first one is the so-called transit relationship.

Okay, and the second one instead is named peering or peer. What is the difference between the two? This is AS one, and this is AS two. They have a BGP session up and running, and let me use the same notation as the slides. Okay. The AS one is buying traffic services from a provider, which is AS two. Okay. So in this situation, this is the provider, and this is the customer. The classical example is an access network that wants to reach everybody else.

Okay, so at this point, since an access infrastructure has a limited geographical extension and not many connectivity with the rest of the internet, if it wants to be publicly accessible to to the rest of the internet, at this point, it must buy, subscribe, a transit relationship with a so-called upstream provider. This is called also upstream.

The AS two is taking charge of the making the traffic, local traffic generated by the customer AS, to transit through his own infrastructure. Okay, this has a cost, of course, it's getting rewarded monetarily, essentially, by the autonomous system one.

Okay, so this is a customer-provider relationship or transit relationship. There is a commercial agreement behind, and once we have agreed that you are going to pay me to deliver your traffic, at this point I will forward to the rest of the internet the BGP updates that you are sending to me.

Okay. We have the option instead is the peer connection. So once more, there is a PGP session up and running, but at this point. Both the sides will be either customer and provider. Okay. Generally, this type of agreement doesn't necessarily require the payment of a fee of a contract. There is a mutual benefit for these two entities to be connected.

Okay, to exchange local traffic. Local traffic means traffic that is generated by AS1 and is destined to AS2 and vice versa. Okay. So we can summarize like this: transit relationship. They require a monetary. They have a monetary cost for the customer, of course.

While peering relationship, since they bring a mutual benefit to both the parties, to establish this connection at this point they are kind of free, but of course the usage is limited to local traffic. Now I make you some example. This is generally called peering.

When two providers connect them together without payment, let's say for the moment, consider payment as a reference to understand the difference between transit and peer, but it will be something else. And more specifically, this is called private peering.

There is another way to do peering, which is instead referred to as public peering. That is to interconnect to an internet exchange point, and indeed this will be the topic of Monday seminar about public peering, in which also that flavor of. Appearing relationship. So at this moment, we we can stop here. Let's say with this distinction between private and public peering. For us, they will simply be peering. Okay, nothing more than that. Now I give you two example to let you understand in what situation generally a transit relationship is established or a peering is preferred over a transit.

Imagine that I have, I am a small access provider. Maybe I have a set of Wi-Fi access point in a small town or in a city, and I'm providing access to end users through my Wi-Fi infrastructure. Those users, of course, want to communicate, be connected to the internet.

Okay. In this situation, let's say the amount of end users that are in the access network is quite limited. The size of that network is small in terms of traffic that is generated and forwarded and resided. While on the contrary, this network here that is providing transit, general, is a big infrastructure. It's owned by a let's say big player, big fish, T-Mobile, just to give you an example. Okay. In this situation, there is an imbalance between the economical and Geopolitical, different ways, not necessarily correct. Between the provider and the customer. Okay. At this point here, this is the classical case in which a transit relationship is established. Okay. So when there is a small provider that needs to be connected.

With the rest of the clearly, from the AS2 perspective, there is no advantage to be connected to AS1 because in AS1, quite likely, there won't be any relevant service that is worth to be accessible but by outside. Okay, so AS2 it doesn't have any incentive to to be connected to AS1.

That's the reason why. Okay, if you want to reach the internet, pay me. Okay, that's the the only advantage for AS. Okay, in private peering instead.


---

## Parte 3 (finale)

The two entities they have mutual benefit to be connected. The classical example is Netflix or a content provider in general and a big internet service provider, Tim and Netflix. Let's consider this example, Tim. Is provide connectivity to a huge amount of end users, potential customers, for the customer provide for the content provider. Okay. So Netflix, the content provider, has a big interest to to have a direct connection with them, because in this way, its own content will reach the end users with a much higher quality, especially with a much lower latency.

Okay. At the same time, for Tim, it's convenient to be to set a peering agreement with a content provider like like Netflix. Why? Because it can publicize to to the customers to its own end users. Look, that if you use me as a as a provider, at this point you will have content. You will access content much better.

Okay, that was some years ago, probably during the seminar. Claudio Luciani will talk about this situation. Few years ago, when the DAZN started started streaming the football matches of the Serie A. Okay, at the very beginning. There was a big difference, a big difference in the quality perceived by the end users, depending on the access provider they were using to access to to to access the internet. Okay, and this caused many caused many troubles. Nowadays, it's not any more like this, but one of the reasons is that many billing relationship has been let's say implemented after after this situation. Okay.

So peering, it can be interpreted as a shortcut, as a shortcut between two two different operators that exchange, generally exchange, a big amount of traffic. Let me do also this other clarification. So imagine a situation like this. These are all autonomous systems. One, two, three, four, five, six, and seven. Okay.

Now, if the autonomous system one, autonomous system one, of course here we have a prefix P, which is the prefix from which it takes IP addresses to assign to and to its own customers essentially, okay. So it might want that this prefix p, let me put also another one p1 here, is accessible from everywhere. Okay. Now, if the quantity of traffic that is exchanged between these two networks, between between these two prefixes, is small.

It's not convenient to set a peer-to-peer connection, so at this point, the end-to-end path to go from P to P one it will be this. Okay, and you see it's quite long, but since let's say there are not the condition to to set up a peer-to-peer relationship at this point, at this point this is the path that the user will have to follow. Imagine that this is Netflix.

Okay, so this is the case one. Now let's assume instead that the prefix P it belongs to a team, so a big access provider, have serving lots of users. So at this point, in general, there will be a lot of traffic that is exchanged between this prefix P and the prefix P one.

Okay, then this is the case in which a peering relationship can be established. Okay, and here you see that peering is actually providing a shortcut between these two prefixes, and that's why when the peering is set up, generally end users are happy, are satisfied because they access the content.

The content with a lower latency and a better quality. Okay. Okay. Now let's consider this example to investigate policy-based versus distance-based routing. Imagine that here we have host two that wants to communicate with host one. This is the Let's say the the situation that that we see, and imagine that we use a global approach. Okay, we use a global approach. Meaning that we want to select the route that minimizes the number of hops, where hops are routers, devices. You see that there are two different routes. One is this: one, two, three, four, five hops to get to the destination, and the other one instead is this other route: one, two, and three. And then we are, we we have.

Arrive to the destination. Okay. If we apply a distance-based routing, at this point we would prefer to use this route. Okay. But what is what is the problem? The problem is that the interconnection between these two internet service providers now here is not shown. It's a peering connection.

Okay, is a peering connection. Why is a peering connection? By hypothesis, let's assume that this is a peering connection. But what is the the effect of saying this is a peering connection? Is that it is meant to trans transport only local traffic, so traffic exchanged between these two customer networks. Okay.

At this point, here we have one of the reasons to prefer policy-based routing with respect to distance-based, because it might lead to a violation of commercial agreement, meaning that if we simply select the route based on distance, we might violate this agreement, having Let's say a peering relationship used to transport not non-local traffic, which is a violation. Okay, is the example clear? From an agreement perspective, this end-to-end traffic should be managed through customer-provider relationships.

Or eventually through peering connections between these two internet service providers. While here instead we are using a peering connection with this other that was meant to deliver traffic destined to customer three. Okay, so we have already investigated about this at the previous lecture and also reminded during the during the summary.

That a global approach that uses distance as a unique policy is not is not suitable for interdomain routing, but we prefer instead. Not we prefer, but we must support policy-based routing. So at this point, somma chudarki, okay. Allora, at this point, why not to use simply as policy as a global policy, minimizing the AS hop count, so the shorter AS path, okay.

Other example: customer networks, regional networks, and national networks. You can imagine that from south to north there are transit relationship: customer-provider, customer-provider, and left to right. Instead, we have peering. These two national are two peers, and those networks here also are peering, are peering one each other. Okay. At this point, imagine that we want to make customer one and customer three to communicate. If we simply rely on shorter AS path as a as a policy to select best path.

We might choose this route to make customer one to customer three to communicate, but you see that this peering is actually carrying traffic that is not exchanged between customer one and two. The good, the the feasible path in this in this case would be this other one, because it doesn't violate any commercial agreement.

In this part, as you see, we are using a peering connection, but to deliver traffic that is from the perspective of this national ISP, local, meaning exchanged by between customers of this national one and customers of this other national one. So that's why this the usage of this peering connection is allowed.

Okay. Here there is a better representation of these two relationships. Provider and customer. We have already explained it. And IP traffic is allowed. And generally, customer pays for capacity. Here there is another interesting representation of the same example I was just describing. These are peering, see peering and peering, and these blue arrows they represent feasible but allowed traffic because it's exchanged local to local with respect to the endpoints of a peering connection.

On the contrary, this other one, marked in red, in black, sorry, is not allowed. Why? Because this peering, for instance, is carrying traffic that is not destined to the local network. Okay. Pirin provides shortcuts. Also, this we have already seen it. You can see this.

Okay, these are all things that I have already discussed. Okay, I would now. First of all, do you have questions? Is everything clear? At this point, I would propose to have a fifteen-minute break now, and after that, we start with a with a new topic.

Okay. Before jumping on the next topic, that is, now we have understood that we definitely need policy-based routing to comply with the. Commercial agreement that we have established between between the different our own systems. Let me let me explain something that previously I forgot to tell you. That is still about this example.

In this example, we have investigated how this mechanism, based on the forwarding of update messages, allows the discovery of path, yes, path, towards a specific place, to reach a specific place. So let me say that with respect to the End-to-end routing problem. We have solved only half of of the problem, meaning that the interdomain part, as I presented you, sequence identified the sequence of autonomous systems that I have to cross to go from source to destination. But the sequence autonomous systems is not enough to deliver the packets. Indeed, we know that in data plane we need Add to cache entries into the forwarding information base, the FIB, as I explained. What I have explained you is how the border router inserts entries into the FIB. Okay. But what about the the router's internal to an autonomous system?

How do they discover? How do they populate their own tables? Because at the end we know that yes, the this the border node here, the border node here in our example, thanks to the BGP next hop attribute, as set in the VEB, the next hop address as the The IP address of the pin, basically, okay. But what about the nodes internal the domain? You see, there are many. That might be many, of course. And what about those nodes? How do they configure their their feed? This is something that investigate now with an example.

So this is a. Let me say that there are two different flavors of BGP. One is. The one that we use to propagate updates between neighboring autonomous systems. This is called external BGP or eBGP, which is the BGP instance, BGP sessions instantiated between BGP processes running on routers of different autonomous.

The classical situation between border nodes, but in in our example, in our infrastructure, we can have a situation like this. This is the prefix, and let me also assign so that you have an example. This is slash twenty four ten dot zero dot zero dot zero, and these are routers one, two, and three. Then we jump inside another.

Almost, let's say it is done like this. Four and half five. Finally, we jump in the destination almost system that is like this as a very simple. Topology. Okay. Overall, we have one, two. And three are almost snipers. Okay. So this is the situation. Which one are the border routers? Let me highlight them in red. Our three is a border router.

At four is a border router, and at five is a border router, as well as at six. Okay. So for what we have said, now let me change something. outros itens. ok. There are PGP messages that are exchanged over the external sessions, so between R two and R three, and between R five and R six. Okay. So this is the first update, and since our goal as autonomous system one is to let everybody reach the prefix ten dot zero zero zero slash twenty four, at this point we have to create an update for the prefix ten dot zero dot zero dot zero slash twenty four.

The autonomous system path it will be AS one, and the BGP next hop it will be R two. Okay, so this are the information. Sorry, I used this green, but it's not that principle. Okay. By the way, this is the update. Okay. Now, router entry it receives it, it select this route as the best route because it's the only one that is available, and caches it also into the feed, specifying routing forwarding entry ten zero zero dot slash twenty four next hop r two, okay.

Now the question is, because we we mention an update is propagated to the next autonomous system from AS two to AS three, okay. But now a problem arises because if if we look at the graph, as autonomous system graph is immediate. Autonomous system two has received an update and it can forward immediately. But now that we have Magnified zoom the situation into the autonomous system two, we see that the update has been received from one device that is r three, and we are asking to r five, that is at the moment completely unaware, to forward it toward the autonomous system three. Okay, so.

The question is how this message, how this update is propagated toward R three, toward R five, sorry, R five, okay. And the same is also for R four. The pool R four needs it needs a feed an entry to reach the prefix zero zero zero, okay. At the moment, we need an answer on how the routing tables of router four and five, as well as how the BGP update can be propagated from one border node to the other border route node of the same domain, and we have to specify it. And here, we will use the second flavor of BGP that is called internal BGP or iBGP.

Okay. So the router three receives the update and makes is on decision, meaning that it selects the best route. At the moment, is only one, but imagine that there are many, and it chooses just one. This one will be propagated to all other nodes of the domain. How? Well, through internal BGP sessions. So there will be BGP demons running also into internal nodes of the domain, just for letting the update to propagate. Okay.

And now, before doing this, the the AS path is still unchanged. Let me say that the update that I'm three forward toward the internal node is the same as the one as when it was received. So I'm still not prepending the. Device that will prepend AS two actually is this one. Okay, so at the moment this attribute is untouched. Yes. Okay. Now, let's assume that the router R four it receives it receives this update, and of course this is a BGP path.

But it actually needs to install a classical forwarding entry into the fiber, meaning a prefix, and prefix is there, ten dot zero dot zero dot zero slash twenty four, and it also needs to specify the next hop. But what about the next hop? Because here, from the BGP perspective, if we look at the Autonomous system graph. The next hop is the router R two, but unfortunately, router R four is not directly connected to R two, so it cannot specify its own the IP address of R two as next hop. Okay. So, what it actually does is to Check what is his own path to reach this network here, this network here, and then it will select that address as next hop. What does it mean? It means that we must configure an intra-domain routing protocol to let this prefix be reachable.

Okay, by everybody in the AS two in the domain. Thanks to the to the intra-domain routing protocol like OSPF, router four, we have a next hop to reach this prefix. That, in our example, will probably be this one. Okay. And in the fib, since the BGP, you see the BGP next hop is in this network, and as for reaches this network through this through R three, it will specify as next hop at okay. In this example.

This example maybe is not very clear what I wanted to highlight. So let me modify it a little bit. Imagine a situation like this for autonomous system two. Okay. So that was the rule. There are three, four, five, and there are six. And we have just received an update for the prefix T with a next hop that is R two. Okay, so this is autonomous system. What I have said is that router R three it will thanks to IPGP sessions.

Send this update to all the internal nodes, and from the perspective of router R five, in order to set a forwarding entry into the FIB, it needs to have a valid next hop, meaning a next hop that is locally reachable. It can be one between R four and R six because these are the neighbors of the router R five.

Okay, so the process is that, through an intra-domain routing protocol, we let everybody have a route for this network here, for this network here, meaning that the network over which the BGP relationship is established. Okay. So that when the router five receives the original BGP update in which R two was indicated as next hop BGP next hop, it can retrace the information of what is the internal next hop to reach R two, and in our example, it will be R four.

So, the overall overall we will have here a rule with prefix p and next op r four. Okay, is the concept clear? Yes or not? As you see, in the worst case, the number of IBGP sessions can be very high. In general, it will grow. With the square, with the square of the number of nodes that compose the autonomous system network. Okay, it's a very large number. If you consider that every single IPGP session needs to be configured, okay. For instance, just to give you the The idea what I'm talking about. Imagine that Pietro will release the homework today, just after the lecture. Not imagine, it's true. Texts me that he will release it after the lectures. By the way, it gives you a big topology with ten nodes. Asking you to configure OSPF protocol on the ten nodes. Okay, you have three days. It's it's affordable. Okay.

Complain a little bit because it's a boring task. You start doing the homework, and you end up with ten different configurations. Now, if in the same homework, Pietro would ask you, "Please set up IBGP sessions," in this case, you should repeat. You should repeat this task one hundred times.

Okay, so it means that for you the management burden would be much higher, much heavier. Okay, that's why this is a relevant problem. And just to give you a better representation, imagine to have a four-node network. At this point, we should have. A full mesh of of IBGP sessions. Okay, it doesn't scale. So a possible solution for this is to use the so-called root reflector.

The root reflector, what it does is to run on a separated machine, on a server, a BGP daemon. So root reflector, and the network is still the same as before. So at this point, instead of having a full mesh of IBGP sessions, every node will create an IBGP session toward the root reflector, which is acting as a proxy essentially. So in our example, this router tree, instead of having n different IBGP sessions toward the other nodes of the network, it will have a single IBGP session.

to order root reflector, and then the root reflector will be in charge of distributing the update to all the other elements. Okay, and this make the number of IDGP session to grow linearly instead of with the square. So it's a big improvement. In the In the seminar of Monday, you will you will hear about a service that is pretty much the same as root reflector. That is called root server. Root server it exploit the same concept as the root reflector, but is intended for eBGP sessions, so external ones. Why? Well, because an internet exchange point.

Is a place, let's say, where the majority of the interconnection between routers are external BGP sessions. That's why, in that case, if we want to let everybody peer with each other, once more, we should create a full mesh of peering relationship, which doesn't scale. At this point, we can establish a peering with a root server and having the same benefits in this case. But in any case, it will be much better explained in the seminar.

A final consideration is that it's actually not the first time that you hear about the root reflector in this subject. Specifically, was mentioned during the Nokia seminar. Nokia seminar, Erico was explaining you they were presenting to you the family of different devices that Nokia is developing.

And you might remember that some of them are hardware, and some of them instead are software instances. There is this SROX OS, sorry, Nokia device, which is a Linux-based virtual machine that execute Nokia software essentially. And one of the things they told you is that the common use case for using a virtual router, so a software router, is for route reflector.

Okay. Why? Well, root reflector is a control plane function. In this scheme, I put the root reflector running on a general purpose server. Okay, general purpose server. High performance in terms of CPU, but in terms of packet processing, it's a real mess. It doesn't allow a big throughput.

But the point is that the root reflector only works on the control plane, meaning that the no user packet will actually pass through the through the through the root server. We don't have path like this. Okay, it's just a control plane entity. The user traffic will be confined into the data plane. So that's why there we don't care about packet processing. So we can rely on a software router running on a CPU instead.

Instead of a powerful device, okay, powerful device in terms of packet processing. Root reflector is just option number one because actually there is also an option two, okay. What I told you is that let me take the same example as before. Not the same example. Let me change it. This is autonomous system one, and it has just received an update.

For the prefix p from autonomous system two, okay, with next hop which is a certain router r, and here instead we have routers r one, r two, r three, four, five. Now the reason why we have introduced IBGP is because we want to let all the nodes in the autonomous system one to discover to install a route for the prefix p.

Because we are assuming that in this autonomous system one, one of the addresses belonging to the prefix P will appear as destination address. Imagine router two receives a packet with a destination address belonging to prefix P. It must have a rule into the feed; otherwise, it should discard the packet. Okay.

And what about if instead we we hide the IP addresses while traveling over the autonomous system? It's not the first time we use this concept, that is tunneling. So the option number two is to create MPLS LSPs. Between the border router and the other network nodes, so that when the packet travels into the network, actually internal devices they won't need at all to have a route for the prefix. For instance, the router tree might have an LSP, an MPLS.

LSP. Not really like this, actually. Because imagine that this is a packet with a destination address that falls into prefix P. All I need to have is an L2N tunnel to go from ingress to ingress. Okay. So this is LSP. Okay. So the LSP is border to border, ingress to egress. Okay. As in the case of virtual private networks that we have investigated. So this packet will be redirected into the MPLS tunnel. At this point, no matter if internal nodes don't have IP route to reach the prefix, okay. And in this situation.

The IBGP session it will only serve to forward the BGP update between border nodes of the same autonomous system. Okay. Clear questions. Okay, at this point we can answer to the question: How an autonomous system can enforce a routing policy? Because since the beginning, I'm saying ah, we need a way to do policy-based routing, but we never talked about what mechanisms there are to actually enforce a routing policy.

Okay, and the first method that I show you is called root filtering. There are two different ways to perform filtering on input import, sorry, import roots. So the roots that are received from external autonomous systems, and we have to decide if to accept or not.

Okay. So once more, these are two. There is a running BGP session. These are routers belonging to different autonomous system. There is a specific update. For a for a prefix p that is sent from r1 to r2, and at this point the router r2 has to decide if to accept or not this update, and this is done with routing policy, with import filters. It can accept or it can drop.

Fit, update. Okay, it's up to the local ones. The reference scenario that we consider is the following one. Here there is an autonomous system that is offering transit service. To a customer, so this is a customer. So this is a transit. Is buying from a TVD service to an upstream provider. So this is yet another transit. In this case.

This is a provider, and is connected with other autonomous system through peering links. Okay, so this is the situation. Let's see how this import policy is formed. In this schema, the different shapes are used to model updates root coming from, let's say, bringing information about different entities. For instance.

This diamond here, it's specifying a provider route. What does it mean? A route that comes from the provider. Okay. The the symbol here instead is used for routes that are sent by peer, and so on, so forth. The heart and the smiley face. Smiley face is Local originated prefixes. Okay, so this is, if you want, the set of the set of different routes that this provider will have, this ISP will have. Its BGP table will contain route information coming from peer, from customers.

From upstream providers and local local generated ones. Okay. Now the import routes must be configured in this way so that we, from a customer, we only accept customer related route. Okay. For instance. We should not accept from a customer a route that is actually generated by a provider. Okay. As well as for from peering relationship, we have to accept only prefixes update refer to prefixes that belongs to the to the peer.

For instance, from the spirit connection, we receive a prefix, an announcement specifying a prefix that belongs to one of our customers. We have to trash it, okay? And the same as for the provider, okay? This is for the import. What we accept, but what about what we tell to the others? Okay. Now, you don't see behind this blackboard. There is a door. It's not true. Imagine that there is a door that allows you to go out of this room.

Okay, if I tell you, announce you that behind me there is a door to leave this room, all of you will aware of it, and you can eventually decide to use it or not. If I don't tell you, look that behind this this whiteboard there is a door. Nobody will use it apart from me because I'm the only one that I know that exists.

So with export route, we can decide who is authorized to use our connections with the with the neighbors. So our relationships, and which one instead cannot. Okay, that that's the idea. Once more, the notation is the same as before. And let's see what these.

Remember that the scheme, the reference scenario is always this. Okay, from our customers we have learned hard, hard, meaning update referred to local prefixes. Prefixes belonging to the customers. If we want that everybody else in the world is able to reach our customers, then it means that I must propagate those updates that I receive from customers toward the upstream provider. Okay? It's like I'm saying to the rest of the world: you can use my transit relationship that I am paying for to reach my customers.

Okay. The same thing is: peering connections are meant to deliver local traffic. From my perspective, traffic destined to customer networks, to my customers, it's local traffic. That's why I'm exporting parts also toward the customers. Okay, or to toward the peers. Okay, the peerly relationship. At the same time, if I want that my customers reach everybody else in the world, I have to forward to them all the updates I receive, either coming from peering or local or from received from upstream providers. Why?

Because otherwise, those guys wouldn't know how to reach the rest of the internet. This is the full internet routing table I was mentioning before, or the default route. Okay. What I should not do instead, you see, it's represented with this symbol here.

For instance, I must never send, propagate to upstream provider routes that I have learned from peer. Okay, because if I do like this, it's like I'm telling to someone else that is not local. You can use my local connection to carry traffic that is not local.

It's like I'm using a pier for transit, which is forbidden. Okay, shouldn't happen. There are many reasons why it shouldn't happen. First of all, it's capacity. Generally, capacity on pier in connection is lower because it's expected to to transfer smaller amount of traffic than a transit relationship.

Second, I have agreed with my neighbor that I'm gonna send only local traffic over the peering, so I'm violating what I have agreed. Okay, so it's not it's not good. And at the same time, I must never forward to the peer. Routes that I have learned by microfiber. Okay, I give you two example of this.

Let me use this key. It's already here. Imagine that here there is a prefix P, okay, and this is the update that I have received from my provider to reach that prefix. Of course, based on the export rule that we have just discussed, I can send it down toward my customers.

So that they will use a route that passes through me to reach the previous peer, and it's correct because I'm providing transit to customer, so it's fine. What I must never do is to redirect this update toward my peer. Okay? Why? Well, because if I do like this, it's like telling to my peer.

Look that the prefix p is locally available, which is not actually. There is a path that does like this. So at this point, the this peer or whoever is accessing the network through him is using my peer in connection as a transit, which should a number. Okay.

With this export root, instead we can avoid these those situations. If one of these two roots is erroneously propagated, we will talk about a root leak event, so a root that wasn't supposed to be. Let's say exported has been okay, and sometimes it's accidental, and in some other circumstances it's a kind of volunteerly done, and it raises security concern. Okay.

This is the a scheme that represents the best route selection policy. Let's see it together. So in gray here is highlighted the selection process, and here that is what the operator can decide. Okay. So imagine that here we receive an update. The very first thing that we can decide is, you see, we can decide on it. Do we have to accept it or not? Okay, import filter. In case we decide to accept this this update, at this point we have to apply.

A selection criteria, AS path length is one of them. Is not the one having the highest priority. The most relevant BGP attribute to select a route is called local preference. It's just a number that we assign to incoming updates. The higher, the better. So if we really like to receive to to We will see example later on. But by the way, the idea is that if I know that one of my neighboring is serving me better than another, then I put a very high local preference. Is serving me better. What does it mean? I don't know. It's more convenient for economic reasons. It's a good reason. Okay. So I would prefer to pass through him instead that the other neighbor.

Okay, and there are many others. The best route you see is inserted into the best route table, that is the the routing table essentially, and the rule is also cached in the fib, as we were explaining before. Okay, once we have done this. The last step is apart from tweaking the attributes like prepending and changing the changing the the next hop, we have to apply export policy to decide if it's convenient to send this message to the neighbor or not.

Okay, and that's it. So this is the the way policies can be enforced. These are a set of examples that allows us to roughly understand the compromises, the trade-off that there are when we set a policy with respect to another one. For instance, here there is an example in which, if the network operator decides to to prefer shorter, yes, but this policy generally not necessarily lead to a route which is more convenient in terms of hop or in terms of end-to-end delay.

Why? Because once more, the AS part is computed over an abstraction that is the AS graph abstraction. The real IP topology network might be very different. Indeed, in this example, we see that this route, from a BGP perspective, is the best one. It's just one intermediate autonomous system, and then we are at the destination.

This other one instead is less convenient. If we simply look at the AS path length, this route is not convenient at all because we do many many hops. We pass through different autonomous systems. But if we look, if we would be able to, but actually we are not, to look inside the IP topology of the AS four, we would see that our packets we are undergoing a much higher number of hops, physical hops.

That turns into a much higher latency. Okay. Other properties. This slide is reminding us that routing is not symmetric in the in the in the two directions. Here we have some examples. You see, there are different autonomous systems, and we have highlighted either a yes pattern.

And also, let's say, physical path, meaning the intermediate routers that we pass through. This gray path from A to C is symmetric, either with respect to inter-domain routing, meaning the sequence of autonomous system that we traverse. To go from A to C is the reverse with respect to the one that we do in the opposite direction. So this part is perfectly symmetric in the two directions. The same as for sorry for this other part here in orange. Look at this red part.

In direction from C to B, we are passing through this set of operators, which is the same that we follow in the reverse path. So, from a BGP perspective, the two paths are symmetric, but from a physical point of view, we see immediately that they are actually following alternative paths. So, we don't have any guarantee that this path symmetry property holds. Okay.

And here instead we have another example in which the symmetry is not even provided at the interdomain level, meaning that the sequence of operators to go from left to right is different from. The one to go from right to left. In this example, you see the the the green arrows, and as well as the the red arrows. Okay, no, sorry, the the gray arrows.

Okay. Last thing, we have talked about the different mechanisms to to perform policy-based routing, and I mentioned that one of the reasons for preferring one is, of course, to guarantee the respect of customer commercial agreements in general. If I didn't pay you to carry my traffic, there's no point in sending you my traffic, and vice versa. The other thing, instead to perform policy-based routing, is for optimization of the performance, meaning to perform what we have already seen in the MPLS environment.

It's called as traffic engineering. Okay. Traffic engineering is the function that acting on the routing tries to improve the some key performance indicator like utilization, delay, and so on. Okay. Now. For what concern the inter-domain routing, once more we have two different type of traffic engineering. There is traffic engineering for the inbound traffic, that is the traffic that I receiving from the rest of the internet. So imagine that I am.

The owner of this network, and I want to do traffic engineering, meaning I want to optimize the the way I receive traffic from the rest of the world. So you see, the direction of the traffic is downstream. It comes from the internet toward me, and the way.

I can influence incoming traffic, is to play with outbound route. So the way I'm receiving traffic is regulated from how I communicate to the rest of the world. What are the prefixes that are reachable through me? Meaning. The update I am sending toward the others. On the contrary, if I want to optimize the traffic, the the the way in which the traffic I send toward the others, so upstream traffic, which is this one. Here they are called inbound, meaning the traffic I'm receiving, and outbound, the traffic I'm sending.

At this point, this is regulated by how I play with the updates I receive. Okay, so there is this kind of contradiction to regulate outbound traffic, the traffic I'm sending. It's a matter of playing with the update I'm receiving and vice versa. Let me say that outbound traffic engineering is relatively easy to perform, meaning that a network operator has great control of the outbound traffic. Why? Because the way traffic is sent out of my network is my decision. Okay, I decide to pass from him instead of from him.

It's my decision. Okay. Example. We want to implement a backup link. Implementing a backup link. That means I am this provider here, autonomous system sixty-five thousand, and I have two different connections. With the same upstream provider, you see, this is connection one, and this is connection two. Okay, why do I have two connections? Well, for redundancy. If one of the two fails, I still have the other. And indeed, the way this provider, this customer wants to use these two connections, is exactly what I said.

One of the two links it will be the primary, while the other one it will be the backup. What does it mean? It means that in normal condition, when the network is up and running, no failure, I should see traffic passing from the primary link and no traffic passing on the backup link. Okay, this is the the the objective of this.

Traffic engineering application we want to realize, okay. But since there are two connections, it means that there are two BGP sessions up and running, meaning that I receive update either from the connection on the left and on the right, okay. So indeed, these arrows here.

They are modeling BGP sessions. Okay. So at this point, I need a way to force these two routers to accept to accept as the best route to select, not to select as best route. The update coming from this primary link. Okay, there is a high chance that all the attributes, like the the AS path, especially, they will be the same. So a possible attribute to select on is the local preference. Local preference is a local parameter. The name suggests it is configured in the device, meaning on this router.

And also on this other one, and it is not inserted into the BGP messages, okay, as a local validity. When the update arrives, based on some filtering policy, I decide to apply one level of local preference, okay. In this example, since I want to prefer I want to force all my routers to use the primary link. What I do is simply to add, to apply, a higher local preference to the routes that are received from this peer. Okay, so that everybody will consider this router for sending traffic out of the network.

Is the example clear? Unfortunately, time is over. Also, my voice is over. So, in few minutes, Pietro will release the homework. We instead have classes again on Monday, next Monday. Please join because it's going to be interesting. Okay. Have a nice week.

