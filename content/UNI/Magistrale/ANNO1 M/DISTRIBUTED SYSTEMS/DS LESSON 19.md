##### Replication part
the professor make a summary of the previous lecture
##### Active Replication
all of the object like replicas and the client they run total order broadcast
- TOB receives the operation from the client
- instead the replicas receives the delivery from the TOB
- TOB is used also by the replicas to answer to clients

(24:00 the professor change slides material to the Raft ones)

#### Raft
the clients choose what operation tu run, a consensus module handle which one has to be executed first on every server
use a primary backup approach

the replica have 3 state:
Follower
Candidate
Leader
the leader be a follower if the leader changes:
- it changes for example if it doesnt send the heartbeat to a follower on a certain time, then the follower rely on a new candidate to be elected as a leader
you can have only a leader per term, if no one has been elected due to a gridlock
if there is a new term greater than the one of your leader you pass on the new one, because this means that someone doesnt believe anymore in the previous one turn

Raft protocol summary for RPC
RPC is an event where the message has been sent to a module and then receives a reply

the appendnetry works for the leader only or also for the replicants?(like a failure detector)
the candidate becomes the leader when he receives the majority of votes for this terms
for example replicant can vote to the first who send the vote question
safety: at most there is one winner per team
liveness: so e candidate must eventually win

once an entry is committed it never can turn back

##### What happens if the replicas have different entries?
we live the system in this way only if the leader have the entry committed correctly
the leader never cancel in his log, he start to delete the replica log
the leader elected needs to have all the entries that are committed
an entry can also be not committed, in this way it can be deleted effectively
we modify two part of the algorithm to do that


On 2:00 the professor said how he expect a good answer for the exam question about the algorithm