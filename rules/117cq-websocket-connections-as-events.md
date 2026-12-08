# WebSocket opens and messages are scenario events; a close the object makes is observed, and connections still open are torn down after the snapshot, outside the run.

## Why

- The owner confirmed the target's Agent uses WebSocket connections, so v0.13 made them events with faults, and what the object sends back recorded as effects invariants read.
- Messages are events of their own: while they were follow-ups of one event, exhaustive exploration ran 36 schedules without reaching the race.
- Frames are recorded at the end per connection, in arrival order; recording at arrival made an explored run differ from its replay.
- Closing connections inside the run was tried and rethought after review found a new kind of hole: close handlers ran after the run uninstalled, the snapshot did not wait for them. So the run makes no close and claims nothing about `webSocketClose`; teardown happens after the snapshot under a network guard.
- After a crash, workerd keeps hibernatable sockets but returns new identities, so connections are rebound by tags, falling back to tags plus attachment; ambiguity is UNSUPPORTED.
- Refused: `setWebSocketAutoResponse` (the runtime answers without waking the object).

## Not chosen

- Closing connections as part of the run: handlers outside the simulation, unordered with the snapshot.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
