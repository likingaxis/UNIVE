A Byzantine failure can act like a crash failure
A Byzantine process may can do several things:
- creating fake messages
- dropping messages
- delay the deliveries
- altering the content of messages
if you are on a system with a delay of 60 seconds, a byzantine failure have to respect this system rules, the fairness assumptions

we overcome it using authentication codes behind messages

###### Use MAC a cryptographic abstraction
we have an oracle that generate an authentication code when someone ask to him with a tuple that is formed like (p,q,m) when a byzantine process sends (b,q,m) it wont answer
WE USE THIS ABSTRACTION TO AVOID USE REAL AUTHENTICATION ALGORITHMS
can b fake messages made by p?
what outputs MAC?
###### Use Signature abstraction
with this abstraction we are sure that nobody can fake it how?

##### Authenticated perfect link
the property 2 stands with a correct process, because a byzantine one can deliver two or more times and we cant do anything

correct process=honest process

###### Uniform Consensus
you cannot implement this with byzantine processes, because they can locally change de decision and the property that stands that no two process decide differently wont works

###### Byzantine Broadcast
we want to build two different primitives
1. consistent broadcast
2. byzantine reliable broadcast

the consistent one is a one shot algorithm this means that for a message we have an istance, not more and also we fix a sender
if we have 3 process, one of them take the istance and for it we have only him as a sender

the algorithm first have an echo phase
did a process need to deliver before sending? because if this is true this would break the last property

what happens if a byzantine process sends correct messages?

is 2k because we have the sum of the two quorums k

byzantine quorum

we take a look on the algorithm

for correct we say that one-shot means that the istance is before and after the delivery

in the message complexity we dont count the byzantine ones n^2

